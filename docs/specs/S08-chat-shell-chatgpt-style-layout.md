# S08 — Chat shell: ChatGPT-style layout

**Phase 2 · Depends on: S07 · Size L · Audit: C1, C4, C6**

**Goal.** The assistant route becomes a full-height chat app: conversation list on the left, one header line, centred thread, docked composer.

**Scope.** `www/borrower/assistant.html`, `assistant.py` (context only), `templates/portal/base.html` (assistant route variant), `island.tsx`, `chat-panel.tsx`, `assistant.css`, history components.

**Target layout.**

```
[ Sidebar 260px ]  [ Header: application switcher ▾ · mic · ⋯ ]
  + New chat       [ Thread, max-width 768px, centred           ]
  Today            [                                            ]
  Earlier          [ Composer docked bottom                     ]
                   [ one trust sentence                          ]
```

**Requirements.**

1. `assistant.html` with an application renders **only** `#assistant-root` plus the JSON context script. Remove from the page: the H1, "How the assistant works" link, the Call Saral paragraph, the application fact strip and its links. (These move into the header — see 4.)
2. The assistant route hides the site footer and uses the full viewport height (`100dvh` minus mobile tab bar). The portal rail may stay collapsed to icons on this route.
3. **Sidebar** (`ConversationList`): "New chat" button at top; conversations grouped Today / Previous 7 days / Older; current one highlighted with `aria-current`; title only (drop "N exchanges"). On < 960 px it is a drawer opened from a header button. Remove the History tab and drawer.
4. **Header** (one line): application switcher (`APP-0042 · <status badge>`, a menu listing the user's applications that navigates to `?application=`), a mic button (voice, see S09), and an overflow menu with: Open the decision, Documents, Call Saral (shows the number and the one-sentence keypad instruction inside the menu), Profile language.
5. Remove the toolbar (History / Plan / Voice / New conversation). The plan moves into answers (S13). Voice moves to the composer/header mic.
6. If Astryx Go: use `ChatLayout` with `density="balanced"` and `ChatLayoutScrollButton`. Else build the same: messages in normal flow, composer `position: sticky; bottom: 0` over a soft fade, scroll-to-bottom button when not at bottom.
7. The page with **no application selected** becomes the same shell with the switcher open as the empty state ("Choose an application" list), not a separate card page.
8. Keep `aria` roles: thread `role="log"` with `aria-live="polite"`, sidebar `nav` with label "Conversations".

**Acceptance criteria.**

- [ ] On 1440×900, nothing above the thread except the one header line.
- [ ] Trust sentence appears once on the screen (footer hidden on this route).
- [ ] History, New chat, switching applications and voice all still work; existing tests updated, plus new tests for grouping and the switcher.
- [ ] Mobile 390×844: sidebar is a drawer, composer stays above the tab bar and the keyboard.
