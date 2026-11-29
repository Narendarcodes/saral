/* The assistant conversation: one thread, streamed from Frappe, remembered locally.
   No framework and no build step — the page's #assistant-context JSON carries the
   session details and everything else is this file. */

const ENDPOINT = "/api/method/loan_advisory_portal.api.agent.agent_turn";
const STORAGE_PREFIX = "saral-assistant:";
const MAX_MESSAGE = 4000;
const SUGGESTIONS = [
	"Why was this decision made?",
	"What would need to change for approval?",
	"Explain my documents status",
	"What are the next steps?",
];

const AVATAR =
	'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 17h-7l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5Z"/><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01"/></svg>';

const context = readContext();
const log = document.getElementById("assistant-log");
const form = document.getElementById("assistant-form");
const input = document.getElementById("assistant-input");
const send = document.getElementById("assistant-send");
const newChatButton = document.getElementById("assistant-new");

let threadId = null;
let messages = [];
let streaming = false;
let stopped = false;
let turn = 0;

function readContext() {
	const tag = document.getElementById("assistant-context");
	try {
		return JSON.parse(tag.textContent);
	} catch {
		return {};
	}
}

/* ---------- Local thread memory ---------- */

function storageKey() {
	return `${STORAGE_PREFIX}${context.user}:${context.application}`;
}

function loadThread() {
	try {
		const saved = JSON.parse(localStorage.getItem(storageKey()));
		if (saved && Array.isArray(saved.messages)) {
			threadId = typeof saved.thread_id === "string" ? saved.thread_id : null;
			messages = saved.messages.filter(
				(item) => item && (item.role === "user" || item.role === "assistant") && typeof item.text === "string"
			);
		}
	} catch {
		// A damaged store is the same as a fresh one.
		messages = [];
		threadId = null;
	}
}

function saveThread() {
	try {
		localStorage.setItem(storageKey(), JSON.stringify({ thread_id: threadId, messages }));
	} catch {
		// Private mode or a full store: the server transcript is still durable.
	}
}

function newThreadId() {
	// Same charset the server uses for its own generated ids.
	const bytes = crypto.getRandomValues(new Uint8Array(32));
	const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789._:-";
	return Array.from(bytes, (byte) => charset[byte % charset.length]).join("");
}

/* ---------- Rendering ---------- */

