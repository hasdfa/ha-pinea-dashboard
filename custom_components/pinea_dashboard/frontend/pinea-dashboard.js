var Nx = Object.defineProperty;
var Ax = (l, r, s) => r in l ? Nx(l, r, { enumerable: !0, configurable: !0, writable: !0, value: s }) : l[r] = s;
var lt = (l, r, s) => Ax(l, typeof r != "symbol" ? r + "" : r, s);
function Ox(l, r) {
  for (var s = 0; s < r.length; s++) {
    const u = r[s];
    if (typeof u != "string" && !Array.isArray(u)) {
      for (const c in u)
        if (c !== "default" && !(c in l)) {
          const p = Object.getOwnPropertyDescriptor(u, c);
          p && Object.defineProperty(l, c, p.get ? p : {
            enumerable: !0,
            get: () => u[c]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(l, Symbol.toStringTag, { value: "Module" }));
}
function Rx(l) {
  return l && l.__esModule && Object.prototype.hasOwnProperty.call(l, "default") ? l.default : l;
}
var wd = { exports: {} }, _o = {};
var Rm;
function jx() {
  if (Rm) return _o;
  Rm = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), r = /* @__PURE__ */ Symbol.for("react.fragment");
  function s(u, c, p) {
    var g = null;
    if (p !== void 0 && (g = "" + p), c.key !== void 0 && (g = "" + c.key), "key" in c) {
      p = {};
      for (var m in c)
        m !== "key" && (p[m] = c[m]);
    } else p = c;
    return c = p.ref, {
      $$typeof: l,
      type: u,
      key: g,
      ref: c !== void 0 ? c : null,
      props: p
    };
  }
  return _o.Fragment = r, _o.jsx = s, _o.jsxs = s, _o;
}
var jm;
function Mx() {
  return jm || (jm = 1, wd.exports = jx()), wd.exports;
}
var d = Mx(), Sd = { exports: {} }, zo = {}, Td = { exports: {} }, Ed = {};
var Mm;
function Dx() {
  return Mm || (Mm = 1, (function(l) {
    function r(J, ne) {
      var re = J.length;
      J.push(ne);
      e: for (; 0 < re; ) {
        var we = re - 1 >>> 1, se = J[we];
        if (0 < c(se, ne))
          J[we] = ne, J[re] = se, re = we;
        else break e;
      }
    }
    function s(J) {
      return J.length === 0 ? null : J[0];
    }
    function u(J) {
      if (J.length === 0) return null;
      var ne = J[0], re = J.pop();
      if (re !== ne) {
        J[0] = re;
        e: for (var we = 0, se = J.length, Ge = se >>> 1; we < Ge; ) {
          var Je = 2 * (we + 1) - 1, ut = J[Je], _ = Je + 1, Y = J[_];
          if (0 > c(ut, re))
            _ < se && 0 > c(Y, ut) ? (J[we] = Y, J[_] = re, we = _) : (J[we] = ut, J[Je] = re, we = Je);
          else if (_ < se && 0 > c(Y, re))
            J[we] = Y, J[_] = re, we = _;
          else break e;
        }
      }
      return ne;
    }
    function c(J, ne) {
      var re = J.sortIndex - ne.sortIndex;
      return re !== 0 ? re : J.id - ne.id;
    }
    if (l.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      l.unstable_now = function() {
        return p.now();
      };
    } else {
      var g = Date, m = g.now();
      l.unstable_now = function() {
        return g.now() - m;
      };
    }
    var y = [], b = [], x = 1, v = null, T = 3, A = !1, R = !1, M = !1, z = !1, E = typeof setTimeout == "function" ? setTimeout : null, N = typeof clearTimeout == "function" ? clearTimeout : null, I = typeof setImmediate < "u" ? setImmediate : null;
    function O(J) {
      for (var ne = s(b); ne !== null; ) {
        if (ne.callback === null) u(b);
        else if (ne.startTime <= J)
          u(b), ne.sortIndex = ne.expirationTime, r(y, ne);
        else break;
        ne = s(b);
      }
    }
    function U(J) {
      if (M = !1, O(J), !R)
        if (s(y) !== null)
          R = !0, K || (K = !0, ee());
        else {
          var ne = s(b);
          ne !== null && de(U, ne.startTime - J);
        }
    }
    var K = !1, G = -1, X = 5, W = -1;
    function P() {
      return z ? !0 : !(l.unstable_now() - W < X);
    }
    function V() {
      if (z = !1, K) {
        var J = l.unstable_now();
        W = J;
        var ne = !0;
        try {
          e: {
            R = !1, M && (M = !1, N(G), G = -1), A = !0;
            var re = T;
            try {
              t: {
                for (O(J), v = s(y); v !== null && !(v.expirationTime > J && P()); ) {
                  var we = v.callback;
                  if (typeof we == "function") {
                    v.callback = null, T = v.priorityLevel;
                    var se = we(
                      v.expirationTime <= J
                    );
                    if (J = l.unstable_now(), typeof se == "function") {
                      v.callback = se, O(J), ne = !0;
                      break t;
                    }
                    v === s(y) && u(y), O(J);
                  } else u(y);
                  v = s(y);
                }
                if (v !== null) ne = !0;
                else {
                  var Ge = s(b);
                  Ge !== null && de(
                    U,
                    Ge.startTime - J
                  ), ne = !1;
                }
              }
              break e;
            } finally {
              v = null, T = re, A = !1;
            }
            ne = void 0;
          }
        } finally {
          ne ? ee() : K = !1;
        }
      }
    }
    var ee;
    if (typeof I == "function")
      ee = function() {
        I(V);
      };
    else if (typeof MessageChannel < "u") {
      var ue = new MessageChannel(), oe = ue.port2;
      ue.port1.onmessage = V, ee = function() {
        oe.postMessage(null);
      };
    } else
      ee = function() {
        E(V, 0);
      };
    function de(J, ne) {
      G = E(function() {
        J(l.unstable_now());
      }, ne);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(J) {
      J.callback = null;
    }, l.unstable_forceFrameRate = function(J) {
      0 > J || 125 < J ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : X = 0 < J ? Math.floor(1e3 / J) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return T;
    }, l.unstable_next = function(J) {
      switch (T) {
        case 1:
        case 2:
        case 3:
          var ne = 3;
          break;
        default:
          ne = T;
      }
      var re = T;
      T = ne;
      try {
        return J();
      } finally {
        T = re;
      }
    }, l.unstable_requestPaint = function() {
      z = !0;
    }, l.unstable_runWithPriority = function(J, ne) {
      switch (J) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          J = 3;
      }
      var re = T;
      T = J;
      try {
        return ne();
      } finally {
        T = re;
      }
    }, l.unstable_scheduleCallback = function(J, ne, re) {
      var we = l.unstable_now();
      switch (typeof re == "object" && re !== null ? (re = re.delay, re = typeof re == "number" && 0 < re ? we + re : we) : re = we, J) {
        case 1:
          var se = -1;
          break;
        case 2:
          se = 250;
          break;
        case 5:
          se = 1073741823;
          break;
        case 4:
          se = 1e4;
          break;
        default:
          se = 5e3;
      }
      return se = re + se, J = {
        id: x++,
        callback: ne,
        priorityLevel: J,
        startTime: re,
        expirationTime: se,
        sortIndex: -1
      }, re > we ? (J.sortIndex = re, r(b, J), s(y) === null && J === s(b) && (M ? (N(G), G = -1) : M = !0, de(U, re - we))) : (J.sortIndex = se, r(y, J), R || A || (R = !0, K || (K = !0, ee()))), J;
    }, l.unstable_shouldYield = P, l.unstable_wrapCallback = function(J) {
      var ne = T;
      return function() {
        var re = T;
        T = ne;
        try {
          return J.apply(this, arguments);
        } finally {
          T = re;
        }
      };
    };
  })(Ed)), Ed;
}
var Dm;
function kx() {
  return Dm || (Dm = 1, Td.exports = Dx()), Td.exports;
}
var _d = { exports: {} }, Ne = {};
var km;
function Ux() {
  if (km) return Ne;
  km = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), r = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), p = /* @__PURE__ */ Symbol.for("react.consumer"), g = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), y = /* @__PURE__ */ Symbol.for("react.suspense"), b = /* @__PURE__ */ Symbol.for("react.memo"), x = /* @__PURE__ */ Symbol.for("react.lazy"), v = /* @__PURE__ */ Symbol.for("react.activity"), T = /* @__PURE__ */ Symbol.for("react.view_transition"), A = Symbol.iterator;
  function R(_) {
    return _ === null || typeof _ != "object" ? null : (_ = A && _[A] || _["@@iterator"], typeof _ == "function" ? _ : null);
  }
  var M = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, z = Object.assign, E = {};
  function N(_, Y, ae) {
    this.props = _, this.context = Y, this.refs = E, this.updater = ae || M;
  }
  N.prototype.isReactComponent = {}, N.prototype.setState = function(_, Y) {
    if (typeof _ != "object" && typeof _ != "function" && _ != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, _, Y, "setState");
  }, N.prototype.forceUpdate = function(_) {
    this.updater.enqueueForceUpdate(this, _, "forceUpdate");
  };
  function I() {
  }
  I.prototype = N.prototype;
  function O(_, Y, ae) {
    this.props = _, this.context = Y, this.refs = E, this.updater = ae || M;
  }
  var U = O.prototype = new I();
  U.constructor = O, z(U, N.prototype), U.isPureReactComponent = !0;
  var K = Array.isArray;
  function G() {
  }
  var X = { H: null, A: null, T: null, S: null }, W = Object.prototype.hasOwnProperty;
  function P(_, Y, ae) {
    var ce = ae.ref;
    return {
      $$typeof: l,
      type: _,
      key: Y,
      ref: ce !== void 0 ? ce : null,
      props: ae
    };
  }
  function V(_, Y) {
    return P(_.type, Y, _.props);
  }
  function ee(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === l;
  }
  function ue(_) {
    var Y = { "=": "=0", ":": "=2" };
    return "$" + _.replace(/[=:]/g, function(ae) {
      return Y[ae];
    });
  }
  var oe = /\/+/g;
  function de(_, Y) {
    return typeof _ == "object" && _ !== null && _.key != null ? ue("" + _.key) : Y.toString(36);
  }
  function J(_) {
    switch (_.status) {
      case "fulfilled":
        return _.value;
      case "rejected":
        throw _.reason;
      default:
        switch (typeof _.status == "string" ? _.then(G, G) : (_.status = "pending", _.then(
          function(Y) {
            _.status === "pending" && (_.status = "fulfilled", _.value = Y);
          },
          function(Y) {
            _.status === "pending" && (_.status = "rejected", _.reason = Y);
          }
        )), _.status) {
          case "fulfilled":
            return _.value;
          case "rejected":
            throw _.reason;
        }
    }
    throw _;
  }
  function ne(_, Y, ae, ce, me) {
    var te = typeof _;
    (te === "undefined" || te === "boolean") && (_ = null);
    var ye = !1;
    if (_ === null) ye = !0;
    else
      switch (te) {
        case "bigint":
        case "string":
        case "number":
          ye = !0;
          break;
        case "object":
          switch (_.$$typeof) {
            case l:
            case r:
              ye = !0;
              break;
            case x:
              return ye = _._init, ne(
                ye(_._payload),
                Y,
                ae,
                ce,
                me
              );
          }
      }
    if (ye)
      return me = me(_), ye = ce === "" ? "." + de(_, 0) : ce, K(me) ? (ae = "", ye != null && (ae = ye.replace(oe, "$&/") + "/"), ne(me, Y, ae, "", function(ct) {
        return ct;
      })) : me != null && (ee(me) && (me = V(
        me,
        ae + (me.key == null || _ && _.key === me.key ? "" : ("" + me.key).replace(
          oe,
          "$&/"
        ) + "/") + ye
      )), Y.push(me)), 1;
    ye = 0;
    var le = ce === "" ? "." : ce + ":";
    if (K(_))
      for (var pe = 0; pe < _.length; pe++)
        ce = _[pe], te = le + de(ce, pe), ye += ne(
          ce,
          Y,
          ae,
          te,
          me
        );
    else if (pe = R(_), typeof pe == "function")
      for (_ = pe.call(_), pe = 0; !(ce = _.next()).done; )
        ce = ce.value, te = le + de(ce, pe++), ye += ne(
          ce,
          Y,
          ae,
          te,
          me
        );
    else if (te === "object") {
      if (typeof _.then == "function")
        return ne(
          J(_),
          Y,
          ae,
          ce,
          me
        );
      throw Y = String(_), Error(
        "Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(_).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ye;
  }
  function re(_, Y, ae) {
    if (_ == null) return _;
    var ce = [], me = 0;
    return ne(_, ce, "", "", function(te) {
      return Y.call(ae, te, me++);
    }), ce;
  }
  function we(_) {
    if (_._status === -1) {
      var Y = _._result, ae = Y();
      ae.then(
        function(ce) {
          (_._status === 0 || _._status === -1) && (_._status = 1, _._result = ce, ae.status === void 0 && (ae.status = "fulfilled", ae.value = ce));
        },
        function(ce) {
          (_._status === 0 || _._status === -1) && (_._status = 2, _._result = ce, ae.status === void 0 && (ae.status = "rejected", ae.reason = ce));
        }
      ), _._status === -1 && (_._status = 0, _._result = ae);
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var se = typeof reportError == "function" ? reportError : function(_) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Y = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof _ == "object" && _ !== null && typeof _.message == "string" ? String(_.message) : String(_),
        error: _
      });
      if (!window.dispatchEvent(Y)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", _);
      return;
    }
    console.error(_);
  };
  function Ge(_) {
    var Y = X.T, ae = {};
    ae.types = Y !== null ? Y.types : null, X.T = ae;
    try {
      var ce = _(), me = X.S;
      me !== null && me(ae, ce), typeof ce == "object" && ce !== null && typeof ce.then == "function" && ce.then(G, se);
    } catch (te) {
      se(te);
    } finally {
      Y !== null && ae.types !== null && (Y.types = ae.types), X.T = Y;
    }
  }
  function Je(_) {
    var Y = X.T;
    if (Y !== null) {
      var ae = Y.types;
      ae === null ? Y.types = [_] : ae.indexOf(_) === -1 && ae.push(_);
    } else Ge(Je.bind(null, _));
  }
  var ut = {
    map: re,
    forEach: function(_, Y, ae) {
      re(
        _,
        function() {
          Y.apply(this, arguments);
        },
        ae
      );
    },
    count: function(_) {
      var Y = 0;
      return re(_, function() {
        Y++;
      }), Y;
    },
    toArray: function(_) {
      return re(_, function(Y) {
        return Y;
      }) || [];
    },
    only: function(_) {
      if (!ee(_))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return _;
    }
  };
  return Ne.Activity = v, Ne.Children = ut, Ne.Component = N, Ne.Fragment = s, Ne.Profiler = c, Ne.PureComponent = O, Ne.StrictMode = u, Ne.Suspense = y, Ne.ViewTransition = T, Ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = X, Ne.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(_) {
      return X.H.useMemoCache(_);
    }
  }, Ne.addTransitionType = Je, Ne.cache = function(_) {
    return function() {
      return _.apply(null, arguments);
    };
  }, Ne.cacheSignal = function() {
    return null;
  }, Ne.cloneElement = function(_, Y, ae) {
    if (_ == null)
      throw Error(
        "The argument must be a React element, but you passed " + _ + "."
      );
    var ce = z({}, _.props), me = _.key;
    if (Y != null)
      for (te in Y.key !== void 0 && (me = "" + Y.key), Y)
        !W.call(Y, te) || te === "key" || te === "__self" || te === "__source" || te === "ref" && Y.ref === void 0 || (ce[te] = Y[te]);
    var te = arguments.length - 2;
    if (te === 1) ce.children = ae;
    else if (1 < te) {
      for (var ye = Array(te), le = 0; le < te; le++)
        ye[le] = arguments[le + 2];
      ce.children = ye;
    }
    return P(_.type, me, ce);
  }, Ne.createContext = function(_) {
    return _ = {
      $$typeof: g,
      _currentValue: _,
      _currentValue2: _,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, _.Provider = _, _.Consumer = {
      $$typeof: p,
      _context: _
    }, _;
  }, Ne.createElement = function(_, Y, ae) {
    var ce, me = {}, te = null;
    if (Y != null)
      for (ce in Y.key !== void 0 && (te = "" + Y.key), Y)
        W.call(Y, ce) && ce !== "key" && ce !== "__self" && ce !== "__source" && (me[ce] = Y[ce]);
    var ye = arguments.length - 2;
    if (ye === 1) me.children = ae;
    else if (1 < ye) {
      for (var le = Array(ye), pe = 0; pe < ye; pe++)
        le[pe] = arguments[pe + 2];
      me.children = le;
    }
    if (_ && _.defaultProps)
      for (ce in ye = _.defaultProps, ye)
        me[ce] === void 0 && (me[ce] = ye[ce]);
    return P(_, te, me);
  }, Ne.createRef = function() {
    return { current: null };
  }, Ne.forwardRef = function(_) {
    return { $$typeof: m, render: _ };
  }, Ne.isValidElement = ee, Ne.lazy = function(_) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: _ },
      _init: we
    };
  }, Ne.memo = function(_, Y) {
    return {
      $$typeof: b,
      type: _,
      compare: Y === void 0 ? null : Y
    };
  }, Ne.startTransition = Ge, Ne.unstable_useCacheRefresh = function() {
    return X.H.useCacheRefresh();
  }, Ne.use = function(_) {
    return X.H.use(_);
  }, Ne.useActionState = function(_, Y, ae) {
    return X.H.useActionState(_, Y, ae);
  }, Ne.useCallback = function(_, Y) {
    return X.H.useCallback(_, Y);
  }, Ne.useContext = function(_) {
    return X.H.useContext(_);
  }, Ne.useDebugValue = function() {
  }, Ne.useDeferredValue = function(_, Y) {
    return X.H.useDeferredValue(_, Y);
  }, Ne.useEffect = function(_, Y) {
    return X.H.useEffect(_, Y);
  }, Ne.useEffectEvent = function(_) {
    return X.H.useEffectEvent(_);
  }, Ne.useId = function() {
    return X.H.useId();
  }, Ne.useImperativeHandle = function(_, Y, ae) {
    return X.H.useImperativeHandle(_, Y, ae);
  }, Ne.useInsertionEffect = function(_, Y) {
    return X.H.useInsertionEffect(_, Y);
  }, Ne.useLayoutEffect = function(_, Y) {
    return X.H.useLayoutEffect(_, Y);
  }, Ne.useMemo = function(_, Y) {
    return X.H.useMemo(_, Y);
  }, Ne.useOptimistic = function(_, Y) {
    return X.H.useOptimistic(_, Y);
  }, Ne.useReducer = function(_, Y, ae) {
    return X.H.useReducer(_, Y, ae);
  }, Ne.useRef = function(_) {
    return X.H.useRef(_);
  }, Ne.useState = function(_) {
    return X.H.useState(_);
  }, Ne.useSyncExternalStore = function(_, Y, ae) {
    return X.H.useSyncExternalStore(
      _,
      Y,
      ae
    );
  }, Ne.useTransition = function() {
    return X.H.useTransition();
  }, Ne.version = "19.3.1", Ne;
}
var Um;
function Zo() {
  return Um || (Um = 1, _d.exports = Ux()), _d.exports;
}
var zd = { exports: {} }, on = {};
var Hm;
function Hx() {
  if (Hm) return on;
  Hm = 1;
  var l = Zo();
  function r(x) {
    var v = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var T = 2; T < arguments.length; T++)
        v += "&args[]=" + encodeURIComponent(arguments[T]);
    }
    return "Minified React error #" + x + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var u = {
    d: {
      f: s,
      r: function() {
        throw Error(r(522));
      },
      D: s,
      C: s,
      L: s,
      m: s,
      X: s,
      S: s,
      M: s
    },
    p: 0,
    findDOMNode: null
  }, c = /* @__PURE__ */ Symbol.for("react.portal"), p = /* @__PURE__ */ Symbol.for("react.recoverable"), g = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function m(x, v, T) {
    var A = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: A == null ? null : A === g ? g : "" + A,
      children: x,
      containerInfo: v,
      implementation: T
    };
  }
  var y = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function b(x, v) {
    if (x === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return on.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, on.browser = function(x) {
    return { $$typeof: p, _reason: x };
  }, on.createPortal = function(x, v) {
    var T = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(r(299));
    return m(x, v, null, T);
  }, on.flushSync = function(x) {
    var v = y.T, T = u.p;
    try {
      if (y.T = null, u.p = 2, x) return x();
    } finally {
      y.T = v, u.p = T, u.d.f();
    }
  }, on.preconnect = function(x, v) {
    typeof x == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, u.d.C(x, v));
  }, on.prefetchDNS = function(x) {
    typeof x == "string" && u.d.D(x);
  }, on.preinit = function(x, v) {
    if (typeof x == "string" && v && typeof v.as == "string") {
      var T = v.as, A = b(T, v.crossOrigin), R = typeof v.integrity == "string" ? v.integrity : void 0, M = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      T === "style" ? u.d.S(
        x,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: A,
          integrity: R,
          fetchPriority: M
        }
      ) : T === "script" && u.d.X(x, {
        crossOrigin: A,
        integrity: R,
        fetchPriority: M,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, on.preinitModule = function(x, v) {
    if (typeof x == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var T = b(
            v.as,
            v.crossOrigin
          );
          u.d.M(x, {
            crossOrigin: T,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && u.d.M(x);
  }, on.preload = function(x, v) {
    if (typeof x == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var T = v.as, A = b(T, v.crossOrigin);
      u.d.L(x, T, {
        crossOrigin: A,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, on.preloadModule = function(x, v) {
    if (typeof x == "string")
      if (v) {
        var T = b(v.as, v.crossOrigin);
        u.d.m(x, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: T,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else u.d.m(x);
  }, on.requestFormReset = function(x) {
    u.d.r(x);
  }, on.unstable_batchedUpdates = function(x, v) {
    return x(v);
  }, on.useFormState = function(x, v, T) {
    return y.H.useFormState(x, v, T);
  }, on.useFormStatus = function() {
    return y.H.useHostTransitionStatus();
  }, on.version = "19.3.1", on;
}
var Bm;
function Q2() {
  if (Bm) return zd.exports;
  Bm = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (r) {
        console.error(r);
      }
  }
  return l(), zd.exports = Hx(), zd.exports;
}
var Lm;
function Bx() {
  if (Lm) return zo;
  Lm = 1;
  var l = kx(), r = Zo(), s = Q2();
  function u(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function p(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function g(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function m(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function y(e) {
    if (p(e) !== e)
      throw Error(u(188));
  }
  function b(e) {
    var t = e.alternate;
    if (!t) {
      if (t = p(e), t === null) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var i = n.return;
      if (i === null) break;
      var o = i.alternate;
      if (o === null) {
        if (a = i.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (i.child === o.child) {
        for (o = i.child; o; ) {
          if (o === n) return y(i), e;
          if (o === a) return y(i), t;
          o = o.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== a.return) n = i, a = o;
      else {
        for (var f = !1, h = i.child; h; ) {
          if (h === n) {
            f = !0, n = i, a = o;
            break;
          }
          if (h === a) {
            f = !0, a = i, n = o;
            break;
          }
          h = h.sibling;
        }
        if (!f) {
          for (h = o.child; h; ) {
            if (h === n) {
              f = !0, n = o, a = i;
              break;
            }
            if (h === a) {
              f = !0, a = o, n = i;
              break;
            }
            h = h.sibling;
          }
          if (!f) throw Error(u(189));
        }
      }
      if (n.alternate !== a) throw Error(u(190));
    }
    if (n.tag !== 3) throw Error(u(188));
    return n.stateNode.current === n ? e : t;
  }
  function x(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = x(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function v(e, t, n, a, i, o) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, i, o) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        n,
        a,
        i,
        o
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function T(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function A(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function R(e) {
    var t = [null, null], n = T(e);
    return n === null || M(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function M(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && M(
        e,
        t,
        n.child,
        a
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function z(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(u(559));
    }
  }
  var E = null, N = null;
  function I(e, t, n) {
    return e === n ? !0 : e === t ? (E = e, !0) : !1;
  }
  function O(e, t, n) {
    return e === n ? (N = e, !1) : e === t ? (N !== null && (E = e), !0) : !1;
  }
  function U(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function K(e, t, n) {
    for (var a = 0, i = e; i; i = n(i)) a++;
    i = 0;
    for (var o = t; o; o = n(o)) i++;
    for (; 0 < a - i; ) e = n(e), a--;
    for (; 0 < i - a; ) t = n(t), i--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var G = Object.assign, X = /* @__PURE__ */ Symbol.for("react.element"), W = /* @__PURE__ */ Symbol.for("react.transitional.element"), P = /* @__PURE__ */ Symbol.for("react.portal"), V = /* @__PURE__ */ Symbol.for("react.fragment"), ee = /* @__PURE__ */ Symbol.for("react.strict_mode"), ue = /* @__PURE__ */ Symbol.for("react.profiler"), oe = /* @__PURE__ */ Symbol.for("react.consumer"), de = /* @__PURE__ */ Symbol.for("react.context"), J = /* @__PURE__ */ Symbol.for("react.forward_ref"), ne = /* @__PURE__ */ Symbol.for("react.suspense"), re = /* @__PURE__ */ Symbol.for("react.suspense_list"), we = /* @__PURE__ */ Symbol.for("react.memo"), se = /* @__PURE__ */ Symbol.for("react.lazy"), Ge = /* @__PURE__ */ Symbol.for("react.activity"), Je = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), ut = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), _ = /* @__PURE__ */ Symbol.for("react.view_transition"), Y = /* @__PURE__ */ Symbol.for("react.recoverable"), ae = Symbol.iterator;
  function ce(e) {
    return e === null || typeof e != "object" ? null : (e = ae && e[ae] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var me = /* @__PURE__ */ Symbol.for("react.client.reference");
  function te(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === me ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case V:
        return "Fragment";
      case ue:
        return "Profiler";
      case ee:
        return "StrictMode";
      case ne:
        return "Suspense";
      case re:
        return "SuspenseList";
      case Ge:
        return "Activity";
      case _:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case P:
          return "Portal";
        case de:
          return e.displayName || "Context";
        case oe:
          return (e._context.displayName || "Context") + ".Consumer";
        case J:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case we:
          return t = e.displayName || null, t !== null ? t : te(e.type) || "Memo";
        case se:
          t = e._payload, e = e._init;
          try {
            return te(e(t));
          } catch {
          }
      }
    return null;
  }
  var ye = Array.isArray, le = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, pe = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ct = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Re = [], Xe = -1;
  function Qe(e) {
    return { current: e };
  }
  function qe(e) {
    0 > Xe || (e.current = Re[Xe], Re[Xe] = null, Xe--);
  }
  function je(e, t) {
    Xe++, Re[Xe] = e.current, e.current = t;
  }
  var Se = Qe(null), Ie = Qe(null), Te = Qe(null), ft = Qe(null);
  function wt(e, t) {
    switch (je(Te, t), je(Ie, e), je(Se, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? qg(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = qg(t), e = Yg(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    qe(Se), je(Se, e);
  }
  function Nt() {
    qe(Se), qe(Ie), qe(Te);
  }
  function fe(e) {
    var t = e.memoizedState;
    t !== null && (mr._currentValue = t.memoizedState, je(ft, e)), t = Se.current;
    var n = Yg(t, e.type);
    t !== n && (je(Ie, e), je(Se, n));
  }
  function ge(e) {
    Ie.current === e && (qe(Se), qe(Ie)), ft.current === e && (qe(ft), mr._currentValue = ct);
  }
  var Tt, Et;
  function Pe(e) {
    if (Tt === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        Tt = t && t[1] || "", Et = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Tt + e + Et;
  }
  var Cn = !1;
  function sn(e, t) {
    if (!e || Cn) return "";
    Cn = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var Z = function() {
                throw Error();
              };
              if (Object.defineProperty(Z.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Z, []);
                } catch (ie) {
                  var j = ie;
                }
                Reflect.construct(e, [], Z);
              } else {
                try {
                  Z.call();
                } catch (ie) {
                  j = ie;
                }
                Z = !1;
                try {
                  var B = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), Z = !0, new e();
                } finally {
                  Z && (B !== void 0 ? Object.defineProperty(e.prototype, "props", B) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ie) {
                j = ie;
              }
              (Z = e()) && typeof Z.catch == "function" && Z.catch(function() {
              });
            }
          } catch (ie) {
            if (ie && j && typeof ie.stack == "string")
              return [ie.stack, j.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var o = a.DetermineComponentFrameRoot(), f = o[0], h = o[1];
      if (f && h) {
        var S = f.split(`
`), k = h.split(`
`);
        for (i = a = 0; a < S.length && !S[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; i < k.length && !k[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (a === S.length || i === k.length)
          for (a = S.length - 1, i = k.length - 1; 1 <= a && 0 <= i && S[a] !== k[i]; )
            i--;
        for (; 1 <= a && 0 <= i; a--, i--)
          if (S[a] !== k[i]) {
            if (a !== 1 || i !== 1)
              do
                if (a--, i--, 0 > i || S[a] !== k[i]) {
                  var q = `
` + S[a].replace(" at new ", " at ");
                  return e.displayName && q.includes("<anonymous>") && (q = q.replace("<anonymous>", e.displayName)), q;
                }
              while (1 <= a && 0 <= i);
            break;
          }
      }
    } finally {
      Cn = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Pe(n) : "";
  }
  function un(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Pe(e.type);
      case 16:
        return Pe("Lazy");
      case 13:
        return e.child !== t && t !== null ? Pe("Suspense Fallback") : Pe("Suspense");
      case 19:
        return Pe("SuspenseList");
      case 0:
      case 15:
        return sn(e.type, !1);
      case 11:
        return sn(e.type.render, !1);
      case 1:
        return sn(e.type, !0);
      case 31:
        return Pe("Activity");
      case 30:
        return Pe("ViewTransition");
      default:
        return "";
    }
  }
  function ea(e) {
    try {
      var t = "", n = null;
      do
        t += un(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Da = Object.prototype.hasOwnProperty, Gl = l.unstable_scheduleCallback, nl = l.unstable_cancelCallback, al = l.unstable_shouldYield, Ar = l.unstable_requestPaint, Ft = l.unstable_now, _i = l.unstable_getCurrentPriorityLevel, va = l.unstable_ImmediatePriority, zi = l.unstable_UserBlockingPriority, xn = l.unstable_NormalPriority, es = l.unstable_LowPriority, Or = l.unstable_IdlePriority, ts = l.log, ns = l.unstable_setDisableYieldValue, ll = null, cn = null;
  function kt(e) {
    if (typeof ts == "function" && ns(e), cn && typeof cn.setStrictMode == "function")
      try {
        cn.setStrictMode(ll, e);
      } catch {
      }
  }
  var Xt = Math.clz32 ? Math.clz32 : ol, il = Math.log, rl = Math.LN2;
  function ol(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (il(e) / rl | 0) | 0;
  }
  var ka = 256, ya = 262144, ta = 4194304;
  function Ua(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function na(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var i = 0, o = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var h = a & 134217727;
    return h !== 0 ? (a = h & ~o, a !== 0 ? i = Ua(a) : (f &= h, f !== 0 ? i = Ua(f) : n || (n = h & ~e, n !== 0 && (i = Ua(n))))) : (h = a & ~o, h !== 0 ? i = Ua(h) : f !== 0 ? i = Ua(f) : n || (n = a & ~e, n !== 0 && (i = Ua(n)))), i === 0 ? 0 : t !== 0 && t !== i && (t & o) === 0 && (o = i & -i, n = t & -t, o >= n || o === 32 && (n & 4194048) !== 0) ? t : i;
  }
  function aa(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function sl(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Xt(n), i = 1 << a;
        t |= e[a], n &= ~i;
      }
    return t;
  }
  function Rr(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function la() {
    var e = ta;
    return ta <<= 1, (ta & 62914560) === 0 && (ta = 4194304), e;
  }
  function Ci(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ha(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Ni(e, t, n, a, i, o) {
    var f = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var h = e.entanglements, S = e.expirationTimes, k = e.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var q = 31 - Xt(n), Z = 1 << q;
      h[q] = 0, S[q] = -1;
      var j = k[q];
      if (j !== null)
        for (k[q] = null, q = 0; q < j.length; q++) {
          var B = j[q];
          B !== null && (B.lane &= -536870913);
        }
      n &= ~Z;
    }
    a !== 0 && ia(e, a, 0), o !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(f & ~t));
  }
  function ia(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Xt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function Ai(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - Xt(n), i = 1 << a;
      i & t | e[a] & t && (e[a] |= t), n &= ~i;
    }
  }
  function Xl(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : ul(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function ul(e) {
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
      default:
        e = 0;
    }
    return e;
  }
  function Vn(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Gn() {
    var e = pe.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Em(e.type));
  }
  function Ql(e, t) {
    var n = pe.p;
    try {
      return pe.p = e, t();
    } finally {
      pe.p = n;
    }
  }
  var jt = Math.random().toString(36).slice(2), _t = "__reactFiber$" + jt, Wt = "__reactProps$" + jt, Nn = "__reactContainer$" + jt, jr = "__reactEvents$" + jt, Oi = "__reactListeners$" + jt, Ri = "__reactHandles$" + jt, cl = "__reactResources$" + jt, Zl = "__reactMarker$" + jt, ji = "__reactLoad$" + jt;
  function Mi(e) {
    delete e[_t], delete e[Wt], delete e[Oi], delete e[Ri];
  }
  function ra(e) {
    var t;
    if (t = e[_t]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Nn] || n[_t]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = lm(e); e !== null; ) {
            if (n = e[_t]) return n;
            e = lm(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Kl(e) {
    if (e = e[_t] || e[Nn]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function L(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function $(e) {
    var t = e[cl];
    return t || (t = e[cl] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function F(e) {
    e[Zl] = !0;
  }
  function be(e) {
    e[ji] = void 0;
  }
  var Ae = /* @__PURE__ */ new Set(), Ce = {};
  function He(e, t) {
    dt(e, t), dt(e + "Capture", t);
  }
  function dt(e, t) {
    for (Ce[e] = t, e = 0; e < t.length; e++)
      Ae.add(t[e]);
  }
  var nt = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), _e = {}, Me = {};
  function We(e) {
    return Da.call(Me, e) ? !0 : Da.call(_e, e) ? !1 : nt.test(e) ? Me[e] = !0 : (_e[e] = !0, !1);
  }
  var Ee = !1;
  function Vt() {
    var e = Ee;
    return Ee = !1, e;
  }
  function zt(e, t, n) {
    if (We(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function An(e, t, n) {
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
      e.setAttribute(t, n);
    }
  }
  function Ut(e, t, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, a);
    }
  }
  function Ht(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Di(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Mr(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var i = a.get, o = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(f) {
          n = "" + f, o.call(this, f);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(f) {
          n = "" + f;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Ba(e) {
    if (!e._valueTracker) {
      var t = Di(e) ? "checked" : "value";
      e._valueTracker = Mr(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function ki(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = Di(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var as = /[\n"\\]/g;
  function bt(e) {
    return e.replace(
      as,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function fn(e, t, n, a, i, o, f, h) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ht(t)) : e.value !== "" + Ht(t) && (e.value = "" + Ht(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? f === "number" && e.value == t ? Ui(e, Ht(e.value)) : Ui(e, Ht(t)) : n != null ? Ui(e, Ht(n)) : a != null && e.removeAttribute("value"), i == null && o != null && (e.defaultChecked = !!o), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + Ht(h) : e.removeAttribute("name");
  }
  function fl(e, t, n, a, i, o, f, h) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), t != null || n != null) {
      if (!(o !== "submit" && o !== "reset" || t != null)) {
        Ba(e);
        return;
      }
      n = n != null ? "" + Ht(n) : "", t = t != null ? "" + Ht(t) : n, h || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? i, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = h ? e.checked : !!a, e.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), Ba(e);
  }
  function Ui(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function wn(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < n.length; i++)
        t["$" + n[i]] = !0;
      for (n = 0; n < e.length; n++)
        i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Ht(n), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === n) {
          e[i].selected = !0, a && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Hi(e, t, n) {
    if (t != null && (t = "" + Ht(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Ht(n) : "";
  }
  function On(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(u(92));
        if (ye(a)) {
          if (1 < a.length) throw Error(u(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = Ht(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), Ba(e);
  }
  function pn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var dl = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Dr(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || dl.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Rn(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(u(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ee = !0);
      for (var i in t)
        a = t[i], t.hasOwnProperty(i) && n[i] !== a && (Dr(e, i, a), Ee = !0);
    } else
      for (var o in t)
        t.hasOwnProperty(o) && Dr(e, o, t[o]);
  }
  function Il(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var kr = /* @__PURE__ */ new Map([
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
    ["maskType", "mask-type"],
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
  ]), Ur = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Pt(e) {
    return Ur.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function hn() {
  }
  var Jl = null;
  function $l(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var $e = null, Qt = null;
  function Xn(e) {
    var t = Kl(e);
    if (t && (e = t.stateNode)) {
      var n = e[Wt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (fn(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), t = n.name, n.type === "radio" && t != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + bt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var i = a[Wt] || null;
                if (!i) throw Error(u(90));
                fn(
                  a,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && ki(a);
          }
          break e;
        case "textarea":
          Hi(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && wn(e, !!n.multiple, t, !1);
      }
    }
  }
  var jn = !1;
  function Fl(e, t, n) {
    if (jn) return e(t, n);
    jn = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (jn = !1, ($e !== null || Qt !== null) && (au(), $e && (t = $e, e = Qt, Qt = $e = null, Xn(t), e)))
        for (t = 0; t < e.length; t++) Xn(e[t]);
    }
  }
  function La(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[Wt] || null;
    if (a === null) return null;
    n = a[t];
    e: switch (t) {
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        u(231, t, typeof n)
      );
    return n;
  }
  var en = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Wl = !1;
  if (en)
    try {
      var Hr = {};
      Object.defineProperty(Hr, "passive", {
        get: function() {
          Wl = !0;
        }
      }), window.addEventListener("test", Hr, Hr), window.removeEventListener("test", Hr, Hr);
    } catch {
      Wl = !1;
    }
  var pl = null, lc = null, ls = null;
  function U0() {
    if (ls) return ls;
    var e, t = lc, n = t.length, a, i = "value" in pl ? pl.value : pl.textContent, o = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++) ;
    var f = n - e;
    for (a = 1; a <= f && t[n - a] === i[o - a]; a++) ;
    return ls = i.slice(e, 1 < a ? 1 - a : void 0);
  }
  function is(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function rs() {
    return !0;
  }
  function H0() {
    return !1;
  }
  function gn(e) {
    function t(n, a, i, o, f) {
      this._reactName = n, this._targetInst = i, this.type = a, this.nativeEvent = o, this.target = f, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (n = e[h], this[h] = n ? n(o) : o[h]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? rs : H0, this.isPropagationStopped = H0, this;
    }
    return G(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = rs);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = rs);
      },
      persist: function() {
      },
      isPersistent: rs
    }), t;
  }
  var hl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, os = gn(hl), Br = G({}, hl, { view: 0, detail: 0 }), Py = gn(Br), ic, rc, Lr, ss = G({}, Br, {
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
    getModifierState: sc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Lr && (Lr && e.type === "mousemove" ? (ic = e.screenX - Lr.screenX, rc = e.screenY - Lr.screenY) : rc = ic = 0, Lr = e), ic);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : rc;
    }
  }), B0 = gn(ss), e1 = G({}, ss, { dataTransfer: 0 }), t1 = gn(e1), n1 = G({}, Br, { relatedTarget: 0 }), oc = gn(n1), a1 = G({}, hl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), l1 = gn(a1), i1 = G({}, hl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), r1 = gn(i1), o1 = G({}, hl, { data: 0 }), L0 = gn(o1), s1 = {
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
  }, u1 = {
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
  }, c1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function f1(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = c1[e]) ? !!t[e] : !1;
  }
  function sc() {
    return f1;
  }
  var d1 = G({}, Br, {
    key: function(e) {
      if (e.key) {
        var t = s1[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = is(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? u1[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: sc,
    charCode: function(e) {
      return e.type === "keypress" ? is(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? is(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), p1 = gn(d1), h1 = G({}, ss, {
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
  }), q0 = gn(h1), g1 = G({}, hl, { submitter: 0 }), m1 = gn(g1), v1 = G({}, Br, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: sc
  }), y1 = gn(v1), b1 = G({}, hl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), x1 = gn(b1), w1 = G({}, ss, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), S1 = gn(w1), T1 = G({}, hl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), E1 = gn(T1), _1 = [9, 13, 27, 32], uc = en && "CompositionEvent" in window, qr = null;
  en && "documentMode" in document && (qr = document.documentMode);
  var z1 = en && "TextEvent" in window && !qr, Y0 = en && (!uc || qr && 8 < qr && 11 >= qr), V0 = " ", G0 = !1;
  function X0(e, t) {
    switch (e) {
      case "keyup":
        return _1.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Q0(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Bi = !1;
  function C1(e, t) {
    switch (e) {
      case "compositionend":
        return Q0(t);
      case "keypress":
        return t.which !== 32 ? null : (G0 = !0, V0);
      case "textInput":
        return e = t.data, e === V0 && G0 ? null : e;
      default:
        return null;
    }
  }
  function N1(e, t) {
    if (Bi)
      return e === "compositionend" || !uc && X0(e, t) ? (e = U0(), ls = lc = pl = null, Bi = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Y0 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var A1 = {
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
  function Z0(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!A1[e.type] : t === "textarea";
  }
  function K0(e, t, n, a) {
    $e ? Qt ? Qt.push(a) : Qt = [a] : $e = a, t = uu(t, "onChange"), 0 < t.length && (n = new os(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var Yr = null, Vr = null;
  function O1(e) {
    Dg(e, 0);
  }
  function us(e) {
    var t = L(e);
    if (ki(t)) return e;
  }
  function I0(e, t) {
    if (e === "change") return t;
  }
  var J0 = !1;
  if (en) {
    var cc;
    if (en) {
      var fc = "oninput" in document;
      if (!fc) {
        var $0 = document.createElement("div");
        $0.setAttribute("oninput", "return;"), fc = typeof $0.oninput == "function";
      }
      cc = fc;
    } else cc = !1;
    J0 = cc && (!document.documentMode || 9 < document.documentMode);
  }
  function F0() {
    Yr && (Yr.detachEvent("onpropertychange", W0), Vr = Yr = null);
  }
  function W0(e) {
    if (e.propertyName === "value" && us(Vr)) {
      var t = [];
      K0(
        t,
        Vr,
        e,
        $l(e)
      ), Fl(O1, t);
    }
  }
  function R1(e, t, n) {
    e === "focusin" ? (F0(), Yr = t, Vr = n, Yr.attachEvent("onpropertychange", W0)) : e === "focusout" && F0();
  }
  function j1(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return us(Vr);
  }
  function M1(e, t) {
    if (e === "click") return us(t);
  }
  function D1(e, t) {
    if (e === "input" || e === "change")
      return us(t);
  }
  function k1(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Mn = typeof Object.is == "function" ? Object.is : k1;
  function Gr(e, t) {
    if (Mn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var i = n[a];
      if (!Da.call(t, i) || !Mn(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  function dc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function P0(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ep(e, t) {
    var n = P0(e);
    e = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (a = e + n.textContent.length, e <= t && a >= t)
          return { node: n, offset: t - e };
        e = a;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = P0(n);
    }
  }
  function tp(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? tp(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function np(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = dc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = dc(e.document);
    }
    return t;
  }
  function pc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var U1 = en && "documentMode" in document && 11 >= document.documentMode, Li = null, hc = null, Xr = null, gc = !1;
  function ap(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    gc || Li == null || Li !== dc(a) || (a = Li, "selectionStart" in a && pc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Xr && Gr(Xr, a) || (Xr = a, a = uu(hc, "onSelect"), 0 < a.length && (t = new os(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = Li)));
  }
  function Pl(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var qi = {
    animationend: Pl("Animation", "AnimationEnd"),
    animationiteration: Pl("Animation", "AnimationIteration"),
    animationstart: Pl("Animation", "AnimationStart"),
    transitionrun: Pl("Transition", "TransitionRun"),
    transitionstart: Pl("Transition", "TransitionStart"),
    transitioncancel: Pl("Transition", "TransitionCancel"),
    transitionend: Pl("Transition", "TransitionEnd")
  }, mc = {}, lp = {};
  en && (lp = document.createElement("div").style, "AnimationEvent" in window || (delete qi.animationend.animation, delete qi.animationiteration.animation, delete qi.animationstart.animation), "TransitionEvent" in window || delete qi.transitionend.transition);
  function ei(e) {
    if (mc[e]) return mc[e];
    if (!qi[e]) return e;
    var t = qi[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in lp)
        return mc[e] = t[n];
    return e;
  }
  var ip = ei("animationend"), rp = ei("animationiteration"), op = ei("animationstart"), H1 = ei("transitionrun"), B1 = ei("transitionstart"), L1 = ei("transitioncancel"), sp = ei("transitionend"), up = /* @__PURE__ */ new Map(), vc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  vc.push("scrollEnd");
  function oa(e, t) {
    up.set(e, t), He(t, [e]);
  }
  var q1 = 0;
  function qa(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = fa.identifierPrefix;
    var n = q1++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function cp(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = rr;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = e[n[a]];
        if (i != null) {
          if (i === "none") return "none";
          t = t == null ? i : t + (" " + i);
        }
      }
    return t ?? e.default;
  }
  function Ya(e, t) {
    return e = cp(e), t = cp(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var cs = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Qn = [], Yi = 0, yc = 0;
  function fs() {
    for (var e = Yi, t = yc = Yi = 0; t < e; ) {
      var n = Qn[t];
      Qn[t++] = null;
      var a = Qn[t];
      Qn[t++] = null;
      var i = Qn[t];
      Qn[t++] = null;
      var o = Qn[t];
      if (Qn[t++] = null, a !== null && i !== null) {
        var f = a.pending;
        f === null ? i.next = i : (i.next = f.next, f.next = i), a.pending = i;
      }
      o !== 0 && fp(n, i, o);
    }
  }
  function ds(e, t, n, a) {
    Qn[Yi++] = e, Qn[Yi++] = t, Qn[Yi++] = n, Qn[Yi++] = a, yc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function bc(e, t, n, a) {
    return ds(e, t, n, a), ps(e);
  }
  function ti(e, t) {
    return ds(e, null, null, t), ps(e);
  }
  function fp(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var i = !1, o = e.return; o !== null; )
      o.childLanes |= n, a = o.alternate, a !== null && (a.childLanes |= n), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (i = !0)), e = o, o = o.return;
    return e.tag === 3 ? (o = e.stateNode, i && t !== null && (i = 31 - Xt(n), e = o.hiddenUpdates, a = e[i], a === null ? e[i] = [t] : a.push(t), t.lane = n | 536870912), o) : null;
  }
  function ps(e) {
    if (50 < po)
      throw po = 0, nu = null, Error(u(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Vi = {};
  function Y1(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Sn(e, t, n, a) {
    return new Y1(e, t, n, a);
  }
  function xc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Va(e, t) {
    var n = e.alternate;
    return n === null ? (n = Sn(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function dp(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function hs(e, t, n, a, i, o) {
    var f = 0;
    if (a = e, typeof a == "function") xc(a) && (f = 1);
    else if (typeof a == "string")
      f = gx(
        e,
        n,
        Se.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Ge:
          return e = Sn(31, n, t, i), e.elementType = Ge, e.lanes = o, e;
        case V:
          return ni(n.children, i, o, t);
        case ee:
          f = 8, i |= 24;
          break;
        case ue:
          return e = Sn(12, n, t, i | 2), e.elementType = ue, e.lanes = o, e;
        case ne:
          return e = Sn(13, n, t, i), e.elementType = ne, e.lanes = o, e;
        case re:
          return e = Sn(19, n, t, i), e.elementType = re, e.lanes = o, e;
        case Je:
        case _:
          return e = i | 32, e = Sn(30, n, t, e), e.elementType = _, e.lanes = o, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case de:
                f = 10;
                break e;
              case oe:
                f = 9;
                break e;
              case J:
                f = 11;
                break e;
              case we:
                f = 14;
                break e;
              case se:
                f = 16, a = null;
                break e;
            }
          f = 29, n = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Sn(f, n, t, i), t.elementType = e, t.type = a, t.lanes = o, t;
  }
  function ni(e, t, n, a) {
    return e = Sn(7, e, a, t), e.lanes = n, e;
  }
  function wc(e, t, n) {
    return e = Sn(6, e, null, t), e.lanes = n, e;
  }
  function pp(e) {
    var t = Sn(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Sc(e, t, n) {
    return t = Sn(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = n, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var hp = /* @__PURE__ */ new WeakMap();
  function Zn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = hp.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: ea(t)
      }, hp.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: ea(t)
    };
  }
  var Gi = [], Xi = 0, gs = null, Qr = 0, Kn = [], In = 0, gl = null, ba = 1, xa = "";
  function Ga(e, t) {
    Gi[Xi++] = Qr, Gi[Xi++] = gs, gs = e, Qr = t;
  }
  function gp(e, t, n) {
    Kn[In++] = ba, Kn[In++] = xa, Kn[In++] = gl, gl = e;
    var a = ba;
    e = xa;
    var i = 32 - Xt(a) - 1;
    a &= ~(1 << i), n += 1;
    var o = 32 - Xt(t) + i;
    if (30 < o) {
      var f = i - i % 5;
      o = (a & (1 << f) - 1).toString(32), a >>= f, i -= f, ba = 1 << 32 - Xt(t) + i | n << i | a, xa = o + e;
    } else
      ba = 1 << o | n << i | a, xa = e;
  }
  function ms(e) {
    e.return !== null && (Ga(e, 1), gp(e, 1, 0));
  }
  function Tc(e) {
    for (; e === gs; )
      gs = Gi[--Xi], Gi[Xi] = null, Qr = Gi[--Xi], Gi[Xi] = null;
    for (; e === gl; )
      gl = Kn[--In], Kn[In] = null, xa = Kn[--In], Kn[In] = null, ba = Kn[--In], Kn[In] = null;
  }
  function mp(e, t) {
    Kn[In++] = ba, Kn[In++] = xa, Kn[In++] = gl, ba = t.id, xa = t.overflow, gl = e;
  }
  var Zt = null, gt = null, Be = !1, ml = null, Jn = !1, Ec = Error(u(519));
  function vl(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Zr(Zn(t, e)), Ec;
  }
  function vp(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[_t] = e, t[Wt] = a, n) {
      case "dialog":
        Ve("cancel", t), Ve("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ve("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < go.length; n++)
          Ve(go[n], t);
        break;
      case "source":
        Ve("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ve("error", t), Ve("load", t);
        break;
      case "details":
        Ve("toggle", t);
        break;
      case "input":
        Ve("invalid", t), fl(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        Ve("invalid", t);
        break;
      case "textarea":
        Ve("invalid", t), On(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || Bg(t.textContent, n) ? (a.popover != null && (Ve("beforetoggle", t), Ve("toggle", t)), a.onScroll != null && Ve("scroll", t), a.onScrollEnd != null && Ve("scrollend", t), a.onClick != null && (t.onclick = hn), t = !0) : t = !1, t || vl(e, !0);
  }
  function vs(e) {
    for (Zt = e.return; Zt; )
      switch (Zt.tag) {
        case 5:
        case 31:
        case 13:
          Jn = !1;
          return;
        case 27:
        case 3:
          Jn = !0;
          return;
        default:
          Zt = Zt.return;
      }
  }
  function Qi(e) {
    if (e !== Zt) return !1;
    if (!Be) return vs(e), Be = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || td(e.type, e.memoizedProps)), n = !n), n && gt && vl(e), vs(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      gt = am(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      gt = am(e);
    } else
      t === 27 ? (t = gt, Ml(e.type) ? (e = cd, cd = null, gt = e) : gt = t) : gt = Zt ? Fn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ai() {
    gt = Zt = null, Be = !1;
  }
  function _c() {
    var e = ml;
    return e !== null && (_n === null ? _n = e : _n.push.apply(
      _n,
      e
    ), ml = null), e;
  }
  function Zr(e) {
    ml === null ? ml = [e] : ml.push(e);
  }
  var zc = Qe(null), li = null, Xa = null;
  function yl(e, t, n) {
    je(zc, t._currentValue), t._currentValue = n;
  }
  function Qa(e) {
    e._currentValue = zc.current, qe(zc);
  }
  function ys(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Cc(e, t, n, a) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var o = i.dependencies;
      if (o !== null) {
        var f = i.child;
        o = o.firstContext;
        e: for (; o !== null; ) {
          var h = o;
          o = i;
          for (var S = 0; S < t.length; S++)
            if (h.context === t[S]) {
              o.lanes |= n, h = o.alternate, h !== null && (h.lanes |= n), ys(
                o.return,
                n,
                e
              ), a || (f = null);
              break e;
            }
          o = h.next;
        }
      } else if (i.tag === 18) {
        if (f = i.return, f === null) throw Error(u(341));
        f.lanes |= n, o = f.alternate, o !== null && (o.lanes |= n), ys(f, n, e), f = null;
      } else
        i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, f = i.alternate, f !== null && (f.lanes |= n), ys(
          i.return,
          n,
          e
        ), f = i.child, f = f !== null ? f.sibling : null) : f = i.child;
      if (f !== null) f.return = i;
      else
        for (f = i; f !== null; ) {
          if (f === e) {
            f = null;
            break;
          }
          if (i = f.sibling, i !== null) {
            i.return = f.return, f = i;
            break;
          }
          f = f.return;
        }
      i = f;
    }
  }
  function ii(e, t, n, a) {
    e = null;
    for (var i = t, o = !1; i !== null; ) {
      if (!o) {
        if ((i.flags & 524288) !== 0) o = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var f = i.alternate;
        if (f === null) throw Error(u(387));
        if (f = f.memoizedProps, f !== null) {
          var h = i.type;
          Mn(i.pendingProps.value, f.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (i === ft.current) {
        if (f = i.alternate, f === null) throw Error(u(387));
        f.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(mr) : e = [mr]);
      }
      i = i.return;
    }
    return e !== null && Cc(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function bs(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Mn(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function ri(e) {
    li = e, Xa = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function tn(e) {
    return yp(li, e);
  }
  function xs(e, t) {
    return li === null && ri(e), yp(e, t);
  }
  function yp(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Xa === null) {
      if (e === null) throw Error(u(308));
      Xa = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Xa = Xa.next = t;
    return n;
  }
  var V1 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, G1 = l.unstable_scheduleCallback, X1 = l.unstable_NormalPriority, Bt = {
    $$typeof: de,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Nc() {
    return {
      controller: new V1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Kr(e) {
    e.refCount--, e.refCount === 0 && G1(X1, function() {
      e.controller.abort();
    });
  }
  function bp(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var Ir = null;
  function Q1(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Jr = null, Ac = 0, oi = 0, Zi = null;
  function Z1(e, t) {
    if (Jr === null) {
      var n = Jr = [];
      Ac = 0, oi = Zf(), Zi = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Ac++, t.then(xp, xp), t;
  }
  function xp() {
    if (--Ac === 0 && (Ir = null, Jr !== null)) {
      Zi !== null && (Zi.status = "fulfilled");
      var e = Jr;
      Jr = null, oi = 0, Zi = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function K1(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        n.push(i);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var i = 0; i < n.length; i++) (0, n[i])(t);
      },
      function(i) {
        for (a.status = "rejected", a.reason = i, i = 0; i < n.length; i++)
          (0, n[i])(void 0);
      }
    ), a;
  }
  var wp = le.S;
  le.S = function(e, t) {
    if (pg = Ft(), typeof t == "object" && t !== null && typeof t.then == "function" && Z1(e, t), Ir !== null)
      for (var n = cr; n !== null; )
        bp(n, Ir), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = cr; a !== null; )
        bp(a, n), a = a.next;
      if (oi !== 0) {
        a = Ir, a === null && (a = Ir = []);
        for (var i = 0; i < n.length; i++) {
          var o = n[i];
          a.indexOf(o) === -1 && a.push(o);
        }
      }
    }
    wp !== null && wp(e, t);
  };
  var si = Qe(null);
  function Oc() {
    var e = si.current;
    return e !== null ? e : ht.pooledCache;
  }
  function ws(e, t) {
    t === null ? je(si, si.current) : je(si, t.pool);
  }
  function Sp() {
    var e = Oc();
    return e === null ? null : { parent: Bt._currentValue, pool: e };
  }
  var Ki = Error(u(460)), Rc = Error(u(474)), Ss = Error(u(542)), Ts = { then: function() {
  } };
  function Tp(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Ep(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(hn, hn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, zp(e), e === void 0 && !("reason" in t) ? Error(u(600)) : e;
      default:
        if (typeof t.status == "string") t.then(hn, hn);
        else {
          if (e = ht, e !== null && 100 < e.shellSuspendCounter)
            throw Error(u(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var i = t;
                i.status = "fulfilled", i.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var i = t;
                i.status = "rejected", i.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, zp(e), e;
        }
        throw ci = t, Ki;
    }
  }
  function ui(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (ci = n, Ki) : n;
    }
  }
  var ci = null;
  function _p() {
    if (ci === null) throw Error(u(459));
    var e = ci;
    return ci = null, e;
  }
  function zp(e) {
    if (e === Ki || e === Ss)
      throw Error(u(483));
  }
  var Ii = null, $r = 0;
  function Es(e) {
    var t = $r;
    return $r += 1, Ii === null && (Ii = []), Ep(Ii, e, t);
  }
  function bl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function _s(e, t) {
    throw t.$$typeof === X ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Cp(e) {
    function t(D, C) {
      if (e) {
        var H = D.deletions;
        H === null ? (D.deletions = [C], D.flags |= 16) : H.push(C);
      }
    }
    function n(D, C) {
      if (!e) return null;
      for (; C !== null; )
        t(D, C), C = C.sibling;
      return null;
    }
    function a(D) {
      for (var C = /* @__PURE__ */ new Map(); D !== null; )
        D.key === null ? C.set(D.index, D) : C.set(D.key, D), D = D.sibling;
      return C;
    }
    function i(D, C) {
      return D = Va(D, C), D.index = 0, D.sibling = null, D;
    }
    function o(D, C, H) {
      return D.index = H, e ? (H = D.alternate, H !== null ? (H = H.index, H < C ? (D.flags |= 2, C) : H) : (D.flags |= 134217730, C)) : (D.flags |= 1048576, C);
    }
    function f(D) {
      return e && D.alternate === null && (D.flags |= 134217730), D;
    }
    function h(D, C, H, Q) {
      return C === null || C.tag !== 6 ? (C = wc(H, D.mode, Q), C.return = D, C) : (C = i(C, H), C.return = D, C);
    }
    function S(D, C, H, Q) {
      var he = H.type;
      return he === V ? (D = q(
        D,
        C,
        H.props.children,
        Q,
        H.key
      ), bl(D, H), D) : C !== null && (C.elementType === he || typeof he == "object" && he !== null && he.$$typeof === se && ui(he) === C.type) ? (C = i(C, H.props), bl(C, H), C.return = D, C) : (C = hs(
        H.type,
        H.key,
        H.props,
        null,
        D.mode,
        Q
      ), bl(C, H), C.return = D, C);
    }
    function k(D, C, H, Q) {
      return C === null || C.tag !== 4 || C.stateNode.containerInfo !== H.containerInfo || C.stateNode.implementation !== H.implementation ? (C = Sc(H, D.mode, Q), C.return = D, C) : (C = i(C, H.children || []), C.return = D, C);
    }
    function q(D, C, H, Q, he) {
      return C === null || C.tag !== 7 ? (C = ni(
        H,
        D.mode,
        Q,
        he
      ), C.return = D, C) : (C = i(C, H), C.return = D, C);
    }
    function Z(D, C, H) {
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return C = wc(
          "" + C,
          D.mode,
          H
        ), C.return = D, C;
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case W:
            return H = hs(
              C.type,
              C.key,
              C.props,
              null,
              D.mode,
              H
            ), bl(H, C), H.return = D, H;
          case P:
            return C = Sc(
              C,
              D.mode,
              H
            ), C.return = D, C;
          case se:
            return C = ui(C), Z(D, C, H);
        }
        if (ye(C) || ce(C))
          return C = ni(
            C,
            D.mode,
            H,
            null
          ), C.return = D, C;
        if (typeof C.then == "function")
          return Z(D, Es(C), H);
        if (C.$$typeof === de)
          return Z(
            D,
            xs(D, C),
            H
          );
        _s(D, C);
      }
      return null;
    }
    function j(D, C, H, Q) {
      var he = C !== null ? C.key : null;
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return he !== null ? null : h(D, C, "" + H, Q);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case W:
            return H.key === he ? S(D, C, H, Q) : null;
          case P:
            return H.key === he ? k(D, C, H, Q) : null;
          case se:
            return H = ui(H), j(D, C, H, Q);
        }
        if (ye(H) || ce(H))
          return he !== null ? null : q(D, C, H, Q, null);
        if (typeof H.then == "function")
          return j(
            D,
            C,
            Es(H),
            Q
          );
        if (H.$$typeof === de)
          return j(
            D,
            C,
            xs(D, H),
            Q
          );
        _s(D, H);
      }
      return null;
    }
    function B(D, C, H, Q, he) {
      if (typeof Q == "string" && Q !== "" || typeof Q == "number" || typeof Q == "bigint")
        return D = D.get(H) || null, h(C, D, "" + Q, he);
      if (typeof Q == "object" && Q !== null) {
        switch (Q.$$typeof) {
          case W:
            return D = D.get(
              Q.key === null ? H : Q.key
            ) || null, S(C, D, Q, he);
          case P:
            return D = D.get(
              Q.key === null ? H : Q.key
            ) || null, k(C, D, Q, he);
          case se:
            return Q = ui(Q), B(
              D,
              C,
              H,
              Q,
              he
            );
        }
        if (ye(Q) || ce(Q))
          return D = D.get(H) || null, q(C, D, Q, he, null);
        if (typeof Q.then == "function")
          return B(
            D,
            C,
            H,
            Es(Q),
            he
          );
        if (Q.$$typeof === de)
          return B(
            D,
            C,
            H,
            xs(C, Q),
            he
          );
        _s(C, Q);
      }
      return null;
    }
    function ie(D, C, H, Q) {
      for (var he = null, Ke = null, xe = C, ze = C = 0, Yt = null; xe !== null && ze < H.length; ze++) {
        xe.index > ze ? (Yt = xe, xe = null) : Yt = xe.sibling;
        var Fe = j(
          D,
          xe,
          H[ze],
          Q
        );
        if (Fe === null) {
          xe === null && (xe = Yt);
          break;
        }
        e && xe && Fe.alternate === null && t(D, xe), C = o(Fe, C, ze), Ke === null ? he = Fe : Ke.sibling = Fe, Ke = Fe, xe = Yt;
      }
      if (ze === H.length)
        return n(D, xe), Be && Ga(D, ze), he;
      if (xe === null) {
        for (; ze < H.length; ze++)
          xe = Z(D, H[ze], Q), xe !== null && (C = o(
            xe,
            C,
            ze
          ), Ke === null ? he = xe : Ke.sibling = xe, Ke = xe);
        return Be && Ga(D, ze), he;
      }
      for (xe = a(xe); ze < H.length; ze++)
        Yt = B(
          xe,
          D,
          ze,
          H[ze],
          Q
        ), Yt !== null && (e && (Fe = Yt.alternate, Fe !== null && xe.delete(Fe.key === null ? ze : Fe.key)), C = o(
          Yt,
          C,
          ze
        ), Ke === null ? he = Yt : Ke.sibling = Yt, Ke = Yt);
      return e && xe.forEach(function(Bl) {
        return t(D, Bl);
      }), Be && Ga(D, ze), he;
    }
    function ve(D, C, H, Q) {
      if (H == null) throw Error(u(151));
      for (var he = null, Ke = null, xe = C, ze = C = 0, Yt = null, Fe = H.next(); xe !== null && !Fe.done; ze++, Fe = H.next()) {
        xe.index > ze ? (Yt = xe, xe = null) : Yt = xe.sibling;
        var Bl = j(D, xe, Fe.value, Q);
        if (Bl === null) {
          xe === null && (xe = Yt);
          break;
        }
        e && xe && Bl.alternate === null && t(D, xe), C = o(Bl, C, ze), Ke === null ? he = Bl : Ke.sibling = Bl, Ke = Bl, xe = Yt;
      }
      if (Fe.done)
        return n(D, xe), Be && Ga(D, ze), he;
      if (xe === null) {
        for (; !Fe.done; ze++, Fe = H.next())
          Fe = Z(D, Fe.value, Q), Fe !== null && (C = o(Fe, C, ze), Ke === null ? he = Fe : Ke.sibling = Fe, Ke = Fe);
        return Be && Ga(D, ze), he;
      }
      for (xe = a(xe); !Fe.done; ze++, Fe = H.next())
        Fe = B(xe, D, ze, Fe.value, Q), Fe !== null && (e && (Yt = Fe.alternate, Yt !== null && xe.delete(
          Yt.key === null ? ze : Yt.key
        )), C = o(Fe, C, ze), Ke === null ? he = Fe : Ke.sibling = Fe, Ke = Fe);
      return e && xe.forEach(function(Cx) {
        return t(D, Cx);
      }), Be && Ga(D, ze), he;
    }
    function ke(D, C, H, Q) {
      if (typeof H == "object" && H !== null && H.type === V && H.key === null && H.props.ref === void 0 && (H = H.props.children), typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case W:
            e: {
              for (var he = H.key; C !== null; ) {
                if (C.key === he) {
                  if (he = H.type, he === V) {
                    if (C.tag === 7) {
                      n(
                        D,
                        C.sibling
                      ), Q = i(
                        C,
                        H.props.children
                      ), bl(Q, H), Q.return = D, D = Q;
                      break e;
                    }
                  } else if (C.elementType === he || typeof he == "object" && he !== null && he.$$typeof === se && ui(he) === C.type) {
                    n(
                      D,
                      C.sibling
                    ), Q = i(C, H.props), bl(Q, H), Q.return = D, D = Q;
                    break e;
                  }
                  n(D, C);
                  break;
                } else t(D, C);
                C = C.sibling;
              }
              H.type === V ? (Q = ni(
                H.props.children,
                D.mode,
                Q,
                H.key
              ), bl(Q, H), Q.return = D, D = Q) : (Q = hs(
                H.type,
                H.key,
                H.props,
                null,
                D.mode,
                Q
              ), bl(Q, H), Q.return = D, D = Q);
            }
            return f(D);
          case P:
            e: {
              for (he = H.key; C !== null; ) {
                if (C.key === he)
                  if (C.tag === 4 && C.stateNode.containerInfo === H.containerInfo && C.stateNode.implementation === H.implementation) {
                    n(
                      D,
                      C.sibling
                    ), Q = i(C, H.children || []), Q.return = D, D = Q;
                    break e;
                  } else {
                    n(D, C);
                    break;
                  }
                else t(D, C);
                C = C.sibling;
              }
              Q = Sc(H, D.mode, Q), Q.return = D, D = Q;
            }
            return f(D);
          case se:
            return H = ui(H), ke(
              D,
              C,
              H,
              Q
            );
        }
        if (ye(H))
          return ie(
            D,
            C,
            H,
            Q
          );
        if (ce(H)) {
          if (he = ce(H), typeof he != "function") throw Error(u(150));
          return H = he.call(H), ve(
            D,
            C,
            H,
            Q
          );
        }
        if (typeof H.then == "function")
          return ke(
            D,
            C,
            Es(H),
            Q
          );
        if (H.$$typeof === de)
          return ke(
            D,
            C,
            xs(D, H),
            Q
          );
        _s(D, H);
      }
      return typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint" ? (H = "" + H, C !== null && C.tag === 6 ? (n(D, C.sibling), Q = i(C, H), Q.return = D, D = Q) : (n(D, C), Q = wc(H, D.mode, Q), Q.return = D, D = Q), f(D)) : n(D, C);
    }
    return function(D, C, H, Q) {
      try {
        $r = 0;
        var he = ke(
          D,
          C,
          H,
          Q
        );
        return Ii = null, he;
      } catch (xe) {
        if (xe === Ki || xe === Ss) throw xe;
        var Ke = Sn(29, xe, null, D.mode);
        return Ke.lanes = Q, Ke.return = D, Ke;
      }
    };
  }
  var fi = Cp(!0), Np = Cp(!1), xl = !1;
  function jc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Mc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function wl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Sl(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (et & 2) !== 0) {
      var i = a.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), a.pending = t, t = ps(e), fp(e, null, n), t;
    }
    return ds(e, a, t, n), ps(e);
  }
  function Fr(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Ai(e, n);
    }
  }
  function Dc(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var i = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          o === null ? i = o = f : o = o.next = f, n = n.next;
        } while (n !== null);
        o === null ? i = o = t : o = o.next = t;
      } else i = o = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: o,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var kc = !1;
  function Wr() {
    if (kc) {
      var e = Zi;
      if (e !== null) throw e;
    }
  }
  function Pr(e, t, n, a) {
    kc = !1;
    var i = e.updateQueue;
    xl = !1;
    var o = i.firstBaseUpdate, f = i.lastBaseUpdate, h = i.shared.pending;
    if (h !== null) {
      i.shared.pending = null;
      var S = h, k = S.next;
      S.next = null, f === null ? o = k : f.next = k, f = S;
      var q = e.alternate;
      q !== null && (q = q.updateQueue, h = q.lastBaseUpdate, h !== f && (h === null ? q.firstBaseUpdate = k : h.next = k, q.lastBaseUpdate = S));
    }
    if (o !== null) {
      var Z = i.baseState;
      f = 0, q = k = S = null, h = o;
      do {
        var j = h.lane & -536870913, B = j !== h.lane;
        if (B ? (Ze & j) === j : (a & j) === j) {
          j !== 0 && j === oi && (kc = !0), q !== null && (q = q.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var ie = e, ve = h;
            j = t;
            var ke = n;
            switch (ve.tag) {
              case 1:
                if (ie = ve.payload, typeof ie == "function") {
                  Z = ie.call(ke, Z, j);
                  break e;
                }
                Z = ie;
                break e;
              case 3:
                ie.flags = ie.flags & -65537 | 128;
              case 0:
                if (ie = ve.payload, j = typeof ie == "function" ? ie.call(ke, Z, j) : ie, j == null) break e;
                Z = G({}, Z, j);
                break e;
              case 2:
                xl = !0;
            }
          }
          j = h.callback, j !== null && (e.flags |= 64, B && (e.flags |= 8192), B = i.callbacks, B === null ? i.callbacks = [j] : B.push(j));
        } else
          B = {
            lane: j,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, q === null ? (k = q = B, S = Z) : q = q.next = B, f |= j;
        if (h = h.next, h === null) {
          if (h = i.shared.pending, h === null)
            break;
          B = h, h = B.next, B.next = null, i.lastBaseUpdate = B, i.shared.pending = null;
        }
      } while (!0);
      q === null && (S = Z), i.baseState = S, i.firstBaseUpdate = k, i.lastBaseUpdate = q, o === null && (i.shared.lanes = 0), Al |= f, e.lanes = f, e.memoizedState = Z;
    }
  }
  function Ap(e, t) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(t);
  }
  function Op(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Ap(n[e], t);
  }
  var Tl = Qe(null), zs = Qe(0);
  function Rp(e, t) {
    e = $a, je(zs, e), je(Tl, t), $a = e | t.baseLanes;
  }
  function Uc() {
    je(zs, $a), je(Tl, Tl.current);
  }
  function Hc() {
    $a = zs.current, qe(Tl), qe(zs);
  }
  var nn = Qe(null), dn = null;
  function El(e) {
    var t = e.alternate;
    je(an, an.current & 1), je(nn, e), dn === null && (t === null || Tl.current !== null || t.memoizedState !== null) && (dn = e);
  }
  function Bc(e) {
    je(an, an.current), je(nn, e), dn === null && (dn = e);
  }
  function jp(e) {
    e.tag === 22 ? (je(an, an.current), je(nn, e), dn === null && (dn = e)) : _l();
  }
  function _l() {
    je(an, an.current), je(nn, nn.current);
  }
  function Dn(e) {
    qe(nn), dn === e && (dn = null), qe(an);
  }
  var an = Qe(0);
  function eo(e, t) {
    je(nn, nn.current), je(an, t);
  }
  function Lc(e) {
    qe(an), qe(nn), dn === e && (dn = null);
  }
  function Cs(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || sd(n) || ud(n)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Za = 0, De = null, pt = null, Lt = null, Ns = !1, Ji = !1, di = !1, As = 0, to = 0, $i = null, I1 = 0;
  function At() {
    throw Error(u(321));
  }
  function qc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Mn(e[n], t[n])) return !1;
    return !0;
  }
  function Yc(e, t, n, a, i, o) {
    return Za = o, De = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, le.H = e === null || e.memoizedState === null ? gh : mh, di = !1, o = n(a, i), di = !1, Ji && (o = Dp(
      t,
      n,
      a,
      i
    )), Mp(e), o;
  }
  function Mp(e) {
    le.H = Us;
    var t = pt !== null && pt.next !== null;
    if (Za = 0, Lt = pt = De = null, Ns = !1, to = 0, $i = null, t) throw Error(u(300));
    e === null || qt || (e = e.dependencies, e !== null && bs(e) && (qt = !0));
  }
  function Dp(e, t, n, a) {
    De = e;
    var i = 0;
    do {
      if (Ji && ($i = null), to = 0, Ji = !1, 25 <= i) throw Error(u(301));
      if (i += 1, Lt = pt = null, e.updateQueue != null) {
        var o = e.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      le.H = nb, o = t(n, a);
    } while (Ji);
    return o;
  }
  function J1() {
    var e = le.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? no(t) : t, e = e.useState()[0], (pt !== null ? pt.memoizedState : null) !== e && (De.flags |= 1024), t;
  }
  function Vc() {
    var e = As !== 0;
    return As = 0, e;
  }
  function Gc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Xc(e) {
    if (Ns) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Ns = !1;
    }
    Za = 0, Lt = pt = De = null, Ji = !1, to = As = 0, $i = null;
  }
  function mn() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Lt === null ? De.memoizedState = Lt = e : Lt = Lt.next = e, Lt;
  }
  function Mt() {
    if (pt === null) {
      var e = De.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = pt.next;
    var t = Lt === null ? De.memoizedState : Lt.next;
    if (t !== null)
      Lt = t, pt = e;
    else {
      if (e === null)
        throw De.alternate === null ? Error(u(467)) : Error(u(310));
      pt = e, e = {
        memoizedState: pt.memoizedState,
        baseState: pt.baseState,
        baseQueue: pt.baseQueue,
        queue: pt.queue,
        next: null
      }, Lt === null ? De.memoizedState = Lt = e : Lt = Lt.next = e;
    }
    return Lt;
  }
  function Os() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function no(e) {
    var t = to;
    return to += 1, $i === null && ($i = []), e = Ep($i, e, t), t = De, (Lt === null ? t.memoizedState : Lt.next) === null && (t = t.alternate, le.H = t === null || t.memoizedState === null ? gh : mh), e;
  }
  function Rs(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return no(e);
      if (e.$$typeof === Y) return;
      if (e.$$typeof === de) return tn(e);
    }
    throw Error(u(438, String(e)));
  }
  function Qc(e) {
    var t = null, n = De.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = De.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Os(), De.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = ut;
    return t.index++, n;
  }
  function Ka(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function js(e) {
    var t = Mt();
    return Zc(t, pt, e);
  }
  function Zc(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = n;
    var i = e.baseQueue, o = a.pending;
    if (o !== null) {
      if (i !== null) {
        var f = i.next;
        i.next = o.next, o.next = f;
      }
      t.baseQueue = i = o, a.pending = null;
    }
    if (o = e.baseState, i === null) e.memoizedState = o;
    else {
      t = i.next;
      var h = f = null, S = null, k = t, q = !1;
      do {
        var Z = k.lane & -536870913;
        if (Z !== k.lane ? (Ze & Z) === Z : (Za & Z) === Z) {
          var j = k.revertLane;
          if (j === 0)
            S !== null && (S = S.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: k.action,
              hasEagerState: k.hasEagerState,
              eagerState: k.eagerState,
              next: null
            }), Z === oi && (q = !0);
          else if ((Za & j) === j) {
            k = k.next, j === oi && (q = !0);
            continue;
          } else
            Z = {
              lane: 0,
              revertLane: k.revertLane,
              gesture: null,
              action: k.action,
              hasEagerState: k.hasEagerState,
              eagerState: k.eagerState,
              next: null
            }, S === null ? (h = S = Z, f = o) : S = S.next = Z, De.lanes |= j, Al |= j;
          Z = k.action, di && n(o, Z), o = k.hasEagerState ? k.eagerState : n(o, Z);
        } else
          j = {
            lane: Z,
            revertLane: k.revertLane,
            gesture: k.gesture,
            action: k.action,
            hasEagerState: k.hasEagerState,
            eagerState: k.eagerState,
            next: null
          }, S === null ? (h = S = j, f = o) : S = S.next = j, De.lanes |= Z, Al |= Z;
        k = k.next;
      } while (k !== null && k !== t);
      if (S === null ? f = o : S.next = h, !Mn(o, e.memoizedState) && (qt = !0, q && (n = Zi, n !== null)))
        throw n;
      e.memoizedState = o, e.baseState = f, e.baseQueue = S, a.lastRenderedState = o;
    }
    return i === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Kc(e) {
    var t = Mt(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, i = n.pending, o = t.memoizedState;
    if (i !== null) {
      n.pending = null;
      var f = i = i.next;
      do
        o = e(o, f.action), f = f.next;
      while (f !== i);
      Mn(o, t.memoizedState) || (qt = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, a];
  }
  function kp(e, t, n) {
    var a = De, i = Mt(), o = Be;
    if (o) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else n = t();
    var f = !Mn(
      (pt || i).memoizedState,
      n
    );
    if (f && (i.memoizedState = n, qt = !0), i = i.queue, $c(Bp.bind(null, a, i, e), [
      e
    ]), e = i.getSnapshot !== t || f || Lt !== null && (Lt.memoizedState.tag & 1) !== 0, Fi(
      e ? 9 : 8,
      { destroy: void 0 },
      Hp.bind(null, a, i, n, t),
      null
    ), e) {
      if (a.flags |= 2048, ht === null) throw Error(u(349));
      o || (Za & 127) !== 0 || Up(a, t, n);
    }
    return n;
  }
  function Up(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = De.updateQueue, t === null ? (t = Os(), De.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Hp(e, t, n, a) {
    t.value = n, t.getSnapshot = a, Lp(t) && qp(e);
  }
  function Bp(e, t, n) {
    return n(function() {
      Lp(t) && qp(e);
    });
  }
  function Lp(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Mn(e, n);
    } catch {
      return !0;
    }
  }
  function qp(e) {
    var t = ti(e, 2);
    t !== null && zn(t, e, 2);
  }
  function Ic(e) {
    var t = mn();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), di) {
        kt(!0);
        try {
          n();
        } finally {
          kt(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ka,
      lastRenderedState: e
    }, t;
  }
  function Yp(e, t, n, a) {
    return e.baseState = n, Zc(
      e,
      pt,
      typeof a == "function" ? a : Ka
    );
  }
  function $1(e, t, n, a, i) {
    if (ks(e)) throw Error(u(485));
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
        then: function(f) {
          o.listeners.push(f);
        }
      };
      le.T !== null ? n(!0) : o.isTransition = !1, a(o), n = t.pending, n === null ? (o.next = t.pending = o, Vp(t, o)) : (o.next = n.next, t.pending = n.next = o);
    }
  }
  function Vp(e, t) {
    var n = t.action, a = t.payload, i = e.state;
    if (t.isTransition) {
      var o = le.T, f = {};
      f.types = o !== null ? o.types : null, le.T = f;
      try {
        var h = n(i, a), S = le.S;
        S !== null && S(f, h), Gp(e, t, h);
      } catch (k) {
        Jc(e, t, k);
      } finally {
        o !== null && f.types !== null && (o.types = f.types), le.T = o;
      }
    } else
      try {
        o = n(i, a), Gp(e, t, o);
      } catch (k) {
        Jc(e, t, k);
      }
  }
  function Gp(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Xp(e, t, a);
      },
      function(a) {
        return Jc(e, t, a);
      }
    ) : Xp(e, t, n);
  }
  function Xp(e, t, n) {
    t.status = "fulfilled", t.value = n, Qp(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Vp(e, n)));
  }
  function Jc(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, Qp(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Qp(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Zp(e, t) {
    return t;
  }
  function Kp(e, t) {
    if (Be) {
      var n = ht.formState;
      if (n !== null) {
        e: {
          var a = De;
          if (Be) {
            if (gt) {
              t: {
                for (var i = gt, o = Jn; i.nodeType !== 8; ) {
                  if (!o) {
                    i = null;
                    break t;
                  }
                  if (i = Fn(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break t;
                  }
                }
                o = i.data, i = o === "F!" || o === "F" ? i : null;
              }
              if (i) {
                gt = Fn(
                  i.nextSibling
                ), a = i.data === "F!";
                break e;
              }
            }
            vl(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return n = mn(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Zp,
      lastRenderedState: t
    }, n.queue = a, n = dh.bind(
      null,
      De,
      a
    ), a.dispatch = n, a = Ic(!1), o = tf.bind(
      null,
      De,
      !1,
      a.queue
    ), a = mn(), i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = i, n = $1.bind(
      null,
      De,
      i,
      o,
      n
    ), i.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Ip(e) {
    var t = Mt();
    return Jp(t, pt, e);
  }
  function Jp(e, t, n) {
    if (t = Zc(
      e,
      t,
      Zp
    )[0], e = js(Ka)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = no(t);
      } catch (f) {
        throw f === Ki ? Ss : f;
      }
    else a = t;
    t = Mt();
    var i = t.queue, o = i.dispatch;
    return n !== t.memoizedState && (De.flags |= 2048, Fi(
      9,
      { destroy: void 0 },
      F1.bind(null, i, n),
      null
    )), [a, o, e];
  }
  function F1(e, t) {
    e.action = t;
  }
  function $p(e) {
    var t = Mt(), n = pt;
    if (n !== null)
      return Jp(t, n, e);
    Mt(), t = t.memoizedState, n = Mt();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function Fi(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = De.updateQueue, t === null && (t = Os(), De.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Fp() {
    return Mt().memoizedState;
  }
  function Ms(e, t, n, a) {
    var i = mn();
    De.flags |= e, i.memoizedState = Fi(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function Ds(e, t, n, a) {
    var i = Mt();
    a = a === void 0 ? null : a;
    var o = i.memoizedState.inst;
    pt !== null && a !== null && qc(a, pt.memoizedState.deps) ? i.memoizedState = Fi(t, o, n, a) : (De.flags |= e, i.memoizedState = Fi(
      1 | t,
      o,
      n,
      a
    ));
  }
  function Wp(e, t) {
    Ms(8390656, 8, e, t);
  }
  function $c(e, t) {
    Ds(2048, 8, e, t);
  }
  function W1(e) {
    De.flags |= 4;
    var t = De.updateQueue;
    if (t === null)
      t = Os(), De.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Pp(e) {
    var t = Mt().memoizedState;
    return W1({ ref: t, nextImpl: e }), function() {
      if ((et & 2) !== 0) throw Error(u(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function eh(e, t) {
    return Ds(4, 2, e, t);
  }
  function th(e, t) {
    return Ds(4, 4, e, t);
  }
  function nh(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function() {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function ah(e, t, n) {
    n = n != null ? n.concat([e]) : null, Ds(4, 4, nh.bind(null, t, e), n);
  }
  function Fc() {
  }
  function lh(e, t) {
    var n = Mt();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && qc(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function ih(e, t) {
    var n = Mt();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && qc(t, a[1]))
      return a[0];
    if (a = e(), di) {
      kt(!0);
      try {
        e();
      } finally {
        kt(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function Wc(e, t, n) {
    return n === void 0 || (Za & 1073741824) !== 0 && (Ze & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = gg(), De.lanes |= e, Al |= e, n);
  }
  function rh(e, t, n, a) {
    return Mn(n, t) ? n : Tl.current !== null ? (e = Wc(e, n, a), Mn(e, t) || (qt = !0), e) : (Za & 106) === 0 || (Za & 1073741824) !== 0 && (Ze & 261930) === 0 ? (qt = !0, e.memoizedState = n) : (e = gg(), De.lanes |= e, Al |= e, t);
  }
  function oh(e, t, n, a, i) {
    var o = pe.p;
    pe.p = o !== 0 && 8 > o ? o : 8;
    var f = le.T, h = {};
    h.types = f !== null ? f.types : null, le.T = h, tf(e, !1, t, n);
    try {
      var S = i(), k = le.S;
      if (k !== null && k(h, S), S !== null && typeof S == "object" && typeof S.then == "function") {
        var q = K1(
          S,
          a
        );
        ao(
          e,
          t,
          q,
          Bn(e)
        );
      } else
        ao(
          e,
          t,
          a,
          Bn(e)
        );
    } catch (Z) {
      ao(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: Z },
        Bn()
      );
    } finally {
      pe.p = o, f !== null && h.types !== null && (f.types = h.types), le.T = f;
    }
  }
  function P1() {
  }
  function Pc(e, t, n, a) {
    if (e.tag !== 5) throw Error(u(476));
    var i = sh(e).queue;
    oh(
      e,
      i,
      t,
      ct,
      n === null ? P1 : function() {
        return uh(e), n(a);
      }
    );
  }
  function sh(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ct,
      baseState: ct,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ka,
        lastRenderedState: ct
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
        lastRenderedReducer: Ka,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function uh(e) {
    var t = sh(e);
    t.next === null && (t = e.alternate.memoizedState), ao(
      e,
      t.next.queue,
      {},
      Bn()
    );
  }
  function ef() {
    return tn(mr);
  }
  function ch() {
    return Mt().memoizedState;
  }
  function fh() {
    return Mt().memoizedState;
  }
  function eb(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Bn();
          e = wl(n);
          var a = Sl(t, e, n);
          a !== null && (zn(a, t, n), Fr(a, t, n)), t = { cache: Nc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function tb(e, t, n) {
    var a = Bn();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ks(e) ? ph(t, n) : (n = bc(e, t, n, a), n !== null && (zn(n, e, a), hh(n, t, a)));
  }
  function dh(e, t, n) {
    var a = Bn();
    ao(e, t, n, a);
  }
  function ao(e, t, n, a) {
    var i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ks(e)) ph(t, i);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null))
        try {
          var f = t.lastRenderedState, h = o(f, n);
          if (i.hasEagerState = !0, i.eagerState = h, Mn(h, f))
            return ds(e, t, i, 0), ht === null && fs(), !1;
        } catch {
        }
      if (n = bc(e, t, i, a), n !== null)
        return zn(n, e, a), hh(n, t, a), !0;
    }
    return !1;
  }
  function tf(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: Zf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ks(e)) {
      if (t) throw Error(u(479));
    } else
      t = bc(
        e,
        n,
        a,
        2
      ), t !== null && zn(t, e, 2);
  }
  function ks(e) {
    var t = e.alternate;
    return e === De || t !== null && t === De;
  }
  function ph(e, t) {
    Ji = Ns = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function hh(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Ai(e, n);
    }
  }
  var Us = {
    readContext: tn,
    use: Rs,
    useCallback: At,
    useContext: At,
    useEffect: At,
    useImperativeHandle: At,
    useLayoutEffect: At,
    useInsertionEffect: At,
    useMemo: At,
    useReducer: At,
    useRef: At,
    useState: At,
    useDebugValue: At,
    useDeferredValue: At,
    useTransition: At,
    useSyncExternalStore: At,
    useId: At,
    useHostTransitionStatus: At,
    useFormState: At,
    useActionState: At,
    useOptimistic: At,
    useMemoCache: At,
    useCacheRefresh: At,
    useEffectEvent: At
  }, gh = {
    readContext: tn,
    use: Rs,
    useCallback: function(e, t) {
      return mn().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: tn,
    useEffect: Wp,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Ms(
        4194308,
        4,
        nh.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Ms(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Ms(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = mn();
      t = t === void 0 ? null : t;
      var a = e();
      if (di) {
        kt(!0);
        try {
          e();
        } finally {
          kt(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = mn();
      if (n !== void 0) {
        var i = n(t);
        if (di) {
          kt(!0);
          try {
            n(t);
          } finally {
            kt(!1);
          }
        }
      } else i = t;
      return a.memoizedState = a.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, a.queue = e, e = e.dispatch = tb.bind(
        null,
        De,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = mn();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Ic(e);
      var t = e.queue, n = dh.bind(null, De, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: Fc,
    useDeferredValue: function(e, t) {
      var n = mn();
      return Wc(n, e, t);
    },
    useTransition: function() {
      var e = Ic(!1);
      return e = oh.bind(
        null,
        De,
        e.queue,
        !0,
        !1
      ), mn().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = De, i = mn();
      if (Be) {
        if (n === void 0)
          throw Error(u(407));
        n = n();
      } else {
        if (n = t(), ht === null)
          throw Error(u(349));
        (Ze & 127) !== 0 || Up(a, t, n);
      }
      i.memoizedState = n;
      var o = { value: n, getSnapshot: t };
      return i.queue = o, Wp(Bp.bind(null, a, o, e), [
        e
      ]), a.flags |= 2048, Fi(
        9,
        { destroy: void 0 },
        Hp.bind(
          null,
          a,
          o,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = mn(), t = ht.identifierPrefix;
      if (Be) {
        var n = xa, a = ba;
        n = (a & ~(1 << 32 - Xt(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = As++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = I1++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: ef,
    useFormState: Kp,
    useActionState: Kp,
    useOptimistic: function(e) {
      var t = mn();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = tf.bind(
        null,
        De,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: Qc,
    useCacheRefresh: function() {
      return mn().memoizedState = eb.bind(
        null,
        De
      );
    },
    useEffectEvent: function(e) {
      var t = mn(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((et & 2) !== 0)
          throw Error(u(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, mh = {
    readContext: tn,
    use: Rs,
    useCallback: lh,
    useContext: tn,
    useEffect: $c,
    useImperativeHandle: ah,
    useInsertionEffect: eh,
    useLayoutEffect: th,
    useMemo: ih,
    useReducer: js,
    useRef: Fp,
    useState: function() {
      return js(Ka);
    },
    useDebugValue: Fc,
    useDeferredValue: function(e, t) {
      var n = Mt();
      return rh(
        n,
        pt.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = js(Ka)[0], t = Mt().memoizedState;
      return [
        typeof e == "boolean" ? e : no(e),
        t
      ];
    },
    useSyncExternalStore: kp,
    useId: ch,
    useHostTransitionStatus: ef,
    useFormState: Ip,
    useActionState: Ip,
    useOptimistic: function(e, t) {
      var n = Mt();
      return Yp(n, pt, e, t);
    },
    useMemoCache: Qc,
    useCacheRefresh: fh,
    useEffectEvent: Pp
  }, nb = {
    readContext: tn,
    use: Rs,
    useCallback: lh,
    useContext: tn,
    useEffect: $c,
    useImperativeHandle: ah,
    useInsertionEffect: eh,
    useLayoutEffect: th,
    useMemo: ih,
    useReducer: Kc,
    useRef: Fp,
    useState: function() {
      return Kc(Ka);
    },
    useDebugValue: Fc,
    useDeferredValue: function(e, t) {
      var n = Mt();
      return pt === null ? Wc(n, e, t) : rh(
        n,
        pt.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Kc(Ka)[0], t = Mt().memoizedState;
      return [
        typeof e == "boolean" ? e : no(e),
        t
      ];
    },
    useSyncExternalStore: kp,
    useId: ch,
    useHostTransitionStatus: ef,
    useFormState: $p,
    useActionState: $p,
    useOptimistic: function(e, t) {
      var n = Mt();
      return pt !== null ? Yp(n, pt, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Qc,
    useCacheRefresh: fh,
    useEffectEvent: Pp
  };
  function nf(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : G({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var af = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Bn(), i = wl(a);
      i.payload = t, n != null && (i.callback = n), t = Sl(e, i, a), t !== null && (zn(t, e, a), Fr(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Bn(), i = wl(a);
      i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Sl(e, i, a), t !== null && (zn(t, e, a), Fr(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Bn(), a = wl(n);
      a.tag = 2, t != null && (a.callback = t), t = Sl(e, a, n), t !== null && (zn(t, e, n), Fr(t, e, n));
    }
  };
  function vh(e, t, n, a, i, o, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, o, f) : t.prototype && t.prototype.isPureReactComponent ? !Gr(n, a) || !Gr(i, o) : !0;
  }
  function yh(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && af.enqueueReplaceState(t, t.state, null);
  }
  function pi(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = G({}, n));
      for (var i in e)
        n[i] === void 0 && (n[i] = e[i]);
    }
    return n;
  }
  function bh(e) {
    cs(e);
  }
  function xh(e) {
    console.error(e);
  }
  function wh(e) {
    cs(e);
  }
  function Hs(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Sh(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function lf(e, t, n) {
    return n = wl(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Hs(e, t);
    }, n;
  }
  function Th(e) {
    return e = wl(e), e.tag = 3, e;
  }
  function Eh(e, t, n, a) {
    var i = n.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var o = a.value;
      e.payload = function() {
        return i(o);
      }, e.callback = function() {
        Sh(t, n, a);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      Sh(t, n, a), typeof i != "function" && (Ol === null ? Ol = /* @__PURE__ */ new Set([this]) : Ol.add(this));
      var h = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function ab(e, t, n, a, i) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && ii(
        t,
        n,
        i,
        !0
      ), n = nn.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return dn === null ? lu() : n.alternate === null && Ot === 0 && (Ot = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, a === Ts ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Gf(e, a, i)), !1;
          case 22:
            return n.flags |= 65536, a === Ts ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), Gf(e, a, i)), !1;
        }
        throw Error(u(435, n.tag));
      }
      return Gf(e, a, i), lu(), !1;
    }
    if (Be)
      return t = nn.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, a !== Ec && (e = Error(u(422), { cause: a }), Zr(Zn(e, n)))) : (a !== Ec && (t = Error(u(423), {
        cause: a
      }), Zr(
        Zn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, a = Zn(a, n), i = lf(
        e.stateNode,
        a,
        i
      ), Dc(e, i), Ot !== 4 && (Ot = 2)), !1;
    var o = Error(u(520), { cause: a });
    if (o = Zn(o, n), fo === null ? fo = [o] : fo.push(o), Ot !== 4 && (Ot = 2), t === null) return !0;
    a = Zn(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = i & -i, n.lanes |= e, e = lf(n.stateNode, a, e), Dc(n, e), !1;
        case 1:
          if (t = n.type, o = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Ol === null || !Ol.has(o))))
            return n.flags |= 65536, i &= -i, n.lanes |= i, i = Th(i), Eh(
              i,
              e,
              n,
              a
            ), Dc(n, i), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var rf = Error(u(461)), qt = !1;
  function Gt(e, t, n, a) {
    t.child = e === null ? Np(t, null, n, a) : fi(
      t,
      e.child,
      n,
      a
    );
  }
  function _h(e, t, n, a, i) {
    n = n.render;
    var o = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var h in a)
        h !== "ref" && (f[h] = a[h]);
    } else f = a;
    return ri(t), a = Yc(
      e,
      t,
      n,
      f,
      o,
      i
    ), h = Vc(), e !== null && !qt ? (Gc(e, t, i), Ia(e, t, i)) : (Be && h && ms(t), t.flags |= 1, Gt(e, t, a, i), t.child);
  }
  function zh(e, t, n, a, i) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !xc(o) && o.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = o, Ch(
        e,
        t,
        o,
        a,
        i
      )) : (e = hs(
        n.type,
        null,
        a,
        t,
        t.mode,
        i
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, !hf(e, i)) {
      var f = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Gr, n(f, a) && e.ref === t.ref)
        return Ia(e, t, i);
    }
    return t.flags |= 1, e = Va(o, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Ch(e, t, n, a, i) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Gr(o, a) && e.ref === t.ref)
        if (qt = !1, t.pendingProps = a = o, hf(e, i))
          (e.flags & 131072) !== 0 && (qt = !0);
        else
          return t.lanes = e.lanes, Ia(e, t, i);
    }
    return of(
      e,
      t,
      n,
      a,
      i
    );
  }
  function Nh(e, t, n, a) {
    var i = a.children, o = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (o = o !== null ? o.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, i = 0; a !== null; )
            i = i | a.lanes | a.childLanes, a = a.sibling;
          a = i & ~o;
        } else a = 0, t.child = null;
        return Ah(
          e,
          t,
          o,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && ws(
          t,
          o !== null ? o.cachePool : null
        ), o !== null ? Rp(t, o) : Uc(), jp(t);
      else
        return a = t.lanes = 536870912, Ah(
          e,
          t,
          o !== null ? o.baseLanes | n : n,
          n,
          a
        );
    } else
      o !== null ? (ws(t, o.cachePool), Rp(t, o), _l(), t.memoizedState = null) : (e !== null && ws(t, null), Uc(), _l());
    return Gt(e, t, i, n), t.child;
  }
  function lo(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Ah(e, t, n, a, i) {
    var o = Oc();
    return o = o === null ? null : { parent: Bt._currentValue, pool: o }, t.memoizedState = {
      baseLanes: n,
      cachePool: o
    }, e !== null && ws(t, null), Uc(), jp(t), e !== null && ii(e, t, a, !0), t.childLanes = i, null;
  }
  function Bs(e, t) {
    return t = Ls(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Oh(e, t, n) {
    return fi(t, e.child, null, n), e = Bs(t, t.pendingProps), e.flags |= 2, Dn(t), t.memoizedState = null, e;
  }
  function lb(e, t, n) {
    var a = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Be) {
        if (a.mode === "hidden")
          return e = Bs(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, lo(null, e);
        if (Bc(t), (e = gt) ? (e = nm(
          e,
          Jn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: gl !== null ? { id: ba, overflow: xa } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = pp(e), n.return = t, t.child = n, Zt = t, gt = null)) : e = null, e === null) throw vl(t);
        return t.lanes = 536870912, null;
      }
      return Bs(t, a);
    }
    var o = e.memoizedState;
    if (o !== null) {
      var f = o.dehydrated;
      if (Bc(t), i)
        if (t.flags & 256)
          t.flags &= -257, t = Oh(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(u(558));
      else if (qt || ii(e, t, n, !1), i = (n & e.childLanes) !== 0, qt || i) {
        if (Tl.current === null) {
          if (a = ht, a !== null && (f = Xl(a, n), f !== 0 && f !== o.retryLane))
            throw o.retryLane = f, ti(e, f), zn(a, e, f), rf;
          lu();
        }
        t = Oh(
          e,
          t,
          n
        );
      } else
        e = o.treeContext, gt = Fn(f.nextSibling), Zt = t, Be = !0, ml = null, Jn = !1, e !== null && mp(t, e), t = Bs(t, a), t.flags |= 134221824;
      return t;
    }
    return e = Va(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Wi(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(u(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function of(e, t, n, a, i) {
    return ri(t), n = Yc(
      e,
      t,
      n,
      a,
      void 0,
      i
    ), a = Vc(), e !== null && !qt ? (Gc(e, t, i), Ia(e, t, i)) : (Be && a && ms(t), t.flags |= 1, Gt(e, t, n, i), t.child);
  }
  function Rh(e, t, n, a, i, o) {
    return ri(t), t.updateQueue = null, n = Dp(
      t,
      a,
      n,
      i
    ), Mp(e), a = Vc(), e !== null && !qt ? (Gc(e, t, o), Ia(e, t, o)) : (Be && a && ms(t), t.flags |= 1, Gt(e, t, n, o), t.child);
  }
  function jh(e, t, n, a, i) {
    if (ri(t), t.stateNode === null) {
      var o = Vi, f = n.contextType;
      typeof f == "object" && f !== null && (o = tn(f)), o = new n(a, o), t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = af, t.stateNode = o, o._reactInternals = t, o = t.stateNode, o.props = a, o.state = t.memoizedState, o.refs = {}, jc(t), f = n.contextType, o.context = typeof f == "object" && f !== null ? tn(f) : Vi, o.state = t.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (nf(
        t,
        n,
        f,
        a
      ), o.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (f = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), f !== o.state && af.enqueueReplaceState(o, o.state, null), Pr(t, a, o, i), Wr(), o.state = t.memoizedState), typeof o.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      o = t.stateNode;
      var h = t.memoizedProps, S = pi(n, h);
      o.props = S;
      var k = o.context, q = n.contextType;
      f = Vi, typeof q == "object" && q !== null && (f = tn(q));
      var Z = n.getDerivedStateFromProps;
      q = typeof Z == "function" || typeof o.getSnapshotBeforeUpdate == "function", h = t.pendingProps !== h, q || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (h || k !== f) && yh(
        t,
        o,
        a,
        f
      ), xl = !1;
      var j = t.memoizedState;
      o.state = j, Pr(t, a, o, i), Wr(), k = t.memoizedState, h || j !== k || xl ? (typeof Z == "function" && (nf(
        t,
        n,
        Z,
        a
      ), k = t.memoizedState), (S = xl || vh(
        t,
        n,
        S,
        a,
        j,
        k,
        f
      )) ? (q || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = k), o.props = a, o.state = k, o.context = f, a = S) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      o = t.stateNode, Mc(e, t), f = t.memoizedProps, q = pi(n, f), o.props = q, Z = t.pendingProps, j = o.context, k = n.contextType, S = Vi, typeof k == "object" && k !== null && (S = tn(k)), h = n.getDerivedStateFromProps, (k = typeof h == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (f !== Z || j !== S) && yh(
        t,
        o,
        a,
        S
      ), xl = !1, j = t.memoizedState, o.state = j, Pr(t, a, o, i), Wr();
      var B = t.memoizedState;
      f !== Z || j !== B || xl || e !== null && e.dependencies !== null && bs(e.dependencies) ? (typeof h == "function" && (nf(
        t,
        n,
        h,
        a
      ), B = t.memoizedState), (q = xl || vh(
        t,
        n,
        q,
        a,
        j,
        B,
        S
      ) || e !== null && e.dependencies !== null && bs(e.dependencies)) ? (k || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(a, B, S), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
        a,
        B,
        S
      )), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || f === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = B), o.props = a, o.state = B, o.context = S, a = q) : (typeof o.componentDidUpdate != "function" || f === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return o = a, Wi(e, t), a = (t.flags & 128) !== 0, o || a ? (o = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : o.render(), t.flags |= 1, e !== null && a ? (t.child = fi(
      t,
      e.child,
      null,
      i
    ), t.child = fi(
      t,
      null,
      n,
      i
    )) : Gt(e, t, n, i), t.memoizedState = o.state, e = t.child) : e = Ia(
      e,
      t,
      i
    ), e;
  }
  function Mh(e, t, n, a) {
    return ai(), t.flags |= 256, Gt(e, t, n, a), t.child;
  }
  var sf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function uf(e) {
    return { baseLanes: e, cachePool: Sp() };
  }
  function cf(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Hn), e;
  }
  function Dh(e, t, n) {
    var a = t.pendingProps, i = !1, o = (t.flags & 128) !== 0, f;
    if ((f = o) || (f = e !== null && e.memoizedState === null ? !1 : (an.current & 2) !== 0), f && (i = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Be) {
        if (i ? El(t) : _l(), (e = gt) ? (e = nm(
          e,
          Jn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: gl !== null ? { id: ba, overflow: xa } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = pp(e), n.return = t, t.child = n, Zt = t, gt = null)) : e = null, e === null) throw vl(t);
        return ud(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return o = a.children, a = a.fallback, i ? (_l(), i = t.mode, o = Ls(
        { mode: "hidden", children: o },
        i
      ), a = ni(
        a,
        i,
        n,
        null
      ), o.return = t, a.return = t, o.sibling = a, t.child = o, a = t.child, a.memoizedState = uf(n), a.childLanes = cf(
        e,
        f,
        n
      ), t.memoizedState = sf, lo(null, a)) : (El(t), ff(t, o));
    }
    var h = e.memoizedState;
    if (h !== null) {
      var S = h.dehydrated;
      if (S !== null)
        return ib(
          e,
          t,
          o,
          f,
          a,
          S,
          h,
          n
        );
    }
    return i ? (_l(), i = a.fallback, o = t.mode, h = e.child, S = h.sibling, a = Va(h, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = h.subtreeFlags & 1206910976, S !== null ? i = Va(S, i) : (i = ni(
      i,
      o,
      n,
      null
    ), i.flags |= 2), i.return = t, a.return = t, a.sibling = i, t.child = a, lo(null, a), a = t.child, i = e.child.memoizedState, i === null ? i = uf(n) : (o = i.cachePool, o !== null ? (h = Bt._currentValue, o = o.parent !== h ? { parent: h, pool: h } : o) : o = Sp(), i = {
      baseLanes: i.baseLanes | n,
      cachePool: o
    }), a.memoizedState = i, a.childLanes = cf(
      e,
      f,
      n
    ), t.memoizedState = sf, lo(e.child, a)) : (El(t), n = e.child, e = n.sibling, n = Va(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function ff(e, t) {
    return t = Ls(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Ls(e, t) {
    return e = Sn(22, e, null, t), e.lanes = 0, e;
  }
  function qs(e, t, n) {
    return fi(t, e.child, null, n), e = ff(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function ib(e, t, n, a, i, o, f, h) {
    if (n)
      return t.flags & 256 ? (El(t), t.flags &= -257, qs(
        e,
        t,
        h
      )) : t.memoizedState !== null ? (_l(), t.child = e.child, t.flags |= 128, null) : (_l(), o = i.fallback, f = t.mode, i = Ls(
        { mode: "visible", children: i.children },
        f
      ), o = ni(
        o,
        f,
        h,
        null
      ), o.flags |= 2, i.return = t, o.return = t, i.sibling = o, t.child = i, fi(t, e.child, null, h), i = t.child, i.memoizedState = uf(h), i.childLanes = cf(
        e,
        a,
        h
      ), t.memoizedState = sf, lo(null, i));
    if (El(t), ud(o)) {
      if (a = o.nextSibling && o.nextSibling.dataset, a) var S = a.dgst;
      return a = S, a !== "" && (i = Error(u(419)), i.stack = "", i.digest = a, Zr({ value: i, source: null, stack: null })), qs(
        e,
        t,
        h
      );
    }
    if (qt || ii(e, t, h, !1), a = (h & e.childLanes) !== 0, qt || a) {
      if (Tl.current !== null)
        return qs(
          e,
          t,
          h
        );
      if (a = ht, a !== null && (i = Xl(
        a,
        h
      ), i !== 0 && i !== f.retryLane))
        throw f.retryLane = i, ti(e, i), zn(a, e, i), rf;
      return sd(o) || lu(), qs(
        e,
        t,
        h
      );
    }
    return sd(o) ? (t.flags |= 192, t.child = e.child, null) : (e = f.treeContext, gt = Fn(o.nextSibling), Zt = t, Be = !0, ml = null, Jn = !1, e !== null && mp(t, e), t = ff(
      t,
      i.children
    ), t.flags |= 134221824, t);
  }
  function kh(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), ys(e.return, t, n);
  }
  function Uh(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Cs(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Ys(e, t, n, a, i, o) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: i,
      treeForkCount: o
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = n, f.tailMode = i, f.treeForkCount = o);
  }
  function df(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function pf(e, t, n) {
    var a = t.pendingProps, i = a.revealOrder, o = a.tail;
    a = a.children;
    var f = an.current;
    if (t.flags & 128)
      return eo(t, f), null;
    var h = (f & 2) !== 0;
    if (h ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, eo(t, f), i === "backwards" && e !== null ? (df(e), Gt(e, t, a, n), df(e)) : Gt(e, t, a, n), a = Be ? Qr : 0, !h && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && kh(e, n, t);
        else if (e.tag === 19)
          kh(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (i) {
      case "backwards":
        n = Uh(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, df(t)), Ys(
          t,
          !0,
          i,
          null,
          o,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && Cs(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = n, n = i, i = e;
        }
        Ys(
          t,
          !0,
          n,
          null,
          o,
          a
        );
        break;
      case "together":
        Ys(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        n = Uh(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Ys(
          t,
          !1,
          i,
          n,
          o,
          a
        );
    }
    return t.child;
  }
  function Hh(e, t, n) {
    var a = t.pendingProps;
    return yl(t, t.type, a.value), Gt(e, t, a.children, n), t.child;
  }
  function Ia(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Al |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (ii(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(u(153));
    if (t.child !== null) {
      for (e = t.child, n = Va(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = Va(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function hf(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && bs(e)));
  }
  function rb(e, t, n) {
    switch (t.tag) {
      case 3:
        wt(t, t.stateNode.containerInfo), yl(t, Bt, e.memoizedState.cache), ai();
        break;
      case 27:
      case 5:
        fe(t);
        break;
      case 4:
        wt(t, t.stateNode.containerInfo);
        break;
      case 10:
        yl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Bc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return El(t), t.flags |= 128, null;
          a = ii(
            e,
            t,
            n,
            !1
          );
          var i = t.child.childLanes;
          return a || (n & i) !== 0 ? Dh(e, t, n) : (El(t), e = Ia(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        El(t);
        break;
      case 19:
        if (t.flags & 128)
          return pf(
            e,
            t,
            n
          );
        if (i = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (ii(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), i) {
          if (a)
            return pf(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), eo(t, an.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Nh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        yl(t, Bt, e.memoizedState.cache);
    }
    return Ia(e, t, n);
  }
  function Bh(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        qt = !0;
      else {
        if (!hf(e, n) && (t.flags & 128) === 0)
          return qt = !1, rb(
            e,
            t,
            n
          );
        qt = (e.flags & 131072) !== 0;
      }
    else
      qt = !1, Be && (t.flags & 1048576) !== 0 && gp(t, Qr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = ui(t.elementType), t.type = e, typeof e == "function")
            xc(e) ? (a = pi(e, a), t.tag = 1, t = jh(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = of(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === J) {
                t.tag = 11, t = _h(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (i === we) {
                t.tag = 14, t = zh(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (i === de) {
                t.tag = 10, t.type = e, t = Hh(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = te(e) || e, Error(u(306, t, ""));
          }
        }
        return t;
      case 0:
        return of(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, i = pi(
          a,
          t.pendingProps
        ), jh(
          e,
          t,
          a,
          i,
          n
        );
      case 3:
        e: {
          if (wt(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          a = t.pendingProps;
          var o = t.memoizedState;
          i = o.element, Mc(e, t), Pr(t, a, null, n);
          var f = t.memoizedState;
          if (a = f.cache, yl(t, Bt, a), a !== o.cache && Cc(
            t,
            [Bt],
            n,
            !0
          ), Wr(), a = f.element, o.isDehydrated)
            if (o = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
              t = Mh(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== i) {
              i = Zn(
                Error(u(424)),
                t
              ), Zr(i), t = Mh(
                e,
                t,
                a,
                n
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, gt = Fn(e.firstChild), Zt = t, Be = !0, ml = null, Jn = !0, n = Np(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (ai(), a === i) {
              t = Ia(
                e,
                t,
                n
              );
              break e;
            }
            Gt(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Wi(e, t), e === null ? (n = um(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : Be || (t.stateNode = Vg(
          t.type,
          t.pendingProps,
          Te.current,
          t
        )) : t.memoizedState = um(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return fe(t), e === null && Be && (a = t.stateNode = im(
          t.type,
          t.pendingProps,
          Te.current
        ), Zt = t, Jn = !0, i = gt, Ml(t.type) ? (cd = i, gt = Fn(a.firstChild)) : gt = i), Gt(
          e,
          t,
          t.pendingProps.children,
          n
        ), Wi(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Be && ((i = a = gt) && (a = ex(
          a,
          t.type,
          t.pendingProps,
          Jn
        ), a !== null ? (t.stateNode = a, Zt = t, gt = Fn(a.firstChild), Jn = !1, i = !0) : i = !1), i || vl(t)), fe(t), i = t.type, o = t.pendingProps, f = e !== null ? e.memoizedProps : null, a = o.children, td(i, o) ? a = null : f !== null && td(i, f) && (t.flags |= 32), t.memoizedState !== null && (i = Yc(
          e,
          t,
          J1,
          null,
          null,
          n
        ), mr._currentValue = i), Wi(e, t), Gt(e, t, a, n), t.child;
      case 6:
        return e === null && Be && ((e = n = gt) && (n = tx(
          n,
          t.pendingProps,
          Jn
        ), n !== null ? (t.stateNode = n, Zt = t, gt = null, e = !0) : e = !1), e || vl(t)), null;
      case 13:
        return Dh(e, t, n);
      case 4:
        return wt(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = fi(
          t,
          null,
          a,
          n
        ) : Gt(e, t, a, n), t.child;
      case 11:
        return _h(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, Wi(e, t), Gt(e, t, a, n), t.child;
      case 8:
        return Gt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return Gt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return Hh(e, t, n);
      case 9:
        return i = t.type._context, a = t.pendingProps.children, ri(t), i = tn(i), a = a(i), t.flags |= 1, Gt(e, t, a, n), t.child;
      case 14:
        return zh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Ch(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return pf(e, t, n);
      case 31:
        return lb(e, t, n);
      case 22:
        return Nh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return ri(t), a = tn(Bt), e === null ? (i = Oc(), i === null && (i = ht, o = Nc(), i.pooledCache = o, o.refCount++, o !== null && (i.pooledCacheLanes |= n), i = o), t.memoizedState = { parent: a, cache: i }, jc(t), yl(t, Bt, i)) : ((e.lanes & n) !== 0 && (Mc(e, t), Pr(t, null, null, n), Wr()), i = e.memoizedState, o = t.memoizedState, i.parent !== a ? (i = { parent: a, cache: a }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), yl(t, Bt, a)) : (a = o.cache, yl(t, Bt, a), a !== i.cache && Cc(
          t,
          [Bt],
          n,
          !0
        ))), Gt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Be && ms(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Wi(e, t), Gt(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(u(156, t.tag));
  }
  function Ja(e) {
    e.flags |= 4;
  }
  function gf(e, t, n, a, i) {
    var o;
    if ((o = (e.mode & 32) !== 0) && (o = n === null ? pm(t, a) : pm(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), o) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (bg()) e.flags |= 8192;
        else
          throw ci = Ts, Rc;
    } else e.flags &= -16777217;
  }
  function Lh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !hm(t))
      if (bg()) e.flags |= 8192;
      else
        throw ci = Ts, Rc;
  }
  function Vs(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? la() : 536870912, e.lanes |= t, ar |= t);
  }
  function io(e, t) {
    if (!Be)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, a = null; n !== null; )
            n.alternate !== null && (a = n), n = n.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function mt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var i = e.child; i !== null; )
        n |= i.lanes | i.childLanes, a |= i.subtreeFlags & 1206910976, a |= i.flags & 1206910976, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        n |= i.lanes | i.childLanes, a |= i.subtreeFlags, a |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function ob(e, t, n) {
    var a = t.pendingProps;
    switch (Tc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return mt(t), null;
      case 1:
        return mt(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Qa(Bt), Nt(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Qi(t) ? Ja(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, _c())), mt(t), null;
      case 26:
        var i = t.type, o = t.memoizedState;
        return e === null ? (Ja(t), o !== null ? (mt(t), Lh(t, o)) : (mt(t), gf(
          t,
          i,
          null,
          a,
          n
        ))) : o ? o !== e.memoizedState ? (Ja(t), mt(t), Lh(t, o)) : (mt(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Ja(t), mt(t), gf(
          t,
          i,
          e,
          a,
          n
        )), null;
      case 27:
        if (ge(t), n = Te.current, i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Ja(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(u(166));
            return mt(t), t.subtreeFlags &= -33554433, null;
          }
          e = Se.current, Qi(t) ? vp(t) : (e = im(i, a, n), t.stateNode = e, Ja(t));
        }
        return mt(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (ge(t), i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Ja(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(u(166));
            return mt(t), t.subtreeFlags &= -33554433, null;
          }
          if (o = Se.current, Qi(t))
            vp(t);
          else {
            var f = vo(
              Te.current
            );
            switch (o) {
              case 1:
                o = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                o = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    o = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    o = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    o = f.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(
                      o.firstChild
                    );
                    break;
                  case "select":
                    o = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? o.multiple = !0 : a.size && (o.size = a.size);
                    break;
                  default:
                    o = typeof a.is == "string" ? f.createElement(i, { is: a.is }) : f.createElement(i);
                }
            }
            o[_t] = t, o[Wt] = a;
            e: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                o.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break e;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break e;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = o;
            e: switch (rn(o, i, a), i) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Ja(t);
          }
        }
        return mt(t), t.subtreeFlags &= -33554433, gf(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Ja(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(u(166));
          if (e = Te.current, Qi(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, i = Zt, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  a = i.memoizedProps;
              }
            e[_t] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Bg(e.nodeValue, n)), e || vl(t, !0);
          } else
            e = vo(e).createTextNode(
              a
            ), e[_t] = t, t.stateNode = e;
        }
        return mt(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Qi(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[_t] = t;
            } else
              ai(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            mt(t), e = !1;
          } else
            n = _c(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Dn(t), t) : (Dn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return mt(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = Qi(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(u(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(u(317));
              i[_t] = t;
            } else
              ai(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            mt(t), i = !1;
          } else
            i = _c(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (Dn(t), t) : (Dn(t), null);
        }
        return Dn(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, i = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (i = a.alternate.memoizedState.cachePool.pool), o = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (o = a.memoizedState.cachePool.pool), o !== i && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Vs(t, t.updateQueue), mt(t), null);
      case 4:
        return Nt(), e === null && $f(t.stateNode.containerInfo), t.flags |= 67108864, mt(t), null;
      case 10:
        return Qa(t.type), mt(t), null;
      case 19:
        if (Lc(t), a = t.memoizedState, a === null) return mt(t), null;
        if (i = (t.flags & 128) !== 0, o = a.rendering, o === null)
          if (i) io(a, !1);
          else {
            if (Ot !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (o = Cs(e), o !== null) {
                  for (t.flags |= 128, io(a, !1), e = o.updateQueue, t.updateQueue = e, Vs(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    dp(n, e), n = n.sibling;
                  return eo(
                    t,
                    an.current & 1 | 2
                  ), Be && Ga(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Ft() > eu && (t.flags |= 128, i = !0, io(a, !1), t.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = Cs(o), e !== null) {
              if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Vs(t, e), io(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !o.alternate && !Be)
                return mt(t), null;
            } else
              2 * Ft() - a.renderingStartTime > eu && n !== 536870912 && (t.flags |= 128, i = !0, io(a, !1), t.lanes = 4194304);
          a.isBackwards ? (o.sibling = t.child, t.child = o) : (e = a.last, e !== null ? e.sibling = o : t.child = o, a.last = o);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (n = e; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break e;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Ft(), e.sibling = null, o = an.current, o = i ? o & 1 | 2 : o & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || Be ? eo(t, o) : (n = o, je(nn, t), je(an, n), dn === null && (dn = t)), Be && Ga(t, a.treeForkCount), e;
        }
        return mt(t), null;
      case 22:
      case 23:
        return Dn(t), Hc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (mt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : mt(t), n = t.updateQueue, n !== null && Vs(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && qe(si), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Qa(Bt), mt(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, mt(t), null;
    }
    throw Error(u(156, t.tag));
  }
  function sb(e, t) {
    switch (Tc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Qa(Bt), Nt(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ge(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Dn(t), t.alternate === null)
            throw Error(u(340));
          ai();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Dn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(u(340));
          ai();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Lc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Nt(), null;
      case 10:
        return Qa(t.type), null;
      case 22:
      case 23:
        return Dn(t), Hc(), e !== null && qe(si), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Qa(Bt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function qh(e, t) {
    switch (Tc(t), t.tag) {
      case 3:
        Qa(Bt), Nt();
        break;
      case 26:
      case 27:
      case 5:
        ge(t);
        break;
      case 4:
        Nt();
        break;
      case 31:
        t.memoizedState !== null && Dn(t);
        break;
      case 13:
        Dn(t);
        break;
      case 19:
        Lc(t);
        break;
      case 10:
        Qa(t.type);
        break;
      case 22:
      case 23:
        Dn(t), Hc(), e !== null && qe(si);
        break;
      case 24:
        Qa(Bt);
    }
  }
  function ro(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        n = i;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var o = n.create, f = n.inst;
            a = o(), f.destroy = a;
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (h) {
      rt(t, t.return, h);
    }
  }
  function zl(e, t, n) {
    try {
      var a = t.updateQueue, i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var o = i.next;
        a = o;
        do {
          if ((a.tag & e) === e) {
            var f = a.inst, h = f.destroy;
            if (h !== void 0) {
              f.destroy = void 0, i = t;
              var S = n, k = h;
              try {
                k();
              } catch (q) {
                rt(
                  i,
                  S,
                  q
                );
              }
            }
          }
          a = a.next;
        } while (a !== o);
      }
    } catch (q) {
      rt(t, t.return, q);
    }
  }
  function Yh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Op(t, n);
      } catch (a) {
        rt(e, e.return, a);
      }
    }
  }
  function Vh(e, t, n) {
    n.props = pi(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      rt(e, t, a);
    }
  }
  function wa(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var i = e.stateNode, o = qa(e.memoizedProps, i);
            (i.ref === null || i.ref.name !== o) && (i.ref = Jg(o)), a = i.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var f = new Ln(e);
              v(
                e.child,
                !1,
                Wb,
                f,
                void 0,
                void 0
              ), e.stateNode = f;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(a) : n.current = a;
      }
    } catch (h) {
      rt(e, t, h);
    }
  }
  function ln(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (i) {
          rt(e, t, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (i) {
          rt(e, t, i);
        }
      else n.current = null;
  }
  function Gs(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        tm(
          e.stateNode,
          t[n]
        );
  }
  function Gh(e) {
    for (var t = e.return; t !== null && (vf(t) && tm(e.stateNode, t.stateNode), !mf(t)); )
      t = t.return;
  }
  function oo(e) {
    for (var t = e.return; t !== null && (vf(t) && Pb(e.stateNode, t.stateNode), !mf(t)); )
      t = t.return;
  }
  function mf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function vf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function yf(e) {
    var t = e.type, n = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break e;
        case "img":
          n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (i) {
      rt(e, e.return, i);
    }
  }
  function bf(e, t, n) {
    try {
      var a = e.stateNode;
      Db(a, e.type, n, t), a[Wt] = t;
    } catch (i) {
      rt(e, e.return, i);
    }
  }
  function Xh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ml(e.type) || e.tag === 4;
  }
  function xf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Xh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ml(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function wf(e, t, n, a) {
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = hn)), Gs(e, a), Ee = !0;
    else if (i !== 4 && (i === 27 && (Gs(e, a), a = null, Ml(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (wf(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        wf(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Xs(e, t, n, a) {
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Gs(e, a), Ee = !0;
    else if (i !== 4 && (i === 27 && (Gs(e, a), a = null, Ml(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (Xs(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        Xs(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Qh(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, i = t.attributes; i.length; )
        t.removeAttributeNode(i[0]);
      rn(t, a, n), t[_t] = e, t[Wt] = n;
    } catch (o) {
      rt(e, e.return, o);
    }
  }
  var Qs = !1, kn = null;
  function Zh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Qs = !0);
  }
  var Sa = null;
  function Kh() {
    var e = Sa;
    return Sa = null, e;
  }
  var Tn = 0;
  function Pi(e, t, n, a, i) {
    return Tn = 0, Ih(
      e.child,
      t,
      n,
      a,
      i
    );
  }
  function Ih(e, t, n, a, i) {
    for (var o = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (a !== null) {
          var h = ld(f);
          a.push(h), h.view && (o = !0);
        } else
          o || ld(f).view && (o = !0);
        Qs = !0, Kg(
          f,
          Tn === 0 ? t : t + "_" + Tn,
          n
        ), Tn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i || Ih(
        e.child,
        t,
        n,
        a,
        i
      ) && (o = !0));
      e = e.sibling;
    }
    return o;
  }
  function Ta(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Ig(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Ta(
        e.child,
        t
      )), e = e.sibling;
  }
  function Zs(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Zs(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(u(544));
          var n = t.name;
          t = Ya(t.default, t.share), t !== "none" && (Pi(
            e,
            n,
            t,
            null,
            !1
          ) || Ta(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Sf(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, i = qa(a, n), o = Ya(
        a.default,
        n.paired ? a.share : a.enter
      );
      o !== "none" ? Pi(e, i, o, null, !1) ? (Zs(e), n.paired || t || or(e, a.onEnter)) : Ta(e.child, !1) : Zs(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Sf(e, t), e = e.sibling;
    else Zs(e);
  }
  function Tf(e) {
    if (kn !== null && kn.size !== 0) {
      var t = kn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var i = t.get(a);
                if (i !== void 0) {
                  var o = Ya(
                    n.default,
                    n.share
                  );
                  if (o !== "none" && (Pi(
                    e,
                    a,
                    o,
                    null,
                    !1
                  ) ? (o = e.stateNode, i.paired = o, o.paired = i, or(e, n.onShare)) : Ta(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Tf(e);
          }
          e = e.sibling;
        }
    }
  }
  function Ef(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = qa(t, e.stateNode), a = kn !== null ? kn.get(n) : void 0, i = Ya(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      i !== "none" && (Pi(e, n, i, null, !1) ? a !== void 0 ? (i = e.stateNode, a.paired = i, i.paired = a, kn.delete(n), or(e, t.onShare)) : or(e, t.onExit) : Ta(e.child, !1)), kn !== null && Tf(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ef(e), e = e.sibling;
    else
      kn !== null && Tf(e);
  }
  function Jh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = qa(t, e.stateNode);
        t = Ya(t.default, t.update), e.flags &= -5, t !== "none" && Pi(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Jh(e);
      e = e.sibling;
    }
  }
  function _f(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Ta(e.child, !1));
          }
          _f(e);
        }
        e = e.sibling;
      }
  }
  function Ks(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Ta(e.child, !1), _f(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ks(e), e = e.sibling;
    else _f(e);
  }
  function $h(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Ta(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && $h(e), e = e.sibling;
  }
  function zf(e, t, n, a, i, o, f) {
    for (var h = !1; t !== null; ) {
      if (t.tag === 5) {
        var S = t.stateNode;
        if (o !== null && Tn < o.length) {
          var k = o[Tn], q = ld(S);
          (k.view || q.view) && (h = !0);
          var Z;
          if (Z = (e.flags & 4) === 0)
            if (q.clip) Z = !0;
            else {
              Z = k.rect;
              var j = q.rect;
              Z = Z.y !== j.y || Z.x !== j.x || Z.height !== j.height || Z.width !== j.width;
            }
          Z && (e.flags |= 4), q.abs ? q = !k.abs : (k = k.rect, q = q.rect, q = k.height !== q.height || k.width !== q.width), q && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Kg(
          S,
          Tn === 0 ? n : n + "_" + Tn,
          i
        ), h && (e.flags & 4) !== 0 || (Sa === null && (Sa = []), Sa.push(
          S,
          Tn === 0 ? a : a + "_" + Tn,
          t.memoizedProps
        )), Tn++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? e.flags |= t.flags & 32 : zf(
        e,
        t.child,
        n,
        a,
        i,
        o,
        f
      ) && (h = !0));
      t = t.sibling;
    }
    return h;
  }
  function Fh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, i = qa(n, a), o = Ya(n.default, n.update), f;
        f = e.memoizedState, e.memoizedState = null, a = e;
        var h = e.child;
        Tn = 0, i = zf(
          a,
          h,
          i,
          i,
          o,
          f,
          !1
        ), (e.flags & 4) !== 0 && i && or(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Fh(e);
      e = e.sibling;
    }
  }
  var Kt = !1, at = !1, Ea = !1, Cf = !1, Wh = typeof WeakSet == "function" ? WeakSet : Set, It = null, _a = !1, so = !1, Is = !1, Nf = !1;
  function ub(e, t, n) {
    if (e = e.containerInfo, Pf = vr, e = np(e), pc(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var i = a.getSelection && a.getSelection();
          if (i && i.rangeCount !== 0) {
            a = i.anchorNode;
            var o = i.anchorOffset, f = i.focusNode;
            i = i.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break e;
            }
            var h = 0, S = -1, k = -1, q = 0, Z = 0, j = e, B = null;
            t: for (; ; ) {
              for (var ie; j !== a || o !== 0 && j.nodeType !== 3 || (S = h + o), j !== f || i !== 0 && j.nodeType !== 3 || (k = h + i), j.nodeType === 3 && (h += j.nodeValue.length), (ie = j.firstChild) !== null; )
                B = j, j = ie;
              for (; ; ) {
                if (j === e) break t;
                if (B === a && ++q === o && (S = h), B === f && ++Z === i && (k = h), (ie = j.nextSibling) !== null) break;
                j = B, B = j.parentNode;
              }
              j = ie;
            }
            a = S === -1 || k === -1 ? null : { start: S, end: k };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ed = { focusedElem: e, selectionRange: a }, vr = !1, n = (n & 335544064) === n, It = t, t = n ? 9270 : 1024; It !== null; ) {
      if (e = It, n && (a = e.deletions, a !== null))
        for (o = 0; o < a.length; o++)
          n && Ef(a[o]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && Zh(e), Js(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && Ef(a), Js(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && Zh(e), Js(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, It = a) : (n && Jh(e), Js(n));
      }
    }
    kn = null;
  }
  function Js(e) {
    for (; It !== null; ) {
      var t = It, n = e, a = t.alternate, i = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((i & 1024) !== 0 && a !== null) {
            n = void 0, i = a.memoizedProps, a = a.memoizedState;
            var o = t.stateNode;
            try {
              var f = pi(
                t.type,
                i
              );
              n = o.getSnapshotBeforeUpdate(
                f,
                a
              ), o.__reactInternalSnapshotBeforeUpdate = n;
            } catch (h) {
              rt(t, t.return, h);
            }
          }
          break;
        case 3:
          if ((i & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              od(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  od(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          n && a !== null && (n = qa(
            a.memoizedProps,
            a.stateNode
          ), i = t.memoizedProps, i = Ya(i.default, i.update), i !== "none" && Pi(
            a,
            n,
            i,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((i & 1024) !== 0) throw Error(u(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, It = a;
        break;
      }
      It = t.return;
    }
  }
  function Ph(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        za(e, n), a & 4 && ro(5, n);
        break;
      case 1:
        if (za(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (f) {
              rt(n, n.return, f);
            }
          else {
            var i = pi(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                i,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              rt(
                n,
                n.return,
                f
              );
            }
          }
        a & 64 && Yh(n), a & 512 && wa(n, n.return);
        break;
      case 3:
        if (za(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
          if (t = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            Op(e, t);
          } catch (f) {
            rt(n, n.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Qh(n);
      case 26:
      case 5:
        za(e, n), t === null && a & 4 && yf(n), a & 512 && wa(n, n.return);
        break;
      case 12:
        za(e, n);
        break;
      case 31:
        za(e, n), a & 4 && ag(e, n);
        break;
      case 13:
        za(e, n), a & 4 && lg(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = wb.bind(
          null,
          n
        ), nx(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || Kt, !a) {
          var o = t !== null && t.memoizedState !== null || at;
          t = Kt, i = at, Kt = a, (at = o) && !i ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), ca(
            e,
            n,
            a
          )) : za(e, n), Kt = t, at = i;
        }
        break;
      case 30:
        za(e, n), a & 512 && wa(n, n.return);
        break;
      case 7:
        a & 512 && wa(n, n.return);
      default:
        za(e, n);
    }
  }
  function Af(e, t) {
    for (e = e.child; e !== null; )
      eg(e, t), e = e.sibling;
  }
  function eg(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var i = e.stateNode, o = e.memoizedProps.style, f = o != null && o.hasOwnProperty("display") ? o.display : null;
            i.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (S) {
          rt(e, e.return, S);
        }
        Of(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ee = !0;
        } catch (S) {
          rt(e, e.return, S);
        }
        break;
      case 18:
        try {
          var h = e.stateNode;
          t ? Zg(h, !0) : Zg(e.stateNode, !1);
        } catch (S) {
          rt(e, e.return, S);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Af(e, t);
        break;
      default:
        Af(e, t);
    }
  }
  function Of(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              eg(n, a);
              break e;
            case 22:
              n.memoizedState === null && Of(n, a);
              break e;
            default:
              Of(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function tg(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, tg(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Mi(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var St = null, En = !1;
  function sa(e, t, n) {
    for (n = n.child; n !== null; )
      ng(e, t, n), n = n.sibling;
  }
  function ng(e, t, n) {
    if (cn && typeof cn.onCommitFiberUnmount == "function")
      try {
        cn.onCommitFiberUnmount(ll, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        at || ln(n, t), sa(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !at && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        at || ln(n, t), oo(n);
        var a = St, i = En;
        Ml(n.type) && (St = n.stateNode, En = !1), sa(
          e,
          t,
          n
        ), rm(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), St = a, En = i;
        break;
      case 5:
        at || ln(n, t), oo(n);
      case 6:
        if (n.tag === 6 && oo(n), a = St, i = En, St = null, sa(
          e,
          t,
          n
        ), St = a, En = i, St !== null)
          if (En)
            try {
              (St.nodeType === 9 ? St.body : St.nodeName === "HTML" ? St.ownerDocument.body : St).removeChild(n.stateNode), Ee = !0;
            } catch (o) {
              rt(
                n,
                t,
                o
              );
            }
          else
            try {
              St.removeChild(n.stateNode), Ee = !0;
            } catch (o) {
              rt(
                n,
                t,
                o
              );
            }
        break;
      case 18:
        St !== null && (En ? (e = St, Qg(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), yr(e)) : Qg(St, n.stateNode));
        break;
      case 4:
        a = St, i = En, St = n.stateNode.containerInfo, En = !0, sa(
          e,
          t,
          n
        ), St = a, En = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        zl(2, n, t), at || zl(4, n, t), sa(
          e,
          t,
          n
        );
        break;
      case 1:
        at || (ln(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && Vh(
          n,
          t,
          a
        )), sa(
          e,
          t,
          n
        );
        break;
      case 21:
        sa(
          e,
          t,
          n
        );
        break;
      case 22:
        at = (a = at) || n.memoizedState !== null, sa(
          e,
          t,
          n
        ), at = a;
        break;
      case 30:
        ln(n, t), sa(
          e,
          t,
          n
        );
        break;
      case 7:
        at || ln(n, t), sa(
          e,
          t,
          n
        );
        break;
      default:
        sa(
          e,
          t,
          n
        );
    }
  }
  function ag(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        yr(e);
      } catch (n) {
        rt(t, t.return, n);
      }
    }
  }
  function lg(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        yr(e);
      } catch (n) {
        rt(t, t.return, n);
      }
  }
  function cb(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Wh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Wh()), t;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function $s(e, t) {
    var n = cb(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var i = Sb.bind(null, e, a);
        a.then(i, i);
      }
    });
  }
  function vn(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var i = 0; i < a.length; i++) {
        var o = a[i], f = e, h = t, S = h;
        e: for (; S !== null; ) {
          switch (S.tag) {
            case 27:
              if (Ml(S.type)) {
                St = S.stateNode, En = !1;
                break e;
              }
              break;
            case 5:
              St = S.stateNode, En = !1;
              break e;
            case 3:
            case 4:
              St = S.stateNode.containerInfo, En = !0;
              break e;
          }
          S = S.return;
        }
        if (St === null) throw Error(u(160));
        ng(f, h, o), St = null, En = !1, f = o.alternate, f !== null && (f.return = null), o.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        ig(t, e, n), t = t.sibling;
  }
  var ua = null;
  function ig(e, t, n) {
    var a = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var o = 0; o < a.length; o++) {
            var f = a[o];
            f.ref.impl = f.nextImpl;
          }
        vn(t, e, n), yn(e), i & 4 && (zl(3, e, e.return), ro(3, e), zl(5, e, e.return));
        break;
      case 1:
        vn(t, e, n), yn(e), i & 512 && (at || a === null || ln(a, a.return)), i & 64 && Kt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (o = ua, vn(t, e, n), yn(e), i & 512 && (at || a === null || ln(a, a.return)), i & 4)
          if (i = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (Kt)
                  e.stateNode = Vg(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, i = o.ownerDocument || o;
                    t: switch (t) {
                      case "title":
                        a = i.getElementsByTagName("title")[0], (!a || a[Zl] || a[_t] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = i.createElement(t), i.head.insertBefore(
                          a,
                          i.querySelector("head > title")
                        )), rn(a, t, n), a[_t] = e, F(a), t = a;
                        break e;
                      case "link":
                        if (o = dm(
                          "link",
                          "href",
                          i
                        ).get(t + (n.href || ""))) {
                          for (f = 0; f < o.length; f++)
                            if (a = o[f], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              o.splice(f, 1);
                              break t;
                            }
                        }
                        a = i.createElement(t), rn(a, t, n), i.head.appendChild(a);
                        break;
                      case "meta":
                        if (o = dm(
                          "meta",
                          "content",
                          i
                        ).get(t + (n.content || ""))) {
                          for (f = 0; f < o.length; f++)
                            if (a = o[f], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              o.splice(f, 1);
                              break t;
                            }
                        }
                        a = i.createElement(t), rn(a, t, n), i.head.appendChild(a);
                        break;
                      default:
                        throw Error(u(468, t));
                    }
                    a[_t] = e, F(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                Kt || hd(o, e.type, e.stateNode);
            else
              e.stateNode = fm(
                o,
                n,
                e.memoizedProps
              );
          else
            i !== n ? (i === null ? (t = a.stateNode, t === null || at || t.parentNode.removeChild(t)) : i.count--, n === null ? Kt || hd(o, e.type, e.stateNode) : fm(o, n, e.memoizedProps)) : n === null && e.stateNode !== null && bf(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        vn(t, e, n), yn(e), i & 512 && (at || a === null || ln(a, a.return)), a !== null && i & 4 && bf(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (o = Ea, Ea = !1, vn(t, e, n), Ea = o, yn(e), i & 512 && (at || a === null || ln(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            pn(t, ""), Ee = !0;
          } catch (q) {
            rt(e, e.return, q);
          }
        }
        i & 4 && e.stateNode != null && (t = e.memoizedProps, bf(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), i & 1024 && (Cf = !0);
        break;
      case 6:
        if (vn(t, e, n), yn(e), i & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, Ee = !0;
          } catch (q) {
            rt(e, e.return, q);
          }
        }
        break;
      case 3:
        if (Ee = !1, fu = null, o = ua, ua = yo(t.containerInfo), vn(t, e, n), ua = o, yn(e), i & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            yr(t.containerInfo);
          } catch (q) {
            rt(e, e.return, q);
          }
        Cf && (Cf = !1, rg(e)), Ee = !1;
        break;
      case 4:
        i = Ea, Ea = Kt, a = Vt(), o = ua, ua = yo(
          e.stateNode.containerInfo
        ), vn(t, e, n), yn(e), ua = o, Ee && so && (Is = !0), Ee = a, Ea = i;
        break;
      case 12:
        vn(t, e, n), yn(e);
        break;
      case 31:
        vn(t, e, n), yn(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, $s(e, t)));
        break;
      case 13:
        vn(t, e, n), yn(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ps = Ft()), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, $s(e, t)));
        break;
      case 22:
        o = e.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var h = Kt, S = at, k = Ea;
        Kt = h || o, Ea = k || o, at = S || f, vn(t, e, n), at = S, Ea = k, Kt = h, yn(e), i & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || a === null || f || Kt || at || (t = f || at, n = Kt, a = at, Kt = o || Kt, at = t, Cl(e, 2), Kt = n, at = a), !o && Ea || Af(e, o)), i & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, $s(e, n))));
        break;
      case 19:
        vn(t, e, n), yn(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, $s(e, t)));
        break;
      case 30:
        i & 512 && (at || a === null || ln(a, a.return)), i = Vt(), o = so, f = (n & 335544064) === n, h = e.memoizedProps, so = f && Ya(
          h.default,
          h.update
        ) !== "none", vn(t, e, n), yn(e), f && a !== null && Ee && (e.flags |= 4), so = o, Ee = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (at || a === null || ln(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        vn(t, e, n), yn(e);
    }
  }
  function yn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (Xh(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var i = e.return; i !== null; ) {
          if (vf(i)) {
            var o = i.stateNode;
            a === null ? a = [o] : a.push(o);
          }
          if (mf(i)) break;
          i = i.return;
        }
        var f = a;
        if (n == null) throw Error(u(160));
        switch (n.tag) {
          case 27:
            var h = n.stateNode, S = xf(e);
            Xs(
              e,
              S,
              h,
              f
            );
            break;
          case 5:
            var k = n.stateNode;
            n.flags & 32 && (pn(k, ""), n.flags &= -33);
            var q = xf(e);
            Xs(
              e,
              q,
              k,
              f
            );
            break;
          case 3:
          case 4:
            var Z = n.stateNode.containerInfo, j = xf(e);
            wf(
              e,
              j,
              Z,
              f
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (B) {
        rt(e, e.return, B);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function rg(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        rg(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, vr = !0, t.reset(), vr = !1), e = e.sibling;
      }
  }
  function er(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        og(t, e), t = t.sibling;
    else Fh(t);
  }
  function og(e, t) {
    var n = e.alternate;
    if (n === null) Sf(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Nf = _a = !1, Kh(), er(t, e), !_a && !Is) {
            if (e = Sa, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var i = e[a + 1];
                Ig(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + i + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Nf = !0;
          }
          Sa = null;
          break;
        case 5:
          er(t, e);
          break;
        case 4:
          a = _a, _a = !1, er(t, e), _a && (Is = !0), _a = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Sf(e, !1) : er(t, e));
          break;
        case 30:
          a = _a, i = Kh(), _a = !1, er(t, e), _a && (e.flags |= 4);
          var o = e.memoizedProps, f = e.stateNode;
          t = qa(o, f), f = qa(n.memoizedProps, f);
          var h = Ya(o.default, o.update);
          h === "none" ? t = !1 : (o = n.memoizedState, n.memoizedState = null, n = e.child, Tn = 0, t = zf(
            e,
            n,
            t,
            f,
            h,
            o,
            !0
          ), Tn !== (o === null ? 0 : o.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (or(
            e,
            e.memoizedProps.onUpdate
          ), Sa = i) : i !== null && (i.push.apply(i, Sa), Sa = i), _a = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          er(t, e);
      }
  }
  function za(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Ph(e, t.alternate, t), t = t.sibling;
  }
  function Cl(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          zl(4, n, n.return), Cl(
            n,
            a
          );
          break;
        case 1:
          ln(n, n.return);
          var i = n.stateNode;
          typeof i.componentWillUnmount == "function" && Vh(
            n,
            n.return,
            i
          ), Cl(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && rm(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          ln(n, n.return), n.tag !== 5 && n.tag !== 27 || oo(n), Cl(
            n,
            a
          );
          break;
        case 6:
          oo(n);
          break;
        case 26:
          ln(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || at || i.parentNode.removeChild(i), Cl(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && Cl(
            n,
            a
          );
          break;
        case 30:
          ln(n, n.return), Cl(
            n,
            a
          );
          break;
        case 7:
          ln(n, n.return);
        default:
          Cl(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function ca(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, i = e, o = t, f = o.flags, h = (n & 1) !== 0;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          ca(
            i,
            o,
            n
          ), ro(4, o);
          break;
        case 1:
          if (ca(
            i,
            o,
            n
          ), a = o, i = a.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (q) {
              rt(a, a.return, q);
            }
          if (a = o, i = a.updateQueue, i !== null) {
            var S = a.stateNode;
            try {
              var k = i.shared.hiddenCallbacks;
              if (k !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < k.length; i++)
                  Ap(k[i], S);
            } catch (q) {
              rt(a, a.return, q);
            }
          }
          h && f & 64 && Yh(o), wa(o, o.return);
          break;
        case 27:
          (n & 2) !== 0 && Qh(o);
        case 5:
          o.tag !== 5 && o.tag !== 27 || Gh(o), ca(
            i,
            o,
            n
          ), h && a === null && f & 4 && yf(o), wa(o, o.return);
          break;
        case 6:
          Gh(o);
          break;
        case 26:
          S = o.stateNode, o.memoizedState !== null || S === null || Kt || hd(
            yo(S.ownerDocument),
            o.type,
            S
          ), ca(
            i,
            o,
            n
          ), h && a === null && f & 4 && yf(o), wa(o, o.return);
          break;
        case 12:
          ca(
            i,
            o,
            n
          );
          break;
        case 31:
          ca(
            i,
            o,
            n
          ), h && f & 4 && ag(i, o);
          break;
        case 13:
          ca(
            i,
            o,
            n
          ), h && f & 4 && lg(i, o);
          break;
        case 22:
          o.memoizedState === null && ca(
            i,
            o,
            n
          ), wa(o, o.return);
          break;
        case 30:
          ca(
            i,
            o,
            n
          ), wa(o, o.return);
          break;
        case 7:
          wa(o, o.return);
        default:
          ca(
            i,
            o,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Rf(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Kr(n));
  }
  function jf(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Kr(e));
  }
  function $n(e, t, n, a) {
    var i = (n & 335544064) === n;
    if (t.subtreeFlags & (i ? 10262 : 10256))
      for (t = t.child; t !== null; )
        sg(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else i && $h(t);
  }
  function sg(e, t, n, a) {
    var i = (n & 335544064) === n;
    i && t.alternate === null && t.return !== null && t.return.alternate !== null && Ks(t);
    var o = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        $n(
          e,
          t,
          n,
          a
        ), o & 2048 && ro(9, t);
        break;
      case 1:
        $n(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        $n(
          e,
          t,
          n,
          a
        ), i && Nf && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), o & 2048 && (o = null, t.alternate !== null && (o = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== o && (t.refCount++, o != null && Kr(o)));
        break;
      case 12:
        if (o & 2048) {
          $n(
            e,
            t,
            n,
            a
          ), o = t.stateNode;
          try {
            var f = t.memoizedProps, h = f.id, S = f.onPostCommit;
            typeof S == "function" && S(
              h,
              t.alternate === null ? "mount" : "update",
              o.passiveEffectDuration,
              -0
            );
          } catch (k) {
            rt(t, t.return, k);
          }
        } else
          $n(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        $n(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        $n(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, h = t.alternate, t.memoizedState !== null ? (i && h !== null && h.memoizedState === null && Ks(h), f._visibility & 2 ? $n(
          e,
          t,
          n,
          a
        ) : uo(
          e,
          t
        )) : (i && h !== null && h.memoizedState !== null && Ks(t), f._visibility & 2 ? $n(
          e,
          t,
          n,
          a
        ) : (f._visibility |= 2, tr(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), o & 2048 && Rf(h, t);
        break;
      case 24:
        $n(
          e,
          t,
          n,
          a
        ), o & 2048 && jf(t.alternate, t);
        break;
      case 30:
        i && (o = t.alternate, o !== null && (Ta(o.child, !0), Ta(t.child, !0))), $n(
          e,
          t,
          n,
          a
        );
        break;
      default:
        $n(
          e,
          t,
          n,
          a
        );
    }
  }
  function tr(e, t, n, a, i) {
    for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var o = e, f = t, h = n, S = a, k = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          tr(
            o,
            f,
            h,
            S,
            i
          ), ro(8, f);
          break;
        case 23:
          break;
        case 22:
          var q = f.stateNode;
          f.memoizedState !== null ? q._visibility & 2 ? tr(
            o,
            f,
            h,
            S,
            i
          ) : uo(
            o,
            f
          ) : (q._visibility |= 2, tr(
            o,
            f,
            h,
            S,
            i
          )), i && k & 2048 && Rf(
            f.alternate,
            f
          );
          break;
        case 24:
          tr(
            o,
            f,
            h,
            S,
            i
          ), i && k & 2048 && jf(f.alternate, f);
          break;
        default:
          tr(
            o,
            f,
            h,
            S,
            i
          );
      }
      t = t.sibling;
    }
  }
  function uo(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, i = a.flags;
        switch (a.tag) {
          case 22:
            uo(n, a), i & 2048 && Rf(
              a.alternate,
              a
            );
            break;
          case 24:
            uo(n, a), i & 2048 && jf(a.alternate, a);
            break;
          default:
            uo(n, a);
        }
        t = t.sibling;
      }
  }
  var hi = 8192;
  function gi(e, t, n) {
    if (e.subtreeFlags & hi)
      for (e = e.child; e !== null; )
        ug(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function ug(e, t, n) {
    switch (e.tag) {
      case 26:
        gi(
          e,
          t,
          n
        ), e.flags & hi && (e.memoizedState !== null ? mx(
          n,
          ua,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && mm(n, e)));
        break;
      case 5:
        gi(
          e,
          t,
          n
        ), e.flags & hi && (e = e.stateNode, (t & 335544128) === t && mm(n, e));
        break;
      case 3:
      case 4:
        var a = ua;
        ua = yo(e.stateNode.containerInfo), gi(
          e,
          t,
          n
        ), ua = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = hi, hi = 16777216, gi(
          e,
          t,
          n
        ), hi = a) : gi(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & hi) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var i = e.stateNode;
          i.paired = null, kn === null && (kn = /* @__PURE__ */ new Map()), kn.set(a, i);
        }
        gi(
          e,
          t,
          n
        );
        break;
      default:
        gi(
          e,
          t,
          n
        );
    }
  }
  function cg(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function co(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          It = a, dg(
            a,
            e
          );
        }
      cg(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        fg(e), e = e.sibling;
  }
  function fg(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        co(e), e.flags & 2048 && zl(9, e, e.return);
        break;
      case 3:
        co(e);
        break;
      case 12:
        co(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Fs(e)) : co(e);
        break;
      default:
        co(e);
    }
  }
  function Fs(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          It = a, dg(
            a,
            e
          );
        }
      cg(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          zl(8, t, t.return), Fs(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Fs(t));
          break;
        default:
          Fs(t);
      }
      e = e.sibling;
    }
  }
  function dg(e, t) {
    for (; It !== null; ) {
      var n = It;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          zl(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Kr(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, It = a;
      else
        e: for (n = e; It !== null; ) {
          a = It;
          var i = a.sibling, o = a.return;
          if (tg(a), a === n) {
            It = null;
            break e;
          }
          if (i !== null) {
            i.return = o, It = i;
            break e;
          }
          It = o;
        }
    }
  }
  var fb = {
    getCacheForType: function(e) {
      var t = tn(Bt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return tn(Bt).controller.signal;
    }
  }, db = typeof WeakMap == "function" ? WeakMap : Map, et = 0, ht = null, Ye = null, Ze = 0, it = 0, Un = null, Nl = !1, nr = !1, Mf = !1, $a = 0, Ot = 0, Al = 0, mi = 0, Ws = 0, Hn = 0, ar = 0, fo = null, _n = null, Df = !1, Ps = 0, pg = 0, eu = 1 / 0, tu = null, Ol = null, Ct = 0, fa = null, vi = null, Ca = 0, kf = 0, Uf = null, hg = null, lr = null, ir = null, rr = null, po = 0, nu = null;
  function Bn() {
    return (et & 2) !== 0 && Ze !== 0 ? Ze & -Ze : le.T !== null ? Zf() : Gn();
  }
  function gg() {
    if (Hn === 0)
      if ((Ze & 536870912) === 0 || Be) {
        var e = ya;
        ya <<= 1, (ya & 3932160) === 0 && (ya = 262144), Hn = e;
      } else Hn = 536870912;
    return e = nn.current, e !== null && (e.flags |= 32), Hn;
  }
  function or(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = Jg(
        qa(e.memoizedProps, n)
      )), ir === null && (ir = []), ir.push(t.bind(null, a));
    }
  }
  function zn(e, t, n) {
    (e === ht && (it === 2 || it === 9) || e.cancelPendingCommit !== null) && (sr(e, 0), Rl(
      e,
      Ze,
      Hn,
      !1
    )), Ha(e, n), ((et & 2) === 0 || e !== ht) && (e === ht && ((et & 2) === 0 && (mi |= n), Ot === 4 && Rl(
      e,
      Ze,
      Hn,
      !1
    )), Na(e));
  }
  function mg(e, t, n) {
    if ((et & 6) !== 0) throw Error(u(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || aa(e, t), i = a ? gb(e, t) : Bf(e, t, !0), o = a;
    do {
      if (i === 0) {
        nr && !a && Rl(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, o && !pb(n)) {
          i = Bf(e, t, !1), o = !1;
          continue;
        }
        if (i === 2) {
          if (o = t, e.errorRecoveryDisabledLanes & o)
            var f = 0;
          else
            f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            e: {
              var h = e;
              i = fo;
              var S = h.current.memoizedState.isDehydrated;
              if (S && (sr(h, f).flags |= 256), f = Bf(
                h,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Mf && !S) {
                  h.errorRecoveryDisabledLanes |= o, mi |= o, i = 4;
                  break e;
                }
                o = _n, _n = i, o !== null && (_n === null ? _n = o : _n.push.apply(
                  _n,
                  o
                ));
              }
              i = f;
            }
            if (o = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          sr(e, 0), Rl(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, o = i, o) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Rl(
                a,
                t,
                Hn,
                !Nl
              );
              break e;
            case 2:
              _n = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((t & 62914560) === t && (i = Ps + 300 - Ft(), 10 < i)) {
            if (Rl(
              a,
              t,
              Hn,
              !Nl
            ), na(a, 0, !0) !== 0) break e;
            Ca = t, a.timeoutHandle = ad(
              vg.bind(
                null,
                a,
                n,
                _n,
                tu,
                Df,
                t,
                Hn,
                mi,
                ar,
                Nl,
                o,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          vg(
            a,
            n,
            _n,
            tu,
            Df,
            t,
            Hn,
            mi,
            ar,
            Nl,
            o,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Na(e);
  }
  function vg(e, t, n, a, i, o, f, h, S, k, q, Z, j, B) {
    e.timeoutHandle = -1;
    var ie = t.subtreeFlags, ve = (o & 335544064) === o;
    if (Z = null, (ve || ie & 8192 || (ie & 16785408) === 16785408) && (Z = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: hn
    }, kn = null, ug(
      t,
      o,
      Z
    ), ve && (ie = Z, ve = e.containerInfo, ve = (ve.nodeType === 9 ? ve : ve.ownerDocument).__reactViewTransition, ve != null && (ie.count++, ie.waitingForViewTransition = !0, ie = wo.bind(ie), ve.finished.then(ie, ie))), ie = (o & 62914560) === o ? Ps - Ft() : (o & 4194048) === o ? pg - Ft() : 0, ie = vx(
      Z,
      ie
    ), ie !== null)) {
      Ca = o, e.cancelPendingCommit = ie(
        _g.bind(
          null,
          e,
          t,
          o,
          n,
          a,
          i,
          f,
          h,
          S,
          k,
          q,
          Z,
          null,
          j,
          B
        )
      ), Rl(e, o, f, !k);
      return;
    }
    _g(
      e,
      t,
      o,
      n,
      a,
      i,
      f,
      h,
      S,
      k,
      q,
      Z
    );
  }
  function pb(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var i = n[a], o = i.getSnapshot;
          i = i.value;
          try {
            if (!Mn(o(), i)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null)
        n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Rl(e, t, n, a) {
    t = sl(e, t), t &= ~Ws, t &= ~mi, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var i = t; 0 < i; ) {
      var o = 31 - Xt(i), f = 1 << o;
      a[o] = -1, i &= ~f;
    }
    n !== 0 && ia(e, n, t);
  }
  function au() {
    return (et & 6) === 0 ? (ho(0), !1) : !0;
  }
  function Hf() {
    if (Ye !== null) {
      if (it === 0)
        var e = Ye.return;
      else
        e = Ye, Xa = li = null, Xc(e), Ii = null, $r = 0, e = Ye;
      for (; e !== null; )
        qh(e.alternate, e), e = e.return;
      Ye = null;
    }
  }
  function sr(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, Hb(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Ca = 0, Hf(), ht = e, Ye = n = Va(e.current, null), Ze = t, it = 0, Un = null, Nl = !1, nr = aa(e, t), Mf = !1, ar = Hn = Ws = mi = Al = Ot = 0, _n = fo = null, Df = !1, $a = sl(e, t), fs(), n;
  }
  function yg(e, t) {
    De = null, le.H = Us, t === Ki || t === Ss ? (t = _p(), it = 3) : t === Rc ? (t = _p(), it = 4) : it = t === rf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Un = t, Ye === null && (Ot = 1, Hs(
      e,
      Zn(t, e.current)
    ));
  }
  function bg() {
    var e = nn.current;
    return e === null ? !0 : (Ze & 4194048) === Ze ? dn === null : (Ze & 62914560) === Ze || (Ze & 536870912) !== 0 ? e === dn : !1;
  }
  function xg() {
    var e = le.H;
    return le.H = Us, e === null ? Us : e;
  }
  function wg() {
    var e = le.A;
    return le.A = fb, e;
  }
  function lu() {
    Ot = 4, Nl || (Ze & 4194048) !== Ze && nn.current !== null || (nr = !0), (Al & 134217727) === 0 && (mi & 134217727) === 0 || ht === null || Rl(
      ht,
      Ze,
      Hn,
      !1
    );
  }
  function Bf(e, t, n) {
    var a = et;
    et |= 2;
    var i = xg(), o = wg();
    (ht !== e || Ze !== t) && (tu = null, sr(e, t)), t = !1;
    var f = Ot;
    e: do
      try {
        if (it !== 0 && Ye !== null) {
          var h = Ye, S = Un;
          switch (it) {
            case 8:
              Hf(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              nn.current === null && (t = !0);
              var k = it;
              if (it = 0, Un = null, ur(e, h, S, k), n && nr) {
                f = 0;
                break e;
              }
              break;
            default:
              k = it, it = 0, Un = null, ur(e, h, S, k);
          }
        }
        hb(), f = Ot;
        break;
      } catch (q) {
        yg(e, q);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Xa = li = null, et = a, le.H = i, le.A = o, Ye === null && (ht = null, Ze = 0, fs()), f;
  }
  function hb() {
    for (; Ye !== null; ) Sg(Ye);
  }
  function gb(e, t) {
    var n = et;
    et |= 2;
    var a = xg(), i = wg();
    ht !== e || Ze !== t ? (tu = null, eu = Ft() + 500, sr(e, t)) : nr = aa(
      e,
      t
    );
    e: do
      try {
        if (it !== 0 && Ye !== null) {
          t = Ye;
          var o = Un;
          t: switch (it) {
            case 1:
              it = 0, Un = null, ur(e, t, o, 1);
              break;
            case 2:
            case 9:
              if (Tp(o)) {
                it = 0, Un = null, Tg(t);
                break;
              }
              t = function() {
                it !== 2 && it !== 9 || ht !== e || (it = 7), Na(e);
              }, o.then(t, t);
              break e;
            case 3:
              it = 7;
              break e;
            case 4:
              it = 5;
              break e;
            case 7:
              Tp(o) ? (it = 0, Un = null, Tg(t)) : (it = 0, Un = null, ur(e, t, o, 7));
              break;
            case 5:
              var f = null;
              switch (Ye.tag) {
                case 26:
                  f = Ye.memoizedState;
                case 5:
                case 27:
                  var h = Ye;
                  if (f ? hm(f) : h.stateNode.complete) {
                    it = 0, Un = null;
                    var S = h.sibling;
                    if (S !== null) Ye = S;
                    else {
                      var k = h.return;
                      k !== null ? (Ye = k, iu(k)) : Ye = null;
                    }
                    break t;
                  }
              }
              it = 0, Un = null, ur(e, t, o, 5);
              break;
            case 6:
              it = 0, Un = null, ur(e, t, o, 6);
              break;
            case 8:
              Hf(), Ot = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        mb();
        break;
      } catch (q) {
        yg(e, q);
      }
    while (!0);
    return Xa = li = null, le.H = a, le.A = i, et = n, Ye !== null ? 0 : (ht = null, Ze = 0, fs(), Ot);
  }
  function mb() {
    for (; Ye !== null && !al(); )
      Sg(Ye);
  }
  function Sg(e) {
    var t = Bh(e.alternate, e, $a);
    e.memoizedProps = e.pendingProps, t === null ? iu(e) : Ye = t;
  }
  function Tg(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Rh(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ze
        );
        break;
      case 11:
        t = Rh(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ze
        );
        break;
      case 5:
        Xc(t);
        var a = t;
        a === Zt && (Be ? (vs(a), a.tag === 5 && a.stateNode != null && (gt = a.stateNode)) : (vs(a), Be = !0));
      default:
        qh(n, t), t = Ye = dp(t, $a), t = Bh(n, t, $a);
    }
    e.memoizedProps = e.pendingProps, t === null ? iu(e) : Ye = t;
  }
  function ur(e, t, n, a) {
    Xa = li = null, Xc(t), Ii = null, $r = 0;
    var i = t.return;
    try {
      if (ab(
        e,
        i,
        t,
        n,
        Ze
      )) {
        Ot = 1, Hs(
          e,
          Zn(n, e.current)
        ), Ye = null;
        return;
      }
    } catch (o) {
      if (i !== null) throw Ye = i, o;
      Ot = 1, Hs(
        e,
        Zn(n, e.current)
      ), Ye = null;
      return;
    }
    t.flags & 32768 ? (Be || a === 1 ? e = !0 : nr || (Ze & 536870912) !== 0 ? e = !1 : (Nl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = nn.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Eg(t, e)) : iu(t);
  }
  function iu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Eg(
          t,
          Nl
        );
        return;
      }
      e = t.return;
      var n = ob(
        t.alternate,
        t,
        $a
      );
      if (n !== null) {
        Ye = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ye = t;
        return;
      }
      Ye = t = e;
    } while (t !== null);
    Ot === 0 && (Ot = 5);
  }
  function Eg(e, t) {
    do {
      var n = sb(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, Ye = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ye = e;
        return;
      }
      Ye = e = n;
    } while (e !== null);
    Ot = 6, Ye = null;
  }
  function _g(e, t, n, a, i, o, f, h, S, k, q, Z) {
    e.cancelPendingCommit = null;
    do
      ru();
    while (Ct !== 0);
    if ((et & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      e === ht && (Ye = ht = null, Ze = 0), vi = t, fa = e, Ca = n, Uf = i, hg = a, vb(
        e,
        t,
        n,
        f,
        h,
        S,
        Z
      );
    }
  }
  function vb(e, t, n, a, i, o, f) {
    var h = t.lanes | t.childLanes;
    if (kf = h, h |= yc, Ni(
      e,
      n,
      h,
      a,
      i,
      o
    ), ir = null, (n & 335544064) === n ? (rr = Q1(e), a = 10262) : (rr = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Tb(xn, function() {
      return Vf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Qs = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = le.T, le.T = null, i = pe.p, pe.p = 2, o = et, et |= 4;
      try {
        ub(e, t, n);
      } finally {
        et = o, pe.p = i, le.T = a;
      }
    }
    Ct = 1, Qs ? lr = Gb(
      f,
      e.containerInfo,
      rr,
      Lf,
      qf,
      bb,
      Yf,
      Vf,
      yb
    ) : (Lf(), qf(), Yf());
  }
  function yb(e) {
    if (Ct !== 0) {
      var t = fa.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function bb() {
    Ct === 3 && (Ct = 0, og(vi, fa), Ct = 4);
  }
  function Lf() {
    if (Ct === 1) {
      Ct = 0;
      var e = fa, t = vi, n = Ca, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = le.T, le.T = null;
        var i = pe.p;
        pe.p = 2;
        var o = et;
        et |= 4;
        try {
          so = Is = !1, ig(t, e, n), n = ed;
          var f = np(e.containerInfo), h = n.focusedElem, S = n.selectionRange;
          if (f !== h && h && h.ownerDocument && tp(
            h.ownerDocument.documentElement,
            h
          )) {
            if (S !== null && pc(h)) {
              var k = S.start, q = S.end;
              if (q === void 0 && (q = k), "selectionStart" in h)
                h.selectionStart = k, h.selectionEnd = Math.min(
                  q,
                  h.value.length
                );
              else {
                var Z = h.ownerDocument || document, j = Z && Z.defaultView || window;
                if (j.getSelection) {
                  var B = j.getSelection(), ie = h.textContent.length, ve = Math.min(S.start, ie), ke = S.end === void 0 ? ve : Math.min(S.end, ie);
                  !B.extend && ve > ke && (f = ke, ke = ve, ve = f);
                  var D = ep(
                    h,
                    ve
                  ), C = ep(
                    h,
                    ke
                  );
                  if (D && C && (B.rangeCount !== 1 || B.anchorNode !== D.node || B.anchorOffset !== D.offset || B.focusNode !== C.node || B.focusOffset !== C.offset)) {
                    var H = Z.createRange();
                    H.setStart(D.node, D.offset), B.removeAllRanges(), ve > ke ? (B.addRange(H), B.extend(C.node, C.offset)) : (H.setEnd(C.node, C.offset), B.addRange(H));
                  }
                }
              }
            }
            for (Z = [], B = h; B = B.parentNode; )
              B.nodeType === 1 && Z.push({
                element: B,
                left: B.scrollLeft,
                top: B.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < Z.length; h++) {
              var Q = Z[h];
              Q.element.scrollLeft = Q.left, Q.element.scrollTop = Q.top;
            }
          }
          vr = !!Pf, ed = Pf = null;
        } finally {
          et = o, pe.p = i, le.T = a;
        }
      }
      e.current = t, Ct = 2;
    }
  }
  function qf() {
    if (Ct === 2) {
      Ct = 0;
      var e = fa, t = vi, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = le.T, le.T = null;
        var a = pe.p;
        pe.p = 2;
        var i = et;
        et |= 4;
        try {
          Ph(e, t.alternate, t);
        } finally {
          et = i, pe.p = a, le.T = n;
        }
      }
      Ct = 3;
    }
  }
  function Yf() {
    if (Ct === 4 || Ct === 3) {
      Ct = 0;
      var e = lr;
      lr = null, Ar();
      var t = fa, n = vi, a = Ca, i = hg, o = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & o) !== 0 || (n.flags & o) !== 0 ? Ct = 5 : (Ct = 0, vi = fa = null, zg(t, t.pendingLanes)), o = t.pendingLanes, o === 0 && (Ol = null), Vn(a), n = n.stateNode, cn && typeof cn.onCommitFiberRoot == "function")
        try {
          cn.onCommitFiberRoot(
            ll,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        n = le.T, o = pe.p, pe.p = 2, le.T = null;
        try {
          for (var f = t.onRecoverableError, h = 0; h < i.length; h++) {
            var S = i[h];
            f(S.value, {
              componentStack: S.stack
            });
          }
        } finally {
          le.T = n, pe.p = o;
        }
      }
      if (i = ir, f = rr, rr = null, i !== null && (ir = null, f === null && (f = []), e !== null))
        for (S = 0; S < i.length; S++)
          n = (0, i[S])(
            f
          ), n !== void 0 && e.finished.finally(n);
      (Ca & 3) !== 0 && ru(), Na(t), o = t.pendingLanes, (a & 261930) !== 0 && (o & 42) !== 0 ? t === nu ? po++ : (po = 0, nu = t) : (po = 0, nu = null), ho(0);
    }
  }
  function zg(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Kr(t)));
  }
  function ru() {
    return lr !== null && (lr.skipTransition(), lr = null), Lf(), qf(), Yf(), Vf();
  }
  function Vf() {
    if (Ct !== 5) return !1;
    var e = fa, t = kf;
    kf = 0;
    var n = Vn(Ca), a = le.T, i = pe.p;
    try {
      pe.p = 32 > n ? 32 : n, le.T = null, n = Uf, Uf = null;
      var o = fa, f = Ca;
      if (Ct = 0, vi = fa = null, Ca = 0, (et & 6) !== 0) throw Error(u(331));
      var h = et;
      if (et |= 4, fg(o.current), sg(
        o,
        o.current,
        f,
        n
      ), et = h, ho(0, !1), cn && typeof cn.onPostCommitFiberRoot == "function")
        try {
          cn.onPostCommitFiberRoot(ll, o);
        } catch {
        }
      return !0;
    } finally {
      pe.p = i, le.T = a, zg(e, t);
    }
  }
  function Cg(e, t, n) {
    t = Zn(n, t), t = lf(e.stateNode, t, 2), e = Sl(e, t, 2), e !== null && (Ha(e, 2), Na(e));
  }
  function rt(e, t, n) {
    if (e.tag === 3)
      Cg(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Cg(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ol === null || !Ol.has(a))) {
            e = Zn(n, e), n = Th(2), a = Sl(t, n, 2), a !== null && (Eh(
              n,
              a,
              t,
              e
            ), Ha(a, 2), Na(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Gf(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new db();
      var i = /* @__PURE__ */ new Set();
      a.set(t, i);
    } else
      i = a.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), a.set(t, i));
    i.has(n) || (Mf = !0, i.add(n), e = xb.bind(null, e, t, n), t.then(e, e));
  }
  function xb(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, ht === e && (Ze & n) === n && ((Ot === 4 || Ot === 3 && (Ze & 62914560) === Ze && 300 > Ft() - Ps) && (et & 2) === 0 ? sr(e, 0) : Ws |= n, ar === Ze && (ar = 0)), Na(e);
  }
  function Ng(e, t) {
    t === 0 && (t = la()), e = ti(e, t), e !== null && (Ha(e, t), Na(e));
  }
  function wb(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Ng(e, n);
  }
  function Sb(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, i = e.memoizedState;
        i !== null && (n = i.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    a !== null && a.delete(t), Ng(e, n);
  }
  function Tb(e, t) {
    return Gl(e, t);
  }
  var cr = null, fr = null, Xf = !1, ou = !1, Qf = !1, jl = 0;
  function Na(e) {
    e !== fr && e.next === null && (fr === null ? cr = fr = e : fr = fr.next = e), ou = !0, Xf || (Xf = !0, _b());
  }
  function ho(e, t) {
    if (!Qf && ou) {
      Qf = !0;
      do
        for (var n = !1, a = cr; a !== null; ) {
          if (e !== 0) {
            var i = a.pendingLanes;
            if (i === 0) var o = 0;
            else {
              var f = a.suspendedLanes, h = a.pingedLanes;
              o = (1 << 31 - Xt(42 | e) + 1) - 1, o &= i & ~(f & ~h), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (n = !0, jg(a, o));
          } else
            o = Ze, o = na(
              a,
              a === ht ? o : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (o & 3) === 0 || aa(a, o) || (n = !0, jg(a, o));
          a = a.next;
        }
      while (n);
      Qf = !1;
    }
  }
  function Eb() {
    Ag();
  }
  function Ag() {
    ou = Xf = !1;
    var e = 0;
    jl !== 0 && Ub() && (e = jl);
    for (var t = Ft(), n = null, a = cr; a !== null; ) {
      var i = a.next, o = Og(a, t);
      o === 0 ? (a.next = null, n === null ? cr = i : n.next = i, i === null && (fr = n)) : (n = a, (e !== 0 || (o & 3) !== 0) && (ou = !0)), a = i;
    }
    Ct !== 0 && Ct !== 5 || ho(e), jl !== 0 && (jl = 0);
  }
  function Og(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
      var f = 31 - Xt(o), h = 1 << f, S = i[f];
      S === -1 ? ((h & n) === 0 || (h & a) !== 0) && (i[f] = Rr(h, t)) : S <= t && (e.expiredLanes |= h), o &= ~h;
    }
    if (t = ht, n = Ze, n = na(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (it === 2 || it === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && nl(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || aa(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && nl(a), Vn(n)) {
        case 2:
        case 8:
          n = zi;
          break;
        case 32:
          n = xn;
          break;
        case 268435456:
          n = Or;
          break;
        default:
          n = xn;
      }
      return a = Rg.bind(null, e), n = Gl(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && nl(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Rg(e, t) {
    if (Ct !== 0 && Ct !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (ru() && e.callbackNode !== n)
      return null;
    var a = Ze;
    return a = na(
      e,
      e === ht ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (mg(e, a, t), Og(e, Ft()), e.callbackNode != null && e.callbackNode === n ? Rg.bind(null, e) : null);
  }
  function jg(e, t) {
    if (ru()) return null;
    mg(e, t, !0);
  }
  function _b() {
    Bb(function() {
      (et & 6) !== 0 ? Gl(
        va,
        Eb
      ) : Ag();
    });
  }
  function Zf() {
    if (jl === 0) {
      var e = oi;
      e === 0 && (e = ka, ka <<= 1, (ka & 261888) === 0 && (ka = 256)), jl = e;
    }
    return jl;
  }
  function Mg(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Pt(e);
  }
  function zb(e, t, n, a, i) {
    if (t === "submit" && n && n.stateNode === i) {
      var o = Mg(
        (i[Wt] || null).action
      ), f = a.submitter;
      f && (t = (t = f[Wt] || null) ? Mg(t.formAction) : f.getAttribute("formAction"), t !== null && (o = t, f = null));
      var h = new os(
        "action",
        "action",
        null,
        a,
        i
      );
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (jl !== 0) {
                  var S = new FormData(i, f);
                  Pc(
                    n,
                    {
                      pending: !0,
                      data: S,
                      method: i.method,
                      action: o
                    },
                    null,
                    S
                  );
                }
              } else
                typeof o == "function" && (h.preventDefault(), S = new FormData(i, f), Pc(
                  n,
                  {
                    pending: !0,
                    data: S,
                    method: i.method,
                    action: o
                  },
                  o,
                  S
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var Kf = 0; Kf < vc.length; Kf++) {
    var If = vc[Kf], Cb = If.toLowerCase(), Nb = If[0].toUpperCase() + If.slice(1);
    oa(
      Cb,
      "on" + Nb
    );
  }
  oa(ip, "onAnimationEnd"), oa(rp, "onAnimationIteration"), oa(op, "onAnimationStart"), oa("dblclick", "onDoubleClick"), oa("focusin", "onFocus"), oa("focusout", "onBlur"), oa(H1, "onTransitionRun"), oa(B1, "onTransitionStart"), oa(L1, "onTransitionCancel"), oa(sp, "onTransitionEnd"), dt("onMouseEnter", ["mouseout", "mouseover"]), dt("onMouseLeave", ["mouseout", "mouseover"]), dt("onPointerEnter", ["pointerout", "pointerover"]), dt("onPointerLeave", ["pointerout", "pointerover"]), He(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), He(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), He("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), He(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), He(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), He(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var go = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Ab = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(go)
  );
  function Dg(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], i = a.event;
      a = a.listeners;
      e: {
        var o = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var h = a[f], S = h.instance, k = h.currentTarget;
            if (h = h.listener, S !== o && i.isPropagationStopped())
              break e;
            o = h, i.currentTarget = k;
            try {
              o(i);
            } catch (q) {
              cs(q);
            }
            i.currentTarget = null, o = S;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (h = a[f], S = h.instance, k = h.currentTarget, h = h.listener, S !== o && i.isPropagationStopped())
              break e;
            o = h, i.currentTarget = k;
            try {
              o(i);
            } catch (q) {
              cs(q);
            }
            i.currentTarget = null, o = S;
          }
      }
    }
  }
  function Ve(e, t) {
    var n = t[jr];
    n === void 0 && (n = t[jr] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (kg(t, e, 2, !1), n.add(a));
  }
  function Jf(e, t, n) {
    var a = 0;
    t && (a |= 4), kg(
      n,
      e,
      a,
      t
    );
  }
  var su = "_reactListening" + Math.random().toString(36).slice(2);
  function $f(e) {
    if (!e[su]) {
      e[su] = !0, Ae.forEach(function(n) {
        n !== "selectionchange" && (Ab.has(n) || Jf(n, !1, e), Jf(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[su] || (t[su] = !0, Jf("selectionchange", !1, t));
    }
  }
  function kg(e, t, n, a) {
    switch (Em(t)) {
      case 2:
        var i = wx;
        break;
      case 8:
        i = Sx;
        break;
      default:
        i = md;
    }
    n = i.bind(
      null,
      t,
      n,
      e
    ), i = void 0, !Wl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), a ? i !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: i
    }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
      passive: i
    }) : e.addEventListener(t, n, !1);
  }
  function Ff(e, t, n, a, i) {
    var o = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var h = a.stateNode.containerInfo;
          if (h === i) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var S = f.tag;
              if ((S === 3 || S === 4) && f.stateNode.containerInfo === i)
                return;
              f = f.return;
            }
          for (; h !== null; ) {
            if (f = ra(h), f === null) return;
            if (S = f.tag, S === 5 || S === 6 || S === 26 || S === 27) {
              a = o = f;
              continue e;
            }
            h = h.parentNode;
          }
        }
        a = a.return;
      }
    Fl(function() {
      var k = o, q = $l(n), Z = [];
      e: {
        var j = up.get(e);
        if (j !== void 0) {
          var B = os, ie = e;
          switch (e) {
            case "keypress":
              if (is(n) === 0) break e;
            case "keydown":
            case "keyup":
              B = p1;
              break;
            case "focusin":
              ie = "focus", B = oc;
              break;
            case "focusout":
              ie = "blur", B = oc;
              break;
            case "beforeblur":
            case "afterblur":
              B = oc;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              B = B0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              B = t1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              B = y1;
              break;
            case ip:
            case rp:
            case op:
              B = l1;
              break;
            case sp:
              B = x1;
              break;
            case "scroll":
            case "scrollend":
              B = Py;
              break;
            case "wheel":
              B = S1;
              break;
            case "copy":
            case "cut":
            case "paste":
              B = r1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              B = q0;
              break;
            case "submit":
              B = m1;
              break;
            case "toggle":
            case "beforetoggle":
              B = E1;
          }
          var ve = (t & 4) !== 0, ke = !ve && (e === "scroll" || e === "scrollend"), D = ve ? j !== null ? j + "Capture" : null : j;
          ve = [];
          for (var C = k, H; C !== null; ) {
            var Q = C;
            if (H = Q.stateNode, Q = Q.tag, Q !== 5 && Q !== 26 && Q !== 27 || H === null || D === null || (Q = La(C, D), Q != null && ve.push(
              mo(C, Q, H)
            )), ke) break;
            C = C.return;
          }
          0 < ve.length && (j = new B(
            j,
            ie,
            null,
            n,
            q
          ), Z.push({ event: j, listeners: ve }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (B = e === "mouseover" || e === "pointerover", j = e === "mouseout" || e === "pointerout", B && n !== Jl && (ie = n.relatedTarget || n.fromElement) && (ra(ie) || ie[Nn]))
            break e;
          (j || B) && (ie = q.window === q ? q : (B = q.ownerDocument) ? B.defaultView || B.parentWindow : window, j ? (B = n.relatedTarget || n.toElement, j = k, B = B ? ra(B) : null, B !== null && (ke = p(B), ve = B.tag, B !== ke || ve !== 5 && ve !== 27 && ve !== 6) && (B = null)) : (j = null, B = k), j !== B && (ve = B0, Q = "onMouseLeave", D = "onMouseEnter", C = "mouse", (e === "pointerout" || e === "pointerover") && (ve = q0, Q = "onPointerLeave", D = "onPointerEnter", C = "pointer"), ke = j == null ? ie : L(j), H = B == null ? ie : L(B), ie = new ve(
            Q,
            C + "leave",
            j,
            n,
            q
          ), ie.target = ke, ie.relatedTarget = H, Q = null, ra(q) === k && (ve = new ve(
            D,
            C + "enter",
            B,
            n,
            q
          ), ve.target = H, ve.relatedTarget = ke, Q = ve), ke = Q, ve = j && B ? K(
            j,
            B,
            Ob
          ) : null, j !== null && Ug(
            Z,
            ie,
            j,
            ve,
            !1
          ), B !== null && ke !== null && Ug(
            Z,
            ke,
            B,
            ve,
            !0
          )));
        }
        e: {
          if (j = k ? L(k) : window, B = j.nodeName && j.nodeName.toLowerCase(), B === "select" || B === "input" && j.type === "file")
            var he = I0;
          else if (Z0(j))
            if (J0)
              he = D1;
            else {
              he = j1;
              var Ke = R1;
            }
          else
            B = j.nodeName, !B || B.toLowerCase() !== "input" || j.type !== "checkbox" && j.type !== "radio" ? k && Il(k.elementType) && (he = I0) : he = M1;
          if (he && (he = he(e, k))) {
            K0(
              Z,
              he,
              n,
              q
            );
            break e;
          }
          Ke && Ke(e, j, k);
        }
        switch (Ke = k ? L(k) : window, e) {
          case "focusin":
            (Z0(Ke) || Ke.contentEditable === "true") && (Li = Ke, hc = k, Xr = null);
            break;
          case "focusout":
            Xr = hc = Li = null;
            break;
          case "mousedown":
            gc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            gc = !1, ap(Z, n, q);
            break;
          case "selectionchange":
            if (U1) break;
          case "keydown":
          case "keyup":
            ap(Z, n, q);
        }
        var xe;
        if (uc)
          e: {
            switch (e) {
              case "compositionstart":
                var ze = "onCompositionStart";
                break e;
              case "compositionend":
                ze = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ze = "onCompositionUpdate";
                break e;
            }
            ze = void 0;
          }
        else
          Bi ? X0(e, n) && (ze = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ze = "onCompositionStart");
        ze && (Y0 && n.locale !== "ko" && (Bi || ze !== "onCompositionStart" ? ze === "onCompositionEnd" && Bi && (xe = U0()) : (pl = q, lc = "value" in pl ? pl.value : pl.textContent, Bi = !0)), Ke = uu(k, ze), 0 < Ke.length && (ze = new L0(
          ze,
          e,
          null,
          n,
          q
        ), Z.push({ event: ze, listeners: Ke }), xe ? ze.data = xe : (xe = Q0(n), xe !== null && (ze.data = xe)))), (xe = z1 ? C1(e, n) : N1(e, n)) && (ze = uu(k, "onBeforeInput"), 0 < ze.length && (Ke = new L0(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          q
        ), Z.push({
          event: Ke,
          listeners: ze
        }), Ke.data = xe)), zb(
          Z,
          e,
          k,
          n,
          q
        );
      }
      Dg(Z, t);
    });
  }
  function mo(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function uu(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var i = e, o = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || o === null || (i = La(e, n), i != null && a.unshift(
        mo(e, i, o)
      ), i = La(e, t), i != null && a.push(
        mo(e, i, o)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function Ob(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Ug(e, t, n, a, i) {
    for (var o = t._reactName, f = []; n !== null && n !== a; ) {
      var h = n, S = h.alternate, k = h.stateNode;
      if (h = h.tag, S !== null && S === a) break;
      h !== 5 && h !== 26 && h !== 27 || k === null || (S = k, i ? (k = La(n, o), k != null && f.unshift(
        mo(n, k, S)
      )) : i || (k = La(n, o), k != null && f.push(
        mo(n, k, S)
      ))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var Rb = /\r\n?/g, jb = /\u0000|\uFFFD/g;
  function Hg(e) {
    return (typeof e == "string" ? e : "" + e).replace(Rb, `
`).replace(jb, "");
  }
  function Bg(e, t) {
    return t = Hg(t), Hg(e) === t;
  }
  function ot(e, t, n, a, i, o) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || pn(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && pn(e, "" + a);
        else return;
        break;
      case "className":
        An(e, "class", a);
        break;
      case "tabIndex":
        An(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        An(e, n, a);
        break;
      case "style":
        Rn(e, a, o);
        return;
      case "data":
        if (t !== "object") {
          An(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Pt(a), e.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof o == "function" && (n === "formAction" ? (t !== "input" && ot(e, t, "name", i.name, i, null), ot(
            e,
            t,
            "formEncType",
            i.formEncType,
            i,
            null
          ), ot(
            e,
            t,
            "formMethod",
            i.formMethod,
            i,
            null
          ), ot(
            e,
            t,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (ot(e, t, "encType", i.encType, i, null), ot(e, t, "method", i.method, i, null), ot(e, t, "target", i.target, i, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Pt(a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = hn);
        return;
      case "onScroll":
        a != null && Ve("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Ve("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(u(61));
          if (n = a.__html, n != null) {
            if (i.children != null) throw Error(u(60));
            o?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        n = Pt(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(n) : e.setAttribute(n, a);
        break;
      case "popover":
        Ve("beforetoggle", e), Ve("toggle", e), zt(e, "popover", a);
        break;
      case "xlinkActuate":
        Ut(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Ut(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Ut(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Ut(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Ut(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Ut(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Ut(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Ut(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Ut(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        zt(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = kr.get(n) || n, zt(e, n, a);
        else return;
    }
    Ee = !0;
  }
  function Wf(e, t, n, a, i, o) {
    switch (n) {
      case "style":
        Rn(e, a, o);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(u(61));
          if (n = a.__html, n != null) {
            if (i.children != null) throw Error(u(60));
            o?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") pn(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          pn(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Ve("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Ve("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = hn);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Ce.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), o = n.slice(2, i ? n.length - 7 : void 0), t = e[Wt] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(o, t, i), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, a, i);
              break e;
            }
            Ee = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : zt(e, n, a);
          }
        return;
    }
    Ee = !0;
  }
  function rn(e, t, n) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Ve("error", e), Ve("load", e);
        var a = !1, i = !1, o;
        for (o in n)
          if (n.hasOwnProperty(o)) {
            var f = n[o];
            if (f != null)
              switch (o) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  ot(e, t, o, f, n, null);
              }
          }
        i && ot(e, t, "srcSet", n.srcSet, n, null), a && ot(e, t, "src", n.src, n, null);
        return;
      case "input":
        Ve("invalid", e);
        var h = o = f = i = null, S = null, k = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var q = n[a];
            if (q != null)
              switch (a) {
                case "name":
                  i = q;
                  break;
                case "type":
                  f = q;
                  break;
                case "checked":
                  S = q;
                  break;
                case "defaultChecked":
                  k = q;
                  break;
                case "value":
                  o = q;
                  break;
                case "defaultValue":
                  h = q;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (q != null)
                    throw Error(u(137, t));
                  break;
                default:
                  ot(e, t, a, q, n, null);
              }
          }
        fl(
          e,
          o,
          h,
          S,
          k,
          f,
          i,
          !1
        );
        return;
      case "select":
        Ve("invalid", e), a = f = o = null;
        for (i in n)
          if (n.hasOwnProperty(i) && (h = n[i], h != null))
            switch (i) {
              case "value":
                o = h;
                break;
              case "defaultValue":
                f = h;
                break;
              case "multiple":
                a = h;
              default:
                ot(e, t, i, h, n, null);
            }
        t = o, n = f, e.multiple = !!a, t != null ? wn(e, !!a, t, !1) : n != null && wn(e, !!a, n, !0);
        return;
      case "textarea":
        Ve("invalid", e), o = i = a = null;
        for (f in n)
          if (n.hasOwnProperty(f) && (h = n[f], h != null))
            switch (f) {
              case "value":
                a = h;
                break;
              case "defaultValue":
                i = h;
                break;
              case "children":
                o = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(u(91));
                break;
              default:
                ot(e, t, f, h, n, null);
            }
        On(e, a, i, o);
        return;
      case "option":
        for (S in n)
          n.hasOwnProperty(S) && (a = n[S], a != null) && (S === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : ot(e, t, S, a, n, null));
        return;
      case "dialog":
        Ve("beforetoggle", e), Ve("toggle", e), Ve("cancel", e), Ve("close", e);
        break;
      case "iframe":
      case "object":
        Ve("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < go.length; a++)
          Ve(go[a], e);
        break;
      case "image":
        Ve("error", e), Ve("load", e);
        break;
      case "details":
        Ve("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ve("error", e), Ve("load", e);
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
        for (k in n)
          if (n.hasOwnProperty(k) && (a = n[k], a != null))
            switch (k) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                ot(e, t, k, a, n, null);
            }
        return;
      default:
        if (Il(t)) {
          for (q in n)
            n.hasOwnProperty(q) && (a = n[q], a !== void 0 && Wf(
              e,
              t,
              q,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (h in n)
      n.hasOwnProperty(h) && (a = n[h], a != null && ot(e, t, h, a, n, null));
  }
  var Mb = {};
  function Db(e, t, n, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var i = null, o = null, f = null, h = null, S = null, k = null, q = null;
        for (B in n) {
          var Z = n[B];
          if (n.hasOwnProperty(B) && Z != null)
            switch (B) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = Z;
              default:
                a.hasOwnProperty(B) || ot(e, t, B, null, a, Z);
            }
        }
        for (var j in a) {
          var B = a[j];
          if (Z = n[j], a.hasOwnProperty(j) && (B != null || Z != null))
            switch (j) {
              case "type":
                B !== Z && (Ee = !0), o = B;
                break;
              case "name":
                B !== Z && (Ee = !0), i = B;
                break;
              case "checked":
                B !== Z && (Ee = !0), k = B;
                break;
              case "defaultChecked":
                B !== Z && (Ee = !0), q = B;
                break;
              case "value":
                B !== Z && (Ee = !0), f = B;
                break;
              case "defaultValue":
                B !== Z && (Ee = !0), h = B;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (B != null)
                  throw Error(u(137, t));
                break;
              default:
                B !== Z && ot(
                  e,
                  t,
                  j,
                  B,
                  a,
                  Z
                );
            }
        }
        fn(
          e,
          f,
          h,
          S,
          k,
          q,
          o,
          i
        );
        return;
      case "select":
        B = f = h = j = null;
        for (o in n)
          if (S = n[o], n.hasOwnProperty(o) && S != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                B = S;
              default:
                a.hasOwnProperty(o) || ot(
                  e,
                  t,
                  o,
                  null,
                  a,
                  S
                );
            }
        for (i in a)
          if (o = a[i], S = n[i], a.hasOwnProperty(i) && (o != null || S != null))
            switch (i) {
              case "value":
                o !== S && (Ee = !0), j = o;
                break;
              case "defaultValue":
                o !== S && (Ee = !0), h = o;
                break;
              case "multiple":
                o !== S && (Ee = !0), f = o;
              default:
                o !== S && ot(
                  e,
                  t,
                  i,
                  o,
                  a,
                  S
                );
            }
        t = h, n = f, a = B, j != null ? wn(e, !!n, j, !1) : !!a != !!n && (t != null ? wn(e, !!n, t, !0) : wn(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        B = j = null;
        for (h in n)
          if (i = n[h], n.hasOwnProperty(h) && i != null && !a.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                ot(e, t, h, null, a, i);
            }
        for (f in a)
          if (i = a[f], o = n[f], a.hasOwnProperty(f) && (i != null || o != null))
            switch (f) {
              case "value":
                i !== o && (Ee = !0), j = i;
                break;
              case "defaultValue":
                i !== o && (Ee = !0), B = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(u(91));
                break;
              default:
                i !== o && ot(e, t, f, i, a, o);
            }
        Hi(e, j, B);
        return;
      case "option":
        for (var ie in n)
          j = n[ie], n.hasOwnProperty(ie) && j != null && !a.hasOwnProperty(ie) && (ie === "selected" ? e.selected = !1 : ot(
            e,
            t,
            ie,
            null,
            a,
            j
          ));
        for (S in a)
          j = a[S], B = n[S], a.hasOwnProperty(S) && j !== B && (j != null || B != null) && (S === "selected" ? (j !== B && (Ee = !0), e.selected = j && typeof j != "function" && typeof j != "symbol") : ot(
            e,
            t,
            S,
            j,
            a,
            B
          ));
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
        for (var ve in n)
          j = n[ve], n.hasOwnProperty(ve) && j != null && !a.hasOwnProperty(ve) && ot(e, t, ve, null, a, j);
        for (k in a)
          if (j = a[k], B = n[k], a.hasOwnProperty(k) && j !== B && (j != null || B != null))
            switch (k) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (j != null)
                  throw Error(u(137, t));
                break;
              default:
                ot(
                  e,
                  t,
                  k,
                  j,
                  a,
                  B
                );
            }
        return;
      default:
        if (Il(t)) {
          for (var ke in n)
            j = n[ke], n.hasOwnProperty(ke) && j !== void 0 && !a.hasOwnProperty(ke) && Wf(
              e,
              t,
              ke,
              void 0,
              a,
              j
            );
          for (q in a)
            j = a[q], B = n[q], !a.hasOwnProperty(q) || j === B || j === void 0 && B === void 0 || Wf(
              e,
              t,
              q,
              j,
              a,
              B
            );
          return;
        }
    }
    for (var D in n)
      j = n[D], n.hasOwnProperty(D) && j != null && !a.hasOwnProperty(D) && ot(e, t, D, null, a, j);
    for (Z in a)
      j = a[Z], B = n[Z], !a.hasOwnProperty(Z) || j === B || j == null && B == null || ot(e, t, Z, j, a, B);
  }
  function Lg(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function kb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var i = n[a], o = i.transferSize, f = i.initiatorType, h = i.duration;
        if (o && h && Lg(f)) {
          for (f = 0, h = i.responseEnd, a += 1; a < n.length; a++) {
            var S = n[a], k = S.startTime;
            if (k > h) break;
            var q = S.transferSize, Z = S.initiatorType;
            q && Lg(Z) && (S = S.responseEnd, f += q * (S < h ? 1 : (h - k) / (S - k)));
          }
          if (--a, t += 8 * (o + f) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Pf = null, ed = null;
  function vo(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function qg(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Yg(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Vg(e, t, n, a) {
    return n = vo(
      n
    ).createElement(e), n[_t] = a, n[Wt] = t, rn(n, e, t), F(n), n;
  }
  function td(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var nd = null;
  function Ub() {
    var e = window.event;
    return e && e.type === "popstate" ? e === nd ? !1 : (nd = e, !0) : (nd = null, !1);
  }
  var ad = typeof setTimeout == "function" ? setTimeout : void 0, Hb = typeof clearTimeout == "function" ? clearTimeout : void 0, Gg = typeof Promise == "function" ? Promise : void 0, Xg = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ad, Bb = typeof queueMicrotask == "function" ? queueMicrotask : typeof Gg < "u" ? function(e) {
    return Gg.resolve(null).then(e).catch(Lb);
  } : ad;
  function Lb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ml(e) {
    return e === "head";
  }
  function Qg(e, t) {
    var n = t, a = 0;
    do {
      var i = n.nextSibling;
      if (e.removeChild(n), i && i.nodeType === 8)
        if (n = i.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(i), yr(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          fd(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, fd(n);
          for (var o = n.firstChild; o; ) {
            var f = o.nextSibling, h = o.nodeName;
            o[Zl] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && o.rel.toLowerCase() === "stylesheet" || n.removeChild(o), o = f;
          }
        } else
          n === "body" && fd(e.ownerDocument.body);
      n = i;
    } while (n);
    yr(t);
  }
  function Zg(e, t) {
    var n = e;
    e = 0;
    do {
      var a = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), a && a.nodeType === 8)
        if (n = a.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = a;
    } while (n);
  }
  function Kg(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var i = a = 0; i < t.length; i++) {
          var o = t[i];
          0 < o.width && 0 < o.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Ig(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function qb(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function ld(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return qb(t, n, e);
  }
  function Yb(e) {
    return e.documentElement.clientHeight;
  }
  function Vb(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Gb(e, t, n, a, i, o, f, h, S) {
    var k = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var q = k.startViewTransition({
        update: function() {
          var j = k.defaultView, B = j.navigation && j.navigation.transition, ie = k.fonts.status;
          a();
          var ve = [];
          if (ie === "loaded" && (Yb(k), k.fonts.status === "loading" && ve.push(k.fonts.ready)), ie = ve.length, e !== null)
            for (var ke = e.suspenseyImages, D = 0, C = 0; C < ke.length; C++) {
              var H = ke[C];
              if (!H.complete) {
                var Q = H.getBoundingClientRect();
                if (0 < Q.bottom && 0 < Q.right && Q.top < j.innerHeight && Q.left < j.innerWidth) {
                  if (D += gm(H), D > du) {
                    ve.length = ie;
                    break;
                  }
                  H = new Promise(
                    Vb.bind(H)
                  ), ve.push(H);
                }
              }
            }
          if (0 < ve.length)
            return j = Promise.race([
              Promise.all(ve),
              new Promise(function(he) {
                return setTimeout(he, 500);
              })
            ]).then(i, i), (B ? Promise.allSettled([B.finished, j]) : j).then(o, o);
          if (i(), B)
            return B.finished.then(
              o,
              o
            );
          o();
        },
        types: n
      });
      k.__reactViewTransition = q;
      var Z = [];
      return q.ready.then(
        function() {
          for (var j = k.documentElement.getAnimations({
            subtree: !0
          }), B = 0; B < j.length; B++) {
            var ie = j[B], ve = ie.effect, ke = ve.pseudoElement;
            if (ke != null && ke.startsWith("::view-transition")) {
              Z.push(ie), ie = ve.getKeyframes();
              for (var D = ke = void 0, C = !0, H = 0; H < ie.length; H++) {
                var Q = ie[H], he = Q.width;
                if (ke === void 0) ke = he;
                else if (ke !== he) {
                  C = !1;
                  break;
                }
                if (he = Q.height, D === void 0) D = he;
                else if (D !== he) {
                  C = !1;
                  break;
                }
                delete Q.width, delete Q.height, Q.transform === "none" && delete Q.transform;
              }
              C && ke !== void 0 && D !== void 0 && (ve.setKeyframes(ie), C = getComputedStyle(
                ve.target,
                ve.pseudoElement
              ), C.width !== ke || C.height !== D) && (C = ie[0], C.width = ke, C.height = D, C = ie[ie.length - 1], C.width = ke, C.height = D, ve.setKeyframes(ie));
            }
          }
          f();
        },
        function(j) {
          k.__reactViewTransition === q && (k.__reactViewTransition = null);
          try {
            typeof j == "object" && j !== null && j.name === "InvalidStateError" && (j.message === "View transition was skipped because document visibility state is hidden." || j.message === "Skipping view transition because document visibility state has become hidden." || j.message === "Skipping view transition because viewport size changed." || j.message === "Transition was aborted because of invalid state") && (j = null), j !== null && S(j);
          } finally {
            a(), i(), f();
          }
        }
      ), q.finished.finally(function() {
        for (var j = 0; j < Z.length; j++)
          Z[j].cancel();
        k.__reactViewTransition === q && (k.__reactViewTransition = null), h();
      }), q;
    } catch {
      return a(), i(), f(), null;
    }
  }
  function yi(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  yi.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : G({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, yi.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], i = 0; i < n.length; i++) {
      var o = n[i].effect;
      o !== null && o.target === e && o.pseudoElement === t && a.push(n[i]);
    }
    return a;
  }, yi.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Jg(e) {
    return {
      name: e,
      group: new yi("group", e),
      imagePair: new yi("image-pair", e),
      old: new yi("old", e),
      new: new yi("new", e)
    };
  }
  function Ln(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Ln.prototype.addEventListener = function(e, t, n) {
    var a = null, i = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var o = this._eventListeners;
      if (Fg(o, e, t, n) === -1) {
        var f = this, h = t;
        n != null && typeof n != "boolean" && n.once === !0 && (h = function(S) {
          f.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, S) : t.handleEvent(S);
        }), a !== null && (i = f.removeEventListener.bind(
          f,
          e,
          t,
          n
        ), a.addEventListener("abort", i, { once: !0 }), i = a.removeEventListener.bind(a, "abort", i)), a = dr(n), o.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: h,
          cleanup: i
        }), v(
          this._fragmentFiber.child,
          !1,
          Xb,
          e,
          h,
          a
        );
      }
      this._eventListeners = o;
    }
  };
  function Xb(e, t, n, a) {
    return z(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  Ln.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = Fg(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var i = a[t];
      n = i.attachedListener;
      var o = i.cleanup;
      i = dr(i.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        Qb,
        e,
        n,
        i
      ), a.splice(t, 1), o !== null && o();
    }
  };
  function Qb(e, t, n, a) {
    return z(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function dr(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function $g(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Fg(e, t, n, a) {
    if (e.length === 0) return -1;
    a = $g(a);
    for (var i = 0; i < e.length; i++) {
      var o = e[i];
      if (o.type === t && o.listener === n && $g(o.optionsOrUseCapture) === a)
        return i;
    }
    return -1;
  }
  Ln.prototype.dispatchEvent = function(e) {
    var t = T(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = z(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var i = 0; i < n.length; i++) {
          var o = n[i];
          a.addEventListener(
            o.type,
            o.attachedListener,
            dr(o.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (i = 0; i < n.length; i++)
          o = n[i], a.removeEventListener(
            o.type,
            o.attachedListener,
            dr(o.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Ln.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      Wg,
      e,
      void 0,
      void 0
    );
  };
  function Wg(e, t) {
    return e.tag === 6 ? !1 : (e = z(e), ax(e, t));
  }
  Ln.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      id,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !Wg(t[n], e); n--) ;
  };
  function id(e, t) {
    return t.push(e), !1;
  }
  Ln.prototype.blur = function() {
    var e = T(
      this._fragmentFiber
    );
    e !== null && (e = z(e), e = vo(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      Zb,
      e,
      void 0,
      void 0
    ));
  };
  function Zb(e, t) {
    return e.tag === 6 ? !1 : (e = z(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Ln.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      Kb,
      e,
      void 0,
      void 0
    );
  };
  function Kb(e, t) {
    return e.tag === 6 || (e = z(e), t.observe(e)), !1;
  }
  Ln.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        Ib,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < da.length; n++) {
        var a = da[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : da[t++] = a;
      }
      da.length = t;
    }
  };
  function Ib(e, t) {
    return e.tag === 6 || (e = z(e), t.unobserve(e)), !1;
  }
  var da = [], rd = !1;
  function Jb(e, t, n) {
    da.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), rd || (rd = !0, lx(function() {
      rd = !1;
      var a = da;
      da = [];
      for (var i = 0; i < a.length; i++) {
        var o = a[i];
        o.observer.unobserve(o.instance);
      }
    }));
  }
  Ln.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      $b,
      e,
      void 0,
      void 0
    ), e;
  };
  function $b(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = z(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Ln.prototype.getRootNode = function(e) {
    var t = T(
      this._fragmentFiber
    );
    return t === null ? this : z(t).getRootNode(e);
  }, Ln.prototype.compareDocumentPosition = function(e) {
    var t = T(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      id,
      n,
      void 0,
      void 0
    );
    var a = z(t);
    if (n.length === 0) {
      if (n = a, A(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (n = t);
      }
      t = this._fragmentFiber;
      var i = a = n.compareDocumentPosition(e);
      return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = R(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = z(n).compareDocumentPosition(
        e
      ), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = z(n[0]), i = z(n[n.length - 1]);
    var o = A(this._fragmentFiber) ? t.parentElement : a;
    if (o == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = o.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, o = o.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(e), h = i.compareDocumentPosition(e), S = f & Node.DOCUMENT_POSITION_CONTAINED_BY || h & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return h = a && o && f & Node.DOCUMENT_POSITION_FOLLOWING && h & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || o && i === e || S || h ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !o && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Fb(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Fb(e, t, n, a, i) {
    var o = ra(i);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!o)
        e: {
          for (; o !== null; ) {
            if (o.tag === 7 && (o === t || o.alternate === t)) {
              n = !0;
              break e;
            }
            o = o.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (o === null)
        return o = i.ownerDocument, i === o || i === o.documentElement || i === o.body;
      e: {
        for (o = t, t = T(t); o !== null; ) {
          if (!(o.tag !== 5 && o.tag !== 3 && o.tag !== 27 || o !== t && o.alternate !== t)) {
            o = !0;
            break e;
          }
          o = o.return;
        }
        o = !1;
      }
      return o;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!o) && !(t = o === n) && (t = K(
      n,
      o,
      U
    ), t === null ? t = !1 : (v(
      t,
      !0,
      I,
      o,
      n
    ), o = E, E = null, t = o !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!o) && !(t = o === a) && (t = K(
      a,
      o,
      U
    ), t === null ? t = !1 : (v(
      t,
      !0,
      O,
      o,
      a
    ), o = E, N = E = null, t = o !== null)), t) : !1;
  }
  function Pg(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Ln.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(u(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      id,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = R(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || T(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = z(a), Pg(e, n);
        return;
      }
      if (a = z(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var i = t[a];
      i.tag === 6 ? (i = z(i), Pg(i, n)) : z(i).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function Wb(e, t) {
    return e = z(e), em(e, t), !1;
  }
  function em(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function tm(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = n[a];
        e.addEventListener(
          i.type,
          i.attachedListener,
          dr(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(o) {
      for (var f = 0, h = 0; h < da.length; h++) {
        var S = da[h];
        (S.fragmentInstance !== t || S.observer !== o || S.instance !== e) && (da[f++] = S);
      }
      da.length = f, o.observe(e);
    }), em(e, t));
  }
  function Pb(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = n[a];
        e.removeEventListener(
          i.type,
          i.attachedListener,
          dr(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(o) {
      typeof o.rootMargin == "string" ? Jb(
        t,
        o,
        e
      ) : o.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function od(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          od(n), Mi(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function ex(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var i = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Zl])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (o = e.getAttribute("rel"), o === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (o !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (o = e.getAttribute("src"), (o !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && o && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var o = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && e.getAttribute("name") === o)
          return e;
      } else return e;
      if (e = Fn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function tx(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Fn(e.nextSibling), e === null)) return null;
    return e;
  }
  function nm(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Fn(e.nextSibling), e === null)) return null;
    return e;
  }
  function sd(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function ud(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function nx(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function Fn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var cd = null;
  function am(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return Fn(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function lm(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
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
  function ax(e, t) {
    function n() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return a;
  }
  function lx(e) {
    Xg(function() {
      Xg(function(t) {
        return e(t);
      });
    });
  }
  function im(e, t, n) {
    switch (t = vo(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(u(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(u(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(u(454));
        return e;
      default:
        throw Error(u(451));
    }
  }
  function rm(e, t, n) {
    for (var a in n) {
      var i = n[a];
      n.hasOwnProperty(a) && i != null && ot(e, t, a, null, Mb, i);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === hn && (e.onclick = null), Mi(e);
  }
  function fd(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Mi(e);
  }
  var Wn = /* @__PURE__ */ new Map(), om = /* @__PURE__ */ new Set();
  function yo(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Fa = pe.d;
  pe.d = {
    f: ix,
    r: rx,
    D: ox,
    C: sx,
    L: ux,
    m: cx,
    X: dx,
    S: fx,
    M: px
  };
  function ix() {
    var e = Fa.f(), t = au();
    return e || t;
  }
  function rx(e) {
    var t = Kl(e);
    t !== null && t.tag === 5 && t.type === "form" ? uh(t) : Fa.r(e);
  }
  var pr = typeof document > "u" ? null : document;
  function sm(e, t, n) {
    var a = pr;
    if (a && typeof t == "string" && t) {
      var i = bt(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof n == "string" && (i += '[crossorigin="' + n + '"]'), om.has(i) || (om.add(i), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(i) === null && (t = a.createElement("link"), rn(t, "link", e), F(t), a.head.appendChild(t)));
    }
  }
  function ox(e) {
    Fa.D(e), sm("dns-prefetch", e, null);
  }
  function sx(e, t) {
    Fa.C(e, t), sm("preconnect", e, t);
  }
  function ux(e, t, n) {
    Fa.L(e, t, n);
    var a = pr;
    if (a && e && t) {
      var i = 'link[rel="preload"][as="' + bt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (i += '[imagesrcset="' + bt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (i += '[imagesizes="' + bt(
        n.imageSizes
      ) + '"]')) : i += '[href="' + bt(e) + '"]';
      var o = i;
      switch (t) {
        case "style":
          o = hr(e);
          break;
        case "script":
          o = gr(e);
      }
      if (!(Wn.has(o) || (e = G(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Wn.set(o, e), a.querySelector(i) !== null || t === "style" && a.querySelector(bo(o)) || t === "script" && a.querySelector(xo(o))))) {
        var f = a.createElement("link");
        rn(f, "link", e), t === "style" && (f[ji] = !0, f.onload = f.onerror = function() {
          be(f);
        }), F(f), a.head.appendChild(f);
      }
    }
  }
  function cx(e, t) {
    Fa.m(e, t);
    var n = pr;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", i = 'link[rel="modulepreload"][as="' + bt(a) + '"][href="' + bt(e) + '"]', o = i;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = gr(e);
      }
      if (!Wn.has(o) && (e = G({ rel: "modulepreload", href: e }, t), Wn.set(o, e), n.querySelector(i) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(xo(o)))
              return;
        }
        a = n.createElement("link"), rn(a, "link", e), F(a), n.head.appendChild(a);
      }
    }
  }
  function fx(e, t, n) {
    Fa.S(e, t, n);
    var a = pr;
    if (a && e) {
      var i = $(a).hoistableStyles, o = hr(e);
      t = t || "default";
      var f = i.get(o);
      if (!f) {
        var h = { loading: 0, preload: null };
        if (f = a.querySelector(
          bo(o)
        ))
          h.loading = 5;
        else {
          e = G(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Wn.get(o)) && dd(e, n);
          var S = f = a.createElement("link");
          F(S), rn(S, "link", e), S._p = new Promise(function(k, q) {
            S.onload = k, S.onerror = q;
          }), S.addEventListener("load", function() {
            h.loading |= 1;
          }), S.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, cu(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: h
        }, i.set(o, f);
      }
    }
  }
  function dx(e, t) {
    Fa.X(e, t);
    var n = pr;
    if (n && e) {
      var a = $(n).hoistableScripts, i = gr(e), o = a.get(i);
      o || (o = n.querySelector(xo(i)), o || (e = G({ src: e, async: !0 }, t), (t = Wn.get(i)) && pd(e, t), o = n.createElement("script"), F(o), rn(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(i, o));
    }
  }
  function px(e, t) {
    Fa.M(e, t);
    var n = pr;
    if (n && e) {
      var a = $(n).hoistableScripts, i = gr(e), o = a.get(i);
      o || (o = n.querySelector(xo(i)), o || (e = G({ src: e, async: !0, type: "module" }, t), (t = Wn.get(i)) && pd(e, t), o = n.createElement("script"), F(o), rn(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(i, o));
    }
  }
  function um(e, t, n, a) {
    var i = (i = Te.current) ? yo(i) : null;
    if (!i) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = hr(n.href), t = $(
          i
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = hr(n.href);
          var o = $(
            i
          ).hoistableStyles, f = o.get(e);
          if (f || (i = i.ownerDocument || i, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, o.set(e, f), (o = i.querySelector(
            bo(e)
          )) ? o._p || (f.instance = o, f.state.loading = 5) : (o = Wn.get(e), o || (o = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Wn.set(e, o)), hx(
            i,
            e,
            o,
            f.state
          ))), t && a === null)
            throw Error(u(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = gr(n), t = $(
          i
        ).hoistableScripts, a = t.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(u(444, e));
    }
  }
  function hr(e) {
    return 'href="' + bt(e) + '"';
  }
  function bo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function cm(e) {
    return G({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function hx(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ji] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ji] = !0, t.onload = t.onerror = be.bind(null, t), rn(t, "link", n), F(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function gr(e) {
    return '[src="' + bt(e) + '"]';
  }
  function xo(e) {
    return "script[async]" + e;
  }
  function fm(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + bt(n.href) + '"]'
          );
          if (a)
            return t.instance = a, F(a), a;
          var i = G({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), F(a), rn(a, "style", i), cu(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          i = hr(n.href);
          var o = e.querySelector(
            bo(i)
          );
          if (o)
            return t.state.loading |= 4, t.instance = o, F(o), o;
          a = cm(n), (i = Wn.get(i)) && dd(a, i), o = (e.ownerDocument || e).createElement("link"), F(o);
          var f = o;
          return f._p = new Promise(function(h, S) {
            f.onload = h, f.onerror = S;
          }), rn(o, "link", a), t.state.loading |= 4, cu(o, n.precedence, e), t.instance = o;
        case "script":
          return o = gr(n.src), (i = e.querySelector(
            xo(o)
          )) ? (t.instance = i, F(i), i) : (a = n, (i = Wn.get(o)) && (a = G({}, n), pd(a, i)), e = e.ownerDocument || e, i = e.createElement("script"), F(i), rn(i, "link", a), e.head.appendChild(i), t.instance = i);
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, cu(a, n.precedence, e));
    return t.instance;
  }
  function cu(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = a.length ? a[a.length - 1] : null, o = i, f = 0; f < a.length; f++) {
      var h = a[f];
      if (h.dataset.precedence === t) o = h;
      else if (o !== i) break;
    }
    o ? o.parentNode.insertBefore(e, o.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function dd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function pd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var fu = null;
  function dm(e, t, n) {
    if (fu === null) {
      var a = /* @__PURE__ */ new Map(), i = fu = /* @__PURE__ */ new Map();
      i.set(n, a);
    } else
      i = fu, a = i.get(n), a || (a = /* @__PURE__ */ new Map(), i.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
      var o = n[i];
      if (!(o[Zl] || o[_t] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = o.getAttribute(t) || "";
        f = e + f;
        var h = a.get(f);
        h ? h.push(o) : a.set(f, [o]);
      }
    }
    return a;
  }
  function hd(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function gx(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (e = t.disabled, typeof t.precedence == "string" && e == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function pm(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function hm(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function gm(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function mm(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += gm(t), e.suspenseyImages.push(t)), e = yx.bind(e), t.decode().then(e, e));
  }
  function mx(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var i = hr(a.href), o = t.querySelector(
          bo(i)
        );
        if (o) {
          t = o._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = wo.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = o, F(o);
          return;
        }
        o = t.ownerDocument || t, a = cm(a), (i = Wn.get(i)) && dd(a, i), o = o.createElement("link"), F(o);
        var f = o;
        f._p = new Promise(function(h, S) {
          f.onload = h, f.onerror = S;
        }), rn(o, "link", a), n.instance = o;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = wo.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var du = 0;
  function vx(e, t) {
    return e.stylesheets && e.count === 0 && hu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && hu(e, e.stylesheets), e.unsuspend) {
          var o = e.unsuspend;
          e.unsuspend = null, o();
        }
      }, 6e4 + t);
      0 < e.imgBytes && du === 0 && (du = 62500 * kb());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && hu(e, e.stylesheets), e.unsuspend)) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        },
        (e.imgBytes > du ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(i);
      };
    } : null;
  }
  function vm(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) hu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function wo() {
    this.count--, vm(this);
  }
  function yx() {
    this.imgCount--, vm(this);
  }
  var pu = null;
  function hu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, pu = /* @__PURE__ */ new Map(), t.forEach(bx, e), pu = null, wo.call(e));
  }
  function bx(e, t) {
    if (!(t.state.loading & 4)) {
      var n = pu.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), pu.set(e, n);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), o = 0; o < i.length; o++) {
          var f = i[o];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), a = f);
        }
        a && n.set(null, a);
      }
      i = t.instance, f = i.getAttribute("data-precedence"), o = n.get(f) || a, o === a && n.set(null, i), n.set(f, i), this.count++, a = wo.bind(this), i.addEventListener("load", a), i.addEventListener("error", a), o ? o.parentNode.insertBefore(i, o.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    }
  }
  var mr = {
    $$typeof: de,
    Provider: null,
    Consumer: null,
    _currentValue: ct,
    _currentValue2: ct,
    _threadCount: 0
  };
  function xx(e, t, n, a, i, o, f, h, S) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ci(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ci(0), this.hiddenUpdates = Ci(null), this.identifierPrefix = a, this.onUncaughtError = i, this.onCaughtError = o, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function ym(e, t, n, a, i, o, f, h, S, k, q, Z) {
    return e = new xx(
      e,
      t,
      n,
      f,
      S,
      k,
      q,
      Z,
      h
    ), t = 1, o === !0 && (t |= 24), o = Sn(3, null, null, t), e.current = o, o.stateNode = e, t = Nc(), t.refCount++, e.pooledCache = t, t.refCount++, o.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, jc(o), e;
  }
  function bm(e) {
    return e ? (e = Vi, e) : Vi;
  }
  function xm(e, t, n, a, i, o) {
    i = bm(i), a.context === null ? a.context = i : a.pendingContext = i, a = wl(t), a.payload = { element: n }, o = o === void 0 ? null : o, o !== null && (a.callback = o), n = Sl(e, a, t), n !== null && (zn(n, e, t), Fr(n, e, t));
  }
  function wm(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function gd(e, t) {
    wm(e, t), (e = e.alternate) && wm(e, t);
  }
  function Sm(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ti(e, 67108864);
      t !== null && zn(t, e, 67108864), gd(e, 67108864);
    }
  }
  function Tm(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Bn();
      t = ul(t);
      var n = ti(e, t);
      n !== null && zn(n, e, t), gd(e, t);
    }
  }
  var vr = !0;
  function wx(e, t, n, a) {
    var i = le.T;
    le.T = null;
    var o = pe.p;
    try {
      pe.p = 2, md(e, t, n, a);
    } finally {
      pe.p = o, le.T = i;
    }
  }
  function Sx(e, t, n, a) {
    var i = le.T;
    le.T = null;
    var o = pe.p;
    try {
      pe.p = 8, md(e, t, n, a);
    } finally {
      pe.p = o, le.T = i;
    }
  }
  function md(e, t, n, a) {
    if (vr) {
      var i = vd(a);
      if (i === null)
        Ff(
          e,
          t,
          a,
          gu,
          n
        ), _m(e, a);
      else if (Ex(
        i,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (_m(e, a), t & 4 && -1 < Tx.indexOf(e)) {
        for (; i !== null; ) {
          var o = Kl(i);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var f = Ua(o.pendingLanes);
                  if (f !== 0) {
                    var h = o;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; f; ) {
                      var S = 1 << 31 - Xt(f);
                      h.entanglements[1] |= S, f &= ~S;
                    }
                    Na(o), (et & 6) === 0 && (eu = Ft() + 500, ho(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = ti(o, 2), h !== null && zn(h, o, 2), au(), gd(o, 2);
            }
          if (o = vd(a), o === null && Ff(
            e,
            t,
            a,
            gu,
            n
          ), o === i) break;
          i = o;
        }
        i !== null && a.stopPropagation();
      } else
        Ff(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function vd(e) {
    return e = $l(e), yd(e);
  }
  var gu = null;
  function yd(e) {
    if (gu = null, e = ra(e), e !== null) {
      var t = p(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = g(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return gu = e, null;
  }
  function Em(e) {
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
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (_i()) {
          case va:
            return 2;
          case zi:
            return 8;
          case xn:
          case es:
            return 32;
          case Or:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var bd = !1, Dl = null, kl = null, Ul = null, So = /* @__PURE__ */ new Map(), To = /* @__PURE__ */ new Map(), Hl = [], Tx = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function _m(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Dl = null;
        break;
      case "dragenter":
      case "dragleave":
        kl = null;
        break;
      case "mouseover":
      case "mouseout":
        Ul = null;
        break;
      case "pointerover":
      case "pointerout":
        So.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        To.delete(t.pointerId);
    }
  }
  function Eo(e, t, n, a, i, o) {
    return e === null || e.nativeEvent !== o ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: o,
      targetContainers: [i]
    }, t !== null && (t = Kl(t), t !== null && Sm(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function Ex(e, t, n, a, i) {
    switch (t) {
      case "focusin":
        return Dl = Eo(
          Dl,
          e,
          t,
          n,
          a,
          i
        ), !0;
      case "dragenter":
        return kl = Eo(
          kl,
          e,
          t,
          n,
          a,
          i
        ), !0;
      case "mouseover":
        return Ul = Eo(
          Ul,
          e,
          t,
          n,
          a,
          i
        ), !0;
      case "pointerover":
        var o = i.pointerId;
        return So.set(
          o,
          Eo(
            So.get(o) || null,
            e,
            t,
            n,
            a,
            i
          )
        ), !0;
      case "gotpointercapture":
        return o = i.pointerId, To.set(
          o,
          Eo(
            To.get(o) || null,
            e,
            t,
            n,
            a,
            i
          )
        ), !0;
    }
    return !1;
  }
  function zm(e) {
    var t = ra(e.target);
    if (t !== null) {
      var n = p(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = g(n), t !== null) {
            e.blockedOn = t, Ql(e.priority, function() {
              Tm(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, Ql(e.priority, function() {
              Tm(n);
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
  function mu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = vd(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        Jl = a, n.target.dispatchEvent(a), Jl = null;
      } else
        return t = Kl(n), t !== null && Sm(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Cm(e, t, n) {
    mu(e) && n.delete(t);
  }
  function _x() {
    bd = !1, Dl !== null && mu(Dl) && (Dl = null), kl !== null && mu(kl) && (kl = null), Ul !== null && mu(Ul) && (Ul = null), So.forEach(Cm), To.forEach(Cm);
  }
  function vu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, bd || (bd = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      _x
    )));
  }
  var yu = null;
  function Nm(e) {
    yu !== e && (yu = e, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        yu === e && (yu = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], i = e[t + 2];
          if (typeof a != "function") {
            if (yd(a || n) === null)
              continue;
            break;
          }
          var o = Kl(n);
          o !== null && (e.splice(t, 3), t -= 3, Pc(
            o,
            {
              pending: !0,
              data: i,
              method: n.method,
              action: a
            },
            a,
            i
          ));
        }
      }
    ));
  }
  function yr(e) {
    function t(S) {
      return vu(S, e);
    }
    Dl !== null && vu(Dl, e), kl !== null && vu(kl, e), Ul !== null && vu(Ul, e), So.forEach(t), To.forEach(t);
    for (var n = 0; n < Hl.length; n++) {
      var a = Hl[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Hl.length && (n = Hl[0], n.blockedOn === null); )
      zm(n), n.blockedOn === null && Hl.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var i = n[a], o = n[a + 1], f = i[Wt] || null;
        if (typeof o == "function")
          f || Nm(n);
        else if (f) {
          var h = null;
          if (o && o.hasAttribute("formAction")) {
            if (i = o, f = o[Wt] || null)
              h = f.formAction;
            else if (yd(i) !== null) continue;
          } else h = f.action;
          typeof h == "function" ? n[a + 1] = h : (n.splice(a, 3), a -= 3), Nm(n);
        }
      }
  }
  function Am() {
    function e(o) {
      o.canIntercept && o.info === "react-transition" && o.intercept({
        handler: function() {
          return new Promise(function(f) {
            return i = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      i !== null && (i(), i = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var o = navigation.currentEntry;
        o && o.url != null && navigation.navigate(o.url, {
          state: o.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, i = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
      };
    }
  }
  function xd(e) {
    this._internalRoot = e;
  }
  bu.prototype.render = xd.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    var n = t.current, a = Bn();
    xm(n, a, e, t, null, null);
  }, bu.prototype.unmount = xd.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      xm(e.current, 2, null, e, null, null), au(), t[Nn] = null;
    }
  };
  function bu(e) {
    this._internalRoot = e;
  }
  bu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Gn();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Hl.length && t !== 0 && t < Hl[n].priority; n++) ;
      Hl.splice(n, 0, e), n === 0 && zm(e);
    }
  };
  var Om = r.version;
  if (Om !== "19.3.1")
    throw Error(
      u(
        527,
        Om,
        "19.3.1"
      )
    );
  pe.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = b(t), e = e !== null ? x(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var zx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: le,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var xu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!xu.isDisabled && xu.supportsFiber)
      try {
        ll = xu.inject(
          zx
        ), cn = xu;
      } catch {
      }
  }
  return zo.createRoot = function(e, t) {
    if (!c(e)) throw Error(u(299));
    var n = !1, a = "", i = bh, o = xh, f = wh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = ym(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      i,
      o,
      f,
      Am
    ), e[Nn] = t.current, $f(e), new xd(t);
  }, zo.hydrateRoot = function(e, t, n) {
    if (!c(e)) throw Error(u(299));
    var a = !1, i = "", o = bh, f = xh, h = wh, S = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (o = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (h = n.onRecoverableError), n.formState !== void 0 && (S = n.formState)), t = ym(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      i,
      S,
      o,
      f,
      h,
      Am
    ), t.context = bm(null), n = t.current, a = Bn(), a = ul(a), i = wl(a), i.callback = null, Sl(n, i, a), n = a, t.current.lanes = n, Ha(t, n), Na(t), e[Nn] = t.current, $f(e), new bu(t);
  }, zo.version = "19.3.1", zo;
}
var qm;
function Lx() {
  if (qm) return Sd.exports;
  qm = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (r) {
        console.error(r);
      }
  }
  return l(), Sd.exports = Bx(), Sd.exports;
}
var qx = Lx(), w = Zo();
const Yx = /* @__PURE__ */ Rx(w), Vx = /* @__PURE__ */ Ox({
  __proto__: null,
  default: Yx
}, [w]), Gx = (l) => (l.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function Xx(l, r, s = []) {
  if (r == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: Gx(l),
    size: 24,
    node: r,
    ...s.length > 0 ? { aliases: s } : {}
  };
}
const Qx = (l) => {
  let r = "", s = !1;
  for (const u of l) {
    if (u === "-" || u === "_" || u <= " ") {
      s = r.length > 0;
      continue;
    }
    r.length === 0 ? r += u.toLowerCase() : r += s ? u.toUpperCase() : u, s = !1;
  }
  return r;
}, Zx = (l) => {
  const r = Qx(l);
  return r.charAt(0).toUpperCase() + r.slice(1);
}, Jd = (...l) => {
  const r = /* @__PURE__ */ new Set();
  for (const s of l)
    if (typeof s == "string")
      for (const u of s.split(/\s+/))
        u && r.add(u);
  return [...r].join(" ");
}, br = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
function Cd(l) {
  return l != null;
}
function Kx(l, r = {}) {
  const s = r.attributeNames ?? {}, u = (T) => s[T] ?? T, c = l.size ?? l.width ?? br.width, p = l.size ?? l.height ?? br.height, g = l.aliases?.filter((T) => typeof T == "string" && T.trim() !== "").map((T) => `lucide-${T}`) ?? [], m = [...l.name ? [`lucide-${l.name}`] : [], ...g], y = r.className?.split(" ").filter(Boolean) ?? [], b = r.includeDefaultClasses === !1 ? Jd(...y) : Jd("lucide", ...m, ...y);
  let x = r.strokeWidth ?? br["stroke-width"];
  if (r.absoluteStrokeWidth) {
    const T = Number(x) * Number(l.size ?? l.width ?? br.width) / Number(r.size ?? r.width ?? br.width);
    Number.isFinite(T) && (x = T);
  }
  return [
    "svg",
    {
      ...Object.entries(br).reduce((T, [A, R]) => (T[u(A)] = R, T), {}),
      ..."color" in r && r.color && {
        [u("stroke")]: r.color
      },
      ..."size" in r && Cd(r.size) && {
        [u("width")]: r.size,
        [u("height")]: r.size
      },
      ..."width" in r && Cd(r.width) && {
        [u("width")]: r.width
      },
      ..."height" in r && Cd(r.height) && {
        [u("height")]: r.height
      },
      [u("stroke-width")]: x,
      ...b && {
        [u("class")]: b
      },
      [u("viewBox")]: `0 0 ${c} ${p}`,
      ...r.hasA11yProp === !1 ? {
        [u("aria-hidden")]: "true"
      } : {},
      ..."attributes" in r && r.attributes
    },
    l.node.map((T) => {
      const [A, R, M] = T, z = r.nonScalingStroke ? { [u("vector-effect")]: "non-scaling-stroke", ...R } : R;
      return M ? [A, z, M] : [A, z];
    })
  ];
}
function Ix(l, r = {}) {
  return Kx(l, {
    ...r,
    attributeNames: {
      ...r.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}
const Jx = (l) => {
  if (l == null || typeof l != "object")
    return !1;
  for (const r in l)
    if (Object.prototype.hasOwnProperty.call(l, r) && (r.startsWith("aria-") || r === "role" || r === "title") && l[r] != null)
      return !0;
  return !1;
}, $x = w.createContext({}), Fx = () => w.useContext($x), Wx = w.forwardRef(
  ({
    color: l,
    size: r,
    width: s,
    height: u,
    strokeWidth: c,
    absoluteStrokeWidth: p,
    nonScalingStroke: g,
    className: m = "",
    children: y,
    iconNode: b = [],
    icon: x = {
      node: b,
      aliases: [],
      size: 24
    },
    ...v
  }, T) => {
    const {
      size: A = 24,
      strokeWidth: R = 2,
      absoluteStrokeWidth: M = !1,
      nonScalingStroke: z = !1,
      color: E = "currentColor",
      className: N = ""
    } = Fx() ?? {}, I = Jx(v), [O, U, K = []] = Ix(x, {
      color: l ?? E,
      width: s ?? r ?? A,
      height: u ?? r ?? A,
      strokeWidth: c ?? R,
      absoluteStrokeWidth: p ?? M,
      nonScalingStroke: g ?? z,
      className: Jd(N, m),
      hasA11yProp: I,
      attributes: v
    });
    return w.createElement(
      O,
      {
        ref: T,
        ...U
      },
      [
        ...K.map(([G, X]) => w.createElement(G, X)),
        ...Array.isArray(y) ? y : [y]
      ]
    );
  }
);
function Oe(l, r = [], s = []) {
  const u = typeof l == "string" ? Xx(l, r, s) : l, c = w.forwardRef(
    ({ className: p, ...g }, m) => w.createElement(Wx, {
      ref: m,
      icon: u,
      className: p,
      ...g
    })
  );
  return u.name && (c.displayName = Zx(u.name)), c;
}
const Z2 = {
  name: "arrow-down",
  size: 24,
  node: [
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
  ]
};
Z2.node;
const K2 = Oe(Z2), I2 = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]
};
I2.node;
const J2 = Oe(I2), $2 = {
  name: "bed-double",
  size: 24,
  node: [
    ["path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8", key: "1k78r4" }],
    ["path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4", key: "fb3tl2" }],
    ["path", { d: "M12 4v6", key: "1dcgq2" }],
    ["path", { d: "M2 18h20", key: "ajqnye" }]
  ]
};
$2.node;
const Px = Oe($2), F2 = {
  name: "calendar-days",
  size: 24,
  node: [
    ["path", { d: "M8 2v3", key: "1ioesn" }],
    ["path", { d: "M16 2v3", key: "otl347" }],
    ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["path", { d: "M8 13h.01", key: "1sbv64" }],
    ["path", { d: "M12 13h.01", key: "y0uutt" }],
    ["path", { d: "M16 13h.01", key: "wip0gl" }],
    ["path", { d: "M8 17h.01", key: "p3bg7i" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }],
    ["path", { d: "M16 17h.01", key: "ql8jdd" }]
  ]
};
F2.node;
const W2 = Oe(F2), P2 = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
P2.node;
const ev = Oe(P2), tv = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
tv.node;
const e4 = Oe(tv), nv = {
  name: "circle-exclamation-point",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle", "circle-alert"]
};
nv.node;
const t4 = Oe(nv), av = {
  name: "circle-question-mark",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5", key: "1awbb0" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["help-circle", "circle-help"]
};
av.node;
const lv = Oe(av), iv = {
  name: "cloud-drizzle",
  size: 24,
  node: [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
    ["path", { d: "M8 19v1", key: "1dk2by" }],
    ["path", { d: "M8 14v1", key: "84yxot" }],
    ["path", { d: "M16 19v1", key: "v220m7" }],
    ["path", { d: "M16 14v1", key: "g12gj6" }],
    ["path", { d: "M12 21v1", key: "q8vafk" }],
    ["path", { d: "M12 16v1", key: "1mx6rx" }]
  ]
};
iv.node;
const n4 = Oe(iv), rv = {
  name: "cloud-lightning",
  size: 24,
  node: [
    ["path", { d: "M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973", key: "1cez44" }],
    ["path", { d: "m13 12-3 5h4l-3 5", key: "1t22er" }]
  ]
};
rv.node;
const Ym = Oe(rv), ov = {
  name: "cloud-rain",
  size: 24,
  node: [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
    ["path", { d: "M16 14v6", key: "1j4efv" }],
    ["path", { d: "M8 14v6", key: "17c4r9" }],
    ["path", { d: "M12 16v6", key: "c8a4gj" }]
  ]
};
ov.node;
const Vm = Oe(ov), sv = {
  name: "cloud-snow",
  size: 24,
  node: [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
    ["path", { d: "M8 15h.01", key: "a7atzg" }],
    ["path", { d: "M8 19h.01", key: "puxtts" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }],
    ["path", { d: "M12 21h.01", key: "h35vbk" }],
    ["path", { d: "M16 15h.01", key: "rnfrdf" }],
    ["path", { d: "M16 19h.01", key: "1vcnzz" }]
  ]
};
sv.node;
const Nd = Oe(sv), uv = {
  name: "cloud-sun",
  size: 24,
  node: [
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }],
    ["path", { d: "M15.947 12.65a4 4 0 0 0-5.925-4.128", key: "dpwdj0" }],
    ["path", { d: "M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6", key: "13v94r" }]
  ]
};
uv.node;
const Gm = Oe(uv), cv = {
  name: "cloud",
  size: 24,
  node: [["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9", key: "1dankx" }]]
};
cv.node;
const a4 = Oe(cv), fv = {
  name: "droplet",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7",
        key: "jbeoh6"
      }
    ]
  ]
};
fv.node;
const dv = Oe(fv), pv = {
  name: "fan",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618z",
        key: "17audj"
      }
    ],
    ["path", { d: "M12 12v.01", key: "u5ubse" }]
  ]
};
pv.node;
const l4 = Oe(pv), hv = {
  name: "flame",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
        key: "1slcih"
      }
    ]
  ]
};
hv.node;
const i4 = Oe(hv), gv = {
  name: "grip-vertical",
  size: 24,
  node: [
    ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }],
    ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }],
    ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }],
    ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
    ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
    ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]
  ]
};
gv.node;
const r4 = Oe(gv), mv = {
  name: "house",
  size: 24,
  node: [
    ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
    [
      "path",
      {
        d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
        key: "r6nss1"
      }
    ]
  ],
  aliases: ["home"]
};
mv.node;
const o4 = Oe(mv), vv = {
  name: "lamp",
  size: 24,
  node: [
    ["path", { d: "M12 12v6", key: "3ahymv" }],
    [
      "path",
      {
        d: "M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z",
        key: "1l7kg2"
      }
    ],
    [
      "path",
      { d: "M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z", key: "1mmzpi" }
    ]
  ]
};
vv.node;
const s4 = Oe(vv), yv = {
  name: "laptop",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z",
        key: "1pdavp"
      }
    ],
    ["path", { d: "M20.054 15.987H3.946", key: "14rxg9" }]
  ]
};
yv.node;
const u4 = Oe(yv), bv = {
  name: "leaf",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20",
        key: "1wjnjv"
      }
    ],
    ["path", { d: "M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13", key: "c1ejpn" }]
  ]
};
bv.node;
const c4 = Oe(bv), xv = {
  name: "lightbulb",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
        key: "1gvzjb"
      }
    ],
    ["path", { d: "M9 18h6", key: "x1upvd" }],
    ["path", { d: "M10 22h4", key: "ceow96" }]
  ]
};
xv.node;
const Xm = Oe(xv), wv = {
  name: "loader-circle",
  size: 24,
  node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  aliases: ["loader-2"]
};
wv.node;
const f4 = Oe(wv), Sv = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
Sv.node;
const d4 = Oe(Sv), Tv = {
  name: "moon",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
        key: "kfwtm"
      }
    ]
  ]
};
Tv.node;
const p4 = Oe(Tv), Ev = {
  name: "pencil",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        key: "1a8usu"
      }
    ],
    ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
  ]
};
Ev.node;
const _v = Oe(Ev), zv = {
  name: "play",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
        key: "10ikf1"
      }
    ]
  ]
};
zv.node;
const Cv = Oe(zv), Nv = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
Nv.node;
const Mu = Oe(Nv), Av = {
  name: "power",
  size: 24,
  node: [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
  ]
};
Av.node;
const Do = Oe(Av), Ov = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
Ov.node;
const h4 = Oe(Ov), Rv = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
Rv.node;
const jv = Oe(Rv), Mv = {
  name: "snowflake",
  size: 24,
  node: [
    ["path", { d: "m10 20-1.25-2.5L6 18", key: "18frcb" }],
    ["path", { d: "M10 4 8.75 6.5 6 6", key: "7mghy3" }],
    ["path", { d: "m14 20 1.25-2.5L18 18", key: "1chtki" }],
    ["path", { d: "m14 4 1.25 2.5L18 6", key: "1b4wsy" }],
    ["path", { d: "m17 21-3-6h-4", key: "15hhxa" }],
    ["path", { d: "m17 3-3 6 1.5 3", key: "11697g" }],
    ["path", { d: "M2 12h6.5L10 9", key: "kv9z4n" }],
    ["path", { d: "m20 10-1.5 2 1.5 2", key: "1swlpi" }],
    ["path", { d: "M22 12h-6.5L14 15", key: "1mxi28" }],
    ["path", { d: "m4 10 1.5 2L4 14", key: "k9enpj" }],
    ["path", { d: "m7 21 3-6-1.5-3", key: "j8hb9u" }],
    ["path", { d: "m7 3 3 6h4", key: "1otusx" }]
  ]
};
Mv.node;
const g4 = Oe(Mv), Dv = {
  name: "sofa",
  size: 24,
  node: [
    ["path", { d: "M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3", key: "1dgpiv" }],
    [
      "path",
      {
        d: "M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",
        key: "xacw8m"
      }
    ],
    ["path", { d: "M4 18v2", key: "jwo5n2" }],
    ["path", { d: "M20 18v2", key: "1ar1qi" }],
    ["path", { d: "M12 4v9", key: "oqhhn3" }]
  ]
};
Dv.node;
const m4 = Oe(Dv), kv = {
  name: "sprout",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3",
        key: "139s4v"
      }
    ],
    ["path", { d: "M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4", key: "1dlkgp" }],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]
};
kv.node;
const v4 = Oe(kv), Uv = {
  name: "sun",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
    ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
    ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
  ]
};
Uv.node;
const $d = Oe(Uv), Hv = {
  name: "thermometer",
  size: 24,
  node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0", key: "1qwqy4" }]]
};
Hv.node;
const Yo = Oe(Hv), Bv = {
  name: "trash",
  size: 24,
  node: [
    ["path", { d: "M10 11v6", key: "nco0om" }],
    ["path", { d: "M14 11v6", key: "outv1u" }],
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
  ],
  aliases: ["trash-2"]
};
Bv.node;
const x0 = Oe(Bv), Lv = {
  name: "tree-pine",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z",
        key: "1r03ky"
      }
    ],
    ["path", { d: "M12 22v-3", key: "kmzjlo" }]
  ]
};
Lv.node;
const w0 = Oe(Lv), qv = {
  name: "triangle-exclamation-point",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq"
      }
    ],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["alert-triangle", "triangle-alert"]
};
qv.node;
const y4 = Oe(qv), Yv = {
  name: "user-round",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
    ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
  ],
  aliases: ["user-2"]
};
Yv.node;
const Qm = Oe(Yv), Vv = {
  name: "wind",
  size: 24,
  node: [
    ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
    ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
    ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
  ]
};
Vv.node;
const Du = Oe(Vv), Gv = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
Gv.node;
const b4 = Oe(Gv), Xv = {
  name: "zap",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",
        key: "1v7up4"
      }
    ]
  ]
};
Xv.node;
const ko = Oe(Xv);
function x4(l = (r) => requestAnimationFrame(r)) {
  let r, s, u = "waiting";
  const c = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
  return {
    getHass() {
      if (!r) throw new Error("Home Assistant is not connected");
      return r;
    },
    getEntity: (m) => r?.states[m],
    getReady: () => u,
    subscribeReady(m) {
      return p.add(m), () => {
        p.delete(m);
      };
    },
    subscribe(m, y) {
      let b = c.get(m);
      return b || c.set(m, b = /* @__PURE__ */ new Set()), b.add(y), () => {
        b.delete(y), b.size || c.delete(m);
      };
    },
    setHass(m) {
      const y = r;
      r = m;
      for (const x of c.keys())
        y?.states[x] !== m.states[x] && g.add(x);
      const b = `${m.user.id}:${m.user.is_admin}`;
      u !== b && (u = b, p.forEach((x) => x())), g.size && s === void 0 && (s = l(() => {
        s = void 0;
        const x = [...g];
        g.clear(), x.forEach((v) => c.get(v)?.forEach((T) => T()));
      }));
    }
  };
}
const Rt = x4();
function ja(l) {
  return w.useSyncExternalStore(
    w.useCallback((r) => Rt.subscribe(l, r), [l]),
    w.useCallback(() => Rt.getEntity(l), [l])
  );
}
function w4() {
  return w.useSyncExternalStore(Rt.subscribeReady, Rt.getReady) !== "waiting";
}
function S4(l) {
  const r = JSON.parse(l);
  let s = [];
  return {
    subscribe(u) {
      const c = r.map((p) => Rt.subscribe(p, u));
      return () => c.forEach((p) => p());
    },
    getSnapshot() {
      const u = r.map((c) => Rt.getEntity(c));
      return (u.length !== s.length || u.some((c, p) => c !== s[p])) && (s = u), s;
    }
  };
}
function Ko(l) {
  const r = JSON.stringify(l), s = w.useMemo(() => S4(r), [r]);
  return w.useSyncExternalStore(s.subscribe, s.getSnapshot);
}
function Ti(l, r, s = {}, u) {
  return Rt.getHass().callService(l, r, s, u);
}
function wi(l) {
  return Rt.getHass().callWS(l);
}
function T4(l, r) {
  return Rt.getHass().connection.subscribeMessage(l, r);
}
function E4(l) {
  return l.entities.map((r) => ({
    entity_id: r.ei,
    area_id: r.ai,
    device_id: r.di,
    entity_category: r.ec === void 0 ? null : l.entity_categories[r.ec],
    hidden_by: r.hb ? "user" : null
  }));
}
let wu, Fd;
function _4() {
  return Fd;
}
function z4() {
  return wu ?? (wu = Promise.all([
    wi({ type: "config/area_registry/list" }),
    wi({ type: "config/entity_registry/list_for_display" }).then(E4).catch(() => wi({ type: "config/entity_registry/list" })),
    wi({ type: "config/device_registry/list" })
  ]).then(([l, r, s]) => (Fd = { areas: l, entities: r, devices: s }, Fd)).catch((l) => {
    throw wu = void 0, l;
  })), wu;
}
function C4(l = navigator) {
  return l.hardwareConcurrency !== void 0 && l.hardwareConcurrency <= 4 || l.deviceMemory !== void 0 && l.deviceMemory <= 2;
}
function Qv(l) {
  return l === "auto" ? C4() : l === "on";
}
function Zm(l, r) {
  const s = new Map(r.entities.map((E) => [E.entity_id, E])), u = new Map(r.devices.map((E) => [E.id, E])), c = Object.values(l).filter((E) => {
    const N = s.get(E.entity_id);
    return !N?.entity_category && !N?.hidden_by && !N?.disabled_by;
  }).sort((E, N) => E.entity_id.localeCompare(N.entity_id, "en")), p = (E) => E.entity_id.split(".")[0], g = /* @__PURE__ */ new Map();
  for (const E of c) {
    const N = s.get(E.entity_id)?.device_id;
    if (N) {
      const I = g.get(N) ?? [];
      I.push(E), g.set(N, I);
    }
  }
  const m = (E, N, I = {}) => ({
    id: `${N}:${E.entity_id}`,
    type: N,
    entity: E.entity_id,
    size: "s",
    accent: "auto",
    ...I
  }), y = (E, N, I) => ({ id: E, title: N, widgets: I }), b = c.filter((E) => p(E) === "climate").map((E) => m(E, "climate")), x = [], v = /* @__PURE__ */ new Set();
  for (const E of c.filter((N) => ["light", "switch"].includes(p(N)))) {
    const N = s.get(E.entity_id)?.device_id;
    if (!N || v.has(N)) continue;
    const I = g.get(N) ?? [];
    I.find((U) => U.entity_id.endsWith("_current_consumption")) && (v.add(N), x.push(m(E, "power", { size: "m", entities: I.filter((U) => /_(current_consumption|today_s_consumption|this_month_s_consumption)$/.test(U.entity_id)).map((U) => U.entity_id) })));
  }
  const T = c.filter((E) => p(E) === "sensor" && /_(today_s_consumption|this_month_s_consumption)$/.test(E.entity_id)).map((E) => E.entity_id);
  T.length && x.push({ id: "energy-summary", type: "energy-summary", title: "Energy overview", entities: T, size: "m", accent: "auto" });
  const A = l["input_boolean.holiday_mode"], R = [
    ...A && c.includes(A) ? [m(A, "holiday", { size: "m", entities: ["input_datetime.holiday_start", "input_datetime.holiday_end", "input_datetime.holiday_return"].filter((E) => E in l) })] : [],
    ...c.filter((E) => p(E) === "script").map((E) => m(E, "script", { size: "m" }))
  ], z = [{
    id: "home",
    title: "Home",
    icon: "mdi:home",
    sections: [y("climate", "Climate", b), y("power", "Power", x), y("actions", "Modes & actions", R), y("automations", "Automations", c.filter((E) => p(E) === "automation").map((E) => m(E, "automation")))].filter((E) => E.widgets.length)
  }];
  for (const E of r.areas) {
    const N = c.filter((O) => {
      const U = s.get(O.entity_id);
      return (U?.area_id ?? u.get(U?.device_id ?? "")?.area_id) === E.area_id;
    });
    if (!N.length) continue;
    const I = N.filter((O) => ["climate", "light", "switch"].includes(p(O)) || p(O) === "sensor" && ["power", "energy", "temperature", "humidity"].includes(O.attributes.device_class ?? ""));
    z.push({
      id: `area:${E.area_id}`,
      title: E.name,
      icon: E.icon ?? void 0,
      areaId: E.area_id,
      sections: [y(`area:${E.area_id}:devices`, "Room controls", I.map((O) => m(O, p(O), { id: `area:${E.area_id}:${O.entity_id}` })))]
    });
  }
  return { version: 1, palette: "frost", lite: "auto", views: z };
}
const S0 = ["climate", "light", "switch", "toggle", "automation", "power", "energy-summary", "weather", "sensor", "script", "scene", "holiday", "presence"], N4 = "pinea_dashboard_layout_updated", xr = (l) => typeof l == "object" && l !== null && !Array.isArray(l), Co = (l) => l === void 0 || typeof l == "string";
function Km(l) {
  return !xr(l) || l.version !== 1 || typeof l.palette != "string" || !["frost", "fairway", "canopy", "ember", "sand"].includes(l.palette) || typeof l.lite != "string" || !["auto", "on", "off"].includes(l.lite) || !Array.isArray(l.views) ? !1 : l.views.every((r) => xr(r) && typeof r.id == "string" && typeof r.title == "string" && Co(r.icon) && Co(r.areaId) && Array.isArray(r.sections) && r.sections.every(
    (s) => xr(s) && typeof s.id == "string" && typeof s.title == "string" && Co(s.icon) && Array.isArray(s.widgets) && s.widgets.every(
      (u) => xr(u) && typeof u.id == "string" && S0.some((c) => c === u.type) && typeof u.size == "string" && ["s", "m", "l"].includes(u.size) && typeof u.accent == "string" && ["auto", "blue", "green", "yellow", "amber", "red"].includes(u.accent) && Co(u.entity) && Co(u.title) && (u.entities === void 0 || Array.isArray(u.entities) && u.entities.every((c) => typeof c == "string")) && (u.options === void 0 || xr(u.options))
    )
  ));
}
function A4(l) {
  return {
    async load() {
      const r = await l.get();
      if (!xr(r) || !("layout" in r)) throw new Error("Invalid layout response");
      if (r.layout === null) return null;
      if (!Km(r.layout)) throw new Error("Saved layout is invalid");
      return r.layout;
    },
    async save(r) {
      if (!Km(r)) throw new Error("Invalid layout");
      await l.set(r);
    },
    subscribe: l.subscribe
  };
}
const Ad = A4({
  get: () => wi({ type: "pinea_dashboard/layout/get" }),
  set: (l) => wi({ type: "pinea_dashboard/layout/set", layout: l }),
  subscribe: (l) => Rt.getHass().connection.subscribeEvents(l, N4)
});
function Im(l, r, s) {
  const u = l.findIndex((g) => g.id === r);
  if (u < 0 || !Number.isInteger(s)) return l;
  const c = Math.max(0, Math.min(l.length - 1, s));
  if (u === c) return l;
  const p = [...l];
  return p.splice(c, 0, ...p.splice(u, 1)), p;
}
function O4(l, r) {
  return r.type === "reset" ? r.layout : r.type === "settings" ? { ...l, ...r.patch } : r.type === "view/add" ? l.views.some((s) => s.id === r.view.id) ? l : { ...l, views: [...l.views, r.view] } : r.type === "view/move" ? { ...l, views: Im(l.views, r.id, r.to) } : r.type === "view/remove" ? l.views.length < 2 ? l : { ...l, views: l.views.filter((s) => s.id !== r.id) } : r.type === "view/rename" ? { ...l, views: l.views.map((s) => s.id === r.id && r.title.trim() ? { ...s, title: r.title.trim() } : s) } : { ...l, views: l.views.map((s) => s.id !== r.view ? s : r.type === "section/add" ? s.sections.some((u) => u.id === r.section.id) ? s : { ...s, sections: [...s.sections, r.section] } : r.type === "section/remove" ? { ...s, sections: s.sections.filter((u) => u.id !== r.id) } : r.type === "section/rename" ? { ...s, sections: s.sections.map((u) => u.id === r.id && r.title.trim() ? { ...u, title: r.title.trim() } : u) } : { ...s, sections: s.sections.map((u) => {
    if (u.id !== r.section) return u;
    let c = u.widgets;
    return r.type === "widget/add" && !c.some((p) => p.id === r.widget.id) && (c = [...c, r.widget]), r.type === "widget/remove" && (c = c.filter((p) => p.id !== r.id)), r.type === "widget/move" && (c = Im(c, r.id, r.to)), r.type === "widget/update" && (c = c.map((p) => p.id === r.id ? { ...p, ...r.patch } : p)), c === u.widgets ? u : { ...u, widgets: c };
  }) }) };
}
const No = { radius: "1rem" }, T0 = [
  {
    name: "frost",
    label: "Frost",
    product: "Pinea · Tree Farm OS",
    description: "Night conifer graphite with one cold frost-blue accent.",
    mode: "dark",
    vars: {
      ...No,
      background: "#0e171f",
      foreground: "#eaf1f5",
      card: "#16212a",
      "card-foreground": "#eaf1f5",
      popover: "#1f2b34",
      "popover-foreground": "#eaf1f5",
      primary: "#9de0fb",
      "primary-foreground": "#0f2a3a",
      secondary: "#2b3741",
      "secondary-foreground": "#eaf1f5",
      muted: "#1f2b34",
      "muted-foreground": "#8c99a3",
      accent: "#2b3741",
      "accent-foreground": "#eaf1f5",
      destructive: "#f2867a",
      border: "#ffffff14",
      input: "#ffffff1f",
      ring: "#9de0fb",
      "chart-1": "#9de0fb",
      "chart-2": "#5fafdf",
      "chart-3": "#d7dee3",
      "chart-4": "#6e7a84",
      "chart-5": "#2b3741",
      sidebar: "#111b24",
      "sidebar-foreground": "#eaf1f5",
      "sidebar-primary": "#9de0fb",
      "sidebar-primary-foreground": "#0f2a3a",
      "sidebar-accent": "#4c5760",
      "sidebar-accent-foreground": "#eaf1f5",
      "sidebar-border": "#ffffff14",
      "sidebar-ring": "#9de0fb",
      "surface-1": "#16212a",
      "surface-2": "#27343c",
      "surface-3": "#333e47",
      track: "#2b3741",
      glass: "#ffffff12",
      "glass-border": "#ffffff2e",
      "primary-deep": "#5fafdf",
      "primary-soft": "#d4eefc",
      warning: "#f5c76b",
      poster: "#617482",
      "poster-foreground": "#f2f6f8"
    }
  },
  {
    name: "fairway",
    label: "Fairway",
    product: "Fairo · Golf course OS",
    description: "Deep turf greens lit by a chartreuse lime.",
    mode: "dark",
    vars: {
      ...No,
      background: "#0c1a0d",
      foreground: "#eef5e6",
      card: "#142416",
      "card-foreground": "#eef5e6",
      popover: "#1e3020",
      "popover-foreground": "#eef5e6",
      primary: "#c7ed48",
      "primary-foreground": "#16240a",
      secondary: "#26392a",
      "secondary-foreground": "#eef5e6",
      muted: "#1e3020",
      "muted-foreground": "#93a68f",
      accent: "#26392a",
      "accent-foreground": "#eef5e6",
      destructive: "#f2867a",
      border: "#ffffff14",
      input: "#ffffff1f",
      ring: "#c7ed48",
      "chart-1": "#c7ed48",
      "chart-2": "#7fb83a",
      "chart-3": "#dce6d4",
      "chart-4": "#6e8069",
      "chart-5": "#26392a",
      sidebar: "#0f1f10",
      "sidebar-foreground": "#eef5e6",
      "sidebar-primary": "#c7ed48",
      "sidebar-primary-foreground": "#16240a",
      "sidebar-accent": "#3a4a3a",
      "sidebar-accent-foreground": "#eef5e6",
      "sidebar-border": "#ffffff14",
      "sidebar-ring": "#c7ed48",
      "surface-1": "#142416",
      "surface-2": "#1e3020",
      "surface-3": "#26392a",
      track: "#26392a",
      glass: "#ffffff10",
      "glass-border": "#ffffff2a",
      "primary-deep": "#7fb83a",
      "primary-soft": "#e3f6a6",
      warning: "#f5c76b",
      poster: "#6f816b",
      "poster-foreground": "#f1f5ee"
    }
  },
  {
    name: "canopy",
    label: "Canopy",
    product: "Silvae · Reforestation OS",
    description: "Moss-black forest floor with a leafy lime accent.",
    mode: "dark",
    vars: {
      ...No,
      background: "#0a120b",
      foreground: "#eef3ea",
      card: "#121c13",
      "card-foreground": "#eef3ea",
      popover: "#1b281c",
      "popover-foreground": "#eef3ea",
      primary: "#c9ef4a",
      "primary-foreground": "#16240a",
      secondary: "#233224",
      "secondary-foreground": "#eef3ea",
      muted: "#1b281c",
      "muted-foreground": "#90a08c",
      accent: "#233224",
      "accent-foreground": "#eef3ea",
      destructive: "#f2867a",
      border: "#ffffff14",
      input: "#ffffff1f",
      ring: "#c9ef4a",
      "chart-1": "#c9ef4a",
      "chart-2": "#4fae5e",
      "chart-3": "#dce4d8",
      "chart-4": "#6c7c69",
      "chart-5": "#233224",
      sidebar: "#0d170e",
      "sidebar-foreground": "#eef3ea",
      "sidebar-primary": "#c9ef4a",
      "sidebar-primary-foreground": "#16240a",
      "sidebar-accent": "#3a463a",
      "sidebar-accent-foreground": "#eef3ea",
      "sidebar-border": "#ffffff14",
      "sidebar-ring": "#c9ef4a",
      "surface-1": "#121c13",
      "surface-2": "#1b281c",
      "surface-3": "#233224",
      track: "#233224",
      glass: "#ffffff10",
      "glass-border": "#ffffff2a",
      "primary-deep": "#4fae5e",
      "primary-soft": "#e4f7a9",
      warning: "#f5c76b",
      poster: "#98a792",
      "poster-foreground": "#162012"
    }
  },
  {
    name: "ember",
    label: "Ember",
    product: "Hearth · Home OS",
    description: "Warm walnut darks with an amber glow, for home control.",
    mode: "dark",
    vars: {
      ...No,
      background: "#17120d",
      foreground: "#f6ebdd",
      card: "#221a12",
      "card-foreground": "#f6ebdd",
      popover: "#2e2419",
      "popover-foreground": "#f6ebdd",
      primary: "#f2b25c",
      "primary-foreground": "#2a1806",
      secondary: "#3a2e21",
      "secondary-foreground": "#f6ebdd",
      muted: "#2e2419",
      "muted-foreground": "#b09b83",
      accent: "#3a2e21",
      "accent-foreground": "#f6ebdd",
      destructive: "#f2867a",
      border: "#ffffff14",
      input: "#ffffff1f",
      ring: "#f2b25c",
      "chart-1": "#f2b25c",
      "chart-2": "#d9823b",
      "chart-3": "#ead9c2",
      "chart-4": "#8a7660",
      "chart-5": "#3a2e21",
      sidebar: "#1b150f",
      "sidebar-foreground": "#f6ebdd",
      "sidebar-primary": "#f2b25c",
      "sidebar-primary-foreground": "#2a1806",
      "sidebar-accent": "#4a3c2c",
      "sidebar-accent-foreground": "#f6ebdd",
      "sidebar-border": "#ffffff14",
      "sidebar-ring": "#f2b25c",
      "surface-1": "#221a12",
      "surface-2": "#2e2419",
      "surface-3": "#3a2e21",
      track: "#3a2e21",
      glass: "#ffffff10",
      "glass-border": "#ffffff2a",
      "primary-deep": "#d9823b",
      "primary-soft": "#fbe1b8",
      warning: "#f5c76b",
      poster: "#d9c7ae",
      "poster-foreground": "#2a2016"
    }
  },
  {
    name: "sand",
    label: "Sand",
    product: "Hearth · Home OS (day)",
    description: "Beige linen daylight with the same amber accent.",
    mode: "light",
    vars: {
      ...No,
      background: "#f4ece0",
      foreground: "#2a2016",
      card: "#fbf6ef",
      "card-foreground": "#2a2016",
      popover: "#fffdf9",
      "popover-foreground": "#2a2016",
      primary: "#e9a24a",
      "primary-foreground": "#2a1806",
      secondary: "#eadfcf",
      "secondary-foreground": "#2a2016",
      muted: "#eadfcf",
      "muted-foreground": "#6f604e",
      accent: "#e4d6c2",
      "accent-foreground": "#2a2016",
      destructive: "#c4493b",
      border: "#2a20161a",
      input: "#2a201629",
      ring: "#e9a24a",
      "chart-1": "#e9a24a",
      "chart-2": "#b8692a",
      "chart-3": "#2a2016",
      "chart-4": "#a8957f",
      "chart-5": "#e4d6c2",
      sidebar: "#efe5d6",
      "sidebar-foreground": "#2a2016",
      "sidebar-primary": "#e9a24a",
      "sidebar-primary-foreground": "#2a1806",
      "sidebar-accent": "#e0d1bb",
      "sidebar-accent-foreground": "#2a2016",
      "sidebar-border": "#2a20161a",
      "sidebar-ring": "#e9a24a",
      "surface-1": "#fbf6ef",
      "surface-2": "#f1e7d9",
      "surface-3": "#e7dac8",
      track: "#e4d6c2",
      glass: "#ffffffb3",
      "glass-border": "#ffffffe6",
      "primary-deep": "#b8692a",
      "primary-soft": "#fbe1b8",
      warning: "#b8692a",
      poster: "#d9c7ae",
      "poster-foreground": "#2a2016"
    }
  }
];
function Su(l) {
  const r = T0.find((s) => s.name === l).vars;
  return Object.fromEntries(["primary", "primary-deep", "primary-soft", "primary-foreground"].map((s) => [`--${s}`, r[s]]));
}
const Er = {
  auto: {},
  blue: Su("frost"),
  green: Su("fairway"),
  yellow: Su("canopy"),
  amber: Su("ember"),
  red: { "--primary": "var(--destructive)", "--primary-deep": "var(--destructive)", "--primary-soft": "var(--destructive)", "--primary-foreground": T0[0].vars["primary-foreground"] }
}, R4 = {
  "mdi:home": o4,
  "mdi:sofa": m4,
  "mdi:bed": Px,
  "mdi:mushroom": v4,
  "mdi:laptop": u4,
  "mdi:balcony": c4,
  "mdi:pine-tree": w0,
  "mdi:lightbulb": Xm,
  "mdi:power": Do,
  "mdi:thermometer": Yo,
  "mdi:weather-sunny": $d,
  "mdi:account": Qm,
  "mdi:flash": ko,
  climate: Du,
  light: Xm,
  switch: Do,
  toggle: Do,
  automation: jv,
  holiday: W2,
  sensor: Yo,
  power: ko,
  "energy-summary": ko,
  weather: $d,
  presence: Qm,
  script: Cv,
  scene: s4
};
function Vo({ name: l, className: r }) {
  const s = R4[l ?? ""] ?? lv;
  return /* @__PURE__ */ d.jsx(s, { "aria-hidden": "true", className: r ?? "size-5", strokeWidth: 1.6 });
}
function Vu() {
  return typeof window < "u";
}
function qn(l) {
  return E0(l) ? (l.nodeName || "").toLowerCase() : "#document";
}
function Pn(l) {
  var r;
  return (l == null || (r = l.ownerDocument) == null ? void 0 : r.defaultView) || window;
}
function j4(l) {
  var r;
  return (r = (E0(l) ? l.ownerDocument : l.document) || window.document) == null ? void 0 : r.documentElement;
}
function E0(l) {
  return Vu() ? l instanceof Node || l instanceof Pn(l).Node : !1;
}
function wr(l) {
  return Vu() ? l instanceof Element || l instanceof Pn(l).Element : !1;
}
function Jt(l) {
  return Vu() ? l instanceof HTMLElement || l instanceof Pn(l).HTMLElement : !1;
}
function Si(l) {
  return !Vu() || typeof ShadowRoot > "u" ? !1 : l instanceof ShadowRoot || l instanceof Pn(l).ShadowRoot;
}
function M4(l) {
  const {
    overflow: r,
    overflowX: s,
    overflowY: u,
    display: c
  } = Io(l);
  return /auto|scroll|overlay|hidden|clip/.test(r + u + s) && c !== "inline" && c !== "contents";
}
function Ou(l) {
  return /^(html|body|#document)$/.test(qn(l));
}
function Io(l) {
  return Pn(l).getComputedStyle(l);
}
function Wd(l) {
  if (qn(l) === "html")
    return l;
  const r = (
    // Step into the shadow DOM of the parent of a slotted node.
    l.assignedSlot || // DOM Element detected.
    l.parentNode || // ShadowRoot detected.
    Si(l) && l.host || // Fallback.
    j4(l)
  );
  return Si(r) ? r.host : r;
}
const _0 = {
  ...Vx
}, Jm = {};
function ma(l, r) {
  const s = w.useRef(Jm);
  return s.current === Jm && (s.current = l(r)), s;
}
const Od = _0.useInsertionEffect, D4 = (
  // React 17 doesn't have useInsertionEffect.
  Od && // Preact replaces useInsertionEffect with useLayoutEffect and fires too late.
  Od !== _0.useLayoutEffect ? Od : (l) => l()
);
function Ue(l) {
  const r = ma(k4).current;
  return r.next = l, D4(r.effect), r.trampoline;
}
function k4() {
  const l = {
    next: void 0,
    callback: U4,
    trampoline: (...r) => l.callback?.(...r),
    effect: () => {
      l.callback = l.next;
    }
  };
  return l;
}
function U4() {
}
const H4 = () => {
}, Le = typeof document < "u" ? w.useLayoutEffect : H4;
function Pd(l, r) {
  if (l && !r)
    return l;
  if (!l && r)
    return r;
  if (l || r)
    return {
      ...l,
      ...r
    };
}
const Zv = {};
function Gu(l, r, s, u, c) {
  if (!s && !u && !l)
    return ku(r);
  let p = ku(l);
  return r && (p = Ru(p, r)), s && (p = Ru(p, s)), u && (p = Ru(p, u)), p;
}
function B4(l) {
  if (l.length === 0)
    return Zv;
  if (l.length === 1)
    return ku(l[0]);
  let r = ku(l[0]);
  for (let s = 1; s < l.length; s += 1)
    r = Ru(r, l[s]);
  return r;
}
function ku(l) {
  return Iv(l) ? {
    ...l(Zv)
  } : L4(l);
}
function Ru(l, r) {
  return Iv(r) ? r(l) : q4(l, r);
}
function L4(l) {
  const r = {
    ...l
  };
  for (const s in r) {
    const u = r[s];
    Kv(s, u) && (r[s] = Jv(u));
  }
  return r;
}
function q4(l, r) {
  if (!r)
    return l;
  for (const s in r) {
    const u = r[s];
    switch (s) {
      case "style": {
        l[s] = Pd(l.style, u);
        break;
      }
      case "className": {
        l[s] = $v(l.className, u);
        break;
      }
      default:
        Kv(s, u) ? l[s] = Y4(l[s], u) : l[s] = u;
    }
  }
  return l;
}
function Kv(l, r) {
  const s = l.charCodeAt(0), u = l.charCodeAt(1), c = l.charCodeAt(2);
  return s === 111 && u === 110 && c >= 65 && c <= 90 && (typeof r == "function" || typeof r > "u");
}
function Iv(l) {
  return typeof l == "function";
}
function Y4(l, r) {
  return r ? l ? (...s) => {
    const u = s[0];
    if (Fv(u)) {
      const p = u;
      Uu(p);
      const g = r(...s);
      return p.baseUIHandlerPrevented || l?.(...s), g;
    }
    const c = r(...s);
    return l?.(...s), c;
  } : Jv(r) : l;
}
function Jv(l) {
  return l && ((...r) => {
    const s = r[0];
    return Fv(s) && Uu(s), l(...r);
  });
}
function Uu(l) {
  return l.preventBaseUIHandler = () => {
    l.baseUIHandlerPrevented = !0;
  }, l;
}
function $v(l, r) {
  return r ? l ? r + " " + l : r : l;
}
function Fv(l) {
  return l != null && typeof l == "object" && "nativeEvent" in l;
}
function V4(l, r) {
  return function(u, ...c) {
    const p = new URL(l);
    return p.searchParams.set("code", u.toString()), c.forEach((g) => p.searchParams.append("args[]", g)), `${r} error #${u}; visit ${p} for the full message.`;
  };
}
const Cr = V4("https://base-ui.com/production-error", "Base UI"), Wv = /* @__PURE__ */ w.createContext(void 0);
function z0(l = !1) {
  const r = w.useContext(Wv);
  if (r === void 0 && !l)
    throw new Error(Cr(16));
  return r;
}
function G4(l) {
  const {
    focusableWhenDisabled: r,
    disabled: s,
    composite: u = !1,
    tabIndex: c = 0,
    isNativeButton: p
  } = l, g = u && r !== !1, m = u && r === !1;
  return {
    props: w.useMemo(() => {
      const b = {
        // allow Tabbing away from focusableWhenDisabled elements
        onKeyDown(x) {
          s && r && x.key !== "Tab" && x.preventDefault();
        }
      };
      return u || (b.tabIndex = c, !p && s && (b.tabIndex = r ? c : -1)), (p && (r || g) || !p && s) && (b["aria-disabled"] = s), p && (!r || m) && (b.disabled = s), b;
    }, [u, s, r, g, m, p, c])
  };
}
function Dt(l) {
  return l?.ownerDocument || document;
}
function Rd(l, r, {
  detail: s = 0,
  pointerType: u = ""
} = {}) {
  l.dispatchEvent(new (Pn(l)).PointerEvent("click", {
    bubbles: !0,
    cancelable: !0,
    composed: !0,
    detail: s,
    pointerType: u,
    shiftKey: r.shiftKey,
    ctrlKey: r.ctrlKey,
    altKey: r.altKey,
    metaKey: r.metaKey
  }));
}
function Xu(l = {}) {
  const {
    disabled: r = !1,
    focusableWhenDisabled: s,
    tabIndex: u = 0,
    native: c = !0,
    composite: p
  } = l, g = w.useRef(null), m = z0(!0), y = p ?? m !== void 0, {
    props: b
  } = G4({
    focusableWhenDisabled: s,
    disabled: r,
    composite: y,
    tabIndex: u,
    isNativeButton: c
  }), x = w.useCallback(() => {
    const A = g.current;
    jd(A) && y && r && b.disabled === void 0 && A.disabled && (A.disabled = !1);
  }, [r, b.disabled, y]);
  Le(x, [x]);
  const v = w.useCallback((A = {}) => {
    const {
      onClick: R,
      onMouseDown: M,
      onKeyUp: z,
      onKeyDown: E,
      onPointerDown: N,
      ...I
    } = A;
    return Gu({
      onClick(O) {
        if (r) {
          O.preventDefault();
          return;
        }
        R?.(O);
      },
      onMouseDown(O) {
        r || M?.(O);
      },
      onKeyDown(O) {
        if (r || (Uu(O), E?.(O), O.baseUIHandlerPrevented))
          return;
        const U = O.target === O.currentTarget, K = O.currentTarget, G = jd(K), X = !c && X4(K), W = U && (c ? G : !X), P = O.key === "Enter", V = O.key === " ", ee = K.getAttribute("role"), ue = ee?.startsWith("menuitem") || ee === "option" || ee === "gridcell";
        if (U && y && V) {
          if (O.defaultPrevented && ue)
            return;
          O.preventDefault(), (!c || G) && (O.preventBaseUIHandler(), Rd(K, O));
          return;
        }
        if (!W || c || !V && !P) {
          U && X && V && O.preventDefault();
          return;
        }
        O.defaultPrevented || (O.preventDefault(), P && (O.preventBaseUIHandler(), Rd(K, O)));
      },
      onKeyUp(O) {
        if (!r) {
          if (Uu(O), z?.(O), O.target === O.currentTarget && c && y && jd(O.currentTarget) && O.key === " ") {
            O.preventDefault();
            return;
          }
          O.baseUIHandlerPrevented || O.target === O.currentTarget && !c && !y && !O.defaultPrevented && O.key === " " && (O.preventBaseUIHandler(), Rd(O.currentTarget, O));
        }
      },
      onPointerDown(O) {
        if (r) {
          O.preventDefault();
          return;
        }
        N?.(O);
      }
    }, c ? {
      type: "button"
    } : {
      role: "button"
    }, b, I);
  }, [r, b, y, c]), T = Ue((A) => {
    g.current = A, x();
  });
  return {
    getButtonProps: v,
    buttonRef: T
  };
}
function jd(l) {
  return Jt(l) && l.tagName === "BUTTON";
}
function X4(l) {
  return Jt(l) && l.tagName === "A" && !!l.href;
}
function _r(l, r, s, u) {
  const c = ma(Pv).current;
  return Z4(c, l, r, s, u) && ey(c, [l, r, s, u]), c.callback;
}
function Q4(l) {
  const r = ma(Pv).current;
  return K4(r, l) && ey(r, l), r.callback;
}
function Pv() {
  return {
    callback: null,
    cleanup: null,
    refs: []
  };
}
function Z4(l, r, s, u, c) {
  return l.refs[0] !== r || l.refs[1] !== s || l.refs[2] !== u || l.refs[3] !== c;
}
function K4(l, r) {
  return l.refs.length !== r.length || l.refs.some((s, u) => s !== r[u]);
}
function ey(l, r) {
  if (l.refs = r, r.every((s) => s == null)) {
    l.callback = null;
    return;
  }
  l.callback = (s) => {
    if (l.cleanup && (l.cleanup(), l.cleanup = null), s != null) {
      const u = Array(r.length).fill(null);
      for (let c = 0; c < r.length; c += 1) {
        const p = r[c];
        if (p != null)
          switch (typeof p) {
            case "function": {
              const g = p(s);
              typeof g == "function" && (u[c] = g);
              break;
            }
            case "object": {
              p.current = s;
              break;
            }
          }
      }
      l.cleanup = () => {
        for (let c = 0; c < r.length; c += 1) {
          const p = r[c];
          if (p != null)
            switch (typeof p) {
              case "function": {
                const g = u[c];
                typeof g == "function" ? g() : p(null);
                break;
              }
              case "object": {
                p.current = null;
                break;
              }
            }
        }
      };
    }
  };
}
const I4 = parseInt(w.version, 10);
function Qu(l) {
  return I4 >= l;
}
function $m(l) {
  if (!/* @__PURE__ */ w.isValidElement(l))
    return null;
  const r = l, s = r.props;
  return (Qu(19) ? s?.ref : r.ref) ?? null;
}
function Zu() {
}
const Go = Object.freeze([]), bn = Object.freeze({});
function J4(l, r) {
  const s = {};
  for (const u in l) {
    const c = l[u];
    if (r?.hasOwnProperty(u)) {
      const p = r[u](c);
      p != null && Object.assign(s, p);
      continue;
    }
    c === !0 ? s[`data-${u.toLowerCase()}`] = "" : c && (s[`data-${u.toLowerCase()}`] = c.toString());
  }
  return s;
}
function $4(l, r) {
  return typeof l == "function" ? l(r) : l;
}
function F4(l, r) {
  return typeof l == "function" ? l(r) : l;
}
function Yn(l, r, s = {}) {
  let u = r.render;
  s.enabled !== !1 && (u = tw(u));
  const c = W4(r, s, u);
  if (s.enabled === !1)
    return null;
  const p = s.state ?? bn;
  return nw(l, u, c, p);
}
function W4(l, r, s) {
  const {
    className: u,
    style: c
  } = l, {
    state: p = bn,
    ref: g,
    props: m,
    stateAttributesMapping: y,
    enabled: b = !0
  } = r, x = b ? $4(u, p) : void 0, v = b ? F4(c, p) : void 0, T = b ? J4(p, y) : bn, A = b && m ? P4(m) : void 0, R = b ? Pd(T, A) ?? {} : bn;
  return typeof document < "u" && (b ? Array.isArray(g) ? R.ref = Q4([R.ref, $m(s), ...g]) : R.ref = _r(R.ref, $m(s), g) : _r(null, null)), b ? (x !== void 0 && (R.className = $v(R.className, x)), v !== void 0 && (R.style = Pd(R.style, v)), R) : bn;
}
function P4(l) {
  return Array.isArray(l) ? B4(l) : Gu(void 0, l);
}
const ew = /* @__PURE__ */ Symbol.for("react.lazy");
function tw(l) {
  if (l?.$$typeof !== ew)
    return l;
  const r = w.Children.toArray(l)[0];
  return /* @__PURE__ */ w.isValidElement(r) ? r : l;
}
function nw(l, r, s, u) {
  if (r) {
    if (typeof r == "function")
      return r(s, u);
    const c = Gu(s, r.props);
    return c.ref = s.ref, /* @__PURE__ */ w.cloneElement(r, c);
  }
  return aw(l, s);
}
function aw(l, r) {
  return l === "button" ? /* @__PURE__ */ w.createElement("button", {
    type: "button",
    ...r,
    key: r.key
  }) : l === "img" ? /* @__PURE__ */ w.createElement("img", {
    alt: "",
    ...r,
    key: r.key
  }) : /* @__PURE__ */ w.createElement(l, r);
}
const lw = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const {
    render: u,
    className: c,
    disabled: p = !1,
    focusableWhenDisabled: g = !1,
    nativeButton: m = !0,
    style: y,
    ...b
  } = r, {
    getButtonProps: x,
    buttonRef: v
  } = Xu({
    disabled: p,
    focusableWhenDisabled: g,
    native: m
  });
  return Yn("button", r, {
    state: {
      disabled: p
    },
    ref: [s, v],
    props: [b, x]
  });
});
function ty(l) {
  var r, s, u = "";
  if (typeof l == "string" || typeof l == "number") u += l;
  else if (typeof l == "object") if (Array.isArray(l)) {
    var c = l.length;
    for (r = 0; r < c; r++) l[r] && (s = ty(l[r])) && (u && (u += " "), u += s);
  } else for (s in l) l[s] && (u && (u += " "), u += s);
  return u;
}
function iw() {
  for (var l, r, s = 0, u = "", c = arguments.length; s < c; s++) (l = arguments[s]) && (r = ty(l)) && (u && (u += " "), u += r);
  return u;
}
const Fm = (l) => typeof l == "boolean" ? `${l}` : l === 0 ? "0" : l, Wm = iw, ny = (l, r) => (s) => {
  var u;
  if (r?.variants == null) return Wm(l, s?.class, s?.className);
  const { variants: c, defaultVariants: p } = r, g = Object.keys(c).map((b) => {
    const x = s?.[b], v = p?.[b];
    if (x === null) return null;
    const T = Fm(x) || Fm(v);
    return c[b][T];
  }), m = s && Object.entries(s).reduce((b, x) => {
    let [v, T] = x;
    return T === void 0 || (b[v] = T), b;
  }, {}), y = r == null || (u = r.compoundVariants) === null || u === void 0 ? void 0 : u.reduce((b, x) => {
    let { class: v, className: T, ...A } = x;
    return Object.entries(A).every((R) => {
      let [M, z] = R;
      return Array.isArray(z) ? z.includes({
        ...p,
        ...m
      }[M]) : {
        ...p,
        ...m
      }[M] === z;
    }) ? [
      ...b,
      v,
      T
    ] : b;
  }, []);
  return Wm(l, g, y, s?.class, s?.className);
}, ay = 48, Ma = (l, r = 0) => {
  const s = new Int32Array(l.length);
  for (let u = 0; u < l.length; u++) s[u] = l.charCodeAt(u) - ay - r;
  return s;
}, Ku = (l) => {
  const r = new Int32Array(l.length + 1);
  for (let s = 0; s < l.length; s++) r[s + 1] = r[s] + l[s];
  return r;
}, Yl = (l) => {
  const r = new Int32Array(l.length);
  let s = 0;
  for (let u = 0; u < l.length; u++) {
    const c = l.charCodeAt(u) - ay;
    s += c >>> 1 ^ -(c & 1), r[u] = s;
  }
  return r;
}, rw = 384, ow = [], xi = Ku(Ma("E0500002005282000000002000150000020021820000011200000003022202000300004200120000200420001200021200301200010400162000010000220021010:2192001200220012000220012000200200200400010200040000000000400200108200110100000022010313000162002000020020012020080213000228200000000082000000000120002000120020020040101020300130001001010")), sw = Ku(Ma(":11111111211111119311546544411119731869:671397415686432441111111111161114151214313433415:78311132233313187211117221449443411141111151152226611131111112212518142224214215421421542142424242516171151615616347111111111197911327451111111111111111111113134714133513411111311111111111111111111112444411111342312715245411117:3")), uw = "@containerabcdefghinlmoprstunderlineviawzccentlignnimatespectuto-colsrowsaglorightnessckdrop-sisbcontrastfiltergrayscalehue-rotateinvertopacityslurrightnessaturateepia-coniclinearpositionradialsizeockurrderttom-belrstxyespacing-xyaretoursorlnt-umnsendspantartainentrasteividerop-shadowurationcorationlay-xyasendillexontromlter-featuresstretchapr-xyayscaleidow-colsrowsue-rotatedentlinesetvert-beringsxyeshadoweiadingftnest-clamp-imageabein-lrstxyskx--b-coniclpositionrsizet-x-y-fromto-fromto-inearfromto-fromto-adialfromto-fromtofromtofromtofromtoblockhinlinew-screenesblockhinlinewbjectpacityrutlinederigin-offsetbelrstxyesrspective-originaceholderioghtng-offsettateundedw-xyz-belrstlreseslr-endspantartaturatecepiahizekewpace-taleroll-xyz-barmpbelrstxyesbelrstxyes-thumbrackadowrink-xyxyartrokeabextora-shadowpckingnsformitionlate-xyz-offsetill-changeoom", cw = (() => {
  const l = xi.length - 1, r = new Int32Array(l);
  for (let c = l - 1; c >= 0; c--) {
    let p = 1, g = c + 1;
    for (let m = xi[c]; m < xi[c + 1]; m++)
      p += r[g], g += r[g];
    r[c] = p;
  }
  const s = new Int32Array(xi[l]);
  let u = 0;
  for (let c = 0; c < l; c++) {
    let p = c + 1;
    for (let g = xi[c]; g < xi[c + 1]; g++)
      s[u++] = p, p += r[p];
  }
  return s;
})(), fw = Ma("02000000000000900<=0?000B000F00F00ŏI0J0LNPRTVX0000]_a00000000000000000000000rst0000000zŏ00000000000ŏ0000000ŏ00000000000000000000000000000000000000000000000000000000000000Ë000000000000000000000Þ000000000000000000ð0000000ø0ùúûüýþÿĀāĂăĄąĆ000000000000000000000000000000000000000000ħ0ĨĪ00000000000000000000ļĽ00000Ŭ000000", 1), dw = Ku(Ma("123333359346463635126536711576")), pw = Ma("93203242332583253248325D>E?F@03263243255B:032523853:0325B:8GA032542H<C=12727B:0328432553;D>E?3257D>032585:0325B:;0328B:032"), hw = Ma("012113445661666666789111:5;;;;;;;;444;;;:62999<1161=62>>?61:21@ABCD4446996:64E:::;:?::64:F114GHHIHHHHIHH1HH1HH1HHHHHH::EEJ4444::EE4444441691;644444114244444:;K6666555555555555555999666664444444444444444444444226?6:66644L9M?D:111::::6DE199"), gw = Yl("020200202020020020020020020020200200200200200200200002020202001003040106000200200200200200200200200200200200200200200200200200200200200200200200200200200200020020020020020020002020200202002002002002002002002002002020002002020020200220200200200200200200200200200200020020020000200020002000200200200020020020002000200200200020020202002020202000200200020022000200200020020002002000200220002002000200W0Z00020020002002020002002000200g0j0002002000200200020020002002000200200020020002000200002000002002002002002000200020000200002002002002002002002020020020200200200200200200200200202020020020020020020020020002002002020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020002002002002002002000200200200200200200200200200020202020002000200020002002002002000020200200"), mw = (() => {
  const l = (/* @__PURE__ */ new Int32Array(319)).fill(-1), r = Yl("02422242:222222242224222242442222222422222244442242226224222426222422442462222422622222222626222462242622422622422424242422222222422222222242422222222222222222622442224222222222222224424442262222222222222222222226224222424242422224422422422222"), s = Yl("02222222222222222222202222222222222222222222221422222222222222222222222222222222222Y\\222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221422222222222222222222222222222222222222Ŀł222222222222222222");
  for (let u = 0; u < r.length; u++) l[r[u]] = s[u];
  return l;
})(), vw = "container |break-after- all auto avoid avoid-page column left page right|break-before- all auto avoid avoid-page column left page right|break-inside-a uto void void-column void-page|box-decoration- clone slice|box- border content| contents flow-root hidden table table-caption table-cell table-column table-column-group table-footer-group table-header-group table-row table-row-group| not-sr-only sr-only|float- end left none right start|clear- both end left none right start|isolat e ion-auto|overflow- auto clip hidden scroll visible|overflow-x- auto clip hidden scroll visible|overflow-y- auto clip hidden scroll visible|overscroll- auto contain none|overscroll-x- auto contain none|overscroll-y- auto contain none| absolute fixed relative static sticky| collapse invisible visible|justify- around baseline between center center-safe end end-safe evenly normal start stretch|justify-items- center center-safe end end-safe normal start stretch|justify-self- auto center center-safe end end-safe start stretch|items- baseline baseline-last center center-safe end end-safe start stretch|self- auto baseline baseline-last center center-safe end end-safe start stretch|place-content- around baseline between center center-safe end end-safe evenly start stretch|place-items- baseline center center-safe end end-safe start stretch|place-self- auto center center-safe end end-safe start stretch| antialiased subpixel-antialiased| italic not-italic|normal-nums |ordinal |slashed-zero | lining-nums oldstyle-nums| proportional-nums tabular-nums| diagonal-fractions stacked-fractions| no-underline overline| capitalize lowercase normal-case uppercase|truncate |whitespace- break-spaces normal nowrap pre pre-line pre-wrap|break- all keep normal words|wrap- anywhere break-word normal|hyphens- auto manual none|mix-blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay plus-darker plus-lighter saturation screen soft-light|table- auto fixed|caption- bottom top|backface- hidden visible|appearance- auto none|scheme- dark light light-dark normal only-dark only-light|field-sizing- content fixed|pointer-events- auto none|resize  -none -x -y|snap- align-none center end start|snap- always normal|snap- both none x y|snap- mandatory proximity|touch- auto manipulation none|touch-pan- left right x|touch-pan- down up y|touch-pinch-zoom |select- all auto none text|forced-color-adjust- auto none| normal size| baseline bottom middle sub super text-bottom text-top top| bounce none ping pulse spin| auto square video| auto fr max min px|none | auto full px| fixed local scroll|clip- border content padding text|origin- border content padding| bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| no-repeat repeat repeat-round repeat-space repeat-x repeat-y| auto contain cover|blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay saturation screen soft-light|to- b bl br l r t tl tr| auto dvh fit full lh lvh max min px screen svh| dashed dotted double hidden none solid| collapse separate|px |auto |full | content none strict| inline-size size|layout |paint |style | around baseline between center center-safe end end-safe evenly normal start stretch| alias all-scroll auto cell col-resize context-menu copy crosshair default e-resize ew-resize grab grabbing help move n-resize ne-resize nesw-resize no-drop none not-allowed ns-resize nw-resize nwse-resize pointer progress row-resize s-resize se-resize sw-resize text vertical-text w-resize wait zoom-in zoom-out| dashed dotted double solid wavy| auto from-font|reverse |initial | in in-out initial linear out| col col-reverse row row-reverse| nowrap wrap wrap-reverse| auto initial none| black bold extrabold extralight light medium normal semibold thin| condensed expanded extra-condensed extra-expanded normal semi-condensed semi-expanded ultra-condensed ultra-expanded|flow- col col-dense dense row row-dense| none subgrid| auto dvh dvw fit full lh lvh lvw max min px screen svh svw| block flex grid table| auto dvw fit full lvw max min px screen svw| loose none normal px relaxed snug tight|through |item | inside outside| decimal disc none| auto px| clip-border clip-content clip-fill clip-padding clip-stroke clip-view no-clip| add exclude intersect subtract| alpha luminance match|origin- border content fill padding stroke view|type- alpha luminance| circle ellipse| closest-corner closest-side farthest-corner farthest-side|at- bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| dvh fit full lh lvh max min none px screen svh| auto dvh dvw fit full lh lvh lvw max min none px screen svh svw| dvw fit full lvw max min none px screen svw| auto dvh dvw fit full lvh lvw max min none prose px svh svw| auto dvh dvw fit full lvh lvw max min none px screen svh svw| contain cover fill none scale-down| first last none| distant dramatic midrange near none normal|inset | full none|3d | auto smooth|gutter- auto both stable| auto none thin| inner none| auto dvh dvw fit full lvh lvw max min px svh svw|base | center end justify left right start| clip ellipsis| balance nowrap pretty wrap| normal tight tighter wide wider widest| cpu gpu none| 3d flat| all colors none opacity shadow transform| discrete normal| full px| auto dvh dvw fit full lvh lvw max min px screen svh svw| auto contents scroll transform".split("|").map((l) => {
  const r = l.split(" "), s = r.shift();
  for (let u = 0; u < r.length; u++) r[u] = s + r[u];
  return r;
}), Pm = Yl("0000000000000000000000000000000000000000000000000000000000000262242:6@200000006:240B428:4422400002046044222426220026642642462026224222824220022400000000\\00N222422242222222224062242222222422226264222422222222222222442804222422222222222222222222220<4<0204260002444020204224422"), yw = Yl("ɠ222222222222222222222222222222222222222222222222222222222222˕4222226>6ʰ22ʷʺʷʺʷ42ʴ2ʓ22>621422ɶ222ɹɼɷɺɷɺ22ɱ42222ɨ2ɧ26622ɘɓ244ƸƵ222]d24242ǖǓƚÄȫ2263ȨȥȨ2222222ǣ222222222222222222ǂƽ2ƾƵ2222222422222ƜƑ22222222222222222222144Ŧţ22Ţş222222222222222222222ĸ2ı68ĦģĦɡŰ4Ġ«®ĝ822ĔđĔ2ē2222622"), bw = Yl("02222222222222222222222222222222222222222222222222222222222222222202021422222222CF2200GJ021042222WZ222IL0ad2c10h2222U00X202[^2w0000120zy|}22:22z22222222222G000qOVI00000{2<40000@00000G¦§000ª00000000000000021K¬«00®000000000000000000000222HGH_1¸222½2¾2222ÇÊ000­°2±"), ly = /* @__PURE__ */ new Int32Array(987), iy = /* @__PURE__ */ new Int32Array(987), ry = /* @__PURE__ */ new Int32Array(987);
let e0 = "";
const t0 = /* @__PURE__ */ new Int32Array(1022);
{
  const l = /* @__PURE__ */ new Map();
  let r = 0, s = 0;
  for (let u = 0; u < Pm.length; u++) for (const c of vw[bw[u]]) {
    let p = l.get(c);
    p === void 0 && (p = r++, l.set(c, p), t0[p * 2] = e0.length, t0[p * 2 + 1] = c.length, e0 += c), ly[s] = Pm[u], iy[s] = yw[u], ry[s] = p, s++;
  }
}
const xw = Yl("0b2N:222@R>F@286¦2@H2D266226FB22B2>BD\\6N22222Z222D222p"), ww = Ku(Ma("1::24444432:442:44:44>222222:44:4421322511111311111114")), Sw = Yl("24A;33N=C@H4A;33N=C@<27;83:;8393NQ:3NQʰ222ˉºŴŽ2R2=18cƴÅŇ=cĞÛC1ƈǝȈ:ħ25=11D3A@4=<1;1DEr25;11B3?<6;:371BCn9@7=<8192>2E121@9@EHE@9>2T25511<398454131<=V25511<398454131<=ƧNž2Đå242L222290000f22500ɛ000ǘ222"), Tw = Ma("ĳ"), Ew = Ma(""), _w = Ma("1"), zw = "* ** after backdrop before details-content file first-letter first-line marker placeholder selection";
var Cw = {
  GROUP_COUNT: rw,
  customValidatorNames: ow,
  edgeStart: xi,
  labelStart: sw,
  labelText: uw,
  edgeTarget: cw,
  nodeGroup: fw,
  nodeVlist: mw,
  vlistPat: dw,
  vlistOps: pw,
  vlistRef: hw,
  vlistGroup: gw,
  litAnchor: ly,
  litGroup: iy,
  litPool: ry,
  poolOffsets: t0,
  poolText: e0,
  adjGid: xw,
  adjStart: ww,
  adjTgt: Sw,
  patGid: Tw,
  patTgt: Ew,
  postfixLookupGroups: _w,
  orderSensitiveModifiers: zw
};
const Nw = "line" in /* @__PURE__ */ new Error(), Aa = -1, bi = -1, Md = (l, r, s) => {
  let u = 2166136261;
  for (let c = r; c < s; c++) u = Math.imul(u ^ l.charCodeAt(c), 16777619);
  return u;
}, ju = (l, r, s) => {
  const u = s - r;
  let c = Math.imul(u, 2654435761) ^ l.charCodeAt(r);
  if (u > 3) {
    const p = u >> 2, g = u >> 1;
    c = Math.imul(c ^ l.charCodeAt(r + 1) << 8 ^ l.charCodeAt(r + 2) << 16 ^ l.charCodeAt(r + p), 2246822507), c = Math.imul(c ^ l.charCodeAt(r + g) << 8 ^ l.charCodeAt(r + g + p) << 16 ^ l.charCodeAt(s - 3), 3266489909), c ^= l.charCodeAt(s - 2) << 8 ^ l.charCodeAt(s - 1) << 16;
    for (let m = r + 3, y = s - 4; m < r + 8 && m < y; m++, y--) c = Math.imul(c ^ l.charCodeAt(m) ^ l.charCodeAt(y) << 8, 16777619);
  }
  return c ^ c >>> 15 | 0;
}, Aw = (l, r, s = {}) => {
  const { GROUP_COUNT: u, edgeStart: c, labelStart: p, labelText: g, edgeTarget: m, nodeGroup: y, nodeVlist: b, vlistPat: x, vlistOps: v, vlistRef: T, vlistGroup: A, litAnchor: R, litGroup: M, litPool: z, poolOffsets: E, poolText: N, adjGid: I, adjStart: O, adjTgt: U, patGid: K, patTgt: G, postfixLookupGroups: X, customValidatorNames: W, orderSensitiveModifiers: P } = l, V = new Int32Array(u).fill(-1);
  for (let L = 0; L < I.length; L++) V[I[L]] = L;
  let ee = 0;
  for (let L = 0; L + 1 < O.length; L++) {
    const $ = O[L + 1] - O[L];
    $ > ee && (ee = $);
  }
  let ue = 32;
  for (; ue < 2 * (1 + ee + K.length); ) ue <<= 1;
  const oe = new Int32Array(T.length + 1);
  for (let L = 0; L < T.length; L++) oe[L + 1] = oe[L] + x[T[L] + 1] - x[T[L]];
  const de = new Uint8Array(u);
  for (let L = 0; L < X.length; L++) de[X[L]] = 1;
  const J = c.length - 1, ne = new Uint8Array(J);
  let re = 0, we = !0;
  for (let L = 0; L < R.length; L++) {
    ne[R[L]] = 1;
    const $ = E[z[L] * 2 + 1];
    $ > re && (re = $);
    const F = N.charCodeAt(E[z[L] * 2]);
    (F === 91 || F === 40) && (we = !1);
  }
  let se = 1;
  for (; se < R.length * 2; ) se <<= 1;
  const Ge = new Int32Array(se).fill(-1);
  for (let L = 0; L < R.length; L++) {
    const $ = E[z[L] * 2];
    let F = (Md(N, $, $ + E[z[L] * 2 + 1]) ^ Math.imul(R[L], 2654435761) | 0) & se - 1;
    for (; Ge[F] !== -1; ) F = F + 1 & se - 1;
    Ge[F] = L;
  }
  const Je = (L, $, F, be) => {
    let Ae = (Md($, F, be) ^ Math.imul(L, 2654435761) | 0) & se - 1;
    const Ce = be - F;
    for (; ; ) {
      const He = Ge[Ae];
      if (He === -1) return -1;
      if (R[He] === L && E[z[He] * 2 + 1] === Ce) {
        const dt = E[z[He] * 2];
        let nt = !0;
        for (let _e = 0; _e < Ce; _e++) if (N.charCodeAt(dt + _e) !== $.charCodeAt(F + _e)) {
          nt = !1;
          break;
        }
        if (nt) return M[He];
      }
      Ae = Ae + 1 & se - 1;
    }
  }, ut = s.cacheSize ?? 8192, _ = s.prefix ?? l.prefix ?? "", Y = _ === "" ? "" : _ + ":", ae = Y.length, ce = (W ?? []).map((L) => {
    throw new Error("cn: missing validator " + L);
  }), me = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, te = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, ye = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, le = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
  let pe = 0, ct = -1, Re = -1, Xe = -1, Qe = -1;
  const qe = (L) => L >= 97 && L <= 122 || L >= 65 && L <= 90 || L >= 48 && L <= 57 || L === 95, je = (L) => /\s/.test(String.fromCharCode(L)), Se = (L, $, F) => {
    if (pe = 0, ct = -1, F - $ < 3) return;
    const be = L.charCodeAt($), Ae = L.charCodeAt(F - 1);
    if (be === 91 && Ae === 93) pe = 1;
    else if (be === 40 && Ae === 41) pe = 2;
    else return;
    Xe = $ + 1, Qe = F - 1;
    let Ce = $ + 1;
    if (qe(L.charCodeAt(Ce))) {
      for (Ce++; Ce < F - 1; ) {
        const He = L.charCodeAt(Ce);
        if (!qe(He) && He !== 45) break;
        Ce++;
      }
      Ce < F - 2 && L.charCodeAt(Ce) === 58 && (ct = $ + 1, Re = Ce, Xe = Ce + 1);
    }
  }, Ie = (L, $, F, be) => {
    if (F - $ !== be.length) return !1;
    for (let Ae = 0; Ae < be.length; Ae++) if (L.charCodeAt($ + Ae) !== be.charCodeAt(Ae)) return !1;
    return !0;
  }, Te = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, ft = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, wt = (L) => !!L && !Number.isNaN(Number(L)), Nt = (L, $, F) => {
    if (F - $ < 11 || !Ie(L, $, $ + 10, "@container")) return !1;
    if (L.charCodeAt($ + 10) === 47) return F - $ >= 12;
    const be = L.charCodeAt($ + 11);
    return be === 115 && F - $ >= 17 && Ie(L, $ + 10, $ + 16, "-size/") || be === 110 && F - $ >= 19 && Ie(L, $ + 10, $ + 18, "-normal/");
  }, fe = [
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    2,
    2,
    2
  ], ge = "length|number|number weight|family-name|position percentage|length size bg-size|image url|shadow|length|family-name|position percentage|length size bg-size|image url|shadow|number weight".split("|").map((L) => L.split(" ")), Tt = [
    2,
    3,
    1,
    0,
    0,
    0,
    4,
    5,
    0,
    0,
    0,
    0,
    0,
    1,
    1
  ], Et = (L, $, F, be) => {
    if (L >= 10) {
      if (L >= 25) return ce[L - 25]($.slice(F, be));
      const Ae = L - 10;
      if (pe !== fe[Ae]) return !1;
      if (ct >= 0) {
        for (const Ce of ge[Ae]) if (Ie($, ct, Re, Ce)) return !0;
        return !1;
      }
      switch (Tt[Ae]) {
        case 0:
          return !1;
        case 1:
          return !0;
        case 2: {
          const Ce = $.slice(Xe, Qe);
          return me.test(Ce) && !te.test(Ce);
        }
        case 3:
          return wt($.slice(Xe, Qe));
        case 4:
          return le.test($.slice(Xe, Qe));
        default:
          return ye.test($.slice(Xe, Qe));
      }
    }
    switch (L) {
      case 0:
        return !0;
      case 1:
        return pe === 0;
      case 2:
        return pe === 1;
      case 3:
        return pe === 2;
      case 4:
        return Te.test($.slice(F, be));
      case 5:
        return wt($.slice(F, be));
      case 6: {
        const Ae = $.slice(F, be);
        return !!Ae && Number.isInteger(Number(Ae));
      }
      case 7:
        return be > F && $.charCodeAt(be - 1) === 37 && wt($.slice(F, be - 1));
      case 8:
        return ft.test($.slice(F, be));
      default:
        return Nt($, F, be);
    }
  }, Pe = new Set(typeof P == "string" ? P.split(" ") : P), Cn = (L, $, F, be, Ae, Ce) => {
    const He = Md($, F, be) ^ (Ae ? 2654435769 : 0) | 0;
    let dt = L.get(He);
    if (dt !== void 0) e: for (let Me = 0; Me < dt.length; Me++) {
      const We = dt[Me];
      if (!(We.imp !== Ae || We.k.length !== be - F)) {
        for (let Ee = 0; Ee < We.k.length; Ee++) if (We.k.charCodeAt(Ee) !== $.charCodeAt(F + Ee)) continue e;
        return We.id;
      }
    }
    else L.set(He, dt = []);
    const nt = $.slice(F, be), _e = Ce(nt);
    return dt.push({
      k: nt,
      imp: Ae,
      id: _e
    }), _e;
  };
  let sn = /* @__PURE__ */ new Map(), un = /* @__PURE__ */ new Map(), ea = 2;
  const Da = 4096, Gl = (L, $) => {
    const F = [];
    let be = 0, Ae = 0, Ce = 0;
    for (let _e = 0; _e < L.length; _e++) {
      const Me = L.charCodeAt(_e);
      be === 0 && Ae === 0 && Me === 58 ? (F.push(L.slice(Ce, _e)), Ce = _e + 1) : Me === 91 ? be++ : Me === 93 ? be-- : Me === 40 ? Ae++ : Me === 41 && Ae--;
    }
    F.push(L.slice(Ce));
    let He = F[0];
    if (F.length > 1) {
      const _e = [];
      let Me = [];
      for (const We of F) We.charCodeAt(0) === 91 || Pe.has(We) ? (Me.length && (_e.push(...Me.sort()), Me = []), _e.push(We)) : Me.push(We);
      Me.length && _e.push(...Me.sort()), He = _e.join(":");
    }
    const dt = $ ? He + " !" : He;
    let nt = un.get(dt);
    return nt === void 0 && un.set(dt, nt = ea++), nt;
  };
  let nl = /* @__PURE__ */ new Map(), al = u;
  const Ar = u + 4096, Ft = () => al++, _i = 2097152, va = 8192, zi = new Int32Array(va), xn = new Array(va).fill(null), es = new Int32Array(va), Or = new Int32Array(va), ts = new Uint8Array(va);
  let ns = 0;
  const ll = (L, $, F, be, Ae, Ce, He, dt) => {
    let nt = L;
    if (xn[L] !== null)
      if (xn[L | 1] === null) nt = L | 1;
      else if ((ns++ & 3) === 0) nt = L | ns >> 2 & 1;
      else return;
    xn[nt] = $.slice(F, be), zi[nt] = Ae, es[nt] = Ce, Or[nt] = He, ts[nt] = dt;
  }, cn = () => xn.fill(null);
  let kt = 256, Xt = [
    new Int32Array(kt),
    new Int32Array(kt),
    new Int32Array(kt),
    new Int32Array(kt)
  ], [il, rl, ol, ka] = Xt, ya = new Uint8Array(kt), ta = new Uint8Array(kt);
  const Ua = () => {
    kt *= 2, Xt = Xt.map(($) => {
      const F = new Int32Array(kt);
      return F.set($), F;
    }), [il, rl, ol, ka] = Xt;
    const L = new Uint8Array(kt);
    L.set(ya), ya = L, ta = new Uint8Array(kt);
  };
  let na = 64, aa = new Int32Array(na), sl = new Int32Array(na);
  const Rr = new Int32Array(u);
  let la = 2048, Ci = 21, Ha = new Float64Array(la), Ni = new Int32Array(la), ia = 0;
  const Ai = (L, $) => {
    if (L === 0 && $ < u)
      return Rr[$] === ia ? 1 : (Rr[$] = ia, 0);
    const F = L * 2097152 + $ + 1;
    let be = Math.imul(F, 2654435761) >>> Ci;
    for (; Ni[be] === ia; ) {
      if (Ha[be] === F) return 1;
      be = be + 1 & la - 1;
    }
    return Ha[be] = F, Ni[be] = ia, 0;
  }, Xl = (L, $, F, be, Ae) => {
    if (F - $ >= 2 && L.charCodeAt($) === 91 && L.charCodeAt(F - 1) === 93) {
      let Ce = -1;
      for (let He = $ + 1; He < F - 1; He++) if (L.charCodeAt(He) === 58) {
        Ce = He;
        break;
      }
      return Ce === -1 || Ce === $ + 1 ? Aa : Cn(nl, L, $ + 1, Ce, 0, Ft);
    }
    if (be >= 0 && y[be] >= 0) return y[be];
    for (let Ce = Ae - 1; Ce >= 0; Ce--) {
      const He = sl[Ce];
      if (He > F) continue;
      const dt = aa[Ce], nt = F - He;
      if (ne[dt] === 1 && nt > 0 && nt <= re) {
        const zt = L.charCodeAt(He);
        if (we === !1 || zt !== 91 && zt !== 40) {
          const An = Je(dt, L, He, F);
          if (An >= 0) return An;
        }
      }
      const _e = b[dt];
      if (_e < 0) continue;
      const Me = T[_e], We = x[Me], Ee = x[Me + 1];
      if (We === Ee) continue;
      Se(L, He, F);
      const Vt = oe[_e] - We;
      for (let zt = We; zt < Ee; zt++) if (Et(v[zt], L, He, F)) return A[Vt + zt];
    }
    return Aa;
  }, ul = (L) => {
    const $ = L.length;
    let F = 0, be = 0, Ae = !1;
    (ea > Da || sn.size > Da) && (sn = /* @__PURE__ */ new Map(), un = /* @__PURE__ */ new Map(), ea = 2, cn()), al > Ar && (nl = /* @__PURE__ */ new Map(), al = u, cn());
    let Ce = 0;
    for (; Ce < $; ) {
      let _e = L.charCodeAt(Ce);
      if (_e === 32 || _e >= 9 && _e <= 13 || _e >= 160 && je(_e)) {
        _e !== 32 && (Ae = !0), Ce++;
        continue;
      }
      const Me = Ce;
      let We = 0;
      for (; Ce < $; ) {
        if (_e = L.charCodeAt(Ce), _e <= 32) {
          if (_e === 32) break;
          if (_e >= 9 && _e <= 13) {
            Ae = !0;
            break;
          }
        } else if (_e >= 160 && je(_e)) {
          Ae = !0;
          break;
        }
        We = Math.imul(We ^ _e, 16777619), Ce++;
      }
      const Ee = Ce, Vt = Ee - Me;
      F === kt && Ua();
      const zt = F++;
      il[zt] = Me, rl[zt] = Ee, be += Vt, We ^= Math.imul(Vt, 2654435761);
      const An = We ^ We >>> 15 | 0, Ut = An & 8190;
      {
        let $e = -1;
        if (zi[Ut] === An && xn[Ut] !== null && xn[Ut].length === Vt ? $e = Ut : zi[Ut | 1] === An && xn[Ut | 1] !== null && xn[Ut | 1].length === Vt && ($e = Ut | 1), $e >= 0) {
          const Qt = xn[$e];
          let Xn = !0;
          for (let jn = 0; jn < Vt; jn++) if (Qt.charCodeAt(jn) !== L.charCodeAt(Me + jn)) {
            Xn = !1;
            break;
          }
          if (Xn) {
            ol[zt] = es[$e], ka[zt] = Or[$e], ya[zt] = ts[$e];
            continue;
          }
        }
      }
      let Ht = Me;
      if (ae !== 0) {
        if (Ee - Me <= ae || !L.startsWith(Y, Me)) {
          ol[zt] = Aa, ll(Ut, L, Me, Ee, An, Aa, 0, 0);
          continue;
        }
        Ht = Me + ae;
      }
      let Di = 0, Mr = 0, Ba = -1, ki = -1;
      for (let $e = Ht; $e < Ee; $e++) {
        const Qt = L.charCodeAt($e);
        if (Di === 0 && Mr === 0) {
          if (Qt === 58) {
            Ba = $e;
            continue;
          }
          if (Qt === 47) {
            ki = $e;
            continue;
          }
        }
        Qt === 91 ? Di++ : Qt === 93 ? Di-- : Qt === 40 ? Mr++ : Qt === 41 && Mr--;
      }
      const as = Ba >= Ht ? Ba + 1 : Ht;
      let bt = as, fn = Ee, fl = !1, Ui = 0;
      fn > bt && L.charCodeAt(fn - 1) === 33 ? (fl = !0, fn--) : fn > bt && L.charCodeAt(bt) === 33 && (fl = !0, bt++, Ui = 1);
      let wn = -1;
      ki > as && (wn = ki + Ui, wn >= fn && (wn = -1));
      let Hi = bt;
      fn - bt > 1 && L.charCodeAt(bt) === 45 && (Hi = bt + 1);
      let On = 0, pn = 0, dl = 0, Dr = -1, Rn = 0;
      (b[0] >= 0 || ne[0] === 1) && (aa[0] = 0, sl[0] = Hi, Rn = 1);
      let Il = bi, kr = 0;
      for (let $e = Hi; $e < fn; $e++)
        if ($e === wn && (Il = pn < dl ? bi : On, kr = Rn), On !== bi) {
          const Qt = L.charCodeAt($e);
          let Xn = -1;
          if (pn < dl)
            g.charCodeAt(pn) === Qt ? (pn++, pn === dl && (Xn = On = Dr)) : On = bi;
          else {
            const jn = c[On], Fl = c[On + 1];
            let La = bi;
            for (let en = jn; en < Fl; en++) {
              const Wl = p[en];
              if (g.charCodeAt(Wl) === Qt) {
                p[en + 1] - Wl === 1 ? Xn = La = m[en] : (pn = Wl + 1, dl = p[en + 1], Dr = m[en], La = On);
                break;
              }
            }
            On = La;
          }
          if (Xn >= 0 && (b[Xn] >= 0 || ne[Xn] === 1) && $e + 1 < fn && L.charCodeAt($e + 1) === 45) {
            if (Rn === na) {
              na *= 2;
              const jn = new Int32Array(na);
              jn.set(aa), aa = jn;
              const Fl = new Int32Array(na);
              Fl.set(sl), sl = Fl;
            }
            aa[Rn] = Xn, sl[Rn] = $e + 2, Rn++;
          }
        }
      wn === fn && (Il = pn < dl ? bi : On, kr = Rn);
      const Ur = pn < dl ? bi : On;
      let Pt, hn = !1;
      if (wn >= 0)
        if (hn = !0, Pt = Xl(L, bt, wn, Il, kr), Pt !== Aa && Pt < u && de[Pt]) {
          const $e = Xl(L, bt, fn, Ur, Rn);
          $e !== Aa && $e !== Pt && (Pt = $e, hn = !1);
        } else Pt === Aa && (Pt = Xl(L, bt, fn, Ur, Rn), hn = !1);
      else Pt = Xl(L, bt, fn, Ur, Rn);
      let Jl = 0, $l = 0;
      Pt === Aa ? ol[zt] = Aa : ($l = hn ? 1 : 0, Jl = Ht >= Ba ? fl ? 1 : 0 : Cn(sn, L, Ht, Ba, fl ? 1 : 0, ($e) => Gl($e, fl)), ol[zt] = Pt, ya[zt] = $l, ka[zt] = Jl), ll(Ut, L, Me, Ee, An, Pt, Jl, $l);
    }
    if (F === 0) return "";
    if (F === 1) return il[0] === 0 && rl[0] === $ ? L : L.slice(il[0], rl[0]);
    if (F * ue > la) {
      for (; F * ue > la; )
        la <<= 1, Ci--;
      Ha = new Float64Array(la), Ni = new Int32Array(la);
    }
    if (ea >= _i || al >= _i) throw new Error("cn: too many distinct classes in one merge");
    ia = ia + 1 | 0, ia === 0 && (Rr.fill(0), Ni.fill(0), ia = 1);
    let He = !1;
    for (let _e = F - 1; _e >= 0; _e--) {
      const Me = ol[_e];
      if (Me === Aa) {
        ta[_e] = 1;
        continue;
      }
      const We = ka[_e];
      if (Ai(We, Me) === 1) {
        ta[_e] = 0, He = !0;
        continue;
      }
      if (ta[_e] = 1, Me < u) {
        const Ee = V[Me];
        if (Ee >= 0) for (let Vt = O[Ee]; Vt < O[Ee + 1]; Vt++) Ai(We, U[Vt]);
        if (ya[_e] & 1)
          for (let Vt = 0; Vt < K.length; Vt++) K[Vt] === Me && Ai(We, G[Vt]);
      }
    }
    if (!He && !Ae && $ === be + F - 1) return L;
    let dt = "", nt = 0;
    for (; nt < F; ) {
      if (!ta[nt]) {
        nt++;
        continue;
      }
      const _e = il[nt];
      let Me = rl[nt], We = nt + 1;
      for (; We < F && ta[We] && il[We] === Me + 1 && L.charCodeAt(Me) === 32; )
        Me = rl[We], We++;
      dt.length > 0 && (dt += " "), dt += L.slice(_e, Me), nt = We;
    }
    return dt;
  }, Vn = 16384, Gn = new Int32Array(Vn * 2);
  let Ql = 0, jt = 1, _t = /* @__PURE__ */ Object.create(null), Wt = /* @__PURE__ */ Object.create(null), Nn = /* @__PURE__ */ new Map(), jr = /* @__PURE__ */ new Map(), Oi = 0, Ri = 0;
  const cl = () => {
    Ql ^= Vn, jt = jt + 1 | 0, Ri = 0;
  }, Zl = (L) => {
    let $ = _t[L];
    if ($ !== void 0) return $;
    const F = ju(L, 0, L.length), be = (F & 16383) + Ql, Ae = Gn[be] === (F ^ jt) || Gn[be ^ Vn] === (F ^ jt - 1);
    return Ae && ($ = Wt[L], $ !== void 0) ? (_t[L] = $, $) : ($ = ul(L), Ae ? (_t[L] = $, ++Oi > ut && (Oi = 0, Wt = _t, _t = /* @__PURE__ */ Object.create(null), cl())) : (Gn[be] = F ^ jt, ++Ri > Vn && cl()), $);
  }, ji = (L) => {
    let $ = Nn.get(L);
    if ($ !== void 0) return $;
    const F = ju(L, 0, L.length), be = (F & 16383) + Ql, Ae = Gn[be] === (F ^ jt) || Gn[be ^ Vn] === (F ^ jt - 1);
    return Ae && ($ = jr.get(L), $ !== void 0) ? (Nn.set(L, $), $) : ($ = ul(L), Ae ? (Nn.set(L, $), ++Oi > ut && (Oi = 0, jr = Nn, Nn = /* @__PURE__ */ new Map(), cl())) : (Gn[be] = F ^ jt, ++Ri > Vn && cl()), $);
  }, Mi = (L) => {
    const $ = ju(L, 0, L.length), F = ($ & 16383) + Ql;
    return Gn[F] === ($ ^ jt) || Gn[F ^ Vn] === ($ ^ jt - 1) ? !0 : (Gn[F] = $ ^ jt, ++Ri > Vn && cl(), !1);
  }, ra = ut === 0 ? ul : Nw ? (L) => {
    const $ = Nn.get(L);
    return $ !== void 0 ? $ : ji(L);
  } : Zl;
  return {
    merge: function() {
      return arguments.length === 1 && typeof arguments[0] == "string" ? ra(arguments[0]) : ra(Rw.apply(null, arguments));
    },
    mergeString: ra,
    seenBefore: ut === 0 ? () => !1 : Mi,
    mergeUncached: ul
  };
}, Hu = (l, r) => {
  if (!l) return "";
  if (typeof l == "string") return l;
  let s = "";
  if (typeof l.length == "number" && (!r || Array.isArray(l))) {
    const u = l;
    for (let c = 0; c < u.length; c++) {
      const p = u[c];
      if (!p) continue;
      const g = typeof p == "string" ? p : Hu(p, r);
      g && (s && (s += " "), s += g);
    }
    return s;
  }
  if (r) {
    if (typeof l == "number") return "" + l;
    if (typeof l == "object")
      for (const u in l) l[u] && (s && (s += " "), s += u);
  }
  return s;
}, Ow = (l, r) => {
  let s = "";
  for (let u = 0; u < l.length; u++) {
    const c = l[u];
    if (!c) continue;
    const p = typeof c == "string" ? c : Hu(c, r);
    p && (s && (s += " "), s += p);
  }
  return s;
}, Rw = function() {
  return Ow(arguments, !1);
}, jw = 256, e2 = 16, Mw = 1024, Dd = 4096, Dw = (l, r) => {
  const s = r === void 0 ? () => !0 : r.seenBefore, u = r === void 0 ? l : r.mergeUncached;
  let c = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), g = 0, m = null, y = null, b = [], x = [], v = 0;
  const T = (E, N, I) => {
    y === null && (y = new Array(Dd).fill(""), b = new Array(Dd).fill(""), x = new Array(Dd).fill(""));
    const O = ju(E, 0, E.length) & 4094;
    if (y[O] === E && b[O] === N) return x[O];
    if (y[O | 1] === E && b[O | 1] === N) return x[O | 1];
    const U = l(I ? N + " " + E : E), K = y[O] === "" ? O : O | (y[O | 1] === "" ? 1 : v++ & 1);
    return y[K] = E, b[K] = N, x[K] = U, U;
  }, A = (E, N, I, O) => {
    let U = 0;
    if (N) {
      if (N !== E.a0) return !1;
      U = 1;
    }
    if (I) {
      if (I !== (U === 0 ? E.a0 : E.a1)) return !1;
      U++;
    }
    if (O) {
      if (O !== (U === 0 ? E.a0 : U === 1 ? E.a1 : E.a2)) return !1;
      U++;
    }
    return U === E.t;
  }, R = (E, N) => {
    const I = E.a;
    let O = 0;
    for (let U = 0; U < N.length; U++) {
      const K = N[U];
      if (K) {
        if (K !== I[O]) return !1;
        O++;
      }
    }
    return O === E.t;
  }, M = (E, N) => {
    const I = E.length, O = m === null ? null : m.n;
    if (!N) {
      if (O !== null && R(O, E))
        return m = O, O.r;
      if (m !== null && m !== O && R(m, E)) return m.r;
    }
    let U = "", K = -1, G = 0, X = !1;
    for (let V = 0; V < I; V++) {
      let ee = E[V];
      if (ee) {
        if (typeof ee != "string") {
          if (ee = E[V] = Hu(ee, !0), !ee) continue;
          X = !0;
        }
        K < 0 && (U = ee, K = V), G++;
      }
    }
    if (G === 0) return "";
    if (G === 1) return l(U);
    if (X) {
      if (O !== null && R(O, E))
        return m = O, O.r;
      if (m !== null && m !== O && R(m, E)) return m.r;
    }
    let W = c.get(U);
    W === void 0 && (W = p.get(U), W !== void 0 && c.set(U, W));
    let P = null;
    if (W !== void 0) {
      if (W.skip > 0) {
        W.skip--, m = null;
        let ee = U;
        for (let ue = K + 1; ue < I; ue++) {
          const oe = E[ue];
          oe && (ee += " " + oe);
        }
        return T(ee, "", !1);
      }
      const V = W.e;
      e: for (let ee = 0; ee < V.length; ee++) {
        const ue = V[ee];
        if (ue.t !== G) continue;
        const oe = ue.a;
        let de = 1;
        for (let J = K + 1; J < I; J++) {
          const ne = E[J];
          if (ne && ne !== oe[de++]) continue e;
        }
        P = ue;
        break;
      }
      P !== null && (W.miss = 0);
    }
    if (P === null) {
      let V = U;
      const ee = [U];
      for (let oe = K + 1; oe < I; oe++) {
        const de = E[oe];
        de && (V += " " + de, ee.push(de));
      }
      if (!s(V)) return u(V);
      P = {
        r: l(V),
        t: ee.length,
        a0: ee[0],
        a1: ee[1],
        a2: ee[2] ?? "",
        a: ee,
        n: null
      }, W === void 0 ? c.set(U, W = {
        e: [],
        miss: 0,
        skip: 0,
        at: 0
      }) : ++W.miss > e2 && (W.miss = e2, W.skip = Mw, W.e.length = 0, W.at = 0);
      const ue = W.e;
      ue.length < jw ? ue.push(P) : (ue[W.at] = P, W.at = W.at + 1 & 255), ++g > 1e3 && (g = 0, p = c, c = /* @__PURE__ */ new Map());
    }
    return m !== null && m !== P && (m.n = P), m = P, P.r;
  }, z = (E) => Array.isArray(E) ? M(E.slice(), !1) : l(Hu(E, !0));
  return function(E, N, I) {
    const O = arguments.length;
    if ((O | 1) === 3) {
      const G = m;
      if (G !== null) {
        const X = G.n;
        if (X !== null && A(X, E, N, I))
          return m = X, X.r;
        if (G !== X && A(G, E, N, I)) return G.r;
      }
      if (O === 2 && typeof N == "string" && N !== "") {
        const X = c.get(E);
        if (X !== void 0 && X.skip > 0)
          return X.skip--, m = null, T(N, E, !0);
      }
      return M([
        E,
        N,
        I
      ], !0);
    }
    if (O === 1) return typeof E == "string" ? l(E) : z(E);
    const U = m;
    if (U !== null) {
      const G = U.n;
      if (G !== null) {
        const X = G.a;
        let W = 0, P = !0;
        for (let V = 0; V < O; V++) {
          const ee = arguments[V];
          if (ee) {
            if (ee !== X[W]) {
              P = !1;
              break;
            }
            W++;
          }
        }
        if (P && W === G.t)
          return m = G, G.r;
      }
      if (U !== G) {
        const X = U.a;
        let W = 0, P = !0;
        for (let V = 0; V < O; V++) {
          const ee = arguments[V];
          if (ee) {
            if (ee !== X[W]) {
              P = !1;
              break;
            }
            W++;
          }
        }
        if (P && W === U.t) return U.r;
      }
    }
    const K = [];
    for (let G = 0; G < O; G++) K.push(arguments[G]);
    return M(K, !0);
  };
}, t2 = /* @__PURE__ */ Aw(Cw), xt = /* @__PURE__ */ Dw(t2.mergeString, t2), kw = ny(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-transform motion-reduce:transition-none duration-150 outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/40 active:not-aria-[haspopup]:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/25 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-[inset_0_1px_0_color-mix(in_oklch,var(--primary-soft)_60%,transparent)] hover:bg-[color-mix(in_oklch,var(--primary),var(--foreground)_12%)]",
        outline: "border-border bg-transparent text-foreground hover:bg-surface-3 aria-expanded:bg-surface-3",
        secondary: "bg-surface-3 text-foreground hover:bg-[color-mix(in_oklch,var(--surface-3),var(--foreground)_8%)] aria-expanded:bg-[color-mix(in_oklch,var(--surface-3),var(--foreground)_8%)]",
        ghost: "text-foreground hover:bg-surface-3 aria-expanded:bg-surface-3",
        destructive: "bg-destructive/15 text-destructive hover:bg-destructive/25 focus-visible:ring-destructive/30",
        link: "text-primary underline-offset-4 hover:underline",
        // Floating over a photo or map.
        glass: "border-glass-border bg-glass text-foreground shadow-[inset_0_1px_0_var(--glass-border)]  hover:bg-[color-mix(in_oklch,var(--glass),var(--foreground)_10%)]",
        // Highest-contrast call to action: foreground fill, background text.
        inverse: "bg-foreground text-background hover:bg-[color-mix(in_oklch,var(--foreground),var(--background)_12%)]"
      },
      size: {
        default: "h-9 gap-2 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        xs: "h-7 gap-1 px-2.5 text-xs has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-3 text-[0.8rem] has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-11 gap-2 px-6 text-[0.95rem] has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5",
        icon: "size-9 rounded-xl",
        "icon-xs": "size-7 rounded-lg [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "size-8 rounded-[0.625rem]",
        "icon-lg": "size-10 rounded-xl"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function yt({
  className: l,
  variant: r = "default",
  size: s = "default",
  ...u
}) {
  return /* @__PURE__ */ d.jsx(
    lw,
    {
      "data-slot": "button",
      className: xt(kw({ variant: r, size: s, className: l })),
      ...u
    }
  );
}
function oy({ className: l, children: r, ...s }) {
  return /* @__PURE__ */ d.jsxs("span", { className: "kit-select", children: [
    /* @__PURE__ */ d.jsx("select", { ...s, className: xt("min-w-0", l), children: r }),
    /* @__PURE__ */ d.jsx(e4, { "aria-hidden": !0, className: "size-4" })
  ] });
}
const sy = /* @__PURE__ */ w.createContext(void 0);
function Vl(l) {
  const r = w.useContext(sy);
  if (!l && r === void 0)
    throw new Error(Cr(27));
  return r;
}
const uy = "data-starting-style", Uw = "data-ending-style", Hw = {
  [uy]: ""
}, Bw = {
  [Uw]: ""
}, cy = {
  transitionStatus(l) {
    return l === "starting" ? Hw : l === "ending" ? Bw : null;
  }
}, Lw = "data-open", qw = "data-closed", Yw = "data-anchor-hidden", Vw = "data-popup-open", Gw = {
  [Vw]: ""
}, Xw = {
  [Lw]: ""
}, Qw = {
  [qw]: ""
}, Zw = {
  [Yw]: ""
}, Kw = {
  open(l) {
    return l ? Gw : null;
  }
}, fy = {
  open(l) {
    return l ? Xw : Qw;
  },
  anchorHidden(l) {
    return l ? Zw : null;
  }
}, Iw = {
  ...fy,
  ...cy
}, Jw = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const {
    render: u,
    className: c,
    style: p,
    forceRender: g = !1,
    ...m
  } = r, y = Vl(), b = y.useState("open"), x = y.useState("nested"), v = y.useState("mounted"), T = y.useState("transitionStatus");
  return Yn("div", r, {
    state: {
      open: b,
      transitionStatus: T
    },
    ref: [y.context.backdropRef, s],
    stateAttributesMapping: Iw,
    props: [{
      role: "presentation",
      hidden: !v,
      style: {
        userSelect: "none",
        WebkitUserSelect: "none"
      }
    }, m],
    enabled: g || !x
  });
});
function pa(l, r, s, u) {
  let c = !1, p = !1;
  const g = u ?? bn;
  return {
    reason: l,
    event: r ?? new Event("base-ui"),
    cancel() {
      c = !0;
    },
    allowPropagation() {
      p = !0;
    },
    get isCanceled() {
      return c;
    },
    get isPropagationAllowed() {
      return p;
    },
    trigger: s,
    ...g
  };
}
const dy = "none", py = "trigger-press", $w = "trigger-hover", hy = "outside-press", Fw = "close-press", n0 = "focus-out", Ww = "escape-key", Pw = "disabled", n2 = "missing", a2 = "initial", e3 = "imperative-action", t3 = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const {
    render: u,
    className: c,
    style: p,
    disabled: g = !1,
    nativeButton: m = !0,
    ...y
  } = r, b = Vl(), x = b.useState("open"), {
    getButtonProps: v,
    buttonRef: T
  } = Xu({
    disabled: g,
    native: m
  }), A = {
    disabled: g
  };
  function R(M) {
    x && b.setOpen(!1, pa(Fw, M.nativeEvent));
  }
  return Yn("button", r, {
    state: A,
    ref: [s, T],
    props: [{
      onClick: R
    }, y, v]
  });
});
function C0() {
  const [, l] = w.useState({});
  return w.useCallback(() => {
    l({});
  }, []);
}
let l2 = 0;
function n3(l, r = "mui") {
  const s = w.useRef(void 0), u = C0(), c = l ?? s.current;
  return w.useEffect(() => {
    s.current == null && (l2 += 1, s.current = `${r}-${l2}`, l == null && u());
  }, [l, r, u]), c;
}
const i2 = _0.useId;
function N0(l, r) {
  if (i2 !== void 0) {
    const s = i2();
    return l ?? (r ? `${r}-${s}` : s);
  }
  return n3(l, r);
}
function Iu(l) {
  return N0(l, "base-ui");
}
const a3 = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const {
    render: u,
    className: c,
    style: p,
    id: g,
    ...m
  } = r, y = Vl(), b = Iu(g);
  return y.useSyncedValueWithCleanup("descriptionElementId", b), Yn("p", r, {
    ref: s,
    props: [{
      id: b
    }, m]
  });
});
function gy(l) {
  w.useEffect(l, Go);
}
const Ao = 0;
class zr {
  constructor() {
    lt(this, "currentId", Ao);
    lt(this, "clear", () => {
      this.currentId !== Ao && (clearTimeout(this.currentId), this.currentId = Ao);
    });
    lt(this, "disposeEffect", () => this.clear);
  }
  static create() {
    return new zr();
  }
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  start(r, s) {
    this.clear(), this.currentId = setTimeout(() => {
      this.currentId = Ao, s();
    }, r);
  }
  isStarted() {
    return this.currentId !== Ao;
  }
}
function Sr() {
  const l = ma(zr.create).current;
  return gy(l.disposeEffect), l;
}
function l3() {
  return typeof navigator > "u" ? {
    userAgent: "",
    platform: "",
    maxTouchPoints: 0
  } : {
    userAgent: navigator.userAgent,
    platform: navigator.platform ?? "",
    maxTouchPoints: navigator.maxTouchPoints ?? 0
  };
}
const {
  userAgent: i3,
  platform: r3,
  maxTouchPoints: o3
} = l3(), Ju = i3.toLowerCase(), Xo = r3.toLowerCase(), $u = /^i(os$|p)/.test(Xo) || Xo === "macintel" && o3 > 1, r2 = "android", a0 = Xo === r2 || Ju.includes(r2), s3 = !$u && Xo.startsWith("mac");
Xo.startsWith("win");
const u3 = s3 || $u, Nr = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none");
!Nr && Ju.includes("firefox");
!Nr && Ju.includes("chrom");
const c3 = u3, f3 = /jsdom|happydom/.test(Ju);
function d3(l) {
  l.preventDefault(), l.stopPropagation();
}
function p3(l) {
  return "nativeEvent" in l;
}
function Bu(l) {
  return l.pointerType === "" && l.isTrusted ? !0 : a0 && l.pointerType ? l.type === "click" && l.buttons === 1 : l.detail === 0 && !l.pointerType;
}
function my(l) {
  return f3 ? !1 : !a0 && l.width === 0 && l.height === 0 || // Chrome synthesizes a screen reader press (TalkBack, VoiceOver, NVDA) as a 1x1 mouse
  // `pointerdown` with no pressure. TalkBack can report a pressed button, while desktop
  // mouse presses can report no pressure, so only require no pressed button off Android.
  l.type === "pointerdown" && l.width === 1 && l.height === 1 && l.pressure === 0 && l.detail === 0 && l.pointerType === "mouse" && (a0 || l.buttons === 0) || // iOS VoiceOver returns 0.333• for width/height.
  l.width < 1 && l.height < 1 && l.pressure === 0 && l.detail === 0 && l.pointerType === "touch";
}
function kd(l, r) {
  return ["mouse", "pen"].includes(l);
}
function h3(l) {
  const r = l.type;
  return r === "click" || r === "mousedown" || r === "keydown" || r === "keyup";
}
function Oa(l) {
  let r = l.activeElement;
  for (; r?.shadowRoot?.activeElement != null; )
    r = r.shadowRoot.activeElement;
  return r;
}
function st(l, r) {
  if (!l || !r)
    return !1;
  const s = r.getRootNode?.();
  if (l.contains(r))
    return !0;
  if (s && Si(s)) {
    let u = r;
    for (; u; ) {
      if (l === u)
        return !0;
      u = u.parentNode || u.host;
    }
  }
  return !1;
}
function g3(l, r) {
  let s = l;
  for (; s; ) {
    if (wr(s) && s.matches(r))
      return s;
    s = s.assignedSlot ?? s.parentNode ?? (Si(s) ? s.host : null);
  }
  return null;
}
function ha(l) {
  return "composedPath" in l ? l.composedPath()[0] ?? l.target : l.target;
}
const l0 = "data-base-ui-focusable", m3 = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function Ud(l, r) {
  if (r == null)
    return !1;
  if ("composedPath" in l)
    return l.composedPath().includes(r);
  const s = l;
  return s.target != null && r.contains(s.target);
}
function v3(l) {
  return l.matches("html,body");
}
function A0(l) {
  return Jt(l) && l.matches(m3);
}
function o2(l) {
  return l ? l.getAttribute("role") === "combobox" && A0(l) : !1;
}
function s2(l) {
  return l ? l.hasAttribute(l0) ? l : l.querySelector(`[${l0}]`) || l : null;
}
function vt(l, r, s, u) {
  return l.addEventListener(r, s, u), () => {
    l.removeEventListener(r, s, u);
  };
}
function Tr(...l) {
  return () => {
    for (let r = 0; r < l.length; r += 1) {
      const s = l[r];
      s && s();
    }
  };
}
function Oo(l) {
  const r = ma(y3, l).current;
  return r.next = l, Le(r.effect), r;
}
function y3(l) {
  const r = {
    current: l,
    next: l,
    effect: () => {
      r.current = r.next;
    }
  };
  return r;
}
const Tu = null;
class b3 {
  constructor() {
    /* This implementation uses an array as a backing data-structure for frame callbacks.
     * It allows `O(1)` callback cancelling by inserting a `null` in the array, though it
     * never calls the native `cancelAnimationFrame` if there are no frames left. This can
     * be much more efficient if there is a call pattern that alterns as
     * "request-cancel-request-cancel-…".
     * But in the case of "request-request-…-cancel-cancel-…", it leaves the final animation
     * frame to run anyway. We turn that frame into a `O(1)` no-op via `callbacksCount`. */
    lt(this, "callbacks", []);
    lt(this, "callbacksCount", 0);
    lt(this, "nextId", 1);
    lt(this, "startId", 1);
    lt(this, "isScheduled", !1);
    lt(this, "tick", (r) => {
      this.isScheduled = !1;
      const s = this.callbacks, u = this.callbacksCount;
      if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, u > 0)
        for (let c = 0; c < s.length; c += 1)
          s[c]?.(r);
    });
  }
  request(r) {
    const s = this.nextId;
    return this.nextId += 1, this.callbacks.push(r), this.callbacksCount += 1, !this.isScheduled && (requestAnimationFrame(this.tick), this.isScheduled = !0), s;
  }
  cancel(r) {
    const s = r - this.startId;
    s < 0 || s >= this.callbacks.length || this.callbacks[s] !== null && (this.callbacks[s] = null, this.callbacksCount -= 1);
  }
}
let Eu = new b3();
class Ra {
  constructor() {
    lt(this, "currentId", Tu);
    lt(this, "cancel", () => {
      this.currentId !== Tu && (Eu.cancel(this.currentId), this.currentId = Tu);
    });
    lt(this, "disposeEffect", () => this.cancel);
  }
  static create() {
    return new Ra();
  }
  static request(r) {
    return Eu.request(r);
  }
  static cancel(r) {
    return Eu.cancel(r);
  }
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  request(r) {
    this.cancel(), this.currentId = Eu.request(() => {
      this.currentId = Tu, r();
    });
  }
}
function O0() {
  const l = ma(Ra.create).current;
  return gy(l.disposeEffect), l;
}
const x3 = {
  clipPath: "inset(50%)",
  overflow: "hidden",
  whiteSpace: "nowrap",
  border: 0,
  padding: 0,
  width: 1,
  height: 1,
  margin: -1
}, w3 = {
  ...x3,
  position: "fixed",
  margin: 0,
  top: 0,
  left: 0
}, Lu = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const [u, c] = w.useState();
  Le(() => {
    c3 && Nr && c("button");
  }, []);
  const p = {
    tabIndex: 0,
    // Role is only for VoiceOver
    role: u
  };
  return /* @__PURE__ */ d.jsx("span", {
    ...r,
    ref: s,
    style: w3,
    "aria-hidden": u ? void 0 : !0,
    ...p,
    "data-base-ui-focus-guard": ""
  });
}), u2 = Math.round;
function Hd(l, r) {
  return r < 0 || r >= l.length;
}
function S3(l, r) {
  return Uo(l.current, {
    disabledIndices: r
  });
}
function T3(l, r) {
  return Uo(l.current, {
    decrement: !0,
    startingIndex: l.current.length,
    disabledIndices: r
  });
}
function Uo(l, {
  startingIndex: r = -1,
  decrement: s = !1,
  disabledIndices: u,
  amount: c = 1
} = {}) {
  let p = r;
  do
    p += s ? -c : c;
  while (p >= 0 && p <= l.length - 1 && Ho(l, p, u));
  return p;
}
function Ho(l, r, s) {
  if (typeof s == "function" ? s(r) : s?.includes(r) ?? !1)
    return !0;
  const c = l[r];
  return c ? !R0(c) || c.matches(":disabled") ? !0 : !s && (c.hasAttribute("disabled") || c.getAttribute("aria-disabled") === "true") : !1;
}
function E3(l) {
  return l.visibility === "hidden" || l.visibility === "collapse";
}
function R0(l, r = l ? Io(l) : null) {
  return !l || !l.isConnected || !r || E3(r) ? !1 : typeof l.checkVisibility == "function" ? l.checkVisibility() : r.display !== "none" && r.display !== "contents";
}
const _3 = 'a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]';
function z3(l) {
  const r = l.assignedSlot;
  if (r)
    return r;
  if (l.parentElement)
    return l.parentElement;
  const s = l.getRootNode();
  return Si(s) ? s.host : null;
}
function i0(l) {
  for (const r of Array.from(l.children))
    if (qn(r) === "summary")
      return r;
  return null;
}
function C3(l, r) {
  const s = i0(r);
  return !!s && (l === s || st(s, l));
}
function vy(l) {
  const r = l ? qn(l) : "";
  return l != null && l.matches(_3) && (r !== "summary" || l.parentElement != null && qn(l.parentElement) === "details" && i0(l.parentElement) === l) && (r !== "details" || i0(l) == null) && (r !== "input" || l.type !== "hidden");
}
function yy(l) {
  if (!vy(l) || !l.isConnected || l.matches(":disabled"))
    return !1;
  for (let r = l; r; r = z3(r)) {
    const s = r !== l, u = qn(r) === "slot";
    if (r.hasAttribute("inert") || s && qn(r) === "details" && !r.open && !C3(l, r) || r.hasAttribute("hidden") || !u && !N3(r, s))
      return !1;
  }
  return !0;
}
function N3(l, r) {
  const s = Io(l);
  return r ? s.display !== "none" : R0(l, s);
}
function by(l) {
  const r = l.tabIndex;
  if (r < 0) {
    const s = qn(l);
    if (s === "details" || s === "audio" || s === "video" || Jt(l) && l.isContentEditable)
      return 0;
  }
  return r;
}
function Bd(l) {
  if (qn(l) !== "input")
    return null;
  const r = l;
  return r.type === "radio" && r.name !== "" ? r : null;
}
function A3(l, r) {
  const s = Bd(l);
  if (!s)
    return !0;
  const u = r.find((c) => {
    const p = Bd(c);
    return p?.name === s.name && p.form === s.form && p.checked;
  });
  return u ? u === s : r.find((c) => {
    const p = Bd(c);
    return p?.name === s.name && p.form === s.form;
  }) === s;
}
function xy(l) {
  if (Jt(l) && qn(l) === "slot") {
    const r = l.assignedElements({
      flatten: !0
    });
    if (r.length > 0)
      return r;
  }
  return Jt(l) && l.shadowRoot ? Array.from(l.shadowRoot.children) : Array.from(l.children);
}
function wy(l, r) {
  xy(l).forEach((s) => {
    vy(s) && r.push(s), wy(s, r);
  });
}
function Sy(l, r, s) {
  xy(l).forEach((u) => {
    Jt(u) && u.matches(r) && s.push(u), Sy(u, r, s);
  });
}
function j0(l) {
  return yy(l) && by(l) >= 0;
}
function Ty(l) {
  const r = [];
  return wy(l, r), r.filter(yy);
}
function Fu(l) {
  const r = Ty(l);
  return r.filter((s) => by(s) >= 0 && A3(s, r));
}
function Ey(l, r) {
  const s = Fu(l), u = s.length;
  if (u === 0)
    return;
  const c = Oa(Dt(l)), p = s.indexOf(c), g = p === -1 ? r === 1 ? 0 : u - 1 : p + r;
  return s[g];
}
function _y(l) {
  return Ey(Dt(l).body, 1) || l;
}
function zy(l) {
  return Ey(Dt(l).body, -1) || l;
}
function Bo(l, r) {
  const s = r || l.currentTarget, u = l.relatedTarget;
  return !u || !st(s, u);
}
function O3(l) {
  Fu(l).forEach((s) => {
    s.dataset.tabindex = s.getAttribute("tabindex") || "", s.setAttribute("tabindex", "-1");
  });
}
function c2(l) {
  const r = [];
  Sy(l, "[data-tabindex]", r), r.forEach((s) => {
    const u = s.dataset.tabindex;
    delete s.dataset.tabindex, u ? s.setAttribute("tabindex", u) : s.removeAttribute("tabindex");
  });
}
function Qo(l, r, s = !0) {
  return l.filter((c) => c.parentId === r).flatMap((c) => [...!s || c.context?.open ? [c] : [], ...Qo(l, c.id, s)]);
}
function f2(l, r) {
  let s = [], u = l.find((c) => c.id === r)?.parentId;
  for (; u; ) {
    const c = l.find((p) => p.id === u);
    u = c?.parentId, c && (s = s.concat(c));
  }
  return s;
}
function Lo(l) {
  return `data-base-ui-${l}`;
}
let _u = 0;
function Ld(l, r = {}) {
  const {
    preventScroll: s = !1,
    sync: u = !1,
    shouldFocus: c
  } = r;
  cancelAnimationFrame(_u);
  function p() {
    c && !c() || l?.focus({
      preventScroll: s
    });
  }
  if (u)
    return p(), Zu;
  const g = requestAnimationFrame(p);
  return _u = g, () => {
    _u === g && (cancelAnimationFrame(g), _u = 0);
  };
}
const d2 = "data-base-ui-inert";
let Ro = /* @__PURE__ */ new WeakMap(), zu = /* @__PURE__ */ new WeakSet(), jo = /* @__PURE__ */ new WeakMap(), qd = 0;
function Cy(l) {
  return l ? Si(l) ? l.host : Cy(l.parentNode) : null;
}
const p2 = (l, r) => r.map((s) => {
  if (l.contains(s))
    return s;
  const u = Cy(s);
  return l.contains(u) ? u : null;
}).filter((s) => s != null), h2 = (l) => {
  const r = /* @__PURE__ */ new Set();
  return l.forEach((s) => {
    let u = s;
    for (; u && !r.has(u); )
      r.add(u), u = u.parentNode;
  }), r;
}, g2 = (l, r, s) => {
  const u = [], c = (p) => {
    !p || s.has(p) || Array.from(p.children).forEach((g) => {
      qn(g) !== "script" && (r.has(g) ? c(g) : u.push(g));
    });
  };
  return c(l), u;
};
function R3(l, r, s, {
  mark: u = !0
}) {
  const c = p2(r, l), p = u ? g2(r, h2(c), new Set(c)) : [], g = [], m = [];
  if (s) {
    const y = p2(r, Array.from(r.querySelectorAll("[aria-live]"))), b = c.concat(y);
    g2(r, h2(b), new Set(b)).forEach((v) => {
      const T = v.getAttribute("aria-hidden"), A = T !== null && T !== "false", R = (Ro.get(v) || 0) + 1;
      Ro.set(v, R), g.push(v), R === 1 && A && zu.add(v), A || v.setAttribute("aria-hidden", "true");
    });
  }
  return u && p.forEach((y) => {
    const b = (jo.get(y) || 0) + 1;
    jo.set(y, b), m.push(y), b === 1 && y.setAttribute(d2, "");
  }), qd += 1, () => {
    g.forEach((y) => {
      const b = (Ro.get(y) || 0) - 1;
      Ro.set(y, b), b || (zu.has(y) || y.removeAttribute("aria-hidden"), zu.delete(y));
    }), u && m.forEach((y) => {
      const b = (jo.get(y) || 0) - 1;
      jo.set(y, b), b || y.removeAttribute(d2);
    }), qd -= 1, qd || (Ro = /* @__PURE__ */ new WeakMap(), zu = /* @__PURE__ */ new WeakSet(), jo = /* @__PURE__ */ new WeakMap());
  };
}
function m2(l, r = {}) {
  const {
    ariaHidden: s = !1,
    mark: u = !0
  } = r, c = Dt(l[0]).body;
  return R3(l, c, s, {
    mark: u
  });
}
var Wu = Q2();
const Ny = "data-base-ui-click-trigger", j3 = {
  clipPath: "inset(50%)",
  position: "fixed",
  top: 0,
  left: 0
}, Ay = /* @__PURE__ */ w.createContext(null), Oy = () => w.useContext(Ay), M3 = Lo("portal");
function D3(l = {}) {
  const {
    ref: r,
    container: s,
    componentProps: u = bn,
    elementProps: c
  } = l, p = N0(), m = Oy()?.portalNode, [y, b] = w.useState(null), [x, v] = w.useState(null), T = Ue((z) => {
    z !== null && v(z);
  }), A = w.useRef(null);
  Le(() => {
    if (s === null) {
      A.current && (A.current = null, v(null), b(null));
      return;
    }
    const z = (s && (E0(s) ? s : s.current)) ?? m ?? document.body;
    if (z == null) {
      A.current && (A.current = null, v(null), b(null));
      return;
    }
    A.current !== z && (A.current = z, v(null), b(z));
  }, [s, m]);
  const R = Yn("div", u, {
    ref: [r, T],
    props: [{
      id: p,
      [M3]: ""
    }, c]
  }), M = y && R ? /* @__PURE__ */ Wu.createPortal(R, y) : null;
  return {
    node: x,
    // `id` and `render` props can override or remove the generated ID. Use the exact
    // rendered value so `aria-owns` never points at an ID absent from the DOM.
    nodeId: /* @__PURE__ */ w.isValidElement(R) ? R.props.id : void 0,
    subtree: M
  };
}
const k3 = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const {
    render: u,
    className: c,
    style: p,
    children: g,
    container: m,
    portalOwnerRole: y,
    ...b
  } = r, {
    node: x,
    nodeId: v,
    subtree: T
  } = D3({
    container: m,
    ref: s,
    componentProps: r,
    elementProps: b
  }), A = w.useRef(null), R = w.useRef(null), M = w.useRef(null), z = w.useRef(null), [E, N] = w.useState(null), I = w.useRef(!1), O = E?.modal, U = E?.open, K = !!E && !E.modal && E.open && !!x;
  w.useEffect(() => {
    if (!x || O)
      return;
    function X(W) {
      x && W.relatedTarget && Bo(W) && (W.type === "focusin" ? I.current && (c2(x), I.current = !1) : (O3(x), I.current = !0));
    }
    return Tr(vt(x, "focusin", X, !0), vt(x, "focusout", X, !0));
  }, [x, O]), Le(() => {
    !x || U !== !0 || !I.current || (c2(x), I.current = !1);
  }, [U, x]);
  const G = w.useMemo(() => ({
    beforeOutsideRef: A,
    afterOutsideRef: R,
    beforeInsideRef: M,
    afterInsideRef: z,
    portalNode: x,
    setFocusManagerState: N
  }), [x]);
  return /* @__PURE__ */ d.jsxs(w.Fragment, {
    children: [T, /* @__PURE__ */ d.jsxs(Ay.Provider, {
      value: G,
      children: [K && x && /* @__PURE__ */ d.jsx(Lu, {
        "data-type": "outside",
        ref: A,
        onFocus: (X) => {
          if (Bo(X, x))
            M.current?.focus();
          else {
            const W = E ? E.domReference : null;
            zy(W)?.focus();
          }
        }
      }), K && x && /* @__PURE__ */ d.jsx("span", {
        role: y,
        "aria-owns": v,
        style: j3
      }), x && /* @__PURE__ */ Wu.createPortal(g, x), K && x && /* @__PURE__ */ d.jsx(Lu, {
        "data-type": "outside",
        ref: R,
        onFocus: (X) => {
          if (Bo(X, x))
            z.current?.focus();
          else {
            const W = E ? E.domReference : null;
            _y(W)?.focus(), E?.closeOnFocusOut && E?.onOpenChange(!1, pa(n0, X.nativeEvent));
          }
        }
      })]
    })]
  });
});
function U3() {
  const l = /* @__PURE__ */ new Map();
  return {
    emit(r, s) {
      l.get(r)?.forEach((u) => u(s));
    },
    on(r, s) {
      l.has(r) || l.set(r, /* @__PURE__ */ new Set()), l.get(r).add(s);
    },
    off(r, s) {
      l.get(r)?.delete(s);
    }
  };
}
const H3 = /* @__PURE__ */ w.createContext(null), B3 = /* @__PURE__ */ w.createContext(null), L3 = () => w.useContext(H3)?.id || null, Ry = (l) => {
  const r = w.useContext(B3);
  return l ?? r;
};
function Wa(l) {
  return l == null ? l : "current" in l ? l.current : l;
}
function q3(l, r) {
  const s = Pn(ha(l));
  return l instanceof s.KeyboardEvent ? "keyboard" : l instanceof s.FocusEvent ? r || "keyboard" : "pointerType" in l ? l.pointerType || (Bu(l) ? "keyboard" : r || "mouse") : "touches" in l ? "touch" : l instanceof s.MouseEvent ? r || (l.detail === 0 ? "keyboard" : "mouse") : "";
}
const v2 = 20;
let Ll = [];
function M0() {
  Ll = Ll.filter((l) => l.deref()?.isConnected);
}
function y2(l) {
  M0(), l && qn(l) !== "body" && (Ll.push(new WeakRef(l)), Ll.length > v2 && (Ll = Ll.slice(-v2)));
}
function b2() {
  return M0(), Ll[Ll.length - 1]?.deref();
}
function Y3(l) {
  return l ? j0(l) ? l : Fu(l)[0] || l : null;
}
function x2(l) {
  if (l.hasAttribute("tabindex") && !l.hasAttribute("data-tabindex") || !l.getAttribute("role")?.includes("dialog"))
    return;
  const s = Ty(l).filter((c) => {
    const p = c.getAttribute("data-tabindex") || "";
    return j0(c) || c.hasAttribute("data-tabindex") && !p.startsWith("-");
  }), u = l.getAttribute("tabindex");
  s.length === 0 ? u !== "0" && (l.setAttribute("tabindex", "0"), l.setAttribute("data-tabindex", "0")) : (u !== "-1" || l.hasAttribute("data-tabindex") && l.getAttribute("data-tabindex") !== "-1") && (l.setAttribute("tabindex", "-1"), l.setAttribute("data-tabindex", "-1"));
}
function V3(l) {
  const {
    context: r,
    children: s,
    disabled: u = !1,
    initialFocus: c = !0,
    returnFocus: p = !0,
    explicitReturnFocus: g,
    restoreFocus: m = !1,
    modal: y = !0,
    closeOnFocusOut: b = !0,
    openInteractionType: x = "",
    nextFocusableElement: v,
    previousFocusableElement: T,
    beforeContentFocusGuardRef: A,
    externalTree: R,
    getInsideElements: M
  } = l, z = r.useState("open"), E = r.useState("domReferenceElement"), N = r.useState("floatingElement"), {
    events: I,
    dataRef: O
  } = r.context, U = Ue(() => O.current.floatingContext?.nodeId), K = c === !1, G = o2(E) && K, X = Oo(c), W = Oo(p), P = Oo(g), V = Oo(x), ee = Oo(z), ue = Ry(R), oe = Oy(), de = w.useRef(!1), J = w.useRef(!1), ne = w.useRef(!1), re = w.useRef(null), we = w.useRef(""), se = w.useRef(""), Ge = w.useRef(null), Je = w.useRef(null), ut = _r(Ge, A, oe?.beforeInsideRef), _ = _r(Je, oe?.afterInsideRef), Y = Sr(), ae = Sr(), ce = O0(), me = oe != null, te = s2(N), ye = Ue((Re = te) => Re ? Fu(Re) : []), le = Ue(() => M?.().filter((Re) => Re != null) ?? []);
  w.useEffect(() => {
    if (u || !y)
      return;
    function Re(Qe) {
      Qe.key === "Tab" && st(te, Oa(Dt(te))) && ye().length === 0 && !G && d3(Qe);
    }
    const Xe = Dt(te);
    return vt(Xe, "keydown", Re);
  }, [u, te, y, G, ye]), w.useEffect(() => {
    if (u || !z)
      return;
    const Re = Dt(te);
    function Xe() {
      ne.current = !1;
    }
    function Qe(je) {
      const Se = ha(je), Ie = le(), Te = st(N, Se) || st(E, Se) || st(oe?.portalNode, Se) || Ie.some((ft) => ft === Se || st(ft, Se));
      ne.current = !Te, se.current = je.pointerType || "keyboard", g3(Se, `[${Ny}]`) && (J.current = !0, ae.start(0, () => {
        J.current = !1;
      }));
    }
    function qe() {
      se.current = "keyboard";
    }
    return Tr(
      vt(Re, "pointerdown", Qe, !0),
      vt(Re, "pointerup", Xe, !0),
      vt(Re, "pointercancel", Xe, !0),
      vt(Re, "keydown", qe, !0),
      // Avoid a stale `true` leaking into the next open (e.g. keep-mounted popups)
      // if the popup dismissed between pointerdown and pointerup.
      Xe
    );
  }, [u, N, E, te, z, oe, ae, le]), w.useEffect(() => {
    if (u || !b)
      return;
    const Re = Dt(te);
    function Xe() {
      J.current = !0, ae.start(0, () => {
        J.current = !1;
      });
    }
    function Qe(Ie) {
      const Te = ha(Ie);
      j0(Te) && (re.current = Te);
    }
    function qe(Ie) {
      const Te = Ie.relatedTarget, ft = Ie.currentTarget, wt = ha(Ie);
      y && Te == null && wt != null && st(N, wt) && y2(wt), queueMicrotask(() => {
        const Nt = U(), fe = r.context.triggerElements, ge = le(), Tt = Te?.hasAttribute(Lo("focus-guard")) && [Ge.current, Je.current, oe?.beforeInsideRef.current, oe?.afterInsideRef.current, oe?.beforeOutsideRef.current, oe?.afterOutsideRef.current, Wa(T), Wa(v)].includes(Te), Et = !(st(E, Te) || st(N, Te) || st(Te, N) || st(oe?.portalNode, Te) || ge.some((Pe) => Pe === Te || st(Pe, Te)) || fe.hasMatchingElement((Pe) => st(Pe, Te)) || Tt || ue && (Qo(ue.nodesRef.current, Nt).find((Pe) => st(Pe.context?.elements.floating, Te) || st(Pe.context?.elements.domReference, Te)) || f2(ue.nodesRef.current, Nt).find((Pe) => [Pe.context?.elements.floating, s2(Pe.context?.elements.floating)].includes(Te) || Pe.context?.elements.domReference === Te)));
        if (ft === E && te && x2(te), m && ft !== E && !R0(wt) && Oa(Re) === Re.body) {
          if (Jt(te) && (te.focus(), m === "popup")) {
            ce.request(() => {
              te.focus();
            });
            return;
          }
          const Pe = ye(), Cn = re.current, sn = (Cn && Pe.includes(Cn) ? Cn : null) || Pe[Pe.length - 1] || te;
          Jt(sn) && sn.focus();
        }
        if (O.current.insideReactTree) {
          O.current.insideReactTree = !1;
          return;
        }
        (G || !y) && Te && Et && !J.current && // Fix React 18 Strict Mode returnFocus due to double rendering.
        // For an "untrapped" typeable combobox (input role=combobox with
        // initialFocus=false), re-opening the popup and tabbing out should still close it even
        // when the previously focused element (e.g. the next tabbable outside the popup) is
        // focused again. Otherwise, the popup remains open on the second Tab sequence:
        // click input -> Tab (closes) -> click input -> Tab.
        // Allow closing when `isUntrappedTypeableCombobox` regardless of the previously focused element.
        (G || Te !== b2()) && (de.current = !0, r.setOpen(!1, pa(n0, Ie)));
      });
    }
    function je() {
      ne.current || (O.current.insideReactTree = !0, Y.start(0, () => {
        O.current.insideReactTree = !1;
      }));
    }
    const Se = Jt(E) ? E : null;
    if (!(!N && !Se))
      return Tr(Se && vt(Se, "focusout", qe), Se && vt(Se, "pointerdown", Xe), N && vt(N, "focusin", Qe), N && vt(N, "focusout", qe), N && oe && vt(N, "focusout", je, !0));
  }, [u, E, N, te, y, ue, oe, r, b, m, ye, G, U, O, Y, ae, ce, v, T, le]), w.useEffect(() => {
    if (u || !N || !z)
      return;
    const Re = Array.from(oe?.portalNode?.querySelectorAll(`[${Lo("portal")}]`) || []), Qe = (ue ? f2(ue.nodesRef.current, U()) : []).find((ft) => o2(ft.context?.elements.domReference || null))?.context?.elements.domReference, je = [...[N, ...Re, Ge.current, Je.current, oe?.beforeOutsideRef.current, oe?.afterOutsideRef.current, ...le()], Qe, Wa(T), Wa(v), G ? E : null].filter((ft) => ft != null), Se = m2(je, {
      ariaHidden: y || G,
      mark: !1
    }), Ie = [N, ...Re].filter((ft) => ft != null), Te = m2(Ie);
    return () => {
      Te(), Se();
    };
  }, [z, u, E, N, y, oe, G, ue, U, v, T, le]), Le(() => {
    if (!z || u || !Jt(te))
      return;
    we.current = "", se.current = "";
    const Re = Dt(te), Xe = Oa(Re);
    queueMicrotask(() => {
      const Qe = X.current, qe = typeof Qe == "function" ? Qe(V.current || "") : Qe;
      if (qe === void 0 || qe === !1 || st(te, Xe))
        return;
      let Se = null;
      const Ie = () => (Se == null && (Se = ye(te)), Se[0] || te);
      let Te;
      qe === !0 || qe === null ? Te = Ie() : Te = Wa(qe), Te = Te || Ie();
      const ft = st(te, Oa(Re)), wt = O.current.openEvent, Nt = wt?.type === "mousedown" && Bu(wt);
      Ld(Te, {
        sync: Nt,
        preventScroll: Te === te,
        shouldFocus() {
          if (!ee.current)
            return !1;
          if (ft)
            return !0;
          const fe = Oa(Re);
          return !(fe !== Te && st(te, fe));
        }
      });
    });
  }, [u, z, te, ye, X, V, ee, O]);
  const pe = w.useRef(null);
  Le(() => {
    if (u || !te) {
      pe.current = null;
      return;
    }
    pe.current && (pe.current.cancelled = !0, pe.current = null);
    const Re = Dt(te), Xe = Oa(Re), Qe = V.current == null;
    y2(Xe);
    function qe(Se) {
      if (Se.open || (we.current = q3(Se.nativeEvent, se.current)), (Se.reason === n0 && Se.triggerElement?.hasAttribute(Lo("focus-guard")) || Se.reason === $w && Se.nativeEvent.type === "mouseleave") && (de.current = !0), Se.reason === hy)
        if (Se.nested)
          de.current = !1;
        else if (Bu(Se.nativeEvent) || my(Se.nativeEvent))
          de.current = !1;
        else {
          let Ie = !1;
          Dt(te).createElement("div").focus({
            get preventScroll() {
              return Ie = !0, !1;
            }
          }), Ie ? de.current = !1 : de.current = !0;
        }
    }
    I.on("openchange", qe);
    function je(Se) {
      const Ie = W.current;
      let Te = typeof Ie == "function" ? Ie(Se) : Ie;
      if (Te === void 0 || Te === !1)
        return null;
      Te === null && (Te = !0);
      const ft = E?.isConnected ? E : null, wt = Xe?.isConnected && qn(Xe) !== "body" ? Xe : null;
      let Nt = Qe ? wt || ft : ft || wt;
      return Nt || (Nt = b2() || null), typeof Te == "boolean" ? Nt : Wa(Te) || Nt || null;
    }
    return () => {
      I.off("openchange", qe);
      const Se = Oa(Re), Ie = le(), Te = st(N, Se) || Ie.some((ge) => ge === Se || st(ge, Se)) || ue && Qo(ue.nodesRef.current, U(), !1).some((ge) => st(ge.context?.elements.floating, Se)), ft = W.current, wt = we.current, Nt = je(wt), fe = {
        cancelled: !1
      };
      pe.current = fe, queueMicrotask(() => {
        pe.current === fe && (pe.current = null);
        const ge = Y3(Nt), Tt = (
          // eslint-disable-next-line react-hooks/exhaustive-deps
          P.current ?? typeof ft != "boolean"
        );
        if (!fe.cancelled && ft && !de.current && Jt(ge) && // If the focus moved somewhere else after mount, avoid returning focus
        // since it likely entered a different element which should be
        // respected: https://github.com/floating-ui/floating-ui/issues/2607
        (!(!Tt && ge !== Se && Se !== Re.body) || Te)) {
          const Et = {
            preventScroll: !0
          };
          wt === "keyboard" && (Et.focusVisible = !0), ge.focus(Et);
        }
        de.current = !1;
      });
    };
  }, [u, N, te, W, P, V, I, ue, E, U, le]), Le(() => {
    if (!Nr || z || !N)
      return;
    const Re = Oa(Dt(N));
    !Jt(Re) || !A0(Re) || st(N, Re) && Re.blur();
  }, [z, N]), Le(() => {
    if (!(u || !oe))
      return oe.setFocusManagerState({
        modal: y,
        closeOnFocusOut: b,
        open: z,
        onOpenChange: r.setOpen,
        domReference: E
      }), () => {
        oe.setFocusManagerState(null);
      };
  }, [u, oe, y, z, r, b, E]), Le(() => {
    if (!(u || !te))
      return x2(te), () => {
        queueMicrotask(M0);
      };
  }, [u, te]);
  const ct = !u && (y ? !G : !0) && (me || y);
  return /* @__PURE__ */ d.jsxs(w.Fragment, {
    children: [ct && /* @__PURE__ */ d.jsx(Lu, {
      "data-type": "inside",
      ref: ut,
      onFocus: (Re) => {
        if (y) {
          const Xe = ye();
          Ld(Xe[Xe.length - 1]);
        } else oe?.portalNode && (de.current = !1, Bo(Re, oe.portalNode) ? _y(E)?.focus() : Wa(T ?? oe.beforeOutsideRef)?.focus());
      }
    }), s, ct && /* @__PURE__ */ d.jsx(Lu, {
      "data-type": "inside",
      ref: _,
      onFocus: (Re) => {
        y ? Ld(ye()[0]) : oe?.portalNode && (b && (de.current = !0), Bo(Re, oe.portalNode) ? zy(E)?.focus() : Wa(v ?? oe.afterOutsideRef)?.focus());
      }
    })]
  });
}
function G3(l, r = {}) {
  const {
    enabled: s = !0,
    event: u = "click",
    toggle: c = !0,
    ignoreMouse: p = !1,
    stickIfOpen: g = !0,
    touchOpenDelay: m = 0,
    reason: y = py
  } = r, b = l.context.dataRef, x = w.useRef(void 0), v = O0(), T = Sr(), A = w.useMemo(() => {
    function R(z, E, N, I) {
      const O = pa(y, E, N);
      z && I === "touch" && m > 0 ? T.start(m, () => {
        l.setOpen(!0, O);
      }) : l.setOpen(z, O);
    }
    function M(z, E, N) {
      const I = b.current.openEvent, O = l.select("domReferenceElement") !== E;
      return z && O || !z || !c ? !0 : I && (typeof g == "function" ? g() : g) ? !N(I.type) : !1;
    }
    return {
      onPointerDown(z) {
        x.current = kd(z.pointerType) && my(z.nativeEvent) ? "virtual" : z.pointerType;
      },
      onMouseDown(z) {
        const E = x.current, N = z.nativeEvent, I = l.select("open");
        if (z.button !== 0 || u === "click" || kd(E) && p)
          return;
        const O = M(I, z.currentTarget, (X) => X === "click" || X === "mousedown"), U = ha(N), K = A0(U);
        if (K || E === "virtual") {
          R(O, N, K ? U : z.currentTarget, E);
          return;
        }
        const G = z.currentTarget;
        v.request(() => {
          R(O, N, G, E);
        });
      },
      onClick(z) {
        if (u === "mousedown-only")
          return;
        const E = x.current;
        if (u === "mousedown" && E) {
          x.current = void 0;
          return;
        }
        if (kd(E) && p)
          return;
        const N = l.select("open"), I = M(N, z.currentTarget, (O) => O === "click" || O === "mousedown" || O === "keydown" || O === "keyup");
        R(I, z.nativeEvent, z.currentTarget, E);
      },
      onKeyDown() {
        x.current = void 0;
      }
    };
  }, [b, u, p, y, l, g, c, v, T, m]);
  return w.useMemo(() => s ? {
    reference: A
  } : bn, [s, A]);
}
function X3() {
  return !1;
}
function Q3(l) {
  return {
    escapeKey: typeof l == "boolean" ? l : l?.escapeKey ?? !1,
    outsidePress: typeof l == "boolean" ? l : l?.outsidePress ?? !0
  };
}
function Z3(l, r = {}) {
  const {
    enabled: s = !0,
    escapeKey: u = !0,
    outsidePress: c = !0,
    outsidePressEvent: p = "sloppy",
    referencePress: g = X3,
    bubbles: m,
    externalTree: y
  } = r, b = l.useState("open"), x = l.useState("floatingElement"), {
    dataRef: v,
    events: T
  } = l.context, A = Ry(y), R = Ue(typeof c == "function" ? c : () => !1), M = typeof c == "function" ? R : c, z = M !== !1, E = Ue(() => p), {
    escapeKey: N,
    outsidePress: I
  } = Q3(m), O = w.useRef(!1), U = w.useRef(!1), K = w.useRef(!1), G = w.useRef(!1), X = w.useRef(!1), W = w.useRef(""), P = w.useRef(null), V = Sr(), ee = Sr(), ue = Sr(), oe = Ue(() => {
    ee.clear(), v.current.insideReactTree = !1;
  }), de = Ue((_) => {
    const Y = v.current.floatingContext?.nodeId;
    return (A ? Qo(A.nodesRef.current, Y) : []).some((ce) => ce.context?.open && !ce.context.dataRef.current[_]);
  }), J = Ue((_) => Ud(_, l.select("floatingElement")) || Ud(_, l.select("domReferenceElement"))), ne = Ue((_) => {
    g() && l.setOpen(!1, pa(py, _.nativeEvent));
  }), re = Ue((_) => {
    if (!b || !s || !u || _.key !== "Escape")
      return;
    const Y = p3(_) ? _.nativeEvent : _;
    if (X.current || Y.isComposing || !N && de("__escapeKeyBubbles"))
      return;
    const ae = pa(Ww, Y);
    l.setOpen(!1, ae), ae.isCanceled || _.preventDefault(), !N && !ae.isPropagationAllowed && _.stopPropagation();
  }), we = Ue(() => {
    v.current.insideReactTree = !0, ee.start(0, oe);
  }), se = Ue((_) => {
    if (!b || !s || _.button !== 0)
      return;
    const Y = ha(_.nativeEvent);
    st(l.select("floatingElement"), Y) && (O.current || (O.current = !0, U.current = !1));
  }), Ge = Ue((_) => {
    !b || !s || (_.defaultPrevented || _.nativeEvent.defaultPrevented) && O.current && (U.current = !0);
  });
  w.useEffect(() => {
    function _(Y) {
      Y.open || (G.current = !1);
    }
    return T.on("openchange", _), () => {
      T.off("openchange", _);
    };
  }, [T]), w.useEffect(() => oe, [oe]), w.useEffect(() => {
    if (!b || !s)
      return b || (G.current = !1, X.current = !1, W.current = "", P.current = null), oe;
    v.current.__escapeKeyBubbles = N, v.current.__outsidePressBubbles = I;
    const _ = new zr(), Y = Dt(x);
    function ae() {
      ue.clear(), X.current = !0;
    }
    function ce() {
      X.current = !0, ue.start(
        // 0ms or 1ms don't work in Safari. 5ms appears to consistently work.
        // Only apply to WebKit for the test to remain 0ms.
        Nr ? 5 : 0,
        () => {
          X.current = !1;
        }
      );
    }
    function me() {
      K.current = !0, _.start(0, () => {
        K.current = !1;
      });
    }
    function te() {
      O.current = !1, U.current = !1;
    }
    function ye() {
      const fe = W.current, ge = fe === "pen" || !fe ? "mouse" : fe, Tt = E(), Et = typeof Tt == "function" ? Tt() : Tt;
      return typeof Et == "string" ? Et : Et[ge];
    }
    function le(fe) {
      const ge = ye();
      return ge === "intentional" && fe.type !== "click" || ge === "sloppy" && fe.type === "click";
    }
    function pe(fe) {
      const ge = v.current.floatingContext?.nodeId, Tt = A && Qo(A.nodesRef.current, ge).some((Et) => Ud(fe, Et.context?.elements.floating));
      return J(fe) || Tt;
    }
    function ct(fe) {
      if (le(fe)) {
        fe.type !== "click" && !J(fe) && (_.clear(), K.current = !1), oe();
        return;
      }
      if (v.current.insideReactTree) {
        oe();
        return;
      }
      const ge = ha(fe), Tt = `[${Lo("inert")}]`, Et = wr(ge) ? ge.getRootNode() : null, Pe = Array.from((Si(Et) ? Et : Dt(l.select("floatingElement"))).querySelectorAll(Tt)), Cn = l.context.triggerElements;
      if (ge && (Cn.hasElement(ge) || Cn.hasMatchingElement((un) => st(un, ge))))
        return;
      let sn = wr(ge) ? ge : null;
      for (; sn && !Ou(sn); ) {
        const un = Wd(sn);
        if (Ou(un) || !wr(un))
          break;
        sn = un;
      }
      if (!(Pe.length && wr(ge) && !v3(ge) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
      !st(ge, l.select("floatingElement")) && // If the target root element contains none of the markers, then the
      // element was injected after the floating element rendered.
      Pe.every((un) => !st(sn, un)))) {
        if (Jt(ge) && !("touches" in fe)) {
          const un = Ou(ge), ea = Io(ge), Da = /auto|scroll/, Gl = un || Da.test(ea.overflowX), nl = un || Da.test(ea.overflowY), al = Gl && ge.clientWidth > 0 && ge.scrollWidth > ge.clientWidth, Ar = nl && ge.clientHeight > 0 && ge.scrollHeight > ge.clientHeight, Ft = ea.direction === "rtl", _i = Ar && (Ft ? fe.offsetX <= ge.offsetWidth - ge.clientWidth : fe.offsetX > ge.clientWidth), va = al && fe.offsetY > ge.clientHeight;
          if (_i || va)
            return;
        }
        if (!pe(fe)) {
          if (ye() === "intentional") {
            if (fe.detail !== 0 && !Bu(fe) && !G.current)
              return;
            if (K.current) {
              _.clear(), K.current = !1;
              return;
            }
          }
          typeof M == "function" && !M(fe) || de("__outsidePressBubbles") || (l.setOpen(!1, pa(hy, fe)), oe());
        }
      }
    }
    function Re(fe) {
      ye() !== "sloppy" || fe.pointerType === "touch" || !l.select("open") || !s || J(fe) || ct(fe);
    }
    function Xe(fe) {
      if (ye() !== "sloppy" || !l.select("open") || !s || J(fe))
        return;
      const ge = fe.touches[0];
      ge && (P.current = {
        startTime: Date.now(),
        startX: ge.clientX,
        startY: ge.clientY,
        dismissOnTouchEnd: !1,
        dismissOnMouseDown: !0
      }, V.start(1e3, () => {
        P.current && (P.current.dismissOnTouchEnd = !1, P.current.dismissOnMouseDown = !1);
      }));
    }
    function Qe(fe, ge) {
      const Tt = ha(fe);
      if (!Tt)
        return;
      const Et = vt(Tt, fe.type, () => {
        ge(fe), Et();
      });
    }
    function qe(fe) {
      W.current = "touch", Qe(fe, Xe);
    }
    function je(fe) {
      V.clear(), fe.type === "pointerdown" && (fe.button === 0 && (G.current = !0), W.current = fe.pointerType), !(fe.type === "mousedown" && P.current && !P.current.dismissOnMouseDown) && Qe(fe, (ge) => {
        ge.type === "pointerdown" ? Re(ge) : ct(ge);
      });
    }
    function Se(fe) {
      if (fe.type === "pointercancel" && (G.current = !1), !O.current)
        return;
      const ge = U.current;
      if (te(), ye() === "intentional") {
        if (fe.type === "pointercancel") {
          ge && me();
          return;
        }
        if (!pe(fe)) {
          if (ge) {
            me();
            return;
          }
          typeof M == "function" && !M(fe) || (_.clear(), K.current = !0, oe());
        }
      }
    }
    function Ie(fe) {
      if (ye() !== "sloppy" || !P.current || J(fe))
        return;
      const ge = fe.touches[0];
      if (!ge)
        return;
      const Tt = Math.abs(ge.clientX - P.current.startX), Et = Math.abs(ge.clientY - P.current.startY), Pe = Math.sqrt(Tt * Tt + Et * Et);
      Pe > 5 && (P.current.dismissOnTouchEnd = !0), Pe > 10 && (ct(fe), V.clear(), P.current = null);
    }
    function Te(fe) {
      Qe(fe, Ie);
    }
    function ft(fe) {
      ye() !== "sloppy" || !P.current || J(fe) || (P.current.dismissOnTouchEnd && ct(fe), V.clear(), P.current = null);
    }
    function wt(fe) {
      Qe(fe, ft);
    }
    const Nt = Tr(u && Tr(vt(Y, "keydown", re), vt(Y, "compositionstart", ae), vt(Y, "compositionend", ce)), z && Tr(vt(Y, "click", je, !0), vt(Y, "pointerdown", je, !0), vt(Y, "pointerup", Se, !0), vt(Y, "pointercancel", Se, !0), vt(Y, "mousedown", je, !0), vt(Y, "mouseup", Se, !0), vt(Y, "touchstart", qe, {
      capture: !0,
      passive: !0
    }), vt(Y, "touchmove", Te, {
      capture: !0,
      passive: !0
    }), vt(Y, "touchend", wt, {
      capture: !0,
      passive: !0
    })));
    return () => {
      Nt(), _.clear(), te(), K.current = !1;
    };
  }, [v, x, u, z, M, b, s, N, I, re, oe, E, de, J, A, l, V, ue]);
  const Je = w.useMemo(() => ({
    onKeyDown: re,
    onPointerDown: ne,
    onClick: ne
  }), [re, ne]), ut = w.useMemo(() => ({
    onKeyDown: re,
    // `onMouseDown` may be blocked if `event.preventDefault()` is called in
    // `onPointerDown`, such as with <NumberField.ScrubArea>.
    // See https://github.com/mui/base-ui/pull/3379
    onPointerDown: Ge,
    onMouseDown: Ge,
    onClickCapture: we,
    onMouseDownCapture(_) {
      we(), se(_);
    },
    onPointerDownCapture(_) {
      we(), se(_);
    },
    onMouseUpCapture: we,
    onTouchEndCapture: we,
    onTouchMoveCapture: we
  }), [re, we, se, Ge]);
  return w.useMemo(() => s ? {
    reference: Je,
    floating: ut,
    trigger: Je
  } : {}, [s, Je, ut]);
}
function K3(l) {
  const {
    popupStore: r,
    treatPopupAsFloatingElement: s = !1,
    floatingRootContext: u,
    floatingId: c,
    nested: p,
    onOpenChange: g
  } = l, m = r.useState("open"), y = r.useState("activeTriggerElement"), b = r.useState(s ? "popupElement" : "positionerElement"), x = g;
  return r.useSyncedValue("floatingId", c), Le(() => {
    const v = {
      open: m,
      floatingId: c,
      referenceElement: y,
      floatingElement: b
    };
    wr(y) && (v.domReferenceElement = y), u.state.positionReference === u.state.referenceElement && (v.positionReference = y), u.update(v);
  }, [m, c, y, b, u]), u.context.onOpenChange = x, u.context.nested = p, u;
}
function I3(l, r = !1, s = !1, u = !1) {
  const [c, p] = w.useState(l && r ? "idle" : void 0), [g, m] = w.useState(l && !u);
  return l && !g && (m(!0), p("starting")), !l && g && c !== "ending" && !s && p("ending"), !l && !g && c === "ending" && p(void 0), Le(() => {
    if (!l && g && c !== "ending" && s) {
      const y = Ra.request(() => {
        p("ending");
      });
      return () => {
        Ra.cancel(y);
      };
    }
  }, [l, g, c, s]), Le(() => {
    if (!l || r || c === void 0)
      return;
    const y = Ra.request(() => {
      p(void 0);
    });
    return () => {
      Ra.cancel(y);
    };
  }, [r, l, c]), Le(() => {
    if (!l || !r)
      return;
    l && g && c !== "idle" && p("starting");
    const y = Ra.request(() => {
      p("idle");
    });
    return () => {
      Ra.cancel(y);
    };
  }, [r, l, g, c]), {
    mounted: g,
    setMounted: m,
    transitionStatus: c
  };
}
function w2(l, r) {
  return l.getAnimations(r).filter((s) => {
    const u = s.effect?.getTiming();
    return u?.duration !== 1 / 0 && u?.iterations !== 1 / 0;
  });
}
let Cu = null;
function J3(l) {
  if (!Cu) {
    const r = [];
    Cu = r, queueMicrotask(() => {
      Cu = null, Wu.flushSync(() => {
        for (const s of r)
          s();
      });
    });
  }
  Cu.push(l);
}
function $3(l, r = !1, s = !1) {
  const u = O0();
  return Ue((c, p = null) => {
    u.cancel();
    const g = Wa(l);
    if (g == null)
      return;
    const m = g, y = () => {
      if (!s) {
        Wu.flushSync(c);
        return;
      }
      J3(() => {
        p?.aborted || c();
      });
    };
    if (typeof m.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
      c();
      return;
    }
    function b() {
      Promise.all(w2(m).map((x) => x.finished.then(Zu))).then(() => {
        p?.aborted || y();
      }, () => {
        if (p?.aborted)
          return;
        if (w2(m).some((v) => v.pending || v.playState !== "finished")) {
          b();
          return;
        }
        y();
      });
    }
    if (r) {
      const x = uy;
      if (!m.hasAttribute(x)) {
        u.request(b);
        return;
      }
      const v = new MutationObserver(() => {
        m.hasAttribute(x) || (v.disconnect(), b());
      });
      v.observe(m, {
        attributes: !0,
        attributeFilter: [x]
      }), p?.addEventListener("abort", () => v.disconnect(), {
        once: !0
      });
      return;
    }
    u.request(b);
  });
}
function jy(l) {
  const {
    enabled: r = !0,
    open: s,
    ref: u,
    batch: c = !1,
    onComplete: p
  } = l, g = Ue(p), m = $3(u, s, c);
  w.useEffect(() => {
    if (!r)
      return;
    const y = new AbortController();
    return m(g, y.signal), () => {
      y.abort();
    };
  }, [r, s, g, m]);
}
function F3(l) {
  const {
    open: r,
    ref: s,
    preventUnmountOnClose: u,
    setPreventUnmountOnClose: c,
    onUnmount: p,
    animateInitialOpen: g
  } = l, m = Ue(c), {
    mounted: y,
    setMounted: b,
    transitionStatus: x
  } = I3(r, !1, !1, g), v = r ? !1 : u;
  Le(() => {
    r && m(!1);
  }, [r, m]);
  const T = w.useRef(y), A = w.useRef(!1), R = C0(), M = () => {
    T.current = !1, b(!1), p();
  };
  Le(() => {
    T.current = y, A.current && (A.current = !1, !r && y && M());
  });
  const z = Ue(() => {
    if (T.current) {
      if (r) {
        A.current = !0, R();
        return;
      }
      M();
    }
  });
  return jy({
    enabled: y && !r && !v,
    open: r,
    ref: s,
    onComplete() {
      r || z();
    }
  }), {
    mounted: y,
    transitionStatus: x,
    preventUnmountingOnClose: v,
    forceUnmount: z
  };
}
const W3 = {
  tabIndex: -1,
  [l0]: ""
};
function P3(l) {
  return (r) => r === "touch" ? l.current : !0;
}
function eS(l, r = !1) {
  const s = N0(), u = L3() != null, c = ma(() => l(s, u)).current;
  return K3({
    popupStore: c,
    treatPopupAsFloatingElement: r,
    floatingRootContext: c.state.floatingRootContext,
    floatingId: s,
    nested: u,
    onOpenChange: c.setOpen
  }), c;
}
function tS({
  handle: l,
  store: r
}) {
  return Le(() => l.attachStore(r), [l, r]), null;
}
function S2(l) {
  const r = l.context.triggerElements.size;
  l.select("open") && l.state.triggerCount !== r && l.set("triggerCount", r);
}
function nS(l, r) {
  const s = w.useRef(null);
  return Ue((u) => {
    const c = s.current;
    if (c !== null) {
      if (c.element === u && c.store === r && c.id === l)
        return;
      s.current = null;
      const p = c.store;
      p.context.triggerElements.getById(c.id) === c.element && (p.context.triggerElements.delete(c.id), S2(p));
    }
    u !== null && l !== void 0 && (s.current = {
      store: r,
      id: l,
      element: u
    }, r.context.triggerElements.add(l, u), S2(r));
  });
}
function aS(l, r, s, u = !1) {
  let c = l.preventUnmountingOnClose;
  r ? c = !1 : u && (c = !0);
  const p = s?.id ?? null;
  let g = l.activeTriggerId, m = l.activeTriggerElement;
  return (p || r) && (g = p, m = s ?? null), {
    open: r,
    preventUnmountingOnClose: c,
    activeTriggerId: g,
    activeTriggerElement: m,
    // An open request without a trigger (a handle's `open(null)` or `openWithPayload()`) must not
    // be reassociated with a lone registered trigger later on. Controlled and default opens never
    // pass through here, so they keep claiming a lone trigger. A close request keeps the flag: a
    // controlled root may decline it and stay open, so the Root clears the flag only once the
    // popup is effectively closed.
    openedWithoutTrigger: r ? s == null : l.openedWithoutTrigger
  };
}
function lS(l, r, s, u) {
  const c = s.useState("isMountedByTrigger", l), p = nS(l, s), g = Ue((y) => {
    const b = s.select("open"), x = s.select("activeTriggerId");
    if (x === l) {
      const v = {
        activeTriggerElement: y,
        ...b ? u : null
      };
      s.update(v);
      return;
    }
    if (x == null && b && !s.state.openedWithoutTrigger) {
      const v = {
        activeTriggerId: l ?? null,
        activeTriggerElement: y,
        ...u
      };
      s.update(v);
    }
  }), m = Ue((y) => {
    p(y), y && g(y);
  });
  return Le(() => (m(r.current), () => m(null)), [m, r, s, l]), Le(() => {
    if (c) {
      const y = {
        activeTriggerElement: r.current,
        ...u
      };
      s.update(y);
    }
  }, [c, s, r, ...Object.values(u)]), {
    registerTrigger: m,
    isMountedByThisTrigger: c
  };
}
function iS(l, r = {}) {
  const {
    closeOnActiveTriggerUnmount: s = !1
  } = r, u = w.useRef(null), c = l.useState("open"), p = l.useState("triggerCount"), g = l.useState("activeTriggerId"), m = l.useState("activeTriggerElement");
  Le(() => {
    if (!c) {
      u.current = null, l.state.triggerCount !== 0 && l.set("triggerCount", 0), l.state.openedWithoutTrigger && l.set("openedWithoutTrigger", !1);
      return;
    }
    const y = l.context.triggerElements.size, b = {};
    l.state.triggerCount !== y && (b.triggerCount = y);
    const x = l.select("activeTriggerId");
    let v = null;
    if (x) {
      const T = l.context.triggerElements.getById(x);
      if (T)
        u.current = x, T !== l.state.activeTriggerElement && (b.activeTriggerElement = T);
      else {
        for (const [A, R] of l.context.triggerElements.entries())
          if (R === l.state.activeTriggerElement) {
            b.activeTriggerId = A, b.activeTriggerElement = R, u.current = A;
            break;
          }
        b.activeTriggerId === void 0 && (u.current === x ? v = x : u.current = null);
      }
    } else
      u.current = null;
    if (!v && !x && !l.state.openedWithoutTrigger && y === 1) {
      const T = l.context.triggerElements.entries().next();
      if (!T.done) {
        const [A, R] = T.value;
        b.activeTriggerId = A, b.activeTriggerElement = R, u.current = A;
      }
    }
    (b.triggerCount !== void 0 || b.activeTriggerId !== void 0 || b.activeTriggerElement !== void 0) && l.update(b), v && s && queueMicrotask(() => {
      if (l.select("open") && l.select("activeTriggerId") === v && !l.context.triggerElements.getById(v)) {
        const T = pa(dy);
        l.setOpen(!1, T), T.isCanceled || l.update({
          activeTriggerId: null,
          activeTriggerElement: null
        });
      }
    });
  }, [c, l, p, g, m, s]);
}
function rS(l, r, s, u) {
  const {
    mounted: c,
    transitionStatus: p,
    forceUnmount: g
  } = F3({
    open: l,
    ref: r.context.popupRef,
    preventUnmountOnClose: r.useState("preventUnmountingOnClose"),
    setPreventUnmountOnClose: (m) => r.set("preventUnmountingOnClose", m),
    animateInitialOpen: u,
    onUnmount() {
      r.update({
        activeTriggerId: null,
        activeTriggerElement: null,
        mounted: !1,
        preventUnmountingOnClose: !1
      }), r.context.onOpenChangeComplete?.(!1);
    }
  });
  return ma(() => (r.set("mounted", c), null)), r.useSyncedValues({
    mounted: c,
    transitionStatus: p
  }), {
    forceUnmount: g,
    transitionStatus: p
  };
}
function oS(l, r) {
  l.useSyncedValues(r), Le(() => () => {
    l.update({
      activeTriggerProps: bn,
      inactiveTriggerProps: bn,
      popupProps: bn
    });
  }, [l]);
}
function sS(l, r) {
  Le(() => {
    !r && l.state.openMethod !== null && l.set("openMethod", null);
  }, [r, l]), Le(() => () => {
    l.state.openMethod !== null && l.set("openMethod", null);
  }, [l]);
}
class uS {
  constructor() {
    lt(this, "idMap", /* @__PURE__ */ new Map());
  }
  /**
   * Adds a trigger element with the given ID.
   *
   * Note: The provided element is assumed to not be registered under multiple IDs.
   */
  add(r, s) {
    this.idMap.set(r, s);
  }
  /**
   * Removes the trigger element with the given ID.
   */
  delete(r) {
    this.idMap.delete(r);
  }
  /**
   * Whether the given element is registered as a trigger.
   */
  hasElement(r) {
    for (const s of this.idMap.values())
      if (s === r)
        return !0;
    return !1;
  }
  /**
   * Whether there is a registered trigger element matching the given predicate.
   */
  hasMatchingElement(r) {
    for (const s of this.idMap.values())
      if (r(s))
        return !0;
    return !1;
  }
  /**
   * Returns the trigger element associated with the given ID, or undefined if no such element exists.
   */
  getById(r) {
    return this.idMap.get(r);
  }
  /**
   * Returns an iterable of all registered trigger entries, where each entry is a tuple of [id, element].
   */
  entries() {
    return this.idMap.entries();
  }
  /**
   * Returns an iterable of all registered trigger elements.
   */
  elements() {
    return this.idMap.values();
  }
  /**
   * Returns the number of registered trigger elements.
   */
  get size() {
    return this.idMap.size;
  }
}
var Yd = { exports: {} }, Vd = {};
var T2;
function cS() {
  if (T2) return Vd;
  T2 = 1;
  var l = Zo();
  function r(v, T) {
    return v === T && (v !== 0 || 1 / v === 1 / T) || v !== v && T !== T;
  }
  var s = typeof Object.is == "function" ? Object.is : r, u = l.useState, c = l.useEffect, p = l.useLayoutEffect, g = l.useDebugValue;
  function m(v, T) {
    var A = T(), R = u({ inst: { value: A, getSnapshot: T } }), M = R[0].inst, z = R[1];
    return p(
      function() {
        M.value = A, M.getSnapshot = T, y(M) && z({ inst: M });
      },
      [v, A, T]
    ), c(
      function() {
        return y(M) && z({ inst: M }), v(function() {
          y(M) && z({ inst: M });
        });
      },
      [v]
    ), g(A), A;
  }
  function y(v) {
    var T = v.getSnapshot;
    v = v.value;
    try {
      var A = T();
      return !s(v, A);
    } catch {
      return !0;
    }
  }
  function b(v, T) {
    return T();
  }
  var x = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? b : m;
  return Vd.useSyncExternalStore = l.useSyncExternalStore !== void 0 ? l.useSyncExternalStore : x, Vd;
}
var E2;
function My() {
  return E2 || (E2 = 1, Yd.exports = cS()), Yd.exports;
}
var Pu = My(), Gd = { exports: {} }, Xd = {};
var _2;
function fS() {
  if (_2) return Xd;
  _2 = 1;
  var l = Zo(), r = My();
  function s(b, x) {
    return b === x && (b !== 0 || 1 / b === 1 / x) || b !== b && x !== x;
  }
  var u = typeof Object.is == "function" ? Object.is : s, c = r.useSyncExternalStore, p = l.useRef, g = l.useEffect, m = l.useMemo, y = l.useDebugValue;
  return Xd.useSyncExternalStoreWithSelector = function(b, x, v, T, A) {
    var R = p(null);
    if (R.current === null) {
      var M = { hasValue: !1, value: null };
      R.current = M;
    } else M = R.current;
    R = m(
      function() {
        function E(K) {
          if (!N) {
            if (N = !0, I = K, K = T(K), A !== void 0 && M.hasValue) {
              var G = M.value;
              if (A(G, K))
                return O = G;
            }
            return O = K;
          }
          if (G = O, u(I, K)) return G;
          var X = T(K);
          return A !== void 0 && A(G, X) ? (I = K, G) : (I = K, O = X);
        }
        var N = !1, I, O, U = v === void 0 ? null : v;
        return [
          function() {
            return E(x());
          },
          U === null ? void 0 : function() {
            return E(U());
          }
        ];
      },
      [x, v, T, A]
    );
    var z = c(b, R[0], R[1]);
    return g(
      function() {
        M.hasValue = !0, M.value = z;
      },
      [z]
    ), y(z), z;
  }, Xd;
}
var z2;
function dS() {
  return z2 || (z2 = 1, Gd.exports = fS()), Gd.exports;
}
var pS = dS();
const r0 = [];
let o0;
function hS() {
  return o0;
}
function gS(l) {
  r0.push(l);
}
function Dy(l) {
  const r = (s, u) => {
    const c = ma(vS).current;
    let p;
    try {
      o0 = c;
      for (const g of r0)
        g.before(c);
      p = l(s, u);
      for (const g of r0)
        g.after(c);
      c.didInitialize = !0;
    } finally {
      o0 = void 0;
    }
    return p;
  };
  return r.displayName = l.displayName || l.name, r;
}
function mS(l) {
  return /* @__PURE__ */ w.forwardRef(Dy(l));
}
function vS() {
  return {
    didInitialize: !1
  };
}
const yS = Qu(19), bS = yS ? wS : SS;
function ky(l, r, s, u, c) {
  return bS(l, r, s, u, c);
}
function xS(l, r, s, u, c) {
  const p = w.useCallback(() => r(l.getSnapshot(), s, u, c), [l, r, s, u, c]);
  return Pu.useSyncExternalStore(l.subscribe, p, p);
}
gS({
  before(l) {
    l.syncIndex = 0, l.didInitialize || (l.syncTick = 1, l.syncHooks = [], l.didChangeStore = !0, l.getSnapshot = () => {
      let r = !1;
      for (let s = 0; s < l.syncHooks.length; s += 1) {
        const u = l.syncHooks[s], c = u.selector(u.store.state, u.a1, u.a2, u.a3);
        Object.is(u.value, c) || (r = !0, u.value = c);
      }
      return r && (l.syncTick += 1), l.syncTick;
    });
  },
  after(l) {
    l.syncHooks.length > 0 && (l.didChangeStore && (l.didChangeStore = !1, l.subscribe = (r) => {
      const s = /* @__PURE__ */ new Set();
      for (const c of l.syncHooks)
        s.add(c.store);
      const u = [];
      for (const c of s)
        u.push(c.subscribe(r));
      return () => {
        for (const c of u)
          c();
      };
    }), Pu.useSyncExternalStore(l.subscribe, l.getSnapshot, l.getSnapshot));
  }
});
function wS(l, r, s, u, c) {
  const p = hS();
  if (!p)
    return xS(l, r, s, u, c);
  const g = p.syncIndex;
  p.syncIndex += 1;
  let m;
  return p.didInitialize ? (m = p.syncHooks[g], (m.store !== l || m.selector !== r || !Object.is(m.a1, s) || !Object.is(m.a2, u) || !Object.is(m.a3, c)) && (m.store !== l && (p.didChangeStore = !0), m.store = l, m.selector = r, m.a1 = s, m.a2 = u, m.a3 = c, m.value = r(l.getSnapshot(), s, u, c))) : (m = {
    store: l,
    selector: r,
    a1: s,
    a2: u,
    a3: c,
    value: r(l.getSnapshot(), s, u, c)
  }, p.syncHooks.push(m)), m.value;
}
function SS(l, r, s, u, c) {
  return pS.useSyncExternalStoreWithSelector(l.subscribe, l.getSnapshot, l.getSnapshot, (p) => r(p, s, u, c));
}
class TS {
  /**
   * The current state of the store.
   * This property is updated immediately when the state changes as a result of calling {@link setState}, {@link update}, or {@link set}.
   * To subscribe to state changes, use the {@link useState} method. The value returned by {@link useState} is updated after the component renders (similarly to React's useState).
   * The values can be used directly (to avoid subscribing to the store) in effects or event handlers.
   *
   * Do not modify properties in state directly. Instead, use the provided methods to ensure proper state management and listener notification.
   */
  // Internal state to handle recursive `setState()` calls
  constructor(r) {
    /**
     * Registers a listener that will be called whenever the store's state changes.
     *
     * @param fn The listener function to be called on state changes.
     * @returns A function to unsubscribe the listener.
     */
    lt(this, "subscribe", (r) => (this.listeners.add(r), () => {
      this.listeners.delete(r);
    }));
    /**
     * Returns the current state of the store.
     */
    lt(this, "getSnapshot", () => this.state);
    this.state = r, this.listeners = /* @__PURE__ */ new Set(), this.updateTick = 0;
  }
  /**
   * Creates a store with the given initial state, constructing the class it is called on.
   * Calling it on a generic base class (e.g. `ReactStore.create(...)`) constructs that
   * class but degrades the inferred instance type to `Store`; use `new` there instead.
   */
  static create(r) {
    return new this(r);
  }
  /**
   * Updates the entire store's state and notifies all registered listeners.
   *
   * @param newState The new state to set for the store.
   */
  setState(r) {
    if (this.state === r)
      return;
    this.state = r, this.updateTick += 1;
    const s = this.updateTick;
    for (const u of this.listeners) {
      if (s !== this.updateTick)
        return;
      u(r);
    }
  }
  /**
   * Merges the provided changes into the current state and notifies listeners if there are changes.
   * Each value must match its state key. Pass an exact known subset rather than a broad
   * `Partial<State>`, which may contain `undefined` for required state fields.
   *
   * @param changes An object containing the changes to apply to the current state.
   */
  update(r) {
    for (const s in r)
      if (!Object.is(this.state[s], r[s])) {
        this.setState({
          ...this.state,
          ...r
        });
        return;
      }
  }
  /**
   * Sets a specific key in the store's state to a new value and notifies listeners if the value has changed.
   *
   * @param key The key in the store's state to update.
   * @param value The new value to set for the specified key.
   */
  set(r, s) {
    Object.is(this.state[r], s) || this.setState({
      ...this.state,
      [r]: s
    });
  }
  /**
   * Gives the state a new reference and updates all registered listeners.
   */
  notifyAll() {
    const r = {
      ...this.state
    };
    this.setState(r);
  }
  use(r, s, u, c) {
    return ky(this, r, s, u, c);
  }
}
class Uy extends TS {
  /**
   * Creates a new ReactStore instance.
   *
   * @param state Initial state of the store.
   * @param context Non-reactive context values.
   * @param selectors Optional selectors for use with `useState`.
   */
  constructor(r, s = {}, u) {
    super(r), this.context = s, this.selectors = u;
  }
  /**
   * Non-reactive values such as refs, callbacks, etc.
   */
  /**
   * Synchronizes a single external value into the store.
   *
   * Note that the while the value in `state` is updated immediately, the value returned
   * by `useState` is updated before the next render (similarly to React's `useState`).
   */
  useSyncedValue(r, s) {
    w.useDebugValue(r);
    const u = this;
    Le(() => {
      u.state[r] !== s && u.set(r, s);
    }, [u, r, s]);
  }
  /**
   * Synchronizes a single external value into the store and
   * cleans it up (sets to `undefined`) on unmount.
   *
   * Note that the while the value in `state` is updated immediately, the value returned
   * by `useState` is updated before the next render (similarly to React's `useState`).
   */
  useSyncedValueWithCleanup(r, s) {
    const u = this;
    Le(() => (u.state[r] !== s && u.set(r, s), () => {
      u.set(r, void 0);
    }), [u, r, s]);
  }
  /**
   * Synchronizes multiple external values into the store.
   * Each value must match its state key. Pass an exact known subset rather than a broad
   * `Partial<State>`, which may contain `undefined` for required state fields.
   *
   * Note that the while the values in `state` are updated immediately, the values returned
   * by `useState` are updated before the next render (similarly to React's `useState`).
   *
   * @param statePart An exact subset of state fields to synchronize. Unknown keys are not accepted.
   */
  useSyncedValues(r) {
    const s = this, u = Object.values(r);
    Le(() => {
      s.update(r);
    }, [s, ...u]);
  }
  /**
   * Registers a controllable prop pair (`controlled`, `defaultValue`) for a specific key. If `controlled`
   * is non-undefined, the store's state at `key` is updated to match `controlled`.
   */
  useControlledProp(r, s) {
    w.useDebugValue(r);
    const u = this, c = s !== void 0;
    Le(() => {
      c && !Object.is(u.state[r], s) && u.setState({
        ...u.state,
        [r]: s
      });
    }, [u, r, s, c]);
  }
  /** Gets the current value from the store using a selector with the provided key.
   *
   * @param key Key of the selector to use.
   */
  select(r, s, u, c) {
    const p = this.selectors[r];
    return p(this.state, s, u, c);
  }
  /**
   * Returns a value from the store's state using a selector function.
   * Used to subscribe to specific parts of the state.
   * This methods causes a rerender whenever the selected state changes.
   *
   * @param key Key of the selector to use.
   */
  useState(r, s, u, c) {
    return w.useDebugValue(r), ky(this, this.selectors[r], s, u, c);
  }
  /**
   * Wraps a function with `useStableCallback` to ensure it has a stable reference
   * and assigns it to the context.
   *
   * @param key Key of the event callback. Must be a function in the context.
   * @param fn Function to assign.
   */
  useContextCallback(r, s) {
    w.useDebugValue(r);
    const u = Ue(s ?? Zu);
    this.context[r] = u;
  }
  /**
   * Returns a stable setter function for a specific key in the store's state.
   * It's commonly used to pass as a ref callback to React elements.
   *
   * @param key Key of the state to set.
   */
  useStateSetter(r) {
    const s = w.useRef(void 0);
    return s.current === void 0 && (s.current = (u) => {
      this.set(r, u);
    }), s.current;
  }
  /**
   * Observes changes derived from the store's selectors and calls the listener when the selected value changes.
   *
   * @param key Key of the selector to observe.
   * @param listener Listener function called when the selector result changes.
   */
  observe(r, s) {
    let u;
    typeof r == "function" ? u = r : u = this.selectors[r];
    let c = u(this.state);
    return s(c, c, this), this.subscribe((p) => {
      const g = u(p);
      if (!Object.is(c, g)) {
        const m = c;
        c = g, s(g, m, this);
      }
    });
  }
}
const ES = {
  open: (l) => l.open,
  transitionStatus: (l) => l.transitionStatus,
  domReferenceElement: (l) => l.domReferenceElement,
  referenceElement: (l) => l.positionReference ?? l.referenceElement,
  floatingElement: (l) => l.floatingElement,
  floatingId: (l) => l.floatingId
};
class _S extends Uy {
  constructor(s) {
    const {
      syncOnly: u,
      nested: c,
      onOpenChange: p,
      triggerElements: g,
      ...m
    } = s;
    super({
      ...m,
      positionReference: m.referenceElement,
      domReferenceElement: m.referenceElement
    }, {
      onOpenChange: p,
      dataRef: {
        current: {}
      },
      events: U3(),
      nested: c,
      triggerElements: g
    }, ES);
    /**
     * Syncs the event used by hover logic to distinguish hover-open from click-like interaction.
     */
    lt(this, "syncOpenEvent", (s, u) => {
      (!s || !this.state.open || // Prevent a pending hover-open from overwriting a click-open event, while allowing
      // click events to upgrade a hover-open.
      u != null && h3(u)) && (this.context.dataRef.current.openEvent = s ? u : void 0);
    });
    /**
     * Runs the root-owned side effects for an open state change.
     */
    lt(this, "dispatchOpenChange", (s, u) => {
      this.syncOpenEvent(s, u.event);
      const c = {
        open: s,
        reason: u.reason,
        nativeEvent: u.event,
        nested: this.context.nested,
        triggerElement: u.trigger
      };
      this.context.events.emit("openchange", c);
    });
    /**
     * Emits the `openchange` event through the internal event emitter and calls the `onOpenChange` handler with the provided arguments.
     *
     * @param newOpen The new open state.
     * @param eventDetails Details about the event that triggered the open state change.
     */
    lt(this, "setOpen", (s, u) => {
      if (this.syncOnly) {
        this.context.onOpenChange?.(s, u);
        return;
      }
      this.dispatchOpenChange(s, u), this.context.onOpenChange?.(s, u);
    });
    this.syncOnly = u;
  }
}
function zS(l, r, s = !1) {
  return {
    open: !1,
    openProp: void 0,
    mounted: !1,
    transitionStatus: void 0,
    floatingRootContext: new _S({
      open: !1,
      transitionStatus: void 0,
      floatingElement: null,
      referenceElement: null,
      triggerElements: l,
      floatingId: r,
      syncOnly: !0,
      nested: s,
      onOpenChange: void 0
    }),
    floatingId: r,
    triggerCount: 0,
    preventUnmountingOnClose: !1,
    payload: void 0,
    activeTriggerId: null,
    activeTriggerElement: null,
    openedWithoutTrigger: !1,
    triggerIdProp: void 0,
    popupElement: null,
    positionerElement: null,
    activeTriggerProps: bn,
    inactiveTriggerProps: bn,
    popupProps: bn
  };
}
const qo = (l) => l.triggerIdProp ?? l.activeTriggerId, qu = (l) => l.openProp ?? l.open, C2 = (l) => (l.popupElement?.id ?? l.floatingId) || void 0;
function Hy(l, r) {
  return r !== void 0 && qu(l) && qo(l) === r;
}
function CS(l, r) {
  return Hy(l, r) ? !0 : r !== void 0 && qu(l) && qo(l) == null && !l.openedWithoutTrigger && l.triggerCount === 1;
}
const NS = {
  open: qu,
  mounted: (l) => l.mounted,
  // `open` is written synchronously on an open change; `mounted`/`transitionStatus` sync in a
  // layout effect. Match useTransitionStatus so a retained popup does not miss its starting phase.
  transitionStatus: (l) => qu(l) && !l.mounted ? "starting" : l.transitionStatus,
  floatingRootContext: (l) => l.floatingRootContext,
  triggerCount: (l) => l.triggerCount,
  preventUnmountingOnClose: (l) => l.preventUnmountingOnClose,
  payload: (l) => l.payload,
  activeTriggerId: qo,
  activeTriggerElement: (l) => l.mounted ? l.activeTriggerElement : null,
  popupId: C2,
  /**
   * Whether the trigger with the given ID was used to open the popup.
   */
  isTriggerActive: (l, r) => r !== void 0 && qo(l) === r,
  /**
   * Whether the popup is open and was activated by a trigger with the given ID.
   */
  isOpenedByTrigger: (l, r) => Hy(l, r),
  /**
   * Whether the popup is mounted and was activated by a trigger with the given ID.
   */
  isMountedByTrigger: (l, r) => r !== void 0 && qo(l) === r && l.mounted,
  triggerProps: (l, r) => r ? l.activeTriggerProps : l.inactiveTriggerProps,
  /**
   * Popup id for the trigger that currently owns the open popup.
   */
  triggerPopupId: (l, r) => CS(l, r) ? C2(l) : void 0,
  popupProps: (l) => l.popupProps,
  popupElement: (l) => l.popupElement,
  positionerElement: (l) => l.positionerElement
};
function AS(l) {
  const r = w.useCallback((u) => l === void 0 ? Zu : l.subscribeStore(u), [l]), s = w.useCallback(() => l === void 0 ? void 0 : l.store, [l]);
  return Pu.useSyncExternalStore(r, s, () => l?.serverStore);
}
const By = /* @__PURE__ */ w.createContext(void 0);
function OS() {
  const l = w.useContext(By);
  if (l === void 0)
    throw new Error(Cr(26));
  return l;
}
const s0 = "ArrowUp", u0 = "ArrowDown", c0 = "ArrowLeft", f0 = "ArrowRight", d0 = "Home", p0 = "End", Ly = /* @__PURE__ */ new Set([s0, u0, c0, f0, d0, p0]), RS = "Shift", jS = [RS, "Control", "Alt", "Meta"];
function MS(l) {
  return Jt(l) && l.tagName === "INPUT";
}
function N2(l) {
  return !!(MS(l) && l.selectionStart != null || Jt(l) && l.tagName === "TEXTAREA");
}
function A2(l, r, s, u) {
  if (!l || !r || !r.scrollTo)
    return;
  let c = l.scrollLeft, p = l.scrollTop;
  const g = l.clientWidth < l.scrollWidth, m = l.clientHeight < l.scrollHeight;
  if (g && u !== "vertical") {
    const y = O2(l, r, "left"), b = Nu(l), x = Nu(r);
    s === "ltr" && (y + r.offsetWidth + x.scrollMarginRight > l.scrollLeft + l.clientWidth - b.scrollPaddingRight ? c = y + r.offsetWidth + x.scrollMarginRight - l.clientWidth + b.scrollPaddingRight : y - x.scrollMarginLeft < l.scrollLeft + b.scrollPaddingLeft && (c = y - x.scrollMarginLeft - b.scrollPaddingLeft)), s === "rtl" && (y - x.scrollMarginLeft < l.scrollLeft + b.scrollPaddingLeft ? c = y - x.scrollMarginLeft - b.scrollPaddingLeft : y + r.offsetWidth + x.scrollMarginRight > l.scrollLeft + l.clientWidth - b.scrollPaddingRight && (c = y + r.offsetWidth + x.scrollMarginRight - l.clientWidth + b.scrollPaddingRight));
  }
  if (m && u !== "horizontal") {
    const y = O2(l, r, "top"), b = Nu(l), x = Nu(r);
    y - x.scrollMarginTop < l.scrollTop + b.scrollPaddingTop ? p = y - x.scrollMarginTop - b.scrollPaddingTop : y + r.offsetHeight + x.scrollMarginBottom > l.scrollTop + l.clientHeight - b.scrollPaddingBottom && (p = y + r.offsetHeight + x.scrollMarginBottom - l.clientHeight + b.scrollPaddingBottom);
  }
  l.scrollTo({
    left: c,
    top: p,
    behavior: "auto"
  });
}
function O2(l, r, s) {
  const u = s === "left" ? "offsetLeft" : "offsetTop";
  let c = 0;
  for (; r.offsetParent && (c += r[u], r.offsetParent !== l); )
    r = r.offsetParent;
  return c;
}
function Nu(l) {
  const r = getComputedStyle(l);
  return {
    scrollMarginTop: parseFloat(r.scrollMarginTop) || 0,
    scrollMarginRight: parseFloat(r.scrollMarginRight) || 0,
    scrollMarginBottom: parseFloat(r.scrollMarginBottom) || 0,
    scrollMarginLeft: parseFloat(r.scrollMarginLeft) || 0,
    scrollPaddingTop: parseFloat(r.scrollPaddingTop) || 0,
    scrollPaddingRight: parseFloat(r.scrollPaddingRight) || 0,
    scrollPaddingBottom: parseFloat(r.scrollPaddingBottom) || 0,
    scrollPaddingLeft: parseFloat(r.scrollPaddingLeft) || 0
  };
}
const DS = "--nested-dialogs", kS = "data-nested-dialog-open", US = {
  ...fy,
  ...cy,
  nestedDialogOpen(l) {
    return l ? {
      [kS]: ""
    } : null;
  }
}, HS = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const {
    render: u,
    className: c,
    style: p,
    finalFocus: g,
    initialFocus: m,
    ...y
  } = r, b = Vl(), x = b.useState("descriptionElementId"), v = b.useState("disablePointerDismissal"), T = b.useState("floatingRootContext"), A = b.useState("popupProps"), R = b.useState("modal"), M = b.useState("mounted"), z = b.useState("nested"), E = b.useState("nestedOpenDialogCount"), N = b.useState("open"), I = b.useState("openMethod"), O = b.useState("titleElementId"), U = b.useState("transitionStatus"), K = b.useState("role"), G = T.useState("floatingId");
  OS(), jy({
    open: N,
    ref: b.context.popupRef,
    onComplete() {
      N && b.context.onOpenChangeComplete?.(!0);
    }
  });
  const X = m === void 0 ? P3(b.context.popupRef) : m, W = E > 0, P = b.useStateSetter("popupElement"), ee = Yn("div", r, {
    state: {
      open: N,
      nested: z,
      transitionStatus: U,
      nestedDialogOpen: W
    },
    props: [A, {
      id: G,
      "aria-labelledby": O,
      "aria-describedby": x,
      role: K,
      ...W3,
      hidden: !M,
      onKeyDown(ue) {
        Ly.has(ue.key) && ue.stopPropagation();
      },
      style: {
        [DS]: E
      }
    }, y],
    ref: [s, b.context.popupRef, P],
    stateAttributesMapping: US
  });
  return /* @__PURE__ */ d.jsx(V3, {
    context: T,
    openInteractionType: I,
    disabled: !M,
    closeOnFocusOut: !v,
    initialFocus: X,
    returnFocus: g,
    modal: R !== !1,
    restoreFocus: "popup",
    children: ee
  });
});
function BS(l) {
  return Qu(19) ? l : l ? "true" : void 0;
}
const LS = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const {
    cutout: u,
    ...c
  } = r;
  let p;
  if (u) {
    const g = u.getBoundingClientRect();
    p = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${g.left}px ${g.top}px,${g.left}px ${g.bottom}px,${g.right}px ${g.bottom}px,${g.right}px ${g.top}px,${g.left}px ${g.top}px)`;
  }
  return /* @__PURE__ */ d.jsx("div", {
    ref: s,
    role: "presentation",
    "data-base-ui-inert": "",
    ...c,
    style: {
      position: "fixed",
      inset: 0,
      userSelect: "none",
      WebkitUserSelect: "none",
      clipPath: p
    }
  });
}), qS = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const {
    keepMounted: u = !1,
    ...c
  } = r, p = Vl(), g = p.useState("mounted"), m = p.useState("modal"), y = p.useState("open");
  return g || u ? /* @__PURE__ */ d.jsx(By.Provider, {
    value: u,
    children: /* @__PURE__ */ d.jsxs(k3, {
      ref: s,
      ...c,
      children: [g && m === !0 && /* @__PURE__ */ d.jsx(LS, {
        ref: p.context.internalBackdropRef,
        inert: BS(!y)
      }), r.children]
    })
  }) : null;
});
let R2 = {}, j2 = {}, M2 = "";
function ec(l, r) {
  return M4(l) ? l : r;
}
function D2(l, r, s) {
  return /hidden|clip/.test(l.getComputedStyle(ec(r, s)).overflowY);
}
function YS(l) {
  if (typeof document > "u")
    return !1;
  const r = Dt(l);
  return Pn(r).innerWidth - r.documentElement.clientWidth > 0;
}
function VS(l) {
  if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u")
    return !1;
  const s = Dt(l), u = s.documentElement, c = s.body, p = ec(u, c), g = p.style.overflowY, m = u.style.scrollbarGutter;
  u.style.scrollbarGutter = "stable", p.style.overflowY = "scroll";
  const y = p.offsetWidth;
  p.style.overflowY = "hidden";
  const b = p.offsetWidth;
  return p.style.overflowY = g, u.style.scrollbarGutter = m, y === b;
}
function GS(l) {
  const r = Dt(l), s = r.documentElement, u = r.body, c = ec(s, u), p = {
    overflowY: c.style.overflowY,
    overflowX: c.style.overflowX
  };
  return Object.assign(c.style, {
    overflowY: "hidden",
    overflowX: "hidden"
  }), () => {
    Object.assign(c.style, p);
  };
}
function XS(l) {
  const r = Dt(l), s = r.documentElement, u = r.body, c = Pn(s);
  let p = 0, g = 0, m = !1;
  const y = Ra.create();
  if (Nr && (c.visualViewport?.scale ?? 1) !== 1)
    return () => {
    };
  function b() {
    const A = c.getComputedStyle(s), R = c.getComputedStyle(u), E = (A.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
    p = s.scrollTop, g = s.scrollLeft, R2 = {
      scrollbarGutter: s.style.scrollbarGutter,
      overflowY: s.style.overflowY,
      overflowX: s.style.overflowX
    }, M2 = s.style.scrollBehavior, j2 = {
      position: u.style.position,
      height: u.style.height,
      width: u.style.width,
      boxSizing: u.style.boxSizing,
      overflowY: u.style.overflowY,
      overflowX: u.style.overflowX,
      scrollBehavior: u.style.scrollBehavior
    };
    const N = s.scrollHeight > s.clientHeight, I = s.scrollWidth > s.clientWidth, O = A.overflowY === "scroll" || R.overflowY === "scroll", U = A.overflowX === "scroll" || R.overflowX === "scroll", K = Math.max(0, c.innerWidth - u.clientWidth), G = Math.max(0, c.innerHeight - u.clientHeight), X = parseFloat(R.marginTop) + parseFloat(R.marginBottom), W = parseFloat(R.marginLeft) + parseFloat(R.marginRight), P = ec(s, u);
    if (m = VS(l), m) {
      s.style.scrollbarGutter = E, P.style.overflowY = "hidden", P.style.overflowX = "hidden";
      return;
    }
    Object.assign(s.style, {
      scrollbarGutter: E,
      overflowY: "hidden",
      overflowX: "hidden"
    }), (N || O) && (s.style.overflowY = "scroll"), (I || U) && (s.style.overflowX = "scroll"), Object.assign(u.style, {
      position: "relative",
      height: X || G ? `calc(100dvh - ${X + G}px)` : "100dvh",
      width: W || K ? `calc(100vw - ${W + K}px)` : "100vw",
      boxSizing: "border-box",
      // Assign the longhands that `cleanup` restores, so nothing is left behind.
      overflowY: "hidden",
      overflowX: "hidden",
      scrollBehavior: "unset"
    }), u.scrollTop = p, u.scrollLeft = g, s.setAttribute("data-base-ui-scroll-locked", ""), s.style.scrollBehavior = "unset";
  }
  function x() {
    Object.assign(s.style, R2), Object.assign(u.style, j2), m || (s.scrollTop = p, s.scrollLeft = g, s.removeAttribute("data-base-ui-scroll-locked"), s.style.scrollBehavior = M2);
  }
  function v() {
    x(), y.request(b);
  }
  b();
  const T = vt(c, "resize", v);
  return () => {
    y.cancel(), x(), typeof c.removeEventListener == "function" && T();
  };
}
class QS {
  constructor() {
    lt(this, "lockCount", 0);
    lt(this, "restore", null);
    lt(this, "timeoutLock", zr.create());
    lt(this, "timeoutUnlock", zr.create());
    lt(this, "release", () => {
      this.lockCount -= 1, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
    });
    lt(this, "unlock", () => {
      this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
    });
  }
  acquire(r) {
    return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(r)), this.release;
  }
  lock(r) {
    if (this.lockCount === 0 || this.restore !== null)
      return;
    const s = Dt(r), u = s.documentElement, c = s.body, p = Pn(u);
    if (D2(p, u, c)) {
      const m = new p.MutationObserver(() => {
        D2(p, u, c) || (m.disconnect(), this.restore = null, this.lock(r));
      }), y = {
        attributes: !0
      };
      m.observe(u, y), m.observe(c, y), this.restore = () => m.disconnect();
      return;
    }
    const g = $u || !YS(r);
    this.restore = g ? GS(r) : XS(r);
  }
}
const ZS = new QS();
function KS(l = !0, r = null) {
  Le(() => {
    if (l)
      return ZS.acquire(r);
  }, [l, r]);
}
function IS({
  store: l,
  parentContext: r,
  isDrawer: s
}) {
  const u = l.useState("open"), c = l.useState("mounted"), p = l.useState("disablePointerDismissal"), g = l.useState("modal"), m = l.useState("popupElement"), y = l.useState("floatingRootContext"), [b, x] = w.useState(0), [v, T] = w.useState(0), A = b === 0, R = Z3(y, {
    outsidePressEvent() {
      return l.context.internalBackdropRef.current || l.context.backdropRef.current ? "intentional" : {
        mouse: g === "trap-focus" ? "sloppy" : "intentional",
        touch: "sloppy"
      };
    },
    outsidePress(M) {
      if (!l.context.outsidePressEnabledRef.current || "button" in M && M.button !== 0)
        return !1;
      if ("touches" in M) {
        if (M.type === "touchend") {
          if (M.changedTouches.length !== 1 || M.touches.length !== 0)
            return !1;
        } else if (M.touches.length !== 1)
          return !1;
      }
      const z = ha(M);
      if (A && !p) {
        if (g) {
          const E = l.context.internalBackdropRef.current, N = l.context.backdropRef.current;
          return E || N ? E === z || N === z || st(z, m) && !z?.hasAttribute("data-base-ui-portal") : !0;
        }
        return !0;
      }
      return !1;
    },
    escapeKey: A
  });
  return KS(u && g === !0, m), l.useContextCallback("onNestedDialogOpen", (M, z) => {
    !l.select("open") && !l.select("mounted") || (x(M), T(z));
  }), Le(() => {
    !u && !c && (x(0), T(0));
  }, [u, c]), Le(() => (r?.onNestedDialogOpen && u && r.onNestedDialogOpen(b + 1, v + (s ? 1 : 0)), () => {
    r?.onNestedDialogOpen && u && r.onNestedDialogOpen(0, 0);
  }), [s, u, b, v, r]), oS(l, {
    // `enabled` is not passed to `useDismiss`, so its props are always defined,
    // and `trigger` is the same object as `reference`.
    activeTriggerProps: R.reference,
    inactiveTriggerProps: R.trigger,
    // DialogPopup and DrawerPopup spread `FOCUSABLE_POPUP_PROPS` directly, so
    // this only needs to carry the dismiss handlers.
    popupProps: R.floating,
    nestedOpenDialogCount: b,
    nestedOpenDrawerCount: v
  }), null;
}
const JS = {
  ...NS,
  modal: (l) => l.modal,
  nested: (l) => l.nested,
  nestedOpenDialogCount: (l) => l.nestedOpenDialogCount,
  nestedOpenDrawerCount: (l) => l.nestedOpenDrawerCount,
  disablePointerDismissal: (l) => l.disablePointerDismissal,
  openMethod: (l) => l.openMethod,
  descriptionElementId: (l) => l.descriptionElementId,
  titleElementId: (l) => l.titleElementId,
  viewportElement: (l) => l.viewportElement,
  role: (l) => l.role
};
class $S extends Uy {
  constructor(s, u, c) {
    const p = new uS(), g = FS(s, p, u, c);
    super(g, WS(p), JS);
    lt(this, "setOpen", (s, u) => {
      u.preventUnmountOnClose = () => {
        this.set("preventUnmountingOnClose", !0);
      }, !s && u.trigger == null && this.state.activeTriggerId != null && (u.trigger = this.state.activeTriggerElement ?? void 0), this.context.onOpenChange?.(s, u), !u.isCanceled && (this.state.floatingRootContext.dispatchOpenChange(s, u), this.update(aS(this.state, s, u.trigger)));
    });
  }
}
function FS(l, r, s, u = !1) {
  return {
    ...zS(r, s, u),
    modal: !0,
    disablePointerDismissal: !1,
    viewportElement: null,
    descriptionElementId: void 0,
    titleElementId: void 0,
    openMethod: null,
    nested: !1,
    nestedOpenDialogCount: 0,
    nestedOpenDrawerCount: 0,
    role: "dialog",
    ...l
  };
}
function WS(l) {
  return {
    popupRef: /* @__PURE__ */ w.createRef(),
    backdropRef: /* @__PURE__ */ w.createRef(),
    internalBackdropRef: /* @__PURE__ */ w.createRef(),
    outsidePressEnabledRef: {
      current: !0
    },
    triggerElements: l,
    onOpenChange: void 0,
    onOpenChangeComplete: void 0
  };
}
function PS(l, r) {
  const {
    children: s,
    open: u,
    defaultOpen: c = !1,
    onOpenChange: p,
    onOpenChangeComplete: g,
    disablePointerDismissal: m = !1,
    modal: y = !0,
    actionsRef: b,
    handle: x,
    triggerId: v,
    defaultTriggerId: T = null
  } = r, A = l === "drawer", R = y, M = m, z = "dialog", E = Vl(!0), N = E != null, I = {
    modal: R,
    disablePointerDismissal: M,
    nested: N,
    role: z
  }, O = eS((P, V) => new $S({
    open: c,
    openProp: u,
    activeTriggerId: T,
    triggerIdProp: v,
    ...I
  }, P, V), !0);
  O.useControlledProp("openProp", u), O.useControlledProp("triggerIdProp", v), O.useSyncedValues(I), O.useContextCallback("onOpenChange", p), O.useContextCallback("onOpenChangeComplete", g);
  const U = O.useState("open"), K = O.useState("mounted"), G = O.useState("payload");
  sS(O, U), iS(O);
  const {
    forceUnmount: X
  } = rS(U, O);
  w.useImperativeHandle(b, () => ({
    unmount: X,
    close: () => O.setOpen(!1, pa(e3))
  }), [X, O]);
  const W = U || K || x != null;
  return /* @__PURE__ */ d.jsxs(sy.Provider, {
    value: O,
    children: [x && /* @__PURE__ */ d.jsx(tS, {
      handle: x,
      store: O
    }), W && /* @__PURE__ */ d.jsx(IS, {
      store: O,
      parentContext: E?.context,
      isDrawer: A
    }), typeof s == "function" ? s({
      payload: G
    }) : s]
  });
}
const eT = Dy(function(r) {
  return PS("dialog", r);
}), tT = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const {
    render: u,
    className: c,
    style: p,
    id: g,
    ...m
  } = r, y = Vl(), b = Iu(g);
  return y.useSyncedValueWithCleanup("titleElementId", b), Yn("h2", r, {
    ref: s,
    props: [{
      id: b
    }, m]
  });
});
function nT(l) {
  const r = w.useRef(""), s = w.useCallback((c) => {
    c.defaultPrevented || (r.current = c.pointerType, l(c, c.pointerType));
  }, [l]);
  return {
    onClick: w.useCallback((c) => {
      if (c.detail === 0) {
        l(c, "keyboard");
        return;
      }
      "pointerType" in c ? l(c, c.pointerType) : l(c, r.current), r.current = "";
    }, [l]),
    onPointerDown: s
  };
}
function aT(l, r) {
  const s = Ue((p, g) => {
    (typeof l == "function" ? l() : l) || r(g || // On iOS Safari, the hitslop around touch targets means tapping outside an element's
    // bounds does not fire `pointerdown` but does fire `mousedown`. The `interactionType`
    // will be "" in that case.
    ($u ? "touch" : ""));
  }), {
    onClick: u,
    onPointerDown: c
  } = nT(s);
  return w.useMemo(() => ({
    onClick: u,
    onPointerDown: c
  }), [u, c]);
}
const lT = mS(function(r, s) {
  const {
    render: u,
    className: c,
    style: p,
    disabled: g = !1,
    nativeButton: m = !0,
    id: y,
    payload: b,
    handle: x,
    ...v
  } = r, T = Vl(!0), R = AS(x) ?? T;
  if (!R)
    throw new Error(Cr(79));
  const M = Iu(y), z = R.useState("floatingRootContext"), E = R.useState("isOpenedByTrigger", M), N = R.useState("triggerPopupId", M), I = w.useRef(null), {
    registerTrigger: O,
    isMountedByThisTrigger: U
  } = lS(M, I, R, {
    payload: b
  }), {
    getButtonProps: K,
    buttonRef: G
  } = Xu({
    disabled: g,
    native: m
  }), X = G3(z), W = aT(() => R.select("open"), (ee) => {
    R.set("openMethod", ee);
  }), P = {
    disabled: g,
    open: E
  }, V = R.useState("triggerProps", U);
  return Yn("button", r, {
    state: P,
    ref: [G, s, O, I],
    props: [X.reference, V, W, {
      [Ny]: "",
      id: M,
      "aria-haspopup": "dialog",
      "aria-expanded": E,
      "aria-controls": N
    }, v, K],
    stateAttributesMapping: Kw
  });
});
function Jo({ ...l }) {
  return /* @__PURE__ */ d.jsx(eT, { "data-slot": "sheet", ...l });
}
function iT({ ...l }) {
  return /* @__PURE__ */ d.jsx(lT, { "data-slot": "sheet-trigger", ...l });
}
function rT({ ...l }) {
  return /* @__PURE__ */ d.jsx(qS, { "data-slot": "sheet-portal", ...l });
}
function oT({ className: l, ...r }) {
  return /* @__PURE__ */ d.jsx(
    Jw,
    {
      "data-slot": "sheet-overlay",
      className: xt(
        "fixed inset-0 z-50 bg-background/60 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 ",
        l
      ),
      ...r
    }
  );
}
function $o({
  className: l,
  children: r,
  side: s = "right",
  showCloseButton: u = !0,
  ...c
}) {
  return /* @__PURE__ */ d.jsxs(rT, { children: [
    /* @__PURE__ */ d.jsx(oT, {}),
    /* @__PURE__ */ d.jsxs(
      HS,
      {
        "data-slot": "sheet-content",
        "data-side": s,
        className: xt(
          "fixed z-50 flex flex-col gap-4 overflow-hidden rounded-3xl border border-border bg-popover bg-clip-padding text-sm text-popover-foreground shadow-[0_16px_40px_-12px_rgb(0_0_0/0.2)] transition-[transform,opacity] duration-300 motion-reduce:transition-none ease-[cubic-bezier(0.32,0.72,0,1)] dark:shadow-[0_24px_64px_-16px_rgb(0_0_0/0.7)] data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-2 data-[side=bottom]:bottom-2 data-[side=bottom]:h-auto data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-2 data-[side=left]:left-2 data-[side=left]:w-3/4 data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-2 data-[side=right]:right-2 data-[side=right]:w-3/4 data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-2 data-[side=top]:top-2 data-[side=top]:h-auto data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
          l
        ),
        ...c,
        children: [
          r,
          u && /* @__PURE__ */ d.jsxs(
            t3,
            {
              "data-slot": "sheet-close",
              render: /* @__PURE__ */ d.jsx(
                yt,
                {
                  variant: "secondary",
                  className: "absolute top-5 right-5",
                  size: "icon-sm"
                }
              ),
              children: [
                /* @__PURE__ */ d.jsx(
                  b4,
                  {}
                ),
                /* @__PURE__ */ d.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function Fo({ className: l, ...r }) {
  return /* @__PURE__ */ d.jsx(
    "div",
    {
      "data-slot": "sheet-header",
      className: xt("flex flex-col gap-1 p-6 pr-16 pb-0", l),
      ...r
    }
  );
}
function Wo({ className: l, ...r }) {
  return /* @__PURE__ */ d.jsx(
    tT,
    {
      "data-slot": "sheet-title",
      className: xt(
        "font-heading text-xl leading-tight font-normal tracking-tight text-foreground",
        l
      ),
      ...r
    }
  );
}
function Po({
  className: l,
  ...r
}) {
  return /* @__PURE__ */ d.jsx(
    a3,
    {
      "data-slot": "sheet-description",
      className: xt("text-sm text-muted-foreground", l),
      ...r
    }
  );
}
function sT({ children: l, icon: r, className: s, ...u }) {
  return /* @__PURE__ */ d.jsxs("div", { ...u, "data-slot": "glass-toast", className: xt("kit-glass-toast", s), children: [
    /* @__PURE__ */ d.jsx("span", { className: "toast-icon", "aria-hidden": !0, children: r ?? /* @__PURE__ */ d.jsx(ev, { className: "size-5" }) }),
    /* @__PURE__ */ d.jsx("span", { className: "min-w-0", children: l })
  ] });
}
let h0 = "", k2;
const Yu = /* @__PURE__ */ new Set();
function Pa(l) {
  h0 = l, Yu.forEach((r) => r()), clearTimeout(k2), k2 = setTimeout(() => {
    h0 = "", Yu.forEach((r) => r());
  }, 6e3);
}
function uT() {
  const l = w.useSyncExternalStore((r) => (Yu.add(r), () => {
    Yu.delete(r);
  }), () => h0);
  return /* @__PURE__ */ d.jsx("div", { role: "status", "aria-live": "polite", className: l ? "toast" : "sr-only", children: l && /* @__PURE__ */ d.jsx(sT, { icon: /* @__PURE__ */ d.jsx(t4, { className: "size-5" }), children: l }) });
}
const cT = /* @__PURE__ */ new Set(["light", "switch", "input_boolean", "automation", "fan"]);
function tc(l) {
  const r = ja(l), [s, u] = w.useState(), c = s && s.source === r, p = c ? s.on : r?.state === "on", g = l.split(".")[0], m = cT.has(g) && !!r && !["unavailable", "unknown"].includes(r.state);
  async function y() {
    if (!(!m || c)) {
      u({ source: r, on: !p });
      try {
        await Ti(g, p ? "turn_off" : "turn_on", {}, { entity_id: l });
      } catch {
        u(void 0), Pa(`Could not update ${r.attributes.friendly_name ?? l}. Try again.`);
      }
    }
  }
  return { entity: r, on: p, pending: !!c, canToggle: m, toggle: y };
}
function fT({ value: l, onValueChange: r, onValueCommitted: s, min: u = 0, max: c = 100, className: p, ...g }) {
  return /* @__PURE__ */ d.jsx("input", { ...g, type: "range", "data-slot": "slider", min: u, max: c, value: l[0], className: xt("kit-slider", p), style: { backgroundSize: `${Math.max(0, Math.min(100, (l[0] - Number(u)) / (Number(c) - Number(u)) * 100))}% 6px` }, onChange: (m) => r([m.currentTarget.valueAsNumber]), onPointerUp: (m) => s?.([m.currentTarget.valueAsNumber]), onKeyUp: (m) => s?.([m.currentTarget.valueAsNumber]) });
}
function dT({ checked: l, onCheckedChange: r, className: s, size: u = "default", ...c }) {
  return /* @__PURE__ */ d.jsx("button", { ...c, type: "button", role: "switch", "aria-checked": l, "data-slot": "switch", "data-size": u, className: xt("kit-switch", s), onClick: () => r(!l), children: /* @__PURE__ */ d.jsx("span", { "data-slot": "switch-thumb" }) });
}
const Au = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
function pT(l) {
  const r = l.length, s = [];
  for (let p = 0; p < r - 1; p++)
    s.push((l[p + 1][1] - l[p][1]) / (l[p + 1][0] - l[p][0]));
  const u = l.map((p, g) => {
    if (g === 0) return s[0];
    if (g === r - 1) return s[r - 2];
    const m = s[g - 1], y = s[g];
    return m * y <= 0 ? 0 : 2 * m * y / (m + y);
  });
  let c = `M${l[0][0]} ${l[0][1]}`;
  for (let p = 0; p < r - 1; p++) {
    const [g, m] = l[p], [y, b] = l[p + 1], x = (y - g) / 3;
    c += ` C${g + x} ${m + u[p] * x} ${y - x} ${b - u[p + 1] * x} ${y} ${b}`;
  }
  return c;
}
function hT({
  data: l,
  variant: r = "area",
  grid: s = !1,
  activeIndex: u,
  label: c = "Trend",
  className: p,
  ...g
}) {
  const m = w.useId().replace(/[^a-zA-Z0-9_-]/g, ""), y = l.length === 1 ? [l[0], l[0]] : l, b = Math.min(...y), x = Math.max(...y), v = x - b || 1, T = 10, A = r === "area" ? 96 : 90, R = y.map(
    (N, I) => [
      I / (y.length - 1) * 100,
      T + (1 - (N - b) / v) * (A - T)
    ]
  ), M = y.length > 1 ? pT(R) : "", z = u !== void 0 ? R[u] : void 0, E = l.length > 0 ? `${c}: ${Au.format(l[0])} to ${Au.format(l[l.length - 1])}, low ${Au.format(b)}, high ${Au.format(x)}` : `${c}: no data`;
  return /* @__PURE__ */ d.jsxs(
    "div",
    {
      "data-slot": "sparkline",
      role: "img",
      "aria-label": E,
      className: xt("relative h-20 w-full", p),
      ...g,
      children: [
        s ? /* @__PURE__ */ d.jsx(
          "div",
          {
            "aria-hidden": !0,
            "data-slot": "sparkline-grid",
            className: "absolute inset-0 bg-[radial-gradient(circle,var(--muted-foreground)_1px,transparent_1.5px)] bg-size-[16px_16px] opacity-35"
          }
        ) : null,
        M ? /* @__PURE__ */ d.jsxs(
          "svg",
          {
            "aria-hidden": !0,
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            className: "absolute inset-0 size-full overflow-visible",
            children: [
              /* @__PURE__ */ d.jsx("defs", { children: /* @__PURE__ */ d.jsxs("linearGradient", { id: `${m}-fill`, x1: "0", x2: "0", y1: "0", y2: "1", children: [
                /* @__PURE__ */ d.jsx("stop", { offset: "0", stopColor: "var(--primary)", stopOpacity: "0.45" }),
                /* @__PURE__ */ d.jsx("stop", { offset: "1", stopColor: "var(--primary)", stopOpacity: "0" })
              ] }) }),
              r === "area" ? /* @__PURE__ */ d.jsx("path", { d: `${M} L100 100 L0 100 Z`, fill: `url(#${m}-fill)` }) : null,
              /* @__PURE__ */ d.jsx(
                "path",
                {
                  d: M,
                  fill: "none",
                  stroke: "var(--primary)",
                  strokeWidth: 2,
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  vectorEffect: "non-scaling-stroke"
                }
              )
            ]
          }
        ) : null,
        z ? /* @__PURE__ */ d.jsx(
          "span",
          {
            "aria-hidden": !0,
            "data-slot": "sparkline-active-point",
            className: "absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-primary/25",
            style: { left: `${z[0]}%`, top: `${z[1]}%` }
          }
        ) : null
      ]
    }
  );
}
const qy = 300 * 1e3, Qd = /* @__PURE__ */ new Map();
function gT(l) {
  const r = Qd.get(l);
  if (r && r.expires > Date.now()) return r.promise;
  const s = wi({
    type: "history/history_during_period",
    start_time: new Date(Date.now() - 1440 * 60 * 1e3).toISOString(),
    end_time: (/* @__PURE__ */ new Date()).toISOString(),
    entity_ids: [l],
    minimal_response: !0,
    no_attributes: !0
  }).then((u) => u[l] ?? []).catch((u) => {
    throw Qd.delete(l), u;
  });
  return Qd.set(l, { expires: Date.now() + qy, promise: s }), s;
}
function mT(l) {
  const [r, s] = w.useState();
  return w.useEffect(() => {
    let u = !0;
    const c = () => {
      gT(l).then((g) => {
        u && s({ entityId: l, points: g });
      }).catch(() => {
        u && s({ entityId: l, points: [], error: "History is unavailable" });
      });
    };
    c();
    const p = setInterval(c, qy);
    return () => {
      u = !1, clearInterval(p);
    };
  }, [l]), r?.entityId === l ? r : void 0;
}
const tt = (l) => !l || ["unknown", "unavailable"].includes(l.state), el = (l, r) => r?.title ?? l?.attributes.friendly_name ?? r?.entity ?? "Missing entity", ga = (l) => {
  const s = { MiddleTop1: "Upper‑middle", MiddleTop2: "Middle‑upper", MiddleBottom2: "Middle‑lower", MiddleBottom1: "Lower‑middle", heat_cool: "Auto", fan_only: "Fan only", not_home: "Away" }[l] ?? l.replace(/([a-z])([A-Z])/g, "$1 $2").replaceAll("_", "‑").toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}, ql = (l, r = 0) => Number.isFinite(Number(l)) ? Number(l) : r, $t = (l, r = 1) => new Intl.NumberFormat(void 0, { maximumFractionDigits: r }).format(ql(l)), g0 = (l) => Array.isArray(l) ? l.filter((r) => typeof r == "string") : [], Ei = w.memo(function({ widget: r }) {
  return /* @__PURE__ */ d.jsxs("article", { "data-widget-id": r.id, className: "entity-tile missing-entity is-unavailable", style: Er[r.accent], children: [
    /* @__PURE__ */ d.jsx(lv, { className: "size-5" }),
    /* @__PURE__ */ d.jsx("p", { children: "Unavailable" }),
    /* @__PURE__ */ d.jsx("code", { children: r.entity })
  ] });
});
function nc(l) {
  if (!l) return [];
  const r = _4(), s = r?.entities.find((y) => y.entity_id === l)?.device_id;
  if (s) return r.entities.filter((y) => y.device_id === s).map((y) => y.entity_id);
  const u = l.split(".")[1] ?? "", c = u.replace(/_ac$/, "").split("_"), p = c.length / 2, g = Number.isInteger(p) && c.slice(0, p).join("_") === c.slice(p).join("_") ? c.slice(0, p).join("_") : c.join("_"), m = l.startsWith("climate.") ? `${g}_ac` : u;
  return Object.keys(Rt.getHass().states).filter((y) => y.split(".")[1]?.startsWith(m));
}
const Yy = w.memo(function({ id: r }) {
  const s = mT(r);
  return /* @__PURE__ */ d.jsxs("div", { className: "history-reading", children: [
    /* @__PURE__ */ d.jsx(hT, { data: s?.points.map((u) => Number(u.s)).filter(Number.isFinite) ?? [], label: "Last 24 hours", className: "h-14" }),
    /* @__PURE__ */ d.jsx("span", { className: "text-xs text-muted-foreground", children: s?.error ?? (s ? "Last 24 hours" : "Loading history…") })
  ] });
}), vT = w.memo(function({ id: r }) {
  const s = ja(r);
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsxs(Fo, { children: [
      /* @__PURE__ */ d.jsx(Wo, { children: s?.attributes.friendly_name ?? r }),
      /* @__PURE__ */ d.jsxs(Po, { children: [
        r,
        " · ",
        tt(s) ? "Unavailable" : ga(s.state)
      ] })
    ] }),
    /* @__PURE__ */ d.jsx("dl", { className: "attribute-list", children: Object.entries(s?.attributes ?? {}).map(([u, c]) => /* @__PURE__ */ d.jsxs("div", { children: [
      /* @__PURE__ */ d.jsx("dt", { children: ga(u) }),
      /* @__PURE__ */ d.jsx("dd", { children: typeof c == "object" ? JSON.stringify(c) : String(c) })
    ] }, u)) })
  ] });
});
function tl({ widget: l, children: r, className: s = "", detail: u = !1, accent: c }) {
  const [p, g] = w.useState(!1), m = w.useRef(void 0);
  w.useEffect(() => () => clearTimeout(m.current?.timer), []);
  const y = () => {
    clearTimeout(m.current?.timer);
  };
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsxs(
      "article",
      {
        "data-widget-id": l.id,
        "data-size": l.size,
        className: `entity-tile ${s}`,
        style: Er[c ?? l.accent],
        onPointerDown: (b) => {
          if (clearTimeout(m.current?.timer), m.current = void 0, !u || b.button !== 0 || b.target.closest("[data-no-detail]")) return;
          const x = { x: b.clientX, y: b.clientY, fired: !1, timer: void 0 };
          x.timer = setTimeout(() => {
            x.fired = !0, g(!0);
          }, 450), m.current = x;
        },
        onPointerMove: (b) => {
          m.current && Math.hypot(b.clientX - m.current.x, b.clientY - m.current.y) > 8 && (y(), m.current.fired = !0);
        },
        onPointerUp: y,
        onPointerCancel: y,
        onPointerLeave: y,
        onContextMenu: (b) => {
          u && b.preventDefault();
        },
        onClickCapture: (b) => {
          m.current?.fired && (b.preventDefault(), b.stopPropagation(), m.current = void 0);
        },
        children: [
          r,
          u && /* @__PURE__ */ d.jsx("button", { className: "detail-link", "aria-label": `Details for ${l.title ?? l.entity}`, "data-no-detail": !0, onClick: () => g(!0), children: "Details" })
        ]
      }
    ),
    u && /* @__PURE__ */ d.jsx(Jo, { open: p, onOpenChange: g, children: /* @__PURE__ */ d.jsx($o, { side: "bottom", className: "settings-sheet", style: Er[l.accent], children: /* @__PURE__ */ d.jsx(vT, { id: l.entity ?? "" }) }) })
  ] });
}
const yT = w.memo(function({ id: r }) {
  const { entity: s, on: u, canToggle: c, toggle: p, pending: g } = tc(r);
  return /* @__PURE__ */ d.jsxs("div", { className: "control-row", children: [
    /* @__PURE__ */ d.jsxs("span", { className: "min-w-0", children: [
      /* @__PURE__ */ d.jsx("span", { className: "block truncate", children: (s?.attributes.friendly_name ?? r).replace(/.*AC /, "") }),
      /* @__PURE__ */ d.jsx("small", { children: tt(s) ? "Unavailable" : g ? "Updating…" : u ? "On" : "Off" })
    ] }),
    /* @__PURE__ */ d.jsx(dT, { "aria-label": el(s), checked: u, disabled: !c || g, onCheckedChange: () => {
      p();
    } })
  ] });
});
function bT({ id: l, brightness: r }) {
  const [s, u] = w.useState(r), c = (p) => {
    Ti("light", "turn_on", { brightness: Math.round(p[0] * 255 / 100) }, { entity_id: l }).catch(() => {
      u(r), Pa("Could not change brightness. Try again.");
    });
  };
  return /* @__PURE__ */ d.jsxs("label", { className: "brightness", "data-no-detail": !0, children: [
    /* @__PURE__ */ d.jsxs("span", { children: [
      "Brightness ",
      /* @__PURE__ */ d.jsxs("span", { className: "tabular-nums", children: [
        Math.round(s),
        "%"
      ] })
    ] }),
    /* @__PURE__ */ d.jsx(fT, { "aria-label": "Brightness", min: 1, max: 100, value: [s], onValueChange: (p) => u(p[0]), onValueCommitted: c })
  ] });
}
const Mo = w.memo(function({ widget: r }) {
  const { entity: s, on: u, pending: c, canToggle: p, toggle: g } = tc(r.entity ?? "");
  r.id;
  const m = el(s, r), y = tt(s), b = y ? "Unavailable" : c ? "Updating…" : u ? "On" : "Off", x = s?.attributes.brightness, v = r.type === "light" && (typeof x == "number" || Array.isArray(s?.attributes.supported_color_modes) && s.attributes.supported_color_modes.some((A) => !["onoff", "unknown"].includes(String(A)))), T = r.type === "automation";
  return s ? /* @__PURE__ */ d.jsxs(tl, { widget: r, detail: !0, className: `${u ? "is-on" : ""} ${y ? "is-unavailable" : ""} ${T ? "automation-tile" : ""}`, children: [
    /* @__PURE__ */ d.jsxs("button", { className: "tile-action", disabled: !p || c, "aria-pressed": u, "aria-label": `${m}: ${u ? "on" : "off"}`, "aria-busy": c, onClick: () => {
      g();
    }, children: [
      /* @__PURE__ */ d.jsxs("div", { className: "tile-top", children: [
        /* @__PURE__ */ d.jsx("span", { className: "tile-icon", children: /* @__PURE__ */ d.jsx(Vo, { name: s?.attributes.icon ?? r.type }) }),
        /* @__PURE__ */ d.jsx("span", { className: "state-pill", children: b })
      ] }),
      /* @__PURE__ */ d.jsx("h3", { className: "tile-name", title: m, children: m }),
      r.size !== "s" && !T && /* @__PURE__ */ d.jsx("p", { className: "tile-value font-light tabular-nums", children: b }),
      !s && /* @__PURE__ */ d.jsx("p", { className: "entity-id", children: r.entity })
    ] }),
    r.size === "l" && !y && /* @__PURE__ */ d.jsxs("div", { className: "entity-extra", children: [
      /* @__PURE__ */ d.jsx("span", { children: r.entity }),
      /* @__PURE__ */ d.jsxs("span", { children: [
        "Changed ",
        new Date(s.last_changed).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
      ] })
    ] }),
    v && !y && u && r.size !== "s" && /* @__PURE__ */ d.jsx(bT, { id: r.entity, brightness: typeof x == "number" ? x * 100 / 255 : 100 }, String(x))
  ] }) : /* @__PURE__ */ d.jsx(Ei, { widget: r });
}), Vy = w.createContext({ value: [], change: () => {
}, multiple: !1 });
function xT({ value: l, onValueChange: r, multiple: s = !1, children: u, className: c, ...p }) {
  return /* @__PURE__ */ d.jsx(Vy, { value: { value: l, change: r, multiple: s }, children: /* @__PURE__ */ d.jsx("div", { role: "group", "data-slot": "toggle-group", className: xt("kit-toggle-group", c), ...p, children: u }) });
}
function wT({ value: l, children: r, ...s }) {
  const u = w.useContext(Vy), c = u.value.includes(l);
  return /* @__PURE__ */ d.jsx("button", { ...s, type: "button", "data-slot": "toggle-group-item", "aria-pressed": c, onClick: () => u.change(u.multiple ? c ? u.value.filter((p) => p !== l) : [...u.value, l] : [l]), children: r });
}
const Zd = /* @__PURE__ */ new Map(), ST = { heat: "amber", cool: "blue", dry: "green", fan_only: "green" }, TT = { heat: i4, cool: g4, dry: dv, fan_only: l4, heat_cool: Yo, off: Do };
function Gy({ mode: l }) {
  const r = TT[l] ?? Yo;
  return /* @__PURE__ */ d.jsx(r, { "aria-hidden": !0, className: "size-4", strokeWidth: 1.6 });
}
function m0(l, r, s, u) {
  return Number(Math.max(r, Math.min(s, r + Math.round((l - r) / u) * u)).toFixed(3));
}
function ET(l, r, s, u) {
  const c = Math.atan2(l, -r) * 180 / Math.PI, p = Math.max(-135, Math.min(135, c));
  return s + (p + 135) / 270 * (u - s);
}
function _T({ value: l, min: r, max: s, step: u, disabled: c, onChange: p }) {
  const g = w.useRef(!1), m = 82, y = (M) => ({ x: 110 + m * Math.sin(M * Math.PI / 180), y: 110 - m * Math.cos(M * Math.PI / 180) }), b = y(-135), x = y(135), v = `M${b.x} ${b.y} A${m} ${m} 0 1 1 ${x.x} ${x.y}`, T = Math.max(0, Math.min(1, (l - r) / (s - r))), A = y(-135 + T * 270), R = (M) => {
    const z = M.currentTarget.getBoundingClientRect();
    p(m0(ET((M.clientX - z.left) / z.width * 220 - 110, (M.clientY - z.top) / z.height * 220 - 110, r, s), r, s, u));
  };
  return /* @__PURE__ */ d.jsxs("div", { className: "climate-dial", children: [
    /* @__PURE__ */ d.jsxs(
      "svg",
      {
        viewBox: "0 0 220 220",
        role: "slider",
        tabIndex: c ? -1 : 0,
        "aria-label": "Target temperature",
        "aria-valuemin": r,
        "aria-valuemax": s,
        "aria-valuenow": l,
        "aria-valuetext": `${l} degrees`,
        "aria-disabled": c,
        onPointerDown: (M) => {
          c || M.button !== 0 || (g.current = !0, M.currentTarget.setPointerCapture(M.pointerId), R(M));
        },
        onPointerMove: (M) => {
          g.current && R(M);
        },
        onPointerUp: (M) => {
          g.current = !1, M.currentTarget.hasPointerCapture(M.pointerId) && M.currentTarget.releasePointerCapture(M.pointerId);
        },
        onPointerCancel: () => {
          g.current = !1;
        },
        onLostPointerCapture: () => {
          g.current = !1;
        },
        onKeyDown: (M) => {
          c || ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft", "Home", "End"].includes(M.key) && (M.preventDefault(), p(M.key === "Home" ? r : M.key === "End" ? s : m0(l + (["ArrowUp", "ArrowRight"].includes(M.key) ? u : -u), r, s, u)));
        },
        children: [
          /* @__PURE__ */ d.jsx("path", { d: v, fill: "none", stroke: "var(--track)", strokeWidth: "13", strokeLinecap: "round" }),
          T > 0 && /* @__PURE__ */ d.jsx("path", { d: v, fill: "none", stroke: "var(--primary)", strokeWidth: "13", strokeLinecap: "round", pathLength: "1", strokeDasharray: `${T} 1` }),
          /* @__PURE__ */ d.jsx("circle", { cx: A.x, cy: A.y, r: "11", fill: "var(--foreground)", stroke: "var(--primary)", strokeWidth: "4" })
        ]
      }
    ),
    /* @__PURE__ */ d.jsxs("div", { className: "dial-label", "aria-hidden": !0, children: [
      /* @__PURE__ */ d.jsxs("span", { children: [
        $t(l),
        /* @__PURE__ */ d.jsx("small", { children: "°" })
      ] }),
      /* @__PURE__ */ d.jsx("p", { children: "Target temperature" })
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "dial-limits", children: [
      /* @__PURE__ */ d.jsxs("span", { children: [
        r,
        "°"
      ] }),
      /* @__PURE__ */ d.jsxs("span", { children: [
        s,
        "°"
      ] })
    ] })
  ] });
}
function zT(l) {
  const r = l?.attributes ?? {}, s = ql(r.temperature, 22), u = ql(r.min_temp, 16), c = ql(r.max_temp, 30), p = Math.max(0.1, ql(r.target_temp_step, 0.5)), [g, m] = w.useState(), y = g?.source === s ? g.value : s, b = w.useRef(void 0), x = w.useRef(0), v = tt(l);
  return w.useEffect(() => () => {
    clearTimeout(b.current), x.current++;
  }, []), { value: y, min: u, max: c, step: p, disabled: v, change: (A) => {
    const R = m0(A, u, c, p), M = ++x.current;
    m({ source: s, value: R }), clearTimeout(b.current), b.current = setTimeout(() => {
      Ti("climate", "set_temperature", { temperature: R }, { entity_id: l?.entity_id }).catch(() => {
        x.current === M && m(void 0), Pa("Could not change the temperature. Try again.");
      });
    }, 500);
  } };
}
function CT({ control: l }) {
  const { value: r, min: s, max: u, step: c, disabled: p, change: g } = l;
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsx(_T, { value: r, min: s, max: u, step: c, disabled: p, onChange: g }),
    /* @__PURE__ */ d.jsxs("div", { className: "temperature-buttons", children: [
      /* @__PURE__ */ d.jsx(yt, { variant: "secondary", size: "icon", "aria-label": `Decrease temperature by ${c}`, disabled: p || r <= s, onClick: () => g(r - c), children: /* @__PURE__ */ d.jsx(d4, {}) }),
      /* @__PURE__ */ d.jsxs("span", { className: "text-sm text-muted-foreground", children: [
        c,
        "° steps"
      ] }),
      /* @__PURE__ */ d.jsx(yt, { variant: "secondary", size: "icon", "aria-label": `Increase temperature by ${c}`, disabled: p || r >= u, onClick: () => g(r + c), children: /* @__PURE__ */ d.jsx(Mu, {}) })
    ] })
  ] });
}
function NT({ id: l, temperature: r }) {
  const s = ja(l), u = nc(l), c = u.find((b) => b.startsWith("sensor.") && b.endsWith("_ac_energy_current")), p = ja(c ?? ""), g = s?.attributes ?? {}, m = tt(s), y = (b, x, v) => {
    Ti("climate", b, { [x]: v }, { entity_id: l }).catch(() => Pa("Could not update climate controls. Try again."));
  };
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsxs(Fo, { children: [
      /* @__PURE__ */ d.jsx(Wo, { children: el(s) }),
      /* @__PURE__ */ d.jsx(Po, { children: m ? "Unavailable" : `Room ${$t(g.current_temperature)}° · ${ga(s.state)}` })
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "climate-controls", children: [
      s && /* @__PURE__ */ d.jsx(CT, { control: r }),
      /* @__PURE__ */ d.jsxs("fieldset", { disabled: m, children: [
        /* @__PURE__ */ d.jsx("legend", { children: "Mode" }),
        /* @__PURE__ */ d.jsx(xT, { "aria-label": "HVAC mode", value: [s?.state ?? "off"], onValueChange: (b) => {
          b[0] && y("set_hvac_mode", "hvac_mode", b[0]);
        }, children: g0(g.hvac_modes).map((b) => /* @__PURE__ */ d.jsxs(wT, { value: b, children: [
          /* @__PURE__ */ d.jsx(Gy, { mode: b }),
          ga(b)
        ] }, b)) })
      ] }),
      ["fan", "swing", "swing_horizontal"].map((b) => {
        const x = g0(g[`${b}_modes`]);
        return x.length ? /* @__PURE__ */ d.jsxs("label", { className: "control-row", children: [
          /* @__PURE__ */ d.jsx("span", { children: b === "fan" ? "Fan speed" : b === "swing" ? "Vertical swing" : "Horizontal swing" }),
          /* @__PURE__ */ d.jsx(oy, { "aria-label": b === "fan" ? "Fan speed" : b === "swing" ? "Vertical swing" : "Horizontal swing", disabled: m, value: String(g[`${b}_mode`] ?? ""), onChange: (v) => y(`set_${b}_mode`, `${b}_mode`, v.target.value), children: x.map((v) => /* @__PURE__ */ d.jsx("option", { value: v, children: ga(v) }, v)) })
        ] }, b) : null;
      }),
      u.filter((b) => b.startsWith("switch.")).map((b) => /* @__PURE__ */ d.jsx(yT, { id: b }, b)),
      c && /* @__PURE__ */ d.jsxs("p", { className: "live-power", children: [
        "Live power ",
        /* @__PURE__ */ d.jsx("span", { children: tt(p) ? "Unavailable" : `${$t(p?.state)} W` })
      ] })
    ] })
  ] });
}
const AT = w.memo(function({ widget: r }) {
  const s = ja(r.entity ?? ""), u = zT(s), c = nc(r.entity ?? ""), p = Ko(r.size === "l" ? c.filter((E) => E.endsWith("_ac_energy_current")) : []), [g, m] = w.useState(!1), [y, b] = w.useState(), [x, v] = w.useState(!1);
  r.id;
  const T = el(s, r).replace(/ AC$/, ""), A = y && y.source === s ? y.mode : s?.state ?? "off", R = tt(s);
  w.useEffect(() => {
    s && !tt(s) && s.state !== "off" && Zd.set(s.entity_id, s.state);
  }, [s]);
  const M = async () => {
    if (x || R) return;
    const E = g0(s?.attributes.hvac_modes), N = Zd.get(r.entity) ?? "cool", I = A === "off" ? E.includes(N) ? N : E.find((O) => O !== "off") ?? "cool" : "off";
    A !== "off" && Zd.set(r.entity, A), v(!0), b({ source: s, mode: I });
    try {
      await Ti("climate", "set_hvac_mode", { hvac_mode: I }, { entity_id: r.entity });
    } catch {
      b(void 0), Pa(`Could not update ${T}. Try again.`);
    } finally {
      v(!1);
    }
  };
  if (!s) return /* @__PURE__ */ d.jsx(Ei, { widget: r });
  const z = r.accent === "auto" ? ST[A] ?? "auto" : r.accent;
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsxs(tl, { widget: r, accent: z, className: `climate-tile ${A === "off" ? "is-off" : "is-on"} ${R ? "is-unavailable" : ""}`, children: [
      /* @__PURE__ */ d.jsxs("button", { className: "tile-action", "aria-label": `Open ${T} climate controls`, onClick: () => m(!0), children: [
        /* @__PURE__ */ d.jsxs("div", { className: "tile-top", children: [
          /* @__PURE__ */ d.jsx("span", { className: "tile-icon", children: A === "off" ? /* @__PURE__ */ d.jsx(Yo, { "aria-hidden": !0, className: "size-4", strokeWidth: 1.6 }) : /* @__PURE__ */ d.jsx(Gy, { mode: A }) }),
          /* @__PURE__ */ d.jsx("span", { className: "state-pill", children: R ? "Unavailable" : ga(A) })
        ] }),
        /* @__PURE__ */ d.jsx("h3", { className: "tile-name", title: T, children: T }),
        /* @__PURE__ */ d.jsxs("div", { className: "tile-value font-light tabular-nums", children: [
          R ? "—" : $t(s?.attributes.current_temperature),
          /* @__PURE__ */ d.jsx("small", { children: "°C" })
        ] }),
        A !== "off" && !R && /* @__PURE__ */ d.jsxs("p", { className: "target-temperature", children: [
          "→ ",
          $t(s?.attributes.temperature),
          "° ",
          /* @__PURE__ */ d.jsx("span", { children: "target" })
        ] }),
        r.size === "l" && /* @__PURE__ */ d.jsxs("div", { className: "climate-secondary", children: [
          /* @__PURE__ */ d.jsxs("span", { children: [
            "Fan · ",
            ga(String(s?.attributes.fan_mode ?? "Auto"))
          ] }),
          p.map((E) => /* @__PURE__ */ d.jsx("span", { children: tt(E) ? "Unavailable" : `${$t(E?.state)} W` }, E?.entity_id))
        ] })
      ] }),
      /* @__PURE__ */ d.jsx("button", { className: "climate-power", disabled: R || x, "aria-label": `${A === "off" ? "Turn on" : "Turn off"} ${T}`, "aria-pressed": A !== "off", onClick: () => {
        M();
      }, children: /* @__PURE__ */ d.jsx(Do, { className: "size-5" }) })
    ] }),
    /* @__PURE__ */ d.jsx(Jo, { open: g, onOpenChange: m, children: /* @__PURE__ */ d.jsx($o, { side: "bottom", className: "settings-sheet", style: Er[z], children: g && /* @__PURE__ */ d.jsx(NT, { id: r.entity ?? "", temperature: u }) }) })
  ] });
});
function OT({
  items: l,
  highlightIndex: r,
  label: s,
  summary: u,
  className: c,
  ...p
}) {
  const g = l.reduce((y, b, x) => b.value > l[y].value ? x : y, 0), m = r ?? g;
  return /* @__PURE__ */ d.jsxs("div", { "data-slot": "score-bars", className: xt("flex flex-col gap-4", c), ...p, children: [
    s || u ? /* @__PURE__ */ d.jsxs("div", { "data-slot": "score-bars-header", className: "flex items-baseline justify-between gap-3", children: [
      /* @__PURE__ */ d.jsx("span", { className: "text-xs tracking-[0.16em] text-muted-foreground uppercase", children: s }),
      u ? /* @__PURE__ */ d.jsx("span", { className: "text-sm text-muted-foreground", children: u }) : null
    ] }) : null,
    /* @__PURE__ */ d.jsx("ul", { className: "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3", children: l.map((y, b) => {
      const x = b === m, v = Math.min(100, Math.max(0, y.value));
      return /* @__PURE__ */ d.jsxs(
        "li",
        {
          "data-slot": "score-bars-row",
          "data-highlighted": x || void 0,
          className: "col-span-3 grid grid-cols-subgrid items-center",
          children: [
            /* @__PURE__ */ d.jsxs("span", { title: y.label, className: xt("text-sm", x ? "text-foreground" : "text-foreground/80"), children: [
              y.label,
              x ? /* @__PURE__ */ d.jsx("span", { className: "sr-only", children: " (highlighted)" }) : null
            ] }),
            /* @__PURE__ */ d.jsx(
              "div",
              {
                role: "meter",
                "aria-label": y.label,
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": v,
                "aria-valuetext": y.valueLabel,
                className: "h-2 overflow-hidden rounded-full bg-track",
                children: /* @__PURE__ */ d.jsx(
                  "div",
                  {
                    className: xt(
                      "h-full rounded-full",
                      x ? "bg-linear-to-r from-primary-deep to-primary" : "bg-linear-to-r from-chart-4/70 to-chart-3/70"
                    ),
                    style: { width: `${v}%` }
                  }
                )
              }
            ),
            /* @__PURE__ */ d.jsx(
              "span",
              {
                className: xt(
                  "text-right text-sm tabular-nums",
                  x ? "font-semibold text-foreground" : "font-medium text-foreground/80"
                ),
                children: y.valueLabel ?? `${v}%`
              }
            )
          ]
        },
        y.label
      );
    }) })
  ] });
}
const RT = w.memo(function({ widget: r }) {
  const s = ja(r.entity ?? "");
  r.id;
  const u = tt(s), c = el(s, r);
  return s ? /* @__PURE__ */ d.jsxs(tl, { widget: r, detail: !0, className: u ? "is-unavailable" : "", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "tile-top", children: [
      /* @__PURE__ */ d.jsx("span", { className: "tile-icon", children: /* @__PURE__ */ d.jsx(Vo, { name: s?.attributes.icon ?? "sensor" }) }),
      /* @__PURE__ */ d.jsx("span", { className: "state-pill", children: u ? "Unavailable" : "Live" })
    ] }),
    /* @__PURE__ */ d.jsx("h3", { className: "tile-name", title: c, children: c }),
    /* @__PURE__ */ d.jsxs("div", { className: "tile-value font-light tabular-nums", children: [
      u ? "—" : Number.isFinite(Number(s?.state)) ? $t(s?.state, 3) : s?.state,
      /* @__PURE__ */ d.jsx("small", { children: s?.attributes.unit_of_measurement })
    ] }),
    r.size !== "s" && r.options?.sparkline === !0 && !u && /* @__PURE__ */ d.jsx(Yy, { id: r.entity }),
    r.size === "l" && s && /* @__PURE__ */ d.jsxs("p", { className: "text-xs text-muted-foreground mt-3", children: [
      "Updated ",
      new Date(s.last_updated).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    ] })
  ] }) : /* @__PURE__ */ d.jsx(Ei, { widget: r });
}), jT = w.memo(function({ widget: r }) {
  const { entity: s, on: u, pending: c, canToggle: p, toggle: g } = tc(r.entity ?? ""), m = [.../* @__PURE__ */ new Set([...r.entities ?? [], ...nc(r.entity ?? "")])], y = m.find((N) => N.endsWith("_current_consumption") || N.endsWith("_ac_energy_current")), b = m.find((N) => N.endsWith("_today_s_consumption")), x = m.find((N) => N.endsWith("_this_month_s_consumption")), v = m.find((N) => N.startsWith("binary_sensor.") && N.endsWith("_overloaded")), [T, A, R, M] = Ko([y ?? "", b ?? "", ...r.size === "l" ? [x ?? ""] : [""], v ?? ""]);
  r.id;
  const z = el(s, r);
  if (!s) return /* @__PURE__ */ d.jsx(Ei, { widget: r });
  const E = tt(s);
  return /* @__PURE__ */ d.jsx(tl, { widget: r, detail: !0, className: `power-tile ${u ? "is-on" : ""} ${E ? "is-unavailable" : ""}`, children: /* @__PURE__ */ d.jsxs("button", { className: "tile-action", disabled: !p || c, "aria-pressed": u, "aria-label": `${z}: ${u ? "on" : "off"}`, "aria-busy": c, onClick: () => {
    g();
  }, children: [
    /* @__PURE__ */ d.jsxs("div", { className: "tile-top", children: [
      /* @__PURE__ */ d.jsx("span", { className: "tile-icon", children: /* @__PURE__ */ d.jsx(ko, { className: "size-5" }) }),
      /* @__PURE__ */ d.jsx("span", { className: "state-pill", children: E ? "Unavailable" : c ? "Updating…" : u ? "On" : "Off" })
    ] }),
    /* @__PURE__ */ d.jsx("h3", { className: "tile-name", title: z, children: z }),
    /* @__PURE__ */ d.jsxs("div", { className: "tile-value font-light tabular-nums", children: [
      E || tt(T) ? "—" : $t(T?.state),
      /* @__PURE__ */ d.jsx("small", { children: "W" })
    ] }),
    tt(T) && !E && /* @__PURE__ */ d.jsx("p", { className: "text-xs text-muted-foreground", children: "Unavailable" }),
    r.size !== "s" && /* @__PURE__ */ d.jsxs("p", { className: "secondary-value", children: [
      tt(A) ? "Unavailable" : $t(A?.state, 3),
      " ",
      /* @__PURE__ */ d.jsx("small", { children: "kWh today" })
    ] }),
    r.size !== "s" && y && /* @__PURE__ */ d.jsx(Yy, { id: y }),
    r.size === "l" && /* @__PURE__ */ d.jsxs("p", { className: "secondary-value", children: [
      tt(R) ? "Unavailable" : $t(R?.state, 3),
      " ",
      /* @__PURE__ */ d.jsx("small", { children: "kWh this month" })
    ] }),
    M?.state === "on" && /* @__PURE__ */ d.jsxs("p", { className: "overload-warning", children: [
      /* @__PURE__ */ d.jsx(y4, { className: "size-4" }),
      "Overloaded"
    ] })
  ] }) });
}), MT = w.memo(function({ widget: r }) {
  const s = Ko(r.entities ?? []);
  r.id;
  const u = s.filter((v) => v?.entity_id.endsWith("_today_s_consumption")), c = s.filter((v) => v?.entity_id.endsWith("_this_month_s_consumption")), p = (v) => v.filter((T) => !tt(T)).reduce((T, A) => T + ql(A?.state), 0), g = !s.length || s.every(tt), m = s.some(tt), y = r.size === "l" ? s : u, b = Math.max(...y.map((v) => ql(v?.state)), 1e-3), x = (v, T) => {
    const A = nc(v), R = A.find((M) => M.startsWith("light.")) ?? A.find((M) => M.startsWith("switch."));
    return Rt.getEntity(R ?? "")?.attributes.friendly_name ?? T.replace(/ (Today|This Month).*$/i, "");
  };
  return /* @__PURE__ */ d.jsxs(tl, { widget: r, className: `energy-tile ${g ? "is-unavailable" : ""}`, children: [
    /* @__PURE__ */ d.jsxs("div", { className: "tile-top", children: [
      /* @__PURE__ */ d.jsx("h3", { className: "truncate text-sm text-muted-foreground", children: r.title ?? "Energy overview" }),
      /* @__PURE__ */ d.jsx(ko, { className: "size-5 text-primary shrink-0" })
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "energy-totals", children: [
      /* @__PURE__ */ d.jsxs("div", { children: [
        /* @__PURE__ */ d.jsxs("p", { className: "tile-value font-light tabular-nums", children: [
          g ? "—" : $t(p(u), 3),
          /* @__PURE__ */ d.jsx("small", { children: "kWh" })
        ] }),
        /* @__PURE__ */ d.jsx("span", { children: "Today" })
      ] }),
      r.size !== "s" && /* @__PURE__ */ d.jsxs("div", { children: [
        /* @__PURE__ */ d.jsxs("p", { className: "tile-value font-light tabular-nums", children: [
          g ? "—" : $t(p(c), 3),
          /* @__PURE__ */ d.jsx("small", { children: "kWh" })
        ] }),
        /* @__PURE__ */ d.jsx("span", { children: "This month" })
      ] })
    ] }),
    m || g ? /* @__PURE__ */ d.jsx("p", { className: "text-xs text-muted-foreground", children: g ? "Unavailable" : "Some readings unavailable · partial totals" }) : null,
    r.size !== "s" && /* @__PURE__ */ d.jsx(OT, { className: "mt-6 energy-bars", items: y.filter((v) => !tt(v)).map((v) => ({ label: x(v.entity_id, v.attributes.friendly_name ?? v.entity_id) + (r.size === "l" ? v?.entity_id.endsWith("_today_s_consumption") ? " · today" : " · month" : ""), value: ql(v?.state) / b * 100, valueLabel: `${$t(v?.state, 3)} kWh` })) })
  ] });
});
function v0({ condition: l }) {
  const s = { sunny: $d, "clear-night": p4, partlycloudy: Gm, cloudy: a4, rainy: Vm, pouring: Vm, lightning: Ym, "lightning-rainy": Ym, snowy: Nd, "snowy-rainy": Nd, windy: Du, "windy-variant": Du, fog: n4, hail: Nd }[l] ?? Gm;
  return /* @__PURE__ */ d.jsx(s, { "aria-hidden": !0, className: "weather-icon", strokeWidth: 1.5 });
}
const DT = w.memo(function({ widget: r }) {
  const s = r.entity ?? "", u = ja(s), [c, p] = w.useState(), g = r.size === "l";
  r.id, w.useEffect(() => {
    if (!g || !s) return;
    let b = !0, x;
    return T4((v) => {
      b && p({ id: s, days: v.forecast.slice(0, 5) });
    }, { type: "weather/subscribe_forecast", entity_id: s, forecast_type: "daily" }).then((v) => {
      b ? x = v : v();
    }).catch(() => {
      b && p({ id: s, days: [], error: "Forecast is unavailable" });
    }), () => {
      b = !1, x?.();
    };
  }, [g, s]);
  const m = u?.attributes ?? {}, y = tt(u);
  return u ? /* @__PURE__ */ d.jsxs(tl, { widget: r, className: `weather-tile ${y ? "is-unavailable" : ""}`, children: [
    /* @__PURE__ */ d.jsxs("div", { className: "tile-top", children: [
      /* @__PURE__ */ d.jsx(v0, { condition: u?.state ?? "" }),
      /* @__PURE__ */ d.jsx("span", { className: "state-pill", children: y ? "Unavailable" : ga(u.state) })
    ] }),
    /* @__PURE__ */ d.jsx("h3", { className: "tile-name truncate", children: el(u, r) }),
    /* @__PURE__ */ d.jsxs("p", { className: "tile-value font-light tabular-nums", children: [
      y ? "—" : $t(m.temperature),
      /* @__PURE__ */ d.jsx("small", { children: String(m.temperature_unit ?? "°C") })
    ] }),
    r.size !== "s" && /* @__PURE__ */ d.jsxs("div", { className: "weather-details", children: [
      /* @__PURE__ */ d.jsxs("span", { children: [
        /* @__PURE__ */ d.jsx(dv, { className: "size-4" }),
        y ? "—" : $t(m.humidity),
        "%"
      ] }),
      /* @__PURE__ */ d.jsxs("span", { children: [
        /* @__PURE__ */ d.jsx(Du, { className: "size-4" }),
        y ? "—" : $t(m.wind_speed),
        " ",
        String(m.wind_speed_unit ?? "km/h")
      ] })
    ] }),
    g && /* @__PURE__ */ d.jsx("div", { className: "forecast", children: c?.id === s && c.days.length ? c.days.map((b) => /* @__PURE__ */ d.jsxs("div", { children: [
      /* @__PURE__ */ d.jsx("span", { children: new Date(b.datetime).toLocaleDateString([], { weekday: "short" }) }),
      /* @__PURE__ */ d.jsx(v0, { condition: b.condition }),
      /* @__PURE__ */ d.jsxs("span", { className: "tabular-nums", children: [
        $t(b.temperature),
        "° ",
        /* @__PURE__ */ d.jsx("small", { children: b.templow !== void 0 && `${$t(b.templow)}°` })
      ] })
    ] }, b.datetime)) : /* @__PURE__ */ d.jsx("p", { className: "text-xs text-muted-foreground", children: c?.id === s ? c.error ?? "Loading forecast…" : "Loading forecast…" }) })
  ] }) : /* @__PURE__ */ d.jsx(Ei, { widget: r });
});
function kT({ name: l, role: r, initials: s, src: u, className: c, ...p }) {
  return /* @__PURE__ */ d.jsxs("div", { ...p, "data-slot": "user-chip", className: xt("kit-user-chip", c), children: [
    /* @__PURE__ */ d.jsx("span", { className: "user-avatar", children: u ? /* @__PURE__ */ d.jsx("img", { src: u, alt: "" }) : s ?? l.split(/\s+/).map((g) => g[0]).join("").slice(0, 2).toUpperCase() }),
    /* @__PURE__ */ d.jsxs("span", { className: "min-w-0", children: [
      /* @__PURE__ */ d.jsx("span", { className: "block truncate text-sm font-medium", children: l }),
      r && /* @__PURE__ */ d.jsx("span", { className: "block truncate text-xs text-muted-foreground", children: r })
    ] })
  ] });
}
const U2 = w.memo(function({ widget: r }) {
  const s = ja(r.entity ?? ""), [u, c] = w.useState("idle"), p = w.useRef(!0), g = w.useRef(void 0), m = w.useRef(!1);
  w.useEffect(() => (p.current = !0, () => {
    p.current = !1, clearTimeout(g.current);
  }), []), r.id;
  const y = el(s, r), b = async () => {
    if (!(m.current || tt(s))) {
      m.current = !0, c("running");
      try {
        await Ti(r.entity.split(".")[0], "turn_on", {}, { entity_id: r.entity }), p.current && (c("done"), g.current = setTimeout(() => {
          c("idle"), m.current = !1;
        }, 1500));
      } catch {
        p.current && c("idle"), m.current = !1, Pa(`Could not run ${y}. Try again.`);
      }
    }
  }, x = u === "running" ? f4 : u === "done" ? ev : Cv;
  return s ? /* @__PURE__ */ d.jsxs(tl, { widget: r, className: `action-tile ${tt(s) ? "is-unavailable" : ""}`, children: [
    /* @__PURE__ */ d.jsxs("button", { className: "action-pill", disabled: tt(s) || u !== "idle", "aria-busy": u === "running", onClick: () => {
      b();
    }, children: [
      /* @__PURE__ */ d.jsx("span", { className: "action-icon", children: /* @__PURE__ */ d.jsx(x, { className: `size-5 ${u === "running" ? "spinner" : ""}` }) }),
      /* @__PURE__ */ d.jsxs("span", { className: "min-w-0", children: [
        /* @__PURE__ */ d.jsx("span", { className: "block truncate", title: y, children: y }),
        (r.size !== "s" || u !== "idle" || tt(s)) && /* @__PURE__ */ d.jsx("small", { className: "block text-muted-foreground", role: u === "idle" ? void 0 : "status", children: tt(s) ? "Unavailable" : u === "idle" ? "Tap to run" : u === "running" ? "Running…" : "Done" })
      ] })
    ] }),
    r.size === "l" && /* @__PURE__ */ d.jsxs("p", { className: "text-xs text-muted-foreground mt-3", children: [
      ga(r.type),
      " · ",
      r.entity
    ] })
  ] }) : /* @__PURE__ */ d.jsx(Ei, { widget: r });
}), Xy = w.memo(function({ id: r }) {
  const s = ja(r);
  return /* @__PURE__ */ d.jsx(kT, { name: s?.attributes.friendly_name ?? r, src: typeof s?.attributes.entity_picture == "string" ? s.attributes.entity_picture : void 0, role: tt(s) ? "Unavailable" : s?.state === "home" ? "Home" : s?.state === "not_home" ? "Away" : ga(s.state), className: s?.state === "home" ? "is-home" : "" });
}), UT = w.memo(function({ widget: r }) {
  r.id;
  const s = [.../* @__PURE__ */ new Set([...r.entity ? [r.entity] : [], ...r.entities ?? []])];
  return /* @__PURE__ */ d.jsxs(tl, { widget: r, className: "presence-tile", children: [
    r.size !== "s" && /* @__PURE__ */ d.jsx("h3", { className: "text-sm text-muted-foreground mb-4", children: r.title ?? "At home" }),
    /* @__PURE__ */ d.jsx("div", { className: "presence-list", children: s.map((u) => /* @__PURE__ */ d.jsx(Xy, { id: u }, u)) }),
    !s.length && /* @__PURE__ */ d.jsx("p", { className: "text-muted-foreground", children: "Unavailable" }),
    r.size === "l" && /* @__PURE__ */ d.jsx("p", { className: "text-xs text-muted-foreground mt-4", children: "Home and away status, updated live." })
  ] });
});
function Kd(l, r = !1) {
  if (!l || ["unknown", "unavailable"].includes(l)) return "Unavailable";
  const s = new Date(l.replace(" ", "T"));
  if (!Number.isFinite(s.getTime())) return "Unavailable";
  const u = s.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return r ? `${u} ${l.slice(11, 16)}` : u;
}
function HT({ ids: l, onClose: r }) {
  const s = Ko(l), [u, c] = w.useState(!1), p = async (g) => {
    g.preventDefault();
    const m = new FormData(g.currentTarget);
    c(!0);
    try {
      await Promise.all(l.map((y, b) => {
        const x = String(m.get(y)), v = b === 2 || s[b]?.attributes.has_time ? { datetime: `${x.replace("T", " ")}${x.length === 10 ? " 00:00:00" : ":00"}` } : { date: x };
        return Ti("input_datetime", "set_datetime", v, { entity_id: y });
      })), r();
    } catch {
      Pa("Could not save all holiday dates. Check the dates and try again.");
    } finally {
      c(!1);
    }
  };
  return /* @__PURE__ */ d.jsxs("form", { className: "settings-body", onSubmit: (g) => {
    p(g);
  }, children: [
    l.map((g, m) => /* @__PURE__ */ d.jsxs("label", { className: "input-label", children: [
      /* @__PURE__ */ d.jsx("span", { children: ["Start date", "End date", "Back home"][m] ?? g }),
      /* @__PURE__ */ d.jsx("input", { name: g, type: m === 2 ? "datetime-local" : "date", required: !0, disabled: u || tt(s[m]), defaultValue: s[m]?.state.slice(0, m === 2 ? 16 : 10).replace(" ", "T") }),
      /* @__PURE__ */ d.jsx("small", { className: "text-muted-foreground", children: tt(s[m]) ? "Unavailable" : "" })
    ] }, g)),
    /* @__PURE__ */ d.jsx(yt, { type: "submit", disabled: u || s.some(tt), children: u ? "Saving…" : "Save dates" })
  ] });
}
const BT = w.memo(function({ widget: r }) {
  const { entity: s, on: u, pending: c, canToggle: p, toggle: g } = tc(r.entity ?? ""), m = r.entities ?? ["input_datetime.holiday_start", "input_datetime.holiday_end", "input_datetime.holiday_return"], y = Ko(m), [b, x] = w.useState(!1);
  r.id;
  const v = el(s, r);
  return s ? /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsxs(tl, { widget: r, className: `holiday-tile ${u ? "is-on" : ""} ${tt(s) ? "is-unavailable" : ""}`, children: [
      /* @__PURE__ */ d.jsxs("button", { className: "tile-action", disabled: !p || c, "aria-pressed": u, "aria-label": `${v}: ${u ? "on" : "off"}`, onClick: () => {
        g();
      }, children: [
        /* @__PURE__ */ d.jsxs("div", { className: "tile-top", children: [
          /* @__PURE__ */ d.jsx("span", { className: "tile-icon", children: /* @__PURE__ */ d.jsx(W2, { className: "size-5" }) }),
          /* @__PURE__ */ d.jsx("span", { className: "state-pill", children: tt(s) ? "Unavailable" : c ? "Updating…" : u ? "On holiday" : "At home" })
        ] }),
        /* @__PURE__ */ d.jsx("h3", { className: "tile-name truncate", children: v }),
        r.size !== "s" && /* @__PURE__ */ d.jsxs("p", { className: "holiday-range", children: [
          Kd(y[0]?.state),
          " → ",
          Kd(y[1]?.state),
          /* @__PURE__ */ d.jsxs("span", { children: [
            " · back ",
            Kd(y[2]?.state, !0)
          ] })
        ] }),
        r.size === "l" && /* @__PURE__ */ d.jsx("p", { className: "text-sm text-muted-foreground mt-3", children: u ? "Your holiday automations are active." : "Enable when you leave home." })
      ] }),
      /* @__PURE__ */ d.jsx(yt, { className: "holiday-edit", variant: "secondary", size: "icon", "aria-label": "Edit holiday dates", onClick: () => x(!0), children: /* @__PURE__ */ d.jsx(_v, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ d.jsx(Jo, { open: b, onOpenChange: x, children: /* @__PURE__ */ d.jsxs($o, { side: "bottom", className: "settings-sheet", style: Er[r.accent], children: [
      /* @__PURE__ */ d.jsxs(Fo, { children: [
        /* @__PURE__ */ d.jsx(Wo, { children: "Holiday dates" }),
        /* @__PURE__ */ d.jsx(Po, { children: "Plan your time away and when you’ll be back." })
      ] }),
      b && /* @__PURE__ */ d.jsx(HT, { ids: m, onClose: () => x(!1) })
    ] }) })
  ] }) : /* @__PURE__ */ d.jsx(Ei, { widget: r });
}), LT = {
  climate: AT,
  light: Mo,
  switch: Mo,
  toggle: Mo,
  automation: Mo,
  power: jT,
  "energy-summary": MT,
  weather: DT,
  sensor: RT,
  script: U2,
  scene: U2,
  holiday: BT,
  presence: UT
};
function qT(l) {
  return LT[l] ?? Mo;
}
const y0 = () => crypto.randomUUID();
function H2(l) {
  const r = l.split(".")[0];
  return l === "input_boolean.holiday_mode" ? "holiday" : r === "input_boolean" ? "toggle" : ["person", "device_tracker"].includes(r) ? "presence" : S0.includes(r) ? r : "sensor";
}
function YT({ view: l, section: r, registries: s, dispatch: u }) {
  const [c, p] = w.useState(!1), [g, m] = w.useState(""), [y, b] = w.useState(""), [x, v] = w.useState("sensor"), [T, A] = w.useState(!1), R = w.useMemo(() => {
    const z = Rt.getHass().states, E = new Map(s.entities.map((U) => [U.entity_id, U])), N = new Map(s.devices.map((U) => [U.id, U])), I = /* @__PURE__ */ new Map(), O = g.trim().toLowerCase();
    for (const U of Object.values(z)) {
      const K = U.attributes.friendly_name ?? U.entity_id;
      if (!`${K} ${U.entity_id}`.toLowerCase().includes(O)) continue;
      const G = E.get(U.entity_id), X = G?.area_id ?? N.get(G?.device_id ?? "")?.area_id, W = s.areas.find((V) => V.area_id === X)?.name ?? "Other entities", P = I.get(W) ?? [];
      P.push({ id: U.entity_id, name: K }), I.set(W, P);
    }
    return [...I].sort(([U], [K]) => U.localeCompare(K)).map(([U, K]) => [U, K.sort((G, X) => G.name.localeCompare(X.name))]);
  }, [s, g]), M = () => {
    const z = x === "holiday" ? ["input_datetime.holiday_start", "input_datetime.holiday_end", "input_datetime.holiday_return"].filter((E) => E in Rt.getHass().states) : x === "energy-summary" ? Object.keys(Rt.getHass().states).filter((E) => /_(today_s_consumption|this_month_s_consumption)$/.test(E)) : void 0;
    u({ type: "widget/add", view: l, section: r, widget: { id: y0(), type: x, entity: y, entities: z, options: x === "sensor" ? { sparkline: T } : void 0, size: ["climate", "power", "holiday", "energy-summary", "weather"].includes(x) || T ? "m" : "s", accent: "auto" } }), p(!1);
  };
  return /* @__PURE__ */ d.jsxs(Jo, { open: c, onOpenChange: (z) => {
    p(z), z && (b(""), m(""), A(!1));
  }, children: [
    /* @__PURE__ */ d.jsxs(yt, { variant: "secondary", onClick: () => p(!0), children: [
      /* @__PURE__ */ d.jsx(Mu, { className: "size-4" }),
      "Add widget"
    ] }),
    /* @__PURE__ */ d.jsxs($o, { side: "bottom", className: "settings-sheet add-widget-sheet", children: [
      /* @__PURE__ */ d.jsxs(Fo, { children: [
        /* @__PURE__ */ d.jsx(Wo, { children: "Add a widget" }),
        /* @__PURE__ */ d.jsx(Po, { children: "Choose an entity from your home, then its widget style." })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "settings-body", children: [
        /* @__PURE__ */ d.jsxs("label", { className: "search-field", children: [
          /* @__PURE__ */ d.jsx(h4, { className: "size-5" }),
          /* @__PURE__ */ d.jsx("input", { autoFocus: !0, "aria-label": "Search entities", placeholder: "Search name or entity ID", value: g, onChange: (z) => m(z.target.value) })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "entity-search-results", children: [
          R.map(([z, E]) => /* @__PURE__ */ d.jsxs("section", { children: [
            /* @__PURE__ */ d.jsx("h3", { children: z }),
            E.map((N) => /* @__PURE__ */ d.jsxs("button", { "aria-pressed": N.id === y, onClick: () => {
              b(N.id), v(H2(N.id));
            }, children: [
              /* @__PURE__ */ d.jsx(Vo, { name: H2(N.id) }),
              /* @__PURE__ */ d.jsxs("span", { children: [
                /* @__PURE__ */ d.jsx("strong", { children: N.name }),
                /* @__PURE__ */ d.jsx("small", { children: N.id })
              ] })
            ] }, N.id))
          ] }, z)),
          !R.length && /* @__PURE__ */ d.jsx("p", { className: "text-muted-foreground", children: "No matching entities." })
        ] }),
        /* @__PURE__ */ d.jsxs("label", { className: "control-row", children: [
          /* @__PURE__ */ d.jsx("span", { children: "Widget type" }),
          /* @__PURE__ */ d.jsx(oy, { "aria-label": "Widget type", value: x, onChange: (z) => v(z.target.value), children: S0.map((z) => /* @__PURE__ */ d.jsx("option", { value: z, children: z.replaceAll("-", " ") }, z)) })
        ] }),
        x === "sensor" && /* @__PURE__ */ d.jsxs("label", { className: "control-row", children: [
          /* @__PURE__ */ d.jsx("span", { children: "Show 24-hour trend" }),
          /* @__PURE__ */ d.jsx("input", { type: "checkbox", "aria-label": "Show 24-hour trend", checked: T, onChange: (z) => A(z.target.checked) })
        ] }),
        /* @__PURE__ */ d.jsx(yt, { disabled: !y, onClick: M, children: "Add widget" })
      ] })
    ] })
  ] });
}
function VT({ widget: l, index: r, length: s, view: u, section: c, dispatch: p, onDrag: g }) {
  const m = { view: u, section: c, id: l.id };
  return /* @__PURE__ */ d.jsxs("div", { className: "widget-toolbar", "aria-label": `Edit ${l.title ?? l.entity ?? l.type}`, children: [
    /* @__PURE__ */ d.jsxs("div", { className: "toolbar-row", children: [
      /* @__PURE__ */ d.jsx(yt, { variant: "ghost", size: "icon", className: "drag-handle", "aria-label": "Drag to reorder widget", onPointerDown: g, children: /* @__PURE__ */ d.jsx(r4, { className: "size-4" }) }),
      /* @__PURE__ */ d.jsx("div", { className: "size-controls", children: ["s", "m", "l"].map((y) => /* @__PURE__ */ d.jsx("button", { "aria-label": `Size ${y.toUpperCase()}`, "aria-pressed": l.size === y, onClick: () => p({ type: "widget/update", ...m, patch: { size: y } }), children: y.toUpperCase() }, y)) })
    ] }),
    /* @__PURE__ */ d.jsx("div", { className: "accent-controls", "aria-label": "Widget accent", children: ["auto", "blue", "green", "yellow", "amber", "red"].map((y) => /* @__PURE__ */ d.jsx("button", { "aria-label": `Accent ${y}`, title: y, "aria-pressed": l.accent === y, style: Er[y], onClick: () => p({ type: "widget/update", ...m, patch: { accent: y } }), children: /* @__PURE__ */ d.jsx("span", { className: y === "auto" ? "accent-auto" : "" }) }, y)) }),
    /* @__PURE__ */ d.jsxs("div", { className: "toolbar-row", children: [
      /* @__PURE__ */ d.jsx(yt, { variant: "ghost", size: "icon", "aria-label": "Move widget up", disabled: r === 0, onClick: () => p({ type: "widget/move", ...m, to: r - 1 }), children: /* @__PURE__ */ d.jsx(J2, { className: "size-4" }) }),
      /* @__PURE__ */ d.jsx(yt, { variant: "ghost", size: "icon", "aria-label": "Move widget down", disabled: r === s - 1, onClick: () => p({ type: "widget/move", ...m, to: r + 1 }), children: /* @__PURE__ */ d.jsx(K2, { className: "size-4" }) }),
      /* @__PURE__ */ d.jsx(yt, { variant: "ghost", size: "icon", "aria-label": "Remove widget", onClick: () => p({ type: "widget/remove", ...m }), children: /* @__PURE__ */ d.jsx(x0, { className: "size-4" }) })
    ] })
  ] });
}
function GT({ section: l, view: r, editing: s, registries: u, dispatch: c }) {
  const p = w.useRef(null), g = w.useRef(void 0), [m, y] = w.useState(), b = (A, R, M) => {
    if (A.button !== 0) return;
    A.preventDefault();
    const z = [...p.current.children].map((E) => {
      const N = E.getBoundingClientRect();
      return { x: N.x + N.width / 2, y: N.y + N.height / 2 };
    });
    g.current = { id: R.id, x: A.clientX, y: A.clientY, cx: z[M].x, cy: z[M].y, rects: z, to: M, index: M }, A.currentTarget.setPointerCapture(A.pointerId);
  }, x = (A) => {
    const R = g.current;
    g.current = void 0, y(void 0), A && R && R.to !== R.index && c({ type: "widget/move", view: r, section: l.id, id: R.id, to: R.to });
  }, v = /* @__PURE__ */ d.jsx(
    "div",
    {
      ref: p,
      className: `widget-grid ${l.widgets.every((A) => A.type === "automation") && l.widgets.length ? "automation-list" : ""}`,
      onPointerMove: (A) => {
        const R = g.current;
        if (!R) return;
        const M = A.clientX - R.x, z = A.clientY - R.y, E = R.rects.map((N) => Math.hypot(R.cx + M - N.x, R.cy + z - N.y));
        R.to = E.indexOf(Math.min(...E)), y({ id: R.id, x: M, y: z, to: R.to });
      },
      onPointerUp: () => x(!0),
      onPointerCancel: () => x(!1),
      onLostPointerCapture: () => {
        g.current && x(!1);
      },
      children: l.widgets.map((A, R) => {
        const M = qT(A.type);
        return /* @__PURE__ */ d.jsxs("div", { className: `widget-slot size-${A.size} type-${A.type} ${m?.id === A.id ? "is-dragging" : ""} ${m?.to === R && m.id !== A.id ? "drop-target" : ""}`, style: m?.id === A.id ? { transform: `translate(${m.x}px, ${m.y}px)` } : void 0, children: [
          s && /* @__PURE__ */ d.jsx(VT, { widget: A, index: R, length: l.widgets.length, view: r, section: l.id, dispatch: c, onDrag: (z) => b(z, A, R) }),
          /* @__PURE__ */ d.jsx("div", { className: "widget-content", inert: s, children: /* @__PURE__ */ d.jsx(M, { widget: A }) })
        ] }, A.id);
      })
    }
  ), T = s ? /* @__PURE__ */ d.jsxs("div", { className: "section-editor", children: [
    /* @__PURE__ */ d.jsx("input", { "aria-label": "Section name", defaultValue: l.title, onBlur: (A) => c({ type: "section/rename", view: r, id: l.id, title: A.target.value }), onKeyDown: (A) => {
      A.key === "Enter" && A.currentTarget.blur();
    } }, l.title),
    /* @__PURE__ */ d.jsx(YT, { view: r, section: l.id, registries: u, dispatch: c }),
    /* @__PURE__ */ d.jsx(yt, { variant: "ghost", size: "icon", "aria-label": `Delete section ${l.title}`, onClick: () => c({ type: "section/remove", view: r, id: l.id }), children: /* @__PURE__ */ d.jsx(x0, { className: "size-4" }) })
  ] }) : /* @__PURE__ */ d.jsx("h2", { children: l.title });
  return l.id === "automations" && !s ? /* @__PURE__ */ d.jsxs("details", { className: "dashboard-section", children: [
    /* @__PURE__ */ d.jsxs("summary", { children: [
      /* @__PURE__ */ d.jsx("h2", { children: l.title }),
      /* @__PURE__ */ d.jsxs("span", { className: "text-muted-foreground", children: [
        l.widgets.length,
        " automations"
      ] })
    ] }),
    v
  ] }) : /* @__PURE__ */ d.jsxs("section", { className: "dashboard-section", children: [
    T,
    v
  ] });
}
function XT({ view: l, views: r, dispatch: s, select: u }) {
  const c = r.findIndex((p) => p.id === l.id);
  return /* @__PURE__ */ d.jsxs("div", { className: "view-editor", children: [
    /* @__PURE__ */ d.jsxs("label", { className: "input-label", children: [
      /* @__PURE__ */ d.jsx("span", { children: "View name" }),
      /* @__PURE__ */ d.jsx("input", { "aria-label": "View name", defaultValue: l.title, onBlur: (p) => s({ type: "view/rename", id: l.id, title: p.target.value }), onKeyDown: (p) => {
        p.key === "Enter" && p.currentTarget.blur();
      } }, `${l.id}:${l.title}`)
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "editor-actions", children: [
      /* @__PURE__ */ d.jsx(yt, { variant: "secondary", size: "icon", "aria-label": "Move view up", disabled: c === 0, onClick: () => s({ type: "view/move", id: l.id, to: c - 1 }), children: /* @__PURE__ */ d.jsx(J2, { className: "size-4" }) }),
      /* @__PURE__ */ d.jsx(yt, { variant: "secondary", size: "icon", "aria-label": "Move view down", disabled: c === r.length - 1, onClick: () => s({ type: "view/move", id: l.id, to: c + 1 }), children: /* @__PURE__ */ d.jsx(K2, { className: "size-4" }) }),
      /* @__PURE__ */ d.jsx(yt, { variant: "secondary", size: "icon", "aria-label": "Delete view", disabled: r.length === 1, onClick: () => s({ type: "view/remove", id: l.id }), children: /* @__PURE__ */ d.jsx(x0, { className: "size-4" }) }),
      /* @__PURE__ */ d.jsxs(yt, { variant: "secondary", onClick: () => {
        const p = y0();
        s({ type: "view/add", view: { id: p, title: "New view", icon: "mdi:home", sections: [] } }), u(p);
      }, children: [
        /* @__PURE__ */ d.jsx(Mu, { className: "size-4" }),
        "Add view"
      ] }),
      /* @__PURE__ */ d.jsxs(yt, { variant: "secondary", onClick: () => s({ type: "section/add", view: l.id, section: { id: y0(), title: "New section", widgets: [] } }), children: [
        /* @__PURE__ */ d.jsx(Mu, { className: "size-4" }),
        "Add section"
      ] })
    ] })
  ] });
}
const QT = w.memo(function() {
  const [r, s] = w.useState(() => /* @__PURE__ */ new Date());
  w.useEffect(() => {
    const c = setInterval(() => s(/* @__PURE__ */ new Date()), 3e4);
    return () => clearInterval(c);
  }, []);
  const u = Rt.getHass().config.time_zone;
  return /* @__PURE__ */ d.jsxs("div", { className: "clock", children: [
    /* @__PURE__ */ d.jsx("time", { dateTime: r.toISOString(), children: r.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", timeZone: u }) }),
    /* @__PURE__ */ d.jsx("span", { children: r.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", timeZone: u }) })
  ] });
}), ZT = w.memo(function() {
  const r = ja("weather.home");
  if (!r) return null;
  const s = r.attributes;
  return /* @__PURE__ */ d.jsxs("div", { className: "weather-summary", children: [
    /* @__PURE__ */ d.jsx(v0, { condition: r.state }),
    /* @__PURE__ */ d.jsxs("div", { children: [
      /* @__PURE__ */ d.jsxs("strong", { children: [
        String(s.temperature ?? "—"),
        /* @__PURE__ */ d.jsx("small", { children: String(s.temperature_unit ?? "°C") }),
        " · ",
        ga(r.state)
      ] }),
      /* @__PURE__ */ d.jsxs("span", { children: [
        "Humidity ",
        String(s.humidity ?? "—"),
        "% · Wind ",
        String(s.wind_speed ?? "—"),
        " ",
        String(s.wind_speed_unit ?? "km/h")
      ] })
    ] })
  ] });
}), KT = w.memo(function({ people: r, settings: s }) {
  return /* @__PURE__ */ d.jsxs("header", { className: "app-header", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "header-top", children: [
      /* @__PURE__ */ d.jsx(QT, {}),
      s
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "header-summary", children: [
      /* @__PURE__ */ d.jsx(ZT, {}),
      /* @__PURE__ */ d.jsx("div", { className: "presence-list", children: r.map((u) => /* @__PURE__ */ d.jsx(Xy, { id: u }, u)) })
    ] })
  ] });
});
function IT({ layout: l, admin: r, onPreview: s, onSave: u, onCancel: c, onReset: p, onBegin: g, editing: m }) {
  const [y, b] = w.useState(!1), [x, v] = w.useState(!1);
  return /* @__PURE__ */ d.jsxs(Jo, { open: y, onOpenChange: (T) => {
    x || (T ? g() : c(), b(T));
  }, children: [
    /* @__PURE__ */ d.jsx(iT, { render: /* @__PURE__ */ d.jsx(yt, { variant: "secondary", size: "icon", "aria-label": "Settings" }), children: /* @__PURE__ */ d.jsx(jv, { className: "size-5" }) }),
    /* @__PURE__ */ d.jsxs($o, { side: "bottom", className: "settings-sheet", children: [
      /* @__PURE__ */ d.jsxs(Fo, { children: [
        /* @__PURE__ */ d.jsx(Wo, { children: "Make yourself at home" }),
        /* @__PURE__ */ d.jsx(Po, { children: "Choose your palette and keep things light." })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "settings-body", children: [
        /* @__PURE__ */ d.jsxs("fieldset", { disabled: x, children: [
          /* @__PURE__ */ d.jsx("legend", { children: "Palette" }),
          /* @__PURE__ */ d.jsx("div", { className: "palette-options", children: T0.map((T) => /* @__PURE__ */ d.jsxs("button", { type: "button", className: "palette-choice", "aria-pressed": l.palette === T.name, onClick: () => s({ ...l, palette: T.name }), children: [
            /* @__PURE__ */ d.jsx("span", { style: { background: T.vars.primary, borderColor: T.vars.background } }),
            T.label
          ] }, T.name)) })
        ] }),
        /* @__PURE__ */ d.jsxs("fieldset", { disabled: x, children: [
          /* @__PURE__ */ d.jsx("legend", { children: "Lite mode" }),
          /* @__PURE__ */ d.jsx("div", { className: "lite-options", children: ["auto", "on", "off"].map((T) => /* @__PURE__ */ d.jsx(yt, { variant: l.lite === T ? "default" : "secondary", "aria-pressed": l.lite === T, onClick: () => s({ ...l, lite: T }), children: T === "auto" ? "Automatic" : T === "on" ? "On" : "Off" }, T)) }),
          /* @__PURE__ */ d.jsx("p", { className: "settings-note", children: Qv(l.lite) ? "Lite mode is active. Soft shadows and count-up effects are disabled." : "Standard mode is active." })
        ] }),
        !r && /* @__PURE__ */ d.jsx("p", { className: "settings-note", children: "Preview your preferences here. An administrator can save them for all devices." }),
        r && /* @__PURE__ */ d.jsx(yt, { variant: "outline", disabled: x, onClick: p, children: "Reset to default layout" }),
        /* @__PURE__ */ d.jsxs("div", { className: "settings-actions", children: [
          /* @__PURE__ */ d.jsx(yt, { variant: "secondary", disabled: x, onClick: () => {
            c(), b(!1);
          }, children: "Close" }),
          r && /* @__PURE__ */ d.jsx(yt, { disabled: x, onClick: () => {
            v(!0), u().then((T) => {
              T && b(!1);
            }).finally(() => v(!1));
          }, children: x ? "Saving…" : m ? "Apply settings" : "Save for all devices" })
        ] })
      ] })
    ] })
  ] });
}
function JT(l) {
  return Yn(l.defaultTagName ?? "div", l, l);
}
const Qy = w.createContext(null);
function $T() {
  const l = w.useContext(Qy);
  if (!l) throw new Error("NavRail items must be rendered inside <NavRail>.");
  return l;
}
function FT({
  expanded: l,
  defaultExpanded: r = !1,
  onExpandedChange: s,
  expandOnHover: u = !1,
  className: c,
  children: p,
  onPointerEnter: g,
  onPointerLeave: m,
  onFocus: y,
  onBlur: b,
  ...x
}) {
  const [v, T] = w.useState(r), A = l ?? v, R = w.useCallback(
    (z) => {
      l === void 0 && T(z), s?.(z);
    },
    [l, s]
  ), M = w.useMemo(() => ({ expanded: A, setExpanded: R }), [A, R]);
  return /* @__PURE__ */ d.jsx(Qy.Provider, { value: M, children: /* @__PURE__ */ d.jsx(
    "nav",
    {
      "data-slot": "nav-rail",
      "data-expanded": A || void 0,
      className: xt(
        "group/nav-rail overflow-hidden rounded-[1.75rem] border border-glass-border bg-surface-1/85 p-2 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)]  transition-none duration-300 ease-out motion-reduce:transition-none",
        A ? "w-56" : "w-[3.875rem]",
        c
      ),
      onPointerEnter: (z) => {
        g?.(z), u && z.pointerType !== "touch" && R(!0);
      },
      onPointerLeave: (z) => {
        m?.(z), u && !z.currentTarget.querySelector(":focus-visible") && R(!1);
      },
      onFocus: (z) => {
        y?.(z), u && z.target.matches(":focus-visible") && R(!0);
      },
      onBlur: (z) => {
        b?.(z), u && !z.currentTarget.contains(z.relatedTarget) && !z.currentTarget.matches(":hover") && R(!1);
      },
      ...x,
      children: /* @__PURE__ */ d.jsx("ul", { className: "flex flex-col gap-1", children: p })
    }
  ) });
}
const WT = "group/nav-item relative flex h-11 w-full items-center gap-2 rounded-full pr-4 text-sm font-medium whitespace-nowrap text-muted-foreground outline-none transition-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50";
function PT({
  icon: l,
  label: r,
  active: s = !1,
  indicator: u,
  render: c,
  className: p,
  ref: g,
  ...m
}) {
  const { expanded: y } = $T(), b = JT({
    defaultTagName: "button",
    render: c,
    ref: g,
    props: Gu(
      {
        type: c ? void 0 : "button",
        "aria-current": s ? "page" : void 0,
        title: y ? void 0 : r,
        className: xt(
          WT,
          y && "hover:bg-foreground/5",
          y && s && "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent",
          !y && s && "text-foreground",
          p
        ),
        children: /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
          /* @__PURE__ */ d.jsxs(
            "span",
            {
              className: xt(
                "relative grid size-11 shrink-0 place-items-center rounded-full transition-none [&_svg]:size-5",
                !y && !s && "group-hover/nav-item:bg-foreground/5",
                !y && s && "bg-primary text-primary-foreground shadow-[0_0_20px_-4px_var(--primary)]"
              ),
              children: [
                l,
                u ? /* @__PURE__ */ d.jsx("span", { className: "absolute top-2 right-2 size-2 rounded-full bg-primary ring-2 ring-surface-1" }) : null
              ]
            }
          ),
          /* @__PURE__ */ d.jsxs(
            "span",
            {
              className: xt(
                "truncate transition-opacity duration-200 motion-reduce:transition-none",
                !y && "pointer-events-none opacity-0"
              ),
              children: [
                r,
                u ? /* @__PURE__ */ d.jsxs("span", { className: "sr-only", children: [
                  ", ",
                  typeof u == "string" ? u : "new activity"
                ] }) : null
              ]
            }
          )
        ] })
      },
      m
    )
  });
  return /* @__PURE__ */ d.jsx("li", { className: "list-none", children: b });
}
function e5({
  controlled: l,
  default: r,
  name: s,
  state: u = "value"
}) {
  const {
    current: c
  } = w.useRef(l !== void 0), [p, g] = w.useState(() => r), m = c && l !== void 0 ? l : p, y = w.useCallback((b) => {
    c || g(b);
  }, []);
  return [m, y];
}
const Zy = /* @__PURE__ */ w.createContext({
  register: () => {
  },
  unregister: () => {
  },
  subscribeMapChange: () => () => {
  },
  nextIndexRef: {
    current: 0
  }
});
function t5() {
  return w.useContext(Zy);
}
function Ky(l) {
  const {
    children: r,
    elementsRef: s,
    labelsRef: u,
    onMapChange: c
  } = l, p = Ue(c), [, g] = w.useState(0), m = ma(a5).current, y = ma(n5).current, b = w.useRef(0), x = w.useRef(!0), v = w.useRef(null), T = w.useRef(null), A = Ue(() => {
    x.current || (x.current = !0, g((U) => U + 1));
  }), R = Ue((U, K) => {
    y.set(U, K), A();
  }), M = Ue((U) => {
    y.delete(U), A();
  }), z = Ue((U) => {
    const K = /* @__PURE__ */ new Map();
    return s.current.length = 0, u && (u.current.length = 0), U.forEach((G) => {
      K.set(G.element, {
        ...G.registration.metadata ?? {},
        index: G.index
      }), s.current[G.index] = G.element, u && (u.current[G.index] = G.registration.label !== void 0 ? G.registration.label : G.registration.textRef?.current?.textContent ?? G.element.textContent);
    }), b.current = s.current.length, K;
  });
  function E(U) {
    if (T.current?.disconnect(), T.current = null, typeof MutationObserver != "function" || U.length < 2)
      return;
    const K = new MutationObserver((X) => {
      if (!r5(X))
        return;
      let W = null;
      for (const P of U)
        if (P.isConnected) {
          if (W && Iy(W, P) > 0) {
            K.disconnect(), A();
            return;
          }
          W = P;
        }
    });
    T.current = K;
    const G = /* @__PURE__ */ new Set();
    for (let X = 1; X < U.length; X += 1) {
      const W = i5(U[X - 1], U[X]);
      W && G.add(W);
    }
    G.forEach((X) => K.observe(X, {
      childList: !0
    }));
  }
  const N = Ue(() => {
    const [U, K] = l5(y), G = z(U), X = v.current, W = !X || X.length !== U.length || U.some((P, V) => {
      const ee = X[V];
      return P.index !== ee.index || P.element !== ee.element || P.registration.index !== ee.registration.index || P.registration.metadata !== ee.registration.metadata;
    });
    E(K), v.current = U, x.current = !1, W && (m.forEach((P) => P(G)), p(G));
  });
  Le(() => (!x.current && v.current && z(v.current), () => {
    s.current = [], u && (u.current = []);
  }), [s, u, z]), Le(() => {
    x.current && N();
  }), Le(() => () => {
    T.current?.disconnect(), x.current = !0;
  }, []);
  const I = Ue((U) => (m.add(U), () => {
    m.delete(U);
  })), O = w.useMemo(() => ({
    register: R,
    unregister: M,
    subscribeMapChange: I,
    nextIndexRef: b
  }), [R, M, I, b]);
  return /* @__PURE__ */ d.jsx(Zy.Provider, {
    value: O,
    children: r
  });
}
function n5() {
  return /* @__PURE__ */ new Map();
}
function a5() {
  return /* @__PURE__ */ new Set();
}
function l5(l) {
  const r = /* @__PURE__ */ new Set(), s = [], u = [];
  l.forEach((p, g) => {
    if (!g.isConnected)
      return;
    const m = p.index, y = {
      index: m ?? -1,
      element: g,
      registration: p
    };
    m === null ? u.push(y) : m >= 0 && (r.add(m), s.push(y));
  });
  let c = 0;
  return u.sort((p, g) => Iy(p.element, g.element)), u.forEach((p) => {
    for (; r.has(c); )
      c += 1;
    p.index = c, s.push(p), c += 1;
  }), r.size > 0 && s.sort((p, g) => p.index - g.index), [s, u.map((p) => p.element)];
}
function i5(l, r) {
  let s = l.parentElement;
  for (; s && !s.contains(r); )
    s = s.parentElement;
  return s;
}
function r5(l) {
  for (const r of l)
    for (let s = 0; s < r.removedNodes.length; s += 1)
      if (r.removedNodes[s].isConnected)
        return !0;
  return !1;
}
function Iy(l, r) {
  return l.nextElementSibling === r ? -1 : r.nextElementSibling === l ? 1 : l.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
const Jy = /* @__PURE__ */ w.createContext(void 0);
function D0() {
  const l = w.useContext(Jy);
  if (l === void 0)
    throw new Error(Cr(64));
  return l;
}
const o5 = "data-activation-direction", ac = {
  tabActivationDirection: (l) => ({
    [o5]: l
  })
}, s5 = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const {
    className: u,
    defaultValue: c = 0,
    onValueChange: p,
    orientation: g = "horizontal",
    render: m,
    value: y,
    style: b,
    ...x
  } = r, v = r.defaultValue !== void 0, T = w.useRef([]), [A, R] = w.useState(() => /* @__PURE__ */ new Map()), [M, z] = e5({
    controlled: y,
    default: c,
    name: "Tabs",
    state: "value"
  }), E = y !== void 0, [N, I] = w.useState(() => /* @__PURE__ */ new Map()), O = w.useRef(void 0), U = w.useCallback((me) => b0(N, me), [N]), [K, G] = w.useState(() => ({
    previousValue: M,
    tabActivationDirection: "none"
  })), {
    previousValue: X,
    tabActivationDirection: W
  } = K;
  let P = W, V = !1;
  X !== M && (P = B2(X, M, g, N), V = X != null && M != null && U(M) == null);
  const ee = V ? X : M, ue = X !== ee || W !== P;
  Le(() => {
    ue && G({
      previousValue: ee,
      tabActivationDirection: P
    });
  }, [ee, ue, P]);
  const oe = Ue((me, te) => {
    const ye = B2(M, me, g, N);
    te.activationDirection = ye, p?.(me, te), !te.isCanceled && z(() => me);
  }), de = Ue((me, te) => {
    p?.(me, pa(te, void 0, void 0, {
      activationDirection: "none"
    }));
  }), J = Ue((me, te) => (R((ye) => {
    const le = new Map(ye);
    return le.set(me, te), le;
  }), () => {
    R((ye) => {
      if (ye.get(me) !== te)
        return ye;
      const le = new Map(ye);
      return le.delete(me), le;
    });
  })), ne = w.useCallback((me) => A.get(me), [A]), re = w.useCallback((me) => {
    for (const te of N.values())
      if (me === te.value)
        return te.id;
  }, [N]), we = w.useMemo(() => ({
    getTabElementBySelectedValue: U,
    getTabIdByPanelValue: re,
    getTabPanelIdByValue: ne,
    onValueChange: oe,
    orientation: g,
    registerMountedTabPanel: J,
    setTabMap: I,
    tabActivationDirection: P,
    value: M
  }), [U, re, ne, oe, g, J, I, P, M]), se = w.useMemo(() => {
    for (const me of N.values())
      if (me.value === M)
        return me;
  }, [N, M]), Ge = w.useMemo(() => {
    for (const me of N.values())
      if (!me.disabled)
        return me.value;
  }, [N]), Je = w.useRef(!v), ut = w.useRef(c), _ = w.useRef(v), Y = w.useRef(!1);
  Le(() => {
    if (E)
      return;
    function me(pe, ct) {
      z(() => pe), G({
        previousValue: pe,
        tabActivationDirection: "none"
      }), de(pe, ct), Je.current = !1;
    }
    if (N.size === 0) {
      Y.current && M !== null && !O.current?.isConnected && me(null, n2);
      return;
    }
    Y.current = !0, O.current = N.keys().next().value;
    const te = se?.disabled, ye = se == null && M !== null;
    if (!te && M === ut.current && (_.current = !1), _.current && te && M === ut.current)
      return;
    const le = Je.current;
    if (te || ye) {
      const pe = Ge ?? null;
      if (M === pe) {
        Je.current = !1;
        return;
      }
      let ct = n2;
      le ? ct = a2 : te && (ct = Pw), me(pe, ct);
      return;
    }
    le && se != null && (de(M, a2), Je.current = !1);
  }, [Ge, E, de, se, z, N, M]);
  const ce = Yn("div", r, {
    state: {
      orientation: g,
      tabActivationDirection: P
    },
    ref: s,
    props: x,
    stateAttributesMapping: ac
  });
  return /* @__PURE__ */ d.jsx(Jy.Provider, {
    value: we,
    children: /* @__PURE__ */ d.jsx(Ky, {
      elementsRef: T,
      children: ce
    })
  });
});
function b0(l, r) {
  for (const [s, u] of l.entries())
    if (r === u.value)
      return s;
  return null;
}
function B2(l, r, s, u) {
  if (l == null || r == null)
    return "none";
  const [c, p, g] = s === "horizontal" ? ["left", "left", "right"] : ["top", "up", "down"], m = b0(u, l), y = b0(u, r);
  if (m == null || y == null)
    return m !== y && (typeof l == "number" || typeof l == "string") && typeof l == typeof r ? r > l ? g : p : "none";
  const b = m.getBoundingClientRect()[c], x = y.getBoundingClientRect()[c];
  return x < b ? p : x > b ? g : "none";
}
const k0 = "data-composite-item-active";
function u5(l = {}) {
  const {
    guess: r,
    label: s,
    metadata: u,
    textRef: c,
    index: p
  } = l, {
    register: g,
    unregister: m,
    subscribeMapChange: y,
    nextIndexRef: b
  } = t5(), x = w.useRef(-1), [v, T] = w.useState(p == null && r ? () => {
    if (x.current === -1) {
      const z = b.current;
      b.current += 1, x.current = z;
    }
    return x.current;
  } : -1), A = p ?? v, R = w.useRef(null), M = w.useCallback((z) => {
    const E = R.current;
    E && m(E), R.current = z, z && g(z, {
      metadata: u ?? null,
      index: p ?? null,
      label: s,
      textRef: c
    });
  }, [p, g, m, u, s, c]);
  return Le(() => {
    if (p == null)
      return y((z) => {
        const E = R.current ? z.get(R.current)?.index : null;
        E != null && T(E);
      });
  }, [p, y]), {
    ref: M,
    index: A
  };
}
function c5(l = {}) {
  const {
    highlightItemOnHover: r,
    highlightedIndex: s,
    onHighlightedIndexChange: u
  } = z0(), {
    ref: c,
    index: p
  } = u5(l), g = s === p, m = w.useRef(null), y = _r(c, m);
  return {
    compositeProps: {
      tabIndex: g ? 0 : -1,
      onFocus() {
        u(p);
      },
      onMouseMove() {
        const x = m.current;
        if (!r || !x)
          return;
        const v = x.hasAttribute("disabled") || x.ariaDisabled === "true";
        !g && !v && x.focus();
      }
    },
    compositeRef: y,
    index: p
  };
}
const $y = /* @__PURE__ */ w.createContext(void 0);
function Fy() {
  const l = w.useContext($y);
  if (l === void 0)
    throw new Error(Cr(65));
  return l;
}
const f5 = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const {
    className: u,
    disabled: c = !1,
    render: p,
    value: g,
    id: m,
    nativeButton: y = !0,
    style: b,
    ...x
  } = r, {
    value: v,
    getTabPanelIdByValue: T,
    onValueChange: A,
    orientation: R,
    tabActivationDirection: M
  } = D0(), {
    activateOnFocus: z,
    registerTabResizeObserverElement: E,
    tabsListElement: N
  } = Fy(), {
    highlightedIndex: I,
    onHighlightedIndexChange: O
  } = z0(), U = Iu(m), K = w.useMemo(() => ({
    disabled: c,
    id: U,
    value: g
  }), [c, U, g]), {
    compositeProps: G,
    compositeRef: X,
    index: W
    // hook is used instead of the CompositeItem component
    // because the index is needed for Tab internals
  } = c5({
    metadata: K
  }), P = g === v, V = w.useRef(!1), ee = w.useRef(null), ue = Ue((Y) => {
    ee.current?.(), ee.current = Y ? E(Y) : null;
  });
  Le(() => {
    if (V.current) {
      V.current = !1;
      return;
    }
    if (!(P && W > -1 && I !== W))
      return;
    const Y = N;
    if (Y != null) {
      const ae = Oa(Dt(Y));
      if (ae && st(Y, ae))
        return;
    }
    c || O(W);
  }, [P, W, I, O, c, N]);
  const {
    getButtonProps: oe,
    buttonRef: de
  } = Xu({
    disabled: c,
    native: y,
    focusableWhenDisabled: !0
  }), J = T(g), ne = w.useRef(!1), re = w.useRef(!1);
  function we(Y) {
    A(g, pa(dy, Y.nativeEvent, void 0, {
      activationDirection: "none"
    }));
  }
  function se(Y) {
    P || c || we(Y);
  }
  function Ge(Y) {
    P || c || z && (!ne.current || // keyboard or touch focus
    re.current) && we(Y);
  }
  function Je(Y) {
    if (P || c)
      return;
    ne.current = !0, re.current = Y.button === 0;
    const ae = Dt(Y.currentTarget);
    function ce() {
      ne.current = !1, re.current = !1, ae.removeEventListener("pointerup", ce), ae.removeEventListener("pointercancel", ce);
    }
    ae.addEventListener("pointerup", ce), ae.addEventListener("pointercancel", ce);
  }
  return Yn("button", r, {
    state: {
      disabled: c,
      active: P,
      orientation: R,
      tabActivationDirection: M
    },
    ref: [s, de, X, ue],
    props: [G, {
      role: "tab",
      "aria-controls": J,
      "aria-selected": P,
      id: U,
      onClick: se,
      onFocus: Ge,
      onPointerDown: Je,
      [k0]: P ? "" : void 0,
      onKeyDownCapture() {
        V.current = !0;
      }
    }, x, oe],
    stateAttributesMapping: ac
  });
}), d5 = "", p5 = () => () => {
}, h5 = () => !0, g5 = () => !1;
function m5() {
  return Pu.useSyncExternalStore(p5, h5, g5);
}
function v5() {
  const [l, r] = w.useState(!1);
  return w.useEffect(() => {
    r(!0);
  }, []), l;
}
const y5 = Qu(18) ? m5 : v5;
function b5() {
  return !y5();
}
const x5 = /* @__PURE__ */ w.createContext(void 0), w5 = {
  disableStyleElements: !1
};
function S5() {
  return w.useContext(x5) ?? w5;
}
function T5(l) {
  const {
    script: r
  } = l, {
    nonce: s
  } = S5();
  return b5() ? /* @__PURE__ */ d.jsx("script", {
    nonce: s,
    dangerouslySetInnerHTML: {
      __html: r
    },
    suppressHydrationWarning: !0
  }) : null;
}
function L2(l) {
  const r = Io(l);
  let s = parseFloat(r.width) || 0, u = parseFloat(r.height) || 0;
  const c = Jt(l), p = c ? l.offsetWidth : s, g = c ? l.offsetHeight : u;
  return (u2(s) !== p || u2(u) !== g) && (s = p, u = g), {
    width: s,
    height: u
  };
}
function E5(l, r) {
  const s = (r ?? Pn(l).getComputedStyle(l)).transform;
  let u = 0, c = 0, p = 1;
  if (s && s !== "none") {
    const g = s.match(/matrix(?:3d)?\(([^)]+)\)/);
    if (g) {
      const m = g[1].split(", ").map(parseFloat);
      m.length === 6 ? (u = m[4], c = m[5], p = Math.sqrt(m[0] * m[0] + m[1] * m[1])) : m.length === 16 && (u = m[12], c = m[13], p = m[0]);
    }
  }
  return {
    x: u,
    y: c,
    scale: p
  };
}
const _5 = "--active-tab-left", z5 = "--active-tab-right", C5 = "--active-tab-top", N5 = "--active-tab-bottom", A5 = "--active-tab-width", O5 = "--active-tab-height";
var q2;
const R5 = {
  ...ac,
  activeTabPosition: () => null,
  activeTabSize: () => null
}, Y2 = 2, j5 = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const {
    className: u,
    render: c,
    renderBeforeHydration: p = !1,
    style: g,
    ...m
  } = r, {
    getTabElementBySelectedValue: y,
    orientation: b,
    tabActivationDirection: x,
    value: v
  } = D0(), {
    tabsListElement: T,
    registerIndicatorUpdateListener: A
  } = Fy(), R = C0();
  w.useEffect(() => A(R), [A, R]);
  let M = 0, z = 0, E = 0, N = 0, I = 0, O = 0, U = !1;
  if (v != null && T != null) {
    const ee = y(v);
    if (ee != null) {
      U = !0;
      const {
        width: ue,
        height: oe
      } = L2(ee), {
        width: de,
        height: J
      } = L2(T), ne = ee.getBoundingClientRect(), re = T.getBoundingClientRect(), we = de > 0 ? re.width / de : 1, se = J > 0 ? re.height / J : 1, Ge = M5(ee, T);
      M = Ge.left, E = Ge.top;
      const Je = (ne.left - re.left) / we + T.scrollLeft - T.clientLeft, ut = (ne.top - re.top) / se + T.scrollTop - T.clientTop, _ = D5(ee);
      Math.abs(Je - _.x - M) <= Y2 && Math.abs(ut - _.y - E) <= Y2 && (M = Je, E = ut), I = ue, O = oe, z = T.scrollWidth - M - I, N = T.scrollHeight - E - O;
    }
  }
  const K = U ? {
    left: M,
    right: z,
    top: E,
    bottom: N
  } : null, G = U ? {
    width: I,
    height: O
  } : null, X = U ? {
    [_5]: `${M}px`,
    [z5]: `${z}px`,
    [C5]: `${E}px`,
    [N5]: `${N}px`,
    [A5]: `${I}px`,
    [O5]: `${O}px`
  } : void 0, W = U && I > 0 && O > 0, V = Yn("span", r, {
    state: {
      orientation: b,
      activeTabPosition: K,
      activeTabSize: G,
      tabActivationDirection: x
    },
    ref: s,
    props: [{
      role: "presentation",
      style: X,
      hidden: !W
      // do not display the indicator before the layout is settled
    }, m, {
      suppressHydrationWarning: !0
    }],
    stateAttributesMapping: R5
  });
  return v == null ? null : /* @__PURE__ */ d.jsxs(w.Fragment, {
    children: [V, p && (q2 || (q2 = /* @__PURE__ */ d.jsx(T5, {
      script: d5
    })))]
  });
});
function M5(l, r) {
  const s = V2(l), u = V2(r);
  let c = s.left - u.left - r.clientLeft, p = s.top - u.top - r.clientTop, g = Wd(l);
  for (; Jt(g) && g !== r && !Ou(g); )
    c -= g.scrollLeft, p -= g.scrollTop, g = Wd(g);
  return {
    left: c,
    top: p
  };
}
function V2(l) {
  let r = 0, s = 0, u = l;
  for (; u != null; ) {
    r += u.offsetLeft, s += u.offsetTop;
    const c = u.offsetParent;
    c != null && (r += c.clientLeft, s += c.clientTop), u = c;
  }
  return {
    left: r,
    top: s
  };
}
function D5(l) {
  const r = Pn(l).getComputedStyle(l), {
    x: s,
    y: u
  } = E5(l, r);
  let c = s, p = u;
  const {
    translate: g
  } = r;
  if (g && g !== "none") {
    const m = g.split(" ");
    c += G2(m[0], l.offsetWidth), p += G2(m[1], l.offsetHeight);
  }
  return {
    x: c,
    y: p
  };
}
function G2(l, r) {
  if (!l)
    return 0;
  const s = parseFloat(l);
  return Number.isFinite(s) ? l.endsWith("%") ? s / 100 * r : s : 0;
}
function k5(l) {
  return l == null || l.hasAttribute("disabled") || l.getAttribute("aria-disabled") === "true";
}
function U5(l) {
  const {
    loopFocus: r = !0,
    orientation: s = "both",
    grid: u,
    onLoop: c,
    direction: p,
    highlightedIndex: g,
    onHighlightedIndexChange: m,
    rootRef: y,
    enableHomeAndEndKeys: b = !1,
    stopEventPropagation: x,
    disabledIndices: v,
    modifierKeys: T = Go
  } = l, [A, R] = w.useState(0), M = u != null, z = w.useRef(null), E = _r(z, y), N = w.useRef([]), I = w.useRef(!1), O = w.useRef(null), U = g ?? A, K = Ue((V, ee = !1) => {
    if (O.current = N.current[V] ?? null, (m ?? R)(V), ee) {
      const ue = N.current[V];
      A2(z.current, ue, p, s);
    }
  }), G = Ue((V) => {
    if (V.size === 0)
      return;
    if (I.current) {
      const de = N.current, J = de.indexOf(O.current);
      if (J === -1) {
        const ne = de[U];
        !ne || Ho(de, U, v) ? K(H5(de, v)) : O.current = ne;
      } else J !== U && K(J);
      return;
    }
    I.current = !0;
    const ee = Array.from(V.keys()), ue = ee.find((de) => de?.hasAttribute(k0)) ?? null, oe = ue ? V.get(ue)?.index ?? -1 : -1;
    if (oe !== -1)
      K(oe);
    else if (Ho(ee, U, v)) {
      const de = Uo(ee, {
        disabledIndices: v
      });
      Hd(ee, de) || K(de);
    }
    A2(z.current, ue, p, s);
  });
  Le(() => {
    if (v == null || g != null || !I.current)
      return;
    const V = N.current;
    if (Ho(V, U, v)) {
      const ee = Uo(V, {
        disabledIndices: v
      });
      Hd(V, ee) || K(ee);
    }
  }, [v, g, U, N, K]);
  const X = Ue((V, ee, ue) => c ? c(V, ee, ue, N) : ue), W = Ue((V) => {
    const ee = V.key === d0 || V.key === p0;
    if (!Ly.has(V.key) || !b && ee || B5(V, T) || !z.current)
      return;
    const oe = p === "rtl", de = oe ? c0 : f0, J = oe ? f0 : c0, ne = s === "vertical" ? u0 : de, re = s === "vertical" ? s0 : J, we = ha(V.nativeEvent);
    if (we != null && N2(we) && !k5(we)) {
      const Y = we.selectionStart, ae = we.selectionEnd, ce = we.value;
      if (Y == null || V.shiftKey || Y !== ae || V.key !== re && Y < ce.length || V.key !== ne && Y > 0)
        return;
    }
    let se = U;
    const Ge = S3(N, v), Je = T3(N, v);
    u != null && (se = u({
      disabledIndices: v,
      elementsRef: N,
      event: V,
      highlightedIndex: U,
      loopFocus: r,
      maxIndex: Je,
      minIndex: Ge,
      onLoop: X,
      orientation: s,
      rtl: oe
    }));
    const ut = s !== "vertical" && V.key === de || s !== "horizontal" && V.key === u0, _ = s !== "vertical" && V.key === J || s !== "horizontal" && V.key === s0;
    b && (V.key === d0 ? se = Ge : V.key === p0 && (se = Je)), se === U && (ut || _) && (r && se === Je && ut ? (se = Ge, c && (se = c(V, U, se, N))) : r && se === Ge && _ ? (se = Je, c && (se = c(V, U, se, N))) : se = Uo(N.current, {
      startingIndex: se,
      decrement: _,
      disabledIndices: v
    })), se !== U && !Hd(N.current, se) && (x && V.stopPropagation(), (M || ee || ut || _) && V.preventDefault(), K(se, !0), queueMicrotask(() => {
      N.current[se]?.focus();
    }));
  });
  return {
    props: {
      ref: E,
      onFocus(V) {
        const ee = z.current, ue = ha(V.nativeEvent);
        !ee || ue == null || !N2(ue) || ue.setSelectionRange(0, ue.value.length);
      },
      onKeyDown: W
    },
    highlightedIndex: U,
    onHighlightedIndexChange: K,
    elementsRef: N,
    onMapChange: G,
    relayKeyboardEvent: W
  };
}
function H5(l, r) {
  let s = -1;
  for (let u = 0; u < l.length; u += 1) {
    const c = l[u];
    if (!(!c || Ho(l, u, r))) {
      if (c.hasAttribute(k0))
        return u;
      s === -1 && (s = u);
    }
  }
  return Math.max(s, 0);
}
function B5(l, r) {
  for (const s of jS)
    if (!r.includes(s) && l.getModifierState(s))
      return !0;
  return !1;
}
const L5 = /* @__PURE__ */ w.createContext(void 0);
function q5() {
  return w.useContext(L5)?.direction ?? "ltr";
}
function Y5(l) {
  const {
    render: r,
    className: s,
    style: u,
    refs: c = Go,
    props: p = Go,
    state: g = bn,
    stateAttributesMapping: m,
    highlightedIndex: y,
    onHighlightedIndexChange: b,
    orientation: x,
    grid: v,
    loopFocus: T,
    onLoop: A,
    enableHomeAndEndKeys: R,
    onMapChange: M,
    stopEventPropagation: z = !0,
    rootRef: E,
    disabledIndices: N,
    modifierKeys: I,
    highlightItemOnHover: O = !1,
    tag: U = "div",
    ...K
  } = l, G = q5(), {
    props: X,
    highlightedIndex: W,
    onHighlightedIndexChange: P,
    elementsRef: V,
    onMapChange: ee,
    relayKeyboardEvent: ue
  } = U5({
    grid: v,
    loopFocus: T,
    onLoop: A,
    orientation: x,
    highlightedIndex: y,
    onHighlightedIndexChange: b,
    rootRef: E,
    stopEventPropagation: z,
    enableHomeAndEndKeys: R,
    direction: G,
    disabledIndices: N,
    modifierKeys: I
  }), oe = Yn(U, l, {
    state: g,
    ref: c,
    props: [X, ...p, K],
    stateAttributesMapping: m
  }), de = w.useMemo(() => ({
    highlightedIndex: W,
    onHighlightedIndexChange: P,
    highlightItemOnHover: O,
    relayKeyboardEvent: ue
  }), [W, P, O, ue]);
  return /* @__PURE__ */ d.jsx(Wv.Provider, {
    value: de,
    children: /* @__PURE__ */ d.jsx(Ky, {
      elementsRef: V,
      onMapChange: (J) => {
        M?.(J), ee(J);
      },
      children: oe
    })
  });
}
const V5 = /* @__PURE__ */ w.forwardRef(function(r, s) {
  const {
    activateOnFocus: u = !1,
    className: c,
    loopFocus: p = !0,
    render: g,
    style: m,
    ...y
  } = r, {
    orientation: b,
    setTabMap: x,
    tabActivationDirection: v
  } = D0(), [T, A] = w.useState(0), [R, M] = w.useState(null), z = w.useRef(/* @__PURE__ */ new Set()), E = w.useRef(/* @__PURE__ */ new Set()), N = w.useRef(null);
  Le(() => {
    if (typeof ResizeObserver > "u")
      return;
    const X = new ResizeObserver(() => {
      z.current.forEach((W) => {
        W();
      });
    });
    return N.current = X, R && X.observe(R), E.current.forEach((W) => {
      X.observe(W);
    }), () => {
      X.disconnect(), N.current = null;
    };
  }, [R]);
  const I = Ue((X) => (z.current.add(X), () => {
    z.current.delete(X);
  })), O = Ue((X) => (E.current.add(X), N.current?.observe(X), () => {
    E.current.delete(X), N.current?.unobserve(X);
  })), U = {
    orientation: b,
    tabActivationDirection: v
  }, K = {
    "aria-orientation": b === "vertical" ? "vertical" : void 0,
    role: "tablist"
  }, G = w.useMemo(() => ({
    activateOnFocus: u,
    registerIndicatorUpdateListener: I,
    registerTabResizeObserverElement: O,
    tabsListElement: R
  }), [u, I, O, R]);
  return /* @__PURE__ */ d.jsx($y.Provider, {
    value: G,
    children: /* @__PURE__ */ d.jsx(Y5, {
      render: g,
      className: c,
      style: m,
      state: U,
      refs: [s, M],
      props: [K, y],
      stateAttributesMapping: ac,
      highlightedIndex: T,
      enableHomeAndEndKeys: !0,
      loopFocus: p,
      orientation: b,
      onHighlightedIndexChange: A,
      onMapChange: x,
      disabledIndices: Go
    })
  });
});
function G5({ className: l, ...r }) {
  return /* @__PURE__ */ d.jsx(
    s5,
    {
      "data-slot": "glass-tabs",
      className: xt("flex flex-col gap-3", l),
      ...r
    }
  );
}
function X5({
  className: l,
  children: r,
  action: s,
  ...u
}) {
  return /* @__PURE__ */ d.jsxs("div", { "data-slot": "glass-tabs-bar", className: "flex items-center gap-1", children: [
    /* @__PURE__ */ d.jsxs(
      V5,
      {
        "data-slot": "glass-tabs-list",
        className: xt(
          "relative isolate flex h-11 min-w-0 flex-1 items-center rounded-full bg-glass/50 p-1",
          l
        ),
        ...u,
        children: [
          r,
          /* @__PURE__ */ d.jsx(
            j5,
            {
              "data-slot": "glass-tabs-indicator",
              className: "absolute top-(--active-tab-top) left-0 -z-10 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) rounded-full border border-glass-border bg-glass shadow-[inset_0_1px_0_0_var(--glass-border),0_6px_16px_-8px_rgb(0_0_0/0.45)]  transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none"
            }
          )
        ]
      }
    ),
    s
  ] });
}
function Q5({ className: l, ...r }) {
  return /* @__PURE__ */ d.jsx(
    f5,
    {
      "data-slot": "glass-tabs-trigger",
      className: xt(
        "inline-flex h-full min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full px-3 text-[15px] font-medium whitespace-nowrap text-muted-foreground outline-none transition-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 data-active:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-active:[&_svg]:text-primary",
        l
      ),
      ...r
    }
  );
}
const Z5 = ny(
  "group/panel relative flex flex-col gap-4 text-card-foreground",
  {
    variants: {
      variant: {
        // Bottom analytics cards: deepest surface.
        default: "rounded-3xl border border-border bg-surface-1 p-5",
        // Right-column panels that hold tiles.
        raised: "rounded-3xl border border-border bg-surface-2 p-5",
        // Floating over a photo/map: translucent with a lit top edge.
        glass: "rounded-3xl border border-glass-border bg-glass p-5 shadow-[inset_0_1px_0_var(--glass-border),0_24px_48px_-24px_rgb(0_0_0/0.6)] "
      },
      size: {
        default: "",
        sm: "gap-3 rounded-2xl p-4"
      }
    },
    defaultVariants: { variant: "default", size: "default" }
  }
);
function Wy({
  className: l,
  variant: r,
  size: s,
  ...u
}) {
  return /* @__PURE__ */ d.jsx(
    "section",
    {
      "data-slot": "panel",
      className: xt(Z5({ variant: r, size: s }), l),
      ...u
    }
  );
}
function Id({ children: l }) {
  return /* @__PURE__ */ d.jsxs("main", { className: "loading-screen", children: [
    /* @__PURE__ */ d.jsx(w0, { className: "size-10 text-primary" }),
    /* @__PURE__ */ d.jsx(Wy, { children: l })
  ] });
}
function K5() {
  const l = w4(), [r, s] = w.useState(), [u, c] = w.useState(), [p, g] = w.useState(""), [m, y] = w.useState(0), [b, x] = w.useState("home"), [v, T] = w.useState(!1), [A, R] = w.useState(!1), M = w.useRef(void 0), z = w.useRef(void 0), E = w.useRef(!1), N = w.useRef(!1), I = w.useRef(void 0);
  w.useEffect(() => {
    if (!l) return;
    let V = !0, ee, ue = 0;
    const oe = async () => {
      const de = ++ue;
      try {
        const [J, ne] = await Promise.all([Ad.load(), z4()]);
        if (!V || de !== ue) return;
        const re = J ?? Zm(Rt.getHass().states, ne);
        if (E.current) {
          N.current = !0;
          return;
        }
        z.current = re, c(ne), s(re), g("");
      } catch (J) {
        V && de === ue && g(J instanceof Error ? J.message : "Could not load dashboard");
      }
    };
    return I.current = oe, Ad.subscribe(() => {
      oe();
    }).then((de) => {
      V ? ee = de : de();
    }).catch(() => {
      V && Pa("Live layout updates are unavailable. Reload to see changes from other devices.");
    }), oe(), () => {
      V = !1, ee?.();
    };
  }, [l, m]), w.useEffect(() => {
    r && (document.documentElement.dataset.palette = r.palette, document.documentElement.dataset.lite = String(Qv(r.lite)));
  }, [r]);
  const O = w.useMemo(() => l ? Object.keys(Rt.getHass().states).filter((V) => V.startsWith("person.")) : [], [l]);
  if (!l) return /* @__PURE__ */ d.jsx(Id, { children: /* @__PURE__ */ d.jsx("p", { children: "Connecting to Home Assistant…" }) });
  if (p && !r) return /* @__PURE__ */ d.jsxs(Id, { children: [
    /* @__PURE__ */ d.jsx("p", { role: "alert", children: p }),
    /* @__PURE__ */ d.jsx(yt, { onClick: () => y((V) => V + 1), children: "Try again" })
  ] });
  if (!r) return /* @__PURE__ */ d.jsx(Id, { children: /* @__PURE__ */ d.jsx("p", { children: "Opening your home…" }) });
  const U = r.views.find((V) => V.id === b) ?? r.views[0], K = Rt.getHass().user.is_admin, G = () => {
    T(!1), E.current = !1, z.current && s(z.current), N.current && (N.current = !1, I.current?.());
  }, X = (V) => {
    E.current = !0, s((ee) => ee && O4(ee, V));
  }, W = async () => {
    try {
      return await Ad.save(r), z.current = r, E.current = !1, N.current = !1, T(!1), I.current?.(), !0;
    } catch {
      return Pa("Could not save your dashboard. Try again."), !1;
    }
  }, P = /* @__PURE__ */ d.jsxs("div", { className: "header-actions", inert: A, children: [
    K && !v && /* @__PURE__ */ d.jsx(yt, { variant: "secondary", size: "icon", "aria-label": "Edit dashboard", onClick: () => {
      E.current = !0, T(!0);
    }, children: /* @__PURE__ */ d.jsx(_v, { className: "size-5" }) }),
    /* @__PURE__ */ d.jsx(IT, { layout: r, admin: K, editing: v, onBegin: () => {
      M.current = r, E.current = !0;
    }, onPreview: (V) => X({ type: "reset", layout: V }), onCancel: () => {
      v && M.current ? s(M.current) : G();
    }, onReset: () => {
      u && X({ type: "reset", layout: Zm(Rt.getHass().states, u) });
    }, onSave: v ? async () => !0 : W })
  ] });
  return /* @__PURE__ */ d.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ d.jsxs("aside", { className: "desktop-navigation", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "brand", children: [
        /* @__PURE__ */ d.jsx(w0, {}),
        /* @__PURE__ */ d.jsx("span", { children: "Pinea" })
      ] }),
      /* @__PURE__ */ d.jsx(FT, { "aria-label": "Rooms", expanded: !0, children: r.views.map((V) => /* @__PURE__ */ d.jsx(PT, { label: V.title, title: V.title, "aria-label": V.title, icon: /* @__PURE__ */ d.jsx(Vo, { name: V.icon }), active: V.id === U?.id, onClick: () => x(V.id) }, V.id)) })
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "main-column", children: [
      /* @__PURE__ */ d.jsx(KT, { people: O, settings: P }),
      v && /* @__PURE__ */ d.jsxs("div", { className: "edit-bar", children: [
        /* @__PURE__ */ d.jsx("span", { children: "Editing dashboard" }),
        /* @__PURE__ */ d.jsxs("div", { children: [
          /* @__PURE__ */ d.jsx(yt, { variant: "secondary", disabled: A, onClick: G, children: "Cancel" }),
          /* @__PURE__ */ d.jsx(yt, { disabled: A, onClick: () => {
            R(!0), W().finally(() => R(!1));
          }, children: A ? "Saving…" : "Save" })
        ] })
      ] }),
      /* @__PURE__ */ d.jsxs("main", { inert: A, id: "view-content", "aria-label": U?.title ?? "Dashboard", children: [
        /* @__PURE__ */ d.jsx("div", { className: "view-heading", children: /* @__PURE__ */ d.jsx("h1", { children: U?.title ?? "Home" }) }),
        v && U && /* @__PURE__ */ d.jsx(XT, { view: U, views: r.views, dispatch: X, select: x }),
        p && /* @__PURE__ */ d.jsx("p", { role: "alert", children: p }),
        U?.sections.map((V) => u && /* @__PURE__ */ d.jsx(GT, { section: V, view: U.id, editing: v, registries: u, dispatch: X }, V.id)),
        !U?.sections.some((V) => V.widgets.length) && /* @__PURE__ */ d.jsx(Wy, { children: /* @__PURE__ */ d.jsx("p", { children: "No controls in this room yet." }) })
      ] })
    ] }),
    /* @__PURE__ */ d.jsx("nav", { className: "mobile-navigation", "aria-label": "Rooms", children: /* @__PURE__ */ d.jsx(G5, { value: U?.id, onValueChange: (V) => x(String(V)), children: /* @__PURE__ */ d.jsx(X5, { children: r.views.map((V) => /* @__PURE__ */ d.jsxs(Q5, { value: V.id, "aria-controls": "view-content", children: [
      /* @__PURE__ */ d.jsx(Vo, { name: V.icon }),
      /* @__PURE__ */ d.jsx("span", { children: V.title })
    ] }, V.id)) }) }) }),
    /* @__PURE__ */ d.jsx(uT, {})
  ] });
}
const I5 = `@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial}}}@layer theme{:root,:host{--font-sans:ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;--spacing:.25rem;--container-sm:24rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--font-weight-light:300;--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--tracking-tight:-.025em;--leading-tight:1.25;--radius-2xl:calc(var(--radius) * 1.8);--radius-3xl:calc(var(--radius) * 2.2);--ease-out:cubic-bezier(0, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;--default-mono-font-family:ui-monospace, monospace}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}body{min-width:320px;margin:0}pinea-dashboard-panel{min-height:100dvh;display:block}button,summary,select{touch-action:manipulation}button{min-width:44px;min-height:44px}:focus-visible{outline:2px solid var(--ring);outline-offset:4px}::selection{background:var(--primary);color:var(--primary-foreground)}*{scrollbar-color:var(--surface-3) var(--background);scrollbar-width:thin;border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"cv11","ss01"}button:not(:disabled),[role=button]:not(:disabled){cursor:pointer}html{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.collapse{visibility:collapse}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:0}.top-\\(--active-tab-top\\){top:var(--active-tab-top)}.top-2{top:calc(var(--spacing) * 2)}.top-5{top:calc(var(--spacing) * 5)}.right-2{right:calc(var(--spacing) * 2)}.right-5{right:calc(var(--spacing) * 5)}.left-0{left:0}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-50{z-index:50}.col-span-3{grid-column:span 3/span 3}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.mt-1{margin-top:var(--spacing)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-6{margin-top:calc(var(--spacing) * 6)}.mt-auto{margin-top:auto}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-2\\.5{width:calc(var(--spacing) * 2.5);height:calc(var(--spacing) * 2.5)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-8{width:calc(var(--spacing) * 8);height:calc(var(--spacing) * 8)}.size-9{width:calc(var(--spacing) * 9);height:calc(var(--spacing) * 9)}.size-10{width:calc(var(--spacing) * 10);height:calc(var(--spacing) * 10)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.size-full{width:100%;height:100%}.h-\\(--active-tab-height\\){height:var(--active-tab-height)}.h-2{height:calc(var(--spacing) * 2)}.h-7{height:calc(var(--spacing) * 7)}.h-8{height:calc(var(--spacing) * 8)}.h-9{height:calc(var(--spacing) * 9)}.h-11{height:calc(var(--spacing) * 11)}.h-14{height:calc(var(--spacing) * 14)}.h-20{height:calc(var(--spacing) * 20)}.h-full{height:100%}.w-\\(--active-tab-width\\){width:var(--active-tab-width)}.w-56{width:calc(var(--spacing) * 56)}.w-\\[3\\.875rem\\]{width:3.875rem}.w-full{width:100%}.min-w-0{min-width:0}.flex-1{flex:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.translate-x-\\(--active-tab-left\\){--tw-translate-x:var(--active-tab-left);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.list-none{list-style-type:none}.grid-cols-\\[auto_minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:auto minmax(0,1fr) auto}.grid-cols-subgrid{grid-template-columns:subgrid}.flex-col{flex-direction:column}.place-items-center{place-items:center}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-x-4{column-gap:calc(var(--spacing) * 4)}.gap-y-3{row-gap:calc(var(--spacing) * 3)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.rounded-2xl{border-radius:calc(var(--radius) * 1.8)}.rounded-3xl{border-radius:calc(var(--radius) * 2.2)}.rounded-\\[0\\.625rem\\]{border-radius:.625rem}.rounded-\\[1\\.75rem\\]{border-radius:1.75rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius)}.rounded-xl{border-radius:calc(var(--radius) * 1.4)}.border{border-style:var(--tw-border-style);border-width:1px}.border-border{border-color:var(--border)}.border-glass-border{border-color:var(--glass-border)}.border-transparent{border-color:#0000}.bg-background\\/60{background-color:var(--background)}@supports (color:color-mix(in lab,red,red)){.bg-background\\/60{background-color:color-mix(in oklab,var(--background) 60%,transparent)}}.bg-destructive\\/15{background-color:var(--destructive)}@supports (color:color-mix(in lab,red,red)){.bg-destructive\\/15{background-color:color-mix(in oklab,var(--destructive) 15%,transparent)}}.bg-foreground{background-color:var(--foreground)}.bg-glass,.bg-glass\\/50{background-color:var(--glass)}@supports (color:color-mix(in lab,red,red)){.bg-glass\\/50{background-color:color-mix(in oklab,var(--glass) 50%,transparent)}}.bg-popover{background-color:var(--popover)}.bg-primary{background-color:var(--primary)}.bg-sidebar-accent{background-color:var(--sidebar-accent)}.bg-surface-1,.bg-surface-1\\/85{background-color:var(--surface-1)}@supports (color:color-mix(in lab,red,red)){.bg-surface-1\\/85{background-color:color-mix(in oklab,var(--surface-1) 85%,transparent)}}.bg-surface-2{background-color:var(--surface-2)}.bg-surface-3{background-color:var(--surface-3)}.bg-track{background-color:var(--track)}.bg-transparent{background-color:#0000}.bg-linear-to-r{--tw-gradient-position:to right}@supports (background-image:linear-gradient(in lab,red,red)){.bg-linear-to-r{--tw-gradient-position:to right in oklab}}.bg-linear-to-r{background-image:linear-gradient(var(--tw-gradient-stops))}.bg-\\[radial-gradient\\(circle\\,var\\(--muted-foreground\\)_1px\\,transparent_1\\.5px\\)\\]{background-image:radial-gradient(circle,var(--muted-foreground) 1px,transparent 1.5px)}.from-chart-4\\/70{--tw-gradient-from:var(--chart-4)}@supports (color:color-mix(in lab,red,red)){.from-chart-4\\/70{--tw-gradient-from:color-mix(in oklab, var(--chart-4) 70%, transparent)}}.from-chart-4\\/70{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-primary-deep{--tw-gradient-from:var(--primary-deep);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-chart-3\\/70{--tw-gradient-to:var(--chart-3)}@supports (color:color-mix(in lab,red,red)){.to-chart-3\\/70{--tw-gradient-to:color-mix(in oklab, var(--chart-3) 70%, transparent)}}.to-chart-3\\/70{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-primary{--tw-gradient-to:var(--primary);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.bg-size-\\[16px_16px\\]{background-size:16px 16px}.bg-clip-padding{background-clip:padding-box}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-6{padding-inline:calc(var(--spacing) * 6)}.pt-0{padding-top:0}.pr-4{padding-right:calc(var(--spacing) * 4)}.pr-16{padding-right:calc(var(--spacing) * 16)}.pb-0{padding-bottom:0}.text-right{text-align:right}.font-heading{font-family:var(--font-sans)}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[0\\.8rem\\]{font-size:.8rem}.text-\\[0\\.95rem\\]{font-size:.95rem}.text-\\[15px\\]{font-size:15px}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-light{--tw-font-weight:var(--font-weight-light);font-weight:var(--font-weight-light)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-\\[0\\.16em\\]{--tw-tracking:.16em;letter-spacing:.16em}.tracking-tight{--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight)}.whitespace-nowrap{white-space:nowrap}.text-background{color:var(--background)}.text-card-foreground{color:var(--card-foreground)}.text-destructive{color:var(--destructive)}.text-foreground,.text-foreground\\/80{color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){.text-foreground\\/80{color:color-mix(in oklab,var(--foreground) 80%,transparent)}}.text-muted-foreground{color:var(--muted-foreground)}.text-popover-foreground{color:var(--popover-foreground)}.text-primary{color:var(--primary)}.text-primary-foreground{color:var(--primary-foreground)}.text-sidebar-accent-foreground{color:var(--sidebar-accent-foreground)}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.underline-offset-4{text-underline-offset:4px}.accent-auto{accent-color:auto}.accent-foreground{accent-color:var(--foreground)}.opacity-0{opacity:0}.opacity-35{opacity:.35}.shadow-\\[0_0_20px_-4px_var\\(--primary\\)\\]{--tw-shadow:0 0 20px -4px var(--tw-shadow-color,var(--primary));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_16px_40px_-12px_rgb\\(0_0_0\\/0\\.2\\)\\]{--tw-shadow:0 16px 40px -12px var(--tw-shadow-color,#0003);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_24px_48px_-24px_rgb\\(0_0_0\\/0\\.6\\)\\]{--tw-shadow:0 24px 48px -24px var(--tw-shadow-color,#0009);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_0_var\\(--glass-border\\)\\,0_6px_16px_-8px_rgb\\(0_0_0\\/0\\.45\\)\\]{--tw-shadow:inset 0 1px 0 0 var(--tw-shadow-color,var(--glass-border)), 0 6px 16px -8px var(--tw-shadow-color,#00000073);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_oklch\\,var\\(--primary-soft\\)_60\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--primary-soft))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_oklch\\,var\\(--primary-soft\\)_60\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in oklch,var(--primary-soft) 60%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_oklch\\,var\\(--primary-soft\\)_60\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_var\\(--glass-border\\)\\,0_24px_48px_-24px_rgb\\(0_0_0\\/0\\.6\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--glass-border)), 0 24px 48px -24px var(--tw-shadow-color,#0009);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_var\\(--glass-border\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--glass-border));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-4{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-primary\\/25{--tw-ring-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ring-primary\\/25{--tw-ring-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.ring-surface-1{--tw-ring-color:var(--surface-1)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition-\\[transform\\,opacity\\]{transition-property:transform,opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-none{transition-property:none}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-\\[cubic-bezier\\(0\\.32\\,0\\.72\\,0\\,1\\)\\]{--tw-ease:cubic-bezier(.32,.72,0,1);transition-timing-function:cubic-bezier(.32,.72,0,1)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}@media(hover:hover){:is(:where(.group\\/nav-item):hover .group-hover\\/nav-item\\:bg-foreground\\/5){background-color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/nav-item):hover .group-hover\\/nav-item\\:bg-foreground\\/5){background-color:color-mix(in oklab,var(--foreground) 5%,transparent)}}.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--foreground\\)\\,var\\(--background\\)_12\\%\\)\\]:hover{background-color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--foreground\\)\\,var\\(--background\\)_12\\%\\)\\]:hover{background-color:color-mix(in oklch,var(--foreground),var(--background) 12%)}}.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--glass\\)\\,var\\(--foreground\\)_10\\%\\)\\]:hover{background-color:var(--glass)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--glass\\)\\,var\\(--foreground\\)_10\\%\\)\\]:hover{background-color:color-mix(in oklch,var(--glass),var(--foreground) 10%)}}.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--primary\\)\\,var\\(--foreground\\)_12\\%\\)\\]:hover{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--primary\\)\\,var\\(--foreground\\)_12\\%\\)\\]:hover{background-color:color-mix(in oklch,var(--primary),var(--foreground) 12%)}}.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--surface-3\\)\\,var\\(--foreground\\)_8\\%\\)\\]:hover{background-color:var(--surface-3)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--surface-3\\)\\,var\\(--foreground\\)_8\\%\\)\\]:hover{background-color:color-mix(in oklch,var(--surface-3),var(--foreground) 8%)}}.hover\\:bg-destructive\\/25:hover{background-color:var(--destructive)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-destructive\\/25:hover{background-color:color-mix(in oklab,var(--destructive) 25%,transparent)}}.hover\\:bg-foreground\\/5:hover{background-color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-foreground\\/5:hover{background-color:color-mix(in oklab,var(--foreground) 5%,transparent)}}.hover\\:bg-sidebar-accent:hover{background-color:var(--sidebar-accent)}.hover\\:bg-surface-3:hover{background-color:var(--surface-3)}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:underline:hover{text-decoration-line:underline}}.focus-visible\\:ring-3:focus-visible{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-destructive\\/30:focus-visible{--tw-ring-color:var(--destructive)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:ring-destructive\\/30:focus-visible{--tw-ring-color:color-mix(in oklab, var(--destructive) 30%, transparent)}}.focus-visible\\:ring-ring\\/40:focus-visible{--tw-ring-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:ring-ring\\/40:focus-visible{--tw-ring-color:color-mix(in oklab, var(--ring) 40%, transparent)}}.focus-visible\\:ring-ring\\/50:focus-visible{--tw-ring-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:ring-ring\\/50:focus-visible{--tw-ring-color:color-mix(in oklab, var(--ring) 50%, transparent)}}.active\\:not-aria-\\[haspopup\\]\\:scale-\\[0\\.98\\]:active:not([aria-haspopup]){scale:.98}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.has-data-\\[icon\\=inline-end\\]\\:pr-2:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 2)}.has-data-\\[icon\\=inline-end\\]\\:pr-2\\.5:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 2.5)}.has-data-\\[icon\\=inline-end\\]\\:pr-3:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 3)}.has-data-\\[icon\\=inline-end\\]\\:pr-5:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 5)}.has-data-\\[icon\\=inline-start\\]\\:pl-2:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 2)}.has-data-\\[icon\\=inline-start\\]\\:pl-2\\.5:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 2.5)}.has-data-\\[icon\\=inline-start\\]\\:pl-3:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 3)}.has-data-\\[icon\\=inline-start\\]\\:pl-5:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 5)}.aria-expanded\\:bg-\\[color-mix\\(in_oklch\\,var\\(--surface-3\\)\\,var\\(--foreground\\)_8\\%\\)\\][aria-expanded=true]{background-color:var(--surface-3)}@supports (color:color-mix(in lab,red,red)){.aria-expanded\\:bg-\\[color-mix\\(in_oklch\\,var\\(--surface-3\\)\\,var\\(--foreground\\)_8\\%\\)\\][aria-expanded=true]{background-color:color-mix(in oklch,var(--surface-3),var(--foreground) 8%)}}.aria-expanded\\:bg-surface-3[aria-expanded=true]{background-color:var(--surface-3)}.aria-invalid\\:border-destructive[aria-invalid=true]{border-color:var(--destructive)}.aria-invalid\\:ring-3[aria-invalid=true]{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.aria-invalid\\:ring-destructive\\/25[aria-invalid=true]{--tw-ring-color:var(--destructive)}@supports (color:color-mix(in lab,red,red)){.aria-invalid\\:ring-destructive\\/25[aria-invalid=true]{--tw-ring-color:color-mix(in oklab, var(--destructive) 25%, transparent)}}.data-active\\:text-foreground[data-active]{color:var(--foreground)}.data-ending-style\\:opacity-0[data-ending-style],.data-starting-style\\:opacity-0[data-starting-style]{opacity:0}.data-\\[side\\=bottom\\]\\:inset-x-2[data-side=bottom]{inset-inline:calc(var(--spacing) * 2)}.data-\\[side\\=bottom\\]\\:bottom-2[data-side=bottom]{bottom:calc(var(--spacing) * 2)}.data-\\[side\\=bottom\\]\\:h-auto[data-side=bottom]{height:auto}.data-\\[side\\=bottom\\]\\:data-ending-style\\:translate-y-\\[2\\.5rem\\][data-side=bottom][data-ending-style],.data-\\[side\\=bottom\\]\\:data-starting-style\\:translate-y-\\[2\\.5rem\\][data-side=bottom][data-starting-style]{--tw-translate-y:2.5rem;translate:var(--tw-translate-x) var(--tw-translate-y)}.data-\\[side\\=left\\]\\:inset-y-2[data-side=left]{inset-block:calc(var(--spacing) * 2)}.data-\\[side\\=left\\]\\:left-2[data-side=left]{left:calc(var(--spacing) * 2)}.data-\\[side\\=left\\]\\:w-3\\/4[data-side=left]{width:75%}.data-\\[side\\=left\\]\\:data-ending-style\\:translate-x-\\[-2\\.5rem\\][data-side=left][data-ending-style],.data-\\[side\\=left\\]\\:data-starting-style\\:translate-x-\\[-2\\.5rem\\][data-side=left][data-starting-style]{--tw-translate-x:-2.5rem;translate:var(--tw-translate-x) var(--tw-translate-y)}.data-\\[side\\=right\\]\\:inset-y-2[data-side=right]{inset-block:calc(var(--spacing) * 2)}.data-\\[side\\=right\\]\\:right-2[data-side=right]{right:calc(var(--spacing) * 2)}.data-\\[side\\=right\\]\\:w-3\\/4[data-side=right]{width:75%}.data-\\[side\\=right\\]\\:data-ending-style\\:translate-x-\\[2\\.5rem\\][data-side=right][data-ending-style],.data-\\[side\\=right\\]\\:data-starting-style\\:translate-x-\\[2\\.5rem\\][data-side=right][data-starting-style]{--tw-translate-x:2.5rem;translate:var(--tw-translate-x) var(--tw-translate-y)}.data-\\[side\\=top\\]\\:inset-x-2[data-side=top]{inset-inline:calc(var(--spacing) * 2)}.data-\\[side\\=top\\]\\:top-2[data-side=top]{top:calc(var(--spacing) * 2)}.data-\\[side\\=top\\]\\:h-auto[data-side=top]{height:auto}.data-\\[side\\=top\\]\\:data-ending-style\\:translate-y-\\[-2\\.5rem\\][data-side=top][data-ending-style],.data-\\[side\\=top\\]\\:data-starting-style\\:translate-y-\\[-2\\.5rem\\][data-side=top][data-starting-style]{--tw-translate-y:-2.5rem;translate:var(--tw-translate-x) var(--tw-translate-y)}@media(prefers-reduced-motion:reduce){.motion-reduce\\:transition-none{transition-property:none}}@media(min-width:40rem){.data-\\[side\\=left\\]\\:sm\\:max-w-sm[data-side=left],.data-\\[side\\=right\\]\\:sm\\:max-w-sm[data-side=right]{max-width:var(--container-sm)}}.dark\\:shadow-\\[0_24px_64px_-16px_rgb\\(0_0_0\\/0\\.7\\)\\]:where([data-palette]:not([data-palette=sand]),[data-palette]:not([data-palette=sand]) *,:root:not([data-palette]),:root:not([data-palette]) *){--tw-shadow:0 24px 64px -16px var(--tw-shadow-color,#000000b3);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.\\[\\&_svg\\]\\:pointer-events-none svg{pointer-events:none}.\\[\\&_svg\\]\\:size-5 svg{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}.data-active\\:\\[\\&_svg\\]\\:text-primary[data-active] svg{color:var(--primary)}.\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-3 svg:not([class*=size-]){width:calc(var(--spacing) * 3);height:calc(var(--spacing) * 3)}.\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-3\\.5 svg:not([class*=size-]){width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-4 svg:not([class*=size-]){width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}}:root,[data-palette=frost]{color-scheme:dark;--radius:1rem;--background:#0e171f;--foreground:#eaf1f5;--card:#16212a;--card-foreground:#eaf1f5;--popover:#1f2b34;--popover-foreground:#eaf1f5;--primary:#9de0fb;--primary-foreground:#0f2a3a;--secondary:#2b3741;--secondary-foreground:#eaf1f5;--muted:#1f2b34;--muted-foreground:#8c99a3;--accent:#2b3741;--accent-foreground:#eaf1f5;--destructive:#f2867a;--border:#ffffff14;--input:#ffffff1f;--ring:#9de0fb;--chart-1:#9de0fb;--chart-2:#5fafdf;--chart-3:#d7dee3;--chart-4:#6e7a84;--chart-5:#2b3741;--sidebar:#111b24;--sidebar-foreground:#eaf1f5;--sidebar-primary:#9de0fb;--sidebar-primary-foreground:#0f2a3a;--sidebar-accent:#4c5760;--sidebar-accent-foreground:#eaf1f5;--sidebar-border:#ffffff14;--sidebar-ring:#9de0fb;--surface-1:#16212a;--surface-2:#27343c;--surface-3:#333e47;--track:#2b3741;--glass:#ffffff12;--glass-border:#ffffff2e;--primary-deep:#5fafdf;--primary-soft:#d4eefc;--warning:#f5c76b;--poster:#617482;--poster-foreground:#f2f6f8}[data-palette=fairway]{color-scheme:dark;--radius:1rem;--background:#0c1a0d;--foreground:#eef5e6;--card:#142416;--card-foreground:#eef5e6;--popover:#1e3020;--popover-foreground:#eef5e6;--primary:#c7ed48;--primary-foreground:#16240a;--secondary:#26392a;--secondary-foreground:#eef5e6;--muted:#1e3020;--muted-foreground:#93a68f;--accent:#26392a;--accent-foreground:#eef5e6;--destructive:#f2867a;--border:#ffffff14;--input:#ffffff1f;--ring:#c7ed48;--chart-1:#c7ed48;--chart-2:#7fb83a;--chart-3:#dce6d4;--chart-4:#6e8069;--chart-5:#26392a;--sidebar:#0f1f10;--sidebar-foreground:#eef5e6;--sidebar-primary:#c7ed48;--sidebar-primary-foreground:#16240a;--sidebar-accent:#3a4a3a;--sidebar-accent-foreground:#eef5e6;--sidebar-border:#ffffff14;--sidebar-ring:#c7ed48;--surface-1:#142416;--surface-2:#1e3020;--surface-3:#26392a;--track:#26392a;--glass:#ffffff10;--glass-border:#ffffff2a;--primary-deep:#7fb83a;--primary-soft:#e3f6a6;--warning:#f5c76b;--poster:#6f816b;--poster-foreground:#f1f5ee}[data-palette=canopy]{color-scheme:dark;--radius:1rem;--background:#0a120b;--foreground:#eef3ea;--card:#121c13;--card-foreground:#eef3ea;--popover:#1b281c;--popover-foreground:#eef3ea;--primary:#c9ef4a;--primary-foreground:#16240a;--secondary:#233224;--secondary-foreground:#eef3ea;--muted:#1b281c;--muted-foreground:#90a08c;--accent:#233224;--accent-foreground:#eef3ea;--destructive:#f2867a;--border:#ffffff14;--input:#ffffff1f;--ring:#c9ef4a;--chart-1:#c9ef4a;--chart-2:#4fae5e;--chart-3:#dce4d8;--chart-4:#6c7c69;--chart-5:#233224;--sidebar:#0d170e;--sidebar-foreground:#eef3ea;--sidebar-primary:#c9ef4a;--sidebar-primary-foreground:#16240a;--sidebar-accent:#3a463a;--sidebar-accent-foreground:#eef3ea;--sidebar-border:#ffffff14;--sidebar-ring:#c9ef4a;--surface-1:#121c13;--surface-2:#1b281c;--surface-3:#233224;--track:#233224;--glass:#ffffff10;--glass-border:#ffffff2a;--primary-deep:#4fae5e;--primary-soft:#e4f7a9;--warning:#f5c76b;--poster:#98a792;--poster-foreground:#162012}[data-palette=ember]{color-scheme:dark;--radius:1rem;--background:#17120d;--foreground:#f6ebdd;--card:#221a12;--card-foreground:#f6ebdd;--popover:#2e2419;--popover-foreground:#f6ebdd;--primary:#f2b25c;--primary-foreground:#2a1806;--secondary:#3a2e21;--secondary-foreground:#f6ebdd;--muted:#2e2419;--muted-foreground:#b09b83;--accent:#3a2e21;--accent-foreground:#f6ebdd;--destructive:#f2867a;--border:#ffffff14;--input:#ffffff1f;--ring:#f2b25c;--chart-1:#f2b25c;--chart-2:#d9823b;--chart-3:#ead9c2;--chart-4:#8a7660;--chart-5:#3a2e21;--sidebar:#1b150f;--sidebar-foreground:#f6ebdd;--sidebar-primary:#f2b25c;--sidebar-primary-foreground:#2a1806;--sidebar-accent:#4a3c2c;--sidebar-accent-foreground:#f6ebdd;--sidebar-border:#ffffff14;--sidebar-ring:#f2b25c;--surface-1:#221a12;--surface-2:#2e2419;--surface-3:#3a2e21;--track:#3a2e21;--glass:#ffffff10;--glass-border:#ffffff2a;--primary-deep:#d9823b;--primary-soft:#fbe1b8;--warning:#f5c76b;--poster:#d9c7ae;--poster-foreground:#2a2016}[data-palette=sand]{color-scheme:light;--radius:1rem;--background:#f4ece0;--foreground:#2a2016;--card:#fbf6ef;--card-foreground:#2a2016;--popover:#fffdf9;--popover-foreground:#2a2016;--primary:#e9a24a;--primary-foreground:#2a1806;--secondary:#eadfcf;--secondary-foreground:#2a2016;--muted:#eadfcf;--muted-foreground:#6f604e;--accent:#e4d6c2;--accent-foreground:#2a2016;--destructive:#c4493b;--border:#2a20161a;--input:#2a201629;--ring:#e9a24a;--chart-1:#e9a24a;--chart-2:#b8692a;--chart-3:#2a2016;--chart-4:#a8957f;--chart-5:#e4d6c2;--sidebar:#efe5d6;--sidebar-foreground:#2a2016;--sidebar-primary:#e9a24a;--sidebar-primary-foreground:#2a1806;--sidebar-accent:#e0d1bb;--sidebar-accent-foreground:#2a2016;--sidebar-border:#2a20161a;--sidebar-ring:#e9a24a;--surface-1:#fbf6ef;--surface-2:#f1e7d9;--surface-3:#e7dac8;--track:#e4d6c2;--glass:#ffffffb3;--glass-border:#ffffffe6;--primary-deep:#b8692a;--primary-soft:#fbe1b8;--warning:#b8692a;--poster:#d9c7ae;--poster-foreground:#2a2016}.app-shell{max-width:1700px;margin:auto}.main-column{min-width:0;padding:28px 20px 116px}.app-header{border-bottom:1px solid var(--border);padding-bottom:24px}.header-top,.header-summary,.weather-summary,.presence-list,.view-heading,.tile-top{justify-content:space-between;align-items:center;gap:16px;display:flex}.clock{flex-direction:column;gap:3px;display:flex}.clock time{font-variant-numeric:tabular-nums;font-size:32px;font-weight:300;line-height:1.15}.clock>span,.weather-summary span,.settings-note{color:var(--muted-foreground);font-size:13px}.header-summary{flex-wrap:wrap;margin-top:24px}.weather-summary{justify-content:flex-start;gap:12px}.weather-summary>svg{width:32px;height:32px;color:var(--primary)}.weather-summary strong,.weather-summary span{font-weight:400;display:block}.weather-summary small{font-size:13px}.presence-list{flex-wrap:wrap;justify-content:flex-start;gap:8px}.presence-chip{background:var(--surface-2);border-radius:999px;align-items:center;gap:6px;padding:7px 12px;font-size:12px;display:inline-flex}.view-heading{margin:32px 0}.view-heading h1{letter-spacing:-.03em;font-size:clamp(32px,5vw,46px);font-weight:300;line-height:1.15}.view-heading p{color:var(--muted-foreground);margin-top:8px;font-size:14px}.dashboard-section{content-visibility:auto;contain-intrinsic-size:auto 300px;margin:32px 0}.dashboard-section h2{margin:0 0 14px;font-size:18px;font-weight:500}.dashboard-section summary{cursor:pointer;min-height:44px}.dashboard-section summary h2{margin-right:12px;display:inline}.dashboard-section details,details .widget-grid{margin-top:16px}.widget-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;display:grid}.widget-slot{min-width:0}.size-m{grid-column:span 2}.size-l{grid-column:1/-1}.entity-tile{border:1px solid var(--border);border-radius:var(--radius-2xl);background:var(--surface-1);text-align:left;overflow-wrap:anywhere;width:100%;height:100%;min-height:180px;padding:20px;display:block}button.entity-tile{transition:transform .12s ease-out}button.entity-tile:active{transform:scale(.98)}button.entity-tile:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.entity-tile.is-on{background:color-mix(in srgb,var(--primary) 10%,var(--surface-1))}}.entity-tile.is-unavailable{color:var(--muted-foreground)}.tile-icon{width:40px;height:40px;color:var(--primary);background:var(--surface-3);border-radius:14px;place-items:center;display:grid}.is-on .tile-icon{color:var(--primary-foreground);background:var(--primary)}.state-pill{background:var(--surface-3);border-radius:999px;padding:5px 10px;font-size:11px}.tile-name{margin-top:18px;font-size:14px;font-weight:500}.tile-value{text-transform:capitalize;margin-top:6px;font-size:30px;line-height:1.2}.tile-value small{color:var(--muted-foreground);font-size:14px}.related-reading{justify-content:space-between;gap:12px;margin-top:10px;font-size:12px;display:flex}.related-reading>span:first-child{color:var(--muted-foreground)}.related-reading>span:last-child{white-space:nowrap}.entity-id{color:var(--muted-foreground);margin-top:6px;font-size:11px}.desktop-navigation{display:none}.mobile-navigation{bottom:max(14px,env(safe-area-inset-bottom));z-index:20;border:1px solid var(--glass-border);background:var(--surface-2);box-shadow:0 8px 20px var(--border);border-radius:999px;padding:5px;position:fixed;left:12px;right:12px}.mobile-navigation [data-slot=glass-tabs-list]{scrollbar-width:none;height:60px;overflow-x:auto}.mobile-navigation [data-slot=glass-tabs-trigger]{flex-direction:column;flex:none;gap:3px;min-width:70px;min-height:48px;padding:4px 12px;font-size:10px;display:flex}.mobile-navigation [data-slot=glass-tabs-trigger][data-active]{background:var(--surface-3)}.mobile-navigation [data-slot=glass-tabs-indicator]{display:none}.settings-sheet{max-width:600px;max-height:90dvh;margin-inline:auto;overflow-y:auto}.settings-body{gap:28px;padding:16px 24px 28px;display:grid}.settings-body legend{margin-bottom:12px;font-weight:500}.palette-options{flex-wrap:wrap;gap:8px;display:flex}.palette-choice{border:1px solid #0000;border-radius:16px;flex-direction:column;flex:1;align-items:center;gap:8px;padding:8px 4px;font-size:12px;display:flex}.palette-choice[aria-pressed=true]{border-color:var(--ring)}.palette-choice>span{border-width:7px;border-radius:50%;width:36px;height:36px}.lite-options,.settings-actions{flex-wrap:wrap;gap:8px;display:flex}.settings-actions{justify-content:flex-end}.settings-note{margin-top:12px}.toast{z-index:100;background:var(--popover);width:max-content;max-width:calc(100vw - 32px);color:var(--foreground);border:1px solid var(--border);box-shadow:0 8px 20px var(--border);border-radius:24px;padding:14px 22px;position:fixed;bottom:110px;left:50%;transform:translate(-50%)}.loading-screen{place-content:center;gap:24px;min-height:100dvh;padding:24px;display:grid}[data-lite=true] *,[data-lite=true] :before,[data-lite=true] :after{box-shadow:none!important}@media(min-width:768px){.app-shell{grid-template-columns:220px minmax(0,1fr);display:grid}.main-column{padding:40px 32px 60px}.desktop-navigation{flex-direction:column;height:100dvh;padding:40px 12px;display:flex;position:sticky;top:0}.brand{align-items:center;gap:10px;padding:0 14px 32px;font-size:24px;display:flex}.brand svg{color:var(--primary)}.desktop-navigation [data-slot=nav-rail]{width:100%;box-shadow:none;background:0 0;border-color:#0000}.rail-caption{color:var(--muted-foreground);margin-top:auto;padding:24px;font-size:14px;line-height:1.6}.mobile-navigation{display:none}.widget-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.toast{bottom:24px}}@media(min-width:1280px){.main-column{padding-inline:48px}.widget-grid{grid-template-columns:repeat(6,minmax(0,1fr));gap:16px}}@media(prefers-reduced-motion:reduce){*,:before,:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}.entity-tile{overflow-wrap:normal;flex-direction:column;min-height:182px;padding:22px;display:flex;position:relative;overflow:hidden}.widget-content{min-width:0;height:100%}.tile-action{text-align:left;border-radius:12px;width:100%;min-width:0;height:100%;display:block}.tile-action:disabled{cursor:default}.tile-top{gap:8px;min-width:0}.tile-icon{border-radius:50%;flex-shrink:0;width:38px;height:38px}.tile-name{white-space:nowrap;text-overflow:ellipsis;max-width:100%;font-weight:400;overflow:hidden}.tile-value{letter-spacing:-.045em;white-space:nowrap;align-items:baseline;gap:4px;max-width:100%;font-size:clamp(32px,4vw,46px);font-weight:300;display:flex}.tile-value small{letter-spacing:0;font-size:16px;font-weight:400}.state-pill{justify-content:center;align-items:center;gap:5px;min-width:0;max-width:100%;font-size:11px;display:inline-flex}.state-pill svg{flex-shrink:0;width:13px;height:13px}.entity-tile.is-unavailable{opacity:.58}.entity-tile.is-on{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.entity-tile.is-on{background:color-mix(in srgb,var(--primary) 8%,var(--surface-1))}}.entity-tile.is-on{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.entity-tile.is-on{border-color:color-mix(in srgb,var(--primary) 20%,var(--border))}}.entity-tile.is-off{opacity:.64}.entity-tile.is-off .climate-power{opacity:1;background:var(--surface-3)}.entity-tile[data-size=s]{min-height:146px;padding:16px}.entity-tile[data-size=s] .tile-top{flex-wrap:wrap}.entity-tile[data-size=s] .tile-name{margin-top:14px;font-size:13px}.entity-tile[data-size=s] .tile-value{font-size:28px}.entity-tile[data-size=s] .tile-value small{font-size:13px}.entity-tile[data-size=l]{min-height:232px;padding:26px}.entity-tile[data-size=l] .tile-value{font-size:56px}.detail-link{color:var(--muted-foreground);align-self:flex-end;min-height:44px;margin-top:auto;margin-bottom:-12px;padding:10px 0 0 12px;font-size:11px}.detail-link:hover{color:var(--foreground)}.climate-power{background:var(--primary);width:46px;height:46px;color:var(--primary-foreground);border-radius:50%;place-items:center;display:grid;position:absolute;bottom:20px;right:20px}.climate-tile .tile-value{margin-top:14px;padding-right:44px}.climate-tile[data-size=s]{padding-bottom:60px}.climate-tile[data-size=s] .climate-power{width:44px;height:44px;bottom:12px;right:12px}.target-temperature{font-variant-numeric:tabular-nums;margin-top:10px;padding-right:42px;font-size:17px}.target-temperature span{color:var(--muted-foreground);margin-left:4px;font-size:12px}.climate-secondary{color:var(--muted-foreground);flex-wrap:wrap;gap:20px;margin-top:22px;padding-right:44px;font-size:13px;display:flex}.climate-controls{padding:0 24px 28px}.climate-controls fieldset{margin:20px 0}.climate-controls legend{color:var(--muted-foreground);margin-bottom:10px;font-size:13px}.climate-dial{width:min(100%,290px);margin:auto;position:relative}.climate-dial svg{touch-action:none;-webkit-user-select:none;user-select:none;width:100%;display:block}.dial-label{pointer-events:none;flex-direction:column;justify-content:center;align-items:center;display:flex;position:absolute;inset:0}.dial-label>span{font-variant-numeric:tabular-nums;letter-spacing:-.05em;font-size:64px;font-weight:300}.dial-label small{color:var(--muted-foreground);font-size:32px}.dial-label p{color:var(--muted-foreground);font-size:12px}.dial-limits{color:var(--muted-foreground);pointer-events:none;justify-content:space-between;font-size:12px;display:flex;position:absolute;bottom:18px;left:36px;right:36px}.temperature-buttons{justify-content:center;align-items:center;gap:20px;display:flex}.control-row{border-bottom:1px solid var(--border);justify-content:space-between;align-items:center;gap:16px;min-width:0;padding:14px 0;display:flex}.control-row>span:first-child{min-width:0}.control-row small{color:var(--muted-foreground);font-size:12px;display:block}.live-power{color:var(--muted-foreground);justify-content:space-between;margin-top:20px;display:flex}.live-power span{color:var(--foreground);font-variant-numeric:tabular-nums}.kit-toggle-group{flex-wrap:wrap;gap:8px;display:flex}.kit-toggle-group button{background:var(--surface-3);border-radius:999px;align-items:center;gap:6px;padding:10px 14px;font-size:13px;display:flex}.kit-toggle-group button[aria-pressed=true]{color:var(--primary-foreground);background:var(--primary)}.kit-select{background:var(--surface-3);border-radius:999px;align-items:center;min-width:0;max-width:58%;display:inline-flex;position:relative}.kit-select select{appearance:none;text-overflow:ellipsis;outline-offset:3px;border-radius:999px;width:100%;min-height:44px;padding:10px 36px 10px 16px}.kit-select option{background:var(--popover);color:var(--foreground)}.kit-select svg{pointer-events:none;position:absolute;right:12px}.kit-switch{flex-shrink:0;justify-content:center;align-items:center;width:50px;height:44px;display:inline-flex;position:relative}.kit-switch:before{content:"";background:var(--track);border-radius:999px;width:40px;height:24px;position:absolute}.kit-switch[aria-checked=true]:before{background:var(--primary)}.kit-switch>span{background:var(--foreground);border-radius:50%;width:18px;height:18px;transition:transform .16s ease-out;display:block;position:relative;transform:translate(-8px);box-shadow:0 1px 3px #0000004d}.kit-switch[aria-checked=true]>span{background:var(--primary-foreground);transform:translate(8px)}.kit-switch:disabled{opacity:.5}.brightness{color:var(--muted-foreground);margin-top:16px;font-size:12px;display:block}.brightness>span{justify-content:space-between;display:flex}.kit-slider{appearance:none;cursor:pointer;background:linear-gradient(to right,var(--primary-deep),var(--primary)) no-repeat left center;outline-offset:0;width:100%;min-height:44px;display:block}.kit-slider::-webkit-slider-runnable-track{background:var(--track);border-radius:999px;height:6px}@supports (color:color-mix(in lab,red,red)){.kit-slider::-webkit-slider-runnable-track{background:color-mix(in srgb,var(--track) 50%,transparent)}}.kit-slider::-webkit-slider-thumb{appearance:none;border:2px solid var(--primary);background:var(--foreground);border-radius:50%;width:20px;height:20px;margin-top:-7px}.kit-slider::-moz-range-track{background:var(--track);border-radius:999px;height:6px}.kit-slider::-moz-range-thumb{border:2px solid var(--primary);background:var(--foreground);border-radius:50%;width:18px;height:18px}.secondary-value{font-variant-numeric:tabular-nums;margin-top:10px;font-size:16px}.secondary-value small{color:var(--muted-foreground);font-size:12px}.history-reading{text-align:left;margin-top:22px}.history-reading [data-slot=sparkline]{margin-bottom:4px}.overload-warning{color:var(--destructive);align-items:center;gap:6px;margin-top:10px;font-size:12px;display:flex}.energy-totals{flex-wrap:wrap;gap:24px;margin-top:18px;display:flex}.energy-totals>div{flex:1;min-width:0}.energy-totals>div>span{color:var(--muted-foreground);margin-top:8px;font-size:12px;display:block}.energy-totals .tile-value{font-size:38px}.energy-bars ul{grid-template-columns:minmax(0,1fr) minmax(24px,1fr) auto;gap:12px}.energy-bars [data-slot=score-bars-row]>span:first-child{text-overflow:ellipsis;white-space:nowrap;font-size:12px;overflow:hidden}.energy-bars [data-slot=score-bars-row]>span:last-child{white-space:nowrap;font-size:12px}.weather-icon{width:36px;height:36px;color:var(--primary);flex-shrink:0}.weather-details{color:var(--muted-foreground);flex-wrap:wrap;gap:18px;margin-top:16px;font-size:13px;display:flex}.weather-details>span{align-items:center;gap:6px;display:inline-flex}.forecast{border-top:1px solid var(--border);justify-content:space-between;gap:6px;margin-top:24px;padding-top:20px;display:flex}.forecast>div{flex-direction:column;align-items:center;gap:12px;min-width:0;font-size:12px;display:flex}.forecast small{color:var(--muted-foreground)}.forecast .weather-icon{width:24px;height:24px}.action-tile.entity-tile{background:0 0;border:0;min-height:64px;padding:0;overflow:visible}.action-pill{text-align:left;background:var(--surface-2);border:1px solid var(--border);border-radius:999px;align-items:center;gap:12px;width:100%;height:100%;min-height:64px;padding:10px 16px 10px 10px;font-size:13px;display:flex}.action-icon{background:var(--surface-3);width:40px;height:40px;color:var(--primary);border-radius:50%;flex-shrink:0;place-items:center;display:grid}.action-pill small{margin-top:3px;font-size:11px}.action-pill:disabled{cursor:default}.action-pill[aria-busy=true]{border-color:var(--primary)}.spinner{animation:1s linear infinite pinea-spin}@keyframes pinea-spin{to{transform:rotate(360deg)}}.holiday-edit{align-self:flex-end;margin-top:16px}.holiday-range{margin-top:14px;font-size:14px;line-height:1.8}.holiday-range span{color:var(--muted-foreground)}.kit-user-chip{background:var(--surface-1);border:1px solid var(--glass-border);text-align:left;border-radius:999px;align-items:center;gap:10px;max-width:100%;min-height:44px;padding:6px 16px 6px 6px;display:inline-flex}.user-avatar{background:var(--surface-3);width:32px;height:32px;color:var(--muted-foreground);border-radius:50%;flex-shrink:0;place-items:center;font-size:12px;font-weight:600;display:grid;overflow:hidden}.is-home .user-avatar{background:linear-gradient(135deg,var(--primary-soft),var(--primary));color:var(--primary-foreground)}.user-avatar img{object-fit:cover;width:100%;height:100%}.presence-tile.entity-tile{min-height:110px}.automation-list{border-radius:var(--radius-3xl);background:var(--surface-1);flex-direction:column;gap:0;padding:4px 16px;display:flex}.automation-list .widget-slot{border-bottom:1px solid var(--border)}.automation-list .widget-slot:last-child{border-bottom:0}.automation-tile.entity-tile{background:0 0;border:none;border-radius:0;flex-direction:row;align-items:center;min-height:66px;padding:8px 0}.automation-tile .tile-action{align-items:center;gap:12px;display:flex}.automation-tile .tile-top{display:contents}.automation-tile .tile-icon{width:32px;height:32px}.automation-tile .tile-name{text-align:left;flex:1;order:1;margin:0}.automation-tile .state-pill{order:2}.automation-tile .detail-link{display:none}.attribute-list{gap:12px;padding:16px 24px 28px;display:grid}.attribute-list>div{border-bottom:1px solid var(--border);grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:16px;padding-bottom:12px;display:grid}.attribute-list dt{color:var(--muted-foreground);font-size:12px}.attribute-list dd{text-align:right;overflow-wrap:anywhere;font-size:13px}.header-actions,.editor-actions{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.edit-bar{background:var(--surface-2);border:1px solid var(--primary);z-index:25;border-radius:24px;justify-content:space-between;align-items:center;gap:12px;margin-top:20px;padding:12px 16px;font-size:13px;display:flex;position:sticky;top:8px}.edit-bar>div{gap:8px;display:flex}.view-editor{background:var(--surface-2);border-radius:var(--radius-3xl);gap:16px;padding:20px;display:grid}.input-label{gap:8px;min-width:0;font-size:13px;display:grid}.input-label>span{color:var(--muted-foreground)}.input-label input,.section-editor input{border:1px solid var(--border);background:var(--surface-3);width:100%;min-width:0;min-height:44px;color:var(--foreground);border-radius:14px;padding:10px 14px}.input-label input{color-scheme:dark}[data-palette=sand] .input-label input{color-scheme:light}.section-editor{flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:16px;display:flex}.section-editor input{flex:1;min-width:120px}.widget-toolbar{background:var(--surface-2);border:1px solid var(--border);border-radius:20px 20px 0 0;padding:8px}.widget-toolbar+.widget-content .entity-tile{border-top-left-radius:0;border-top-right-radius:0}.toolbar-row{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0;display:flex}.size-controls{flex-wrap:wrap;display:flex}.size-controls button{border-radius:999px;font-size:11px}.size-controls button[aria-pressed=true]{background:var(--primary);color:var(--primary-foreground)}.accent-controls{grid-template-columns:repeat(auto-fit,minmax(44px,1fr));display:grid}.accent-controls button{border-radius:999px;place-items:center;display:grid}.accent-controls button[aria-pressed=true]{outline:1px solid var(--foreground);outline-offset:-4px}.accent-controls button>span{background:var(--primary);border-radius:50%;width:18px;height:18px}.accent-controls .accent-auto{background:var(--surface-3);border:1px dashed var(--foreground)}.drag-handle{cursor:grab;touch-action:none}.is-dragging{z-index:30;opacity:.85;position:relative}.drop-target{outline:2px dashed var(--primary);outline-offset:4px;border-radius:20px}.entity-search-results{max-height:38dvh;overflow-y:auto}.entity-search-results h3{color:var(--muted-foreground);margin:16px 0 8px;font-size:13px}.entity-search-results button{text-align:left;border-radius:16px;align-items:center;gap:12px;width:100%;min-width:0;padding:12px;display:flex}.entity-search-results button[aria-pressed=true]{background:var(--primary);color:var(--primary-foreground)}.entity-search-results button>span{min-width:0}.entity-search-results strong,.entity-search-results small{white-space:nowrap;text-overflow:ellipsis;font-weight:400;display:block;overflow:hidden}.entity-search-results small{opacity:.65;margin-top:3px;font-size:11px}.search-field{background:var(--surface-3);border-radius:999px;align-items:center;gap:10px;padding:0 16px;display:flex}.search-field input{outline-offset:0;width:100%;min-width:0;min-height:48px}.kit-glass-toast{border:1px solid var(--glass-border);background:var(--surface-2);border-radius:28px;align-items:center;gap:12px;padding:8px 20px 8px 8px;font-size:14px;display:flex}.toast-icon{background:var(--primary);width:40px;height:40px;color:var(--primary-foreground);border-radius:50%;flex-shrink:0;place-items:center;display:grid}.toast{box-shadow:none;background:0 0;border:0;padding:0}[data-lite=true] *,[data-lite=true] :before,[data-lite=true] :after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;transition:none!important;animation:none!important}@media(min-width:768px)and (max-width:1023px){.app-shell{grid-template-columns:90px minmax(0,1fr)}.main-column{padding-inline:20px}.desktop-navigation{padding-inline:8px}.brand{justify-content:center;padding-inline:0}.brand span,.rail-caption{display:none}}@media(max-width:420px){.main-column{padding-inline:16px}.entity-tile{padding:20px}.energy-totals{gap:16px}.energy-totals .tile-value{font-size:32px}.energy-totals .tile-value small{font-size:13px}.energy-bars ul{grid-template-columns:minmax(0,1fr) minmax(24px,.7fr) auto;gap:8px}.entity-tile[data-size=l]{padding:20px}}@media(prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}.widget-toolbar+.widget-content{flex:1;height:auto}.widget-slot:has(>.widget-toolbar){flex-direction:column;display:flex}.tile-value{text-overflow:ellipsis;display:block;overflow:hidden}.tile-value small{margin-left:4px}input[type=checkbox]{width:44px;height:44px;accent-color:var(--primary)}.entity-search-results button{content-visibility:auto;contain-intrinsic-size:auto 62px}@media(min-width:768px)and (max-width:1023px){.desktop-navigation nav button{justify-content:center;padding:0}.desktop-navigation nav button>span:last-child{display:none}}.missing-entity.entity-tile{justify-content:center;gap:8px;min-height:120px}.missing-entity p{font-size:13px}.missing-entity code{overflow-wrap:anywhere;font-size:11px}.entity-extra{color:var(--muted-foreground);gap:6px;margin-top:20px;font-size:12px;display:grid}.entity-extra>span{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.climate-tile[data-size=s] .tile-value{padding-right:0}.automation-tile[data-size=l]{display:block}.type-script,.type-scene,.type-presence{align-self:start}.climate-dial svg{border-radius:50%}.view-heading{margin-top:8px}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}`, X2 = "pinea-dashboard-styles";
if (!document.getElementById(X2)) {
  const l = document.createElement("style");
  l.id = X2, l.textContent = I5, document.head.append(l);
}
class J5 extends HTMLElement {
  constructor() {
    super(...arguments);
    lt(this, "root");
    lt(this, "narrow", !1);
    lt(this, "route");
    lt(this, "panel");
  }
  set hass(s) {
    Rt.setHass(s);
  }
  get hass() {
    return Rt.getHass();
  }
  connectedCallback() {
    this.root ?? (this.root = qx.createRoot(this)), this.root.render(/* @__PURE__ */ d.jsx(K5, {}));
  }
  disconnectedCallback() {
    this.root?.unmount(), this.root = void 0;
  }
}
customElements.get("pinea-dashboard-panel") || customElements.define("pinea-dashboard-panel", J5);
export {
  J5 as PineaDashboardPanel
};
