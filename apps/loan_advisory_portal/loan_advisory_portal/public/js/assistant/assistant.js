// \0rolldown/runtime.js
var e = Object.defineProperty, t = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), n = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
}, r = /* @__PURE__ */ t(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator;
	function m(e) {
		return typeof e != "object" || !e ? null : (e = p && e[p] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var ee = Array.isArray;
	function te() {}
	var S = {
		H: null,
		A: null,
		T: null,
		S: null
	}, C = Object.prototype.hasOwnProperty;
	function ne(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function re(e, t) {
		return ne(e.type, t, e.props);
	}
	function ie(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function w(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var ae = /\/+/g;
	function oe(e, t) {
		return typeof e == "object" && e && e.key != null ? w("" + e.key) : t.toString(36);
	}
	function se(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(te, te) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function ce(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, ce(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + oe(e, 0) : a, ee(o) ? (i = "", c != null && (i = c.replace(ae, "$&/") + "/"), ce(o, r, i, "", function(e) {
			return e;
		})) : o != null && (ie(o) && (o = re(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(ae, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (ee(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + oe(a, u), c += ce(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + oe(a, u++), c += ce(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return ce(se(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function le(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ce(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ue(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var T = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, E = {
		map: le,
		forEach: function(e, t, n) {
			le(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return le(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return le(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!ie(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = E, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = S, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return S.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !C.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return ne(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) C.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return ne(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = ie, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ue
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = S.T, n = {};
		S.T = n;
		try {
			var r = e(), i = S.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(te, T);
		} catch (e) {
			T(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), S.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return S.H.useCacheRefresh();
	}, e.use = function(e) {
		return S.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return S.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return S.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return S.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return S.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return S.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return S.H.useEffectEvent(e);
	}, e.useId = function() {
		return S.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return S.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return S.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return S.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return S.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return S.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return S.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return S.H.useRef(e);
	}, e.useState = function(e) {
		return S.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return S.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return S.H.useTransition();
	}, e.version = "19.2.0";
})), i = /* @__PURE__ */ t(((e, t) => {
	t.exports = r();
})), a = /* @__PURE__ */ t(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, ee || (ee = !0, ie());
			else {
				var t = n(l);
				t !== null && oe(x, t.startTime - e);
			}
		}
	}
	var ee = !1, te = -1, S = 5, C = -1;
	function ne() {
		return g ? !0 : !(e.unstable_now() - C < S);
	}
	function re() {
		if (g = !1, ee) {
			var t = e.unstable_now();
			C = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(te), te = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && ne());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && oe(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? ie() : ee = !1;
			}
		}
	}
	var ie;
	if (typeof y == "function") ie = function() {
		y(re);
	};
	else if (typeof MessageChannel < "u") {
		var w = new MessageChannel(), ae = w.port2;
		w.port1.onmessage = re, ie = function() {
			ae.postMessage(null);
		};
	} else ie = function() {
		_(re, 0);
	};
	function oe(t, n) {
		te = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : S = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(te), te = -1) : h = !0, oe(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, ee || (ee = !0, ie()))), r;
	}, e.unstable_shouldYield = ne, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), o = /* @__PURE__ */ t(((e, t) => {
	t.exports = a();
})), s = /* @__PURE__ */ t(((e) => {
	var t = i();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var a = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, o = Symbol.for("react.portal");
	function s(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: o,
			key: r == null ? null : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function l(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return s(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = c.T, n = a.p;
		try {
			if (c.T = null, a.p = 2, e) return e();
		} finally {
			c.T = t, a.p = n, a.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, a.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && a.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin), i = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? a.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o
			}) : n === "script" && a.d.X(e, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = l(t.as, t.crossOrigin);
					a.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0
					});
				}
			} else t ?? a.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin);
			a.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = l(t.as, t.crossOrigin);
				a.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0
				});
			} else a.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		a.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return c.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return c.H.useHostTransitionStatus();
	}, e.version = "19.2.0";
})), c = /* @__PURE__ */ t(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = s();
})), l = /* @__PURE__ */ t(((e) => {
	var t = o(), n = i(), r = c();
	function a(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function s(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function l(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function u(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function d(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function f(e) {
		if (l(e) !== e) throw Error(a(188));
	}
	function p(e) {
		var t = e.alternate;
		if (!t) {
			if (t = l(e), t === null) throw Error(a(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var i = n.return;
			if (i === null) break;
			var o = i.alternate;
			if (o === null) {
				if (r = i.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (i.child === o.child) {
				for (o = i.child; o;) {
					if (o === n) return f(i), e;
					if (o === r) return f(i), t;
					o = o.sibling;
				}
				throw Error(a(188));
			}
			if (n.return !== r.return) n = i, r = o;
			else {
				for (var s = !1, c = i.child; c;) {
					if (c === n) {
						s = !0, n = i, r = o;
						break;
					}
					if (c === r) {
						s = !0, r = i, n = o;
						break;
					}
					c = c.sibling;
				}
				if (!s) {
					for (c = o.child; c;) {
						if (c === n) {
							s = !0, n = o, r = i;
							break;
						}
						if (c === r) {
							s = !0, r = o, n = i;
							break;
						}
						c = c.sibling;
					}
					if (!s) throw Error(a(189));
				}
			}
			if (n.alternate !== r) throw Error(a(190));
		}
		if (n.tag !== 3) throw Error(a(188));
		return n.stateNode.current === n ? e : t;
	}
	function m(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = m(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var h = Object.assign, g = Symbol.for("react.element"), _ = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), ee = Symbol.for("react.consumer"), te = Symbol.for("react.context"), S = Symbol.for("react.forward_ref"), C = Symbol.for("react.suspense"), ne = Symbol.for("react.suspense_list"), re = Symbol.for("react.memo"), ie = Symbol.for("react.lazy"), w = Symbol.for("react.activity"), ae = Symbol.for("react.memo_cache_sentinel"), oe = Symbol.iterator;
	function se(e) {
		return typeof e != "object" || !e ? null : (e = oe && e[oe] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var ce = Symbol.for("react.client.reference");
	function le(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ce ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case y: return "Fragment";
			case x: return "Profiler";
			case b: return "StrictMode";
			case C: return "Suspense";
			case ne: return "SuspenseList";
			case w: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case v: return "Portal";
			case te: return e.displayName || "Context";
			case ee: return (e._context.displayName || "Context") + ".Consumer";
			case S:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case re: return t = e.displayName || null, t === null ? le(e.type) || "Memo" : t;
			case ie:
				t = e._payload, e = e._init;
				try {
					return le(e(t));
				} catch {}
		}
		return null;
	}
	var ue = Array.isArray, T = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, E = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, de = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, fe = [], pe = -1;
	function me(e) {
		return { current: e };
	}
	function he(e) {
		0 > pe || (e.current = fe[pe], fe[pe] = null, pe--);
	}
	function ge(e, t) {
		pe++, fe[pe] = e.current, e.current = t;
	}
	var _e = me(null), ve = me(null), ye = me(null), be = me(null);
	function xe(e, t) {
		switch (ge(ye, t), ge(ve, e), ge(_e, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Wd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Wd(t), e = Gd(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		he(_e), ge(_e, e);
	}
	function Se() {
		he(_e), he(ve), he(ye);
	}
	function Ce(e) {
		e.memoizedState !== null && ge(be, e);
		var t = _e.current, n = Gd(t, e.type);
		t !== n && (ge(ve, e), ge(_e, n));
	}
	function we(e) {
		ve.current === e && (he(_e), he(ve)), be.current === e && (he(be), $f._currentValue = de);
	}
	var Te, Ee;
	function De(e) {
		if (Te === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Te = t && t[1] || "", Ee = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Te + e + Ee;
	}
	var Oe = !1;
	function ke(e, t) {
		if (!e || Oe) return "";
		Oe = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Oe = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? De(n) : "";
	}
	function Ae(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return De(e.type);
			case 16: return De("Lazy");
			case 13: return e.child !== t && t !== null ? De("Suspense Fallback") : De("Suspense");
			case 19: return De("SuspenseList");
			case 0:
			case 15: return ke(e.type, !1);
			case 11: return ke(e.type.render, !1);
			case 1: return ke(e.type, !0);
			case 31: return De("Activity");
			default: return "";
		}
	}
	function je(e) {
		try {
			var t = "", n = null;
			do
				t += Ae(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Me = Object.prototype.hasOwnProperty, Ne = t.unstable_scheduleCallback, Pe = t.unstable_cancelCallback, Fe = t.unstable_shouldYield, Ie = t.unstable_requestPaint, Le = t.unstable_now, Re = t.unstable_getCurrentPriorityLevel, ze = t.unstable_ImmediatePriority, Be = t.unstable_UserBlockingPriority, Ve = t.unstable_NormalPriority, He = t.unstable_LowPriority, Ue = t.unstable_IdlePriority, We = t.log, Ge = t.unstable_setDisableYieldValue, Ke = null, qe = null;
	function Je(e) {
		if (typeof We == "function" && Ge(e), qe && typeof qe.setStrictMode == "function") try {
			qe.setStrictMode(Ke, e);
		} catch {}
	}
	var Ye = Math.clz32 ? Math.clz32 : Qe, Xe = Math.log, Ze = Math.LN2;
	function Qe(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Xe(e) / Ze | 0) | 0;
	}
	var $e = 256, et = 262144, tt = 4194304;
	function nt(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function rt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = nt(n))) : i = nt(o) : i = nt(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = nt(n))) : i = nt(o)) : i = nt(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function it(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function at(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function ot() {
		var e = tt;
		return tt <<= 1, !(tt & 62914560) && (tt = 4194304), e;
	}
	function st(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function ct(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function lt(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Ye(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && ut(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function ut(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ye(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function dt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ye(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function ft(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : pt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function pt(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function mt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function ht() {
		var e = E.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : hp(e.type)) : e;
	}
	function gt(e, t) {
		var n = E.p;
		try {
			return E.p = e, t();
		} finally {
			E.p = n;
		}
	}
	var _t = Math.random().toString(36).slice(2), vt = "__reactFiber$" + _t, yt = "__reactProps$" + _t, bt = "__reactContainer$" + _t, xt = "__reactEvents$" + _t, St = "__reactListeners$" + _t, Ct = "__reactHandles$" + _t, wt = "__reactResources$" + _t, Tt = "__reactMarker$" + _t;
	function Et(e) {
		delete e[vt], delete e[yt], delete e[xt], delete e[St], delete e[Ct];
	}
	function Dt(e) {
		var t = e[vt];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[bt] || n[vt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = mf(e); e !== null;) {
					if (n = e[vt]) return n;
					e = mf(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Ot(e) {
		if (e = e[vt] || e[bt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function kt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(a(33));
	}
	function At(e) {
		var t = e[wt];
		return t ||= e[wt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function D(e) {
		e[Tt] = !0;
	}
	var jt = /* @__PURE__ */ new Set(), Mt = {};
	function Nt(e, t) {
		Pt(e, t), Pt(e + "Capture", t);
	}
	function Pt(e, t) {
		for (Mt[e] = t, e = 0; e < t.length; e++) jt.add(t[e]);
	}
	var Ft = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), It = {}, Lt = {};
	function Rt(e) {
		return Me.call(Lt, e) ? !0 : Me.call(It, e) ? !1 : Ft.test(e) ? Lt[e] = !0 : (It[e] = !0, !1);
	}
	function zt(e, t, n) {
		if (Rt(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, "" + n);
			}
		}
	}
	function Bt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function Vt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function Ht(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function Ut(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Wt(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function Gt(e) {
		if (!e._valueTracker) {
			var t = Ut(e) ? "checked" : "value";
			e._valueTracker = Wt(e, t, "" + e[t]);
		}
	}
	function Kt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Ut(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	function qt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Jt = /[\n"\\]/g;
	function Yt(e) {
		return e.replace(Jt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Xt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ht(t)) : e.value !== "" + Ht(t) && (e.value = "" + Ht(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Qt(e, o, Ht(n)) : Qt(e, o, Ht(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Ht(s) : e.removeAttribute("name");
	}
	function Zt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Gt(e);
				return;
			}
			n = n == null ? "" : "" + Ht(n), t = t == null ? n : "" + Ht(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Gt(e);
	}
	function Qt(e, t, n) {
		t === "number" && qt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function $t(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Ht(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function en(e, t, n) {
		t != null && (t = "" + Ht(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Ht(n);
	}
	function tn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(a(92));
				if (ue(r)) {
					if (1 < r.length) throw Error(a(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Ht(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Gt(e);
	}
	function nn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var rn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function an(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || rn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function on(e, t, n) {
		if (t != null && typeof t != "object") throw Error(a(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && an(e, i, r);
		} else for (var o in t) t.hasOwnProperty(o) && an(e, o, t[o]);
	}
	function sn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var cn = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), ln = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function un(e) {
		return ln.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function dn() {}
	var fn = null;
	function pn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var mn = null, hn = null;
	function gn(e) {
		var t = Ot(e);
		if (t && (e = t.stateNode)) {
			var n = e[yt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Xt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Yt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[yt] || null;
								if (!i) throw Error(a(90));
								Xt(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Kt(r);
					}
					break a;
				case "textarea":
					en(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && $t(e, !!n.multiple, t, !1);
			}
		}
	}
	var _n = !1;
	function vn(e, t, n) {
		if (_n) return e(t, n);
		_n = !0;
		try {
			return e(t);
		} finally {
			if (_n = !1, (mn !== null || hn !== null) && (Su(), mn && (t = mn, e = hn, hn = mn = null, gn(t), e))) for (t = 0; t < e.length; t++) gn(e[t]);
		}
	}
	function yn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[yt] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(a(231, t, typeof n));
		return n;
	}
	var bn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, xn = !1;
	if (bn) try {
		var Sn = {};
		Object.defineProperty(Sn, "passive", { get: function() {
			xn = !0;
		} }), window.addEventListener("test", Sn, Sn), window.removeEventListener("test", Sn, Sn);
	} catch {
		xn = !1;
	}
	var O = null, k = null, Cn = null;
	function wn() {
		if (Cn) return Cn;
		var e, t = k, n = t.length, r, i = "value" in O ? O.value : O.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Cn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Tn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function En() {
		return !0;
	}
	function Dn() {
		return !1;
	}
	function On(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? En : Dn, this.isPropagationStopped = Dn, this;
		}
		return h(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = En);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = En);
			},
			persist: function() {},
			isPersistent: En
		}), t;
	}
	var kn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, An = On(kn), jn = h({}, kn, {
		view: 0,
		detail: 0
	}), Mn = On(jn), Nn, Pn, Fn, In = h({}, jn, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: Kn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Fn && (Fn && e.type === "mousemove" ? (Nn = e.screenX - Fn.screenX, Pn = e.screenY - Fn.screenY) : Pn = Nn = 0, Fn = e), Nn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Pn;
		}
	}), Ln = On(In), Rn = On(h({}, In, { dataTransfer: 0 })), zn = On(h({}, jn, { relatedTarget: 0 })), Bn = On(h({}, kn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Vn = On(h({}, kn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Hn = On(h({}, kn, { data: 0 })), A = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, Un = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, Wn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Gn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Wn[e]) ? !!t[e] : !1;
	}
	function Kn() {
		return Gn;
	}
	var qn = On(h({}, jn, {
		key: function(e) {
			if (e.key) {
				var t = A[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Tn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Un[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Kn,
		charCode: function(e) {
			return e.type === "keypress" ? Tn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Tn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Jn = On(h({}, In, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), Yn = On(h({}, jn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Kn
	})), Xn = On(h({}, kn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Zn = On(h({}, In, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Qn = On(h({}, kn, {
		newState: 0,
		oldState: 0
	})), $n = [
		9,
		13,
		27,
		32
	], er = bn && "CompositionEvent" in window, tr = null;
	bn && "documentMode" in document && (tr = document.documentMode);
	var nr = bn && "TextEvent" in window && !tr, rr = bn && (!er || tr && 8 < tr && 11 >= tr), ir = " ", ar = !1;
	function or(e, t) {
		switch (e) {
			case "keyup": return $n.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function sr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var j = !1;
	function cr(e, t) {
		switch (e) {
			case "compositionend": return sr(t);
			case "keypress": return t.which === 32 ? (ar = !0, ir) : null;
			case "textInput": return e = t.data, e === ir && ar ? null : e;
			default: return null;
		}
	}
	function lr(e, t) {
		if (j) return e === "compositionend" || !er && or(e, t) ? (e = wn(), Cn = k = O = null, j = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return rr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var ur = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function dr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!ur[e.type] : t === "textarea";
	}
	function fr(e, t, n, r) {
		mn ? hn ? hn.push(r) : hn = [r] : mn = r, t = Od(t, "onChange"), 0 < t.length && (n = new An("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var pr = null, mr = null;
	function hr(e) {
		xd(e, 0);
	}
	function gr(e) {
		if (Kt(kt(e))) return e;
	}
	function _r(e, t) {
		if (e === "change") return t;
	}
	var vr = !1;
	if (bn) {
		var yr;
		if (bn) {
			var br = "oninput" in document;
			if (!br) {
				var xr = document.createElement("div");
				xr.setAttribute("oninput", "return;"), br = typeof xr.oninput == "function";
			}
			yr = br;
		} else yr = !1;
		vr = yr && (!document.documentMode || 9 < document.documentMode);
	}
	function Sr() {
		pr && (pr.detachEvent("onpropertychange", Cr), mr = pr = null);
	}
	function Cr(e) {
		if (e.propertyName === "value" && gr(mr)) {
			var t = [];
			fr(t, mr, e, pn(e)), vn(hr, t);
		}
	}
	function wr(e, t, n) {
		e === "focusin" ? (Sr(), pr = t, mr = n, pr.attachEvent("onpropertychange", Cr)) : e === "focusout" && Sr();
	}
	function Tr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return gr(mr);
	}
	function Er(e, t) {
		if (e === "click") return gr(t);
	}
	function Dr(e, t) {
		if (e === "input" || e === "change") return gr(t);
	}
	function Or(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var kr = typeof Object.is == "function" ? Object.is : Or;
	function Ar(e, t) {
		if (kr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Me.call(t, i) || !kr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function jr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Mr(e, t) {
		var n = jr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = jr(n);
		}
	}
	function Nr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Nr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Pr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = qt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = qt(e.document);
		}
		return t;
	}
	function Fr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Ir = bn && "documentMode" in document && 11 >= document.documentMode, Lr = null, Rr = null, zr = null, Br = !1;
	function Vr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Br || Lr == null || Lr !== qt(r) || (r = Lr, "selectionStart" in r && Fr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), zr && Ar(zr, r) || (zr = r, r = Od(Rr, "onSelect"), 0 < r.length && (t = new An("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Lr)));
	}
	function Hr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Ur = {
		animationend: Hr("Animation", "AnimationEnd"),
		animationiteration: Hr("Animation", "AnimationIteration"),
		animationstart: Hr("Animation", "AnimationStart"),
		transitionrun: Hr("Transition", "TransitionRun"),
		transitionstart: Hr("Transition", "TransitionStart"),
		transitioncancel: Hr("Transition", "TransitionCancel"),
		transitionend: Hr("Transition", "TransitionEnd")
	}, Wr = {}, Gr = {};
	bn && (Gr = document.createElement("div").style, "AnimationEvent" in window || (delete Ur.animationend.animation, delete Ur.animationiteration.animation, delete Ur.animationstart.animation), "TransitionEvent" in window || delete Ur.transitionend.transition);
	function Kr(e) {
		if (Wr[e]) return Wr[e];
		if (!Ur[e]) return e;
		var t = Ur[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Gr) return Wr[e] = t[n];
		return e;
	}
	var qr = Kr("animationend"), Jr = Kr("animationiteration"), Yr = Kr("animationstart"), Xr = Kr("transitionrun"), Zr = Kr("transitionstart"), Qr = Kr("transitioncancel"), $r = Kr("transitionend"), ei = /* @__PURE__ */ new Map(), ti = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	ti.push("scrollEnd");
	function ni(e, t) {
		ei.set(e, t), Nt(t, [e]);
	}
	var ri = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, ii = [], ai = 0, oi = 0;
	function si() {
		for (var e = ai, t = oi = ai = 0; t < e;) {
			var n = ii[t];
			ii[t++] = null;
			var r = ii[t];
			ii[t++] = null;
			var i = ii[t];
			ii[t++] = null;
			var a = ii[t];
			if (ii[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && di(n, i, a);
		}
	}
	function ci(e, t, n, r) {
		ii[ai++] = e, ii[ai++] = t, ii[ai++] = n, ii[ai++] = r, oi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function li(e, t, n, r) {
		return ci(e, t, n, r), fi(e);
	}
	function ui(e, t) {
		return ci(e, null, null, t), fi(e);
	}
	function di(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ye(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function fi(e) {
		if (50 < pu) throw pu = 0, mu = null, Error(a(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var pi = {};
	function mi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function hi(e, t, n, r) {
		return new mi(e, t, n, r);
	}
	function gi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function _i(e, t) {
		var n = e.alternate;
		return n === null ? (n = hi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function vi(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function yi(e, t, n, r, i, o) {
		var s = 0;
		if (r = e, typeof e == "function") gi(e) && (s = 1);
		else if (typeof e == "string") s = Gf(e, n, _e.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case w: return e = hi(31, n, t, i), e.elementType = w, e.lanes = o, e;
			case y: return bi(n.children, i, o, t);
			case b:
				s = 8, i |= 24;
				break;
			case x: return e = hi(12, n, t, i | 2), e.elementType = x, e.lanes = o, e;
			case C: return e = hi(13, n, t, i), e.elementType = C, e.lanes = o, e;
			case ne: return e = hi(19, n, t, i), e.elementType = ne, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case te:
						s = 10;
						break a;
					case ee:
						s = 9;
						break a;
					case S:
						s = 11;
						break a;
					case re:
						s = 14;
						break a;
					case ie:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(a(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = hi(s, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function bi(e, t, n, r) {
		return e = hi(7, e, r, t), e.lanes = n, e;
	}
	function xi(e, t, n) {
		return e = hi(6, e, null, t), e.lanes = n, e;
	}
	function Si(e) {
		var t = hi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Ci(e, t, n) {
		return t = hi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var wi = /* @__PURE__ */ new WeakMap();
	function Ti(e, t) {
		if (typeof e == "object" && e) {
			var n = wi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: je(t)
			}, wi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: je(t)
		};
	}
	var Ei = [], Di = 0, Oi = null, ki = 0, Ai = [], M = 0, ji = null, Mi = 1, Ni = "";
	function Pi(e, t) {
		Ei[Di++] = ki, Ei[Di++] = Oi, Oi = e, ki = t;
	}
	function Fi(e, t, n) {
		Ai[M++] = Mi, Ai[M++] = Ni, Ai[M++] = ji, ji = e;
		var r = Mi;
		e = Ni;
		var i = 32 - Ye(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ye(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Mi = 1 << 32 - Ye(t) + i | n << i | r, Ni = a + e;
		} else Mi = 1 << a | n << i | r, Ni = e;
	}
	function Ii(e) {
		e.return !== null && (Pi(e, 1), Fi(e, 1, 0));
	}
	function Li(e) {
		for (; e === Oi;) Oi = Ei[--Di], Ei[Di] = null, ki = Ei[--Di], Ei[Di] = null;
		for (; e === ji;) ji = Ai[--M], Ai[M] = null, Ni = Ai[--M], Ai[M] = null, Mi = Ai[--M], Ai[M] = null;
	}
	function Ri(e, t) {
		Ai[M++] = Mi, Ai[M++] = Ni, Ai[M++] = ji, Mi = t.id, Ni = t.overflow, ji = e;
	}
	var zi = null, Bi = null, N = !1, Vi = null, Hi = !1, Ui = Error(a(519));
	function Wi(e) {
		throw Xi(Ti(Error(a(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Ui;
	}
	function Gi(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[vt] = e, t[yt] = r, n) {
			case "dialog":
				X("cancel", t), X("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				X("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < yd.length; n++) X(yd[n], t);
				break;
			case "source":
				X("error", t);
				break;
			case "img":
			case "image":
			case "link":
				X("error", t), X("load", t);
				break;
			case "details":
				X("toggle", t);
				break;
			case "input":
				X("invalid", t), Zt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				X("invalid", t);
				break;
			case "textarea": X("invalid", t), tn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Pd(t.textContent, n) ? (r.popover != null && (X("beforetoggle", t), X("toggle", t)), r.onScroll != null && X("scroll", t), r.onScrollEnd != null && X("scrollend", t), r.onClick != null && (t.onclick = dn), t = !0) : t = !1, t || Wi(e, !0);
	}
	function Ki(e) {
		for (zi = e.return; zi;) switch (zi.tag) {
			case 5:
			case 31:
			case 13:
				Hi = !1;
				return;
			case 27:
			case 3:
				Hi = !0;
				return;
			default: zi = zi.return;
		}
	}
	function qi(e) {
		if (e !== zi) return !1;
		if (!N) return Ki(e), N = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || Kd(e.type, e.memoizedProps)), n = !n), n && Bi && Wi(e), Ki(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(a(317));
			Bi = pf(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(a(317));
			Bi = pf(e);
		} else t === 27 ? (t = Bi, ef(e.type) ? (e = ff, ff = null, Bi = e) : Bi = t) : Bi = zi ? df(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Ji() {
		Bi = zi = null, N = !1;
	}
	function Yi() {
		var e = Vi;
		return e !== null && (eu === null ? eu = e : eu.push.apply(eu, e), Vi = null), e;
	}
	function Xi(e) {
		Vi === null ? Vi = [e] : Vi.push(e);
	}
	var Zi = me(null), Qi = null, $i = null;
	function ea(e, t, n) {
		ge(Zi, t._currentValue), t._currentValue = n;
	}
	function ta(e) {
		e._currentValue = Zi.current, he(Zi);
	}
	function na(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function ra(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var o = i.dependencies;
			if (o !== null) {
				var s = i.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = i;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), na(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (i.tag === 18) {
				if (s = i.return, s === null) throw Error(a(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), na(s, n, e), s = null;
			} else s = i.child;
			if (s !== null) s.return = i;
			else for (s = i; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (i = s.sibling, i !== null) {
					i.return = s.return, s = i;
					break;
				}
				s = s.return;
			}
			i = s;
		}
	}
	function ia(e, t, n, r) {
		e = null;
		for (var i = t, o = !1; i !== null;) {
			if (!o) {
				if (i.flags & 524288) o = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var s = i.alternate;
				if (s === null) throw Error(a(387));
				if (s = s.memoizedProps, s !== null) {
					var c = i.type;
					kr(i.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (i === be.current) {
				if (s = i.alternate, s === null) throw Error(a(387));
				s.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [$f] : e.push($f));
			}
			i = i.return;
		}
		e !== null && ra(t, e, n, r), t.flags |= 262144;
	}
	function aa(e) {
		for (e = e.firstContext; e !== null;) {
			if (!kr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function oa(e) {
		Qi = e, $i = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function sa(e) {
		return la(Qi, e);
	}
	function ca(e, t) {
		return Qi === null && oa(e), la(e, t);
	}
	function la(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, $i === null) {
			if (e === null) throw Error(a(308));
			$i = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else $i = $i.next = t;
		return n;
	}
	var ua = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, da = t.unstable_scheduleCallback, fa = t.unstable_NormalPriority, pa = {
		$$typeof: te,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ma() {
		return {
			controller: new ua(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function ha(e) {
		e.refCount--, e.refCount === 0 && da(fa, function() {
			e.controller.abort();
		});
	}
	var ga = null, _a = 0, va = 0, ya = null;
	function ba(e, t) {
		if (ga === null) {
			var n = ga = [];
			_a = 0, va = pd(), ya = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return _a++, t.then(xa, xa), t;
	}
	function xa() {
		if (--_a === 0 && ga !== null) {
			ya !== null && (ya.status = "fulfilled");
			var e = ga;
			ga = null, va = 0, ya = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Sa(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Ca = T.S;
	T.S = function(e, t) {
		J = Le(), typeof t == "object" && t && typeof t.then == "function" && ba(e, t), Ca !== null && Ca(e, t);
	};
	var wa = me(null);
	function Ta() {
		var e = wa.current;
		return e === null ? Hl.pooledCache : e;
	}
	function Ea(e, t) {
		t === null ? ge(wa, wa.current) : ge(wa, t.pool);
	}
	function Da() {
		var e = Ta();
		return e === null ? null : {
			parent: pa._currentValue,
			pool: e
		};
	}
	var Oa = Error(a(460)), ka = Error(a(474)), Aa = Error(a(542)), ja = { then: function() {} };
	function Ma(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Na(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(dn, dn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, La(e), e;
			default:
				if (typeof t.status == "string") t.then(dn, dn);
				else {
					if (e = Hl, e !== null && 100 < e.shellSuspendCounter) throw Error(a(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, La(e), e;
				}
				throw Fa = t, Oa;
		}
	}
	function Pa(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Fa = e, Oa) : e;
		}
	}
	var Fa = null;
	function Ia() {
		if (Fa === null) throw Error(a(459));
		var e = Fa;
		return Fa = null, e;
	}
	function La(e) {
		if (e === Oa || e === Aa) throw Error(a(483));
	}
	var Ra = null, za = 0;
	function Ba(e) {
		var t = za;
		return za += 1, Ra === null && (Ra = []), Na(Ra, e, t);
	}
	function Va(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Ha(e, t) {
		throw t.$$typeof === g ? Error(a(525)) : (e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Ua(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function i(e, t) {
			return e = _i(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = xi(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === ie && Pa(a) === t.type) ? (t = i(t, n.props), Va(t, n), t.return = e, t) : (t = yi(n.type, n.key, n.props, null, e.mode, r), Va(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Ci(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, a) {
			return t === null || t.tag !== 7 ? (t = bi(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = xi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case _: return n = yi(t.type, t.key, t.props, null, e.mode, n), Va(n, t), n.return = e, n;
					case v: return t = Ci(t, e.mode, n), t.return = e, t;
					case ie: return t = Pa(t), f(e, t, n);
				}
				if (ue(t) || se(t)) return t = bi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Ba(t), n);
				if (t.$$typeof === te) return f(e, ca(e, t), n);
				Ha(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case _: return n.key === i ? l(e, t, n, r) : null;
					case v: return n.key === i ? u(e, t, n, r) : null;
					case ie: return n = Pa(n), p(e, t, n, r);
				}
				if (ue(n) || se(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Ba(n), r);
				if (n.$$typeof === te) return p(e, t, ca(e, n), r);
				Ha(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case _: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case v: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case ie: return r = Pa(r), m(e, t, n, r, i);
				}
				if (ue(r) || se(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Ba(r), i);
				if (r.$$typeof === te) return m(e, t, n, ca(t, r), i);
				Ha(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), N && Pi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return N && Pi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), N && Pi(i, h), l;
		}
		function g(i, s, c, l) {
			if (c == null) throw Error(a(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(i, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(i, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(i, h), N && Pi(i, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(i, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return N && Pi(i, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, i, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(i, e);
			}), N && Pi(i, g), u;
		}
		function b(e, r, o, c) {
			if (typeof o == "object" && o && o.type === y && o.key === null && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case _:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === y) {
										if (r.tag === 7) {
											n(e, r.sibling), c = i(r, o.props.children), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === ie && Pa(l) === r.type) {
										n(e, r.sibling), c = i(r, o.props), Va(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === y ? (c = bi(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = yi(o.type, o.key, o.props, null, e.mode, c), Va(c, o), c.return = e, e = c);
						}
						return s(e);
					case v:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = i(r, o.children || []), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Ci(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case ie: return o = Pa(o), b(e, r, o, c);
				}
				if (ue(o)) return h(e, r, o, c);
				if (se(o)) {
					if (l = se(o), typeof l != "function") throw Error(a(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return b(e, r, Ba(o), c);
				if (o.$$typeof === te) return b(e, r, ca(e, o), c);
				Ha(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = i(r, o), c.return = e, e = c) : (n(e, r), c = xi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				za = 0;
				var i = b(e, t, n, r);
				return Ra = null, i;
			} catch (t) {
				if (t === Oa || t === Aa) throw t;
				var a = hi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Wa = Ua(!0), Ga = Ua(!1), Ka = !1;
	function qa(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function Ja(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Ya(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Xa(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, U & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = fi(e), di(e, null, n), t;
		}
		return ci(e, r, t, n), fi(e);
	}
	function Za(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, dt(e, n);
		}
	}
	function Qa(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var $a = !1;
	function eo() {
		if ($a) {
			var e = ya;
			if (e !== null) throw e;
		}
	}
	function to(e, t, n, r) {
		$a = !1;
		var i = e.updateQueue;
		Ka = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (G & f) === f : (r & f) === f) {
					f !== 0 && f === va && ($a = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var m = e, g = s;
						f = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (m = g.payload, typeof m == "function") {
									d = m.call(_, d, f);
									break a;
								}
								d = m;
								break a;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = g.payload, f = typeof m == "function" ? m.call(_, d, f) : m, f == null) break a;
								d = h({}, d, f);
								break a;
							case 2: Ka = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Yl |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function no(e, t) {
		if (typeof e != "function") throw Error(a(191, e));
		e.call(t);
	}
	function ro(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) no(n[e], t);
	}
	var io = me(null), ao = me(0);
	function oo(e, t) {
		e = Jl, ge(ao, e), ge(io, t), Jl = e | t.baseLanes;
	}
	function so() {
		ge(ao, Jl), ge(io, io.current);
	}
	function co() {
		Jl = ao.current, he(io), he(ao);
	}
	var lo = me(null), uo = null;
	function fo(e) {
		var t = e.alternate;
		ge(_o, _o.current & 1), ge(lo, e), uo === null && (t === null || io.current !== null || t.memoizedState !== null) && (uo = e);
	}
	function po(e) {
		ge(_o, _o.current), ge(lo, e), uo === null && (uo = e);
	}
	function mo(e) {
		e.tag === 22 ? (ge(_o, _o.current), ge(lo, e), uo === null && (uo = e)) : ho(e);
	}
	function ho() {
		ge(_o, _o.current), ge(lo, lo.current);
	}
	function go(e) {
		he(lo), uo === e && (uo = null), he(_o);
	}
	var _o = me(0);
	function vo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || cf(n) || lf(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var yo = 0, P = null, bo = null, xo = null, So = !1, Co = !1, wo = !1, To = 0, Eo = 0, Do = null, Oo = 0;
	function ko() {
		throw Error(a(321));
	}
	function Ao(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!kr(e[n], t[n])) return !1;
		return !0;
	}
	function jo(e, t, n, r, i, a) {
		return yo = a, P = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, T.H = e === null || e.memoizedState === null ? Us : B, wo = !1, a = n(r, i), wo = !1, Co && (a = No(t, n, r, i)), Mo(e), a;
	}
	function Mo(e) {
		T.H = Hs;
		var t = bo !== null && bo.next !== null;
		if (yo = 0, xo = bo = P = null, So = !1, Eo = 0, Do = null, t) throw Error(a(300));
		e === null || oc || (e = e.dependencies, e !== null && aa(e) && (oc = !0));
	}
	function No(e, t, n, r) {
		P = e;
		var i = 0;
		do {
			if (Co && (Do = null), Eo = 0, Co = !1, 25 <= i) throw Error(a(301));
			if (i += 1, xo = bo = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			T.H = Ws, o = t(n, r);
		} while (Co);
		return o;
	}
	function Po() {
		var e = T.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? Vo(t) : t, e = e.useState()[0], (bo === null ? null : bo.memoizedState) !== e && (P.flags |= 1024), t;
	}
	function Fo() {
		var e = To !== 0;
		return To = 0, e;
	}
	function Io(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Lo(e) {
		if (So) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			So = !1;
		}
		yo = 0, xo = bo = P = null, Co = !1, Eo = To = 0, Do = null;
	}
	function Ro() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return xo === null ? P.memoizedState = xo = e : xo = xo.next = e, xo;
	}
	function zo() {
		if (bo === null) {
			var e = P.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = bo.next;
		var t = xo === null ? P.memoizedState : xo.next;
		if (t !== null) xo = t, bo = e;
		else {
			if (e === null) throw P.alternate === null ? Error(a(467)) : Error(a(310));
			bo = e, e = {
				memoizedState: bo.memoizedState,
				baseState: bo.baseState,
				baseQueue: bo.baseQueue,
				queue: bo.queue,
				next: null
			}, xo === null ? P.memoizedState = xo = e : xo = xo.next = e;
		}
		return xo;
	}
	function Bo() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function Vo(e) {
		var t = Eo;
		return Eo += 1, Do === null && (Do = []), e = Na(Do, e, t), t = P, (xo === null ? t.memoizedState : xo.next) === null && (t = t.alternate, T.H = t === null || t.memoizedState === null ? Us : B), e;
	}
	function Ho(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return Vo(e);
			if (e.$$typeof === te) return sa(e);
		}
		throw Error(a(438, String(e)));
	}
	function Uo(e) {
		var t = null, n = P.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = P.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = Bo(), P.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ae;
		return t.index++, n;
	}
	function Wo(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Go(e) {
		return Ko(zo(), bo, e);
	}
	function Ko(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(a(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (i !== null) {
				var s = i.next;
				i.next = o.next, o.next = s;
			}
			t.baseQueue = i = o, r.pending = null;
		}
		if (o = e.baseState, i === null) e.memoizedState = o;
		else {
			t = i.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (yo & f) === f : (G & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === va && (d = !0);
					else if ((yo & p) === p) {
						u = u.next, p === va && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, P.lanes |= p, Yl |= p;
					f = u.action, wo && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, P.lanes |= f, Yl |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !kr(o, e.memoizedState) && (oc = !0, d && (n = ya, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function qo(e) {
		var t = zo(), n = t.queue;
		if (n === null) throw Error(a(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, o = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var s = i = i.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== i);
			kr(o, t.memoizedState) || (oc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Jo(e, t, n) {
		var r = P, i = zo(), o = N;
		if (o) {
			if (n === void 0) throw Error(a(407));
			n = n();
		} else n = t();
		var s = !kr((bo || i).memoizedState, n);
		if (s && (i.memoizedState = n, oc = !0), i = i.queue, vs(Zo.bind(null, r, i, e), [e]), i.getSnapshot !== t || s || xo !== null && xo.memoizedState.tag & 1) {
			if (r.flags |= 2048, ps(9, { destroy: void 0 }, Xo.bind(null, r, i, n, t), null), Hl === null) throw Error(a(349));
			o || yo & 127 || Yo(r, t, n);
		}
		return n;
	}
	function Yo(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = P.updateQueue, t === null ? (t = Bo(), P.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Xo(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Qo(t) && $o(e);
	}
	function Zo(e, t, n) {
		return n(function() {
			Qo(t) && $o(e);
		});
	}
	function Qo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !kr(e, n);
		} catch {
			return !0;
		}
	}
	function $o(e) {
		var t = ui(e, 2);
		t !== null && _u(t, e, 2);
	}
	function es(e) {
		var t = Ro();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), wo) {
				Je(!0);
				try {
					n();
				} finally {
					Je(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Wo,
			lastRenderedState: e
		}, t;
	}
	function ts(e, t, n, r) {
		return e.baseState = n, Ko(e, bo, typeof r == "function" ? r : Wo);
	}
	function ns(e, t, n, r, i) {
		if (zs(e)) throw Error(a(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			T.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, F(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function F(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = T.T, o = {};
			T.T = o;
			try {
				var s = n(i, r), c = T.S;
				c !== null && c(o, s), rs(e, t, s);
			} catch (n) {
				as(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), T.T = a;
			}
		} else try {
			a = n(i, r), rs(e, t, a);
		} catch (n) {
			as(e, t, n);
		}
	}
	function rs(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			is(e, t, n);
		}, function(n) {
			return as(e, t, n);
		}) : is(e, t, n);
	}
	function is(e, t, n) {
		t.status = "fulfilled", t.value = n, os(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, F(e, n)));
	}
	function as(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, os(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function os(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function ss(e, t) {
		return t;
	}
	function cs(e, t) {
		if (N) {
			var n = Hl.formState;
			if (n !== null) {
				a: {
					var r = P;
					if (N) {
						if (Bi) {
							b: {
								for (var i = Bi, a = Hi; i.nodeType !== 8;) if (!a || (i = df(i.nextSibling), i === null)) {
									i = null;
									break b;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								Bi = df(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Wi(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Ro(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ss,
			lastRenderedState: t
		}, n.queue = r, n = Is.bind(null, P, r), r.dispatch = n, r = es(!1), a = Rs.bind(null, P, !1, r.queue), r = Ro(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = ns.bind(null, P, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function ls(e) {
		return us(zo(), bo, e);
	}
	function us(e, t, n) {
		if (t = Ko(e, t, ss)[0], e = Go(Wo)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = Vo(t);
		} catch (e) {
			throw e === Oa ? Aa : e;
		}
		else r = t;
		t = zo();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (P.flags |= 2048, ps(9, { destroy: void 0 }, ds.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function ds(e, t) {
		e.action = t;
	}
	function fs(e) {
		var t = zo(), n = bo;
		if (n !== null) return us(t, n, e);
		zo(), t = t.memoizedState, n = zo();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function ps(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = P.updateQueue, t === null && (t = Bo(), P.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function ms() {
		return zo().memoizedState;
	}
	function hs(e, t, n, r) {
		var i = Ro();
		P.flags |= e, i.memoizedState = ps(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function gs(e, t, n, r) {
		var i = zo();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		bo !== null && r !== null && Ao(r, bo.memoizedState.deps) ? i.memoizedState = ps(t, a, n, r) : (P.flags |= e, i.memoizedState = ps(1 | t, a, n, r));
	}
	function _s(e, t) {
		hs(8390656, 8, e, t);
	}
	function vs(e, t) {
		gs(2048, 8, e, t);
	}
	function ys(e) {
		P.flags |= 4;
		var t = P.updateQueue;
		if (t === null) t = Bo(), P.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function bs(e) {
		var t = zo().memoizedState;
		return ys({
			ref: t,
			nextImpl: e
		}), function() {
			if (U & 2) throw Error(a(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function xs(e, t) {
		return gs(4, 2, e, t);
	}
	function Ss(e, t) {
		return gs(4, 4, e, t);
	}
	function Cs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function ws(e, t, n) {
		n = n == null ? null : n.concat([e]), gs(4, 4, Cs.bind(null, t, e), n);
	}
	function I() {}
	function Ts(e, t) {
		var n = zo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Ao(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function L(e, t) {
		var n = zo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Ao(t, r[1])) return r[0];
		if (r = e(), wo) {
			Je(!0);
			try {
				e();
			} finally {
				Je(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Es(e, t, n) {
		return n === void 0 || yo & 1073741824 && !(G & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = gu(), P.lanes |= e, Yl |= e, n);
	}
	function R(e, t, n, r) {
		return kr(n, t) ? n : io.current === null ? !(yo & 42) || yo & 1073741824 && !(G & 261930) ? (oc = !0, e.memoizedState = n) : (e = gu(), P.lanes |= e, Yl |= e, t) : (e = Es(e, n, r), kr(e, t) || (oc = !0), e);
	}
	function Ds(e, t, n, r, i) {
		var a = E.p;
		E.p = a !== 0 && 8 > a ? a : 8;
		var o = T.T, s = {};
		T.T = s, Rs(e, !1, t, n);
		try {
			var c = i(), l = T.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Ls(e, t, Sa(c, r), hu(e)) : Ls(e, t, r, hu(e));
		} catch (n) {
			Ls(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, hu());
		} finally {
			E.p = a, o !== null && s.types !== null && (o.types = s.types), T.T = o;
		}
	}
	function Os() {}
	function ks(e, t, n, r) {
		if (e.tag !== 5) throw Error(a(476));
		var i = As(e).queue;
		Ds(e, i, t, de, n === null ? Os : function() {
			return js(e), n(r);
		});
	}
	function As(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: de,
			baseState: de,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Wo,
				lastRenderedState: de
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Wo,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function js(e) {
		var t = As(e);
		t.next === null && (t = e.alternate.memoizedState), Ls(e, t.next.queue, {}, hu());
	}
	function Ms() {
		return sa($f);
	}
	function Ns() {
		return zo().memoizedState;
	}
	function z() {
		return zo().memoizedState;
	}
	function Ps(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = hu();
					e = Ya(n);
					var r = Xa(t, e, n);
					r !== null && (_u(r, t, n), Za(r, t, n)), t = { cache: ma() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Fs(e, t, n) {
		var r = hu();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, zs(e) ? Bs(t, n) : (n = li(e, t, n, r), n !== null && (_u(n, e, r), Vs(n, t, r)));
	}
	function Is(e, t, n) {
		Ls(e, t, n, hu());
	}
	function Ls(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (zs(e)) Bs(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, kr(s, o)) return ci(e, t, i, 0), Hl === null && si(), !1;
			} catch {}
			if (n = li(e, t, i, r), n !== null) return _u(n, e, r), Vs(n, t, r), !0;
		}
		return !1;
	}
	function Rs(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: pd(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, zs(e)) {
			if (t) throw Error(a(479));
		} else t = li(e, n, r, 2), t !== null && _u(t, e, 2);
	}
	function zs(e) {
		var t = e.alternate;
		return e === P || t !== null && t === P;
	}
	function Bs(e, t) {
		Co = So = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Vs(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, dt(e, n);
		}
	}
	var Hs = {
		readContext: sa,
		use: Ho,
		useCallback: ko,
		useContext: ko,
		useEffect: ko,
		useImperativeHandle: ko,
		useLayoutEffect: ko,
		useInsertionEffect: ko,
		useMemo: ko,
		useReducer: ko,
		useRef: ko,
		useState: ko,
		useDebugValue: ko,
		useDeferredValue: ko,
		useTransition: ko,
		useSyncExternalStore: ko,
		useId: ko,
		useHostTransitionStatus: ko,
		useFormState: ko,
		useActionState: ko,
		useOptimistic: ko,
		useMemoCache: ko,
		useCacheRefresh: ko
	};
	Hs.useEffectEvent = ko;
	var Us = {
		readContext: sa,
		use: Ho,
		useCallback: function(e, t) {
			return Ro().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: sa,
		useEffect: _s,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), hs(4194308, 4, Cs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return hs(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			hs(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Ro();
			t = t === void 0 ? null : t;
			var r = e();
			if (wo) {
				Je(!0);
				try {
					e();
				} finally {
					Je(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Ro();
			if (n !== void 0) {
				var i = n(t);
				if (wo) {
					Je(!0);
					try {
						n(t);
					} finally {
						Je(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Fs.bind(null, P, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Ro();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = es(e);
			var t = e.queue, n = Is.bind(null, P, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: I,
		useDeferredValue: function(e, t) {
			return Es(Ro(), e, t);
		},
		useTransition: function() {
			var e = es(!1);
			return e = Ds.bind(null, P, e.queue, !0, !1), Ro().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = P, i = Ro();
			if (N) {
				if (n === void 0) throw Error(a(407));
				n = n();
			} else {
				if (n = t(), Hl === null) throw Error(a(349));
				G & 127 || Yo(r, t, n);
			}
			i.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return i.queue = o, _s(Zo.bind(null, r, o, e), [e]), r.flags |= 2048, ps(9, { destroy: void 0 }, Xo.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Ro(), t = Hl.identifierPrefix;
			if (N) {
				var n = Ni, r = Mi;
				n = (r & ~(1 << 32 - Ye(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = To++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Oo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Ms,
		useFormState: cs,
		useActionState: cs,
		useOptimistic: function(e) {
			var t = Ro();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Rs.bind(null, P, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Uo,
		useCacheRefresh: function() {
			return Ro().memoizedState = Ps.bind(null, P);
		},
		useEffectEvent: function(e) {
			var t = Ro(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (U & 2) throw Error(a(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, B = {
		readContext: sa,
		use: Ho,
		useCallback: Ts,
		useContext: sa,
		useEffect: vs,
		useImperativeHandle: ws,
		useInsertionEffect: xs,
		useLayoutEffect: Ss,
		useMemo: L,
		useReducer: Go,
		useRef: ms,
		useState: function() {
			return Go(Wo);
		},
		useDebugValue: I,
		useDeferredValue: function(e, t) {
			return R(zo(), bo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Go(Wo)[0], t = zo().memoizedState;
			return [typeof e == "boolean" ? e : Vo(e), t];
		},
		useSyncExternalStore: Jo,
		useId: Ns,
		useHostTransitionStatus: Ms,
		useFormState: ls,
		useActionState: ls,
		useOptimistic: function(e, t) {
			return ts(zo(), bo, e, t);
		},
		useMemoCache: Uo,
		useCacheRefresh: z
	};
	B.useEffectEvent = bs;
	var Ws = {
		readContext: sa,
		use: Ho,
		useCallback: Ts,
		useContext: sa,
		useEffect: vs,
		useImperativeHandle: ws,
		useInsertionEffect: xs,
		useLayoutEffect: Ss,
		useMemo: L,
		useReducer: qo,
		useRef: ms,
		useState: function() {
			return qo(Wo);
		},
		useDebugValue: I,
		useDeferredValue: function(e, t) {
			var n = zo();
			return bo === null ? Es(n, e, t) : R(n, bo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = qo(Wo)[0], t = zo().memoizedState;
			return [typeof e == "boolean" ? e : Vo(e), t];
		},
		useSyncExternalStore: Jo,
		useId: Ns,
		useHostTransitionStatus: Ms,
		useFormState: fs,
		useActionState: fs,
		useOptimistic: function(e, t) {
			var n = zo();
			return bo === null ? (n.baseState = e, [e, n.queue.dispatch]) : ts(n, bo, e, t);
		},
		useMemoCache: Uo,
		useCacheRefresh: z
	};
	Ws.useEffectEvent = bs;
	function Gs(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : h({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Ks = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = hu(), i = Ya(r);
			i.payload = t, n != null && (i.callback = n), t = Xa(e, i, r), t !== null && (_u(t, e, r), Za(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = hu(), i = Ya(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Xa(e, i, r), t !== null && (_u(t, e, r), Za(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = hu(), r = Ya(n);
			r.tag = 2, t != null && (r.callback = t), t = Xa(e, r, n), t !== null && (_u(t, e, n), Za(t, e, n));
		}
	};
	function qs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Ar(n, r) || !Ar(i, a) : !0;
	}
	function Js(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ks.enqueueReplaceState(t, t.state, null);
	}
	function Ys(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = h({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Xs(e) {
		ri(e);
	}
	function Zs(e) {
		console.error(e);
	}
	function Qs(e) {
		ri(e);
	}
	function $s(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function ec(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function tc(e, t, n) {
		return n = Ya(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			$s(e, t);
		}, n;
	}
	function nc(e) {
		return e = Ya(e), e.tag = 3, e;
	}
	function rc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				ec(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			ec(t, n, r), typeof i != "function" && (au === null ? au = /* @__PURE__ */ new Set([this]) : au.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function ic(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ia(t, n, i, !0), n = lo.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return uo === null ? ku() : n.alternate === null && K === 0 && (K = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === ja ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), qu(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === ja ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), qu(e, r, i)), !1;
				}
				throw Error(a(435, n.tag));
			}
			return qu(e, r, i), ku(), !1;
		}
		if (N) return t = lo.current, t === null ? (r !== Ui && (t = Error(a(423), { cause: r }), Xi(Ti(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = Ti(r, n), i = tc(e.stateNode, r, i), Qa(e, i), K !== 4 && (K = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== Ui && (e = Error(a(422), { cause: r }), Xi(Ti(e, n)))), !1;
		var o = Error(a(520), { cause: r });
		if (o = Ti(o, n), q === null ? q = [o] : q.push(o), K !== 4 && (K = 2), t === null) return !0;
		r = Ti(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = tc(n.stateNode, r, e), Qa(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (au === null || !au.has(o)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = nc(i), rc(i, e, n, r), Qa(n, i), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var ac = Error(a(461)), oc = !1;
	function sc(e, t, n, r) {
		t.child = e === null ? Ga(t, null, n, r) : Wa(t, e.child, n, r);
	}
	function cc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return oa(t), r = jo(e, t, n, o, a, i), s = Fo(), e !== null && !oc ? (Io(e, t, i), Ac(e, t, i)) : (N && s && Ii(t), t.flags |= 1, sc(e, t, r, i), t.child);
	}
	function lc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !gi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, uc(e, t, a, r, i)) : (e = yi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !jc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Ar : n, n(o, r) && e.ref === t.ref) return Ac(e, t, i);
		}
		return t.flags |= 1, e = _i(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function uc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Ar(a, r) && e.ref === t.ref) {
				if (oc = !1, t.pendingProps = r = a, jc(e, i)) e.flags & 131072 && (oc = !0);
				else return t.lanes = e.lanes, Ac(e, t, i);
			}
		}
		return gc(e, t, n, r, i);
	}
	function dc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return pc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ea(t, a === null ? null : a.cachePool), a === null ? so() : oo(t, a), mo(t);
			else return r = t.lanes = 536870912, pc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ea(t, null), so(), ho(t)) : (Ea(t, a.cachePool), oo(t, a), ho(t), t.memoizedState = null);
		return sc(e, t, i, n), t.child;
	}
	function fc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function pc(e, t, n, r, i) {
		var a = Ta();
		return a = a === null ? null : {
			parent: pa._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ea(t, null), so(), mo(t), e !== null && ia(e, t, r, !0), t.childLanes = i, null;
	}
	function mc(e, t) {
		return t = Tc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function V(e, t, n) {
		return Wa(t, e.child, null, n), e = mc(t, t.pendingProps), e.flags |= 2, go(t), t.memoizedState = null, e;
	}
	function H(e, t, n) {
		var r = t.pendingProps, i = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (N) {
				if (r.mode === "hidden") return e = mc(t, r), t.lanes = 536870912, fc(null, e);
				if (po(t), (e = Bi) ? (e = sf(e, Hi), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ji === null ? null : {
						id: Mi,
						overflow: Ni
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Si(e), n.return = t, t.child = n, zi = t, Bi = null)) : e = null, e === null) throw Wi(t);
				return t.lanes = 536870912, null;
			}
			return mc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (po(t), i) {
				if (t.flags & 256) t.flags &= -257, t = V(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(a(558));
			} else if (oc || ia(e, t, n, !1), i = (n & e.childLanes) !== 0, oc || i) {
				if (r = Hl, r !== null && (s = ft(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, ui(e, s), _u(r, e, s), ac;
				ku(), t = V(e, t, n);
			} else e = o.treeContext, Bi = df(s.nextSibling), zi = t, N = !0, Vi = null, Hi = !1, e !== null && Ri(t, e), t = mc(t, r), t.flags |= 4096;
			return t;
		}
		return e = _i(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function hc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(a(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function gc(e, t, n, r, i) {
		return oa(t), n = jo(e, t, n, r, void 0, i), r = Fo(), e !== null && !oc ? (Io(e, t, i), Ac(e, t, i)) : (N && r && Ii(t), t.flags |= 1, sc(e, t, n, i), t.child);
	}
	function _c(e, t, n, r, i, a) {
		return oa(t), t.updateQueue = null, n = No(t, r, n, i), Mo(e), r = Fo(), e !== null && !oc ? (Io(e, t, a), Ac(e, t, a)) : (N && r && Ii(t), t.flags |= 1, sc(e, t, n, a), t.child);
	}
	function vc(e, t, n, r, i) {
		if (oa(t), t.stateNode === null) {
			var a = pi, o = n.contextType;
			typeof o == "object" && o && (a = sa(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Ks, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, qa(t), o = n.contextType, a.context = typeof o == "object" && o ? sa(o) : pi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Gs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Ks.enqueueReplaceState(a, a.state, null), to(t, r, a, i), eo(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Ys(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = pi, typeof u == "object" && u && (o = sa(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Js(t, a, r, o), Ka = !1;
			var f = t.memoizedState;
			a.state = f, to(t, r, a, i), eo(), l = t.memoizedState, s || f !== l || Ka ? (typeof d == "function" && (Gs(t, n, d, r), l = t.memoizedState), (c = Ka || qs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Ja(e, t), o = t.memoizedProps, u = Ys(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = pi, typeof l == "object" && l && (c = sa(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Js(t, a, r, c), Ka = !1, f = t.memoizedState, a.state = f, to(t, r, a, i), eo();
			var p = t.memoizedState;
			o !== d || f !== p || Ka || e !== null && e.dependencies !== null && aa(e.dependencies) ? (typeof s == "function" && (Gs(t, n, s, r), p = t.memoizedState), (u = Ka || qs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && aa(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, hc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Wa(t, e.child, null, i), t.child = Wa(t, null, n, i)) : sc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Ac(e, t, i), e;
	}
	function yc(e, t, n, r) {
		return Ji(), t.flags |= 256, sc(e, t, n, r), t.child;
	}
	var bc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function xc(e) {
		return {
			baseLanes: e,
			cachePool: Da()
		};
	}
	function Sc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Ql), e;
	}
	function Cc(e, t, n) {
		var r = t.pendingProps, i = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(_o.current & 2)), s && (i = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (N) {
				if (i ? fo(t) : ho(t), (e = Bi) ? (e = sf(e, Hi), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ji === null ? null : {
						id: Mi,
						overflow: Ni
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Si(e), n.return = t, t.child = n, zi = t, Bi = null)) : e = null, e === null) throw Wi(t);
				return lf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, i ? (ho(t), i = t.mode, c = Tc({
				mode: "hidden",
				children: c
			}, i), r = bi(r, i, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = xc(n), r.childLanes = Sc(e, s, n), t.memoizedState = bc, fc(null, r)) : (fo(t), wc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (fo(t), t.flags &= -257, t = Ec(e, t, n)) : t.memoizedState === null ? (ho(t), c = r.fallback, i = t.mode, r = Tc({
				mode: "visible",
				children: r.children
			}, i), c = bi(c, i, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Wa(t, e.child, null, n), r = t.child, r.memoizedState = xc(n), r.childLanes = Sc(e, s, n), t.memoizedState = bc, t = fc(null, r)) : (ho(t), t.child = e.child, t.flags |= 128, t = null);
			else if (fo(t), lf(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(a(419)), r.stack = "", r.digest = s, Xi({
					value: r,
					source: null,
					stack: null
				}), t = Ec(e, t, n);
			} else if (oc || ia(e, t, n, !1), s = (n & e.childLanes) !== 0, oc || s) {
				if (s = Hl, s !== null && (r = ft(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, ui(e, r), _u(s, e, r), ac;
				cf(c) || ku(), t = Ec(e, t, n);
			} else cf(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, Bi = df(c.nextSibling), zi = t, N = !0, Vi = null, Hi = !1, e !== null && Ri(t, e), t = wc(t, r.children), t.flags |= 4096);
			return t;
		}
		return i ? (ho(t), c = r.fallback, i = t.mode, l = e.child, u = l.sibling, r = _i(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = bi(c, i, n, null), c.flags |= 2) : c = _i(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, fc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = xc(n) : (i = c.cachePool, i === null ? i = Da() : (l = pa._currentValue, i = i.parent === l ? i : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: i
		}), r.memoizedState = c, r.childLanes = Sc(e, s, n), t.memoizedState = bc, fc(e.child, r)) : (fo(t), n = e.child, e = n.sibling, n = _i(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function wc(e, t) {
		return t = Tc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Tc(e, t) {
		return e = hi(22, e, null, t), e.lanes = 0, e;
	}
	function Ec(e, t, n) {
		return Wa(t, e.child, null, n), e = wc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Dc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), na(e.return, t, n);
	}
	function Oc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function kc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = _o.current, s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, ge(_o, o), sc(e, t, r, n), r = N ? ki : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Dc(e, n, t);
			else if (e.tag === 19) Dc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && vo(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Oc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && vo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Oc(t, !0, n, null, a, r);
				break;
			case "together":
				Oc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Ac(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Yl |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (ia(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(a(153));
		if (t.child !== null) {
			for (e = t.child, n = _i(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = _i(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function jc(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && aa(e)));
	}
	function Mc(e, t, n) {
		switch (t.tag) {
			case 3:
				xe(t, t.stateNode.containerInfo), ea(t, pa, e.memoizedState.cache), Ji();
				break;
			case 27:
			case 5:
				Ce(t);
				break;
			case 4:
				xe(t, t.stateNode.containerInfo);
				break;
			case 10:
				ea(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, po(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (fo(t), e = Ac(e, t, n), e === null ? null : e.sibling) : Cc(e, t, n) : (fo(t), t.flags |= 128, null);
				fo(t);
				break;
			case 19:
				var i = !!(e.flags & 128);
				if (r = (n & t.childLanes) !== 0, r ||= (ia(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return kc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ge(_o, _o.current), r) break;
				return null;
			case 22: return t.lanes = 0, dc(e, t, n, t.pendingProps);
			case 24: ea(t, pa, e.memoizedState.cache);
		}
		return Ac(e, t, n);
	}
	function Nc(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) oc = !0;
			else {
				if (!jc(e, n) && !(t.flags & 128)) return oc = !1, Mc(e, t, n);
				oc = !!(e.flags & 131072);
			}
		} else oc = !1, N && t.flags & 1048576 && Fi(t, ki, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Pa(t.elementType), t.type = e, typeof e == "function") gi(e) ? (r = Ys(e, r), t.tag = 1, t = vc(null, t, e, r, n)) : (t.tag = 0, t = gc(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === S) {
								t.tag = 11, t = cc(null, t, e, r, n);
								break a;
							}
							if (i === re) {
								t.tag = 14, t = lc(null, t, e, r, n);
								break a;
							}
						}
						throw t = le(e) || e, Error(a(306, t, ""));
					}
				}
				return t;
			case 0: return gc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = Ys(r, t.pendingProps), vc(e, t, r, i, n);
			case 3:
				a: {
					if (xe(t, t.stateNode.containerInfo), e === null) throw Error(a(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					i = o.element, Ja(e, t), to(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, ea(t, pa, r), r !== o.cache && ra(t, [pa], n, !0), eo(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = yc(e, t, r, n);
							break a;
						}
						if (r !== i) {
							i = Ti(Error(a(424)), t), Xi(i), t = yc(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (Bi = df(e.firstChild), zi = t, N = !0, Vi = null, Hi = !0, n = Ga(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					} else {
						if (Ji(), r === i) {
							t = Ac(e, t, n);
							break a;
						}
						sc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return hc(e, t), e === null ? (n = Mf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : N || (n = t.type, e = t.pendingProps, r = Ud(ye.current).createElement(n), r[vt] = t, r[yt] = e, Ld(r, n, e), D(r), t.stateNode = r) : t.memoizedState = Mf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Ce(t), e === null && N && (r = t.stateNode = hf(t.type, t.pendingProps, ye.current), zi = t, Hi = !0, i = Bi, ef(t.type) ? (ff = i, Bi = df(r.firstChild)) : Bi = i), sc(e, t, t.pendingProps.children, n), hc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && N && ((i = r = Bi) && (r = af(r, t.type, t.pendingProps, Hi), r === null ? i = !1 : (t.stateNode = r, zi = t, Bi = df(r.firstChild), Hi = !1, i = !0)), i || Wi(t)), Ce(t), i = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Kd(i, o) ? r = null : s !== null && Kd(i, s) && (t.flags |= 32), t.memoizedState !== null && (i = jo(e, t, Po, null, null, n), $f._currentValue = i), hc(e, t), sc(e, t, r, n), t.child;
			case 6: return e === null && N && ((e = n = Bi) && (n = of(n, t.pendingProps, Hi), n === null ? e = !1 : (t.stateNode = n, zi = t, Bi = null, e = !0)), e || Wi(t)), null;
			case 13: return Cc(e, t, n);
			case 4: return xe(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Wa(t, null, r, n) : sc(e, t, r, n), t.child;
			case 11: return cc(e, t, t.type, t.pendingProps, n);
			case 7: return sc(e, t, t.pendingProps, n), t.child;
			case 8: return sc(e, t, t.pendingProps.children, n), t.child;
			case 12: return sc(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, ea(t, t.type, r.value), sc(e, t, r.children, n), t.child;
			case 9: return i = t.type._context, r = t.pendingProps.children, oa(t), i = sa(i), r = r(i), t.flags |= 1, sc(e, t, r, n), t.child;
			case 14: return lc(e, t, t.type, t.pendingProps, n);
			case 15: return uc(e, t, t.type, t.pendingProps, n);
			case 19: return kc(e, t, n);
			case 31: return H(e, t, n);
			case 22: return dc(e, t, n, t.pendingProps);
			case 24: return oa(t), r = sa(pa), e === null ? (i = Ta(), i === null && (i = Hl, o = ma(), i.pooledCache = o, o.refCount++, o !== null && (i.pooledCacheLanes |= n), i = o), t.memoizedState = {
				parent: r,
				cache: i
			}, qa(t), ea(t, pa, i)) : ((e.lanes & n) !== 0 && (Ja(e, t), to(t, null, null, n), eo()), i = e.memoizedState, o = t.memoizedState, i.parent === r ? (r = o.cache, ea(t, pa, r), r !== i.cache && ra(t, [pa], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), ea(t, pa, r))), sc(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(a(156, t.tag));
	}
	function Pc(e) {
		e.flags |= 4;
	}
	function Fc(e, t, n, r, i) {
		if ((t = !!(e.mode & 32)) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Eu()) e.flags |= 8192;
				else throw Fa = ja, ka;
			}
		} else e.flags &= -16777217;
	}
	function Ic(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Kf(t)) {
			if (Eu()) e.flags |= 8192;
			else throw Fa = ja, ka;
		}
	}
	function Lc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : ot(), e.lanes |= t, $l |= t);
	}
	function Rc(e, t) {
		if (!N) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function zc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Bc(e, t, n) {
		var r = t.pendingProps;
		switch (Li(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return zc(t), null;
			case 1: return zc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), ta(pa), Se(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (qi(t) ? Pc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Yi())), zc(t), null;
			case 26:
				var i = t.type, o = t.memoizedState;
				return e === null ? (Pc(t), o === null ? (zc(t), Fc(t, i, null, r, n)) : (zc(t), Ic(t, o))) : o ? o === e.memoizedState ? (zc(t), t.flags &= -16777217) : (Pc(t), zc(t), Ic(t, o)) : (e = e.memoizedProps, e !== r && Pc(t), zc(t), Fc(t, i, e, r, n)), null;
			case 27:
				if (we(t), n = ye.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Pc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(a(166));
						return zc(t), null;
					}
					e = _e.current, qi(t) ? Gi(t, e) : (e = hf(i, r, n), t.stateNode = e, Pc(t));
				}
				return zc(t), null;
			case 5:
				if (we(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Pc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(a(166));
						return zc(t), null;
					}
					if (o = _e.current, qi(t)) Gi(t, o);
					else {
						var s = Ud(ye.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", i);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
								break;
							default: switch (i) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", i);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(i, { is: r.is }) : s.createElement(i);
							}
						}
						o[vt] = t, o[yt] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (Ld(o, i, r), i) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && Pc(t);
					}
				}
				return zc(t), Fc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Pc(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(a(166));
					if (e = ye.current, qi(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, i = zi, i !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[vt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Pd(e.nodeValue, n)), e || Wi(t, !0);
					} else e = Ud(e).createTextNode(r), e[vt] = t, t.stateNode = e;
				}
				return zc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = qi(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(a(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(a(557));
							e[vt] = t;
						} else Ji(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						zc(t), e = !1;
					} else n = Yi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (go(t), t) : (go(t), null);
					if (t.flags & 128) throw Error(a(558));
				}
				return zc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = qi(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(a(318));
							if (i = t.memoizedState, i = i === null ? null : i.dehydrated, !i) throw Error(a(317));
							i[vt] = t;
						} else Ji(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						zc(t), i = !1;
					} else i = Yi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (go(t), t) : (go(t), null);
				}
				return go(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Lc(t, t.updateQueue), zc(t), null);
			case 4: return Se(), e === null && wd(t.stateNode.containerInfo), zc(t), null;
			case 10: return ta(t.type), zc(t), null;
			case 19:
				if (he(_o), r = t.memoizedState, r === null) return zc(t), null;
				if (i = !!(t.flags & 128), o = r.rendering, o === null) {
					if (i) Rc(r, !1);
					else {
						if (K !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = vo(e), o !== null) {
								for (t.flags |= 128, Rc(r, !1), e = o.updateQueue, t.updateQueue = e, Lc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) vi(n, e), n = n.sibling;
								return ge(_o, _o.current & 1 | 2), N && Pi(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Le() > ru && (t.flags |= 128, i = !0, Rc(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!i) {
						if (e = vo(o), e !== null) {
							if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Lc(t, e), Rc(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !N) return zc(t), null;
						} else 2 * Le() - r.renderingStartTime > ru && n !== 536870912 && (t.flags |= 128, i = !0, Rc(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (zc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Le(), e.sibling = null, n = _o.current, ge(_o, i ? n & 1 | 2 : n & 1), N && Pi(t, r.treeForkCount), e);
			case 22:
			case 23: return go(t), co(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (zc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : zc(t), n = t.updateQueue, n !== null && Lc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && he(wa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ta(pa), zc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(a(156, t.tag));
	}
	function Vc(e, t) {
		switch (Li(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return ta(pa), Se(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return we(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (go(t), t.alternate === null) throw Error(a(340));
					Ji();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (go(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(a(340));
					Ji();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return he(_o), null;
			case 4: return Se(), null;
			case 10: return ta(t.type), null;
			case 22:
			case 23: return go(t), co(), e !== null && he(wa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return ta(pa), null;
			case 25: return null;
			default: return null;
		}
	}
	function Hc(e, t) {
		switch (Li(t), t.tag) {
			case 3:
				ta(pa), Se();
				break;
			case 26:
			case 27:
			case 5:
				we(t);
				break;
			case 4:
				Se();
				break;
			case 31:
				t.memoizedState !== null && go(t);
				break;
			case 13:
				go(t);
				break;
			case 19:
				he(_o);
				break;
			case 10:
				ta(t.type);
				break;
			case 22:
			case 23:
				go(t), co(), e !== null && he(wa);
				break;
			case 24: ta(pa);
		}
	}
	function Uc(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Ku(t, t.return, e);
		}
	}
	function Wc(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Ku(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Ku(t, t.return, e);
		}
	}
	function Gc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				ro(t, n);
			} catch (t) {
				Ku(e, e.return, t);
			}
		}
	}
	function Kc(e, t, n) {
		n.props = Ys(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Ku(e, t, n);
		}
	}
	function qc(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Ku(e, t, n);
		}
	}
	function Jc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Ku(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Ku(e, t, n);
			}
			else n.current = null;
		}
	}
	function Yc(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Ku(e, e.return, t);
		}
	}
	function Xc(e, t, n) {
		try {
			var r = e.stateNode;
			Rd(r, e.type, n, t), r[yt] = t;
		} catch (t) {
			Ku(e, e.return, t);
		}
	}
	function Zc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ef(e.type) || e.tag === 4;
	}
	function Qc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Zc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && ef(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function $c(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = dn));
		else if (r !== 4 && (r === 27 && ef(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for ($c(e, t, n), e = e.sibling; e !== null;) $c(e, t, n), e = e.sibling;
	}
	function el(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && ef(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (el(e, t, n), e = e.sibling; e !== null;) el(e, t, n), e = e.sibling;
	}
	function tl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Ld(t, r, n), t[vt] = e, t[yt] = n;
		} catch (t) {
			Ku(e, e.return, t);
		}
	}
	var nl = !1, rl = !1, il = !1, al = typeof WeakSet == "function" ? WeakSet : Set, ol = null;
	function sl(e, t) {
		if (e = e.containerInfo, Vd = cp, e = Pr(e), Fr(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var i = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || i !== 0 && f.nodeType !== 3 || (c = s + i), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === i && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (Hd = {
			focusedElem: e,
			selectionRange: n
		}, cp = !1, ol = t; ol !== null;) if (t = ol, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, ol = e;
		else for (; ol !== null;) {
			switch (t = ol, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) i = e[n], i.ref.impl = i.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, i = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = Ys(n.type, i);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							Ku(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) rf(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								rf(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(a(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, ol = e;
				break;
			}
			ol = t.return;
		}
	}
	function cl(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Cl(e, n), r & 4 && Uc(5, n);
				break;
			case 1:
				if (Cl(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Ku(n, n.return, e);
					}
					else {
						var i = Ys(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Ku(n, n.return, e);
						}
					}
				}
				r & 64 && Gc(n), r & 512 && qc(n, n.return);
				break;
			case 3:
				if (Cl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						ro(e, t);
					} catch (e) {
						Ku(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && tl(n);
			case 26:
			case 5:
				Cl(e, n), t === null && r & 4 && Yc(n), r & 512 && qc(n, n.return);
				break;
			case 12:
				Cl(e, n);
				break;
			case 31:
				Cl(e, n), r & 4 && ml(e, n);
				break;
			case 13:
				Cl(e, n), r & 4 && hl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Xu.bind(null, n), uf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || nl, !r) {
					t = t !== null && t.memoizedState !== null || rl, i = nl;
					var a = rl;
					nl = r, (rl = t) && !a ? Tl(e, n, !!(n.subtreeFlags & 8772)) : Cl(e, n), nl = i, rl = a;
				}
				break;
			case 30: break;
			default: Cl(e, n);
		}
	}
	function ll(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, ll(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Et(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var ul = null, dl = !1;
	function fl(e, t, n) {
		for (n = n.child; n !== null;) pl(e, t, n), n = n.sibling;
	}
	function pl(e, t, n) {
		if (qe && typeof qe.onCommitFiberUnmount == "function") try {
			qe.onCommitFiberUnmount(Ke, n);
		} catch {}
		switch (n.tag) {
			case 26:
				rl || Jc(n, t), fl(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				rl || Jc(n, t);
				var r = ul, i = dl;
				ef(n.type) && (ul = n.stateNode, dl = !1), fl(e, t, n), gf(n.stateNode), ul = r, dl = i;
				break;
			case 5: rl || Jc(n, t);
			case 6:
				if (r = ul, i = dl, ul = null, fl(e, t, n), ul = r, dl = i, ul !== null) {
					if (dl) try {
						(ul.nodeType === 9 ? ul.body : ul.nodeName === "HTML" ? ul.ownerDocument.body : ul).removeChild(n.stateNode);
					} catch (e) {
						Ku(n, t, e);
					}
					else try {
						ul.removeChild(n.stateNode);
					} catch (e) {
						Ku(n, t, e);
					}
				}
				break;
			case 18:
				ul !== null && (dl ? (e = ul, tf(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Pp(e)) : tf(ul, n.stateNode));
				break;
			case 4:
				r = ul, i = dl, ul = n.stateNode.containerInfo, dl = !0, fl(e, t, n), ul = r, dl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Wc(2, n, t), rl || Wc(4, n, t), fl(e, t, n);
				break;
			case 1:
				rl || (Jc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Kc(n, t, r)), fl(e, t, n);
				break;
			case 21:
				fl(e, t, n);
				break;
			case 22:
				rl = (r = rl) || n.memoizedState !== null, fl(e, t, n), rl = r;
				break;
			default: fl(e, t, n);
		}
	}
	function ml(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Pp(e);
			} catch (e) {
				Ku(t, t.return, e);
			}
		}
	}
	function hl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Pp(e);
		} catch (e) {
			Ku(t, t.return, e);
		}
	}
	function gl(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new al()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new al()), t;
			default: throw Error(a(435, e.tag));
		}
	}
	function _l(e, t) {
		var n = gl(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = Zu.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function vl(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (ef(c.type)) {
							ul = c.stateNode, dl = !1;
							break a;
						}
						break;
					case 5:
						ul = c.stateNode, dl = !1;
						break a;
					case 3:
					case 4:
						ul = c.stateNode.containerInfo, dl = !0;
						break a;
				}
				c = c.return;
			}
			if (ul === null) throw Error(a(160));
			pl(o, s, i), ul = null, dl = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) bl(t, e), t = t.sibling;
	}
	var yl = null;
	function bl(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				vl(t, e), xl(e), r & 4 && (Wc(3, e, e.return), Uc(3, e), Wc(5, e, e.return));
				break;
			case 1:
				vl(t, e), xl(e), r & 512 && (rl || n === null || Jc(n, n.return)), r & 64 && nl && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var i = yl;
				if (vl(t, e), xl(e), r & 512 && (rl || n === null || Jc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) {
						if (r === null) {
							if (e.stateNode === null) {
								a: {
									r = e.type, n = e.memoizedProps, i = i.ownerDocument || i;
									b: switch (r) {
										case "title":
											o = i.getElementsByTagName("title")[0], (!o || o[Tt] || o[vt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = i.createElement(r), i.head.insertBefore(o, i.querySelector("head > title"))), Ld(o, r, n), o[vt] = e, D(o), r = o;
											break a;
										case "link":
											var s = Z("link", "href", i).get(r + (n.href || ""));
											if (s) {
												for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
													s.splice(c, 1);
													break b;
												}
											}
											o = i.createElement(r), Ld(o, r, n), i.head.appendChild(o);
											break;
										case "meta":
											if (s = Z("meta", "content", i).get(r + (n.content || ""))) {
												for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
													s.splice(c, 1);
													break b;
												}
											}
											o = i.createElement(r), Ld(o, r, n), i.head.appendChild(o);
											break;
										default: throw Error(a(468, r));
									}
									o[vt] = e, D(o), r = o;
								}
								e.stateNode = r;
							} else Wf(i, e.type, e.stateNode);
						} else e.stateNode = zf(i, r, e.memoizedProps);
					} else o === r ? r === null && e.stateNode !== null && Xc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Wf(i, e.type, e.stateNode) : zf(i, r, e.memoizedProps));
				}
				break;
			case 27:
				vl(t, e), xl(e), r & 512 && (rl || n === null || Jc(n, n.return)), n !== null && r & 4 && Xc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (vl(t, e), xl(e), r & 512 && (rl || n === null || Jc(n, n.return)), e.flags & 32) {
					i = e.stateNode;
					try {
						nn(i, "");
					} catch (t) {
						Ku(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (i = e.memoizedProps, Xc(e, i, n === null ? i : n.memoizedProps)), r & 1024 && (il = !0);
				break;
			case 6:
				if (vl(t, e), xl(e), r & 4) {
					if (e.stateNode === null) throw Error(a(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						Ku(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Uf = null, i = yl, yl = yf(t.containerInfo), vl(t, e), yl = i, xl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Pp(t.containerInfo);
				} catch (t) {
					Ku(e, e.return, t);
				}
				il && (il = !1, Sl(e));
				break;
			case 4:
				r = yl, yl = yf(e.stateNode.containerInfo), vl(t, e), xl(e), yl = r;
				break;
			case 12:
				vl(t, e), xl(e);
				break;
			case 31:
				vl(t, e), xl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, _l(e, r)));
				break;
			case 13:
				vl(t, e), xl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (nu = Le()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, _l(e, r)));
				break;
			case 22:
				i = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = nl, d = rl;
				if (nl = u || i, rl = d || l, vl(t, e), rl = d, nl = u, xl(e), r & 8192) a: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (n === null || l || nl || rl || wl(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, i) s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								Ku(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = i ? "" : l.memoizedProps;
							} catch (e) {
								Ku(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								i ? nf(m, !0) : nf(l.stateNode, !1);
							} catch (e) {
								Ku(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break a;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break a;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, _l(e, n))));
				break;
			case 19:
				vl(t, e), xl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, _l(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: vl(t, e), xl(e);
		}
	}
	function xl(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Zc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(a(160));
				switch (n.tag) {
					case 27:
						var i = n.stateNode;
						el(e, Qc(e), i);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (nn(o, ""), n.flags &= -33), el(e, Qc(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						$c(e, Qc(e), s);
						break;
					default: throw Error(a(161));
				}
			} catch (t) {
				Ku(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Sl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Sl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function Cl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) cl(e, t.alternate, t), t = t.sibling;
	}
	function wl(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Wc(4, t, t.return), wl(t);
					break;
				case 1:
					Jc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Kc(t, t.return, n), wl(t);
					break;
				case 27: gf(t.stateNode);
				case 26:
				case 5:
					Jc(t, t.return), wl(t);
					break;
				case 22:
					t.memoizedState === null && wl(t);
					break;
				case 30:
					wl(t);
					break;
				default: wl(t);
			}
			e = e.sibling;
		}
	}
	function Tl(e, t, n) {
		for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Tl(i, a, n), Uc(4, a);
					break;
				case 1:
					if (Tl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Ku(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) no(c[i], s);
						} catch (e) {
							Ku(r, r.return, e);
						}
					}
					n && o & 64 && Gc(a), qc(a, a.return);
					break;
				case 27: tl(a);
				case 26:
				case 5:
					Tl(i, a, n), n && r === null && o & 4 && Yc(a), qc(a, a.return);
					break;
				case 12:
					Tl(i, a, n);
					break;
				case 31:
					Tl(i, a, n), n && o & 4 && ml(i, a);
					break;
				case 13:
					Tl(i, a, n), n && o & 4 && hl(i, a);
					break;
				case 22:
					a.memoizedState === null && Tl(i, a, n), qc(a, a.return);
					break;
				case 30: break;
				default: Tl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function El(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ha(n));
	}
	function Dl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ha(e));
	}
	function Ol(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) kl(e, t, n, r), t = t.sibling;
	}
	function kl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Ol(e, t, n, r), i & 2048 && Uc(9, t);
				break;
			case 1:
				Ol(e, t, n, r);
				break;
			case 3:
				Ol(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ha(e)));
				break;
			case 12:
				if (i & 2048) {
					Ol(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Ku(t, t.return, e);
					}
				} else Ol(e, t, n, r);
				break;
			case 31:
				Ol(e, t, n, r);
				break;
			case 13:
				Ol(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? Ol(e, t, n, r) : (a._visibility |= 2, Al(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)) : a._visibility & 2 ? Ol(e, t, n, r) : jl(e, t), i & 2048 && El(o, t);
				break;
			case 24:
				Ol(e, t, n, r), i & 2048 && Dl(t.alternate, t);
				break;
			default: Ol(e, t, n, r);
		}
	}
	function Al(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Al(a, o, s, c, i), Uc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Al(a, o, s, c, i)) : u._visibility & 2 ? Al(a, o, s, c, i) : jl(a, o), i && l & 2048 && El(o.alternate, o);
					break;
				case 24:
					Al(a, o, s, c, i), i && l & 2048 && Dl(o.alternate, o);
					break;
				default: Al(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function jl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					jl(n, r), i & 2048 && El(r.alternate, r);
					break;
				case 24:
					jl(n, r), i & 2048 && Dl(r.alternate, r);
					break;
				default: jl(n, r);
			}
			t = t.sibling;
		}
	}
	var Ml = 8192;
	function Nl(e, t, n) {
		if (e.subtreeFlags & Ml) for (e = e.child; e !== null;) Pl(e, t, n), e = e.sibling;
	}
	function Pl(e, t, n) {
		switch (e.tag) {
			case 26:
				Nl(e, t, n), e.flags & Ml && e.memoizedState !== null && qf(n, yl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				Nl(e, t, n);
				break;
			case 3:
			case 4:
				var r = yl;
				yl = yf(e.stateNode.containerInfo), Nl(e, t, n), yl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Ml, Ml = 16777216, Nl(e, t, n), Ml = r) : Nl(e, t, n));
				break;
			default: Nl(e, t, n);
		}
	}
	function Fl(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Il(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				ol = r, zl(r, e);
			}
			Fl(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Ll(e), e = e.sibling;
	}
	function Ll(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Il(e), e.flags & 2048 && Wc(9, e, e.return);
				break;
			case 3:
				Il(e);
				break;
			case 12:
				Il(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Rl(e)) : Il(e);
				break;
			default: Il(e);
		}
	}
	function Rl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				ol = r, zl(r, e);
			}
			Fl(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Wc(8, t, t.return), Rl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Rl(t));
					break;
				default: Rl(t);
			}
			e = e.sibling;
		}
	}
	function zl(e, t) {
		for (; ol !== null;) {
			var n = ol;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Wc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: ha(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, ol = r;
			else a: for (n = e; ol !== null;) {
				r = ol;
				var i = r.sibling, a = r.return;
				if (ll(r), r === n) {
					ol = null;
					break a;
				}
				if (i !== null) {
					i.return = a, ol = i;
					break a;
				}
				ol = a;
			}
		}
	}
	var Bl = {
		getCacheForType: function(e) {
			var t = sa(pa), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return sa(pa).controller.signal;
		}
	}, Vl = typeof WeakMap == "function" ? WeakMap : Map, U = 0, Hl = null, W = null, G = 0, Ul = 0, Wl = null, Gl = !1, Kl = !1, ql = !1, Jl = 0, K = 0, Yl = 0, Xl = 0, Zl = 0, Ql = 0, $l = 0, q = null, eu = null, tu = !1, nu = 0, J = 0, ru = Infinity, iu = null, au = null, ou = 0, su = null, cu = null, lu = 0, uu = 0, du = null, fu = null, pu = 0, mu = null;
	function hu() {
		return U & 2 && G !== 0 ? G & -G : T.T === null ? ht() : pd();
	}
	function gu() {
		if (Ql === 0) {
			if (!(G & 536870912) || N) {
				var e = et;
				et <<= 1, !(et & 3932160) && (et = 262144), Ql = e;
			} else Ql = 536870912;
		}
		return e = lo.current, e !== null && (e.flags |= 32), Ql;
	}
	function _u(e, t, n) {
		(e === Hl && (Ul === 2 || Ul === 9) || e.cancelPendingCommit !== null) && (wu(e, 0), xu(e, G, Ql, !1)), ct(e, n), U & 2 && e === Hl || (e === Hl && (!(U & 2) && (Xl |= n), K === 4 && xu(e, G, Ql, !1)), ad(e));
	}
	function vu(e, t, n) {
		if (U & 6) throw Error(a(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || it(e, t), i = r ? Mu(e, t) : Au(e, t, !0), o = r;
		do {
			if (i === 0) {
				Kl && !r && xu(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !bu(n)) i = Au(e, t, !1), o = !1;
			else {
				if (i === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							i = q;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (wu(c, s).flags |= 256), s = Au(c, s, !1), s !== 2) {
								if (ql && !l) {
									c.errorRecoveryDisabledLanes |= o, Xl |= o, i = 4;
									break a;
								}
								o = eu, eu = i, o !== null && (eu === null ? eu = o : eu.push.apply(eu, o));
							}
							i = s;
						}
						if (o = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					wu(e, 0), xu(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = i, o) {
						case 0:
						case 1: throw Error(a(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							xu(r, t, Ql, !Gl);
							break a;
						case 2:
							eu = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(a(329));
					}
					if ((t & 62914560) === t && (i = nu + 300 - Le(), 10 < i)) {
						if (xu(r, t, Ql, !Gl), rt(r, 0, !0) !== 0) break a;
						lu = t, r.timeoutHandle = Yd(yu.bind(null, r, n, eu, iu, tu, t, Ql, Xl, $l, Gl, o, "Throttled", -0, 0), i);
						break a;
					}
					yu(r, n, eu, iu, tu, t, Ql, Xl, $l, Gl, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		ad(e);
	}
	function yu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: dn
			}, Pl(t, a, d);
			var m = (a & 62914560) === a ? nu - Le() : (a & 4194048) === a ? J - Le() : 0;
			if (m = Q(d, m), m !== null) {
				lu = a, e.cancelPendingCommit = m(zu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), xu(e, a, o, !l);
				return;
			}
		}
		zu(e, t, a, n, r, i, o, s, c);
	}
	function bu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!kr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function xu(e, t, n, r) {
		t &= ~Zl, t &= ~Xl, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ye(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && ut(e, n, t);
	}
	function Su() {
		return U & 6 ? !0 : (od(0, !1), !1);
	}
	function Cu() {
		if (W !== null) {
			if (Ul === 0) var e = W.return;
			else e = W, $i = Qi = null, Lo(e), Ra = null, za = 0, e = W;
			for (; e !== null;) Hc(e.alternate, e), e = e.return;
			W = null;
		}
	}
	function wu(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, Xd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), lu = 0, Cu(), Hl = e, W = n = _i(e.current, null), G = t, Ul = 0, Wl = null, Gl = !1, Kl = it(e, t), ql = !1, $l = Ql = Zl = Xl = Yl = K = 0, eu = q = null, tu = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - Ye(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Jl = t, si(), n;
	}
	function Tu(e, t) {
		P = null, T.H = Hs, t === Oa || t === Aa ? (t = Ia(), Ul = 3) : t === ka ? (t = Ia(), Ul = 4) : Ul = t === ac ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Wl = t, W === null && (K = 1, $s(e, Ti(t, e.current)));
	}
	function Eu() {
		var e = lo.current;
		return e === null ? !0 : (G & 4194048) === G ? uo === null : (G & 62914560) === G || G & 536870912 ? e === uo : !1;
	}
	function Du() {
		var e = T.H;
		return T.H = Hs, e === null ? Hs : e;
	}
	function Ou() {
		var e = T.A;
		return T.A = Bl, e;
	}
	function ku() {
		K = 4, Gl || (G & 4194048) !== G && lo.current !== null || (Kl = !0), !(Yl & 134217727) && !(Xl & 134217727) || Hl === null || xu(Hl, G, Ql, !1);
	}
	function Au(e, t, n) {
		var r = U;
		U |= 2;
		var i = Du(), a = Ou();
		(Hl !== e || G !== t) && (iu = null, wu(e, t)), t = !1;
		var o = K;
		a: do
			try {
				if (Ul !== 0 && W !== null) {
					var s = W, c = Wl;
					switch (Ul) {
						case 8:
							Cu(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							lo.current === null && (t = !0);
							var l = Ul;
							if (Ul = 0, Wl = null, Iu(e, s, c, l), n && Kl) {
								o = 0;
								break a;
							}
							break;
						default: l = Ul, Ul = 0, Wl = null, Iu(e, s, c, l);
					}
				}
				ju(), o = K;
				break;
			} catch (t) {
				Tu(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, $i = Qi = null, U = r, T.H = i, T.A = a, W === null && (Hl = null, G = 0, si()), o;
	}
	function ju() {
		for (; W !== null;) Pu(W);
	}
	function Mu(e, t) {
		var n = U;
		U |= 2;
		var r = Du(), i = Ou();
		Hl !== e || G !== t ? (iu = null, ru = Le() + 500, wu(e, t)) : Kl = it(e, t);
		a: do
			try {
				if (Ul !== 0 && W !== null) {
					t = W;
					var o = Wl;
					b: switch (Ul) {
						case 1:
							Ul = 0, Wl = null, Iu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Ma(o)) {
								Ul = 0, Wl = null, Fu(t);
								break;
							}
							t = function() {
								Ul !== 2 && Ul !== 9 || Hl !== e || (Ul = 7), ad(e);
							}, o.then(t, t);
							break a;
						case 3:
							Ul = 7;
							break a;
						case 4:
							Ul = 5;
							break a;
						case 7:
							Ma(o) ? (Ul = 0, Wl = null, Fu(t)) : (Ul = 0, Wl = null, Iu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (W.tag) {
								case 26: s = W.memoizedState;
								case 5:
								case 27:
									var c = W;
									if (s ? Kf(s) : c.stateNode.complete) {
										Ul = 0, Wl = null;
										var l = c.sibling;
										if (l !== null) W = l;
										else {
											var u = c.return;
											u === null ? W = null : (W = u, Lu(u));
										}
										break b;
									}
							}
							Ul = 0, Wl = null, Iu(e, t, o, 5);
							break;
						case 6:
							Ul = 0, Wl = null, Iu(e, t, o, 6);
							break;
						case 8:
							Cu(), K = 6;
							break a;
						default: throw Error(a(462));
					}
				}
				Nu();
				break;
			} catch (t) {
				Tu(e, t);
			}
		while (1);
		return $i = Qi = null, T.H = r, T.A = i, U = n, W === null ? (Hl = null, G = 0, si(), K) : 0;
	}
	function Nu() {
		for (; W !== null && !Fe();) Pu(W);
	}
	function Pu(e) {
		var t = Nc(e.alternate, e, Jl);
		e.memoizedProps = e.pendingProps, t === null ? Lu(e) : W = t;
	}
	function Fu(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = _c(n, t, t.pendingProps, t.type, void 0, G);
				break;
			case 11:
				t = _c(n, t, t.pendingProps, t.type.render, t.ref, G);
				break;
			case 5: Lo(t);
			default: Hc(n, t), t = W = vi(t, Jl), t = Nc(n, t, Jl);
		}
		e.memoizedProps = e.pendingProps, t === null ? Lu(e) : W = t;
	}
	function Iu(e, t, n, r) {
		$i = Qi = null, Lo(t), Ra = null, za = 0;
		var i = t.return;
		try {
			if (ic(e, i, t, n, G)) {
				K = 1, $s(e, Ti(n, e.current)), W = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw W = i, t;
			K = 1, $s(e, Ti(n, e.current)), W = null;
			return;
		}
		t.flags & 32768 ? (N || r === 1 ? e = !0 : Kl || G & 536870912 ? e = !1 : (Gl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = lo.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Ru(t, e)) : Lu(t);
	}
	function Lu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Ru(t, Gl);
				return;
			}
			e = t.return;
			var n = Bc(t.alternate, t, Jl);
			if (n !== null) {
				W = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				W = t;
				return;
			}
			W = t = e;
		} while (t !== null);
		K === 0 && (K = 5);
	}
	function Ru(e, t) {
		do {
			var n = Vc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, W = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				W = e;
				return;
			}
			W = e = n;
		} while (e !== null);
		K = 6, W = null;
	}
	function zu(e, t, n, r, i, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Wu();
		while (ou !== 0);
		if (U & 6) throw Error(a(327));
		if (t !== null) {
			if (t === e.current) throw Error(a(177));
			if (o = t.lanes | t.childLanes, o |= oi, lt(e, n, o, s, c, l), e === Hl && (W = Hl = null, G = 0), cu = t, su = e, lu = n, uu = o, du = i, fu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Qu(Ve, function() {
				return Gu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
				r = T.T, T.T = null, i = E.p, E.p = 2, s = U, U |= 4;
				try {
					sl(e, t, n);
				} finally {
					U = s, E.p = i, T.T = r;
				}
			}
			ou = 1, Bu(), Vu(), Hu();
		}
	}
	function Bu() {
		if (ou === 1) {
			ou = 0;
			var e = su, t = cu, n = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || n) {
				n = T.T, T.T = null;
				var r = E.p;
				E.p = 2;
				var i = U;
				U |= 4;
				try {
					bl(t, e);
					var a = Hd, o = Pr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && Nr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Fr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Mr(s, h), v = Mr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					cp = !!Vd, Hd = Vd = null;
				} finally {
					U = i, E.p = r, T.T = n;
				}
			}
			e.current = t, ou = 2;
		}
	}
	function Vu() {
		if (ou === 2) {
			ou = 0;
			var e = su, t = cu, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = T.T, T.T = null;
				var r = E.p;
				E.p = 2;
				var i = U;
				U |= 4;
				try {
					cl(e, t.alternate, t);
				} finally {
					U = i, E.p = r, T.T = n;
				}
			}
			ou = 3;
		}
	}
	function Hu() {
		if (ou === 4 || ou === 3) {
			ou = 0, Ie();
			var e = su, t = cu, n = lu, r = fu;
			t.subtreeFlags & 10256 || t.flags & 10256 ? ou = 5 : (ou = 0, cu = su = null, Uu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (au = null), mt(n), t = t.stateNode, qe && typeof qe.onCommitFiberRoot == "function") try {
				qe.onCommitFiberRoot(Ke, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = T.T, i = E.p, E.p = 2, T.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					T.T = t, E.p = i;
				}
			}
			lu & 3 && Wu(), ad(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === mu ? pu++ : (pu = 0, mu = e) : pu = 0, od(0, !1);
		}
	}
	function Uu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ha(t)));
	}
	function Wu() {
		return Bu(), Vu(), Hu(), Gu();
	}
	function Gu() {
		if (ou !== 5) return !1;
		var e = su, t = uu;
		uu = 0;
		var n = mt(lu), r = T.T, i = E.p;
		try {
			E.p = 32 > n ? 32 : n, T.T = null, n = du, du = null;
			var o = su, s = lu;
			if (ou = 0, cu = su = null, lu = 0, U & 6) throw Error(a(331));
			var c = U;
			if (U |= 4, Ll(o.current), kl(o, o.current, s, n), U = c, od(0, !1), qe && typeof qe.onPostCommitFiberRoot == "function") try {
				qe.onPostCommitFiberRoot(Ke, o);
			} catch {}
			return !0;
		} finally {
			E.p = i, T.T = r, Uu(e, t);
		}
	}
	function Y(e, t, n) {
		t = Ti(n, t), t = tc(e.stateNode, t, 2), e = Xa(e, t, 2), e !== null && (ct(e, 2), ad(e));
	}
	function Ku(e, t, n) {
		if (e.tag === 3) Y(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Y(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (au === null || !au.has(r))) {
					e = Ti(n, e), n = nc(2), r = Xa(t, n, 2), r !== null && (rc(n, r, t, e), ct(r, 2), ad(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function qu(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Vl();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (ql = !0, i.add(n), e = Ju.bind(null, e, t, n), t.then(e, e));
	}
	function Ju(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Hl === e && (G & n) === n && (K === 4 || K === 3 && (G & 62914560) === G && 300 > Le() - nu ? !(U & 2) && wu(e, 0) : Zl |= n, $l === G && ($l = 0)), ad(e);
	}
	function Yu(e, t) {
		t === 0 && (t = ot()), e = ui(e, t), e !== null && (ct(e, t), ad(e));
	}
	function Xu(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), Yu(e, n);
	}
	function Zu(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, i = e.memoizedState;
				i !== null && (n = i.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(a(314));
		}
		r !== null && r.delete(t), Yu(e, n);
	}
	function Qu(e, t) {
		return Ne(e, t);
	}
	var $u = null, ed = null, td = !1, nd = !1, rd = !1, id = 0;
	function ad(e) {
		e !== ed && e.next === null && (ed === null ? $u = ed = e : ed = ed.next = e), nd = !0, td || (td = !0, fd());
	}
	function od(e, t) {
		if (!rd && nd) {
			rd = !0;
			do
				for (var n = !1, r = $u; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Ye(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, dd(r, a));
						} else a = G, a = rt(r, r === Hl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || it(r, a) || (n = !0, dd(r, a));
					}
					r = r.next;
				}
			while (n);
			rd = !1;
		}
	}
	function sd() {
		cd();
	}
	function cd() {
		nd = td = !1;
		var e = 0;
		id !== 0 && Jd() && (e = id);
		for (var t = Le(), n = null, r = $u; r !== null;) {
			var i = r.next, a = ld(r, t);
			a === 0 ? (r.next = null, n === null ? $u = i : n.next = i, i === null && (ed = n)) : (n = r, (e !== 0 || a & 3) && (nd = !0)), r = i;
		}
		ou !== 0 && ou !== 5 || od(e, !1), id !== 0 && (id = 0);
	}
	function ld(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ye(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = at(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Hl, n = G, n = rt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Ul === 2 || Ul === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Pe(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || it(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Pe(r), mt(n)) {
				case 2:
				case 8:
					n = Be;
					break;
				case 32:
					n = Ve;
					break;
				case 268435456:
					n = Ue;
					break;
				default: n = Ve;
			}
			return r = ud.bind(null, e), n = Ne(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Pe(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function ud(e, t) {
		if (ou !== 0 && ou !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Wu() && e.callbackNode !== n) return null;
		var r = G;
		return r = rt(e, e === Hl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (vu(e, r, t), ld(e, Le()), e.callbackNode != null && e.callbackNode === n ? ud.bind(null, e) : null);
	}
	function dd(e, t) {
		if (Wu()) return null;
		vu(e, t, !0);
	}
	function fd() {
		Qd(function() {
			U & 6 ? Ne(ze, sd) : cd();
		});
	}
	function pd() {
		if (id === 0) {
			var e = va;
			e === 0 && (e = $e, $e <<= 1, !($e & 261888) && ($e = 256)), id = e;
		}
		return id;
	}
	function md(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : un("" + e);
	}
	function hd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function gd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = md((i[yt] || null).action), o = r.submitter;
			o && (t = (t = o[yt] || null) ? md(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new An("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (id !== 0) {
								var e = o ? hd(i, o) : new FormData(i);
								ks(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? hd(i, o) : new FormData(i), ks(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var _d = 0; _d < ti.length; _d++) {
		var vd = ti[_d];
		ni(vd.toLowerCase(), "on" + (vd[0].toUpperCase() + vd.slice(1)));
	}
	ni(qr, "onAnimationEnd"), ni(Jr, "onAnimationIteration"), ni(Yr, "onAnimationStart"), ni("dblclick", "onDoubleClick"), ni("focusin", "onFocus"), ni("focusout", "onBlur"), ni(Xr, "onTransitionRun"), ni(Zr, "onTransitionStart"), ni(Qr, "onTransitionCancel"), ni($r, "onTransitionEnd"), Pt("onMouseEnter", ["mouseout", "mouseover"]), Pt("onMouseLeave", ["mouseout", "mouseover"]), Pt("onPointerEnter", ["pointerout", "pointerover"]), Pt("onPointerLeave", ["pointerout", "pointerover"]), Nt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Nt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Nt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Nt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Nt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Nt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var yd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), bd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yd));
	function xd(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ri(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ri(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function X(e, t) {
		var n = t[xt];
		n === void 0 && (n = t[xt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Td(t, e, 2, !1), n.add(r));
	}
	function Sd(e, t, n) {
		var r = 0;
		t && (r |= 4), Td(n, e, r, t);
	}
	var Cd = "_reactListening" + Math.random().toString(36).slice(2);
	function wd(e) {
		if (!e[Cd]) {
			e[Cd] = !0, jt.forEach(function(t) {
				t !== "selectionchange" && (bd.has(t) || Sd(t, !1, e), Sd(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Cd] || (t[Cd] = !0, Sd("selectionchange", !1, t));
		}
	}
	function Td(e, t, n, r) {
		switch (hp(t)) {
			case 2:
				var i = lp;
				break;
			case 8:
				i = up;
				break;
			default: i = dp;
		}
		n = i.bind(null, t, n, e), i = void 0, !xn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Ed(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var c = o.tag;
					if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; s !== null;) {
					if (o = Dt(s), o === null) return;
					if (c = o.tag, c === 5 || c === 6 || c === 26 || c === 27) {
						r = a = o;
						continue a;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		vn(function() {
			var r = a, i = pn(n), o = [];
			a: {
				var s = ei.get(e);
				if (s !== void 0) {
					var c = An, u = e;
					switch (e) {
						case "keypress": if (Tn(n) === 0) break a;
						case "keydown":
						case "keyup":
							c = qn;
							break;
						case "focusin":
							u = "focus", c = zn;
							break;
						case "focusout":
							u = "blur", c = zn;
							break;
						case "beforeblur":
						case "afterblur":
							c = zn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							c = Ln;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							c = Rn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							c = Yn;
							break;
						case qr:
						case Jr:
						case Yr:
							c = Bn;
							break;
						case $r:
							c = Xn;
							break;
						case "scroll":
						case "scrollend":
							c = Mn;
							break;
						case "wheel":
							c = Zn;
							break;
						case "copy":
						case "cut":
						case "paste":
							c = Vn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							c = Jn;
							break;
						case "toggle":
						case "beforetoggle": c = Qn;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? s === null ? null : s + "Capture" : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = yn(m, p), g != null && d.push(Dd(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (s = new c(s, u, null, n, i), o.push({
						event: s,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (s = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", s && n !== fn && (u = n.relatedTarget || n.fromElement) && (Dt(u) || u[bt])) break a;
					if ((c || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window, c ? (u = n.relatedTarget || n.toElement, c = r, u = u ? Dt(u) : null, u !== null && (f = l(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (c = null, u = r), c !== u)) {
						if (d = Ln, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Jn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? s : kt(c), h = u == null ? s : kt(u), s = new d(g, m + "leave", c, n, i), s.target = f, s.relatedTarget = h, g = null, Dt(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, c && u) b: {
							for (d = kd, p = c, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break b;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						c !== null && Ad(o, s, c, d, !1), u !== null && f !== null && Ad(o, f, u, d, !0);
					}
				}
				a: {
					if (s = r ? kt(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === "select" || c === "input" && s.type === "file") var v = _r;
					else if (dr(s)) {
						if (vr) v = Dr;
						else {
							v = Tr;
							var y = wr;
						}
					} else c = s.nodeName, !c || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && sn(r.elementType) && (v = _r) : v = Er;
					if (v &&= v(e, r)) {
						fr(o, v, n, i);
						break a;
					}
					y && y(e, s, r), e === "focusout" && r && s.type === "number" && r.memoizedProps.value != null && Qt(s, "number", s.value);
				}
				switch (y = r ? kt(r) : window, e) {
					case "focusin":
						(dr(y) || y.contentEditable === "true") && (Lr = y, Rr = r, zr = null);
						break;
					case "focusout":
						zr = Rr = Lr = null;
						break;
					case "mousedown":
						Br = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Br = !1, Vr(o, n, i);
						break;
					case "selectionchange": if (Ir) break;
					case "keydown":
					case "keyup": Vr(o, n, i);
				}
				var b;
				if (er) b: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break b;
						case "compositionend":
							x = "onCompositionEnd";
							break b;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break b;
					}
					x = void 0;
				}
				else j ? or(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (rr && n.locale !== "ko" && (j || x !== "onCompositionStart" ? x === "onCompositionEnd" && j && (b = wn()) : (O = i, k = "value" in O ? O.value : O.textContent, j = !0)), y = Od(r, x), 0 < y.length && (x = new Hn(x, e, null, n, i), o.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = sr(n), b !== null && (x.data = b)))), (b = nr ? cr(e, n) : lr(e, n)) && (x = Od(r, "onBeforeInput"), 0 < x.length && (y = new Hn("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: y,
					listeners: x
				}), y.data = b)), gd(o, e, r, n, i);
			}
			xd(o, t);
		});
	}
	function Dd(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Od(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = yn(e, n), i != null && r.unshift(Dd(e, i, a)), i = yn(e, t), i != null && r.push(Dd(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function kd(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Ad(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = yn(n, a), l != null && o.unshift(Dd(n, l, c))) : i || (l = yn(n, a), l != null && o.push(Dd(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var jd = /\r\n?/g, Md = /\u0000|\uFFFD/g;
	function Nd(e) {
		return (typeof e == "string" ? e : "" + e).replace(jd, "\n").replace(Md, "");
	}
	function Pd(e, t) {
		return t = Nd(t), Nd(e) === t;
	}
	function Fd(e, t, n, r, i, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || nn(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && nn(e, "" + r);
				break;
			case "className":
				Bt(e, "class", r);
				break;
			case "tabIndex":
				Bt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Bt(e, n, r);
				break;
			case "style":
				on(e, r, o);
				break;
			case "data": if (t !== "object") {
				Bt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = un("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && Fd(e, t, "name", i.name, i, null), Fd(e, t, "formEncType", i.formEncType, i, null), Fd(e, t, "formMethod", i.formMethod, i, null), Fd(e, t, "formTarget", i.formTarget, i, null)) : (Fd(e, t, "encType", i.encType, i, null), Fd(e, t, "method", i.method, i, null), Fd(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = un("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = dn);
				break;
			case "onScroll":
				r != null && X("scroll", e);
				break;
			case "onScrollEnd":
				r != null && X("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(a(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(a(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = un("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				X("beforetoggle", e), X("toggle", e), zt(e, "popover", r);
				break;
			case "xlinkActuate":
				Vt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Vt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Vt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Vt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Vt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Vt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Vt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Vt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Vt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				zt(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = cn.get(n) || n, zt(e, n, r));
		}
	}
	function Id(e, t, n, r, i, o) {
		switch (n) {
			case "style":
				on(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(a(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(a(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? nn(e, r) : (typeof r == "number" || typeof r == "bigint") && nn(e, "" + r);
				break;
			case "onScroll":
				r != null && X("scroll", e);
				break;
			case "onScrollEnd":
				r != null && X("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = dn);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!Mt.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), t = n.slice(2, i ? n.length - 7 : void 0), o = e[yt] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, i), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, i);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : zt(e, n, r);
			}
		}
	}
	function Ld(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				X("error", e), X("load", e);
				var r = !1, i = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							i = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(a(137, t));
						default: Fd(e, t, o, s, n, null);
					}
				}
				i && Fd(e, t, "srcSet", n.srcSet, n, null), r && Fd(e, t, "src", n.src, n, null);
				return;
			case "input":
				X("invalid", e);
				var c = o = s = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							i = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(a(137, t));
							break;
						default: Fd(e, t, r, d, n, null);
					}
				}
				Zt(e, o, c, l, u, s, i, !1);
				return;
			case "select":
				for (i in X("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(i) && (c = n[i], c != null)) switch (i) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: Fd(e, t, i, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && $t(e, !!r, n, !0) : $t(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in X("invalid", e), o = i = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						i = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(a(91));
						break;
					default: Fd(e, t, s, c, n, null);
				}
				tn(e, r, i, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: Fd(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				X("beforetoggle", e), X("toggle", e), X("cancel", e), X("close", e);
				break;
			case "iframe":
			case "object":
				X("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < yd.length; r++) X(yd[r], e);
				break;
			case "image":
				X("error", e), X("load", e);
				break;
			case "details":
				X("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": X("error", e), X("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(a(137, t));
					default: Fd(e, t, u, r, n, null);
				}
				return;
			default: if (sn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Id(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && Fd(e, t, c, r, n, null));
	}
	function Rd(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var i = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || Fd(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
							break;
						case "name":
							i = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(a(137, t));
							break;
						default: m !== f && Fd(e, t, p, m, r, f);
					}
				}
				Xt(e, s, c, l, u, d, o, i);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || Fd(e, t, o, null, r, l);
				}
				for (i in r) if (o = r[i], l = n[i], r.hasOwnProperty(i) && (o != null || l != null)) switch (i) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && Fd(e, t, i, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? $t(e, !!n, n ? [] : "", !1) : $t(e, !!n, t, !0)) : $t(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: Fd(e, t, c, null, r, i);
				}
				for (s in r) if (i = r[s], o = n[s], r.hasOwnProperty(s) && (i != null || o != null)) switch (s) {
					case "value":
						p = i;
						break;
					case "defaultValue":
						m = i;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (i != null) throw Error(a(91));
						break;
					default: i !== o && Fd(e, t, s, i, r, o);
				}
				en(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: Fd(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: Fd(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Fd(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(a(137, t));
						break;
					default: Fd(e, t, u, p, r, m);
				}
				return;
			default: if (sn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Id(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Id(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Fd(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || Fd(e, t, f, p, r, m);
	}
	function zd(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function Bd() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && zd(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && zd(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var Vd = null, Hd = null;
	function Ud(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Wd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Gd(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Kd(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var qd = null;
	function Jd() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== qd && (qd = e, !0) : (qd = null, !1);
	}
	var Yd = typeof setTimeout == "function" ? setTimeout : void 0, Xd = typeof clearTimeout == "function" ? clearTimeout : void 0, Zd = typeof Promise == "function" ? Promise : void 0, Qd = typeof queueMicrotask == "function" ? queueMicrotask : Zd === void 0 ? Yd : function(e) {
		return Zd.resolve(null).then(e).catch($d);
	};
	function $d(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function ef(e) {
		return e === "head";
	}
	function tf(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Pp(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") gf(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, gf(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[Tt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && gf(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Pp(t);
	}
	function nf(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function rf(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					rf(n), Et(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function af(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[Tt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = df(e.nextSibling), e === null) break;
		}
		return null;
	}
	function of(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = df(e.nextSibling), e === null)) return null;
		return e;
	}
	function sf(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = df(e.nextSibling), e === null)) return null;
		return e;
	}
	function cf(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function lf(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function uf(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function df(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var ff = null;
	function pf(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return df(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function mf(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function hf(e, t, n) {
		switch (t = Ud(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(a(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(a(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(a(454));
				return e;
			default: throw Error(a(451));
		}
	}
	function gf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Et(e);
	}
	var _f = /* @__PURE__ */ new Map(), vf = /* @__PURE__ */ new Set();
	function yf(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var bf = E.d;
	E.d = {
		f: xf,
		r: Sf,
		D: Tf,
		C: Ef,
		L: Df,
		m: Of,
		X: Af,
		S: kf,
		M: jf
	};
	function xf() {
		var e = bf.f(), t = Su();
		return e || t;
	}
	function Sf(e) {
		var t = Ot(e);
		t !== null && t.tag === 5 && t.type === "form" ? js(t) : bf.r(e);
	}
	var Cf = typeof document > "u" ? null : document;
	function wf(e, t, n) {
		var r = Cf;
		if (r && typeof t == "string" && t) {
			var i = Yt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), vf.has(i) || (vf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Ld(t, "link", e), D(t), r.head.appendChild(t)));
		}
	}
	function Tf(e) {
		bf.D(e), wf("dns-prefetch", e, null);
	}
	function Ef(e, t) {
		bf.C(e, t), wf("preconnect", e, t);
	}
	function Df(e, t, n) {
		bf.L(e, t, n);
		var r = Cf;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + Yt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Yt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Yt(n.imageSizes) + "\"]")) : i += "[href=\"" + Yt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Nf(e);
					break;
				case "script": a = Lf(e);
			}
			_f.has(a) || (e = h({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), _f.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Pf(a)) || t === "script" && r.querySelector(Rf(a)) || (t = r.createElement("link"), Ld(t, "link", e), D(t), r.head.appendChild(t)));
		}
	}
	function Of(e, t) {
		bf.m(e, t);
		var n = Cf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Yt(r) + "\"][href=\"" + Yt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Lf(e);
			}
			if (!_f.has(a) && (e = h({
				rel: "modulepreload",
				href: e
			}, t), _f.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Rf(a))) return;
				}
				r = n.createElement("link"), Ld(r, "link", e), D(r), n.head.appendChild(r);
			}
		}
	}
	function kf(e, t, n) {
		bf.S(e, t, n);
		var r = Cf;
		if (r && e) {
			var i = At(r).hoistableStyles, a = Nf(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Pf(a))) s.loading = 5;
				else {
					e = h({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = _f.get(a)) && Vf(e, n);
					var c = o = r.createElement("link");
					D(c), Ld(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Bf(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Af(e, t) {
		bf.X(e, t);
		var n = Cf;
		if (n && e) {
			var r = At(n).hoistableScripts, i = Lf(e), a = r.get(i);
			a || (a = n.querySelector(Rf(i)), a || (e = h({
				src: e,
				async: !0
			}, t), (t = _f.get(i)) && Hf(e, t), a = n.createElement("script"), D(a), Ld(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function jf(e, t) {
		bf.M(e, t);
		var n = Cf;
		if (n && e) {
			var r = At(n).hoistableScripts, i = Lf(e), a = r.get(i);
			a || (a = n.querySelector(Rf(i)), a || (e = h({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = _f.get(i)) && Hf(e, t), a = n.createElement("script"), D(a), Ld(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mf(e, t, n, r) {
		var i = (i = ye.current) ? yf(i) : null;
		if (!i) throw Error(a(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Nf(n.href), n = At(i).hoistableStyles, r = n.get(t), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Nf(n.href);
					var o = At(i).hoistableStyles, s = o.get(e);
					if (s || (i = i.ownerDocument || i, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = i.querySelector(Pf(e))) && !o._p && (s.instance = o, s.state.loading = 5), _f.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, _f.set(e, n), o || If(i, e, n, s.state))), t && r === null) throw Error(a(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(a(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Lf(n), n = At(i).hoistableScripts, r = n.get(t), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(a(444, e));
		}
	}
	function Nf(e) {
		return "href=\"" + Yt(e) + "\"";
	}
	function Pf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Ff(e) {
		return h({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function If(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Ld(t, "link", n), D(t), e.head.appendChild(t));
	}
	function Lf(e) {
		return "[src=\"" + Yt(e) + "\"]";
	}
	function Rf(e) {
		return "script[async]" + e;
	}
	function zf(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Yt(n.href) + "\"]");
				if (r) return t.instance = r, D(r), r;
				var i = h({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), D(r), Ld(r, "style", i), Bf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				i = Nf(n.href);
				var o = e.querySelector(Pf(i));
				if (o) return t.state.loading |= 4, t.instance = o, D(o), o;
				r = Ff(n), (i = _f.get(i)) && Vf(r, i), o = (e.ownerDocument || e).createElement("link"), D(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Ld(o, "link", r), t.state.loading |= 4, Bf(o, n.precedence, e), t.instance = o;
			case "script": return o = Lf(n.src), (i = e.querySelector(Rf(o))) ? (t.instance = i, D(i), i) : (r = n, (i = _f.get(o)) && (r = h({}, n), Hf(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), D(i), Ld(i, "link", r), e.head.appendChild(i), t.instance = i);
			case "void": return null;
			default: throw Error(a(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Bf(r, n.precedence, e));
		return t.instance;
	}
	function Bf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Vf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Hf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Uf = null;
	function Z(e, t, n) {
		if (Uf === null) {
			var r = /* @__PURE__ */ new Map(), i = Uf = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Uf, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[Tt] || a[vt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Wf(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Gf(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Kf(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function qf(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Nf(r.href), a = t.querySelector(Pf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Yf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, D(a);
					return;
				}
				a = t.ownerDocument || t, r = Ff(r), (i = _f.get(i)) && Vf(r, i), a = a.createElement("link"), D(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Ld(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Yf.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var Jf = 0;
	function Q(e, t) {
		return e.stylesheets && e.count === 0 && Zf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && Zf(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && Jf === 0 && (Jf = 62500 * Bd());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Zf(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > Jf ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function Yf() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) Zf(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var Xf = null;
	function Zf(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, Xf = /* @__PURE__ */ new Map(), t.forEach(Qf, e), Xf = null, Yf.call(e));
	}
	function Qf(e, t) {
		if (!(t.state.loading & 4)) {
			var n = Xf.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), Xf.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Yf.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var $f = {
		$$typeof: te,
		Provider: null,
		Consumer: null,
		_currentValue: de,
		_currentValue2: de,
		_threadCount: 0
	};
	function ep(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = st(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = st(0), this.hiddenUpdates = st(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function tp(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ep(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = hi(3, null, null, t), e.current = a, a.stateNode = e, t = ma(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, qa(a), e;
	}
	function np(e) {
		return e ? (e = pi, e) : pi;
	}
	function rp(e, t, n, r, i, a) {
		i = np(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ya(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Xa(e, r, t), n !== null && (_u(n, e, t), Za(n, e, t));
	}
	function ip(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ap(e, t) {
		ip(e, t), (e = e.alternate) && ip(e, t);
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = ui(e, 67108864);
			t !== null && _u(t, e, 67108864), ap(e, 67108864);
		}
	}
	function sp(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = hu();
			t = pt(t);
			var n = ui(e, t);
			n !== null && _u(n, e, t), ap(e, t);
		}
	}
	var cp = !0;
	function lp(e, t, n, r) {
		var i = T.T;
		T.T = null;
		var a = E.p;
		try {
			E.p = 2, dp(e, t, n, r);
		} finally {
			E.p = a, T.T = i;
		}
	}
	function up(e, t, n, r) {
		var i = T.T;
		T.T = null;
		var a = E.p;
		try {
			E.p = 8, dp(e, t, n, r);
		} finally {
			E.p = a, T.T = i;
		}
	}
	function dp(e, t, n, r) {
		if (cp) {
			var i = fp(r);
			if (i === null) Ed(e, t, r, pp, n), wp(e, r);
			else if (Ep(i, e, t, n, r)) r.stopPropagation();
			else if (wp(e, r), t & 4 && -1 < Cp.indexOf(e)) {
				for (; i !== null;) {
					var a = Ot(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = nt(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ye(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									ad(a), !(U & 6) && (ru = Le() + 500, od(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = ui(a, 2), s !== null && _u(s, a, 2), Su(), ap(a, 2);
					}
					if (a = fp(r), a === null && Ed(e, t, r, pp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Ed(e, t, r, null, n);
		}
	}
	function fp(e) {
		return e = pn(e), mp(e);
	}
	var pp = null;
	function mp(e) {
		if (pp = null, e = Dt(e), e !== null) {
			var t = l(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = u(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = d(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return pp = e, null;
	}
	function hp(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "resize":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Re()) {
				case ze: return 2;
				case Be: return 8;
				case Ve:
				case He: return 32;
				case Ue: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var gp = !1, _p = null, vp = null, yp = null, bp = /* @__PURE__ */ new Map(), xp = /* @__PURE__ */ new Map(), Sp = [], Cp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function wp(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				_p = null;
				break;
			case "dragenter":
			case "dragleave":
				vp = null;
				break;
			case "mouseover":
			case "mouseout":
				yp = null;
				break;
			case "pointerover":
			case "pointerout":
				bp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": xp.delete(t.pointerId);
		}
	}
	function Tp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Ot(t), t !== null && op(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ep(e, t, n, r, i) {
		switch (t) {
			case "focusin": return _p = Tp(_p, e, t, n, r, i), !0;
			case "dragenter": return vp = Tp(vp, e, t, n, r, i), !0;
			case "mouseover": return yp = Tp(yp, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return bp.set(a, Tp(bp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, xp.set(a, Tp(xp.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Dp(e) {
		var t = Dt(e.target);
		if (t !== null) {
			var n = l(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = u(n), t !== null) {
						e.blockedOn = t, gt(e.priority, function() {
							sp(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = d(n), t !== null) {
						e.blockedOn = t, gt(e.priority, function() {
							sp(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Op(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = fp(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				fn = r, n.target.dispatchEvent(r), fn = null;
			} else return t = Ot(n), t !== null && op(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function kp(e, t, n) {
		Op(e) && n.delete(t);
	}
	function Ap() {
		gp = !1, _p !== null && Op(_p) && (_p = null), vp !== null && Op(vp) && (vp = null), yp !== null && Op(yp) && (yp = null), bp.forEach(kp), xp.forEach(kp);
	}
	function jp(e, n) {
		e.blockedOn === n && (e.blockedOn = null, gp || (gp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Ap)));
	}
	var Mp = null;
	function Np(e) {
		Mp !== e && (Mp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Mp === e && (Mp = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (mp(r || n) === null) continue;
					break;
				}
				var a = Ot(n);
				a !== null && (e.splice(t, 3), t -= 3, ks(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Pp(e) {
		function t(t) {
			return jp(t, e);
		}
		_p !== null && jp(_p, e), vp !== null && jp(vp, e), yp !== null && jp(yp, e), bp.forEach(t), xp.forEach(t);
		for (var n = 0; n < Sp.length; n++) {
			var r = Sp[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Sp.length && (n = Sp[0], n.blockedOn === null);) Dp(n), n.blockedOn === null && Sp.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[yt] || null;
			if (typeof a == "function") o || Np(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[yt] || null) s = o.formAction;
					else if (mp(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Np(n);
			}
		}
	}
	function Fp() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Ip(e) {
		this._internalRoot = e;
	}
	Lp.prototype.render = Ip.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(a(409));
		var n = t.current;
		rp(n, hu(), e, t, null, null);
	}, Lp.prototype.unmount = Ip.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			rp(e.current, 2, null, e, null, null), Su(), t[bt] = null;
		}
	};
	function Lp(e) {
		this._internalRoot = e;
	}
	Lp.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = ht();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Sp.length && t !== 0 && t < Sp[n].priority; n++);
			Sp.splice(n, 0, e), n === 0 && Dp(e);
		}
	};
	var Rp = n.version;
	if (Rp !== "19.2.0") throw Error(a(527, Rp, "19.2.0"));
	E.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
		return e = p(t), e = e === null ? null : m(e), e = e === null ? null : e.stateNode, e;
	};
	var zp = {
		bundleType: 0,
		version: "19.2.0",
		rendererPackageName: "react-dom",
		currentDispatcherRef: T,
		reconcilerVersion: "19.2.0"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Bp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Bp.isDisabled && Bp.supportsFiber) try {
			Ke = Bp.inject(zp), qe = Bp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!s(e)) throw Error(a(299));
		var n = !1, r = "", i = Xs, o = Zs, c = Qs;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = tp(e, 1, !1, null, null, n, r, null, i, o, c, Fp), e[bt] = t.current, wd(e), new Ip(t);
	};
})), u = /* @__PURE__ */ t(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = l();
})), d = i(), f = u(), p = "voice-consent/1", m = [
	"low",
	"medium",
	"high"
], h = [
	"en",
	"hi",
	"te"
];
function g(e) {
	let t = e ?? {};
	return {
		enabled: t.enabled === !0,
		consentVersion: typeof t.consent_version == "string" && t.consent_version ? t.consent_version : p
	};
}
function _(e) {
	let t = e.getElementById("assistant-context");
	if (!t?.textContent) throw Error("assistant context missing");
	let n;
	try {
		n = JSON.parse(t.textContent);
	} catch {
		throw Error("assistant context is not JSON");
	}
	let r = n.application, i = n.user, a = n.csrf_token;
	if (typeof r != "string" || !r) throw Error("assistant context has no application");
	if (typeof i != "string" || !i) throw Error("assistant context has no user");
	if (typeof a != "string" || !a) throw Error("assistant context has no CSRF token");
	return {
		application: r,
		user: i,
		csrfToken: a,
		literacy: typeof n.literacy == "string" && m.includes(n.literacy) ? n.literacy : "medium",
		locale: typeof n.locale == "string" && h.includes(n.locale) ? n.locale : "en",
		voice: g(n.voice)
	};
}
// node_modules/uuid/dist/esm-browser/stringify.js
var v = [];
for (let e = 0; e < 256; ++e) v.push((e + 256).toString(16).slice(1));
function y(e, t = 0) {
	return (v[e[t + 0]] + v[e[t + 1]] + v[e[t + 2]] + v[e[t + 3]] + "-" + v[e[t + 4]] + v[e[t + 5]] + "-" + v[e[t + 6]] + v[e[t + 7]] + "-" + v[e[t + 8]] + v[e[t + 9]] + "-" + v[e[t + 10]] + v[e[t + 11]] + v[e[t + 12]] + v[e[t + 13]] + v[e[t + 14]] + v[e[t + 15]]).toLowerCase();
}
// node_modules/uuid/dist/esm-browser/rng.js
var b, x = /* @__PURE__ */ new Uint8Array(16);
function ee() {
	if (!b) {
		if (typeof crypto > "u" || !crypto.getRandomValues) throw Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
		b = crypto.getRandomValues.bind(crypto);
	}
	return b(x);
}
var te = { randomUUID: typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto) };
// node_modules/uuid/dist/esm-browser/v4.js
function S(e, t, n) {
	if (te.randomUUID && !t && !e) return te.randomUUID();
	e ||= {};
	let r = e.random ?? e.rng?.() ?? ee();
	if (r.length < 16) throw Error("Random bytes length must be >= 16");
	if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
		if (n ||= 0, n < 0 || n + 16 > t.length) throw RangeError(`UUID byte range ${n}:${n + 15} is out of buffer bounds`);
		for (let e = 0; e < 16; ++e) t[n + e] = r[e];
		return t;
	}
	return y(r);
}
// node_modules/@ag-ui/core/dist/version-CTNE2I0_.mjs
var C = /* @__PURE__ */ function(e) {
	return e.TEXT_MESSAGE_START = "TEXT_MESSAGE_START", e.TEXT_MESSAGE_CONTENT = "TEXT_MESSAGE_CONTENT", e.TEXT_MESSAGE_END = "TEXT_MESSAGE_END", e.TEXT_MESSAGE_CHUNK = "TEXT_MESSAGE_CHUNK", e.TOOL_CALL_START = "TOOL_CALL_START", e.TOOL_CALL_ARGS = "TOOL_CALL_ARGS", e.TOOL_CALL_END = "TOOL_CALL_END", e.TOOL_CALL_CHUNK = "TOOL_CALL_CHUNK", e.TOOL_CALL_RESULT = "TOOL_CALL_RESULT", e.STATE_SNAPSHOT = "STATE_SNAPSHOT", e.STATE_DELTA = "STATE_DELTA", e.MESSAGES_SNAPSHOT = "MESSAGES_SNAPSHOT", e.ACTIVITY_SNAPSHOT = "ACTIVITY_SNAPSHOT", e.ACTIVITY_DELTA = "ACTIVITY_DELTA", e.RAW = "RAW", e.CUSTOM = "CUSTOM", e.RUN_STARTED = "RUN_STARTED", e.RUN_FINISHED = "RUN_FINISHED", e.RUN_ERROR = "RUN_ERROR", e.STEP_STARTED = "STEP_STARTED", e.STEP_FINISHED = "STEP_FINISHED", e.REASONING_START = "REASONING_START", e.REASONING_MESSAGE_START = "REASONING_MESSAGE_START", e.REASONING_MESSAGE_CONTENT = "REASONING_MESSAGE_CONTENT", e.REASONING_MESSAGE_END = "REASONING_MESSAGE_END", e.REASONING_MESSAGE_CHUNK = "REASONING_MESSAGE_CHUNK", e.REASONING_END = "REASONING_END", e.REASONING_ENCRYPTED_VALUE = "REASONING_ENCRYPTED_VALUE", e.SUBAGENT_STARTED = "SUBAGENT_STARTED", e.SUBAGENT_FINISHED = "SUBAGENT_FINISHED", e.SUBAGENT_ERROR = "SUBAGENT_ERROR", e;
}({}), ne = {
	TextMessageStartEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId",
			"role",
			"name"
		],
		fields: {}
	},
	TextMessageContentEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	TextMessageEndEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	TextMessageChunkEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId",
			"messageId",
			"role",
			"delta",
			"name"
		],
		fields: {}
	},
	ToolCallStartEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId",
			"parentMessageId"
		],
		fields: {}
	},
	ToolCallArgsEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	ToolCallEndEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	ToolCallChunkEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId",
			"toolCallId",
			"toolCallName",
			"parentMessageId",
			"delta"
		],
		fields: {}
	},
	TextPart: {
		optional: ["id", "metadata"],
		fields: {}
	},
	DataSource: {
		optional: [],
		fields: {}
	},
	UrlSource: {
		optional: ["mimeType"],
		fields: {}
	},
	FileSource: {
		optional: ["provider", "mimeType"],
		fields: {}
	},
	PartSource: {
		discriminator: "type",
		variants: {
			data: "DataSource",
			url: "UrlSource",
			file: "FileSource"
		}
	},
	ImagePart: {
		optional: ["id", "metadata"],
		fields: { source: "PartSource" }
	},
	AudioPart: {
		optional: ["id", "metadata"],
		fields: { source: "PartSource" }
	},
	VideoPart: {
		optional: ["id", "metadata"],
		fields: { source: "PartSource" }
	},
	DocumentPart: {
		optional: ["id", "metadata"],
		fields: { source: "PartSource" }
	},
	ContentPart: {
		discriminator: "type",
		variants: {
			text: "TextPart",
			image: "ImagePart",
			audio: "AudioPart",
			video: "VideoPart",
			document: "DocumentPart"
		}
	},
	ToolCallResultEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId",
			"role"
		],
		fields: { content: { array: "ContentPart" } }
	},
	StateSnapshotEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	AddOperation: {
		optional: [],
		fields: {}
	},
	RemoveOperation: {
		optional: [],
		fields: {}
	},
	ReplaceOperation: {
		optional: [],
		fields: {}
	},
	MoveOperation: {
		optional: [],
		fields: {}
	},
	CopyOperation: {
		optional: [],
		fields: {}
	},
	TestOperation: {
		optional: [],
		fields: {}
	},
	JsonPatchOperation: {
		discriminator: "op",
		variants: {
			add: "AddOperation",
			remove: "RemoveOperation",
			replace: "ReplaceOperation",
			move: "MoveOperation",
			copy: "CopyOperation",
			test: "TestOperation"
		}
	},
	StateDeltaEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: { delta: { array: "JsonPatchOperation" } }
	},
	DeveloperMessage: {
		optional: [
			"subagentRunId",
			"name",
			"encryptedValue",
			"metadata"
		],
		fields: {}
	},
	SystemMessage: {
		optional: [
			"subagentRunId",
			"name",
			"encryptedValue",
			"metadata"
		],
		fields: {}
	},
	FunctionCall: {
		optional: [],
		fields: {}
	},
	ToolCall: {
		optional: ["encryptedValue", "metadata"],
		fields: { function: "FunctionCall" }
	},
	AssistantMessage: {
		optional: [
			"subagentRunId",
			"name",
			"encryptedValue",
			"metadata",
			"content",
			"toolCalls"
		],
		fields: { toolCalls: { array: "ToolCall" } }
	},
	UserMessage: {
		optional: [
			"subagentRunId",
			"name",
			"encryptedValue",
			"metadata"
		],
		fields: { content: { array: "ContentPart" } }
	},
	ToolMessage: {
		optional: [
			"subagentRunId",
			"error",
			"encryptedValue",
			"metadata"
		],
		fields: { content: { array: "ContentPart" } }
	},
	ActivityMessage: {
		optional: ["subagentRunId", "metadata"],
		fields: {}
	},
	ReasoningMessage: {
		optional: [
			"subagentRunId",
			"encryptedValue",
			"metadata"
		],
		fields: {}
	},
	Message: {
		discriminator: "role",
		variants: {
			developer: "DeveloperMessage",
			system: "SystemMessage",
			assistant: "AssistantMessage",
			user: "UserMessage",
			tool: "ToolMessage",
			activity: "ActivityMessage",
			reasoning: "ReasoningMessage"
		}
	},
	MessagesSnapshotEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata"
		],
		fields: { messages: { array: "Message" } }
	},
	ActivitySnapshotEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId",
			"replace"
		],
		fields: {}
	},
	ActivityDeltaEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: { patch: { array: "JsonPatchOperation" } }
	},
	RawEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId",
			"source"
		],
		fields: {}
	},
	CustomEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	Tool: {
		optional: ["parameters", "metadata"],
		fields: {}
	},
	Context: {
		optional: [],
		fields: {}
	},
	ResumeEntry: {
		optional: ["payload", "metadata"],
		fields: {}
	},
	RunAgentInput: {
		optional: [
			"protocolVersion",
			"parentRunId",
			"state",
			"tools",
			"context",
			"forwardedProps",
			"resume"
		],
		fields: {
			messages: { array: "Message" },
			tools: { array: "Tool" },
			context: { array: "Context" },
			resume: { array: "ResumeEntry" }
		}
	},
	RunStartedEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"protocolVersion",
			"parentRunId",
			"input"
		],
		fields: { input: "RunAgentInput" }
	},
	RunFinishedSuccessOutcome: {
		optional: ["pendingToolCallIds"],
		fields: {}
	},
	Interrupt: {
		optional: [
			"subagentRunId",
			"message",
			"toolCallId",
			"responseSchema",
			"expiresAt",
			"metadata"
		],
		fields: {}
	},
	RunFinishedInterruptOutcome: {
		optional: [],
		fields: { interrupts: { array: "Interrupt" } }
	},
	RunFinishedCancelledOutcome: {
		optional: [],
		fields: {}
	},
	RunFinishedOutcome: {
		discriminator: "type",
		variants: {
			success: "RunFinishedSuccessOutcome",
			interrupt: "RunFinishedInterruptOutcome",
			cancelled: "RunFinishedCancelledOutcome"
		}
	},
	TokenUsage: {
		optional: [
			"provider",
			"model",
			"inputTokens",
			"outputTokens",
			"totalTokens",
			"reasoningTokens",
			"cachedInputTokens",
			"cacheWriteInputTokens"
		],
		fields: {}
	},
	RunFinishedEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"result",
			"outcome",
			"usage"
		],
		fields: {
			outcome: "RunFinishedOutcome",
			usage: { array: "TokenUsage" }
		}
	},
	RunErrorEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"code",
			"usage"
		],
		fields: { usage: { array: "TokenUsage" } }
	},
	StepStartedEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	StepFinishedEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	ReasoningStartEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	ReasoningMessageStartEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	ReasoningMessageContentEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	ReasoningMessageEndEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	ReasoningMessageChunkEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId",
			"messageId",
			"delta"
		],
		fields: {}
	},
	ReasoningEndEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	ReasoningEncryptedValueEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"subagentRunId"
		],
		fields: {}
	},
	SubagentStartedEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"description",
			"parentSubagentRunId",
			"parentToolCallId",
			"parentMessageId"
		],
		fields: {}
	},
	SubagentFinishedSuccessOutcome: {
		optional: [],
		fields: {}
	},
	SubagentFinishedSuspendedOutcome: {
		optional: ["interruptIds"],
		fields: {}
	},
	SubagentFinishedOutcome: {
		discriminator: "type",
		variants: {
			success: "SubagentFinishedSuccessOutcome",
			suspended: "SubagentFinishedSuspendedOutcome"
		}
	},
	SubagentFinishedEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"result",
			"outcome"
		],
		fields: { outcome: "SubagentFinishedOutcome" }
	},
	SubagentErrorEvent: {
		optional: [
			"timestamp",
			"rawEvent",
			"metadata",
			"code"
		],
		fields: {}
	},
	Event: {
		discriminator: "type",
		variants: {
			TEXT_MESSAGE_START: "TextMessageStartEvent",
			TEXT_MESSAGE_CONTENT: "TextMessageContentEvent",
			TEXT_MESSAGE_END: "TextMessageEndEvent",
			TEXT_MESSAGE_CHUNK: "TextMessageChunkEvent",
			TOOL_CALL_START: "ToolCallStartEvent",
			TOOL_CALL_ARGS: "ToolCallArgsEvent",
			TOOL_CALL_END: "ToolCallEndEvent",
			TOOL_CALL_CHUNK: "ToolCallChunkEvent",
			TOOL_CALL_RESULT: "ToolCallResultEvent",
			STATE_SNAPSHOT: "StateSnapshotEvent",
			STATE_DELTA: "StateDeltaEvent",
			MESSAGES_SNAPSHOT: "MessagesSnapshotEvent",
			ACTIVITY_SNAPSHOT: "ActivitySnapshotEvent",
			ACTIVITY_DELTA: "ActivityDeltaEvent",
			RAW: "RawEvent",
			CUSTOM: "CustomEvent",
			RUN_STARTED: "RunStartedEvent",
			RUN_FINISHED: "RunFinishedEvent",
			RUN_ERROR: "RunErrorEvent",
			STEP_STARTED: "StepStartedEvent",
			STEP_FINISHED: "StepFinishedEvent",
			REASONING_START: "ReasoningStartEvent",
			REASONING_MESSAGE_START: "ReasoningMessageStartEvent",
			REASONING_MESSAGE_CONTENT: "ReasoningMessageContentEvent",
			REASONING_MESSAGE_END: "ReasoningMessageEndEvent",
			REASONING_MESSAGE_CHUNK: "ReasoningMessageChunkEvent",
			REASONING_END: "ReasoningEndEvent",
			REASONING_ENCRYPTED_VALUE: "ReasoningEncryptedValueEvent",
			SUBAGENT_STARTED: "SubagentStartedEvent",
			SUBAGENT_FINISHED: "SubagentFinishedEvent",
			SUBAGENT_ERROR: "SubagentErrorEvent"
		}
	},
	SubagentInfo: {
		optional: ["description"],
		fields: {}
	},
	IdentityCapabilities: {
		optional: [
			"name",
			"type",
			"description",
			"version",
			"provider",
			"documentationUrl",
			"metadata"
		],
		fields: {}
	},
	TransportCapabilities: {
		optional: [
			"streaming",
			"websocket",
			"httpBinary",
			"pushNotifications",
			"resumable"
		],
		fields: {}
	},
	ToolsCapabilities: {
		optional: [
			"supported",
			"items",
			"parallelCalls",
			"clientProvided"
		],
		fields: { items: { array: "Tool" } }
	},
	OutputCapabilities: {
		optional: ["structuredOutput", "supportedMimeTypes"],
		fields: {}
	},
	StateCapabilities: {
		optional: [
			"snapshots",
			"deltas",
			"memory",
			"persistentState"
		],
		fields: {}
	},
	MultiAgentCapabilities: {
		optional: [
			"supported",
			"delegation",
			"handoffs",
			"subagents"
		],
		fields: { subagents: { array: "SubagentInfo" } }
	},
	ReasoningCapabilities: {
		optional: [
			"supported",
			"streaming",
			"encrypted"
		],
		fields: {}
	},
	MultimodalInputCapabilities: {
		optional: [
			"image",
			"audio",
			"video",
			"pdf",
			"file"
		],
		fields: {}
	},
	MultimodalOutputCapabilities: {
		optional: ["image", "audio"],
		fields: {}
	},
	MultimodalCapabilities: {
		optional: ["input", "output"],
		fields: {
			input: "MultimodalInputCapabilities",
			output: "MultimodalOutputCapabilities"
		}
	},
	ExecutionCapabilities: {
		optional: [
			"codeExecution",
			"sandboxed",
			"maxIterations",
			"maxExecutionTime"
		],
		fields: {}
	},
	HumanInTheLoopCapabilities: {
		optional: [
			"supported",
			"approvals",
			"interventions",
			"feedback",
			"interrupts",
			"approveWithEdits"
		],
		fields: {}
	},
	AgentCapabilities: {
		optional: [
			"identity",
			"transport",
			"tools",
			"output",
			"state",
			"multiAgent",
			"reasoning",
			"multimodal",
			"execution",
			"humanInTheLoop",
			"custom"
		],
		fields: {
			identity: "IdentityCapabilities",
			transport: "TransportCapabilities",
			tools: "ToolsCapabilities",
			output: "OutputCapabilities",
			state: "StateCapabilities",
			multiAgent: "MultiAgentCapabilities",
			reasoning: "ReasoningCapabilities",
			multimodal: "MultimodalCapabilities",
			execution: "ExecutionCapabilities",
			humanInTheLoop: "HumanInTheLoopCapabilities"
		}
	}
};
function re(e, t) {
	if (typeof t == "string") return re(e, ne[t]);
	if ("array" in t) {
		if (!Array.isArray(e)) return e;
		let n = e.map((e) => re(e, t.array));
		return n.every((t, n) => t === e[n]) ? e : n;
	}
	if (typeof e != "object" || !e || Array.isArray(e)) return e;
	let n = e;
	if ("discriminator" in t) {
		let r = n[t.discriminator];
		return typeof r == "string" && Object.prototype.hasOwnProperty.call(t.variants, r) ? re(e, t.variants[r]) : e;
	}
	let r = n;
	for (let e of t.optional) Object.prototype.hasOwnProperty.call(n, e) && n[e] === null && (r === n && (r = { ...n }), delete r[e]);
	for (let [e, i] of Object.entries(t.fields)) {
		if (!Object.prototype.hasOwnProperty.call(r, e)) continue;
		let t = re(r[e], i);
		t !== r[e] && (r === n && (r = { ...n }), r[e] = t);
	}
	return r;
}
function ie(e, t) {
	return re(e, t);
}
var w = class extends Error {
	constructor(e) {
		super(e);
	}
}, ae = class extends w {
	constructor() {
		super("Connect not implemented. This method is not supported by the current agent.");
	}
};
function oe(e, t) {
	return t === void 0 ? e : e === void 0 ? { ...t } : {
		...e,
		...t
	};
}
function se(e) {
	return e === void 0 ? "" : typeof e == "string" ? e : e.filter((e) => e.type === "text").map((e) => e.text).join("");
}
function ce(e) {
	return Array.isArray(e) && e.some((e) => e.type !== "text");
}
// node_modules/fast-json-patch/module/helpers.mjs
var le = (function() {
	var e = function(t, n) {
		return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
			e.__proto__ = t;
		} || function(e, t) {
			for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
		}, e(t, n);
	};
	return function(t, n) {
		e(t, n);
		function r() {
			this.constructor = t;
		}
		t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
	};
})(), ue = Object.prototype.hasOwnProperty;
function T(e, t) {
	return ue.call(e, t);
}
function E(e) {
	if (Array.isArray(e)) {
		for (var t = Array(e.length), n = 0; n < t.length; n++) t[n] = "" + n;
		return t;
	}
	if (Object.keys) return Object.keys(e);
	var r = [];
	for (var i in e) T(e, i) && r.push(i);
	return r;
}
function de(e) {
	switch (typeof e) {
		case "object": return JSON.parse(JSON.stringify(e));
		case "undefined": return null;
		default: return e;
	}
}
function fe(e) {
	for (var t = 0, n = e.length, r; t < n;) if (r = e.charCodeAt(t), r >= 48 && r <= 57) t++;
	else return !1;
	return !0;
}
function pe(e) {
	return e.indexOf("/") === -1 && e.indexOf("~") === -1 ? e : e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function me(e) {
	return e.replace(/~1/g, "/").replace(/~0/g, "~");
}
function he(e) {
	if (e === void 0) return !0;
	if (e) {
		if (Array.isArray(e)) {
			for (var t = 0, n = e.length; t < n; t++) if (he(e[t])) return !0;
		} else if (typeof e == "object") {
			for (var r = E(e), i = r.length, a = 0; a < i; a++) if (he(e[r[a]])) return !0;
		}
	}
	return !1;
}
function ge(e, t) {
	var n = [e];
	for (var r in t) {
		var i = typeof t[r] == "object" ? JSON.stringify(t[r], null, 2) : t[r];
		i !== void 0 && n.push(r + ": " + i);
	}
	return n.join("\n");
}
var _e = function(e) {
	le(t, e);
	function t(t, n, r, i, a) {
		var o = this.constructor, s = e.call(this, ge(t, {
			name: n,
			index: r,
			operation: i,
			tree: a
		})) || this;
		return s.name = n, s.index = r, s.operation = i, s.tree = a, Object.setPrototypeOf(s, o.prototype), s.message = ge(t, {
			name: n,
			index: r,
			operation: i,
			tree: a
		}), s;
	}
	return t;
}(Error), ve = /* @__PURE__ */ n({
	JsonPatchError: () => ye,
	_areEquals: () => ke,
	applyOperation: () => we,
	applyPatch: () => Te,
	applyReducer: () => Ee,
	deepClone: () => be,
	getValueByPointer: () => Ce,
	validate: () => Oe,
	validator: () => De
}), ye = _e, be = de, xe = {
	add: function(e, t, n) {
		return e[t] = this.value, { newDocument: n };
	},
	remove: function(e, t, n) {
		var r = e[t];
		return delete e[t], {
			newDocument: n,
			removed: r
		};
	},
	replace: function(e, t, n) {
		var r = e[t];
		return e[t] = this.value, {
			newDocument: n,
			removed: r
		};
	},
	move: function(e, t, n) {
		var r = Ce(n, this.path);
		r &&= de(r);
		var i = we(n, {
			op: "remove",
			path: this.from
		}).removed;
		return we(n, {
			op: "add",
			path: this.path,
			value: i
		}), {
			newDocument: n,
			removed: r
		};
	},
	copy: function(e, t, n) {
		var r = Ce(n, this.from);
		return we(n, {
			op: "add",
			path: this.path,
			value: de(r)
		}), { newDocument: n };
	},
	test: function(e, t, n) {
		return {
			newDocument: n,
			test: ke(e[t], this.value)
		};
	},
	_get: function(e, t, n) {
		return this.value = e[t], { newDocument: n };
	}
}, Se = {
	add: function(e, t, n) {
		return fe(t) ? e.splice(t, 0, this.value) : e[t] = this.value, {
			newDocument: n,
			index: t
		};
	},
	remove: function(e, t, n) {
		return {
			newDocument: n,
			removed: e.splice(t, 1)[0]
		};
	},
	replace: function(e, t, n) {
		var r = e[t];
		return e[t] = this.value, {
			newDocument: n,
			removed: r
		};
	},
	move: xe.move,
	copy: xe.copy,
	test: xe.test,
	_get: xe._get
};
function Ce(e, t) {
	if (t == "") return e;
	var n = {
		op: "_get",
		path: t
	};
	return we(e, n), n.value;
}
function we(e, t, n, r, i, a) {
	if (n === void 0 && (n = !1), r === void 0 && (r = !0), i === void 0 && (i = !0), a === void 0 && (a = 0), n && (typeof n == "function" ? n(t, 0, e, t.path) : De(t, 0)), t.path === "") {
		var o = { newDocument: e };
		if (t.op === "add") return o.newDocument = t.value, o;
		if (t.op === "replace") return o.newDocument = t.value, o.removed = e, o;
		if (t.op === "move" || t.op === "copy") return o.newDocument = Ce(e, t.from), t.op === "move" && (o.removed = e), o;
		if (t.op === "test") {
			if (o.test = ke(e, t.value), o.test === !1) throw new ye("Test operation failed", "TEST_OPERATION_FAILED", a, t, e);
			return o.newDocument = e, o;
		}
		if (t.op === "remove") return o.removed = e, o.newDocument = null, o;
		if (t.op === "_get") return t.value = e, o;
		if (n) throw new ye("Operation `op` property is not one of operations defined in RFC-6902", "OPERATION_OP_INVALID", a, t, e);
		return o;
	}
	r || (e = de(e));
	var s = (t.path || "").split("/"), c = e, l = 1, u = s.length, d = void 0, f = void 0, p = void 0;
	for (p = typeof n == "function" ? n : De;;) {
		if (f = s[l], f && f.indexOf("~") != -1 && (f = me(f)), i && (f == "__proto__" || f == "prototype" && l > 0 && s[l - 1] == "constructor")) throw TypeError("JSON-Patch: modifying `__proto__` or `constructor/prototype` prop is banned for security reasons, if this was on purpose, please set `banPrototypeModifications` flag false and pass it to this function. More info in fast-json-patch README");
		if (n && d === void 0 && (c[f] === void 0 ? d = s.slice(0, l).join("/") : l == u - 1 && (d = t.path), d !== void 0 && p(t, 0, e, d)), l++, Array.isArray(c)) {
			if (f === "-") f = c.length;
			else if (n && !fe(f)) throw new ye("Expected an unsigned base-10 integer value, making the new referenced value the array element with the zero-based index", "OPERATION_PATH_ILLEGAL_ARRAY_INDEX", a, t, e);
			else fe(f) && (f = ~~f);
			if (l >= u) {
				if (n && t.op === "add" && f > c.length) throw new ye("The specified index MUST NOT be greater than the number of elements in the array", "OPERATION_VALUE_OUT_OF_BOUNDS", a, t, e);
				var o = Se[t.op].call(t, c, f, e);
				if (o.test === !1) throw new ye("Test operation failed", "TEST_OPERATION_FAILED", a, t, e);
				return o;
			}
		} else if (l >= u) {
			var o = xe[t.op].call(t, c, f, e);
			if (o.test === !1) throw new ye("Test operation failed", "TEST_OPERATION_FAILED", a, t, e);
			return o;
		}
		if (c = c[f], n && l < u && (!c || typeof c != "object")) throw new ye("Cannot perform operation at the desired path", "OPERATION_PATH_UNRESOLVABLE", a, t, e);
	}
}
function Te(e, t, n, r, i) {
	if (r === void 0 && (r = !0), i === void 0 && (i = !0), n && !Array.isArray(t)) throw new ye("Patch sequence must be an array", "SEQUENCE_NOT_AN_ARRAY");
	r || (e = de(e));
	for (var a = Array(t.length), o = 0, s = t.length; o < s; o++) a[o] = we(e, t[o], n, !0, i, o), e = a[o].newDocument;
	return a.newDocument = e, a;
}
function Ee(e, t, n) {
	var r = we(e, t);
	if (r.test === !1) throw new ye("Test operation failed", "TEST_OPERATION_FAILED", n, t, e);
	return r.newDocument;
}
function De(e, t, n, r) {
	if (typeof e != "object" || !e || Array.isArray(e)) throw new ye("Operation is not an object", "OPERATION_NOT_AN_OBJECT", t, e, n);
	if (!xe[e.op]) throw new ye("Operation `op` property is not one of operations defined in RFC-6902", "OPERATION_OP_INVALID", t, e, n);
	if (typeof e.path != "string") throw new ye("Operation `path` property is not a string", "OPERATION_PATH_INVALID", t, e, n);
	if (e.path.indexOf("/") !== 0 && e.path.length > 0) throw new ye("Operation `path` property must start with \"/\"", "OPERATION_PATH_INVALID", t, e, n);
	if ((e.op === "move" || e.op === "copy") && typeof e.from != "string") throw new ye("Operation `from` property is not present (applicable in `move` and `copy` operations)", "OPERATION_FROM_REQUIRED", t, e, n);
	if ((e.op === "add" || e.op === "replace" || e.op === "test") && e.value === void 0) throw new ye("Operation `value` property is not present (applicable in `add`, `replace` and `test` operations)", "OPERATION_VALUE_REQUIRED", t, e, n);
	if ((e.op === "add" || e.op === "replace" || e.op === "test") && he(e.value)) throw new ye("Operation `value` property is not present (applicable in `add`, `replace` and `test` operations)", "OPERATION_VALUE_CANNOT_CONTAIN_UNDEFINED", t, e, n);
	if (n) {
		if (e.op == "add") {
			var i = e.path.split("/").length, a = r.split("/").length;
			if (i !== a + 1 && i !== a) throw new ye("Cannot perform an `add` operation at the desired path", "OPERATION_PATH_CANNOT_ADD", t, e, n);
		} else if (e.op === "replace" || e.op === "remove" || e.op === "_get") {
			if (e.path !== r) throw new ye("Cannot perform the operation at a path that does not exist", "OPERATION_PATH_UNRESOLVABLE", t, e, n);
		} else if (e.op === "move" || e.op === "copy") {
			var o = Oe([{
				op: "_get",
				path: e.from,
				value: void 0
			}], n);
			if (o && o.name === "OPERATION_PATH_UNRESOLVABLE") throw new ye("Cannot perform the operation from a path that does not exist", "OPERATION_FROM_UNRESOLVABLE", t, e, n);
		}
	}
}
function Oe(e, t, n) {
	try {
		if (!Array.isArray(e)) throw new ye("Patch sequence must be an array", "SEQUENCE_NOT_AN_ARRAY");
		if (t) Te(de(t), de(e), n || !0);
		else {
			n ||= De;
			for (var r = 0; r < e.length; r++) n(e[r], r, t, void 0);
		}
	} catch (e) {
		if (e instanceof ye) return e;
		throw e;
	}
}
function ke(e, t) {
	if (e === t) return !0;
	if (e && t && typeof e == "object" && typeof t == "object") {
		var n = Array.isArray(e), r = Array.isArray(t), i, a, o;
		if (n && r) {
			if (a = e.length, a != t.length) return !1;
			for (i = a; i-- !== 0;) if (!ke(e[i], t[i])) return !1;
			return !0;
		}
		if (n != r) return !1;
		var s = Object.keys(e);
		if (a = s.length, a !== Object.keys(t).length) return !1;
		for (i = a; i-- !== 0;) if (!t.hasOwnProperty(s[i])) return !1;
		for (i = a; i-- !== 0;) if (o = s[i], !ke(e[o], t[o])) return !1;
		return !0;
	}
	return e !== e && t !== t;
}
// node_modules/fast-json-patch/module/duplex.mjs
var Ae = /* @__PURE__ */ n({
	compare: () => Ve,
	generate: () => ze,
	observe: () => Re,
	unobserve: () => Le
}), je = /* @__PURE__ */ new WeakMap(), Me = function() {
	function e(e) {
		this.observers = /* @__PURE__ */ new Map(), this.obj = e;
	}
	return e;
}(), Ne = function() {
	function e(e, t) {
		this.callback = e, this.observer = t;
	}
	return e;
}();
function Pe(e) {
	return je.get(e);
}
function Fe(e, t) {
	return e.observers.get(t);
}
function Ie(e, t) {
	e.observers.delete(t.callback);
}
function Le(e, t) {
	t.unobserve();
}
function Re(e, t) {
	var n = [], r, i = Pe(e);
	if (!i) i = new Me(e), je.set(e, i);
	else {
		var a = Fe(i, t);
		r = a && a.observer;
	}
	if (r) return r;
	if (r = {}, i.value = de(e), t) {
		r.callback = t, r.next = null;
		var o = function() {
			ze(r);
		}, s = function() {
			clearTimeout(r.next), r.next = setTimeout(o);
		};
		typeof window < "u" && (window.addEventListener("mouseup", s), window.addEventListener("keyup", s), window.addEventListener("mousedown", s), window.addEventListener("keydown", s), window.addEventListener("change", s));
	}
	return r.patches = n, r.object = e, r.unobserve = function() {
		ze(r), clearTimeout(r.next), Ie(i, r), typeof window < "u" && (window.removeEventListener("mouseup", s), window.removeEventListener("keyup", s), window.removeEventListener("mousedown", s), window.removeEventListener("keydown", s), window.removeEventListener("change", s));
	}, i.observers.set(t, new Ne(t, r)), r;
}
function ze(e, t) {
	t === void 0 && (t = !1);
	var n = je.get(e.object);
	Be(n.value, e.object, e.patches, "", t), e.patches.length && Te(n.value, e.patches);
	var r = e.patches;
	return r.length > 0 && (e.patches = [], e.callback && e.callback(r)), r;
}
function Be(e, t, n, r, i) {
	if (t !== e) {
		typeof t.toJSON == "function" && (t = t.toJSON());
		for (var a = E(t), o = E(e), s = !1, c = o.length - 1; c >= 0; c--) {
			var l = o[c], u = e[l];
			if (T(t, l) && (t[l] !== void 0 || u === void 0 || Array.isArray(t) !== !1)) {
				var d = t[l];
				typeof u == "object" && u && typeof d == "object" && d && Array.isArray(u) === Array.isArray(d) ? Be(u, d, n, r + "/" + pe(l), i) : u !== d && (i && n.push({
					op: "test",
					path: r + "/" + pe(l),
					value: de(u)
				}), n.push({
					op: "replace",
					path: r + "/" + pe(l),
					value: de(d)
				}));
			} else Array.isArray(e) === Array.isArray(t) ? (i && n.push({
				op: "test",
				path: r + "/" + pe(l),
				value: de(u)
			}), n.push({
				op: "remove",
				path: r + "/" + pe(l)
			}), s = !0) : (i && n.push({
				op: "test",
				path: r,
				value: e
			}), n.push({
				op: "replace",
				path: r,
				value: t
			}));
		}
		if (s || a.length != o.length) for (var c = 0; c < a.length; c++) {
			var l = a[c];
			!T(e, l) && t[l] !== void 0 && n.push({
				op: "add",
				path: r + "/" + pe(l),
				value: de(t[l])
			});
		}
	}
}
function Ve(e, t, n) {
	n === void 0 && (n = !1);
	var r = [];
	return Be(e, t, r, "", n), r;
}
// node_modules/fast-json-patch/index.mjs
var He = Object.assign({}, ve, Ae, {
	JsonPatchError: _e,
	deepClone: de,
	escapePathComponent: pe,
	unescapePathComponent: me
}), Ue = function(e, t) {
	return Ue = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
	}, Ue(e, t);
};
function We(e, t) {
	if (typeof t != "function" && t !== null) throw TypeError("Class extends value " + String(t) + " is not a constructor or null");
	Ue(e, t);
	function n() {
		this.constructor = e;
	}
	e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
function Ge(e, t, n, r) {
	function i(e) {
		return e instanceof n ? e : new n(function(t) {
			t(e);
		});
	}
	return new (n ||= Promise)(function(n, a) {
		function o(e) {
			try {
				c(r.next(e));
			} catch (e) {
				a(e);
			}
		}
		function s(e) {
			try {
				c(r.throw(e));
			} catch (e) {
				a(e);
			}
		}
		function c(e) {
			e.done ? n(e.value) : i(e.value).then(o, s);
		}
		c((r = r.apply(e, t || [])).next());
	});
}
function Ke(e, t) {
	var n = {
		label: 0,
		sent: function() {
			if (a[0] & 1) throw a[1];
			return a[1];
		},
		trys: [],
		ops: []
	}, r, i, a, o = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype);
	return o.next = s(0), o.throw = s(1), o.return = s(2), typeof Symbol == "function" && (o[Symbol.iterator] = function() {
		return this;
	}), o;
	function s(e) {
		return function(t) {
			return c([e, t]);
		};
	}
	function c(s) {
		if (r) throw TypeError("Generator is already executing.");
		for (; o && (o = 0, s[0] && (n = 0)), n;) try {
			if (r = 1, i && (a = s[0] & 2 ? i.return : s[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, s[1])).done) return a;
			switch (i = 0, a && (s = [s[0] & 2, a.value]), s[0]) {
				case 0:
				case 1:
					a = s;
					break;
				case 4: return n.label++, {
					value: s[1],
					done: !1
				};
				case 5:
					n.label++, i = s[1], s = [0];
					continue;
				case 7:
					s = n.ops.pop(), n.trys.pop();
					continue;
				default:
					if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (s[0] === 6 || s[0] === 2)) {
						n = 0;
						continue;
					}
					if (s[0] === 3 && (!a || s[1] > a[0] && s[1] < a[3])) {
						n.label = s[1];
						break;
					}
					if (s[0] === 6 && n.label < a[1]) {
						n.label = a[1], a = s;
						break;
					}
					if (a && n.label < a[2]) {
						n.label = a[2], n.ops.push(s);
						break;
					}
					a[2] && n.ops.pop(), n.trys.pop();
					continue;
			}
			s = t.call(e, n);
		} catch (e) {
			s = [6, e], i = 0;
		} finally {
			r = a = 0;
		}
		if (s[0] & 5) throw s[1];
		return {
			value: s[0] ? s[1] : void 0,
			done: !0
		};
	}
}
function qe(e) {
	var t = typeof Symbol == "function" && Symbol.iterator, n = t && e[t], r = 0;
	if (n) return n.call(e);
	if (e && typeof e.length == "number") return { next: function() {
		return e && r >= e.length && (e = void 0), {
			value: e && e[r++],
			done: !e
		};
	} };
	throw TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function Je(e, t) {
	var n = typeof Symbol == "function" && e[Symbol.iterator];
	if (!n) return e;
	var r = n.call(e), i, a = [], o;
	try {
		for (; (t === void 0 || t-- > 0) && !(i = r.next()).done;) a.push(i.value);
	} catch (e) {
		o = { error: e };
	} finally {
		try {
			i && !i.done && (n = r.return) && n.call(r);
		} finally {
			if (o) throw o.error;
		}
	}
	return a;
}
function Ye(e, t, n) {
	if (n || arguments.length === 2) for (var r = 0, i = t.length, a; r < i; r++) (a || !(r in t)) && (a ||= Array.prototype.slice.call(t, 0, r), a[r] = t[r]);
	return e.concat(a || Array.prototype.slice.call(t));
}
function Xe(e) {
	return this instanceof Xe ? (this.v = e, this) : new Xe(e);
}
function Ze(e, t, n) {
	if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
	var r = n.apply(e, t || []), i, a = [];
	return i = Object.create((typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype), s("next"), s("throw"), s("return", o), i[Symbol.asyncIterator] = function() {
		return this;
	}, i;
	function o(e) {
		return function(t) {
			return Promise.resolve(t).then(e, d);
		};
	}
	function s(e, t) {
		r[e] && (i[e] = function(t) {
			return new Promise(function(n, r) {
				a.push([
					e,
					t,
					n,
					r
				]) > 1 || c(e, t);
			});
		}, t && (i[e] = t(i[e])));
	}
	function c(e, t) {
		try {
			l(r[e](t));
		} catch (e) {
			f(a[0][3], e);
		}
	}
	function l(e) {
		e.value instanceof Xe ? Promise.resolve(e.value.v).then(u, d) : f(a[0][2], e);
	}
	function u(e) {
		c("next", e);
	}
	function d(e) {
		c("throw", e);
	}
	function f(e, t) {
		e(t), a.shift(), a.length && c(a[0][0], a[0][1]);
	}
}
function Qe(e) {
	if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
	var t = e[Symbol.asyncIterator], n;
	return t ? t.call(e) : (e = typeof qe == "function" ? qe(e) : e[Symbol.iterator](), n = {}, r("next"), r("throw"), r("return"), n[Symbol.asyncIterator] = function() {
		return this;
	}, n);
	function r(t) {
		n[t] = e[t] && function(n) {
			return new Promise(function(r, a) {
				n = e[t](n), i(r, a, n.done, n.value);
			});
		};
	}
	function i(e, t, n, r) {
		Promise.resolve(r).then(function(t) {
			e({
				value: t,
				done: n
			});
		}, t);
	}
}
// node_modules/rxjs/dist/esm5/internal/util/isFunction.js
function $e(e) {
	return typeof e == "function";
}
// node_modules/rxjs/dist/esm5/internal/util/createErrorClass.js
function et(e) {
	var t = e(function(e) {
		Error.call(e), e.stack = (/* @__PURE__ */ Error()).stack;
	});
	return t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t;
}
// node_modules/rxjs/dist/esm5/internal/util/UnsubscriptionError.js
var tt = et(function(e) {
	return function(t) {
		e(this), this.message = t ? t.length + " errors occurred during unsubscription:\n" + t.map(function(e, t) {
			return t + 1 + ") " + e.toString();
		}).join("\n  ") : "", this.name = "UnsubscriptionError", this.errors = t;
	};
});
// node_modules/rxjs/dist/esm5/internal/util/arrRemove.js
function nt(e, t) {
	if (e) {
		var n = e.indexOf(t);
		0 <= n && e.splice(n, 1);
	}
}
// node_modules/rxjs/dist/esm5/internal/Subscription.js
var rt = function() {
	function e(e) {
		this.initialTeardown = e, this.closed = !1, this._parentage = null, this._finalizers = null;
	}
	return e.prototype.unsubscribe = function() {
		var e, t, n, r, i;
		if (!this.closed) {
			this.closed = !0;
			var a = this._parentage;
			if (a) {
				if (this._parentage = null, Array.isArray(a)) try {
					for (var o = qe(a), s = o.next(); !s.done; s = o.next()) s.value.remove(this);
				} catch (t) {
					e = { error: t };
				} finally {
					try {
						s && !s.done && (t = o.return) && t.call(o);
					} finally {
						if (e) throw e.error;
					}
				}
				else a.remove(this);
			}
			var c = this.initialTeardown;
			if ($e(c)) try {
				c();
			} catch (e) {
				i = e instanceof tt ? e.errors : [e];
			}
			var l = this._finalizers;
			if (l) {
				this._finalizers = null;
				try {
					for (var u = qe(l), d = u.next(); !d.done; d = u.next()) {
						var f = d.value;
						try {
							ot(f);
						} catch (e) {
							i ??= [], e instanceof tt ? i = Ye(Ye([], Je(i)), Je(e.errors)) : i.push(e);
						}
					}
				} catch (e) {
					n = { error: e };
				} finally {
					try {
						d && !d.done && (r = u.return) && r.call(u);
					} finally {
						if (n) throw n.error;
					}
				}
			}
			if (i) throw new tt(i);
		}
	}, e.prototype.add = function(t) {
		if (t && t !== this) {
			if (this.closed) ot(t);
			else {
				if (t instanceof e) {
					if (t.closed || t._hasParent(this)) return;
					t._addParent(this);
				}
				(this._finalizers = this._finalizers ?? []).push(t);
			}
		}
	}, e.prototype._hasParent = function(e) {
		var t = this._parentage;
		return t === e || Array.isArray(t) && t.includes(e);
	}, e.prototype._addParent = function(e) {
		var t = this._parentage;
		this._parentage = Array.isArray(t) ? (t.push(e), t) : t ? [t, e] : e;
	}, e.prototype._removeParent = function(e) {
		var t = this._parentage;
		t === e ? this._parentage = null : Array.isArray(t) && nt(t, e);
	}, e.prototype.remove = function(t) {
		var n = this._finalizers;
		n && nt(n, t), t instanceof e && t._removeParent(this);
	}, e.EMPTY = (function() {
		var t = new e();
		return t.closed = !0, t;
	})(), e;
}(), it = rt.EMPTY;
function at(e) {
	return e instanceof rt || e && "closed" in e && $e(e.remove) && $e(e.add) && $e(e.unsubscribe);
}
function ot(e) {
	$e(e) ? e() : e.unsubscribe();
}
// node_modules/rxjs/dist/esm5/internal/config.js
var st = {
	onUnhandledError: null,
	onStoppedNotification: null,
	Promise: void 0,
	useDeprecatedSynchronousErrorHandling: !1,
	useDeprecatedNextContext: !1
}, ct = {
	setTimeout: function(e, t) {
		var n = [...arguments].slice(2), r = ct.delegate;
		return r?.setTimeout ? r.setTimeout.apply(r, Ye([e, t], Je(n))) : setTimeout.apply(void 0, Ye([e, t], Je(n)));
	},
	clearTimeout: function(e) {
		return (ct.delegate?.clearTimeout || clearTimeout)(e);
	},
	delegate: void 0
};
// node_modules/rxjs/dist/esm5/internal/util/reportUnhandledError.js
function lt(e) {
	ct.setTimeout(function() {
		var t = st.onUnhandledError;
		if (t) t(e);
		else throw e;
	});
}
// node_modules/rxjs/dist/esm5/internal/util/noop.js
function ut() {}
// node_modules/rxjs/dist/esm5/internal/NotificationFactories.js
var dt = (function() {
	return mt("C", void 0, void 0);
})();
function ft(e) {
	return mt("E", void 0, e);
}
function pt(e) {
	return mt("N", e, void 0);
}
function mt(e, t, n) {
	return {
		kind: e,
		value: t,
		error: n
	};
}
// node_modules/rxjs/dist/esm5/internal/util/errorContext.js
var ht = null;
function gt(e) {
	if (st.useDeprecatedSynchronousErrorHandling) {
		var t = !ht;
		if (t && (ht = {
			errorThrown: !1,
			error: null
		}), e(), t) {
			var n = ht, r = n.errorThrown, i = n.error;
			if (ht = null, r) throw i;
		}
	} else e();
}
function _t(e) {
	st.useDeprecatedSynchronousErrorHandling && ht && (ht.errorThrown = !0, ht.error = e);
}
// node_modules/rxjs/dist/esm5/internal/Subscriber.js
var vt = function(e) {
	We(t, e);
	function t(t) {
		var n = e.call(this) || this;
		return n.isStopped = !1, t ? (n.destination = t, at(t) && t.add(n)) : n.destination = Et, n;
	}
	return t.create = function(e, t, n) {
		return new St(e, t, n);
	}, t.prototype.next = function(e) {
		this.isStopped ? Tt(pt(e), this) : this._next(e);
	}, t.prototype.error = function(e) {
		this.isStopped ? Tt(ft(e), this) : (this.isStopped = !0, this._error(e));
	}, t.prototype.complete = function() {
		this.isStopped ? Tt(dt, this) : (this.isStopped = !0, this._complete());
	}, t.prototype.unsubscribe = function() {
		this.closed || (this.isStopped = !0, e.prototype.unsubscribe.call(this), this.destination = null);
	}, t.prototype._next = function(e) {
		this.destination.next(e);
	}, t.prototype._error = function(e) {
		try {
			this.destination.error(e);
		} finally {
			this.unsubscribe();
		}
	}, t.prototype._complete = function() {
		try {
			this.destination.complete();
		} finally {
			this.unsubscribe();
		}
	}, t;
}(rt), yt = Function.prototype.bind;
function bt(e, t) {
	return yt.call(e, t);
}
var xt = function() {
	function e(e) {
		this.partialObserver = e;
	}
	return e.prototype.next = function(e) {
		var t = this.partialObserver;
		if (t.next) try {
			t.next(e);
		} catch (e) {
			Ct(e);
		}
	}, e.prototype.error = function(e) {
		var t = this.partialObserver;
		if (t.error) try {
			t.error(e);
		} catch (e) {
			Ct(e);
		}
		else Ct(e);
	}, e.prototype.complete = function() {
		var e = this.partialObserver;
		if (e.complete) try {
			e.complete();
		} catch (e) {
			Ct(e);
		}
	}, e;
}(), St = function(e) {
	We(t, e);
	function t(t, n, r) {
		var i = e.call(this) || this, a;
		if ($e(t) || !t) a = {
			next: t ?? void 0,
			error: n ?? void 0,
			complete: r ?? void 0
		};
		else {
			var o;
			i && st.useDeprecatedNextContext ? (o = Object.create(t), o.unsubscribe = function() {
				return i.unsubscribe();
			}, a = {
				next: t.next && bt(t.next, o),
				error: t.error && bt(t.error, o),
				complete: t.complete && bt(t.complete, o)
			}) : a = t;
		}
		return i.destination = new xt(a), i;
	}
	return t;
}(vt);
function Ct(e) {
	st.useDeprecatedSynchronousErrorHandling ? _t(e) : lt(e);
}
function wt(e) {
	throw e;
}
function Tt(e, t) {
	var n = st.onStoppedNotification;
	n && ct.setTimeout(function() {
		return n(e, t);
	});
}
var Et = {
	closed: !0,
	next: ut,
	error: wt,
	complete: ut
}, Dt = (function() {
	return typeof Symbol == "function" && Symbol.observable || "@@observable";
})();
// node_modules/rxjs/dist/esm5/internal/util/identity.js
function Ot(e) {
	return e;
}
// node_modules/rxjs/dist/esm5/internal/util/pipe.js
function kt() {
	return At([...arguments]);
}
function At(e) {
	return e.length === 0 ? Ot : e.length === 1 ? e[0] : function(t) {
		return e.reduce(function(e, t) {
			return t(e);
		}, t);
	};
}
// node_modules/rxjs/dist/esm5/internal/Observable.js
var D = function() {
	function e(e) {
		e && (this._subscribe = e);
	}
	return e.prototype.lift = function(t) {
		var n = new e();
		return n.source = this, n.operator = t, n;
	}, e.prototype.subscribe = function(e, t, n) {
		var r = this, i = Nt(e) ? e : new St(e, t, n);
		return gt(function() {
			var e = r, t = e.operator, n = e.source;
			i.add(t ? t.call(i, n) : n ? r._subscribe(i) : r._trySubscribe(i));
		}), i;
	}, e.prototype._trySubscribe = function(e) {
		try {
			return this._subscribe(e);
		} catch (t) {
			e.error(t);
		}
	}, e.prototype.forEach = function(e, t) {
		var n = this;
		return t = jt(t), new t(function(t, r) {
			var i = new St({
				next: function(t) {
					try {
						e(t);
					} catch (e) {
						r(e), i.unsubscribe();
					}
				},
				error: r,
				complete: t
			});
			n.subscribe(i);
		});
	}, e.prototype._subscribe = function(e) {
		return this.source?.subscribe(e);
	}, e.prototype[Dt] = function() {
		return this;
	}, e.prototype.pipe = function() {
		return At([...arguments])(this);
	}, e.prototype.toPromise = function(e) {
		var t = this;
		return e = jt(e), new e(function(e, n) {
			var r;
			t.subscribe(function(e) {
				return r = e;
			}, function(e) {
				return n(e);
			}, function() {
				return e(r);
			});
		});
	}, e.create = function(t) {
		return new e(t);
	}, e;
}();
function jt(e) {
	return e ?? st.Promise ?? Promise;
}
function Mt(e) {
	return e && $e(e.next) && $e(e.error) && $e(e.complete);
}
function Nt(e) {
	return e && e instanceof vt || Mt(e) && at(e);
}
// node_modules/rxjs/dist/esm5/internal/util/lift.js
function Pt(e) {
	return $e(e?.lift);
}
function Ft(e) {
	return function(t) {
		if (Pt(t)) return t.lift(function(t) {
			try {
				return e(t, this);
			} catch (e) {
				this.error(e);
			}
		});
		throw TypeError("Unable to lift unknown Observable type");
	};
}
// node_modules/rxjs/dist/esm5/internal/operators/OperatorSubscriber.js
function It(e, t, n, r, i) {
	return new Lt(e, t, n, r, i);
}
var Lt = function(e) {
	We(t, e);
	function t(t, n, r, i, a, o) {
		var s = e.call(this, t) || this;
		return s.onFinalize = a, s.shouldUnsubscribe = o, s._next = n ? function(e) {
			try {
				n(e);
			} catch (e) {
				t.error(e);
			}
		} : e.prototype._next, s._error = i ? function(e) {
			try {
				i(e);
			} catch (e) {
				t.error(e);
			} finally {
				this.unsubscribe();
			}
		} : e.prototype._error, s._complete = r ? function() {
			try {
				r();
			} catch (e) {
				t.error(e);
			} finally {
				this.unsubscribe();
			}
		} : e.prototype._complete, s;
	}
	return t.prototype.unsubscribe = function() {
		var t;
		if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
			var n = this.closed;
			e.prototype.unsubscribe.call(this), n || (t = this.onFinalize) == null || t.call(this);
		}
	}, t;
}(vt), Rt = et(function(e) {
	return function() {
		e(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed";
	};
}), zt = function(e) {
	We(t, e);
	function t() {
		var t = e.call(this) || this;
		return t.closed = !1, t.currentObservers = null, t.observers = [], t.isStopped = !1, t.hasError = !1, t.thrownError = null, t;
	}
	return t.prototype.lift = function(e) {
		var t = new Bt(this, this);
		return t.operator = e, t;
	}, t.prototype._throwIfClosed = function() {
		if (this.closed) throw new Rt();
	}, t.prototype.next = function(e) {
		var t = this;
		gt(function() {
			var n, r;
			if (t._throwIfClosed(), !t.isStopped) {
				t.currentObservers ||= Array.from(t.observers);
				try {
					for (var i = qe(t.currentObservers), a = i.next(); !a.done; a = i.next()) a.value.next(e);
				} catch (e) {
					n = { error: e };
				} finally {
					try {
						a && !a.done && (r = i.return) && r.call(i);
					} finally {
						if (n) throw n.error;
					}
				}
			}
		});
	}, t.prototype.error = function(e) {
		var t = this;
		gt(function() {
			if (t._throwIfClosed(), !t.isStopped) {
				t.hasError = t.isStopped = !0, t.thrownError = e;
				for (var n = t.observers; n.length;) n.shift().error(e);
			}
		});
	}, t.prototype.complete = function() {
		var e = this;
		gt(function() {
			if (e._throwIfClosed(), !e.isStopped) {
				e.isStopped = !0;
				for (var t = e.observers; t.length;) t.shift().complete();
			}
		});
	}, t.prototype.unsubscribe = function() {
		this.isStopped = this.closed = !0, this.observers = this.currentObservers = null;
	}, Object.defineProperty(t.prototype, "observed", {
		get: function() {
			return this.observers?.length > 0;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype._trySubscribe = function(t) {
		return this._throwIfClosed(), e.prototype._trySubscribe.call(this, t);
	}, t.prototype._subscribe = function(e) {
		return this._throwIfClosed(), this._checkFinalizedStatuses(e), this._innerSubscribe(e);
	}, t.prototype._innerSubscribe = function(e) {
		var t = this, n = this, r = n.hasError, i = n.isStopped, a = n.observers;
		return r || i ? it : (this.currentObservers = null, a.push(e), new rt(function() {
			t.currentObservers = null, nt(a, e);
		}));
	}, t.prototype._checkFinalizedStatuses = function(e) {
		var t = this, n = t.hasError, r = t.thrownError, i = t.isStopped;
		n ? e.error(r) : i && e.complete();
	}, t.prototype.asObservable = function() {
		var e = new D();
		return e.source = this, e;
	}, t.create = function(e, t) {
		return new Bt(e, t);
	}, t;
}(D), Bt = function(e) {
	We(t, e);
	function t(t, n) {
		var r = e.call(this) || this;
		return r.destination = t, r.source = n, r;
	}
	return t.prototype.next = function(e) {
		var t, n;
		(n = (t = this.destination)?.next) == null || n.call(t, e);
	}, t.prototype.error = function(e) {
		var t, n;
		(n = (t = this.destination)?.error) == null || n.call(t, e);
	}, t.prototype.complete = function() {
		var e, t;
		(t = (e = this.destination)?.complete) == null || t.call(e);
	}, t.prototype._subscribe = function(e) {
		return this.source?.subscribe(e) ?? it;
	}, t;
}(zt), Vt = {
	now: function() {
		return (Vt.delegate || Date).now();
	},
	delegate: void 0
}, Ht = function(e) {
	We(t, e);
	function t(t, n, r) {
		t === void 0 && (t = Infinity), n === void 0 && (n = Infinity), r === void 0 && (r = Vt);
		var i = e.call(this) || this;
		return i._bufferSize = t, i._windowTime = n, i._timestampProvider = r, i._buffer = [], i._infiniteTimeWindow = !0, i._infiniteTimeWindow = n === Infinity, i._bufferSize = Math.max(1, t), i._windowTime = Math.max(1, n), i;
	}
	return t.prototype.next = function(t) {
		var n = this, r = n.isStopped, i = n._buffer, a = n._infiniteTimeWindow, o = n._timestampProvider, s = n._windowTime;
		r || (i.push(t), !a && i.push(o.now() + s)), this._trimBuffer(), e.prototype.next.call(this, t);
	}, t.prototype._subscribe = function(e) {
		this._throwIfClosed(), this._trimBuffer();
		for (var t = this._innerSubscribe(e), n = this, r = n._infiniteTimeWindow, i = n._buffer.slice(), a = 0; a < i.length && !e.closed; a += r ? 1 : 2) e.next(i[a]);
		return this._checkFinalizedStatuses(e), t;
	}, t.prototype._trimBuffer = function() {
		var e = this, t = e._bufferSize, n = e._timestampProvider, r = e._buffer, i = e._infiniteTimeWindow, a = (i ? 1 : 2) * t;
		if (t < Infinity && a < r.length && r.splice(0, r.length - a), !i) {
			for (var o = n.now(), s = 0, c = 1; c < r.length && r[c] <= o; c += 2) s = c;
			s && r.splice(0, s + 1);
		}
	}, t;
}(zt), Ut = new D(function(e) {
	return e.complete();
});
// node_modules/rxjs/dist/esm5/internal/util/isScheduler.js
function Wt(e) {
	return e && $e(e.schedule);
}
// node_modules/rxjs/dist/esm5/internal/util/args.js
function Gt(e) {
	return e[e.length - 1];
}
function Kt(e) {
	return Wt(Gt(e)) ? e.pop() : void 0;
}
// node_modules/rxjs/dist/esm5/internal/util/isArrayLike.js
var qt = (function(e) {
	return e && typeof e.length == "number" && typeof e != "function";
});
// node_modules/rxjs/dist/esm5/internal/util/isPromise.js
function Jt(e) {
	return $e(e?.then);
}
// node_modules/rxjs/dist/esm5/internal/util/isInteropObservable.js
function Yt(e) {
	return $e(e[Dt]);
}
// node_modules/rxjs/dist/esm5/internal/util/isAsyncIterable.js
function Xt(e) {
	return Symbol.asyncIterator && $e(e?.[Symbol.asyncIterator]);
}
// node_modules/rxjs/dist/esm5/internal/util/throwUnobservableError.js
function Zt(e) {
	return /* @__PURE__ */ TypeError("You provided " + (typeof e == "object" && e ? "an invalid object" : "'" + e + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.");
}
// node_modules/rxjs/dist/esm5/internal/symbol/iterator.js
function Qt() {
	return typeof Symbol != "function" || !Symbol.iterator ? "@@iterator" : Symbol.iterator;
}
var $t = Qt();
// node_modules/rxjs/dist/esm5/internal/util/isIterable.js
function en(e) {
	return $e(e?.[$t]);
}
// node_modules/rxjs/dist/esm5/internal/util/isReadableStreamLike.js
function tn(e) {
	return Ze(this, arguments, function() {
		var t, n, r, i;
		return Ke(this, function(a) {
			switch (a.label) {
				case 0: t = e.getReader(), a.label = 1;
				case 1: a.trys.push([
					1,
					,
					9,
					10
				]), a.label = 2;
				case 2: return [4, Xe(t.read())];
				case 3: return n = a.sent(), r = n.value, i = n.done, i ? [4, Xe(void 0)] : [3, 5];
				case 4: return [2, a.sent()];
				case 5: return [4, Xe(r)];
				case 6: return [4, a.sent()];
				case 7: return a.sent(), [3, 2];
				case 8: return [3, 10];
				case 9: return t.releaseLock(), [7];
				case 10: return [2];
			}
		});
	});
}
function nn(e) {
	return $e(e?.getReader);
}
// node_modules/rxjs/dist/esm5/internal/observable/innerFrom.js
function rn(e) {
	if (e instanceof D) return e;
	if (e != null) {
		if (Yt(e)) return an(e);
		if (qt(e)) return on(e);
		if (Jt(e)) return sn(e);
		if (Xt(e)) return ln(e);
		if (en(e)) return cn(e);
		if (nn(e)) return un(e);
	}
	throw Zt(e);
}
function an(e) {
	return new D(function(t) {
		var n = e[Dt]();
		if ($e(n.subscribe)) return n.subscribe(t);
		throw TypeError("Provided object does not correctly implement Symbol.observable");
	});
}
function on(e) {
	return new D(function(t) {
		for (var n = 0; n < e.length && !t.closed; n++) t.next(e[n]);
		t.complete();
	});
}
function sn(e) {
	return new D(function(t) {
		e.then(function(e) {
			t.closed || (t.next(e), t.complete());
		}, function(e) {
			return t.error(e);
		}).then(null, lt);
	});
}
function cn(e) {
	return new D(function(t) {
		var n, r;
		try {
			for (var i = qe(e), a = i.next(); !a.done; a = i.next()) {
				var o = a.value;
				if (t.next(o), t.closed) return;
			}
		} catch (e) {
			n = { error: e };
		} finally {
			try {
				a && !a.done && (r = i.return) && r.call(i);
			} finally {
				if (n) throw n.error;
			}
		}
		t.complete();
	});
}
function ln(e) {
	return new D(function(t) {
		dn(e, t).catch(function(e) {
			return t.error(e);
		});
	});
}
function un(e) {
	return ln(tn(e));
}
function dn(e, t) {
	var n, r, i, a;
	return Ge(this, void 0, void 0, function() {
		var o, s;
		return Ke(this, function(c) {
			switch (c.label) {
				case 0: c.trys.push([
					0,
					5,
					6,
					11
				]), n = Qe(e), c.label = 1;
				case 1: return [4, n.next()];
				case 2:
					if (r = c.sent(), r.done) return [3, 4];
					if (o = r.value, t.next(o), t.closed) return [2];
					c.label = 3;
				case 3: return [3, 1];
				case 4: return [3, 11];
				case 5: return s = c.sent(), i = { error: s }, [3, 11];
				case 6: return c.trys.push([
					6,
					,
					9,
					10
				]), r && !r.done && (a = n.return) ? [4, a.call(n)] : [3, 8];
				case 7: c.sent(), c.label = 8;
				case 8: return [3, 10];
				case 9:
					if (i) throw i.error;
					return [7];
				case 10: return [7];
				case 11: return t.complete(), [2];
			}
		});
	});
}
// node_modules/rxjs/dist/esm5/internal/util/executeSchedule.js
function fn(e, t, n, r, i) {
	r === void 0 && (r = 0), i === void 0 && (i = !1);
	var a = t.schedule(function() {
		n(), i ? e.add(this.schedule(null, r)) : this.unsubscribe();
	}, r);
	if (e.add(a), !i) return a;
}
// node_modules/rxjs/dist/esm5/internal/operators/observeOn.js
function pn(e, t) {
	return t === void 0 && (t = 0), Ft(function(n, r) {
		n.subscribe(It(r, function(n) {
			return fn(r, e, function() {
				return r.next(n);
			}, t);
		}, function() {
			return fn(r, e, function() {
				return r.complete();
			}, t);
		}, function(n) {
			return fn(r, e, function() {
				return r.error(n);
			}, t);
		}));
	});
}
// node_modules/rxjs/dist/esm5/internal/operators/subscribeOn.js
function mn(e, t) {
	return t === void 0 && (t = 0), Ft(function(n, r) {
		r.add(e.schedule(function() {
			return n.subscribe(r);
		}, t));
	});
}
// node_modules/rxjs/dist/esm5/internal/scheduled/scheduleObservable.js
function hn(e, t) {
	return rn(e).pipe(mn(t), pn(t));
}
// node_modules/rxjs/dist/esm5/internal/scheduled/schedulePromise.js
function gn(e, t) {
	return rn(e).pipe(mn(t), pn(t));
}
// node_modules/rxjs/dist/esm5/internal/scheduled/scheduleArray.js
function _n(e, t) {
	return new D(function(n) {
		var r = 0;
		return t.schedule(function() {
			r === e.length ? n.complete() : (n.next(e[r++]), n.closed || this.schedule());
		});
	});
}
// node_modules/rxjs/dist/esm5/internal/scheduled/scheduleIterable.js
function vn(e, t) {
	return new D(function(n) {
		var r;
		return fn(n, t, function() {
			r = e[$t](), fn(n, t, function() {
				var e, t, i;
				try {
					e = r.next(), t = e.value, i = e.done;
				} catch (e) {
					n.error(e);
					return;
				}
				i ? n.complete() : n.next(t);
			}, 0, !0);
		}), function() {
			return $e(r?.return) && r.return();
		};
	});
}
// node_modules/rxjs/dist/esm5/internal/scheduled/scheduleAsyncIterable.js
function yn(e, t) {
	if (!e) throw Error("Iterable cannot be null");
	return new D(function(n) {
		fn(n, t, function() {
			var r = e[Symbol.asyncIterator]();
			fn(n, t, function() {
				r.next().then(function(e) {
					e.done ? n.complete() : n.next(e.value);
				});
			}, 0, !0);
		});
	});
}
// node_modules/rxjs/dist/esm5/internal/scheduled/scheduleReadableStreamLike.js
function bn(e, t) {
	return yn(tn(e), t);
}
// node_modules/rxjs/dist/esm5/internal/scheduled/scheduled.js
function xn(e, t) {
	if (e != null) {
		if (Yt(e)) return hn(e, t);
		if (qt(e)) return _n(e, t);
		if (Jt(e)) return gn(e, t);
		if (Xt(e)) return yn(e, t);
		if (en(e)) return vn(e, t);
		if (nn(e)) return bn(e, t);
	}
	throw Zt(e);
}
// node_modules/rxjs/dist/esm5/internal/observable/from.js
function Sn(e, t) {
	return t ? xn(e, t) : rn(e);
}
// node_modules/rxjs/dist/esm5/internal/observable/of.js
function O() {
	var e = [...arguments];
	return Sn(e, Kt(e));
}
// node_modules/rxjs/dist/esm5/internal/observable/throwError.js
function k(e, t) {
	var n = $e(e) ? e : function() {
		return e;
	}, r = function(e) {
		return e.error(n());
	};
	return new D(t ? function(e) {
		return t.schedule(r, 0, e);
	} : r);
}
// node_modules/rxjs/dist/esm5/internal/util/EmptyError.js
var Cn = et(function(e) {
	return function() {
		e(this), this.name = "EmptyError", this.message = "no elements in sequence";
	};
});
// node_modules/rxjs/dist/esm5/internal/lastValueFrom.js
function wn(e, t) {
	var n = typeof t == "object";
	return new Promise(function(r, i) {
		var a = !1, o;
		e.subscribe({
			next: function(e) {
				o = e, a = !0;
			},
			error: i,
			complete: function() {
				a ? r(o) : n ? r(t.defaultValue) : i(new Cn());
			}
		});
	});
}
// node_modules/rxjs/dist/esm5/internal/operators/map.js
function Tn(e, t) {
	return Ft(function(n, r) {
		var i = 0;
		n.subscribe(It(r, function(n) {
			r.next(e.call(t, n, i++));
		}));
	});
}
// node_modules/rxjs/dist/esm5/internal/operators/mergeInternals.js
function En(e, t, n, r, i, a, o, s) {
	var c = [], l = 0, u = 0, d = !1, f = function() {
		d && !c.length && !l && t.complete();
	}, p = function(e) {
		return l < r ? m(e) : c.push(e);
	}, m = function(e) {
		a && t.next(e), l++;
		var s = !1;
		rn(n(e, u++)).subscribe(It(t, function(e) {
			i?.(e), a ? p(e) : t.next(e);
		}, function() {
			s = !0;
		}, void 0, function() {
			if (s) try {
				l--;
				for (var e = function() {
					var e = c.shift();
					o ? fn(t, o, function() {
						return m(e);
					}) : m(e);
				}; c.length && l < r;) e();
				f();
			} catch (e) {
				t.error(e);
			}
		}));
	};
	return e.subscribe(It(t, p, function() {
		d = !0, f();
	})), function() {
		s?.();
	};
}
// node_modules/rxjs/dist/esm5/internal/operators/mergeMap.js
function Dn(e, t, n) {
	return n === void 0 && (n = Infinity), $e(t) ? Dn(function(n, r) {
		return Tn(function(e, i) {
			return t(n, e, r, i);
		})(rn(e(n, r)));
	}, n) : (typeof t == "number" && (n = t), Ft(function(t, r) {
		return En(t, r, e, n);
	}));
}
// node_modules/rxjs/dist/esm5/internal/operators/mergeAll.js
function On(e) {
	return e === void 0 && (e = Infinity), Dn(Ot, e);
}
// node_modules/rxjs/dist/esm5/internal/operators/concatAll.js
function kn() {
	return On(1);
}
// node_modules/rxjs/dist/esm5/internal/observable/defer.js
function An(e) {
	return new D(function(t) {
		rn(e()).subscribe(t);
	});
}
// node_modules/rxjs/dist/esm5/internal/operators/filter.js
function jn(e, t) {
	return Ft(function(n, r) {
		var i = 0;
		n.subscribe(It(r, function(n) {
			return e.call(t, n, i++) && r.next(n);
		}));
	});
}
// node_modules/rxjs/dist/esm5/internal/operators/catchError.js
function Mn(e) {
	return Ft(function(t, n) {
		var r = null, i = !1, a;
		r = t.subscribe(It(n, void 0, void 0, function(o) {
			a = rn(e(o, Mn(e)(t))), r ? (r.unsubscribe(), r = null, a.subscribe(n)) : i = !0;
		})), i && (r.unsubscribe(), r = null, a.subscribe(n));
	});
}
// node_modules/rxjs/dist/esm5/internal/operators/concatMap.js
function Nn(e, t) {
	return $e(t) ? Dn(e, t, 1) : Dn(e, 1);
}
// node_modules/rxjs/dist/esm5/internal/operators/concat.js
function Pn() {
	var e = [...arguments], t = Kt(e);
	return Ft(function(n, r) {
		kn()(Sn(Ye([n], Je(e)), t)).subscribe(r);
	});
}
// node_modules/rxjs/dist/esm5/internal/operators/concatWith.js
function Fn() {
	var e = [...arguments];
	return Pn.apply(void 0, Ye([], Je(e)));
}
// node_modules/rxjs/dist/esm5/internal/operators/defaultIfEmpty.js
function In(e) {
	return Ft(function(t, n) {
		var r = !1;
		t.subscribe(It(n, function(e) {
			r = !0, n.next(e);
		}, function() {
			r || n.next(e), n.complete();
		}));
	});
}
// node_modules/rxjs/dist/esm5/internal/operators/finalize.js
function Ln(e) {
	return Ft(function(t, n) {
		try {
			t.subscribe(n);
		} finally {
			n.add(e);
		}
	});
}
// node_modules/rxjs/dist/esm5/internal/operators/switchMap.js
function Rn(e, t) {
	return Ft(function(n, r) {
		var i = null, a = 0, o = !1, s = function() {
			return o && !i && r.complete();
		};
		n.subscribe(It(r, function(n) {
			i?.unsubscribe();
			var o = 0, c = a++;
			rn(e(n, c)).subscribe(i = It(r, function(e) {
				return r.next(t ? t(n, e, c, o++) : e);
			}, function() {
				i = null, s();
			}));
		}, function() {
			o = !0, s();
		}));
	});
}
// node_modules/rxjs/dist/esm5/internal/operators/takeUntil.js
function zn(e) {
	return Ft(function(t, n) {
		rn(e).subscribe(It(n, function() {
			return n.complete();
		}, ut)), !n.closed && t.subscribe(n);
	});
}
// node_modules/rxjs/dist/esm5/internal/operators/tap.js
function Bn(e, t, n) {
	var r = $e(e) || t || n ? {
		next: e,
		error: t,
		complete: n
	} : e;
	return r ? Ft(function(e, t) {
		var n;
		(n = r.subscribe) == null || n.call(r);
		var i = !0;
		e.subscribe(It(t, function(e) {
			var n;
			(n = r.next) == null || n.call(r, e), t.next(e);
		}, function() {
			var e;
			i = !1, (e = r.complete) == null || e.call(r), t.complete();
		}, function(e) {
			var n;
			i = !1, (n = r.error) == null || n.call(r, e), t.error(e);
		}, function() {
			var e, t;
			i && ((e = r.unsubscribe) == null || e.call(r)), (t = r.finalize) == null || t.call(r);
		}));
	}) : Ot;
}
// node_modules/untruncate-json/dist/esm/index.js
function Vn(e) {
	return " \r\n	".indexOf(e) >= 0;
}
function Hn(e) {
	for (var t = ["topLevel"], n = 0, r, i, a, o = function(e) {
		return t.push(e);
	}, s = function(e) {
		return t[t.length - 1] = e;
	}, c = function(e) {
		r ?? (r = n, i = t.length, a = e);
	}, l = function(e) {
		e === a && (r = void 0, i = void 0, a = void 0);
	}, u = function() {
		return t.pop();
	}, d = function() {
		return n--;
	}, f = function(e) {
		if ("0" <= e && e <= "9") o("number");
		else switch (e) {
			case "\"":
				o("string");
				return;
			case "-":
				o("numberNeedsDigit");
				return;
			case "t":
				o("true");
				return;
			case "f":
				o("false");
				return;
			case "n":
				o("null");
				return;
			case "[":
				o("arrayNeedsValue");
				return;
			case "{":
				o("objectNeedsKey");
				return;
		}
	}, p = e.length; n < p; n++) {
		var m = e[n];
		switch (t[t.length - 1]) {
			case "topLevel":
				f(m);
				break;
			case "string":
				switch (m) {
					case "\"":
						u();
						break;
					case "\\": c("stringEscape"), o("stringEscaped");
				}
				break;
			case "stringEscaped":
				m === "u" ? o("stringUnicode") : (l("stringEscape"), u());
				break;
			case "stringUnicode":
				n - e.lastIndexOf("u", n) === 4 && (l("stringEscape"), u());
				break;
			case "number":
				m === "." ? s("numberNeedsDigit") : m === "e" || m === "E" ? s("numberNeedsExponent") : (m < "0" || m > "9") && (d(), u());
				break;
			case "numberNeedsDigit":
				s("number");
				break;
			case "numberNeedsExponent":
				s(m === "+" || m === "-" ? "numberNeedsDigit" : "number");
				break;
			case "true":
			case "false":
			case "null":
				(m < "a" || m > "z") && (d(), u());
				break;
			case "arrayNeedsValue":
				m === "]" ? u() : Vn(m) || (l("collectionItem"), s("arrayNeedsComma"), f(m));
				break;
			case "arrayNeedsComma":
				m === "]" ? u() : m === "," && (c("collectionItem"), s("arrayNeedsValue"));
				break;
			case "objectNeedsKey":
				m === "}" ? u() : m === "\"" && (c("collectionItem"), s("objectNeedsColon"), o("string"));
				break;
			case "objectNeedsColon":
				m === ":" && s("objectNeedsValue");
				break;
			case "objectNeedsValue":
				Vn(m) || (l("collectionItem"), s("objectNeedsComma"), f(m));
				break;
			case "objectNeedsComma": m === "}" ? u() : m === "," && (c("collectionItem"), s("objectNeedsKey"));
		}
	}
	i != null && (t.length = i);
	for (var h = [r == null ? e : e.slice(0, r)], g = function(t) {
		return h.push(t.slice(e.length - e.lastIndexOf(t[0])));
	}, _ = t.length - 1; _ >= 0; _--) switch (t[_]) {
		case "string":
			h.push("\"");
			break;
		case "numberNeedsDigit":
		case "numberNeedsExponent":
			h.push("0");
			break;
		case "true":
			g("true");
			break;
		case "false":
			g("false");
			break;
		case "null":
			g("null");
			break;
		case "arrayNeedsValue":
		case "arrayNeedsComma":
			h.push("]");
			break;
		case "objectNeedsKey":
		case "objectNeedsColon":
		case "objectNeedsValue":
		case "objectNeedsComma": h.push("}");
	}
	return h.join("");
}
Object.freeze({ status: "aborted" });
/* @__NO_SIDE_EFFECTS__ */
function A(e, t, n) {
	function r(n, r) {
		var i;
		Object.defineProperty(n, "_zod", {
			value: n._zod ?? {},
			enumerable: !1
		}), (i = n._zod).traits ?? (i.traits = /* @__PURE__ */ new Set()), n._zod.traits.add(e), t(n, r);
		for (let e in o.prototype) e in n || Object.defineProperty(n, e, { value: o.prototype[e].bind(n) });
		n._zod.constr = o, n._zod.def = r;
	}
	let i = n?.Parent ?? Object;
	class a extends i {}
	Object.defineProperty(a, "name", { value: e });
	function o(e) {
		var t;
		let i = n?.Parent ? new a() : this;
		r(i, e), (t = i._zod).deferred ?? (t.deferred = []);
		for (let e of i._zod.deferred) e();
		return i;
	}
	return Object.defineProperty(o, "init", { value: r }), Object.defineProperty(o, Symbol.hasInstance, { value: (t) => n?.Parent && t instanceof n.Parent ? !0 : t?._zod?.traits?.has(e) }), Object.defineProperty(o, "name", { value: e }), o;
}
var Un = class extends Error {
	constructor() {
		super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
	}
}, Wn = {};
function Gn(e) {
	return e && Object.assign(Wn, e), Wn;
}
// node_modules/zod/v4/core/util.js
function Kn(e) {
	let t = Object.values(e).filter((e) => typeof e == "number");
	return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t);
}
function qn(e, t) {
	return typeof t == "bigint" ? t.toString() : t;
}
function Jn(e) {
	return { get value() {
		{
			let t = e();
			return Object.defineProperty(this, "value", { value: t }), t;
		}
	} };
}
function Yn(e) {
	return e == null;
}
function Xn(e) {
	let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(t, n);
}
function Zn(e, t) {
	let n = (e.toString().split(".")[1] || "").length, r = (t.toString().split(".")[1] || "").length, i = n > r ? n : r;
	return Number.parseInt(e.toFixed(i).replace(".", "")) % Number.parseInt(t.toFixed(i).replace(".", "")) / 10 ** i;
}
function Qn(e, t, n) {
	Object.defineProperty(e, t, {
		get() {
			{
				let r = n();
				return e[t] = r, r;
			}
		},
		set(n) {
			Object.defineProperty(e, t, { value: n });
		},
		configurable: !0
	});
}
function $n(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
function er(e) {
	return JSON.stringify(e);
}
var tr = Error.captureStackTrace ? Error.captureStackTrace : (...e) => {};
function nr(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var rr = Jn(() => {
	if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
	try {
		return Function(""), !0;
	} catch {
		return !1;
	}
});
function ir(e) {
	if (nr(e) === !1) return !1;
	let t = e.constructor;
	if (t === void 0) return !0;
	let n = t.prototype;
	return nr(n) !== !1 && Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") !== !1;
}
var ar = /* @__PURE__ */ new Set([
	"string",
	"number",
	"symbol"
]);
function or(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function sr(e, t, n) {
	let r = new e._zod.constr(t ?? e._zod.def);
	return (!t || n?.parent) && (r._zod.parent = e), r;
}
function j(e) {
	let t = e;
	if (!t) return {};
	if (typeof t == "string") return { error: () => t };
	if (t?.message !== void 0) {
		if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
		t.error = t.message;
	}
	return delete t.message, typeof t.error == "string" ? {
		...t,
		error: () => t.error
	} : t;
}
function cr(e) {
	return Object.keys(e).filter((t) => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional");
}
var lr = {
	safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
	int32: [-2147483648, 2147483647],
	uint32: [0, 4294967295],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function ur(e, t) {
	let n = {}, r = e._zod.def;
	for (let e in t) {
		if (!(e in r.shape)) throw Error(`Unrecognized key: "${e}"`);
		t[e] && (n[e] = r.shape[e]);
	}
	return sr(e, {
		...e._zod.def,
		shape: n,
		checks: []
	});
}
function dr(e, t) {
	let n = { ...e._zod.def.shape }, r = e._zod.def;
	for (let e in t) {
		if (!(e in r.shape)) throw Error(`Unrecognized key: "${e}"`);
		t[e] && delete n[e];
	}
	return sr(e, {
		...e._zod.def,
		shape: n,
		checks: []
	});
}
function fr(e, t) {
	if (!ir(t)) throw Error("Invalid input to extend: expected a plain object");
	return sr(e, {
		...e._zod.def,
		get shape() {
			let n = {
				...e._zod.def.shape,
				...t
			};
			return $n(this, "shape", n), n;
		},
		checks: []
	});
}
function pr(e, t) {
	return sr(e, {
		...e._zod.def,
		get shape() {
			let n = {
				...e._zod.def.shape,
				...t._zod.def.shape
			};
			return $n(this, "shape", n), n;
		},
		catchall: t._zod.def.catchall,
		checks: []
	});
}
function mr(e, t, n) {
	let r = t._zod.def.shape, i = { ...r };
	if (n) for (let t in n) {
		if (!(t in r)) throw Error(`Unrecognized key: "${t}"`);
		n[t] && (i[t] = e ? new e({
			type: "optional",
			innerType: r[t]
		}) : r[t]);
	}
	else for (let t in r) i[t] = e ? new e({
		type: "optional",
		innerType: r[t]
	}) : r[t];
	return sr(t, {
		...t._zod.def,
		shape: i,
		checks: []
	});
}
function hr(e, t, n) {
	let r = t._zod.def.shape, i = { ...r };
	if (n) for (let t in n) {
		if (!(t in i)) throw Error(`Unrecognized key: "${t}"`);
		n[t] && (i[t] = new e({
			type: "nonoptional",
			innerType: r[t]
		}));
	}
	else for (let t in r) i[t] = new e({
		type: "nonoptional",
		innerType: r[t]
	});
	return sr(t, {
		...t._zod.def,
		shape: i,
		checks: []
	});
}
function gr(e, t = 0) {
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function _r(e, t) {
	return t.map((t) => {
		var n;
		return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
	});
}
function vr(e) {
	return typeof e == "string" ? e : e?.message;
}
function yr(e, t, n) {
	let r = {
		...e,
		path: e.path ?? []
	};
	return e.message || (r.message = vr(e.inst?._zod.def?.error?.(e)) ?? vr(t?.error?.(e)) ?? vr(n.customError?.(e)) ?? vr(n.localeError?.(e)) ?? "Invalid input"), delete r.inst, delete r.continue, t?.reportInput || delete r.input, r;
}
function br(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function xr(...e) {
	let [t, n, r] = e;
	return typeof t == "string" ? {
		message: t,
		code: "custom",
		input: n,
		inst: r
	} : { ...t };
}
// node_modules/zod/v4/core/errors.js
var Sr = (e, t) => {
	e.name = "$ZodError", Object.defineProperty(e, "_zod", {
		value: e._zod,
		enumerable: !1
	}), Object.defineProperty(e, "issues", {
		value: t,
		enumerable: !1
	}), Object.defineProperty(e, "message", {
		get() {
			return JSON.stringify(t, qn, 2);
		},
		enumerable: !0
	}), Object.defineProperty(e, "toString", {
		value: () => e.message,
		enumerable: !1
	});
}, Cr = /* @__PURE__ */ A("$ZodError", Sr), wr = /* @__PURE__ */ A("$ZodError", Sr, { Parent: Error });
function Tr(e, t = (e) => e.message) {
	let n = {}, r = [];
	for (let i of e.issues) i.path.length > 0 ? (n[i.path[0]] = n[i.path[0]] || [], n[i.path[0]].push(t(i))) : r.push(t(i));
	return {
		formErrors: r,
		fieldErrors: n
	};
}
function Er(e, t) {
	let n = t || function(e) {
		return e.message;
	}, r = { _errors: [] }, i = (e) => {
		for (let t of e.issues) if (t.code === "invalid_union" && t.errors.length) t.errors.map((e) => i({ issues: e }));
		else if (t.code === "invalid_key") i({ issues: t.issues });
		else if (t.code === "invalid_element") i({ issues: t.issues });
		else if (t.path.length === 0) r._errors.push(n(t));
		else {
			let e = r, i = 0;
			for (; i < t.path.length;) {
				let r = t.path[i];
				i === t.path.length - 1 ? (e[r] = e[r] || { _errors: [] }, e[r]._errors.push(n(t))) : e[r] = e[r] || { _errors: [] }, e = e[r], i++;
			}
		}
	};
	return i(e), r;
}
// node_modules/zod/v4/core/parse.js
var Dr = (e) => (t, n, r, i) => {
	let a = r ? Object.assign(r, { async: !1 }) : { async: !1 }, o = t._zod.run({
		value: n,
		issues: []
	}, a);
	if (o instanceof Promise) throw new Un();
	if (o.issues.length) {
		let t = new ((i?.Err) ?? e)(o.issues.map((e) => yr(e, a, Gn())));
		throw tr(t, i?.callee), t;
	}
	return o.value;
}, Or = (e) => async (t, n, r, i) => {
	let a = r ? Object.assign(r, { async: !0 }) : { async: !0 }, o = t._zod.run({
		value: n,
		issues: []
	}, a);
	if (o instanceof Promise && (o = await o), o.issues.length) {
		let t = new ((i?.Err) ?? e)(o.issues.map((e) => yr(e, a, Gn())));
		throw tr(t, i?.callee), t;
	}
	return o.value;
}, kr = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		async: !1
	} : { async: !1 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	if (a instanceof Promise) throw new Un();
	return a.issues.length ? {
		success: !1,
		error: new (e ?? Cr)(a.issues.map((e) => yr(e, i, Gn())))
	} : {
		success: !0,
		data: a.value
	};
}, Ar = /* @__PURE__*/ kr(wr), jr = (e) => async (t, n, r) => {
	let i = r ? Object.assign(r, { async: !0 }) : { async: !0 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	return a instanceof Promise && (a = await a), a.issues.length ? {
		success: !1,
		error: new e(a.issues.map((e) => yr(e, i, Gn())))
	} : {
		success: !0,
		data: a.value
	};
}, Mr = /* @__PURE__*/ jr(wr), Nr = /^[cC][^\s-]{8,}$/, Pr = /^[0-9a-z]+$/, Fr = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, Ir = /^[0-9a-vA-V]{20}$/, Lr = /^[A-Za-z0-9]{27}$/, Rr = /^[a-zA-Z0-9_-]{21}$/, zr = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Br = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Vr = (e) => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/, Hr = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Ur = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function Wr() {
	return new RegExp(Ur, "u");
}
var Gr = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Kr = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})$/, qr = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Jr = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Yr = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Xr = /^[A-Za-z0-9_-]*$/, Zr = /^([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+$/, Qr = /^\+(?:[0-9]){6,14}[0-9]$/, $r = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", ei = /*@__PURE__*/ RegExp(`^${$r}$`);
function ti(e) {
	let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
	return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function ni(e) {
	return RegExp(`^${ti(e)}$`);
}
function ri(e) {
	let t = ti({ precision: e.precision }), n = ["Z"];
	e.local && n.push(""), e.offset && n.push("([+-]\\d{2}:\\d{2})");
	let r = `${t}(?:${n.join("|")})`;
	return RegExp(`^${$r}T(?:${r})$`);
}
var ii = (e) => {
	let t = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
	return RegExp(`^${t}$`);
}, ai = /^\d+$/, oi = /^-?\d+(?:\.\d+)?/i, si = /true|false/i, ci = /^[^A-Z]*$/, li = /^[^a-z]*$/, ui = /*@__PURE__*/ A("$ZodCheck", (e, t) => {
	var n;
	e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), di = {
	number: "number",
	bigint: "bigint",
	object: "date"
}, fi = /*@__PURE__*/ A("$ZodCheckLessThan", (e, t) => {
	ui.init(e, t);
	let n = di[typeof t.value];
	e._zod.onattach.push((e) => {
		let n = e._zod.bag, r = (t.inclusive ? n.maximum : n.exclusiveMaximum) ?? Infinity;
		t.value < r && (t.inclusive ? n.maximum = t.value : n.exclusiveMaximum = t.value);
	}), e._zod.check = (r) => {
		(t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
			origin: n,
			code: "too_big",
			maximum: t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), pi = /*@__PURE__*/ A("$ZodCheckGreaterThan", (e, t) => {
	ui.init(e, t);
	let n = di[typeof t.value];
	e._zod.onattach.push((e) => {
		let n = e._zod.bag, r = (t.inclusive ? n.minimum : n.exclusiveMinimum) ?? -Infinity;
		t.value > r && (t.inclusive ? n.minimum = t.value : n.exclusiveMinimum = t.value);
	}), e._zod.check = (r) => {
		(t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
			origin: n,
			code: "too_small",
			minimum: t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), mi = /*@__PURE__*/ A("$ZodCheckMultipleOf", (e, t) => {
	ui.init(e, t), e._zod.onattach.push((e) => {
		var n;
		(n = e._zod.bag).multipleOf ?? (n.multipleOf = t.value);
	}), e._zod.check = (n) => {
		if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
		(typeof n.value == "bigint" ? n.value % t.value === BigInt(0) : Zn(n.value, t.value) === 0) || n.issues.push({
			origin: typeof n.value,
			code: "not_multiple_of",
			divisor: t.value,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), hi = /*@__PURE__*/ A("$ZodCheckNumberFormat", (e, t) => {
	ui.init(e, t), t.format = t.format || "float64";
	let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = lr[t.format];
	e._zod.onattach.push((e) => {
		let r = e._zod.bag;
		r.format = t.format, r.minimum = i, r.maximum = a, n && (r.pattern = ai);
	}), e._zod.check = (o) => {
		let s = o.value;
		if (n) {
			if (!Number.isInteger(s)) {
				o.issues.push({
					expected: r,
					format: t.format,
					code: "invalid_type",
					input: s,
					inst: e
				});
				return;
			}
			if (!Number.isSafeInteger(s)) {
				s > 0 ? o.issues.push({
					input: s,
					code: "too_big",
					maximum: 2 ** 53 - 1,
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					continue: !t.abort
				}) : o.issues.push({
					input: s,
					code: "too_small",
					minimum: -(2 ** 53 - 1),
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					continue: !t.abort
				});
				return;
			}
		}
		s < i && o.issues.push({
			origin: "number",
			input: s,
			code: "too_small",
			minimum: i,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		}), s > a && o.issues.push({
			origin: "number",
			input: s,
			code: "too_big",
			maximum: a,
			inst: e
		});
	};
}), gi = /*@__PURE__*/ A("$ZodCheckMaxLength", (e, t) => {
	var n;
	ui.init(e, t), (n = e._zod.def).when ?? (n.when = (e) => {
		let t = e.value;
		return !Yn(t) && t.length !== void 0;
	}), e._zod.onattach.push((e) => {
		let n = e._zod.bag.maximum ?? Infinity;
		t.maximum < n && (e._zod.bag.maximum = t.maximum);
	}), e._zod.check = (n) => {
		let r = n.value;
		if (r.length <= t.maximum) return;
		let i = br(r);
		n.issues.push({
			origin: i,
			code: "too_big",
			maximum: t.maximum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), _i = /*@__PURE__*/ A("$ZodCheckMinLength", (e, t) => {
	var n;
	ui.init(e, t), (n = e._zod.def).when ?? (n.when = (e) => {
		let t = e.value;
		return !Yn(t) && t.length !== void 0;
	}), e._zod.onattach.push((e) => {
		let n = e._zod.bag.minimum ?? -Infinity;
		t.minimum > n && (e._zod.bag.minimum = t.minimum);
	}), e._zod.check = (n) => {
		let r = n.value;
		if (r.length >= t.minimum) return;
		let i = br(r);
		n.issues.push({
			origin: i,
			code: "too_small",
			minimum: t.minimum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), vi = /*@__PURE__*/ A("$ZodCheckLengthEquals", (e, t) => {
	var n;
	ui.init(e, t), (n = e._zod.def).when ?? (n.when = (e) => {
		let t = e.value;
		return !Yn(t) && t.length !== void 0;
	}), e._zod.onattach.push((e) => {
		let n = e._zod.bag;
		n.minimum = t.length, n.maximum = t.length, n.length = t.length;
	}), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if (i === t.length) return;
		let a = br(r), o = i > t.length;
		n.issues.push({
			origin: a,
			...o ? {
				code: "too_big",
				maximum: t.length
			} : {
				code: "too_small",
				minimum: t.length
			},
			inclusive: !0,
			exact: !0,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), yi = /*@__PURE__*/ A("$ZodCheckStringFormat", (e, t) => {
	var n, r;
	ui.init(e, t), e._zod.onattach.push((e) => {
		let n = e._zod.bag;
		n.format = t.format, t.pattern && (n.patterns ??= /* @__PURE__ */ new Set(), n.patterns.add(t.pattern));
	}), t.pattern ? (n = e._zod).check ?? (n.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: t.format,
			input: n.value,
			...t.pattern ? { pattern: t.pattern.toString() } : {},
			inst: e,
			continue: !t.abort
		});
	}) : (r = e._zod).check ?? (r.check = () => {});
}), bi = /*@__PURE__*/ A("$ZodCheckRegex", (e, t) => {
	yi.init(e, t), e._zod.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: n.value,
			pattern: t.pattern.toString(),
			inst: e,
			continue: !t.abort
		});
	};
}), xi = /*@__PURE__*/ A("$ZodCheckLowerCase", (e, t) => {
	t.pattern ??= ci, yi.init(e, t);
}), Si = /*@__PURE__*/ A("$ZodCheckUpperCase", (e, t) => {
	t.pattern ??= li, yi.init(e, t);
}), Ci = /*@__PURE__*/ A("$ZodCheckIncludes", (e, t) => {
	ui.init(e, t);
	let n = or(t.includes), r = new RegExp(typeof t.position == "number" ? `^.{${t.position}}${n}` : n);
	t.pattern = r, e._zod.onattach.push((e) => {
		let t = e._zod.bag;
		t.patterns ??= /* @__PURE__ */ new Set(), t.patterns.add(r);
	}), e._zod.check = (n) => {
		n.value.includes(t.includes, t.position) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: t.includes,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), wi = /*@__PURE__*/ A("$ZodCheckStartsWith", (e, t) => {
	ui.init(e, t);
	let n = RegExp(`^${or(t.prefix)}.*`);
	t.pattern ??= n, e._zod.onattach.push((e) => {
		let t = e._zod.bag;
		t.patterns ??= /* @__PURE__ */ new Set(), t.patterns.add(n);
	}), e._zod.check = (n) => {
		n.value.startsWith(t.prefix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: t.prefix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Ti = /*@__PURE__*/ A("$ZodCheckEndsWith", (e, t) => {
	ui.init(e, t);
	let n = RegExp(`.*${or(t.suffix)}$`);
	t.pattern ??= n, e._zod.onattach.push((e) => {
		let t = e._zod.bag;
		t.patterns ??= /* @__PURE__ */ new Set(), t.patterns.add(n);
	}), e._zod.check = (n) => {
		n.value.endsWith(t.suffix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: t.suffix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Ei = /*@__PURE__*/ A("$ZodCheckOverwrite", (e, t) => {
	ui.init(e, t), e._zod.check = (e) => {
		e.value = t.tx(e.value);
	};
}), Di = class {
	constructor(e = []) {
		this.content = [], this.indent = 0, this && (this.args = e);
	}
	indented(e) {
		this.indent += 1, e(this), --this.indent;
	}
	write(e) {
		if (typeof e == "function") {
			e(this, { execution: "sync" }), e(this, { execution: "async" });
			return;
		}
		let t = e.split("\n").filter((e) => e), n = Math.min(...t.map((e) => e.length - e.trimStart().length)), r = t.map((e) => e.slice(n)).map((e) => " ".repeat(this.indent * 2) + e);
		for (let e of r) this.content.push(e);
	}
	compile() {
		let e = Function, t = this?.args, n = [...(this?.content ?? [""]).map((e) => `  ${e}`)];
		return new e(...t, n.join("\n"));
	}
}, Oi = {
	major: 4,
	minor: 0,
	patch: 0
}, ki = /*@__PURE__*/ A("$ZodType", (e, t) => {
	var n;
	e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Oi;
	let r = [...e._zod.def.checks ?? []];
	e._zod.traits.has("$ZodCheck") && r.unshift(e);
	for (let t of r) for (let n of t._zod.onattach) n(e);
	if (r.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let t = (e, t, n) => {
			let r = gr(e), i;
			for (let a of t) {
				if (a._zod.def.when) {
					if (!a._zod.def.when(e)) continue;
				} else if (r) continue;
				let t = e.issues.length, o = a._zod.check(e);
				if (o instanceof Promise && n?.async === !1) throw new Un();
				if (i || o instanceof Promise) i = (i ?? Promise.resolve()).then(async () => {
					await o, e.issues.length !== t && (r ||= gr(e, t));
				});
				else {
					if (e.issues.length === t) continue;
					r ||= gr(e, t);
				}
			}
			return i ? i.then(() => e) : e;
		};
		e._zod.run = (n, i) => {
			let a = e._zod.parse(n, i);
			if (a instanceof Promise) {
				if (i.async === !1) throw new Un();
				return a.then((e) => t(e, r, i));
			}
			return t(a, r, i);
		};
	}
	e["~standard"] = {
		validate: (t) => {
			try {
				let n = Ar(e, t);
				return n.success ? { value: n.data } : { issues: n.error?.issues };
			} catch {
				return Mr(e, t).then((e) => e.success ? { value: e.data } : { issues: e.error?.issues });
			}
		},
		vendor: "zod",
		version: 1
	};
}), Ai = /*@__PURE__*/ A("$ZodString", (e, t) => {
	ki.init(e, t), e._zod.pattern = [...e?._zod.bag?.patterns ?? []].pop() ?? ii(e._zod.bag), e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = String(n.value);
		} catch {}
		return typeof n.value == "string" || n.issues.push({
			expected: "string",
			code: "invalid_type",
			input: n.value,
			inst: e
		}), n;
	};
}), M = /*@__PURE__*/ A("$ZodStringFormat", (e, t) => {
	yi.init(e, t), Ai.init(e, t);
}), ji = /*@__PURE__*/ A("$ZodGUID", (e, t) => {
	t.pattern ??= Br, M.init(e, t);
}), Mi = /*@__PURE__*/ A("$ZodUUID", (e, t) => {
	if (t.version) {
		let e = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[t.version];
		if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
		t.pattern ??= Vr(e);
	} else t.pattern ??= Vr();
	M.init(e, t);
}), Ni = /*@__PURE__*/ A("$ZodEmail", (e, t) => {
	t.pattern ??= Hr, M.init(e, t);
}), Pi = /*@__PURE__*/ A("$ZodURL", (e, t) => {
	M.init(e, t), e._zod.check = (n) => {
		try {
			let r = n.value, i = new URL(r), a = i.href;
			t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(i.hostname) || n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: Zr.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			})), t.protocol && (t.protocol.lastIndex = 0, t.protocol.test(i.protocol.endsWith(":") ? i.protocol.slice(0, -1) : i.protocol) || n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: t.protocol.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			})), n.value = !r.endsWith("/") && a.endsWith("/") ? a.slice(0, -1) : a;
			return;
		} catch {
			n.issues.push({
				code: "invalid_format",
				format: "url",
				input: n.value,
				inst: e,
				continue: !t.abort
			});
		}
	};
}), Fi = /*@__PURE__*/ A("$ZodEmoji", (e, t) => {
	t.pattern ??= Wr(), M.init(e, t);
}), Ii = /*@__PURE__*/ A("$ZodNanoID", (e, t) => {
	t.pattern ??= Rr, M.init(e, t);
}), Li = /*@__PURE__*/ A("$ZodCUID", (e, t) => {
	t.pattern ??= Nr, M.init(e, t);
}), Ri = /*@__PURE__*/ A("$ZodCUID2", (e, t) => {
	t.pattern ??= Pr, M.init(e, t);
}), zi = /*@__PURE__*/ A("$ZodULID", (e, t) => {
	t.pattern ??= Fr, M.init(e, t);
}), Bi = /*@__PURE__*/ A("$ZodXID", (e, t) => {
	t.pattern ??= Ir, M.init(e, t);
}), N = /*@__PURE__*/ A("$ZodKSUID", (e, t) => {
	t.pattern ??= Lr, M.init(e, t);
}), Vi = /*@__PURE__*/ A("$ZodISODateTime", (e, t) => {
	t.pattern ??= ri(t), M.init(e, t);
}), Hi = /*@__PURE__*/ A("$ZodISODate", (e, t) => {
	t.pattern ??= ei, M.init(e, t);
}), Ui = /*@__PURE__*/ A("$ZodISOTime", (e, t) => {
	t.pattern ??= ni(t), M.init(e, t);
}), Wi = /*@__PURE__*/ A("$ZodISODuration", (e, t) => {
	t.pattern ??= zr, M.init(e, t);
}), Gi = /*@__PURE__*/ A("$ZodIPv4", (e, t) => {
	t.pattern ??= Gr, M.init(e, t), e._zod.onattach.push((e) => {
		let t = e._zod.bag;
		t.format = "ipv4";
	});
}), Ki = /*@__PURE__*/ A("$ZodIPv6", (e, t) => {
	t.pattern ??= Kr, M.init(e, t), e._zod.onattach.push((e) => {
		let t = e._zod.bag;
		t.format = "ipv6";
	}), e._zod.check = (n) => {
		try {
			new URL(`http://[${n.value}]`);
		} catch {
			n.issues.push({
				code: "invalid_format",
				format: "ipv6",
				input: n.value,
				inst: e,
				continue: !t.abort
			});
		}
	};
}), qi = /*@__PURE__*/ A("$ZodCIDRv4", (e, t) => {
	t.pattern ??= qr, M.init(e, t);
}), Ji = /*@__PURE__*/ A("$ZodCIDRv6", (e, t) => {
	t.pattern ??= Jr, M.init(e, t), e._zod.check = (n) => {
		let [r, i] = n.value.split("/");
		try {
			if (!i) throw Error();
			let e = Number(i);
			if (`${e}` !== i || e < 0 || e > 128) throw Error();
			new URL(`http://[${r}]`);
		} catch {
			n.issues.push({
				code: "invalid_format",
				format: "cidrv6",
				input: n.value,
				inst: e,
				continue: !t.abort
			});
		}
	};
});
function Yi(e) {
	if (e === "") return !0;
	if (e.length % 4 != 0) return !1;
	try {
		return atob(e), !0;
	} catch {
		return !1;
	}
}
var Xi = /*@__PURE__*/ A("$ZodBase64", (e, t) => {
	t.pattern ??= Yr, M.init(e, t), e._zod.onattach.push((e) => {
		e._zod.bag.contentEncoding = "base64";
	}), e._zod.check = (n) => {
		Yi(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
});
function Zi(e) {
	if (!Xr.test(e)) return !1;
	let t = e.replace(/[-_]/g, (e) => e === "-" ? "+" : "/");
	return Yi(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var Qi = /*@__PURE__*/ A("$ZodBase64URL", (e, t) => {
	t.pattern ??= Xr, M.init(e, t), e._zod.onattach.push((e) => {
		e._zod.bag.contentEncoding = "base64url";
	}), e._zod.check = (n) => {
		Zi(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), $i = /*@__PURE__*/ A("$ZodE164", (e, t) => {
	t.pattern ??= Qr, M.init(e, t);
});
function ea(e, t = null) {
	try {
		let n = e.split(".");
		if (n.length !== 3) return !1;
		let [r] = n;
		if (!r) return !1;
		let i = JSON.parse(atob(r));
		return !("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t));
	} catch {
		return !1;
	}
}
var ta = /*@__PURE__*/ A("$ZodJWT", (e, t) => {
	M.init(e, t), e._zod.check = (n) => {
		ea(n.value, t.alg) || n.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), na = /*@__PURE__*/ A("$ZodNumber", (e, t) => {
	ki.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? oi, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = Number(n.value);
		} catch {}
		let i = n.value;
		if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i)) return n;
		let a = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : "Infinity" : void 0;
		return n.issues.push({
			expected: "number",
			code: "invalid_type",
			input: i,
			inst: e,
			...a ? { received: a } : {}
		}), n;
	};
}), ra = /*@__PURE__*/ A("$ZodNumber", (e, t) => {
	hi.init(e, t), na.init(e, t);
}), ia = /*@__PURE__*/ A("$ZodBoolean", (e, t) => {
	ki.init(e, t), e._zod.pattern = si, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = !!n.value;
		} catch {}
		let i = n.value;
		return typeof i == "boolean" || n.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input: i,
			inst: e
		}), n;
	};
}), aa = /*@__PURE__*/ A("$ZodAny", (e, t) => {
	ki.init(e, t), e._zod.parse = (e) => e;
}), oa = /*@__PURE__*/ A("$ZodUnknown", (e, t) => {
	ki.init(e, t), e._zod.parse = (e) => e;
}), sa = /*@__PURE__*/ A("$ZodNever", (e, t) => {
	ki.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
		expected: "never",
		code: "invalid_type",
		input: t.value,
		inst: e
	}), t);
});
function ca(e, t, n) {
	e.issues.length && t.issues.push(..._r(n, e.issues)), t.value[n] = e.value;
}
var la = /*@__PURE__*/ A("$ZodArray", (e, t) => {
	ki.init(e, t), e._zod.parse = (n, r) => {
		let i = n.value;
		if (!Array.isArray(i)) return n.issues.push({
			expected: "array",
			code: "invalid_type",
			input: i,
			inst: e
		}), n;
		n.value = Array(i.length);
		let a = [];
		for (let e = 0; e < i.length; e++) {
			let o = i[e], s = t.element._zod.run({
				value: o,
				issues: []
			}, r);
			s instanceof Promise ? a.push(s.then((t) => ca(t, n, e))) : ca(s, n, e);
		}
		return a.length ? Promise.all(a).then(() => n) : n;
	};
});
function ua(e, t, n) {
	e.issues.length && t.issues.push(..._r(n, e.issues)), t.value[n] = e.value;
}
function da(e, t, n, r) {
	e.issues.length ? r[n] === void 0 ? n in r ? t.value[n] = void 0 : t.value[n] = e.value : t.issues.push(..._r(n, e.issues)) : e.value === void 0 ? n in r && (t.value[n] = void 0) : t.value[n] = e.value;
}
var fa = /*@__PURE__*/ A("$ZodObject", (e, t) => {
	ki.init(e, t);
	let n = Jn(() => {
		let e = Object.keys(t.shape);
		for (let n of e) if (!(t.shape[n] instanceof ki)) throw Error(`Invalid element at key "${n}": expected a Zod schema`);
		let n = cr(t.shape);
		return {
			shape: t.shape,
			keys: e,
			keySet: new Set(e),
			numKeys: e.length,
			optionalKeys: new Set(n)
		};
	});
	Qn(e._zod, "propValues", () => {
		let e = t.shape, n = {};
		for (let t in e) {
			let r = e[t]._zod;
			if (r.values) {
				n[t] ?? (n[t] = /* @__PURE__ */ new Set());
				for (let e of r.values) n[t].add(e);
			}
		}
		return n;
	});
	let r = (e) => {
		let t = new Di([
			"shape",
			"payload",
			"ctx"
		]), r = n.value, i = (e) => {
			let t = er(e);
			return `shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`;
		};
		t.write("const input = payload.value;");
		let a = Object.create(null), o = 0;
		for (let e of r.keys) a[e] = `key_${o++}`;
		t.write("const newResult = {}");
		for (let e of r.keys) if (r.optionalKeys.has(e)) {
			let n = a[e];
			t.write(`const ${n} = ${i(e)};`);
			let r = er(e);
			t.write(`
        if (${n}.issues.length) {
          if (input[${r}] === undefined) {
            if (${r} in input) {
              newResult[${r}] = undefined;
            }
          } else {
            payload.issues = payload.issues.concat(
              ${n}.issues.map((iss) => ({
                ...iss,
                path: iss.path ? [${r}, ...iss.path] : [${r}],
              }))
            );
          }
        } else if (${n}.value === undefined) {
          if (${r} in input) newResult[${r}] = undefined;
        } else {
          newResult[${r}] = ${n}.value;
        }
        `);
		} else {
			let n = a[e];
			t.write(`const ${n} = ${i(e)};`), t.write(`
          if (${n}.issues.length) payload.issues = payload.issues.concat(${n}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${er(e)}, ...iss.path] : [${er(e)}]
          })));`), t.write(`newResult[${er(e)}] = ${n}.value`);
		}
		t.write("payload.value = newResult;"), t.write("return payload;");
		let s = t.compile();
		return (t, n) => s(e, t, n);
	}, i, a = nr, o = !Wn.jitless, s = o && rr.value, c = t.catchall, l;
	e._zod.parse = (u, d) => {
		l ??= n.value;
		let f = u.value;
		if (!a(f)) return u.issues.push({
			expected: "object",
			code: "invalid_type",
			input: f,
			inst: e
		}), u;
		let p = [];
		if (o && s && d?.async === !1 && d.jitless !== !0) i ||= r(t.shape), u = i(u, d);
		else {
			u.value = {};
			let e = l.shape;
			for (let t of l.keys) {
				let n = e[t], r = n._zod.run({
					value: f[t],
					issues: []
				}, d), i = n._zod.optin === "optional" && n._zod.optout === "optional";
				r instanceof Promise ? p.push(r.then((e) => i ? da(e, u, t, f) : ua(e, u, t))) : i ? da(r, u, t, f) : ua(r, u, t);
			}
		}
		if (!c) return p.length ? Promise.all(p).then(() => u) : u;
		let m = [], h = l.keySet, g = c._zod, _ = g.def.type;
		for (let e of Object.keys(f)) {
			if (h.has(e)) continue;
			if (_ === "never") {
				m.push(e);
				continue;
			}
			let t = g.run({
				value: f[e],
				issues: []
			}, d);
			t instanceof Promise ? p.push(t.then((t) => ua(t, u, e))) : ua(t, u, e);
		}
		return m.length && u.issues.push({
			code: "unrecognized_keys",
			keys: m,
			input: f,
			inst: e
		}), p.length ? Promise.all(p).then(() => u) : u;
	};
});
function pa(e, t, n, r) {
	for (let n of e) if (n.issues.length === 0) return t.value = n.value, t;
	return t.issues.push({
		code: "invalid_union",
		input: t.value,
		inst: n,
		errors: e.map((e) => e.issues.map((e) => yr(e, r, Gn())))
	}), t;
}
var ma = /*@__PURE__*/ A("$ZodUnion", (e, t) => {
	ki.init(e, t), Qn(e._zod, "optin", () => t.options.some((e) => e._zod.optin === "optional") ? "optional" : void 0), Qn(e._zod, "optout", () => t.options.some((e) => e._zod.optout === "optional") ? "optional" : void 0), Qn(e._zod, "values", () => {
		if (t.options.every((e) => e._zod.values)) return new Set(t.options.flatMap((e) => Array.from(e._zod.values)));
	}), Qn(e._zod, "pattern", () => {
		if (t.options.every((e) => e._zod.pattern)) {
			let e = t.options.map((e) => e._zod.pattern);
			return RegExp(`^(${e.map((e) => Xn(e.source)).join("|")})$`);
		}
	}), e._zod.parse = (n, r) => {
		let i = !1, a = [];
		for (let e of t.options) {
			let t = e._zod.run({
				value: n.value,
				issues: []
			}, r);
			if (t instanceof Promise) a.push(t), i = !0;
			else {
				if (t.issues.length === 0) return t;
				a.push(t);
			}
		}
		return i ? Promise.all(a).then((t) => pa(t, n, e, r)) : pa(a, n, e, r);
	};
}), ha = /*@__PURE__*/ A("$ZodDiscriminatedUnion", (e, t) => {
	ma.init(e, t);
	let n = e._zod.parse;
	Qn(e._zod, "propValues", () => {
		let e = {};
		for (let n of t.options) {
			let r = n._zod.propValues;
			if (!r || Object.keys(r).length === 0) throw Error(`Invalid discriminated union option at index "${t.options.indexOf(n)}"`);
			for (let [t, n] of Object.entries(r)) {
				e[t] || (e[t] = /* @__PURE__ */ new Set());
				for (let r of n) e[t].add(r);
			}
		}
		return e;
	});
	let r = Jn(() => {
		let e = t.options, n = /* @__PURE__ */ new Map();
		for (let r of e) {
			let e = r._zod.propValues[t.discriminator];
			if (!e || e.size === 0) throw Error(`Invalid discriminated union option at index "${t.options.indexOf(r)}"`);
			for (let t of e) {
				if (n.has(t)) throw Error(`Duplicate discriminator value "${String(t)}"`);
				n.set(t, r);
			}
		}
		return n;
	});
	e._zod.parse = (i, a) => {
		let o = i.value;
		if (!nr(o)) return i.issues.push({
			code: "invalid_type",
			expected: "object",
			input: o,
			inst: e
		}), i;
		let s = r.value.get(o?.[t.discriminator]);
		return s ? s._zod.run(i, a) : t.unionFallback ? n(i, a) : (i.issues.push({
			code: "invalid_union",
			errors: [],
			note: "No matching discriminator",
			input: o,
			path: [t.discriminator],
			inst: e
		}), i);
	};
}), ga = /*@__PURE__*/ A("$ZodIntersection", (e, t) => {
	ki.init(e, t), e._zod.parse = (e, n) => {
		let r = e.value, i = t.left._zod.run({
			value: r,
			issues: []
		}, n), a = t.right._zod.run({
			value: r,
			issues: []
		}, n);
		return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => va(e, t, n)) : va(e, i, a);
	};
});
function _a(e, t) {
	if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
		valid: !0,
		data: e
	};
	if (ir(e) && ir(t)) {
		let n = Object.keys(t), r = Object.keys(e).filter((e) => n.indexOf(e) !== -1), i = {
			...e,
			...t
		};
		for (let n of r) {
			let r = _a(e[n], t[n]);
			if (!r.valid) return {
				valid: !1,
				mergeErrorPath: [n, ...r.mergeErrorPath]
			};
			i[n] = r.data;
		}
		return {
			valid: !0,
			data: i
		};
	}
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return {
			valid: !1,
			mergeErrorPath: []
		};
		let n = [];
		for (let r = 0; r < e.length; r++) {
			let i = e[r], a = t[r], o = _a(i, a);
			if (!o.valid) return {
				valid: !1,
				mergeErrorPath: [r, ...o.mergeErrorPath]
			};
			n.push(o.data);
		}
		return {
			valid: !0,
			data: n
		};
	}
	return {
		valid: !1,
		mergeErrorPath: []
	};
}
function va(e, t, n) {
	if (t.issues.length && e.issues.push(...t.issues), n.issues.length && e.issues.push(...n.issues), gr(e)) return e;
	let r = _a(t.value, n.value);
	if (!r.valid) throw Error(`Unmergable intersection. Error path: ${JSON.stringify(r.mergeErrorPath)}`);
	return e.value = r.data, e;
}
var ya = /*@__PURE__*/ A("$ZodRecord", (e, t) => {
	ki.init(e, t), e._zod.parse = (n, r) => {
		let i = n.value;
		if (!ir(i)) return n.issues.push({
			expected: "record",
			code: "invalid_type",
			input: i,
			inst: e
		}), n;
		let a = [];
		if (t.keyType._zod.values) {
			let o = t.keyType._zod.values;
			n.value = {};
			for (let e of o) if (typeof e == "string" || typeof e == "number" || typeof e == "symbol") {
				let o = t.valueType._zod.run({
					value: i[e],
					issues: []
				}, r);
				o instanceof Promise ? a.push(o.then((t) => {
					t.issues.length && n.issues.push(..._r(e, t.issues)), n.value[e] = t.value;
				})) : (o.issues.length && n.issues.push(..._r(e, o.issues)), n.value[e] = o.value);
			}
			let s;
			for (let e in i) o.has(e) || (s ??= [], s.push(e));
			s && s.length > 0 && n.issues.push({
				code: "unrecognized_keys",
				input: i,
				inst: e,
				keys: s
			});
		} else {
			n.value = {};
			for (let o of Reflect.ownKeys(i)) {
				if (o === "__proto__") continue;
				let s = t.keyType._zod.run({
					value: o,
					issues: []
				}, r);
				if (s instanceof Promise) throw Error("Async schemas not supported in object keys currently");
				if (s.issues.length) {
					n.issues.push({
						origin: "record",
						code: "invalid_key",
						issues: s.issues.map((e) => yr(e, r, Gn())),
						input: o,
						path: [o],
						inst: e
					}), n.value[s.value] = s.value;
					continue;
				}
				let c = t.valueType._zod.run({
					value: i[o],
					issues: []
				}, r);
				c instanceof Promise ? a.push(c.then((e) => {
					e.issues.length && n.issues.push(..._r(o, e.issues)), n.value[s.value] = e.value;
				})) : (c.issues.length && n.issues.push(..._r(o, c.issues)), n.value[s.value] = c.value);
			}
		}
		return a.length ? Promise.all(a).then(() => n) : n;
	};
}), ba = /*@__PURE__*/ A("$ZodEnum", (e, t) => {
	ki.init(e, t);
	let n = Kn(t.entries);
	e._zod.values = new Set(n), e._zod.pattern = RegExp(`^(${n.filter((e) => ar.has(typeof e)).map((e) => typeof e == "string" ? or(e) : e.toString()).join("|")})$`), e._zod.parse = (t, r) => {
		let i = t.value;
		return e._zod.values.has(i) || t.issues.push({
			code: "invalid_value",
			values: n,
			input: i,
			inst: e
		}), t;
	};
}), xa = /*@__PURE__*/ A("$ZodLiteral", (e, t) => {
	ki.init(e, t), e._zod.values = new Set(t.values), e._zod.pattern = RegExp(`^(${t.values.map((e) => typeof e == "string" ? or(e) : e ? e.toString() : String(e)).join("|")})$`), e._zod.parse = (n, r) => {
		let i = n.value;
		return e._zod.values.has(i) || n.issues.push({
			code: "invalid_value",
			values: t.values,
			input: i,
			inst: e
		}), n;
	};
}), Sa = /*@__PURE__*/ A("$ZodTransform", (e, t) => {
	ki.init(e, t), e._zod.parse = (e, n) => {
		let r = t.transform(e.value, e);
		if (n.async) return (r instanceof Promise ? r : Promise.resolve(r)).then((t) => (e.value = t, e));
		if (r instanceof Promise) throw new Un();
		return e.value = r, e;
	};
}), Ca = /*@__PURE__*/ A("$ZodOptional", (e, t) => {
	ki.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", Qn(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, void 0]) : void 0), Qn(e._zod, "pattern", () => {
		let e = t.innerType._zod.pattern;
		return e ? RegExp(`^(${Xn(e.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => t.innerType._zod.optin === "optional" ? t.innerType._zod.run(e, n) : e.value === void 0 ? e : t.innerType._zod.run(e, n);
}), wa = /*@__PURE__*/ A("$ZodNullable", (e, t) => {
	ki.init(e, t), Qn(e._zod, "optin", () => t.innerType._zod.optin), Qn(e._zod, "optout", () => t.innerType._zod.optout), Qn(e._zod, "pattern", () => {
		let e = t.innerType._zod.pattern;
		return e ? RegExp(`^(${Xn(e.source)}|null)$`) : void 0;
	}), Qn(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n);
}), Ta = /*@__PURE__*/ A("$ZodDefault", (e, t) => {
	ki.init(e, t), e._zod.optin = "optional", Qn(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, n) => {
		if (e.value === void 0) return e.value = t.defaultValue, e;
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => Ea(e, t)) : Ea(r, t);
	};
});
function Ea(e, t) {
	return e.value === void 0 && (e.value = t.defaultValue), e;
}
var Da = /*@__PURE__*/ A("$ZodPrefault", (e, t) => {
	ki.init(e, t), e._zod.optin = "optional", Qn(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, n) => (e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n));
}), Oa = /*@__PURE__*/ A("$ZodNonOptional", (e, t) => {
	ki.init(e, t), Qn(e._zod, "values", () => {
		let e = t.innerType._zod.values;
		return e ? new Set([...e].filter((e) => e !== void 0)) : void 0;
	}), e._zod.parse = (n, r) => {
		let i = t.innerType._zod.run(n, r);
		return i instanceof Promise ? i.then((t) => ka(t, e)) : ka(i, e);
	};
});
function ka(e, t) {
	return !e.issues.length && e.value === void 0 && e.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: e.value,
		inst: t
	}), e;
}
var Aa = /*@__PURE__*/ A("$ZodCatch", (e, t) => {
	ki.init(e, t), e._zod.optin = "optional", Qn(e._zod, "optout", () => t.innerType._zod.optout), Qn(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, n) => {
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((r) => (e.value = r.value, r.issues.length && (e.value = t.catchValue({
			...e,
			error: { issues: r.issues.map((e) => yr(e, n, Gn())) },
			input: e.value
		}), e.issues = []), e)) : (e.value = r.value, r.issues.length && (e.value = t.catchValue({
			...e,
			error: { issues: r.issues.map((e) => yr(e, n, Gn())) },
			input: e.value
		}), e.issues = []), e);
	};
}), ja = /*@__PURE__*/ A("$ZodPipe", (e, t) => {
	ki.init(e, t), Qn(e._zod, "values", () => t.in._zod.values), Qn(e._zod, "optin", () => t.in._zod.optin), Qn(e._zod, "optout", () => t.out._zod.optout), e._zod.parse = (e, n) => {
		let r = t.in._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => Ma(e, t, n)) : Ma(r, t, n);
	};
});
function Ma(e, t, n) {
	return gr(e) ? e : t.out._zod.run({
		value: e.value,
		issues: e.issues
	}, n);
}
var Na = /*@__PURE__*/ A("$ZodReadonly", (e, t) => {
	ki.init(e, t), Qn(e._zod, "propValues", () => t.innerType._zod.propValues), Qn(e._zod, "values", () => t.innerType._zod.values), Qn(e._zod, "optin", () => t.innerType._zod.optin), Qn(e._zod, "optout", () => t.innerType._zod.optout), e._zod.parse = (e, n) => {
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then(Pa) : Pa(r);
	};
});
function Pa(e) {
	return e.value = Object.freeze(e.value), e;
}
var Fa = /*@__PURE__*/ A("$ZodLazy", (e, t) => {
	ki.init(e, t), Qn(e._zod, "innerType", () => t.getter()), Qn(e._zod, "pattern", () => e._zod.innerType._zod.pattern), Qn(e._zod, "propValues", () => e._zod.innerType._zod.propValues), Qn(e._zod, "optin", () => e._zod.innerType._zod.optin), Qn(e._zod, "optout", () => e._zod.innerType._zod.optout), e._zod.parse = (t, n) => e._zod.innerType._zod.run(t, n);
}), Ia = /*@__PURE__*/ A("$ZodCustom", (e, t) => {
	ui.init(e, t), ki.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = (n) => {
		let r = n.value, i = t.fn(r);
		if (i instanceof Promise) return i.then((t) => La(t, n, r, e));
		La(i, n, r, e);
	};
});
function La(e, t, n, r) {
	if (!e) {
		let e = {
			code: "custom",
			input: n,
			inst: r,
			path: [...r._zod.def.path ?? []],
			continue: !r._zod.def.abort
		};
		r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(xr(e));
	}
}
// node_modules/zod/v4/core/registries.js
var Ra = class {
	constructor() {
		this._map = /* @__PURE__ */ new Map(), this._idmap = /* @__PURE__ */ new Map();
	}
	add(e, ...t) {
		let n = t[0];
		if (this._map.set(e, n), n && typeof n == "object" && "id" in n) {
			if (this._idmap.has(n.id)) throw Error(`ID ${n.id} already exists in the registry`);
			this._idmap.set(n.id, e);
		}
		return this;
	}
	clear() {
		return this._map = /* @__PURE__ */ new Map(), this._idmap = /* @__PURE__ */ new Map(), this;
	}
	remove(e) {
		let t = this._map.get(e);
		return t && typeof t == "object" && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
	}
	get(e) {
		let t = e._zod.parent;
		if (t) {
			let n = { ...this.get(t) ?? {} };
			return delete n.id, {
				...n,
				...this._map.get(e)
			};
		}
		return this._map.get(e);
	}
	has(e) {
		return this._map.has(e);
	}
};
function za() {
	return new Ra();
}
var Ba = /*@__PURE__*/ za();
// node_modules/zod/v4/core/api.js
function Va(e, t) {
	return new e({
		type: "string",
		...j(t)
	});
}
function Ha(e, t) {
	return new e({
		type: "string",
		format: "email",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function Ua(e, t) {
	return new e({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function Wa(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function Ga(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v4",
		...j(t)
	});
}
function Ka(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v6",
		...j(t)
	});
}
function qa(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v7",
		...j(t)
	});
}
function Ja(e, t) {
	return new e({
		type: "string",
		format: "url",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function Ya(e, t) {
	return new e({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function Xa(e, t) {
	return new e({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function Za(e, t) {
	return new e({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function Qa(e, t) {
	return new e({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function $a(e, t) {
	return new e({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function eo(e, t) {
	return new e({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function to(e, t) {
	return new e({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function no(e, t) {
	return new e({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function ro(e, t) {
	return new e({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function io(e, t) {
	return new e({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function ao(e, t) {
	return new e({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function oo(e, t) {
	return new e({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function so(e, t) {
	return new e({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function co(e, t) {
	return new e({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function lo(e, t) {
	return new e({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: !1,
		...j(t)
	});
}
function uo(e, t) {
	return new e({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: !1,
		local: !1,
		precision: null,
		...j(t)
	});
}
function fo(e, t) {
	return new e({
		type: "string",
		format: "date",
		check: "string_format",
		...j(t)
	});
}
function po(e, t) {
	return new e({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...j(t)
	});
}
function mo(e, t) {
	return new e({
		type: "string",
		format: "duration",
		check: "string_format",
		...j(t)
	});
}
function ho(e, t) {
	return new e({
		type: "number",
		check: "number_format",
		abort: !1,
		format: "safeint",
		...j(t)
	});
}
function go(e, t) {
	return new e({
		type: "boolean",
		...j(t)
	});
}
function _o(e) {
	return new e({ type: "any" });
}
function vo(e) {
	return new e({ type: "unknown" });
}
function yo(e, t) {
	return new e({
		type: "never",
		...j(t)
	});
}
function P(e, t) {
	return new fi({
		check: "less_than",
		...j(t),
		value: e,
		inclusive: !1
	});
}
function bo(e, t) {
	return new fi({
		check: "less_than",
		...j(t),
		value: e,
		inclusive: !0
	});
}
function xo(e, t) {
	return new pi({
		check: "greater_than",
		...j(t),
		value: e,
		inclusive: !1
	});
}
function So(e, t) {
	return new pi({
		check: "greater_than",
		...j(t),
		value: e,
		inclusive: !0
	});
}
function Co(e, t) {
	return new mi({
		check: "multiple_of",
		...j(t),
		value: e
	});
}
function wo(e, t) {
	return new gi({
		check: "max_length",
		...j(t),
		maximum: e
	});
}
function To(e, t) {
	return new _i({
		check: "min_length",
		...j(t),
		minimum: e
	});
}
function Eo(e, t) {
	return new vi({
		check: "length_equals",
		...j(t),
		length: e
	});
}
function Do(e, t) {
	return new bi({
		check: "string_format",
		format: "regex",
		...j(t),
		pattern: e
	});
}
function Oo(e) {
	return new xi({
		check: "string_format",
		format: "lowercase",
		...j(e)
	});
}
function ko(e) {
	return new Si({
		check: "string_format",
		format: "uppercase",
		...j(e)
	});
}
function Ao(e, t) {
	return new Ci({
		check: "string_format",
		format: "includes",
		...j(t),
		includes: e
	});
}
function jo(e, t) {
	return new wi({
		check: "string_format",
		format: "starts_with",
		...j(t),
		prefix: e
	});
}
function Mo(e, t) {
	return new Ti({
		check: "string_format",
		format: "ends_with",
		...j(t),
		suffix: e
	});
}
function No(e) {
	return new Ei({
		check: "overwrite",
		tx: e
	});
}
function Po(e) {
	return No((t) => t.normalize(e));
}
function Fo() {
	return No((e) => e.trim());
}
function Io() {
	return No((e) => e.toLowerCase());
}
function Lo() {
	return No((e) => e.toUpperCase());
}
function Ro(e, t, n) {
	return new e({
		type: "array",
		element: t,
		...j(n)
	});
}
function zo(e, t, n) {
	let r = j(n);
	return r.abort ??= !0, new e({
		type: "custom",
		check: "custom",
		fn: t,
		...r
	});
}
function Bo(e, t, n) {
	return new e({
		type: "custom",
		check: "custom",
		fn: t,
		...j(n)
	});
}
// node_modules/zod/v4/classic/iso.js
var Vo = /*@__PURE__*/ A("ZodISODateTime", (e, t) => {
	Vi.init(e, t), rs.init(e, t);
});
function Ho(e) {
	return uo(Vo, e);
}
var Uo = /*@__PURE__*/ A("ZodISODate", (e, t) => {
	Hi.init(e, t), rs.init(e, t);
});
function Wo(e) {
	return fo(Uo, e);
}
var Go = /*@__PURE__*/ A("ZodISOTime", (e, t) => {
	Ui.init(e, t), rs.init(e, t);
});
function Ko(e) {
	return po(Go, e);
}
var qo = /*@__PURE__*/ A("ZodISODuration", (e, t) => {
	Wi.init(e, t), rs.init(e, t);
});
function Jo(e) {
	return mo(qo, e);
}
var Yo = /* @__PURE__ */ A("ZodError", (e, t) => {
	Cr.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
		format: { value: (t) => Er(e, t) },
		flatten: { value: (t) => Tr(e, t) },
		addIssue: { value: (t) => e.issues.push(t) },
		addIssues: { value: (t) => e.issues.push(...t) },
		isEmpty: { get() {
			return e.issues.length === 0;
		} }
	});
}, { Parent: Error }), Xo = /* @__PURE__ */ Dr(Yo), Zo = /* @__PURE__ */ Or(Yo), Qo = /* @__PURE__ */ kr(Yo), $o = /* @__PURE__ */ jr(Yo), es = /*@__PURE__*/ A("ZodType", (e, t) => (ki.init(e, t), e.def = t, Object.defineProperty(e, "_def", { value: t }), e.check = (...n) => e.clone({
	...t,
	checks: [...t.checks ?? [], ...n.map((e) => typeof e == "function" ? { _zod: {
		check: e,
		def: { check: "custom" },
		onattach: []
	} } : e)]
}), e.clone = (t, n) => sr(e, t, n), e.brand = () => e, e.register = ((t, n) => (t.add(e, n), e)), e.parse = (t, n) => Xo(e, t, n, { callee: e.parse }), e.safeParse = (t, n) => Qo(e, t, n), e.parseAsync = async (t, n) => Zo(e, t, n, { callee: e.parseAsync }), e.safeParseAsync = async (t, n) => $o(e, t, n), e.spa = e.safeParseAsync, e.refine = (t, n) => e.check(fc(t, n)), e.superRefine = (t) => e.check(pc(t)), e.overwrite = (t) => e.check(No(t)), e.optional = () => qs(e), e.nullable = () => Ys(e), e.nullish = () => qs(Ys(e)), e.nonoptional = (t) => tc(e, t), e.array = () => Ms(e), e.or = (t) => Fs([e, t]), e.and = (t) => zs(e, t), e.transform = (t) => ac(e, Gs(t)), e.default = (t) => Zs(e, t), e.prefault = (t) => $s(e, t), e.catch = (t) => rc(e, t), e.pipe = (t) => ac(e, t), e.readonly = () => sc(e), e.describe = (t) => {
	let n = e.clone();
	return Ba.add(n, { description: t }), n;
}, Object.defineProperty(e, "description", {
	get() {
		return Ba.get(e)?.description;
	},
	configurable: !0
}), e.meta = (...t) => {
	if (t.length === 0) return Ba.get(e);
	let n = e.clone();
	return Ba.add(n, t[0]), n;
}, e.isOptional = () => e.safeParse(void 0).success, e.isNullable = () => e.safeParse(null).success, e)), ts = /*@__PURE__*/ A("_ZodString", (e, t) => {
	Ai.init(e, t), es.init(e, t);
	let n = e._zod.bag;
	e.format = n.format ?? null, e.minLength = n.minimum ?? null, e.maxLength = n.maximum ?? null, e.regex = (...t) => e.check(Do(...t)), e.includes = (...t) => e.check(Ao(...t)), e.startsWith = (...t) => e.check(jo(...t)), e.endsWith = (...t) => e.check(Mo(...t)), e.min = (...t) => e.check(To(...t)), e.max = (...t) => e.check(wo(...t)), e.length = (...t) => e.check(Eo(...t)), e.nonempty = (...t) => e.check(To(1, ...t)), e.lowercase = (t) => e.check(Oo(t)), e.uppercase = (t) => e.check(ko(t)), e.trim = () => e.check(Fo()), e.normalize = (...t) => e.check(Po(...t)), e.toLowerCase = () => e.check(Io()), e.toUpperCase = () => e.check(Lo());
}), ns = /*@__PURE__*/ A("ZodString", (e, t) => {
	Ai.init(e, t), ts.init(e, t), e.email = (t) => e.check(Ha(is, t)), e.url = (t) => e.check(Ja(ss, t)), e.jwt = (t) => e.check(lo(Ss, t)), e.emoji = (t) => e.check(Ya(cs, t)), e.guid = (t) => e.check(Ua(as, t)), e.uuid = (t) => e.check(Wa(os, t)), e.uuidv4 = (t) => e.check(Ga(os, t)), e.uuidv6 = (t) => e.check(Ka(os, t)), e.uuidv7 = (t) => e.check(qa(os, t)), e.nanoid = (t) => e.check(Xa(ls, t)), e.guid = (t) => e.check(Ua(as, t)), e.cuid = (t) => e.check(Za(us, t)), e.cuid2 = (t) => e.check(Qa(ds, t)), e.ulid = (t) => e.check($a(fs, t)), e.base64 = (t) => e.check(oo(ys, t)), e.base64url = (t) => e.check(so(bs, t)), e.xid = (t) => e.check(eo(ps, t)), e.ksuid = (t) => e.check(to(ms, t)), e.ipv4 = (t) => e.check(no(hs, t)), e.ipv6 = (t) => e.check(ro(gs, t)), e.cidrv4 = (t) => e.check(io(_s, t)), e.cidrv6 = (t) => e.check(ao(vs, t)), e.e164 = (t) => e.check(co(xs, t)), e.datetime = (t) => e.check(Ho(t)), e.date = (t) => e.check(Wo(t)), e.time = (t) => e.check(Ko(t)), e.duration = (t) => e.check(Jo(t));
});
function F(e) {
	return Va(ns, e);
}
var rs = /*@__PURE__*/ A("ZodStringFormat", (e, t) => {
	M.init(e, t), ts.init(e, t);
}), is = /*@__PURE__*/ A("ZodEmail", (e, t) => {
	Ni.init(e, t), rs.init(e, t);
}), as = /*@__PURE__*/ A("ZodGUID", (e, t) => {
	ji.init(e, t), rs.init(e, t);
}), os = /*@__PURE__*/ A("ZodUUID", (e, t) => {
	Mi.init(e, t), rs.init(e, t);
}), ss = /*@__PURE__*/ A("ZodURL", (e, t) => {
	Pi.init(e, t), rs.init(e, t);
}), cs = /*@__PURE__*/ A("ZodEmoji", (e, t) => {
	Fi.init(e, t), rs.init(e, t);
}), ls = /*@__PURE__*/ A("ZodNanoID", (e, t) => {
	Ii.init(e, t), rs.init(e, t);
}), us = /*@__PURE__*/ A("ZodCUID", (e, t) => {
	Li.init(e, t), rs.init(e, t);
}), ds = /*@__PURE__*/ A("ZodCUID2", (e, t) => {
	Ri.init(e, t), rs.init(e, t);
}), fs = /*@__PURE__*/ A("ZodULID", (e, t) => {
	zi.init(e, t), rs.init(e, t);
}), ps = /*@__PURE__*/ A("ZodXID", (e, t) => {
	Bi.init(e, t), rs.init(e, t);
}), ms = /*@__PURE__*/ A("ZodKSUID", (e, t) => {
	N.init(e, t), rs.init(e, t);
}), hs = /*@__PURE__*/ A("ZodIPv4", (e, t) => {
	Gi.init(e, t), rs.init(e, t);
}), gs = /*@__PURE__*/ A("ZodIPv6", (e, t) => {
	Ki.init(e, t), rs.init(e, t);
}), _s = /*@__PURE__*/ A("ZodCIDRv4", (e, t) => {
	qi.init(e, t), rs.init(e, t);
}), vs = /*@__PURE__*/ A("ZodCIDRv6", (e, t) => {
	Ji.init(e, t), rs.init(e, t);
}), ys = /*@__PURE__*/ A("ZodBase64", (e, t) => {
	Xi.init(e, t), rs.init(e, t);
}), bs = /*@__PURE__*/ A("ZodBase64URL", (e, t) => {
	Qi.init(e, t), rs.init(e, t);
}), xs = /*@__PURE__*/ A("ZodE164", (e, t) => {
	$i.init(e, t), rs.init(e, t);
}), Ss = /*@__PURE__*/ A("ZodJWT", (e, t) => {
	ta.init(e, t), rs.init(e, t);
}), Cs = /*@__PURE__*/ A("ZodNumber", (e, t) => {
	na.init(e, t), es.init(e, t), e.gt = (t, n) => e.check(xo(t, n)), e.gte = (t, n) => e.check(So(t, n)), e.min = (t, n) => e.check(So(t, n)), e.lt = (t, n) => e.check(P(t, n)), e.lte = (t, n) => e.check(bo(t, n)), e.max = (t, n) => e.check(bo(t, n)), e.int = (t) => e.check(I(t)), e.safe = (t) => e.check(I(t)), e.positive = (t) => e.check(xo(0, t)), e.nonnegative = (t) => e.check(So(0, t)), e.negative = (t) => e.check(P(0, t)), e.nonpositive = (t) => e.check(bo(0, t)), e.multipleOf = (t, n) => e.check(Co(t, n)), e.step = (t, n) => e.check(Co(t, n)), e.finite = () => e;
	let n = e._zod.bag;
	e.minValue = Math.max(n.minimum ?? -Infinity, n.exclusiveMinimum ?? -Infinity) ?? null, e.maxValue = Math.min(n.maximum ?? Infinity, n.exclusiveMaximum ?? Infinity) ?? null, e.isInt = (n.format ?? "").includes("int") || Number.isSafeInteger(n.multipleOf ?? .5), e.isFinite = !0, e.format = n.format ?? null;
}), ws = /*@__PURE__*/ A("ZodNumberFormat", (e, t) => {
	ra.init(e, t), Cs.init(e, t);
});
function I(e) {
	return ho(ws, e);
}
var Ts = /*@__PURE__*/ A("ZodBoolean", (e, t) => {
	ia.init(e, t), es.init(e, t);
});
function L(e) {
	return go(Ts, e);
}
var Es = /*@__PURE__*/ A("ZodAny", (e, t) => {
	aa.init(e, t), es.init(e, t);
});
function R() {
	return _o(Es);
}
var Ds = /*@__PURE__*/ A("ZodUnknown", (e, t) => {
	oa.init(e, t), es.init(e, t);
});
function Os() {
	return vo(Ds);
}
var ks = /*@__PURE__*/ A("ZodNever", (e, t) => {
	sa.init(e, t), es.init(e, t);
});
function As(e) {
	return yo(ks, e);
}
var js = /*@__PURE__*/ A("ZodArray", (e, t) => {
	la.init(e, t), es.init(e, t), e.element = t.element, e.min = (t, n) => e.check(To(t, n)), e.nonempty = (t) => e.check(To(1, t)), e.max = (t, n) => e.check(wo(t, n)), e.length = (t, n) => e.check(Eo(t, n)), e.unwrap = () => e.element;
});
function Ms(e, t) {
	return Ro(js, e, t);
}
var Ns = /*@__PURE__*/ A("ZodObject", (e, t) => {
	fa.init(e, t), es.init(e, t), Qn(e, "shape", () => t.shape), e.keyof = () => Hs(Object.keys(e._zod.def.shape)), e.catchall = (t) => e.clone({
		...e._zod.def,
		catchall: t
	}), e.passthrough = () => e.clone({
		...e._zod.def,
		catchall: Os()
	}), e.loose = () => e.clone({
		...e._zod.def,
		catchall: Os()
	}), e.strict = () => e.clone({
		...e._zod.def,
		catchall: As()
	}), e.strip = () => e.clone({
		...e._zod.def,
		catchall: void 0
	}), e.extend = (t) => fr(e, t), e.merge = (t) => pr(e, t), e.pick = (t) => ur(e, t), e.omit = (t) => dr(e, t), e.partial = (...t) => mr(Ks, e, t[0]), e.required = (...t) => hr(ec, e, t[0]);
});
function z(e, t) {
	return new Ns({
		type: "object",
		get shape() {
			return $n(this, "shape", { ...e }), this.shape;
		},
		catchall: Os(),
		...j(t)
	});
}
var Ps = /*@__PURE__*/ A("ZodUnion", (e, t) => {
	ma.init(e, t), es.init(e, t), e.options = t.options;
});
function Fs(e, t) {
	return new Ps({
		type: "union",
		options: e,
		...j(t)
	});
}
var Is = /*@__PURE__*/ A("ZodDiscriminatedUnion", (e, t) => {
	Ps.init(e, t), ha.init(e, t);
});
function Ls(e, t, n) {
	return new Is({
		type: "union",
		options: t,
		discriminator: e,
		...j(n)
	});
}
var Rs = /*@__PURE__*/ A("ZodIntersection", (e, t) => {
	ga.init(e, t), es.init(e, t);
});
function zs(e, t) {
	return new Rs({
		type: "intersection",
		left: e,
		right: t
	});
}
var Bs = /*@__PURE__*/ A("ZodRecord", (e, t) => {
	ya.init(e, t), es.init(e, t), e.keyType = t.keyType, e.valueType = t.valueType;
}), Vs = /*@__PURE__*/ A("ZodEnum", (e, t) => {
	ba.init(e, t), es.init(e, t), e.enum = t.entries, e.options = Object.values(t.entries);
	let n = new Set(Object.keys(t.entries));
	e.extract = (e, r) => {
		let i = {};
		for (let r of e) if (n.has(r)) i[r] = t.entries[r];
		else throw Error(`Key ${r} not found in enum`);
		return new Vs({
			...t,
			checks: [],
			...j(r),
			entries: i
		});
	}, e.exclude = (e, r) => {
		let i = { ...t.entries };
		for (let t of e) if (n.has(t)) delete i[t];
		else throw Error(`Key ${t} not found in enum`);
		return new Vs({
			...t,
			checks: [],
			...j(r),
			entries: i
		});
	};
});
function Hs(e, t) {
	return new Vs({
		type: "enum",
		entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
		...j(t)
	});
}
var Us = /*@__PURE__*/ A("ZodLiteral", (e, t) => {
	xa.init(e, t), es.init(e, t), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
		if (t.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
		return t.values[0];
	} });
});
function B(e, t) {
	return new Us({
		type: "literal",
		values: Array.isArray(e) ? e : [e],
		...j(t)
	});
}
var Ws = /*@__PURE__*/ A("ZodTransform", (e, t) => {
	Sa.init(e, t), es.init(e, t), e._zod.parse = (n, r) => {
		n.addIssue = (r) => {
			if (typeof r == "string") n.issues.push(xr(r, n.value, t));
			else {
				let t = r;
				t.fatal && (t.continue = !1), t.code ??= "custom", t.input ??= n.value, t.inst ??= e, t.continue ??= !0, n.issues.push(xr(t));
			}
		};
		let i = t.transform(n.value, n);
		return i instanceof Promise ? i.then((e) => (n.value = e, n)) : (n.value = i, n);
	};
});
function Gs(e) {
	return new Ws({
		type: "transform",
		transform: e
	});
}
var Ks = /*@__PURE__*/ A("ZodOptional", (e, t) => {
	Ca.init(e, t), es.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function qs(e) {
	return new Ks({
		type: "optional",
		innerType: e
	});
}
var Js = /*@__PURE__*/ A("ZodNullable", (e, t) => {
	wa.init(e, t), es.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function Ys(e) {
	return new Js({
		type: "nullable",
		innerType: e
	});
}
var Xs = /*@__PURE__*/ A("ZodDefault", (e, t) => {
	Ta.init(e, t), es.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Zs(e, t) {
	return new Xs({
		type: "default",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : t;
		}
	});
}
var Qs = /*@__PURE__*/ A("ZodPrefault", (e, t) => {
	Da.init(e, t), es.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function $s(e, t) {
	return new Qs({
		type: "prefault",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : t;
		}
	});
}
var ec = /*@__PURE__*/ A("ZodNonOptional", (e, t) => {
	Oa.init(e, t), es.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function tc(e, t) {
	return new ec({
		type: "nonoptional",
		innerType: e,
		...j(t)
	});
}
var nc = /*@__PURE__*/ A("ZodCatch", (e, t) => {
	Aa.init(e, t), es.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function rc(e, t) {
	return new nc({
		type: "catch",
		innerType: e,
		catchValue: typeof t == "function" ? t : () => t
	});
}
var ic = /*@__PURE__*/ A("ZodPipe", (e, t) => {
	ja.init(e, t), es.init(e, t), e.in = t.in, e.out = t.out;
});
function ac(e, t) {
	return new ic({
		type: "pipe",
		in: e,
		out: t
	});
}
var oc = /*@__PURE__*/ A("ZodReadonly", (e, t) => {
	Na.init(e, t), es.init(e, t);
});
function sc(e) {
	return new oc({
		type: "readonly",
		innerType: e
	});
}
var cc = /*@__PURE__*/ A("ZodLazy", (e, t) => {
	Fa.init(e, t), es.init(e, t), e.unwrap = () => e._zod.def.getter();
}), lc = /*@__PURE__*/ A("ZodCustom", (e, t) => {
	Ia.init(e, t), es.init(e, t);
});
function uc(e) {
	let t = new ui({ check: "custom" });
	return t._zod.check = e, t;
}
function dc(e, t) {
	return zo(lc, e ?? (() => !0), t);
}
function fc(e, t = {}) {
	return Bo(lc, e, t);
}
function pc(e) {
	let t = uc((n) => (n.addIssue = (e) => {
		if (typeof e == "string") n.issues.push(xr(e, n.value, t._zod.def));
		else {
			let r = e;
			r.fatal && (r.continue = !1), r.code ??= "custom", r.input ??= n.value, r.inst ??= t, r.continue ??= !t._zod.def.abort, n.issues.push(xr(r));
		}
	}, e(n.value, n)));
	return t;
}
// node_modules/@ag-ui/core/dist/schemas.mjs
var mc = Hs(C), V = dc((e) => typeof e == "object" && !!e && !Array.isArray(e)), H = F(), hc = Hs([
	"developer",
	"system",
	"assistant",
	"user"
]), gc = z({
	type: B(C.TEXT_MESSAGE_START),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	messageId: F(),
	role: hc.optional(),
	name: F().optional()
}), _c = z({
	type: B(C.TEXT_MESSAGE_CONTENT),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	messageId: F(),
	delta: F()
}), vc = z({
	type: B(C.TEXT_MESSAGE_END),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	messageId: F()
}), yc = z({
	type: B(C.TEXT_MESSAGE_CHUNK),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	messageId: F().optional(),
	role: hc.optional(),
	delta: F().optional(),
	name: F().optional()
}), bc = z({
	type: B(C.TOOL_CALL_START),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	toolCallId: F(),
	toolCallName: F(),
	parentMessageId: F().optional()
}), xc = z({
	type: B(C.TOOL_CALL_ARGS),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	toolCallId: F(),
	delta: F()
}), Sc = z({
	type: B(C.TOOL_CALL_END),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	toolCallId: F()
}), Cc = z({
	type: B(C.TOOL_CALL_CHUNK),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	toolCallId: F().optional(),
	toolCallName: F().optional(),
	parentMessageId: F().optional(),
	delta: F().optional()
}), wc = z({
	type: B("text"),
	id: F().optional(),
	text: F(),
	metadata: R().refine((e) => e !== null).optional()
}), Tc = Ls("type", [
	z({
		type: B("data"),
		value: F(),
		mimeType: F()
	}),
	z({
		type: B("url"),
		value: F(),
		mimeType: F().optional()
	}),
	z({
		type: B("file"),
		value: F(),
		provider: F().optional(),
		mimeType: F().optional()
	})
]), Ec = Ls("type", [
	wc,
	z({
		type: B("image"),
		id: F().optional(),
		source: Tc,
		metadata: R().refine((e) => e !== null).optional()
	}),
	z({
		type: B("audio"),
		id: F().optional(),
		source: Tc,
		metadata: R().refine((e) => e !== null).optional()
	}),
	z({
		type: B("video"),
		id: F().optional(),
		source: Tc,
		metadata: R().refine((e) => e !== null).optional()
	}),
	z({
		type: B("document"),
		id: F().optional(),
		source: Tc,
		metadata: R().refine((e) => e !== null).optional()
	})
]), Dc = z({
	type: B(C.TOOL_CALL_RESULT),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	messageId: F(),
	toolCallId: F(),
	content: Fs([F(), Ms(Ec)]),
	role: B("tool").optional()
}), Oc = R(), kc = z({
	type: B(C.STATE_SNAPSHOT),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	snapshot: Oc.refine((e) => e !== void 0)
}), Ac = F().regex(/* @__PURE__ */ RegExp("^(/([^/~]|~[01])*)*$")), jc = Ms(Ls("op", [
	z({
		op: B("add"),
		path: Ac,
		value: R().refine((e) => e !== void 0)
	}).meta({ specOpen: !0 }),
	z({
		op: B("remove"),
		path: Ac
	}).meta({ specOpen: !0 }),
	z({
		op: B("replace"),
		path: Ac,
		value: R().refine((e) => e !== void 0)
	}).meta({ specOpen: !0 }),
	z({
		op: B("move"),
		from: Ac,
		path: Ac
	}).meta({ specOpen: !0 }),
	z({
		op: B("copy"),
		from: Ac,
		path: Ac
	}).meta({ specOpen: !0 }),
	z({
		op: B("test"),
		path: Ac,
		value: R().refine((e) => e !== void 0)
	}).meta({ specOpen: !0 })
])), Mc = z({
	type: B(C.STATE_DELTA),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	delta: jc
}), Nc = z({
	subagentRunId: H.optional(),
	id: F(),
	role: B("developer"),
	name: F().optional(),
	encryptedValue: F().optional(),
	metadata: V.optional(),
	content: F()
}), Pc = z({
	subagentRunId: H.optional(),
	id: F(),
	role: B("system"),
	name: F().optional(),
	encryptedValue: F().optional(),
	metadata: V.optional(),
	content: F()
}), Fc = z({
	name: F(),
	arguments: F()
}), Ic = z({
	id: F(),
	type: B("function"),
	function: Fc,
	encryptedValue: F().optional(),
	metadata: V.optional()
}), Lc = Ls("role", [
	Nc,
	Pc,
	z({
		subagentRunId: H.optional(),
		id: F(),
		role: B("assistant"),
		name: F().optional(),
		encryptedValue: F().optional(),
		metadata: V.optional(),
		content: F().optional(),
		toolCalls: Ms(Ic).optional()
	}),
	z({
		subagentRunId: H.optional(),
		id: F(),
		role: B("user"),
		name: F().optional(),
		encryptedValue: F().optional(),
		metadata: V.optional(),
		content: Fs([F(), Ms(Ec)])
	}),
	z({
		subagentRunId: H.optional(),
		id: F(),
		role: B("tool"),
		content: Fs([F(), Ms(Ec)]),
		toolCallId: F(),
		error: F().optional(),
		encryptedValue: F().optional(),
		metadata: V.optional()
	}),
	z({
		subagentRunId: H.optional(),
		id: F(),
		role: B("activity"),
		activityType: F(),
		content: dc((e) => typeof e == "object" && !!e && !Array.isArray(e)),
		metadata: V.optional()
	}),
	z({
		subagentRunId: H.optional(),
		id: F(),
		role: B("reasoning"),
		content: F(),
		encryptedValue: F().optional(),
		metadata: V.optional()
	})
]), Rc = z({
	type: B(C.MESSAGES_SNAPSHOT),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	messages: Ms(Lc)
}), zc = z({
	type: B(C.ACTIVITY_SNAPSHOT),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	messageId: F(),
	activityType: F(),
	content: dc((e) => typeof e == "object" && !!e && !Array.isArray(e)),
	replace: L().optional()
}), Bc = z({
	type: B(C.ACTIVITY_DELTA),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	messageId: F(),
	activityType: F(),
	patch: jc
}), Vc = z({
	type: B(C.RAW),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	event: R().refine((e) => e !== void 0),
	source: F().optional()
}), Hc = z({
	type: B(C.CUSTOM),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	name: F(),
	value: R().refine((e) => e !== void 0)
}), Uc = z({
	name: F(),
	description: F(),
	parameters: R().refine((e) => e !== null).optional(),
	metadata: V.optional()
}), Wc = z({
	description: F(),
	value: F()
}), Gc = z({
	interruptId: F(),
	status: Hs(["resolved", "cancelled"]),
	payload: R().refine((e) => e !== null).optional(),
	metadata: V.optional()
}), Kc = z({
	threadId: F(),
	runId: F(),
	protocolVersion: F().optional(),
	parentRunId: F().optional(),
	state: Oc.refine((e) => e !== null).nullable().transform((e) => e ?? void 0).optional(),
	messages: Ms(Lc),
	tools: Ms(Uc).default(() => []),
	context: Ms(Wc).default(() => []),
	forwardedProps: R().refine((e) => e !== null).optional(),
	resume: Ms(Gc).optional()
}), qc = z({
	type: B(C.RUN_STARTED),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	threadId: F(),
	runId: F(),
	protocolVersion: F().optional(),
	parentRunId: F().optional(),
	input: Kc.optional()
}), Jc = z({
	type: B("success"),
	pendingToolCallIds: Ms(F()).optional()
}), Yc = z({
	subagentRunId: H.optional(),
	id: F(),
	reason: F(),
	message: F().optional(),
	toolCallId: F().optional(),
	responseSchema: dc((e) => typeof e == "object" && !!e && !Array.isArray(e)).optional(),
	expiresAt: F().optional(),
	metadata: V.optional()
}), Xc = Ls("type", [
	Jc,
	z({
		type: B("interrupt"),
		interrupts: Ms(Yc).min(1)
	}),
	z({ type: B("cancelled") })
]), Zc = z({
	provider: F().optional(),
	model: F().optional(),
	inputTokens: I().min(0).max(9007199254740991).optional(),
	outputTokens: I().min(0).max(9007199254740991).optional(),
	totalTokens: I().min(0).max(9007199254740991).optional(),
	reasoningTokens: I().min(0).max(9007199254740991).optional(),
	cachedInputTokens: I().min(0).max(9007199254740991).optional(),
	cacheWriteInputTokens: I().min(0).max(9007199254740991).optional()
}), Qc = z({
	type: B(C.RUN_FINISHED),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	threadId: F(),
	runId: F(),
	result: R().refine((e) => e !== null).optional(),
	outcome: Xc.optional(),
	usage: Ms(Zc).optional()
}), $c = z({
	type: B(C.RUN_ERROR),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	message: F(),
	code: F().optional(),
	usage: Ms(Zc).optional()
}), el = z({
	type: B(C.STEP_STARTED),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	stepName: F()
}), tl = z({
	type: B(C.STEP_FINISHED),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	stepName: F()
}), nl = z({
	type: B(C.REASONING_START),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	messageId: F()
}), rl = z({
	type: B(C.REASONING_MESSAGE_START),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	messageId: F(),
	role: B("reasoning")
}), il = z({
	type: B(C.REASONING_MESSAGE_CONTENT),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	messageId: F(),
	delta: F()
}), al = z({
	type: B(C.REASONING_MESSAGE_END),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	messageId: F()
}), ol = z({
	type: B(C.REASONING_MESSAGE_CHUNK),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	messageId: F().optional(),
	delta: F().optional()
}), sl = z({
	type: B(C.REASONING_END),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	messageId: F()
}), cl = Hs(["tool-call", "message"]), ll = z({
	type: B(C.REASONING_ENCRYPTED_VALUE),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H.optional(),
	subtype: cl,
	entityId: F(),
	encryptedValue: F()
}), ul = z({
	type: B(C.SUBAGENT_STARTED),
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional(),
	subagentRunId: H,
	name: F(),
	description: F().optional(),
	parentSubagentRunId: H.optional(),
	parentToolCallId: F().optional(),
	parentMessageId: F().optional()
}), dl = Ls("type", [z({ type: B("success") }), z({
	type: B("suspended"),
	interruptIds: Ms(F()).optional()
})]), fl = Ls("type", [
	gc,
	_c,
	vc,
	yc,
	bc,
	xc,
	Sc,
	Cc,
	Dc,
	kc,
	Mc,
	Rc,
	zc,
	Bc,
	Vc,
	Hc,
	qc,
	Qc,
	$c,
	el,
	tl,
	nl,
	rl,
	il,
	al,
	ol,
	sl,
	ll,
	ul,
	z({
		type: B(C.SUBAGENT_FINISHED),
		timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
		rawEvent: R().refine((e) => e !== null).optional(),
		metadata: V.optional(),
		subagentRunId: H,
		result: R().refine((e) => e !== null).optional(),
		outcome: dl.optional()
	}),
	z({
		type: B(C.SUBAGENT_ERROR),
		timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
		rawEvent: R().refine((e) => e !== null).optional(),
		metadata: V.optional(),
		subagentRunId: H,
		message: F(),
		code: F().optional()
	})
]);
Hs([
	"developer",
	"system",
	"assistant",
	"user",
	"tool",
	"activity",
	"reasoning"
]);
var pl = z({
	name: F(),
	description: F().optional()
}), ml = z({
	name: F().optional(),
	type: F().optional(),
	description: F().optional(),
	version: F().optional(),
	provider: F().optional(),
	documentationUrl: F().optional(),
	metadata: V.optional()
}), hl = z({
	streaming: L().optional(),
	websocket: L().optional(),
	httpBinary: L().optional(),
	pushNotifications: L().optional(),
	resumable: L().optional()
}), gl = z({
	supported: L().optional(),
	items: Ms(Uc).optional(),
	parallelCalls: L().optional(),
	clientProvided: L().optional()
}), _l = z({
	structuredOutput: L().optional(),
	supportedMimeTypes: Ms(F()).optional()
}), vl = z({
	snapshots: L().optional(),
	deltas: L().optional(),
	memory: L().optional(),
	persistentState: L().optional()
}), yl = z({
	supported: L().optional(),
	delegation: L().optional(),
	handoffs: L().optional(),
	subagents: Ms(pl).optional()
}), bl = z({
	supported: L().optional(),
	streaming: L().optional(),
	encrypted: L().optional()
}), xl = z({
	image: L().optional(),
	audio: L().optional(),
	video: L().optional(),
	pdf: L().optional(),
	file: L().optional()
}), Sl = z({
	image: L().optional(),
	audio: L().optional()
}), Cl = z({
	input: xl.optional(),
	output: Sl.optional()
}), wl = z({
	codeExecution: L().optional(),
	sandboxed: L().optional(),
	maxIterations: I().min(0).max(9007199254740991).optional(),
	maxExecutionTime: I().min(0).max(9007199254740991).optional()
}), Tl = z({
	supported: L().optional(),
	approvals: L().optional(),
	interventions: L().optional(),
	feedback: L().optional(),
	interrupts: L().optional(),
	approveWithEdits: L().optional()
});
z({
	identity: ml.optional(),
	transport: hl.optional(),
	tools: gl.optional(),
	output: _l.optional(),
	state: vl.optional(),
	multiAgent: yl.optional(),
	reasoning: bl.optional(),
	multimodal: Cl.optional(),
	execution: wl.optional(),
	humanInTheLoop: Tl.optional(),
	custom: dc((e) => typeof e == "object" && !!e && !Array.isArray(e)).optional()
}), z({ subagentRunId: H.optional() }), z({
	type: mc,
	timestamp: I().min(-9007199254740991).max(9007199254740991).optional(),
	rawEvent: R().refine((e) => e !== null).optional(),
	metadata: V.optional()
}), z({
	subagentRunId: H.optional(),
	id: F(),
	role: F(),
	name: F().optional(),
	encryptedValue: F().optional(),
	metadata: V.optional()
}), V.optional();
// node_modules/@bufbuild/protobuf/dist/esm/wire/varint.js
function El() {
	let e = this.buf, t = this.pos, n = 0, r = 0;
	for (let i = 0; i < 28; i += 7) {
		let a = e[t++];
		if (n |= (a & 127) << i, !(a & 128)) {
			this.pos = t, this.assertBounds(), this.varint64Lo = n, this.varint64Hi = r;
			return;
		}
	}
	let i = e[t++];
	if (n |= (i & 15) << 28, r = (i & 112) >> 4, !(i & 128)) this.pos = t, this.assertBounds(), this.varint64Lo = n, this.varint64Hi = r;
	else {
		for (let i = 3; i <= 31; i += 7) {
			let a = e[t++];
			if (r |= (a & 127) << i, !(a & 128)) {
				this.pos = t, this.assertBounds(), this.varint64Lo = n, this.varint64Hi = r;
				return;
			}
		}
		throw Error("invalid varint");
	}
}
var Dl = 4294967296;
function Ol(e) {
	let t = e[0] === "-";
	t && (e = e.slice(1));
	let n = 1e6, r = 0, i = 0;
	function a(t, a) {
		let o = Number(e.slice(t, a));
		i *= n, r = r * n + o, r >= Dl && (i += r / Dl | 0, r %= Dl);
	}
	return a(-24, -18), a(-18, -12), a(-12, -6), a(-6), t ? Nl(r, i) : Ml(r, i);
}
function kl(e, t) {
	let n = Ml(e, t), r = n.hi & 2147483648;
	r && (n = Nl(n.lo, n.hi));
	let i = Al(n.lo, n.hi);
	return r ? "-" + i : i;
}
function Al(e, t) {
	if ({lo: e, hi: t} = jl(e, t), t <= 2097151) return String(Dl * t + e);
	let n = e & 16777215, r = (e >>> 24 | t << 8) & 16777215, i = t >> 16 & 65535, a = n + r * 6777216 + i * 6710656, o = r + i * 8147497, s = i * 2, c = 1e7;
	return a >= c && (o += Math.floor(a / c), a %= c), o >= c && (s += Math.floor(o / c), o %= c), s.toString() + Pl(o) + Pl(a);
}
function jl(e, t) {
	return {
		lo: e >>> 0,
		hi: t >>> 0
	};
}
function Ml(e, t) {
	return {
		lo: e | 0,
		hi: t | 0
	};
}
function Nl(e, t) {
	return t = ~t, e ? e = ~e + 1 : t += 1, Ml(e, t);
}
var Pl = (e) => {
	let t = String(e);
	return "0000000".slice(t.length) + t;
};
function Fl() {
	let e = this.buf[this.pos++];
	if (!(e & 128)) return this.assertBounds(), e;
	let t = e & 127;
	if (e = this.buf[this.pos++], t |= (e & 127) << 7, !(e & 128) || (e = this.buf[this.pos++], t |= (e & 127) << 14, !(e & 128)) || (e = this.buf[this.pos++], t |= (e & 127) << 21, !(e & 128))) return this.assertBounds(), t;
	e = this.buf[this.pos++], t |= (e & 15) << 28;
	for (let t = 5; e & 128 && t < 10; t++) e = this.buf[this.pos++];
	if (e & 128) throw Error("invalid varint");
	return this.assertBounds(), t >>> 0;
}
// node_modules/@bufbuild/protobuf/dist/esm/proto-int64.js
var Il = /*@__PURE__*/ Ll();
function Ll() {
	let e = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
	if (typeof BigInt == "function" && typeof e.getBigInt64 == "function" && typeof e.getBigUint64 == "function" && typeof e.setBigInt64 == "function" && typeof e.setBigUint64 == "function" && (globalThis.Deno || globalThis.Bun || typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
		let t = BigInt("-9223372036854775808"), n = BigInt("9223372036854775807"), r = BigInt("0"), i = BigInt("18446744073709551615");
		return {
			zero: BigInt(0),
			supported: !0,
			parse(e) {
				let r = typeof e == "bigint" ? e : BigInt(e);
				if (r > n || r < t) throw Error(`invalid int64: ${e}`);
				return r;
			},
			uParse(e) {
				let t = typeof e == "bigint" ? e : BigInt(e);
				if (t > i || t < r) throw Error(`invalid uint64: ${e}`);
				return t;
			},
			enc(t) {
				return e.setBigInt64(0, this.parse(t), !0), {
					lo: e.getInt32(0, !0),
					hi: e.getInt32(4, !0)
				};
			},
			uEnc(t) {
				return e.setBigInt64(0, this.uParse(t), !0), {
					lo: e.getInt32(0, !0),
					hi: e.getInt32(4, !0)
				};
			},
			dec(t, n) {
				return e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigInt64(0, !0);
			},
			uDec(t, n) {
				return e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigUint64(0, !0);
			}
		};
	}
	return {
		zero: "0",
		supported: !1,
		parse(e) {
			return typeof e != "string" && (e = e.toString()), Rl(e), e;
		},
		uParse(e) {
			return typeof e != "string" && (e = e.toString()), zl(e), e;
		},
		enc(e) {
			return typeof e != "string" && (e = e.toString()), Rl(e), Ol(e);
		},
		uEnc(e) {
			return typeof e != "string" && (e = e.toString()), zl(e), Ol(e);
		},
		dec(e, t) {
			return kl(e, t);
		},
		uDec(e, t) {
			return Al(e, t);
		}
	};
}
function Rl(e) {
	if (!/^-?[0-9]+$/.test(e)) throw Error("invalid int64: " + e);
}
function zl(e) {
	if (!/^[0-9]+$/.test(e)) throw Error("invalid uint64: " + e);
}
// node_modules/@bufbuild/protobuf/dist/esm/wire/text-encoding.js
var Bl;
function Vl(e) {
	Bl = Object.assign(Object.assign({}, e), { encodeUtf8Into: e.encodeUtf8Into ?? Hl(e.encodeUtf8.bind(e)) });
}
function U() {
	if (!Bl) {
		let e = globalThis;
		if (!e.TextEncoder || !e.TextDecoder) throw Error("encoding API missing: install TextEncoder and TextDecoder on globalThis");
		let t = new e.TextEncoder(), n = new e.TextDecoder("utf-8", { ignoreBOM: !0 }), r, i = {
			encodeUtf8(e) {
				return t.encode(e);
			},
			decodeUtf8(t, i) {
				return i ? (r ||= new e.TextDecoder("utf-8", {
					fatal: !0,
					ignoreBOM: !0
				}), r.decode(t)) : n.decode(t);
			},
			checkUtf8(e) {
				try {
					return !0;
				} catch {
					return !1;
				}
			}
		};
		t.encodeInto && (i.encodeUtf8Into = t.encodeInto.bind(t));
		let a = String.prototype.isWellFormed;
		a && (i.checkUtf8 = (e) => a.call(e)), Vl(i);
	}
	return Bl;
}
function Hl(e) {
	return (t, n) => {
		let r = e(t);
		return n.set(r), { written: r.byteLength };
	};
}
// node_modules/@bufbuild/protobuf/dist/esm/wire/binary-encoding.js
var W;
(function(e) {
	e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
})(W ||= {});
var G = class {
	constructor(e) {
		this.stackPos = [], this.encodeUtf8Into = e ? Hl(e) : U().encodeUtf8Into, this.buffer = Gl, this.viewCache = Kl, this.pos = 0;
	}
	ensureCapacity(e) {
		let t = this.pos + e;
		if (t > this.buffer.length) {
			let e = this.buffer.length || Ul;
			for (; e < t;) e *= 2;
			let n = new Uint8Array(e);
			this.pos > 0 && n.set(this.buffer), this.buffer = n;
		}
	}
	view() {
		let e = this.buffer, t = this.viewCache;
		if (t.byteLength === e.byteLength) return t;
		let n = new DataView(e.buffer);
		return this.viewCache = n, n;
	}
	finish() {
		let e = this.buffer.slice(0, this.pos);
		return this.pos = 0, this.stackPos = [], e;
	}
	fork() {
		return this.stackPos.push(this.pos), this.ensureCapacity(Wl), this.buffer[this.pos++] = 0, this;
	}
	join() {
		let e = this.stackPos.pop();
		if (e === void 0) throw Error("invalid state, fork stack empty");
		let t = this.pos - e - Wl, n = Jl(t);
		return n > Wl && (this.ensureCapacity(n - Wl), this.buffer.copyWithin(e + n, e + Wl, this.pos)), this.pos = e, this.uint32(t), this.pos += t, this;
	}
	tag(e, t) {
		return this.uint32((e << 3 | t) >>> 0);
	}
	raw(e) {
		return this.ensureCapacity(e.length), this.buffer.set(e, this.pos), this.pos += e.length, this;
	}
	uint32(e) {
		if (Xl(e), this.ensureCapacity(5), e < 128) return this.buffer[this.pos++] = e, this;
		for (; e > 127;) this.buffer[this.pos++] = e & 127 | 128, e >>>= 7;
		return this.buffer[this.pos++] = e, this;
	}
	int32(e) {
		if (Yl(e), e >= 0) return this.uint32(e);
		this.ensureCapacity(10);
		for (let t = 0; t < 9; t++) this.buffer[this.pos++] = e & 127 | 128, e >>= 7;
		return this.buffer[this.pos++] = 1, this;
	}
	bool(e) {
		return this.ensureCapacity(1), this.buffer[this.pos++] = +!!e, this;
	}
	bytes(e) {
		return this.uint32(e.byteLength), this.raw(e);
	}
	string(e) {
		typeof e != "string" && (e = String(e));
		let t = e.length;
		if (t <= ql) {
			this.ensureCapacity(t + 1);
			let n = this.buffer, r = this.pos;
			n[r++] = t;
			let i = 0;
			for (; i < t; i++) {
				let t = e.charCodeAt(i);
				if (t > 127) break;
				n[r++] = t;
			}
			if (i == t) return this.pos = r, this;
		}
		this.ensureCapacity(t * 3 + 5);
		let n = Jl(t), r = this.buffer, i = this.pos, { written: a } = this.encodeUtf8Into(e, r.subarray(i + n)), o = Jl(a);
		return o != n && r.copyWithin(i + o, i + n, i + n + a), this.uint32(a), this.pos += a, this;
	}
	float(e) {
		return Zl(e), this.ensureCapacity(4), this.view().setFloat32(this.pos, e, !0), this.pos += 4, this;
	}
	double(e) {
		return this.ensureCapacity(8), this.view().setFloat64(this.pos, e, !0), this.pos += 8, this;
	}
	fixed32(e) {
		return Xl(e), this.ensureCapacity(4), this.view().setUint32(this.pos, e, !0), this.pos += 4, this;
	}
	sfixed32(e) {
		return Yl(e), this.ensureCapacity(4), this.view().setInt32(this.pos, e, !0), this.pos += 4, this;
	}
	sint32(e) {
		return Yl(e), this.uint32((e << 1 ^ e >> 31) >>> 0);
	}
	sfixed64(e) {
		let t = Il.enc(e);
		this.ensureCapacity(8);
		let n = this.view();
		return n.setInt32(this.pos, t.lo, !0), n.setInt32(this.pos + 4, t.hi, !0), this.pos += 8, this;
	}
	fixed64(e) {
		let t = Il.uEnc(e);
		this.ensureCapacity(8);
		let n = this.view();
		return n.setInt32(this.pos, t.lo, !0), n.setInt32(this.pos + 4, t.hi, !0), this.pos += 8, this;
	}
	int64(e) {
		let t = Il.enc(e);
		return this.writeVarint64(t.lo, t.hi);
	}
	sint64(e) {
		let t = Il.enc(e), n = t.hi >> 31, r = t.lo << 1 ^ n, i = (t.hi << 1 | t.lo >>> 31) ^ n;
		return this.writeVarint64(r, i);
	}
	uint64(e) {
		let t = Il.uEnc(e);
		return this.writeVarint64(t.lo, t.hi);
	}
	writeVarint64(e, t) {
		this.ensureCapacity(10);
		let n = this.buffer, r = this.pos;
		for (let i = 0; i < 28; i += 7) {
			let a = e >>> i, o = !(!(a >>> 7) && t == 0);
			if (n[r++] = (o ? a | 128 : a) & 255, !o) return this.pos = r, this;
		}
		let i = e >>> 28 & 15 | (t & 7) << 4, a = !!(t >> 3);
		if (n[r++] = (a ? i | 128 : i) & 255, !a) return this.pos = r, this;
		for (let e = 3; e < 31; e += 7) {
			let i = t >>> e, a = !!(i >>> 7);
			if (n[r++] = (a ? i | 128 : i) & 255, !a) return this.pos = r, this;
		}
		return n[r++] = t >>> 31 & 1, this.pos = r, this;
	}
}, Ul = 128, Wl = 1, Gl = /* @__PURE__ */ new Uint8Array(), Kl = new DataView(Gl.buffer), ql = 32;
function Jl(e) {
	return e < 128 ? 1 : e < 16384 ? 2 : e < 2097152 ? 3 : e < 268435456 ? 4 : 5;
}
var K = class {
	constructor(e, t = U().decodeUtf8) {
		this.decodeUtf8 = t, this.varint64Lo = 0, this.varint64Hi = 0, this.varint64 = El, this.uint32 = Fl, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength);
	}
	tag() {
		let e = this.pos, t = this.uint32(), n = this.pos - e;
		if (n > 5 || n == 5 && this.buf[this.pos - 1] > 15) throw Error("illegal tag: varint overflows uint32");
		let r = t >>> 3, i = t & 7;
		if (r <= 0 || i > 5) throw Error("illegal tag: field no " + r + " wire type " + i);
		return [r, i];
	}
	skip(e, t, n = 100) {
		let r = this.pos;
		switch (e) {
			case W.Varint:
				for (; this.buf[this.pos++] & 128;);
				break;
			case W.Bit64: this.pos += 4;
			case W.Bit32:
				this.pos += 4;
				break;
			case W.LengthDelimited:
				let r = this.uint32();
				this.pos += r;
				break;
			case W.StartGroup:
				if (n <= 0) throw Error("maximum recursion depth reached");
				for (;;) {
					let [e, r] = this.tag();
					if (r === W.EndGroup) {
						if (t !== void 0 && e !== t) throw Error("invalid end group tag");
						break;
					}
					this.skip(r, e, n - 1);
				}
				break;
			default: throw Error("cant skip wire type " + e);
		}
		return this.assertBounds(), this.buf.subarray(r, this.pos);
	}
	assertBounds() {
		if (this.pos > this.len) throw RangeError("premature EOF");
	}
	int32() {
		return this.uint32() | 0;
	}
	sint32() {
		let e = this.uint32();
		return e >>> 1 ^ -(e & 1);
	}
	int64() {
		return this.varint64(), Il.dec(this.varint64Lo, this.varint64Hi);
	}
	uint64() {
		return this.varint64(), Il.uDec(this.varint64Lo, this.varint64Hi);
	}
	sint64() {
		this.varint64();
		let e = this.varint64Lo, t = this.varint64Hi, n = -(e & 1);
		return e = (e >>> 1 | (t & 1) << 31) ^ n, t = t >>> 1 ^ n, Il.dec(e, t);
	}
	bool() {
		let e = this.buf[this.pos];
		return e < 128 ? (this.pos++, e !== 0) : (this.varint64(), this.varint64Lo !== 0 || this.varint64Hi !== 0);
	}
	fixed32() {
		return this.view.getUint32((this.pos += 4) - 4, !0);
	}
	sfixed32() {
		return this.view.getInt32((this.pos += 4) - 4, !0);
	}
	fixed64() {
		return Il.uDec(this.sfixed32(), this.sfixed32());
	}
	sfixed64() {
		return Il.dec(this.sfixed32(), this.sfixed32());
	}
	float() {
		return this.view.getFloat32((this.pos += 4) - 4, !0);
	}
	double() {
		return this.view.getFloat64((this.pos += 8) - 8, !0);
	}
	bytes() {
		let e = this.uint32(), t = this.pos;
		return this.pos += e, this.assertBounds(), this.buf.subarray(t, t + e);
	}
	string(e) {
		let t = this.uint32(), n = this.pos;
		this.pos += t, this.assertBounds();
		let r = this.buf;
		if (t <= ql) {
			let i = Array(t);
			for (let a = 0; a < t; a++) {
				let t = r[n + a];
				if (t > 127) return this.decodeUtf8(r.subarray(n, this.pos), e);
				i[a] = t;
			}
			return String.fromCharCode.apply(String, i);
		}
		return this.decodeUtf8(r.subarray(n, this.pos), e);
	}
};
function Yl(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid int32: " + typeof e);
	if (!Number.isInteger(e) || e > 2147483647 || e < -2147483648) throw Error("invalid int32: " + e);
}
function Xl(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid uint32: " + typeof e);
	if (!Number.isInteger(e) || e > 4294967295 || e < 0) throw Error("invalid uint32: " + e);
}
function Zl(e) {
	if (typeof e == "string") {
		let t = e;
		if (e = Number(e), Number.isNaN(e) && t !== "NaN") throw Error("invalid float32: " + t);
	} else if (typeof e != "number") throw Error("invalid float32: " + typeof e);
	if (!Number.isFinite(Math.fround(e)) && Number.isFinite(e)) throw Error("invalid float32: " + e);
}
// node_modules/@ag-ui/proto/dist/index.mjs
var Ql = /* @__PURE__ */ function(e) {
	return e[e.NULL_VALUE = 0] = "NULL_VALUE", e[e.UNRECOGNIZED = -1] = "UNRECOGNIZED", e;
}({});
function $l() {
	return { fields: {} };
}
var q = {
	encode(e, t = new G()) {
		return Object.entries(e.fields).forEach(([e, n]) => {
			n !== void 0 && tu.encode({
				key: e,
				value: n
			}, t.uint32(10).fork()).join();
		}), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = $l();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1: {
					if (e !== 10) break;
					let t = tu.decode(n, n.uint32());
					t.value !== void 0 && (i.fields[t.key] = t.value);
					continue;
				}
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return q.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = $l();
		return t.fields = Object.entries(e.fields ?? {}).reduce((e, [t, n]) => (n !== void 0 && (e[t] = n), e), {}), t;
	},
	wrap(e) {
		let t = $l();
		if (e !== void 0) for (let n of Object.keys(e)) t.fields[n] = e[n];
		return t;
	},
	unwrap(e) {
		let t = {};
		if (e.fields) for (let n of Object.keys(e.fields)) t[n] = e.fields[n];
		return t;
	}
};
function eu() {
	return {
		key: "",
		value: void 0
	};
}
var tu = {
	encode(e, t = new G()) {
		return e.key !== "" && t.uint32(10).string(e.key), e.value !== void 0 && J.encode(J.wrap(e.value), t.uint32(18).fork()).join(), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = eu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.key = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.value = J.unwrap(J.decode(n, n.uint32()));
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return tu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = eu();
		return t.key = e.key ?? "", t.value = e.value ?? void 0, t;
	}
};
function nu() {
	return {
		nullValue: void 0,
		numberValue: void 0,
		stringValue: void 0,
		boolValue: void 0,
		structValue: void 0,
		listValue: void 0
	};
}
var J = {
	encode(e, t = new G()) {
		return e.nullValue !== void 0 && t.uint32(8).int32(e.nullValue), e.numberValue !== void 0 && t.uint32(17).double(e.numberValue), e.stringValue !== void 0 && t.uint32(26).string(e.stringValue), e.boolValue !== void 0 && t.uint32(32).bool(e.boolValue), e.structValue !== void 0 && q.encode(q.wrap(e.structValue), t.uint32(42).fork()).join(), e.listValue !== void 0 && iu.encode(iu.wrap(e.listValue), t.uint32(50).fork()).join(), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = nu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 8) break;
					i.nullValue = n.int32();
					continue;
				case 2:
					if (e !== 17) break;
					i.numberValue = n.double();
					continue;
				case 3:
					if (e !== 26) break;
					i.stringValue = n.string();
					continue;
				case 4:
					if (e !== 32) break;
					i.boolValue = n.bool();
					continue;
				case 5:
					if (e !== 42) break;
					i.structValue = q.unwrap(q.decode(n, n.uint32()));
					continue;
				case 6:
					if (e !== 50) break;
					i.listValue = iu.unwrap(iu.decode(n, n.uint32()));
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return J.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = nu();
		return t.nullValue = e.nullValue ?? void 0, t.numberValue = e.numberValue ?? void 0, t.stringValue = e.stringValue ?? void 0, t.boolValue = e.boolValue ?? void 0, t.structValue = e.structValue ?? void 0, t.listValue = e.listValue ?? void 0, t;
	},
	wrap(e) {
		let t = nu();
		if (e === null) t.nullValue = Ql.NULL_VALUE;
		else if (typeof e == "boolean") t.boolValue = e;
		else if (typeof e == "number") t.numberValue = e;
		else if (typeof e == "string") t.stringValue = e;
		else if (globalThis.Array.isArray(e)) t.listValue = e;
		else if (typeof e == "object") t.structValue = e;
		else if (e !== void 0) throw new globalThis.Error("Unsupported any value type: " + typeof e);
		return t;
	},
	unwrap(e) {
		if (e.stringValue !== void 0) return e.stringValue;
		if (e?.numberValue !== void 0) return e.numberValue;
		if (e?.boolValue !== void 0) return e.boolValue;
		if (e?.structValue !== void 0) return e.structValue;
		if (e?.listValue !== void 0) return e.listValue;
		if (e?.nullValue !== void 0) return null;
	}
};
function ru() {
	return { values: [] };
}
var iu = {
	encode(e, t = new G()) {
		for (let n of e.values) J.encode(J.wrap(n), t.uint32(10).fork()).join();
		return t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = ru();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.values.push(J.unwrap(J.decode(n, n.uint32())));
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return iu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = ru();
		return t.values = e.values?.map((e) => e) || [], t;
	},
	wrap(e) {
		let t = ru();
		return t.values = e ?? [], t;
	},
	unwrap(e) {
		return e?.hasOwnProperty("values") && globalThis.Array.isArray(e.values) ? e.values : e;
	}
}, au = /* @__PURE__ */ function(e) {
	return e[e.ADD = 0] = "ADD", e[e.REMOVE = 1] = "REMOVE", e[e.REPLACE = 2] = "REPLACE", e[e.MOVE = 3] = "MOVE", e[e.COPY = 4] = "COPY", e[e.TEST = 5] = "TEST", e[e.UNRECOGNIZED = -1] = "UNRECOGNIZED", e;
}({});
function ou() {
	return {
		op: 0,
		path: "",
		from: void 0,
		value: void 0
	};
}
var su = {
	encode(e, t = new G()) {
		return e.op !== 0 && t.uint32(8).int32(e.op), e.path !== "" && t.uint32(18).string(e.path), e.from !== void 0 && t.uint32(26).string(e.from), e.value !== void 0 && J.encode(J.wrap(e.value), t.uint32(34).fork()).join(), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = ou();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 8) break;
					i.op = n.int32();
					continue;
				case 2:
					if (e !== 18) break;
					i.path = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.from = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.value = J.unwrap(J.decode(n, n.uint32()));
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return su.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = ou();
		return t.op = e.op ?? 0, t.path = e.path ?? "", t.from = e.from ?? void 0, t.value = e.value ?? void 0, t;
	}
};
function cu() {
	return {
		text: "",
		id: void 0,
		metadata: void 0
	};
}
var lu = {
	encode(e, t = new G()) {
		return e.text !== "" && t.uint32(10).string(e.text), e.id !== void 0 && t.uint32(18).string(e.id), e.metadata !== void 0 && J.encode(J.wrap(e.metadata), t.uint32(26).fork()).join(), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = cu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.text = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.id = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.metadata = J.unwrap(J.decode(n, n.uint32()));
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return lu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = cu();
		return t.text = e.text ?? "", t.id = e.id ?? void 0, t.metadata = e.metadata ?? void 0, t;
	}
};
function uu() {
	return {
		source: void 0,
		metadata: void 0,
		id: void 0
	};
}
var du = {
	encode(e, t = new G()) {
		return e.source !== void 0 && yu.encode(e.source, t.uint32(10).fork()).join(), e.metadata !== void 0 && J.encode(J.wrap(e.metadata), t.uint32(18).fork()).join(), e.id !== void 0 && t.uint32(26).string(e.id), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = uu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.source = yu.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.metadata = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 3:
					if (e !== 26) break;
					i.id = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return du.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = uu();
		return t.source = e.source !== void 0 && e.source !== null ? yu.fromPartial(e.source) : void 0, t.metadata = e.metadata ?? void 0, t.id = e.id ?? void 0, t;
	}
};
function fu() {
	return {
		value: "",
		mimeType: ""
	};
}
var pu = {
	encode(e, t = new G()) {
		return e.value !== "" && t.uint32(10).string(e.value), e.mimeType !== "" && t.uint32(18).string(e.mimeType), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = fu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.value = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.mimeType = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return pu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = fu();
		return t.value = e.value ?? "", t.mimeType = e.mimeType ?? "", t;
	}
};
function mu() {
	return {
		value: "",
		mimeType: void 0
	};
}
var hu = {
	encode(e, t = new G()) {
		return e.value !== "" && t.uint32(10).string(e.value), e.mimeType !== void 0 && t.uint32(18).string(e.mimeType), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = mu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.value = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.mimeType = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return hu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = mu();
		return t.value = e.value ?? "", t.mimeType = e.mimeType ?? void 0, t;
	}
};
function gu() {
	return {
		value: "",
		provider: void 0,
		mimeType: void 0
	};
}
var _u = {
	encode(e, t = new G()) {
		return e.value !== "" && t.uint32(10).string(e.value), e.provider !== void 0 && t.uint32(18).string(e.provider), e.mimeType !== void 0 && t.uint32(26).string(e.mimeType), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = gu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.value = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.provider = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.mimeType = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return _u.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = gu();
		return t.value = e.value ?? "", t.provider = e.provider ?? void 0, t.mimeType = e.mimeType ?? void 0, t;
	}
};
function vu() {
	return {
		data: void 0,
		url: void 0,
		file: void 0
	};
}
var yu = {
	encode(e, t = new G()) {
		return e.data !== void 0 && pu.encode(e.data, t.uint32(10).fork()).join(), e.url !== void 0 && hu.encode(e.url, t.uint32(18).fork()).join(), e.file !== void 0 && _u.encode(e.file, t.uint32(26).fork()).join(), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = vu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.data = pu.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.url = hu.decode(n, n.uint32());
					continue;
				case 3:
					if (e !== 26) break;
					i.file = _u.decode(n, n.uint32());
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return yu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = vu();
		return t.data = e.data !== void 0 && e.data !== null ? pu.fromPartial(e.data) : void 0, t.url = e.url !== void 0 && e.url !== null ? hu.fromPartial(e.url) : void 0, t.file = e.file !== void 0 && e.file !== null ? _u.fromPartial(e.file) : void 0, t;
	}
};
function bu() {
	return {
		source: void 0,
		metadata: void 0,
		id: void 0
	};
}
var xu = {
	encode(e, t = new G()) {
		return e.source !== void 0 && yu.encode(e.source, t.uint32(10).fork()).join(), e.metadata !== void 0 && J.encode(J.wrap(e.metadata), t.uint32(18).fork()).join(), e.id !== void 0 && t.uint32(26).string(e.id), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = bu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.source = yu.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.metadata = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 3:
					if (e !== 26) break;
					i.id = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return xu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = bu();
		return t.source = e.source !== void 0 && e.source !== null ? yu.fromPartial(e.source) : void 0, t.metadata = e.metadata ?? void 0, t.id = e.id ?? void 0, t;
	}
};
function Su() {
	return {
		source: void 0,
		metadata: void 0,
		id: void 0
	};
}
var Cu = {
	encode(e, t = new G()) {
		return e.source !== void 0 && yu.encode(e.source, t.uint32(10).fork()).join(), e.metadata !== void 0 && J.encode(J.wrap(e.metadata), t.uint32(18).fork()).join(), e.id !== void 0 && t.uint32(26).string(e.id), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Su();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.source = yu.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.metadata = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 3:
					if (e !== 26) break;
					i.id = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Cu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Su();
		return t.source = e.source !== void 0 && e.source !== null ? yu.fromPartial(e.source) : void 0, t.metadata = e.metadata ?? void 0, t.id = e.id ?? void 0, t;
	}
};
function wu() {
	return {
		source: void 0,
		metadata: void 0,
		id: void 0
	};
}
var Tu = {
	encode(e, t = new G()) {
		return e.source !== void 0 && yu.encode(e.source, t.uint32(10).fork()).join(), e.metadata !== void 0 && J.encode(J.wrap(e.metadata), t.uint32(18).fork()).join(), e.id !== void 0 && t.uint32(26).string(e.id), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = wu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.source = yu.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.metadata = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 3:
					if (e !== 26) break;
					i.id = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Tu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = wu();
		return t.source = e.source !== void 0 && e.source !== null ? yu.fromPartial(e.source) : void 0, t.metadata = e.metadata ?? void 0, t.id = e.id ?? void 0, t;
	}
};
function Eu() {
	return {
		text: void 0,
		image: void 0,
		audio: void 0,
		video: void 0,
		document: void 0
	};
}
var Du = {
	encode(e, t = new G()) {
		return e.text !== void 0 && lu.encode(e.text, t.uint32(10).fork()).join(), e.image !== void 0 && du.encode(e.image, t.uint32(18).fork()).join(), e.audio !== void 0 && xu.encode(e.audio, t.uint32(26).fork()).join(), e.video !== void 0 && Cu.encode(e.video, t.uint32(34).fork()).join(), e.document !== void 0 && Tu.encode(e.document, t.uint32(42).fork()).join(), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Eu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.text = lu.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.image = du.decode(n, n.uint32());
					continue;
				case 3:
					if (e !== 26) break;
					i.audio = xu.decode(n, n.uint32());
					continue;
				case 4:
					if (e !== 34) break;
					i.video = Cu.decode(n, n.uint32());
					continue;
				case 5:
					if (e !== 42) break;
					i.document = Tu.decode(n, n.uint32());
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Du.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Eu();
		return t.text = e.text !== void 0 && e.text !== null ? lu.fromPartial(e.text) : void 0, t.image = e.image !== void 0 && e.image !== null ? du.fromPartial(e.image) : void 0, t.audio = e.audio !== void 0 && e.audio !== null ? xu.fromPartial(e.audio) : void 0, t.video = e.video !== void 0 && e.video !== null ? Cu.fromPartial(e.video) : void 0, t.document = e.document !== void 0 && e.document !== null ? Tu.fromPartial(e.document) : void 0, t;
	}
};
function Ou() {
	return {
		id: "",
		type: "",
		function: void 0,
		metadata: void 0,
		encryptedValue: void 0
	};
}
var ku = {
	encode(e, t = new G()) {
		return e.id !== "" && t.uint32(10).string(e.id), e.type !== "" && t.uint32(18).string(e.type), e.function !== void 0 && ju.encode(e.function, t.uint32(26).fork()).join(), e.metadata !== void 0 && q.encode(q.wrap(e.metadata), t.uint32(34).fork()).join(), e.encryptedValue !== void 0 && t.uint32(42).string(e.encryptedValue), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Ou();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.id = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.type = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.function = ju.decode(n, n.uint32());
					continue;
				case 4:
					if (e !== 34) break;
					i.metadata = q.unwrap(q.decode(n, n.uint32()));
					continue;
				case 5:
					if (e !== 42) break;
					i.encryptedValue = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return ku.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Ou();
		return t.id = e.id ?? "", t.type = e.type ?? "", t.function = e.function !== void 0 && e.function !== null ? ju.fromPartial(e.function) : void 0, t.metadata = e.metadata ?? void 0, t.encryptedValue = e.encryptedValue ?? void 0, t;
	}
};
function Au() {
	return {
		name: "",
		arguments: ""
	};
}
var ju = {
	encode(e, t = new G()) {
		return e.name !== "" && t.uint32(10).string(e.name), e.arguments !== "" && t.uint32(18).string(e.arguments), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Au();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.name = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.arguments = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return ju.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Au();
		return t.name = e.name ?? "", t.arguments = e.arguments ?? "", t;
	}
};
function Mu() {
	return {
		id: "",
		role: "",
		content: void 0,
		name: void 0,
		toolCalls: [],
		toolCallId: void 0,
		error: void 0,
		contentParts: [],
		metadata: void 0,
		subagentRunId: void 0,
		encryptedValue: void 0,
		activityType: void 0,
		activityContent: void 0
	};
}
var Nu = {
	encode(e, t = new G()) {
		e.id !== "" && t.uint32(10).string(e.id), e.role !== "" && t.uint32(18).string(e.role), e.content !== void 0 && t.uint32(26).string(e.content), e.name !== void 0 && t.uint32(34).string(e.name);
		for (let n of e.toolCalls) ku.encode(n, t.uint32(42).fork()).join();
		e.toolCallId !== void 0 && t.uint32(50).string(e.toolCallId), e.error !== void 0 && t.uint32(58).string(e.error);
		for (let n of e.contentParts) Du.encode(n, t.uint32(66).fork()).join();
		return e.metadata !== void 0 && q.encode(q.wrap(e.metadata), t.uint32(74).fork()).join(), e.subagentRunId !== void 0 && t.uint32(82).string(e.subagentRunId), e.encryptedValue !== void 0 && t.uint32(90).string(e.encryptedValue), e.activityType !== void 0 && t.uint32(98).string(e.activityType), e.activityContent !== void 0 && q.encode(q.wrap(e.activityContent), t.uint32(106).fork()).join(), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Mu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.id = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.role = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.content = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.name = n.string();
					continue;
				case 5:
					if (e !== 42) break;
					i.toolCalls.push(ku.decode(n, n.uint32()));
					continue;
				case 6:
					if (e !== 50) break;
					i.toolCallId = n.string();
					continue;
				case 7:
					if (e !== 58) break;
					i.error = n.string();
					continue;
				case 8:
					if (e !== 66) break;
					i.contentParts.push(Du.decode(n, n.uint32()));
					continue;
				case 9:
					if (e !== 74) break;
					i.metadata = q.unwrap(q.decode(n, n.uint32()));
					continue;
				case 10:
					if (e !== 82) break;
					i.subagentRunId = n.string();
					continue;
				case 11:
					if (e !== 90) break;
					i.encryptedValue = n.string();
					continue;
				case 12:
					if (e !== 98) break;
					i.activityType = n.string();
					continue;
				case 13:
					if (e !== 106) break;
					i.activityContent = q.unwrap(q.decode(n, n.uint32()));
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Nu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Mu();
		return t.id = e.id ?? "", t.role = e.role ?? "", t.content = e.content ?? void 0, t.name = e.name ?? void 0, t.toolCalls = e.toolCalls?.map((e) => ku.fromPartial(e)) || [], t.toolCallId = e.toolCallId ?? void 0, t.error = e.error ?? void 0, t.contentParts = e.contentParts?.map((e) => Du.fromPartial(e)) || [], t.metadata = e.metadata ?? void 0, t.subagentRunId = e.subagentRunId ?? void 0, t.encryptedValue = e.encryptedValue ?? void 0, t.activityType = e.activityType ?? void 0, t.activityContent = e.activityContent ?? void 0, t;
	}
};
function Pu() {
	return {
		name: "",
		description: "",
		parameters: void 0,
		metadata: void 0
	};
}
var Fu = {
	encode(e, t = new G()) {
		return e.name !== "" && t.uint32(10).string(e.name), e.description !== "" && t.uint32(18).string(e.description), e.parameters !== void 0 && J.encode(J.wrap(e.parameters), t.uint32(26).fork()).join(), e.metadata !== void 0 && q.encode(q.wrap(e.metadata), t.uint32(34).fork()).join(), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Pu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.name = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.description = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.parameters = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 4:
					if (e !== 34) break;
					i.metadata = q.unwrap(q.decode(n, n.uint32()));
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Fu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Pu();
		return t.name = e.name ?? "", t.description = e.description ?? "", t.parameters = e.parameters ?? void 0, t.metadata = e.metadata ?? void 0, t;
	}
};
function Iu() {
	return {
		description: "",
		value: ""
	};
}
var Lu = {
	encode(e, t = new G()) {
		return e.description !== "" && t.uint32(10).string(e.description), e.value !== "" && t.uint32(18).string(e.value), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Iu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.description = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.value = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Lu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Iu();
		return t.description = e.description ?? "", t.value = e.value ?? "", t;
	}
};
function Ru() {
	return {
		interruptId: "",
		status: "",
		payload: void 0,
		metadata: void 0
	};
}
var zu = {
	encode(e, t = new G()) {
		return e.interruptId !== "" && t.uint32(10).string(e.interruptId), e.status !== "" && t.uint32(18).string(e.status), e.payload !== void 0 && J.encode(J.wrap(e.payload), t.uint32(26).fork()).join(), e.metadata !== void 0 && q.encode(q.wrap(e.metadata), t.uint32(34).fork()).join(), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Ru();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.interruptId = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.status = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.payload = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 4:
					if (e !== 34) break;
					i.metadata = q.unwrap(q.decode(n, n.uint32()));
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return zu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Ru();
		return t.interruptId = e.interruptId ?? "", t.status = e.status ?? "", t.payload = e.payload ?? void 0, t.metadata = e.metadata ?? void 0, t;
	}
};
function Bu() {
	return {
		threadId: "",
		runId: "",
		parentRunId: void 0,
		state: void 0,
		messages: [],
		tools: [],
		context: [],
		forwardedProps: void 0,
		resume: [],
		protocolVersion: void 0
	};
}
var Vu = {
	encode(e, t = new G()) {
		e.threadId !== "" && t.uint32(10).string(e.threadId), e.runId !== "" && t.uint32(18).string(e.runId), e.parentRunId !== void 0 && t.uint32(26).string(e.parentRunId), e.state !== void 0 && J.encode(J.wrap(e.state), t.uint32(34).fork()).join();
		for (let n of e.messages) Nu.encode(n, t.uint32(42).fork()).join();
		for (let n of e.tools) Fu.encode(n, t.uint32(50).fork()).join();
		for (let n of e.context) Lu.encode(n, t.uint32(58).fork()).join();
		e.forwardedProps !== void 0 && J.encode(J.wrap(e.forwardedProps), t.uint32(66).fork()).join();
		for (let n of e.resume) zu.encode(n, t.uint32(74).fork()).join();
		return e.protocolVersion !== void 0 && t.uint32(82).string(e.protocolVersion), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Bu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.threadId = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.runId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.parentRunId = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.state = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 5:
					if (e !== 42) break;
					i.messages.push(Nu.decode(n, n.uint32()));
					continue;
				case 6:
					if (e !== 50) break;
					i.tools.push(Fu.decode(n, n.uint32()));
					continue;
				case 7:
					if (e !== 58) break;
					i.context.push(Lu.decode(n, n.uint32()));
					continue;
				case 8:
					if (e !== 66) break;
					i.forwardedProps = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 9:
					if (e !== 74) break;
					i.resume.push(zu.decode(n, n.uint32()));
					continue;
				case 10:
					if (e !== 82) break;
					i.protocolVersion = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Vu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Bu();
		return t.threadId = e.threadId ?? "", t.runId = e.runId ?? "", t.parentRunId = e.parentRunId ?? void 0, t.state = e.state ?? void 0, t.messages = e.messages?.map((e) => Nu.fromPartial(e)) || [], t.tools = e.tools?.map((e) => Fu.fromPartial(e)) || [], t.context = e.context?.map((e) => Lu.fromPartial(e)) || [], t.forwardedProps = e.forwardedProps ?? void 0, t.resume = e.resume?.map((e) => zu.fromPartial(e)) || [], t.protocolVersion = e.protocolVersion ?? void 0, t;
	}
};
function Hu() {
	return {
		id: "",
		reason: "",
		message: void 0,
		toolCallId: void 0,
		responseSchema: void 0,
		expiresAt: void 0,
		metadata: void 0,
		subagentRunId: void 0
	};
}
var Uu = {
	encode(e, t = new G()) {
		return e.id !== "" && t.uint32(10).string(e.id), e.reason !== "" && t.uint32(18).string(e.reason), e.message !== void 0 && t.uint32(26).string(e.message), e.toolCallId !== void 0 && t.uint32(34).string(e.toolCallId), e.responseSchema !== void 0 && J.encode(J.wrap(e.responseSchema), t.uint32(42).fork()).join(), e.expiresAt !== void 0 && t.uint32(50).string(e.expiresAt), e.metadata !== void 0 && J.encode(J.wrap(e.metadata), t.uint32(58).fork()).join(), e.subagentRunId !== void 0 && t.uint32(66).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Hu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.id = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.reason = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.message = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.toolCallId = n.string();
					continue;
				case 5:
					if (e !== 42) break;
					i.responseSchema = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 6:
					if (e !== 50) break;
					i.expiresAt = n.string();
					continue;
				case 7:
					if (e !== 58) break;
					i.metadata = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 8:
					if (e !== 66) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Uu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Hu();
		return t.id = e.id ?? "", t.reason = e.reason ?? "", t.message = e.message ?? void 0, t.toolCallId = e.toolCallId ?? void 0, t.responseSchema = e.responseSchema ?? void 0, t.expiresAt = e.expiresAt ?? void 0, t.metadata = e.metadata ?? void 0, t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
}, Wu = /* @__PURE__ */ function(e) {
	return e[e.TEXT_MESSAGE_START = 0] = "TEXT_MESSAGE_START", e[e.TEXT_MESSAGE_CONTENT = 1] = "TEXT_MESSAGE_CONTENT", e[e.TEXT_MESSAGE_END = 2] = "TEXT_MESSAGE_END", e[e.TOOL_CALL_START = 3] = "TOOL_CALL_START", e[e.TOOL_CALL_ARGS = 4] = "TOOL_CALL_ARGS", e[e.TOOL_CALL_END = 5] = "TOOL_CALL_END", e[e.STATE_SNAPSHOT = 6] = "STATE_SNAPSHOT", e[e.STATE_DELTA = 7] = "STATE_DELTA", e[e.MESSAGES_SNAPSHOT = 8] = "MESSAGES_SNAPSHOT", e[e.RAW = 9] = "RAW", e[e.CUSTOM = 10] = "CUSTOM", e[e.RUN_STARTED = 11] = "RUN_STARTED", e[e.RUN_FINISHED = 12] = "RUN_FINISHED", e[e.RUN_ERROR = 13] = "RUN_ERROR", e[e.STEP_STARTED = 14] = "STEP_STARTED", e[e.STEP_FINISHED = 15] = "STEP_FINISHED", e[e.SUBAGENT_STARTED = 16] = "SUBAGENT_STARTED", e[e.SUBAGENT_FINISHED = 17] = "SUBAGENT_FINISHED", e[e.SUBAGENT_ERROR = 18] = "SUBAGENT_ERROR", e[e.TEXT_MESSAGE_CHUNK = 19] = "TEXT_MESSAGE_CHUNK", e[e.TOOL_CALL_CHUNK = 20] = "TOOL_CALL_CHUNK", e[e.TOOL_CALL_RESULT = 21] = "TOOL_CALL_RESULT", e[e.ACTIVITY_SNAPSHOT = 22] = "ACTIVITY_SNAPSHOT", e[e.ACTIVITY_DELTA = 23] = "ACTIVITY_DELTA", e[e.REASONING_START = 24] = "REASONING_START", e[e.REASONING_MESSAGE_START = 25] = "REASONING_MESSAGE_START", e[e.REASONING_MESSAGE_CONTENT = 26] = "REASONING_MESSAGE_CONTENT", e[e.REASONING_MESSAGE_END = 27] = "REASONING_MESSAGE_END", e[e.REASONING_MESSAGE_CHUNK = 28] = "REASONING_MESSAGE_CHUNK", e[e.REASONING_END = 29] = "REASONING_END", e[e.REASONING_ENCRYPTED_VALUE = 30] = "REASONING_ENCRYPTED_VALUE", e[e.UNRECOGNIZED = -1] = "UNRECOGNIZED", e;
}({});
function Gu() {
	return {
		type: 0,
		timestamp: void 0,
		rawEvent: void 0,
		metadata: void 0
	};
}
var Y = {
	encode(e, t = new G()) {
		return e.type !== 0 && t.uint32(8).int32(e.type), e.timestamp !== void 0 && t.uint32(16).int64(e.timestamp), e.rawEvent !== void 0 && J.encode(J.wrap(e.rawEvent), t.uint32(26).fork()).join(), e.metadata !== void 0 && q.encode(q.wrap(e.metadata), t.uint32(34).fork()).join(), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Gu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 8) break;
					i.type = n.int32();
					continue;
				case 2:
					if (e !== 16) break;
					i.timestamp = rf(n.int64());
					continue;
				case 3:
					if (e !== 26) break;
					i.rawEvent = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 4:
					if (e !== 34) break;
					i.metadata = q.unwrap(q.decode(n, n.uint32()));
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Y.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Gu();
		return t.type = e.type ?? 0, t.timestamp = e.timestamp ?? void 0, t.rawEvent = e.rawEvent ?? void 0, t.metadata = e.metadata ?? void 0, t;
	}
};
function Ku() {
	return {
		baseEvent: void 0,
		messageId: "",
		role: void 0,
		name: void 0,
		subagentRunId: void 0
	};
}
var qu = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.messageId !== "" && t.uint32(18).string(e.messageId), e.role !== void 0 && t.uint32(26).string(e.role), e.name !== void 0 && t.uint32(34).string(e.name), e.subagentRunId !== void 0 && t.uint32(42).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Ku();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.messageId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.role = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.name = n.string();
					continue;
				case 5:
					if (e !== 42) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return qu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Ku();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.messageId = e.messageId ?? "", t.role = e.role ?? void 0, t.name = e.name ?? void 0, t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function Ju() {
	return {
		baseEvent: void 0,
		messageId: "",
		delta: "",
		subagentRunId: void 0
	};
}
var Yu = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.messageId !== "" && t.uint32(18).string(e.messageId), e.delta !== "" && t.uint32(26).string(e.delta), e.subagentRunId !== void 0 && t.uint32(34).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Ju();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.messageId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.delta = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Yu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Ju();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.messageId = e.messageId ?? "", t.delta = e.delta ?? "", t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function Xu() {
	return {
		baseEvent: void 0,
		messageId: "",
		subagentRunId: void 0
	};
}
var Zu = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.messageId !== "" && t.uint32(18).string(e.messageId), e.subagentRunId !== void 0 && t.uint32(26).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Xu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.messageId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Zu.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Xu();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.messageId = e.messageId ?? "", t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function Qu() {
	return {
		baseEvent: void 0,
		messageId: void 0,
		role: void 0,
		delta: void 0,
		name: void 0,
		subagentRunId: void 0
	};
}
var $u = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.messageId !== void 0 && t.uint32(18).string(e.messageId), e.role !== void 0 && t.uint32(26).string(e.role), e.delta !== void 0 && t.uint32(34).string(e.delta), e.name !== void 0 && t.uint32(42).string(e.name), e.subagentRunId !== void 0 && t.uint32(50).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Qu();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.messageId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.role = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.delta = n.string();
					continue;
				case 5:
					if (e !== 42) break;
					i.name = n.string();
					continue;
				case 6:
					if (e !== 50) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return $u.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Qu();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.messageId = e.messageId ?? void 0, t.role = e.role ?? void 0, t.delta = e.delta ?? void 0, t.name = e.name ?? void 0, t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function ed() {
	return {
		baseEvent: void 0,
		toolCallId: "",
		toolCallName: "",
		parentMessageId: void 0,
		subagentRunId: void 0
	};
}
var td = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.toolCallId !== "" && t.uint32(18).string(e.toolCallId), e.toolCallName !== "" && t.uint32(26).string(e.toolCallName), e.parentMessageId !== void 0 && t.uint32(34).string(e.parentMessageId), e.subagentRunId !== void 0 && t.uint32(42).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = ed();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.toolCallId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.toolCallName = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.parentMessageId = n.string();
					continue;
				case 5:
					if (e !== 42) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return td.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = ed();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.toolCallId = e.toolCallId ?? "", t.toolCallName = e.toolCallName ?? "", t.parentMessageId = e.parentMessageId ?? void 0, t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function nd() {
	return {
		baseEvent: void 0,
		toolCallId: "",
		delta: "",
		subagentRunId: void 0
	};
}
var rd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.toolCallId !== "" && t.uint32(18).string(e.toolCallId), e.delta !== "" && t.uint32(26).string(e.delta), e.subagentRunId !== void 0 && t.uint32(34).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = nd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.toolCallId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.delta = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return rd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = nd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.toolCallId = e.toolCallId ?? "", t.delta = e.delta ?? "", t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function id() {
	return {
		baseEvent: void 0,
		toolCallId: "",
		subagentRunId: void 0
	};
}
var ad = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.toolCallId !== "" && t.uint32(18).string(e.toolCallId), e.subagentRunId !== void 0 && t.uint32(26).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = id();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.toolCallId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return ad.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = id();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.toolCallId = e.toolCallId ?? "", t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function od() {
	return {
		baseEvent: void 0,
		toolCallId: void 0,
		toolCallName: void 0,
		parentMessageId: void 0,
		delta: void 0,
		subagentRunId: void 0
	};
}
var sd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.toolCallId !== void 0 && t.uint32(18).string(e.toolCallId), e.toolCallName !== void 0 && t.uint32(26).string(e.toolCallName), e.parentMessageId !== void 0 && t.uint32(34).string(e.parentMessageId), e.delta !== void 0 && t.uint32(42).string(e.delta), e.subagentRunId !== void 0 && t.uint32(50).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = od();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.toolCallId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.toolCallName = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.parentMessageId = n.string();
					continue;
				case 5:
					if (e !== 42) break;
					i.delta = n.string();
					continue;
				case 6:
					if (e !== 50) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return sd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = od();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.toolCallId = e.toolCallId ?? void 0, t.toolCallName = e.toolCallName ?? void 0, t.parentMessageId = e.parentMessageId ?? void 0, t.delta = e.delta ?? void 0, t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function cd() {
	return {
		baseEvent: void 0,
		subagentRunId: void 0,
		messageId: "",
		toolCallId: "",
		content: void 0,
		role: void 0,
		contentParts: []
	};
}
var ld = {
	encode(e, t = new G()) {
		e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.subagentRunId !== void 0 && t.uint32(18).string(e.subagentRunId), e.messageId !== "" && t.uint32(26).string(e.messageId), e.toolCallId !== "" && t.uint32(34).string(e.toolCallId), e.content !== void 0 && t.uint32(42).string(e.content), e.role !== void 0 && t.uint32(50).string(e.role);
		for (let n of e.contentParts) Du.encode(n, t.uint32(58).fork()).join();
		return t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = cd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.subagentRunId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.messageId = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.toolCallId = n.string();
					continue;
				case 5:
					if (e !== 42) break;
					i.content = n.string();
					continue;
				case 6:
					if (e !== 50) break;
					i.role = n.string();
					continue;
				case 7:
					if (e !== 58) break;
					i.contentParts.push(Du.decode(n, n.uint32()));
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return ld.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = cd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.subagentRunId = e.subagentRunId ?? void 0, t.messageId = e.messageId ?? "", t.toolCallId = e.toolCallId ?? "", t.content = e.content ?? void 0, t.role = e.role ?? void 0, t.contentParts = e.contentParts?.map((e) => Du.fromPartial(e)) || [], t;
	}
};
function ud() {
	return {
		baseEvent: void 0,
		snapshot: void 0,
		subagentRunId: void 0
	};
}
var dd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.snapshot !== void 0 && J.encode(J.wrap(e.snapshot), t.uint32(18).fork()).join(), e.subagentRunId !== void 0 && t.uint32(26).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = ud();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.snapshot = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 3:
					if (e !== 26) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return dd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = ud();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.snapshot = e.snapshot ?? void 0, t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function fd() {
	return {
		baseEvent: void 0,
		delta: [],
		subagentRunId: void 0
	};
}
var pd = {
	encode(e, t = new G()) {
		e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join();
		for (let n of e.delta) su.encode(n, t.uint32(18).fork()).join();
		return e.subagentRunId !== void 0 && t.uint32(26).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = fd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.delta.push(su.decode(n, n.uint32()));
					continue;
				case 3:
					if (e !== 26) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return pd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = fd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.delta = e.delta?.map((e) => su.fromPartial(e)) || [], t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function md() {
	return {
		baseEvent: void 0,
		messages: []
	};
}
var hd = {
	encode(e, t = new G()) {
		e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join();
		for (let n of e.messages) Nu.encode(n, t.uint32(18).fork()).join();
		return t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = md();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.messages.push(Nu.decode(n, n.uint32()));
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return hd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = md();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.messages = e.messages?.map((e) => Nu.fromPartial(e)) || [], t;
	}
};
function gd() {
	return {
		baseEvent: void 0,
		subagentRunId: void 0,
		messageId: "",
		activityType: "",
		content: void 0,
		replace: void 0
	};
}
var _d = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.subagentRunId !== void 0 && t.uint32(18).string(e.subagentRunId), e.messageId !== "" && t.uint32(26).string(e.messageId), e.activityType !== "" && t.uint32(34).string(e.activityType), e.content !== void 0 && q.encode(q.wrap(e.content), t.uint32(42).fork()).join(), e.replace !== void 0 && t.uint32(48).bool(e.replace), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = gd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.subagentRunId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.messageId = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.activityType = n.string();
					continue;
				case 5:
					if (e !== 42) break;
					i.content = q.unwrap(q.decode(n, n.uint32()));
					continue;
				case 6:
					if (e !== 48) break;
					i.replace = n.bool();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return _d.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = gd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.subagentRunId = e.subagentRunId ?? void 0, t.messageId = e.messageId ?? "", t.activityType = e.activityType ?? "", t.content = e.content ?? void 0, t.replace = e.replace ?? void 0, t;
	}
};
function vd() {
	return {
		baseEvent: void 0,
		subagentRunId: void 0,
		messageId: "",
		activityType: "",
		patch: []
	};
}
var yd = {
	encode(e, t = new G()) {
		e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.subagentRunId !== void 0 && t.uint32(18).string(e.subagentRunId), e.messageId !== "" && t.uint32(26).string(e.messageId), e.activityType !== "" && t.uint32(34).string(e.activityType);
		for (let n of e.patch) su.encode(n, t.uint32(42).fork()).join();
		return t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = vd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.subagentRunId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.messageId = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.activityType = n.string();
					continue;
				case 5:
					if (e !== 42) break;
					i.patch.push(su.decode(n, n.uint32()));
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return yd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = vd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.subagentRunId = e.subagentRunId ?? void 0, t.messageId = e.messageId ?? "", t.activityType = e.activityType ?? "", t.patch = e.patch?.map((e) => su.fromPartial(e)) || [], t;
	}
};
function bd() {
	return {
		baseEvent: void 0,
		event: void 0,
		source: void 0,
		subagentRunId: void 0
	};
}
var xd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.event !== void 0 && J.encode(J.wrap(e.event), t.uint32(18).fork()).join(), e.source !== void 0 && t.uint32(26).string(e.source), e.subagentRunId !== void 0 && t.uint32(34).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = bd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.event = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 3:
					if (e !== 26) break;
					i.source = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return xd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = bd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.event = e.event ?? void 0, t.source = e.source ?? void 0, t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function X() {
	return {
		baseEvent: void 0,
		name: "",
		value: void 0,
		subagentRunId: void 0
	};
}
var Sd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.name !== "" && t.uint32(18).string(e.name), e.value !== void 0 && J.encode(J.wrap(e.value), t.uint32(26).fork()).join(), e.subagentRunId !== void 0 && t.uint32(34).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = X();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.name = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.value = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 4:
					if (e !== 34) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Sd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = X();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.name = e.name ?? "", t.value = e.value ?? void 0, t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function Cd() {
	return {
		baseEvent: void 0,
		threadId: "",
		runId: "",
		parentRunId: void 0,
		input: void 0,
		protocolVersion: void 0
	};
}
var wd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.threadId !== "" && t.uint32(18).string(e.threadId), e.runId !== "" && t.uint32(26).string(e.runId), e.parentRunId !== void 0 && t.uint32(34).string(e.parentRunId), e.input !== void 0 && Vu.encode(e.input, t.uint32(42).fork()).join(), e.protocolVersion !== void 0 && t.uint32(50).string(e.protocolVersion), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Cd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.threadId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.runId = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.parentRunId = n.string();
					continue;
				case 5:
					if (e !== 42) break;
					i.input = Vu.decode(n, n.uint32());
					continue;
				case 6:
					if (e !== 50) break;
					i.protocolVersion = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return wd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Cd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.threadId = e.threadId ?? "", t.runId = e.runId ?? "", t.parentRunId = e.parentRunId ?? void 0, t.input = e.input !== void 0 && e.input !== null ? Vu.fromPartial(e.input) : void 0, t.protocolVersion = e.protocolVersion ?? void 0, t;
	}
};
function Td() {
	return {
		baseEvent: void 0,
		threadId: "",
		runId: "",
		result: void 0,
		outcome: "",
		interrupts: [],
		usage: [],
		pendingToolCallIds: []
	};
}
var Ed = {
	encode(e, t = new G()) {
		e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.threadId !== "" && t.uint32(18).string(e.threadId), e.runId !== "" && t.uint32(26).string(e.runId), e.result !== void 0 && J.encode(J.wrap(e.result), t.uint32(34).fork()).join(), e.outcome !== "" && t.uint32(42).string(e.outcome);
		for (let n of e.interrupts) Uu.encode(n, t.uint32(50).fork()).join();
		for (let n of e.usage) nf.encode(n, t.uint32(58).fork()).join();
		for (let n of e.pendingToolCallIds) t.uint32(66).string(n);
		return t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Td();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.threadId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.runId = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.result = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 5:
					if (e !== 42) break;
					i.outcome = n.string();
					continue;
				case 6:
					if (e !== 50) break;
					i.interrupts.push(Uu.decode(n, n.uint32()));
					continue;
				case 7:
					if (e !== 58) break;
					i.usage.push(nf.decode(n, n.uint32()));
					continue;
				case 8:
					if (e !== 66) break;
					i.pendingToolCallIds.push(n.string());
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Ed.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Td();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.threadId = e.threadId ?? "", t.runId = e.runId ?? "", t.result = e.result ?? void 0, t.outcome = e.outcome ?? "", t.interrupts = e.interrupts?.map((e) => Uu.fromPartial(e)) || [], t.usage = e.usage?.map((e) => nf.fromPartial(e)) || [], t.pendingToolCallIds = e.pendingToolCallIds?.map((e) => e) || [], t;
	}
};
function Dd() {
	return {
		baseEvent: void 0,
		code: void 0,
		message: "",
		usage: []
	};
}
var Od = {
	encode(e, t = new G()) {
		e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.code !== void 0 && t.uint32(18).string(e.code), e.message !== "" && t.uint32(26).string(e.message);
		for (let n of e.usage) nf.encode(n, t.uint32(34).fork()).join();
		return t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Dd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.code = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.message = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.usage.push(nf.decode(n, n.uint32()));
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Od.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Dd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.code = e.code ?? void 0, t.message = e.message ?? "", t.usage = e.usage?.map((e) => nf.fromPartial(e)) || [], t;
	}
};
function kd() {
	return {
		baseEvent: void 0,
		stepName: "",
		subagentRunId: void 0
	};
}
var Ad = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.stepName !== "" && t.uint32(18).string(e.stepName), e.subagentRunId !== void 0 && t.uint32(26).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = kd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.stepName = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Ad.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = kd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.stepName = e.stepName ?? "", t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function jd() {
	return {
		baseEvent: void 0,
		stepName: "",
		subagentRunId: void 0
	};
}
var Md = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.stepName !== "" && t.uint32(18).string(e.stepName), e.subagentRunId !== void 0 && t.uint32(26).string(e.subagentRunId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = jd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.stepName = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.subagentRunId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Md.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = jd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.stepName = e.stepName ?? "", t.subagentRunId = e.subagentRunId ?? void 0, t;
	}
};
function Nd() {
	return {
		baseEvent: void 0,
		subagentRunId: void 0,
		messageId: ""
	};
}
var Pd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.subagentRunId !== void 0 && t.uint32(18).string(e.subagentRunId), e.messageId !== "" && t.uint32(26).string(e.messageId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Nd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.subagentRunId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.messageId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Pd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Nd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.subagentRunId = e.subagentRunId ?? void 0, t.messageId = e.messageId ?? "", t;
	}
};
function Fd() {
	return {
		baseEvent: void 0,
		subagentRunId: void 0,
		messageId: "",
		role: ""
	};
}
var Id = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.subagentRunId !== void 0 && t.uint32(18).string(e.subagentRunId), e.messageId !== "" && t.uint32(26).string(e.messageId), e.role !== "" && t.uint32(34).string(e.role), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Fd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.subagentRunId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.messageId = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.role = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Id.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Fd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.subagentRunId = e.subagentRunId ?? void 0, t.messageId = e.messageId ?? "", t.role = e.role ?? "", t;
	}
};
function Ld() {
	return {
		baseEvent: void 0,
		subagentRunId: void 0,
		messageId: "",
		delta: ""
	};
}
var Rd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.subagentRunId !== void 0 && t.uint32(18).string(e.subagentRunId), e.messageId !== "" && t.uint32(26).string(e.messageId), e.delta !== "" && t.uint32(34).string(e.delta), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Ld();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.subagentRunId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.messageId = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.delta = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Rd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Ld();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.subagentRunId = e.subagentRunId ?? void 0, t.messageId = e.messageId ?? "", t.delta = e.delta ?? "", t;
	}
};
function zd() {
	return {
		baseEvent: void 0,
		subagentRunId: void 0,
		messageId: ""
	};
}
var Bd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.subagentRunId !== void 0 && t.uint32(18).string(e.subagentRunId), e.messageId !== "" && t.uint32(26).string(e.messageId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = zd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.subagentRunId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.messageId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Bd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = zd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.subagentRunId = e.subagentRunId ?? void 0, t.messageId = e.messageId ?? "", t;
	}
};
function Vd() {
	return {
		baseEvent: void 0,
		subagentRunId: void 0,
		messageId: void 0,
		delta: void 0
	};
}
var Hd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.subagentRunId !== void 0 && t.uint32(18).string(e.subagentRunId), e.messageId !== void 0 && t.uint32(26).string(e.messageId), e.delta !== void 0 && t.uint32(34).string(e.delta), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Vd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.subagentRunId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.messageId = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.delta = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Hd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Vd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.subagentRunId = e.subagentRunId ?? void 0, t.messageId = e.messageId ?? void 0, t.delta = e.delta ?? void 0, t;
	}
};
function Ud() {
	return {
		baseEvent: void 0,
		subagentRunId: void 0,
		messageId: ""
	};
}
var Wd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.subagentRunId !== void 0 && t.uint32(18).string(e.subagentRunId), e.messageId !== "" && t.uint32(26).string(e.messageId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Ud();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.subagentRunId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.messageId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Wd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Ud();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.subagentRunId = e.subagentRunId ?? void 0, t.messageId = e.messageId ?? "", t;
	}
};
function Gd() {
	return {
		baseEvent: void 0,
		subagentRunId: void 0,
		subtype: "",
		entityId: "",
		encryptedValue: ""
	};
}
var Kd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.subagentRunId !== void 0 && t.uint32(18).string(e.subagentRunId), e.subtype !== "" && t.uint32(26).string(e.subtype), e.entityId !== "" && t.uint32(34).string(e.entityId), e.encryptedValue !== "" && t.uint32(42).string(e.encryptedValue), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Gd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.subagentRunId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.subtype = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.entityId = n.string();
					continue;
				case 5:
					if (e !== 42) break;
					i.encryptedValue = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Kd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Gd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.subagentRunId = e.subagentRunId ?? void 0, t.subtype = e.subtype ?? "", t.entityId = e.entityId ?? "", t.encryptedValue = e.encryptedValue ?? "", t;
	}
};
function qd() {
	return {
		baseEvent: void 0,
		subagentRunId: "",
		name: "",
		description: void 0,
		parentSubagentRunId: void 0,
		parentToolCallId: void 0,
		parentMessageId: void 0
	};
}
var Jd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.subagentRunId !== "" && t.uint32(18).string(e.subagentRunId), e.name !== "" && t.uint32(26).string(e.name), e.description !== void 0 && t.uint32(34).string(e.description), e.parentSubagentRunId !== void 0 && t.uint32(42).string(e.parentSubagentRunId), e.parentToolCallId !== void 0 && t.uint32(50).string(e.parentToolCallId), e.parentMessageId !== void 0 && t.uint32(58).string(e.parentMessageId), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = qd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.subagentRunId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.name = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.description = n.string();
					continue;
				case 5:
					if (e !== 42) break;
					i.parentSubagentRunId = n.string();
					continue;
				case 6:
					if (e !== 50) break;
					i.parentToolCallId = n.string();
					continue;
				case 7:
					if (e !== 58) break;
					i.parentMessageId = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Jd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = qd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.subagentRunId = e.subagentRunId ?? "", t.name = e.name ?? "", t.description = e.description ?? void 0, t.parentSubagentRunId = e.parentSubagentRunId ?? void 0, t.parentToolCallId = e.parentToolCallId ?? void 0, t.parentMessageId = e.parentMessageId ?? void 0, t;
	}
};
function Yd() {
	return {
		baseEvent: void 0,
		subagentRunId: "",
		result: void 0,
		outcome: "",
		interruptIds: []
	};
}
var Xd = {
	encode(e, t = new G()) {
		e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.subagentRunId !== "" && t.uint32(18).string(e.subagentRunId), e.result !== void 0 && J.encode(J.wrap(e.result), t.uint32(26).fork()).join(), e.outcome !== "" && t.uint32(34).string(e.outcome);
		for (let n of e.interruptIds) t.uint32(42).string(n);
		return t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Yd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.subagentRunId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.result = J.unwrap(J.decode(n, n.uint32()));
					continue;
				case 4:
					if (e !== 34) break;
					i.outcome = n.string();
					continue;
				case 5:
					if (e !== 42) break;
					i.interruptIds.push(n.string());
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Xd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Yd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.subagentRunId = e.subagentRunId ?? "", t.result = e.result ?? void 0, t.outcome = e.outcome ?? "", t.interruptIds = e.interruptIds?.map((e) => e) || [], t;
	}
};
function Zd() {
	return {
		baseEvent: void 0,
		subagentRunId: "",
		message: "",
		code: void 0
	};
}
var Qd = {
	encode(e, t = new G()) {
		return e.baseEvent !== void 0 && Y.encode(e.baseEvent, t.uint32(10).fork()).join(), e.subagentRunId !== "" && t.uint32(18).string(e.subagentRunId), e.message !== "" && t.uint32(26).string(e.message), e.code !== void 0 && t.uint32(34).string(e.code), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = Zd();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.baseEvent = Y.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.subagentRunId = n.string();
					continue;
				case 3:
					if (e !== 26) break;
					i.message = n.string();
					continue;
				case 4:
					if (e !== 34) break;
					i.code = n.string();
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return Qd.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = Zd();
		return t.baseEvent = e.baseEvent !== void 0 && e.baseEvent !== null ? Y.fromPartial(e.baseEvent) : void 0, t.subagentRunId = e.subagentRunId ?? "", t.message = e.message ?? "", t.code = e.code ?? void 0, t;
	}
};
function $d() {
	return {
		textMessageStart: void 0,
		textMessageContent: void 0,
		textMessageEnd: void 0,
		toolCallStart: void 0,
		toolCallArgs: void 0,
		toolCallEnd: void 0,
		stateSnapshot: void 0,
		stateDelta: void 0,
		messagesSnapshot: void 0,
		raw: void 0,
		custom: void 0,
		runStarted: void 0,
		runFinished: void 0,
		runError: void 0,
		stepStarted: void 0,
		stepFinished: void 0,
		textMessageChunk: void 0,
		toolCallChunk: void 0,
		subagentStarted: void 0,
		subagentFinished: void 0,
		subagentError: void 0,
		toolCallResult: void 0,
		activitySnapshot: void 0,
		activityDelta: void 0,
		reasoningStart: void 0,
		reasoningMessageStart: void 0,
		reasoningMessageContent: void 0,
		reasoningMessageEnd: void 0,
		reasoningMessageChunk: void 0,
		reasoningEnd: void 0,
		reasoningEncryptedValue: void 0
	};
}
var ef = {
	encode(e, t = new G()) {
		return e.textMessageStart !== void 0 && qu.encode(e.textMessageStart, t.uint32(10).fork()).join(), e.textMessageContent !== void 0 && Yu.encode(e.textMessageContent, t.uint32(18).fork()).join(), e.textMessageEnd !== void 0 && Zu.encode(e.textMessageEnd, t.uint32(26).fork()).join(), e.toolCallStart !== void 0 && td.encode(e.toolCallStart, t.uint32(34).fork()).join(), e.toolCallArgs !== void 0 && rd.encode(e.toolCallArgs, t.uint32(42).fork()).join(), e.toolCallEnd !== void 0 && ad.encode(e.toolCallEnd, t.uint32(50).fork()).join(), e.stateSnapshot !== void 0 && dd.encode(e.stateSnapshot, t.uint32(58).fork()).join(), e.stateDelta !== void 0 && pd.encode(e.stateDelta, t.uint32(66).fork()).join(), e.messagesSnapshot !== void 0 && hd.encode(e.messagesSnapshot, t.uint32(74).fork()).join(), e.raw !== void 0 && xd.encode(e.raw, t.uint32(82).fork()).join(), e.custom !== void 0 && Sd.encode(e.custom, t.uint32(90).fork()).join(), e.runStarted !== void 0 && wd.encode(e.runStarted, t.uint32(98).fork()).join(), e.runFinished !== void 0 && Ed.encode(e.runFinished, t.uint32(106).fork()).join(), e.runError !== void 0 && Od.encode(e.runError, t.uint32(114).fork()).join(), e.stepStarted !== void 0 && Ad.encode(e.stepStarted, t.uint32(122).fork()).join(), e.stepFinished !== void 0 && Md.encode(e.stepFinished, t.uint32(130).fork()).join(), e.textMessageChunk !== void 0 && $u.encode(e.textMessageChunk, t.uint32(138).fork()).join(), e.toolCallChunk !== void 0 && sd.encode(e.toolCallChunk, t.uint32(146).fork()).join(), e.subagentStarted !== void 0 && Jd.encode(e.subagentStarted, t.uint32(154).fork()).join(), e.subagentFinished !== void 0 && Xd.encode(e.subagentFinished, t.uint32(162).fork()).join(), e.subagentError !== void 0 && Qd.encode(e.subagentError, t.uint32(170).fork()).join(), e.toolCallResult !== void 0 && ld.encode(e.toolCallResult, t.uint32(178).fork()).join(), e.activitySnapshot !== void 0 && _d.encode(e.activitySnapshot, t.uint32(186).fork()).join(), e.activityDelta !== void 0 && yd.encode(e.activityDelta, t.uint32(194).fork()).join(), e.reasoningStart !== void 0 && Pd.encode(e.reasoningStart, t.uint32(202).fork()).join(), e.reasoningMessageStart !== void 0 && Id.encode(e.reasoningMessageStart, t.uint32(210).fork()).join(), e.reasoningMessageContent !== void 0 && Rd.encode(e.reasoningMessageContent, t.uint32(218).fork()).join(), e.reasoningMessageEnd !== void 0 && Bd.encode(e.reasoningMessageEnd, t.uint32(226).fork()).join(), e.reasoningMessageChunk !== void 0 && Hd.encode(e.reasoningMessageChunk, t.uint32(234).fork()).join(), e.reasoningEnd !== void 0 && Wd.encode(e.reasoningEnd, t.uint32(242).fork()).join(), e.reasoningEncryptedValue !== void 0 && Kd.encode(e.reasoningEncryptedValue, t.uint32(250).fork()).join(), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = $d();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.textMessageStart = qu.decode(n, n.uint32());
					continue;
				case 2:
					if (e !== 18) break;
					i.textMessageContent = Yu.decode(n, n.uint32());
					continue;
				case 3:
					if (e !== 26) break;
					i.textMessageEnd = Zu.decode(n, n.uint32());
					continue;
				case 4:
					if (e !== 34) break;
					i.toolCallStart = td.decode(n, n.uint32());
					continue;
				case 5:
					if (e !== 42) break;
					i.toolCallArgs = rd.decode(n, n.uint32());
					continue;
				case 6:
					if (e !== 50) break;
					i.toolCallEnd = ad.decode(n, n.uint32());
					continue;
				case 7:
					if (e !== 58) break;
					i.stateSnapshot = dd.decode(n, n.uint32());
					continue;
				case 8:
					if (e !== 66) break;
					i.stateDelta = pd.decode(n, n.uint32());
					continue;
				case 9:
					if (e !== 74) break;
					i.messagesSnapshot = hd.decode(n, n.uint32());
					continue;
				case 10:
					if (e !== 82) break;
					i.raw = xd.decode(n, n.uint32());
					continue;
				case 11:
					if (e !== 90) break;
					i.custom = Sd.decode(n, n.uint32());
					continue;
				case 12:
					if (e !== 98) break;
					i.runStarted = wd.decode(n, n.uint32());
					continue;
				case 13:
					if (e !== 106) break;
					i.runFinished = Ed.decode(n, n.uint32());
					continue;
				case 14:
					if (e !== 114) break;
					i.runError = Od.decode(n, n.uint32());
					continue;
				case 15:
					if (e !== 122) break;
					i.stepStarted = Ad.decode(n, n.uint32());
					continue;
				case 16:
					if (e !== 130) break;
					i.stepFinished = Md.decode(n, n.uint32());
					continue;
				case 17:
					if (e !== 138) break;
					i.textMessageChunk = $u.decode(n, n.uint32());
					continue;
				case 18:
					if (e !== 146) break;
					i.toolCallChunk = sd.decode(n, n.uint32());
					continue;
				case 19:
					if (e !== 154) break;
					i.subagentStarted = Jd.decode(n, n.uint32());
					continue;
				case 20:
					if (e !== 162) break;
					i.subagentFinished = Xd.decode(n, n.uint32());
					continue;
				case 21:
					if (e !== 170) break;
					i.subagentError = Qd.decode(n, n.uint32());
					continue;
				case 22:
					if (e !== 178) break;
					i.toolCallResult = ld.decode(n, n.uint32());
					continue;
				case 23:
					if (e !== 186) break;
					i.activitySnapshot = _d.decode(n, n.uint32());
					continue;
				case 24:
					if (e !== 194) break;
					i.activityDelta = yd.decode(n, n.uint32());
					continue;
				case 25:
					if (e !== 202) break;
					i.reasoningStart = Pd.decode(n, n.uint32());
					continue;
				case 26:
					if (e !== 210) break;
					i.reasoningMessageStart = Id.decode(n, n.uint32());
					continue;
				case 27:
					if (e !== 218) break;
					i.reasoningMessageContent = Rd.decode(n, n.uint32());
					continue;
				case 28:
					if (e !== 226) break;
					i.reasoningMessageEnd = Bd.decode(n, n.uint32());
					continue;
				case 29:
					if (e !== 234) break;
					i.reasoningMessageChunk = Hd.decode(n, n.uint32());
					continue;
				case 30:
					if (e !== 242) break;
					i.reasoningEnd = Wd.decode(n, n.uint32());
					continue;
				case 31:
					if (e !== 250) break;
					i.reasoningEncryptedValue = Kd.decode(n, n.uint32());
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return ef.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = $d();
		return t.textMessageStart = e.textMessageStart !== void 0 && e.textMessageStart !== null ? qu.fromPartial(e.textMessageStart) : void 0, t.textMessageContent = e.textMessageContent !== void 0 && e.textMessageContent !== null ? Yu.fromPartial(e.textMessageContent) : void 0, t.textMessageEnd = e.textMessageEnd !== void 0 && e.textMessageEnd !== null ? Zu.fromPartial(e.textMessageEnd) : void 0, t.toolCallStart = e.toolCallStart !== void 0 && e.toolCallStart !== null ? td.fromPartial(e.toolCallStart) : void 0, t.toolCallArgs = e.toolCallArgs !== void 0 && e.toolCallArgs !== null ? rd.fromPartial(e.toolCallArgs) : void 0, t.toolCallEnd = e.toolCallEnd !== void 0 && e.toolCallEnd !== null ? ad.fromPartial(e.toolCallEnd) : void 0, t.stateSnapshot = e.stateSnapshot !== void 0 && e.stateSnapshot !== null ? dd.fromPartial(e.stateSnapshot) : void 0, t.stateDelta = e.stateDelta !== void 0 && e.stateDelta !== null ? pd.fromPartial(e.stateDelta) : void 0, t.messagesSnapshot = e.messagesSnapshot !== void 0 && e.messagesSnapshot !== null ? hd.fromPartial(e.messagesSnapshot) : void 0, t.raw = e.raw !== void 0 && e.raw !== null ? xd.fromPartial(e.raw) : void 0, t.custom = e.custom !== void 0 && e.custom !== null ? Sd.fromPartial(e.custom) : void 0, t.runStarted = e.runStarted !== void 0 && e.runStarted !== null ? wd.fromPartial(e.runStarted) : void 0, t.runFinished = e.runFinished !== void 0 && e.runFinished !== null ? Ed.fromPartial(e.runFinished) : void 0, t.runError = e.runError !== void 0 && e.runError !== null ? Od.fromPartial(e.runError) : void 0, t.stepStarted = e.stepStarted !== void 0 && e.stepStarted !== null ? Ad.fromPartial(e.stepStarted) : void 0, t.stepFinished = e.stepFinished !== void 0 && e.stepFinished !== null ? Md.fromPartial(e.stepFinished) : void 0, t.textMessageChunk = e.textMessageChunk !== void 0 && e.textMessageChunk !== null ? $u.fromPartial(e.textMessageChunk) : void 0, t.toolCallChunk = e.toolCallChunk !== void 0 && e.toolCallChunk !== null ? sd.fromPartial(e.toolCallChunk) : void 0, t.subagentStarted = e.subagentStarted !== void 0 && e.subagentStarted !== null ? Jd.fromPartial(e.subagentStarted) : void 0, t.subagentFinished = e.subagentFinished !== void 0 && e.subagentFinished !== null ? Xd.fromPartial(e.subagentFinished) : void 0, t.subagentError = e.subagentError !== void 0 && e.subagentError !== null ? Qd.fromPartial(e.subagentError) : void 0, t.toolCallResult = e.toolCallResult !== void 0 && e.toolCallResult !== null ? ld.fromPartial(e.toolCallResult) : void 0, t.activitySnapshot = e.activitySnapshot !== void 0 && e.activitySnapshot !== null ? _d.fromPartial(e.activitySnapshot) : void 0, t.activityDelta = e.activityDelta !== void 0 && e.activityDelta !== null ? yd.fromPartial(e.activityDelta) : void 0, t.reasoningStart = e.reasoningStart !== void 0 && e.reasoningStart !== null ? Pd.fromPartial(e.reasoningStart) : void 0, t.reasoningMessageStart = e.reasoningMessageStart !== void 0 && e.reasoningMessageStart !== null ? Id.fromPartial(e.reasoningMessageStart) : void 0, t.reasoningMessageContent = e.reasoningMessageContent !== void 0 && e.reasoningMessageContent !== null ? Rd.fromPartial(e.reasoningMessageContent) : void 0, t.reasoningMessageEnd = e.reasoningMessageEnd !== void 0 && e.reasoningMessageEnd !== null ? Bd.fromPartial(e.reasoningMessageEnd) : void 0, t.reasoningMessageChunk = e.reasoningMessageChunk !== void 0 && e.reasoningMessageChunk !== null ? Hd.fromPartial(e.reasoningMessageChunk) : void 0, t.reasoningEnd = e.reasoningEnd !== void 0 && e.reasoningEnd !== null ? Wd.fromPartial(e.reasoningEnd) : void 0, t.reasoningEncryptedValue = e.reasoningEncryptedValue !== void 0 && e.reasoningEncryptedValue !== null ? Kd.fromPartial(e.reasoningEncryptedValue) : void 0, t;
	}
};
function tf() {
	return {
		provider: void 0,
		model: void 0,
		inputTokens: void 0,
		outputTokens: void 0,
		totalTokens: void 0,
		reasoningTokens: void 0,
		cachedInputTokens: void 0,
		cacheWriteInputTokens: void 0
	};
}
var nf = {
	encode(e, t = new G()) {
		return e.provider !== void 0 && t.uint32(10).string(e.provider), e.model !== void 0 && t.uint32(18).string(e.model), e.inputTokens !== void 0 && t.uint32(24).int64(e.inputTokens), e.outputTokens !== void 0 && t.uint32(32).int64(e.outputTokens), e.totalTokens !== void 0 && t.uint32(40).int64(e.totalTokens), e.reasoningTokens !== void 0 && t.uint32(48).int64(e.reasoningTokens), e.cachedInputTokens !== void 0 && t.uint32(56).int64(e.cachedInputTokens), e.cacheWriteInputTokens !== void 0 && t.uint32(64).int64(e.cacheWriteInputTokens), t;
	},
	decode(e, t) {
		let n = e instanceof K ? e : new K(e), r = t === void 0 ? n.len : n.pos + t, i = tf();
		for (; n.pos < r;) {
			let e = n.uint32();
			switch (e >>> 3) {
				case 1:
					if (e !== 10) break;
					i.provider = n.string();
					continue;
				case 2:
					if (e !== 18) break;
					i.model = n.string();
					continue;
				case 3:
					if (e !== 24) break;
					i.inputTokens = rf(n.int64());
					continue;
				case 4:
					if (e !== 32) break;
					i.outputTokens = rf(n.int64());
					continue;
				case 5:
					if (e !== 40) break;
					i.totalTokens = rf(n.int64());
					continue;
				case 6:
					if (e !== 48) break;
					i.reasoningTokens = rf(n.int64());
					continue;
				case 7:
					if (e !== 56) break;
					i.cachedInputTokens = rf(n.int64());
					continue;
				case 8:
					if (e !== 64) break;
					i.cacheWriteInputTokens = rf(n.int64());
					continue;
			}
			if ((e & 7) == 4 || e === 0) break;
			n.skip(e & 7);
		}
		return i;
	},
	create(e) {
		return nf.fromPartial(e ?? {});
	},
	fromPartial(e) {
		let t = tf();
		return t.provider = e.provider ?? void 0, t.model = e.model ?? void 0, t.inputTokens = e.inputTokens ?? void 0, t.outputTokens = e.outputTokens ?? void 0, t.totalTokens = e.totalTokens ?? void 0, t.reasoningTokens = e.reasoningTokens ?? void 0, t.cachedInputTokens = e.cachedInputTokens ?? void 0, t.cacheWriteInputTokens = e.cacheWriteInputTokens ?? void 0, t;
	}
};
function rf(e) {
	let t = globalThis.Number(e.toString());
	if (t > globalThis.Number.MAX_SAFE_INTEGER) throw new globalThis.Error("Value is larger than Number.MAX_SAFE_INTEGER");
	if (t < globalThis.Number.MIN_SAFE_INTEGER) throw new globalThis.Error("Value is smaller than Number.MIN_SAFE_INTEGER");
	return t;
}
var af = (e) => e && typeof e == "object" ? e : void 0, of = (e) => Array.isArray(e) ? e : [], sf = () => typeof process < "u" && process.env !== void 0 && !!process.env.SUPPRESS_TRANSFORMATION_WARNINGS, cf = () => {
	sf() || console.warn("[ag-ui][proto] Dropped a content part this build does not know: the protocol has a variant this SDK predates.");
};
new Set(Object.values(C));
var lf = {
	textMessageStart: "TEXT_MESSAGE_START",
	textMessageContent: "TEXT_MESSAGE_CONTENT",
	textMessageEnd: "TEXT_MESSAGE_END",
	textMessageChunk: "TEXT_MESSAGE_CHUNK",
	toolCallStart: "TOOL_CALL_START",
	toolCallArgs: "TOOL_CALL_ARGS",
	toolCallEnd: "TOOL_CALL_END",
	toolCallChunk: "TOOL_CALL_CHUNK",
	toolCallResult: "TOOL_CALL_RESULT",
	stateSnapshot: "STATE_SNAPSHOT",
	stateDelta: "STATE_DELTA",
	messagesSnapshot: "MESSAGES_SNAPSHOT",
	activitySnapshot: "ACTIVITY_SNAPSHOT",
	activityDelta: "ACTIVITY_DELTA",
	raw: "RAW",
	custom: "CUSTOM",
	runStarted: "RUN_STARTED",
	runFinished: "RUN_FINISHED",
	runError: "RUN_ERROR",
	stepStarted: "STEP_STARTED",
	stepFinished: "STEP_FINISHED",
	reasoningStart: "REASONING_START",
	reasoningMessageStart: "REASONING_MESSAGE_START",
	reasoningMessageContent: "REASONING_MESSAGE_CONTENT",
	reasoningMessageEnd: "REASONING_MESSAGE_END",
	reasoningMessageChunk: "REASONING_MESSAGE_CHUNK",
	reasoningEnd: "REASONING_END",
	reasoningEncryptedValue: "REASONING_ENCRYPTED_VALUE",
	subagentStarted: "SUBAGENT_STARTED",
	subagentFinished: "SUBAGENT_FINISHED",
	subagentError: "SUBAGENT_ERROR"
}, uf = /* @__PURE__ */ new Set([
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9,
	10,
	11,
	12,
	13,
	14,
	15,
	16,
	17,
	18,
	19,
	20,
	21,
	22,
	23,
	24,
	25,
	26,
	27,
	28,
	29,
	30,
	31
]), df = (e) => {
	let t = af(e);
	if (t) {
		if ([
			t.data,
			t.url,
			t.file
		].filter(Boolean).length > 1) throw Error("Invalid event: source carries more than one arm");
		if (t.data) {
			let e = t.data;
			return {
				type: "data",
				value: e.value,
				mimeType: e.mimeType
			};
		}
		if (t.url) {
			let e = t.url;
			return {
				type: "url",
				value: e.value,
				mimeType: e.mimeType
			};
		}
		if (t.file) {
			let e = t.file;
			return {
				type: "file",
				value: e.value,
				provider: e.provider,
				mimeType: e.mimeType
			};
		}
	}
}, ff = (e) => {
	let t = af(e);
	if (t) {
		if ([
			t.text,
			t.image,
			t.audio,
			t.video,
			t.document
		].filter(Boolean).length > 1) throw Error("Invalid event: content part carries more than one arm");
		if (t.text) {
			let e = t.text;
			return {
				type: "text",
				id: e.id,
				text: e.text,
				metadata: e.metadata
			};
		}
		if (t.image) {
			let e = t.image;
			return e.source !== void 0 && df(e.source) === void 0 ? void 0 : {
				type: "image",
				id: e.id,
				source: df(e.source),
				metadata: e.metadata
			};
		}
		if (t.audio) {
			let e = t.audio;
			return e.source !== void 0 && df(e.source) === void 0 ? void 0 : {
				type: "audio",
				id: e.id,
				source: df(e.source),
				metadata: e.metadata
			};
		}
		if (t.video) {
			let e = t.video;
			return e.source !== void 0 && df(e.source) === void 0 ? void 0 : {
				type: "video",
				id: e.id,
				source: df(e.source),
				metadata: e.metadata
			};
		}
		if (t.document) {
			let e = t.document;
			return e.source !== void 0 && df(e.source) === void 0 ? void 0 : {
				type: "document",
				id: e.id,
				source: df(e.source),
				metadata: e.metadata
			};
		}
	}
}, pf = /* @__PURE__ */ new Set(["activity"]), mf = /* @__PURE__ */ new Set(["user", "tool"]), hf = /* @__PURE__ */ new Set([
	"developer",
	"system",
	"assistant",
	"user",
	"tool",
	"activity",
	"reasoning"
]), gf = (e) => {
	let t = af(e) ?? {}, n = { ...t }, r = typeof t.role == "string" ? t.role : "", i = hf.has(r), a = i ? mf.has(r) : of(t.contentParts).length > 0, o = i ? pf.has(r) : !a && t.activityContent !== void 0;
	if (!i && (t.content === void 0 ? 0 : 1) + +(of(t.contentParts).length > 0) + (t.activityContent === void 0 ? 0 : 1) > 1) throw Error("Invalid event: message carries more than one content form");
	if (i) {
		if (!a && of(t.contentParts).length > 0) throw Error("Invalid event: message carries content parts for a role that has none");
		if (t.activityContent !== void 0 && !o) throw Error("Invalid event: message carries activity content for a non-activity role");
		if (o && t.content !== void 0) throw Error("Invalid event: activity content cannot ride with other content forms");
		if (a && t.content !== void 0 && of(t.contentParts).length > 0) throw Error("Invalid event: message carries both string content and content parts");
	}
	return a && t.content === void 0 && (n.content = of(t.contentParts).map((e) => {
		let t = ff(e);
		return t === void 0 && cf(), t;
	}).filter((e) => e !== void 0)), o && t.activityContent !== void 0 && (n.content = t.activityContent), delete n.activityContent, delete n.contentParts, of(t.toolCalls).length === 0 && delete n.toolCalls, Object.keys(n).forEach((e) => {
		n[e] === void 0 && delete n[e];
	}), n;
}, _f = (e) => {
	if (Array.isArray(e)) {
		for (let t of e) _f(t);
		return;
	}
	let t = af(e);
	if (t) for (let e of Object.keys(t)) t[e] === void 0 ? delete t[e] : _f(t[e]);
}, vf = (e) => {
	let t = af(e);
	if (!t) return;
	let n = {};
	return t.threadId !== void 0 && (n.threadId = t.threadId), t.runId !== void 0 && (n.runId = t.runId), t.protocolVersion !== void 0 && (n.protocolVersion = t.protocolVersion), t.parentRunId !== void 0 && (n.parentRunId = t.parentRunId), t.state !== void 0 && (n.state = t.state), n.messages = of(t.messages).map(gf).filter((e) => e !== void 0), n.tools = of(t.tools), n.context = of(t.context), t.forwardedProps !== void 0 && (n.forwardedProps = t.forwardedProps), n.resume = of(t.resume), n;
}, yf = {
	TextMessageStartEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	BaseEvent: {
		singular: /* @__PURE__ */ new Set([3, 4]),
		descend: {},
		google: {
			3: "google.protobuf.Value",
			4: "google.protobuf.Struct"
		}
	},
	TextMessageContentEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	TextMessageEndEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	ToolCallStartEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	ToolCallArgsEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	ToolCallEndEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	StateSnapshotEvent: {
		singular: /* @__PURE__ */ new Set([1, 2]),
		descend: { 1: "BaseEvent" },
		google: { 2: "google.protobuf.Value" }
	},
	StateDeltaEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: {
			1: "BaseEvent",
			2: "JsonPatchOperation"
		}
	},
	JsonPatchOperation: {
		singular: /* @__PURE__ */ new Set([4]),
		descend: {},
		google: { 4: "google.protobuf.Value" }
	},
	MessagesSnapshotEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: {
			1: "BaseEvent",
			2: "Message"
		}
	},
	Message: {
		singular: /* @__PURE__ */ new Set([9, 13]),
		descend: {
			5: "ToolCall",
			8: "InputContent"
		},
		google: {
			9: "google.protobuf.Struct",
			13: "google.protobuf.Struct"
		}
	},
	ToolCall: {
		singular: /* @__PURE__ */ new Set([3, 4]),
		descend: {},
		google: { 4: "google.protobuf.Struct" }
	},
	InputContent: {
		singular: /* @__PURE__ */ new Set([
			1,
			2,
			3,
			4,
			5
		]),
		descend: {
			1: "TextInputPart",
			2: "ImageInputPart",
			3: "AudioInputPart",
			4: "VideoInputPart",
			5: "DocumentInputPart"
		},
		arms: /* @__PURE__ */ new Set([
			1,
			2,
			3,
			4,
			5
		])
	},
	TextInputPart: {
		singular: /* @__PURE__ */ new Set([3]),
		descend: {},
		google: { 3: "google.protobuf.Value" }
	},
	ImageInputPart: {
		singular: /* @__PURE__ */ new Set([1, 2]),
		descend: { 1: "InputContentSource" },
		google: { 2: "google.protobuf.Value" }
	},
	InputContentSource: {
		singular: /* @__PURE__ */ new Set([
			1,
			2,
			3
		]),
		descend: {},
		arms: /* @__PURE__ */ new Set([
			1,
			2,
			3
		])
	},
	AudioInputPart: {
		singular: /* @__PURE__ */ new Set([1, 2]),
		descend: { 1: "InputContentSource" },
		google: { 2: "google.protobuf.Value" }
	},
	VideoInputPart: {
		singular: /* @__PURE__ */ new Set([1, 2]),
		descend: { 1: "InputContentSource" },
		google: { 2: "google.protobuf.Value" }
	},
	DocumentInputPart: {
		singular: /* @__PURE__ */ new Set([1, 2]),
		descend: { 1: "InputContentSource" },
		google: { 2: "google.protobuf.Value" }
	},
	RawEvent: {
		singular: /* @__PURE__ */ new Set([1, 2]),
		descend: { 1: "BaseEvent" },
		google: { 2: "google.protobuf.Value" }
	},
	CustomEvent: {
		singular: /* @__PURE__ */ new Set([1, 3]),
		descend: { 1: "BaseEvent" },
		google: { 3: "google.protobuf.Value" }
	},
	RunStartedEvent: {
		singular: /* @__PURE__ */ new Set([1, 5]),
		descend: {
			1: "BaseEvent",
			5: "RunAgentInput"
		}
	},
	RunAgentInput: {
		singular: /* @__PURE__ */ new Set([4, 8]),
		descend: {
			5: "Message",
			6: "Tool",
			9: "ResumeEntry"
		},
		google: {
			4: "google.protobuf.Value",
			8: "google.protobuf.Value"
		}
	},
	Tool: {
		singular: /* @__PURE__ */ new Set([3, 4]),
		descend: {},
		google: {
			3: "google.protobuf.Value",
			4: "google.protobuf.Struct"
		}
	},
	ResumeEntry: {
		singular: /* @__PURE__ */ new Set([3, 4]),
		descend: {},
		google: {
			3: "google.protobuf.Value",
			4: "google.protobuf.Struct"
		}
	},
	RunFinishedEvent: {
		singular: /* @__PURE__ */ new Set([1, 4]),
		descend: {
			1: "BaseEvent",
			6: "Interrupt"
		},
		google: { 4: "google.protobuf.Value" }
	},
	Interrupt: {
		singular: /* @__PURE__ */ new Set([5, 7]),
		descend: {},
		google: {
			5: "google.protobuf.Value",
			7: "google.protobuf.Value"
		}
	},
	RunErrorEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	StepStartedEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	StepFinishedEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	TextMessageChunkEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	ToolCallChunkEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	SubagentStartedEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	SubagentFinishedEvent: {
		singular: /* @__PURE__ */ new Set([1, 3]),
		descend: { 1: "BaseEvent" },
		google: { 3: "google.protobuf.Value" }
	},
	SubagentErrorEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	ToolCallResultEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: {
			1: "BaseEvent",
			7: "InputContent"
		}
	},
	ActivitySnapshotEvent: {
		singular: /* @__PURE__ */ new Set([1, 5]),
		descend: { 1: "BaseEvent" },
		google: { 5: "google.protobuf.Struct" }
	},
	ActivityDeltaEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: {
			1: "BaseEvent",
			5: "JsonPatchOperation"
		}
	},
	ReasoningStartEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	ReasoningMessageStartEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	ReasoningMessageContentEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	ReasoningMessageEndEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	ReasoningMessageChunkEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	ReasoningEndEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	ReasoningEncryptedValueEvent: {
		singular: /* @__PURE__ */ new Set([1]),
		descend: { 1: "BaseEvent" }
	},
	"google.protobuf.Struct": {
		singular: /* @__PURE__ */ new Set(),
		descend: { 1: "google.protobuf.Struct.FieldsEntry" }
	},
	"google.protobuf.Struct.FieldsEntry": {
		singular: /* @__PURE__ */ new Set([2]),
		descend: { 2: "google.protobuf.Value" }
	},
	"google.protobuf.Value": {
		singular: /* @__PURE__ */ new Set([5, 6]),
		descend: {
			5: "google.protobuf.Struct",
			6: "google.protobuf.ListValue"
		},
		arms: /* @__PURE__ */ new Set([
			1,
			2,
			3,
			4,
			5,
			6
		]),
		armWireTypes: {
			1: 0,
			2: 1,
			3: 2,
			4: 0,
			5: 2,
			6: 2
		}
	},
	"google.protobuf.ListValue": {
		singular: /* @__PURE__ */ new Set(),
		descend: { 1: "google.protobuf.Value" }
	}
}, bf = {
	1: "TextMessageStartEvent",
	2: "TextMessageContentEvent",
	3: "TextMessageEndEvent",
	4: "ToolCallStartEvent",
	5: "ToolCallArgsEvent",
	6: "ToolCallEndEvent",
	7: "StateSnapshotEvent",
	8: "StateDeltaEvent",
	9: "MessagesSnapshotEvent",
	10: "RawEvent",
	11: "CustomEvent",
	12: "RunStartedEvent",
	13: "RunFinishedEvent",
	14: "RunErrorEvent",
	15: "StepStartedEvent",
	16: "StepFinishedEvent",
	17: "TextMessageChunkEvent",
	18: "ToolCallChunkEvent",
	19: "SubagentStartedEvent",
	20: "SubagentFinishedEvent",
	21: "SubagentErrorEvent",
	22: "ToolCallResultEvent",
	23: "ActivitySnapshotEvent",
	24: "ActivityDeltaEvent",
	25: "ReasoningStartEvent",
	26: "ReasoningMessageStartEvent",
	27: "ReasoningMessageContentEvent",
	28: "ReasoningMessageEndEvent",
	29: "ReasoningMessageChunkEvent",
	30: "ReasoningEndEvent",
	31: "ReasoningEncryptedValueEvent"
};
function xf(e, t) {
	let n = 0, r = 0;
	for (;;) {
		if (t.offset >= e.length) throw Error("Invalid event");
		let i = e[t.offset++];
		if (r < 28 ? n += (i & 127) * 2 ** r : r === 28 && (n += (i & 15) * 2 ** 28), r += 7, !(i & 128)) return n;
	}
}
function Sf(e, t) {
	let n = { offset: 0 }, r = 0, i = 0;
	for (; n.offset < e.length;) {
		let a = xf(e, n), o = Math.floor(a / 8), s = a % 8;
		if (o === 0) throw Error("Invalid event");
		if (s === 3) r += 1;
		else if (s === 4) {
			if (--r, r < 0) throw Error("Invalid event");
		} else {
			if (s === 0) xf(e, n);
			else if (s === 1) n.offset += 8;
			else if (s === 2) {
				let a = xf(e, n);
				if (n.offset + a > e.length) throw Error("Invalid event");
				if (r === 0) {
					if (t.arms?.has(o)) {
						if (i !== 0 && i !== o) throw Error("Invalid event");
						i = o;
					}
					let r = t.descend[o];
					if (r !== void 0) {
						let t = yf[r];
						t !== void 0 && Sf(e.subarray(n.offset, n.offset + a), t);
					}
				}
				n.offset += a;
			} else if (s === 5) n.offset += 4;
			else throw Error("Invalid event");
			if (n.offset > e.length) throw Error("Invalid event");
		}
	}
	if (r !== 0) throw Error("Invalid event");
}
function Cf(e) {
	let t = /* @__PURE__ */ new Set(), n = { offset: 0 }, r = 0;
	for (; n.offset < e.length;) {
		let i = xf(e, n), a = Math.floor(i / 8), o = i % 8;
		if (a === 0) throw Error("Invalid event");
		if (o === 3) r += 1;
		else if (o === 4) {
			if (--r, r < 0) throw Error("Invalid event");
		} else {
			if (r === 0 && uf.has(a)) {
				if (t.size > 0 && !t.has(a)) throw Error("Invalid event");
				t.add(a);
			}
			if (o === 0) xf(e, n);
			else if (o === 1) n.offset += 8;
			else if (o === 2) {
				let t = xf(e, n);
				if (n.offset + t > e.length) throw Error("Invalid event");
				if (r === 0) {
					let r = bf[a];
					if (r !== void 0) {
						let i = yf[r];
						i !== void 0 && Sf(e.subarray(n.offset, n.offset + t), i);
					}
				}
				n.offset += t;
			} else if (o === 5) n.offset += 4;
			else throw Error("Invalid event");
			if (n.offset > e.length) throw Error("Invalid event");
		}
	}
	if (r !== 0) throw Error("Invalid event");
}
function wf(e) {
	if (e.length === 1) return e[0];
	let t = new Uint8Array(e.reduce((e, t) => e + t.length, 0)), n = 0;
	for (let r of e) t.set(r, n), n += r.length;
	return t;
}
function Tf(e, t) {
	let n = new K(e), r = [], i = /* @__PURE__ */ new Map(), a, o = !1;
	for (; n.pos < n.len;) {
		let s = n.pos, [c, l] = n.tag(), u = l === 2 ? n.bytes() : void 0;
		u === void 0 && n.skip(l, c);
		let d = t.arms?.has(c) && l === (t.armWireTypes?.[c] ?? 2);
		if (d) {
			if (a !== void 0 && a !== c) {
				let e = i.get(a);
				e !== void 0 && (r[e] = void 0), i.delete(a), o = !0;
			}
			if (a = c, !t.singular.has(c)) {
				let e = i.get(c);
				e !== void 0 && (r[e] = void 0, i.delete(c), o = !0);
			}
		}
		let f = t.descend[c] ?? t.google?.[c], p = u !== void 0 && (t.singular.has(c) || f !== void 0), m = i.get(c), h = m === void 0 ? void 0 : r[m]?.payloads;
		p && t.singular.has(c) && h !== void 0 ? (h.push(u), o = !0) : ((p || d) && i.set(c, r.length), r.push({
			number: c,
			raw: e.subarray(s, n.pos),
			...p && { payloads: [u] },
			child: f === void 0 ? void 0 : yf[f]
		}));
	}
	let s = [];
	for (let e of r) if (e !== void 0) {
		if (e.payloads !== void 0) {
			let t = wf(e.payloads), n = e.child === void 0 ? t : Tf(t, e.child);
			if (e.payloads.length > 1 || n !== t) {
				s.push(new G().uint32(e.number * 8 + 2).bytes(n).finish()), o = !0;
				continue;
			}
		}
		s.push(e.raw);
	}
	return o ? wf(s) : e;
}
var Ef = class extends Error {
	constructor(e = "Unknown event type") {
		super(e), this.name = "AGUIUnknownEventTypeError";
	}
};
function Df(e, t, n, r) {
	let i = 0, a = 0, o = 0;
	for (;;) {
		if (t.offset >= e.length || o >= n) return -1;
		let s = e[t.offset++];
		if (o += 1, o === n && s > r) return -1;
		if (i += (s & 127) * 2 ** a, a += 7, !(s & 128)) return i;
	}
}
var Of = (e, t) => Df(e, t, 5, 15), kf = (e, t) => Df(e, t, 10, 1);
function Af(e) {
	let t = { offset: 0 }, n = [];
	for (; t.offset < e.length;) {
		let r = Of(e, t);
		if (r < 0) return !1;
		let i = Math.floor(r / 8), a = r % 8;
		if (i === 0) return !1;
		if (a === 3) n.push(i);
		else if (a === 4) {
			if (n.pop() !== i) return !1;
		} else if (a === 0) {
			if (kf(e, t) < 0) return !1;
		} else if (a === 1) t.offset += 8;
		else if (a === 5) t.offset += 4;
		else if (a === 2) {
			let n = Of(e, t);
			if (n < 0 || t.offset + n > e.length) return !1;
			t.offset += n;
		} else return !1;
		if (t.offset > e.length) return !1;
	}
	return n.length === 0;
}
function jf(e) {
	let t = { offset: 0 }, n = [], r = 0;
	for (; t.offset < e.length;) {
		let i = Of(e, t);
		if (i < 0) return !1;
		let a = Math.floor(i / 8), o = i % 8;
		if (a === 0) return !1;
		let s = n.length === 0;
		if (o === 3) {
			if (s && uf.has(a)) return !1;
			n.push(a);
		} else if (o === 4) {
			if (n.pop() !== a) return !1;
		} else if (o === 0) {
			if (s && uf.has(a) || kf(e, t) < 0) return !1;
		} else if (o === 1) {
			if (s && uf.has(a)) return !1;
			t.offset += 8;
		} else if (o === 5) {
			if (s && uf.has(a)) return !1;
			t.offset += 4;
		} else if (o === 2) {
			let n = Of(e, t);
			if (n < 0 || t.offset + n > e.length) return !1;
			if (s) {
				if (uf.has(a) || !Af(e.subarray(t.offset, t.offset + n))) return !1;
				r += 1;
			}
			t.offset += n;
		} else return !1;
		if (t.offset > e.length) return !1;
	}
	return n.length === 0 && r > 0;
}
function Mf(e) {
	Cf(e);
	let t = ef.decode(Tf(e, {
		singular: uf,
		descend: bf
	})), n = Object.entries(t).filter(([, e]) => e !== void 0);
	if (n.length !== 1) throw n.length === 0 && jf(e) ? new Ef() : Error("Invalid event");
	let r = n[0], i = lf[r[0]];
	if (i === void 0) throw Error("Invalid event");
	let a = r[1], o = af(a.baseEvent);
	if (!o) throw Error("Invalid event");
	let s = Wu[o.type];
	if (s !== i) throw Error("Invalid event: envelope carries " + i + " but the base event declares " + String(s));
	if (a.type = i, a.timestamp = o.timestamp, a.rawEvent = o.rawEvent, o.metadata !== void 0 && (a.metadata = o.metadata), delete a.baseEvent, a.type === "MESSAGES_SNAPSHOT" && Array.isArray(a.messages) && (a.messages = a.messages.map(gf).filter((e) => e !== void 0)), a.type === "RUN_FINISHED") {
		let e = a, t = typeof e.outcome == "string" && e.outcome !== "" ? e.outcome : void 0, n = {};
		n.pendingToolCallIds = e.pendingToolCallIds, delete e.pendingToolCallIds, n.interrupts = e.interrupts, delete e.interrupts, delete e.outcome, t === void 0 && (of(n.pendingToolCallIds).length > 0 && (e.pendingToolCallIds = n.pendingToolCallIds), of(n.interrupts).length > 0 && (e.interrupts = n.interrupts)), t === "success" && (e.outcome = {
			type: "success",
			...of(n.pendingToolCallIds).length > 0 ? { pendingToolCallIds: n.pendingToolCallIds } : {},
			...of(n.interrupts).length > 0 ? { interrupts: n.interrupts } : {}
		}), t === "interrupt" && (e.outcome = {
			type: "interrupt",
			interrupts: of(n.interrupts),
			...of(n.pendingToolCallIds).length > 0 ? { pendingToolCallIds: n.pendingToolCallIds } : {}
		}), t === "cancelled" && (e.outcome = {
			type: "cancelled",
			...of(n.pendingToolCallIds).length > 0 ? { pendingToolCallIds: n.pendingToolCallIds } : {},
			...of(n.interrupts).length > 0 ? { interrupts: n.interrupts } : {}
		}), t !== void 0 && ![
			"success",
			"interrupt",
			"cancelled"
		].includes(t) && (e.outcome = {
			type: t,
			...of(n.pendingToolCallIds).length > 0 ? { pendingToolCallIds: n.pendingToolCallIds } : {},
			...of(n.interrupts).length > 0 ? { interrupts: n.interrupts } : {}
		});
	}
	if (a.type === "SUBAGENT_FINISHED") {
		let e = a, t = typeof e.outcome == "string" && e.outcome !== "" ? e.outcome : void 0, n = {};
		n.interruptIds = e.interruptIds, delete e.interruptIds, delete e.outcome, t === void 0 && of(n.interruptIds).length > 0 && (e.interruptIds = n.interruptIds), t === "success" && (e.outcome = {
			type: "success",
			...of(n.interruptIds).length > 0 ? { interruptIds: n.interruptIds } : {}
		}), t === "suspended" && (e.outcome = {
			type: "suspended",
			...of(n.interruptIds).length > 0 ? { interruptIds: n.interruptIds } : {}
		}), t !== void 0 && !["success", "suspended"].includes(t) && (e.outcome = {
			type: t,
			...of(n.interruptIds).length > 0 ? { interruptIds: n.interruptIds } : {}
		});
	}
	if (a.type === "STATE_DELTA" && Array.isArray(a.delta) && (a.delta = a.delta.map((e) => {
		let t = au[e.op];
		return e.op = typeof t == "string" && t !== "UNRECOGNIZED" ? t.toLowerCase() : String(e.op), Object.keys(e).forEach((t) => {
			e[t] === void 0 && delete e[t];
		}), e;
	})), a.type === "ACTIVITY_DELTA" && Array.isArray(a.patch) && (a.patch = a.patch.map((e) => {
		let t = au[e.op];
		return e.op = typeof t == "string" && t !== "UNRECOGNIZED" ? t.toLowerCase() : String(e.op), Object.keys(e).forEach((t) => {
			e[t] === void 0 && delete e[t];
		}), e;
	})), a.type === "RUN_FINISHED" && Array.isArray(a.usage) && a.usage.length === 0 && delete a.usage, a.type === "RUN_ERROR" && Array.isArray(a.usage) && a.usage.length === 0 && delete a.usage, a.type === "TOOL_CALL_RESULT") {
		let e = a;
		if (e.content !== void 0 && of(e.contentParts).length > 0) throw Error("Invalid event: content carries both string content and content parts");
		e.content === void 0 && (e.content = of(e.contentParts).map((e) => {
			let t = ff(e);
			return t === void 0 && cf(), t;
		}).filter((e) => e !== void 0)), delete e.contentParts;
	}
	return a.type === "RUN_STARTED" && a.input !== void 0 && (a.input = vf(a.input)), _f(a), a;
}
// node_modules/compare-versions/lib/esm/utils.js
var Nf = /^[v^~<>=]*?(\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+))?(?:-([\da-z\-]+(?:\.[\da-z\-]+)*))?(?:\+[\da-z\-]+(?:\.[\da-z\-]+)*)?)?)?$/i, Pf = (e) => {
	if (typeof e != "string") throw TypeError("Invalid argument expected string");
	let t = e.match(Nf);
	if (!t) throw Error(`Invalid argument not valid semver ('${e}' received)`);
	return t.shift(), t;
}, Ff = (e) => e === "*" || e === "x" || e === "X", If = (e) => {
	let t = parseInt(e, 10);
	return isNaN(t) ? e : t;
}, Lf = (e, t) => typeof e == typeof t ? [e, t] : [String(e), String(t)], Rf = (e, t) => {
	if (Ff(e) || Ff(t)) return 0;
	let [n, r] = Lf(If(e), If(t));
	return n > r ? 1 : n < r ? -1 : 0;
}, zf = (e, t) => {
	for (let n = 0; n < Math.max(e.length, t.length); n++) {
		let r = Rf(e[n] || "0", t[n] || "0");
		if (r !== 0) return r;
	}
	return 0;
}, Bf = (e, t) => {
	let n = Pf(e), r = Pf(t), i = n.pop(), a = r.pop(), o = zf(n, r);
	return o === 0 ? i && a ? zf(i.split("."), a.split(".")) : i || a ? i ? -1 : 1 : 0 : o;
}, Vf = (e) => typeof e == "string" && /^[v\d]/.test(e) && Nf.test(e), Hf = "@ag-ui/client";
function Uf(e) {
	if (!e.metadata || !Object.prototype.hasOwnProperty.call(e.metadata, "@ag-ui/client")) return;
	let t = e.metadata?.[Hf];
	if (!t || typeof t != "object" || Array.isArray(t)) return [];
	if (!Object.prototype.hasOwnProperty.call(t, "authoritativeActivityTypes")) return;
	let n = t.authoritativeActivityTypes;
	return n === null ? null : Array.isArray(n) && n.every((e) => typeof e == "string") ? n : [];
}
var Z = (e) => {
	if (typeof structuredClone == "function") return structuredClone(e);
	try {
		return JSON.parse(JSON.stringify(e));
	} catch {
		return Array.isArray(e) ? [...e] : { ...e };
	}
};
function Wf() {
	return S();
}
function Gf(e) {
	return e instanceof TypeError && /read[- ]?only|not extensible|cannot add property|cannot delete property|can't be deleted|unable to delete property|object is frozen|is not writable/i.test(e.message);
}
function Kf(e) {
	if (Object.freeze(e), typeof e == "object" && e) for (let t of Object.values(e)) typeof t == "object" && t && !Object.isFrozen(t) && Kf(t);
	return e;
}
var qf = 524288;
function Jf(e, t, n) {
	let r = 0, i = [e, t], a = /* @__PURE__ */ new WeakSet();
	for (; i.length > 0;) {
		let e = i.pop();
		if (typeof e == "string") {
			if (r += e.length, r > n) return !0;
		} else if (typeof e == "object" && e) {
			if (a.has(e)) continue;
			if (a.add(e), Array.isArray(e)) for (let t = 0; t < e.length; t++) i.push(e[t]);
			else {
				let t = Object.keys(e);
				for (let a = 0; a < t.length; a++) {
					let o = t[a];
					if (r += o.length, r > n) return !0;
					i.push(e[o]);
				}
			}
		}
	}
	return !1;
}
async function Q(e, t, n, r) {
	let i = typeof process < "u" && process.env !== void 0, a = i && !!process.env.VITEST_WORKER_ID, o = i && !!process.env.VITEST_WORKER_ID, s = o && !Jf(t, n, qf), c = s ? Z(t) : t, l = s ? Z(n) : n, u = !1, d = !1, f;
	for (let t of e) try {
		s && (Kf(c), Kf(l));
		let e = await r(t, c, l);
		if (e === void 0) continue;
		let n = !1;
		if (e.messages !== void 0 && e.messages !== c && (c = Z(e.messages), u = !0, n = !0), e.state !== void 0 && e.state !== l && (l = Z(e.state), d = !0, n = !0), s && n && Jf(c, l, qf) && (s = !1), f = e.stopPropagation, f === !0) break;
	} catch (e) {
		if (a && e instanceof TypeError) throw e;
		s && o && Gf(e) ? console.error("AG-UI: Subscriber attempted to mutate frozen inputs in-place. Return mutations via AgentStateMutation instead of mutating directly.", e) : console.error("Subscriber error:", e);
		continue;
	}
	return {
		...u ? { messages: Object.isFrozen(c) ? Z(c) : c } : {},
		...d ? { state: Object.isFrozen(l) ? Z(l) : l } : {},
		...f === void 0 ? {} : { stopPropagation: f }
	};
}
function Yf(e) {
	if (!e) return {
		enabled: !1,
		events: !1,
		lifecycle: !1,
		verbose: !1
	};
	if (e === !0) return {
		enabled: !0,
		events: !0,
		lifecycle: !0,
		verbose: !0
	};
	let t = e.events ?? !0, n = e.lifecycle ?? !0, r = e.verbose ?? !1;
	return {
		enabled: t || n,
		events: t,
		lifecycle: n,
		verbose: r
	};
}
function Xf(e) {
	if (e instanceof Zf) return e;
	if (e === !0) return new Zf(Yf(!0));
}
var Zf = class {
	constructor(e) {
		this.config = e;
	}
	event(e, t, n, r) {
		this.config.events && (this.config.verbose ? console.debug(`[${e}] ${t}`, typeof n == "string" ? n : JSON.stringify(n)) : console.debug(`[${e}] ${t}`, r ?? n));
	}
	lifecycle(e, t, n) {
		this.config.lifecycle && (n ? console.debug(`[${e}] ${t}`, n) : console.debug(`[${e}] ${t}`));
	}
	get eventsEnabled() {
		return this.config.events;
	}
	get lifecycleEnabled() {
		return this.config.lifecycle;
	}
	get enabled() {
		return this.config.enabled;
	}
};
function Qf(e) {
	return e.enabled ? new Zf(e) : void 0;
}
function $f(e, t, n) {
	if (t) {
		let r = e.find((e) => e.id === t);
		if (r?.role === "assistant") return r;
		r && console.warn(`TOOL_CALL_START: parentMessageId '${t}' matches a '${r.role}' message, not assistant — falling back to toolCallId`);
		let i = {
			id: r ? n : t,
			role: "assistant",
			toolCalls: []
		};
		return e.push(i), i;
	}
	let r = {
		id: n,
		role: "assistant",
		toolCalls: []
	};
	return e.push(r), r;
}
function ep(e, t) {
	return !e || t.metadata === void 0 ? !1 : (e.metadata = oe(e.metadata, Z(t.metadata)), !0);
}
var tp = (e, t, n, r, i) => {
	let a = Xf(i), o = Z(n.messages), s = Z(e.state), c = {}, l = [], u = /* @__PURE__ */ new Set(), d = (e) => {
		let t = e.outcome?.type === "success" ? e.outcome.pendingToolCallIds : void 0;
		return t !== void 0 && t.length > 0 ? [...t] : l.filter((e) => !u.has(e));
	}, f = (e) => {
		e.messages !== void 0 && (o = e.messages, c.messages = e.messages), e.state !== void 0 && (s = e.state, c.state = e.state);
	}, p = () => {
		let e = Z(c);
		return c = {}, e.messages !== void 0 || e.state !== void 0 ? O(e) : Ut;
	};
	return t.pipe(Nn(async (t) => {
		let i = await Q(r, o, s, (r, i, a) => r.onEvent?.({
			event: t,
			agent: n,
			input: e,
			messages: i,
			state: a
		}));
		if (f(i), i.stopPropagation === !0 ? a?.event("APPLY", "Event dropped:", t, {
			type: t.type,
			reason: "stopPropagation by subscriber"
		}) : a?.event("APPLY", "Event applied:", t, {
			type: t.type,
			subscribers: r.length
		}), i.stopPropagation === !0) return p();
		switch (t.type) {
			case C.TEXT_MESSAGE_START: {
				let i = await Q(r, o, s, (r, i, a) => r.onTextMessageStartEvent?.({
					event: t,
					messages: i,
					state: a,
					agent: n,
					input: e
				}));
				if (f(i), i.stopPropagation !== !0) {
					let { messageId: e, role: n = "assistant", name: r, subagentRunId: i } = t, a = o.find((t) => t.id === e);
					if (a?.role === "activity") return console.warn(`TEXT_MESSAGE_START: Message '${e}' is an activity message — message ids must be unique across activity and text messages`), p();
					let s = a;
					if (!s) {
						let t = {
							id: e,
							role: n,
							content: "",
							...r !== void 0 && { name: r },
							...i != null && { subagentRunId: i }
						};
						o.push(t), s = t;
					}
					let c = ep(s, t);
					(!a || c) && f({ messages: o });
				}
				return p();
			}
			case C.TEXT_MESSAGE_CONTENT: {
				let { messageId: i, delta: a } = t, c = o.find((e) => e.id === i);
				if (!c) return console.warn(`TEXT_MESSAGE_CONTENT: No message found with ID '${i}'`), p();
				if (c.role === "activity") return console.warn(`TEXT_MESSAGE_CONTENT: Message '${i}' is an activity message — message ids must be unique across activity and text messages`), p();
				let l = await Q(r, o, s, (r, i, a) => r.onTextMessageContentEvent?.({
					event: t,
					messages: i,
					state: a,
					agent: n,
					input: e,
					textMessageBuffer: typeof c.content == "string" ? c.content : ""
				}));
				return f(l), l.stopPropagation !== !0 && (c.content = `${typeof c.content == "string" ? c.content : ""}${a}`, ep(c, t), f({ messages: o })), p();
			}
			case C.TEXT_MESSAGE_END: {
				let { messageId: i } = t, a = o.find((e) => e.id === i);
				if (!a) return console.warn(`TEXT_MESSAGE_END: No message found with ID '${i}'`), p();
				if (a.role === "activity") return console.warn(`TEXT_MESSAGE_END: Message '${i}' is an activity message — message ids must be unique across activity and text messages`), p();
				let c = await Q(r, o, s, (r, i, o) => r.onTextMessageEndEvent?.({
					event: t,
					messages: i,
					state: o,
					agent: n,
					input: e,
					textMessageBuffer: typeof a.content == "string" ? a.content : ""
				}));
				return f(c), c.stopPropagation !== !0 && ep(a, t) && f({ messages: o }), await Promise.all(r.map((t) => {
					t.onNewMessage?.({
						message: a,
						messages: o,
						state: s,
						agent: n,
						input: e
					});
				})), p();
			}
			case C.TOOL_CALL_START: {
				let i = await Q(r, o, s, (r, i, a) => r.onToolCallStartEvent?.({
					event: t,
					messages: i,
					state: a,
					agent: n,
					input: e
				}));
				if (f(i), i.stopPropagation !== !0) {
					let { toolCallId: e, toolCallName: n, parentMessageId: r, subagentRunId: i } = t;
					l.includes(e) || l.push(e);
					let a = o.find((t) => t.toolCalls?.some((t) => t.id === e))?.toolCalls?.find((t) => t.id === e);
					if (a) {
						let r = a.function.name !== n;
						return r && (console.warn(`TOOL_CALL_START: tool call '${e}' already exists with name '${a.function.name}' — updating it to '${n}'`), a.function.name = n), (ep(a, t) || r) && f({ messages: o }), p();
					}
					let s = new Set(o.map((e) => e.id)), c = $f(o, r, e);
					!s.has(c.id) && i != null && c.subagentRunId === void 0 && (c.subagentRunId = i), c.toolCalls ??= [];
					let u = {
						id: e,
						type: "function",
						function: {
							name: n,
							arguments: ""
						}
					};
					c.toolCalls.push(u), ep(u, t), f({ messages: o });
				}
				return p();
			}
			case C.TOOL_CALL_ARGS: {
				let { toolCallId: i, delta: a } = t, c = o.find((e) => e.toolCalls?.some((e) => e.id === i));
				if (!c) return console.warn(`TOOL_CALL_ARGS: No message found containing tool call with ID '${i}'`), p();
				let l = c.toolCalls?.find((e) => e.id === i);
				if (!l) return console.warn(`TOOL_CALL_ARGS: No tool call found with ID '${i}'`), p();
				let u = await Q(r, o, s, (r, i, a) => {
					let o = l.function.arguments, s = l.function.name, c = {};
					try {
						c = Hn(o);
					} catch {}
					return r.onToolCallArgsEvent?.({
						event: t,
						messages: i,
						state: a,
						agent: n,
						input: e,
						toolCallBuffer: o,
						toolCallName: s,
						partialToolCallArgs: c
					});
				});
				return f(u), u.stopPropagation !== !0 && (l.function.arguments += a, ep(l, t), f({ messages: o })), p();
			}
			case C.TOOL_CALL_END: {
				let { toolCallId: i } = t, a = o.find((e) => e.toolCalls?.some((e) => e.id === i));
				if (!a) return console.warn(`TOOL_CALL_END: No message found containing tool call with ID '${i}'`), p();
				let c = a.toolCalls?.find((e) => e.id === i);
				if (!c) return console.warn(`TOOL_CALL_END: No tool call found with ID '${i}'`), p();
				let l = await Q(r, o, s, (r, i, a) => {
					let o = c.function.arguments, s = c.function.name, l = {};
					try {
						l = JSON.parse(o);
					} catch {}
					return r.onToolCallEndEvent?.({
						event: t,
						messages: i,
						state: a,
						agent: n,
						input: e,
						toolCallName: s,
						toolCallArgs: l
					});
				});
				return f(l), l.stopPropagation !== !0 && ep(c, t) && f({ messages: o }), await Promise.all(r.map((t) => {
					t.onNewToolCall?.({
						toolCall: c,
						messages: o,
						state: s,
						agent: n,
						input: e
					});
				})), p();
			}
			case C.TOOL_CALL_RESULT: {
				let i = await Q(r, o, s, (r, i, a) => r.onToolCallResultEvent?.({
					event: t,
					messages: i,
					state: a,
					agent: n,
					input: e
				}));
				if (f(i), i.stopPropagation !== !0) {
					let { messageId: i, toolCallId: a, content: c, role: l, subagentRunId: d } = t;
					u.add(a);
					let p = {
						id: i,
						toolCallId: a,
						role: l || "tool",
						content: c,
						...d != null && { subagentRunId: d }
					};
					ep(p, t);
					let m = o.findIndex((e) => e.role === "assistant" && e.toolCalls?.some((e) => e.id === a));
					if (m === -1) o.push(p);
					else {
						let e = m + 1;
						for (; e < o.length && o[e].role === "tool";) e++;
						o.splice(e, 0, p);
					}
					await Promise.all(r.map((t) => {
						t.onNewMessage?.({
							message: p,
							messages: o,
							state: s,
							agent: n,
							input: e
						});
					})), f({ messages: o });
				}
				return p();
			}
			case C.STATE_SNAPSHOT: {
				let i = await Q(r, o, s, (r, i, a) => r.onStateSnapshotEvent?.({
					event: t,
					messages: i,
					state: a,
					agent: n,
					input: e
				}));
				if (f(i), i.stopPropagation !== !0) {
					let { snapshot: e } = t;
					s = e, f({ state: s });
				}
				return p();
			}
			case C.STATE_DELTA: {
				let i = await Q(r, o, s, (r, i, a) => r.onStateDeltaEvent?.({
					event: t,
					messages: i,
					state: a,
					agent: n,
					input: e
				}));
				if (f(i), i.stopPropagation !== !0) {
					let { delta: e } = t;
					try {
						s = He.applyPatch(s, e, !0, !1).newDocument, f({ state: s });
					} catch (t) {
						let n = t instanceof Error ? t.message : String(t);
						console.warn(`Failed to apply state patch:\nCurrent state: ${JSON.stringify(s, null, 2)}\nPatch operations: ${JSON.stringify(e, null, 2)}\nError: ${n}`);
					}
				}
				return p();
			}
			case C.MESSAGES_SNAPSHOT: {
				let i = await Q(r, o, s, (r, i, a) => r.onMessagesSnapshotEvent?.({
					event: t,
					messages: i,
					state: a,
					agent: n,
					input: e
				}));
				if (f(i), i.stopPropagation !== !0) {
					let { messages: e } = t, n = e.map((e) => {
						if (e.subagentRunId !== null) return e;
						let t = { ...e };
						return delete t.subagentRunId, t;
					}), r = new Map(n.map((e) => [e.id, e])), i = Uf(t), a = n.some((e) => e.role === "activity"), s = n.some((e) => e.role === "reasoning"), c = (e) => e.role === "activity" && (i ? !i.includes(e.activityType) : i !== null && !a) || e.role === "reasoning" && !s;
					o = o.filter((e) => r.has(e.id) || c(e)).map((e) => r.get(e.id) ?? e);
					let l = new Set(o.map((e) => e.id));
					for (let e of n) l.has(e.id) || o.push(e);
					f({ messages: o });
				}
				return p();
			}
			case C.ACTIVITY_SNAPSHOT: {
				let i = t, a = o.findIndex((e) => e.id === i.messageId), c = a >= 0 ? o[a] : void 0, l = c?.role === "activity" ? c : void 0, u = i.replace ?? !0, d = await Q(r, o, s, (t, r, a) => t.onActivitySnapshotEvent?.({
					event: i,
					messages: r,
					state: a,
					agent: n,
					input: e,
					activityMessage: l,
					existingMessage: c
				}));
				if (f(d), d.stopPropagation !== !0) {
					let t = {
						id: i.messageId,
						role: "activity",
						activityType: i.activityType,
						content: Z(i.content),
						...i.subagentRunId != null && { subagentRunId: i.subagentRunId }
					}, c, d;
					a === -1 ? (o.push(t), c = t, d = t) : l ? (u && (o[a] = {
						...l,
						activityType: i.activityType,
						content: Z(i.content),
						subagentRunId: i.subagentRunId
					}, i.subagentRunId ?? delete o[a].subagentRunId), d = o[a]) : u && (o[a] = t, c = t, d = t), ep(d, i), f({ messages: o }), c && await Promise.all(r.map((t) => t.onNewMessage?.({
						message: c,
						messages: o,
						state: s,
						agent: n,
						input: e
					})));
				}
				return p();
			}
			case C.ACTIVITY_DELTA: {
				let i = t, a = o.findIndex((e) => e.id === i.messageId);
				if (a === -1) return p();
				let c = o[a];
				if (c.role !== "activity") return console.warn(`ACTIVITY_DELTA: Message '${i.messageId}' is not an activity message`), p();
				let l = c, u = await Q(r, o, s, (t, r, a) => t.onActivityDeltaEvent?.({
					event: i,
					messages: r,
					state: a,
					agent: n,
					input: e,
					activityMessage: l
				}));
				if (f(u), u.stopPropagation !== !0) try {
					ep(l, i) && f({ messages: o });
					let e = Z(l.content ?? {}), t = He.applyPatch(e, i.patch ?? [], !0, !1).newDocument;
					o[a] = {
						...l,
						content: Z(t),
						activityType: i.activityType
					}, f({ messages: o });
				} catch (e) {
					let t = e instanceof Error ? e.message : String(e);
					console.warn(`Failed to apply activity patch for '${i.messageId}': ${t}`);
				}
				return p();
			}
			case C.RAW: return f(await Q(r, o, s, (r, i, a) => r.onRawEvent?.({
				event: t,
				messages: i,
				state: a,
				agent: n,
				input: e
			}))), p();
			case C.CUSTOM: return f(await Q(r, o, s, (r, i, a) => r.onCustomEvent?.({
				event: t,
				messages: i,
				state: a,
				agent: n,
				input: e
			}))), p();
			case C.RUN_STARTED: {
				let i = await Q(r, o, s, (r, i, a) => r.onRunStartedEvent?.({
					event: t,
					messages: i,
					state: a,
					agent: n,
					input: e
				}));
				if (f(i), l = [], u = /* @__PURE__ */ new Set(), i.stopPropagation !== !0) {
					let e = t;
					if (e.input?.messages) {
						for (let t of e.input.messages) {
							let e = t;
							if (t.subagentRunId === null) {
								let n = { ...t };
								delete n.subagentRunId, e = n;
							}
							o.find((t) => t.id === e.id) || o.push(e);
						}
						f({ messages: o });
					}
				}
				return p();
			}
			case C.RUN_FINISHED: {
				let i = t, a = i.outcome?.type === "interrupt" ? {
					event: i,
					outcome: "interrupt",
					interrupts: i.outcome.interrupts
				} : i.outcome?.type === "cancelled" ? {
					event: i,
					outcome: "cancelled"
				} : {
					event: i,
					outcome: "success",
					result: i.result,
					pendingToolCallIds: d(i)
				}, c = await Q(r, o, s, (t, r, i) => t.onRunFinishedEvent?.({
					...a,
					messages: r,
					state: i,
					agent: n,
					input: e
				}));
				return f(c), c.stopPropagation !== !0 && (n.pendingInterrupts = a.outcome === "interrupt" ? a.interrupts.map((e) => {
					if (e.subagentRunId !== null) return e;
					let t = { ...e };
					return delete t.subagentRunId, t;
				}) : []), p();
			}
			case C.RUN_ERROR: return f(await Q(r, o, s, (r, i, a) => r.onRunErrorEvent?.({
				event: t,
				messages: i,
				state: a,
				agent: n,
				input: e
			}))), p();
			case C.STEP_STARTED: return f(await Q(r, o, s, (r, i, a) => r.onStepStartedEvent?.({
				event: t,
				messages: i,
				state: a,
				agent: n,
				input: e
			}))), p();
			case C.STEP_FINISHED: return f(await Q(r, o, s, (r, i, a) => r.onStepFinishedEvent?.({
				event: t,
				messages: i,
				state: a,
				agent: n,
				input: e
			}))), p();
			case C.TEXT_MESSAGE_CHUNK: throw Error("TEXT_MESSAGE_CHUNK must be transformed before being applied");
			case C.TOOL_CALL_CHUNK: throw Error("TOOL_CALL_CHUNK must be transformed before being applied");
			case C.REASONING_START: return f(await Q(r, o, s, (r, i, a) => r.onReasoningStartEvent?.({
				event: t,
				messages: i,
				state: a,
				agent: n,
				input: e
			}))), p();
			case C.REASONING_MESSAGE_START: {
				let i = await Q(r, o, s, (r, i, a) => r.onReasoningMessageStartEvent?.({
					event: t,
					messages: i,
					state: a,
					agent: n,
					input: e
				}));
				if (f(i), i.stopPropagation !== !0) {
					let { messageId: e, subagentRunId: n } = t, r = o.find((t) => t.id === e);
					if (r?.role === "activity") return console.warn(`REASONING_MESSAGE_START: Message '${e}' is an activity message — message ids must be unique across activity and reasoning messages`), p();
					let i = r;
					if (!i) {
						let t = {
							id: e,
							role: "reasoning",
							content: "",
							...n != null && { subagentRunId: n }
						};
						o.push(t), i = t;
					}
					let a = ep(i, t);
					(!r || a) && f({ messages: o });
				}
				return p();
			}
			case C.REASONING_MESSAGE_CONTENT: {
				let { messageId: i, delta: a } = t, c = o.find((e) => e.id === i);
				if (!c) return console.warn(`REASONING_MESSAGE_CONTENT: No message found with ID '${i}'`), p();
				if (c.role === "activity") return console.warn(`REASONING_MESSAGE_CONTENT: Message '${i}' is an activity message — message ids must be unique across activity and reasoning messages`), p();
				let l = await Q(r, o, s, (r, i, a) => r.onReasoningMessageContentEvent?.({
					event: t,
					messages: i,
					state: a,
					agent: n,
					input: e,
					reasoningMessageBuffer: typeof c.content == "string" ? c.content : ""
				}));
				return f(l), l.stopPropagation !== !0 && (c.content = `${typeof c.content == "string" ? c.content : ""}${a}`, ep(c, t), f({ messages: o })), p();
			}
			case C.REASONING_MESSAGE_END: {
				let { messageId: i } = t, a = o.find((e) => e.id === i);
				if (!a) return console.warn(`REASONING_MESSAGE_END: No message found with ID '${i}'`), p();
				if (a.role === "activity") return console.warn(`REASONING_MESSAGE_END: Message '${i}' is an activity message — message ids must be unique across activity and reasoning messages`), p();
				let c = await Q(r, o, s, (r, i, o) => r.onReasoningMessageEndEvent?.({
					event: t,
					messages: i,
					state: o,
					agent: n,
					input: e,
					reasoningMessageBuffer: typeof a.content == "string" ? a.content : ""
				}));
				return f(c), c.stopPropagation !== !0 && ep(a, t) && f({ messages: o }), await Promise.all(r.map((t) => {
					t.onNewMessage?.({
						message: a,
						messages: o,
						state: s,
						agent: n,
						input: e
					});
				})), p();
			}
			case C.REASONING_MESSAGE_CHUNK: throw Error("REASONING_MESSAGE_CHUNK must be transformed before being applied");
			case C.REASONING_END: return f(await Q(r, o, s, (r, i, a) => r.onReasoningEndEvent?.({
				event: t,
				messages: i,
				state: a,
				agent: n,
				input: e
			}))), p();
			case C.REASONING_ENCRYPTED_VALUE: {
				let { subtype: i, entityId: a, encryptedValue: l } = t, u = await Q(r, o, s, (r, i, a) => r.onReasoningEncryptedValueEvent?.({
					event: t,
					messages: i,
					state: a,
					agent: n,
					input: e
				}));
				if (f(u), u.stopPropagation !== !0) {
					let e = !1;
					if (i === "tool-call") {
						for (let t of o) if (t.role === "assistant" && t.toolCalls) {
							let n = t.toolCalls.find((e) => e.id === a);
							if (n) {
								n.encryptedValue = l, e = !0;
								break;
							}
						}
					} else {
						let t = o.find((e) => e.id === a);
						t?.role !== "activity" && t && (t.encryptedValue = l, e = !0);
					}
					e && (c.messages = o);
				}
				return p();
			}
			case C.SUBAGENT_STARTED: return f(await Q(r, o, s, (r, i, a) => r.onSubagentStartedEvent?.({
				event: t,
				messages: i,
				state: a,
				agent: n,
				input: e
			}))), p();
			case C.SUBAGENT_FINISHED: return f(await Q(r, o, s, (r, i, a) => r.onSubagentFinishedEvent?.({
				event: t,
				messages: i,
				state: a,
				agent: n,
				input: e
			}))), p();
			case C.SUBAGENT_ERROR: return f(await Q(r, o, s, (r, i, a) => r.onSubagentErrorEvent?.({
				event: t,
				messages: i,
				state: a,
				agent: n,
				input: e
			}))), p();
		}
		return t.type, p();
	}), On(), r.length > 0 ? In({}) : (e) => e);
};
function np(e, t) {
	typeof process < "u" && process.env !== void 0 && process.env.SUPPRESS_TRANSFORMATION_WARNINGS || console.warn(`[ag-ui][compat] Converting deprecated ${e} to ${t}. The old shape leaves the protocol after its shim window — see the repo-root DEPRECATIONS.md. Set SUPPRESS_TRANSFORMATION_WARNINGS=true to silence.`);
}
var rp = (e) => (t) => {
	let n = Xf(e), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = {
		message: /* @__PURE__ */ new Map(),
		toolCall: /* @__PURE__ */ new Map(),
		activity: /* @__PURE__ */ new Map(),
		reasoning: /* @__PURE__ */ new Map()
	}, c = !1, l = !1, u = !1, d = /* @__PURE__ */ new Map(), f = (e) => {
		let t = d.get(e);
		return t || (t = /* @__PURE__ */ new Map(), d.set(e, t)), t;
	}, p = () => {
		for (let e of d.values()) if (e.size > 0) return !0;
		return !1;
	}, m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Set(), g = !1, _ = !1, v = () => {
		_ = !1, r.clear(), i.clear(), a.clear(), o.clear(), s.message.clear(), s.toolCall.clear(), s.activity.clear(), s.reasoning.clear(), d.clear(), m.clear(), h.clear(), c = !1, l = !1, g = !0;
	}, y = (e, t) => {
		let n = e ?? [];
		if (Array.isArray(n)) for (let e of n) {
			if (!e || typeof e.id != "string") continue;
			if (e.subagentRunId === null) return new w(`Cannot send a message (id '${e.id}') with 'subagentRunId: null'. The field is optional — omit it entirely.`);
			let n = e.role === "reasoning" ? s.reasoning : e.role === "activity" ? s.activity : s.message;
			(t || !n.has(e.id)) && n.set(e.id, { subagentRunId: e.subagentRunId });
			for (let n of e.toolCalls ?? []) n && typeof n.id == "string" && (t || !s.toolCall.has(n.id)) && s.toolCall.set(n.id, { subagentRunId: e.subagentRunId ?? void 0 });
		}
	}, b = (e, t, n, r, i) => {
		if (t !== void 0 && n && n.subagentRunId !== t) return new w(`Cannot send '${e}': subagentRunId '${t}' does not match the ${r} '${i}' opener's subagent '${n.subagentRunId ?? "(the parent agent)"}'.`);
	};
	return t.pipe(Dn((e) => {
		let t = e.type;
		if (n?.event("VERIFY", "Event:", e, { type: e.type }), l && t !== C.RUN_STARTED) return k(() => new w(`Cannot send event type '${t}': The run has already errored with 'RUN_ERROR'. No further events can be sent.`));
		if (c && t !== C.RUN_ERROR && t !== C.RUN_STARTED) return k(() => new w(`Cannot send event type '${t}': The run has already finished with 'RUN_FINISHED'. Start a new run with 'RUN_STARTED'.`));
		if (!u) {
			if (u = !0, t !== C.RUN_STARTED && t !== C.RUN_ERROR) return k(() => new w("First event must be 'RUN_STARTED'"));
		} else if (t === C.RUN_STARTED) {
			if (g && !c && !l) return k(() => new w("Cannot send 'RUN_STARTED' while a run is still active. The previous run must be finished with 'RUN_FINISHED' before starting a new run."));
			(c || l) && v();
		}
		if (e.subagentRunId === null) {
			_ || (_ = !0, np("subagentRunId: null", "an absent field"));
			let { subagentRunId: t, ...n } = e;
			e = n;
		}
		if (t === C.SUBAGENT_STARTED || t === C.SUBAGENT_FINISHED || t === C.SUBAGENT_ERROR) {
			let n = t === C.SUBAGENT_STARTED ? [
				"description",
				"parentSubagentRunId",
				"parentToolCallId",
				"parentMessageId"
			] : t === C.SUBAGENT_FINISHED ? ["outcome"] : ["code"];
			for (let r of n) if (e[r] === null) return k(() => new w(`Cannot send '${t}' with '${r}: null'. The field is optional — omit it entirely.`));
			let r = e.outcome;
			if (r != null && r.type !== "success" && r.type !== "suspended") return k(() => new w(`Cannot send '${t}' with outcome type '${String(r.type)}'. The outcome is either { type: "success" } or { type: "suspended" }.`));
			if (r && r.interruptIds === null) return k(() => new w(`Cannot send '${t}' with 'outcome.interruptIds: null'. The field is optional — omit it entirely.`));
			if (r && Array.isArray(r.interruptIds) && r.interruptIds.some((e) => typeof e != "string")) return k(() => new w(`Cannot send '${t}' with a non-string entry in 'outcome.interruptIds'. Interrupt ids are strings.`));
		}
		if (t === C.RUN_FINISHED) {
			let t = e.outcome;
			if (t?.type === "interrupt" && Array.isArray(t.interrupts)) {
				for (let e of t.interrupts) if (e && e.subagentRunId === null) return k(() => new w(`Cannot send 'RUN_FINISHED' with an interrupt (id '${e.id}') carrying 'subagentRunId: null'. The field is optional — omit it entirely.`));
			}
		}
		switch (t) {
			case C.TEXT_MESSAGE_START: {
				let n = e.messageId;
				if (r.has(n)) return k(() => new w(`Cannot send 'TEXT_MESSAGE_START' event: A text message with ID '${n}' is already in progress. Complete it with 'TEXT_MESSAGE_END' first.`));
				let i = s.message.get(n);
				if (i) {
					let r = b(t, e.subagentRunId, i, "message", n);
					if (r) return k(() => r);
				}
				return r.add(n), i || s.message.set(n, { subagentRunId: e.subagentRunId }), O(e);
			}
			case C.TEXT_MESSAGE_CONTENT: {
				let n = e.messageId;
				if (!r.has(n)) return k(() => new w(`Cannot send 'TEXT_MESSAGE_CONTENT' event: No active text message found with ID '${n}'. Start a text message with 'TEXT_MESSAGE_START' first.`));
				let i = b(t, e.subagentRunId, s.message.get(n), "message", n);
				return i ? k(() => i) : O(e);
			}
			case C.TEXT_MESSAGE_END: {
				let n = e.messageId;
				if (!r.has(n)) return k(() => new w(`Cannot send 'TEXT_MESSAGE_END' event: No active text message found with ID '${n}'. A 'TEXT_MESSAGE_START' event must be sent first.`));
				let i = b(t, e.subagentRunId, s.message.get(n), "message", n);
				return i ? k(() => i) : (r.delete(n), O(e));
			}
			case C.TOOL_CALL_START: {
				let n = e.toolCallId;
				if (i.has(n)) return k(() => new w(`Cannot send 'TOOL_CALL_START' event: A tool call with ID '${n}' is already in progress. Complete it with 'TOOL_CALL_END' first.`));
				let r = e.parentMessageId, a = e.subagentRunId, o;
				if (r !== void 0) {
					let e = s.message.get(r);
					if (e) {
						if (a !== void 0 && a !== e.subagentRunId) return k(() => new w(`Cannot send 'TOOL_CALL_START': subagentRunId '${a}' does not match its parent message '${r}' owner '${e.subagentRunId ?? "(the parent agent)"}'. A tool call belongs to the message that carries it.`));
						o = e;
					}
				}
				let c = s.toolCall.get(n);
				if (c) {
					let e = b(t, a, c, "tool call", n);
					if (e) return k(() => e);
					if (a === void 0 && o && o.subagentRunId !== c.subagentRunId) return k(() => new w(`Cannot send 'TOOL_CALL_START': tool call '${n}' is owned by '${c.subagentRunId ?? "(the parent agent)"}' but its parent message '${r}' is owned by '${o.subagentRunId ?? "(the parent agent)"}'. A tool call belongs to the message that carries it.`));
				}
				return i.add(n), c || s.toolCall.set(n, a === void 0 ? o ?? { subagentRunId: void 0 } : { subagentRunId: a }), O(e);
			}
			case C.TOOL_CALL_ARGS: {
				let n = e.toolCallId;
				if (!i.has(n)) return k(() => new w(`Cannot send 'TOOL_CALL_ARGS' event: No active tool call found with ID '${n}'. Start a tool call with 'TOOL_CALL_START' first.`));
				let r = b(t, e.subagentRunId, s.toolCall.get(n), "tool call", n);
				return r ? k(() => r) : O(e);
			}
			case C.TOOL_CALL_END: {
				let n = e.toolCallId;
				if (!i.has(n)) return k(() => new w(`Cannot send 'TOOL_CALL_END' event: No active tool call found with ID '${n}'. A 'TOOL_CALL_START' event must be sent first.`));
				let r = b(t, e.subagentRunId, s.toolCall.get(n), "tool call", n);
				return r ? k(() => r) : (i.delete(n), O(e));
			}
			case C.STEP_STARTED: {
				let t = e.stepName, n = e.subagentRunId;
				return f(n).has(t) ? k(() => new w(`Step "${t}" is already active for 'STEP_STARTED'${n === void 0 ? "" : ` in subagent '${n}'`}`)) : (f(n).set(t, !0), O(e));
			}
			case C.STEP_FINISHED: {
				let t = e.stepName, n = e.subagentRunId;
				if (!f(n).has(t)) {
					let e, r = !1;
					for (let [i, a] of d) if (i !== n && a.has(t)) {
						e = i, r = !0;
						break;
					}
					return k(r ? () => new w(`Cannot send 'STEP_FINISHED' for step "${t}" attributed to ${n === void 0 ? "the parent agent" : `subagent '${n}'`}: that step is open under ${e === void 0 ? "the parent agent" : `subagent '${e}'`}. A step must be finished by whoever started it.`) : () => new w(`Cannot send 'STEP_FINISHED' for step "${t}" that was not started`));
				}
				return f(n).delete(t), O(e);
			}
			case C.ACTIVITY_SNAPSHOT: {
				let t = e.messageId;
				return s.activity.has(t) && e.replace === !1 || s.activity.set(t, { subagentRunId: e.subagentRunId }), O(e);
			}
			case C.TOOL_CALL_RESULT: {
				let t = e.messageId;
				return typeof t == "string" && s.message.set(t, { subagentRunId: e.subagentRunId }), O(e);
			}
			case C.REASONING_START:
			case C.REASONING_MESSAGE_START: {
				let n = e.messageId, r = t === C.REASONING_START, i = r ? a : o;
				if (i.has(n)) return k(() => new w(r ? `Cannot send 'REASONING_START' event: A reasoning span with ID '${n}' is already in progress. Complete it with 'REASONING_END' first.` : `Cannot send 'REASONING_MESSAGE_START' event: A reasoning message with ID '${n}' is already in progress. Complete it with 'REASONING_MESSAGE_END' first.`));
				let c = s.reasoning.get(n);
				if (c) {
					let r = b(t, e.subagentRunId, c, "reasoning message", n);
					if (r) return k(() => r);
				}
				return i.add(n), c || s.reasoning.set(n, { subagentRunId: e.subagentRunId }), O(e);
			}
			case C.REASONING_MESSAGE_CONTENT:
			case C.REASONING_MESSAGE_END:
			case C.REASONING_END: {
				let n = e.messageId, r = t === C.REASONING_END, i = r ? a : o;
				if (!i.has(n)) return k(() => new w(r ? `Cannot send 'REASONING_END' event: No active reasoning span found with ID '${n}'. A 'REASONING_START' event must be sent first.` : `Cannot send '${t}' event: No active reasoning message found with ID '${n}'. Start a reasoning message with 'REASONING_MESSAGE_START' first.`));
				let c = b(t, e.subagentRunId, s.reasoning.get(n), "reasoning message", n);
				return c ? k(() => c) : ((t === C.REASONING_END || t === C.REASONING_MESSAGE_END) && i.delete(n), O(e));
			}
			case C.REASONING_ENCRYPTED_VALUE: {
				let n = e.entityId, r = e.subtype, i = r === "tool-call" ? s.toolCall.get(n) : r === "message" ? s.message.get(n) ?? s.reasoning.get(n) : s.reasoning.get(n), a = r === "tool-call" ? "tool call" : r === "message" ? "message" : "reasoning message", o = b(t, e.subagentRunId, i, a, n);
				return o ? k(() => o) : O(e);
			}
			case C.ACTIVITY_DELTA: {
				let n = e.messageId, r = b(t, e.subagentRunId, s.activity.get(n), "activity", n);
				return r ? k(() => r) : O(e);
			}
			case C.SUBAGENT_STARTED: {
				if (typeof e.subagentRunId != "string") return k(() => new w("Cannot send 'SUBAGENT_STARTED' without a 'subagentRunId'."));
				if (typeof e.name != "string") return k(() => new w("Cannot send 'SUBAGENT_STARTED' without a 'name'."));
				let t = e.subagentRunId, n = e.parentSubagentRunId;
				return m.has(t) ? k(() => new w(`Cannot send 'SUBAGENT_STARTED': subagent '${t}' is already active. Finish it with 'SUBAGENT_FINISHED' first.`)) : h.has(t) ? k(() => new w(`Cannot send 'SUBAGENT_STARTED': subagent '${t}' has already finished in this run. Subagent IDs are per-invocation and cannot be reused.`)) : n !== void 0 && !m.has(n) && !h.has(n) ? k(() => new w(`Cannot send 'SUBAGENT_STARTED': parentSubagentRunId '${n}' has not been started in this run.`)) : (m.set(t, !0), O(e));
			}
			case C.SUBAGENT_FINISHED:
			case C.SUBAGENT_ERROR: {
				if (typeof e.subagentRunId != "string") return k(() => new w(`Cannot send '${t}' without a 'subagentRunId'.`));
				if (t === C.SUBAGENT_ERROR && typeof e.message != "string") return k(() => new w("Cannot send 'SUBAGENT_ERROR' without a 'message'."));
				let n = e.subagentRunId;
				return m.has(n) ? (m.delete(n), h.add(n), O(e)) : k(() => new w(`Cannot send '${t}': no active subagent found with ID '${n}'. A 'SUBAGENT_STARTED' event must be sent first.`));
			}
			case C.MESSAGES_SNAPSHOT:
				{
					let t = y(e.messages, !0);
					if (t) return k(() => t);
				}
				return O(e);
			case C.RUN_STARTED:
				g = !0;
				{
					let t = y((e.input ?? {}).messages, !1);
					if (t) return k(() => t);
				}
				return O(e);
			case C.RUN_FINISHED:
				if (p()) {
					let e = [];
					for (let [t, n] of d) for (let r of n.keys()) e.push(t === void 0 ? r : `${r} (subagent '${t}')`);
					let t = e.join(", ");
					return k(() => new w(`Cannot send 'RUN_FINISHED' while steps are still active: ${t}`));
				}
				if (r.size > 0) {
					let e = Array.from(r.keys()).join(", ");
					return k(() => new w(`Cannot send 'RUN_FINISHED' while text messages are still active: ${e}`));
				}
				if (o.size > 0) {
					let e = Array.from(o.keys()).join(", ");
					return k(() => new w(`Cannot send 'RUN_FINISHED' while reasoning messages are still active: ${e}`));
				}
				if (a.size > 0) {
					let e = Array.from(a.keys()).join(", ");
					return k(() => new w(`Cannot send 'RUN_FINISHED' while reasoning spans are still active: ${e}`));
				}
				if (i.size > 0) {
					let e = Array.from(i.keys()).join(", ");
					return k(() => new w(`Cannot send 'RUN_FINISHED' while tool calls are still active: ${e}`));
				}
				if (m.size > 0) {
					let e = Array.from(m.keys()).join(", ");
					return k(() => new w(`Cannot send 'RUN_FINISHED' while subagents are still active: ${e}`));
				}
				return c = !0, O(e);
			case C.RUN_ERROR: return l = !0, O(e);
			case C.CUSTOM: return O(e);
			default: return O(e);
		}
	}));
}, ip = function(e) {
	return e.HEADERS = "headers", e.DATA = "data", e;
}({}), ap = (e) => An(() => Sn(e())).pipe(Rn((e) => {
	if (!e.ok) {
		let t = e.headers.get("content-type") || "";
		return Sn(e.text()).pipe(Dn((n) => {
			let r = n;
			if (t.includes("application/json")) try {
				r = JSON.parse(n);
			} catch {}
			let i = Error(`HTTP ${e.status}: ${typeof r == "string" ? r : JSON.stringify(r)}`);
			return i.status = e.status, i.payload = r, k(() => i);
		}));
	}
	let t = {
		type: ip.HEADERS,
		status: e.status,
		headers: e.headers
	}, n = e.body?.getReader();
	return n ? new D((e) => {
		let r = !1;
		return e.next(t), (async () => {
			try {
				for (; !e.closed;) {
					let { done: t, value: i } = await n.read();
					if (t) {
						r = !0;
						break;
					}
					let a = {
						type: ip.DATA,
						data: i
					};
					e.next(a);
				}
				e.complete();
			} catch (t) {
				r = !0, e.error(t);
			}
		})(), () => {
			r || n.cancel().catch((e) => {
				e?.name !== "AbortError" && console.warn("Failed to cancel HTTP response stream:", e);
			});
		};
	}) : k(() => Error("Failed to getReader() from response"));
})), op = 10485760, sp = (e, t) => {
	let n = Xf(t), r = new zt(), i = new TextDecoder("utf-8", { fatal: !1 }), a = "";
	e.subscribe({
		next: (e) => {
			if (e.type !== ip.HEADERS && e.type === ip.DATA && e.data) {
				let t = i.decode(e.data, { stream: !0 });
				a += t;
				let n = a.split(/\n\n/);
				a = n.pop() || "";
				for (let e of n) o(e);
				if (a.length > op) {
					r.error(Error(`SSE buffer size exceeded maximum limit of ${op / 1048576} MB`));
					return;
				}
			}
		},
		error: (e) => r.error(e),
		complete: () => {
			a && (a += i.decode(), o(a)), r.complete();
		}
	});
	function o(e) {
		let t = e.split("\n"), i = [];
		for (let e of t) e.startsWith("data:") && i.push(e.slice(5).replace(/^ /, ""));
		if (i.length > 0) try {
			let e = i.join("\n"), t = JSON.parse(e);
			n?.event("SSE", "Event received:", t, { type: t?.type }), r.next(t);
		} catch (e) {
			r.error(e);
		}
	}
	return r.asObservable();
}, cp = 10485760, lp = () => typeof process < "u" && process.env !== void 0 && !!process.env.SUPPRESS_TRANSFORMATION_WARNINGS, up = (e, t) => {
	let n = Xf(t), r = new zt(), i = /* @__PURE__ */ new Uint8Array(), a = !1;
	e.subscribe({
		next: (e) => {
			if (e.type !== ip.HEADERS && e.type === ip.DATA && e.data) {
				let t = new Uint8Array(i.length + e.data.length);
				t.set(i, 0), t.set(e.data, i.length), i = t, o();
			}
		},
		error: (e) => r.error(e),
		complete: () => {
			if (o(), !a) {
				if (i.length > 0) {
					r.error(Error(`The binary stream ended mid-frame: ${i.length} trailing bytes could not be read as a complete message.`));
					return;
				}
				r.complete();
			}
		}
	});
	function o() {
		if (!a) for (; i.length >= 4;) {
			let e = 4 + new DataView(i.buffer, i.byteOffset, 4).getUint32(0, !1);
			if (e > cp) {
				r.error(Error(`Protobuf message size exceeded maximum limit of ${cp / 1048576} MB`));
				return;
			}
			if (i.length < e) break;
			try {
				let t = Mf(i.slice(4, e));
				n?.event("PROTO", "Event received:", t, { type: t.type }), r.next(t);
			} catch (e) {
				if (e instanceof Ef) lp() || console.warn("[ag-ui][proto] Dropped an event this build does not know: the protocol has a variant this SDK predates.");
				else {
					let t = e instanceof Error ? e.message : String(e);
					a = !0, r.error(Error(`Failed to decode protocol buffer message: ${t}`));
					return;
				}
			}
			i = i.slice(e);
		}
	}
	return r.asObservable();
}, dp = (e, t) => {
	let n = Xf(t), r = new zt(), i = new Ht(1), a = !1, o, s = !1, c = () => {
		s = !0, o?.unsubscribe();
	}, l = (e) => {
		c(), r.error(e);
	}, u = () => {
		c(), r.complete();
	};
	return o = e.subscribe({
		next: (e) => {
			if (i.next(e), e.type === ip.HEADERS && !a) {
				a = !0;
				let t = e.headers.get("content-type");
				n?.lifecycle("HTTP", "Stream format detected:", {
					contentType: t,
					parser: t === "application/vnd.ag-ui.event+proto" ? "protobuf" : "sse"
				}), t === "application/vnd.ag-ui.event+proto" ? up(i, n).subscribe({
					next: (e) => r.next(e),
					error: (e) => l(e),
					complete: () => u()
				}) : sp(i, n).subscribe({
					next: (e) => {
						if (typeof e != "object" || !e || Array.isArray(e)) {
							let t = Error("Invalid event: the frame is not a JSON object.");
							n?.event("HTTP", "Event invalid:", {
								json: e,
								error: String(t)
							}), l(t);
							return;
						}
						let t = e;
						if (typeof t.type != "string" || t.type.length === 0) {
							let t = Error("Invalid event: the frame carries no event type.");
							n?.event("HTTP", "Event invalid:", {
								json: e,
								error: String(t)
							}), l(t);
						} else n?.event("HTTP", "Event received:", e, { type: t.type }), r.next(e);
					},
					error: (e) => {
						if (e?.name === "AbortError") r.next({
							type: C.RUN_ERROR,
							message: e.message || "Request aborted",
							code: "abort",
							rawEvent: e
						}), u();
						else return l(e);
					},
					complete: () => u()
				});
			} else a || l(Error("No headers event received before data events"));
		},
		error: (e) => {
			i.error(e), l(e);
		},
		complete: () => {
			i.complete();
		}
	}), s && o.unsubscribe(), r.asObservable();
}, fp = {
	TextMessageStart: "TextMessageStart",
	TextMessageContent: "TextMessageContent",
	TextMessageEnd: "TextMessageEnd",
	ActionExecutionStart: "ActionExecutionStart",
	ActionExecutionArgs: "ActionExecutionArgs",
	ActionExecutionEnd: "ActionExecutionEnd",
	ActionExecutionResult: "ActionExecutionResult",
	AgentStateMessage: "AgentStateMessage",
	MetaEvent: "MetaEvent",
	RunStarted: "RunStarted",
	RunFinished: "RunFinished",
	RunError: "RunError",
	NodeStarted: "NodeStarted",
	NodeFinished: "NodeFinished"
}, pp = (e) => {
	if (typeof e == "string") return e;
	if (!Array.isArray(e)) return;
	let t = e.filter((e) => e.type === "text").map((e) => e.text).filter((e) => e.length > 0);
	if (t.length !== 0) return t.join("\n");
};
function mp(e, t) {
	return ce(t) && hp(`[ag-ui][legacy] The result of tool call '${e}' carries content parts the legacy protocol cannot represent; only its text parts are bridged and the rest is dropped.`), se(t);
}
var hp = (e) => {
	typeof process < "u" && process.env !== void 0 && process.env.SUPPRESS_TRANSFORMATION_WARNINGS || console.warn(e);
}, gp = (e, t, n) => (r) => {
	let i = {}, a = !0, o = !0, s = "", c = null, l = null, u = [], d = {}, f = !1, p = (e) => {
		typeof e == "object" && e && ("messages" in e && delete e.messages, i = e);
	};
	return r.pipe(Dn((r) => {
		switch (r.type) {
			case C.TEXT_MESSAGE_START: {
				let e = r;
				return [{
					type: fp.TextMessageStart,
					messageId: e.messageId,
					role: e.role
				}];
			}
			case C.TEXT_MESSAGE_CONTENT: {
				let e = r;
				return [{
					type: fp.TextMessageContent,
					messageId: e.messageId,
					content: e.delta
				}];
			}
			case C.TEXT_MESSAGE_END: {
				let e = r;
				return [{
					type: fp.TextMessageEnd,
					messageId: e.messageId
				}];
			}
			case C.TOOL_CALL_START: {
				let e = r;
				return u.push({
					id: e.toolCallId,
					type: "function",
					function: {
						name: e.toolCallName,
						arguments: ""
					}
				}), o = !0, d[e.toolCallId] = e.toolCallName, [{
					type: fp.ActionExecutionStart,
					actionExecutionId: e.toolCallId,
					actionName: e.toolCallName,
					parentMessageId: e.parentMessageId
				}];
			}
			case C.TOOL_CALL_ARGS: {
				let c = r, d = u.find((e) => e.id === c.toolCallId);
				if (!d) return hp(`[ag-ui][legacy] TOOL_CALL_ARGS: No tool call found with ID '${c.toolCallId}'`), [];
				d.function.arguments += c.delta;
				let f = !1;
				if (l) {
					let e = l.find((e) => e.tool == d.function.name);
					if (e) try {
						let t = JSON.parse(Hn(d.function.arguments));
						e.tool_argument && e.tool_argument in t ? (p({
							...i,
							[e.state_key]: t[e.tool_argument]
						}), f = !0) : e.tool_argument || (p({
							...i,
							[e.state_key]: t
						}), f = !0);
					} catch {}
				}
				return [{
					type: fp.ActionExecutionArgs,
					actionExecutionId: c.toolCallId,
					args: c.delta
				}, ...f ? [{
					type: fp.AgentStateMessage,
					threadId: e,
					agentName: n,
					nodeName: s,
					runId: t,
					running: a,
					role: "assistant",
					state: JSON.stringify(i),
					active: o
				}] : []];
			}
			case C.TOOL_CALL_END: {
				let e = r;
				return [{
					type: fp.ActionExecutionEnd,
					actionExecutionId: e.toolCallId
				}];
			}
			case C.TOOL_CALL_RESULT: {
				let e = r, t = d[e.toolCallId];
				return (t === void 0 || t === "") && hp(`[ag-ui][legacy] No usable tool name was seen for tool call '${e.toolCallId}' (${t === void 0 ? "no TOOL_CALL_START reached this bridge" : "its TOOL_CALL_START carried an empty toolCallName"}), so its result is being bridged with the fabricated action name "unknown". Downstream consumers route on that name.`), [{
					type: fp.ActionExecutionResult,
					actionExecutionId: e.toolCallId,
					result: mp(e.toolCallId, e.content),
					actionName: t || "unknown"
				}];
			}
			case C.RAW: return f || (f = !0, hp("[ag-ui][legacy] Dropping RAW events: the legacy runtime protocol has no equivalent, so the provider payloads they carry do not reach the legacy stream. Reported once per stream.")), [];
			case C.CUSTOM: {
				let e = r;
				switch (e.name) {
					case "Exit":
						a = !1;
						break;
					case "PredictState": l = e.value;
				}
				return [{
					type: fp.MetaEvent,
					name: e.name,
					value: e.value
				}];
			}
			case C.STATE_SNAPSHOT: return p(r.snapshot), [{
				type: fp.AgentStateMessage,
				threadId: e,
				agentName: n,
				nodeName: s,
				runId: t,
				running: a,
				role: "assistant",
				state: JSON.stringify(i),
				active: o
			}];
			case C.STATE_DELTA: {
				let c = r, l;
				try {
					l = He.applyPatch(i, c.delta, !0, !1).newDocument;
				} catch (e) {
					let t = e instanceof Error ? e.message : String(e);
					return hp(`[ag-ui][legacy] Failed to apply state patch:\nCurrent state: ${JSON.stringify(i, null, 2)}\nPatch operations: ${JSON.stringify(c.delta, null, 2)}\nError: ${t}`), [];
				}
				return p(l), [{
					type: fp.AgentStateMessage,
					threadId: e,
					agentName: n,
					nodeName: s,
					runId: t,
					running: a,
					role: "assistant",
					state: JSON.stringify(i),
					active: o
				}];
			}
			case C.MESSAGES_SNAPSHOT: return c = r.messages, [{
				type: fp.AgentStateMessage,
				threadId: e,
				agentName: n,
				nodeName: s,
				runId: t,
				running: a,
				role: "assistant",
				state: JSON.stringify({
					...i,
					...c ? { messages: c } : {}
				}),
				active: !0
			}];
			case C.RUN_STARTED: return [];
			case C.RUN_FINISHED: {
				if (c && (i.messages = c), Object.keys(i).length === 0) return [];
				let r = null;
				if (c) try {
					r = _p(c);
				} catch (e) {
					return [{
						type: fp.RunError,
						message: e.message
					}];
				}
				return [{
					type: fp.AgentStateMessage,
					threadId: e,
					agentName: n,
					nodeName: s,
					runId: t,
					running: a,
					role: "assistant",
					state: JSON.stringify({
						...i,
						...r ? { messages: r } : {}
					}),
					active: !1
				}];
			}
			case C.RUN_ERROR: {
				let e = r;
				return [{
					type: fp.RunError,
					message: e.message,
					code: e.code
				}];
			}
			case C.STEP_STARTED: return s = r.stepName, u = [], l = null, [{
				type: fp.AgentStateMessage,
				threadId: e,
				agentName: n,
				nodeName: s,
				runId: t,
				running: a,
				role: "assistant",
				state: JSON.stringify(i),
				active: !0
			}];
			case C.STEP_FINISHED: return u = [], l = null, [{
				type: fp.AgentStateMessage,
				threadId: e,
				agentName: n,
				nodeName: s,
				runId: t,
				running: a,
				role: "assistant",
				state: JSON.stringify(i),
				active: !1
			}];
			default: return [];
		}
	}));
};
function _p(e) {
	let t = [];
	for (let n of e) if (n.role === "assistant" || n.role === "user" || n.role === "system") {
		let e = pp(n.content);
		if (e) {
			let r = {
				id: n.id,
				role: n.role,
				content: e
			};
			t.push(r);
		}
		if (n.role === "assistant" && n.toolCalls && n.toolCalls.length > 0) for (let e of n.toolCalls) {
			let r;
			try {
				r = JSON.parse(e.function.arguments);
			} catch (t) {
				throw Error(`Failed to parse arguments for tool call '${e.id}' (${e.function.name}): ${t.message}`);
			}
			let i = {
				id: e.id,
				name: e.function.name,
				arguments: r,
				parentMessageId: n.id
			};
			t.push(i);
		}
	} else if (n.role === "tool") {
		let r = "unknown";
		for (let t of e) if (t.role === "assistant" && t.toolCalls?.length) {
			for (let e of t.toolCalls) if (e.id === n.toolCallId) {
				r = e.function.name;
				break;
			}
		}
		let i = {
			id: n.id,
			result: mp(n.toolCallId, n.content),
			actionExecutionId: n.toolCallId,
			actionName: r
		};
		t.push(i);
	}
	return t;
}
var vp = (e) => e.kind === "tool" ? e.fields.toolCallId : e.fields.messageId, yp = (e) => e === "tool" ? "toolCallId" : "messageId", bp = (e, t, n, r, i) => {
	if (r !== void 0 && r !== i) throw Error(`Cannot continue ${e} '${t}': chunk ${n} '${r}' does not match the open stream's ${n} ${i === void 0 ? "(absent)" : `'${i}'`}.`);
}, xp = (e, t) => t.metadata === void 0 ? e : {
	...e,
	metadata: t.metadata
}, Sp = (e, t) => {
	let n = xp(e, t);
	return t.rawEvent === void 0 ? n : {
		...n,
		rawEvent: t.rawEvent
	};
}, Cp = (e) => new Set(Object.keys(e.shape)), wp = Cp(yc), Tp = Cp(Cc), Ep = Cp(ol), Dp = (e, t) => {
	let n;
	for (let r of Object.keys(e)) t.has(r) || ((n ??= {})[r] = e[r]);
	return n;
}, Op = (e) => {
	typeof process < "u" && process.env !== void 0 && process.env.SUPPRESS_TRANSFORMATION_WARNINGS || console.warn(`[ag-ui][transform] ${e} Set SUPPRESS_TRANSFORMATION_WARNINGS=true to silence.`);
}, kp = (e, t, n, r) => {
	if (t === void 0 || n || e.length === 0) return;
	let i = e[e.length - 1], a = Object.keys(t).filter((e) => Object.prototype.hasOwnProperty.call(i, e));
	a.length > 0 && Op(`A ${r} carried ${a.map((e) => `'${e}'`).join(", ")}, which the synthesized ${String(i.type)} already describes. The synthesized value is kept and the chunk's is dropped — this stage does not judge a described field, so the producer's value cannot be substituted for its own.`), e[e.length - 1] = {
		...t,
		...i
	};
}, Ap = (e) => (t) => {
	let n = Xf(e), r = /* @__PURE__ */ new Map(), i = (e) => {
		let t = r.get(e);
		if (!t) return [];
		switch (r.delete(e), t.kind) {
			case "text": {
				let e = {
					type: C.TEXT_MESSAGE_END,
					messageId: t.fields.messageId,
					...t.fields.subagentRunId !== void 0 && { subagentRunId: t.fields.subagentRunId }
				};
				return n?.event("TRANSFORM", "TEXT_MESSAGE_END", e, { messageId: e.messageId }), [e];
			}
			case "tool": {
				let e = {
					type: C.TOOL_CALL_END,
					toolCallId: t.fields.toolCallId,
					...t.fields.subagentRunId !== void 0 && { subagentRunId: t.fields.subagentRunId }
				};
				return n?.event("TRANSFORM", "TOOL_CALL_END", e, { toolCallId: e.toolCallId }), [e];
			}
			case "reasoning": {
				let e = {
					type: C.REASONING_MESSAGE_END,
					messageId: t.fields.messageId,
					...t.fields.subagentRunId !== void 0 && { subagentRunId: t.fields.subagentRunId }
				};
				return n?.event("TRANSFORM", "REASONING_MESSAGE_END", e, { messageId: e.messageId }), [e];
			}
		}
	}, a = () => [...r.keys()].flatMap((e) => i(e)), o = (e, t) => {
		for (let [n, i] of r) if (i.kind === e && vp(i) === t) return { owner: n };
	}, s = (e, t, n, i, a) => {
		if (t !== void 0) {
			let r = o(e, t);
			if (r) {
				if (n !== void 0 && n !== r.owner) throw Error(`Cannot continue ${a} '${t}': chunk subagentRunId '${n}' does not match the open stream's subagent '${r.owner ?? "(the parent agent)"}'.`);
				return r.owner;
			}
			return n;
		}
		if (n !== void 0) return n;
		if (r.get(void 0)?.kind === e) return;
		let s = [...r.entries()].filter(([, t]) => t.kind === e);
		if (s.length === 1) return s[0][0];
		if (s.length > 1) throw Error(`Ambiguous ${i}: it carries neither a ${yp(e)} nor a subagentRunId, but ${s.length} lanes have an open ${a}. Attribute the chunk to the subagent it belongs to.`);
	};
	return t.pipe(Dn((e) => {
		switch (e.type) {
			case C.TEXT_MESSAGE_START:
			case C.TEXT_MESSAGE_CONTENT:
			case C.TEXT_MESSAGE_END:
			case C.TOOL_CALL_START:
			case C.TOOL_CALL_ARGS:
			case C.TOOL_CALL_END:
			case C.TOOL_CALL_RESULT:
			case C.STATE_SNAPSHOT:
			case C.STATE_DELTA:
			case C.CUSTOM:
			case C.STEP_STARTED:
			case C.STEP_FINISHED:
			case C.REASONING_START:
			case C.REASONING_MESSAGE_START:
			case C.REASONING_MESSAGE_CONTENT:
			case C.REASONING_MESSAGE_END:
			case C.REASONING_END: return [...i(e.subagentRunId ?? void 0), e];
			case C.RUN_STARTED:
			case C.RUN_FINISHED:
			case C.RUN_ERROR:
			case C.MESSAGES_SNAPSHOT: return [...a(), e];
			case C.RAW:
			case C.ACTIVITY_SNAPSHOT:
			case C.ACTIVITY_DELTA:
			case C.REASONING_ENCRYPTED_VALUE:
			case C.SUBAGENT_STARTED: return [e];
			case C.SUBAGENT_FINISHED:
			case C.SUBAGENT_ERROR: {
				let t = e.subagentRunId;
				return t == null ? [e] : [...i(t), e];
			}
			case C.TEXT_MESSAGE_CHUNK: {
				let t = e, a = Dp(e, wp), o = s("text", t.messageId, t.subagentRunId ?? void 0, "TEXT_MESSAGE_CHUNK", "text message"), c = r.get(o), l = [], u = !1, d;
				if (c?.kind === "text" && (t.messageId === void 0 || t.messageId === c.fields.messageId)) bp("text message", c.fields.messageId, "role", t.role, c.fields.role), bp("text message", c.fields.messageId, "name", t.name, c.fields.name), d = c.fields;
				else {
					if (l.push(...i(o)), t.messageId === void 0) throw Error("First TEXT_MESSAGE_CHUNK must have a messageId");
					d = {
						messageId: t.messageId,
						role: t.role === void 0 ? "assistant" : t.role,
						name: t.name,
						subagentRunId: t.subagentRunId
					}, r.set(o, {
						kind: "text",
						fields: d
					});
					let e = xp({
						type: C.TEXT_MESSAGE_START,
						messageId: t.messageId,
						role: d.role,
						...t.name !== void 0 && { name: t.name },
						...t.subagentRunId !== void 0 && { subagentRunId: t.subagentRunId }
					}, t);
					l.push(e), n?.event("TRANSFORM", "TEXT_MESSAGE_START", e, { messageId: t.messageId });
				}
				if (t.delta !== void 0 || t.rawEvent !== void 0) {
					let e = t.subagentRunId === void 0 ? d.subagentRunId : t.subagentRunId, r = Sp({
						...a,
						type: C.TEXT_MESSAGE_CONTENT,
						messageId: d.messageId,
						delta: t.delta === void 0 ? "" : t.delta,
						...e !== void 0 && { subagentRunId: e }
					}, t);
					l.push(r), u = !0, n?.event("TRANSFORM", "TEXT_MESSAGE_CONTENT", r, { messageId: d.messageId });
				}
				if (l.length === 0 && (t.metadata !== void 0 || t.rawEvent !== void 0 || t.subagentRunId === null || a !== void 0)) {
					let e = t.subagentRunId === void 0 ? d.subagentRunId : t.subagentRunId;
					l.push({
						...a,
						type: C.TEXT_MESSAGE_CONTENT,
						messageId: d.messageId,
						delta: "",
						...t.metadata !== void 0 && { metadata: t.metadata },
						...t.rawEvent !== void 0 && { rawEvent: t.rawEvent },
						...e !== void 0 && { subagentRunId: e }
					}), u = !0;
				}
				return kp(l, a, u, "TEXT_MESSAGE_CHUNK"), l;
			}
			case C.TOOL_CALL_CHUNK: {
				let t = e, a = Dp(e, Tp), o = s("tool", t.toolCallId, t.subagentRunId ?? void 0, "TOOL_CALL_CHUNK", "tool call"), c = r.get(o), l = [], u = !1, d;
				if (c?.kind === "tool" && (t.toolCallId === void 0 || t.toolCallId === c.fields.toolCallId)) bp("tool call", c.fields.toolCallId, "toolCallName", t.toolCallName, c.fields.toolCallName), bp("tool call", c.fields.toolCallId, "parentMessageId", t.parentMessageId, c.fields.parentMessageId), d = c.fields;
				else {
					if (l.push(...i(o)), t.toolCallId === void 0) throw Error("First TOOL_CALL_CHUNK must have a toolCallId");
					if (t.toolCallName === void 0) throw Error("First TOOL_CALL_CHUNK must have a toolCallName");
					d = {
						toolCallId: t.toolCallId,
						toolCallName: t.toolCallName,
						parentMessageId: t.parentMessageId,
						subagentRunId: t.subagentRunId
					}, r.set(o, {
						kind: "tool",
						fields: d
					});
					let e = xp({
						type: C.TOOL_CALL_START,
						toolCallId: t.toolCallId,
						toolCallName: t.toolCallName,
						...t.parentMessageId !== void 0 && { parentMessageId: t.parentMessageId },
						...t.subagentRunId !== void 0 && { subagentRunId: t.subagentRunId }
					}, t);
					l.push(e), n?.event("TRANSFORM", "TOOL_CALL_START", e, {
						toolCallId: t.toolCallId,
						toolCallName: t.toolCallName
					});
				}
				if (t.delta !== void 0 || t.rawEvent !== void 0) {
					let e = t.subagentRunId === void 0 ? d.subagentRunId : t.subagentRunId, r = Sp({
						...a,
						type: C.TOOL_CALL_ARGS,
						toolCallId: d.toolCallId,
						delta: t.delta === void 0 ? "" : t.delta,
						...e !== void 0 && { subagentRunId: e }
					}, t);
					l.push(r), u = !0, n?.event("TRANSFORM", "TOOL_CALL_ARGS", r, { toolCallId: d.toolCallId });
				}
				if (l.length === 0 && (t.metadata !== void 0 || t.rawEvent !== void 0 || t.subagentRunId === null || a !== void 0)) {
					let e = t.subagentRunId === void 0 ? d.subagentRunId : t.subagentRunId;
					l.push({
						...a,
						type: C.TOOL_CALL_ARGS,
						toolCallId: d.toolCallId,
						delta: "",
						...t.metadata !== void 0 && { metadata: t.metadata },
						...t.rawEvent !== void 0 && { rawEvent: t.rawEvent },
						...e !== void 0 && { subagentRunId: e }
					}), u = !0;
				}
				return kp(l, a, u, "TOOL_CALL_CHUNK"), l;
			}
			case C.REASONING_MESSAGE_CHUNK: {
				let t = e, a = Dp(e, Ep), o = s("reasoning", t.messageId, t.subagentRunId ?? void 0, "REASONING_MESSAGE_CHUNK", "reasoning message"), c = r.get(o), l = [], u = !1, d;
				if (c?.kind === "reasoning" && (t.messageId === void 0 || t.messageId === c.fields.messageId)) d = c.fields;
				else {
					if (l.push(...i(o)), t.messageId === void 0) throw Error("First REASONING_MESSAGE_CHUNK must have a messageId");
					d = {
						messageId: t.messageId,
						subagentRunId: t.subagentRunId
					}, r.set(o, {
						kind: "reasoning",
						fields: d
					});
					let e = xp({
						type: C.REASONING_MESSAGE_START,
						messageId: t.messageId,
						role: "reasoning",
						...t.subagentRunId !== void 0 && { subagentRunId: t.subagentRunId }
					}, t);
					l.push(e), n?.event("TRANSFORM", "REASONING_MESSAGE_START", e, { messageId: t.messageId });
				}
				if (t.delta !== void 0 || t.rawEvent !== void 0) {
					let e = t.subagentRunId === void 0 ? d.subagentRunId : t.subagentRunId, r = Sp({
						...a,
						type: C.REASONING_MESSAGE_CONTENT,
						messageId: d.messageId,
						delta: t.delta === void 0 ? "" : t.delta,
						...e !== void 0 && { subagentRunId: e }
					}, t);
					l.push(r), u = !0, n?.event("TRANSFORM", "REASONING_MESSAGE_CONTENT", r, { messageId: d.messageId });
				}
				if (l.length === 0 && (t.metadata !== void 0 || t.rawEvent !== void 0 || t.subagentRunId === null || a !== void 0)) {
					let e = t.subagentRunId === void 0 ? d.subagentRunId : t.subagentRunId;
					l.push({
						...a,
						type: C.REASONING_MESSAGE_CONTENT,
						messageId: d.messageId,
						delta: "",
						...t.metadata !== void 0 && { metadata: t.metadata },
						...t.rawEvent !== void 0 && { rawEvent: t.rawEvent },
						...e !== void 0 && { subagentRunId: e }
					}), u = !0;
				}
				return kp(l, a, u, "REASONING_MESSAGE_CHUNK"), l;
			}
		}
		return e.type, [e];
	}), Ln(() => {
		a();
	}));
}, jp = Symbol("agui.strip.drop");
function Mp(e) {
	let t = e;
	for (;;) if (t instanceof Ks || t instanceof Js || t instanceof Xs || t instanceof oc || t instanceof nc) t = t.unwrap();
	else if (t instanceof ic) t = t.def.in;
	else if (t instanceof cc) t = t.def.getter();
	else return t;
}
function Np(e) {
	let t = e.def;
	return typeof t?.discriminator == "string" ? t.discriminator : void 0;
}
function Pp(e) {
	let t = e, n = Array.isArray(t.def?.values) ? t.def.values : t.values ? Array.from(t.values) : void 0;
	return n && n.length === 1 ? n[0] : t.value;
}
function Fp(e) {
	let t = Mp(e);
	return t instanceof Us ? Pp(t) : void 0;
}
function Ip(e, t, n, r) {
	let i = Mp(t);
	if (i instanceof Ns) {
		if (typeof e != "object" || !e || Array.isArray(e)) return e;
		let t = i.shape, a = e, o = {}, s = i.meta()?.specOpen === !0;
		for (let e of Object.keys(a)) {
			let i = Object.prototype.hasOwnProperty.call(t, e) ? t[e] : void 0;
			if (i === void 0) {
				if (s) {
					o[e] = a[e];
					continue;
				}
				r.push(`${n}/${e}`);
				continue;
			}
			let c = r.length, l = Ip(a[e], i, `${n}/${e}`, r);
			if (l === jp) {
				if (r.length = c, i.safeParse(void 0).success) {
					r.push(`${n}/${e}`);
					continue;
				}
				return jp;
			}
			o[e] = l;
		}
		return o;
	}
	if (i instanceof js) {
		if (!Array.isArray(e)) return e;
		let t = i.element, a = [];
		return e.forEach((e, i) => {
			let o = r.length, s = Ip(e, t, `${n}/${i}`, r);
			s === jp ? (r.length = o, r.push(`${n}/${i}`)) : a.push(s);
		}), a;
	}
	if (i instanceof Bs) {
		if (typeof e != "object" || !e || Array.isArray(e)) return e;
		let t = i.def.valueType, a = e, o = {};
		for (let e of Object.keys(a)) {
			let i = r.length, s = Ip(a[e], t, `${n}/${e}`, r);
			s === jp ? (r.length = i, r.push(`${n}/${e}`)) : o[e] = s;
		}
		return o;
	}
	if (i instanceof Ps) {
		let t = i.options, a = Np(i);
		if (a !== void 0) {
			if (typeof e != "object" || !e || Array.isArray(e)) return e;
			let i = e[a];
			for (let o of t) {
				let t = Mp(o);
				if (!(t instanceof Ns)) continue;
				let s = t.shape;
				if (Fp(s[a]) === i) return Ip(e, o, n, r);
			}
			return jp;
		}
		let o = t.filter((e) => Mp(e) instanceof Ns), s = typeof e == "object" && !!e && !Array.isArray(e);
		if (o.length > 1 && s) return e;
		for (let i of t) {
			let t = Mp(i);
			if (t instanceof js && Array.isArray(e) || t instanceof Ns && s) return Ip(e, i, n, r);
		}
		return e;
	}
	return e;
}
function Lp(e, t) {
	let n = [], r = Ip(e, t, "", n);
	if (r === jp) throw Error("Internal error: the stripper found the whole value unrecognisable, which the schemas are not supposed to allow — schema/stripper mismatch.");
	return {
		value: r,
		stripped: n
	};
}
var Rp = new Set(Object.values(C));
function zp(e) {
	return Rp.has(e.type);
}
var Bp = new Map(fl.options.map((e) => {
	let t = e.shape;
	return [String(Pp(t.type)), e];
})), Vp = () => typeof process < "u" && process.env !== void 0 && !!process.env.SUPPRESS_TRANSFORMATION_WARNINGS;
function Hp(e) {
	Vp() || console.warn(`[ag-ui][enforce] ${e}`);
}
var Up = (e) => (t) => {
	let n = Xf(e);
	return t.pipe(Dn((e) => {
		if (!zp(e)) return Hp(`Dropping unrecognised event '${String(e.type)}': no middleware translated it and the protocol does not describe it.`), n?.event("ENFORCE", "Unrecognised event dropped:", e, { type: e.type }), Ut;
		let t = Bp.get(e.type);
		if (t === void 0) throw Error(`No validator for recognised event type '${String(e.type)}'`);
		let { value: r, stripped: i } = Lp(e, t);
		for (let t of i) Hp(`Removed unrecognised material at '${t}' on ${String(e.type)}. Nothing handled it; see the repo-root DEPRECATIONS.md if it is a retired shape.`);
		return O(t.parse(r));
	}));
};
function Wp(e) {
	let { value: t, stripped: n } = Lp(ie(e, "RunAgentInput"), Kc);
	for (let e of n) Hp(`Removed unrecognised material at '${e}' from the outgoing input.`);
	return Kc.parse(t);
}
var Gp = class {
	runNext(e, t) {
		return t.run(e).pipe(Ap(!1));
	}
	runNextWithState(e, t) {
		let n = Z(e.messages || []), r = Z(e.state === void 0 ? {} : e.state), i = new Ht();
		return tp(e, i, t, []).subscribe({
			next: (e) => {
				e.messages !== void 0 && (n = e.messages), e.state !== void 0 && (r = e.state);
			},
			error: () => {}
		}), this.runNext(e, t).pipe(Nn(async (e) => (i.next(e), await new Promise((e) => setTimeout(e, 0)), {
			event: e,
			messages: Z(n),
			state: Z(r)
		})));
	}
}, Kp = class extends Gp {
	constructor(e) {
		super(), this.fn = e;
	}
	run(e, t) {
		return this.fn(e, t);
	}
};
function qp(e) {
	return e.startsWith("image/") ? "image" : e.startsWith("audio/") ? "audio" : e.startsWith("video/") ? "video" : "document";
}
function Jp(e) {
	return typeof e == "object" && !!e && "type" in e && e.type === "binary" && "mimeType" in e && typeof e.mimeType == "string";
}
function Yp(e) {
	let t = qp(e.mimeType);
	return e.data ? {
		type: t,
		source: {
			type: "data",
			value: e.data,
			mimeType: e.mimeType
		},
		...e.filename ? { metadata: { filename: e.filename } } : {}
	} : e.url ? {
		type: t,
		source: {
			type: "url",
			value: e.url,
			mimeType: e.mimeType
		},
		...e.filename ? { metadata: { filename: e.filename } } : {}
	} : (typeof process < "u" && process.env !== void 0 && process.env.SUPPRESS_TRANSFORMATION_WARNINGS || console.warn(`[ag-ui][compat] A binary content part carries only an id ('${e.id ?? ""}') and cannot be converted to a modern media part; a 1.0 peer will not accept it. Provide data or a url. See the repo-root DEPRECATIONS.md.`), e);
}
function Xp(e, t, n) {
	if (typeof e != "object" || !e || !("type" in e) || e.type !== t.type || !("source" in e)) return !1;
	let r = e.source;
	return typeof r != "object" || !r || !("type" in r) || r.type !== t.source.type || !("value" in r) || r.value !== t.source.value || !("mimeType" in r) || r.mimeType !== t.source.mimeType ? !1 : !n || "metadata" in e && typeof e.metadata == "object" && e.metadata !== null && "filename" in e.metadata && e.metadata.filename === n;
}
function Zp(e) {
	let t = e.content;
	if (!Array.isArray(t)) return e;
	let n = t.flatMap((e) => {
		if (Jp(e)) {
			let n = Yp(e);
			return n.type !== "binary" && t.some((t) => Xp(t, n, e.filename)) ? [] : [n];
		}
		return [e];
	});
	return {
		...e,
		content: n
	};
}
var Qp = "THINKING_START", $p = "THINKING_END", em = "THINKING_TEXT_MESSAGE_START", tm = "THINKING_TEXT_MESSAGE_CONTENT", nm = "THINKING_TEXT_MESSAGE_END";
function rm(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var im = {
	event: ["rawEvent", "subagentRunId"],
	[C.RUN_STARTED]: ["parentRunId", "input"],
	[C.RUN_FINISHED]: ["result", "outcome"],
	[C.RUN_ERROR]: ["usage"],
	[C.SUBAGENT_FINISHED]: ["result"],
	[C.TOOL_CALL_START]: ["parentMessageId"],
	[C.TOOL_CALL_CHUNK]: ["parentMessageId"],
	[C.TOOL_CALL_RESULT]: ["role"],
	"RUN_FINISHED.outcome": ["pendingToolCallIds"],
	"RUN_FINISHED.usage[]": [
		"provider",
		"reasoningTokens",
		"cachedInputTokens",
		"cacheWriteInputTokens"
	],
	RunAgentInput: ["forwardedProps"],
	Tool: ["parameters"],
	ResumeEntry: ["payload"],
	"input content": ["metadata"]
}, am = new Map(Object.entries(im).filter(([e]) => Object.values(C).includes(e))), om = (e) => np(e, "an absent field");
function sm(e, t, n, r) {
	if (!rm(e)) return e;
	let i;
	for (let a of t) e[a] === null && (r(n === void 0 ? `${a}: null` : `${n}.${a}: null`), i ??= { ...e }, delete i[a]);
	return i ?? e;
}
function cm(e, t, n) {
	if (!rm(e) || !Array.isArray(e[t])) return e;
	let r = e[t], i = r.map(n);
	return i.some((e, t) => e !== r[t]) ? {
		...e,
		[t]: i
	} : e;
}
function lm(e, t) {
	return cm(e, "content", (e) => {
		if (!rm(e)) return e;
		switch (e.type) {
			case "image":
			case "audio":
			case "video":
			case "document": return sm(e, im["input content"], `${e.type} input content`, t);
			default: return e;
		}
	});
}
function um(e, t = om) {
	let n = sm(e, im.RunAgentInput, "RunAgentInput", t);
	return n = cm(n, "tools", (e) => sm(e, im.Tool, "Tool", t)), n = cm(n, "resume", (e) => sm(e, im.ResumeEntry, "ResumeEntry", t)), cm(n, "messages", (e) => lm(e, t));
}
var dm = class extends Gp {
	constructor(...e) {
		super(...e), this.currentReasoningId = null, this.currentMessageId = null, this.nullsNoticedThisRun = /* @__PURE__ */ new Set(), this.noticeNullOncePerRun = (e) => {
			this.nullsNoticedThisRun.has(e) || (this.nullsNoticedThisRun.add(e), np(e, "an absent field"));
		};
	}
	warn(e, t) {
		np(e, t);
	}
	mintedContinuationId(e, t) {
		if (t !== null) return t;
		let n = Wf();
		return this.warnAside(`Minting a messageId ('${n}') for ${e}: no THINKING opener preceded it, so there was no id to continue. The id is this client's invention, not the producer's, and verification will reject the translated event for naming something nothing opened.`), n;
	}
	warnAside(e) {
		typeof process < "u" && process.env !== void 0 && process.env.SUPPRESS_TRANSFORMATION_WARNINGS || console.warn(`[ag-ui][compat] ${e} Set SUPPRESS_TRANSFORMATION_WARNINGS=true to silence.`);
	}
	run(e, t) {
		return this.currentReasoningId = null, this.currentMessageId = null, this.nullsNoticedThisRun.clear(), e.messages = e.messages.map(Zp), t.run(e).pipe(Tn((e) => this.transformEvent(e)));
	}
	transformEvent(e) {
		let t = this.noticeNullOncePerRun;
		e.type === C.RUN_STARTED && this.nullsNoticedThisRun.clear(), e = sm(e, im.event, void 0, t);
		let n = am.get(e.type);
		switch (n && (e = sm(e, n, e.type, t)), e.type) {
			case Qp: {
				this.currentReasoningId = Wf();
				let { title: t, ...n } = e;
				return this.warn(Qp, C.REASONING_START), t !== void 0 && this.warnAside(`Dropping ${Qp}.title ${JSON.stringify(t)}: ${C.REASONING_START} has no title field, so the span's label cannot be carried and nothing downstream can recover it.`), {
					...n,
					type: C.REASONING_START,
					messageId: this.currentReasoningId
				};
			}
			case em: return this.currentMessageId = Wf(), this.warn(em, C.REASONING_MESSAGE_START), {
				...e,
				type: C.REASONING_MESSAGE_START,
				messageId: this.currentMessageId,
				role: "reasoning"
			};
			case tm: {
				let { delta: t, ...n } = e;
				return this.warn(tm, C.REASONING_MESSAGE_CONTENT), {
					...n,
					type: C.REASONING_MESSAGE_CONTENT,
					messageId: this.mintedContinuationId(tm, this.currentMessageId),
					delta: t
				};
			}
			case nm: {
				let t = this.mintedContinuationId(nm, this.currentMessageId);
				return this.currentMessageId = null, this.warn(nm, C.REASONING_MESSAGE_END), {
					...e,
					type: C.REASONING_MESSAGE_END,
					messageId: t
				};
			}
			case $p: {
				let t = this.mintedContinuationId($p, this.currentReasoningId);
				return this.currentReasoningId = null, this.warn($p, C.REASONING_END), {
					...e,
					type: C.REASONING_END,
					messageId: t
				};
			}
			case C.RUN_FINISHED: {
				let n = e, r = sm(n.outcome, im["RUN_FINISHED.outcome"], "RUN_FINISHED.outcome", t);
				return cm(r === n.outcome ? n : {
					...n,
					outcome: r
				}, "usage", (e) => sm(e, im["RUN_FINISHED.usage[]"], "RUN_FINISHED.usage[]", t));
			}
			case C.MESSAGES_SNAPSHOT: {
				let t = e;
				return Array.isArray(t.messages) ? {
					...t,
					messages: t.messages.map((e) => this.upgradeInboundMessage(e))
				} : e;
			}
			case C.RUN_STARTED: {
				let n = um(e.input, t), r = n === e.input ? e : {
					...e,
					input: n
				}, i = r;
				return !i.input || !Array.isArray(i.input.messages) ? r : {
					...i,
					input: {
						...i.input,
						messages: i.input.messages.map((e) => this.upgradeInboundMessage(e))
					}
				};
			}
			default: return e;
		}
	}
	upgradeInboundMessage(e) {
		e = lm(e, this.noticeNullOncePerRun);
		let t = e.content;
		return !Array.isArray(t) || !t.some((e) => typeof e == "object" && !!e && e.type === "binary") ? e : (this.warn("binary input content", "the modern media content parts"), Zp(e));
	}
}, fm = () => (e) => An(() => {
	let t = new dm();
	return e.pipe(Tn((e) => t.transformEvent(e)));
});
function pm(e, t = /* @__PURE__ */ new Date()) {
	return e.expiresAt !== void 0 && new Date(e.expiresAt) <= t;
}
function mm() {
	return typeof process < "u" && process.env !== void 0 && !!process.env.SUPPRESS_TRANSFORMATION_WARNINGS;
}
function hm(e) {
	mm() || console.warn(`[ag-ui][compat] Flattening message content for a <=0.0.39 peer DROPS non-text parts (${e.join(", ")}). The peer cannot receive them; upgrade it to keep media content. See the repo-root DEPRECATIONS.md.`);
}
function gm(e) {
	mm() || console.warn(`[ag-ui][compat] Not flattening message content for a <=0.0.39 peer: ${e} content part(s) claim type "text" but carry a malformed 'text' value. That is a defect in the message, not media the peer cannot represent, and a downgrade must not repair it — the content is passed on unchanged so the outgoing enforcement boundary reports it. See the repo-root DEPRECATIONS.md.`);
}
function _m(e) {
	let t = e.content;
	if (Array.isArray(t)) {
		let n = (e) => typeof e == "object" && !!e && "type" in e && e.type === "text", r = (e) => n(e) && typeof e.text == "string", i = t.filter((e) => n(e) && !r(e));
		if (i.length > 0) return gm(i.length), e;
		let a = t.filter((e) => !r(e)).map((e) => typeof e == "object" && e && "type" in e ? String(e.type) : typeof e);
		a.length > 0 && hm(a);
		let o = t.filter(r).map((e) => e.text).join("");
		return {
			...e,
			content: o
		};
	}
	return typeof t == "string" ? e : t === void 0 ? {
		...e,
		content: ""
	} : e;
}
var vm = class extends Gp {
	run(e, t) {
		let { parentRunId: n, ...r } = e, i = {
			...r,
			messages: r.messages.map(_m)
		};
		return this.runNext(i, t);
	}
}, ym = "THINKING_START", bm = "THINKING_END", xm = "THINKING_TEXT_MESSAGE_START", Sm = "THINKING_TEXT_MESSAGE_CONTENT", Cm = "THINKING_TEXT_MESSAGE_END", wm = class extends Gp {
	constructor(...e) {
		super(...e), this.currentReasoningId = null, this.currentMessageId = null;
	}
	warnAboutTransformation(e, t) {
		typeof process < "u" && process.env !== void 0 && process.env.SUPPRESS_TRANSFORMATION_WARNINGS || console.warn(`AG-UI is converting ${e} to ${t}. To remove this warning, upgrade your AG-UI integration package (e.g. @ag-ui/langgraph). To surpress it, set SUPPRESS_TRANSFORMATION_WARNINGS=true in your .env file.`);
	}
	run(e, t) {
		return this.currentReasoningId = null, this.currentMessageId = null, this.runNext(e, t).pipe(Tn((e) => this.transformEvent(e)));
	}
	transformEvent(e) {
		switch (e.type) {
			case ym: {
				this.currentReasoningId = Wf();
				let { title: t, ...n } = e;
				return this.warnAboutTransformation(ym, C.REASONING_START), {
					...n,
					type: C.REASONING_START,
					messageId: this.currentReasoningId
				};
			}
			case xm: return this.currentMessageId = Wf(), this.warnAboutTransformation(xm, C.REASONING_MESSAGE_START), {
				...e,
				type: C.REASONING_MESSAGE_START,
				messageId: this.currentMessageId,
				role: "reasoning"
			};
			case Sm: {
				let { delta: t, ...n } = e;
				return this.warnAboutTransformation(Sm, C.REASONING_MESSAGE_CONTENT), {
					...n,
					type: C.REASONING_MESSAGE_CONTENT,
					messageId: this.currentMessageId ?? Wf(),
					delta: t
				};
			}
			case Cm: {
				let t = this.currentMessageId ?? Wf();
				return this.warnAboutTransformation(Cm, C.REASONING_MESSAGE_END), {
					...e,
					type: C.REASONING_MESSAGE_END,
					messageId: t
				};
			}
			case bm: {
				let t = this.currentReasoningId ?? Wf();
				return this.warnAboutTransformation(bm, C.REASONING_END), {
					...e,
					type: C.REASONING_END,
					messageId: t
				};
			}
			default: return e;
		}
	}
}, Tm = "SUBAGENT_STARTED", Em = "SUBAGENT_FINISHED", Dm = "SUBAGENT_ERROR";
function Om(e) {
	if (e && typeof e == "object" && "subagentRunId" in e) {
		let { subagentRunId: t, ...n } = e;
		return n;
	}
	return e;
}
function km(e) {
	return e.map((e) => Om(e));
}
var Am = class extends Gp {
	warnDroppedLifecycleEvent(e) {
		typeof process < "u" && process.env !== void 0 && process.env.SUPPRESS_TRANSFORMATION_WARNINGS || console.warn(`AG-UI is dropping ${e} because the target agent predates subagent support. To remove this warning, upgrade your AG-UI integration package. To suppress it, set SUPPRESS_TRANSFORMATION_WARNINGS=true in your .env file.`);
	}
	run(e, t) {
		let n = {
			...e,
			messages: (e.messages ?? []).map((e) => Om(e))
		};
		return this.runNext(n, t).pipe(Bn((e) => {
			let t = e.type;
			(t === Tm || t === Em || t === Dm) && this.warnDroppedLifecycleEvent(t);
		}), jn((e) => {
			let t = e.type;
			return t !== Tm && t !== Em && t !== Dm;
		}), Tn((e) => {
			let t = Om(e);
			if (t.type === C.MESSAGES_SNAPSHOT) {
				let e = t;
				if (Array.isArray(e.messages)) return {
					...e,
					messages: km(e.messages)
				};
			}
			if (t.type === C.RUN_FINISHED) {
				let e = t;
				if (e.outcome && Array.isArray(e.outcome.interrupts)) return {
					...e,
					outcome: {
						...e.outcome,
						interrupts: e.outcome.interrupts.map((e) => Om(e))
					}
				};
			}
			if (t.type === C.RUN_STARTED) {
				let e = t;
				if (e.input && Array.isArray(e.input.messages)) return {
					...e,
					input: {
						...e.input,
						messages: km(e.input.messages)
					}
				};
			}
			return t;
		}));
	}
}, jm = "1.0.2", Mm = !1, Nm = /* @__PURE__ */ new WeakSet(), Pm = (e, t) => /^\d+\.\d+$/.test(e) ? Bf(e, t) > 0 ? "newer" : "not-newer" : "uninterpretable", Fm = (e) => {
	let t = e.protocolVersion;
	if (t !== void 0 && t !== "1.0") switch (Pm(t, "1.0")) {
		case "uninterpretable":
			console.warn(`[ag-ui] The producer declared protocol version '${t}', which this client cannot interpret.`);
			return;
		case "newer":
			console.warn(`[ag-ui] The producer speaks protocol ${t}; this client speaks 1.0. Unrecognised material will be stripped with warnings.`);
			return;
		case "not-newer": return;
	}
}, Im = class e {
	resolvePeerCeiling(t) {
		if (this.resolvingPeerCeiling) return jm;
		let n = Object.getOwnPropertyDescriptor(this, "maxVersion"), r = Object.getOwnPropertyDescriptor(this, "maxProtocolVersion"), i = Object.getPrototypeOf(this);
		for (; i && i !== e.prototype;) n ??= Object.getOwnPropertyDescriptor(i, "maxVersion"), r ??= Object.getOwnPropertyDescriptor(i, "maxProtocolVersion"), i = Object.getPrototypeOf(i);
		if (t === "maxVersion" && n) return jm;
		let a = t === "maxProtocolVersion" ? n : r;
		if (!a) return jm;
		this.resolvingPeerCeiling = !0;
		try {
			return a.get ? a.get.call(this) : a.value;
		} finally {
			this.resolvingPeerCeiling = !1;
		}
	}
	get maxProtocolVersion() {
		return this.resolvePeerCeiling("maxProtocolVersion");
	}
	get maxVersion() {
		return !this.resolvingPeerCeiling && !Mm && (Mm = !0, console.warn("[ag-ui] AbstractAgent.maxVersion is deprecated — use maxProtocolVersion. Same value; the new name says whose version it is and that it is a ceiling.")), this.resolvePeerCeiling("maxVersion");
	}
	get debug() {
		return this._debug;
	}
	set debug(e) {
		this._debug = Yf(e), this._debugLogger = Qf(this._debug);
	}
	get debugLogger() {
		return this._debugLogger;
	}
	set debugLogger(e) {
		this._debugLogger = typeof e == "boolean" ? e ? Qf(Yf(!0)) : void 0 : e;
	}
	resolvedCeilingDuringConstruction() {
		let e = this.maxProtocolVersion;
		if (typeof e != "string" || !Vf(e)) throw new w(`maxProtocolVersion resolved to ${JSON.stringify(e)} during construction, which is not a version this client can compare. A ceiling read from an instance field is not available yet — return a literal from the getter.`);
		return e;
	}
	constructor({ agentId: e, description: t, threadId: n, initialMessages: r, initialState: i, debug: a } = {}) {
		this.subscribers = [], this.isRunning = !1, this.pendingInterrupts = [], this.middlewares = [], this.resolvingPeerCeiling = !1, this.agentId = e, this.description = t ?? "", this.threadId = n ?? S(), this.messages = Z(r ?? []), this.state = Z(i ?? {}), this._debug = Yf(a), this._debugLogger = Qf(this._debug);
		let o = this.resolvedCeilingDuringConstruction();
		Bf(o, "0.0.39") <= 0 && this.middlewares.unshift(new vm()), Bf(o, "0.0.45") <= 0 && this.middlewares.unshift(new wm()), Bf(o, "0.0.57") <= 0 && this.middlewares.unshift(new Am());
	}
	subscribe(e) {
		return this.subscribers.push(e), { unsubscribe: () => {
			this.subscribers = this.subscribers.filter((t) => t !== e);
		} };
	}
	use(...e) {
		let t = e.map((e) => typeof e == "function" ? new Kp(e) : e);
		return this.middlewares.push(...t), this;
	}
	async runAgent(e, t) {
		try {
			this.isRunning = !0, this.agentId = this.agentId ?? S();
			let n = this.prepareRunAgentInput(e);
			this.debugLogger?.lifecycle("LIFECYCLE", "Run started:", {
				agentId: this.agentId,
				threadId: this.threadId
			});
			let r, i = new Set(this.messages.map((e) => e.id)), a = [
				{
					onRunStartedEvent: ({ event: e }) => Fm(e),
					onRunFinishedEvent: (e) => {
						e.outcome === "success" && (r = e.result);
					}
				},
				...this.subscribers,
				t ?? {}
			];
			Nm.add(n), await this.onInitialize(n, a), this.activeRunDetach$ = new zt();
			let o;
			this.activeRunCompletionPromise = new Promise((e) => {
				o = e;
			}), await wn(kt(() => [...this.middlewares, new dm()].reduceRight((e, t) => ({
				run: (n) => t.run(n, e),
				get messages() {
					return e.messages;
				},
				get state() {
					return e.state;
				}
			}), this).run(n), Up(this.debugLogger), Ap(this.debugLogger), rp(this.debugLogger), (e) => e.pipe(zn(this.activeRunDetach$)), (e) => this.applyBeforeSourceError(n, e, a), Mn((e) => (this.debugLogger?.lifecycle("LIFECYCLE", "Run errored:", {
				agentId: this.agentId,
				error: e instanceof Error ? e.message : String(e)
			}), this.isRunning = !1, this.onError(n, e, a))), Ln(() => {
				this.debugLogger?.lifecycle("LIFECYCLE", "Run finished:", {
					agentId: this.agentId,
					threadId: this.threadId
				}), this.isRunning = !1, this.onFinalize(n, a), o?.(), o = void 0, this.activeRunCompletionPromise = void 0, this.activeRunDetach$ = void 0;
			}))(O(null)));
			let s = Z(this.messages).filter((e) => !i.has(e.id));
			return {
				result: r,
				newMessages: s
			};
		} finally {
			this.isRunning = !1;
		}
	}
	connect(e) {
		throw new ae();
	}
	async connectAgent(e, t) {
		try {
			this.isRunning = !0, this.agentId = this.agentId ?? S();
			let n = this.prepareRunAgentInput(e), r, i = new Set(this.messages.map((e) => e.id)), a = [
				{
					onRunStartedEvent: ({ event: e }) => Fm(e),
					onRunFinishedEvent: (e) => {
						e.outcome === "success" && (r = e.result);
					}
				},
				...this.subscribers,
				t ?? {}
			];
			await this.onInitialize(n, a), this.activeRunDetach$ = new zt();
			let o;
			this.activeRunCompletionPromise = new Promise((e) => {
				o = e;
			}), await wn(kt(() => An(() => this.connect(n)), (e) => Up(this.debugLogger)(fm()(e)), Ap(this.debugLogger), rp(this.debugLogger), (e) => e.pipe(zn(this.activeRunDetach$)), (e) => this.applyBeforeSourceError(n, e, a), Mn((e) => (this.isRunning = !1, e instanceof ae ? Ut : this.onError(n, e, a))), Ln(() => {
				this.isRunning = !1, this.onFinalize(n, a), o?.(), o = void 0, this.activeRunCompletionPromise = void 0, this.activeRunDetach$ = void 0;
			}))(O(null)), { defaultValue: void 0 });
			let s = Z(this.messages).filter((e) => !i.has(e.id));
			return {
				result: r,
				newMessages: s
			};
		} finally {
			this.isRunning = !1;
		}
	}
	abortRun() {}
	async detachActiveRun() {
		if (!this.activeRunDetach$) return;
		let e = this.activeRunCompletionPromise ?? Promise.resolve();
		this.activeRunDetach$.next(), this.activeRunDetach$?.complete(), await e;
	}
	applyBeforeSourceError(e, t, n) {
		return An(() => {
			let r, i = t.pipe(Mn((e) => (r = { error: e }, Ut)));
			return this.processApplyEvents(e, this.apply(e, i, n), n).pipe(Fn(An(() => {
				let e = r;
				return e ? k(() => e.error) : Ut;
			})));
		});
	}
	apply(e, t, n) {
		return tp(e, t, this, n, this.debugLogger);
	}
	processApplyEvents(e, t, n) {
		return t.pipe(Bn((t) => {
			t.messages && (this.messages = t.messages, n.forEach((t) => {
				t.onMessagesChanged?.({
					messages: this.messages,
					state: this.state,
					agent: this,
					input: e
				});
			})), t.state !== void 0 && (this.state = t.state, n.forEach((t) => {
				t.onStateChanged?.({
					state: this.state,
					messages: this.messages,
					agent: this,
					input: e
				});
			}));
		}));
	}
	prepareRunAgentInput(e) {
		let t = Z(this.messages);
		for (let e of t) e.subagentRunId === null && delete e.subagentRunId;
		let n = t.filter((e) => e.role !== "activity");
		return {
			threadId: this.threadId,
			runId: e?.runId || S(),
			...Bf(this.maxProtocolVersion, jm) >= 0 && { protocolVersion: "1.0" },
			tools: Z(e?.tools ?? []),
			context: Z(e?.context ?? []),
			forwardedProps: Z(e?.forwardedProps ?? {}),
			state: Z(this.state),
			messages: n,
			...e?.resume === void 0 ? {} : { resume: Z(e.resume) }
		};
	}
	async onInitialize(e, t) {
		if (Nm.has(e) && this.pendingInterrupts.length > 0) {
			let t = new Set((e.resume ?? []).map((e) => e.interruptId)), n = this.pendingInterrupts.map((e) => e.id).filter((e) => !t.has(e));
			if (n.length > 0) throw new w(`Thread has ${n.length} pending interrupt(s) not addressed by resume: ${n.join(", ")}`);
			for (let t of this.pendingInterrupts) if (pm(t) && (e.resume ?? []).find((e) => e.interruptId === t.id)?.status !== "cancelled") throw new w(`Interrupt ${t.id} expired at ${t.expiresAt} and can no longer be answered. Cancel it to continue the thread.`);
		}
		let n = await Q(t, this.messages, this.state, (t, n, r) => t.onRunInitialized?.({
			messages: n,
			state: r,
			agent: this,
			input: e
		}));
		if (n.messages !== void 0 || n.state !== void 0) {
			if (n.messages) {
				this.messages = n.messages;
				for (let e of n.messages) e.subagentRunId === null && delete e.subagentRunId;
				e.messages = n.messages.filter((e) => e.role !== "activity"), t.forEach((t) => {
					t.onMessagesChanged?.({
						messages: this.messages,
						state: this.state,
						agent: this,
						input: e
					});
				});
			}
			n.state !== void 0 && (this.state = n.state, e.state = n.state, t.forEach((t) => {
				t.onStateChanged?.({
					state: this.state,
					messages: this.messages,
					agent: this,
					input: e
				});
			}));
		}
	}
	onError(e, t, n) {
		return Sn(Q(n, this.messages, this.state, (n, r, i) => n.onRunFailed?.({
			error: t,
			messages: r,
			state: i,
			agent: this,
			input: e
		}))).pipe(Tn((r) => {
			let i = r;
			if ((i.messages !== void 0 || i.state !== void 0) && (i.messages !== void 0 && (this.messages = i.messages, n.forEach((t) => {
				t.onMessagesChanged?.({
					messages: this.messages,
					state: this.state,
					agent: this,
					input: e
				});
			})), i.state !== void 0 && (this.state = i.state, n.forEach((t) => {
				t.onStateChanged?.({
					state: this.state,
					messages: this.messages,
					agent: this,
					input: e
				});
			}))), i.stopPropagation !== !0) {
				let e = String(t);
				if (t.name !== "AbortError" && t.message !== "Fetch is aborted" && t.message !== "signal is aborted without reason" && t.message !== "component unmounted" && e !== "component unmounted") throw console.error("Agent execution failed:", t), t;
			}
			return {};
		}));
	}
	async onFinalize(e, t) {
		let n = await Q(t, this.messages, this.state, (t, n, r) => t.onRunFinalized?.({
			messages: n,
			state: r,
			agent: this,
			input: e
		}));
		(n.messages !== void 0 || n.state !== void 0) && (n.messages !== void 0 && (this.messages = n.messages, t.forEach((t) => {
			t.onMessagesChanged?.({
				messages: this.messages,
				state: this.state,
				agent: this,
				input: e
			});
		})), n.state !== void 0 && (this.state = n.state, t.forEach((t) => {
			t.onStateChanged?.({
				state: this.state,
				messages: this.messages,
				agent: this,
				input: e
			});
		})));
	}
	clone() {
		let e = Object.create(Object.getPrototypeOf(this));
		return e.agentId = this.agentId, e.description = this.description, e.threadId = this.threadId, e.messages = Z(this.messages), e.state = Z(this.state), e._debug = this._debug, e._debugLogger = this._debugLogger, e.isRunning = this.isRunning, e.subscribers = [...this.subscribers], e.middlewares = [...this.middlewares], e.pendingInterrupts = Z(this.pendingInterrupts), e;
	}
	addMessage(e) {
		this.messages.push(e), (async () => {
			for (let t of this.subscribers) await t.onNewMessage?.({
				message: e,
				messages: this.messages,
				state: this.state,
				agent: this
			});
			if (e.role === "assistant" && e.toolCalls) for (let t of e.toolCalls) for (let e of this.subscribers) await e.onNewToolCall?.({
				toolCall: t,
				messages: this.messages,
				state: this.state,
				agent: this
			});
			for (let e of this.subscribers) await e.onMessagesChanged?.({
				messages: this.messages,
				state: this.state,
				agent: this
			});
		})();
	}
	addMessages(e) {
		this.messages.push(...e), (async () => {
			for (let t of e) {
				for (let e of this.subscribers) await e.onNewMessage?.({
					message: t,
					messages: this.messages,
					state: this.state,
					agent: this
				});
				if (t.role === "assistant" && t.toolCalls) for (let e of t.toolCalls) for (let t of this.subscribers) await t.onNewToolCall?.({
					toolCall: e,
					messages: this.messages,
					state: this.state,
					agent: this
				});
			}
			for (let e of this.subscribers) await e.onMessagesChanged?.({
				messages: this.messages,
				state: this.state,
				agent: this
			});
		})();
	}
	setMessages(e) {
		this.messages = Z(e), (async () => {
			for (let e of this.subscribers) await e.onMessagesChanged?.({
				messages: this.messages,
				state: this.state,
				agent: this
			});
		})();
	}
	setState(e) {
		this.state = Z(e), (async () => {
			for (let e of this.subscribers) await e.onStateChanged?.({
				messages: this.messages,
				state: this.state,
				agent: this
			});
		})();
	}
	legacy_to_be_removed_runAgentBridged(e) {
		this.agentId = this.agentId ?? S();
		let t = this.prepareRunAgentInput(e);
		return [...this.middlewares, new dm()].reduceRight((e, t) => ({
			run: (n) => t.run(n, e),
			get messages() {
				return e.messages;
			},
			get state() {
				return e.state;
			}
		}), this).run(t).pipe(Up(this.debugLogger), Ap(this.debugLogger), rp(this.debugLogger), gp(this.threadId, t.runId, this.agentId), (e) => e.pipe(Tn((e) => (this.debugLogger?.event("LEGACY", "Event:", e, { type: e.type }), e))));
	}
};
function Lm(e) {
	if (!Array.isArray(e.messages)) return e;
	let t = !1, n = e.messages.map((e) => {
		if (e.subagentRunId === null) {
			t = !0;
			let n = { ...e };
			return delete n.subagentRunId, n;
		}
		return e;
	});
	return t ? {
		...e,
		messages: n
	} : e;
}
var Rm = class extends Im {
	requestInit(e) {
		return {
			method: "POST",
			headers: {
				...this.headers,
				"Content-Type": "application/json",
				Accept: "text/event-stream"
			},
			body: JSON.stringify(Lm(e)),
			signal: this.abortController.signal
		};
	}
	runAgent(e, t) {
		return this.abortController = e?.abortController ?? new AbortController(), super.runAgent(e, t);
	}
	abortRun() {
		this.abortController.abort(), super.abortRun();
	}
	constructor(e) {
		super(e), this.abortController = new AbortController(), this.url = e.url, this.headers = Z(e.headers ?? {}), this.fetch = e.fetch ?? ((e, t) => fetch(e, t));
	}
	run(e) {
		return dp(ap(() => this.fetch(this.url, this.requestInit(Wp(e)))), this.debugLogger);
	}
	clone() {
		let e = super.clone();
		e.url = this.url, e.headers = Z(this.headers ?? {}), e.fetch = this.fetch;
		let t = new AbortController(), n = this.abortController.signal;
		return n.aborted && t.abort(n.reason), e.abortController = t, e;
	}
}, zm = /* @__PURE__ */ t(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), $ = (/* @__PURE__ */ t(((e, t) => {
	t.exports = zm();
})))();
function Bm(e, t) {
	return `${e.replace(/\/+$/, "")}/agent/${encodeURIComponent(t)}/run`;
}
var Vm = (0, d.createContext)(null);
function Hm({ runtimeUrl: e, agentId: t, headers: n, children: r }) {
	let [i] = (0, d.useReducer)((e) => e, void 0, () => new Rm({
		url: Bm(e, t),
		agentId: t,
		headers: n
	}));
	return /* @__PURE__ */ (0, $.jsx)(Vm.Provider, {
		value: i,
		children: r
	});
}
function Um() {
	let e = (0, d.useContext)(Vm);
	if (!e) throw Error("useAgent needs an AgentProvider");
	let [, t] = (0, d.useReducer)((e) => e + 1, 0);
	return (0, d.useEffect)(() => {
		let n = 0, r = () => {
			n ||= requestAnimationFrame(() => (n = 0, t()));
		}, { unsubscribe: i } = e.subscribe({
			onMessagesChanged: r,
			onStateChanged: r,
			onRunInitialized: r,
			onRunFinalized: r,
			onRunFailed: r
		});
		return () => {
			n && cancelAnimationFrame(n), i();
		};
	}, [e]), {
		agent: e,
		isReady: !0
	};
}
// src/genui/plain.ts
var Wm = {
	en: {
		CREDIT_HISTORY: "Your credit history doesn't meet our requirements right now.",
		REPAYMENTS_TOO_HIGH: "The new EMI would take too much of your monthly income.",
		INCOME: "Your income doesn't support this loan right now.",
		EMPLOYMENT: "Your time in your current job doesn't meet our requirements yet.",
		RECENT_APPLICATIONS: "There have been several recent credit applications on your profile.",
		DETAILS_NOT_VERIFIED: "We couldn't verify some details.",
		DOCUMENTS: "Some documents are missing or unclear.",
		REQUEST_OUTSIDE_OFFER: "The amount or repayment period you asked for is outside what we offer.",
		CHECKS_PENDING: "We couldn't finish one of our checks yet.",
		OTHER: "Your application didn't meet our requirements for this loan."
	},
	hi: {
		CREDIT_HISTORY: "आपका क्रेडिट इतिहास अभी हमारी आवश्यकताओं को पूरा नहीं करता।",
		REPAYMENTS_TOO_HIGH: "नई EMI आपकी मासिक आय का बहुत बड़ा हिस्सा ले लेगी।",
		INCOME: "आपकी आय अभी इस लोन के लिए पर्याप्त नहीं है।",
		EMPLOYMENT: "आपकी मौजूदा नौकरी की अवधि अभी हमारी आवश्यकताओं को पूरा नहीं करती।",
		RECENT_APPLICATIONS: "हाल ही में आपकी प्रोफ़ाइल पर कई क्रेडिट आवेदन हुए हैं।",
		DETAILS_NOT_VERIFIED: "हम कुछ विवरणों की पुष्टि नहीं कर सके।",
		DOCUMENTS: "कुछ दस्तावेज़ अधूरे हैं या साफ़ नहीं हैं।",
		REQUEST_OUTSIDE_OFFER: "आपने जो राशि या चुकौती अवधि माँगी है, वह हमारे ऑफ़र से बाहर है।",
		CHECKS_PENDING: "हम अभी अपनी एक जाँच पूरी नहीं कर सके।",
		OTHER: "आपका आवेदन इस लोन के लिए हमारी आवश्यकताओं को पूरा नहीं करता।"
	},
	te: {
		CREDIT_HISTORY: "మీ క్రెడిట్ చరిత్ర ప్రస్తుతం మా అవసరాలకు సరిపోవడం లేదు.",
		REPAYMENTS_TOO_HIGH: "కొత్త EMI మీ నెలసరి ఆదాయంలో చాలా ఎక్కువ భాగం తీసుకుంటుంది.",
		INCOME: "మీ ఆదాయం ప్రస్తుతం ఈ లోన్‌కు సరిపోవడం లేదు.",
		EMPLOYMENT: "మీ ప్రస్తుత ఉద్యోగంలో గడిపిన కాలం ఇంకా మా అవసరాలకు సరిపోవడం లేదు.",
		RECENT_APPLICATIONS: "ఇటీవల మీ ప్రొఫైల్‌పై చాలా క్రెడిట్ దరఖాస్తులు ఉన్నాయి.",
		DETAILS_NOT_VERIFIED: "మేము కొన్ని వివరాలను ధృవీకరించలేకపోయాము.",
		DOCUMENTS: "కొన్ని పత్రాలు లేవు లేదా స్పష్టంగా లేవు.",
		REQUEST_OUTSIDE_OFFER: "మీరు అడిగిన మొత్తం లేదా తిరిగి చెల్లింపు కాలం మేము అందించే పరిధికి వెలుపల ఉంది.",
		CHECKS_PENDING: "మేము మా తనిఖీలలో ఒకదాన్ని ఇంకా పూర్తి చేయలేకపోయాము.",
		OTHER: "మీ దరఖాస్తు ఈ లోన్‌కు మా అవసరాలకు సరిపోలేదు."
	}
}, Gm = {
	en: {
		COUNTER: "We can't offer the full amount you asked for. The most we can offer you is shown below.",
		OUTSIDE: "The amount you asked for is outside what we offer. We have shown the most we can offer instead.",
		APPROVED: "Good news: your application was approved. Your loan details are below.",
		REJECTED: "We can't approve this application right now. These are the main things that held it back.",
		REVIEW: "Your application needs a closer look from our team. You don't need to do anything unless we contact you.",
		INFO: "We need a few details from you before we can finish checking your application.",
		ERROR: "We couldn't finish checking your application yet. It stays open, and you don't need to do anything right now."
	},
	hi: {
		COUNTER: "हम आपकी माँगी गई पूरी राशि नहीं दे सकते। हम जितना अधिकतम दे सकते हैं, वह नीचे दिखाया गया है।",
		OUTSIDE: "आपने जो राशि माँगी है, वह हमारे लोन विकल्पों से बाहर है। इसके बजाय हम जितना अधिकतम दे सकते हैं, वह नीचे दिखाया गया है।",
		APPROVED: "अच्छी ख़बर: आपका आवेदन स्वीकृत हो गया है। आपके लोन का विवरण नीचे है।",
		REJECTED: "हम अभी यह आवेदन स्वीकृत नहीं कर सकते। इसके मुख्य कारण ये हैं।",
		REVIEW: "हमारी टीम आपके आवेदन को ध्यान से देख रही है। जब तक हम संपर्क न करें, आपको कुछ करने की ज़रूरत नहीं है।",
		INFO: "आपके आवेदन की जाँच पूरी करने से पहले हमें आपसे कुछ जानकारी चाहिए।",
		ERROR: "हम अभी आपके आवेदन की जाँच पूरी नहीं कर सके। आवेदन खुला रहेगा, अभी आपको कुछ करने की ज़रूरत नहीं है।"
	},
	te: {
		COUNTER: "మీరు అడిగిన పూర్తి మొత్తాన్ని మేము ఇవ్వలేము. మేము ఇవ్వగల గరిష్ఠ మొత్తం క్రింద చూపించాము.",
		OUTSIDE: "మీరు అడిగిన మొత్తం మేము అందించే రుణాల పరిధికి బయట ఉంది. బదులుగా మేము ఇవ్వగల గరిష్ఠ మొత్తం క్రింద చూపించాము.",
		APPROVED: "శుభవార్త: మీ దరఖాస్తు ఆమోదించబడింది. మీ లోన్ వివరాలు క్రింద ఉన్నాయి.",
		REJECTED: "ప్రస్తుతం ఈ దరఖాస్తును మేము ఆమోదించలేము. దీనికి ప్రధాన కారణాలు ఇవి.",
		REVIEW: "మీ దరఖాస్తును మా బృందం జాగ్రత్తగా పరిశీలిస్తోంది. మేము సంప్రదించే వరకు మీరు ఏమీ చేయనవసరం లేదు.",
		INFO: "మీ దరఖాస్తు తనిఖీ పూర్తి చేయడానికి ముందు మాకు మీ నుండి కొన్ని వివరాలు కావాలి.",
		ERROR: "మేము ఇంకా మీ దరఖాస్తు తనిఖీ పూర్తి చేయలేకపోయాము. దరఖాస్తు తెరిచే ఉంటుంది, ప్రస్తుతం మీరు ఏమీ చేయనవసరం లేదు."
	}
}, Km = {
	en: {
		CREDIT_HISTORY: "Pay every EMI and card bill on time, and keep your card balances low.",
		REPAYMENTS_TOO_HIGH: "Try a smaller amount or a longer repayment period, or close a small loan first.",
		INCOME: "Make sure your full income shows in your documents, such as recent salary slips.",
		EMPLOYMENT: "Give it a little more time in your current job before you apply again.",
		RECENT_APPLICATIONS: "Avoid applying for other loans or credit cards for a while.",
		DETAILS_NOT_VERIFIED: "Check that your name and date of birth match on all your documents.",
		DOCUMENTS: "Upload clear, recent copies of the documents we asked for.",
		REQUEST_OUTSIDE_OFFER: "Choose an amount and repayment period within what we offer.",
		CHECKS_PENDING: "Nothing is needed from you now. We'll contact you if we need anything.",
		ASK: "Ask our team what would help before you apply again.",
		NEW: "You can start a new application when your circumstances change."
	},
	hi: {
		CREDIT_HISTORY: "हर EMI और कार्ड बिल समय पर चुकाएँ, और कार्ड पर बकाया कम रखें।",
		REPAYMENTS_TOO_HIGH: "कम राशि या लंबी चुकौती अवधि चुनें, या पहले कोई छोटा लोन बंद करें।",
		INCOME: "ध्यान दें कि आपकी पूरी आय आपके दस्तावेज़ों में दिखे, जैसे हाल की सैलरी स्लिप।",
		EMPLOYMENT: "दोबारा आवेदन करने से पहले अपनी मौजूदा नौकरी में थोड़ा और समय दें।",
		RECENT_APPLICATIONS: "कुछ समय तक दूसरे लोन या क्रेडिट कार्ड के लिए आवेदन न करें।",
		DETAILS_NOT_VERIFIED: "जाँच लें कि आपका नाम और जन्मतिथि सभी दस्तावेज़ों में एक जैसे हों।",
		DOCUMENTS: "माँगे गए दस्तावेज़ों की साफ़ और हाल की कॉपी अपलोड करें।",
		REQUEST_OUTSIDE_OFFER: "हमारे ऑफ़र के भीतर की राशि और चुकौती अवधि चुनें।",
		CHECKS_PENDING: "अभी आपको कुछ नहीं करना है। ज़रूरत होने पर हम आपसे संपर्क करेंगे।",
		ASK: "दोबारा आवेदन करने से पहले हमारी टीम से पूछें कि क्या मदद करेगा।",
		NEW: "परिस्थितियाँ बदलने पर आप नया आवेदन शुरू कर सकते हैं।"
	},
	te: {
		CREDIT_HISTORY: "ప్రతి EMI, కార్డ్ బిల్లును సమయానికి చెల్లించండి, కార్డ్ బకాయిలు తక్కువగా ఉంచండి.",
		REPAYMENTS_TOO_HIGH: "తక్కువ మొత్తం లేదా ఎక్కువ తిరిగి చెల్లింపు కాలం ఎంచుకోండి, లేదా ముందుగా ఒక చిన్న లోన్ మూసివేయండి.",
		INCOME: "మీ పూర్తి ఆదాయం మీ పత్రాల్లో, ఉదాహరణకు ఇటీవలి జీతం స్లిప్పుల్లో, కనిపించేలా చూసుకోండి.",
		EMPLOYMENT: "మళ్లీ దరఖాస్తు చేసే ముందు మీ ప్రస్తుత ఉద్యోగంలో ఇంకొంత కాలం కొనసాగండి.",
		RECENT_APPLICATIONS: "కొంతకాలం ఇతర లోన్లు లేదా క్రెడిట్ కార్డుల కోసం దరఖాస్తు చేయకండి.",
		DETAILS_NOT_VERIFIED: "మీ పేరు, పుట్టిన తేదీ అన్ని పత్రాల్లో ఒకేలా ఉన్నాయో లేదో చూసుకోండి.",
		DOCUMENTS: "మేము అడిగిన పత్రాల స్పష్టమైన, ఇటీవలి కాపీలను అప్‌లోడ్ చేయండి.",
		REQUEST_OUTSIDE_OFFER: "మేము అందించే పరిధిలో ఉన్న మొత్తం, తిరిగి చెల్లింపు కాలాన్ని ఎంచుకోండి.",
		CHECKS_PENDING: "ప్రస్తుతం మీరు ఏమీ చేయనవసరం లేదు. అవసరమైతే మేమే మిమ్మల్ని సంప్రదిస్తాము.",
		ASK: "మళ్లీ దరఖాస్తు చేసే ముందు ఏది సహాయపడుతుందో మా బృందాన్ని అడగండి.",
		NEW: "మీ పరిస్థితులు మారినప్పుడు కొత్త దరఖాస్తు ప్రారంభించవచ్చు."
	}
}, qm = {
	en: {
		meet: "With these numbers, you would likely meet our checks.",
		miss: "With these numbers, you wouldn't meet our checks.",
		label: "Estimate only, your application is unchanged",
		error: "We couldn't work out that estimate. Try different numbers, or ask your question in words."
	},
	hi: {
		meet: "इन आँकड़ों के साथ आप शायद हमारी जाँच पूरी कर लेंगे।",
		miss: "इन आँकड़ों के साथ आप हमारी जाँच पूरी नहीं कर पाएँगे।",
		label: "केवल अनुमान, आपका आवेदन नहीं बदला है",
		error: "हम यह अनुमान नहीं निकाल सके। दूसरे आँकड़े आज़माएँ, या अपना सवाल शब्दों में पूछें।"
	},
	te: {
		meet: "ఈ సంఖ్యలతో మీరు మా తనిఖీలను బహుశా అందుకుంటారు.",
		miss: "ఈ సంఖ్యలతో మీరు మా తనిఖీలను అందుకోలేరు.",
		label: "అంచనా మాత్రమే, మీ దరఖాస్తు మారలేదు",
		error: "మేము ఆ అంచనాను లెక్కించలేకపోయాము. వేరే సంఖ్యలు ప్రయత్నించండి, లేదా మీ ప్రశ్నను మాటల్లో అడగండి."
	}
}, Jm = {
	CREDIT_HISTORY: "CREDIT_HISTORY",
	REPAYMENTS_TOO_HIGH: "REPAYMENTS_TOO_HIGH",
	INCOME_NOT_VERIFIED_OR_INSUFFICIENT: "INCOME",
	INCOME: "INCOME",
	EMPLOYMENT_STABILITY: "EMPLOYMENT",
	EMPLOYMENT: "EMPLOYMENT",
	RECENT_CREDIT_APPLICATIONS: "RECENT_APPLICATIONS",
	RECENT_APPLICATIONS: "RECENT_APPLICATIONS",
	DETAILS_NOT_VERIFIED: "DETAILS_NOT_VERIFIED",
	DOCUMENTS_INCOMPLETE_OR_UNCLEAR: "DOCUMENTS",
	DOCUMENTS: "DOCUMENTS",
	REQUEST_OUTSIDE_OFFER: "REQUEST_OUTSIDE_OFFER",
	CHECKS_PENDING: "CHECKS_PENDING",
	OTHER: "OTHER"
}, Ym = [
	["DETAILS_NOT_VERIFIED", /fraud|tamper|duplicat|negative|signature|identity|mismatch|verif|kyc|\bpan\b|aadhaar|caution|suspicious|unusual|integrity/i],
	["CHECKS_PENDING", /provider|timeout|time out|unavailable|not available|outage|pending/i],
	["DOCUMENTS", /\bdocs?\b|document|unclear|illegible/i],
	["REPAYMENTS_TOO_HIGH", /foir|\bemis?\b|obligation|repay|debt|\bdti\b|afford/i],
	["RECENT_APPLICATIONS", /enquir|inquir|recent (credit )?appl|applications? recently/i],
	["CREDIT_HISTORY", /credit|cibil|score|bureau|\bdpd\b|write ?off|settle|default|overdue|delinquen/i],
	["EMPLOYMENT", /employ|\bjob\b|probation|work ?ex/i],
	["INCOME", /income|salary/i],
	["REQUEST_OUTSIDE_OFFER", /amount|tenure|purpose|outside|product|loan limit|counter/i]
];
function Xm(e) {
	if (!e.trim()) return null;
	for (let [t, n] of Ym) if (n.test(e)) return t;
	return null;
}
function Zm(e) {
	return e.filter(Boolean).join(" ").replace(/[_-]+/g, " ");
}
function Qm(e) {
	let t = typeof e == "string" ? { code: e } : e;
	return Jm[String(t.category ?? "").toUpperCase()] || (Xm(Zm([
		t.code,
		t.reason_code,
		t.rule_id
	])) ?? Xm(Zm([t.name, t.text])) ?? "OTHER");
}
function $m(e, t = 3) {
	let n = [];
	for (let t of e) {
		let e = Qm(t);
		n.includes(e) || n.push(e);
	}
	return n.length > 1 && (n = n.filter((e) => e !== "OTHER")), n.slice(0, t);
}
function eh(e) {
	return e === "hi" || e === "te" ? e : "en";
}
function th(e, t) {
	return Wm[eh(t)][e] ?? Wm[eh(t)].OTHER;
}
var nh = {
	APPROVED: "APPROVED",
	REJECTED: "REJECTED",
	REVIEW: "REVIEW",
	MANUAL_REVIEW: "REVIEW",
	INFO_REQUESTED: "INFO",
	INFO: "INFO",
	ERROR: "ERROR",
	COUNTER: "COUNTER",
	OUTSIDE: "OUTSIDE"
};
function rh(e, t) {
	let n = nh[String(e ?? "").toUpperCase()];
	return n ? Gm[eh(t)][n] : null;
}
function ih(e, t) {
	let n = Km[eh(t)], r = [];
	for (let t of e) {
		let e = t === "OTHER" ? void 0 : n[t];
		e && !r.includes(e) && r.push(e);
	}
	let i = r.slice(0, 3);
	for (let e of [n.ASK, n.NEW]) i.length < 2 && !i.includes(e) && i.push(e);
	return i;
}
function ah(e) {
	if (!e) return null;
	let t = e.toUpperCase();
	return [
		"COULD_NOT_ESTIMATE",
		"ERROR",
		"MANUAL_REVIEW",
		"MORE_INFORMATION_REQUIRED",
		"REVIEW"
	].includes(t) ? null : t === "APPROVED" || t === "WOULD_LIKELY_MEET" || t === "MEET" || t === "ELIGIBILITY_CONDITIONS_MET";
}
// src/genui/schema.ts
function oh(e) {
	return typeof e != "object" || !e || Array.isArray(e) ? null : e;
}
function sh(e) {
	return typeof e == "string" && e.trim() ? e : null;
}
function ch(e) {
	return Array.isArray(e) ? e.filter((e) => typeof e == "string" && e.trim() !== "") : [];
}
function lh(e) {
	return typeof e == "boolean" ? e : null;
}
function uh(e) {
	return typeof e == "number" && Number.isFinite(e) ? e : null;
}
var dh = 600;
function fh(e, t) {
	let n = sh(e);
	return n ? n.length > t ? `${n.slice(0, t)}…` : n : null;
}
function ph(e) {
	let t = uh(e);
	return t !== null && Number.isInteger(t) && t > 0 ? t : null;
}
function mh(e) {
	let t = oh(e);
	if (!t) return null;
	let n = sh(t.label), r = sh(t.document_id), i = sh(t.title);
	return !n || !r || !i ? null : {
		label: n,
		document_id: r,
		title: i,
		section: sh(t.section),
		page: ph(t.page),
		source_url: sh(t.source_url),
		relationship: sh(t.relationship),
		applies_to_entity: ch(t.applies_to_entity),
		excerpt: fh(t.excerpt, dh)
	};
}
function hh(e) {
	let t = oh(e);
	if (!t) return null;
	let n = sh(t.rule_id), r = sh(t.result);
	return !n || !r ? null : {
		rule_id: n,
		result: r,
		reason_code: sh(t.reason_code),
		category: sh(t.category) ?? sh(t.reason_category),
		name: sh(t.name)
	};
}
function gh(e) {
	let t = oh(e);
	if (!t) return [];
	let n = [];
	return (sh(t.provider_error) || t.outcome_kind === "PROVIDER_FAILURE" || t.outcome_kind === "EVALUATION_ERROR") && n.push({ category: "CHECKS_PENDING" }), (t.outcome_kind === "DATA_QUALITY_HOLD" || t.score_conflict === !0) && n.push({ category: "DETAILS_NOT_VERIFIED" }), t.outcome_kind === "CREDIT_REJECTION" && n.push({ category: "CREDIT_HISTORY" }), n;
}
function _h(e) {
	let t = uh(e);
	return t !== null && t > 0 ? t : null;
}
function vh(e) {
	let t = oh(e.offer) ?? e, n = {
		amount: _h(t.amount) ?? _h(t.loan_amount) ?? _h(t.offer_amount),
		emi: _h(t.emi),
		tenure_months: _h(t.tenure_months) ?? _h(t.tenure)
	};
	return n.amount || n.emi || n.tenure_months ? n : null;
}
var yh = {
	ELIGIBILITY_CONDITIONS_MET: "APPROVED",
	COUNTER_OFFER: "COUNTER",
	MANUAL_REVIEW: "REVIEW",
	MORE_INFORMATION_REQUIRED: "INFO_REQUESTED",
	DECLINE: "REJECTED"
};
function bh(e) {
	return e && (yh[e.toUpperCase()] ?? e);
}
function xh(e) {
	let t = oh(e);
	if (!t) return null;
	let n = bh(sh(t.decision)), r = bh(sh(t.recorded_outcome)), i = sh(t.lifecycle_state);
	if (!n && !r && !i || t.rules !== void 0 && t.rules !== null && !Array.isArray(t.rules) || t.bureau !== void 0 && t.bureau !== null && !oh(t.bureau)) return null;
	let a = (r ?? n ?? "").toUpperCase(), o = ch(t.reason_categories).map((e) => ({ category: e })), s = (Array.isArray(t.rules) ? t.rules : []).map(hh).filter((e) => e !== null && e.result === "FAIL"), c = ch(t.failed_reason_codes).map((e) => ({ code: e })), l = o.length ? o : [
		...s,
		...s.length ? [] : c,
		...gh(t.bureau)
	], u = a === "APPROVED" ? [] : $m(l);
	return a === "REJECTED" && !u.length && (u = ["OTHER"]), {
		application_ref: sh(t.application_ref),
		decision: n,
		recorded_outcome: r,
		lifecycle_state: i,
		evaluated_at: sh(t.evaluated_at),
		policy_synthetic: t.policy_synthetic === !0,
		offer: a === "APPROVED" || a === "COUNTER" ? vh(t) : null,
		themes: u,
		missing_fields: ch(t.missing_fields)
	};
}
function Sh(e) {
	let t = oh(e);
	if (!t) return null;
	let n = !!sh(t.error), r = oh(t.changes) ?? {}, i = Object.values(r).some((e) => uh(e) !== null), a = ah(sh(t.result) ?? sh(t.simulated_decision)), o = _h(t.hypothetical_amount) ?? _h(r.loan_amount), s = Object.keys(oh(t.rule_results) ?? {}).length > 0;
	return !n && a === null && !i && !s ? null : {
		meets: n ? null : a,
		amount: n ? null : o,
		original_record_unchanged: lh(t.original_record_unchanged) ?? void 0,
		error: n
	};
}
function Ch(e) {
	return Array.isArray(e) ? e.flatMap((e) => {
		let t = oh(e);
		if (!t) return [];
		let n = sh(t.task);
		if (!n) return [];
		let [r] = $m([{
			category: sh(t.category),
			rule_id: sh(t.rule_id),
			text: n
		}]);
		return [{ theme: r ?? "OTHER" }];
	}) : [];
}
function wh(e) {
	let t = oh(e);
	if (!t) return {};
	let n = {
		request_id: sh(t.request_id) ?? void 0,
		trace_id: sh(t.trace_id) ?? void 0,
		intent: sh(t.intent) ?? void 0,
		action: sh(t.action) ?? void 0,
		answer: sh(t.answer) ?? void 0,
		abstained: lh(t.abstained) ?? void 0,
		citations: Array.isArray(t.citations) ? t.citations.map(mh).filter((e) => e !== null) : void 0,
		evidence_refs: Array.isArray(t.evidence_refs) ? ch(t.evidence_refs) : void 0,
		missing_information: Array.isArray(t.missing_information) ? ch(t.missing_information) : void 0,
		handoff_ref: sh(t.handoff_ref) ?? void 0,
		decision_card: t.decision_card === void 0 ? void 0 : xh(t.decision_card) ?? void 0,
		improvement_plan: Array.isArray(t.improvement_plan) ? Ch(t.improvement_plan) : void 0,
		what_if: t.what_if === void 0 ? void 0 : Sh(t.what_if) ?? void 0,
		guard_flags: Array.isArray(t.guard_flags) ? ch(t.guard_flags) : void 0
	}, r = oh(t.progress), i = r ? sh(r.stage) : null;
	return i && (n.progress = { stage: i }), n;
}
// src/genui/catalog.ts
var Th = {
	APPROVED: {
		label: "Approved",
		tone: "ok"
	},
	REJECTED: {
		label: "Not approved",
		tone: "bad"
	},
	REVIEW: {
		label: "Needs review",
		tone: "warn"
	},
	ERROR: {
		label: "Check could not be completed",
		tone: "warn"
	},
	COUNTER: {
		label: "Smaller offer",
		tone: "warn"
	},
	INFO_REQUESTED: {
		label: "Details needed",
		tone: "warn"
	},
	MANUAL_REVIEW: {
		label: "Needs review",
		tone: "warn"
	},
	ELIGIBILITY_CONDITIONS_MET: {
		label: "Approved",
		tone: "ok"
	},
	COUNTER_OFFER: {
		label: "Smaller offer",
		tone: "warn"
	},
	MORE_INFORMATION_REQUIRED: {
		label: "Details needed",
		tone: "warn"
	},
	DECLINE: {
		label: "Not approved",
		tone: "bad"
	}
};
function Eh(e) {
	return e ? Th[e.toUpperCase()] ?? {
		label: "Decision recorded",
		tone: "neutral"
	} : {
		label: "Not recorded",
		tone: "neutral"
	};
}
var Dh = {
	monthly_income: {
		label: "Monthly income",
		explanation: "The income recorded for this application is missing or was flagged as needing correction."
	},
	monthly_obligations: {
		label: "Monthly obligations",
		explanation: "Your total monthly loan payments (EMIs) are missing or were flagged as needing correction."
	},
	credit_score: {
		label: "Credit history details",
		explanation: "We need your credit history details to finish checking your application."
	},
	employment_months: {
		label: "Months in current employment",
		explanation: "Your time in the current job is missing or was flagged as needing correction."
	},
	applicant_id: {
		label: "Identity details",
		explanation: "An identity detail on the application needs to be confirmed with a person before the check can run."
	}
};
function Oh(e, t) {
	let n = Dh[e] ?? {
		label: e.replaceAll("_", " "),
		explanation: "This detail is still needed before the decision can be completed."
	}, r = encodeURIComponent(t);
	return e === "applicant_id" ? {
		field: e,
		...n,
		href: "/borrower/help",
		linkLabel: "Read how to resolve this"
	} : {
		field: e,
		...n,
		href: `/borrower/application?name=${r}#info-request`,
		linkLabel: "Correct this in your application"
	};
}
var kh = {
	authenticate: "Checking your application",
	load_evidence: "Loading the decision record",
	retrieve_policy: "Searching the policy library",
	what_if: "Running the simulation",
	compose: "Preparing the explanation"
};
function Ah(e) {
	return e ? kh[e] ?? null : null;
}
// src/genui/blocks.tsx
function jh(e) {
	if (!e) return null;
	try {
		let t = new URL(e);
		return t.protocol === "http:" || t.protocol === "https:" ? t.toString() : null;
	} catch {
		return null;
	}
}
function Mh(e) {
	return `₹${Math.round(e).toLocaleString("en-IN")}`;
}
function Nh(e) {
	return e === "en" ? void 0 : e;
}
function Ph({ card: e }) {
	let t = e.offer;
	if (!t) return null;
	let n = [];
	return t.amount && n.push(["Amount", Mh(t.amount)]), t.emi && n.push(["Monthly EMI", Mh(t.emi)]), t.tenure_months && n.push(["Tenure", `${t.tenure_months} months`]), /* @__PURE__ */ (0, $.jsx)("dl", {
		className: "offer-facts",
		children: n.map(([e, t]) => /* @__PURE__ */ (0, $.jsxs)("div", { children: [/* @__PURE__ */ (0, $.jsx)("dt", { children: e }), /* @__PURE__ */ (0, $.jsx)("dd", { children: t })] }, e))
	});
}
function Fh({ themes: e, locale: t }) {
	return e.length ? /* @__PURE__ */ (0, $.jsx)("ul", {
		className: "reason-themes",
		lang: Nh(t),
		children: e.slice(0, 3).map((e) => /* @__PURE__ */ (0, $.jsx)("li", { children: th(e, t) }, e))
	}) : null;
}
function Ih({ card: e, locale: t = "en" }) {
	let n = eh(t), r = e.lifecycle_state === "INFO_REQUESTED" ? "INFO_REQUESTED" : (e.recorded_outcome ?? e.decision ?? e.lifecycle_state ?? "").toUpperCase(), i = Eh(e.recorded_outcome ?? e.decision), a = /^[A-Z_]+$/.test(i.label) ? {
		label: "Decision recorded",
		tone: "neutral"
	} : i, o = rh(r, n), s = r === "APPROVED", c = r === "REJECTED" || r === "REVIEW" || r === "MANUAL_REVIEW", l = `decision-card-${(0, d.useId)().replace(/[^a-zA-Z0-9_-]/g, "")}`;
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "card-block decision",
		role: "group",
		"aria-labelledby": l,
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "card-block__head",
				children: [/* @__PURE__ */ (0, $.jsx)("h3", {
					id: l,
					children: "Your decision"
				}), /* @__PURE__ */ (0, $.jsx)("span", {
					className: `badge badge--${a.tone}`,
					children: a.label
				})]
			}),
			o ? /* @__PURE__ */ (0, $.jsx)("p", {
				className: "decision__summary",
				lang: Nh(n),
				children: o
			}) : null,
			s || r === "COUNTER" ? /* @__PURE__ */ (0, $.jsx)(Ph, { card: e }) : null,
			c ? /* @__PURE__ */ (0, $.jsx)(Fh, {
				themes: e.themes,
				locale: n
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("p", {
				className: "note",
				children: [e.policy_synthetic ? "Demo data. " : "", "This is the decision already on file, not a new assessment."]
			})
		]
	});
}
function Lh({ citation: e }) {
	let t = jh(e.source_url), n = [e.section ? `Section ${e.section}` : null, e.page ? `page ${e.page}` : null].filter(Boolean).join(", ");
	return /* @__PURE__ */ (0, $.jsx)("li", { children: /* @__PURE__ */ (0, $.jsxs)("details", {
		className: "source-chip",
		children: [/* @__PURE__ */ (0, $.jsxs)("summary", { children: [/* @__PURE__ */ (0, $.jsx)("span", {
			className: "source-chip__label",
			children: e.label
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "source-chip__title",
			children: e.title
		})] }), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "source-chip__body",
			children: [
				e.excerpt ? /* @__PURE__ */ (0, $.jsx)("blockquote", {
					className: "source-chip__quote",
					children: e.excerpt
				}) : /* @__PURE__ */ (0, $.jsx)("p", {
					className: "note",
					children: "No excerpt was sent with this source."
				}),
				/* @__PURE__ */ (0, $.jsxs)("p", {
					className: "note",
					children: [
						n ? `${n}. ` : "",
						e.relationship ? `${e.relationship}. ` : "",
						e.applies_to_entity?.length ? `Applies to: ${e.applies_to_entity.join(", ")}.` : ""
					]
				}),
				t ? /* @__PURE__ */ (0, $.jsx)("a", {
					href: t,
					target: "_blank",
					rel: "noopener noreferrer",
					children: "Open the source document"
				}) : null
			]
		})]
	}) });
}
function Rh({ citations: e }) {
	return e.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "cites",
		children: [/* @__PURE__ */ (0, $.jsx)("h3", { children: "Sources" }), /* @__PURE__ */ (0, $.jsx)("ul", {
			className: "source-chips",
			children: e.map((e) => /* @__PURE__ */ (0, $.jsx)(Lh, { citation: e }, `${e.label}-${e.document_id}-${e.section ?? ""}`))
		})]
	}) : null;
}
function zh({ whatIf: e, onAdjust: t, locale: n = "en" }) {
	let r = qm[eh(n)], i = qm.en;
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "whatif",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "whatif__head",
				children: [/* @__PURE__ */ (0, $.jsx)("h3", { children: "What-if" }), /* @__PURE__ */ (0, $.jsx)("span", {
					className: "badge badge--neutral",
					children: i.label
				})]
			}),
			e.error ? /* @__PURE__ */ (0, $.jsx)("p", {
				className: "note",
				lang: Nh(eh(n)),
				children: r.error
			}) : /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [e.amount ? /* @__PURE__ */ (0, $.jsxs)("p", {
				className: "whatif__amount",
				children: [
					/* @__PURE__ */ (0, $.jsx)("span", {
						className: "whatif__label",
						children: "Loan amount"
					}),
					" ",
					/* @__PURE__ */ (0, $.jsx)("b", { children: Mh(e.amount) })
				]
			}) : null, e.meets === null ? null : /* @__PURE__ */ (0, $.jsx)("p", {
				className: "whatif__outcome",
				lang: Nh(eh(n)),
				children: e.meets ? r.meet : r.miss
			})] }),
			eh(n) === "en" ? null : /* @__PURE__ */ (0, $.jsx)("p", {
				className: "note",
				lang: eh(n),
				children: r.label
			}),
			t ? /* @__PURE__ */ (0, $.jsx)("button", {
				type: "button",
				className: "btn btn--ghost btn--sm",
				onClick: t,
				children: "Try other numbers"
			}) : null
		]
	});
}
function Bh({ plan: e, showHeading: t = !0, locale: n = "en" }) {
	let r = (0, d.useId)();
	if (!e.length) return null;
	let i = eh(n), a = `improvement-plan-${r.replace(/[^a-zA-Z0-9_-]/g, "")}`, o = ih(e.map((e) => e.theme ?? Qm(e)), i);
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "plan",
		role: "group",
		"aria-labelledby": t ? a : void 0,
		children: [
			t ? /* @__PURE__ */ (0, $.jsx)("h3", {
				id: a,
				children: "What could help"
			}) : null,
			/* @__PURE__ */ (0, $.jsx)("ol", {
				lang: Nh(i),
				children: o.map((e) => /* @__PURE__ */ (0, $.jsx)("li", { children: /* @__PURE__ */ (0, $.jsx)("p", { children: e }) }, e))
			}),
			/* @__PURE__ */ (0, $.jsx)("p", {
				className: "note",
				children: "General guidance, not a promise. A person decides on a new application."
			})
		]
	});
}
function Vh({ items: e }) {
	return e.length ? /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "missing",
		"aria-labelledby": "missing-heading",
		children: [/* @__PURE__ */ (0, $.jsx)("h3", {
			id: "missing-heading",
			children: "Information still needed"
		}), /* @__PURE__ */ (0, $.jsx)("ul", {
			className: "action-rows",
			children: e.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
				className: "action-row",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "action-row__text",
					children: [/* @__PURE__ */ (0, $.jsx)("b", { children: e.label }), /* @__PURE__ */ (0, $.jsx)("p", {
						className: "note",
						children: e.explanation
					})]
				}), /* @__PURE__ */ (0, $.jsx)("a", {
					className: "action-row__action",
					href: e.href,
					children: e.linkLabel
				})]
			}, e.field))
		})]
	}) : null;
}
function Hh({ handoffRef: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "handoff",
		"aria-labelledby": "handoff-heading",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "handoff__head",
			children: [/* @__PURE__ */ (0, $.jsx)("img", {
				className: "handoff__art",
				src: "/assets/loan_advisory_portal/illustrations/handoff.svg",
				alt: "",
				width: 96,
				height: 72
			}), /* @__PURE__ */ (0, $.jsx)("h3", {
				id: "handoff-heading",
				children: "Human help requested"
			})]
		}), /* @__PURE__ */ (0, $.jsx)("ul", {
			className: "action-rows",
			children: /* @__PURE__ */ (0, $.jsxs)("li", {
				className: "action-row",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "action-row__text",
					children: [/* @__PURE__ */ (0, $.jsxs)("b", { children: ["Reference ", /* @__PURE__ */ (0, $.jsx)("span", {
						className: "mono",
						children: e
					})] }), /* @__PURE__ */ (0, $.jsx)("p", {
						className: "note",
						children: "This records your request in this site's queue. No message has been sent to a person yet, no advisor has been assigned, and no external ticket has been created."
					})]
				}), /* @__PURE__ */ (0, $.jsx)("a", {
					className: "action-row__action",
					href: "/borrower/help",
					children: "See how to reach the lender"
				})]
			})
		})]
	});
}
function Uh({ tone: e, text: t }) {
	return /* @__PURE__ */ (0, $.jsx)("div", {
		className: e === "error" ? "error" : "notice",
		role: e === "error" ? "alert" : "status",
		children: /* @__PURE__ */ (0, $.jsx)("p", { children: t })
	});
}
// src/what-if-form.tsx
var Wh = [
	{
		key: "loan_amount",
		label: "Loan amount",
		hint: "In rupees",
		min: 1,
		max: 1e8,
		integer: !0,
		phrase: (e) => `I borrowed ${e}`
	},
	{
		key: "tenure_months",
		label: "Repayment period",
		hint: "In months",
		min: 1,
		max: 600,
		integer: !0,
		phrase: (e) => `the repayment period was ${e} months`
	},
	{
		key: "monthly_obligations",
		label: "Existing EMIs",
		hint: "Total per month, in rupees",
		min: 0,
		max: 1e8,
		integer: !1,
		phrase: (e) => `my existing EMIs were ${e}`
	},
	{
		key: "monthly_income",
		label: "Monthly income",
		hint: "In rupees",
		min: 1,
		max: 1e8,
		integer: !1,
		phrase: (e) => `my monthly income was ${e}`
	}
];
function Gh(e) {
	let t = [];
	for (let n of Wh) {
		let r = e[n.key]?.trim();
		if (!r) continue;
		let i = Number(r);
		Number.isFinite(i) && t.push(n.phrase(i));
	}
	return t.length ? `What if ${t.length === 1 ? t[0] : `${t.slice(0, -1).join(", ")} and ${t[t.length - 1]}`}?` : null;
}
function Kh(e) {
	let t = {};
	for (let n of Wh) {
		let r = e[n.key]?.trim();
		if (!r) continue;
		let i = Number(r);
		Number.isFinite(i) ? n.integer && !Number.isInteger(i) ? t[n.key] = "Use a whole number." : (i < n.min || i > n.max) && (t[n.key] = n.min > 0 ? "Enter a number above zero." : "Enter zero or more.") : t[n.key] = "Enter a number.";
	}
	return t;
}
function qh({ disabled: e, onAsk: t }) {
	let [n, r] = (0, d.useState)({}), [i, a] = (0, d.useState)({}), [o, s] = (0, d.useState)(null);
	function c(e) {
		e.preventDefault();
		let r = Kh(n);
		a(r);
		let i = Gh(n);
		i ? Object.keys(r).length ? s("Check the values marked below.") : (s(null), t(i)) : s("Enter at least one number to try.");
	}
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "whatif-form",
		"aria-labelledby": "whatif-form-heading",
		children: [
			/* @__PURE__ */ (0, $.jsx)("h3", {
				id: "whatif-form-heading",
				children: "Try a what-if"
			}),
			/* @__PURE__ */ (0, $.jsx)("p", {
				className: "note",
				children: "Estimate only, your application is unchanged."
			}),
			/* @__PURE__ */ (0, $.jsxs)("form", {
				noValidate: !0,
				onSubmit: c,
				children: [
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "whatif-form__fields",
						children: Wh.map((t) => {
							let a = i[t.key], o = [`${t.key}-hint`, a ? `${t.key}-error` : null].filter(Boolean).join(" ");
							return /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "field",
								children: [
									/* @__PURE__ */ (0, $.jsx)("label", {
										htmlFor: `whatif-${t.key}`,
										children: t.label
									}),
									/* @__PURE__ */ (0, $.jsx)("input", {
										id: `whatif-${t.key}`,
										type: "number",
										inputMode: t.integer ? "numeric" : "decimal",
										min: t.min,
										max: t.max,
										step: t.integer ? 1 : "any",
										value: n[t.key] ?? "",
										disabled: e,
										"aria-invalid": a ? !0 : void 0,
										"aria-describedby": o || void 0,
										onChange: (e) => {
											let n = e.target.value;
											r((e) => ({
												...e,
												[t.key]: n
											})), s(null);
										}
									}),
									/* @__PURE__ */ (0, $.jsx)("p", {
										className: "hint",
										id: `${t.key}-hint`,
										children: t.hint
									}),
									a ? /* @__PURE__ */ (0, $.jsx)("p", {
										className: "field-error",
										id: `${t.key}-error`,
										role: "alert",
										children: a
									}) : null
								]
							}, t.key);
						})
					}),
					o ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "field-error",
						role: "alert",
						children: o
					}) : null,
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "form-actions",
						children: /* @__PURE__ */ (0, $.jsx)("button", {
							type: "submit",
							className: "btn btn--sm",
							disabled: e,
							children: "Run what-if"
						})
					})
				]
			})
		]
	});
}
// src/genui/registry.tsx
var Jh = Object.freeze([
	"decision_card",
	"policy_citation",
	"what_if_form",
	"what_if_result",
	"improvement_plan",
	"missing_information",
	"human_assistance",
	"notice"
]), Yh = {
	decision_card: (e, t) => /* @__PURE__ */ (0, $.jsx)(Ih, {
		card: e.card,
		locale: t.locale
	}),
	policy_citation: (e) => /* @__PURE__ */ (0, $.jsx)(Rh, { citations: e.citations }),
	what_if_form: (e, t) => /* @__PURE__ */ (0, $.jsx)(qh, {
		disabled: !!t.busy,
		recorded: e.card,
		onAsk: t.onAsk
	}),
	what_if_result: (e, t) => /* @__PURE__ */ (0, $.jsx)(zh, {
		whatIf: e.whatIf,
		card: e.card,
		locale: t.locale,
		onAdjust: t.busy ? void 0 : t.onOpenWhatIf
	}),
	improvement_plan: (e, t) => /* @__PURE__ */ (0, $.jsx)(Bh, {
		plan: e.plan,
		locale: t.locale
	}),
	missing_information: (e) => /* @__PURE__ */ (0, $.jsx)(Vh, { items: e.items }),
	human_assistance: (e) => /* @__PURE__ */ (0, $.jsx)(Hh, { handoffRef: e.handoffRef }),
	notice: (e) => /* @__PURE__ */ (0, $.jsx)(Uh, {
		tone: e.tone,
		text: e.text
	})
};
function Xh(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e.type;
	return typeof t == "string" && Jh.includes(t);
}
function Zh(e, t) {
	if (!Xh(e)) return null;
	let n = Yh[e.type];
	return n(e, t);
}
function Qh(e, t) {
	let n = [], r = e.decision_card;
	return r && n.push({
		type: "decision_card",
		card: r
	}), e.what_if && n.push({
		type: "what_if_result",
		whatIf: e.what_if,
		card: r
	}), e.missing_information?.length && n.push({
		type: "missing_information",
		items: e.missing_information.map((e) => Oh(e, t.application))
	}), e.abstained && n.push({
		type: "notice",
		tone: "info",
		text: "The assistant did not answer this one on its own; it will not guess about your file."
	}), e.handoff_ref && n.push({
		type: "human_assistance",
		handoffRef: e.handoff_ref
	}), e.citations?.length && n.push({
		type: "policy_citation",
		citations: e.citations
	}), n;
}
// src/genui/trail.ts
var $h = {
	authenticate: {
		doing: "Confirming this is your application",
		done: "Confirmed this is your application"
	},
	load_evidence: {
		doing: "Reading your recorded decision",
		done: "Read your recorded decision"
	},
	retrieve_policy: {
		doing: "Searching the lender's policy documents",
		done: "Searched the lender's policy documents"
	},
	what_if: {
		doing: "Re-running the checks with your numbers",
		done: "Re-ran the checks with your numbers"
	},
	compose: {
		doing: "Writing the explanation",
		done: "Wrote the explanation"
	}
};
function eg(e, t) {
	let n = e ? $h[e] : void 0;
	return n ? t ? n.done : n.doing : null;
}
function tg(e) {
	return e.map((e) => eg(e, !0)).filter((e) => !!e);
}
// src/markdown.tsx
var ng = /^\s*(?:[-*•])\s+(.*)$/, rg = /^\s*(\d{1,3})[.)]\s+(.*)$/, ig = /^\s{0,3}#{1,4}\s+(.*?)\s*#*\s*$/, ag = /^\s{0,3}>\s?(.*)$/, og = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;
function sg(e) {
	let t = e.trim();
	return t.startsWith("|") && (t = t.slice(1)), t.endsWith("|") && (t = t.slice(0, -1)), t.split("|").map((e) => e.trim());
}
function cg(e) {
	let t = e.replace(/\r\n?/g, "\n").split("\n"), n = [], r = 0;
	for (; r < t.length;) {
		let e = t[r];
		if (!e.trim()) {
			r += 1;
			continue;
		}
		let i = ig.exec(e);
		if (i) {
			n.push({
				kind: "h",
				text: i[1]
			}), r += 1;
			continue;
		}
		if (ag.test(e)) {
			let e = [];
			for (; r < t.length && ag.test(t[r]);) e.push(ag.exec(t[r])[1]), r += 1;
			n.push({
				kind: "quote",
				lines: e
			});
			continue;
		}
		if (e.includes("|") && r + 1 < t.length && og.test(t[r + 1]) && t[r + 1].includes("-")) {
			let i = sg(e), a = [];
			for (r += 2; r < t.length && t[r].includes("|") && t[r].trim();) a.push(sg(t[r])), r += 1;
			n.push({
				kind: "table",
				head: i,
				rows: a
			});
			continue;
		}
		if (ng.test(e)) {
			let e = [];
			for (; r < t.length && ng.test(t[r]);) e.push(ng.exec(t[r])[1]), r += 1;
			n.push({
				kind: "ul",
				items: e
			});
			continue;
		}
		let a = rg.exec(e);
		if (a) {
			let e = [], i = Number(a[1]);
			for (; r < t.length && rg.test(t[r]);) e.push(rg.exec(t[r])[2]), r += 1;
			n.push({
				kind: "ol",
				items: e,
				start: i
			});
			continue;
		}
		let o = [];
		for (; r < t.length && t[r].trim() && !ng.test(t[r]) && !rg.test(t[r]) && !ig.test(t[r]) && !ag.test(t[r]);) o.push(t[r]), r += 1;
		n.push({
			kind: "p",
			lines: o
		});
	}
	return n;
}
function lg(e) {
	try {
		let t = new URL(e);
		return t.protocol === "https:" || t.protocol === "http:" ? t.toString() : null;
	} catch {
		return null;
	}
}
var ug = /(`[^`\n]+`)|(\[([^\]\n]{1,200})\]\((https?:\/\/[^\s)]+)\))|(\[(\d{1,2}(?:\s*,\s*\d{1,2})*)\])|(\*\*([^*\n]+?)\*\*|__([^_\n]+?)__)|(\*([^*\s][^*\n]*?)\*)/g;
function dg({ label: e, citation: t }) {
	let n = t ? `Source ${e}: ${t.title}` : `Source ${e}`;
	return /* @__PURE__ */ (0, $.jsx)("span", {
		className: "cite-chip",
		title: n,
		"aria-label": n,
		role: "note",
		children: e
	});
}
function fg(e, t = [], n = "i") {
	let r = [], i = 0, a = 0, o = new Map(t.map((e) => [String(e.label), e]));
	for (let s of e.matchAll(ug)) {
		let c = s.index ?? 0;
		c > i && r.push(e.slice(i, c));
		let l = `${n}-${a++}`;
		if (s[1]) r.push(/* @__PURE__ */ (0, $.jsx)("code", { children: s[1].slice(1, -1) }, l));
		else if (s[2]) {
			let e = lg(s[4]);
			r.push(e ? /* @__PURE__ */ (0, $.jsx)("a", {
				href: e,
				target: "_blank",
				rel: "noopener noreferrer",
				children: s[3]
			}, l) : /* @__PURE__ */ (0, $.jsx)(d.Fragment, { children: s[3] }, l));
		} else if (s[5]) {
			let e = s[6].split(",").map((e) => e.trim());
			r.push(/* @__PURE__ */ (0, $.jsx)("span", {
				className: "cite-chips",
				children: e.map((e) => /* @__PURE__ */ (0, $.jsx)(dg, {
					label: e,
					citation: o.get(e)
				}, e))
			}, l));
		} else s[7] ? r.push(/* @__PURE__ */ (0, $.jsx)("strong", { children: fg(s[8] ?? s[9] ?? "", t, l) }, l)) : s[10] && r.push(/* @__PURE__ */ (0, $.jsx)("em", { children: s[11] }, l));
		i = c + s[0].length;
	}
	return i < e.length && r.push(e.slice(i)), r;
}
function pg({ text: e, citations: t = [] }) {
	let n = cg(e);
	return /* @__PURE__ */ (0, $.jsx)("div", {
		className: "md",
		children: n.map((e, n) => {
			let r = `b${n}`;
			switch (e.kind) {
				case "h": return /* @__PURE__ */ (0, $.jsx)("p", {
					className: "md-h",
					children: /* @__PURE__ */ (0, $.jsx)("strong", { children: fg(e.text, t, r) })
				}, r);
				case "quote": return /* @__PURE__ */ (0, $.jsx)("blockquote", {
					className: "md-quote",
					children: /* @__PURE__ */ (0, $.jsx)("p", { children: e.lines.map((e, n) => /* @__PURE__ */ (0, $.jsxs)(d.Fragment, { children: [n ? /* @__PURE__ */ (0, $.jsx)("br", {}) : null, fg(e, t, `${r}-${n}`)] }, n)) })
				}, r);
				case "ul": return /* @__PURE__ */ (0, $.jsx)("ul", { children: e.items.map((e, n) => /* @__PURE__ */ (0, $.jsx)("li", { children: fg(e, t, `${r}-${n}`) }, n)) }, r);
				case "ol": return /* @__PURE__ */ (0, $.jsx)("ol", {
					start: e.start,
					children: e.items.map((e, n) => /* @__PURE__ */ (0, $.jsx)("li", { children: fg(e, t, `${r}-${n}`) }, n))
				}, r);
				case "table": return /* @__PURE__ */ (0, $.jsx)("div", {
					className: "md-table",
					children: /* @__PURE__ */ (0, $.jsxs)("table", { children: [/* @__PURE__ */ (0, $.jsx)("thead", { children: /* @__PURE__ */ (0, $.jsx)("tr", { children: e.head.map((e, n) => /* @__PURE__ */ (0, $.jsx)("th", {
						scope: "col",
						children: fg(e, t, `${r}-h${n}`)
					}, n)) }) }), /* @__PURE__ */ (0, $.jsx)("tbody", { children: e.rows.map((e, n) => /* @__PURE__ */ (0, $.jsx)("tr", { children: e.map((e, i) => /* @__PURE__ */ (0, $.jsx)("td", { children: fg(e, t, `${r}-${n}-${i}`) }, i)) }, n)) })] })
				}, r);
				default: return /* @__PURE__ */ (0, $.jsx)("p", { children: e.lines.map((e, n) => /* @__PURE__ */ (0, $.jsxs)(d.Fragment, { children: [n ? /* @__PURE__ */ (0, $.jsx)("br", {}) : null, fg(e, t, `${r}-${n}`)] }, n)) }, r);
			}
		})
	});
}
// src/feedback.ts
async function mg(e, t, n) {
	let r = await fetch("/api/method/loan_advisory_portal.api.feedback.submit_feedback", {
		method: "POST",
		credentials: "same-origin",
		headers: {
			accept: "application/json",
			"content-type": "application/json",
			"x-frappe-csrf-token": e
		},
		body: JSON.stringify({
			rating: n ? 5 : 1,
			category: "assistant",
			application: t,
			message: n ? "Assistant answer marked helpful." : "Assistant answer marked not helpful."
		})
	});
	if (r.redirected || !r.ok) throw Error(`feedback failed (${r.status})`);
}
// src/turns.ts
var hg = 120, gg = 12e3;
function _g(e) {
	return e.replace(/\s+/g, " ").trim();
}
function vg(e, t) {
	return typeof t != "string" || !t.trim() || t.length > gg ? e : _g(t) === _g(e) ? t : e;
}
function yg(e) {
	return e.replace(/([^\n])[ \t]+(#{1,6} )/g, "$1\n\n$2").replace(/((?:^|\n)#{1,6} [^\n]*?)[ \t]+(?=(?:\d+\.|-|>) )/g, "$1\n").replace(/([.!?:;)*])[ \t]+(>[ \t])/g, "$1\n\n$2").replace(/([.!?:;)*])[ \t]+(\d+\. |- )/g, "$1\n$2").trim();
}
function bg(e, t) {
	return e?.text ? vg(t, e.text) : t;
}
function xg(e) {
	return e.replace(/\s+/g, " ").trim().slice(0, hg);
}
function Sg(e, t) {
	return typeof t != "string" || !Ah(t) || e.includes(t) ? [...e] : [...e, t];
}
function Cg(e) {
	let t = {};
	return e.decision_card && (t.decision_card = e.decision_card), e.what_if && (t.what_if = e.what_if), e.missing_information?.length && (t.missing_information = e.missing_information), e.handoff_ref && (t.handoff_ref = e.handoff_ref), e.citations?.length && (t.citations = e.citations), e.improvement_plan?.length && (t.improvement_plan = e.improvement_plan), e.abstained && (t.abstained = !0), Object.keys(t).length ? t : void 0;
}
function wg() {
	try {
		return window.sessionStorage;
	} catch {
		return null;
	}
}
function Tg(e, t, n) {
	return `loan-advisory:turns:${e}:${t}:${n}`;
}
function Eg(e) {
	if (!e) return [];
	let t = wg()?.getItem(e);
	if (!t) return [];
	try {
		let e = JSON.parse(t);
		return Array.isArray(e) ? e.flatMap((e) => {
			if (!e || typeof e != "object") return [];
			let t = e;
			if (typeof t.answer != "string") return [];
			let n = Array.isArray(t.stages) ? t.stages.reduce(Sg, []) : [], r = t.state ? Cg(wh(t.state)) : void 0, i = typeof t.text == "string" && t.text.length <= gg ? t.text : void 0;
			return [{
				answer: t.answer.slice(0, hg),
				stages: n,
				state: r,
				...i ? { text: i } : {}
			}];
		}) : [];
	} catch {
		return [];
	}
}
function Dg(e, t) {
	if (e) try {
		wg()?.setItem(e, JSON.stringify(t.slice(-40)));
	} catch {}
}
function Og(e, t, n) {
	let r = xg(n);
	if (!r) return;
	let i = e[t];
	return i && i.answer === r ? i : e.find((e) => e.answer === r);
}
function kg(e) {
	let t = [], n = e?.decision_card, r = !!n?.themes?.length && n?.recorded_outcome !== "APPROVED";
	return e?.what_if && t.push("How is this different from my recorded decision?"), (r || n?.recorded_outcome === "REJECTED") && t.push("What can I do to improve before reapplying?"), e?.missing_information?.length && t.push("How do I provide the missing information?"), t.length || t.push("Why was this decision made?"), t.push("How do I talk to a person about this?"), Array.from(new Set(t)).slice(0, 3);
}
// src/chat-panel.tsx
var Ag = ["Why was this decision made?", "What can I do to improve before reapplying?"], jg = "Understand your loan decision. A person decides.", Mg = "/assets/loan_advisory_portal/illustrations/assistant.svg", Ng = "/assets/loan_advisory_portal/illustrations/service-unavailable.svg", Pg = "/assets/loan_advisory_portal/illustrations/assistant-thinking.svg";
function Fg({ stages: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "msg__thinking",
		children: [/* @__PURE__ */ (0, $.jsx)("div", {
			className: "msg__thinking-mark",
			children: /* @__PURE__ */ (0, $.jsx)("img", {
				className: "msg__thinking-art",
				src: Pg,
				alt: "",
				width: 96,
				height: 72
			})
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "msg__thinking-body",
			children: [/* @__PURE__ */ (0, $.jsx)(Ug, { stages: e }), /* @__PURE__ */ (0, $.jsx)(Kg, {})]
		})]
	});
}
function Ig(e) {
	let t = e.content;
	return typeof t == "string" ? t : Array.isArray(t) ? t.map((e) => e && typeof e == "object" && "text" in e ? String(e.text ?? "") : "").join("") : "";
}
function Lg(e) {
	return /401|sign in|session expired|invalid session|malformed session/i.test(e);
}
function Rg(e) {
	return /403|another application|another account|does not match the signed-in session/i.test(e);
}
function zg(e) {
	return Lg(e) ? "Your session is no longer valid. Sign in again to continue." : Rg(e) ? "That conversation can't be continued here. A new one has been started — please ask again." : /409|select an application/i.test(e) ? "Choose an application before asking about it." : /503|busy|unavailable/i.test(e) ? "Saral is busy or unavailable right now. Wait a moment and try again." : "Something went wrong and your question was not answered. Please try again.";
}
function Bg(e) {
	return e.filter((e) => e.role === "assistant").length;
}
function Vg(e, t) {
	if (!e) return [];
	let n = Qh(e, t);
	return e.improvement_plan?.length && n.push({
		type: "improvement_plan",
		plan: e.improvement_plan
	}), n;
}
function Hg() {
	return /* @__PURE__ */ (0, $.jsx)("svg", {
		className: "trail__icon",
		viewBox: "0 0 16 16",
		width: "14",
		height: "14",
		"aria-hidden": "true",
		focusable: "false",
		children: /* @__PURE__ */ (0, $.jsx)("path", {
			d: "M3.5 8.5l3 3 6-7",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.8",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function Ug({ stages: e }) {
	let t = e.filter((e) => eg(e, !0));
	return /* @__PURE__ */ (0, $.jsx)("ol", {
		className: "progress trail",
		role: "status",
		"aria-live": "polite",
		"aria-label": "What I am checking",
		children: t.length === 0 ? /* @__PURE__ */ (0, $.jsxs)("li", {
			className: "progress__step progress__step--current",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "progress__dot",
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, $.jsx)("span", { children: "Reading your question" })]
		}) : t.map((e, n) => {
			let r = n === t.length - 1;
			return /* @__PURE__ */ (0, $.jsxs)("li", {
				className: `progress__step${r ? " progress__step--current" : " progress__step--done"}`,
				children: [
					r ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "progress__dot",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, $.jsx)(Hg, {}),
					/* @__PURE__ */ (0, $.jsx)("span", { children: eg(e, !r) }),
					r ? null : /* @__PURE__ */ (0, $.jsx)("span", {
						className: "sr-only",
						children: " (done)"
					})
				]
			}, e);
		})
	});
}
function Wg({ stages: e, open: t }) {
	let n = tg(e);
	return n.length ? /* @__PURE__ */ (0, $.jsxs)("details", {
		className: "run-steps trail",
		open: t,
		children: [/* @__PURE__ */ (0, $.jsxs)("summary", { children: [
			"What I checked (",
			n.length,
			" ",
			n.length === 1 ? "step" : "steps",
			")"
		] }), /* @__PURE__ */ (0, $.jsx)("ol", { children: n.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", { children: [
			/* @__PURE__ */ (0, $.jsx)(Hg, {}),
			" ",
			e
		] }, e)) })]
	}) : null;
}
function Gg({ down: e }) {
	return /* @__PURE__ */ (0, $.jsx)("svg", {
		viewBox: "0 0 20 20",
		width: "16",
		height: "16",
		"aria-hidden": "true",
		focusable: "false",
		style: e ? { transform: "rotate(180deg)" } : void 0,
		children: /* @__PURE__ */ (0, $.jsx)("path", {
			d: "M6.5 9v8.5H3.5V9zM6.5 9l3.2-5.6c.4-.7 1.3-.9 1.9-.4.5.4.7 1 .5 1.6L11.4 8H16c1 0 1.8.9 1.6 1.9l-1.1 6c-.2.9-.9 1.6-1.8 1.6H6.5",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.5",
			strokeLinejoin: "round"
		})
	});
}
function Kg() {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "typing",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, $.jsx)("span", {}),
			/* @__PURE__ */ (0, $.jsx)("span", {}),
			/* @__PURE__ */ (0, $.jsx)("span", {})
		]
	});
}
function qg({ agent: e, isReady: t, application: n, state: r, onSessionExpired: i, onAnswered: a, onConversationReset: o, storageKey: s, csrfToken: c, locale: l = "en" }) {
	let [u, f] = (0, d.useState)(""), [p, m] = (0, d.useState)(!1), [h, g] = (0, d.useState)(null), [_, v] = (0, d.useState)([]), [y, b] = (0, d.useState)(0), [x, ee] = (0, d.useState)(() => Eg(s)), [te, S] = (0, d.useState)(!1), [C, ne] = (0, d.useState)({}), re = (0, d.useRef)([]), ie = (0, d.useRef)(null), w = (0, d.useRef)(null), ae = (0, d.useRef)(null);
	(0, d.useEffect)(() => {
		ee(Eg(s)), g(null), ne({});
	}, [s]);
	let oe = e.messages.filter((e) => e.role === "user" || e.role === "assistant"), se = `${oe.map((e) => `${e.id}:${Ig(e).length}`).join("|")}#${_.length}#${p}#${+!!h}`;
	(0, d.useEffect)(() => {
		let e = w.current;
		e && typeof e.scrollIntoView == "function" && oe.length && e.scrollIntoView({ block: "end" });
		let t = ie.current;
		t && (t.scrollTop = t.scrollHeight);
	}, [se]);
	let ce = (0, d.useCallback)((e) => {
		let t = Sg(re.current, e);
		t.length !== re.current.length && (re.current = t, v(t));
	}, []), le = r.progress?.stage;
	(0, d.useEffect)(() => {
		p && le && ce(le);
	}, [
		p,
		le,
		ce
	]);
	async function ue(r, c) {
		let l = r.trim();
		if (!l || p || !t) return;
		g(null), m(!0), S(!1), re.current = [], v([]), b(Bg(e.messages)), c && e.addMessage({
			id: crypto.randomUUID(),
			role: "user",
			content: l
		});
		let u = !1, d = !1, f = (e) => {
			u = !0, g({
				text: zg(e),
				question: l
			}), Lg(e) ? i("Your session is no longer valid. Sign in again to continue.") : Rg(e) && o();
		};
		try {
			await e.runAgent({
				runId: crypto.randomUUID(),
				forwardedProps: { application: n }
			}, {
				onRunErrorEvent: ({ event: e }) => {
					f(String(e.message ?? "the run failed"));
				},
				onStateSnapshotEvent: ({ event: e }) => {
					d = !0;
					let t = e.snapshot;
					ce(wh(t).progress?.stage);
				}
			});
		} catch (e) {
			f(e instanceof Error ? e.message : String(e));
		} finally {
			m(!1), ae.current?.focus();
		}
		if (u) return;
		let h = e.messages.filter((e) => e.role === "assistant"), _ = h.length ? Ig(h[h.length - 1]) : "";
		if (!_) return;
		let y = d ? wh(e.state) : void 0, x = vg(_, y?.answer), te = {
			answer: xg(_),
			stages: re.current,
			state: y ? Cg(y) : void 0,
			...x === _ ? {} : { text: x }
		};
		ee((e) => {
			let t = [...e];
			for (; t.length < h.length - 1;) t.push({
				answer: "",
				stages: []
			});
			return t[h.length - 1] = te, Dg(s, t), t;
		}), a(l, x);
	}
	function T(e) {
		e.preventDefault();
		let t = u;
		f(""), ue(t, !0);
	}
	async function E(e, t) {
		if (c && C[e] !== "up" && C[e] !== "down") {
			ne((n) => ({
				...n,
				[e]: t ? "up" : "down"
			}));
			try {
				await mg(c, n, t);
			} catch {
				ne((t) => ({
					...t,
					[e]: "failed"
				}));
			}
		}
	}
	let de = p || !t, fe = {
		application: n,
		locale: l,
		busy: de,
		onAsk: (e) => void ue(e, !0),
		onOpenWhatIf: () => S(!0)
	}, pe = Bg(oe), me = p && pe <= y, he = oe.length === 0 && !p, ge = -1, _e = oe.map((e) => {
		let t = Ig(e);
		if (e.role === "user") return t ? /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "msg user",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "sr-only",
				children: "You said: "
			}), /* @__PURE__ */ (0, $.jsx)("p", { children: t })]
		}, e.id) : null;
		ge += 1;
		let n = ge;
		if (p && n >= y) return /* @__PURE__ */ (0, $.jsx)("div", {
			className: "msg bot msg--live",
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				className: "msg__body",
				children: t ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
					/* @__PURE__ */ (0, $.jsx)(Ug, { stages: _ }),
					/* @__PURE__ */ (0, $.jsx)(pg, { text: yg(t) }),
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "msg__stream-edge",
						"aria-hidden": "true"
					})
				] }) : /* @__PURE__ */ (0, $.jsx)(Fg, { stages: _ })
			})
		}, e.id);
		if (!t) return null;
		let r = Og(x, n, t), i = Vg(r?.state, fe), a = n === pe - 1 && !p && !h, o = C[n];
		return /* @__PURE__ */ (0, $.jsx)("div", {
			className: "msg bot",
			children: /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "msg__body",
				children: [
					/* @__PURE__ */ (0, $.jsx)(Wg, {
						stages: r?.stages ?? [],
						state: r?.state,
						open: n === pe - 1
					}),
					/* @__PURE__ */ (0, $.jsx)(pg, {
						text: bg(r, t),
						citations: r?.state?.citations ?? []
					}),
					i.length ? /* @__PURE__ */ (0, $.jsx)("div", {
						className: "msg__cards",
						children: i.map((e, t) => /* @__PURE__ */ (0, $.jsx)("div", {
							className: "msg__card",
							children: Zh(e, fe)
						}, `${e.type}-${t}`))
					}) : null,
					c ? /* @__PURE__ */ (0, $.jsx)("div", {
						className: "msg__foot",
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							className: "feedback",
							role: "group",
							"aria-label": "Was this answer helpful?",
							children: o === "up" || o === "down" ? /* @__PURE__ */ (0, $.jsx)("span", {
								className: "feedback__thanks",
								role: "status",
								children: "Thanks for the feedback."
							}) : /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
								/* @__PURE__ */ (0, $.jsx)("button", {
									type: "button",
									className: "icon-btn",
									"aria-label": "Helpful",
									title: "Helpful",
									onClick: () => void E(n, !0),
									children: /* @__PURE__ */ (0, $.jsx)(Gg, {})
								}),
								/* @__PURE__ */ (0, $.jsx)("button", {
									type: "button",
									className: "icon-btn",
									"aria-label": "Not helpful",
									title: "Not helpful",
									onClick: () => void E(n, !1),
									children: /* @__PURE__ */ (0, $.jsx)(Gg, { down: !0 })
								}),
								o === "failed" ? /* @__PURE__ */ (0, $.jsx)("span", {
									className: "feedback__thanks",
									children: "Couldn't send that. Try again."
								}) : null
							] })
						})
					}) : null,
					a ? /* @__PURE__ */ (0, $.jsx)("div", {
						className: "followups",
						"aria-label": "Suggested follow-ups",
						children: kg(r?.state).map((e) => /* @__PURE__ */ (0, $.jsx)("button", {
							type: "button",
							className: "chip",
							disabled: de,
							onClick: () => void ue(e, !0),
							children: e
						}, e))
					}) : null
				]
			})
		}, e.id);
	});
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "chat",
		"aria-labelledby": "chat-heading",
		children: [
			/* @__PURE__ */ (0, $.jsx)("h2", {
				id: "chat-heading",
				className: "sr-only",
				children: "Ask about this application"
			}),
			/* @__PURE__ */ (0, $.jsx)("p", {
				className: "sr-only",
				role: "status",
				children: p ? "Saral is answering." : ""
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "log",
				ref: ie,
				role: "log",
				"aria-live": "polite",
				"aria-relevant": "additions text",
				tabIndex: 0,
				children: [
					he ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "chat-empty",
						children: [
							/* @__PURE__ */ (0, $.jsx)("div", {
								className: "chat-empty__mark",
								children: /* @__PURE__ */ (0, $.jsx)("img", {
									className: "chat-empty__art",
									src: Mg,
									alt: "",
									width: 160,
									height: 120
								})
							}),
							/* @__PURE__ */ (0, $.jsx)("h3", { children: "Ask about your decision" }),
							/* @__PURE__ */ (0, $.jsx)("p", { children: "Ask why, what to fix, or try a what-if." }),
							/* @__PURE__ */ (0, $.jsx)("div", {
								className: "chips",
								children: Ag.map((e) => /* @__PURE__ */ (0, $.jsx)("button", {
									type: "button",
									className: "chip",
									disabled: de,
									onClick: () => void ue(e, !0),
									children: e
								}, e))
							})
						]
					}) : _e,
					me ? /* @__PURE__ */ (0, $.jsx)("div", {
						className: "msg bot msg--live",
						children: /* @__PURE__ */ (0, $.jsx)("div", {
							className: "msg__body",
							children: /* @__PURE__ */ (0, $.jsx)(Fg, { stages: _ })
						})
					}) : null,
					h && !p ? /* @__PURE__ */ (0, $.jsx)("div", {
						className: "msg bot msg--error",
						role: "alert",
						children: /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "msg__body action-row action-row--error",
							children: [
								/* @__PURE__ */ (0, $.jsx)("img", {
									className: "msg__error-art",
									src: Ng,
									alt: "",
									width: 96,
									height: 72
								}),
								/* @__PURE__ */ (0, $.jsxs)("div", {
									className: "action-row__text",
									children: [/* @__PURE__ */ (0, $.jsx)("p", { children: h.text }), /* @__PURE__ */ (0, $.jsx)("p", {
										className: "note",
										children: "Your question is kept. Nothing on your application changed."
									})]
								}),
								/* @__PURE__ */ (0, $.jsx)("button", {
									type: "button",
									className: "btn btn--ghost btn--sm",
									onClick: () => void ue(h.question, !1),
									disabled: de,
									children: "Retry"
								})
							]
						})
					}) : null,
					te ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "whatif-panel",
						children: [Zh({
							type: "what_if_form",
							card: Jg(x, r)
						}, fe), /* @__PURE__ */ (0, $.jsx)("button", {
							type: "button",
							className: "btn btn--quiet btn--sm",
							onClick: () => S(!1),
							children: "Close what-if"
						})]
					}) : null,
					/* @__PURE__ */ (0, $.jsx)("div", {
						ref: w,
						className: "log__end",
						"aria-hidden": "true"
					})
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "composer",
				children: [
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "composer__tools",
						children: /* @__PURE__ */ (0, $.jsx)("button", {
							type: "button",
							className: "chip chip--alt",
							"aria-expanded": te,
							disabled: de,
							onClick: () => S((e) => !e),
							children: "Try a what-if"
						})
					}),
					/* @__PURE__ */ (0, $.jsxs)("form", {
						className: "row composer__form",
						onSubmit: T,
						children: [
							/* @__PURE__ */ (0, $.jsx)("label", {
								className: "sr-only",
								htmlFor: "question",
								children: "Your question"
							}),
							/* @__PURE__ */ (0, $.jsx)("input", {
								id: "question",
								ref: ae,
								type: "text",
								value: u,
								placeholder: "Ask about your decision…",
								autoComplete: "off",
								disabled: de,
								onChange: (e) => f(e.target.value)
							}),
							/* @__PURE__ */ (0, $.jsx)("button", {
								type: "submit",
								className: "btn",
								disabled: de || !u.trim(),
								children: p ? "Answering…" : "Send"
							})
						]
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "trust-line",
						children: jg
					}),
					t ? null : /* @__PURE__ */ (0, $.jsx)("p", {
						className: "note",
						children: "Connecting…"
					})
				]
			})
		]
	});
}
function Jg(e, t) {
	for (let t = e.length - 1; t >= 0; --t) {
		let n = e[t].state?.decision_card;
		if (n) return n;
	}
	return t.decision_card;
}
// src/plan-panel.tsx
function Yg({ plan: e, locale: t = "en" }) {
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "plan",
		"aria-labelledby": "plan-heading",
		children: [/* @__PURE__ */ (0, $.jsx)("h2", {
			id: "plan-heading",
			className: "assistant__title",
			children: "Improvement plan"
		}), e.length === 0 ? /* @__PURE__ */ (0, $.jsx)("p", {
			className: "empty",
			children: "Ask “What can I do to improve before reapplying?”"
		}) : /* @__PURE__ */ (0, $.jsx)(Bh, {
			plan: e,
			showHeading: !1,
			locale: t
		})]
	});
}
// src/voice.ts
var Xg = class extends Error {
	status;
	constructor(e, t) {
		super(e), this.status = t, this.name = "VoiceError";
	}
}, Zg = "/api/method/loan_advisory_portal.api.livekit.";
function Qg(e) {
	if (!e || typeof e != "object") return;
	let t = e;
	if (typeof t._error_message == "string" && t._error_message) return t._error_message;
	if (typeof t.exc_type == "string" && t.exc_type) return t.exc_type;
	if (typeof t.message == "string" && t.message) return t.message;
}
async function $g(e, t, n, r = {}) {
	let i = await fetch(`${Zg}${e}`, {
		method: "POST",
		credentials: "same-origin",
		keepalive: r.keepalive,
		headers: {
			accept: "application/json",
			"content-type": "application/json",
			"x-frappe-csrf-token": t.csrfToken
		},
		body: JSON.stringify(n),
		signal: r.signal
	});
	if (i.redirected) throw new Xg("sign in again", 401);
	let a;
	try {
		a = await i.json();
	} catch {
		a = void 0;
	}
	if (!i.ok) throw new Xg(Qg(a) ?? `request failed (${i.status})`, i.status);
	return a?.message;
}
function e_(e, t) {
	return $g("create_voice_session", e, {
		application: e.application,
		consent: 1
	}, { signal: t });
}
function t_(e, t, n = {}) {
	return $g("end_voice_session", e, { session_id: t }, n);
}
function n_(e) {
	return e instanceof Xg && e.status === 401;
}
function r_(e) {
	return n_(e) ? "Your session is no longer valid. Sign in again to start voice." : e instanceof Xg && e.status === 409 ? "That voice session has already ended. Start a new one." : e instanceof Xg && e.status === 503 ? "The voice service is not available right now. You can still ask by text." : "Voice could not start. Check the connection and try again, or ask by text.";
}
// src/voice-transport.ts
async function i_() {
	let { ConnectionState: e, Room: t, RoomEvent: n, Track: r } = await import("./chunks/livekit-client.esm-CSxzrXF5.js"), i = new t(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = (e) => {
		for (let t of a) t(e);
	};
	i.on(n.ConnectionStateChanged, (t) => {
		t === e.Connected ? c("connected") : (t === e.Reconnecting || t === e.SignalReconnecting) && c("reconnecting");
	}), i.on(n.Disconnected, () => c("ended")), i.on(n.TrackSubscribed, (e) => {
		if (e.kind !== r.Kind.Audio) return;
		let t = e.attach();
		t.dataset.voiceRemote = "audio", document.body.append(t);
	}), i.on(n.TrackUnsubscribed, (e) => {
		for (let t of e.detach()) t.remove();
	});
	let l, u = () => {
		let e = i.activeSpeakers, t = e.find((e) => e !== i.localParticipant), n = e.find((e) => e === i.localParticipant), r = t ? "assistant" : n ? "user" : null, a = Math.min(1, (t ?? n)?.audioLevel ?? 0);
		for (let e of s) e({
			speaker: r,
			level: a
		});
	};
	return i.on(n.ActiveSpeakersChanged, (e) => {
		u(), e.length && !l && (l = setInterval(u, 150)), !e.length && l && (clearInterval(l), l = void 0);
	}), i.on(n.DataReceived, (e, t, n, r) => {
		if (r !== "advisor") return;
		let i;
		try {
			i = JSON.parse(new TextDecoder().decode(e));
		} catch {
			return;
		}
		let a = typeof i.transcript == "string" ? i.transcript.trim() : "", s = typeof i.answer == "string" ? i.answer.trim() : "";
		if (a) for (let e of o) e({
			role: "user",
			text: a
		});
		if (s) for (let e of o) e({
			role: "assistant",
			text: s
		});
	}), {
		async connect(e, t) {
			await i.connect(e, t);
		},
		async disconnect() {
			l && clearInterval(l), l = void 0, await i.disconnect();
			for (let e of document.querySelectorAll("[data-voice-remote]")) e.remove();
		},
		async setMicrophoneEnabled(e) {
			await i.localParticipant.setMicrophoneEnabled(e);
		},
		onStatus(e) {
			return a.add(e), () => a.delete(e);
		},
		onUtterance(e) {
			return o.add(e), () => o.delete(e);
		},
		onActivity(e) {
			return s.add(e), () => s.delete(e);
		}
	};
}
// src/voice-orb.ts
var a_ = {
	idle: "Ready when you are",
	connecting: "Connecting",
	listening: "Listening",
	thinking: "Thinking",
	speaking: "Speaking",
	muted: "Microphone off"
};
function o_(e, t) {
	return t.status === "idle" || t.status === "ended" || t.status === "failed" ? "idle" : t.status === "connecting" || t.status === "reconnecting" ? "connecting" : t.speaker === "assistant" ? "speaking" : t.muted ? "muted" : t.speaker === "user" || t.answered ? "listening" : t.previous === "user" || e === "thinking" ? "thinking" : "listening";
}
// src/voice-panel.tsx
function s_({ state: e, level: t }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "voice-stage",
		children: [/* @__PURE__ */ (0, $.jsx)("div", {
			className: "voice-orb",
			"data-state": e,
			"data-level": t.toFixed(2),
			"aria-hidden": "true",
			style: { "--voice-level": t.toFixed(2) },
			children: /* @__PURE__ */ (0, $.jsx)("span", { className: "voice-orb__core" })
		}), /* @__PURE__ */ (0, $.jsx)("p", {
			className: "voice-orb__label",
			children: a_[e]
		})]
	});
}
var c_ = {
	idle: "Not started",
	connecting: "Connecting…",
	connected: "Connected — the assistant is listening.",
	reconnecting: "Connection lost. Reconnecting…",
	ended: "Voice session ended.",
	failed: "Voice could not start."
}, l_ = [
	"connecting",
	"connected",
	"reconnecting"
];
function u_(e) {
	let t = e?.name;
	return t === "NotAllowedError" || t === "SecurityError" ? "The microphone is blocked. Allow microphone access for this site and try again." : t === "NotFoundError" ? "No microphone was found on this device. You can still ask by text." : t === "NotSupportedError" ? "This browser cannot start a voice call. You can still ask by text." : "The voice session could not connect. Check the connection and try again, or ask by text.";
}
function d_({ context: e, createTransport: t, onSessionExpired: n }) {
	let [r, i] = (0, d.useState)(!1), [a, o] = (0, d.useState)("idle"), [s, c] = (0, d.useState)(null), [l, u] = (0, d.useState)(!1), [f, p] = (0, d.useState)([]), [m, h] = (0, d.useState)(!0), [g, _] = (0, d.useState)(null), [v, y] = (0, d.useState)({
		state: "idle",
		level: 0,
		speaker: null
	}), b = (0, d.useRef)("idle");
	b.current = a;
	let x = (0, d.useRef)(!1);
	x.current = l;
	let ee = (0, d.useRef)(null), te = (0, d.useRef)(null), S = (0, d.useRef)([]), C = (0, d.useCallback)(async () => {
		for (let e of S.current) e();
		S.current = [];
		let t = te.current;
		if (te.current = null, t) try {
			await t.disconnect();
		} catch {}
		let r = ee.current;
		if (ee.current = null, r) try {
			await t_(e, r.session_id, { keepalive: !0 });
		} catch (e) {
			n_(e) && n?.();
		}
	}, [e, n]), ne = (0, d.useRef)(C);
	ne.current = C, (0, d.useEffect)(() => () => {
		ne.current();
	}, []);
	let re = (0, d.useCallback)(async () => {
		o("ended"), u(!1), _(null), await C();
	}, [C]), ie = (0, d.useCallback)(async () => {
		if (!r || !e.voice.enabled || l_.includes(a)) return;
		c(null), p([]), h(!0), o("connecting"), _(null);
		let i;
		try {
			i = await e_(e);
		} catch (e) {
			n_(e) && n?.(), c(r_(e)), o("failed");
			return;
		}
		ee.current = i, _(new Date(i.expires_at.replace(" ", "T")));
		try {
			let e = await (t ?? i_)();
			if (ee.current !== i) {
				await e.disconnect();
				return;
			}
			if (te.current = e, S.current = [e.onStatus((e) => o(e)), e.onUtterance((e) => {
				p((t) => [...t, e]), e.role === "assistant" && y((e) => ({
					...e,
					state: o_(e.state, {
						status: b.current,
						muted: x.current,
						speaker: e.speaker,
						answered: !0
					})
				}));
			})], e.onActivity && S.current.push(e.onActivity((e) => y((t) => ({
				speaker: e.speaker,
				level: e.speaker ? Math.min(1, Math.max(0, e.level)) : 0,
				state: o_(t.state, {
					status: b.current,
					muted: x.current,
					speaker: e.speaker,
					previous: t.speaker
				})
			})))), await e.connect(i.url, i.token), te.current !== e) return;
			await e.setMicrophoneEnabled(!0), u(!1), o("connected");
		} catch (e) {
			await C(), _(null), o("failed"), c(u_(e));
		}
	}, [
		r,
		e,
		t,
		n,
		C,
		a
	]), w = (0, d.useCallback)(async () => {
		let e = te.current;
		if (e) try {
			await e.setMicrophoneEnabled(l), u(!l);
		} catch (e) {
			c(u_(e));
		}
	}, [l]), ae = (0, d.useCallback)(() => {
		o("idle"), c(null), p([]), _(null);
	}, []);
	if ((0, d.useEffect)(() => {
		y((e) => {
			let t = o_(e.state, {
				status: a,
				muted: l,
				speaker: e.speaker,
				previous: e.speaker
			}), n = t === "idle" || t === "connecting";
			return {
				state: t,
				level: n ? 0 : e.level,
				speaker: n ? null : e.speaker
			};
		});
	}, [a, l]), (0, d.useEffect)(() => {
		if (!g || !l_.includes(a)) return;
		let e = g.getTime() - Date.now();
		if (!Number.isFinite(e)) return;
		let t = window.setTimeout(() => {
			c("This voice session reached its time limit. Start a new one to keep talking."), re();
		}, Math.max(0, Math.min(e, 2147483647)));
		return () => window.clearTimeout(t);
	}, [
		g,
		a,
		re
	]), !e.voice.enabled) return /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "voice",
		"aria-labelledby": "voice-heading",
		children: [/* @__PURE__ */ (0, $.jsx)("h3", {
			id: "voice-heading",
			className: "history__title",
			children: "Talk instead of typing"
		}), /* @__PURE__ */ (0, $.jsx)("p", {
			className: "note",
			children: "Voice is not available on this site. You can still ask by text."
		})]
	});
	let oe = l_.includes(a), se = a === "ended" || a === "failed";
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "voice",
		"aria-labelledby": "voice-heading",
		children: [
			/* @__PURE__ */ (0, $.jsx)("h3", {
				id: "voice-heading",
				className: "history__title",
				children: "Talk instead of typing"
			}),
			/* @__PURE__ */ (0, $.jsx)("p", {
				className: "note",
				children: "The assistant listens only while this page is open. Your speech goes to the advisory voice service to answer your question, and each question and answer also appears here as text."
			}),
			/* @__PURE__ */ (0, $.jsx)(s_, {
				state: v.state,
				level: v.level
			}),
			!oe && !se ? /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "voice__start",
				children: [/* @__PURE__ */ (0, $.jsxs)("label", {
					className: "voice__consent",
					htmlFor: "voice-consent",
					children: [/* @__PURE__ */ (0, $.jsx)("input", {
						id: "voice-consent",
						type: "checkbox",
						checked: r,
						onChange: (e) => i(e.target.checked)
					}), /* @__PURE__ */ (0, $.jsxs)("span", { children: [
						"I agree to the voice notice (",
						e.voice.consentVersion,
						"): my microphone audio is used to answer my question in this session, and Frappe records this agreement with the time and notice version."
					] })]
				}), /* @__PURE__ */ (0, $.jsx)("button", {
					type: "button",
					className: "btn btn--sm",
					onClick: () => void ie(),
					disabled: !r,
					children: "Start voice"
				})]
			}) : null,
			a === "idle" ? null : /* @__PURE__ */ (0, $.jsxs)("p", {
				className: `voice__status voice__status--${a}`,
				role: "status",
				"aria-live": "polite",
				children: [/* @__PURE__ */ (0, $.jsx)("span", {
					className: "voice__dot",
					"aria-hidden": "true"
				}), c_[a]]
			}),
			s ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "error",
				role: "alert",
				children: /* @__PURE__ */ (0, $.jsx)("p", { children: s })
			}) : null,
			oe ? /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "voice__actions",
				children: [
					/* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						className: "btn btn--ghost btn--sm",
						"aria-pressed": l,
						onClick: () => void w(),
						children: l ? "Unmute microphone" : "Mute microphone"
					}),
					/* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						className: "btn btn--quiet btn--sm",
						onClick: () => void re(),
						children: "End session"
					}),
					g ? /* @__PURE__ */ (0, $.jsxs)("span", {
						className: "voice__expiry",
						children: ["Ends at ", g.toLocaleTimeString([], {
							hour: "2-digit",
							minute: "2-digit"
						})]
					}) : null
				]
			}) : null,
			se ? /* @__PURE__ */ (0, $.jsx)("button", {
				type: "button",
				className: "btn btn--sm",
				onClick: ae,
				children: "Start a new voice session"
			}) : null,
			f.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "voice__transcript",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "voice__transcript-head",
					children: [/* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						className: "btn btn--ghost btn--sm",
						"aria-pressed": m,
						"aria-controls": "voice-transcript",
						onClick: () => h(!m),
						children: m ? "Hide transcript" : "Show transcript"
					}), /* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						className: "btn btn--quiet btn--sm",
						onClick: () => p([]),
						children: "Clear transcript"
					})]
				}), m ? /* @__PURE__ */ (0, $.jsx)("ol", {
					id: "voice-transcript",
					className: "voice__lines",
					role: "list",
					children: f.map((e, t) => /* @__PURE__ */ (0, $.jsxs)("li", {
						className: `voice__line voice__line--${e.role}`,
						children: [/* @__PURE__ */ (0, $.jsx)("span", {
							className: "voice__speaker",
							children: e.role === "user" ? "You" : "Assistant"
						}), /* @__PURE__ */ (0, $.jsx)("span", { children: e.text })]
					}, t))
				}) : null]
			}) : null
		]
	});
}
// src/history.ts
var f_ = class extends Error {
	status;
	constructor(e, t) {
		super(e), this.status = t, this.name = "HistoryError";
	}
}, p_ = "/api/method/loan_advisory_portal.api.agent.";
function m_(e) {
	if (!e || typeof e != "object") return;
	let t = e;
	if (typeof t._error_message == "string" && t._error_message) return t._error_message;
	if (typeof t.exc_type == "string" && t.exc_type) return t.exc_type;
	if (typeof t.message == "string" && t.message) return t.message;
}
async function h_(e, t, n = {}) {
	let r = n.method ?? (n.body ? "POST" : "GET"), i = new URLSearchParams(n.query ?? {}).toString(), a = await fetch(`${p_}${e}${i ? `?${i}` : ""}`, {
		method: r,
		credentials: "same-origin",
		headers: {
			accept: "application/json",
			...r === "POST" ? {
				"content-type": "application/json",
				"x-frappe-csrf-token": t.csrfToken
			} : {}
		},
		body: r === "POST" ? JSON.stringify(n.body ?? {}) : void 0,
		signal: n.signal
	});
	if (a.redirected) throw new f_("sign in again", 401);
	let o;
	try {
		o = await a.json();
	} catch {
		o = void 0;
	}
	if (!a.ok) throw new f_(m_(o) ?? `request failed (${a.status})`, a.status);
	return o?.message;
}
function g_(e, t) {
	return h_("list_conversations", e, {
		query: { application: e.application },
		signal: t
	});
}
function __(e, t, n) {
	return h_("conversation_messages", e, {
		query: { thread_id: t },
		signal: n
	});
}
function v_(e, t, n, r) {
	return h_("record_turn", e, { body: {
		thread_id: t,
		question: n,
		answer: r
	} });
}
// src/thread.ts
var y_ = /^[A-Za-z0-9._:-]{1,128}$/;
function b_() {
	try {
		return window.sessionStorage;
	} catch {
		return;
	}
}
function x_(e, t) {
	return `loan-advisory:thread:${e}:${t}`;
}
function S_(e, t) {
	return `${x_(e, t)}:pending`;
}
function C_(e, t) {
	try {
		return e?.getItem(t) || null;
	} catch {
		return null;
	}
}
function w_(e, t, n) {
	try {
		e?.setItem(t, n);
	} catch {}
}
function T_(e, t, n = b_()) {
	let r = C_(n, x_(e, t));
	return r && y_.test(r) ? r : null;
}
function E_(e, t, n = b_()) {
	return C_(n, S_(e, t));
}
function D_(e, t, n, r = b_()) {
	E_(e, t, r) === n && w_(r, S_(e, t), "");
}
function O_(e, t, n = b_()) {
	return T_(e, t, n) ?? k_(e, t, n);
}
function k_(e, t, n = b_()) {
	let r = crypto.randomUUID();
	return w_(n, x_(e, t), r), w_(n, S_(e, t), r), r;
}
// src/island.tsx
var A_ = {
	en: "English",
	hi: "हिन्दी",
	te: "తెలుగు"
}, j_ = {
	low: "new to loans",
	medium: "knows the basics",
	high: "very familiar"
}, M_ = 8;
function N_() {
	window.location.assign(`/login?redirect-to=${encodeURIComponent(window.location.pathname + window.location.search)}`);
}
function P_(e) {
	return e.messages.filter((e) => e.text).map((e, t) => ({
		id: `stored-${t}`,
		role: e.role,
		content: e.text
	}));
}
function F_({ context: e }) {
	let { agent: t, isReady: n } = Um(), [r, i] = (0, d.useState)(() => O_(e.user, e.application)), [a, o] = (0, d.useState)([]), [s, c] = (0, d.useState)(null), [l, u] = (0, d.useState)(null), f = (0, d.useCallback)(async (t) => {
		try {
			let n = await g_(e, t);
			t?.aborted || (o(n), c(null));
		} catch (e) {
			if (t?.aborted || e?.name === "AbortError") return;
			e instanceof f_ && e.status === 401 ? N_() : t?.aborted || c("Earlier conversations could not be loaded.");
		}
	}, [e]);
	(0, d.useEffect)(() => {
		let e = new AbortController();
		return f(e.signal), () => e.abort();
	}, [f]), (0, d.useEffect)(() => {
		if (!n) return;
		let i = !1;
		if (t.setMessages([]), t.setState({}), t.threadId = r, E_(e.user, e.application) !== r) return __(e, r).then((e) => {
			if (i || e.thread_id !== r) return;
			let n = P_(e);
			n.length && t.messages.length === 0 && t.setMessages(n);
		}).catch((e) => {
			i || e instanceof f_ && e.status === 401 && N_();
		}), () => {
			i = !0;
		};
	}, [
		t,
		e,
		n,
		r
	]);
	let p = (0, d.useCallback)(async (t, n) => {
		try {
			await v_(e, r, t, n), D_(e.user, e.application, r), await f();
		} catch (e) {
			e instanceof f_ && e.status === 401 && N_();
		}
	}, [
		e,
		f,
		r
	]), m = (0, d.useCallback)(() => i(k_(e.user, e.application)), [e]), h = (0, d.useCallback)(() => {
		m();
	}, [m]), g = wh(t.state), _ = a.slice(0, M_), v = Tg(e.user, e.application, r), y = (e) => u((t) => t === e ? null : e), b = (e, t) => /* @__PURE__ */ (0, $.jsx)("button", {
		type: "button",
		className: `drawer-tab${l === e ? " drawer-tab--on" : ""}`,
		"aria-expanded": l === e,
		"aria-controls": `drawer-${e}`,
		onClick: () => y(e),
		children: t
	});
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: `assistant__grid${l ? " assistant__grid--drawer" : ""}`,
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "assistant__toolbar",
				role: "toolbar",
				"aria-label": "Conversation tools",
				children: [
					b("history", "History"),
					b("plan", "Plan"),
					b("voice", "Voice"),
					/* @__PURE__ */ (0, $.jsx)("span", { className: "assistant__toolbar-spacer" }),
					/* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						className: "btn btn--quiet btn--sm",
						onClick: m,
						disabled: !n,
						children: "New conversation"
					})
				]
			}),
			/* @__PURE__ */ (0, $.jsx)(qg, {
				agent: t,
				isReady: n,
				application: e.application,
				state: g,
				onSessionExpired: N_,
				onAnswered: p,
				onConversationReset: h,
				storageKey: v,
				csrfToken: e.csrfToken,
				locale: e.locale
			}),
			/* @__PURE__ */ (0, $.jsxs)("aside", {
				className: "assistant__aside tools-drawer",
				"aria-label": "Conversation controls",
				hidden: !l,
				children: [
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "drawer__head",
						children: [/* @__PURE__ */ (0, $.jsx)("span", {
							className: "drawer__grip",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, $.jsx)("button", {
							type: "button",
							className: "btn btn--quiet btn--sm drawer__close",
							onClick: () => u(null),
							children: "Close"
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("div", {
						id: "drawer-voice",
						hidden: l !== "voice",
						children: /* @__PURE__ */ (0, $.jsx)(d_, {
							context: e,
							onSessionExpired: N_
						})
					}),
					/* @__PURE__ */ (0, $.jsxs)("section", {
						id: "drawer-history",
						className: "history",
						"aria-labelledby": "history-heading",
						hidden: l !== "history",
						children: [
							/* @__PURE__ */ (0, $.jsx)("h3", {
								id: "history-heading",
								className: "history__title",
								children: "Recent conversations"
							}),
							s ? /* @__PURE__ */ (0, $.jsx)("p", {
								className: "note",
								role: "status",
								children: s
							}) : _.length === 0 ? /* @__PURE__ */ (0, $.jsx)("p", {
								className: "note",
								children: "Questions you ask about this application are kept here for you to reopen."
							}) : /* @__PURE__ */ (0, $.jsx)("ul", {
								className: "history__list",
								role: "list",
								children: _.map((e) => {
									let t = e.thread_id === r;
									return /* @__PURE__ */ (0, $.jsx)("li", { children: /* @__PURE__ */ (0, $.jsxs)("button", {
										type: "button",
										className: `history__item${t ? " history__item--current" : ""}`,
										"aria-current": t ? "true" : void 0,
										onClick: () => {
											i(e.thread_id), u(null);
										},
										disabled: !n,
										children: [/* @__PURE__ */ (0, $.jsx)("span", {
											className: "history__label",
											children: e.title || "Conversation"
										}), /* @__PURE__ */ (0, $.jsx)("span", {
											className: "history__meta",
											children: e.turn_count ? `${e.turn_count} ${e.turn_count === 1 ? "exchange" : "exchanges"}` : "No exchanges"
										})]
									}) }, e.thread_id);
								})
							}),
							/* @__PURE__ */ (0, $.jsxs)("p", {
								className: "note",
								children: [
									"Answers use your profile settings — ",
									A_[e.locale],
									", ",
									j_[e.literacy],
									". Change them in ",
									/* @__PURE__ */ (0, $.jsx)("a", {
										href: "/borrower/profile",
										children: "your profile"
									}),
									"."
								]
							})
						]
					}),
					/* @__PURE__ */ (0, $.jsx)("div", {
						id: "drawer-plan",
						hidden: l !== "plan",
						children: /* @__PURE__ */ (0, $.jsx)(Yg, {
							plan: g.improvement_plan ?? [],
							locale: e.locale
						})
					})
				]
			})
		]
	});
}
// src/main.tsx
var I_ = document.getElementById("assistant-root");
if (!I_) throw Error("missing #assistant-root");
var L_ = _(document);
(0, f.createRoot)(I_).render(/* @__PURE__ */ (0, $.jsx)(d.StrictMode, { children: /* @__PURE__ */ (0, $.jsx)(Hm, {
	runtimeUrl: "/api/copilotkit",
	agentId: "advisory",
	headers: { "x-frappe-csrf-token": L_.csrfToken },
	children: /* @__PURE__ */ (0, $.jsx)(F_, { context: L_ })
}) }));