function escapeHtml(text) {
	return text.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function inline(text) {
	return text
		.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
		.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}

function renderMarkdown(text) {
	return text
		.split(/\n{2,}/)
		.map((block) => {
			const lines = block.split("\n").filter((line) => line.trim());
			if (lines.length && lines.every((line) => /^\s*[-*]\s+/.test(line))) {
				return `<ul>${lines.map((line) => `<li>${inline(line.replace(/^\s*[-*]\s+/, ""))}</li>`).join("")}</ul>`;
			}
			return `<p>${lines.map(inline).join("<br>")}</p>`;
		})
		.join("");
}

function addMessage(role) {
	const wrap = document.createElement("article");
	wrap.className = `msg msg--${role}`;
	const body = document.createElement("div");
	body.className = "msg__body";
	if (role === "assistant") {
		const avatar = document.createElement("span");
		avatar.className = "msg__avatar";
		avatar.setAttribute("aria-hidden", "true");
		avatar.innerHTML = AVATAR;
		wrap.append(avatar);
	}
	wrap.append(body);
	log.append(wrap);
	return body;
}

function showText(body, role, text) {
	body.innerHTML = role === "user" ? `<p>${escapeHtml(text)}</p>` : renderMarkdown(text);
}

function showError(body, text) {
	body.classList.add("msg__body--error");
	body.innerHTML = `<p>${escapeHtml(text)}</p>`;
}

function showCitations(body, citations) {
	const items = (Array.isArray(citations) ? citations : [])
		.map((item) => (typeof item === "string" ? item : item && (item.title || item.source || item.label)))
		.filter(Boolean);
	if (!items.length) return;
	const aside = document.createElement("aside");
	aside.className = "assistant__cites";
	aside.innerHTML = `<h3>Sources</h3><ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
	body.append(aside);
}

function showSuggestions() {
	const empty = document.createElement("div");
	empty.className = "assistant__empty";
	for (const suggestion of SUGGESTIONS) {
		const button = document.createElement("button");
		button.type = "button";
		button.className = "assistant__suggest";
		button.textContent = suggestion;
		button.addEventListener("click", () => {
			if (!streaming) submitMessage(suggestion);
		});
		empty.append(button);
	}
	log.append(empty);
}

function renderThread() {
	log.innerHTML = "";
	if (!messages.length) {
		showSuggestions();
		return;
	}
	for (const item of messages) showText(addMessage(item.role), item.role, item.text);
	scrollToEnd();
}

function scrollToEnd() {
	log.scrollTop = log.scrollHeight;
}

/* ---------- Sending and streaming ---------- */

function setBusy(busy) {
	streaming = busy;
	send.disabled = busy || !input.value.trim();
	input.disabled = busy;
	if (!busy) input.focus();
}

function markStopped(body) {
	if (!body.textContent.trim() && !body.children.length) {
		showError(body, "Stopped.");
	}
}

async function submitMessage(text) {
	const question = (text || input.value).trim().slice(0, MAX_MESSAGE);
	if (!question || streaming) return;

	input.value = "";
	input.style.height = "auto";
	log.querySelector(".assistant__empty")?.remove();
	setBusy(true);
	stopped = false;
	const thisTurn = ++turn;

	messages.push({ role: "user", text: question });
	if (!threadId) threadId = newThreadId();
	saveThread();

	const body = addMessage("assistant");
	let answer = "";
	let finalSeen = false;
	scrollToEnd();

	try {
		const response = await fetch(ENDPOINT, {
			method: "POST",
			headers: { "Content-Type": "application/json", "X-Frappe-CSRF-Token": context.csrf_token },
			body: JSON.stringify({ application: context.application, thread_id: threadId, message: question }),
		});
		if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`);

		const reader = response.body.getReader();
		const decoder = new TextDecoder();
		let buffer = "";
		while (true) {
			const { value, done } = await reader.read();
			if (done) break;
			buffer += decoder.decode(value, { stream: true });
			const lines = buffer.split("\n");
			buffer = lines.pop();
			for (const line of lines) {
				if (stopped || !line.trim()) continue;
				let event;
				try {
					event = JSON.parse(line);
				} catch {
					continue;
				}
				if (event.type === "start" && typeof event.thread_id === "string") {
					threadId = event.thread_id;
				} else if (event.type === "sentence" && typeof event.text === "string") {
					answer += event.text;
					body.textContent = answer;
					scrollToEnd();
				} else if (event.type === "final" && event.response && typeof event.response === "object") {
					finalSeen = true;
					answer = typeof event.response.answer === "string" && event.response.answer ? event.response.answer : answer;
					body.innerHTML = answer ? renderMarkdown(answer) : "<p>Done.</p>";
					showCitations(body, event.response.citations);
					scrollToEnd();
				} else if (event.type === "error") {
					showError(body, typeof event.error === "string" && event.error ? event.error : "Something went wrong.");
				}
			}
		}
	} catch {
		if (!answer && !finalSeen) showError(body, "The assistant could not answer right now. Please try again in a moment.");
	} finally {
		if (thisTurn === turn) {
			if (stopped && !answer && !finalSeen) markStopped(body);
			// Only real answers enter the remembered thread, not error or stop notes.
			if (answer) messages.push({ role: "assistant", text: answer });
			saveThread();
			setBusy(false);
		}
	}
}

/* ---------- Wiring ---------- */

form.addEventListener("submit", (event) => {
	event.preventDefault();
	submitMessage();
});

input.addEventListener("input", () => {
	input.style.height = "auto";
	input.style.height = `${Math.min(input.scrollHeight, 160)}px`;
	send.disabled = streaming || !input.value.trim();
});

input.addEventListener("keydown", (event) => {
	if (event.key === "Enter" && !event.shiftKey) {
		event.preventDefault();
		submitMessage();
	}
});

// Esc stops rendering further lines; the server turn finishes on its own.
document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && streaming) stopped = true;
});

newChatButton.addEventListener("click", () => {
	turn += 1; // The in-flight turn, if any, no longer owns the log or the store.
	stopped = true;
	streaming = false;
	threadId = null;
	messages = [];
	try {
		localStorage.removeItem(storageKey());
	} catch {
		// Nothing to clean up.
	}
	renderThread();
	input.value = "";
	input.style.height = "auto";
	setBusy(false);
});

loadThread();
renderThread();
setBusy(false);
