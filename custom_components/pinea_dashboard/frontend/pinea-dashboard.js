var sx = Object.defineProperty;
var ux = (i, r, s) => r in i ? sx(i, r, { enumerable: !0, configurable: !0, writable: !0, value: s }) : i[r] = s;
var We = (i, r, s) => ux(i, typeof r != "symbol" ? r + "" : r, s);
function cx(i, r) {
  for (var s = 0; s < r.length; s++) {
    const u = r[s];
    if (typeof u != "string" && !Array.isArray(u)) {
      for (const d in u)
        if (d !== "default" && !(d in i)) {
          const p = Object.getOwnPropertyDescriptor(u, d);
          p && Object.defineProperty(i, d, p.get ? p : {
            enumerable: !0,
            get: () => u[d]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(i, Symbol.toStringTag, { value: "Module" }));
}
function fx(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var gd = { exports: {} }, ko = {};
var _g;
function dx() {
  if (_g) return ko;
  _g = 1;
  var i = /* @__PURE__ */ Symbol.for("react.transitional.element"), r = /* @__PURE__ */ Symbol.for("react.fragment");
  function s(u, d, p) {
    var y = null;
    if (p !== void 0 && (y = "" + p), d.key !== void 0 && (y = "" + d.key), "key" in d) {
      p = {};
      for (var v in d)
        v !== "key" && (p[v] = d[v]);
    } else p = d;
    return d = p.ref, {
      $$typeof: i,
      type: u,
      key: y,
      ref: d !== void 0 ? d : null,
      props: p
    };
  }
  return ko.Fragment = r, ko.jsx = s, ko.jsxs = s, ko;
}
var Eg;
function px() {
  return Eg || (Eg = 1, gd.exports = dx()), gd.exports;
}
var f = px(), vd = { exports: {} }, Do = {}, yd = { exports: {} }, bd = {};
var Tg;
function hx() {
  return Tg || (Tg = 1, (function(i) {
    function r(F, oe) {
      var de = F.length;
      F.push(oe);
      e: for (; 0 < de; ) {
        var Me = de - 1 >>> 1, Ee = F[Me];
        if (0 < d(Ee, oe))
          F[Me] = oe, F[de] = Ee, de = Me;
        else break e;
      }
    }
    function s(F) {
      return F.length === 0 ? null : F[0];
    }
    function u(F) {
      if (F.length === 0) return null;
      var oe = F[0], de = F.pop();
      if (de !== oe) {
        F[0] = de;
        e: for (var Me = 0, Ee = F.length, xt = Ee >>> 1; Me < xt; ) {
          var qt = 2 * (Me + 1) - 1, $t = F[qt], _ = qt + 1, L = F[_];
          if (0 > d($t, de))
            _ < Ee && 0 > d(L, $t) ? (F[Me] = L, F[_] = de, Me = _) : (F[Me] = $t, F[qt] = de, Me = qt);
          else if (_ < Ee && 0 > d(L, de))
            F[Me] = L, F[_] = de, Me = _;
          else break e;
        }
      }
      return oe;
    }
    function d(F, oe) {
      var de = F.sortIndex - oe.sortIndex;
      return de !== 0 ? de : F.id - oe.id;
    }
    if (i.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      i.unstable_now = function() {
        return p.now();
      };
    } else {
      var y = Date, v = y.now();
      i.unstable_now = function() {
        return y.now() - v;
      };
    }
    var m = [], b = [], x = 1, g = null, w = 3, z = !1, k = !1, B = !1, j = !1, C = typeof setTimeout == "function" ? setTimeout : null, Y = typeof clearTimeout == "function" ? clearTimeout : null, I = typeof setImmediate < "u" ? setImmediate : null;
    function M(F) {
      for (var oe = s(b); oe !== null; ) {
        if (oe.callback === null) u(b);
        else if (oe.startTime <= F)
          u(b), oe.sortIndex = oe.expirationTime, r(m, oe);
        else break;
        oe = s(b);
      }
    }
    function q(F) {
      if (B = !1, M(F), !k)
        if (s(m) !== null)
          k = !0, Z || (Z = !0, te());
        else {
          var oe = s(b);
          oe !== null && we(q, oe.startTime - F);
        }
    }
    var Z = !1, X = -1, $ = 5, ee = -1;
    function W() {
      return j ? !0 : !(i.unstable_now() - ee < $);
    }
    function J() {
      if (j = !1, Z) {
        var F = i.unstable_now();
        ee = F;
        var oe = !0;
        try {
          e: {
            k = !1, B && (B = !1, Y(X), X = -1), z = !0;
            var de = w;
            try {
              t: {
                for (M(F), g = s(m); g !== null && !(g.expirationTime > F && W()); ) {
                  var Me = g.callback;
                  if (typeof Me == "function") {
                    g.callback = null, w = g.priorityLevel;
                    var Ee = Me(
                      g.expirationTime <= F
                    );
                    if (F = i.unstable_now(), typeof Ee == "function") {
                      g.callback = Ee, M(F), oe = !0;
                      break t;
                    }
                    g === s(m) && u(m), M(F);
                  } else u(m);
                  g = s(m);
                }
                if (g !== null) oe = !0;
                else {
                  var xt = s(b);
                  xt !== null && we(
                    q,
                    xt.startTime - F
                  ), oe = !1;
                }
              }
              break e;
            } finally {
              g = null, w = de, z = !1;
            }
            oe = void 0;
          }
        } finally {
          oe ? te() : Z = !1;
        }
      }
    }
    var te;
    if (typeof I == "function")
      te = function() {
        I(J);
      };
    else if (typeof MessageChannel < "u") {
      var be = new MessageChannel(), fe = be.port2;
      be.port1.onmessage = J, te = function() {
        fe.postMessage(null);
      };
    } else
      te = function() {
        C(J, 0);
      };
    function we(F, oe) {
      X = C(function() {
        F(i.unstable_now());
      }, oe);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(F) {
      F.callback = null;
    }, i.unstable_forceFrameRate = function(F) {
      0 > F || 125 < F ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : $ = 0 < F ? Math.floor(1e3 / F) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return w;
    }, i.unstable_next = function(F) {
      switch (w) {
        case 1:
        case 2:
        case 3:
          var oe = 3;
          break;
        default:
          oe = w;
      }
      var de = w;
      w = oe;
      try {
        return F();
      } finally {
        w = de;
      }
    }, i.unstable_requestPaint = function() {
      j = !0;
    }, i.unstable_runWithPriority = function(F, oe) {
      switch (F) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          F = 3;
      }
      var de = w;
      w = F;
      try {
        return oe();
      } finally {
        w = de;
      }
    }, i.unstable_scheduleCallback = function(F, oe, de) {
      var Me = i.unstable_now();
      switch (typeof de == "object" && de !== null ? (de = de.delay, de = typeof de == "number" && 0 < de ? Me + de : Me) : de = Me, F) {
        case 1:
          var Ee = -1;
          break;
        case 2:
          Ee = 250;
          break;
        case 5:
          Ee = 1073741823;
          break;
        case 4:
          Ee = 1e4;
          break;
        default:
          Ee = 5e3;
      }
      return Ee = de + Ee, F = {
        id: x++,
        callback: oe,
        priorityLevel: F,
        startTime: de,
        expirationTime: Ee,
        sortIndex: -1
      }, de > Me ? (F.sortIndex = de, r(b, F), s(m) === null && F === s(b) && (B ? (Y(X), X = -1) : B = !0, we(q, de - Me))) : (F.sortIndex = Ee, r(m, F), k || z || (k = !0, Z || (Z = !0, te()))), F;
    }, i.unstable_shouldYield = W, i.unstable_wrapCallback = function(F) {
      var oe = w;
      return function() {
        var de = w;
        w = oe;
        try {
          return F.apply(this, arguments);
        } finally {
          w = de;
        }
      };
    };
  })(bd)), bd;
}
var zg;
function mx() {
  return zg || (zg = 1, yd.exports = hx()), yd.exports;
}
var xd = { exports: {} }, ze = {};
var Cg;
function gx() {
  if (Cg) return ze;
  Cg = 1;
  var i = /* @__PURE__ */ Symbol.for("react.transitional.element"), r = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), p = /* @__PURE__ */ Symbol.for("react.consumer"), y = /* @__PURE__ */ Symbol.for("react.context"), v = /* @__PURE__ */ Symbol.for("react.forward_ref"), m = /* @__PURE__ */ Symbol.for("react.suspense"), b = /* @__PURE__ */ Symbol.for("react.memo"), x = /* @__PURE__ */ Symbol.for("react.lazy"), g = /* @__PURE__ */ Symbol.for("react.activity"), w = /* @__PURE__ */ Symbol.for("react.view_transition"), z = Symbol.iterator;
  function k(_) {
    return _ === null || typeof _ != "object" ? null : (_ = z && _[z] || _["@@iterator"], typeof _ == "function" ? _ : null);
  }
  var B = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, j = Object.assign, C = {};
  function Y(_, L, ie) {
    this.props = _, this.context = L, this.refs = C, this.updater = ie || B;
  }
  Y.prototype.isReactComponent = {}, Y.prototype.setState = function(_, L) {
    if (typeof _ != "object" && typeof _ != "function" && _ != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, _, L, "setState");
  }, Y.prototype.forceUpdate = function(_) {
    this.updater.enqueueForceUpdate(this, _, "forceUpdate");
  };
  function I() {
  }
  I.prototype = Y.prototype;
  function M(_, L, ie) {
    this.props = _, this.context = L, this.refs = C, this.updater = ie || B;
  }
  var q = M.prototype = new I();
  q.constructor = M, j(q, Y.prototype), q.isPureReactComponent = !0;
  var Z = Array.isArray;
  function X() {
  }
  var $ = { H: null, A: null, T: null, S: null }, ee = Object.prototype.hasOwnProperty;
  function W(_, L, ie) {
    var ue = ie.ref;
    return {
      $$typeof: i,
      type: _,
      key: L,
      ref: ue !== void 0 ? ue : null,
      props: ie
    };
  }
  function J(_, L) {
    return W(_.type, L, _.props);
  }
  function te(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === i;
  }
  function be(_) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + _.replace(/[=:]/g, function(ie) {
      return L[ie];
    });
  }
  var fe = /\/+/g;
  function we(_, L) {
    return typeof _ == "object" && _ !== null && _.key != null ? be("" + _.key) : L.toString(36);
  }
  function F(_) {
    switch (_.status) {
      case "fulfilled":
        return _.value;
      case "rejected":
        throw _.reason;
      default:
        switch (typeof _.status == "string" ? _.then(X, X) : (_.status = "pending", _.then(
          function(L) {
            _.status === "pending" && (_.status = "fulfilled", _.value = L);
          },
          function(L) {
            _.status === "pending" && (_.status = "rejected", _.reason = L);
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
  function oe(_, L, ie, ue, De) {
    var le = typeof _;
    (le === "undefined" || le === "boolean") && (_ = null);
    var Se = !1;
    if (_ === null) Se = !0;
    else
      switch (le) {
        case "bigint":
        case "string":
        case "number":
          Se = !0;
          break;
        case "object":
          switch (_.$$typeof) {
            case i:
            case r:
              Se = !0;
              break;
            case x:
              return Se = _._init, oe(
                Se(_._payload),
                L,
                ie,
                ue,
                De
              );
          }
      }
    if (Se)
      return De = De(_), Se = ue === "" ? "." + we(_, 0) : ue, Z(De) ? (ie = "", Se != null && (ie = Se.replace(fe, "$&/") + "/"), oe(De, L, ie, "", function(zt) {
        return zt;
      })) : De != null && (te(De) && (De = J(
        De,
        ie + (De.key == null || _ && _.key === De.key ? "" : ("" + De.key).replace(
          fe,
          "$&/"
        ) + "/") + Se
      )), L.push(De)), 1;
    Se = 0;
    var ae = ue === "" ? "." : ue + ":";
    if (Z(_))
      for (var ce = 0; ce < _.length; ce++)
        ue = _[ce], le = ae + we(ue, ce), Se += oe(
          ue,
          L,
          ie,
          le,
          De
        );
    else if (ce = k(_), typeof ce == "function")
      for (_ = ce.call(_), ce = 0; !(ue = _.next()).done; )
        ue = ue.value, le = ae + we(ue, ce++), Se += oe(
          ue,
          L,
          ie,
          le,
          De
        );
    else if (le === "object") {
      if (typeof _.then == "function")
        return oe(
          F(_),
          L,
          ie,
          ue,
          De
        );
      throw L = String(_), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(_).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Se;
  }
  function de(_, L, ie) {
    if (_ == null) return _;
    var ue = [], De = 0;
    return oe(_, ue, "", "", function(le) {
      return L.call(ie, le, De++);
    }), ue;
  }
  function Me(_) {
    if (_._status === -1) {
      var L = _._result, ie = L();
      ie.then(
        function(ue) {
          (_._status === 0 || _._status === -1) && (_._status = 1, _._result = ue, ie.status === void 0 && (ie.status = "fulfilled", ie.value = ue));
        },
        function(ue) {
          (_._status === 0 || _._status === -1) && (_._status = 2, _._result = ue, ie.status === void 0 && (ie.status = "rejected", ie.reason = ue));
        }
      ), _._status === -1 && (_._status = 0, _._result = ie);
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var Ee = typeof reportError == "function" ? reportError : function(_) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var L = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof _ == "object" && _ !== null && typeof _.message == "string" ? String(_.message) : String(_),
        error: _
      });
      if (!window.dispatchEvent(L)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", _);
      return;
    }
    console.error(_);
  };
  function xt(_) {
    var L = $.T, ie = {};
    ie.types = L !== null ? L.types : null, $.T = ie;
    try {
      var ue = _(), De = $.S;
      De !== null && De(ie, ue), typeof ue == "object" && ue !== null && typeof ue.then == "function" && ue.then(X, Ee);
    } catch (le) {
      Ee(le);
    } finally {
      L !== null && ie.types !== null && (L.types = ie.types), $.T = L;
    }
  }
  function qt(_) {
    var L = $.T;
    if (L !== null) {
      var ie = L.types;
      ie === null ? L.types = [_] : ie.indexOf(_) === -1 && ie.push(_);
    } else xt(qt.bind(null, _));
  }
  var $t = {
    map: de,
    forEach: function(_, L, ie) {
      de(
        _,
        function() {
          L.apply(this, arguments);
        },
        ie
      );
    },
    count: function(_) {
      var L = 0;
      return de(_, function() {
        L++;
      }), L;
    },
    toArray: function(_) {
      return de(_, function(L) {
        return L;
      }) || [];
    },
    only: function(_) {
      if (!te(_))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return _;
    }
  };
  return ze.Activity = g, ze.Children = $t, ze.Component = Y, ze.Fragment = s, ze.Profiler = d, ze.PureComponent = M, ze.StrictMode = u, ze.Suspense = m, ze.ViewTransition = w, ze.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $, ze.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(_) {
      return $.H.useMemoCache(_);
    }
  }, ze.addTransitionType = qt, ze.cache = function(_) {
    return function() {
      return _.apply(null, arguments);
    };
  }, ze.cacheSignal = function() {
    return null;
  }, ze.cloneElement = function(_, L, ie) {
    if (_ == null)
      throw Error(
        "The argument must be a React element, but you passed " + _ + "."
      );
    var ue = j({}, _.props), De = _.key;
    if (L != null)
      for (le in L.key !== void 0 && (De = "" + L.key), L)
        !ee.call(L, le) || le === "key" || le === "__self" || le === "__source" || le === "ref" && L.ref === void 0 || (ue[le] = L[le]);
    var le = arguments.length - 2;
    if (le === 1) ue.children = ie;
    else if (1 < le) {
      for (var Se = Array(le), ae = 0; ae < le; ae++)
        Se[ae] = arguments[ae + 2];
      ue.children = Se;
    }
    return W(_.type, De, ue);
  }, ze.createContext = function(_) {
    return _ = {
      $$typeof: y,
      _currentValue: _,
      _currentValue2: _,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, _.Provider = _, _.Consumer = {
      $$typeof: p,
      _context: _
    }, _;
  }, ze.createElement = function(_, L, ie) {
    var ue, De = {}, le = null;
    if (L != null)
      for (ue in L.key !== void 0 && (le = "" + L.key), L)
        ee.call(L, ue) && ue !== "key" && ue !== "__self" && ue !== "__source" && (De[ue] = L[ue]);
    var Se = arguments.length - 2;
    if (Se === 1) De.children = ie;
    else if (1 < Se) {
      for (var ae = Array(Se), ce = 0; ce < Se; ce++)
        ae[ce] = arguments[ce + 2];
      De.children = ae;
    }
    if (_ && _.defaultProps)
      for (ue in Se = _.defaultProps, Se)
        De[ue] === void 0 && (De[ue] = Se[ue]);
    return W(_, le, De);
  }, ze.createRef = function() {
    return { current: null };
  }, ze.forwardRef = function(_) {
    return { $$typeof: v, render: _ };
  }, ze.isValidElement = te, ze.lazy = function(_) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: _ },
      _init: Me
    };
  }, ze.memo = function(_, L) {
    return {
      $$typeof: b,
      type: _,
      compare: L === void 0 ? null : L
    };
  }, ze.startTransition = xt, ze.unstable_useCacheRefresh = function() {
    return $.H.useCacheRefresh();
  }, ze.use = function(_) {
    return $.H.use(_);
  }, ze.useActionState = function(_, L, ie) {
    return $.H.useActionState(_, L, ie);
  }, ze.useCallback = function(_, L) {
    return $.H.useCallback(_, L);
  }, ze.useContext = function(_) {
    return $.H.useContext(_);
  }, ze.useDebugValue = function() {
  }, ze.useDeferredValue = function(_, L) {
    return $.H.useDeferredValue(_, L);
  }, ze.useEffect = function(_, L) {
    return $.H.useEffect(_, L);
  }, ze.useEffectEvent = function(_) {
    return $.H.useEffectEvent(_);
  }, ze.useId = function() {
    return $.H.useId();
  }, ze.useImperativeHandle = function(_, L, ie) {
    return $.H.useImperativeHandle(_, L, ie);
  }, ze.useInsertionEffect = function(_, L) {
    return $.H.useInsertionEffect(_, L);
  }, ze.useLayoutEffect = function(_, L) {
    return $.H.useLayoutEffect(_, L);
  }, ze.useMemo = function(_, L) {
    return $.H.useMemo(_, L);
  }, ze.useOptimistic = function(_, L) {
    return $.H.useOptimistic(_, L);
  }, ze.useReducer = function(_, L, ie) {
    return $.H.useReducer(_, L, ie);
  }, ze.useRef = function(_) {
    return $.H.useRef(_);
  }, ze.useState = function(_) {
    return $.H.useState(_);
  }, ze.useSyncExternalStore = function(_, L, ie) {
    return $.H.useSyncExternalStore(
      _,
      L,
      ie
    );
  }, ze.useTransition = function() {
    return $.H.useTransition();
  }, ze.version = "19.3.1", ze;
}
var Ng;
function Io() {
  return Ng || (Ng = 1, xd.exports = gx()), xd.exports;
}
var wd = { exports: {} }, rn = {};
var jg;
function vx() {
  if (jg) return rn;
  jg = 1;
  var i = Io();
  function r(x) {
    var g = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var w = 2; w < arguments.length; w++)
        g += "&args[]=" + encodeURIComponent(arguments[w]);
    }
    return "Minified React error #" + x + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, d = /* @__PURE__ */ Symbol.for("react.portal"), p = /* @__PURE__ */ Symbol.for("react.recoverable"), y = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function v(x, g, w) {
    var z = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: z == null ? null : z === y ? y : "" + z,
      children: x,
      containerInfo: g,
      implementation: w
    };
  }
  var m = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function b(x, g) {
    if (x === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, rn.browser = function(x) {
    return { $$typeof: p, _reason: x };
  }, rn.createPortal = function(x, g) {
    var w = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(r(299));
    return v(x, g, null, w);
  }, rn.flushSync = function(x) {
    var g = m.T, w = u.p;
    try {
      if (m.T = null, u.p = 2, x) return x();
    } finally {
      m.T = g, u.p = w, u.d.f();
    }
  }, rn.preconnect = function(x, g) {
    typeof x == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, u.d.C(x, g));
  }, rn.prefetchDNS = function(x) {
    typeof x == "string" && u.d.D(x);
  }, rn.preinit = function(x, g) {
    if (typeof x == "string" && g && typeof g.as == "string") {
      var w = g.as, z = b(w, g.crossOrigin), k = typeof g.integrity == "string" ? g.integrity : void 0, B = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      w === "style" ? u.d.S(
        x,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: z,
          integrity: k,
          fetchPriority: B
        }
      ) : w === "script" && u.d.X(x, {
        crossOrigin: z,
        integrity: k,
        fetchPriority: B,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, rn.preinitModule = function(x, g) {
    if (typeof x == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var w = b(
            g.as,
            g.crossOrigin
          );
          u.d.M(x, {
            crossOrigin: w,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && u.d.M(x);
  }, rn.preload = function(x, g) {
    if (typeof x == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var w = g.as, z = b(w, g.crossOrigin);
      u.d.L(x, w, {
        crossOrigin: z,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, rn.preloadModule = function(x, g) {
    if (typeof x == "string")
      if (g) {
        var w = b(g.as, g.crossOrigin);
        u.d.m(x, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: w,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else u.d.m(x);
  }, rn.requestFormReset = function(x) {
    u.d.r(x);
  }, rn.unstable_batchedUpdates = function(x, g) {
    return x(g);
  }, rn.useFormState = function(x, g, w) {
    return m.H.useFormState(x, g, w);
  }, rn.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, rn.version = "19.3.1", rn;
}
var Ag;
function _2() {
  if (Ag) return wd.exports;
  Ag = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (r) {
        console.error(r);
      }
  }
  return i(), wd.exports = vx(), wd.exports;
}
var Og;
function yx() {
  if (Og) return Do;
  Og = 1;
  var i = mx(), r = Io(), s = _2();
  function u(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function p(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function y(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function v(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function m(e) {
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
      var l = n.return;
      if (l === null) break;
      var o = l.alternate;
      if (o === null) {
        if (a = l.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (l.child === o.child) {
        for (o = l.child; o; ) {
          if (o === n) return m(l), e;
          if (o === a) return m(l), t;
          o = o.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== a.return) n = l, a = o;
      else {
        for (var c = !1, h = l.child; h; ) {
          if (h === n) {
            c = !0, n = l, a = o;
            break;
          }
          if (h === a) {
            c = !0, a = l, n = o;
            break;
          }
          h = h.sibling;
        }
        if (!c) {
          for (h = o.child; h; ) {
            if (h === n) {
              c = !0, n = o, a = l;
              break;
            }
            if (h === a) {
              c = !0, a = o, n = l;
              break;
            }
            h = h.sibling;
          }
          if (!c) throw Error(u(189));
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
  function g(e, t, n, a, l, o) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, l, o) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && g(
        e.child,
        t,
        n,
        a,
        l,
        o
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function w(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function z(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function k(e) {
    var t = [null, null], n = w(e);
    return n === null || B(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function B(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && B(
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
  function j(e) {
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
  var C = null, Y = null;
  function I(e, t, n) {
    return e === n ? !0 : e === t ? (C = e, !0) : !1;
  }
  function M(e, t, n) {
    return e === n ? (Y = e, !1) : e === t ? (Y !== null && (C = e), !0) : !1;
  }
  function q(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Z(e, t, n) {
    for (var a = 0, l = e; l; l = n(l)) a++;
    l = 0;
    for (var o = t; o; o = n(o)) l++;
    for (; 0 < a - l; ) e = n(e), a--;
    for (; 0 < l - a; ) t = n(t), l--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var X = Object.assign, $ = /* @__PURE__ */ Symbol.for("react.element"), ee = /* @__PURE__ */ Symbol.for("react.transitional.element"), W = /* @__PURE__ */ Symbol.for("react.portal"), J = /* @__PURE__ */ Symbol.for("react.fragment"), te = /* @__PURE__ */ Symbol.for("react.strict_mode"), be = /* @__PURE__ */ Symbol.for("react.profiler"), fe = /* @__PURE__ */ Symbol.for("react.consumer"), we = /* @__PURE__ */ Symbol.for("react.context"), F = /* @__PURE__ */ Symbol.for("react.forward_ref"), oe = /* @__PURE__ */ Symbol.for("react.suspense"), de = /* @__PURE__ */ Symbol.for("react.suspense_list"), Me = /* @__PURE__ */ Symbol.for("react.memo"), Ee = /* @__PURE__ */ Symbol.for("react.lazy"), xt = /* @__PURE__ */ Symbol.for("react.activity"), qt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), $t = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), _ = /* @__PURE__ */ Symbol.for("react.view_transition"), L = /* @__PURE__ */ Symbol.for("react.recoverable"), ie = Symbol.iterator;
  function ue(e) {
    return e === null || typeof e != "object" ? null : (e = ie && e[ie] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var De = /* @__PURE__ */ Symbol.for("react.client.reference");
  function le(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === De ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case J:
        return "Fragment";
      case be:
        return "Profiler";
      case te:
        return "StrictMode";
      case oe:
        return "Suspense";
      case de:
        return "SuspenseList";
      case xt:
        return "Activity";
      case _:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case W:
          return "Portal";
        case we:
          return e.displayName || "Context";
        case fe:
          return (e._context.displayName || "Context") + ".Consumer";
        case F:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Me:
          return t = e.displayName || null, t !== null ? t : le(e.type) || "Memo";
        case Ee:
          t = e._payload, e = e._init;
          try {
            return le(e(t));
          } catch {
          }
      }
    return null;
  }
  var Se = Array.isArray, ae = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, zt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, je = [], Le = -1;
  function Ve(e) {
    return { current: e };
  }
  function Be(e) {
    0 > Le || (e.current = je[Le], je[Le] = null, Le--);
  }
  function Ae(e, t) {
    Le++, je[Le] = e.current, e.current = t;
  }
  var ge = Ve(null), Ke = Ve(null), ve = Ve(null), rt = Ve(null);
  function gt(e, t) {
    switch (Ae(ve, t), Ae(Ke, e), Ae(ge, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Mm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Mm(t), e = Rm(t, e);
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
    Be(ge), Ae(ge, e);
  }
  function Ct() {
    Be(ge), Be(Ke), Be(ve);
  }
  function ne(e) {
    var t = e.memoizedState;
    t !== null && (Er._currentValue = t.memoizedState, Ae(rt, e)), t = ge.current;
    var n = Rm(t, e.type);
    t !== n && (Ae(Ke, e), Ae(ge, n));
  }
  function se(e) {
    Ke.current === e && (Be(ge), Be(Ke)), rt.current === e && (Be(rt), Er._currentValue = zt);
  }
  var wt, St;
  function Fe(e) {
    if (wt === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        wt = t && t[1] || "", St = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + wt + e + St;
  }
  var Cn = !1;
  function on(e, t) {
    if (!e || Cn) return "";
    Cn = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var G = function() {
                throw Error();
              };
              if (Object.defineProperty(G.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(G, []);
                } catch (P) {
                  var N = P;
                }
                Reflect.construct(e, [], G);
              } else {
                try {
                  G.call();
                } catch (P) {
                  N = P;
                }
                G = !1;
                try {
                  var D = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), G = !0, new e();
                } finally {
                  G && (D !== void 0 ? Object.defineProperty(e.prototype, "props", D) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (P) {
                N = P;
              }
              (G = e()) && typeof G.catch == "function" && G.catch(function() {
              });
            }
          } catch (P) {
            if (P && N && typeof P.stack == "string")
              return [P.stack, N.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var l = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      l && l.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var o = a.DetermineComponentFrameRoot(), c = o[0], h = o[1];
      if (c && h) {
        var S = c.split(`
`), O = h.split(`
`);
        for (l = a = 0; a < S.length && !S[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; l < O.length && !O[l].includes(
          "DetermineComponentFrameRoot"
        ); )
          l++;
        if (a === S.length || l === O.length)
          for (a = S.length - 1, l = O.length - 1; 1 <= a && 0 <= l && S[a] !== O[l]; )
            l--;
        for (; 1 <= a && 0 <= l; a--, l--)
          if (S[a] !== O[l]) {
            if (a !== 1 || l !== 1)
              do
                if (a--, l--, 0 > l || S[a] !== O[l]) {
                  var H = `
` + S[a].replace(" at new ", " at ");
                  return e.displayName && H.includes("<anonymous>") && (H = H.replace("<anonymous>", e.displayName)), H;
                }
              while (1 <= a && 0 <= l);
            break;
          }
      }
    } finally {
      Cn = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Fe(n) : "";
  }
  function sn(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Fe(e.type);
      case 16:
        return Fe("Lazy");
      case 13:
        return e.child !== t && t !== null ? Fe("Suspense Fallback") : Fe("Suspense");
      case 19:
        return Fe("SuspenseList");
      case 0:
      case 15:
        return on(e.type, !1);
      case 11:
        return on(e.type.render, !1);
      case 1:
        return on(e.type, !0);
      case 31:
        return Fe("Activity");
      case 30:
        return Fe("ViewTransition");
      default:
        return "";
    }
  }
  function ta(e) {
    try {
      var t = "", n = null;
      do
        t += sn(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var ka = Object.prototype.hasOwnProperty, Ki = i.unstable_scheduleCallback, li = i.unstable_cancelCallback, ri = i.unstable_shouldYield, Br = i.unstable_requestPaint, It = i.unstable_now, Rl = i.unstable_getCurrentPriorityLevel, ha = i.unstable_ImmediatePriority, kl = i.unstable_UserBlockingPriority, yn = i.unstable_NormalPriority, ts = i.unstable_LowPriority, qr = i.unstable_IdlePriority, ns = i.log, as = i.unstable_setDisableYieldValue, oi = null, un = null;
  function Mt(e) {
    if (typeof ns == "function" && as(e), un && typeof un.setStrictMode == "function")
      try {
        un.setStrictMode(oi, e);
      } catch {
      }
  }
  var Gt = Math.clz32 ? Math.clz32 : ci, si = Math.log, ui = Math.LN2;
  function ci(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (si(e) / ui | 0) | 0;
  }
  var Da = 256, ma = 262144, na = 4194304;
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
  function aa(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var l = 0, o = e.suspendedLanes, c = e.pingedLanes;
    e = e.warmLanes;
    var h = a & 134217727;
    return h !== 0 ? (a = h & ~o, a !== 0 ? l = Ua(a) : (c &= h, c !== 0 ? l = Ua(c) : n || (n = h & ~e, n !== 0 && (l = Ua(n))))) : (h = a & ~o, h !== 0 ? l = Ua(h) : c !== 0 ? l = Ua(c) : n || (n = a & ~e, n !== 0 && (l = Ua(n)))), l === 0 ? 0 : t !== 0 && t !== l && (t & o) === 0 && (o = l & -l, n = t & -t, o >= n || o === 32 && (n & 4194048) !== 0) ? t : l;
  }
  function ia(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function fi(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Gt(n), l = 1 << a;
        t |= e[a], n &= ~l;
      }
    return t;
  }
  function Yr(e, t) {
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
    var e = na;
    return na <<= 1, (na & 62914560) === 0 && (na = 4194304), e;
  }
  function Dl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ha(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Ul(e, t, n, a, l, o) {
    var c = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var h = e.entanglements, S = e.expirationTimes, O = e.hiddenUpdates;
    for (n = c & ~n; 0 < n; ) {
      var H = 31 - Gt(n), G = 1 << H;
      h[H] = 0, S[H] = -1;
      var N = O[H];
      if (N !== null)
        for (O[H] = null, H = 0; H < N.length; H++) {
          var D = N[H];
          D !== null && (D.lane &= -536870913);
        }
      n &= ~G;
    }
    a !== 0 && ra(e, a, 0), o !== 0 && l === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(c & ~t));
  }
  function ra(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Gt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function Hl(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - Gt(n), l = 1 << a;
      l & t | e[a] & t && (e[a] |= t), n &= ~l;
    }
  }
  function Ji(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : di(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function di(e) {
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
    var e = ce.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : gg(e.type));
  }
  function $i(e, t) {
    var n = ce.p;
    try {
      return ce.p = e, t();
    } finally {
      ce.p = n;
    }
  }
  var At = Math.random().toString(36).slice(2), _t = "__reactFiber$" + At, Ft = "__reactProps$" + At, Nn = "__reactContainer$" + At, Lr = "__reactEvents$" + At, Bl = "__reactListeners$" + At, ql = "__reactHandles$" + At, pi = "__reactResources$" + At, Ii = "__reactMarker$" + At, Yl = "__reactLoad$" + At;
  function Ll(e) {
    delete e[_t], delete e[Ft], delete e[Bl], delete e[ql];
  }
  function oa(e) {
    var t;
    if (t = e[_t]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Nn] || n[_t]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Im(e); e !== null; ) {
            if (n = e[_t]) return n;
            e = Im(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Fi(e) {
    if (e = e[_t] || e[Nn]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function U(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Q(e) {
    var t = e[pi];
    return t || (t = e[pi] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function K(e) {
    e[Ii] = !0;
  }
  function he(e) {
    e[Yl] = void 0;
  }
  var Ne = /* @__PURE__ */ new Set(), Te = {};
  function Ue(e, t) {
    ot(e, t), ot(e + "Capture", t);
  }
  function ot(e, t) {
    for (Te[e] = t, e = 0; e < t.length; e++)
      Ne.add(t[e]);
  }
  var et = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), xe = {}, Oe = {};
  function Ie(e) {
    return ka.call(Oe, e) ? !0 : ka.call(xe, e) ? !1 : et.test(e) ? Oe[e] = !0 : (xe[e] = !0, !1);
  }
  var ye = !1;
  function Yt() {
    var e = ye;
    return ye = !1, e;
  }
  function Et(e, t, n) {
    if (Ie(t))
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
  function jn(e, t, n) {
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
  function Rt(e, t, n, a) {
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
  function kt(e) {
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
  function Vl(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Vr(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var l = a.get, o = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return l.call(this);
        },
        set: function(c) {
          n = "" + c, o.call(this, c);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(c) {
          n = "" + c;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Ba(e) {
    if (!e._valueTracker) {
      var t = Vl(e) ? "checked" : "value";
      e._valueTracker = Vr(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Gl(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = Vl(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var is = /[\n"\\]/g;
  function mt(e) {
    return e.replace(
      is,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function cn(e, t, n, a, l, o, c, h) {
    e.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.type = c : e.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + kt(t)) : e.value !== "" + kt(t) && (e.value = "" + kt(t)) : c !== "submit" && c !== "reset" || e.removeAttribute("value"), t != null ? c === "number" && e.value == t ? Xl(e, kt(e.value)) : Xl(e, kt(t)) : n != null ? Xl(e, kt(n)) : a != null && e.removeAttribute("value"), l == null && o != null && (e.defaultChecked = !!o), l != null && (e.checked = l && typeof l != "function" && typeof l != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + kt(h) : e.removeAttribute("name");
  }
  function hi(e, t, n, a, l, o, c, h) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), t != null || n != null) {
      if (!(o !== "submit" && o !== "reset" || t != null)) {
        Ba(e);
        return;
      }
      n = n != null ? "" + kt(n) : "", t = t != null ? "" + kt(t) : n, h || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? l, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = h ? e.checked : !!a, e.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.name = c), Ba(e);
  }
  function Xl(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function bn(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++)
        t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++)
        l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + kt(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, a && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ql(e, t, n) {
    if (t != null && (t = "" + kt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + kt(n) : "";
  }
  function An(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(u(92));
        if (Se(a)) {
          if (1 < a.length) throw Error(u(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = kt(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), Ba(e);
  }
  function dn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var mi = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Gr(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || mi.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function On(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(u(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", ye = !0);
      for (var l in t)
        a = t[l], t.hasOwnProperty(l) && n[l] !== a && (Gr(e, l, a), ye = !0);
    } else
      for (var o in t)
        t.hasOwnProperty(o) && Gr(e, o, t[o]);
  }
  function Wi(e) {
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
  var Xr = /* @__PURE__ */ new Map([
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
  ]), Qr = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Wt(e) {
    return Qr.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function pn() {
  }
  var Pi = null;
  function el(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Je = null, Xt = null;
  function Xn(e) {
    var t = Fi(e);
    if (t && (e = t.stateNode)) {
      var n = e[Ft] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (cn(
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
              'input[name="' + mt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var l = a[Ft] || null;
                if (!l) throw Error(u(90));
                cn(
                  a,
                  l.value,
                  l.defaultValue,
                  l.defaultValue,
                  l.checked,
                  l.defaultChecked,
                  l.type,
                  l.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && Gl(a);
          }
          break e;
        case "textarea":
          Ql(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && bn(e, !!n.multiple, t, !1);
      }
    }
  }
  var Mn = !1;
  function tl(e, t, n) {
    if (Mn) return e(t, n);
    Mn = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Mn = !1, (Je !== null || Xt !== null) && (iu(), Je && (t = Je, e = Xt, Xt = Je = null, Xn(t), e)))
        for (t = 0; t < e.length; t++) Xn(e[t]);
    }
  }
  function qa(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[Ft] || null;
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
  var Pt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), nl = !1;
  if (Pt)
    try {
      var Zr = {};
      Object.defineProperty(Zr, "passive", {
        get: function() {
          nl = !0;
        }
      }), window.addEventListener("test", Zr, Zr), window.removeEventListener("test", Zr, Zr);
    } catch {
      nl = !1;
    }
  var gi = null, Pu = null, ls = null;
  function N0() {
    if (ls) return ls;
    var e, t = Pu, n = t.length, a, l = "value" in gi ? gi.value : gi.textContent, o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var c = n - e;
    for (a = 1; a <= c && t[n - a] === l[o - a]; a++) ;
    return ls = l.slice(e, 1 < a ? 1 - a : void 0);
  }
  function rs(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function os() {
    return !0;
  }
  function j0() {
    return !1;
  }
  function hn(e) {
    function t(n, a, l, o, c) {
      this._reactName = n, this._targetInst = l, this.type = a, this.nativeEvent = o, this.target = c, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (n = e[h], this[h] = n ? n(o) : o[h]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? os : j0, this.isPropagationStopped = j0, this;
    }
    return X(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = os);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = os);
      },
      persist: function() {
      },
      isPersistent: os
    }), t;
  }
  var vi = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, ss = hn(vi), Kr = X({}, vi, { view: 0, detail: 0 }), R1 = hn(Kr), ec, tc, Jr, us = X({}, Kr, {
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
    getModifierState: ac,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Jr && (Jr && e.type === "mousemove" ? (ec = e.screenX - Jr.screenX, tc = e.screenY - Jr.screenY) : tc = ec = 0, Jr = e), ec);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : tc;
    }
  }), A0 = hn(us), k1 = X({}, us, { dataTransfer: 0 }), D1 = hn(k1), U1 = X({}, Kr, { relatedTarget: 0 }), nc = hn(U1), H1 = X({}, vi, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), B1 = hn(H1), q1 = X({}, vi, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Y1 = hn(q1), L1 = X({}, vi, { data: 0 }), O0 = hn(L1), V1 = {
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
  }, G1 = {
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
  }, X1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Q1(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = X1[e]) ? !!t[e] : !1;
  }
  function ac() {
    return Q1;
  }
  var Z1 = X({}, Kr, {
    key: function(e) {
      if (e.key) {
        var t = V1[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = rs(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? G1[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ac,
    charCode: function(e) {
      return e.type === "keypress" ? rs(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? rs(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), K1 = hn(Z1), J1 = X({}, us, {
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
  }), M0 = hn(J1), $1 = X({}, vi, { submitter: 0 }), I1 = hn($1), F1 = X({}, Kr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ac
  }), W1 = hn(F1), P1 = X({}, vi, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ey = hn(P1), ty = X({}, us, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ny = hn(ty), ay = X({}, vi, {
    newState: 0,
    oldState: 0,
    source: 0
  }), iy = hn(ay), ly = [9, 13, 27, 32], ic = Pt && "CompositionEvent" in window, $r = null;
  Pt && "documentMode" in document && ($r = document.documentMode);
  var ry = Pt && "TextEvent" in window && !$r, R0 = Pt && (!ic || $r && 8 < $r && 11 >= $r), k0 = " ", D0 = !1;
  function U0(e, t) {
    switch (e) {
      case "keyup":
        return ly.indexOf(t.keyCode) !== -1;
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
  function H0(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Zl = !1;
  function oy(e, t) {
    switch (e) {
      case "compositionend":
        return H0(t);
      case "keypress":
        return t.which !== 32 ? null : (D0 = !0, k0);
      case "textInput":
        return e = t.data, e === k0 && D0 ? null : e;
      default:
        return null;
    }
  }
  function sy(e, t) {
    if (Zl)
      return e === "compositionend" || !ic && U0(e, t) ? (e = N0(), ls = Pu = gi = null, Zl = !1, e) : null;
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
        return R0 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var uy = {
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
  function B0(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!uy[e.type] : t === "textarea";
  }
  function q0(e, t, n, a) {
    Je ? Xt ? Xt.push(a) : Xt = [a] : Je = a, t = cu(t, "onChange"), 0 < t.length && (n = new ss(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var Ir = null, Fr = null;
  function cy(e) {
    zm(e, 0);
  }
  function cs(e) {
    var t = U(e);
    if (Gl(t)) return e;
  }
  function Y0(e, t) {
    if (e === "change") return t;
  }
  var L0 = !1;
  if (Pt) {
    var lc;
    if (Pt) {
      var rc = "oninput" in document;
      if (!rc) {
        var V0 = document.createElement("div");
        V0.setAttribute("oninput", "return;"), rc = typeof V0.oninput == "function";
      }
      lc = rc;
    } else lc = !1;
    L0 = lc && (!document.documentMode || 9 < document.documentMode);
  }
  function G0() {
    Ir && (Ir.detachEvent("onpropertychange", X0), Fr = Ir = null);
  }
  function X0(e) {
    if (e.propertyName === "value" && cs(Fr)) {
      var t = [];
      q0(
        t,
        Fr,
        e,
        el(e)
      ), tl(cy, t);
    }
  }
  function fy(e, t, n) {
    e === "focusin" ? (G0(), Ir = t, Fr = n, Ir.attachEvent("onpropertychange", X0)) : e === "focusout" && G0();
  }
  function dy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return cs(Fr);
  }
  function py(e, t) {
    if (e === "click") return cs(t);
  }
  function hy(e, t) {
    if (e === "input" || e === "change")
      return cs(t);
  }
  function my(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Rn = typeof Object.is == "function" ? Object.is : my;
  function Wr(e, t) {
    if (Rn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var l = n[a];
      if (!ka.call(t, l) || !Rn(e[l], t[l]))
        return !1;
    }
    return !0;
  }
  function oc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Q0(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Z0(e, t) {
    var n = Q0(e);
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
      n = Q0(n);
    }
  }
  function K0(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? K0(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function J0(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = oc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = oc(e.document);
    }
    return t;
  }
  function sc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var gy = Pt && "documentMode" in document && 11 >= document.documentMode, Kl = null, uc = null, Pr = null, cc = !1;
  function $0(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    cc || Kl == null || Kl !== oc(a) || (a = Kl, "selectionStart" in a && sc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Pr && Wr(Pr, a) || (Pr = a, a = cu(uc, "onSelect"), 0 < a.length && (t = new ss(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = Kl)));
  }
  function al(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Jl = {
    animationend: al("Animation", "AnimationEnd"),
    animationiteration: al("Animation", "AnimationIteration"),
    animationstart: al("Animation", "AnimationStart"),
    transitionrun: al("Transition", "TransitionRun"),
    transitionstart: al("Transition", "TransitionStart"),
    transitioncancel: al("Transition", "TransitionCancel"),
    transitionend: al("Transition", "TransitionEnd")
  }, fc = {}, I0 = {};
  Pt && (I0 = document.createElement("div").style, "AnimationEvent" in window || (delete Jl.animationend.animation, delete Jl.animationiteration.animation, delete Jl.animationstart.animation), "TransitionEvent" in window || delete Jl.transitionend.transition);
  function il(e) {
    if (fc[e]) return fc[e];
    if (!Jl[e]) return e;
    var t = Jl[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in I0)
        return fc[e] = t[n];
    return e;
  }
  var F0 = il("animationend"), W0 = il("animationiteration"), P0 = il("animationstart"), vy = il("transitionrun"), yy = il("transitionstart"), by = il("transitioncancel"), ep = il("transitionend"), tp = /* @__PURE__ */ new Map(), dc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  dc.push("scrollEnd");
  function sa(e, t) {
    tp.set(e, t), Ue(t, [e]);
  }
  var xy = 0;
  function Ya(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = da.identifierPrefix;
    var n = xy++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function np(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = hr;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = e[n[a]];
        if (l != null) {
          if (l === "none") return "none";
          t = t == null ? l : t + (" " + l);
        }
      }
    return t ?? e.default;
  }
  function La(e, t) {
    return e = np(e), t = np(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var fs = typeof reportError == "function" ? reportError : function(e) {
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
  }, Qn = [], $l = 0, pc = 0;
  function ds() {
    for (var e = $l, t = pc = $l = 0; t < e; ) {
      var n = Qn[t];
      Qn[t++] = null;
      var a = Qn[t];
      Qn[t++] = null;
      var l = Qn[t];
      Qn[t++] = null;
      var o = Qn[t];
      if (Qn[t++] = null, a !== null && l !== null) {
        var c = a.pending;
        c === null ? l.next = l : (l.next = c.next, c.next = l), a.pending = l;
      }
      o !== 0 && ap(n, l, o);
    }
  }
  function ps(e, t, n, a) {
    Qn[$l++] = e, Qn[$l++] = t, Qn[$l++] = n, Qn[$l++] = a, pc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function hc(e, t, n, a) {
    return ps(e, t, n, a), hs(e);
  }
  function ll(e, t) {
    return ps(e, null, null, t), hs(e);
  }
  function ap(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var l = !1, o = e.return; o !== null; )
      o.childLanes |= n, a = o.alternate, a !== null && (a.childLanes |= n), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (l = !0)), e = o, o = o.return;
    return e.tag === 3 ? (o = e.stateNode, l && t !== null && (l = 31 - Gt(n), e = o.hiddenUpdates, a = e[l], a === null ? e[l] = [t] : a.push(t), t.lane = n | 536870912), o) : null;
  }
  function hs(e) {
    if (50 < So)
      throw So = 0, au = null, Error(u(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Il = {};
  function wy(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xn(e, t, n, a) {
    return new wy(e, t, n, a);
  }
  function mc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Va(e, t) {
    var n = e.alternate;
    return n === null ? (n = xn(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function ip(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function ms(e, t, n, a, l, o) {
    var c = 0;
    if (a = e, typeof a == "function") mc(a) && (c = 1);
    else if (typeof a == "string")
      c = $b(
        e,
        n,
        ge.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case xt:
          return e = xn(31, n, t, l), e.elementType = xt, e.lanes = o, e;
        case J:
          return rl(n.children, l, o, t);
        case te:
          c = 8, l |= 24;
          break;
        case be:
          return e = xn(12, n, t, l | 2), e.elementType = be, e.lanes = o, e;
        case oe:
          return e = xn(13, n, t, l), e.elementType = oe, e.lanes = o, e;
        case de:
          return e = xn(19, n, t, l), e.elementType = de, e.lanes = o, e;
        case qt:
        case _:
          return e = l | 32, e = xn(30, n, t, e), e.elementType = _, e.lanes = o, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case we:
                c = 10;
                break e;
              case fe:
                c = 9;
                break e;
              case F:
                c = 11;
                break e;
              case Me:
                c = 14;
                break e;
              case Ee:
                c = 16, a = null;
                break e;
            }
          c = 29, n = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = xn(c, n, t, l), t.elementType = e, t.type = a, t.lanes = o, t;
  }
  function rl(e, t, n, a) {
    return e = xn(7, e, a, t), e.lanes = n, e;
  }
  function gc(e, t, n) {
    return e = xn(6, e, null, t), e.lanes = n, e;
  }
  function lp(e) {
    var t = xn(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function vc(e, t, n) {
    return t = xn(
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
  var rp = /* @__PURE__ */ new WeakMap();
  function Zn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = rp.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: ta(t)
      }, rp.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: ta(t)
    };
  }
  var Fl = [], Wl = 0, gs = null, eo = 0, Kn = [], Jn = 0, yi = null, ga = 1, va = "";
  function Ga(e, t) {
    Fl[Wl++] = eo, Fl[Wl++] = gs, gs = e, eo = t;
  }
  function op(e, t, n) {
    Kn[Jn++] = ga, Kn[Jn++] = va, Kn[Jn++] = yi, yi = e;
    var a = ga;
    e = va;
    var l = 32 - Gt(a) - 1;
    a &= ~(1 << l), n += 1;
    var o = 32 - Gt(t) + l;
    if (30 < o) {
      var c = l - l % 5;
      o = (a & (1 << c) - 1).toString(32), a >>= c, l -= c, ga = 1 << 32 - Gt(t) + l | n << l | a, va = o + e;
    } else
      ga = 1 << o | n << l | a, va = e;
  }
  function vs(e) {
    e.return !== null && (Ga(e, 1), op(e, 1, 0));
  }
  function yc(e) {
    for (; e === gs; )
      gs = Fl[--Wl], Fl[Wl] = null, eo = Fl[--Wl], Fl[Wl] = null;
    for (; e === yi; )
      yi = Kn[--Jn], Kn[Jn] = null, va = Kn[--Jn], Kn[Jn] = null, ga = Kn[--Jn], Kn[Jn] = null;
  }
  function sp(e, t) {
    Kn[Jn++] = ga, Kn[Jn++] = va, Kn[Jn++] = yi, ga = t.id, va = t.overflow, yi = e;
  }
  var Qt = null, ft = null, He = !1, bi = null, $n = !1, bc = Error(u(519));
  function xi(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw to(Zn(t, e)), bc;
  }
  function up(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[_t] = e, t[Ft] = a, n) {
      case "dialog":
        Ye("cancel", t), Ye("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ye("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Eo.length; n++)
          Ye(Eo[n], t);
        break;
      case "source":
        Ye("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ye("error", t), Ye("load", t);
        break;
      case "details":
        Ye("toggle", t);
        break;
      case "input":
        Ye("invalid", t), hi(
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
        Ye("invalid", t);
        break;
      case "textarea":
        Ye("invalid", t), An(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || Am(t.textContent, n) ? (a.popover != null && (Ye("beforetoggle", t), Ye("toggle", t)), a.onScroll != null && Ye("scroll", t), a.onScrollEnd != null && Ye("scrollend", t), a.onClick != null && (t.onclick = pn), t = !0) : t = !1, t || xi(e, !0);
  }
  function ys(e) {
    for (Qt = e.return; Qt; )
      switch (Qt.tag) {
        case 5:
        case 31:
        case 13:
          $n = !1;
          return;
        case 27:
        case 3:
          $n = !0;
          return;
        default:
          Qt = Qt.return;
      }
  }
  function Pl(e) {
    if (e !== Qt) return !1;
    if (!He) return ys(e), He = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || If(e.type, e.memoizedProps)), n = !n), n && ft && xi(e), ys(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      ft = $m(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      ft = $m(e);
    } else
      t === 27 ? (t = ft, Ui(e.type) ? (e = ld, ld = null, ft = e) : ft = t) : ft = Qt ? Fn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ol() {
    ft = Qt = null, He = !1;
  }
  function xc() {
    var e = bi;
    return e !== null && (_n === null ? _n = e : _n.push.apply(
      _n,
      e
    ), bi = null), e;
  }
  function to(e) {
    bi === null ? bi = [e] : bi.push(e);
  }
  var wc = Ve(null), sl = null, Xa = null;
  function wi(e, t, n) {
    Ae(wc, t._currentValue), t._currentValue = n;
  }
  function Qa(e) {
    e._currentValue = wc.current, Be(wc);
  }
  function bs(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Sc(e, t, n, a) {
    var l = e.child;
    for (l !== null && (l.return = e); l !== null; ) {
      var o = l.dependencies;
      if (o !== null) {
        var c = l.child;
        o = o.firstContext;
        e: for (; o !== null; ) {
          var h = o;
          o = l;
          for (var S = 0; S < t.length; S++)
            if (h.context === t[S]) {
              o.lanes |= n, h = o.alternate, h !== null && (h.lanes |= n), bs(
                o.return,
                n,
                e
              ), a || (c = null);
              break e;
            }
          o = h.next;
        }
      } else if (l.tag === 18) {
        if (c = l.return, c === null) throw Error(u(341));
        c.lanes |= n, o = c.alternate, o !== null && (o.lanes |= n), bs(c, n, e), c = null;
      } else
        l.tag === 13 && l.memoizedState !== null && l.memoizedState.dehydrated === null ? (l.lanes |= n, c = l.alternate, c !== null && (c.lanes |= n), bs(
          l.return,
          n,
          e
        ), c = l.child, c = c !== null ? c.sibling : null) : c = l.child;
      if (c !== null) c.return = l;
      else
        for (c = l; c !== null; ) {
          if (c === e) {
            c = null;
            break;
          }
          if (l = c.sibling, l !== null) {
            l.return = c.return, c = l;
            break;
          }
          c = c.return;
        }
      l = c;
    }
  }
  function ul(e, t, n, a) {
    e = null;
    for (var l = t, o = !1; l !== null; ) {
      if (!o) {
        if ((l.flags & 524288) !== 0) o = !0;
        else if ((l.flags & 262144) !== 0) break;
      }
      if (l.tag === 10) {
        var c = l.alternate;
        if (c === null) throw Error(u(387));
        if (c = c.memoizedProps, c !== null) {
          var h = l.type;
          Rn(l.pendingProps.value, c.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (l === rt.current) {
        if (c = l.alternate, c === null) throw Error(u(387));
        c.memoizedState.memoizedState !== l.memoizedState.memoizedState && (e !== null ? e.push(Er) : e = [Er]);
      }
      l = l.return;
    }
    return e !== null && Sc(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function xs(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Rn(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function cl(e) {
    sl = e, Xa = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function en(e) {
    return cp(sl, e);
  }
  function ws(e, t) {
    return sl === null && cl(e), cp(e, t);
  }
  function cp(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Xa === null) {
      if (e === null) throw Error(u(308));
      Xa = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Xa = Xa.next = t;
    return n;
  }
  var Sy = typeof AbortController < "u" ? AbortController : function() {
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
  }, _y = i.unstable_scheduleCallback, Ey = i.unstable_NormalPriority, Dt = {
    $$typeof: we,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function _c() {
    return {
      controller: new Sy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function no(e) {
    e.refCount--, e.refCount === 0 && _y(Ey, function() {
      e.controller.abort();
    });
  }
  function fp(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var ao = null;
  function Ty(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var io = null, Ec = 0, fl = 0, er = null;
  function zy(e, t) {
    if (io === null) {
      var n = io = [];
      Ec = 0, fl = Lf(), er = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Ec++, t.then(dp, dp), t;
  }
  function dp() {
    if (--Ec === 0 && (ao = null, io !== null)) {
      er !== null && (er.status = "fulfilled");
      var e = io;
      io = null, fl = 0, er = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Cy(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(l) {
        n.push(l);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var l = 0; l < n.length; l++) (0, n[l])(t);
      },
      function(l) {
        for (a.status = "rejected", a.reason = l, l = 0; l < n.length; l++)
          (0, n[l])(void 0);
      }
    ), a;
  }
  var pp = ae.S;
  ae.S = function(e, t) {
    if (lm = It(), typeof t == "object" && t !== null && typeof t.then == "function" && zy(e, t), ao !== null)
      for (var n = yr; n !== null; )
        fp(n, ao), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = yr; a !== null; )
        fp(a, n), a = a.next;
      if (fl !== 0) {
        a = ao, a === null && (a = ao = []);
        for (var l = 0; l < n.length; l++) {
          var o = n[l];
          a.indexOf(o) === -1 && a.push(o);
        }
      }
    }
    pp !== null && pp(e, t);
  };
  var dl = Ve(null);
  function Tc() {
    var e = dl.current;
    return e !== null ? e : ct.pooledCache;
  }
  function Ss(e, t) {
    t === null ? Ae(dl, dl.current) : Ae(dl, t.pool);
  }
  function hp() {
    var e = Tc();
    return e === null ? null : { parent: Dt._currentValue, pool: e };
  }
  var tr = Error(u(460)), zc = Error(u(474)), _s = Error(u(542)), Es = { then: function() {
  } };
  function mp(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function gp(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(pn, pn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, yp(e), e === void 0 && !("reason" in t) ? Error(u(600)) : e;
      default:
        if (typeof t.status == "string") t.then(pn, pn);
        else {
          if (e = ct, e !== null && 100 < e.shellSuspendCounter)
            throw Error(u(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var l = t;
                l.status = "fulfilled", l.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var l = t;
                l.status = "rejected", l.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, yp(e), e;
        }
        throw hl = t, tr;
    }
  }
  function pl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (hl = n, tr) : n;
    }
  }
  var hl = null;
  function vp() {
    if (hl === null) throw Error(u(459));
    var e = hl;
    return hl = null, e;
  }
  function yp(e) {
    if (e === tr || e === _s)
      throw Error(u(483));
  }
  var nr = null, lo = 0;
  function Ts(e) {
    var t = lo;
    return lo += 1, nr === null && (nr = []), gp(nr, e, t);
  }
  function Si(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function zs(e, t) {
    throw t.$$typeof === $ ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function bp(e) {
    function t(A, T) {
      if (e) {
        var R = A.deletions;
        R === null ? (A.deletions = [T], A.flags |= 16) : R.push(T);
      }
    }
    function n(A, T) {
      if (!e) return null;
      for (; T !== null; )
        t(A, T), T = T.sibling;
      return null;
    }
    function a(A) {
      for (var T = /* @__PURE__ */ new Map(); A !== null; )
        A.key === null ? T.set(A.index, A) : T.set(A.key, A), A = A.sibling;
      return T;
    }
    function l(A, T) {
      return A = Va(A, T), A.index = 0, A.sibling = null, A;
    }
    function o(A, T, R) {
      return A.index = R, e ? (R = A.alternate, R !== null ? (R = R.index, R < T ? (A.flags |= 2, T) : R) : (A.flags |= 134217730, T)) : (A.flags |= 1048576, T);
    }
    function c(A) {
      return e && A.alternate === null && (A.flags |= 134217730), A;
    }
    function h(A, T, R, V) {
      return T === null || T.tag !== 6 ? (T = gc(R, A.mode, V), T.return = A, T) : (T = l(T, R), T.return = A, T);
    }
    function S(A, T, R, V) {
      var re = R.type;
      return re === J ? (A = H(
        A,
        T,
        R.props.children,
        V,
        R.key
      ), Si(A, R), A) : T !== null && (T.elementType === re || typeof re == "object" && re !== null && re.$$typeof === Ee && pl(re) === T.type) ? (T = l(T, R.props), Si(T, R), T.return = A, T) : (T = ms(
        R.type,
        R.key,
        R.props,
        null,
        A.mode,
        V
      ), Si(T, R), T.return = A, T);
    }
    function O(A, T, R, V) {
      return T === null || T.tag !== 4 || T.stateNode.containerInfo !== R.containerInfo || T.stateNode.implementation !== R.implementation ? (T = vc(R, A.mode, V), T.return = A, T) : (T = l(T, R.children || []), T.return = A, T);
    }
    function H(A, T, R, V, re) {
      return T === null || T.tag !== 7 ? (T = rl(
        R,
        A.mode,
        V,
        re
      ), T.return = A, T) : (T = l(T, R), T.return = A, T);
    }
    function G(A, T, R) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return T = gc(
          "" + T,
          A.mode,
          R
        ), T.return = A, T;
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case ee:
            return R = ms(
              T.type,
              T.key,
              T.props,
              null,
              A.mode,
              R
            ), Si(R, T), R.return = A, R;
          case W:
            return T = vc(
              T,
              A.mode,
              R
            ), T.return = A, T;
          case Ee:
            return T = pl(T), G(A, T, R);
        }
        if (Se(T) || ue(T))
          return T = rl(
            T,
            A.mode,
            R,
            null
          ), T.return = A, T;
        if (typeof T.then == "function")
          return G(A, Ts(T), R);
        if (T.$$typeof === we)
          return G(
            A,
            ws(A, T),
            R
          );
        zs(A, T);
      }
      return null;
    }
    function N(A, T, R, V) {
      var re = T !== null ? T.key : null;
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return re !== null ? null : h(A, T, "" + R, V);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case ee:
            return R.key === re ? S(A, T, R, V) : null;
          case W:
            return R.key === re ? O(A, T, R, V) : null;
          case Ee:
            return R = pl(R), N(A, T, R, V);
        }
        if (Se(R) || ue(R))
          return re !== null ? null : H(A, T, R, V, null);
        if (typeof R.then == "function")
          return N(
            A,
            T,
            Ts(R),
            V
          );
        if (R.$$typeof === we)
          return N(
            A,
            T,
            ws(A, R),
            V
          );
        zs(A, R);
      }
      return null;
    }
    function D(A, T, R, V, re) {
      if (typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint")
        return A = A.get(R) || null, h(T, A, "" + V, re);
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case ee:
            return A = A.get(
              V.key === null ? R : V.key
            ) || null, S(T, A, V, re);
          case W:
            return A = A.get(
              V.key === null ? R : V.key
            ) || null, O(T, A, V, re);
          case Ee:
            return V = pl(V), D(
              A,
              T,
              R,
              V,
              re
            );
        }
        if (Se(V) || ue(V))
          return A = A.get(R) || null, H(T, A, V, re, null);
        if (typeof V.then == "function")
          return D(
            A,
            T,
            R,
            Ts(V),
            re
          );
        if (V.$$typeof === we)
          return D(
            A,
            T,
            R,
            ws(T, V),
            re
          );
        zs(T, V);
      }
      return null;
    }
    function P(A, T, R, V) {
      for (var re = null, Xe = null, me = T, _e = T = 0, Bt = null; me !== null && _e < R.length; _e++) {
        me.index > _e ? (Bt = me, me = null) : Bt = me.sibling;
        var $e = N(
          A,
          me,
          R[_e],
          V
        );
        if ($e === null) {
          me === null && (me = Bt);
          break;
        }
        e && me && $e.alternate === null && t(A, me), T = o($e, T, _e), Xe === null ? re = $e : Xe.sibling = $e, Xe = $e, me = Bt;
      }
      if (_e === R.length)
        return n(A, me), He && Ga(A, _e), re;
      if (me === null) {
        for (; _e < R.length; _e++)
          me = G(A, R[_e], V), me !== null && (T = o(
            me,
            T,
            _e
          ), Xe === null ? re = me : Xe.sibling = me, Xe = me);
        return He && Ga(A, _e), re;
      }
      for (me = a(me); _e < R.length; _e++)
        Bt = D(
          me,
          A,
          _e,
          R[_e],
          V
        ), Bt !== null && (e && ($e = Bt.alternate, $e !== null && me.delete($e.key === null ? _e : $e.key)), T = o(
          Bt,
          T,
          _e
        ), Xe === null ? re = Bt : Xe.sibling = Bt, Xe = Bt);
      return e && me.forEach(function(Li) {
        return t(A, Li);
      }), He && Ga(A, _e), re;
    }
    function pe(A, T, R, V) {
      if (R == null) throw Error(u(151));
      for (var re = null, Xe = null, me = T, _e = T = 0, Bt = null, $e = R.next(); me !== null && !$e.done; _e++, $e = R.next()) {
        me.index > _e ? (Bt = me, me = null) : Bt = me.sibling;
        var Li = N(A, me, $e.value, V);
        if (Li === null) {
          me === null && (me = Bt);
          break;
        }
        e && me && Li.alternate === null && t(A, me), T = o(Li, T, _e), Xe === null ? re = Li : Xe.sibling = Li, Xe = Li, me = Bt;
      }
      if ($e.done)
        return n(A, me), He && Ga(A, _e), re;
      if (me === null) {
        for (; !$e.done; _e++, $e = R.next())
          $e = G(A, $e.value, V), $e !== null && (T = o($e, T, _e), Xe === null ? re = $e : Xe.sibling = $e, Xe = $e);
        return He && Ga(A, _e), re;
      }
      for (me = a(me); !$e.done; _e++, $e = R.next())
        $e = D(me, A, _e, $e.value, V), $e !== null && (e && (Bt = $e.alternate, Bt !== null && me.delete(
          Bt.key === null ? _e : Bt.key
        )), T = o($e, T, _e), Xe === null ? re = $e : Xe.sibling = $e, Xe = $e);
      return e && me.forEach(function(ox) {
        return t(A, ox);
      }), He && Ga(A, _e), re;
    }
    function ke(A, T, R, V) {
      if (typeof R == "object" && R !== null && R.type === J && R.key === null && R.props.ref === void 0 && (R = R.props.children), typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case ee:
            e: {
              for (var re = R.key; T !== null; ) {
                if (T.key === re) {
                  if (re = R.type, re === J) {
                    if (T.tag === 7) {
                      n(
                        A,
                        T.sibling
                      ), V = l(
                        T,
                        R.props.children
                      ), Si(V, R), V.return = A, A = V;
                      break e;
                    }
                  } else if (T.elementType === re || typeof re == "object" && re !== null && re.$$typeof === Ee && pl(re) === T.type) {
                    n(
                      A,
                      T.sibling
                    ), V = l(T, R.props), Si(V, R), V.return = A, A = V;
                    break e;
                  }
                  n(A, T);
                  break;
                } else t(A, T);
                T = T.sibling;
              }
              R.type === J ? (V = rl(
                R.props.children,
                A.mode,
                V,
                R.key
              ), Si(V, R), V.return = A, A = V) : (V = ms(
                R.type,
                R.key,
                R.props,
                null,
                A.mode,
                V
              ), Si(V, R), V.return = A, A = V);
            }
            return c(A);
          case W:
            e: {
              for (re = R.key; T !== null; ) {
                if (T.key === re)
                  if (T.tag === 4 && T.stateNode.containerInfo === R.containerInfo && T.stateNode.implementation === R.implementation) {
                    n(
                      A,
                      T.sibling
                    ), V = l(T, R.children || []), V.return = A, A = V;
                    break e;
                  } else {
                    n(A, T);
                    break;
                  }
                else t(A, T);
                T = T.sibling;
              }
              V = vc(R, A.mode, V), V.return = A, A = V;
            }
            return c(A);
          case Ee:
            return R = pl(R), ke(
              A,
              T,
              R,
              V
            );
        }
        if (Se(R))
          return P(
            A,
            T,
            R,
            V
          );
        if (ue(R)) {
          if (re = ue(R), typeof re != "function") throw Error(u(150));
          return R = re.call(R), pe(
            A,
            T,
            R,
            V
          );
        }
        if (typeof R.then == "function")
          return ke(
            A,
            T,
            Ts(R),
            V
          );
        if (R.$$typeof === we)
          return ke(
            A,
            T,
            ws(A, R),
            V
          );
        zs(A, R);
      }
      return typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint" ? (R = "" + R, T !== null && T.tag === 6 ? (n(A, T.sibling), V = l(T, R), V.return = A, A = V) : (n(A, T), V = gc(R, A.mode, V), V.return = A, A = V), c(A)) : n(A, T);
    }
    return function(A, T, R, V) {
      try {
        lo = 0;
        var re = ke(
          A,
          T,
          R,
          V
        );
        return nr = null, re;
      } catch (me) {
        if (me === tr || me === _s) throw me;
        var Xe = xn(29, me, null, A.mode);
        return Xe.lanes = V, Xe.return = A, Xe;
      }
    };
  }
  var ml = bp(!0), xp = bp(!1), _i = !1;
  function Cc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Nc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Ei(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ti(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Pe & 2) !== 0) {
      var l = a.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), a.pending = t, t = hs(e), ap(e, null, n), t;
    }
    return ps(e, a, t, n), hs(e);
  }
  function ro(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Hl(e, n);
    }
  }
  function jc(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var l = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var c = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          o === null ? l = o = c : o = o.next = c, n = n.next;
        } while (n !== null);
        o === null ? l = o = t : o = o.next = t;
      } else l = o = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: o,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Ac = !1;
  function oo() {
    if (Ac) {
      var e = er;
      if (e !== null) throw e;
    }
  }
  function so(e, t, n, a) {
    Ac = !1;
    var l = e.updateQueue;
    _i = !1;
    var o = l.firstBaseUpdate, c = l.lastBaseUpdate, h = l.shared.pending;
    if (h !== null) {
      l.shared.pending = null;
      var S = h, O = S.next;
      S.next = null, c === null ? o = O : c.next = O, c = S;
      var H = e.alternate;
      H !== null && (H = H.updateQueue, h = H.lastBaseUpdate, h !== c && (h === null ? H.firstBaseUpdate = O : h.next = O, H.lastBaseUpdate = S));
    }
    if (o !== null) {
      var G = l.baseState;
      c = 0, H = O = S = null, h = o;
      do {
        var N = h.lane & -536870913, D = N !== h.lane;
        if (D ? (Ge & N) === N : (a & N) === N) {
          N !== 0 && N === fl && (Ac = !0), H !== null && (H = H.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var P = e, pe = h;
            N = t;
            var ke = n;
            switch (pe.tag) {
              case 1:
                if (P = pe.payload, typeof P == "function") {
                  G = P.call(ke, G, N);
                  break e;
                }
                G = P;
                break e;
              case 3:
                P.flags = P.flags & -65537 | 128;
              case 0:
                if (P = pe.payload, N = typeof P == "function" ? P.call(ke, G, N) : P, N == null) break e;
                G = X({}, G, N);
                break e;
              case 2:
                _i = !0;
            }
          }
          N = h.callback, N !== null && (e.flags |= 64, D && (e.flags |= 8192), D = l.callbacks, D === null ? l.callbacks = [N] : D.push(N));
        } else
          D = {
            lane: N,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, H === null ? (O = H = D, S = G) : H = H.next = D, c |= N;
        if (h = h.next, h === null) {
          if (h = l.shared.pending, h === null)
            break;
          D = h, h = D.next, D.next = null, l.lastBaseUpdate = D, l.shared.pending = null;
        }
      } while (!0);
      H === null && (S = G), l.baseState = S, l.firstBaseUpdate = O, l.lastBaseUpdate = H, o === null && (l.shared.lanes = 0), Mi |= c, e.lanes = c, e.memoizedState = G;
    }
  }
  function wp(e, t) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(t);
  }
  function Sp(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        wp(n[e], t);
  }
  var zi = Ve(null), Cs = Ve(0);
  function _p(e, t) {
    e = Ia, Ae(Cs, e), Ae(zi, t), Ia = e | t.baseLanes;
  }
  function Oc() {
    Ae(Cs, Ia), Ae(zi, zi.current);
  }
  function Mc() {
    Ia = Cs.current, Be(zi), Be(Cs);
  }
  var tn = Ve(null), fn = null;
  function Ci(e) {
    var t = e.alternate;
    Ae(nn, nn.current & 1), Ae(tn, e), fn === null && (t === null || zi.current !== null || t.memoizedState !== null) && (fn = e);
  }
  function Rc(e) {
    Ae(nn, nn.current), Ae(tn, e), fn === null && (fn = e);
  }
  function Ep(e) {
    e.tag === 22 ? (Ae(nn, nn.current), Ae(tn, e), fn === null && (fn = e)) : Ni();
  }
  function Ni() {
    Ae(nn, nn.current), Ae(tn, tn.current);
  }
  function kn(e) {
    Be(tn), fn === e && (fn = null), Be(nn);
  }
  var nn = Ve(0);
  function uo(e, t) {
    Ae(tn, tn.current), Ae(nn, t);
  }
  function kc(e) {
    Be(nn), Be(tn), fn === e && (fn = null);
  }
  function Ns(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || ad(n) || id(n)))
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
  var Za = 0, Re = null, st = null, Ut = null, js = !1, ar = !1, gl = !1, As = 0, co = 0, ir = null, Ny = 0;
  function Nt() {
    throw Error(u(321));
  }
  function Dc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Rn(e[n], t[n])) return !1;
    return !0;
  }
  function Uc(e, t, n, a, l, o) {
    return Za = o, Re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ae.H = e === null || e.memoizedState === null ? oh : sh, gl = !1, o = n(a, l), gl = !1, ar && (o = zp(
      t,
      n,
      a,
      l
    )), Tp(e), o;
  }
  function Tp(e) {
    ae.H = Hs;
    var t = st !== null && st.next !== null;
    if (Za = 0, Ut = st = Re = null, js = !1, co = 0, ir = null, t) throw Error(u(300));
    e === null || Ht || (e = e.dependencies, e !== null && xs(e) && (Ht = !0));
  }
  function zp(e, t, n, a) {
    Re = e;
    var l = 0;
    do {
      if (ar && (ir = null), co = 0, ar = !1, 25 <= l) throw Error(u(301));
      if (l += 1, Ut = st = null, e.updateQueue != null) {
        var o = e.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      ae.H = Uy, o = t(n, a);
    } while (ar);
    return o;
  }
  function jy() {
    var e = ae.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? fo(t) : t, e = e.useState()[0], (st !== null ? st.memoizedState : null) !== e && (Re.flags |= 1024), t;
  }
  function Hc() {
    var e = As !== 0;
    return As = 0, e;
  }
  function Bc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function qc(e) {
    if (js) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      js = !1;
    }
    Za = 0, Ut = st = Re = null, ar = !1, co = As = 0, ir = null;
  }
  function mn() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ut === null ? Re.memoizedState = Ut = e : Ut = Ut.next = e, Ut;
  }
  function Ot() {
    if (st === null) {
      var e = Re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = st.next;
    var t = Ut === null ? Re.memoizedState : Ut.next;
    if (t !== null)
      Ut = t, st = e;
    else {
      if (e === null)
        throw Re.alternate === null ? Error(u(467)) : Error(u(310));
      st = e, e = {
        memoizedState: st.memoizedState,
        baseState: st.baseState,
        baseQueue: st.baseQueue,
        queue: st.queue,
        next: null
      }, Ut === null ? Re.memoizedState = Ut = e : Ut = Ut.next = e;
    }
    return Ut;
  }
  function Os() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function fo(e) {
    var t = co;
    return co += 1, ir === null && (ir = []), e = gp(ir, e, t), t = Re, (Ut === null ? t.memoizedState : Ut.next) === null && (t = t.alternate, ae.H = t === null || t.memoizedState === null ? oh : sh), e;
  }
  function Ms(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return fo(e);
      if (e.$$typeof === L) return;
      if (e.$$typeof === we) return en(e);
    }
    throw Error(u(438, String(e)));
  }
  function Yc(e) {
    var t = null, n = Re.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = Re.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(l) {
          return l.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Os(), Re.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = $t;
    return t.index++, n;
  }
  function Ka(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Rs(e) {
    var t = Ot();
    return Lc(t, st, e);
  }
  function Lc(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = n;
    var l = e.baseQueue, o = a.pending;
    if (o !== null) {
      if (l !== null) {
        var c = l.next;
        l.next = o.next, o.next = c;
      }
      t.baseQueue = l = o, a.pending = null;
    }
    if (o = e.baseState, l === null) e.memoizedState = o;
    else {
      t = l.next;
      var h = c = null, S = null, O = t, H = !1;
      do {
        var G = O.lane & -536870913;
        if (G !== O.lane ? (Ge & G) === G : (Za & G) === G) {
          var N = O.revertLane;
          if (N === 0)
            S !== null && (S = S.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }), G === fl && (H = !0);
          else if ((Za & N) === N) {
            O = O.next, N === fl && (H = !0);
            continue;
          } else
            G = {
              lane: 0,
              revertLane: O.revertLane,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }, S === null ? (h = S = G, c = o) : S = S.next = G, Re.lanes |= N, Mi |= N;
          G = O.action, gl && n(o, G), o = O.hasEagerState ? O.eagerState : n(o, G);
        } else
          N = {
            lane: G,
            revertLane: O.revertLane,
            gesture: O.gesture,
            action: O.action,
            hasEagerState: O.hasEagerState,
            eagerState: O.eagerState,
            next: null
          }, S === null ? (h = S = N, c = o) : S = S.next = N, Re.lanes |= G, Mi |= G;
        O = O.next;
      } while (O !== null && O !== t);
      if (S === null ? c = o : S.next = h, !Rn(o, e.memoizedState) && (Ht = !0, H && (n = er, n !== null)))
        throw n;
      e.memoizedState = o, e.baseState = c, e.baseQueue = S, a.lastRenderedState = o;
    }
    return l === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Vc(e) {
    var t = Ot(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, l = n.pending, o = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var c = l = l.next;
      do
        o = e(o, c.action), c = c.next;
      while (c !== l);
      Rn(o, t.memoizedState) || (Ht = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, a];
  }
  function Cp(e, t, n) {
    var a = Re, l = Ot(), o = He;
    if (o) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else n = t();
    var c = !Rn(
      (st || l).memoizedState,
      n
    );
    if (c && (l.memoizedState = n, Ht = !0), l = l.queue, Qc(Ap.bind(null, a, l, e), [
      e
    ]), e = l.getSnapshot !== t || c || Ut !== null && (Ut.memoizedState.tag & 1) !== 0, lr(
      e ? 9 : 8,
      { destroy: void 0 },
      jp.bind(null, a, l, n, t),
      null
    ), e) {
      if (a.flags |= 2048, ct === null) throw Error(u(349));
      o || (Za & 127) !== 0 || Np(a, t, n);
    }
    return n;
  }
  function Np(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Re.updateQueue, t === null ? (t = Os(), Re.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function jp(e, t, n, a) {
    t.value = n, t.getSnapshot = a, Op(t) && Mp(e);
  }
  function Ap(e, t, n) {
    return n(function() {
      Op(t) && Mp(e);
    });
  }
  function Op(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Rn(e, n);
    } catch {
      return !0;
    }
  }
  function Mp(e) {
    var t = ll(e, 2);
    t !== null && En(t, e, 2);
  }
  function Gc(e) {
    var t = mn();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), gl) {
        Mt(!0);
        try {
          n();
        } finally {
          Mt(!1);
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
  function Rp(e, t, n, a) {
    return e.baseState = n, Lc(
      e,
      st,
      typeof a == "function" ? a : Ka
    );
  }
  function Ay(e, t, n, a, l) {
    if (Us(e)) throw Error(u(485));
    if (e = t.action, e !== null) {
      var o = {
        payload: l,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          o.listeners.push(c);
        }
      };
      ae.T !== null ? n(!0) : o.isTransition = !1, a(o), n = t.pending, n === null ? (o.next = t.pending = o, kp(t, o)) : (o.next = n.next, t.pending = n.next = o);
    }
  }
  function kp(e, t) {
    var n = t.action, a = t.payload, l = e.state;
    if (t.isTransition) {
      var o = ae.T, c = {};
      c.types = o !== null ? o.types : null, ae.T = c;
      try {
        var h = n(l, a), S = ae.S;
        S !== null && S(c, h), Dp(e, t, h);
      } catch (O) {
        Xc(e, t, O);
      } finally {
        o !== null && c.types !== null && (o.types = c.types), ae.T = o;
      }
    } else
      try {
        o = n(l, a), Dp(e, t, o);
      } catch (O) {
        Xc(e, t, O);
      }
  }
  function Dp(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Up(e, t, a);
      },
      function(a) {
        return Xc(e, t, a);
      }
    ) : Up(e, t, n);
  }
  function Up(e, t, n) {
    t.status = "fulfilled", t.value = n, Hp(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, kp(e, n)));
  }
  function Xc(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, Hp(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Hp(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Bp(e, t) {
    return t;
  }
  function qp(e, t) {
    if (He) {
      var n = ct.formState;
      if (n !== null) {
        e: {
          var a = Re;
          if (He) {
            if (ft) {
              t: {
                for (var l = ft, o = $n; l.nodeType !== 8; ) {
                  if (!o) {
                    l = null;
                    break t;
                  }
                  if (l = Fn(
                    l.nextSibling
                  ), l === null) {
                    l = null;
                    break t;
                  }
                }
                o = l.data, l = o === "F!" || o === "F" ? l : null;
              }
              if (l) {
                ft = Fn(
                  l.nextSibling
                ), a = l.data === "F!";
                break e;
              }
            }
            xi(a);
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
      lastRenderedReducer: Bp,
      lastRenderedState: t
    }, n.queue = a, n = ih.bind(
      null,
      Re,
      a
    ), a.dispatch = n, a = Gc(!1), o = Ic.bind(
      null,
      Re,
      !1,
      a.queue
    ), a = mn(), l = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = l, n = Ay.bind(
      null,
      Re,
      l,
      o,
      n
    ), l.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Yp(e) {
    var t = Ot();
    return Lp(t, st, e);
  }
  function Lp(e, t, n) {
    if (t = Lc(
      e,
      t,
      Bp
    )[0], e = Rs(Ka)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = fo(t);
      } catch (c) {
        throw c === tr ? _s : c;
      }
    else a = t;
    t = Ot();
    var l = t.queue, o = l.dispatch;
    return n !== t.memoizedState && (Re.flags |= 2048, lr(
      9,
      { destroy: void 0 },
      Oy.bind(null, l, n),
      null
    )), [a, o, e];
  }
  function Oy(e, t) {
    e.action = t;
  }
  function Vp(e) {
    var t = Ot(), n = st;
    if (n !== null)
      return Lp(t, n, e);
    Ot(), t = t.memoizedState, n = Ot();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function lr(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = Re.updateQueue, t === null && (t = Os(), Re.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Gp() {
    return Ot().memoizedState;
  }
  function ks(e, t, n, a) {
    var l = mn();
    Re.flags |= e, l.memoizedState = lr(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function Ds(e, t, n, a) {
    var l = Ot();
    a = a === void 0 ? null : a;
    var o = l.memoizedState.inst;
    st !== null && a !== null && Dc(a, st.memoizedState.deps) ? l.memoizedState = lr(t, o, n, a) : (Re.flags |= e, l.memoizedState = lr(
      1 | t,
      o,
      n,
      a
    ));
  }
  function Xp(e, t) {
    ks(8390656, 8, e, t);
  }
  function Qc(e, t) {
    Ds(2048, 8, e, t);
  }
  function My(e) {
    Re.flags |= 4;
    var t = Re.updateQueue;
    if (t === null)
      t = Os(), Re.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Qp(e) {
    var t = Ot().memoizedState;
    return My({ ref: t, nextImpl: e }), function() {
      if ((Pe & 2) !== 0) throw Error(u(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Zp(e, t) {
    return Ds(4, 2, e, t);
  }
  function Kp(e, t) {
    return Ds(4, 4, e, t);
  }
  function Jp(e, t) {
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
  function $p(e, t, n) {
    n = n != null ? n.concat([e]) : null, Ds(4, 4, Jp.bind(null, t, e), n);
  }
  function Zc() {
  }
  function Ip(e, t) {
    var n = Ot();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Dc(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function Fp(e, t) {
    var n = Ot();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Dc(t, a[1]))
      return a[0];
    if (a = e(), gl) {
      Mt(!0);
      try {
        e();
      } finally {
        Mt(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function Kc(e, t, n) {
    return n === void 0 || (Za & 1073741824) !== 0 && (Ge & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = om(), Re.lanes |= e, Mi |= e, n);
  }
  function Wp(e, t, n, a) {
    return Rn(n, t) ? n : zi.current !== null ? (e = Kc(e, n, a), Rn(e, t) || (Ht = !0), e) : (Za & 106) === 0 || (Za & 1073741824) !== 0 && (Ge & 261930) === 0 ? (Ht = !0, e.memoizedState = n) : (e = om(), Re.lanes |= e, Mi |= e, t);
  }
  function Pp(e, t, n, a, l) {
    var o = ce.p;
    ce.p = o !== 0 && 8 > o ? o : 8;
    var c = ae.T, h = {};
    h.types = c !== null ? c.types : null, ae.T = h, Ic(e, !1, t, n);
    try {
      var S = l(), O = ae.S;
      if (O !== null && O(h, S), S !== null && typeof S == "object" && typeof S.then == "function") {
        var H = Cy(
          S,
          a
        );
        po(
          e,
          t,
          H,
          Bn(e)
        );
      } else
        po(
          e,
          t,
          a,
          Bn(e)
        );
    } catch (G) {
      po(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: G },
        Bn()
      );
    } finally {
      ce.p = o, c !== null && h.types !== null && (c.types = h.types), ae.T = c;
    }
  }
  function Ry() {
  }
  function Jc(e, t, n, a) {
    if (e.tag !== 5) throw Error(u(476));
    var l = eh(e).queue;
    Pp(
      e,
      l,
      t,
      zt,
      n === null ? Ry : function() {
        return th(e), n(a);
      }
    );
  }
  function eh(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: zt,
      baseState: zt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ka,
        lastRenderedState: zt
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
  function th(e) {
    var t = eh(e);
    t.next === null && (t = e.alternate.memoizedState), po(
      e,
      t.next.queue,
      {},
      Bn()
    );
  }
  function $c() {
    return en(Er);
  }
  function nh() {
    return Ot().memoizedState;
  }
  function ah() {
    return Ot().memoizedState;
  }
  function ky(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Bn();
          e = Ei(n);
          var a = Ti(t, e, n);
          a !== null && (En(a, t, n), ro(a, t, n)), t = { cache: _c() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Dy(e, t, n) {
    var a = Bn();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Us(e) ? lh(t, n) : (n = hc(e, t, n, a), n !== null && (En(n, e, a), rh(n, t, a)));
  }
  function ih(e, t, n) {
    var a = Bn();
    po(e, t, n, a);
  }
  function po(e, t, n, a) {
    var l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Us(e)) lh(t, l);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null))
        try {
          var c = t.lastRenderedState, h = o(c, n);
          if (l.hasEagerState = !0, l.eagerState = h, Rn(h, c))
            return ps(e, t, l, 0), ct === null && ds(), !1;
        } catch {
        }
      if (n = hc(e, t, l, a), n !== null)
        return En(n, e, a), rh(n, t, a), !0;
    }
    return !1;
  }
  function Ic(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: Lf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Us(e)) {
      if (t) throw Error(u(479));
    } else
      t = hc(
        e,
        n,
        a,
        2
      ), t !== null && En(t, e, 2);
  }
  function Us(e) {
    var t = e.alternate;
    return e === Re || t !== null && t === Re;
  }
  function lh(e, t) {
    ar = js = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function rh(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Hl(e, n);
    }
  }
  var Hs = {
    readContext: en,
    use: Ms,
    useCallback: Nt,
    useContext: Nt,
    useEffect: Nt,
    useImperativeHandle: Nt,
    useLayoutEffect: Nt,
    useInsertionEffect: Nt,
    useMemo: Nt,
    useReducer: Nt,
    useRef: Nt,
    useState: Nt,
    useDebugValue: Nt,
    useDeferredValue: Nt,
    useTransition: Nt,
    useSyncExternalStore: Nt,
    useId: Nt,
    useHostTransitionStatus: Nt,
    useFormState: Nt,
    useActionState: Nt,
    useOptimistic: Nt,
    useMemoCache: Nt,
    useCacheRefresh: Nt,
    useEffectEvent: Nt
  }, oh = {
    readContext: en,
    use: Ms,
    useCallback: function(e, t) {
      return mn().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: en,
    useEffect: Xp,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, ks(
        4194308,
        4,
        Jp.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return ks(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      ks(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = mn();
      t = t === void 0 ? null : t;
      var a = e();
      if (gl) {
        Mt(!0);
        try {
          e();
        } finally {
          Mt(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = mn();
      if (n !== void 0) {
        var l = n(t);
        if (gl) {
          Mt(!0);
          try {
            n(t);
          } finally {
            Mt(!1);
          }
        }
      } else l = t;
      return a.memoizedState = a.baseState = l, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: l
      }, a.queue = e, e = e.dispatch = Dy.bind(
        null,
        Re,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = mn();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Gc(e);
      var t = e.queue, n = ih.bind(null, Re, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: Zc,
    useDeferredValue: function(e, t) {
      var n = mn();
      return Kc(n, e, t);
    },
    useTransition: function() {
      var e = Gc(!1);
      return e = Pp.bind(
        null,
        Re,
        e.queue,
        !0,
        !1
      ), mn().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = Re, l = mn();
      if (He) {
        if (n === void 0)
          throw Error(u(407));
        n = n();
      } else {
        if (n = t(), ct === null)
          throw Error(u(349));
        (Ge & 127) !== 0 || Np(a, t, n);
      }
      l.memoizedState = n;
      var o = { value: n, getSnapshot: t };
      return l.queue = o, Xp(Ap.bind(null, a, o, e), [
        e
      ]), a.flags |= 2048, lr(
        9,
        { destroy: void 0 },
        jp.bind(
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
      var e = mn(), t = ct.identifierPrefix;
      if (He) {
        var n = va, a = ga;
        n = (a & ~(1 << 32 - Gt(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = As++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = Ny++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: $c,
    useFormState: qp,
    useActionState: qp,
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
      return t.queue = n, t = Ic.bind(
        null,
        Re,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: Yc,
    useCacheRefresh: function() {
      return mn().memoizedState = ky.bind(
        null,
        Re
      );
    },
    useEffectEvent: function(e) {
      var t = mn(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Pe & 2) !== 0)
          throw Error(u(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, sh = {
    readContext: en,
    use: Ms,
    useCallback: Ip,
    useContext: en,
    useEffect: Qc,
    useImperativeHandle: $p,
    useInsertionEffect: Zp,
    useLayoutEffect: Kp,
    useMemo: Fp,
    useReducer: Rs,
    useRef: Gp,
    useState: function() {
      return Rs(Ka);
    },
    useDebugValue: Zc,
    useDeferredValue: function(e, t) {
      var n = Ot();
      return Wp(
        n,
        st.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Rs(Ka)[0], t = Ot().memoizedState;
      return [
        typeof e == "boolean" ? e : fo(e),
        t
      ];
    },
    useSyncExternalStore: Cp,
    useId: nh,
    useHostTransitionStatus: $c,
    useFormState: Yp,
    useActionState: Yp,
    useOptimistic: function(e, t) {
      var n = Ot();
      return Rp(n, st, e, t);
    },
    useMemoCache: Yc,
    useCacheRefresh: ah,
    useEffectEvent: Qp
  }, Uy = {
    readContext: en,
    use: Ms,
    useCallback: Ip,
    useContext: en,
    useEffect: Qc,
    useImperativeHandle: $p,
    useInsertionEffect: Zp,
    useLayoutEffect: Kp,
    useMemo: Fp,
    useReducer: Vc,
    useRef: Gp,
    useState: function() {
      return Vc(Ka);
    },
    useDebugValue: Zc,
    useDeferredValue: function(e, t) {
      var n = Ot();
      return st === null ? Kc(n, e, t) : Wp(
        n,
        st.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Vc(Ka)[0], t = Ot().memoizedState;
      return [
        typeof e == "boolean" ? e : fo(e),
        t
      ];
    },
    useSyncExternalStore: Cp,
    useId: nh,
    useHostTransitionStatus: $c,
    useFormState: Vp,
    useActionState: Vp,
    useOptimistic: function(e, t) {
      var n = Ot();
      return st !== null ? Rp(n, st, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Yc,
    useCacheRefresh: ah,
    useEffectEvent: Qp
  };
  function Fc(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : X({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Wc = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Bn(), l = Ei(a);
      l.payload = t, n != null && (l.callback = n), t = Ti(e, l, a), t !== null && (En(t, e, a), ro(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Bn(), l = Ei(a);
      l.tag = 1, l.payload = t, n != null && (l.callback = n), t = Ti(e, l, a), t !== null && (En(t, e, a), ro(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Bn(), a = Ei(n);
      a.tag = 2, t != null && (a.callback = t), t = Ti(e, a, n), t !== null && (En(t, e, n), ro(t, e, n));
    }
  };
  function uh(e, t, n, a, l, o, c) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, o, c) : t.prototype && t.prototype.isPureReactComponent ? !Wr(n, a) || !Wr(l, o) : !0;
  }
  function ch(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && Wc.enqueueReplaceState(t, t.state, null);
  }
  function vl(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = X({}, n));
      for (var l in e)
        n[l] === void 0 && (n[l] = e[l]);
    }
    return n;
  }
  function fh(e) {
    fs(e);
  }
  function dh(e) {
    console.error(e);
  }
  function ph(e) {
    fs(e);
  }
  function Bs(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function hh(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Pc(e, t, n) {
    return n = Ei(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Bs(e, t);
    }, n;
  }
  function mh(e) {
    return e = Ei(e), e.tag = 3, e;
  }
  function gh(e, t, n, a) {
    var l = n.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var o = a.value;
      e.payload = function() {
        return l(o);
      }, e.callback = function() {
        hh(t, n, a);
      };
    }
    var c = n.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (e.callback = function() {
      hh(t, n, a), typeof l != "function" && (Ri === null ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
      var h = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function Hy(e, t, n, a, l) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && ul(
        t,
        n,
        l,
        !0
      ), n = tn.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return fn === null ? lu() : n.alternate === null && jt === 0 && (jt = 3), n.flags &= -257, n.flags |= 65536, n.lanes = l, a === Es ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Bf(e, a, l)), !1;
          case 22:
            return n.flags |= 65536, a === Es ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), Bf(e, a, l)), !1;
        }
        throw Error(u(435, n.tag));
      }
      return Bf(e, a, l), lu(), !1;
    }
    if (He)
      return t = tn.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = l, a !== bc && (e = Error(u(422), { cause: a }), to(Zn(e, n)))) : (a !== bc && (t = Error(u(423), {
        cause: a
      }), to(
        Zn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, l &= -l, e.lanes |= l, a = Zn(a, n), l = Pc(
        e.stateNode,
        a,
        l
      ), jc(e, l), jt !== 4 && (jt = 2)), !1;
    var o = Error(u(520), { cause: a });
    if (o = Zn(o, n), wo === null ? wo = [o] : wo.push(o), jt !== 4 && (jt = 2), t === null) return !0;
    a = Zn(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = l & -l, n.lanes |= e, e = Pc(n.stateNode, a, e), jc(n, e), !1;
        case 1:
          if (t = n.type, o = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Ri === null || !Ri.has(o))))
            return n.flags |= 65536, l &= -l, n.lanes |= l, l = mh(l), gh(
              l,
              e,
              n,
              a
            ), jc(n, l), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var ef = Error(u(461)), Ht = !1;
  function Lt(e, t, n, a) {
    t.child = e === null ? xp(t, null, n, a) : ml(
      t,
      e.child,
      n,
      a
    );
  }
  function vh(e, t, n, a, l) {
    n = n.render;
    var o = t.ref;
    if ("ref" in a) {
      var c = {};
      for (var h in a)
        h !== "ref" && (c[h] = a[h]);
    } else c = a;
    return cl(t), a = Uc(
      e,
      t,
      n,
      c,
      o,
      l
    ), h = Hc(), e !== null && !Ht ? (Bc(e, t, l), Ja(e, t, l)) : (He && h && vs(t), t.flags |= 1, Lt(e, t, a, l), t.child);
  }
  function yh(e, t, n, a, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !mc(o) && o.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = o, bh(
        e,
        t,
        o,
        a,
        l
      )) : (e = ms(
        n.type,
        null,
        a,
        t,
        t.mode,
        l
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, !uf(e, l)) {
      var c = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Wr, n(c, a) && e.ref === t.ref)
        return Ja(e, t, l);
    }
    return t.flags |= 1, e = Va(o, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function bh(e, t, n, a, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Wr(o, a) && e.ref === t.ref)
        if (Ht = !1, t.pendingProps = a = o, uf(e, l))
          (e.flags & 131072) !== 0 && (Ht = !0);
        else
          return t.lanes = e.lanes, Ja(e, t, l);
    }
    return tf(
      e,
      t,
      n,
      a,
      l
    );
  }
  function xh(e, t, n, a) {
    var l = a.children, o = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (o = o !== null ? o.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, l = 0; a !== null; )
            l = l | a.lanes | a.childLanes, a = a.sibling;
          a = l & ~o;
        } else a = 0, t.child = null;
        return wh(
          e,
          t,
          o,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Ss(
          t,
          o !== null ? o.cachePool : null
        ), o !== null ? _p(t, o) : Oc(), Ep(t);
      else
        return a = t.lanes = 536870912, wh(
          e,
          t,
          o !== null ? o.baseLanes | n : n,
          n,
          a
        );
    } else
      o !== null ? (Ss(t, o.cachePool), _p(t, o), Ni(), t.memoizedState = null) : (e !== null && Ss(t, null), Oc(), Ni());
    return Lt(e, t, l, n), t.child;
  }
  function ho(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function wh(e, t, n, a, l) {
    var o = Tc();
    return o = o === null ? null : { parent: Dt._currentValue, pool: o }, t.memoizedState = {
      baseLanes: n,
      cachePool: o
    }, e !== null && Ss(t, null), Oc(), Ep(t), e !== null && ul(e, t, a, !0), t.childLanes = l, null;
  }
  function qs(e, t) {
    return t = Ys(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Sh(e, t, n) {
    return ml(t, e.child, null, n), e = qs(t, t.pendingProps), e.flags |= 2, kn(t), t.memoizedState = null, e;
  }
  function By(e, t, n) {
    var a = t.pendingProps, l = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (He) {
        if (a.mode === "hidden")
          return e = qs(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, ho(null, e);
        if (Rc(t), (e = ft) ? (e = Jm(
          e,
          $n
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: yi !== null ? { id: ga, overflow: va } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = lp(e), n.return = t, t.child = n, Qt = t, ft = null)) : e = null, e === null) throw xi(t);
        return t.lanes = 536870912, null;
      }
      return qs(t, a);
    }
    var o = e.memoizedState;
    if (o !== null) {
      var c = o.dehydrated;
      if (Rc(t), l)
        if (t.flags & 256)
          t.flags &= -257, t = Sh(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(u(558));
      else if (Ht || ul(e, t, n, !1), l = (n & e.childLanes) !== 0, Ht || l) {
        if (zi.current === null) {
          if (a = ct, a !== null && (c = Ji(a, n), c !== 0 && c !== o.retryLane))
            throw o.retryLane = c, ll(e, c), En(a, e, c), ef;
          lu();
        }
        t = Sh(
          e,
          t,
          n
        );
      } else
        e = o.treeContext, ft = Fn(c.nextSibling), Qt = t, He = !0, bi = null, $n = !1, e !== null && sp(t, e), t = qs(t, a), t.flags |= 134221824;
      return t;
    }
    return e = Va(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function rr(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(u(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function tf(e, t, n, a, l) {
    return cl(t), n = Uc(
      e,
      t,
      n,
      a,
      void 0,
      l
    ), a = Hc(), e !== null && !Ht ? (Bc(e, t, l), Ja(e, t, l)) : (He && a && vs(t), t.flags |= 1, Lt(e, t, n, l), t.child);
  }
  function _h(e, t, n, a, l, o) {
    return cl(t), t.updateQueue = null, n = zp(
      t,
      a,
      n,
      l
    ), Tp(e), a = Hc(), e !== null && !Ht ? (Bc(e, t, o), Ja(e, t, o)) : (He && a && vs(t), t.flags |= 1, Lt(e, t, n, o), t.child);
  }
  function Eh(e, t, n, a, l) {
    if (cl(t), t.stateNode === null) {
      var o = Il, c = n.contextType;
      typeof c == "object" && c !== null && (o = en(c)), o = new n(a, o), t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Wc, t.stateNode = o, o._reactInternals = t, o = t.stateNode, o.props = a, o.state = t.memoizedState, o.refs = {}, Cc(t), c = n.contextType, o.context = typeof c == "object" && c !== null ? en(c) : Il, o.state = t.memoizedState, c = n.getDerivedStateFromProps, typeof c == "function" && (Fc(
        t,
        n,
        c,
        a
      ), o.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (c = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), c !== o.state && Wc.enqueueReplaceState(o, o.state, null), so(t, a, o, l), oo(), o.state = t.memoizedState), typeof o.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      o = t.stateNode;
      var h = t.memoizedProps, S = vl(n, h);
      o.props = S;
      var O = o.context, H = n.contextType;
      c = Il, typeof H == "object" && H !== null && (c = en(H));
      var G = n.getDerivedStateFromProps;
      H = typeof G == "function" || typeof o.getSnapshotBeforeUpdate == "function", h = t.pendingProps !== h, H || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (h || O !== c) && ch(
        t,
        o,
        a,
        c
      ), _i = !1;
      var N = t.memoizedState;
      o.state = N, so(t, a, o, l), oo(), O = t.memoizedState, h || N !== O || _i ? (typeof G == "function" && (Fc(
        t,
        n,
        G,
        a
      ), O = t.memoizedState), (S = _i || uh(
        t,
        n,
        S,
        a,
        N,
        O,
        c
      )) ? (H || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = O), o.props = a, o.state = O, o.context = c, a = S) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      o = t.stateNode, Nc(e, t), c = t.memoizedProps, H = vl(n, c), o.props = H, G = t.pendingProps, N = o.context, O = n.contextType, S = Il, typeof O == "object" && O !== null && (S = en(O)), h = n.getDerivedStateFromProps, (O = typeof h == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (c !== G || N !== S) && ch(
        t,
        o,
        a,
        S
      ), _i = !1, N = t.memoizedState, o.state = N, so(t, a, o, l), oo();
      var D = t.memoizedState;
      c !== G || N !== D || _i || e !== null && e.dependencies !== null && xs(e.dependencies) ? (typeof h == "function" && (Fc(
        t,
        n,
        h,
        a
      ), D = t.memoizedState), (H = _i || uh(
        t,
        n,
        H,
        a,
        N,
        D,
        S
      ) || e !== null && e.dependencies !== null && xs(e.dependencies)) ? (O || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(a, D, S), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
        a,
        D,
        S
      )), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || c === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = D), o.props = a, o.state = D, o.context = S, a = H) : (typeof o.componentDidUpdate != "function" || c === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return o = a, rr(e, t), a = (t.flags & 128) !== 0, o || a ? (o = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : o.render(), t.flags |= 1, e !== null && a ? (t.child = ml(
      t,
      e.child,
      null,
      l
    ), t.child = ml(
      t,
      null,
      n,
      l
    )) : Lt(e, t, n, l), t.memoizedState = o.state, e = t.child) : e = Ja(
      e,
      t,
      l
    ), e;
  }
  function Th(e, t, n, a) {
    return ol(), t.flags |= 256, Lt(e, t, n, a), t.child;
  }
  var nf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function af(e) {
    return { baseLanes: e, cachePool: hp() };
  }
  function lf(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Hn), e;
  }
  function zh(e, t, n) {
    var a = t.pendingProps, l = !1, o = (t.flags & 128) !== 0, c;
    if ((c = o) || (c = e !== null && e.memoizedState === null ? !1 : (nn.current & 2) !== 0), c && (l = !0, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (He) {
        if (l ? Ci(t) : Ni(), (e = ft) ? (e = Jm(
          e,
          $n
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: yi !== null ? { id: ga, overflow: va } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = lp(e), n.return = t, t.child = n, Qt = t, ft = null)) : e = null, e === null) throw xi(t);
        return id(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return o = a.children, a = a.fallback, l ? (Ni(), l = t.mode, o = Ys(
        { mode: "hidden", children: o },
        l
      ), a = rl(
        a,
        l,
        n,
        null
      ), o.return = t, a.return = t, o.sibling = a, t.child = o, a = t.child, a.memoizedState = af(n), a.childLanes = lf(
        e,
        c,
        n
      ), t.memoizedState = nf, ho(null, a)) : (Ci(t), rf(t, o));
    }
    var h = e.memoizedState;
    if (h !== null) {
      var S = h.dehydrated;
      if (S !== null)
        return qy(
          e,
          t,
          o,
          c,
          a,
          S,
          h,
          n
        );
    }
    return l ? (Ni(), l = a.fallback, o = t.mode, h = e.child, S = h.sibling, a = Va(h, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = h.subtreeFlags & 1206910976, S !== null ? l = Va(S, l) : (l = rl(
      l,
      o,
      n,
      null
    ), l.flags |= 2), l.return = t, a.return = t, a.sibling = l, t.child = a, ho(null, a), a = t.child, l = e.child.memoizedState, l === null ? l = af(n) : (o = l.cachePool, o !== null ? (h = Dt._currentValue, o = o.parent !== h ? { parent: h, pool: h } : o) : o = hp(), l = {
      baseLanes: l.baseLanes | n,
      cachePool: o
    }), a.memoizedState = l, a.childLanes = lf(
      e,
      c,
      n
    ), t.memoizedState = nf, ho(e.child, a)) : (Ci(t), n = e.child, e = n.sibling, n = Va(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (c = t.deletions, c === null ? (t.deletions = [e], t.flags |= 16) : c.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function rf(e, t) {
    return t = Ys(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Ys(e, t) {
    return e = xn(22, e, null, t), e.lanes = 0, e;
  }
  function Ls(e, t, n) {
    return ml(t, e.child, null, n), e = rf(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function qy(e, t, n, a, l, o, c, h) {
    if (n)
      return t.flags & 256 ? (Ci(t), t.flags &= -257, Ls(
        e,
        t,
        h
      )) : t.memoizedState !== null ? (Ni(), t.child = e.child, t.flags |= 128, null) : (Ni(), o = l.fallback, c = t.mode, l = Ys(
        { mode: "visible", children: l.children },
        c
      ), o = rl(
        o,
        c,
        h,
        null
      ), o.flags |= 2, l.return = t, o.return = t, l.sibling = o, t.child = l, ml(t, e.child, null, h), l = t.child, l.memoizedState = af(h), l.childLanes = lf(
        e,
        a,
        h
      ), t.memoizedState = nf, ho(null, l));
    if (Ci(t), id(o)) {
      if (a = o.nextSibling && o.nextSibling.dataset, a) var S = a.dgst;
      return a = S, a !== "" && (l = Error(u(419)), l.stack = "", l.digest = a, to({ value: l, source: null, stack: null })), Ls(
        e,
        t,
        h
      );
    }
    if (Ht || ul(e, t, h, !1), a = (h & e.childLanes) !== 0, Ht || a) {
      if (zi.current !== null)
        return Ls(
          e,
          t,
          h
        );
      if (a = ct, a !== null && (l = Ji(
        a,
        h
      ), l !== 0 && l !== c.retryLane))
        throw c.retryLane = l, ll(e, l), En(a, e, l), ef;
      return ad(o) || lu(), Ls(
        e,
        t,
        h
      );
    }
    return ad(o) ? (t.flags |= 192, t.child = e.child, null) : (e = c.treeContext, ft = Fn(o.nextSibling), Qt = t, He = !0, bi = null, $n = !1, e !== null && sp(t, e), t = rf(
      t,
      l.children
    ), t.flags |= 134221824, t);
  }
  function Ch(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), bs(e.return, t, n);
  }
  function Nh(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Ns(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Vs(e, t, n, a, l, o) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: l,
      treeForkCount: o
    } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = n, c.tailMode = l, c.treeForkCount = o);
  }
  function of(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function sf(e, t, n) {
    var a = t.pendingProps, l = a.revealOrder, o = a.tail;
    a = a.children;
    var c = nn.current;
    if (t.flags & 128)
      return uo(t, c), null;
    var h = (c & 2) !== 0;
    if (h ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, uo(t, c), l === "backwards" && e !== null ? (of(e), Lt(e, t, a, n), of(e)) : Lt(e, t, a, n), a = He ? eo : 0, !h && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Ch(e, n, t);
        else if (e.tag === 19)
          Ch(e, n, t);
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
    switch (l) {
      case "backwards":
        n = Nh(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null, of(t)), Vs(
          t,
          !0,
          l,
          null,
          o,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Ns(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Vs(
          t,
          !0,
          n,
          null,
          o,
          a
        );
        break;
      case "together":
        Vs(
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
        n = Nh(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Vs(
          t,
          !1,
          l,
          n,
          o,
          a
        );
    }
    return t.child;
  }
  function jh(e, t, n) {
    var a = t.pendingProps;
    return wi(t, t.type, a.value), Lt(e, t, a.children, n), t.child;
  }
  function Ja(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Mi |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (ul(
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
  function uf(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && xs(e)));
  }
  function Yy(e, t, n) {
    switch (t.tag) {
      case 3:
        gt(t, t.stateNode.containerInfo), wi(t, Dt, e.memoizedState.cache), ol();
        break;
      case 27:
      case 5:
        ne(t);
        break;
      case 4:
        gt(t, t.stateNode.containerInfo);
        break;
      case 10:
        wi(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Rc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Ci(t), t.flags |= 128, null;
          a = ul(
            e,
            t,
            n,
            !1
          );
          var l = t.child.childLanes;
          return a || (n & l) !== 0 ? zh(e, t, n) : (Ci(t), e = Ja(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        Ci(t);
        break;
      case 19:
        if (t.flags & 128)
          return sf(
            e,
            t,
            n
          );
        if (l = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (ul(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), l) {
          if (a)
            return sf(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), uo(t, nn.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, xh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        wi(t, Dt, e.memoizedState.cache);
    }
    return Ja(e, t, n);
  }
  function Ah(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Ht = !0;
      else {
        if (!uf(e, n) && (t.flags & 128) === 0)
          return Ht = !1, Yy(
            e,
            t,
            n
          );
        Ht = (e.flags & 131072) !== 0;
      }
    else
      Ht = !1, He && (t.flags & 1048576) !== 0 && op(t, eo, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = pl(t.elementType), t.type = e, typeof e == "function")
            mc(e) ? (a = vl(e, a), t.tag = 1, t = Eh(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = tf(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var l = e.$$typeof;
              if (l === F) {
                t.tag = 11, t = vh(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (l === Me) {
                t.tag = 14, t = yh(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (l === we) {
                t.tag = 10, t.type = e, t = jh(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = le(e) || e, Error(u(306, t, ""));
          }
        }
        return t;
      case 0:
        return tf(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, l = vl(
          a,
          t.pendingProps
        ), Eh(
          e,
          t,
          a,
          l,
          n
        );
      case 3:
        e: {
          if (gt(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          a = t.pendingProps;
          var o = t.memoizedState;
          l = o.element, Nc(e, t), so(t, a, null, n);
          var c = t.memoizedState;
          if (a = c.cache, wi(t, Dt, a), a !== o.cache && Sc(
            t,
            [Dt],
            n,
            !0
          ), oo(), a = c.element, o.isDehydrated)
            if (o = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
              t = Th(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== l) {
              l = Zn(
                Error(u(424)),
                t
              ), to(l), t = Th(
                e,
                t,
                a,
                n
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, ft = Fn(e.firstChild), Qt = t, He = !0, bi = null, $n = !0, n = xp(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (ol(), a === l) {
              t = Ja(
                e,
                t,
                n
              );
              break e;
            }
            Lt(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return rr(e, t), e === null ? (n = tg(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : He || (t.stateNode = km(
          t.type,
          t.pendingProps,
          ve.current,
          t
        )) : t.memoizedState = tg(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ne(t), e === null && He && (a = t.stateNode = Fm(
          t.type,
          t.pendingProps,
          ve.current
        ), Qt = t, $n = !0, l = ft, Ui(t.type) ? (ld = l, ft = Fn(a.firstChild)) : ft = l), Lt(
          e,
          t,
          t.pendingProps.children,
          n
        ), rr(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && He && ((l = a = ft) && (a = kb(
          a,
          t.type,
          t.pendingProps,
          $n
        ), a !== null ? (t.stateNode = a, Qt = t, ft = Fn(a.firstChild), $n = !1, l = !0) : l = !1), l || xi(t)), ne(t), l = t.type, o = t.pendingProps, c = e !== null ? e.memoizedProps : null, a = o.children, If(l, o) ? a = null : c !== null && If(l, c) && (t.flags |= 32), t.memoizedState !== null && (l = Uc(
          e,
          t,
          jy,
          null,
          null,
          n
        ), Er._currentValue = l), rr(e, t), Lt(e, t, a, n), t.child;
      case 6:
        return e === null && He && ((e = n = ft) && (n = Db(
          n,
          t.pendingProps,
          $n
        ), n !== null ? (t.stateNode = n, Qt = t, ft = null, e = !0) : e = !1), e || xi(t)), null;
      case 13:
        return zh(e, t, n);
      case 4:
        return gt(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = ml(
          t,
          null,
          a,
          n
        ) : Lt(e, t, a, n), t.child;
      case 11:
        return vh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, rr(e, t), Lt(e, t, a, n), t.child;
      case 8:
        return Lt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return Lt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return jh(e, t, n);
      case 9:
        return l = t.type._context, a = t.pendingProps.children, cl(t), l = en(l), a = a(l), t.flags |= 1, Lt(e, t, a, n), t.child;
      case 14:
        return yh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return bh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return sf(e, t, n);
      case 31:
        return By(e, t, n);
      case 22:
        return xh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return cl(t), a = en(Dt), e === null ? (l = Tc(), l === null && (l = ct, o = _c(), l.pooledCache = o, o.refCount++, o !== null && (l.pooledCacheLanes |= n), l = o), t.memoizedState = { parent: a, cache: l }, Cc(t), wi(t, Dt, l)) : ((e.lanes & n) !== 0 && (Nc(e, t), so(t, null, null, n), oo()), l = e.memoizedState, o = t.memoizedState, l.parent !== a ? (l = { parent: a, cache: a }, t.memoizedState = l, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = l), wi(t, Dt, a)) : (a = o.cache, wi(t, Dt, a), a !== l.cache && Sc(
          t,
          [Dt],
          n,
          !0
        ))), Lt(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : He && vs(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : rr(e, t), Lt(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(u(156, t.tag));
  }
  function $a(e) {
    e.flags |= 4;
  }
  function cf(e, t, n, a, l) {
    var o;
    if ((o = (e.mode & 32) !== 0) && (o = n === null ? lg(t, a) : lg(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), o) {
      if (e.flags |= 16777216, (l & 335544128) === l)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (fm()) e.flags |= 8192;
        else
          throw hl = Es, zc;
    } else e.flags &= -16777217;
  }
  function Oh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !rg(t))
      if (fm()) e.flags |= 8192;
      else
        throw hl = Es, zc;
  }
  function Gs(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? la() : 536870912, e.lanes |= t, fr |= t);
  }
  function mo(e, t) {
    if (!He)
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
  function dt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var l = e.child; l !== null; )
        n |= l.lanes | l.childLanes, a |= l.subtreeFlags & 1206910976, a |= l.flags & 1206910976, l.return = e, l = l.sibling;
    else
      for (l = e.child; l !== null; )
        n |= l.lanes | l.childLanes, a |= l.subtreeFlags, a |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function Ly(e, t, n) {
    var a = t.pendingProps;
    switch (yc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return dt(t), null;
      case 1:
        return dt(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Qa(Dt), Ct(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Pl(t) ? $a(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, xc())), dt(t), null;
      case 26:
        var l = t.type, o = t.memoizedState;
        return e === null ? ($a(t), o !== null ? (dt(t), Oh(t, o)) : (dt(t), cf(
          t,
          l,
          null,
          a,
          n
        ))) : o ? o !== e.memoizedState ? ($a(t), dt(t), Oh(t, o)) : (dt(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && $a(t), dt(t), cf(
          t,
          l,
          e,
          a,
          n
        )), null;
      case 27:
        if (se(t), n = ve.current, l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && $a(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(u(166));
            return dt(t), t.subtreeFlags &= -33554433, null;
          }
          e = ge.current, Pl(t) ? up(t) : (e = Fm(l, a, n), t.stateNode = e, $a(t));
        }
        return dt(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (se(t), l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && $a(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(u(166));
            return dt(t), t.subtreeFlags &= -33554433, null;
          }
          if (o = ge.current, Pl(t))
            up(t);
          else {
            var c = zo(
              ve.current
            );
            switch (o) {
              case 1:
                o = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  l
                );
                break;
              case 2:
                o = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  l
                );
                break;
              default:
                switch (l) {
                  case "svg":
                    o = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      l
                    );
                    break;
                  case "math":
                    o = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l
                    );
                    break;
                  case "script":
                    o = c.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(
                      o.firstChild
                    );
                    break;
                  case "select":
                    o = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? o.multiple = !0 : a.size && (o.size = a.size);
                    break;
                  default:
                    o = typeof a.is == "string" ? c.createElement(l, { is: a.is }) : c.createElement(l);
                }
            }
            o[_t] = t, o[Ft] = a;
            e: for (c = t.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                o.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === t) break e;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === t)
                  break e;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            t.stateNode = o;
            e: switch (ln(o, l, a), l) {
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
            a && $a(t);
          }
        }
        return dt(t), t.subtreeFlags &= -33554433, cf(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && $a(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(u(166));
          if (e = ve.current, Pl(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, l = Qt, l !== null)
              switch (l.tag) {
                case 27:
                case 5:
                  a = l.memoizedProps;
              }
            e[_t] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Am(e.nodeValue, n)), e || xi(t, !0);
          } else
            e = zo(e).createTextNode(
              a
            ), e[_t] = t, t.stateNode = e;
        }
        return dt(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Pl(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[_t] = t;
            } else
              ol(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            dt(t), e = !1;
          } else
            n = xc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (kn(t), t) : (kn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return dt(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (l = Pl(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!l) throw Error(u(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(u(317));
              l[_t] = t;
            } else
              ol(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            dt(t), l = !1;
          } else
            l = xc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), l = !0;
          if (!l)
            return t.flags & 256 ? (kn(t), t) : (kn(t), null);
        }
        return kn(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, l = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (l = a.alternate.memoizedState.cachePool.pool), o = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (o = a.memoizedState.cachePool.pool), o !== l && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Gs(t, t.updateQueue), dt(t), null);
      case 4:
        return Ct(), e === null && Qf(t.stateNode.containerInfo), t.flags |= 67108864, dt(t), null;
      case 10:
        return Qa(t.type), dt(t), null;
      case 19:
        if (kc(t), a = t.memoizedState, a === null) return dt(t), null;
        if (l = (t.flags & 128) !== 0, o = a.rendering, o === null)
          if (l) mo(a, !1);
          else {
            if (jt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (o = Ns(e), o !== null) {
                  for (t.flags |= 128, mo(a, !1), e = o.updateQueue, t.updateQueue = e, Gs(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    ip(n, e), n = n.sibling;
                  return uo(
                    t,
                    nn.current & 1 | 2
                  ), He && Ga(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && It() > tu && (t.flags |= 128, l = !0, mo(a, !1), t.lanes = 4194304);
          }
        else {
          if (!l)
            if (e = Ns(o), e !== null) {
              if (t.flags |= 128, l = !0, e = e.updateQueue, t.updateQueue = e, Gs(t, e), mo(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !o.alternate && !He)
                return dt(t), null;
            } else
              2 * It() - a.renderingStartTime > tu && n !== 536870912 && (t.flags |= 128, l = !0, mo(a, !1), t.lanes = 4194304);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = It(), e.sibling = null, o = nn.current, o = l ? o & 1 | 2 : o & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || He ? uo(t, o) : (n = o, Ae(tn, t), Ae(nn, n), fn === null && (fn = t)), He && Ga(t, a.treeForkCount), e;
        }
        return dt(t), null;
      case 22:
      case 23:
        return kn(t), Mc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (dt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : dt(t), n = t.updateQueue, n !== null && Gs(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && Be(dl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Qa(Dt), dt(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, dt(t), null;
    }
    throw Error(u(156, t.tag));
  }
  function Vy(e, t) {
    switch (yc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Qa(Dt), Ct(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return se(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (kn(t), t.alternate === null)
            throw Error(u(340));
          ol();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (kn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(u(340));
          ol();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return kc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ct(), null;
      case 10:
        return Qa(t.type), null;
      case 22:
      case 23:
        return kn(t), Mc(), e !== null && Be(dl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Qa(Dt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Mh(e, t) {
    switch (yc(t), t.tag) {
      case 3:
        Qa(Dt), Ct();
        break;
      case 26:
      case 27:
      case 5:
        se(t);
        break;
      case 4:
        Ct();
        break;
      case 31:
        t.memoizedState !== null && kn(t);
        break;
      case 13:
        kn(t);
        break;
      case 19:
        kc(t);
        break;
      case 10:
        Qa(t.type);
        break;
      case 22:
      case 23:
        kn(t), Mc(), e !== null && Be(dl);
        break;
      case 24:
        Qa(Dt);
    }
  }
  function go(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var l = a.next;
        n = l;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var o = n.create, c = n.inst;
            a = o(), c.destroy = a;
          }
          n = n.next;
        } while (n !== l);
      }
    } catch (h) {
      it(t, t.return, h);
    }
  }
  function ji(e, t, n) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var o = l.next;
        a = o;
        do {
          if ((a.tag & e) === e) {
            var c = a.inst, h = c.destroy;
            if (h !== void 0) {
              c.destroy = void 0, l = t;
              var S = n, O = h;
              try {
                O();
              } catch (H) {
                it(
                  l,
                  S,
                  H
                );
              }
            }
          }
          a = a.next;
        } while (a !== o);
      }
    } catch (H) {
      it(t, t.return, H);
    }
  }
  function Rh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Sp(t, n);
      } catch (a) {
        it(e, e.return, a);
      }
    }
  }
  function kh(e, t, n) {
    n.props = vl(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      it(e, t, a);
    }
  }
  function ya(e, t) {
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
            var l = e.stateNode, o = Ya(e.memoizedProps, l);
            (l.ref === null || l.ref.name !== o) && (l.ref = Lm(o)), a = l.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var c = new qn(e);
              g(
                e.child,
                !1,
                Mb,
                c,
                void 0,
                void 0
              ), e.stateNode = c;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(a) : n.current = a;
      }
    } catch (h) {
      it(e, t, h);
    }
  }
  function an(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (l) {
          it(e, t, l);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (l) {
          it(e, t, l);
        }
      else n.current = null;
  }
  function Xs(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        Km(
          e.stateNode,
          t[n]
        );
  }
  function Dh(e) {
    for (var t = e.return; t !== null && (df(t) && Km(e.stateNode, t.stateNode), !ff(t)); )
      t = t.return;
  }
  function vo(e) {
    for (var t = e.return; t !== null && (df(t) && Rb(e.stateNode, t.stateNode), !ff(t)); )
      t = t.return;
  }
  function ff(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function df(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function pf(e) {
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
    } catch (l) {
      it(e, e.return, l);
    }
  }
  function hf(e, t, n) {
    try {
      var a = e.stateNode;
      hb(a, e.type, n, t), a[Ft] = t;
    } catch (l) {
      it(e, e.return, l);
    }
  }
  function Uh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ui(e.type) || e.tag === 4;
  }
  function mf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Uh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ui(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function gf(e, t, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(l, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(l), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = pn)), Xs(e, a), ye = !0;
    else if (l !== 4 && (l === 27 && (Xs(e, a), a = null, Ui(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (gf(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        gf(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Qs(e, t, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? n.insertBefore(l, t) : n.appendChild(l), Xs(e, a), ye = !0;
    else if (l !== 4 && (l === 27 && (Xs(e, a), a = null, Ui(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (Qs(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        Qs(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Hh(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, l = t.attributes; l.length; )
        t.removeAttributeNode(l[0]);
      ln(t, a, n), t[_t] = e, t[Ft] = n;
    } catch (o) {
      it(e, e.return, o);
    }
  }
  var Zs = !1, Dn = null;
  function Bh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Zs = !0);
  }
  var ba = null;
  function qh() {
    var e = ba;
    return ba = null, e;
  }
  var wn = 0;
  function or(e, t, n, a, l) {
    return wn = 0, Yh(
      e.child,
      t,
      n,
      a,
      l
    );
  }
  function Yh(e, t, n, a, l) {
    for (var o = !1; e !== null; ) {
      if (e.tag === 5) {
        var c = e.stateNode;
        if (a !== null) {
          var h = Pf(c);
          a.push(h), h.view && (o = !0);
        } else
          o || Pf(c).view && (o = !0);
        Zs = !0, qm(
          c,
          wn === 0 ? t : t + "_" + wn,
          n
        ), wn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && l || Yh(
        e.child,
        t,
        n,
        a,
        l
      ) && (o = !0));
      e = e.sibling;
    }
    return o;
  }
  function xa(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Ym(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || xa(
        e.child,
        t
      )), e = e.sibling;
  }
  function Ks(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Ks(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(u(544));
          var n = t.name;
          t = La(t.default, t.share), t !== "none" && (or(
            e,
            n,
            t,
            null,
            !1
          ) || xa(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function vf(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, l = Ya(a, n), o = La(
        a.default,
        n.paired ? a.share : a.enter
      );
      o !== "none" ? or(e, l, o, null, !1) ? (Ks(e), n.paired || t || mr(e, a.onEnter)) : xa(e.child, !1) : Ks(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        vf(e, t), e = e.sibling;
    else Ks(e);
  }
  function yf(e) {
    if (Dn !== null && Dn.size !== 0) {
      var t = Dn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var l = t.get(a);
                if (l !== void 0) {
                  var o = La(
                    n.default,
                    n.share
                  );
                  if (o !== "none" && (or(
                    e,
                    a,
                    o,
                    null,
                    !1
                  ) ? (o = e.stateNode, l.paired = o, o.paired = l, mr(e, n.onShare)) : xa(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            yf(e);
          }
          e = e.sibling;
        }
    }
  }
  function bf(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Ya(t, e.stateNode), a = Dn !== null ? Dn.get(n) : void 0, l = La(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      l !== "none" && (or(e, n, l, null, !1) ? a !== void 0 ? (l = e.stateNode, a.paired = l, l.paired = a, Dn.delete(n), mr(e, t.onShare)) : mr(e, t.onExit) : xa(e.child, !1)), Dn !== null && yf(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        bf(e), e = e.sibling;
    else
      Dn !== null && yf(e);
  }
  function Lh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Ya(t, e.stateNode);
        t = La(t.default, t.update), e.flags &= -5, t !== "none" && or(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Lh(e);
      e = e.sibling;
    }
  }
  function xf(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, xa(e.child, !1));
          }
          xf(e);
        }
        e = e.sibling;
      }
  }
  function Js(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, xa(e.child, !1), xf(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Js(e), e = e.sibling;
    else xf(e);
  }
  function Vh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? xa(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Vh(e), e = e.sibling;
  }
  function wf(e, t, n, a, l, o, c) {
    for (var h = !1; t !== null; ) {
      if (t.tag === 5) {
        var S = t.stateNode;
        if (o !== null && wn < o.length) {
          var O = o[wn], H = Pf(S);
          (O.view || H.view) && (h = !0);
          var G;
          if (G = (e.flags & 4) === 0)
            if (H.clip) G = !0;
            else {
              G = O.rect;
              var N = H.rect;
              G = G.y !== N.y || G.x !== N.x || G.height !== N.height || G.width !== N.width;
            }
          G && (e.flags |= 4), H.abs ? H = !O.abs : (O = O.rect, H = H.rect, H = O.height !== H.height || O.width !== H.width), H && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && qm(
          S,
          wn === 0 ? n : n + "_" + wn,
          l
        ), h && (e.flags & 4) !== 0 || (ba === null && (ba = []), ba.push(
          S,
          wn === 0 ? a : a + "_" + wn,
          t.memoizedProps
        )), wn++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && c ? e.flags |= t.flags & 32 : wf(
        e,
        t.child,
        n,
        a,
        l,
        o,
        c
      ) && (h = !0));
      t = t.sibling;
    }
    return h;
  }
  function Gh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, l = Ya(n, a), o = La(n.default, n.update), c;
        c = e.memoizedState, e.memoizedState = null, a = e;
        var h = e.child;
        wn = 0, l = wf(
          a,
          h,
          l,
          l,
          o,
          c,
          !1
        ), (e.flags & 4) !== 0 && l && mr(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Gh(e);
      e = e.sibling;
    }
  }
  var Zt = !1, tt = !1, wa = !1, Sf = !1, Xh = typeof WeakSet == "function" ? WeakSet : Set, Kt = null, Sa = !1, yo = !1, $s = !1, _f = !1;
  function Gy(e, t, n) {
    if (e = e.containerInfo, Jf = Tr, e = J0(e), sc(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var l = a.getSelection && a.getSelection();
          if (l && l.rangeCount !== 0) {
            a = l.anchorNode;
            var o = l.anchorOffset, c = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break e;
            }
            var h = 0, S = -1, O = -1, H = 0, G = 0, N = e, D = null;
            t: for (; ; ) {
              for (var P; N !== a || o !== 0 && N.nodeType !== 3 || (S = h + o), N !== c || l !== 0 && N.nodeType !== 3 || (O = h + l), N.nodeType === 3 && (h += N.nodeValue.length), (P = N.firstChild) !== null; )
                D = N, N = P;
              for (; ; ) {
                if (N === e) break t;
                if (D === a && ++H === o && (S = h), D === c && ++G === l && (O = h), (P = N.nextSibling) !== null) break;
                N = D, D = N.parentNode;
              }
              N = P;
            }
            a = S === -1 || O === -1 ? null : { start: S, end: O };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for ($f = { focusedElem: e, selectionRange: a }, Tr = !1, n = (n & 335544064) === n, Kt = t, t = n ? 9270 : 1024; Kt !== null; ) {
      if (e = Kt, n && (a = e.deletions, a !== null))
        for (o = 0; o < a.length; o++)
          n && bf(a[o]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && Bh(e), Is(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && bf(a), Is(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && Bh(e), Is(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, Kt = a) : (n && Lh(e), Is(n));
      }
    }
    Dn = null;
  }
  function Is(e) {
    for (; Kt !== null; ) {
      var t = Kt, n = e, a = t.alternate, l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((l & 1024) !== 0 && a !== null) {
            n = void 0, l = a.memoizedProps, a = a.memoizedState;
            var o = t.stateNode;
            try {
              var c = vl(
                t.type,
                l
              );
              n = o.getSnapshotBeforeUpdate(
                c,
                a
              ), o.__reactInternalSnapshotBeforeUpdate = n;
            } catch (h) {
              it(t, t.return, h);
            }
          }
          break;
        case 3:
          if ((l & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              nd(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  nd(a);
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
          n && a !== null && (n = Ya(
            a.memoizedProps,
            a.stateNode
          ), l = t.memoizedProps, l = La(l.default, l.update), l !== "none" && or(
            a,
            n,
            l,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((l & 1024) !== 0) throw Error(u(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Kt = a;
        break;
      }
      Kt = t.return;
    }
  }
  function Qh(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        _a(e, n), a & 4 && go(5, n);
        break;
      case 1:
        if (_a(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (c) {
              it(n, n.return, c);
            }
          else {
            var l = vl(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                l,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              it(
                n,
                n.return,
                c
              );
            }
          }
        a & 64 && Rh(n), a & 512 && ya(n, n.return);
        break;
      case 3:
        if (_a(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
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
            Sp(e, t);
          } catch (c) {
            it(n, n.return, c);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Hh(n);
      case 26:
      case 5:
        _a(e, n), t === null && a & 4 && pf(n), a & 512 && ya(n, n.return);
        break;
      case 12:
        _a(e, n);
        break;
      case 31:
        _a(e, n), a & 4 && $h(e, n);
        break;
      case 13:
        _a(e, n), a & 4 && Ih(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = tb.bind(
          null,
          n
        ), Ub(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || Zt, !a) {
          var o = t !== null && t.memoizedState !== null || tt;
          t = Zt, l = tt, Zt = a, (tt = o) && !l ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), fa(
            e,
            n,
            a
          )) : _a(e, n), Zt = t, tt = l;
        }
        break;
      case 30:
        _a(e, n), a & 512 && ya(n, n.return);
        break;
      case 7:
        a & 512 && ya(n, n.return);
      default:
        _a(e, n);
    }
  }
  function Ef(e, t) {
    for (e = e.child; e !== null; )
      Zh(e, t), e = e.sibling;
  }
  function Zh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var l = e.stateNode, o = e.memoizedProps.style, c = o != null && o.hasOwnProperty("display") ? o.display : null;
            l.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (S) {
          it(e, e.return, S);
        }
        Tf(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, ye = !0;
        } catch (S) {
          it(e, e.return, S);
        }
        break;
      case 18:
        try {
          var h = e.stateNode;
          t ? Bm(h, !0) : Bm(e.stateNode, !1);
        } catch (S) {
          it(e, e.return, S);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Ef(e, t);
        break;
      default:
        Ef(e, t);
    }
  }
  function Tf(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              Zh(n, a);
              break e;
            case 22:
              n.memoizedState === null && Tf(n, a);
              break e;
            default:
              Tf(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function Kh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Kh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ll(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var vt = null, Sn = !1;
  function ua(e, t, n) {
    for (n = n.child; n !== null; )
      Jh(e, t, n), n = n.sibling;
  }
  function Jh(e, t, n) {
    if (un && typeof un.onCommitFiberUnmount == "function")
      try {
        un.onCommitFiberUnmount(oi, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        tt || an(n, t), ua(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !tt && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        tt || an(n, t), vo(n);
        var a = vt, l = Sn;
        Ui(n.type) && (vt = n.stateNode, Sn = !1), ua(
          e,
          t,
          n
        ), Wm(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), vt = a, Sn = l;
        break;
      case 5:
        tt || an(n, t), vo(n);
      case 6:
        if (n.tag === 6 && vo(n), a = vt, l = Sn, vt = null, ua(
          e,
          t,
          n
        ), vt = a, Sn = l, vt !== null)
          if (Sn)
            try {
              (vt.nodeType === 9 ? vt.body : vt.nodeName === "HTML" ? vt.ownerDocument.body : vt).removeChild(n.stateNode), ye = !0;
            } catch (o) {
              it(
                n,
                t,
                o
              );
            }
          else
            try {
              vt.removeChild(n.stateNode), ye = !0;
            } catch (o) {
              it(
                n,
                t,
                o
              );
            }
        break;
      case 18:
        vt !== null && (Sn ? (e = vt, Hm(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), zr(e)) : Hm(vt, n.stateNode));
        break;
      case 4:
        a = vt, l = Sn, vt = n.stateNode.containerInfo, Sn = !0, ua(
          e,
          t,
          n
        ), vt = a, Sn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ji(2, n, t), tt || ji(4, n, t), ua(
          e,
          t,
          n
        );
        break;
      case 1:
        tt || (an(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && kh(
          n,
          t,
          a
        )), ua(
          e,
          t,
          n
        );
        break;
      case 21:
        ua(
          e,
          t,
          n
        );
        break;
      case 22:
        tt = (a = tt) || n.memoizedState !== null, ua(
          e,
          t,
          n
        ), tt = a;
        break;
      case 30:
        an(n, t), ua(
          e,
          t,
          n
        );
        break;
      case 7:
        tt || an(n, t), ua(
          e,
          t,
          n
        );
        break;
      default:
        ua(
          e,
          t,
          n
        );
    }
  }
  function $h(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        zr(e);
      } catch (n) {
        it(t, t.return, n);
      }
    }
  }
  function Ih(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        zr(e);
      } catch (n) {
        it(t, t.return, n);
      }
  }
  function Xy(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Xh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Xh()), t;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function Fs(e, t) {
    var n = Xy(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var l = nb.bind(null, e, a);
        a.then(l, l);
      }
    });
  }
  function gn(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var o = a[l], c = e, h = t, S = h;
        e: for (; S !== null; ) {
          switch (S.tag) {
            case 27:
              if (Ui(S.type)) {
                vt = S.stateNode, Sn = !1;
                break e;
              }
              break;
            case 5:
              vt = S.stateNode, Sn = !1;
              break e;
            case 3:
            case 4:
              vt = S.stateNode.containerInfo, Sn = !0;
              break e;
          }
          S = S.return;
        }
        if (vt === null) throw Error(u(160));
        Jh(c, h, o), vt = null, Sn = !1, c = o.alternate, c !== null && (c.return = null), o.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Fh(t, e, n), t = t.sibling;
  }
  var ca = null;
  function Fh(e, t, n) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (l & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var o = 0; o < a.length; o++) {
            var c = a[o];
            c.ref.impl = c.nextImpl;
          }
        gn(t, e, n), vn(e), l & 4 && (ji(3, e, e.return), go(3, e), ji(5, e, e.return));
        break;
      case 1:
        gn(t, e, n), vn(e), l & 512 && (tt || a === null || an(a, a.return)), l & 64 && Zt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (o = ca, gn(t, e, n), vn(e), l & 512 && (tt || a === null || an(a, a.return)), l & 4)
          if (l = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (Zt)
                  e.stateNode = km(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, l = o.ownerDocument || o;
                    t: switch (t) {
                      case "title":
                        a = l.getElementsByTagName("title")[0], (!a || a[Ii] || a[_t] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = l.createElement(t), l.head.insertBefore(
                          a,
                          l.querySelector("head > title")
                        )), ln(a, t, n), a[_t] = e, K(a), t = a;
                        break e;
                      case "link":
                        if (o = ig(
                          "link",
                          "href",
                          l
                        ).get(t + (n.href || ""))) {
                          for (c = 0; c < o.length; c++)
                            if (a = o[c], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              o.splice(c, 1);
                              break t;
                            }
                        }
                        a = l.createElement(t), ln(a, t, n), l.head.appendChild(a);
                        break;
                      case "meta":
                        if (o = ig(
                          "meta",
                          "content",
                          l
                        ).get(t + (n.content || ""))) {
                          for (c = 0; c < o.length; c++)
                            if (a = o[c], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              o.splice(c, 1);
                              break t;
                            }
                        }
                        a = l.createElement(t), ln(a, t, n), l.head.appendChild(a);
                        break;
                      default:
                        throw Error(u(468, t));
                    }
                    a[_t] = e, K(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                Zt || ud(o, e.type, e.stateNode);
            else
              e.stateNode = ag(
                o,
                n,
                e.memoizedProps
              );
          else
            l !== n ? (l === null ? (t = a.stateNode, t === null || tt || t.parentNode.removeChild(t)) : l.count--, n === null ? Zt || ud(o, e.type, e.stateNode) : ag(o, n, e.memoizedProps)) : n === null && e.stateNode !== null && hf(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        gn(t, e, n), vn(e), l & 512 && (tt || a === null || an(a, a.return)), a !== null && l & 4 && hf(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (o = wa, wa = !1, gn(t, e, n), wa = o, vn(e), l & 512 && (tt || a === null || an(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            dn(t, ""), ye = !0;
          } catch (H) {
            it(e, e.return, H);
          }
        }
        l & 4 && e.stateNode != null && (t = e.memoizedProps, hf(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), l & 1024 && (Sf = !0);
        break;
      case 6:
        if (gn(t, e, n), vn(e), l & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, ye = !0;
          } catch (H) {
            it(e, e.return, H);
          }
        }
        break;
      case 3:
        if (ye = !1, du = null, o = ca, ca = Co(t.containerInfo), gn(t, e, n), ca = o, vn(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            zr(t.containerInfo);
          } catch (H) {
            it(e, e.return, H);
          }
        Sf && (Sf = !1, Wh(e)), ye = !1;
        break;
      case 4:
        l = wa, wa = Zt, a = Yt(), o = ca, ca = Co(
          e.stateNode.containerInfo
        ), gn(t, e, n), vn(e), ca = o, ye && yo && ($s = !0), ye = a, wa = l;
        break;
      case 12:
        gn(t, e, n), vn(e);
        break;
      case 31:
        gn(t, e, n), vn(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Fs(e, t)));
        break;
      case 13:
        gn(t, e, n), vn(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (eu = It()), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Fs(e, t)));
        break;
      case 22:
        o = e.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var h = Zt, S = tt, O = wa;
        Zt = h || o, wa = O || o, tt = S || c, gn(t, e, n), tt = S, wa = O, Zt = h, vn(e), l & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || a === null || c || Zt || tt || (t = c || tt, n = Zt, a = tt, Zt = o || Zt, tt = t, Ai(e, 2), Zt = n, tt = a), !o && wa || Ef(e, o)), l & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Fs(e, n))));
        break;
      case 19:
        gn(t, e, n), vn(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Fs(e, t)));
        break;
      case 30:
        l & 512 && (tt || a === null || an(a, a.return)), l = Yt(), o = yo, c = (n & 335544064) === n, h = e.memoizedProps, yo = c && La(
          h.default,
          h.update
        ) !== "none", gn(t, e, n), vn(e), c && a !== null && ye && (e.flags |= 4), yo = o, ye = l;
        break;
      case 21:
        break;
      case 7:
        l & 512 && (tt || a === null || an(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        gn(t, e, n), vn(e);
    }
  }
  function vn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (Uh(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var l = e.return; l !== null; ) {
          if (df(l)) {
            var o = l.stateNode;
            a === null ? a = [o] : a.push(o);
          }
          if (ff(l)) break;
          l = l.return;
        }
        var c = a;
        if (n == null) throw Error(u(160));
        switch (n.tag) {
          case 27:
            var h = n.stateNode, S = mf(e);
            Qs(
              e,
              S,
              h,
              c
            );
            break;
          case 5:
            var O = n.stateNode;
            n.flags & 32 && (dn(O, ""), n.flags &= -33);
            var H = mf(e);
            Qs(
              e,
              H,
              O,
              c
            );
            break;
          case 3:
          case 4:
            var G = n.stateNode.containerInfo, N = mf(e);
            gf(
              e,
              N,
              G,
              c
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (D) {
        it(e, e.return, D);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Wh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Wh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Tr = !0, t.reset(), Tr = !1), e = e.sibling;
      }
  }
  function sr(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Ph(t, e), t = t.sibling;
    else Gh(t);
  }
  function Ph(e, t) {
    var n = e.alternate;
    if (n === null) vf(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (_f = Sa = !1, qh(), sr(t, e), !Sa && !$s) {
            if (e = ba, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var l = e[a + 1];
                Ym(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + l + ")"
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
            )), _f = !0;
          }
          ba = null;
          break;
        case 5:
          sr(t, e);
          break;
        case 4:
          a = Sa, Sa = !1, sr(t, e), Sa && ($s = !0), Sa = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? vf(e, !1) : sr(t, e));
          break;
        case 30:
          a = Sa, l = qh(), Sa = !1, sr(t, e), Sa && (e.flags |= 4);
          var o = e.memoizedProps, c = e.stateNode;
          t = Ya(o, c), c = Ya(n.memoizedProps, c);
          var h = La(o.default, o.update);
          h === "none" ? t = !1 : (o = n.memoizedState, n.memoizedState = null, n = e.child, wn = 0, t = wf(
            e,
            n,
            t,
            c,
            h,
            o,
            !0
          ), wn !== (o === null ? 0 : o.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (mr(
            e,
            e.memoizedProps.onUpdate
          ), ba = l) : l !== null && (l.push.apply(l, ba), ba = l), Sa = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          sr(t, e);
      }
  }
  function _a(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Qh(e, t.alternate, t), t = t.sibling;
  }
  function Ai(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ji(4, n, n.return), Ai(
            n,
            a
          );
          break;
        case 1:
          an(n, n.return);
          var l = n.stateNode;
          typeof l.componentWillUnmount == "function" && kh(
            n,
            n.return,
            l
          ), Ai(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Wm(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          an(n, n.return), n.tag !== 5 && n.tag !== 27 || vo(n), Ai(
            n,
            a
          );
          break;
        case 6:
          vo(n);
          break;
        case 26:
          an(n, n.return), l = n.stateNode, n.memoizedState !== null || l === null || tt || l.parentNode.removeChild(l), Ai(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && Ai(
            n,
            a
          );
          break;
        case 30:
          an(n, n.return), Ai(
            n,
            a
          );
          break;
        case 7:
          an(n, n.return);
        default:
          Ai(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function fa(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, l = e, o = t, c = o.flags, h = (n & 1) !== 0;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          fa(
            l,
            o,
            n
          ), go(4, o);
          break;
        case 1:
          if (fa(
            l,
            o,
            n
          ), a = o, l = a.stateNode, typeof l.componentDidMount == "function")
            try {
              l.componentDidMount();
            } catch (H) {
              it(a, a.return, H);
            }
          if (a = o, l = a.updateQueue, l !== null) {
            var S = a.stateNode;
            try {
              var O = l.shared.hiddenCallbacks;
              if (O !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < O.length; l++)
                  wp(O[l], S);
            } catch (H) {
              it(a, a.return, H);
            }
          }
          h && c & 64 && Rh(o), ya(o, o.return);
          break;
        case 27:
          (n & 2) !== 0 && Hh(o);
        case 5:
          o.tag !== 5 && o.tag !== 27 || Dh(o), fa(
            l,
            o,
            n
          ), h && a === null && c & 4 && pf(o), ya(o, o.return);
          break;
        case 6:
          Dh(o);
          break;
        case 26:
          S = o.stateNode, o.memoizedState !== null || S === null || Zt || ud(
            Co(S.ownerDocument),
            o.type,
            S
          ), fa(
            l,
            o,
            n
          ), h && a === null && c & 4 && pf(o), ya(o, o.return);
          break;
        case 12:
          fa(
            l,
            o,
            n
          );
          break;
        case 31:
          fa(
            l,
            o,
            n
          ), h && c & 4 && $h(l, o);
          break;
        case 13:
          fa(
            l,
            o,
            n
          ), h && c & 4 && Ih(l, o);
          break;
        case 22:
          o.memoizedState === null && fa(
            l,
            o,
            n
          ), ya(o, o.return);
          break;
        case 30:
          fa(
            l,
            o,
            n
          ), ya(o, o.return);
          break;
        case 7:
          ya(o, o.return);
        default:
          fa(
            l,
            o,
            n
          );
      }
      t = t.sibling;
    }
  }
  function zf(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && no(n));
  }
  function Cf(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && no(e));
  }
  function In(e, t, n, a) {
    var l = (n & 335544064) === n;
    if (t.subtreeFlags & (l ? 10262 : 10256))
      for (t = t.child; t !== null; )
        em(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else l && Vh(t);
  }
  function em(e, t, n, a) {
    var l = (n & 335544064) === n;
    l && t.alternate === null && t.return !== null && t.return.alternate !== null && Js(t);
    var o = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        In(
          e,
          t,
          n,
          a
        ), o & 2048 && go(9, t);
        break;
      case 1:
        In(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        In(
          e,
          t,
          n,
          a
        ), l && _f && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), o & 2048 && (o = null, t.alternate !== null && (o = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== o && (t.refCount++, o != null && no(o)));
        break;
      case 12:
        if (o & 2048) {
          In(
            e,
            t,
            n,
            a
          ), o = t.stateNode;
          try {
            var c = t.memoizedProps, h = c.id, S = c.onPostCommit;
            typeof S == "function" && S(
              h,
              t.alternate === null ? "mount" : "update",
              o.passiveEffectDuration,
              -0
            );
          } catch (O) {
            it(t, t.return, O);
          }
        } else
          In(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        In(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        In(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = t.stateNode, h = t.alternate, t.memoizedState !== null ? (l && h !== null && h.memoizedState === null && Js(h), c._visibility & 2 ? In(
          e,
          t,
          n,
          a
        ) : bo(
          e,
          t
        )) : (l && h !== null && h.memoizedState !== null && Js(t), c._visibility & 2 ? In(
          e,
          t,
          n,
          a
        ) : (c._visibility |= 2, ur(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), o & 2048 && zf(h, t);
        break;
      case 24:
        In(
          e,
          t,
          n,
          a
        ), o & 2048 && Cf(t.alternate, t);
        break;
      case 30:
        l && (o = t.alternate, o !== null && (xa(o.child, !0), xa(t.child, !0))), In(
          e,
          t,
          n,
          a
        );
        break;
      default:
        In(
          e,
          t,
          n,
          a
        );
    }
  }
  function ur(e, t, n, a, l) {
    for (l = l && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var o = e, c = t, h = n, S = a, O = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          ur(
            o,
            c,
            h,
            S,
            l
          ), go(8, c);
          break;
        case 23:
          break;
        case 22:
          var H = c.stateNode;
          c.memoizedState !== null ? H._visibility & 2 ? ur(
            o,
            c,
            h,
            S,
            l
          ) : bo(
            o,
            c
          ) : (H._visibility |= 2, ur(
            o,
            c,
            h,
            S,
            l
          )), l && O & 2048 && zf(
            c.alternate,
            c
          );
          break;
        case 24:
          ur(
            o,
            c,
            h,
            S,
            l
          ), l && O & 2048 && Cf(c.alternate, c);
          break;
        default:
          ur(
            o,
            c,
            h,
            S,
            l
          );
      }
      t = t.sibling;
    }
  }
  function bo(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, l = a.flags;
        switch (a.tag) {
          case 22:
            bo(n, a), l & 2048 && zf(
              a.alternate,
              a
            );
            break;
          case 24:
            bo(n, a), l & 2048 && Cf(a.alternate, a);
            break;
          default:
            bo(n, a);
        }
        t = t.sibling;
      }
  }
  var yl = 8192;
  function bl(e, t, n) {
    if (e.subtreeFlags & yl)
      for (e = e.child; e !== null; )
        tm(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function tm(e, t, n) {
    switch (e.tag) {
      case 26:
        bl(
          e,
          t,
          n
        ), e.flags & yl && (e.memoizedState !== null ? Ib(
          n,
          ca,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && sg(n, e)));
        break;
      case 5:
        bl(
          e,
          t,
          n
        ), e.flags & yl && (e = e.stateNode, (t & 335544128) === t && sg(n, e));
        break;
      case 3:
      case 4:
        var a = ca;
        ca = Co(e.stateNode.containerInfo), bl(
          e,
          t,
          n
        ), ca = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = yl, yl = 16777216, bl(
          e,
          t,
          n
        ), yl = a) : bl(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & yl) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var l = e.stateNode;
          l.paired = null, Dn === null && (Dn = /* @__PURE__ */ new Map()), Dn.set(a, l);
        }
        bl(
          e,
          t,
          n
        );
        break;
      default:
        bl(
          e,
          t,
          n
        );
    }
  }
  function nm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function xo(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          Kt = a, im(
            a,
            e
          );
        }
      nm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        am(e), e = e.sibling;
  }
  function am(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        xo(e), e.flags & 2048 && ji(9, e, e.return);
        break;
      case 3:
        xo(e);
        break;
      case 12:
        xo(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Ws(e)) : xo(e);
        break;
      default:
        xo(e);
    }
  }
  function Ws(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          Kt = a, im(
            a,
            e
          );
        }
      nm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          ji(8, t, t.return), Ws(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Ws(t));
          break;
        default:
          Ws(t);
      }
      e = e.sibling;
    }
  }
  function im(e, t) {
    for (; Kt !== null; ) {
      var n = Kt;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          ji(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          no(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, Kt = a;
      else
        e: for (n = e; Kt !== null; ) {
          a = Kt;
          var l = a.sibling, o = a.return;
          if (Kh(a), a === n) {
            Kt = null;
            break e;
          }
          if (l !== null) {
            l.return = o, Kt = l;
            break e;
          }
          Kt = o;
        }
    }
  }
  var Qy = {
    getCacheForType: function(e) {
      var t = en(Dt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return en(Dt).controller.signal;
    }
  }, Zy = typeof WeakMap == "function" ? WeakMap : Map, Pe = 0, ct = null, qe = null, Ge = 0, at = 0, Un = null, Oi = !1, cr = !1, Nf = !1, Ia = 0, jt = 0, Mi = 0, xl = 0, Ps = 0, Hn = 0, fr = 0, wo = null, _n = null, jf = !1, eu = 0, lm = 0, tu = 1 / 0, nu = null, Ri = null, Tt = 0, da = null, wl = null, Ea = 0, Af = 0, Of = null, rm = null, dr = null, pr = null, hr = null, So = 0, au = null;
  function Bn() {
    return (Pe & 2) !== 0 && Ge !== 0 ? Ge & -Ge : ae.T !== null ? Lf() : Gn();
  }
  function om() {
    if (Hn === 0)
      if ((Ge & 536870912) === 0 || He) {
        var e = ma;
        ma <<= 1, (ma & 3932160) === 0 && (ma = 262144), Hn = e;
      } else Hn = 536870912;
    return e = tn.current, e !== null && (e.flags |= 32), Hn;
  }
  function mr(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = Lm(
        Ya(e.memoizedProps, n)
      )), pr === null && (pr = []), pr.push(t.bind(null, a));
    }
  }
  function En(e, t, n) {
    (e === ct && (at === 2 || at === 9) || e.cancelPendingCommit !== null) && (gr(e, 0), ki(
      e,
      Ge,
      Hn,
      !1
    )), Ha(e, n), ((Pe & 2) === 0 || e !== ct) && (e === ct && ((Pe & 2) === 0 && (xl |= n), jt === 4 && ki(
      e,
      Ge,
      Hn,
      !1
    )), Ta(e));
  }
  function sm(e, t, n) {
    if ((Pe & 6) !== 0) throw Error(u(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ia(e, t), l = a ? $y(e, t) : Rf(e, t, !0), o = a;
    do {
      if (l === 0) {
        cr && !a && ki(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, o && !Ky(n)) {
          l = Rf(e, t, !1), o = !1;
          continue;
        }
        if (l === 2) {
          if (o = t, e.errorRecoveryDisabledLanes & o)
            var c = 0;
          else
            c = e.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            t = c;
            e: {
              var h = e;
              l = wo;
              var S = h.current.memoizedState.isDehydrated;
              if (S && (gr(h, c).flags |= 256), c = Rf(
                h,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Nf && !S) {
                  h.errorRecoveryDisabledLanes |= o, xl |= o, l = 4;
                  break e;
                }
                o = _n, _n = l, o !== null && (_n === null ? _n = o : _n.push.apply(
                  _n,
                  o
                ));
              }
              l = c;
            }
            if (o = !1, l !== 2) continue;
          }
        }
        if (l === 1) {
          gr(e, 0), ki(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, o = l, o) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              ki(
                a,
                t,
                Hn,
                !Oi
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
          if ((t & 62914560) === t && (l = eu + 300 - It(), 10 < l)) {
            if (ki(
              a,
              t,
              Hn,
              !Oi
            ), aa(a, 0, !0) !== 0) break e;
            Ea = t, a.timeoutHandle = Wf(
              um.bind(
                null,
                a,
                n,
                _n,
                nu,
                jf,
                t,
                Hn,
                xl,
                fr,
                Oi,
                o,
                "Throttled",
                -0,
                0
              ),
              l
            );
            break e;
          }
          um(
            a,
            n,
            _n,
            nu,
            jf,
            t,
            Hn,
            xl,
            fr,
            Oi,
            o,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Ta(e);
  }
  function um(e, t, n, a, l, o, c, h, S, O, H, G, N, D) {
    e.timeoutHandle = -1;
    var P = t.subtreeFlags, pe = (o & 335544064) === o;
    if (G = null, (pe || P & 8192 || (P & 16785408) === 16785408) && (G = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: pn
    }, Dn = null, tm(
      t,
      o,
      G
    ), pe && (P = G, pe = e.containerInfo, pe = (pe.nodeType === 9 ? pe : pe.ownerDocument).__reactViewTransition, pe != null && (P.count++, P.waitingForViewTransition = !0, P = Ao.bind(P), pe.finished.then(P, P))), P = (o & 62914560) === o ? eu - It() : (o & 4194048) === o ? lm - It() : 0, P = Fb(
      G,
      P
    ), P !== null)) {
      Ea = o, e.cancelPendingCommit = P(
        vm.bind(
          null,
          e,
          t,
          o,
          n,
          a,
          l,
          c,
          h,
          S,
          O,
          H,
          G,
          null,
          N,
          D
        )
      ), ki(e, o, c, !O);
      return;
    }
    vm(
      e,
      t,
      o,
      n,
      a,
      l,
      c,
      h,
      S,
      O,
      H,
      G
    );
  }
  function Ky(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var l = n[a], o = l.getSnapshot;
          l = l.value;
          try {
            if (!Rn(o(), l)) return !1;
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
  function ki(e, t, n, a) {
    t = fi(e, t), t &= ~Ps, t &= ~xl, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var l = t; 0 < l; ) {
      var o = 31 - Gt(l), c = 1 << o;
      a[o] = -1, l &= ~c;
    }
    n !== 0 && ra(e, n, t);
  }
  function iu() {
    return (Pe & 6) === 0 ? (_o(0), !1) : !0;
  }
  function Mf() {
    if (qe !== null) {
      if (at === 0)
        var e = qe.return;
      else
        e = qe, Xa = sl = null, qc(e), nr = null, lo = 0, e = qe;
      for (; e !== null; )
        Mh(e.alternate, e), e = e.return;
      qe = null;
    }
  }
  function gr(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, vb(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Ea = 0, Mf(), ct = e, qe = n = Va(e.current, null), Ge = t, at = 0, Un = null, Oi = !1, cr = ia(e, t), Nf = !1, fr = Hn = Ps = xl = Mi = jt = 0, _n = wo = null, jf = !1, Ia = fi(e, t), ds(), n;
  }
  function cm(e, t) {
    Re = null, ae.H = Hs, t === tr || t === _s ? (t = vp(), at = 3) : t === zc ? (t = vp(), at = 4) : at = t === ef ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Un = t, qe === null && (jt = 1, Bs(
      e,
      Zn(t, e.current)
    ));
  }
  function fm() {
    var e = tn.current;
    return e === null ? !0 : (Ge & 4194048) === Ge ? fn === null : (Ge & 62914560) === Ge || (Ge & 536870912) !== 0 ? e === fn : !1;
  }
  function dm() {
    var e = ae.H;
    return ae.H = Hs, e === null ? Hs : e;
  }
  function pm() {
    var e = ae.A;
    return ae.A = Qy, e;
  }
  function lu() {
    jt = 4, Oi || (Ge & 4194048) !== Ge && tn.current !== null || (cr = !0), (Mi & 134217727) === 0 && (xl & 134217727) === 0 || ct === null || ki(
      ct,
      Ge,
      Hn,
      !1
    );
  }
  function Rf(e, t, n) {
    var a = Pe;
    Pe |= 2;
    var l = dm(), o = pm();
    (ct !== e || Ge !== t) && (nu = null, gr(e, t)), t = !1;
    var c = jt;
    e: do
      try {
        if (at !== 0 && qe !== null) {
          var h = qe, S = Un;
          switch (at) {
            case 8:
              Mf(), c = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              tn.current === null && (t = !0);
              var O = at;
              if (at = 0, Un = null, vr(e, h, S, O), n && cr) {
                c = 0;
                break e;
              }
              break;
            default:
              O = at, at = 0, Un = null, vr(e, h, S, O);
          }
        }
        Jy(), c = jt;
        break;
      } catch (H) {
        cm(e, H);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Xa = sl = null, Pe = a, ae.H = l, ae.A = o, qe === null && (ct = null, Ge = 0, ds()), c;
  }
  function Jy() {
    for (; qe !== null; ) hm(qe);
  }
  function $y(e, t) {
    var n = Pe;
    Pe |= 2;
    var a = dm(), l = pm();
    ct !== e || Ge !== t ? (nu = null, tu = It() + 500, gr(e, t)) : cr = ia(
      e,
      t
    );
    e: do
      try {
        if (at !== 0 && qe !== null) {
          t = qe;
          var o = Un;
          t: switch (at) {
            case 1:
              at = 0, Un = null, vr(e, t, o, 1);
              break;
            case 2:
            case 9:
              if (mp(o)) {
                at = 0, Un = null, mm(t);
                break;
              }
              t = function() {
                at !== 2 && at !== 9 || ct !== e || (at = 7), Ta(e);
              }, o.then(t, t);
              break e;
            case 3:
              at = 7;
              break e;
            case 4:
              at = 5;
              break e;
            case 7:
              mp(o) ? (at = 0, Un = null, mm(t)) : (at = 0, Un = null, vr(e, t, o, 7));
              break;
            case 5:
              var c = null;
              switch (qe.tag) {
                case 26:
                  c = qe.memoizedState;
                case 5:
                case 27:
                  var h = qe;
                  if (c ? rg(c) : h.stateNode.complete) {
                    at = 0, Un = null;
                    var S = h.sibling;
                    if (S !== null) qe = S;
                    else {
                      var O = h.return;
                      O !== null ? (qe = O, ru(O)) : qe = null;
                    }
                    break t;
                  }
              }
              at = 0, Un = null, vr(e, t, o, 5);
              break;
            case 6:
              at = 0, Un = null, vr(e, t, o, 6);
              break;
            case 8:
              Mf(), jt = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        Iy();
        break;
      } catch (H) {
        cm(e, H);
      }
    while (!0);
    return Xa = sl = null, ae.H = a, ae.A = l, Pe = n, qe !== null ? 0 : (ct = null, Ge = 0, ds(), jt);
  }
  function Iy() {
    for (; qe !== null && !ri(); )
      hm(qe);
  }
  function hm(e) {
    var t = Ah(e.alternate, e, Ia);
    e.memoizedProps = e.pendingProps, t === null ? ru(e) : qe = t;
  }
  function mm(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = _h(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ge
        );
        break;
      case 11:
        t = _h(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ge
        );
        break;
      case 5:
        qc(t);
        var a = t;
        a === Qt && (He ? (ys(a), a.tag === 5 && a.stateNode != null && (ft = a.stateNode)) : (ys(a), He = !0));
      default:
        Mh(n, t), t = qe = ip(t, Ia), t = Ah(n, t, Ia);
    }
    e.memoizedProps = e.pendingProps, t === null ? ru(e) : qe = t;
  }
  function vr(e, t, n, a) {
    Xa = sl = null, qc(t), nr = null, lo = 0;
    var l = t.return;
    try {
      if (Hy(
        e,
        l,
        t,
        n,
        Ge
      )) {
        jt = 1, Bs(
          e,
          Zn(n, e.current)
        ), qe = null;
        return;
      }
    } catch (o) {
      if (l !== null) throw qe = l, o;
      jt = 1, Bs(
        e,
        Zn(n, e.current)
      ), qe = null;
      return;
    }
    t.flags & 32768 ? (He || a === 1 ? e = !0 : cr || (Ge & 536870912) !== 0 ? e = !1 : (Oi = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = tn.current, a !== null && a.tag === 13 && (a.flags |= 16384))), gm(t, e)) : ru(t);
  }
  function ru(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        gm(
          t,
          Oi
        );
        return;
      }
      e = t.return;
      var n = Ly(
        t.alternate,
        t,
        Ia
      );
      if (n !== null) {
        qe = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        qe = t;
        return;
      }
      qe = t = e;
    } while (t !== null);
    jt === 0 && (jt = 5);
  }
  function gm(e, t) {
    do {
      var n = Vy(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, qe = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        qe = e;
        return;
      }
      qe = e = n;
    } while (e !== null);
    jt = 6, qe = null;
  }
  function vm(e, t, n, a, l, o, c, h, S, O, H, G) {
    e.cancelPendingCommit = null;
    do
      ou();
    while (Tt !== 0);
    if ((Pe & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      e === ct && (qe = ct = null, Ge = 0), wl = t, da = e, Ea = n, Of = l, rm = a, Fy(
        e,
        t,
        n,
        c,
        h,
        S,
        G
      );
    }
  }
  function Fy(e, t, n, a, l, o, c) {
    var h = t.lanes | t.childLanes;
    if (Af = h, h |= pc, Ul(
      e,
      n,
      h,
      a,
      l,
      o
    ), pr = null, (n & 335544064) === n ? (hr = Ty(e), a = 10262) : (hr = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, ab(yn, function() {
      return Hf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Zs = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = ae.T, ae.T = null, l = ce.p, ce.p = 2, o = Pe, Pe |= 4;
      try {
        Gy(e, t, n);
      } finally {
        Pe = o, ce.p = l, ae.T = a;
      }
    }
    Tt = 1, Zs ? dr = _b(
      c,
      e.containerInfo,
      hr,
      kf,
      Df,
      Py,
      Uf,
      Hf,
      Wy
    ) : (kf(), Df(), Uf());
  }
  function Wy(e) {
    if (Tt !== 0) {
      var t = da.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Py() {
    Tt === 3 && (Tt = 0, Ph(wl, da), Tt = 4);
  }
  function kf() {
    if (Tt === 1) {
      Tt = 0;
      var e = da, t = wl, n = Ea, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = ae.T, ae.T = null;
        var l = ce.p;
        ce.p = 2;
        var o = Pe;
        Pe |= 4;
        try {
          yo = $s = !1, Fh(t, e, n), n = $f;
          var c = J0(e.containerInfo), h = n.focusedElem, S = n.selectionRange;
          if (c !== h && h && h.ownerDocument && K0(
            h.ownerDocument.documentElement,
            h
          )) {
            if (S !== null && sc(h)) {
              var O = S.start, H = S.end;
              if (H === void 0 && (H = O), "selectionStart" in h)
                h.selectionStart = O, h.selectionEnd = Math.min(
                  H,
                  h.value.length
                );
              else {
                var G = h.ownerDocument || document, N = G && G.defaultView || window;
                if (N.getSelection) {
                  var D = N.getSelection(), P = h.textContent.length, pe = Math.min(S.start, P), ke = S.end === void 0 ? pe : Math.min(S.end, P);
                  !D.extend && pe > ke && (c = ke, ke = pe, pe = c);
                  var A = Z0(
                    h,
                    pe
                  ), T = Z0(
                    h,
                    ke
                  );
                  if (A && T && (D.rangeCount !== 1 || D.anchorNode !== A.node || D.anchorOffset !== A.offset || D.focusNode !== T.node || D.focusOffset !== T.offset)) {
                    var R = G.createRange();
                    R.setStart(A.node, A.offset), D.removeAllRanges(), pe > ke ? (D.addRange(R), D.extend(T.node, T.offset)) : (R.setEnd(T.node, T.offset), D.addRange(R));
                  }
                }
              }
            }
            for (G = [], D = h; D = D.parentNode; )
              D.nodeType === 1 && G.push({
                element: D,
                left: D.scrollLeft,
                top: D.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < G.length; h++) {
              var V = G[h];
              V.element.scrollLeft = V.left, V.element.scrollTop = V.top;
            }
          }
          Tr = !!Jf, $f = Jf = null;
        } finally {
          Pe = o, ce.p = l, ae.T = a;
        }
      }
      e.current = t, Tt = 2;
    }
  }
  function Df() {
    if (Tt === 2) {
      Tt = 0;
      var e = da, t = wl, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = ae.T, ae.T = null;
        var a = ce.p;
        ce.p = 2;
        var l = Pe;
        Pe |= 4;
        try {
          Qh(e, t.alternate, t);
        } finally {
          Pe = l, ce.p = a, ae.T = n;
        }
      }
      Tt = 3;
    }
  }
  function Uf() {
    if (Tt === 4 || Tt === 3) {
      Tt = 0;
      var e = dr;
      dr = null, Br();
      var t = da, n = wl, a = Ea, l = rm, o = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & o) !== 0 || (n.flags & o) !== 0 ? Tt = 5 : (Tt = 0, wl = da = null, ym(t, t.pendingLanes)), o = t.pendingLanes, o === 0 && (Ri = null), Vn(a), n = n.stateNode, un && typeof un.onCommitFiberRoot == "function")
        try {
          un.onCommitFiberRoot(
            oi,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        n = ae.T, o = ce.p, ce.p = 2, ae.T = null;
        try {
          for (var c = t.onRecoverableError, h = 0; h < l.length; h++) {
            var S = l[h];
            c(S.value, {
              componentStack: S.stack
            });
          }
        } finally {
          ae.T = n, ce.p = o;
        }
      }
      if (l = pr, c = hr, hr = null, l !== null && (pr = null, c === null && (c = []), e !== null))
        for (S = 0; S < l.length; S++)
          n = (0, l[S])(
            c
          ), n !== void 0 && e.finished.finally(n);
      (Ea & 3) !== 0 && ou(), Ta(t), o = t.pendingLanes, (a & 261930) !== 0 && (o & 42) !== 0 ? t === au ? So++ : (So = 0, au = t) : (So = 0, au = null), _o(0);
    }
  }
  function ym(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, no(t)));
  }
  function ou() {
    return dr !== null && (dr.skipTransition(), dr = null), kf(), Df(), Uf(), Hf();
  }
  function Hf() {
    if (Tt !== 5) return !1;
    var e = da, t = Af;
    Af = 0;
    var n = Vn(Ea), a = ae.T, l = ce.p;
    try {
      ce.p = 32 > n ? 32 : n, ae.T = null, n = Of, Of = null;
      var o = da, c = Ea;
      if (Tt = 0, wl = da = null, Ea = 0, (Pe & 6) !== 0) throw Error(u(331));
      var h = Pe;
      if (Pe |= 4, am(o.current), em(
        o,
        o.current,
        c,
        n
      ), Pe = h, _o(0, !1), un && typeof un.onPostCommitFiberRoot == "function")
        try {
          un.onPostCommitFiberRoot(oi, o);
        } catch {
        }
      return !0;
    } finally {
      ce.p = l, ae.T = a, ym(e, t);
    }
  }
  function bm(e, t, n) {
    t = Zn(n, t), t = Pc(e.stateNode, t, 2), e = Ti(e, t, 2), e !== null && (Ha(e, 2), Ta(e));
  }
  function it(e, t, n) {
    if (e.tag === 3)
      bm(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          bm(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ri === null || !Ri.has(a))) {
            e = Zn(n, e), n = mh(2), a = Ti(t, n, 2), a !== null && (gh(
              n,
              a,
              t,
              e
            ), Ha(a, 2), Ta(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Bf(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Zy();
      var l = /* @__PURE__ */ new Set();
      a.set(t, l);
    } else
      l = a.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), a.set(t, l));
    l.has(n) || (Nf = !0, l.add(n), e = eb.bind(null, e, t, n), t.then(e, e));
  }
  function eb(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, ct === e && (Ge & n) === n && ((jt === 4 || jt === 3 && (Ge & 62914560) === Ge && 300 > It() - eu) && (Pe & 2) === 0 ? gr(e, 0) : Ps |= n, fr === Ge && (fr = 0)), Ta(e);
  }
  function xm(e, t) {
    t === 0 && (t = la()), e = ll(e, t), e !== null && (Ha(e, t), Ta(e));
  }
  function tb(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), xm(e, n);
  }
  function nb(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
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
    a !== null && a.delete(t), xm(e, n);
  }
  function ab(e, t) {
    return Ki(e, t);
  }
  var yr = null, br = null, qf = !1, su = !1, Yf = !1, Di = 0;
  function Ta(e) {
    e !== br && e.next === null && (br === null ? yr = br = e : br = br.next = e), su = !0, qf || (qf = !0, lb());
  }
  function _o(e, t) {
    if (!Yf && su) {
      Yf = !0;
      do
        for (var n = !1, a = yr; a !== null; ) {
          if (e !== 0) {
            var l = a.pendingLanes;
            if (l === 0) var o = 0;
            else {
              var c = a.suspendedLanes, h = a.pingedLanes;
              o = (1 << 31 - Gt(42 | e) + 1) - 1, o &= l & ~(c & ~h), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (n = !0, Em(a, o));
          } else
            o = Ge, o = aa(
              a,
              a === ct ? o : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (o & 3) === 0 || ia(a, o) || (n = !0, Em(a, o));
          a = a.next;
        }
      while (n);
      Yf = !1;
    }
  }
  function ib() {
    wm();
  }
  function wm() {
    su = qf = !1;
    var e = 0;
    Di !== 0 && gb() && (e = Di);
    for (var t = It(), n = null, a = yr; a !== null; ) {
      var l = a.next, o = Sm(a, t);
      o === 0 ? (a.next = null, n === null ? yr = l : n.next = l, l === null && (br = n)) : (n = a, (e !== 0 || (o & 3) !== 0) && (su = !0)), a = l;
    }
    Tt !== 0 && Tt !== 5 || _o(e), Di !== 0 && (Di = 0);
  }
  function Sm(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
      var c = 31 - Gt(o), h = 1 << c, S = l[c];
      S === -1 ? ((h & n) === 0 || (h & a) !== 0) && (l[c] = Yr(h, t)) : S <= t && (e.expiredLanes |= h), o &= ~h;
    }
    if (t = ct, n = Ge, n = aa(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (at === 2 || at === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && li(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || ia(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && li(a), Vn(n)) {
        case 2:
        case 8:
          n = kl;
          break;
        case 32:
          n = yn;
          break;
        case 268435456:
          n = qr;
          break;
        default:
          n = yn;
      }
      return a = _m.bind(null, e), n = Ki(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && li(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function _m(e, t) {
    if (Tt !== 0 && Tt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (ou() && e.callbackNode !== n)
      return null;
    var a = Ge;
    return a = aa(
      e,
      e === ct ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (sm(e, a, t), Sm(e, It()), e.callbackNode != null && e.callbackNode === n ? _m.bind(null, e) : null);
  }
  function Em(e, t) {
    if (ou()) return null;
    sm(e, t, !0);
  }
  function lb() {
    yb(function() {
      (Pe & 6) !== 0 ? Ki(
        ha,
        ib
      ) : wm();
    });
  }
  function Lf() {
    if (Di === 0) {
      var e = fl;
      e === 0 && (e = Da, Da <<= 1, (Da & 261888) === 0 && (Da = 256)), Di = e;
    }
    return Di;
  }
  function Tm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Wt(e);
  }
  function rb(e, t, n, a, l) {
    if (t === "submit" && n && n.stateNode === l) {
      var o = Tm(
        (l[Ft] || null).action
      ), c = a.submitter;
      c && (t = (t = c[Ft] || null) ? Tm(t.formAction) : c.getAttribute("formAction"), t !== null && (o = t, c = null));
      var h = new ss(
        "action",
        "action",
        null,
        a,
        l
      );
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Di !== 0) {
                  var S = new FormData(l, c);
                  Jc(
                    n,
                    {
                      pending: !0,
                      data: S,
                      method: l.method,
                      action: o
                    },
                    null,
                    S
                  );
                }
              } else
                typeof o == "function" && (h.preventDefault(), S = new FormData(l, c), Jc(
                  n,
                  {
                    pending: !0,
                    data: S,
                    method: l.method,
                    action: o
                  },
                  o,
                  S
                ));
            },
            currentTarget: l
          }
        ]
      });
    }
  }
  for (var Vf = 0; Vf < dc.length; Vf++) {
    var Gf = dc[Vf], ob = Gf.toLowerCase(), sb = Gf[0].toUpperCase() + Gf.slice(1);
    sa(
      ob,
      "on" + sb
    );
  }
  sa(F0, "onAnimationEnd"), sa(W0, "onAnimationIteration"), sa(P0, "onAnimationStart"), sa("dblclick", "onDoubleClick"), sa("focusin", "onFocus"), sa("focusout", "onBlur"), sa(vy, "onTransitionRun"), sa(yy, "onTransitionStart"), sa(by, "onTransitionCancel"), sa(ep, "onTransitionEnd"), ot("onMouseEnter", ["mouseout", "mouseover"]), ot("onMouseLeave", ["mouseout", "mouseover"]), ot("onPointerEnter", ["pointerout", "pointerover"]), ot("onPointerLeave", ["pointerout", "pointerover"]), Ue(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ue(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ue("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ue(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ue(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ue(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Eo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), ub = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Eo)
  );
  function zm(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], l = a.event;
      a = a.listeners;
      e: {
        var o = void 0;
        if (t)
          for (var c = a.length - 1; 0 <= c; c--) {
            var h = a[c], S = h.instance, O = h.currentTarget;
            if (h = h.listener, S !== o && l.isPropagationStopped())
              break e;
            o = h, l.currentTarget = O;
            try {
              o(l);
            } catch (H) {
              fs(H);
            }
            l.currentTarget = null, o = S;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (h = a[c], S = h.instance, O = h.currentTarget, h = h.listener, S !== o && l.isPropagationStopped())
              break e;
            o = h, l.currentTarget = O;
            try {
              o(l);
            } catch (H) {
              fs(H);
            }
            l.currentTarget = null, o = S;
          }
      }
    }
  }
  function Ye(e, t) {
    var n = t[Lr];
    n === void 0 && (n = t[Lr] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (Cm(t, e, 2, !1), n.add(a));
  }
  function Xf(e, t, n) {
    var a = 0;
    t && (a |= 4), Cm(
      n,
      e,
      a,
      t
    );
  }
  var uu = "_reactListening" + Math.random().toString(36).slice(2);
  function Qf(e) {
    if (!e[uu]) {
      e[uu] = !0, Ne.forEach(function(n) {
        n !== "selectionchange" && (ub.has(n) || Xf(n, !1, e), Xf(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[uu] || (t[uu] = !0, Xf("selectionchange", !1, t));
    }
  }
  function Cm(e, t, n, a) {
    switch (gg(t)) {
      case 2:
        var l = tx;
        break;
      case 8:
        l = nx;
        break;
      default:
        l = fd;
    }
    n = l.bind(
      null,
      t,
      n,
      e
    ), l = void 0, !nl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), a ? l !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: l
    }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, {
      passive: l
    }) : e.addEventListener(t, n, !1);
  }
  function Zf(e, t, n, a, l) {
    var o = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var h = a.stateNode.containerInfo;
          if (h === l) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var S = c.tag;
              if ((S === 3 || S === 4) && c.stateNode.containerInfo === l)
                return;
              c = c.return;
            }
          for (; h !== null; ) {
            if (c = oa(h), c === null) return;
            if (S = c.tag, S === 5 || S === 6 || S === 26 || S === 27) {
              a = o = c;
              continue e;
            }
            h = h.parentNode;
          }
        }
        a = a.return;
      }
    tl(function() {
      var O = o, H = el(n), G = [];
      e: {
        var N = tp.get(e);
        if (N !== void 0) {
          var D = ss, P = e;
          switch (e) {
            case "keypress":
              if (rs(n) === 0) break e;
            case "keydown":
            case "keyup":
              D = K1;
              break;
            case "focusin":
              P = "focus", D = nc;
              break;
            case "focusout":
              P = "blur", D = nc;
              break;
            case "beforeblur":
            case "afterblur":
              D = nc;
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
              D = A0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              D = D1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              D = W1;
              break;
            case F0:
            case W0:
            case P0:
              D = B1;
              break;
            case ep:
              D = ey;
              break;
            case "scroll":
            case "scrollend":
              D = R1;
              break;
            case "wheel":
              D = ny;
              break;
            case "copy":
            case "cut":
            case "paste":
              D = Y1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              D = M0;
              break;
            case "submit":
              D = I1;
              break;
            case "toggle":
            case "beforetoggle":
              D = iy;
          }
          var pe = (t & 4) !== 0, ke = !pe && (e === "scroll" || e === "scrollend"), A = pe ? N !== null ? N + "Capture" : null : N;
          pe = [];
          for (var T = O, R; T !== null; ) {
            var V = T;
            if (R = V.stateNode, V = V.tag, V !== 5 && V !== 26 && V !== 27 || R === null || A === null || (V = qa(T, A), V != null && pe.push(
              To(T, V, R)
            )), ke) break;
            T = T.return;
          }
          0 < pe.length && (N = new D(
            N,
            P,
            null,
            n,
            H
          ), G.push({ event: N, listeners: pe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (D = e === "mouseover" || e === "pointerover", N = e === "mouseout" || e === "pointerout", D && n !== Pi && (P = n.relatedTarget || n.fromElement) && (oa(P) || P[Nn]))
            break e;
          (N || D) && (P = H.window === H ? H : (D = H.ownerDocument) ? D.defaultView || D.parentWindow : window, N ? (D = n.relatedTarget || n.toElement, N = O, D = D ? oa(D) : null, D !== null && (ke = p(D), pe = D.tag, D !== ke || pe !== 5 && pe !== 27 && pe !== 6) && (D = null)) : (N = null, D = O), N !== D && (pe = A0, V = "onMouseLeave", A = "onMouseEnter", T = "mouse", (e === "pointerout" || e === "pointerover") && (pe = M0, V = "onPointerLeave", A = "onPointerEnter", T = "pointer"), ke = N == null ? P : U(N), R = D == null ? P : U(D), P = new pe(
            V,
            T + "leave",
            N,
            n,
            H
          ), P.target = ke, P.relatedTarget = R, V = null, oa(H) === O && (pe = new pe(
            A,
            T + "enter",
            D,
            n,
            H
          ), pe.target = R, pe.relatedTarget = ke, V = pe), ke = V, pe = N && D ? Z(
            N,
            D,
            cb
          ) : null, N !== null && Nm(
            G,
            P,
            N,
            pe,
            !1
          ), D !== null && ke !== null && Nm(
            G,
            ke,
            D,
            pe,
            !0
          )));
        }
        e: {
          if (N = O ? U(O) : window, D = N.nodeName && N.nodeName.toLowerCase(), D === "select" || D === "input" && N.type === "file")
            var re = Y0;
          else if (B0(N))
            if (L0)
              re = hy;
            else {
              re = dy;
              var Xe = fy;
            }
          else
            D = N.nodeName, !D || D.toLowerCase() !== "input" || N.type !== "checkbox" && N.type !== "radio" ? O && Wi(O.elementType) && (re = Y0) : re = py;
          if (re && (re = re(e, O))) {
            q0(
              G,
              re,
              n,
              H
            );
            break e;
          }
          Xe && Xe(e, N, O);
        }
        switch (Xe = O ? U(O) : window, e) {
          case "focusin":
            (B0(Xe) || Xe.contentEditable === "true") && (Kl = Xe, uc = O, Pr = null);
            break;
          case "focusout":
            Pr = uc = Kl = null;
            break;
          case "mousedown":
            cc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            cc = !1, $0(G, n, H);
            break;
          case "selectionchange":
            if (gy) break;
          case "keydown":
          case "keyup":
            $0(G, n, H);
        }
        var me;
        if (ic)
          e: {
            switch (e) {
              case "compositionstart":
                var _e = "onCompositionStart";
                break e;
              case "compositionend":
                _e = "onCompositionEnd";
                break e;
              case "compositionupdate":
                _e = "onCompositionUpdate";
                break e;
            }
            _e = void 0;
          }
        else
          Zl ? U0(e, n) && (_e = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (_e = "onCompositionStart");
        _e && (R0 && n.locale !== "ko" && (Zl || _e !== "onCompositionStart" ? _e === "onCompositionEnd" && Zl && (me = N0()) : (gi = H, Pu = "value" in gi ? gi.value : gi.textContent, Zl = !0)), Xe = cu(O, _e), 0 < Xe.length && (_e = new O0(
          _e,
          e,
          null,
          n,
          H
        ), G.push({ event: _e, listeners: Xe }), me ? _e.data = me : (me = H0(n), me !== null && (_e.data = me)))), (me = ry ? oy(e, n) : sy(e, n)) && (_e = cu(O, "onBeforeInput"), 0 < _e.length && (Xe = new O0(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          H
        ), G.push({
          event: Xe,
          listeners: _e
        }), Xe.data = me)), rb(
          G,
          e,
          O,
          n,
          H
        );
      }
      zm(G, t);
    });
  }
  function To(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function cu(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var l = e, o = l.stateNode;
      if (l = l.tag, l !== 5 && l !== 26 && l !== 27 || o === null || (l = qa(e, n), l != null && a.unshift(
        To(e, l, o)
      ), l = qa(e, t), l != null && a.push(
        To(e, l, o)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function cb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Nm(e, t, n, a, l) {
    for (var o = t._reactName, c = []; n !== null && n !== a; ) {
      var h = n, S = h.alternate, O = h.stateNode;
      if (h = h.tag, S !== null && S === a) break;
      h !== 5 && h !== 26 && h !== 27 || O === null || (S = O, l ? (O = qa(n, o), O != null && c.unshift(
        To(n, O, S)
      )) : l || (O = qa(n, o), O != null && c.push(
        To(n, O, S)
      ))), n = n.return;
    }
    c.length !== 0 && e.push({ event: t, listeners: c });
  }
  var fb = /\r\n?/g, db = /\u0000|\uFFFD/g;
  function jm(e) {
    return (typeof e == "string" ? e : "" + e).replace(fb, `
`).replace(db, "");
  }
  function Am(e, t) {
    return t = jm(t), jm(e) === t;
  }
  function lt(e, t, n, a, l, o) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || dn(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && dn(e, "" + a);
        else return;
        break;
      case "className":
        jn(e, "class", a);
        break;
      case "tabIndex":
        jn(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        jn(e, n, a);
        break;
      case "style":
        On(e, a, o);
        return;
      case "data":
        if (t !== "object") {
          jn(e, "data", a);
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
        a = Wt(a), e.setAttribute(n, a);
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
          typeof o == "function" && (n === "formAction" ? (t !== "input" && lt(e, t, "name", l.name, l, null), lt(
            e,
            t,
            "formEncType",
            l.formEncType,
            l,
            null
          ), lt(
            e,
            t,
            "formMethod",
            l.formMethod,
            l,
            null
          ), lt(
            e,
            t,
            "formTarget",
            l.formTarget,
            l,
            null
          )) : (lt(e, t, "encType", l.encType, l, null), lt(e, t, "method", l.method, l, null), lt(e, t, "target", l.target, l, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Wt(a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = pn);
        return;
      case "onScroll":
        a != null && Ye("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Ye("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(u(61));
          if (n = a.__html, n != null) {
            if (l.children != null) throw Error(u(60));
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
        n = Wt(a), e.setAttributeNS(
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
        Ye("beforetoggle", e), Ye("toggle", e), Et(e, "popover", a);
        break;
      case "xlinkActuate":
        Rt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Rt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Rt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Rt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Rt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Rt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Rt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Rt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Rt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Et(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Xr.get(n) || n, Et(e, n, a);
        else return;
    }
    ye = !0;
  }
  function Kf(e, t, n, a, l, o) {
    switch (n) {
      case "style":
        On(e, a, o);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(u(61));
          if (n = a.__html, n != null) {
            if (l.children != null) throw Error(u(60));
            o?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") dn(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          dn(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Ye("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Ye("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = pn);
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
        if (!Te.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (l = n.endsWith("Capture"), o = n.slice(2, l ? n.length - 7 : void 0), t = e[Ft] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(o, t, l), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, a, l);
              break e;
            }
            ye = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : Et(e, n, a);
          }
        return;
    }
    ye = !0;
  }
  function ln(e, t, n) {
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
        Ye("error", e), Ye("load", e);
        var a = !1, l = !1, o;
        for (o in n)
          if (n.hasOwnProperty(o)) {
            var c = n[o];
            if (c != null)
              switch (o) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  l = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  lt(e, t, o, c, n, null);
              }
          }
        l && lt(e, t, "srcSet", n.srcSet, n, null), a && lt(e, t, "src", n.src, n, null);
        return;
      case "input":
        Ye("invalid", e);
        var h = o = c = l = null, S = null, O = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var H = n[a];
            if (H != null)
              switch (a) {
                case "name":
                  l = H;
                  break;
                case "type":
                  c = H;
                  break;
                case "checked":
                  S = H;
                  break;
                case "defaultChecked":
                  O = H;
                  break;
                case "value":
                  o = H;
                  break;
                case "defaultValue":
                  h = H;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (H != null)
                    throw Error(u(137, t));
                  break;
                default:
                  lt(e, t, a, H, n, null);
              }
          }
        hi(
          e,
          o,
          h,
          S,
          O,
          c,
          l,
          !1
        );
        return;
      case "select":
        Ye("invalid", e), a = c = o = null;
        for (l in n)
          if (n.hasOwnProperty(l) && (h = n[l], h != null))
            switch (l) {
              case "value":
                o = h;
                break;
              case "defaultValue":
                c = h;
                break;
              case "multiple":
                a = h;
              default:
                lt(e, t, l, h, n, null);
            }
        t = o, n = c, e.multiple = !!a, t != null ? bn(e, !!a, t, !1) : n != null && bn(e, !!a, n, !0);
        return;
      case "textarea":
        Ye("invalid", e), o = l = a = null;
        for (c in n)
          if (n.hasOwnProperty(c) && (h = n[c], h != null))
            switch (c) {
              case "value":
                a = h;
                break;
              case "defaultValue":
                l = h;
                break;
              case "children":
                o = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(u(91));
                break;
              default:
                lt(e, t, c, h, n, null);
            }
        An(e, a, l, o);
        return;
      case "option":
        for (S in n)
          n.hasOwnProperty(S) && (a = n[S], a != null) && (S === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : lt(e, t, S, a, n, null));
        return;
      case "dialog":
        Ye("beforetoggle", e), Ye("toggle", e), Ye("cancel", e), Ye("close", e);
        break;
      case "iframe":
      case "object":
        Ye("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Eo.length; a++)
          Ye(Eo[a], e);
        break;
      case "image":
        Ye("error", e), Ye("load", e);
        break;
      case "details":
        Ye("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ye("error", e), Ye("load", e);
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
        for (O in n)
          if (n.hasOwnProperty(O) && (a = n[O], a != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                lt(e, t, O, a, n, null);
            }
        return;
      default:
        if (Wi(t)) {
          for (H in n)
            n.hasOwnProperty(H) && (a = n[H], a !== void 0 && Kf(
              e,
              t,
              H,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (h in n)
      n.hasOwnProperty(h) && (a = n[h], a != null && lt(e, t, h, a, n, null));
  }
  var pb = {};
  function hb(e, t, n, a) {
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
        var l = null, o = null, c = null, h = null, S = null, O = null, H = null;
        for (D in n) {
          var G = n[D];
          if (n.hasOwnProperty(D) && G != null)
            switch (D) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = G;
              default:
                a.hasOwnProperty(D) || lt(e, t, D, null, a, G);
            }
        }
        for (var N in a) {
          var D = a[N];
          if (G = n[N], a.hasOwnProperty(N) && (D != null || G != null))
            switch (N) {
              case "type":
                D !== G && (ye = !0), o = D;
                break;
              case "name":
                D !== G && (ye = !0), l = D;
                break;
              case "checked":
                D !== G && (ye = !0), O = D;
                break;
              case "defaultChecked":
                D !== G && (ye = !0), H = D;
                break;
              case "value":
                D !== G && (ye = !0), c = D;
                break;
              case "defaultValue":
                D !== G && (ye = !0), h = D;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (D != null)
                  throw Error(u(137, t));
                break;
              default:
                D !== G && lt(
                  e,
                  t,
                  N,
                  D,
                  a,
                  G
                );
            }
        }
        cn(
          e,
          c,
          h,
          S,
          O,
          H,
          o,
          l
        );
        return;
      case "select":
        D = c = h = N = null;
        for (o in n)
          if (S = n[o], n.hasOwnProperty(o) && S != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                D = S;
              default:
                a.hasOwnProperty(o) || lt(
                  e,
                  t,
                  o,
                  null,
                  a,
                  S
                );
            }
        for (l in a)
          if (o = a[l], S = n[l], a.hasOwnProperty(l) && (o != null || S != null))
            switch (l) {
              case "value":
                o !== S && (ye = !0), N = o;
                break;
              case "defaultValue":
                o !== S && (ye = !0), h = o;
                break;
              case "multiple":
                o !== S && (ye = !0), c = o;
              default:
                o !== S && lt(
                  e,
                  t,
                  l,
                  o,
                  a,
                  S
                );
            }
        t = h, n = c, a = D, N != null ? bn(e, !!n, N, !1) : !!a != !!n && (t != null ? bn(e, !!n, t, !0) : bn(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        D = N = null;
        for (h in n)
          if (l = n[h], n.hasOwnProperty(h) && l != null && !a.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                lt(e, t, h, null, a, l);
            }
        for (c in a)
          if (l = a[c], o = n[c], a.hasOwnProperty(c) && (l != null || o != null))
            switch (c) {
              case "value":
                l !== o && (ye = !0), N = l;
                break;
              case "defaultValue":
                l !== o && (ye = !0), D = l;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (l != null) throw Error(u(91));
                break;
              default:
                l !== o && lt(e, t, c, l, a, o);
            }
        Ql(e, N, D);
        return;
      case "option":
        for (var P in n)
          N = n[P], n.hasOwnProperty(P) && N != null && !a.hasOwnProperty(P) && (P === "selected" ? e.selected = !1 : lt(
            e,
            t,
            P,
            null,
            a,
            N
          ));
        for (S in a)
          N = a[S], D = n[S], a.hasOwnProperty(S) && N !== D && (N != null || D != null) && (S === "selected" ? (N !== D && (ye = !0), e.selected = N && typeof N != "function" && typeof N != "symbol") : lt(
            e,
            t,
            S,
            N,
            a,
            D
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
        for (var pe in n)
          N = n[pe], n.hasOwnProperty(pe) && N != null && !a.hasOwnProperty(pe) && lt(e, t, pe, null, a, N);
        for (O in a)
          if (N = a[O], D = n[O], a.hasOwnProperty(O) && N !== D && (N != null || D != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(u(137, t));
                break;
              default:
                lt(
                  e,
                  t,
                  O,
                  N,
                  a,
                  D
                );
            }
        return;
      default:
        if (Wi(t)) {
          for (var ke in n)
            N = n[ke], n.hasOwnProperty(ke) && N !== void 0 && !a.hasOwnProperty(ke) && Kf(
              e,
              t,
              ke,
              void 0,
              a,
              N
            );
          for (H in a)
            N = a[H], D = n[H], !a.hasOwnProperty(H) || N === D || N === void 0 && D === void 0 || Kf(
              e,
              t,
              H,
              N,
              a,
              D
            );
          return;
        }
    }
    for (var A in n)
      N = n[A], n.hasOwnProperty(A) && N != null && !a.hasOwnProperty(A) && lt(e, t, A, null, a, N);
    for (G in a)
      N = a[G], D = n[G], !a.hasOwnProperty(G) || N === D || N == null && D == null || lt(e, t, G, N, a, D);
  }
  function Om(e) {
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
  function mb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var l = n[a], o = l.transferSize, c = l.initiatorType, h = l.duration;
        if (o && h && Om(c)) {
          for (c = 0, h = l.responseEnd, a += 1; a < n.length; a++) {
            var S = n[a], O = S.startTime;
            if (O > h) break;
            var H = S.transferSize, G = S.initiatorType;
            H && Om(G) && (S = S.responseEnd, c += H * (S < h ? 1 : (h - O) / (S - O)));
          }
          if (--a, t += 8 * (o + c) / (l.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Jf = null, $f = null;
  function zo(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Mm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Rm(e, t) {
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
  function km(e, t, n, a) {
    return n = zo(
      n
    ).createElement(e), n[_t] = a, n[Ft] = t, ln(n, e, t), K(n), n;
  }
  function If(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ff = null;
  function gb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Ff ? !1 : (Ff = e, !0) : (Ff = null, !1);
  }
  var Wf = typeof setTimeout == "function" ? setTimeout : void 0, vb = typeof clearTimeout == "function" ? clearTimeout : void 0, Dm = typeof Promise == "function" ? Promise : void 0, Um = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Wf, yb = typeof queueMicrotask == "function" ? queueMicrotask : typeof Dm < "u" ? function(e) {
    return Dm.resolve(null).then(e).catch(bb);
  } : Wf;
  function bb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ui(e) {
    return e === "head";
  }
  function Hm(e, t) {
    var n = t, a = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8)
        if (n = l.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(l), zr(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          rd(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, rd(n);
          for (var o = n.firstChild; o; ) {
            var c = o.nextSibling, h = o.nodeName;
            o[Ii] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && o.rel.toLowerCase() === "stylesheet" || n.removeChild(o), o = c;
          }
        } else
          n === "body" && rd(e.ownerDocument.body);
      n = l;
    } while (n);
    zr(t);
  }
  function Bm(e, t) {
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
  function qm(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var l = a = 0; l < t.length; l++) {
          var o = t[l];
          0 < o.width && 0 < o.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Ym(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function xb(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function Pf(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return xb(t, n, e);
  }
  function wb(e) {
    return e.documentElement.clientHeight;
  }
  function Sb(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function _b(e, t, n, a, l, o, c, h, S) {
    var O = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var H = O.startViewTransition({
        update: function() {
          var N = O.defaultView, D = N.navigation && N.navigation.transition, P = O.fonts.status;
          a();
          var pe = [];
          if (P === "loaded" && (wb(O), O.fonts.status === "loading" && pe.push(O.fonts.ready)), P = pe.length, e !== null)
            for (var ke = e.suspenseyImages, A = 0, T = 0; T < ke.length; T++) {
              var R = ke[T];
              if (!R.complete) {
                var V = R.getBoundingClientRect();
                if (0 < V.bottom && 0 < V.right && V.top < N.innerHeight && V.left < N.innerWidth) {
                  if (A += og(R), A > pu) {
                    pe.length = P;
                    break;
                  }
                  R = new Promise(
                    Sb.bind(R)
                  ), pe.push(R);
                }
              }
            }
          if (0 < pe.length)
            return N = Promise.race([
              Promise.all(pe),
              new Promise(function(re) {
                return setTimeout(re, 500);
              })
            ]).then(l, l), (D ? Promise.allSettled([D.finished, N]) : N).then(o, o);
          if (l(), D)
            return D.finished.then(
              o,
              o
            );
          o();
        },
        types: n
      });
      O.__reactViewTransition = H;
      var G = [];
      return H.ready.then(
        function() {
          for (var N = O.documentElement.getAnimations({
            subtree: !0
          }), D = 0; D < N.length; D++) {
            var P = N[D], pe = P.effect, ke = pe.pseudoElement;
            if (ke != null && ke.startsWith("::view-transition")) {
              G.push(P), P = pe.getKeyframes();
              for (var A = ke = void 0, T = !0, R = 0; R < P.length; R++) {
                var V = P[R], re = V.width;
                if (ke === void 0) ke = re;
                else if (ke !== re) {
                  T = !1;
                  break;
                }
                if (re = V.height, A === void 0) A = re;
                else if (A !== re) {
                  T = !1;
                  break;
                }
                delete V.width, delete V.height, V.transform === "none" && delete V.transform;
              }
              T && ke !== void 0 && A !== void 0 && (pe.setKeyframes(P), T = getComputedStyle(
                pe.target,
                pe.pseudoElement
              ), T.width !== ke || T.height !== A) && (T = P[0], T.width = ke, T.height = A, T = P[P.length - 1], T.width = ke, T.height = A, pe.setKeyframes(P));
            }
          }
          c();
        },
        function(N) {
          O.__reactViewTransition === H && (O.__reactViewTransition = null);
          try {
            typeof N == "object" && N !== null && N.name === "InvalidStateError" && (N.message === "View transition was skipped because document visibility state is hidden." || N.message === "Skipping view transition because document visibility state has become hidden." || N.message === "Skipping view transition because viewport size changed." || N.message === "Transition was aborted because of invalid state") && (N = null), N !== null && S(N);
          } finally {
            a(), l(), c();
          }
        }
      ), H.finished.finally(function() {
        for (var N = 0; N < G.length; N++)
          G[N].cancel();
        O.__reactViewTransition === H && (O.__reactViewTransition = null), h();
      }), H;
    } catch {
      return a(), l(), c(), null;
    }
  }
  function Sl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Sl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : X({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Sl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], l = 0; l < n.length; l++) {
      var o = n[l].effect;
      o !== null && o.target === e && o.pseudoElement === t && a.push(n[l]);
    }
    return a;
  }, Sl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Lm(e) {
    return {
      name: e,
      group: new Sl("group", e),
      imagePair: new Sl("image-pair", e),
      old: new Sl("old", e),
      new: new Sl("new", e)
    };
  }
  function qn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  qn.prototype.addEventListener = function(e, t, n) {
    var a = null, l = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var o = this._eventListeners;
      if (Gm(o, e, t, n) === -1) {
        var c = this, h = t;
        n != null && typeof n != "boolean" && n.once === !0 && (h = function(S) {
          c.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, S) : t.handleEvent(S);
        }), a !== null && (l = c.removeEventListener.bind(
          c,
          e,
          t,
          n
        ), a.addEventListener("abort", l, { once: !0 }), l = a.removeEventListener.bind(a, "abort", l)), a = xr(n), o.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: h,
          cleanup: l
        }), g(
          this._fragmentFiber.child,
          !1,
          Eb,
          e,
          h,
          a
        );
      }
      this._eventListeners = o;
    }
  };
  function Eb(e, t, n, a) {
    return j(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  qn.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = Gm(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var l = a[t];
      n = l.attachedListener;
      var o = l.cleanup;
      l = xr(l.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        Tb,
        e,
        n,
        l
      ), a.splice(t, 1), o !== null && o();
    }
  };
  function Tb(e, t, n, a) {
    return j(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function xr(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Vm(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Gm(e, t, n, a) {
    if (e.length === 0) return -1;
    a = Vm(a);
    for (var l = 0; l < e.length; l++) {
      var o = e[l];
      if (o.type === t && o.listener === n && Vm(o.optionsOrUseCapture) === a)
        return l;
    }
    return -1;
  }
  qn.prototype.dispatchEvent = function(e) {
    var t = w(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = j(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var l = 0; l < n.length; l++) {
          var o = n[l];
          a.addEventListener(
            o.type,
            o.attachedListener,
            xr(o.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (l = 0; l < n.length; l++)
          o = n[l], a.removeEventListener(
            o.type,
            o.attachedListener,
            xr(o.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, qn.prototype.focus = function(e) {
    g(
      this._fragmentFiber.child,
      !0,
      Xm,
      e,
      void 0,
      void 0
    );
  };
  function Xm(e, t) {
    return e.tag === 6 ? !1 : (e = j(e), Hb(e, t));
  }
  qn.prototype.focusLast = function(e) {
    var t = [];
    g(
      this._fragmentFiber.child,
      !0,
      ed,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !Xm(t[n], e); n--) ;
  };
  function ed(e, t) {
    return t.push(e), !1;
  }
  qn.prototype.blur = function() {
    var e = w(
      this._fragmentFiber
    );
    e !== null && (e = j(e), e = zo(e).activeElement, e !== null && g(
      this._fragmentFiber.child,
      !1,
      zb,
      e,
      void 0,
      void 0
    ));
  };
  function zb(e, t) {
    return e.tag === 6 ? !1 : (e = j(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  qn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), g(
      this._fragmentFiber.child,
      !1,
      Cb,
      e,
      void 0,
      void 0
    );
  };
  function Cb(e, t) {
    return e.tag === 6 || (e = j(e), t.observe(e)), !1;
  }
  qn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), g(
        this._fragmentFiber.child,
        !1,
        Nb,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < pa.length; n++) {
        var a = pa[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : pa[t++] = a;
      }
      pa.length = t;
    }
  };
  function Nb(e, t) {
    return e.tag === 6 || (e = j(e), t.unobserve(e)), !1;
  }
  var pa = [], td = !1;
  function jb(e, t, n) {
    pa.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), td || (td = !0, Bb(function() {
      td = !1;
      var a = pa;
      pa = [];
      for (var l = 0; l < a.length; l++) {
        var o = a[l];
        o.observer.unobserve(o.instance);
      }
    }));
  }
  qn.prototype.getClientRects = function() {
    var e = [];
    return g(
      this._fragmentFiber.child,
      !1,
      Ab,
      e,
      void 0,
      void 0
    ), e;
  };
  function Ab(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = j(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  qn.prototype.getRootNode = function(e) {
    var t = w(
      this._fragmentFiber
    );
    return t === null ? this : j(t).getRootNode(e);
  }, qn.prototype.compareDocumentPosition = function(e) {
    var t = w(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    g(
      this._fragmentFiber.child,
      !1,
      ed,
      n,
      void 0,
      void 0
    );
    var a = j(t);
    if (n.length === 0) {
      if (n = a, z(this._fragmentFiber)) {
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
      var l = a = n.compareDocumentPosition(e);
      return n === e ? l = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = k(t)[1], n === null ? l = Node.DOCUMENT_POSITION_PRECEDING : (e = j(n).compareDocumentPosition(
        e
      ), l = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), l |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = j(n[0]), l = j(n[n.length - 1]);
    var o = z(this._fragmentFiber) ? t.parentElement : a;
    if (o == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = o.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, o = o.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = t.compareDocumentPosition(e), h = l.compareDocumentPosition(e), S = c & Node.DOCUMENT_POSITION_CONTAINED_BY || h & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return h = a && o && c & Node.DOCUMENT_POSITION_FOLLOWING && h & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || o && l === e || S || h ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !o && l === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Ob(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Ob(e, t, n, a, l) {
    var o = oa(l);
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
        return o = l.ownerDocument, l === o || l === o.documentElement || l === o.body;
      e: {
        for (o = t, t = w(t); o !== null; ) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!o) && !(t = o === n) && (t = Z(
      n,
      o,
      q
    ), t === null ? t = !1 : (g(
      t,
      !0,
      I,
      o,
      n
    ), o = C, C = null, t = o !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!o) && !(t = o === a) && (t = Z(
      a,
      o,
      q
    ), t === null ? t = !1 : (g(
      t,
      !0,
      M,
      o,
      a
    ), o = C, Y = C = null, t = o !== null)), t) : !1;
  }
  function Qm(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  qn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(u(566));
    var t = [];
    g(
      this._fragmentFiber.child,
      !1,
      ed,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = k(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || w(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = j(a), Qm(e, n);
        return;
      }
      if (a = j(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var l = t[a];
      l.tag === 6 ? (l = j(l), Qm(l, n)) : j(l).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function Mb(e, t) {
    return e = j(e), Zm(e, t), !1;
  }
  function Zm(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Km(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        e.addEventListener(
          l.type,
          l.attachedListener,
          xr(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(o) {
      for (var c = 0, h = 0; h < pa.length; h++) {
        var S = pa[h];
        (S.fragmentInstance !== t || S.observer !== o || S.instance !== e) && (pa[c++] = S);
      }
      pa.length = c, o.observe(e);
    }), Zm(e, t));
  }
  function Rb(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        e.removeEventListener(
          l.type,
          l.attachedListener,
          xr(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(o) {
      typeof o.rootMargin == "string" ? jb(
        t,
        o,
        e
      ) : o.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function nd(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          nd(n), Ll(n);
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
  function kb(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var l = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Ii])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (o = e.getAttribute("rel"), o === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (o !== l.rel || e.getAttribute("href") !== (l.href == null || l.href === "" ? null : l.href) || e.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin) || e.getAttribute("title") !== (l.title == null ? null : l.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (o = e.getAttribute("src"), (o !== (l.src == null ? null : l.src) || e.getAttribute("type") !== (l.type == null ? null : l.type) || e.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin)) && o && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var o = l.name == null ? null : "" + l.name;
        if (l.type === "hidden" && e.getAttribute("name") === o)
          return e;
      } else return e;
      if (e = Fn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Db(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Fn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Jm(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Fn(e.nextSibling), e === null)) return null;
    return e;
  }
  function ad(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function id(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Ub(e, t) {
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
  var ld = null;
  function $m(e) {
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
  function Im(e) {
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
  function Hb(e, t) {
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
  function Bb(e) {
    Um(function() {
      Um(function(t) {
        return e(t);
      });
    });
  }
  function Fm(e, t, n) {
    switch (t = zo(n), e) {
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
  function Wm(e, t, n) {
    for (var a in n) {
      var l = n[a];
      n.hasOwnProperty(a) && l != null && lt(e, t, a, null, pb, l);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === pn && (e.onclick = null), Ll(e);
  }
  function rd(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Ll(e);
  }
  var Wn = /* @__PURE__ */ new Map(), Pm = /* @__PURE__ */ new Set();
  function Co(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Fa = ce.d;
  ce.d = {
    f: qb,
    r: Yb,
    D: Lb,
    C: Vb,
    L: Gb,
    m: Xb,
    X: Zb,
    S: Qb,
    M: Kb
  };
  function qb() {
    var e = Fa.f(), t = iu();
    return e || t;
  }
  function Yb(e) {
    var t = Fi(e);
    t !== null && t.tag === 5 && t.type === "form" ? th(t) : Fa.r(e);
  }
  var wr = typeof document > "u" ? null : document;
  function eg(e, t, n) {
    var a = wr;
    if (a && typeof t == "string" && t) {
      var l = mt(t);
      l = 'link[rel="' + e + '"][href="' + l + '"]', typeof n == "string" && (l += '[crossorigin="' + n + '"]'), Pm.has(l) || (Pm.add(l), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(l) === null && (t = a.createElement("link"), ln(t, "link", e), K(t), a.head.appendChild(t)));
    }
  }
  function Lb(e) {
    Fa.D(e), eg("dns-prefetch", e, null);
  }
  function Vb(e, t) {
    Fa.C(e, t), eg("preconnect", e, t);
  }
  function Gb(e, t, n) {
    Fa.L(e, t, n);
    var a = wr;
    if (a && e && t) {
      var l = 'link[rel="preload"][as="' + mt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (l += '[imagesrcset="' + mt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (l += '[imagesizes="' + mt(
        n.imageSizes
      ) + '"]')) : l += '[href="' + mt(e) + '"]';
      var o = l;
      switch (t) {
        case "style":
          o = Sr(e);
          break;
        case "script":
          o = _r(e);
      }
      if (!(Wn.has(o) || (e = X(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Wn.set(o, e), a.querySelector(l) !== null || t === "style" && a.querySelector(No(o)) || t === "script" && a.querySelector(jo(o))))) {
        var c = a.createElement("link");
        ln(c, "link", e), t === "style" && (c[Yl] = !0, c.onload = c.onerror = function() {
          he(c);
        }), K(c), a.head.appendChild(c);
      }
    }
  }
  function Xb(e, t) {
    Fa.m(e, t);
    var n = wr;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", l = 'link[rel="modulepreload"][as="' + mt(a) + '"][href="' + mt(e) + '"]', o = l;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = _r(e);
      }
      if (!Wn.has(o) && (e = X({ rel: "modulepreload", href: e }, t), Wn.set(o, e), n.querySelector(l) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(jo(o)))
              return;
        }
        a = n.createElement("link"), ln(a, "link", e), K(a), n.head.appendChild(a);
      }
    }
  }
  function Qb(e, t, n) {
    Fa.S(e, t, n);
    var a = wr;
    if (a && e) {
      var l = Q(a).hoistableStyles, o = Sr(e);
      t = t || "default";
      var c = l.get(o);
      if (!c) {
        var h = { loading: 0, preload: null };
        if (c = a.querySelector(
          No(o)
        ))
          h.loading = 5;
        else {
          e = X(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Wn.get(o)) && od(e, n);
          var S = c = a.createElement("link");
          K(S), ln(S, "link", e), S._p = new Promise(function(O, H) {
            S.onload = O, S.onerror = H;
          }), S.addEventListener("load", function() {
            h.loading |= 1;
          }), S.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, fu(c, t, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: h
        }, l.set(o, c);
      }
    }
  }
  function Zb(e, t) {
    Fa.X(e, t);
    var n = wr;
    if (n && e) {
      var a = Q(n).hoistableScripts, l = _r(e), o = a.get(l);
      o || (o = n.querySelector(jo(l)), o || (e = X({ src: e, async: !0 }, t), (t = Wn.get(l)) && sd(e, t), o = n.createElement("script"), K(o), ln(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(l, o));
    }
  }
  function Kb(e, t) {
    Fa.M(e, t);
    var n = wr;
    if (n && e) {
      var a = Q(n).hoistableScripts, l = _r(e), o = a.get(l);
      o || (o = n.querySelector(jo(l)), o || (e = X({ src: e, async: !0, type: "module" }, t), (t = Wn.get(l)) && sd(e, t), o = n.createElement("script"), K(o), ln(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(l, o));
    }
  }
  function tg(e, t, n, a) {
    var l = (l = ve.current) ? Co(l) : null;
    if (!l) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Sr(n.href), t = Q(
          l
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Sr(n.href);
          var o = Q(
            l
          ).hoistableStyles, c = o.get(e);
          if (c || (l = l.ownerDocument || l, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, o.set(e, c), (o = l.querySelector(
            No(e)
          )) ? o._p || (c.instance = o, c.state.loading = 5) : (o = Wn.get(e), o || (o = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Wn.set(e, o)), Jb(
            l,
            e,
            o,
            c.state
          ))), t && a === null)
            throw Error(u(528, ""));
          return c;
        }
        if (t && a !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = _r(n), t = Q(
          l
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
  function Sr(e) {
    return 'href="' + mt(e) + '"';
  }
  function No(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function ng(e) {
    return X({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Jb(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Yl] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Yl] = !0, t.onload = t.onerror = he.bind(null, t), ln(t, "link", n), K(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function _r(e) {
    return '[src="' + mt(e) + '"]';
  }
  function jo(e) {
    return "script[async]" + e;
  }
  function ag(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + mt(n.href) + '"]'
          );
          if (a)
            return t.instance = a, K(a), a;
          var l = X({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), K(a), ln(a, "style", l), fu(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          l = Sr(n.href);
          var o = e.querySelector(
            No(l)
          );
          if (o)
            return t.state.loading |= 4, t.instance = o, K(o), o;
          a = ng(n), (l = Wn.get(l)) && od(a, l), o = (e.ownerDocument || e).createElement("link"), K(o);
          var c = o;
          return c._p = new Promise(function(h, S) {
            c.onload = h, c.onerror = S;
          }), ln(o, "link", a), t.state.loading |= 4, fu(o, n.precedence, e), t.instance = o;
        case "script":
          return o = _r(n.src), (l = e.querySelector(
            jo(o)
          )) ? (t.instance = l, K(l), l) : (a = n, (l = Wn.get(o)) && (a = X({}, n), sd(a, l)), e = e.ownerDocument || e, l = e.createElement("script"), K(l), ln(l, "link", a), e.head.appendChild(l), t.instance = l);
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, fu(a, n.precedence, e));
    return t.instance;
  }
  function fu(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), l = a.length ? a[a.length - 1] : null, o = l, c = 0; c < a.length; c++) {
      var h = a[c];
      if (h.dataset.precedence === t) o = h;
      else if (o !== l) break;
    }
    o ? o.parentNode.insertBefore(e, o.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function od(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function sd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var du = null;
  function ig(e, t, n) {
    if (du === null) {
      var a = /* @__PURE__ */ new Map(), l = du = /* @__PURE__ */ new Map();
      l.set(n, a);
    } else
      l = du, a = l.get(n), a || (a = /* @__PURE__ */ new Map(), l.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), l = 0; l < n.length; l++) {
      var o = n[l];
      if (!(o[Ii] || o[_t] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = o.getAttribute(t) || "";
        c = e + c;
        var h = a.get(c);
        h ? h.push(o) : a.set(c, [o]);
      }
    }
    return a;
  }
  function ud(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function $b(e, t, n) {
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
  function lg(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function rg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function og(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function sg(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += og(t), e.suspenseyImages.push(t)), e = Wb.bind(e), t.decode().then(e, e));
  }
  function Ib(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var l = Sr(a.href), o = t.querySelector(
          No(l)
        );
        if (o) {
          t = o._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Ao.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = o, K(o);
          return;
        }
        o = t.ownerDocument || t, a = ng(a), (l = Wn.get(l)) && od(a, l), o = o.createElement("link"), K(o);
        var c = o;
        c._p = new Promise(function(h, S) {
          c.onload = h, c.onerror = S;
        }), ln(o, "link", a), n.instance = o;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Ao.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var pu = 0;
  function Fb(e, t) {
    return e.stylesheets && e.count === 0 && mu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && mu(e, e.stylesheets), e.unsuspend) {
          var o = e.unsuspend;
          e.unsuspend = null, o();
        }
      }, 6e4 + t);
      0 < e.imgBytes && pu === 0 && (pu = 62500 * mb());
      var l = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && mu(e, e.stylesheets), e.unsuspend)) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        },
        (e.imgBytes > pu ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(l);
      };
    } : null;
  }
  function ug(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) mu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Ao() {
    this.count--, ug(this);
  }
  function Wb() {
    this.imgCount--, ug(this);
  }
  var hu = null;
  function mu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, hu = /* @__PURE__ */ new Map(), t.forEach(Pb, e), hu = null, Ao.call(e));
  }
  function Pb(e, t) {
    if (!(t.state.loading & 4)) {
      var n = hu.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), hu.set(e, n);
        for (var l = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), o = 0; o < l.length; o++) {
          var c = l[o];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (n.set(c.dataset.precedence, c), a = c);
        }
        a && n.set(null, a);
      }
      l = t.instance, c = l.getAttribute("data-precedence"), o = n.get(c) || a, o === a && n.set(null, l), n.set(c, l), this.count++, a = Ao.bind(this), l.addEventListener("load", a), l.addEventListener("error", a), o ? o.parentNode.insertBefore(l, o.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(l, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Er = {
    $$typeof: we,
    Provider: null,
    Consumer: null,
    _currentValue: zt,
    _currentValue2: zt,
    _threadCount: 0
  };
  function ex(e, t, n, a, l, o, c, h, S) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Dl(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Dl(0), this.hiddenUpdates = Dl(null), this.identifierPrefix = a, this.onUncaughtError = l, this.onCaughtError = o, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function cg(e, t, n, a, l, o, c, h, S, O, H, G) {
    return e = new ex(
      e,
      t,
      n,
      c,
      S,
      O,
      H,
      G,
      h
    ), t = 1, o === !0 && (t |= 24), o = xn(3, null, null, t), e.current = o, o.stateNode = e, t = _c(), t.refCount++, e.pooledCache = t, t.refCount++, o.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, Cc(o), e;
  }
  function fg(e) {
    return e ? (e = Il, e) : Il;
  }
  function dg(e, t, n, a, l, o) {
    l = fg(l), a.context === null ? a.context = l : a.pendingContext = l, a = Ei(t), a.payload = { element: n }, o = o === void 0 ? null : o, o !== null && (a.callback = o), n = Ti(e, a, t), n !== null && (En(n, e, t), ro(n, e, t));
  }
  function pg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function cd(e, t) {
    pg(e, t), (e = e.alternate) && pg(e, t);
  }
  function hg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ll(e, 67108864);
      t !== null && En(t, e, 67108864), cd(e, 67108864);
    }
  }
  function mg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Bn();
      t = di(t);
      var n = ll(e, t);
      n !== null && En(n, e, t), cd(e, t);
    }
  }
  var Tr = !0;
  function tx(e, t, n, a) {
    var l = ae.T;
    ae.T = null;
    var o = ce.p;
    try {
      ce.p = 2, fd(e, t, n, a);
    } finally {
      ce.p = o, ae.T = l;
    }
  }
  function nx(e, t, n, a) {
    var l = ae.T;
    ae.T = null;
    var o = ce.p;
    try {
      ce.p = 8, fd(e, t, n, a);
    } finally {
      ce.p = o, ae.T = l;
    }
  }
  function fd(e, t, n, a) {
    if (Tr) {
      var l = dd(a);
      if (l === null)
        Zf(
          e,
          t,
          a,
          gu,
          n
        ), vg(e, a);
      else if (ix(
        l,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (vg(e, a), t & 4 && -1 < ax.indexOf(e)) {
        for (; l !== null; ) {
          var o = Fi(l);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var c = Ua(o.pendingLanes);
                  if (c !== 0) {
                    var h = o;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; c; ) {
                      var S = 1 << 31 - Gt(c);
                      h.entanglements[1] |= S, c &= ~S;
                    }
                    Ta(o), (Pe & 6) === 0 && (tu = It() + 500, _o(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = ll(o, 2), h !== null && En(h, o, 2), iu(), cd(o, 2);
            }
          if (o = dd(a), o === null && Zf(
            e,
            t,
            a,
            gu,
            n
          ), o === l) break;
          l = o;
        }
        l !== null && a.stopPropagation();
      } else
        Zf(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function dd(e) {
    return e = el(e), pd(e);
  }
  var gu = null;
  function pd(e) {
    if (gu = null, e = oa(e), e !== null) {
      var t = p(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = y(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = v(t), e !== null) return e;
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
  function gg(e) {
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
        switch (Rl()) {
          case ha:
            return 2;
          case kl:
            return 8;
          case yn:
          case ts:
            return 32;
          case qr:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var hd = !1, Hi = null, Bi = null, qi = null, Oo = /* @__PURE__ */ new Map(), Mo = /* @__PURE__ */ new Map(), Yi = [], ax = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function vg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Hi = null;
        break;
      case "dragenter":
      case "dragleave":
        Bi = null;
        break;
      case "mouseover":
      case "mouseout":
        qi = null;
        break;
      case "pointerover":
      case "pointerout":
        Oo.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Mo.delete(t.pointerId);
    }
  }
  function Ro(e, t, n, a, l, o) {
    return e === null || e.nativeEvent !== o ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: o,
      targetContainers: [l]
    }, t !== null && (t = Fi(t), t !== null && hg(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function ix(e, t, n, a, l) {
    switch (t) {
      case "focusin":
        return Hi = Ro(
          Hi,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "dragenter":
        return Bi = Ro(
          Bi,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "mouseover":
        return qi = Ro(
          qi,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "pointerover":
        var o = l.pointerId;
        return Oo.set(
          o,
          Ro(
            Oo.get(o) || null,
            e,
            t,
            n,
            a,
            l
          )
        ), !0;
      case "gotpointercapture":
        return o = l.pointerId, Mo.set(
          o,
          Ro(
            Mo.get(o) || null,
            e,
            t,
            n,
            a,
            l
          )
        ), !0;
    }
    return !1;
  }
  function yg(e) {
    var t = oa(e.target);
    if (t !== null) {
      var n = p(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = y(n), t !== null) {
            e.blockedOn = t, $i(e.priority, function() {
              mg(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = v(n), t !== null) {
            e.blockedOn = t, $i(e.priority, function() {
              mg(n);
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
  function vu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = dd(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        Pi = a, n.target.dispatchEvent(a), Pi = null;
      } else
        return t = Fi(n), t !== null && hg(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function bg(e, t, n) {
    vu(e) && n.delete(t);
  }
  function lx() {
    hd = !1, Hi !== null && vu(Hi) && (Hi = null), Bi !== null && vu(Bi) && (Bi = null), qi !== null && vu(qi) && (qi = null), Oo.forEach(bg), Mo.forEach(bg);
  }
  function yu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, hd || (hd = !0, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      lx
    )));
  }
  var bu = null;
  function xg(e) {
    bu !== e && (bu = e, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      function() {
        bu === e && (bu = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], l = e[t + 2];
          if (typeof a != "function") {
            if (pd(a || n) === null)
              continue;
            break;
          }
          var o = Fi(n);
          o !== null && (e.splice(t, 3), t -= 3, Jc(
            o,
            {
              pending: !0,
              data: l,
              method: n.method,
              action: a
            },
            a,
            l
          ));
        }
      }
    ));
  }
  function zr(e) {
    function t(S) {
      return yu(S, e);
    }
    Hi !== null && yu(Hi, e), Bi !== null && yu(Bi, e), qi !== null && yu(qi, e), Oo.forEach(t), Mo.forEach(t);
    for (var n = 0; n < Yi.length; n++) {
      var a = Yi[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Yi.length && (n = Yi[0], n.blockedOn === null); )
      yg(n), n.blockedOn === null && Yi.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var l = n[a], o = n[a + 1], c = l[Ft] || null;
        if (typeof o == "function")
          c || xg(n);
        else if (c) {
          var h = null;
          if (o && o.hasAttribute("formAction")) {
            if (l = o, c = o[Ft] || null)
              h = c.formAction;
            else if (pd(l) !== null) continue;
          } else h = c.action;
          typeof h == "function" ? n[a + 1] = h : (n.splice(a, 3), a -= 3), xg(n);
        }
      }
  }
  function wg() {
    function e(o) {
      o.canIntercept && o.info === "react-transition" && o.intercept({
        handler: function() {
          return new Promise(function(c) {
            return l = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      l !== null && (l(), l = null), a || setTimeout(n, 20);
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
      var a = !1, l = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), l !== null && (l(), l = null);
      };
    }
  }
  function md(e) {
    this._internalRoot = e;
  }
  xu.prototype.render = md.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    var n = t.current, a = Bn();
    dg(n, a, e, t, null, null);
  }, xu.prototype.unmount = md.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      dg(e.current, 2, null, e, null, null), iu(), t[Nn] = null;
    }
  };
  function xu(e) {
    this._internalRoot = e;
  }
  xu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Gn();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Yi.length && t !== 0 && t < Yi[n].priority; n++) ;
      Yi.splice(n, 0, e), n === 0 && yg(e);
    }
  };
  var Sg = r.version;
  if (Sg !== "19.3.1")
    throw Error(
      u(
        527,
        Sg,
        "19.3.1"
      )
    );
  ce.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = b(t), e = e !== null ? x(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var rx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ae,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var wu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!wu.isDisabled && wu.supportsFiber)
      try {
        oi = wu.inject(
          rx
        ), un = wu;
      } catch {
      }
  }
  return Do.createRoot = function(e, t) {
    if (!d(e)) throw Error(u(299));
    var n = !1, a = "", l = fh, o = dh, c = ph;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (l = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = cg(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      l,
      o,
      c,
      wg
    ), e[Nn] = t.current, Qf(e), new md(t);
  }, Do.hydrateRoot = function(e, t, n) {
    if (!d(e)) throw Error(u(299));
    var a = !1, l = "", o = fh, c = dh, h = ph, S = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onUncaughtError !== void 0 && (o = n.onUncaughtError), n.onCaughtError !== void 0 && (c = n.onCaughtError), n.onRecoverableError !== void 0 && (h = n.onRecoverableError), n.formState !== void 0 && (S = n.formState)), t = cg(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      l,
      S,
      o,
      c,
      h,
      wg
    ), t.context = fg(null), n = t.current, a = Bn(), a = di(a), l = Ei(a), l.callback = null, Ti(n, l, a), n = a, t.current.lanes = n, Ha(t, n), Ta(t), e[Nn] = t.current, Qf(e), new xu(t);
  }, Do.version = "19.3.1", Do;
}
var Mg;
function bx() {
  if (Mg) return vd.exports;
  Mg = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (r) {
        console.error(r);
      }
  }
  return i(), vd.exports = yx(), vd.exports;
}
var xx = bx(), E = Io();
const wx = /* @__PURE__ */ fx(E), Sx = /* @__PURE__ */ cx({
  __proto__: null,
  default: wx
}, [E]), _x = (i) => (i.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function Ex(i, r, s = []) {
  if (r == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: _x(i),
    size: 24,
    node: r,
    ...s.length > 0 ? { aliases: s } : {}
  };
}
const Tx = (i) => {
  let r = "", s = !1;
  for (const u of i) {
    if (u === "-" || u === "_" || u <= " ") {
      s = r.length > 0;
      continue;
    }
    r.length === 0 ? r += u.toLowerCase() : r += s ? u.toUpperCase() : u, s = !1;
  }
  return r;
}, zx = (i) => {
  const r = Tx(i);
  return r.charAt(0).toUpperCase() + r.slice(1);
}, Qd = (...i) => {
  const r = /* @__PURE__ */ new Set();
  for (const s of i)
    if (typeof s == "string")
      for (const u of s.split(/\s+/))
        u && r.add(u);
  return [...r].join(" ");
}, Cr = {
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
function Sd(i) {
  return i != null;
}
function Cx(i, r = {}) {
  const s = r.attributeNames ?? {}, u = (w) => s[w] ?? w, d = i.size ?? i.width ?? Cr.width, p = i.size ?? i.height ?? Cr.height, y = i.aliases?.filter((w) => typeof w == "string" && w.trim() !== "").map((w) => `lucide-${w}`) ?? [], v = [...i.name ? [`lucide-${i.name}`] : [], ...y], m = r.className?.split(" ").filter(Boolean) ?? [], b = r.includeDefaultClasses === !1 ? Qd(...m) : Qd("lucide", ...v, ...m);
  let x = r.strokeWidth ?? Cr["stroke-width"];
  if (r.absoluteStrokeWidth) {
    const w = Number(x) * Number(i.size ?? i.width ?? Cr.width) / Number(r.size ?? r.width ?? Cr.width);
    Number.isFinite(w) && (x = w);
  }
  return [
    "svg",
    {
      ...Object.entries(Cr).reduce((w, [z, k]) => (w[u(z)] = k, w), {}),
      ..."color" in r && r.color && {
        [u("stroke")]: r.color
      },
      ..."size" in r && Sd(r.size) && {
        [u("width")]: r.size,
        [u("height")]: r.size
      },
      ..."width" in r && Sd(r.width) && {
        [u("width")]: r.width
      },
      ..."height" in r && Sd(r.height) && {
        [u("height")]: r.height
      },
      [u("stroke-width")]: x,
      ...b && {
        [u("class")]: b
      },
      [u("viewBox")]: `0 0 ${d} ${p}`,
      ...r.hasA11yProp === !1 ? {
        [u("aria-hidden")]: "true"
      } : {},
      ..."attributes" in r && r.attributes
    },
    i.node.map((w) => {
      const [z, k, B] = w, j = r.nonScalingStroke ? { [u("vector-effect")]: "non-scaling-stroke", ...k } : k;
      return B ? [z, j, B] : [z, j];
    })
  ];
}
function Nx(i, r = {}) {
  return Cx(i, {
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
const jx = (i) => {
  if (i == null || typeof i != "object")
    return !1;
  for (const r in i)
    if (Object.prototype.hasOwnProperty.call(i, r) && (r.startsWith("aria-") || r === "role" || r === "title") && i[r] != null)
      return !0;
  return !1;
}, Ax = E.createContext({}), Ox = () => E.useContext(Ax), Mx = E.forwardRef(
  ({
    color: i,
    size: r,
    width: s,
    height: u,
    strokeWidth: d,
    absoluteStrokeWidth: p,
    nonScalingStroke: y,
    className: v = "",
    children: m,
    iconNode: b = [],
    icon: x = {
      node: b,
      aliases: [],
      size: 24
    },
    ...g
  }, w) => {
    const {
      size: z = 24,
      strokeWidth: k = 2,
      absoluteStrokeWidth: B = !1,
      nonScalingStroke: j = !1,
      color: C = "currentColor",
      className: Y = ""
    } = Ox() ?? {}, I = jx(g), [M, q, Z = []] = Nx(x, {
      color: i ?? C,
      width: s ?? r ?? z,
      height: u ?? r ?? z,
      strokeWidth: d ?? k,
      absoluteStrokeWidth: p ?? B,
      nonScalingStroke: y ?? j,
      className: Qd(Y, v),
      hasA11yProp: I,
      attributes: g
    });
    return E.createElement(
      M,
      {
        ref: w,
        ...q
      },
      [
        ...Z.map(([X, $]) => E.createElement(X, $)),
        ...Array.isArray(m) ? m : [m]
      ]
    );
  }
);
function Ce(i, r = [], s = []) {
  const u = typeof i == "string" ? Ex(i, r, s) : i, d = E.forwardRef(
    ({ className: p, ...y }, v) => E.createElement(Mx, {
      ref: v,
      icon: u,
      className: p,
      ...y
    })
  );
  return u.name && (d.displayName = zx(u.name)), d;
}
const E2 = {
  name: "arrow-down",
  size: 24,
  node: [
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
  ]
};
E2.node;
const c0 = Ce(E2), T2 = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]
};
T2.node;
const f0 = Ce(T2), z2 = {
  name: "bed-double",
  size: 24,
  node: [
    ["path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8", key: "1k78r4" }],
    ["path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4", key: "fb3tl2" }],
    ["path", { d: "M12 4v6", key: "1dcgq2" }],
    ["path", { d: "M2 18h20", key: "ajqnye" }]
  ]
};
z2.node;
const Rx = Ce(z2), C2 = {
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
C2.node;
const N2 = Ce(C2), j2 = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
j2.node;
const A2 = Ce(j2), O2 = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
O2.node;
const kx = Ce(O2), M2 = {
  name: "circle-exclamation-point",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle", "circle-alert"]
};
M2.node;
const Dx = Ce(M2), R2 = {
  name: "circle-question-mark",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5", key: "1awbb0" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["help-circle", "circle-help"]
};
R2.node;
const k2 = Ce(R2), D2 = {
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
D2.node;
const Ux = Ce(D2), U2 = {
  name: "cloud-lightning",
  size: 24,
  node: [
    ["path", { d: "M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973", key: "1cez44" }],
    ["path", { d: "m13 12-3 5h4l-3 5", key: "1t22er" }]
  ]
};
U2.node;
const Rg = Ce(U2), H2 = {
  name: "cloud-rain",
  size: 24,
  node: [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
    ["path", { d: "M16 14v6", key: "1j4efv" }],
    ["path", { d: "M8 14v6", key: "17c4r9" }],
    ["path", { d: "M12 16v6", key: "c8a4gj" }]
  ]
};
H2.node;
const kg = Ce(H2), B2 = {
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
B2.node;
const _d = Ce(B2), q2 = {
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
q2.node;
const Dg = Ce(q2), Y2 = {
  name: "cloud",
  size: 24,
  node: [["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9", key: "1dankx" }]]
};
Y2.node;
const Hx = Ce(Y2), L2 = {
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
L2.node;
const V2 = Ce(L2), G2 = {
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
G2.node;
const Bx = Ce(G2), X2 = {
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
X2.node;
const qx = Ce(X2), Q2 = {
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
Q2.node;
const Yx = Ce(Q2), Z2 = {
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
Z2.node;
const Lx = Ce(Z2), K2 = {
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
K2.node;
const Vx = Ce(K2), J2 = {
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
J2.node;
const Gx = Ce(J2), $2 = {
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
$2.node;
const Xx = Ce($2), I2 = {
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
I2.node;
const Ug = Ce(I2), F2 = {
  name: "loader-circle",
  size: 24,
  node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  aliases: ["loader-2"]
};
F2.node;
const Qx = Ce(F2), W2 = {
  name: "map",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
        key: "169xi5"
      }
    ],
    ["path", { d: "M15 5.764v15", key: "1pn4in" }],
    ["path", { d: "M9 3.236v15", key: "1uimfh" }]
  ]
};
W2.node;
const Zd = Ce(W2), P2 = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
P2.node;
const ev = Ce(P2), tv = {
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
tv.node;
const Zx = Ce(tv), nv = {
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
nv.node;
const av = Ce(nv), iv = {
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
iv.node;
const lv = Ce(iv), rv = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
rv.node;
const kr = Ce(rv), ov = {
  name: "power",
  size: 24,
  node: [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
  ]
};
ov.node;
const Vo = Ce(ov), sv = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
sv.node;
const Kx = Ce(sv), uv = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
uv.node;
const cv = Ce(uv), fv = {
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
fv.node;
const Jx = Ce(fv), dv = {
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
dv.node;
const $x = Ce(dv), pv = {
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
pv.node;
const Ix = Ce(pv), hv = {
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
hv.node;
const Kd = Ce(hv), mv = {
  name: "thermometer",
  size: 24,
  node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0", key: "1qwqy4" }]]
};
mv.node;
const Ko = Ce(mv), gv = {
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
gv.node;
const Gu = Ce(gv), vv = {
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
vv.node;
const d0 = Ce(vv), yv = {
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
yv.node;
const Fx = Ce(yv), bv = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
bv.node;
const Wx = Ce(bv), xv = {
  name: "user-round",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
    ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
  ],
  aliases: ["user-2"]
};
xv.node;
const Hg = Ce(xv), wv = {
  name: "wind",
  size: 24,
  node: [
    ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
    ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
    ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
  ]
};
wv.node;
const ku = Ce(wv), Sv = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
Sv.node;
const Px = Ce(Sv), _v = {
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
_v.node;
const Or = Ce(_v);
function ew(i = (r) => requestAnimationFrame(r)) {
  let r, s, u = "waiting";
  const d = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Set();
  return {
    getHass() {
      if (!r) throw new Error("Home Assistant is not connected");
      return r;
    },
    getEntity: (v) => r?.states[v],
    getReady: () => u,
    subscribeReady(v) {
      return p.add(v), () => {
        p.delete(v);
      };
    },
    subscribe(v, m) {
      let b = d.get(v);
      return b || d.set(v, b = /* @__PURE__ */ new Set()), b.add(m), () => {
        b.delete(m), b.size || d.delete(v);
      };
    },
    setHass(v) {
      const m = r;
      r = v;
      for (const x of d.keys())
        m?.states[x] !== v.states[x] && y.add(x);
      const b = `${v.user.id}:${v.user.is_admin}`;
      u !== b && (u = b, p.forEach((x) => x())), y.size && s === void 0 && (s = i(() => {
        s = void 0;
        const x = [...y];
        y.clear(), x.forEach((g) => d.get(g)?.forEach((w) => w()));
      }));
    }
  };
}
const ht = ew();
function ea(i) {
  return E.useSyncExternalStore(
    E.useCallback((r) => ht.subscribe(i, r), [i]),
    E.useCallback(() => ht.getEntity(i), [i])
  );
}
function tw() {
  return E.useSyncExternalStore(ht.subscribeReady, ht.getReady) !== "waiting";
}
function nw(i) {
  const r = JSON.parse(i);
  let s = [];
  return {
    subscribe(u) {
      const d = r.map((p) => ht.subscribe(p, u));
      return () => d.forEach((p) => p());
    },
    getSnapshot() {
      const u = r.map((d) => ht.getEntity(d));
      return (u.length !== s.length || u.some((d, p) => d !== s[p])) && (s = u), s;
    }
  };
}
function Ur(i) {
  const r = JSON.stringify(i), s = E.useMemo(() => nw(r), [r]);
  return E.useSyncExternalStore(s.subscribe, s.getSnapshot);
}
function Nl(i, r, s = {}, u) {
  return ht.getHass().callService(i, r, s, u);
}
function Tl(i) {
  return ht.getHass().callWS(i);
}
function aw(i, r) {
  return ht.getHass().connection.subscribeMessage(i, r);
}
function iw(i) {
  return i.entities.map((r) => ({
    entity_id: r.ei,
    area_id: r.ai,
    device_id: r.di,
    entity_category: r.ec === void 0 ? null : i.entity_categories[r.ec],
    hidden_by: r.hb ? "user" : null
  }));
}
let Su, Jd;
function Ev() {
  return Jd;
}
function lw() {
  return Su ?? (Su = Promise.all([
    Tl({ type: "config/area_registry/list" }),
    Tl({ type: "config/entity_registry/list_for_display" }).then(iw).catch(() => Tl({ type: "config/entity_registry/list" })),
    Tl({ type: "config/device_registry/list" })
  ]).then(([i, r, s]) => (Jd = { areas: i, entities: r, devices: s }, Jd)).catch((i) => {
    throw Su = void 0, i;
  })), Su;
}
function rw(i = navigator) {
  return i.hardwareConcurrency !== void 0 && i.hardwareConcurrency <= 4 || i.deviceMemory !== void 0 && i.deviceMemory <= 2;
}
function Tv(i) {
  return i === "auto" ? rw() : i === "on";
}
function zv(i, r) {
  const s = new Map(r.entities.map((u) => [u.entity_id, u]));
  return Object.values(i).filter((u) => {
    const d = s.get(u.entity_id);
    return !d?.entity_category && !d?.hidden_by && !d?.disabled_by;
  }).sort((u, d) => u.entity_id.localeCompare(d.entity_id, "en"));
}
function $d(i, r, s, u = `room:${i}`) {
  const d = new Map(s.entities.map((w) => [w.entity_id, w])), p = new Map(s.devices.map((w) => [w.id, w])), y = zv(r, s), v = (w) => d.get(w.entity_id)?.device_id, m = y.filter((w) => {
    const z = d.get(w.entity_id);
    return (z?.area_id ?? p.get(z?.device_id ?? "")?.area_id) === i;
  }), b = /* @__PURE__ */ new Set(), x = [], g = m.filter((w) => ["climate", "light", "switch"].includes(w.entity_id.split(".")[0]));
  for (const w of g) {
    const z = v(w);
    if (w.entity_id.startsWith("switch.") && z && g.some((C) => /^(light|climate)\./.test(C.entity_id) && v(C) === z)) continue;
    const k = z ? y.filter((C) => v(C) === z) : [], j = k.find((C) => C.entity_id.endsWith("_current_consumption")) && !w.entity_id.startsWith("climate.") ? "power" : w.entity_id.split(".")[0];
    k.forEach((C) => b.add(C.entity_id)), x.push({ id: `${u}:${w.entity_id}`, type: j, entity: w.entity_id, entities: j === "power" ? k.filter((C) => /_(current_consumption|today_s_consumption|this_month_s_consumption)$/.test(C.entity_id)).map((C) => C.entity_id) : void 0, size: "s", accent: "auto" });
  }
  for (const w of m.filter((z) => z.entity_id.startsWith("sensor.") && ["power", "energy", "temperature", "humidity"].includes(z.attributes.device_class ?? "") && !b.has(z.entity_id)))
    x.push({ id: `${u}:${w.entity_id}`, type: "sensor", entity: w.entity_id, size: "s", accent: "auto" });
  return { id: u, areaId: i, title: s.areas.find((w) => w.area_id === i)?.name ?? i, widgets: x };
}
const Cv = () => ({ id: "map", kind: "map", title: "Map", icon: "map", sections: [], pins: [] });
function ow(i) {
  if (i.revision === 3) return i;
  let r = "map";
  for (; i.views.some((p) => p.id === r); ) r = `pinea:${r}`;
  const s = i.views.filter((p) => p.areaId), u = new Map(s.flatMap((p) => p.sections.flatMap((y) => y.widgets.flatMap((v) => v.entity ? [[v.entity, p]] : [])))), d = i.views.map((p) => {
    if (p.id !== "home" || p.sections.some((m) => m.areaId)) return p;
    const y = /* @__PURE__ */ new Map(), v = [];
    for (const m of p.sections) {
      if (!(m.id === "climate" && m.title === "Climate" || m.id === "power" && m.title === "Power")) {
        v.push(m);
        continue;
      }
      const b = [];
      for (const x of m.widgets) {
        const g = x.entity ? u.get(x.entity) : void 0;
        if (!g?.areaId) {
          b.push(x);
          continue;
        }
        let w = y.get(g.areaId);
        if (!w) {
          let z = `room:${g.areaId}`;
          for (; p.sections.some((k) => k.id === z); ) z = `pinea:${z}`;
          w = { id: z, title: g.title, areaId: g.areaId, widgets: [] }, y.set(g.areaId, w);
        }
        w.widgets.push(x);
      }
      b.length && v.push({ ...m, widgets: b });
    }
    return y.size ? { ...p, sections: [...y.values(), ...v] } : p;
  });
  return { ...i, revision: 3, views: [...d, ...d.some((p) => p.kind === "map") ? [] : [{ ...Cv(), id: r }]] };
}
function Bg(i, r) {
  const s = zv(i, r), u = r.areas.map((v) => $d(v.area_id, i, r)).filter((v) => v.widgets.length), d = s.filter((v) => /^(script|scene)\./.test(v.entity_id));
  return { version: 1, revision: 3, palette: "frost", lite: "auto", views: [{ id: "home", title: "Home", icon: "mdi:home", sections: [
    ...u,
    ...d.length ? [{ id: "actions", title: "Actions", widgets: d.map((v) => ({ id: `action:${v.entity_id}`, type: v.entity_id.split(".")[0], entity: v.entity_id, size: "s", accent: "auto" })) }] : [],
    ...s.some((v) => v.entity_id.startsWith("automation.")) ? [{ id: "automations", title: "Automations", widgets: s.filter((v) => v.entity_id.startsWith("automation.")).map((v) => ({ id: v.entity_id, type: "automation", entity: v.entity_id, size: "s", accent: "auto" })) }] : []
  ] }, ...u.map((v) => {
    const m = { ...$d(v.areaId, i, r, `area:${v.areaId}:devices`), title: "Room controls", areaId: void 0 }, b = m.widgets.filter((x) => ["climate", "power"].includes(x.type)).map((x) => ({ ...x, id: `${x.id}:detail`, size: "m" }));
    return { id: `area:${v.areaId}`, title: v.title, areaId: v.areaId, icon: r.areas.find((x) => x.area_id === v.areaId)?.icon ?? void 0, sections: [m, ...b.length ? [{ id: `area:${v.areaId}:details`, title: "Room details", widgets: b }] : []] };
  }), Cv()] };
}
const p0 = ["climate", "light", "switch", "toggle", "automation", "power", "energy-summary", "weather", "sensor", "script", "scene", "holiday", "presence"], sw = "pinea_dashboard_layout_updated", Vi = (i) => typeof i == "object" && i !== null && !Array.isArray(i), Nr = (i) => i === void 0 || typeof i == "string";
function qg(i) {
  return !Vi(i) || i.version !== 1 || typeof i.palette != "string" || !["frost", "fairway", "canopy", "ember", "sand"].includes(i.palette) || typeof i.lite != "string" || !["auto", "on", "off"].includes(i.lite) || !Array.isArray(i.views) || i.revision !== void 0 && i.revision !== 3 || i.floorplanVersion !== void 0 && (typeof i.floorplanVersion != "number" || !Number.isFinite(i.floorplanVersion) || i.floorplanVersion < 0) || i.views.filter((r) => Vi(r) && r.kind === "map").length > 1 ? !1 : i.views.every((r) => Vi(r) && typeof r.id == "string" && typeof r.title == "string" && Nr(r.icon) && Nr(r.areaId) && (r.kind === void 0 || r.kind === "map") && (r.pins === void 0 || Array.isArray(r.pins) && r.pins.every((s) => Vi(s) && typeof s.id == "string" && typeof s.entity == "string" && [s.x, s.y].every((u) => typeof u == "number" && Number.isFinite(u) && u >= 0 && u <= 100))) && Array.isArray(r.sections) && r.sections.every(
    (s) => Vi(s) && typeof s.id == "string" && typeof s.title == "string" && Nr(s.icon) && Nr(s.areaId) && Array.isArray(s.widgets) && s.widgets.every(
      (u) => Vi(u) && typeof u.id == "string" && p0.some((d) => d === u.type) && typeof u.size == "string" && ["s", "m", "l"].includes(u.size) && typeof u.accent == "string" && ["auto", "blue", "green", "yellow", "amber", "red"].includes(u.accent) && Nr(u.entity) && Nr(u.title) && (u.entities === void 0 || Array.isArray(u.entities) && u.entities.every((d) => typeof d == "string")) && (u.options === void 0 || Vi(u.options))
    )
  ));
}
function uw(i) {
  return {
    async load() {
      const r = await i.get();
      if (!Vi(r) || !("layout" in r)) throw new Error("Invalid layout response");
      if (r.layout === null) return null;
      if (!qg(r.layout)) throw new Error("Saved layout is invalid");
      return ow(r.layout);
    },
    async save(r) {
      if (!qg(r)) throw new Error("Invalid layout");
      await i.set(r);
    },
    subscribe: i.subscribe
  };
}
const Ed = uw({
  get: () => Tl({ type: "pinea_dashboard/layout/get" }),
  set: (i) => Tl({ type: "pinea_dashboard/layout/set", layout: i }),
  subscribe: (i) => ht.getHass().connection.subscribeEvents(i, sw)
});
function Td(i, r, s) {
  const u = i.findIndex((y) => y.id === r);
  if (u < 0 || !Number.isInteger(s)) return i;
  const d = Math.max(0, Math.min(i.length - 1, s));
  if (u === d) return i;
  const p = [...i];
  return p.splice(d, 0, ...p.splice(u, 1)), p;
}
function cw(i, r) {
  return r.type === "floorplan" ? { ...i, floorplanVersion: r.version } : r.type === "reset" ? r.layout : r.type === "settings" ? { ...i, ...r.patch } : r.type === "view/add" ? i.views.some((s) => s.id === r.view.id || s.kind === "map" && r.view.kind === "map") ? i : { ...i, views: [...i.views, r.view] } : r.type === "view/move" ? { ...i, views: Td(i.views, r.id, r.to) } : r.type === "view/remove" ? i.views.length < 2 ? i : { ...i, views: i.views.filter((s) => s.id !== r.id) } : r.type === "view/rename" ? { ...i, views: i.views.map((s) => s.id === r.id && r.title.trim() ? { ...s, title: r.title.trim() } : s) } : { ...i, views: i.views.map((s) => s.id !== r.view ? s : r.type === "pin/add" ? { ...s, pins: (s.pins ?? []).some((u) => u.id === r.pin.id) ? s.pins : [...s.pins ?? [], { ...r.pin, x: _u(r.pin.x), y: _u(r.pin.y) }] } : r.type === "pin/move" ? { ...s, pins: (s.pins ?? []).map((u) => u.id === r.id ? { ...u, x: _u(r.x), y: _u(r.y) } : u) } : r.type === "pin/remove" ? { ...s, pins: (s.pins ?? []).filter((u) => u.id !== r.id) } : r.type === "section/move" ? { ...s, sections: Td(s.sections, r.id, r.to) } : r.type === "section/add" ? s.sections.some((u) => u.id === r.section.id) ? s : { ...s, sections: [...s.sections, r.section] } : r.type === "section/remove" ? { ...s, sections: s.sections.filter((u) => u.id !== r.id) } : r.type === "section/rename" ? { ...s, sections: s.sections.map((u) => u.id === r.id && r.title.trim() ? { ...u, title: r.title.trim() } : u) } : { ...s, sections: s.sections.map((u) => {
    if (u.id !== r.section) return u;
    let d = u.widgets;
    return r.type === "widget/add" && !d.some((p) => p.id === r.widget.id) && (d = [...d, r.widget]), r.type === "widget/remove" && (d = d.filter((p) => p.id !== r.id)), r.type === "widget/move" && (d = Td(d, r.id, r.to)), r.type === "widget/update" && (d = d.map((p) => p.id === r.id ? { ...p, ...r.patch } : p)), d === u.widgets ? u : { ...u, widgets: d };
  }) }) };
}
const _u = (i) => Number.isFinite(i) ? Math.min(100, Math.max(0, i)) : 50, Uo = { radius: "1rem" }, h0 = [
  {
    name: "frost",
    label: "Frost",
    product: "Pinea · Tree Farm OS",
    description: "Night conifer graphite with one cold frost-blue accent.",
    mode: "dark",
    vars: {
      ...Uo,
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
      ...Uo,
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
      ...Uo,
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
      ...Uo,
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
      ...Uo,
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
function Eu(i) {
  const r = h0.find((s) => s.name === i).vars;
  return Object.fromEntries(["primary", "primary-deep", "primary-soft", "primary-foreground"].map((s) => [`--${s}`, r[s]]));
}
const zl = {
  auto: {},
  blue: Eu("frost"),
  green: Eu("fairway"),
  yellow: Eu("canopy"),
  amber: Eu("ember"),
  red: { "--primary": "var(--destructive)", "--primary-deep": "var(--destructive)", "--primary-soft": "var(--destructive)", "--primary-foreground": h0[0].vars["primary-foreground"] }
}, fw = {
  "mdi:home": Lx,
  "mdi:sofa": $x,
  "mdi:bed": Rx,
  "mdi:mushroom": Ix,
  "mdi:laptop": Gx,
  "mdi:balcony": Xx,
  "mdi:pine-tree": d0,
  "mdi:lightbulb": Ug,
  "mdi:power": Vo,
  "mdi:thermometer": Ko,
  "mdi:weather-sunny": Kd,
  "mdi:account": Hg,
  "mdi:flash": Or,
  map: Zd,
  "mdi:map": Zd,
  climate: ku,
  light: Ug,
  switch: Vo,
  toggle: Vo,
  automation: cv,
  holiday: N2,
  sensor: Ko,
  power: Or,
  "energy-summary": Or,
  weather: Kd,
  presence: Hg,
  script: lv,
  scene: Vx
};
function ai({ name: i, className: r }) {
  const s = fw[i ?? ""] ?? k2;
  return /* @__PURE__ */ f.jsx(s, { "aria-hidden": "true", className: r ?? "size-5", strokeWidth: 1.6 });
}
function Xu() {
  return typeof window < "u";
}
function Ln(i) {
  return m0(i) ? (i.nodeName || "").toLowerCase() : "#document";
}
function Oa(i) {
  var r;
  return (i == null || (r = i.ownerDocument) == null ? void 0 : r.defaultView) || window;
}
function dw(i) {
  var r;
  return (r = (m0(i) ? i.ownerDocument : i.document) || window.document) == null ? void 0 : r.documentElement;
}
function m0(i) {
  return Xu() ? i instanceof Node || i instanceof Oa(i).Node : !1;
}
function Ar(i) {
  return Xu() ? i instanceof Element || i instanceof Oa(i).Element : !1;
}
function Tn(i) {
  return Xu() ? i instanceof HTMLElement || i instanceof Oa(i).HTMLElement : !1;
}
function Cl(i) {
  return !Xu() || typeof ShadowRoot > "u" ? !1 : i instanceof ShadowRoot || i instanceof Oa(i).ShadowRoot;
}
function pw(i) {
  const {
    overflow: r,
    overflowX: s,
    overflowY: u,
    display: d
  } = Qu(i);
  return /auto|scroll|overlay|hidden|clip/.test(r + u + s) && d !== "inline" && d !== "contents";
}
function zd(i) {
  return /^(html|body|#document)$/.test(Ln(i));
}
function Qu(i) {
  return Oa(i).getComputedStyle(i);
}
function hw(i) {
  if (Ln(i) === "html")
    return i;
  const r = (
    // Step into the shadow DOM of the parent of a slotted node.
    i.assignedSlot || // DOM Element detected.
    i.parentNode || // ShadowRoot detected.
    Cl(i) && i.host || // Fallback.
    dw(i)
  );
  return Cl(r) ? r.host : r;
}
const g0 = {
  ...Sx
}, Yg = {};
function ii(i, r) {
  const s = E.useRef(Yg);
  return s.current === Yg && (s.current = i(r)), s;
}
const Cd = g0.useInsertionEffect, mw = (
  // React 17 doesn't have useInsertionEffect.
  Cd && // Preact replaces useInsertionEffect with useLayoutEffect and fires too late.
  Cd !== g0.useLayoutEffect ? Cd : (i) => i()
);
function yt(i) {
  const r = ii(gw).current;
  return r.next = i, mw(r.effect), r.trampoline;
}
function gw() {
  const i = {
    next: void 0,
    callback: vw,
    trampoline: (...r) => i.callback?.(...r),
    effect: () => {
      i.callback = i.next;
    }
  };
  return i;
}
function vw() {
}
const yw = () => {
}, nt = typeof document < "u" ? E.useLayoutEffect : yw;
function Id(i, r) {
  if (i && !r)
    return i;
  if (!i && r)
    return r;
  if (i || r)
    return {
      ...i,
      ...r
    };
}
const Nv = {};
function v0(i, r, s, u, d) {
  if (!s && !u && !i)
    return Du(r);
  let p = Du(i);
  return r && (p = Mu(p, r)), s && (p = Mu(p, s)), u && (p = Mu(p, u)), p;
}
function bw(i) {
  if (i.length === 0)
    return Nv;
  if (i.length === 1)
    return Du(i[0]);
  let r = Du(i[0]);
  for (let s = 1; s < i.length; s += 1)
    r = Mu(r, i[s]);
  return r;
}
function Du(i) {
  return Av(i) ? {
    ...i(Nv)
  } : xw(i);
}
function Mu(i, r) {
  return Av(r) ? r(i) : ww(i, r);
}
function xw(i) {
  const r = {
    ...i
  };
  for (const s in r) {
    const u = r[s];
    jv(s, u) && (r[s] = Ov(u));
  }
  return r;
}
function ww(i, r) {
  if (!r)
    return i;
  for (const s in r) {
    const u = r[s];
    switch (s) {
      case "style": {
        i[s] = Id(i.style, u);
        break;
      }
      case "className": {
        i[s] = Mv(i.className, u);
        break;
      }
      default:
        jv(s, u) ? i[s] = Sw(i[s], u) : i[s] = u;
    }
  }
  return i;
}
function jv(i, r) {
  const s = i.charCodeAt(0), u = i.charCodeAt(1), d = i.charCodeAt(2);
  return s === 111 && u === 110 && d >= 65 && d <= 90 && (typeof r == "function" || typeof r > "u");
}
function Av(i) {
  return typeof i == "function";
}
function Sw(i, r) {
  return r ? i ? (...s) => {
    const u = s[0];
    if (Rv(u)) {
      const p = u;
      Uu(p);
      const y = r(...s);
      return p.baseUIHandlerPrevented || i?.(...s), y;
    }
    const d = r(...s);
    return i?.(...s), d;
  } : Ov(r) : i;
}
function Ov(i) {
  return i && ((...r) => {
    const s = r[0];
    return Rv(s) && Uu(s), i(...r);
  });
}
function Uu(i) {
  return i.preventBaseUIHandler = () => {
    i.baseUIHandlerPrevented = !0;
  }, i;
}
function Mv(i, r) {
  return r ? i ? r + " " + i : r : i;
}
function Rv(i) {
  return i != null && typeof i == "object" && "nativeEvent" in i;
}
function _w(i, r) {
  return function(u, ...d) {
    const p = new URL(i);
    return p.searchParams.set("code", u.toString()), d.forEach((y) => p.searchParams.append("args[]", y)), `${r} error #${u}; visit ${p} for the full message.`;
  };
}
const Zu = _w("https://base-ui.com/production-error", "Base UI"), Ew = /* @__PURE__ */ E.createContext(void 0);
function Tw(i = !1) {
  const r = E.useContext(Ew);
  if (r === void 0 && !i)
    throw new Error(Zu(16));
  return r;
}
function zw(i) {
  const {
    focusableWhenDisabled: r,
    disabled: s,
    composite: u = !1,
    tabIndex: d = 0,
    isNativeButton: p
  } = i, y = u && r !== !1, v = u && r === !1;
  return {
    props: E.useMemo(() => {
      const b = {
        // allow Tabbing away from focusableWhenDisabled elements
        onKeyDown(x) {
          s && r && x.key !== "Tab" && x.preventDefault();
        }
      };
      return u || (b.tabIndex = d, !p && s && (b.tabIndex = r ? d : -1)), (p && (r || y) || !p && s) && (b["aria-disabled"] = s), p && (!r || v) && (b.disabled = s), b;
    }, [u, s, r, y, v, p, d])
  };
}
function Vt(i) {
  return i?.ownerDocument || document;
}
function Nd(i, r, {
  detail: s = 0,
  pointerType: u = ""
} = {}) {
  i.dispatchEvent(new (Oa(i)).PointerEvent("click", {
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
function y0(i = {}) {
  const {
    disabled: r = !1,
    focusableWhenDisabled: s,
    tabIndex: u = 0,
    native: d = !0,
    composite: p
  } = i, y = E.useRef(null), v = Tw(!0), m = p ?? v !== void 0, {
    props: b
  } = zw({
    focusableWhenDisabled: s,
    disabled: r,
    composite: m,
    tabIndex: u,
    isNativeButton: d
  }), x = E.useCallback(() => {
    const z = y.current;
    jd(z) && m && r && b.disabled === void 0 && z.disabled && (z.disabled = !1);
  }, [r, b.disabled, m]);
  nt(x, [x]);
  const g = E.useCallback((z = {}) => {
    const {
      onClick: k,
      onMouseDown: B,
      onKeyUp: j,
      onKeyDown: C,
      onPointerDown: Y,
      ...I
    } = z;
    return v0({
      onClick(M) {
        if (r) {
          M.preventDefault();
          return;
        }
        k?.(M);
      },
      onMouseDown(M) {
        r || B?.(M);
      },
      onKeyDown(M) {
        if (r || (Uu(M), C?.(M), M.baseUIHandlerPrevented))
          return;
        const q = M.target === M.currentTarget, Z = M.currentTarget, X = jd(Z), $ = !d && Cw(Z), ee = q && (d ? X : !$), W = M.key === "Enter", J = M.key === " ", te = Z.getAttribute("role"), be = te?.startsWith("menuitem") || te === "option" || te === "gridcell";
        if (q && m && J) {
          if (M.defaultPrevented && be)
            return;
          M.preventDefault(), (!d || X) && (M.preventBaseUIHandler(), Nd(Z, M));
          return;
        }
        if (!ee || d || !J && !W) {
          q && $ && J && M.preventDefault();
          return;
        }
        M.defaultPrevented || (M.preventDefault(), W && (M.preventBaseUIHandler(), Nd(Z, M)));
      },
      onKeyUp(M) {
        if (!r) {
          if (Uu(M), j?.(M), M.target === M.currentTarget && d && m && jd(M.currentTarget) && M.key === " ") {
            M.preventDefault();
            return;
          }
          M.baseUIHandlerPrevented || M.target === M.currentTarget && !d && !m && !M.defaultPrevented && M.key === " " && (M.preventBaseUIHandler(), Nd(M.currentTarget, M));
        }
      },
      onPointerDown(M) {
        if (r) {
          M.preventDefault();
          return;
        }
        Y?.(M);
      }
    }, d ? {
      type: "button"
    } : {
      role: "button"
    }, b, I);
  }, [r, b, m, d]), w = yt((z) => {
    y.current = z, x();
  });
  return {
    getButtonProps: g,
    buttonRef: w
  };
}
function jd(i) {
  return Tn(i) && i.tagName === "BUTTON";
}
function Cw(i) {
  return Tn(i) && i.tagName === "A" && !!i.href;
}
function Hu(i, r, s, u) {
  const d = ii(kv).current;
  return jw(d, i, r, s, u) && Dv(d, [i, r, s, u]), d.callback;
}
function Nw(i) {
  const r = ii(kv).current;
  return Aw(r, i) && Dv(r, i), r.callback;
}
function kv() {
  return {
    callback: null,
    cleanup: null,
    refs: []
  };
}
function jw(i, r, s, u, d) {
  return i.refs[0] !== r || i.refs[1] !== s || i.refs[2] !== u || i.refs[3] !== d;
}
function Aw(i, r) {
  return i.refs.length !== r.length || i.refs.some((s, u) => s !== r[u]);
}
function Dv(i, r) {
  if (i.refs = r, r.every((s) => s == null)) {
    i.callback = null;
    return;
  }
  i.callback = (s) => {
    if (i.cleanup && (i.cleanup(), i.cleanup = null), s != null) {
      const u = Array(r.length).fill(null);
      for (let d = 0; d < r.length; d += 1) {
        const p = r[d];
        if (p != null)
          switch (typeof p) {
            case "function": {
              const y = p(s);
              typeof y == "function" && (u[d] = y);
              break;
            }
            case "object": {
              p.current = s;
              break;
            }
          }
      }
      i.cleanup = () => {
        for (let d = 0; d < r.length; d += 1) {
          const p = r[d];
          if (p != null)
            switch (typeof p) {
              case "function": {
                const y = u[d];
                typeof y == "function" ? y() : p(null);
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
const Ow = parseInt(E.version, 10);
function b0(i) {
  return Ow >= i;
}
function Lg(i) {
  if (!/* @__PURE__ */ E.isValidElement(i))
    return null;
  const r = i, s = r.props;
  return (b0(19) ? s?.ref : r.ref) ?? null;
}
function Ku() {
}
const Mw = Object.freeze([]), zn = Object.freeze({});
function Rw(i, r) {
  const s = {};
  for (const u in i) {
    const d = i[u];
    if (r?.hasOwnProperty(u)) {
      const p = r[u](d);
      p != null && Object.assign(s, p);
      continue;
    }
    d === !0 ? s[`data-${u.toLowerCase()}`] = "" : d && (s[`data-${u.toLowerCase()}`] = d.toString());
  }
  return s;
}
function kw(i, r) {
  return typeof i == "function" ? i(r) : i;
}
function Dw(i, r) {
  return typeof i == "function" ? i(r) : i;
}
function Qi(i, r, s = {}) {
  let u = r.render;
  s.enabled !== !1 && (u = qw(u));
  const d = Uw(r, s, u);
  if (s.enabled === !1)
    return null;
  const p = s.state ?? zn;
  return Yw(i, u, d, p);
}
function Uw(i, r, s) {
  const {
    className: u,
    style: d
  } = i, {
    state: p = zn,
    ref: y,
    props: v,
    stateAttributesMapping: m,
    enabled: b = !0
  } = r, x = b ? kw(u, p) : void 0, g = b ? Dw(d, p) : void 0, w = b ? Rw(p, m) : zn, z = b && v ? Hw(v) : void 0, k = b ? Id(w, z) ?? {} : zn;
  return typeof document < "u" && (b ? Array.isArray(y) ? k.ref = Nw([k.ref, Lg(s), ...y]) : k.ref = Hu(k.ref, Lg(s), y) : Hu(null, null)), b ? (x !== void 0 && (k.className = Mv(k.className, x)), g !== void 0 && (k.style = Id(k.style, g)), k) : zn;
}
function Hw(i) {
  return Array.isArray(i) ? bw(i) : v0(void 0, i);
}
const Bw = /* @__PURE__ */ Symbol.for("react.lazy");
function qw(i) {
  if (i?.$$typeof !== Bw)
    return i;
  const r = E.Children.toArray(i)[0];
  return /* @__PURE__ */ E.isValidElement(r) ? r : i;
}
function Yw(i, r, s, u) {
  if (r) {
    if (typeof r == "function")
      return r(s, u);
    const d = v0(s, r.props);
    return d.ref = s.ref, /* @__PURE__ */ E.cloneElement(r, d);
  }
  return Lw(i, s);
}
function Lw(i, r) {
  return i === "button" ? /* @__PURE__ */ E.createElement("button", {
    type: "button",
    ...r,
    key: r.key
  }) : i === "img" ? /* @__PURE__ */ E.createElement("img", {
    alt: "",
    ...r,
    key: r.key
  }) : /* @__PURE__ */ E.createElement(i, r);
}
const Vw = /* @__PURE__ */ E.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    disabled: p = !1,
    focusableWhenDisabled: y = !1,
    nativeButton: v = !0,
    style: m,
    ...b
  } = r, {
    getButtonProps: x,
    buttonRef: g
  } = y0({
    disabled: p,
    focusableWhenDisabled: y,
    native: v
  });
  return Qi("button", r, {
    state: {
      disabled: p
    },
    ref: [s, g],
    props: [b, x]
  });
});
function Uv(i) {
  var r, s, u = "";
  if (typeof i == "string" || typeof i == "number") u += i;
  else if (typeof i == "object") if (Array.isArray(i)) {
    var d = i.length;
    for (r = 0; r < d; r++) i[r] && (s = Uv(i[r])) && (u && (u += " "), u += s);
  } else for (s in i) i[s] && (u && (u += " "), u += s);
  return u;
}
function Gw() {
  for (var i, r, s = 0, u = "", d = arguments.length; s < d; s++) (i = arguments[s]) && (r = Uv(i)) && (u && (u += " "), u += r);
  return u;
}
const Vg = (i) => typeof i == "boolean" ? `${i}` : i === 0 ? "0" : i, Gg = Gw, Hv = (i, r) => (s) => {
  var u;
  if (r?.variants == null) return Gg(i, s?.class, s?.className);
  const { variants: d, defaultVariants: p } = r, y = Object.keys(d).map((b) => {
    const x = s?.[b], g = p?.[b];
    if (x === null) return null;
    const w = Vg(x) || Vg(g);
    return d[b][w];
  }), v = s && Object.entries(s).reduce((b, x) => {
    let [g, w] = x;
    return w === void 0 || (b[g] = w), b;
  }, {}), m = r == null || (u = r.compoundVariants) === null || u === void 0 ? void 0 : u.reduce((b, x) => {
    let { class: g, className: w, ...z } = x;
    return Object.entries(z).every((k) => {
      let [B, j] = k;
      return Array.isArray(j) ? j.includes({
        ...p,
        ...v
      }[B]) : {
        ...p,
        ...v
      }[B] === j;
    }) ? [
      ...b,
      g,
      w
    ] : b;
  }, []);
  return Gg(i, y, m, s?.class, s?.className);
}, Bv = 48, Ma = (i, r = 0) => {
  const s = new Int32Array(i.length);
  for (let u = 0; u < i.length; u++) s[u] = i.charCodeAt(u) - Bv - r;
  return s;
}, Ju = (i) => {
  const r = new Int32Array(i.length + 1);
  for (let s = 0; s < i.length; s++) r[s + 1] = r[s] + i[s];
  return r;
}, Xi = (i) => {
  const r = new Int32Array(i.length);
  let s = 0;
  for (let u = 0; u < i.length; u++) {
    const d = i.charCodeAt(u) - Bv;
    s += d >>> 1 ^ -(d & 1), r[u] = s;
  }
  return r;
}, Xw = 384, Qw = [], El = Ju(Ma("E0500002005282000000002000150000020021820000011200000003022202000300004200120000200420001200021200301200010400162000010000220021010:2192001200220012000220012000200200200400010200040000000000400200108200110100000022010313000162002000020020012020080213000228200000000082000000000120002000120020020040101020300130001001010")), Zw = Ju(Ma(":11111111211111119311546544411119731869:671397415686432441111111111161114151214313433415:78311132233313187211117221449443411141111151152226611131111112212518142224214215421421542142424242516171151615616347111111111197911327451111111111111111111113134714133513411111311111111111111111111112444411111342312715245411117:3")), Kw = "@containerabcdefghinlmoprstunderlineviawzccentlignnimatespectuto-colsrowsaglorightnessckdrop-sisbcontrastfiltergrayscalehue-rotateinvertopacityslurrightnessaturateepia-coniclinearpositionradialsizeockurrderttom-belrstxyespacing-xyaretoursorlnt-umnsendspantartainentrasteividerop-shadowurationcorationlay-xyasendillexontromlter-featuresstretchapr-xyayscaleidow-colsrowsue-rotatedentlinesetvert-beringsxyeshadoweiadingftnest-clamp-imageabein-lrstxyskx--b-coniclpositionrsizet-x-y-fromto-fromto-inearfromto-fromto-adialfromto-fromtofromtofromtofromtoblockhinlinew-screenesblockhinlinewbjectpacityrutlinederigin-offsetbelrstxyesrspective-originaceholderioghtng-offsettateundedw-xyz-belrstlreseslr-endspantartaturatecepiahizekewpace-taleroll-xyz-barmpbelrstxyesbelrstxyes-thumbrackadowrink-xyxyartrokeabextora-shadowpckingnsformitionlate-xyz-offsetill-changeoom", Jw = (() => {
  const i = El.length - 1, r = new Int32Array(i);
  for (let d = i - 1; d >= 0; d--) {
    let p = 1, y = d + 1;
    for (let v = El[d]; v < El[d + 1]; v++)
      p += r[y], y += r[y];
    r[d] = p;
  }
  const s = new Int32Array(El[i]);
  let u = 0;
  for (let d = 0; d < i; d++) {
    let p = d + 1;
    for (let y = El[d]; y < El[d + 1]; y++)
      s[u++] = p, p += r[p];
  }
  return s;
})(), $w = Ma("02000000000000900<=0?000B000F00F00ŏI0J0LNPRTVX0000]_a00000000000000000000000rst0000000zŏ00000000000ŏ0000000ŏ00000000000000000000000000000000000000000000000000000000000000Ë000000000000000000000Þ000000000000000000ð0000000ø0ùúûüýþÿĀāĂăĄąĆ000000000000000000000000000000000000000000ħ0ĨĪ00000000000000000000ļĽ00000Ŭ000000", 1), Iw = Ju(Ma("123333359346463635126536711576")), Fw = Ma("93203242332583253248325D>E?F@03263243255B:032523853:0325B:8GA032542H<C=12727B:0328432553;D>E?3257D>032585:0325B:;0328B:032"), Ww = Ma("012113445661666666789111:5;;;;;;;;444;;;:62999<1161=62>>?61:21@ABCD4446996:64E:::;:?::64:F114GHHIHHHHIHH1HH1HH1HHHHHH::EEJ4444::EE4444441691;644444114244444:;K6666555555555555555999666664444444444444444444444226?6:66644L9M?D:111::::6DE199"), Pw = Xi("020200202020020020020020020020200200200200200200200002020202001003040106000200200200200200200200200200200200200200200200200200200200200200200200200200200200020020020020020020002020200202002002002002002002002002002020002002020020200220200200200200200200200200200200020020020000200020002000200200200020020020002000200200200020020202002020202000200200020022000200200020020002002000200220002002000200W0Z00020020002002020002002000200g0j0002002000200200020020002002000200200020020002000200002000002002002002002000200020000200002002002002002002002020020020200200200200200200200200202020020020020020020020020002002002020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020002002002002002002000200200200200200200200200200020202020002000200020002002002002000020200200"), e4 = (() => {
  const i = (/* @__PURE__ */ new Int32Array(319)).fill(-1), r = Xi("02422242:222222242224222242442222222422222244442242226224222426222422442462222422622222222626222462242622422622422424242422222222422222222242422222222222222222622442224222222222222224424442262222222222222222222226224222424242422224422422422222"), s = Xi("02222222222222222222202222222222222222222222221422222222222222222222222222222222222Y\\222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221422222222222222222222222222222222222222Ŀł222222222222222222");
  for (let u = 0; u < r.length; u++) i[r[u]] = s[u];
  return i;
})(), t4 = "container |break-after- all auto avoid avoid-page column left page right|break-before- all auto avoid avoid-page column left page right|break-inside-a uto void void-column void-page|box-decoration- clone slice|box- border content| contents flow-root hidden table table-caption table-cell table-column table-column-group table-footer-group table-header-group table-row table-row-group| not-sr-only sr-only|float- end left none right start|clear- both end left none right start|isolat e ion-auto|overflow- auto clip hidden scroll visible|overflow-x- auto clip hidden scroll visible|overflow-y- auto clip hidden scroll visible|overscroll- auto contain none|overscroll-x- auto contain none|overscroll-y- auto contain none| absolute fixed relative static sticky| collapse invisible visible|justify- around baseline between center center-safe end end-safe evenly normal start stretch|justify-items- center center-safe end end-safe normal start stretch|justify-self- auto center center-safe end end-safe start stretch|items- baseline baseline-last center center-safe end end-safe start stretch|self- auto baseline baseline-last center center-safe end end-safe start stretch|place-content- around baseline between center center-safe end end-safe evenly start stretch|place-items- baseline center center-safe end end-safe start stretch|place-self- auto center center-safe end end-safe start stretch| antialiased subpixel-antialiased| italic not-italic|normal-nums |ordinal |slashed-zero | lining-nums oldstyle-nums| proportional-nums tabular-nums| diagonal-fractions stacked-fractions| no-underline overline| capitalize lowercase normal-case uppercase|truncate |whitespace- break-spaces normal nowrap pre pre-line pre-wrap|break- all keep normal words|wrap- anywhere break-word normal|hyphens- auto manual none|mix-blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay plus-darker plus-lighter saturation screen soft-light|table- auto fixed|caption- bottom top|backface- hidden visible|appearance- auto none|scheme- dark light light-dark normal only-dark only-light|field-sizing- content fixed|pointer-events- auto none|resize  -none -x -y|snap- align-none center end start|snap- always normal|snap- both none x y|snap- mandatory proximity|touch- auto manipulation none|touch-pan- left right x|touch-pan- down up y|touch-pinch-zoom |select- all auto none text|forced-color-adjust- auto none| normal size| baseline bottom middle sub super text-bottom text-top top| bounce none ping pulse spin| auto square video| auto fr max min px|none | auto full px| fixed local scroll|clip- border content padding text|origin- border content padding| bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| no-repeat repeat repeat-round repeat-space repeat-x repeat-y| auto contain cover|blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay saturation screen soft-light|to- b bl br l r t tl tr| auto dvh fit full lh lvh max min px screen svh| dashed dotted double hidden none solid| collapse separate|px |auto |full | content none strict| inline-size size|layout |paint |style | around baseline between center center-safe end end-safe evenly normal start stretch| alias all-scroll auto cell col-resize context-menu copy crosshair default e-resize ew-resize grab grabbing help move n-resize ne-resize nesw-resize no-drop none not-allowed ns-resize nw-resize nwse-resize pointer progress row-resize s-resize se-resize sw-resize text vertical-text w-resize wait zoom-in zoom-out| dashed dotted double solid wavy| auto from-font|reverse |initial | in in-out initial linear out| col col-reverse row row-reverse| nowrap wrap wrap-reverse| auto initial none| black bold extrabold extralight light medium normal semibold thin| condensed expanded extra-condensed extra-expanded normal semi-condensed semi-expanded ultra-condensed ultra-expanded|flow- col col-dense dense row row-dense| none subgrid| auto dvh dvw fit full lh lvh lvw max min px screen svh svw| block flex grid table| auto dvw fit full lvw max min px screen svw| loose none normal px relaxed snug tight|through |item | inside outside| decimal disc none| auto px| clip-border clip-content clip-fill clip-padding clip-stroke clip-view no-clip| add exclude intersect subtract| alpha luminance match|origin- border content fill padding stroke view|type- alpha luminance| circle ellipse| closest-corner closest-side farthest-corner farthest-side|at- bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| dvh fit full lh lvh max min none px screen svh| auto dvh dvw fit full lh lvh lvw max min none px screen svh svw| dvw fit full lvw max min none px screen svw| auto dvh dvw fit full lvh lvw max min none prose px svh svw| auto dvh dvw fit full lvh lvw max min none px screen svh svw| contain cover fill none scale-down| first last none| distant dramatic midrange near none normal|inset | full none|3d | auto smooth|gutter- auto both stable| auto none thin| inner none| auto dvh dvw fit full lvh lvw max min px svh svw|base | center end justify left right start| clip ellipsis| balance nowrap pretty wrap| normal tight tighter wide wider widest| cpu gpu none| 3d flat| all colors none opacity shadow transform| discrete normal| full px| auto dvh dvw fit full lvh lvw max min px screen svh svw| auto contents scroll transform".split("|").map((i) => {
  const r = i.split(" "), s = r.shift();
  for (let u = 0; u < r.length; u++) r[u] = s + r[u];
  return r;
}), Xg = Xi("0000000000000000000000000000000000000000000000000000000000000262242:6@200000006:240B428:4422400002046044222426220026642642462026224222824220022400000000\\00N222422242222222224062242222222422226264222422222222222222442804222422222222222222222222220<4<0204260002444020204224422"), n4 = Xi("ɠ222222222222222222222222222222222222222222222222222222222222˕4222226>6ʰ22ʷʺʷʺʷ42ʴ2ʓ22>621422ɶ222ɹɼɷɺɷɺ22ɱ42222ɨ2ɧ26622ɘɓ244ƸƵ222]d24242ǖǓƚÄȫ2263ȨȥȨ2222222ǣ222222222222222222ǂƽ2ƾƵ2222222422222ƜƑ22222222222222222222144Ŧţ22Ţş222222222222222222222ĸ2ı68ĦģĦɡŰ4Ġ«®ĝ822ĔđĔ2ē2222622"), a4 = Xi("02222222222222222222222222222222222222222222222222222222222222222202021422222222CF2200GJ021042222WZ222IL0ad2c10h2222U00X202[^2w0000120zy|}22:22z22222222222G000qOVI00000{2<40000@00000G¦§000ª00000000000000021K¬«00®000000000000000000000222HGH_1¸222½2¾2222ÇÊ000­°2±"), qv = /* @__PURE__ */ new Int32Array(987), Yv = /* @__PURE__ */ new Int32Array(987), Lv = /* @__PURE__ */ new Int32Array(987);
let Fd = "";
const Wd = /* @__PURE__ */ new Int32Array(1022);
{
  const i = /* @__PURE__ */ new Map();
  let r = 0, s = 0;
  for (let u = 0; u < Xg.length; u++) for (const d of t4[a4[u]]) {
    let p = i.get(d);
    p === void 0 && (p = r++, i.set(d, p), Wd[p * 2] = Fd.length, Wd[p * 2 + 1] = d.length, Fd += d), qv[s] = Xg[u], Yv[s] = n4[u], Lv[s] = p, s++;
  }
}
const i4 = Xi("0b2N:222@R>F@286¦2@H2D266226FB22B2>BD\\6N22222Z222D222p"), l4 = Ju(Ma("1::24444432:442:44:44>222222:44:4421322511111311111114")), r4 = Xi("24A;33N=C@H4A;33N=C@<27;83:;8393NQ:3NQʰ222ˉºŴŽ2R2=18cƴÅŇ=cĞÛC1ƈǝȈ:ħ25=11D3A@4=<1;1DEr25;11B3?<6;:371BCn9@7=<8192>2E121@9@EHE@9>2T25511<398454131<=V25511<398454131<=ƧNž2Đå242L222290000f22500ɛ000ǘ222"), o4 = Ma("ĳ"), s4 = Ma(""), u4 = Ma("1"), c4 = "* ** after backdrop before details-content file first-letter first-line marker placeholder selection";
var f4 = {
  GROUP_COUNT: Xw,
  customValidatorNames: Qw,
  edgeStart: El,
  labelStart: Zw,
  labelText: Kw,
  edgeTarget: Jw,
  nodeGroup: $w,
  nodeVlist: e4,
  vlistPat: Iw,
  vlistOps: Fw,
  vlistRef: Ww,
  vlistGroup: Pw,
  litAnchor: qv,
  litGroup: Yv,
  litPool: Lv,
  poolOffsets: Wd,
  poolText: Fd,
  adjGid: i4,
  adjStart: l4,
  adjTgt: r4,
  patGid: o4,
  patTgt: s4,
  postfixLookupGroups: u4,
  orderSensitiveModifiers: c4
};
const d4 = "line" in /* @__PURE__ */ new Error(), za = -1, _l = -1, Ad = (i, r, s) => {
  let u = 2166136261;
  for (let d = r; d < s; d++) u = Math.imul(u ^ i.charCodeAt(d), 16777619);
  return u;
}, Ru = (i, r, s) => {
  const u = s - r;
  let d = Math.imul(u, 2654435761) ^ i.charCodeAt(r);
  if (u > 3) {
    const p = u >> 2, y = u >> 1;
    d = Math.imul(d ^ i.charCodeAt(r + 1) << 8 ^ i.charCodeAt(r + 2) << 16 ^ i.charCodeAt(r + p), 2246822507), d = Math.imul(d ^ i.charCodeAt(r + y) << 8 ^ i.charCodeAt(r + y + p) << 16 ^ i.charCodeAt(s - 3), 3266489909), d ^= i.charCodeAt(s - 2) << 8 ^ i.charCodeAt(s - 1) << 16;
    for (let v = r + 3, m = s - 4; v < r + 8 && v < m; v++, m--) d = Math.imul(d ^ i.charCodeAt(v) ^ i.charCodeAt(m) << 8, 16777619);
  }
  return d ^ d >>> 15 | 0;
}, p4 = (i, r, s = {}) => {
  const { GROUP_COUNT: u, edgeStart: d, labelStart: p, labelText: y, edgeTarget: v, nodeGroup: m, nodeVlist: b, vlistPat: x, vlistOps: g, vlistRef: w, vlistGroup: z, litAnchor: k, litGroup: B, litPool: j, poolOffsets: C, poolText: Y, adjGid: I, adjStart: M, adjTgt: q, patGid: Z, patTgt: X, postfixLookupGroups: $, customValidatorNames: ee, orderSensitiveModifiers: W } = i, J = new Int32Array(u).fill(-1);
  for (let U = 0; U < I.length; U++) J[I[U]] = U;
  let te = 0;
  for (let U = 0; U + 1 < M.length; U++) {
    const Q = M[U + 1] - M[U];
    Q > te && (te = Q);
  }
  let be = 32;
  for (; be < 2 * (1 + te + Z.length); ) be <<= 1;
  const fe = new Int32Array(w.length + 1);
  for (let U = 0; U < w.length; U++) fe[U + 1] = fe[U] + x[w[U] + 1] - x[w[U]];
  const we = new Uint8Array(u);
  for (let U = 0; U < $.length; U++) we[$[U]] = 1;
  const F = d.length - 1, oe = new Uint8Array(F);
  let de = 0, Me = !0;
  for (let U = 0; U < k.length; U++) {
    oe[k[U]] = 1;
    const Q = C[j[U] * 2 + 1];
    Q > de && (de = Q);
    const K = Y.charCodeAt(C[j[U] * 2]);
    (K === 91 || K === 40) && (Me = !1);
  }
  let Ee = 1;
  for (; Ee < k.length * 2; ) Ee <<= 1;
  const xt = new Int32Array(Ee).fill(-1);
  for (let U = 0; U < k.length; U++) {
    const Q = C[j[U] * 2];
    let K = (Ad(Y, Q, Q + C[j[U] * 2 + 1]) ^ Math.imul(k[U], 2654435761) | 0) & Ee - 1;
    for (; xt[K] !== -1; ) K = K + 1 & Ee - 1;
    xt[K] = U;
  }
  const qt = (U, Q, K, he) => {
    let Ne = (Ad(Q, K, he) ^ Math.imul(U, 2654435761) | 0) & Ee - 1;
    const Te = he - K;
    for (; ; ) {
      const Ue = xt[Ne];
      if (Ue === -1) return -1;
      if (k[Ue] === U && C[j[Ue] * 2 + 1] === Te) {
        const ot = C[j[Ue] * 2];
        let et = !0;
        for (let xe = 0; xe < Te; xe++) if (Y.charCodeAt(ot + xe) !== Q.charCodeAt(K + xe)) {
          et = !1;
          break;
        }
        if (et) return B[Ue];
      }
      Ne = Ne + 1 & Ee - 1;
    }
  }, $t = s.cacheSize ?? 8192, _ = s.prefix ?? i.prefix ?? "", L = _ === "" ? "" : _ + ":", ie = L.length, ue = (ee ?? []).map((U) => {
    throw new Error("cn: missing validator " + U);
  }), De = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, le = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Se = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, ae = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
  let ce = 0, zt = -1, je = -1, Le = -1, Ve = -1;
  const Be = (U) => U >= 97 && U <= 122 || U >= 65 && U <= 90 || U >= 48 && U <= 57 || U === 95, Ae = (U) => /\s/.test(String.fromCharCode(U)), ge = (U, Q, K) => {
    if (ce = 0, zt = -1, K - Q < 3) return;
    const he = U.charCodeAt(Q), Ne = U.charCodeAt(K - 1);
    if (he === 91 && Ne === 93) ce = 1;
    else if (he === 40 && Ne === 41) ce = 2;
    else return;
    Le = Q + 1, Ve = K - 1;
    let Te = Q + 1;
    if (Be(U.charCodeAt(Te))) {
      for (Te++; Te < K - 1; ) {
        const Ue = U.charCodeAt(Te);
        if (!Be(Ue) && Ue !== 45) break;
        Te++;
      }
      Te < K - 2 && U.charCodeAt(Te) === 58 && (zt = Q + 1, je = Te, Le = Te + 1);
    }
  }, Ke = (U, Q, K, he) => {
    if (K - Q !== he.length) return !1;
    for (let Ne = 0; Ne < he.length; Ne++) if (U.charCodeAt(Q + Ne) !== he.charCodeAt(Ne)) return !1;
    return !0;
  }, ve = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, rt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, gt = (U) => !!U && !Number.isNaN(Number(U)), Ct = (U, Q, K) => {
    if (K - Q < 11 || !Ke(U, Q, Q + 10, "@container")) return !1;
    if (U.charCodeAt(Q + 10) === 47) return K - Q >= 12;
    const he = U.charCodeAt(Q + 11);
    return he === 115 && K - Q >= 17 && Ke(U, Q + 10, Q + 16, "-size/") || he === 110 && K - Q >= 19 && Ke(U, Q + 10, Q + 18, "-normal/");
  }, ne = [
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
  ], se = "length|number|number weight|family-name|position percentage|length size bg-size|image url|shadow|length|family-name|position percentage|length size bg-size|image url|shadow|number weight".split("|").map((U) => U.split(" ")), wt = [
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
  ], St = (U, Q, K, he) => {
    if (U >= 10) {
      if (U >= 25) return ue[U - 25](Q.slice(K, he));
      const Ne = U - 10;
      if (ce !== ne[Ne]) return !1;
      if (zt >= 0) {
        for (const Te of se[Ne]) if (Ke(Q, zt, je, Te)) return !0;
        return !1;
      }
      switch (wt[Ne]) {
        case 0:
          return !1;
        case 1:
          return !0;
        case 2: {
          const Te = Q.slice(Le, Ve);
          return De.test(Te) && !le.test(Te);
        }
        case 3:
          return gt(Q.slice(Le, Ve));
        case 4:
          return ae.test(Q.slice(Le, Ve));
        default:
          return Se.test(Q.slice(Le, Ve));
      }
    }
    switch (U) {
      case 0:
        return !0;
      case 1:
        return ce === 0;
      case 2:
        return ce === 1;
      case 3:
        return ce === 2;
      case 4:
        return ve.test(Q.slice(K, he));
      case 5:
        return gt(Q.slice(K, he));
      case 6: {
        const Ne = Q.slice(K, he);
        return !!Ne && Number.isInteger(Number(Ne));
      }
      case 7:
        return he > K && Q.charCodeAt(he - 1) === 37 && gt(Q.slice(K, he - 1));
      case 8:
        return rt.test(Q.slice(K, he));
      default:
        return Ct(Q, K, he);
    }
  }, Fe = new Set(typeof W == "string" ? W.split(" ") : W), Cn = (U, Q, K, he, Ne, Te) => {
    const Ue = Ad(Q, K, he) ^ (Ne ? 2654435769 : 0) | 0;
    let ot = U.get(Ue);
    if (ot !== void 0) e: for (let Oe = 0; Oe < ot.length; Oe++) {
      const Ie = ot[Oe];
      if (!(Ie.imp !== Ne || Ie.k.length !== he - K)) {
        for (let ye = 0; ye < Ie.k.length; ye++) if (Ie.k.charCodeAt(ye) !== Q.charCodeAt(K + ye)) continue e;
        return Ie.id;
      }
    }
    else U.set(Ue, ot = []);
    const et = Q.slice(K, he), xe = Te(et);
    return ot.push({
      k: et,
      imp: Ne,
      id: xe
    }), xe;
  };
  let on = /* @__PURE__ */ new Map(), sn = /* @__PURE__ */ new Map(), ta = 2;
  const ka = 4096, Ki = (U, Q) => {
    const K = [];
    let he = 0, Ne = 0, Te = 0;
    for (let xe = 0; xe < U.length; xe++) {
      const Oe = U.charCodeAt(xe);
      he === 0 && Ne === 0 && Oe === 58 ? (K.push(U.slice(Te, xe)), Te = xe + 1) : Oe === 91 ? he++ : Oe === 93 ? he-- : Oe === 40 ? Ne++ : Oe === 41 && Ne--;
    }
    K.push(U.slice(Te));
    let Ue = K[0];
    if (K.length > 1) {
      const xe = [];
      let Oe = [];
      for (const Ie of K) Ie.charCodeAt(0) === 91 || Fe.has(Ie) ? (Oe.length && (xe.push(...Oe.sort()), Oe = []), xe.push(Ie)) : Oe.push(Ie);
      Oe.length && xe.push(...Oe.sort()), Ue = xe.join(":");
    }
    const ot = Q ? Ue + " !" : Ue;
    let et = sn.get(ot);
    return et === void 0 && sn.set(ot, et = ta++), et;
  };
  let li = /* @__PURE__ */ new Map(), ri = u;
  const Br = u + 4096, It = () => ri++, Rl = 2097152, ha = 8192, kl = new Int32Array(ha), yn = new Array(ha).fill(null), ts = new Int32Array(ha), qr = new Int32Array(ha), ns = new Uint8Array(ha);
  let as = 0;
  const oi = (U, Q, K, he, Ne, Te, Ue, ot) => {
    let et = U;
    if (yn[U] !== null)
      if (yn[U | 1] === null) et = U | 1;
      else if ((as++ & 3) === 0) et = U | as >> 2 & 1;
      else return;
    yn[et] = Q.slice(K, he), kl[et] = Ne, ts[et] = Te, qr[et] = Ue, ns[et] = ot;
  }, un = () => yn.fill(null);
  let Mt = 256, Gt = [
    new Int32Array(Mt),
    new Int32Array(Mt),
    new Int32Array(Mt),
    new Int32Array(Mt)
  ], [si, ui, ci, Da] = Gt, ma = new Uint8Array(Mt), na = new Uint8Array(Mt);
  const Ua = () => {
    Mt *= 2, Gt = Gt.map((Q) => {
      const K = new Int32Array(Mt);
      return K.set(Q), K;
    }), [si, ui, ci, Da] = Gt;
    const U = new Uint8Array(Mt);
    U.set(ma), ma = U, na = new Uint8Array(Mt);
  };
  let aa = 64, ia = new Int32Array(aa), fi = new Int32Array(aa);
  const Yr = new Int32Array(u);
  let la = 2048, Dl = 21, Ha = new Float64Array(la), Ul = new Int32Array(la), ra = 0;
  const Hl = (U, Q) => {
    if (U === 0 && Q < u)
      return Yr[Q] === ra ? 1 : (Yr[Q] = ra, 0);
    const K = U * 2097152 + Q + 1;
    let he = Math.imul(K, 2654435761) >>> Dl;
    for (; Ul[he] === ra; ) {
      if (Ha[he] === K) return 1;
      he = he + 1 & la - 1;
    }
    return Ha[he] = K, Ul[he] = ra, 0;
  }, Ji = (U, Q, K, he, Ne) => {
    if (K - Q >= 2 && U.charCodeAt(Q) === 91 && U.charCodeAt(K - 1) === 93) {
      let Te = -1;
      for (let Ue = Q + 1; Ue < K - 1; Ue++) if (U.charCodeAt(Ue) === 58) {
        Te = Ue;
        break;
      }
      return Te === -1 || Te === Q + 1 ? za : Cn(li, U, Q + 1, Te, 0, It);
    }
    if (he >= 0 && m[he] >= 0) return m[he];
    for (let Te = Ne - 1; Te >= 0; Te--) {
      const Ue = fi[Te];
      if (Ue > K) continue;
      const ot = ia[Te], et = K - Ue;
      if (oe[ot] === 1 && et > 0 && et <= de) {
        const Et = U.charCodeAt(Ue);
        if (Me === !1 || Et !== 91 && Et !== 40) {
          const jn = qt(ot, U, Ue, K);
          if (jn >= 0) return jn;
        }
      }
      const xe = b[ot];
      if (xe < 0) continue;
      const Oe = w[xe], Ie = x[Oe], ye = x[Oe + 1];
      if (Ie === ye) continue;
      ge(U, Ue, K);
      const Yt = fe[xe] - Ie;
      for (let Et = Ie; Et < ye; Et++) if (St(g[Et], U, Ue, K)) return z[Yt + Et];
    }
    return za;
  }, di = (U) => {
    const Q = U.length;
    let K = 0, he = 0, Ne = !1;
    (ta > ka || on.size > ka) && (on = /* @__PURE__ */ new Map(), sn = /* @__PURE__ */ new Map(), ta = 2, un()), ri > Br && (li = /* @__PURE__ */ new Map(), ri = u, un());
    let Te = 0;
    for (; Te < Q; ) {
      let xe = U.charCodeAt(Te);
      if (xe === 32 || xe >= 9 && xe <= 13 || xe >= 160 && Ae(xe)) {
        xe !== 32 && (Ne = !0), Te++;
        continue;
      }
      const Oe = Te;
      let Ie = 0;
      for (; Te < Q; ) {
        if (xe = U.charCodeAt(Te), xe <= 32) {
          if (xe === 32) break;
          if (xe >= 9 && xe <= 13) {
            Ne = !0;
            break;
          }
        } else if (xe >= 160 && Ae(xe)) {
          Ne = !0;
          break;
        }
        Ie = Math.imul(Ie ^ xe, 16777619), Te++;
      }
      const ye = Te, Yt = ye - Oe;
      K === Mt && Ua();
      const Et = K++;
      si[Et] = Oe, ui[Et] = ye, he += Yt, Ie ^= Math.imul(Yt, 2654435761);
      const jn = Ie ^ Ie >>> 15 | 0, Rt = jn & 8190;
      {
        let Je = -1;
        if (kl[Rt] === jn && yn[Rt] !== null && yn[Rt].length === Yt ? Je = Rt : kl[Rt | 1] === jn && yn[Rt | 1] !== null && yn[Rt | 1].length === Yt && (Je = Rt | 1), Je >= 0) {
          const Xt = yn[Je];
          let Xn = !0;
          for (let Mn = 0; Mn < Yt; Mn++) if (Xt.charCodeAt(Mn) !== U.charCodeAt(Oe + Mn)) {
            Xn = !1;
            break;
          }
          if (Xn) {
            ci[Et] = ts[Je], Da[Et] = qr[Je], ma[Et] = ns[Je];
            continue;
          }
        }
      }
      let kt = Oe;
      if (ie !== 0) {
        if (ye - Oe <= ie || !U.startsWith(L, Oe)) {
          ci[Et] = za, oi(Rt, U, Oe, ye, jn, za, 0, 0);
          continue;
        }
        kt = Oe + ie;
      }
      let Vl = 0, Vr = 0, Ba = -1, Gl = -1;
      for (let Je = kt; Je < ye; Je++) {
        const Xt = U.charCodeAt(Je);
        if (Vl === 0 && Vr === 0) {
          if (Xt === 58) {
            Ba = Je;
            continue;
          }
          if (Xt === 47) {
            Gl = Je;
            continue;
          }
        }
        Xt === 91 ? Vl++ : Xt === 93 ? Vl-- : Xt === 40 ? Vr++ : Xt === 41 && Vr--;
      }
      const is = Ba >= kt ? Ba + 1 : kt;
      let mt = is, cn = ye, hi = !1, Xl = 0;
      cn > mt && U.charCodeAt(cn - 1) === 33 ? (hi = !0, cn--) : cn > mt && U.charCodeAt(mt) === 33 && (hi = !0, mt++, Xl = 1);
      let bn = -1;
      Gl > is && (bn = Gl + Xl, bn >= cn && (bn = -1));
      let Ql = mt;
      cn - mt > 1 && U.charCodeAt(mt) === 45 && (Ql = mt + 1);
      let An = 0, dn = 0, mi = 0, Gr = -1, On = 0;
      (b[0] >= 0 || oe[0] === 1) && (ia[0] = 0, fi[0] = Ql, On = 1);
      let Wi = _l, Xr = 0;
      for (let Je = Ql; Je < cn; Je++)
        if (Je === bn && (Wi = dn < mi ? _l : An, Xr = On), An !== _l) {
          const Xt = U.charCodeAt(Je);
          let Xn = -1;
          if (dn < mi)
            y.charCodeAt(dn) === Xt ? (dn++, dn === mi && (Xn = An = Gr)) : An = _l;
          else {
            const Mn = d[An], tl = d[An + 1];
            let qa = _l;
            for (let Pt = Mn; Pt < tl; Pt++) {
              const nl = p[Pt];
              if (y.charCodeAt(nl) === Xt) {
                p[Pt + 1] - nl === 1 ? Xn = qa = v[Pt] : (dn = nl + 1, mi = p[Pt + 1], Gr = v[Pt], qa = An);
                break;
              }
            }
            An = qa;
          }
          if (Xn >= 0 && (b[Xn] >= 0 || oe[Xn] === 1) && Je + 1 < cn && U.charCodeAt(Je + 1) === 45) {
            if (On === aa) {
              aa *= 2;
              const Mn = new Int32Array(aa);
              Mn.set(ia), ia = Mn;
              const tl = new Int32Array(aa);
              tl.set(fi), fi = tl;
            }
            ia[On] = Xn, fi[On] = Je + 2, On++;
          }
        }
      bn === cn && (Wi = dn < mi ? _l : An, Xr = On);
      const Qr = dn < mi ? _l : An;
      let Wt, pn = !1;
      if (bn >= 0)
        if (pn = !0, Wt = Ji(U, mt, bn, Wi, Xr), Wt !== za && Wt < u && we[Wt]) {
          const Je = Ji(U, mt, cn, Qr, On);
          Je !== za && Je !== Wt && (Wt = Je, pn = !1);
        } else Wt === za && (Wt = Ji(U, mt, cn, Qr, On), pn = !1);
      else Wt = Ji(U, mt, cn, Qr, On);
      let Pi = 0, el = 0;
      Wt === za ? ci[Et] = za : (el = pn ? 1 : 0, Pi = kt >= Ba ? hi ? 1 : 0 : Cn(on, U, kt, Ba, hi ? 1 : 0, (Je) => Ki(Je, hi)), ci[Et] = Wt, ma[Et] = el, Da[Et] = Pi), oi(Rt, U, Oe, ye, jn, Wt, Pi, el);
    }
    if (K === 0) return "";
    if (K === 1) return si[0] === 0 && ui[0] === Q ? U : U.slice(si[0], ui[0]);
    if (K * be > la) {
      for (; K * be > la; )
        la <<= 1, Dl--;
      Ha = new Float64Array(la), Ul = new Int32Array(la);
    }
    if (ta >= Rl || ri >= Rl) throw new Error("cn: too many distinct classes in one merge");
    ra = ra + 1 | 0, ra === 0 && (Yr.fill(0), Ul.fill(0), ra = 1);
    let Ue = !1;
    for (let xe = K - 1; xe >= 0; xe--) {
      const Oe = ci[xe];
      if (Oe === za) {
        na[xe] = 1;
        continue;
      }
      const Ie = Da[xe];
      if (Hl(Ie, Oe) === 1) {
        na[xe] = 0, Ue = !0;
        continue;
      }
      if (na[xe] = 1, Oe < u) {
        const ye = J[Oe];
        if (ye >= 0) for (let Yt = M[ye]; Yt < M[ye + 1]; Yt++) Hl(Ie, q[Yt]);
        if (ma[xe] & 1)
          for (let Yt = 0; Yt < Z.length; Yt++) Z[Yt] === Oe && Hl(Ie, X[Yt]);
      }
    }
    if (!Ue && !Ne && Q === he + K - 1) return U;
    let ot = "", et = 0;
    for (; et < K; ) {
      if (!na[et]) {
        et++;
        continue;
      }
      const xe = si[et];
      let Oe = ui[et], Ie = et + 1;
      for (; Ie < K && na[Ie] && si[Ie] === Oe + 1 && U.charCodeAt(Oe) === 32; )
        Oe = ui[Ie], Ie++;
      ot.length > 0 && (ot += " "), ot += U.slice(xe, Oe), et = Ie;
    }
    return ot;
  }, Vn = 16384, Gn = new Int32Array(Vn * 2);
  let $i = 0, At = 1, _t = /* @__PURE__ */ Object.create(null), Ft = /* @__PURE__ */ Object.create(null), Nn = /* @__PURE__ */ new Map(), Lr = /* @__PURE__ */ new Map(), Bl = 0, ql = 0;
  const pi = () => {
    $i ^= Vn, At = At + 1 | 0, ql = 0;
  }, Ii = (U) => {
    let Q = _t[U];
    if (Q !== void 0) return Q;
    const K = Ru(U, 0, U.length), he = (K & 16383) + $i, Ne = Gn[he] === (K ^ At) || Gn[he ^ Vn] === (K ^ At - 1);
    return Ne && (Q = Ft[U], Q !== void 0) ? (_t[U] = Q, Q) : (Q = di(U), Ne ? (_t[U] = Q, ++Bl > $t && (Bl = 0, Ft = _t, _t = /* @__PURE__ */ Object.create(null), pi())) : (Gn[he] = K ^ At, ++ql > Vn && pi()), Q);
  }, Yl = (U) => {
    let Q = Nn.get(U);
    if (Q !== void 0) return Q;
    const K = Ru(U, 0, U.length), he = (K & 16383) + $i, Ne = Gn[he] === (K ^ At) || Gn[he ^ Vn] === (K ^ At - 1);
    return Ne && (Q = Lr.get(U), Q !== void 0) ? (Nn.set(U, Q), Q) : (Q = di(U), Ne ? (Nn.set(U, Q), ++Bl > $t && (Bl = 0, Lr = Nn, Nn = /* @__PURE__ */ new Map(), pi())) : (Gn[he] = K ^ At, ++ql > Vn && pi()), Q);
  }, Ll = (U) => {
    const Q = Ru(U, 0, U.length), K = (Q & 16383) + $i;
    return Gn[K] === (Q ^ At) || Gn[K ^ Vn] === (Q ^ At - 1) ? !0 : (Gn[K] = Q ^ At, ++ql > Vn && pi(), !1);
  }, oa = $t === 0 ? di : d4 ? (U) => {
    const Q = Nn.get(U);
    return Q !== void 0 ? Q : Yl(U);
  } : Ii;
  return {
    merge: function() {
      return arguments.length === 1 && typeof arguments[0] == "string" ? oa(arguments[0]) : oa(m4.apply(null, arguments));
    },
    mergeString: oa,
    seenBefore: $t === 0 ? () => !1 : Ll,
    mergeUncached: di
  };
}, Bu = (i, r) => {
  if (!i) return "";
  if (typeof i == "string") return i;
  let s = "";
  if (typeof i.length == "number" && (!r || Array.isArray(i))) {
    const u = i;
    for (let d = 0; d < u.length; d++) {
      const p = u[d];
      if (!p) continue;
      const y = typeof p == "string" ? p : Bu(p, r);
      y && (s && (s += " "), s += y);
    }
    return s;
  }
  if (r) {
    if (typeof i == "number") return "" + i;
    if (typeof i == "object")
      for (const u in i) i[u] && (s && (s += " "), s += u);
  }
  return s;
}, h4 = (i, r) => {
  let s = "";
  for (let u = 0; u < i.length; u++) {
    const d = i[u];
    if (!d) continue;
    const p = typeof d == "string" ? d : Bu(d, r);
    p && (s && (s += " "), s += p);
  }
  return s;
}, m4 = function() {
  return h4(arguments, !1);
}, g4 = 256, Qg = 16, v4 = 1024, Od = 4096, y4 = (i, r) => {
  const s = r === void 0 ? () => !0 : r.seenBefore, u = r === void 0 ? i : r.mergeUncached;
  let d = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), y = 0, v = null, m = null, b = [], x = [], g = 0;
  const w = (C, Y, I) => {
    m === null && (m = new Array(Od).fill(""), b = new Array(Od).fill(""), x = new Array(Od).fill(""));
    const M = Ru(C, 0, C.length) & 4094;
    if (m[M] === C && b[M] === Y) return x[M];
    if (m[M | 1] === C && b[M | 1] === Y) return x[M | 1];
    const q = i(I ? Y + " " + C : C), Z = m[M] === "" ? M : M | (m[M | 1] === "" ? 1 : g++ & 1);
    return m[Z] = C, b[Z] = Y, x[Z] = q, q;
  }, z = (C, Y, I, M) => {
    let q = 0;
    if (Y) {
      if (Y !== C.a0) return !1;
      q = 1;
    }
    if (I) {
      if (I !== (q === 0 ? C.a0 : C.a1)) return !1;
      q++;
    }
    if (M) {
      if (M !== (q === 0 ? C.a0 : q === 1 ? C.a1 : C.a2)) return !1;
      q++;
    }
    return q === C.t;
  }, k = (C, Y) => {
    const I = C.a;
    let M = 0;
    for (let q = 0; q < Y.length; q++) {
      const Z = Y[q];
      if (Z) {
        if (Z !== I[M]) return !1;
        M++;
      }
    }
    return M === C.t;
  }, B = (C, Y) => {
    const I = C.length, M = v === null ? null : v.n;
    if (!Y) {
      if (M !== null && k(M, C))
        return v = M, M.r;
      if (v !== null && v !== M && k(v, C)) return v.r;
    }
    let q = "", Z = -1, X = 0, $ = !1;
    for (let J = 0; J < I; J++) {
      let te = C[J];
      if (te) {
        if (typeof te != "string") {
          if (te = C[J] = Bu(te, !0), !te) continue;
          $ = !0;
        }
        Z < 0 && (q = te, Z = J), X++;
      }
    }
    if (X === 0) return "";
    if (X === 1) return i(q);
    if ($) {
      if (M !== null && k(M, C))
        return v = M, M.r;
      if (v !== null && v !== M && k(v, C)) return v.r;
    }
    let ee = d.get(q);
    ee === void 0 && (ee = p.get(q), ee !== void 0 && d.set(q, ee));
    let W = null;
    if (ee !== void 0) {
      if (ee.skip > 0) {
        ee.skip--, v = null;
        let te = q;
        for (let be = Z + 1; be < I; be++) {
          const fe = C[be];
          fe && (te += " " + fe);
        }
        return w(te, "", !1);
      }
      const J = ee.e;
      e: for (let te = 0; te < J.length; te++) {
        const be = J[te];
        if (be.t !== X) continue;
        const fe = be.a;
        let we = 1;
        for (let F = Z + 1; F < I; F++) {
          const oe = C[F];
          if (oe && oe !== fe[we++]) continue e;
        }
        W = be;
        break;
      }
      W !== null && (ee.miss = 0);
    }
    if (W === null) {
      let J = q;
      const te = [q];
      for (let fe = Z + 1; fe < I; fe++) {
        const we = C[fe];
        we && (J += " " + we, te.push(we));
      }
      if (!s(J)) return u(J);
      W = {
        r: i(J),
        t: te.length,
        a0: te[0],
        a1: te[1],
        a2: te[2] ?? "",
        a: te,
        n: null
      }, ee === void 0 ? d.set(q, ee = {
        e: [],
        miss: 0,
        skip: 0,
        at: 0
      }) : ++ee.miss > Qg && (ee.miss = Qg, ee.skip = v4, ee.e.length = 0, ee.at = 0);
      const be = ee.e;
      be.length < g4 ? be.push(W) : (be[ee.at] = W, ee.at = ee.at + 1 & 255), ++y > 1e3 && (y = 0, p = d, d = /* @__PURE__ */ new Map());
    }
    return v !== null && v !== W && (v.n = W), v = W, W.r;
  }, j = (C) => Array.isArray(C) ? B(C.slice(), !1) : i(Bu(C, !0));
  return function(C, Y, I) {
    const M = arguments.length;
    if ((M | 1) === 3) {
      const X = v;
      if (X !== null) {
        const $ = X.n;
        if ($ !== null && z($, C, Y, I))
          return v = $, $.r;
        if (X !== $ && z(X, C, Y, I)) return X.r;
      }
      if (M === 2 && typeof Y == "string" && Y !== "") {
        const $ = d.get(C);
        if ($ !== void 0 && $.skip > 0)
          return $.skip--, v = null, w(Y, C, !0);
      }
      return B([
        C,
        Y,
        I
      ], !0);
    }
    if (M === 1) return typeof C == "string" ? i(C) : j(C);
    const q = v;
    if (q !== null) {
      const X = q.n;
      if (X !== null) {
        const $ = X.a;
        let ee = 0, W = !0;
        for (let J = 0; J < M; J++) {
          const te = arguments[J];
          if (te) {
            if (te !== $[ee]) {
              W = !1;
              break;
            }
            ee++;
          }
        }
        if (W && ee === X.t)
          return v = X, X.r;
      }
      if (q !== X) {
        const $ = q.a;
        let ee = 0, W = !0;
        for (let J = 0; J < M; J++) {
          const te = arguments[J];
          if (te) {
            if (te !== $[ee]) {
              W = !1;
              break;
            }
            ee++;
          }
        }
        if (W && ee === q.t) return q.r;
      }
    }
    const Z = [];
    for (let X = 0; X < M; X++) Z.push(arguments[X]);
    return B(Z, !0);
  };
}, Zg = /* @__PURE__ */ p4(f4), Jt = /* @__PURE__ */ y4(Zg.mergeString, Zg), b4 = Hv(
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
function Qe({
  className: i,
  variant: r = "default",
  size: s = "default",
  ...u
}) {
  return /* @__PURE__ */ f.jsx(
    Vw,
    {
      "data-slot": "button",
      className: Jt(b4({ variant: r, size: s, className: i })),
      ...u
    }
  );
}
function x0({ className: i, children: r, ...s }) {
  return /* @__PURE__ */ f.jsxs("span", { className: "kit-select", children: [
    /* @__PURE__ */ f.jsx("select", { ...s, className: Jt("min-w-0", i), children: r }),
    /* @__PURE__ */ f.jsx(kx, { "aria-hidden": !0, className: "size-4" })
  ] });
}
const Vv = /* @__PURE__ */ E.createContext(void 0);
function Zi(i) {
  const r = E.useContext(Vv);
  if (!i && r === void 0)
    throw new Error(Zu(27));
  return r;
}
const Gv = "data-starting-style", x4 = "data-ending-style", w4 = {
  [Gv]: ""
}, S4 = {
  [x4]: ""
}, Xv = {
  transitionStatus(i) {
    return i === "starting" ? w4 : i === "ending" ? S4 : null;
  }
}, _4 = "data-open", E4 = "data-closed", T4 = "data-anchor-hidden", z4 = "data-popup-open", C4 = {
  [z4]: ""
}, N4 = {
  [_4]: ""
}, j4 = {
  [E4]: ""
}, A4 = {
  [T4]: ""
}, O4 = {
  open(i) {
    return i ? C4 : null;
  }
}, Qv = {
  open(i) {
    return i ? N4 : j4;
  },
  anchorHidden(i) {
    return i ? A4 : null;
  }
}, M4 = {
  ...Qv,
  ...Xv
}, R4 = /* @__PURE__ */ E.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    forceRender: y = !1,
    ...v
  } = r, m = Zi(), b = m.useState("open"), x = m.useState("nested"), g = m.useState("mounted"), w = m.useState("transitionStatus");
  return Qi("div", r, {
    state: {
      open: b,
      transitionStatus: w
    },
    ref: [m.context.backdropRef, s],
    stateAttributesMapping: M4,
    props: [{
      role: "presentation",
      hidden: !g,
      style: {
        userSelect: "none",
        WebkitUserSelect: "none"
      }
    }, v],
    enabled: y || !x
  });
});
function ti(i, r, s, u) {
  let d = !1, p = !1;
  const y = zn;
  return {
    reason: i,
    event: r ?? new Event("base-ui"),
    cancel() {
      d = !0;
    },
    allowPropagation() {
      p = !0;
    },
    get isCanceled() {
      return d;
    },
    get isPropagationAllowed() {
      return p;
    },
    trigger: s,
    ...y
  };
}
const k4 = "none", Zv = "trigger-press", D4 = "trigger-hover", Kv = "outside-press", U4 = "close-press", Pd = "focus-out", H4 = "escape-key", B4 = "imperative-action", q4 = /* @__PURE__ */ E.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    disabled: y = !1,
    nativeButton: v = !0,
    ...m
  } = r, b = Zi(), x = b.useState("open"), {
    getButtonProps: g,
    buttonRef: w
  } = y0({
    disabled: y,
    native: v
  }), z = {
    disabled: y
  };
  function k(B) {
    x && b.setOpen(!1, ti(U4, B.nativeEvent));
  }
  return Qi("button", r, {
    state: z,
    ref: [s, w],
    props: [{
      onClick: k
    }, m, g]
  });
});
function Jv() {
  const [, i] = E.useState({});
  return E.useCallback(() => {
    i({});
  }, []);
}
let Kg = 0;
function Y4(i, r = "mui") {
  const s = E.useRef(void 0), u = Jv(), d = i ?? s.current;
  return E.useEffect(() => {
    s.current == null && (Kg += 1, s.current = `${r}-${Kg}`, i == null && u());
  }, [i, r, u]), d;
}
const Jg = g0.useId;
function w0(i, r) {
  if (Jg !== void 0) {
    const s = Jg();
    return i ?? (r ? `${r}-${s}` : s);
  }
  return Y4(i, r);
}
function S0(i) {
  return w0(i, "base-ui");
}
const L4 = /* @__PURE__ */ E.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    id: y,
    ...v
  } = r, m = Zi(), b = S0(y);
  return m.useSyncedValueWithCleanup("descriptionElementId", b), Qi("p", r, {
    ref: s,
    props: [{
      id: b
    }, v]
  });
});
function $v(i) {
  E.useEffect(i, Mw);
}
const Ho = 0;
class Dr {
  constructor() {
    We(this, "currentId", Ho);
    We(this, "clear", () => {
      this.currentId !== Ho && (clearTimeout(this.currentId), this.currentId = Ho);
    });
    We(this, "disposeEffect", () => this.clear);
  }
  static create() {
    return new Dr();
  }
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  start(r, s) {
    this.clear(), this.currentId = setTimeout(() => {
      this.currentId = Ho, s();
    }, r);
  }
  isStarted() {
    return this.currentId !== Ho;
  }
}
function Mr() {
  const i = ii(Dr.create).current;
  return $v(i.disposeEffect), i;
}
function V4() {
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
  userAgent: G4,
  platform: X4,
  maxTouchPoints: Q4
} = V4(), $u = G4.toLowerCase(), Jo = X4.toLowerCase(), Iu = /^i(os$|p)/.test(Jo) || Jo === "macintel" && Q4 > 1, $g = "android", e0 = Jo === $g || $u.includes($g), Z4 = !Iu && Jo.startsWith("mac");
Jo.startsWith("win");
const K4 = Z4 || Iu, Hr = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none");
!Hr && $u.includes("firefox");
!Hr && $u.includes("chrom");
const J4 = K4, $4 = /jsdom|happydom/.test($u);
function I4(i) {
  i.preventDefault(), i.stopPropagation();
}
function F4(i) {
  return "nativeEvent" in i;
}
function qu(i) {
  return i.pointerType === "" && i.isTrusted ? !0 : e0 && i.pointerType ? i.type === "click" && i.buttons === 1 : i.detail === 0 && !i.pointerType;
}
function Iv(i) {
  return $4 ? !1 : !e0 && i.width === 0 && i.height === 0 || // Chrome synthesizes a screen reader press (TalkBack, VoiceOver, NVDA) as a 1x1 mouse
  // `pointerdown` with no pressure. TalkBack can report a pressed button, while desktop
  // mouse presses can report no pressure, so only require no pressed button off Android.
  i.type === "pointerdown" && i.width === 1 && i.height === 1 && i.pressure === 0 && i.detail === 0 && i.pointerType === "mouse" && (e0 || i.buttons === 0) || // iOS VoiceOver returns 0.333• for width/height.
  i.width < 1 && i.height < 1 && i.pressure === 0 && i.detail === 0 && i.pointerType === "touch";
}
function Md(i, r) {
  return ["mouse", "pen"].includes(i);
}
function W4(i) {
  const r = i.type;
  return r === "click" || r === "mousedown" || r === "keydown" || r === "keyup";
}
function Wa(i) {
  let r = i.activeElement;
  for (; r?.shadowRoot?.activeElement != null; )
    r = r.shadowRoot.activeElement;
  return r;
}
function ut(i, r) {
  if (!i || !r)
    return !1;
  const s = r.getRootNode?.();
  if (i.contains(r))
    return !0;
  if (s && Cl(s)) {
    let u = r;
    for (; u; ) {
      if (i === u)
        return !0;
      u = u.parentNode || u.host;
    }
  }
  return !1;
}
function P4(i, r) {
  let s = i;
  for (; s; ) {
    if (Ar(s) && s.matches(r))
      return s;
    s = s.assignedSlot ?? s.parentNode ?? (Cl(s) ? s.host : null);
  }
  return null;
}
function ni(i) {
  return "composedPath" in i ? i.composedPath()[0] ?? i.target : i.target;
}
const t0 = "data-base-ui-focusable", e3 = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function Rd(i, r) {
  if (r == null)
    return !1;
  if ("composedPath" in i)
    return i.composedPath().includes(r);
  const s = i;
  return s.target != null && r.contains(s.target);
}
function t3(i) {
  return i.matches("html,body");
}
function _0(i) {
  return Tn(i) && i.matches(e3);
}
function Ig(i) {
  return i ? i.getAttribute("role") === "combobox" && _0(i) : !1;
}
function Fg(i) {
  return i ? i.hasAttribute(t0) ? i : i.querySelector(`[${t0}]`) || i : null;
}
function pt(i, r, s, u) {
  return i.addEventListener(r, s, u), () => {
    i.removeEventListener(r, s, u);
  };
}
function Rr(...i) {
  return () => {
    for (let r = 0; r < i.length; r += 1) {
      const s = i[r];
      s && s();
    }
  };
}
function Bo(i) {
  const r = ii(n3, i).current;
  return r.next = i, nt(r.effect), r;
}
function n3(i) {
  const r = {
    current: i,
    next: i,
    effect: () => {
      r.current = r.next;
    }
  };
  return r;
}
const Tu = null;
class a3 {
  constructor() {
    /* This implementation uses an array as a backing data-structure for frame callbacks.
     * It allows `O(1)` callback cancelling by inserting a `null` in the array, though it
     * never calls the native `cancelAnimationFrame` if there are no frames left. This can
     * be much more efficient if there is a call pattern that alterns as
     * "request-cancel-request-cancel-…".
     * But in the case of "request-request-…-cancel-cancel-…", it leaves the final animation
     * frame to run anyway. We turn that frame into a `O(1)` no-op via `callbacksCount`. */
    We(this, "callbacks", []);
    We(this, "callbacksCount", 0);
    We(this, "nextId", 1);
    We(this, "startId", 1);
    We(this, "isScheduled", !1);
    We(this, "tick", (r) => {
      this.isScheduled = !1;
      const s = this.callbacks, u = this.callbacksCount;
      if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, u > 0)
        for (let d = 0; d < s.length; d += 1)
          s[d]?.(r);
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
let zu = new a3();
class Ca {
  constructor() {
    We(this, "currentId", Tu);
    We(this, "cancel", () => {
      this.currentId !== Tu && (zu.cancel(this.currentId), this.currentId = Tu);
    });
    We(this, "disposeEffect", () => this.cancel);
  }
  static create() {
    return new Ca();
  }
  static request(r) {
    return zu.request(r);
  }
  static cancel(r) {
    return zu.cancel(r);
  }
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  request(r) {
    this.cancel(), this.currentId = zu.request(() => {
      this.currentId = Tu, r();
    });
  }
}
function E0() {
  const i = ii(Ca.create).current;
  return $v(i.disposeEffect), i;
}
const i3 = {
  clipPath: "inset(50%)",
  overflow: "hidden",
  whiteSpace: "nowrap",
  border: 0,
  padding: 0,
  width: 1,
  height: 1,
  margin: -1
}, l3 = {
  ...i3,
  position: "fixed",
  margin: 0,
  top: 0,
  left: 0
}, Yu = /* @__PURE__ */ E.forwardRef(function(r, s) {
  const [u, d] = E.useState();
  nt(() => {
    J4 && Hr && d("button");
  }, []);
  const p = {
    tabIndex: 0,
    // Role is only for VoiceOver
    role: u
  };
  return /* @__PURE__ */ f.jsx("span", {
    ...r,
    ref: s,
    style: l3,
    "aria-hidden": u ? void 0 : !0,
    ...p,
    "data-base-ui-focus-guard": ""
  });
});
function r3(i) {
  return i.visibility === "hidden" || i.visibility === "collapse";
}
function Fv(i, r = i ? Qu(i) : null) {
  return !i || !i.isConnected || !r || r3(r) ? !1 : typeof i.checkVisibility == "function" ? i.checkVisibility() : r.display !== "none" && r.display !== "contents";
}
const o3 = 'a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]';
function s3(i) {
  const r = i.assignedSlot;
  if (r)
    return r;
  if (i.parentElement)
    return i.parentElement;
  const s = i.getRootNode();
  return Cl(s) ? s.host : null;
}
function n0(i) {
  for (const r of Array.from(i.children))
    if (Ln(r) === "summary")
      return r;
  return null;
}
function u3(i, r) {
  const s = n0(r);
  return !!s && (i === s || ut(s, i));
}
function Wv(i) {
  const r = i ? Ln(i) : "";
  return i != null && i.matches(o3) && (r !== "summary" || i.parentElement != null && Ln(i.parentElement) === "details" && n0(i.parentElement) === i) && (r !== "details" || n0(i) == null) && (r !== "input" || i.type !== "hidden");
}
function Pv(i) {
  if (!Wv(i) || !i.isConnected || i.matches(":disabled"))
    return !1;
  for (let r = i; r; r = s3(r)) {
    const s = r !== i, u = Ln(r) === "slot";
    if (r.hasAttribute("inert") || s && Ln(r) === "details" && !r.open && !u3(i, r) || r.hasAttribute("hidden") || !u && !c3(r, s))
      return !1;
  }
  return !0;
}
function c3(i, r) {
  const s = Qu(i);
  return r ? s.display !== "none" : Fv(i, s);
}
function e1(i) {
  const r = i.tabIndex;
  if (r < 0) {
    const s = Ln(i);
    if (s === "details" || s === "audio" || s === "video" || Tn(i) && i.isContentEditable)
      return 0;
  }
  return r;
}
function kd(i) {
  if (Ln(i) !== "input")
    return null;
  const r = i;
  return r.type === "radio" && r.name !== "" ? r : null;
}
function f3(i, r) {
  const s = kd(i);
  if (!s)
    return !0;
  const u = r.find((d) => {
    const p = kd(d);
    return p?.name === s.name && p.form === s.form && p.checked;
  });
  return u ? u === s : r.find((d) => {
    const p = kd(d);
    return p?.name === s.name && p.form === s.form;
  }) === s;
}
function t1(i) {
  if (Tn(i) && Ln(i) === "slot") {
    const r = i.assignedElements({
      flatten: !0
    });
    if (r.length > 0)
      return r;
  }
  return Tn(i) && i.shadowRoot ? Array.from(i.shadowRoot.children) : Array.from(i.children);
}
function n1(i, r) {
  t1(i).forEach((s) => {
    Wv(s) && r.push(s), n1(s, r);
  });
}
function a1(i, r, s) {
  t1(i).forEach((u) => {
    Tn(u) && u.matches(r) && s.push(u), a1(u, r, s);
  });
}
function T0(i) {
  return Pv(i) && e1(i) >= 0;
}
function i1(i) {
  const r = [];
  return n1(i, r), r.filter(Pv);
}
function Fu(i) {
  const r = i1(i);
  return r.filter((s) => e1(s) >= 0 && f3(s, r));
}
function l1(i, r) {
  const s = Fu(i), u = s.length;
  if (u === 0)
    return;
  const d = Wa(Vt(i)), p = s.indexOf(d), y = p === -1 ? r === 1 ? 0 : u - 1 : p + r;
  return s[y];
}
function r1(i) {
  return l1(Vt(i).body, 1) || i;
}
function o1(i) {
  return l1(Vt(i).body, -1) || i;
}
function Go(i, r) {
  const s = r || i.currentTarget, u = i.relatedTarget;
  return !u || !ut(s, u);
}
function d3(i) {
  Fu(i).forEach((s) => {
    s.dataset.tabindex = s.getAttribute("tabindex") || "", s.setAttribute("tabindex", "-1");
  });
}
function Wg(i) {
  const r = [];
  a1(i, "[data-tabindex]", r), r.forEach((s) => {
    const u = s.dataset.tabindex;
    delete s.dataset.tabindex, u ? s.setAttribute("tabindex", u) : s.removeAttribute("tabindex");
  });
}
function $o(i, r, s = !0) {
  return i.filter((d) => d.parentId === r).flatMap((d) => [...!s || d.context?.open ? [d] : [], ...$o(i, d.id, s)]);
}
function Pg(i, r) {
  let s = [], u = i.find((d) => d.id === r)?.parentId;
  for (; u; ) {
    const d = i.find((p) => p.id === u);
    u = d?.parentId, d && (s = s.concat(d));
  }
  return s;
}
function Xo(i) {
  return `data-base-ui-${i}`;
}
let Cu = 0;
function Dd(i, r = {}) {
  const {
    preventScroll: s = !1,
    sync: u = !1,
    shouldFocus: d
  } = r;
  cancelAnimationFrame(Cu);
  function p() {
    d && !d() || i?.focus({
      preventScroll: s
    });
  }
  if (u)
    return p(), Ku;
  const y = requestAnimationFrame(p);
  return Cu = y, () => {
    Cu === y && (cancelAnimationFrame(y), Cu = 0);
  };
}
const e2 = "data-base-ui-inert";
let qo = /* @__PURE__ */ new WeakMap(), Nu = /* @__PURE__ */ new WeakSet(), Yo = /* @__PURE__ */ new WeakMap(), Ud = 0;
function s1(i) {
  return i ? Cl(i) ? i.host : s1(i.parentNode) : null;
}
const t2 = (i, r) => r.map((s) => {
  if (i.contains(s))
    return s;
  const u = s1(s);
  return i.contains(u) ? u : null;
}).filter((s) => s != null), n2 = (i) => {
  const r = /* @__PURE__ */ new Set();
  return i.forEach((s) => {
    let u = s;
    for (; u && !r.has(u); )
      r.add(u), u = u.parentNode;
  }), r;
}, a2 = (i, r, s) => {
  const u = [], d = (p) => {
    !p || s.has(p) || Array.from(p.children).forEach((y) => {
      Ln(y) !== "script" && (r.has(y) ? d(y) : u.push(y));
    });
  };
  return d(i), u;
};
function p3(i, r, s, {
  mark: u = !0
}) {
  const d = t2(r, i), p = u ? a2(r, n2(d), new Set(d)) : [], y = [], v = [];
  if (s) {
    const m = t2(r, Array.from(r.querySelectorAll("[aria-live]"))), b = d.concat(m);
    a2(r, n2(b), new Set(b)).forEach((g) => {
      const w = g.getAttribute("aria-hidden"), z = w !== null && w !== "false", k = (qo.get(g) || 0) + 1;
      qo.set(g, k), y.push(g), k === 1 && z && Nu.add(g), z || g.setAttribute("aria-hidden", "true");
    });
  }
  return u && p.forEach((m) => {
    const b = (Yo.get(m) || 0) + 1;
    Yo.set(m, b), v.push(m), b === 1 && m.setAttribute(e2, "");
  }), Ud += 1, () => {
    y.forEach((m) => {
      const b = (qo.get(m) || 0) - 1;
      qo.set(m, b), b || (Nu.has(m) || m.removeAttribute("aria-hidden"), Nu.delete(m));
    }), u && v.forEach((m) => {
      const b = (Yo.get(m) || 0) - 1;
      Yo.set(m, b), b || m.removeAttribute(e2);
    }), Ud -= 1, Ud || (qo = /* @__PURE__ */ new WeakMap(), Nu = /* @__PURE__ */ new WeakSet(), Yo = /* @__PURE__ */ new WeakMap());
  };
}
function i2(i, r = {}) {
  const {
    ariaHidden: s = !1,
    mark: u = !0
  } = r, d = Vt(i[0]).body;
  return p3(i, d, s, {
    mark: u
  });
}
var Fo = _2();
const u1 = "data-base-ui-click-trigger", h3 = {
  clipPath: "inset(50%)",
  position: "fixed",
  top: 0,
  left: 0
}, c1 = /* @__PURE__ */ E.createContext(null), f1 = () => E.useContext(c1), m3 = Xo("portal");
function g3(i = {}) {
  const {
    ref: r,
    container: s,
    componentProps: u = zn,
    elementProps: d
  } = i, p = w0(), v = f1()?.portalNode, [m, b] = E.useState(null), [x, g] = E.useState(null), w = yt((j) => {
    j !== null && g(j);
  }), z = E.useRef(null);
  nt(() => {
    if (s === null) {
      z.current && (z.current = null, g(null), b(null));
      return;
    }
    const j = (s && (m0(s) ? s : s.current)) ?? v ?? document.body;
    if (j == null) {
      z.current && (z.current = null, g(null), b(null));
      return;
    }
    z.current !== j && (z.current = j, g(null), b(j));
  }, [s, v]);
  const k = Qi("div", u, {
    ref: [r, w],
    props: [{
      id: p,
      [m3]: ""
    }, d]
  }), B = m && k ? /* @__PURE__ */ Fo.createPortal(k, m) : null;
  return {
    node: x,
    // `id` and `render` props can override or remove the generated ID. Use the exact
    // rendered value so `aria-owns` never points at an ID absent from the DOM.
    nodeId: /* @__PURE__ */ E.isValidElement(k) ? k.props.id : void 0,
    subtree: B
  };
}
const v3 = /* @__PURE__ */ E.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    children: y,
    container: v,
    portalOwnerRole: m,
    ...b
  } = r, {
    node: x,
    nodeId: g,
    subtree: w
  } = g3({
    container: v,
    ref: s,
    componentProps: r,
    elementProps: b
  }), z = E.useRef(null), k = E.useRef(null), B = E.useRef(null), j = E.useRef(null), [C, Y] = E.useState(null), I = E.useRef(!1), M = C?.modal, q = C?.open, Z = !!C && !C.modal && C.open && !!x;
  E.useEffect(() => {
    if (!x || M)
      return;
    function $(ee) {
      x && ee.relatedTarget && Go(ee) && (ee.type === "focusin" ? I.current && (Wg(x), I.current = !1) : (d3(x), I.current = !0));
    }
    return Rr(pt(x, "focusin", $, !0), pt(x, "focusout", $, !0));
  }, [x, M]), nt(() => {
    !x || q !== !0 || !I.current || (Wg(x), I.current = !1);
  }, [q, x]);
  const X = E.useMemo(() => ({
    beforeOutsideRef: z,
    afterOutsideRef: k,
    beforeInsideRef: B,
    afterInsideRef: j,
    portalNode: x,
    setFocusManagerState: Y
  }), [x]);
  return /* @__PURE__ */ f.jsxs(E.Fragment, {
    children: [w, /* @__PURE__ */ f.jsxs(c1.Provider, {
      value: X,
      children: [Z && x && /* @__PURE__ */ f.jsx(Yu, {
        "data-type": "outside",
        ref: z,
        onFocus: ($) => {
          if (Go($, x))
            B.current?.focus();
          else {
            const ee = C ? C.domReference : null;
            o1(ee)?.focus();
          }
        }
      }), Z && x && /* @__PURE__ */ f.jsx("span", {
        role: m,
        "aria-owns": g,
        style: h3
      }), x && /* @__PURE__ */ Fo.createPortal(y, x), Z && x && /* @__PURE__ */ f.jsx(Yu, {
        "data-type": "outside",
        ref: k,
        onFocus: ($) => {
          if (Go($, x))
            j.current?.focus();
          else {
            const ee = C ? C.domReference : null;
            r1(ee)?.focus(), C?.closeOnFocusOut && C?.onOpenChange(!1, ti(Pd, $.nativeEvent));
          }
        }
      })]
    })]
  });
});
function y3() {
  const i = /* @__PURE__ */ new Map();
  return {
    emit(r, s) {
      i.get(r)?.forEach((u) => u(s));
    },
    on(r, s) {
      i.has(r) || i.set(r, /* @__PURE__ */ new Set()), i.get(r).add(s);
    },
    off(r, s) {
      i.get(r)?.delete(s);
    }
  };
}
const b3 = /* @__PURE__ */ E.createContext(null), x3 = /* @__PURE__ */ E.createContext(null), w3 = () => E.useContext(b3)?.id || null, d1 = (i) => {
  const r = E.useContext(x3);
  return i ?? r;
};
function Pa(i) {
  return i == null ? i : "current" in i ? i.current : i;
}
function S3(i, r) {
  const s = Oa(ni(i));
  return i instanceof s.KeyboardEvent ? "keyboard" : i instanceof s.FocusEvent ? r || "keyboard" : "pointerType" in i ? i.pointerType || (qu(i) ? "keyboard" : r || "mouse") : "touches" in i ? "touch" : i instanceof s.MouseEvent ? r || (i.detail === 0 ? "keyboard" : "mouse") : "";
}
const l2 = 20;
let Gi = [];
function z0() {
  Gi = Gi.filter((i) => i.deref()?.isConnected);
}
function r2(i) {
  z0(), i && Ln(i) !== "body" && (Gi.push(new WeakRef(i)), Gi.length > l2 && (Gi = Gi.slice(-l2)));
}
function o2() {
  return z0(), Gi[Gi.length - 1]?.deref();
}
function _3(i) {
  return i ? T0(i) ? i : Fu(i)[0] || i : null;
}
function s2(i) {
  if (i.hasAttribute("tabindex") && !i.hasAttribute("data-tabindex") || !i.getAttribute("role")?.includes("dialog"))
    return;
  const s = i1(i).filter((d) => {
    const p = d.getAttribute("data-tabindex") || "";
    return T0(d) || d.hasAttribute("data-tabindex") && !p.startsWith("-");
  }), u = i.getAttribute("tabindex");
  s.length === 0 ? u !== "0" && (i.setAttribute("tabindex", "0"), i.setAttribute("data-tabindex", "0")) : (u !== "-1" || i.hasAttribute("data-tabindex") && i.getAttribute("data-tabindex") !== "-1") && (i.setAttribute("tabindex", "-1"), i.setAttribute("data-tabindex", "-1"));
}
function E3(i) {
  const {
    context: r,
    children: s,
    disabled: u = !1,
    initialFocus: d = !0,
    returnFocus: p = !0,
    explicitReturnFocus: y,
    restoreFocus: v = !1,
    modal: m = !0,
    closeOnFocusOut: b = !0,
    openInteractionType: x = "",
    nextFocusableElement: g,
    previousFocusableElement: w,
    beforeContentFocusGuardRef: z,
    externalTree: k,
    getInsideElements: B
  } = i, j = r.useState("open"), C = r.useState("domReferenceElement"), Y = r.useState("floatingElement"), {
    events: I,
    dataRef: M
  } = r.context, q = yt(() => M.current.floatingContext?.nodeId), Z = d === !1, X = Ig(C) && Z, $ = Bo(d), ee = Bo(p), W = Bo(y), J = Bo(x), te = Bo(j), be = d1(k), fe = f1(), we = E.useRef(!1), F = E.useRef(!1), oe = E.useRef(!1), de = E.useRef(null), Me = E.useRef(""), Ee = E.useRef(""), xt = E.useRef(null), qt = E.useRef(null), $t = Hu(xt, z, fe?.beforeInsideRef), _ = Hu(qt, fe?.afterInsideRef), L = Mr(), ie = Mr(), ue = E0(), De = fe != null, le = Fg(Y), Se = yt((je = le) => je ? Fu(je) : []), ae = yt(() => B?.().filter((je) => je != null) ?? []);
  E.useEffect(() => {
    if (u || !m)
      return;
    function je(Ve) {
      Ve.key === "Tab" && ut(le, Wa(Vt(le))) && Se().length === 0 && !X && I4(Ve);
    }
    const Le = Vt(le);
    return pt(Le, "keydown", je);
  }, [u, le, m, X, Se]), E.useEffect(() => {
    if (u || !j)
      return;
    const je = Vt(le);
    function Le() {
      oe.current = !1;
    }
    function Ve(Ae) {
      const ge = ni(Ae), Ke = ae(), ve = ut(Y, ge) || ut(C, ge) || ut(fe?.portalNode, ge) || Ke.some((rt) => rt === ge || ut(rt, ge));
      oe.current = !ve, Ee.current = Ae.pointerType || "keyboard", P4(ge, `[${u1}]`) && (F.current = !0, ie.start(0, () => {
        F.current = !1;
      }));
    }
    function Be() {
      Ee.current = "keyboard";
    }
    return Rr(
      pt(je, "pointerdown", Ve, !0),
      pt(je, "pointerup", Le, !0),
      pt(je, "pointercancel", Le, !0),
      pt(je, "keydown", Be, !0),
      // Avoid a stale `true` leaking into the next open (e.g. keep-mounted popups)
      // if the popup dismissed between pointerdown and pointerup.
      Le
    );
  }, [u, Y, C, le, j, fe, ie, ae]), E.useEffect(() => {
    if (u || !b)
      return;
    const je = Vt(le);
    function Le() {
      F.current = !0, ie.start(0, () => {
        F.current = !1;
      });
    }
    function Ve(Ke) {
      const ve = ni(Ke);
      T0(ve) && (de.current = ve);
    }
    function Be(Ke) {
      const ve = Ke.relatedTarget, rt = Ke.currentTarget, gt = ni(Ke);
      m && ve == null && gt != null && ut(Y, gt) && r2(gt), queueMicrotask(() => {
        const Ct = q(), ne = r.context.triggerElements, se = ae(), wt = ve?.hasAttribute(Xo("focus-guard")) && [xt.current, qt.current, fe?.beforeInsideRef.current, fe?.afterInsideRef.current, fe?.beforeOutsideRef.current, fe?.afterOutsideRef.current, Pa(w), Pa(g)].includes(ve), St = !(ut(C, ve) || ut(Y, ve) || ut(ve, Y) || ut(fe?.portalNode, ve) || se.some((Fe) => Fe === ve || ut(Fe, ve)) || ne.hasMatchingElement((Fe) => ut(Fe, ve)) || wt || be && ($o(be.nodesRef.current, Ct).find((Fe) => ut(Fe.context?.elements.floating, ve) || ut(Fe.context?.elements.domReference, ve)) || Pg(be.nodesRef.current, Ct).find((Fe) => [Fe.context?.elements.floating, Fg(Fe.context?.elements.floating)].includes(ve) || Fe.context?.elements.domReference === ve)));
        if (rt === C && le && s2(le), v && rt !== C && !Fv(gt) && Wa(je) === je.body) {
          if (Tn(le) && (le.focus(), v === "popup")) {
            ue.request(() => {
              le.focus();
            });
            return;
          }
          const Fe = Se(), Cn = de.current, on = (Cn && Fe.includes(Cn) ? Cn : null) || Fe[Fe.length - 1] || le;
          Tn(on) && on.focus();
        }
        if (M.current.insideReactTree) {
          M.current.insideReactTree = !1;
          return;
        }
        (X || !m) && ve && St && !F.current && // Fix React 18 Strict Mode returnFocus due to double rendering.
        // For an "untrapped" typeable combobox (input role=combobox with
        // initialFocus=false), re-opening the popup and tabbing out should still close it even
        // when the previously focused element (e.g. the next tabbable outside the popup) is
        // focused again. Otherwise, the popup remains open on the second Tab sequence:
        // click input -> Tab (closes) -> click input -> Tab.
        // Allow closing when `isUntrappedTypeableCombobox` regardless of the previously focused element.
        (X || ve !== o2()) && (we.current = !0, r.setOpen(!1, ti(Pd, Ke)));
      });
    }
    function Ae() {
      oe.current || (M.current.insideReactTree = !0, L.start(0, () => {
        M.current.insideReactTree = !1;
      }));
    }
    const ge = Tn(C) ? C : null;
    if (!(!Y && !ge))
      return Rr(ge && pt(ge, "focusout", Be), ge && pt(ge, "pointerdown", Le), Y && pt(Y, "focusin", Ve), Y && pt(Y, "focusout", Be), Y && fe && pt(Y, "focusout", Ae, !0));
  }, [u, C, Y, le, m, be, fe, r, b, v, Se, X, q, M, L, ie, ue, g, w, ae]), E.useEffect(() => {
    if (u || !Y || !j)
      return;
    const je = Array.from(fe?.portalNode?.querySelectorAll(`[${Xo("portal")}]`) || []), Ve = (be ? Pg(be.nodesRef.current, q()) : []).find((rt) => Ig(rt.context?.elements.domReference || null))?.context?.elements.domReference, Ae = [...[Y, ...je, xt.current, qt.current, fe?.beforeOutsideRef.current, fe?.afterOutsideRef.current, ...ae()], Ve, Pa(w), Pa(g), X ? C : null].filter((rt) => rt != null), ge = i2(Ae, {
      ariaHidden: m || X,
      mark: !1
    }), Ke = [Y, ...je].filter((rt) => rt != null), ve = i2(Ke);
    return () => {
      ve(), ge();
    };
  }, [j, u, C, Y, m, fe, X, be, q, g, w, ae]), nt(() => {
    if (!j || u || !Tn(le))
      return;
    Me.current = "", Ee.current = "";
    const je = Vt(le), Le = Wa(je);
    queueMicrotask(() => {
      const Ve = $.current, Be = typeof Ve == "function" ? Ve(J.current || "") : Ve;
      if (Be === void 0 || Be === !1 || ut(le, Le))
        return;
      let ge = null;
      const Ke = () => (ge == null && (ge = Se(le)), ge[0] || le);
      let ve;
      Be === !0 || Be === null ? ve = Ke() : ve = Pa(Be), ve = ve || Ke();
      const rt = ut(le, Wa(je)), gt = M.current.openEvent, Ct = gt?.type === "mousedown" && qu(gt);
      Dd(ve, {
        sync: Ct,
        preventScroll: ve === le,
        shouldFocus() {
          if (!te.current)
            return !1;
          if (rt)
            return !0;
          const ne = Wa(je);
          return !(ne !== ve && ut(le, ne));
        }
      });
    });
  }, [u, j, le, Se, $, J, te, M]);
  const ce = E.useRef(null);
  nt(() => {
    if (u || !le) {
      ce.current = null;
      return;
    }
    ce.current && (ce.current.cancelled = !0, ce.current = null);
    const je = Vt(le), Le = Wa(je), Ve = J.current == null;
    r2(Le);
    function Be(ge) {
      if (ge.open || (Me.current = S3(ge.nativeEvent, Ee.current)), (ge.reason === Pd && ge.triggerElement?.hasAttribute(Xo("focus-guard")) || ge.reason === D4 && ge.nativeEvent.type === "mouseleave") && (we.current = !0), ge.reason === Kv)
        if (ge.nested)
          we.current = !1;
        else if (qu(ge.nativeEvent) || Iv(ge.nativeEvent))
          we.current = !1;
        else {
          let Ke = !1;
          Vt(le).createElement("div").focus({
            get preventScroll() {
              return Ke = !0, !1;
            }
          }), Ke ? we.current = !1 : we.current = !0;
        }
    }
    I.on("openchange", Be);
    function Ae(ge) {
      const Ke = ee.current;
      let ve = typeof Ke == "function" ? Ke(ge) : Ke;
      if (ve === void 0 || ve === !1)
        return null;
      ve === null && (ve = !0);
      const rt = C?.isConnected ? C : null, gt = Le?.isConnected && Ln(Le) !== "body" ? Le : null;
      let Ct = Ve ? gt || rt : rt || gt;
      return Ct || (Ct = o2() || null), typeof ve == "boolean" ? Ct : Pa(ve) || Ct || null;
    }
    return () => {
      I.off("openchange", Be);
      const ge = Wa(je), Ke = ae(), ve = ut(Y, ge) || Ke.some((se) => se === ge || ut(se, ge)) || be && $o(be.nodesRef.current, q(), !1).some((se) => ut(se.context?.elements.floating, ge)), rt = ee.current, gt = Me.current, Ct = Ae(gt), ne = {
        cancelled: !1
      };
      ce.current = ne, queueMicrotask(() => {
        ce.current === ne && (ce.current = null);
        const se = _3(Ct), wt = (
          // eslint-disable-next-line react-hooks/exhaustive-deps
          W.current ?? typeof rt != "boolean"
        );
        if (!ne.cancelled && rt && !we.current && Tn(se) && // If the focus moved somewhere else after mount, avoid returning focus
        // since it likely entered a different element which should be
        // respected: https://github.com/floating-ui/floating-ui/issues/2607
        (!(!wt && se !== ge && ge !== je.body) || ve)) {
          const St = {
            preventScroll: !0
          };
          gt === "keyboard" && (St.focusVisible = !0), se.focus(St);
        }
        we.current = !1;
      });
    };
  }, [u, Y, le, ee, W, J, I, be, C, q, ae]), nt(() => {
    if (!Hr || j || !Y)
      return;
    const je = Wa(Vt(Y));
    !Tn(je) || !_0(je) || ut(Y, je) && je.blur();
  }, [j, Y]), nt(() => {
    if (!(u || !fe))
      return fe.setFocusManagerState({
        modal: m,
        closeOnFocusOut: b,
        open: j,
        onOpenChange: r.setOpen,
        domReference: C
      }), () => {
        fe.setFocusManagerState(null);
      };
  }, [u, fe, m, j, r, b, C]), nt(() => {
    if (!(u || !le))
      return s2(le), () => {
        queueMicrotask(z0);
      };
  }, [u, le]);
  const zt = !u && (m ? !X : !0) && (De || m);
  return /* @__PURE__ */ f.jsxs(E.Fragment, {
    children: [zt && /* @__PURE__ */ f.jsx(Yu, {
      "data-type": "inside",
      ref: $t,
      onFocus: (je) => {
        if (m) {
          const Le = Se();
          Dd(Le[Le.length - 1]);
        } else fe?.portalNode && (we.current = !1, Go(je, fe.portalNode) ? r1(C)?.focus() : Pa(w ?? fe.beforeOutsideRef)?.focus());
      }
    }), s, zt && /* @__PURE__ */ f.jsx(Yu, {
      "data-type": "inside",
      ref: _,
      onFocus: (je) => {
        m ? Dd(Se()[0]) : fe?.portalNode && (b && (we.current = !0), Go(je, fe.portalNode) ? o1(C)?.focus() : Pa(g ?? fe.afterOutsideRef)?.focus());
      }
    })]
  });
}
function T3(i, r = {}) {
  const {
    enabled: s = !0,
    event: u = "click",
    toggle: d = !0,
    ignoreMouse: p = !1,
    stickIfOpen: y = !0,
    touchOpenDelay: v = 0,
    reason: m = Zv
  } = r, b = i.context.dataRef, x = E.useRef(void 0), g = E0(), w = Mr(), z = E.useMemo(() => {
    function k(j, C, Y, I) {
      const M = ti(m, C, Y);
      j && I === "touch" && v > 0 ? w.start(v, () => {
        i.setOpen(!0, M);
      }) : i.setOpen(j, M);
    }
    function B(j, C, Y) {
      const I = b.current.openEvent, M = i.select("domReferenceElement") !== C;
      return j && M || !j || !d ? !0 : I && (typeof y == "function" ? y() : y) ? !Y(I.type) : !1;
    }
    return {
      onPointerDown(j) {
        x.current = Md(j.pointerType) && Iv(j.nativeEvent) ? "virtual" : j.pointerType;
      },
      onMouseDown(j) {
        const C = x.current, Y = j.nativeEvent, I = i.select("open");
        if (j.button !== 0 || u === "click" || Md(C) && p)
          return;
        const M = B(I, j.currentTarget, ($) => $ === "click" || $ === "mousedown"), q = ni(Y), Z = _0(q);
        if (Z || C === "virtual") {
          k(M, Y, Z ? q : j.currentTarget, C);
          return;
        }
        const X = j.currentTarget;
        g.request(() => {
          k(M, Y, X, C);
        });
      },
      onClick(j) {
        if (u === "mousedown-only")
          return;
        const C = x.current;
        if (u === "mousedown" && C) {
          x.current = void 0;
          return;
        }
        if (Md(C) && p)
          return;
        const Y = i.select("open"), I = B(Y, j.currentTarget, (M) => M === "click" || M === "mousedown" || M === "keydown" || M === "keyup");
        k(I, j.nativeEvent, j.currentTarget, C);
      },
      onKeyDown() {
        x.current = void 0;
      }
    };
  }, [b, u, p, m, i, y, d, g, w, v]);
  return E.useMemo(() => s ? {
    reference: z
  } : zn, [s, z]);
}
function z3() {
  return !1;
}
function C3(i) {
  return {
    escapeKey: typeof i == "boolean" ? i : i?.escapeKey ?? !1,
    outsidePress: typeof i == "boolean" ? i : i?.outsidePress ?? !0
  };
}
function N3(i, r = {}) {
  const {
    enabled: s = !0,
    escapeKey: u = !0,
    outsidePress: d = !0,
    outsidePressEvent: p = "sloppy",
    referencePress: y = z3,
    bubbles: v,
    externalTree: m
  } = r, b = i.useState("open"), x = i.useState("floatingElement"), {
    dataRef: g,
    events: w
  } = i.context, z = d1(m), k = yt(typeof d == "function" ? d : () => !1), B = typeof d == "function" ? k : d, j = B !== !1, C = yt(() => p), {
    escapeKey: Y,
    outsidePress: I
  } = C3(v), M = E.useRef(!1), q = E.useRef(!1), Z = E.useRef(!1), X = E.useRef(!1), $ = E.useRef(!1), ee = E.useRef(""), W = E.useRef(null), J = Mr(), te = Mr(), be = Mr(), fe = yt(() => {
    te.clear(), g.current.insideReactTree = !1;
  }), we = yt((_) => {
    const L = g.current.floatingContext?.nodeId;
    return (z ? $o(z.nodesRef.current, L) : []).some((ue) => ue.context?.open && !ue.context.dataRef.current[_]);
  }), F = yt((_) => Rd(_, i.select("floatingElement")) || Rd(_, i.select("domReferenceElement"))), oe = yt((_) => {
    y() && i.setOpen(!1, ti(Zv, _.nativeEvent));
  }), de = yt((_) => {
    if (!b || !s || !u || _.key !== "Escape")
      return;
    const L = F4(_) ? _.nativeEvent : _;
    if ($.current || L.isComposing || !Y && we("__escapeKeyBubbles"))
      return;
    const ie = ti(H4, L);
    i.setOpen(!1, ie), ie.isCanceled || _.preventDefault(), !Y && !ie.isPropagationAllowed && _.stopPropagation();
  }), Me = yt(() => {
    g.current.insideReactTree = !0, te.start(0, fe);
  }), Ee = yt((_) => {
    if (!b || !s || _.button !== 0)
      return;
    const L = ni(_.nativeEvent);
    ut(i.select("floatingElement"), L) && (M.current || (M.current = !0, q.current = !1));
  }), xt = yt((_) => {
    !b || !s || (_.defaultPrevented || _.nativeEvent.defaultPrevented) && M.current && (q.current = !0);
  });
  E.useEffect(() => {
    function _(L) {
      L.open || (X.current = !1);
    }
    return w.on("openchange", _), () => {
      w.off("openchange", _);
    };
  }, [w]), E.useEffect(() => fe, [fe]), E.useEffect(() => {
    if (!b || !s)
      return b || (X.current = !1, $.current = !1, ee.current = "", W.current = null), fe;
    g.current.__escapeKeyBubbles = Y, g.current.__outsidePressBubbles = I;
    const _ = new Dr(), L = Vt(x);
    function ie() {
      be.clear(), $.current = !0;
    }
    function ue() {
      $.current = !0, be.start(
        // 0ms or 1ms don't work in Safari. 5ms appears to consistently work.
        // Only apply to WebKit for the test to remain 0ms.
        Hr ? 5 : 0,
        () => {
          $.current = !1;
        }
      );
    }
    function De() {
      Z.current = !0, _.start(0, () => {
        Z.current = !1;
      });
    }
    function le() {
      M.current = !1, q.current = !1;
    }
    function Se() {
      const ne = ee.current, se = ne === "pen" || !ne ? "mouse" : ne, wt = C(), St = typeof wt == "function" ? wt() : wt;
      return typeof St == "string" ? St : St[se];
    }
    function ae(ne) {
      const se = Se();
      return se === "intentional" && ne.type !== "click" || se === "sloppy" && ne.type === "click";
    }
    function ce(ne) {
      const se = g.current.floatingContext?.nodeId, wt = z && $o(z.nodesRef.current, se).some((St) => Rd(ne, St.context?.elements.floating));
      return F(ne) || wt;
    }
    function zt(ne) {
      if (ae(ne)) {
        ne.type !== "click" && !F(ne) && (_.clear(), Z.current = !1), fe();
        return;
      }
      if (g.current.insideReactTree) {
        fe();
        return;
      }
      const se = ni(ne), wt = `[${Xo("inert")}]`, St = Ar(se) ? se.getRootNode() : null, Fe = Array.from((Cl(St) ? St : Vt(i.select("floatingElement"))).querySelectorAll(wt)), Cn = i.context.triggerElements;
      if (se && (Cn.hasElement(se) || Cn.hasMatchingElement((sn) => ut(sn, se))))
        return;
      let on = Ar(se) ? se : null;
      for (; on && !zd(on); ) {
        const sn = hw(on);
        if (zd(sn) || !Ar(sn))
          break;
        on = sn;
      }
      if (!(Fe.length && Ar(se) && !t3(se) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
      !ut(se, i.select("floatingElement")) && // If the target root element contains none of the markers, then the
      // element was injected after the floating element rendered.
      Fe.every((sn) => !ut(on, sn)))) {
        if (Tn(se) && !("touches" in ne)) {
          const sn = zd(se), ta = Qu(se), ka = /auto|scroll/, Ki = sn || ka.test(ta.overflowX), li = sn || ka.test(ta.overflowY), ri = Ki && se.clientWidth > 0 && se.scrollWidth > se.clientWidth, Br = li && se.clientHeight > 0 && se.scrollHeight > se.clientHeight, It = ta.direction === "rtl", Rl = Br && (It ? ne.offsetX <= se.offsetWidth - se.clientWidth : ne.offsetX > se.clientWidth), ha = ri && ne.offsetY > se.clientHeight;
          if (Rl || ha)
            return;
        }
        if (!ce(ne)) {
          if (Se() === "intentional") {
            if (ne.detail !== 0 && !qu(ne) && !X.current)
              return;
            if (Z.current) {
              _.clear(), Z.current = !1;
              return;
            }
          }
          typeof B == "function" && !B(ne) || we("__outsidePressBubbles") || (i.setOpen(!1, ti(Kv, ne)), fe());
        }
      }
    }
    function je(ne) {
      Se() !== "sloppy" || ne.pointerType === "touch" || !i.select("open") || !s || F(ne) || zt(ne);
    }
    function Le(ne) {
      if (Se() !== "sloppy" || !i.select("open") || !s || F(ne))
        return;
      const se = ne.touches[0];
      se && (W.current = {
        startTime: Date.now(),
        startX: se.clientX,
        startY: se.clientY,
        dismissOnTouchEnd: !1,
        dismissOnMouseDown: !0
      }, J.start(1e3, () => {
        W.current && (W.current.dismissOnTouchEnd = !1, W.current.dismissOnMouseDown = !1);
      }));
    }
    function Ve(ne, se) {
      const wt = ni(ne);
      if (!wt)
        return;
      const St = pt(wt, ne.type, () => {
        se(ne), St();
      });
    }
    function Be(ne) {
      ee.current = "touch", Ve(ne, Le);
    }
    function Ae(ne) {
      J.clear(), ne.type === "pointerdown" && (ne.button === 0 && (X.current = !0), ee.current = ne.pointerType), !(ne.type === "mousedown" && W.current && !W.current.dismissOnMouseDown) && Ve(ne, (se) => {
        se.type === "pointerdown" ? je(se) : zt(se);
      });
    }
    function ge(ne) {
      if (ne.type === "pointercancel" && (X.current = !1), !M.current)
        return;
      const se = q.current;
      if (le(), Se() === "intentional") {
        if (ne.type === "pointercancel") {
          se && De();
          return;
        }
        if (!ce(ne)) {
          if (se) {
            De();
            return;
          }
          typeof B == "function" && !B(ne) || (_.clear(), Z.current = !0, fe());
        }
      }
    }
    function Ke(ne) {
      if (Se() !== "sloppy" || !W.current || F(ne))
        return;
      const se = ne.touches[0];
      if (!se)
        return;
      const wt = Math.abs(se.clientX - W.current.startX), St = Math.abs(se.clientY - W.current.startY), Fe = Math.sqrt(wt * wt + St * St);
      Fe > 5 && (W.current.dismissOnTouchEnd = !0), Fe > 10 && (zt(ne), J.clear(), W.current = null);
    }
    function ve(ne) {
      Ve(ne, Ke);
    }
    function rt(ne) {
      Se() !== "sloppy" || !W.current || F(ne) || (W.current.dismissOnTouchEnd && zt(ne), J.clear(), W.current = null);
    }
    function gt(ne) {
      Ve(ne, rt);
    }
    const Ct = Rr(u && Rr(pt(L, "keydown", de), pt(L, "compositionstart", ie), pt(L, "compositionend", ue)), j && Rr(pt(L, "click", Ae, !0), pt(L, "pointerdown", Ae, !0), pt(L, "pointerup", ge, !0), pt(L, "pointercancel", ge, !0), pt(L, "mousedown", Ae, !0), pt(L, "mouseup", ge, !0), pt(L, "touchstart", Be, {
      capture: !0,
      passive: !0
    }), pt(L, "touchmove", ve, {
      capture: !0,
      passive: !0
    }), pt(L, "touchend", gt, {
      capture: !0,
      passive: !0
    })));
    return () => {
      Ct(), _.clear(), le(), Z.current = !1;
    };
  }, [g, x, u, j, B, b, s, Y, I, de, fe, C, we, F, z, i, J, be]);
  const qt = E.useMemo(() => ({
    onKeyDown: de,
    onPointerDown: oe,
    onClick: oe
  }), [de, oe]), $t = E.useMemo(() => ({
    onKeyDown: de,
    // `onMouseDown` may be blocked if `event.preventDefault()` is called in
    // `onPointerDown`, such as with <NumberField.ScrubArea>.
    // See https://github.com/mui/base-ui/pull/3379
    onPointerDown: xt,
    onMouseDown: xt,
    onClickCapture: Me,
    onMouseDownCapture(_) {
      Me(), Ee(_);
    },
    onPointerDownCapture(_) {
      Me(), Ee(_);
    },
    onMouseUpCapture: Me,
    onTouchEndCapture: Me,
    onTouchMoveCapture: Me
  }), [de, Me, Ee, xt]);
  return E.useMemo(() => s ? {
    reference: qt,
    floating: $t,
    trigger: qt
  } : {}, [s, qt, $t]);
}
function j3(i) {
  const {
    popupStore: r,
    treatPopupAsFloatingElement: s = !1,
    floatingRootContext: u,
    floatingId: d,
    nested: p,
    onOpenChange: y
  } = i, v = r.useState("open"), m = r.useState("activeTriggerElement"), b = r.useState(s ? "popupElement" : "positionerElement"), x = y;
  return r.useSyncedValue("floatingId", d), nt(() => {
    const g = {
      open: v,
      floatingId: d,
      referenceElement: m,
      floatingElement: b
    };
    Ar(m) && (g.domReferenceElement = m), u.state.positionReference === u.state.referenceElement && (g.positionReference = m), u.update(g);
  }, [v, d, m, b, u]), u.context.onOpenChange = x, u.context.nested = p, u;
}
function A3(i, r = !1, s = !1, u = !1) {
  const [d, p] = E.useState(i && r ? "idle" : void 0), [y, v] = E.useState(i && !u);
  return i && !y && (v(!0), p("starting")), !i && y && d !== "ending" && !s && p("ending"), !i && !y && d === "ending" && p(void 0), nt(() => {
    if (!i && y && d !== "ending" && s) {
      const m = Ca.request(() => {
        p("ending");
      });
      return () => {
        Ca.cancel(m);
      };
    }
  }, [i, y, d, s]), nt(() => {
    if (!i || r || d === void 0)
      return;
    const m = Ca.request(() => {
      p(void 0);
    });
    return () => {
      Ca.cancel(m);
    };
  }, [r, i, d]), nt(() => {
    if (!i || !r)
      return;
    i && y && d !== "idle" && p("starting");
    const m = Ca.request(() => {
      p("idle");
    });
    return () => {
      Ca.cancel(m);
    };
  }, [r, i, y, d]), {
    mounted: y,
    setMounted: v,
    transitionStatus: d
  };
}
function u2(i, r) {
  return i.getAnimations(r).filter((s) => {
    const u = s.effect?.getTiming();
    return u?.duration !== 1 / 0 && u?.iterations !== 1 / 0;
  });
}
let ju = null;
function O3(i) {
  if (!ju) {
    const r = [];
    ju = r, queueMicrotask(() => {
      ju = null, Fo.flushSync(() => {
        for (const s of r)
          s();
      });
    });
  }
  ju.push(i);
}
function M3(i, r = !1, s = !1) {
  const u = E0();
  return yt((d, p = null) => {
    u.cancel();
    const y = Pa(i);
    if (y == null)
      return;
    const v = y, m = () => {
      if (!s) {
        Fo.flushSync(d);
        return;
      }
      O3(() => {
        p?.aborted || d();
      });
    };
    if (typeof v.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
      d();
      return;
    }
    function b() {
      Promise.all(u2(v).map((x) => x.finished.then(Ku))).then(() => {
        p?.aborted || m();
      }, () => {
        if (p?.aborted)
          return;
        if (u2(v).some((g) => g.pending || g.playState !== "finished")) {
          b();
          return;
        }
        m();
      });
    }
    if (r) {
      const x = Gv;
      if (!v.hasAttribute(x)) {
        u.request(b);
        return;
      }
      const g = new MutationObserver(() => {
        v.hasAttribute(x) || (g.disconnect(), b());
      });
      g.observe(v, {
        attributes: !0,
        attributeFilter: [x]
      }), p?.addEventListener("abort", () => g.disconnect(), {
        once: !0
      });
      return;
    }
    u.request(b);
  });
}
function p1(i) {
  const {
    enabled: r = !0,
    open: s,
    ref: u,
    batch: d = !1,
    onComplete: p
  } = i, y = yt(p), v = M3(u, s, d);
  E.useEffect(() => {
    if (!r)
      return;
    const m = new AbortController();
    return v(y, m.signal), () => {
      m.abort();
    };
  }, [r, s, y, v]);
}
function R3(i) {
  const {
    open: r,
    ref: s,
    preventUnmountOnClose: u,
    setPreventUnmountOnClose: d,
    onUnmount: p,
    animateInitialOpen: y
  } = i, v = yt(d), {
    mounted: m,
    setMounted: b,
    transitionStatus: x
  } = A3(r, !1, !1, y), g = r ? !1 : u;
  nt(() => {
    r && v(!1);
  }, [r, v]);
  const w = E.useRef(m), z = E.useRef(!1), k = Jv(), B = () => {
    w.current = !1, b(!1), p();
  };
  nt(() => {
    w.current = m, z.current && (z.current = !1, !r && m && B());
  });
  const j = yt(() => {
    if (w.current) {
      if (r) {
        z.current = !0, k();
        return;
      }
      B();
    }
  });
  return p1({
    enabled: m && !r && !g,
    open: r,
    ref: s,
    onComplete() {
      r || j();
    }
  }), {
    mounted: m,
    transitionStatus: x,
    preventUnmountingOnClose: g,
    forceUnmount: j
  };
}
const k3 = {
  tabIndex: -1,
  [t0]: ""
};
function D3(i) {
  return (r) => r === "touch" ? i.current : !0;
}
function U3(i, r = !1) {
  const s = w0(), u = w3() != null, d = ii(() => i(s, u)).current;
  return j3({
    popupStore: d,
    treatPopupAsFloatingElement: r,
    floatingRootContext: d.state.floatingRootContext,
    floatingId: s,
    nested: u,
    onOpenChange: d.setOpen
  }), d;
}
function H3({
  handle: i,
  store: r
}) {
  return nt(() => i.attachStore(r), [i, r]), null;
}
function c2(i) {
  const r = i.context.triggerElements.size;
  i.select("open") && i.state.triggerCount !== r && i.set("triggerCount", r);
}
function B3(i, r) {
  const s = E.useRef(null);
  return yt((u) => {
    const d = s.current;
    if (d !== null) {
      if (d.element === u && d.store === r && d.id === i)
        return;
      s.current = null;
      const p = d.store;
      p.context.triggerElements.getById(d.id) === d.element && (p.context.triggerElements.delete(d.id), c2(p));
    }
    u !== null && i !== void 0 && (s.current = {
      store: r,
      id: i,
      element: u
    }, r.context.triggerElements.add(i, u), c2(r));
  });
}
function q3(i, r, s, u = !1) {
  let d = i.preventUnmountingOnClose;
  r ? d = !1 : u && (d = !0);
  const p = s?.id ?? null;
  let y = i.activeTriggerId, v = i.activeTriggerElement;
  return (p || r) && (y = p, v = s ?? null), {
    open: r,
    preventUnmountingOnClose: d,
    activeTriggerId: y,
    activeTriggerElement: v,
    // An open request without a trigger (a handle's `open(null)` or `openWithPayload()`) must not
    // be reassociated with a lone registered trigger later on. Controlled and default opens never
    // pass through here, so they keep claiming a lone trigger. A close request keeps the flag: a
    // controlled root may decline it and stay open, so the Root clears the flag only once the
    // popup is effectively closed.
    openedWithoutTrigger: r ? s == null : i.openedWithoutTrigger
  };
}
function Y3(i, r, s, u) {
  const d = s.useState("isMountedByTrigger", i), p = B3(i, s), y = yt((m) => {
    const b = s.select("open"), x = s.select("activeTriggerId");
    if (x === i) {
      const g = {
        activeTriggerElement: m,
        ...b ? u : null
      };
      s.update(g);
      return;
    }
    if (x == null && b && !s.state.openedWithoutTrigger) {
      const g = {
        activeTriggerId: i ?? null,
        activeTriggerElement: m,
        ...u
      };
      s.update(g);
    }
  }), v = yt((m) => {
    p(m), m && y(m);
  });
  return nt(() => (v(r.current), () => v(null)), [v, r, s, i]), nt(() => {
    if (d) {
      const m = {
        activeTriggerElement: r.current,
        ...u
      };
      s.update(m);
    }
  }, [d, s, r, ...Object.values(u)]), {
    registerTrigger: v,
    isMountedByThisTrigger: d
  };
}
function L3(i, r = {}) {
  const {
    closeOnActiveTriggerUnmount: s = !1
  } = r, u = E.useRef(null), d = i.useState("open"), p = i.useState("triggerCount"), y = i.useState("activeTriggerId"), v = i.useState("activeTriggerElement");
  nt(() => {
    if (!d) {
      u.current = null, i.state.triggerCount !== 0 && i.set("triggerCount", 0), i.state.openedWithoutTrigger && i.set("openedWithoutTrigger", !1);
      return;
    }
    const m = i.context.triggerElements.size, b = {};
    i.state.triggerCount !== m && (b.triggerCount = m);
    const x = i.select("activeTriggerId");
    let g = null;
    if (x) {
      const w = i.context.triggerElements.getById(x);
      if (w)
        u.current = x, w !== i.state.activeTriggerElement && (b.activeTriggerElement = w);
      else {
        for (const [z, k] of i.context.triggerElements.entries())
          if (k === i.state.activeTriggerElement) {
            b.activeTriggerId = z, b.activeTriggerElement = k, u.current = z;
            break;
          }
        b.activeTriggerId === void 0 && (u.current === x ? g = x : u.current = null);
      }
    } else
      u.current = null;
    if (!g && !x && !i.state.openedWithoutTrigger && m === 1) {
      const w = i.context.triggerElements.entries().next();
      if (!w.done) {
        const [z, k] = w.value;
        b.activeTriggerId = z, b.activeTriggerElement = k, u.current = z;
      }
    }
    (b.triggerCount !== void 0 || b.activeTriggerId !== void 0 || b.activeTriggerElement !== void 0) && i.update(b), g && s && queueMicrotask(() => {
      if (i.select("open") && i.select("activeTriggerId") === g && !i.context.triggerElements.getById(g)) {
        const w = ti(k4);
        i.setOpen(!1, w), w.isCanceled || i.update({
          activeTriggerId: null,
          activeTriggerElement: null
        });
      }
    });
  }, [d, i, p, y, v, s]);
}
function V3(i, r, s, u) {
  const {
    mounted: d,
    transitionStatus: p,
    forceUnmount: y
  } = R3({
    open: i,
    ref: r.context.popupRef,
    preventUnmountOnClose: r.useState("preventUnmountingOnClose"),
    setPreventUnmountOnClose: (v) => r.set("preventUnmountingOnClose", v),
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
  return ii(() => (r.set("mounted", d), null)), r.useSyncedValues({
    mounted: d,
    transitionStatus: p
  }), {
    forceUnmount: y,
    transitionStatus: p
  };
}
function G3(i, r) {
  i.useSyncedValues(r), nt(() => () => {
    i.update({
      activeTriggerProps: zn,
      inactiveTriggerProps: zn,
      popupProps: zn
    });
  }, [i]);
}
function X3(i, r) {
  nt(() => {
    !r && i.state.openMethod !== null && i.set("openMethod", null);
  }, [r, i]), nt(() => () => {
    i.state.openMethod !== null && i.set("openMethod", null);
  }, [i]);
}
class Q3 {
  constructor() {
    We(this, "idMap", /* @__PURE__ */ new Map());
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
var Hd = { exports: {} }, Bd = {};
var f2;
function Z3() {
  if (f2) return Bd;
  f2 = 1;
  var i = Io();
  function r(g, w) {
    return g === w && (g !== 0 || 1 / g === 1 / w) || g !== g && w !== w;
  }
  var s = typeof Object.is == "function" ? Object.is : r, u = i.useState, d = i.useEffect, p = i.useLayoutEffect, y = i.useDebugValue;
  function v(g, w) {
    var z = w(), k = u({ inst: { value: z, getSnapshot: w } }), B = k[0].inst, j = k[1];
    return p(
      function() {
        B.value = z, B.getSnapshot = w, m(B) && j({ inst: B });
      },
      [g, z, w]
    ), d(
      function() {
        return m(B) && j({ inst: B }), g(function() {
          m(B) && j({ inst: B });
        });
      },
      [g]
    ), y(z), z;
  }
  function m(g) {
    var w = g.getSnapshot;
    g = g.value;
    try {
      var z = w();
      return !s(g, z);
    } catch {
      return !0;
    }
  }
  function b(g, w) {
    return w();
  }
  var x = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? b : v;
  return Bd.useSyncExternalStore = i.useSyncExternalStore !== void 0 ? i.useSyncExternalStore : x, Bd;
}
var d2;
function h1() {
  return d2 || (d2 = 1, Hd.exports = Z3()), Hd.exports;
}
var C0 = h1(), qd = { exports: {} }, Yd = {};
var p2;
function K3() {
  if (p2) return Yd;
  p2 = 1;
  var i = Io(), r = h1();
  function s(b, x) {
    return b === x && (b !== 0 || 1 / b === 1 / x) || b !== b && x !== x;
  }
  var u = typeof Object.is == "function" ? Object.is : s, d = r.useSyncExternalStore, p = i.useRef, y = i.useEffect, v = i.useMemo, m = i.useDebugValue;
  return Yd.useSyncExternalStoreWithSelector = function(b, x, g, w, z) {
    var k = p(null);
    if (k.current === null) {
      var B = { hasValue: !1, value: null };
      k.current = B;
    } else B = k.current;
    k = v(
      function() {
        function C(Z) {
          if (!Y) {
            if (Y = !0, I = Z, Z = w(Z), z !== void 0 && B.hasValue) {
              var X = B.value;
              if (z(X, Z))
                return M = X;
            }
            return M = Z;
          }
          if (X = M, u(I, Z)) return X;
          var $ = w(Z);
          return z !== void 0 && z(X, $) ? (I = Z, X) : (I = Z, M = $);
        }
        var Y = !1, I, M, q = g === void 0 ? null : g;
        return [
          function() {
            return C(x());
          },
          q === null ? void 0 : function() {
            return C(q());
          }
        ];
      },
      [x, g, w, z]
    );
    var j = d(b, k[0], k[1]);
    return y(
      function() {
        B.hasValue = !0, B.value = j;
      },
      [j]
    ), m(j), j;
  }, Yd;
}
var h2;
function J3() {
  return h2 || (h2 = 1, qd.exports = K3()), qd.exports;
}
var $3 = J3();
const a0 = [];
let i0;
function I3() {
  return i0;
}
function F3(i) {
  a0.push(i);
}
function m1(i) {
  const r = (s, u) => {
    const d = ii(P3).current;
    let p;
    try {
      i0 = d;
      for (const y of a0)
        y.before(d);
      p = i(s, u);
      for (const y of a0)
        y.after(d);
      d.didInitialize = !0;
    } finally {
      i0 = void 0;
    }
    return p;
  };
  return r.displayName = i.displayName || i.name, r;
}
function W3(i) {
  return /* @__PURE__ */ E.forwardRef(m1(i));
}
function P3() {
  return {
    didInitialize: !1
  };
}
const eS = b0(19), tS = eS ? aS : iS;
function g1(i, r, s, u, d) {
  return tS(i, r, s, u, d);
}
function nS(i, r, s, u, d) {
  const p = E.useCallback(() => r(i.getSnapshot(), s, u, d), [i, r, s, u, d]);
  return C0.useSyncExternalStore(i.subscribe, p, p);
}
F3({
  before(i) {
    i.syncIndex = 0, i.didInitialize || (i.syncTick = 1, i.syncHooks = [], i.didChangeStore = !0, i.getSnapshot = () => {
      let r = !1;
      for (let s = 0; s < i.syncHooks.length; s += 1) {
        const u = i.syncHooks[s], d = u.selector(u.store.state, u.a1, u.a2, u.a3);
        Object.is(u.value, d) || (r = !0, u.value = d);
      }
      return r && (i.syncTick += 1), i.syncTick;
    });
  },
  after(i) {
    i.syncHooks.length > 0 && (i.didChangeStore && (i.didChangeStore = !1, i.subscribe = (r) => {
      const s = /* @__PURE__ */ new Set();
      for (const d of i.syncHooks)
        s.add(d.store);
      const u = [];
      for (const d of s)
        u.push(d.subscribe(r));
      return () => {
        for (const d of u)
          d();
      };
    }), C0.useSyncExternalStore(i.subscribe, i.getSnapshot, i.getSnapshot));
  }
});
function aS(i, r, s, u, d) {
  const p = I3();
  if (!p)
    return nS(i, r, s, u, d);
  const y = p.syncIndex;
  p.syncIndex += 1;
  let v;
  return p.didInitialize ? (v = p.syncHooks[y], (v.store !== i || v.selector !== r || !Object.is(v.a1, s) || !Object.is(v.a2, u) || !Object.is(v.a3, d)) && (v.store !== i && (p.didChangeStore = !0), v.store = i, v.selector = r, v.a1 = s, v.a2 = u, v.a3 = d, v.value = r(i.getSnapshot(), s, u, d))) : (v = {
    store: i,
    selector: r,
    a1: s,
    a2: u,
    a3: d,
    value: r(i.getSnapshot(), s, u, d)
  }, p.syncHooks.push(v)), v.value;
}
function iS(i, r, s, u, d) {
  return $3.useSyncExternalStoreWithSelector(i.subscribe, i.getSnapshot, i.getSnapshot, (p) => r(p, s, u, d));
}
class lS {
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
    We(this, "subscribe", (r) => (this.listeners.add(r), () => {
      this.listeners.delete(r);
    }));
    /**
     * Returns the current state of the store.
     */
    We(this, "getSnapshot", () => this.state);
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
  use(r, s, u, d) {
    return g1(this, r, s, u, d);
  }
}
class v1 extends lS {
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
    E.useDebugValue(r);
    const u = this;
    nt(() => {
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
    nt(() => (u.state[r] !== s && u.set(r, s), () => {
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
    nt(() => {
      s.update(r);
    }, [s, ...u]);
  }
  /**
   * Registers a controllable prop pair (`controlled`, `defaultValue`) for a specific key. If `controlled`
   * is non-undefined, the store's state at `key` is updated to match `controlled`.
   */
  useControlledProp(r, s) {
    E.useDebugValue(r);
    const u = this, d = s !== void 0;
    nt(() => {
      d && !Object.is(u.state[r], s) && u.setState({
        ...u.state,
        [r]: s
      });
    }, [u, r, s, d]);
  }
  /** Gets the current value from the store using a selector with the provided key.
   *
   * @param key Key of the selector to use.
   */
  select(r, s, u, d) {
    const p = this.selectors[r];
    return p(this.state, s, u, d);
  }
  /**
   * Returns a value from the store's state using a selector function.
   * Used to subscribe to specific parts of the state.
   * This methods causes a rerender whenever the selected state changes.
   *
   * @param key Key of the selector to use.
   */
  useState(r, s, u, d) {
    return E.useDebugValue(r), g1(this, this.selectors[r], s, u, d);
  }
  /**
   * Wraps a function with `useStableCallback` to ensure it has a stable reference
   * and assigns it to the context.
   *
   * @param key Key of the event callback. Must be a function in the context.
   * @param fn Function to assign.
   */
  useContextCallback(r, s) {
    E.useDebugValue(r);
    const u = yt(s ?? Ku);
    this.context[r] = u;
  }
  /**
   * Returns a stable setter function for a specific key in the store's state.
   * It's commonly used to pass as a ref callback to React elements.
   *
   * @param key Key of the state to set.
   */
  useStateSetter(r) {
    const s = E.useRef(void 0);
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
    let d = u(this.state);
    return s(d, d, this), this.subscribe((p) => {
      const y = u(p);
      if (!Object.is(d, y)) {
        const v = d;
        d = y, s(y, v, this);
      }
    });
  }
}
const rS = {
  open: (i) => i.open,
  transitionStatus: (i) => i.transitionStatus,
  domReferenceElement: (i) => i.domReferenceElement,
  referenceElement: (i) => i.positionReference ?? i.referenceElement,
  floatingElement: (i) => i.floatingElement,
  floatingId: (i) => i.floatingId
};
class oS extends v1 {
  constructor(s) {
    const {
      syncOnly: u,
      nested: d,
      onOpenChange: p,
      triggerElements: y,
      ...v
    } = s;
    super({
      ...v,
      positionReference: v.referenceElement,
      domReferenceElement: v.referenceElement
    }, {
      onOpenChange: p,
      dataRef: {
        current: {}
      },
      events: y3(),
      nested: d,
      triggerElements: y
    }, rS);
    /**
     * Syncs the event used by hover logic to distinguish hover-open from click-like interaction.
     */
    We(this, "syncOpenEvent", (s, u) => {
      (!s || !this.state.open || // Prevent a pending hover-open from overwriting a click-open event, while allowing
      // click events to upgrade a hover-open.
      u != null && W4(u)) && (this.context.dataRef.current.openEvent = s ? u : void 0);
    });
    /**
     * Runs the root-owned side effects for an open state change.
     */
    We(this, "dispatchOpenChange", (s, u) => {
      this.syncOpenEvent(s, u.event);
      const d = {
        open: s,
        reason: u.reason,
        nativeEvent: u.event,
        nested: this.context.nested,
        triggerElement: u.trigger
      };
      this.context.events.emit("openchange", d);
    });
    /**
     * Emits the `openchange` event through the internal event emitter and calls the `onOpenChange` handler with the provided arguments.
     *
     * @param newOpen The new open state.
     * @param eventDetails Details about the event that triggered the open state change.
     */
    We(this, "setOpen", (s, u) => {
      if (this.syncOnly) {
        this.context.onOpenChange?.(s, u);
        return;
      }
      this.dispatchOpenChange(s, u), this.context.onOpenChange?.(s, u);
    });
    this.syncOnly = u;
  }
}
function sS(i, r, s = !1) {
  return {
    open: !1,
    openProp: void 0,
    mounted: !1,
    transitionStatus: void 0,
    floatingRootContext: new oS({
      open: !1,
      transitionStatus: void 0,
      floatingElement: null,
      referenceElement: null,
      triggerElements: i,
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
    activeTriggerProps: zn,
    inactiveTriggerProps: zn,
    popupProps: zn
  };
}
const Qo = (i) => i.triggerIdProp ?? i.activeTriggerId, Lu = (i) => i.openProp ?? i.open, m2 = (i) => (i.popupElement?.id ?? i.floatingId) || void 0;
function y1(i, r) {
  return r !== void 0 && Lu(i) && Qo(i) === r;
}
function uS(i, r) {
  return y1(i, r) ? !0 : r !== void 0 && Lu(i) && Qo(i) == null && !i.openedWithoutTrigger && i.triggerCount === 1;
}
const cS = {
  open: Lu,
  mounted: (i) => i.mounted,
  // `open` is written synchronously on an open change; `mounted`/`transitionStatus` sync in a
  // layout effect. Match useTransitionStatus so a retained popup does not miss its starting phase.
  transitionStatus: (i) => Lu(i) && !i.mounted ? "starting" : i.transitionStatus,
  floatingRootContext: (i) => i.floatingRootContext,
  triggerCount: (i) => i.triggerCount,
  preventUnmountingOnClose: (i) => i.preventUnmountingOnClose,
  payload: (i) => i.payload,
  activeTriggerId: Qo,
  activeTriggerElement: (i) => i.mounted ? i.activeTriggerElement : null,
  popupId: m2,
  /**
   * Whether the trigger with the given ID was used to open the popup.
   */
  isTriggerActive: (i, r) => r !== void 0 && Qo(i) === r,
  /**
   * Whether the popup is open and was activated by a trigger with the given ID.
   */
  isOpenedByTrigger: (i, r) => y1(i, r),
  /**
   * Whether the popup is mounted and was activated by a trigger with the given ID.
   */
  isMountedByTrigger: (i, r) => r !== void 0 && Qo(i) === r && i.mounted,
  triggerProps: (i, r) => r ? i.activeTriggerProps : i.inactiveTriggerProps,
  /**
   * Popup id for the trigger that currently owns the open popup.
   */
  triggerPopupId: (i, r) => uS(i, r) ? m2(i) : void 0,
  popupProps: (i) => i.popupProps,
  popupElement: (i) => i.popupElement,
  positionerElement: (i) => i.positionerElement
};
function fS(i) {
  const r = E.useCallback((u) => i === void 0 ? Ku : i.subscribeStore(u), [i]), s = E.useCallback(() => i === void 0 ? void 0 : i.store, [i]);
  return C0.useSyncExternalStore(r, s, () => i?.serverStore);
}
const b1 = /* @__PURE__ */ E.createContext(void 0);
function dS() {
  const i = E.useContext(b1);
  if (i === void 0)
    throw new Error(Zu(26));
  return i;
}
const pS = "ArrowUp", hS = "ArrowDown", mS = "ArrowLeft", gS = "ArrowRight", vS = "Home", yS = "End", bS = /* @__PURE__ */ new Set([pS, hS, mS, gS, vS, yS]), xS = "--nested-dialogs", wS = "data-nested-dialog-open", SS = {
  ...Qv,
  ...Xv,
  nestedDialogOpen(i) {
    return i ? {
      [wS]: ""
    } : null;
  }
}, _S = /* @__PURE__ */ E.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    finalFocus: y,
    initialFocus: v,
    ...m
  } = r, b = Zi(), x = b.useState("descriptionElementId"), g = b.useState("disablePointerDismissal"), w = b.useState("floatingRootContext"), z = b.useState("popupProps"), k = b.useState("modal"), B = b.useState("mounted"), j = b.useState("nested"), C = b.useState("nestedOpenDialogCount"), Y = b.useState("open"), I = b.useState("openMethod"), M = b.useState("titleElementId"), q = b.useState("transitionStatus"), Z = b.useState("role"), X = w.useState("floatingId");
  dS(), p1({
    open: Y,
    ref: b.context.popupRef,
    onComplete() {
      Y && b.context.onOpenChangeComplete?.(!0);
    }
  });
  const $ = v === void 0 ? D3(b.context.popupRef) : v, ee = C > 0, W = b.useStateSetter("popupElement"), te = Qi("div", r, {
    state: {
      open: Y,
      nested: j,
      transitionStatus: q,
      nestedDialogOpen: ee
    },
    props: [z, {
      id: X,
      "aria-labelledby": M,
      "aria-describedby": x,
      role: Z,
      ...k3,
      hidden: !B,
      onKeyDown(be) {
        bS.has(be.key) && be.stopPropagation();
      },
      style: {
        [xS]: C
      }
    }, m],
    ref: [s, b.context.popupRef, W],
    stateAttributesMapping: SS
  });
  return /* @__PURE__ */ f.jsx(E3, {
    context: w,
    openInteractionType: I,
    disabled: !B,
    closeOnFocusOut: !g,
    initialFocus: $,
    returnFocus: y,
    modal: k !== !1,
    restoreFocus: "popup",
    children: te
  });
});
function ES(i) {
  return b0(19) ? i : i ? "true" : void 0;
}
const TS = /* @__PURE__ */ E.forwardRef(function(r, s) {
  const {
    cutout: u,
    ...d
  } = r;
  let p;
  if (u) {
    const y = u.getBoundingClientRect();
    p = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${y.left}px ${y.top}px,${y.left}px ${y.bottom}px,${y.right}px ${y.bottom}px,${y.right}px ${y.top}px,${y.left}px ${y.top}px)`;
  }
  return /* @__PURE__ */ f.jsx("div", {
    ref: s,
    role: "presentation",
    "data-base-ui-inert": "",
    ...d,
    style: {
      position: "fixed",
      inset: 0,
      userSelect: "none",
      WebkitUserSelect: "none",
      clipPath: p
    }
  });
}), zS = /* @__PURE__ */ E.forwardRef(function(r, s) {
  const {
    keepMounted: u = !1,
    ...d
  } = r, p = Zi(), y = p.useState("mounted"), v = p.useState("modal"), m = p.useState("open");
  return y || u ? /* @__PURE__ */ f.jsx(b1.Provider, {
    value: u,
    children: /* @__PURE__ */ f.jsxs(v3, {
      ref: s,
      ...d,
      children: [y && v === !0 && /* @__PURE__ */ f.jsx(TS, {
        ref: p.context.internalBackdropRef,
        inert: ES(!m)
      }), r.children]
    })
  }) : null;
});
let g2 = {}, v2 = {}, y2 = "";
function Wu(i, r) {
  return pw(i) ? i : r;
}
function b2(i, r, s) {
  return /hidden|clip/.test(i.getComputedStyle(Wu(r, s)).overflowY);
}
function CS(i) {
  if (typeof document > "u")
    return !1;
  const r = Vt(i);
  return Oa(r).innerWidth - r.documentElement.clientWidth > 0;
}
function NS(i) {
  if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u")
    return !1;
  const s = Vt(i), u = s.documentElement, d = s.body, p = Wu(u, d), y = p.style.overflowY, v = u.style.scrollbarGutter;
  u.style.scrollbarGutter = "stable", p.style.overflowY = "scroll";
  const m = p.offsetWidth;
  p.style.overflowY = "hidden";
  const b = p.offsetWidth;
  return p.style.overflowY = y, u.style.scrollbarGutter = v, m === b;
}
function jS(i) {
  const r = Vt(i), s = r.documentElement, u = r.body, d = Wu(s, u), p = {
    overflowY: d.style.overflowY,
    overflowX: d.style.overflowX
  };
  return Object.assign(d.style, {
    overflowY: "hidden",
    overflowX: "hidden"
  }), () => {
    Object.assign(d.style, p);
  };
}
function AS(i) {
  const r = Vt(i), s = r.documentElement, u = r.body, d = Oa(s);
  let p = 0, y = 0, v = !1;
  const m = Ca.create();
  if (Hr && (d.visualViewport?.scale ?? 1) !== 1)
    return () => {
    };
  function b() {
    const z = d.getComputedStyle(s), k = d.getComputedStyle(u), C = (z.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
    p = s.scrollTop, y = s.scrollLeft, g2 = {
      scrollbarGutter: s.style.scrollbarGutter,
      overflowY: s.style.overflowY,
      overflowX: s.style.overflowX
    }, y2 = s.style.scrollBehavior, v2 = {
      position: u.style.position,
      height: u.style.height,
      width: u.style.width,
      boxSizing: u.style.boxSizing,
      overflowY: u.style.overflowY,
      overflowX: u.style.overflowX,
      scrollBehavior: u.style.scrollBehavior
    };
    const Y = s.scrollHeight > s.clientHeight, I = s.scrollWidth > s.clientWidth, M = z.overflowY === "scroll" || k.overflowY === "scroll", q = z.overflowX === "scroll" || k.overflowX === "scroll", Z = Math.max(0, d.innerWidth - u.clientWidth), X = Math.max(0, d.innerHeight - u.clientHeight), $ = parseFloat(k.marginTop) + parseFloat(k.marginBottom), ee = parseFloat(k.marginLeft) + parseFloat(k.marginRight), W = Wu(s, u);
    if (v = NS(i), v) {
      s.style.scrollbarGutter = C, W.style.overflowY = "hidden", W.style.overflowX = "hidden";
      return;
    }
    Object.assign(s.style, {
      scrollbarGutter: C,
      overflowY: "hidden",
      overflowX: "hidden"
    }), (Y || M) && (s.style.overflowY = "scroll"), (I || q) && (s.style.overflowX = "scroll"), Object.assign(u.style, {
      position: "relative",
      height: $ || X ? `calc(100dvh - ${$ + X}px)` : "100dvh",
      width: ee || Z ? `calc(100vw - ${ee + Z}px)` : "100vw",
      boxSizing: "border-box",
      // Assign the longhands that `cleanup` restores, so nothing is left behind.
      overflowY: "hidden",
      overflowX: "hidden",
      scrollBehavior: "unset"
    }), u.scrollTop = p, u.scrollLeft = y, s.setAttribute("data-base-ui-scroll-locked", ""), s.style.scrollBehavior = "unset";
  }
  function x() {
    Object.assign(s.style, g2), Object.assign(u.style, v2), v || (s.scrollTop = p, s.scrollLeft = y, s.removeAttribute("data-base-ui-scroll-locked"), s.style.scrollBehavior = y2);
  }
  function g() {
    x(), m.request(b);
  }
  b();
  const w = pt(d, "resize", g);
  return () => {
    m.cancel(), x(), typeof d.removeEventListener == "function" && w();
  };
}
class OS {
  constructor() {
    We(this, "lockCount", 0);
    We(this, "restore", null);
    We(this, "timeoutLock", Dr.create());
    We(this, "timeoutUnlock", Dr.create());
    We(this, "release", () => {
      this.lockCount -= 1, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
    });
    We(this, "unlock", () => {
      this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
    });
  }
  acquire(r) {
    return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(r)), this.release;
  }
  lock(r) {
    if (this.lockCount === 0 || this.restore !== null)
      return;
    const s = Vt(r), u = s.documentElement, d = s.body, p = Oa(u);
    if (b2(p, u, d)) {
      const v = new p.MutationObserver(() => {
        b2(p, u, d) || (v.disconnect(), this.restore = null, this.lock(r));
      }), m = {
        attributes: !0
      };
      v.observe(u, m), v.observe(d, m), this.restore = () => v.disconnect();
      return;
    }
    const y = Iu || !CS(r);
    this.restore = y ? jS(r) : AS(r);
  }
}
const MS = new OS();
function RS(i = !0, r = null) {
  nt(() => {
    if (i)
      return MS.acquire(r);
  }, [i, r]);
}
function kS({
  store: i,
  parentContext: r,
  isDrawer: s
}) {
  const u = i.useState("open"), d = i.useState("mounted"), p = i.useState("disablePointerDismissal"), y = i.useState("modal"), v = i.useState("popupElement"), m = i.useState("floatingRootContext"), [b, x] = E.useState(0), [g, w] = E.useState(0), z = b === 0, k = N3(m, {
    outsidePressEvent() {
      return i.context.internalBackdropRef.current || i.context.backdropRef.current ? "intentional" : {
        mouse: y === "trap-focus" ? "sloppy" : "intentional",
        touch: "sloppy"
      };
    },
    outsidePress(B) {
      if (!i.context.outsidePressEnabledRef.current || "button" in B && B.button !== 0)
        return !1;
      if ("touches" in B) {
        if (B.type === "touchend") {
          if (B.changedTouches.length !== 1 || B.touches.length !== 0)
            return !1;
        } else if (B.touches.length !== 1)
          return !1;
      }
      const j = ni(B);
      if (z && !p) {
        if (y) {
          const C = i.context.internalBackdropRef.current, Y = i.context.backdropRef.current;
          return C || Y ? C === j || Y === j || ut(j, v) && !j?.hasAttribute("data-base-ui-portal") : !0;
        }
        return !0;
      }
      return !1;
    },
    escapeKey: z
  });
  return RS(u && y === !0, v), i.useContextCallback("onNestedDialogOpen", (B, j) => {
    !i.select("open") && !i.select("mounted") || (x(B), w(j));
  }), nt(() => {
    !u && !d && (x(0), w(0));
  }, [u, d]), nt(() => (r?.onNestedDialogOpen && u && r.onNestedDialogOpen(b + 1, g + (s ? 1 : 0)), () => {
    r?.onNestedDialogOpen && u && r.onNestedDialogOpen(0, 0);
  }), [s, u, b, g, r]), G3(i, {
    // `enabled` is not passed to `useDismiss`, so its props are always defined,
    // and `trigger` is the same object as `reference`.
    activeTriggerProps: k.reference,
    inactiveTriggerProps: k.trigger,
    // DialogPopup and DrawerPopup spread `FOCUSABLE_POPUP_PROPS` directly, so
    // this only needs to carry the dismiss handlers.
    popupProps: k.floating,
    nestedOpenDialogCount: b,
    nestedOpenDrawerCount: g
  }), null;
}
const DS = {
  ...cS,
  modal: (i) => i.modal,
  nested: (i) => i.nested,
  nestedOpenDialogCount: (i) => i.nestedOpenDialogCount,
  nestedOpenDrawerCount: (i) => i.nestedOpenDrawerCount,
  disablePointerDismissal: (i) => i.disablePointerDismissal,
  openMethod: (i) => i.openMethod,
  descriptionElementId: (i) => i.descriptionElementId,
  titleElementId: (i) => i.titleElementId,
  viewportElement: (i) => i.viewportElement,
  role: (i) => i.role
};
class US extends v1 {
  constructor(s, u, d) {
    const p = new Q3(), y = HS(s, p, u, d);
    super(y, BS(p), DS);
    We(this, "setOpen", (s, u) => {
      u.preventUnmountOnClose = () => {
        this.set("preventUnmountingOnClose", !0);
      }, !s && u.trigger == null && this.state.activeTriggerId != null && (u.trigger = this.state.activeTriggerElement ?? void 0), this.context.onOpenChange?.(s, u), !u.isCanceled && (this.state.floatingRootContext.dispatchOpenChange(s, u), this.update(q3(this.state, s, u.trigger)));
    });
  }
}
function HS(i, r, s, u = !1) {
  return {
    ...sS(r, s, u),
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
    ...i
  };
}
function BS(i) {
  return {
    popupRef: /* @__PURE__ */ E.createRef(),
    backdropRef: /* @__PURE__ */ E.createRef(),
    internalBackdropRef: /* @__PURE__ */ E.createRef(),
    outsidePressEnabledRef: {
      current: !0
    },
    triggerElements: i,
    onOpenChange: void 0,
    onOpenChangeComplete: void 0
  };
}
function qS(i, r) {
  const {
    children: s,
    open: u,
    defaultOpen: d = !1,
    onOpenChange: p,
    onOpenChangeComplete: y,
    disablePointerDismissal: v = !1,
    modal: m = !0,
    actionsRef: b,
    handle: x,
    triggerId: g,
    defaultTriggerId: w = null
  } = r, z = i === "drawer", k = m, B = v, j = "dialog", C = Zi(!0), Y = C != null, I = {
    modal: k,
    disablePointerDismissal: B,
    nested: Y,
    role: j
  }, M = U3((W, J) => new US({
    open: d,
    openProp: u,
    activeTriggerId: w,
    triggerIdProp: g,
    ...I
  }, W, J), !0);
  M.useControlledProp("openProp", u), M.useControlledProp("triggerIdProp", g), M.useSyncedValues(I), M.useContextCallback("onOpenChange", p), M.useContextCallback("onOpenChangeComplete", y);
  const q = M.useState("open"), Z = M.useState("mounted"), X = M.useState("payload");
  X3(M, q), L3(M);
  const {
    forceUnmount: $
  } = V3(q, M);
  E.useImperativeHandle(b, () => ({
    unmount: $,
    close: () => M.setOpen(!1, ti(B4))
  }), [$, M]);
  const ee = q || Z || x != null;
  return /* @__PURE__ */ f.jsxs(Vv.Provider, {
    value: M,
    children: [x && /* @__PURE__ */ f.jsx(H3, {
      handle: x,
      store: M
    }), ee && /* @__PURE__ */ f.jsx(kS, {
      store: M,
      parentContext: C?.context,
      isDrawer: z
    }), typeof s == "function" ? s({
      payload: X
    }) : s]
  });
}
const YS = m1(function(r) {
  return qS("dialog", r);
}), LS = /* @__PURE__ */ E.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    id: y,
    ...v
  } = r, m = Zi(), b = S0(y);
  return m.useSyncedValueWithCleanup("titleElementId", b), Qi("h2", r, {
    ref: s,
    props: [{
      id: b
    }, v]
  });
});
function VS(i) {
  const r = E.useRef(""), s = E.useCallback((d) => {
    d.defaultPrevented || (r.current = d.pointerType, i(d, d.pointerType));
  }, [i]);
  return {
    onClick: E.useCallback((d) => {
      if (d.detail === 0) {
        i(d, "keyboard");
        return;
      }
      "pointerType" in d ? i(d, d.pointerType) : i(d, r.current), r.current = "";
    }, [i]),
    onPointerDown: s
  };
}
function GS(i, r) {
  const s = yt((p, y) => {
    (typeof i == "function" ? i() : i) || r(y || // On iOS Safari, the hitslop around touch targets means tapping outside an element's
    // bounds does not fire `pointerdown` but does fire `mousedown`. The `interactionType`
    // will be "" in that case.
    (Iu ? "touch" : ""));
  }), {
    onClick: u,
    onPointerDown: d
  } = VS(s);
  return E.useMemo(() => ({
    onClick: u,
    onPointerDown: d
  }), [u, d]);
}
const XS = W3(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    disabled: y = !1,
    nativeButton: v = !0,
    id: m,
    payload: b,
    handle: x,
    ...g
  } = r, w = Zi(!0), k = fS(x) ?? w;
  if (!k)
    throw new Error(Zu(79));
  const B = S0(m), j = k.useState("floatingRootContext"), C = k.useState("isOpenedByTrigger", B), Y = k.useState("triggerPopupId", B), I = E.useRef(null), {
    registerTrigger: M,
    isMountedByThisTrigger: q
  } = Y3(B, I, k, {
    payload: b
  }), {
    getButtonProps: Z,
    buttonRef: X
  } = y0({
    disabled: y,
    native: v
  }), $ = T3(j), ee = GS(() => k.select("open"), (te) => {
    k.set("openMethod", te);
  }), W = {
    disabled: y,
    open: C
  }, J = k.useState("triggerProps", q);
  return Qi("button", r, {
    state: W,
    ref: [X, s, M, I],
    props: [$.reference, J, ee, {
      [u1]: "",
      id: B,
      "aria-haspopup": "dialog",
      "aria-expanded": C,
      "aria-controls": Y
    }, g, Z],
    stateAttributesMapping: O4
  });
}), x1 = E.createContext(void 0), w1 = () => E.useContext(x1);
function QS({ children: i }) {
  const r = w1();
  return r ? Fo.createPortal(i, r) : i;
}
function Na({ ...i }) {
  return /* @__PURE__ */ f.jsx(YS, { "data-slot": "sheet", ...i });
}
function ZS({ ...i }) {
  return /* @__PURE__ */ f.jsx(XS, { "data-slot": "sheet-trigger", ...i });
}
function KS({ ...i }) {
  const r = w1();
  return /* @__PURE__ */ f.jsx(zS, { "data-slot": "sheet-portal", ...i, container: r });
}
function JS({ className: i, ...r }) {
  return /* @__PURE__ */ f.jsx(
    R4,
    {
      "data-slot": "sheet-overlay",
      className: Jt(
        "fixed inset-0 z-50 bg-background/60 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 ",
        i
      ),
      ...r
    }
  );
}
function ja({
  className: i,
  children: r,
  side: s = "right",
  showCloseButton: u = !0,
  ...d
}) {
  return /* @__PURE__ */ f.jsxs(KS, { children: [
    /* @__PURE__ */ f.jsx(JS, {}),
    /* @__PURE__ */ f.jsxs(
      _S,
      {
        "data-slot": "sheet-content",
        "data-side": s,
        className: Jt(
          "fixed z-50 flex flex-col gap-4 overflow-hidden rounded-3xl border border-border bg-popover bg-clip-padding text-sm text-popover-foreground shadow-[0_16px_40px_-12px_rgb(0_0_0/0.2)] transition-[transform,opacity] duration-300 motion-reduce:transition-none ease-[cubic-bezier(0.32,0.72,0,1)] dark:shadow-[0_24px_64px_-16px_rgb(0_0_0/0.7)] data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-2 data-[side=bottom]:bottom-2 data-[side=bottom]:h-auto data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-2 data-[side=left]:left-2 data-[side=left]:w-3/4 data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-2 data-[side=right]:right-2 data-[side=right]:w-3/4 data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-2 data-[side=top]:top-2 data-[side=top]:h-auto data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
          i
        ),
        ...d,
        children: [
          r,
          u && /* @__PURE__ */ f.jsxs(
            q4,
            {
              "data-slot": "sheet-close",
              render: /* @__PURE__ */ f.jsx(
                Qe,
                {
                  variant: "secondary",
                  className: "absolute top-5 right-5",
                  size: "icon-sm"
                }
              ),
              children: [
                /* @__PURE__ */ f.jsx(
                  Px,
                  {}
                ),
                /* @__PURE__ */ f.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function jl({ className: i, ...r }) {
  return /* @__PURE__ */ f.jsx(
    "div",
    {
      "data-slot": "sheet-header",
      className: Jt("flex flex-col gap-1 p-6 pr-16 pb-0", i),
      ...r
    }
  );
}
function Al({ className: i, ...r }) {
  return /* @__PURE__ */ f.jsx(
    LS,
    {
      "data-slot": "sheet-title",
      className: Jt(
        "font-heading text-xl leading-tight font-normal tracking-tight text-foreground",
        i
      ),
      ...r
    }
  );
}
function Ol({
  className: i,
  ...r
}) {
  return /* @__PURE__ */ f.jsx(
    L4,
    {
      "data-slot": "sheet-description",
      className: Jt("text-sm text-muted-foreground", i),
      ...r
    }
  );
}
const Au = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
function $S(i) {
  const r = i.length, s = [];
  for (let p = 0; p < r - 1; p++)
    s.push((i[p + 1][1] - i[p][1]) / (i[p + 1][0] - i[p][0]));
  const u = i.map((p, y) => {
    if (y === 0) return s[0];
    if (y === r - 1) return s[r - 2];
    const v = s[y - 1], m = s[y];
    return v * m <= 0 ? 0 : 2 * v * m / (v + m);
  });
  let d = `M${i[0][0]} ${i[0][1]}`;
  for (let p = 0; p < r - 1; p++) {
    const [y, v] = i[p], [m, b] = i[p + 1], x = (m - y) / 3;
    d += ` C${y + x} ${v + u[p] * x} ${m - x} ${b - u[p + 1] * x} ${m} ${b}`;
  }
  return d;
}
function IS({
  data: i,
  variant: r = "area",
  grid: s = !1,
  activeIndex: u,
  label: d = "Trend",
  className: p,
  ...y
}) {
  const v = E.useId().replace(/[^a-zA-Z0-9_-]/g, ""), m = i.length === 1 ? [i[0], i[0]] : i, b = Math.min(...m), x = Math.max(...m), g = x - b || 1, w = 10, z = r === "area" ? 96 : 90, k = m.map(
    (Y, I) => [
      I / (m.length - 1) * 100,
      w + (1 - (Y - b) / g) * (z - w)
    ]
  ), B = m.length > 1 ? $S(k) : "", j = u !== void 0 ? k[u] : void 0, C = i.length > 0 ? `${d}: ${Au.format(i[0])} to ${Au.format(i[i.length - 1])}, low ${Au.format(b)}, high ${Au.format(x)}` : `${d}: no data`;
  return /* @__PURE__ */ f.jsxs(
    "div",
    {
      "data-slot": "sparkline",
      role: "img",
      "aria-label": C,
      className: Jt("relative h-20 w-full", p),
      ...y,
      children: [
        s ? /* @__PURE__ */ f.jsx(
          "div",
          {
            "aria-hidden": !0,
            "data-slot": "sparkline-grid",
            className: "absolute inset-0 bg-[radial-gradient(circle,var(--muted-foreground)_1px,transparent_1.5px)] bg-size-[16px_16px] opacity-35"
          }
        ) : null,
        B ? /* @__PURE__ */ f.jsxs(
          "svg",
          {
            "aria-hidden": !0,
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            className: "absolute inset-0 size-full overflow-visible",
            children: [
              /* @__PURE__ */ f.jsx("defs", { children: /* @__PURE__ */ f.jsxs("linearGradient", { id: `${v}-fill`, x1: "0", x2: "0", y1: "0", y2: "1", children: [
                /* @__PURE__ */ f.jsx("stop", { offset: "0", stopColor: "var(--primary)", stopOpacity: "0.45" }),
                /* @__PURE__ */ f.jsx("stop", { offset: "1", stopColor: "var(--primary)", stopOpacity: "0" })
              ] }) }),
              r === "area" ? /* @__PURE__ */ f.jsx("path", { d: `${B} L100 100 L0 100 Z`, fill: `url(#${v}-fill)` }) : null,
              /* @__PURE__ */ f.jsx(
                "path",
                {
                  d: B,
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
        j ? /* @__PURE__ */ f.jsx(
          "span",
          {
            "aria-hidden": !0,
            "data-slot": "sparkline-active-point",
            className: "absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-primary/25",
            style: { left: `${j[0]}%`, top: `${j[1]}%` }
          }
        ) : null
      ]
    }
  );
}
const S1 = 300 * 1e3, Ld = /* @__PURE__ */ new Map();
function FS(i) {
  const r = Ld.get(i);
  if (r && r.expires > Date.now()) return r.promise;
  const s = Tl({
    type: "history/history_during_period",
    start_time: new Date(Date.now() - 1440 * 60 * 1e3).toISOString(),
    end_time: (/* @__PURE__ */ new Date()).toISOString(),
    entity_ids: [i],
    minimal_response: !0,
    no_attributes: !0
  }).then((u) => u[i] ?? []).catch((u) => {
    throw Ld.delete(i), u;
  });
  return Ld.set(i, { expires: Date.now() + S1, promise: s }), s;
}
function WS(i) {
  const [r, s] = E.useState();
  return E.useEffect(() => {
    let u = !0;
    const d = () => {
      FS(i).then((y) => {
        u && s({ entityId: i, points: y });
      }).catch(() => {
        u && s({ entityId: i, points: [], error: "History is unavailable" });
      });
    };
    d();
    const p = setInterval(d, S1);
    return () => {
      u = !1, clearInterval(p);
    };
  }, [i]), r?.entityId === i ? r : void 0;
}
const Ze = (i) => !i || ["unknown", "unavailable"].includes(i.state), Pn = (i, r) => r?.title ?? i?.attributes.friendly_name ?? r?.entity ?? "Missing entity", Yn = (i) => {
  const s = { MiddleTop1: "Upper‑middle", MiddleTop2: "Middle‑upper", MiddleBottom2: "Middle‑lower", MiddleBottom1: "Lower‑middle", heat_cool: "Auto", fan_only: "Fan only", not_home: "Away" }[i] ?? i.replaceAll("-", " ").replace(/([a-z])([A-Z])/g, "$1 $2").replaceAll("_", "‑").toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}, ei = (i, r = 0) => Number.isFinite(Number(i)) ? Number(i) : r, bt = (i, r = 1) => new Intl.NumberFormat(void 0, { maximumFractionDigits: r }).format(ei(i)), l0 = (i) => Array.isArray(i) ? i.filter((r) => typeof r == "string") : [], Ml = E.memo(function({ widget: r }) {
  return /* @__PURE__ */ f.jsxs("article", { "data-widget-id": r.id, className: "entity-tile missing-entity is-unavailable", style: zl[r.accent], children: [
    /* @__PURE__ */ f.jsx(k2, { className: "size-5" }),
    /* @__PURE__ */ f.jsx("p", { children: "Unavailable" }),
    /* @__PURE__ */ f.jsx("code", { children: r.entity })
  ] });
});
function Wo(i) {
  if (!i) return [];
  const r = Ev(), s = r?.entities.find((m) => m.entity_id === i)?.device_id;
  if (s) return r.entities.filter((m) => m.device_id === s).map((m) => m.entity_id);
  const u = i.split(".")[1] ?? "", d = u.replace(/_ac$/, "").split("_"), p = d.length / 2, y = Number.isInteger(p) && d.slice(0, p).join("_") === d.slice(p).join("_") ? d.slice(0, p).join("_") : d.join("_"), v = i.startsWith("climate.") ? `${y}_ac` : u;
  return Object.keys(ht.getHass().states).filter((m) => m.split(".")[1]?.startsWith(v));
}
const _1 = E.memo(function({ id: r }) {
  const s = WS(r);
  return /* @__PURE__ */ f.jsxs("div", { className: "history-reading", children: [
    /* @__PURE__ */ f.jsx(IS, { data: s?.points.map((u) => Number(u.s)).filter(Number.isFinite) ?? [], label: "Last 24 hours", className: "h-14" }),
    /* @__PURE__ */ f.jsx("span", { className: "text-xs text-muted-foreground", children: s?.error ?? (s ? "Last 24 hours" : "Loading history…") })
  ] });
}), E1 = E.memo(function({ id: r }) {
  const s = ea(r);
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs(jl, { children: [
      /* @__PURE__ */ f.jsx(Al, { children: s?.attributes.friendly_name ?? r }),
      /* @__PURE__ */ f.jsxs(Ol, { children: [
        r,
        " · ",
        Ze(s) ? "Unavailable" : Yn(s.state)
      ] })
    ] }),
    /* @__PURE__ */ f.jsx("dl", { className: "attribute-list", children: Object.entries(s?.attributes ?? {}).map(([u, d]) => /* @__PURE__ */ f.jsxs("div", { children: [
      /* @__PURE__ */ f.jsx("dt", { children: Yn(u) }),
      /* @__PURE__ */ f.jsx("dd", { children: typeof d == "object" ? JSON.stringify(d) : String(d) })
    ] }, u)) })
  ] });
});
function Ra({ widget: i, children: r, className: s = "", detail: u = !1, openOnTap: d = !1, accent: p }) {
  const [y, v] = E.useState(!1), m = E.useRef(void 0);
  E.useEffect(() => () => clearTimeout(m.current?.timer), []);
  const b = () => {
    clearTimeout(m.current?.timer);
  };
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs(
      "article",
      {
        "data-widget-id": i.id,
        "data-size": i.size,
        className: `entity-tile ${s}`,
        style: zl[p ?? i.accent],
        onPointerDown: (x) => {
          if (clearTimeout(m.current?.timer), m.current = void 0, !u || x.button !== 0 || x.target.closest("[data-no-detail]")) return;
          const g = { x: x.clientX, y: x.clientY, fired: !1, timer: void 0 };
          g.timer = setTimeout(() => {
            g.fired = !0, v(!0);
          }, 450), m.current = g;
        },
        onPointerMove: (x) => {
          m.current && Math.hypot(x.clientX - m.current.x, x.clientY - m.current.y) > 8 && (b(), m.current.fired = !0);
        },
        onPointerUp: b,
        onPointerCancel: b,
        onPointerLeave: b,
        onContextMenu: (x) => {
          u && x.preventDefault();
        },
        onClick: () => {
          d && v(!0);
        },
        onClickCapture: (x) => {
          m.current?.fired && (x.preventDefault(), x.stopPropagation(), m.current = void 0);
        },
        children: [
          r,
          u && i.size !== "s" && /* @__PURE__ */ f.jsx("button", { className: "detail-link", "aria-label": `Details for ${i.title ?? i.entity}`, "data-no-detail": !0, onClick: () => v(!0), children: "Details" })
        ]
      }
    ),
    u && /* @__PURE__ */ f.jsx(Na, { open: y, onOpenChange: v, children: /* @__PURE__ */ f.jsx(ja, { side: "bottom", className: "settings-sheet", style: zl[i.accent], children: /* @__PURE__ */ f.jsx(E1, { id: i.entity ?? "" }) }) })
  ] });
}
function PS(i) {
  const r = Ev()?.areas.find((s) => i.toLowerCase().startsWith(`${s.name.toLowerCase()} `));
  return r ? i.slice(r.name.length + 1) : i;
}
function Po({ widget: i, icon: r, name: s, state: u, on: d = !1, missing: p = !1, pending: y = !1, disabled: v = !1, onClick: m, accent: b, className: x = "" }) {
  const g = i.title ?? PS(s);
  return /* @__PURE__ */ f.jsx(Ra, { widget: i, detail: !0, openOnTap: !m, accent: b, className: `pill-tile ${x} ${d ? "is-on" : ""} ${p ? "is-unavailable" : ""}`, children: /* @__PURE__ */ f.jsxs("button", { className: "pill-action", "aria-label": `${s}: ${u}`, "aria-pressed": m ? d : void 0, "aria-busy": y, disabled: v, onClick: m, children: [
    /* @__PURE__ */ f.jsx("span", { className: "pill-icon", children: r }),
    /* @__PURE__ */ f.jsxs("span", { className: "pill-copy", children: [
      /* @__PURE__ */ f.jsx("span", { className: "pill-name", title: s, children: g }),
      /* @__PURE__ */ f.jsx("span", { className: "pill-state", children: p ? "Unavailable" : u })
    ] })
  ] }) });
}
function e5({ children: i, icon: r, className: s, ...u }) {
  return /* @__PURE__ */ f.jsxs("div", { ...u, "data-slot": "glass-toast", className: Jt("kit-glass-toast", s), children: [
    /* @__PURE__ */ f.jsx("span", { className: "toast-icon", "aria-hidden": !0, children: r ?? /* @__PURE__ */ f.jsx(A2, { className: "size-5" }) }),
    /* @__PURE__ */ f.jsx("span", { className: "min-w-0", children: i })
  ] });
}
let r0 = "", x2;
const Vu = /* @__PURE__ */ new Set();
function Aa(i) {
  r0 = i, Vu.forEach((r) => r()), clearTimeout(x2), x2 = setTimeout(() => {
    r0 = "", Vu.forEach((r) => r());
  }, 6e3);
}
function t5() {
  const i = E.useSyncExternalStore((r) => (Vu.add(r), () => {
    Vu.delete(r);
  }), () => r0);
  return /* @__PURE__ */ f.jsx(QS, { children: /* @__PURE__ */ f.jsx("div", { role: "status", "aria-live": "polite", className: i ? "toast" : "sr-only", children: i && /* @__PURE__ */ f.jsx(e5, { icon: /* @__PURE__ */ f.jsx(Dx, { className: "size-5" }), children: i }) }) });
}
const n5 = /* @__PURE__ */ new Set(["light", "switch", "input_boolean", "automation", "fan"]);
function es(i) {
  const r = ea(i), [s, u] = E.useState(), d = s && s.source === r, p = d ? s.on : r?.state === "on", y = i.split(".")[0], v = n5.has(y) && !!r && !["unavailable", "unknown"].includes(r.state);
  async function m() {
    if (!(!v || d)) {
      u({ source: r, on: !p });
      try {
        await Nl(y, p ? "turn_off" : "turn_on", {}, { entity_id: i });
      } catch {
        u(void 0), Aa(`Could not update ${r.attributes.friendly_name ?? i}. Try again.`);
      }
    }
  }
  return { entity: r, on: p, pending: !!d, canToggle: v, toggle: m };
}
function a5({ value: i, onValueChange: r, onValueCommitted: s, min: u = 0, max: d = 100, className: p, ...y }) {
  return /* @__PURE__ */ f.jsx("input", { ...y, type: "range", "data-slot": "slider", min: u, max: d, value: i[0], className: Jt("kit-slider", p), style: { backgroundSize: `${Math.max(0, Math.min(100, (i[0] - Number(u)) / (Number(d) - Number(u)) * 100))}% 6px` }, onChange: (v) => r([v.currentTarget.valueAsNumber]), onPointerUp: (v) => s?.([v.currentTarget.valueAsNumber]), onKeyUp: (v) => s?.([v.currentTarget.valueAsNumber]) });
}
function i5({ checked: i, onCheckedChange: r, className: s, size: u = "default", ...d }) {
  return /* @__PURE__ */ f.jsx("button", { ...d, type: "button", role: "switch", "aria-checked": i, "data-slot": "switch", "data-size": u, className: Jt("kit-switch", s), onClick: () => r(!i), children: /* @__PURE__ */ f.jsx("span", { "data-slot": "switch-thumb" }) });
}
const l5 = E.memo(function({ id: r }) {
  const { entity: s, on: u, canToggle: d, toggle: p, pending: y } = es(r);
  return /* @__PURE__ */ f.jsxs("div", { className: "control-row", children: [
    /* @__PURE__ */ f.jsxs("span", { className: "min-w-0", children: [
      /* @__PURE__ */ f.jsx("span", { className: "block truncate", children: (s?.attributes.friendly_name ?? r).replace(/.*AC /, "") }),
      /* @__PURE__ */ f.jsx("small", { children: Ze(s) ? "Unavailable" : y ? "Updating…" : u ? "On" : "Off" })
    ] }),
    /* @__PURE__ */ f.jsx(i5, { "aria-label": Pn(s), checked: u, disabled: !d || y, onCheckedChange: () => {
      p();
    } })
  ] });
});
function r5({ id: i, brightness: r }) {
  const [s, u] = E.useState(r), d = (p) => {
    Nl("light", "turn_on", { brightness: Math.round(p[0] * 255 / 100) }, { entity_id: i }).catch(() => {
      u(r), Aa("Could not change brightness. Try again.");
    });
  };
  return /* @__PURE__ */ f.jsxs("label", { className: "brightness", "data-no-detail": !0, children: [
    /* @__PURE__ */ f.jsxs("span", { children: [
      "Brightness ",
      /* @__PURE__ */ f.jsxs("span", { className: "tabular-nums", children: [
        Math.round(s),
        "%"
      ] })
    ] }),
    /* @__PURE__ */ f.jsx(a5, { "aria-label": "Brightness", min: 1, max: 100, value: [s], onValueChange: (p) => u(p[0]), onValueCommitted: d })
  ] });
}
const Lo = E.memo(function({ widget: r }) {
  const { entity: s, on: u, pending: d, canToggle: p, toggle: y } = es(r.entity ?? "");
  r.id;
  const v = Pn(s, r), m = Ze(s), b = m ? "Unavailable" : d ? "Updating…" : u ? "On" : "Off", x = s?.attributes.brightness, g = r.type === "light" && (typeof x == "number" || Array.isArray(s?.attributes.supported_color_modes) && s.attributes.supported_color_modes.some((z) => !["onoff", "unknown"].includes(String(z)))), w = r.type === "automation";
  return s ? r.size === "s" && !w ? /* @__PURE__ */ f.jsx(Po, { widget: r, icon: /* @__PURE__ */ f.jsx(ai, { name: s.attributes.icon ?? r.type }), name: v, state: b, on: u, missing: m, pending: d, disabled: !p || d, onClick: () => {
    y();
  } }) : /* @__PURE__ */ f.jsxs(Ra, { widget: r, detail: !0, className: `${u ? "is-on" : ""} ${m ? "is-unavailable" : ""} ${w ? "automation-tile" : ""}`, children: [
    /* @__PURE__ */ f.jsxs("button", { className: "tile-action", disabled: !p || d, "aria-pressed": u, "aria-label": `${v}: ${u ? "on" : "off"}`, "aria-busy": d, onClick: () => {
      y();
    }, children: [
      /* @__PURE__ */ f.jsxs("div", { className: "tile-top", children: [
        /* @__PURE__ */ f.jsx("span", { className: "tile-icon", children: /* @__PURE__ */ f.jsx(ai, { name: s?.attributes.icon ?? r.type }) }),
        /* @__PURE__ */ f.jsx("span", { className: "state-pill", children: b })
      ] }),
      /* @__PURE__ */ f.jsx("h3", { className: "tile-name", title: v, children: v }),
      r.size !== "s" && !w && /* @__PURE__ */ f.jsx("p", { className: "tile-value font-light tabular-nums", children: b }),
      !s && /* @__PURE__ */ f.jsx("p", { className: "entity-id", children: r.entity })
    ] }),
    r.size === "l" && !m && /* @__PURE__ */ f.jsxs("div", { className: "entity-extra", children: [
      /* @__PURE__ */ f.jsx("span", { children: r.entity }),
      /* @__PURE__ */ f.jsxs("span", { children: [
        "Changed ",
        new Date(s.last_changed).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
      ] })
    ] }),
    g && !m && u && r.size !== "s" && /* @__PURE__ */ f.jsx(r5, { id: r.entity, brightness: typeof x == "number" ? x * 100 / 255 : 100 }, String(x))
  ] }) : /* @__PURE__ */ f.jsx(Ml, { widget: r });
}), T1 = E.createContext({ value: [], change: () => {
}, multiple: !1 });
function o5({ value: i, onValueChange: r, multiple: s = !1, children: u, className: d, ...p }) {
  return /* @__PURE__ */ f.jsx(T1, { value: { value: i, change: r, multiple: s }, children: /* @__PURE__ */ f.jsx("div", { role: "group", "data-slot": "toggle-group", className: Jt("kit-toggle-group", d), ...p, children: u }) });
}
function s5({ value: i, children: r, ...s }) {
  const u = E.useContext(T1), d = u.value.includes(i);
  return /* @__PURE__ */ f.jsx("button", { ...s, type: "button", "data-slot": "toggle-group-item", "aria-pressed": d, onClick: () => u.change(u.multiple ? d ? u.value.filter((p) => p !== i) : [...u.value, i] : [i]), children: r });
}
const Vd = /* @__PURE__ */ new Map(), u5 = { heat: "amber", cool: "blue", dry: "green", fan_only: "green" }, c5 = { heat: qx, cool: Jx, dry: V2, fan_only: Bx, heat_cool: Ko, off: Vo };
function z1({ mode: i }) {
  const r = c5[i] ?? Ko;
  return /* @__PURE__ */ f.jsx(r, { "aria-hidden": !0, className: "size-4", strokeWidth: 1.6 });
}
function o0(i, r, s, u) {
  return Number(Math.max(r, Math.min(s, r + Math.round((i - r) / u) * u)).toFixed(3));
}
function f5(i, r, s, u) {
  const d = Math.atan2(i, -r) * 180 / Math.PI, p = Math.max(-135, Math.min(135, d));
  return s + (p + 135) / 270 * (u - s);
}
function d5({ value: i, min: r, max: s, step: u, disabled: d, onChange: p }) {
  const y = E.useRef(!1), v = 82, m = (B) => ({ x: 110 + v * Math.sin(B * Math.PI / 180), y: 110 - v * Math.cos(B * Math.PI / 180) }), b = m(-135), x = m(135), g = `M${b.x} ${b.y} A${v} ${v} 0 1 1 ${x.x} ${x.y}`, w = Math.max(0, Math.min(1, (i - r) / (s - r))), z = m(-135 + w * 270), k = (B) => {
    const j = B.currentTarget.getBoundingClientRect();
    p(o0(f5((B.clientX - j.left) / j.width * 220 - 110, (B.clientY - j.top) / j.height * 220 - 110, r, s), r, s, u));
  };
  return /* @__PURE__ */ f.jsxs("div", { className: "climate-dial", children: [
    /* @__PURE__ */ f.jsxs(
      "svg",
      {
        viewBox: "0 0 220 220",
        role: "slider",
        tabIndex: d ? -1 : 0,
        "aria-label": "Target temperature",
        "aria-valuemin": r,
        "aria-valuemax": s,
        "aria-valuenow": i,
        "aria-valuetext": `${i} degrees`,
        "aria-disabled": d,
        onPointerDown: (B) => {
          d || B.button !== 0 || (y.current = !0, B.currentTarget.setPointerCapture(B.pointerId), k(B));
        },
        onPointerMove: (B) => {
          y.current && k(B);
        },
        onPointerUp: (B) => {
          y.current = !1, B.currentTarget.hasPointerCapture(B.pointerId) && B.currentTarget.releasePointerCapture(B.pointerId);
        },
        onPointerCancel: () => {
          y.current = !1;
        },
        onLostPointerCapture: () => {
          y.current = !1;
        },
        onKeyDown: (B) => {
          d || ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft", "Home", "End"].includes(B.key) && (B.preventDefault(), p(B.key === "Home" ? r : B.key === "End" ? s : o0(i + (["ArrowUp", "ArrowRight"].includes(B.key) ? u : -u), r, s, u)));
        },
        children: [
          /* @__PURE__ */ f.jsx("path", { d: g, fill: "none", stroke: "var(--track)", strokeWidth: "13", strokeLinecap: "round" }),
          w > 0 && /* @__PURE__ */ f.jsx("path", { d: g, fill: "none", stroke: "var(--primary)", strokeWidth: "13", strokeLinecap: "round", pathLength: "1", strokeDasharray: `${w} 1` }),
          /* @__PURE__ */ f.jsx("circle", { cx: z.x, cy: z.y, r: "11", fill: "var(--foreground)", stroke: "var(--primary)", strokeWidth: "4" })
        ]
      }
    ),
    /* @__PURE__ */ f.jsxs("div", { className: "dial-label", "aria-hidden": !0, children: [
      /* @__PURE__ */ f.jsxs("span", { children: [
        bt(i),
        /* @__PURE__ */ f.jsx("small", { children: "°" })
      ] }),
      /* @__PURE__ */ f.jsx("p", { children: "Target temperature" })
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "dial-limits", children: [
      /* @__PURE__ */ f.jsxs("span", { children: [
        r,
        "°"
      ] }),
      /* @__PURE__ */ f.jsxs("span", { children: [
        s,
        "°"
      ] })
    ] })
  ] });
}
function C1(i) {
  const r = i?.attributes ?? {}, s = ei(r.temperature, 22), u = ei(r.min_temp, 16), d = ei(r.max_temp, 30), p = Math.max(0.1, ei(r.target_temp_step, 0.5)), [y, v] = E.useState(), m = y?.source === s ? y.value : s, b = E.useRef(void 0), x = E.useRef(0), g = Ze(i);
  return E.useEffect(() => () => {
    clearTimeout(b.current), x.current++;
  }, []), { value: m, min: u, max: d, step: p, disabled: g, change: (z) => {
    const k = o0(z, u, d, p), B = ++x.current;
    v({ source: s, value: k }), clearTimeout(b.current), b.current = setTimeout(() => {
      Nl("climate", "set_temperature", { temperature: k }, { entity_id: i?.entity_id }).catch(() => {
        x.current === B && v(void 0), Aa("Could not change the temperature. Try again.");
      });
    }, 500);
  } };
}
function p5({ control: i }) {
  const { value: r, min: s, max: u, step: d, disabled: p, change: y } = i;
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx(d5, { value: r, min: s, max: u, step: d, disabled: p, onChange: y }),
    /* @__PURE__ */ f.jsxs("div", { className: "temperature-buttons", children: [
      /* @__PURE__ */ f.jsx(Qe, { variant: "secondary", size: "icon", "aria-label": `Decrease temperature by ${d}`, disabled: p || r <= s, onClick: () => y(r - d), children: /* @__PURE__ */ f.jsx(ev, {}) }),
      /* @__PURE__ */ f.jsxs("span", { className: "text-sm text-muted-foreground", children: [
        d,
        "° steps"
      ] }),
      /* @__PURE__ */ f.jsx(Qe, { variant: "secondary", size: "icon", "aria-label": `Increase temperature by ${d}`, disabled: p || r >= u, onClick: () => y(r + d), children: /* @__PURE__ */ f.jsx(kr, {}) })
    ] })
  ] });
}
function s0({ id: i, temperature: r }) {
  const s = ea(i), u = Wo(i), d = u.find((b) => b.startsWith("sensor.") && b.endsWith("_ac_energy_current")), p = ea(d ?? ""), y = s?.attributes ?? {}, v = Ze(s), m = (b, x, g) => {
    Nl("climate", b, { [x]: g }, { entity_id: i }).catch(() => Aa("Could not update climate controls. Try again."));
  };
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs(jl, { children: [
      /* @__PURE__ */ f.jsx(Al, { children: Pn(s) }),
      /* @__PURE__ */ f.jsx(Ol, { children: v ? "Unavailable" : `Room ${bt(y.current_temperature)}° · ${Yn(s.state)}` })
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "climate-controls", children: [
      s && /* @__PURE__ */ f.jsx(p5, { control: r }),
      /* @__PURE__ */ f.jsxs("fieldset", { disabled: v, children: [
        /* @__PURE__ */ f.jsx("legend", { children: "Mode" }),
        /* @__PURE__ */ f.jsx(o5, { "aria-label": "HVAC mode", value: [s?.state ?? "off"], onValueChange: (b) => {
          b[0] && m("set_hvac_mode", "hvac_mode", b[0]);
        }, children: l0(y.hvac_modes).map((b) => /* @__PURE__ */ f.jsxs(s5, { value: b, children: [
          /* @__PURE__ */ f.jsx(z1, { mode: b }),
          Yn(b)
        ] }, b)) })
      ] }),
      ["fan", "swing", "swing_horizontal"].map((b) => {
        const x = l0(y[`${b}_modes`]);
        return x.length ? /* @__PURE__ */ f.jsxs("label", { className: "control-row", children: [
          /* @__PURE__ */ f.jsx("span", { children: b === "fan" ? "Fan speed" : b === "swing" ? "Vertical swing" : "Horizontal swing" }),
          /* @__PURE__ */ f.jsx(x0, { "aria-label": b === "fan" ? "Fan speed" : b === "swing" ? "Vertical swing" : "Horizontal swing", disabled: v, value: String(y[`${b}_mode`] ?? ""), onChange: (g) => m(`set_${b}_mode`, `${b}_mode`, g.target.value), children: x.map((g) => /* @__PURE__ */ f.jsx("option", { value: g, children: Yn(g) }, g)) })
        ] }, b) : null;
      }),
      u.filter((b) => b.startsWith("switch.")).map((b) => /* @__PURE__ */ f.jsx(l5, { id: b }, b)),
      d && /* @__PURE__ */ f.jsxs("p", { className: "live-power", children: [
        "Live power ",
        /* @__PURE__ */ f.jsx("span", { children: Ze(p) ? "Unavailable" : `${bt(p?.state)} W` })
      ] })
    ] })
  ] });
}
const h5 = E.memo(function({ widget: r }) {
  const s = ea(r.entity ?? ""), u = C1(s), d = Wo(r.entity ?? ""), p = Ur(r.size === "l" ? d.filter((I) => I.endsWith("_ac_energy_current")) : []), [y, v] = E.useState(!1), [m, b] = E.useState(), [x, g] = E.useState(!1);
  r.id;
  const w = Pn(s, r), z = m && m.source === s ? m.mode : s?.state ?? "off", k = Ze(s);
  E.useEffect(() => {
    s && !Ze(s) && s.state !== "off" && Vd.set(s.entity_id, s.state);
  }, [s]);
  const B = async () => {
    if (x || k) return;
    const I = l0(s?.attributes.hvac_modes), M = Vd.get(r.entity) ?? "cool", q = z === "off" ? I.includes(M) ? M : I.find((Z) => Z !== "off") ?? "cool" : "off";
    z !== "off" && Vd.set(r.entity, z), g(!0), b({ source: s, mode: q });
    try {
      await Nl("climate", "set_hvac_mode", { hvac_mode: q }, { entity_id: r.entity });
    } catch {
      b(void 0), Aa(`Could not update ${w}. Try again.`);
    } finally {
      g(!1);
    }
  };
  if (!s) return /* @__PURE__ */ f.jsx(Ml, { widget: r });
  const j = r.accent === "auto" ? u5[z] ?? "auto" : r.accent, C = z === "off" ? s.attributes.current_temperature : s.attributes.temperature ?? s.attributes.current_temperature, Y = C == null ? "—" : bt(C);
  return r.size === "s" ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx(Po, { widget: r, className: "climate-tile", accent: j, name: w, icon: /* @__PURE__ */ f.jsxs("span", { className: "tabular-nums", children: [
      k ? "—" : Y,
      "°"
    ] }), state: k ? "Unavailable" : z === "off" ? "Off" : `${Yn(z)} · ${Y}°`, on: !k && z !== "off", missing: k, onClick: () => v(!0) }),
    /* @__PURE__ */ f.jsx(Na, { open: y, onOpenChange: v, children: /* @__PURE__ */ f.jsx(ja, { side: "bottom", className: "settings-sheet", style: zl[j], children: y && /* @__PURE__ */ f.jsx(s0, { id: r.entity ?? "", temperature: u }) }) })
  ] }) : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs(Ra, { widget: r, detail: !0, accent: j, className: `climate-tile ${z === "off" ? "is-off" : "is-on"} ${k ? "is-unavailable" : ""}`, children: [
      /* @__PURE__ */ f.jsxs("button", { className: "tile-action", "aria-label": `Open ${w} climate controls`, onClick: () => v(!0), children: [
        /* @__PURE__ */ f.jsxs("div", { className: "tile-top", children: [
          /* @__PURE__ */ f.jsx("span", { className: "tile-icon", children: z === "off" ? /* @__PURE__ */ f.jsx(Ko, { "aria-hidden": !0, className: "size-4", strokeWidth: 1.6 }) : /* @__PURE__ */ f.jsx(z1, { mode: z }) }),
          /* @__PURE__ */ f.jsx("span", { className: "state-pill", children: k ? "Unavailable" : Yn(z) })
        ] }),
        /* @__PURE__ */ f.jsx("h3", { className: "tile-name", title: w, children: w }),
        /* @__PURE__ */ f.jsxs("div", { className: "tile-value font-light tabular-nums", children: [
          k ? "—" : bt(s?.attributes.current_temperature),
          /* @__PURE__ */ f.jsx("small", { children: "°C" })
        ] }),
        z !== "off" && !k && /* @__PURE__ */ f.jsxs("p", { className: "target-temperature", children: [
          "→ ",
          bt(s?.attributes.temperature),
          "° ",
          /* @__PURE__ */ f.jsx("span", { children: "target" })
        ] }),
        r.size === "l" && /* @__PURE__ */ f.jsxs("div", { className: "climate-secondary", children: [
          /* @__PURE__ */ f.jsxs("span", { children: [
            "Fan · ",
            Yn(String(s?.attributes.fan_mode ?? "Auto"))
          ] }),
          p.map((I) => /* @__PURE__ */ f.jsx("span", { children: Ze(I) ? "Unavailable" : `${bt(I?.state)} W` }, I?.entity_id))
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("button", { className: "climate-power", disabled: k || x, "aria-label": `${z === "off" ? "Turn on" : "Turn off"} ${w}`, "aria-pressed": z !== "off", onClick: () => {
        B();
      }, children: /* @__PURE__ */ f.jsx(Vo, { className: "size-5" }) })
    ] }),
    /* @__PURE__ */ f.jsx(Na, { open: y, onOpenChange: v, children: /* @__PURE__ */ f.jsx(ja, { side: "bottom", className: "settings-sheet", style: zl[j], children: y && /* @__PURE__ */ f.jsx(s0, { id: r.entity ?? "", temperature: u }) }) })
  ] });
});
function m5({ id: i, open: r, onOpenChange: s }) {
  const u = ea(i), d = C1(u);
  return /* @__PURE__ */ f.jsx(Na, { open: r, onOpenChange: s, children: /* @__PURE__ */ f.jsx(ja, { side: "bottom", className: "settings-sheet", children: r && /* @__PURE__ */ f.jsx(s0, { id: i, temperature: d }) }) });
}
function g5({
  items: i,
  highlightIndex: r,
  label: s,
  summary: u,
  className: d,
  ...p
}) {
  const y = i.reduce((m, b, x) => b.value > i[m].value ? x : m, 0), v = r ?? y;
  return /* @__PURE__ */ f.jsxs("div", { "data-slot": "score-bars", className: Jt("flex flex-col gap-4", d), ...p, children: [
    s || u ? /* @__PURE__ */ f.jsxs("div", { "data-slot": "score-bars-header", className: "flex items-baseline justify-between gap-3", children: [
      /* @__PURE__ */ f.jsx("span", { className: "text-xs tracking-[0.16em] text-muted-foreground uppercase", children: s }),
      u ? /* @__PURE__ */ f.jsx("span", { className: "text-sm text-muted-foreground", children: u }) : null
    ] }) : null,
    /* @__PURE__ */ f.jsx("ul", { className: "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3", children: i.map((m, b) => {
      const x = b === v, g = Math.min(100, Math.max(0, m.value));
      return /* @__PURE__ */ f.jsxs(
        "li",
        {
          "data-slot": "score-bars-row",
          "data-highlighted": x || void 0,
          className: "col-span-3 grid grid-cols-subgrid items-center",
          children: [
            /* @__PURE__ */ f.jsxs("span", { title: m.label, className: Jt("text-sm", x ? "text-foreground" : "text-foreground/80"), children: [
              m.label,
              x ? /* @__PURE__ */ f.jsx("span", { className: "sr-only", children: " (highlighted)" }) : null
            ] }),
            /* @__PURE__ */ f.jsx(
              "div",
              {
                role: "meter",
                "aria-label": m.label,
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": g,
                "aria-valuetext": m.valueLabel,
                className: "h-2 overflow-hidden rounded-full bg-track",
                children: /* @__PURE__ */ f.jsx(
                  "div",
                  {
                    className: Jt(
                      "h-full rounded-full",
                      x ? "bg-linear-to-r from-primary-deep to-primary" : "bg-linear-to-r from-chart-4/70 to-chart-3/70"
                    ),
                    style: { width: `${g}%` }
                  }
                )
              }
            ),
            /* @__PURE__ */ f.jsx(
              "span",
              {
                className: Jt(
                  "text-right text-sm tabular-nums",
                  x ? "font-semibold text-foreground" : "font-medium text-foreground/80"
                ),
                children: m.valueLabel ?? `${g}%`
              }
            )
          ]
        },
        m.label
      );
    }) })
  ] });
}
const v5 = E.memo(function({ widget: r }) {
  const s = ea(r.entity ?? "");
  r.id;
  const u = Ze(s), d = Pn(s, r);
  return s ? r.size === "s" ? /* @__PURE__ */ f.jsx(Po, { widget: r, icon: /* @__PURE__ */ f.jsx(ai, { name: s.attributes.icon ?? "sensor" }), name: d, state: u ? "Unavailable" : `${Number.isFinite(Number(s.state)) ? bt(s.state, 3) : s.state} ${s.attributes.unit_of_measurement ?? ""}`, missing: u }) : /* @__PURE__ */ f.jsxs(Ra, { widget: r, detail: !0, className: u ? "is-unavailable" : "", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "tile-top", children: [
      /* @__PURE__ */ f.jsx("span", { className: "tile-icon", children: /* @__PURE__ */ f.jsx(ai, { name: s?.attributes.icon ?? "sensor" }) }),
      /* @__PURE__ */ f.jsx("span", { className: "state-pill", children: u ? "Unavailable" : "Live" })
    ] }),
    /* @__PURE__ */ f.jsx("h3", { className: "tile-name", title: d, children: d }),
    /* @__PURE__ */ f.jsxs("div", { className: "tile-value font-light tabular-nums", children: [
      u ? "—" : Number.isFinite(Number(s?.state)) ? bt(s?.state, 3) : s?.state,
      /* @__PURE__ */ f.jsx("small", { children: s?.attributes.unit_of_measurement })
    ] }),
    r.options?.sparkline === !0 && !u && /* @__PURE__ */ f.jsx(_1, { id: r.entity }),
    r.size === "l" && s && /* @__PURE__ */ f.jsxs("p", { className: "text-xs text-muted-foreground mt-3", children: [
      "Updated ",
      new Date(s.last_updated).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    ] })
  ] }) : /* @__PURE__ */ f.jsx(Ml, { widget: r });
}), y5 = E.memo(function({ widget: r }) {
  const { entity: s, on: u, pending: d, canToggle: p, toggle: y } = es(r.entity ?? ""), v = [.../* @__PURE__ */ new Set([...r.entities ?? [], ...Wo(r.entity ?? "")])], m = v.find((Y) => Y.endsWith("_current_consumption") || Y.endsWith("_ac_energy_current")), b = v.find((Y) => Y.endsWith("_today_s_consumption")), x = v.find((Y) => Y.endsWith("_this_month_s_consumption")), g = v.find((Y) => Y.startsWith("binary_sensor.") && Y.endsWith("_overloaded")), [w, z, k, B] = Ur([m ?? "", r.size !== "s" ? b ?? "" : "", ...r.size === "l" ? [x ?? ""] : [""], g ?? ""]);
  r.id;
  const j = Pn(s, r);
  if (!s) return /* @__PURE__ */ f.jsx(Ml, { widget: r });
  const C = Ze(s);
  return r.size === "s" ? /* @__PURE__ */ f.jsx(Po, { widget: r, className: "power-tile", icon: /* @__PURE__ */ f.jsx(Or, { className: "size-5" }), name: j, state: C ? "Unavailable" : B?.state === "on" ? "Overloaded" : u ? Ze(w) ? "Unavailable" : `${bt(w?.state)} W` : "Off", on: u, missing: C, pending: d, disabled: !p || d, onClick: () => {
    y();
  } }) : /* @__PURE__ */ f.jsx(Ra, { widget: r, detail: !0, className: `power-tile ${u ? "is-on" : ""} ${C ? "is-unavailable" : ""}`, children: /* @__PURE__ */ f.jsxs("button", { className: "tile-action", disabled: !p || d, "aria-pressed": u, "aria-label": `${j}: ${u ? "on" : "off"}`, "aria-busy": d, onClick: () => {
    y();
  }, children: [
    /* @__PURE__ */ f.jsxs("div", { className: "tile-top", children: [
      /* @__PURE__ */ f.jsx("span", { className: "tile-icon", children: /* @__PURE__ */ f.jsx(Or, { className: "size-5" }) }),
      /* @__PURE__ */ f.jsx("span", { className: "state-pill", children: C ? "Unavailable" : d ? "Updating…" : u ? "On" : "Off" })
    ] }),
    /* @__PURE__ */ f.jsx("h3", { className: "tile-name", title: j, children: j }),
    /* @__PURE__ */ f.jsxs("div", { className: "tile-value font-light tabular-nums", children: [
      C || Ze(w) ? "—" : bt(w?.state),
      /* @__PURE__ */ f.jsx("small", { children: "W" })
    ] }),
    Ze(w) && !C && /* @__PURE__ */ f.jsx("p", { className: "text-xs text-muted-foreground", children: "Unavailable" }),
    /* @__PURE__ */ f.jsxs("p", { className: "secondary-value", children: [
      Ze(z) ? "Unavailable" : bt(z?.state, 3),
      " ",
      /* @__PURE__ */ f.jsx("small", { children: "kWh today" })
    ] }),
    m && /* @__PURE__ */ f.jsx(_1, { id: m }),
    r.size === "l" && /* @__PURE__ */ f.jsxs("p", { className: "secondary-value", children: [
      Ze(k) ? "Unavailable" : bt(k?.state, 3),
      " ",
      /* @__PURE__ */ f.jsx("small", { children: "kWh this month" })
    ] }),
    B?.state === "on" && /* @__PURE__ */ f.jsxs("p", { className: "overload-warning", children: [
      /* @__PURE__ */ f.jsx(Fx, { className: "size-4" }),
      "Overloaded"
    ] })
  ] }) });
}), b5 = E.memo(function({ widget: r }) {
  const s = Ur(r.entities ?? []);
  r.id;
  const u = s.filter((g) => g?.entity_id.endsWith("_today_s_consumption")), d = s.filter((g) => g?.entity_id.endsWith("_this_month_s_consumption")), p = (g) => g.filter((w) => !Ze(w)).reduce((w, z) => w + ei(z?.state), 0), y = !s.length || s.every(Ze), v = s.some(Ze), m = r.size === "l" ? s : u, b = Math.max(...m.map((g) => ei(g?.state)), 1e-3), x = (g, w) => {
    const z = Wo(g), k = z.find((B) => B.startsWith("light.")) ?? z.find((B) => B.startsWith("switch."));
    return ht.getEntity(k ?? "")?.attributes.friendly_name ?? w.replace(/ (Today|This Month).*$/i, "");
  };
  return /* @__PURE__ */ f.jsxs(Ra, { widget: r, className: `energy-tile ${y ? "is-unavailable" : ""}`, children: [
    /* @__PURE__ */ f.jsxs("div", { className: "tile-top", children: [
      /* @__PURE__ */ f.jsx("h3", { className: "truncate text-sm text-muted-foreground", children: r.title ?? "Energy overview" }),
      /* @__PURE__ */ f.jsx(Or, { className: "size-5 text-primary shrink-0" })
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "energy-totals", children: [
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsxs("p", { className: "tile-value font-light tabular-nums", children: [
          y ? "—" : bt(p(u), 3),
          /* @__PURE__ */ f.jsx("small", { children: "kWh" })
        ] }),
        /* @__PURE__ */ f.jsx("span", { children: "Today" })
      ] }),
      r.size !== "s" && /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsxs("p", { className: "tile-value font-light tabular-nums", children: [
          y ? "—" : bt(p(d), 3),
          /* @__PURE__ */ f.jsx("small", { children: "kWh" })
        ] }),
        /* @__PURE__ */ f.jsx("span", { children: "This month" })
      ] })
    ] }),
    v || y ? /* @__PURE__ */ f.jsx("p", { className: "text-xs text-muted-foreground", children: y ? "Unavailable" : "Some readings unavailable · partial totals" }) : null,
    r.size !== "s" && /* @__PURE__ */ f.jsx(g5, { className: "mt-6 energy-bars", items: m.filter((g) => !Ze(g)).map((g) => ({ label: x(g.entity_id, g.attributes.friendly_name ?? g.entity_id) + (r.size === "l" ? g?.entity_id.endsWith("_today_s_consumption") ? " · today" : " · month" : ""), value: ei(g?.state) / b * 100, valueLabel: `${bt(g?.state, 3)} kWh` })) })
  ] });
});
function u0({ condition: i }) {
  const s = { sunny: Kd, "clear-night": Zx, partlycloudy: Dg, cloudy: Hx, rainy: kg, pouring: kg, lightning: Rg, "lightning-rainy": Rg, snowy: _d, "snowy-rainy": _d, windy: ku, "windy-variant": ku, fog: Ux, hail: _d }[i] ?? Dg;
  return /* @__PURE__ */ f.jsx(s, { "aria-hidden": !0, className: "weather-icon", strokeWidth: 1.5 });
}
const x5 = E.memo(function({ widget: r }) {
  const s = r.entity ?? "", u = ea(s), [d, p] = E.useState(), y = r.size === "l";
  r.id, E.useEffect(() => {
    if (!y || !s) return;
    let b = !0, x;
    return aw((g) => {
      b && p({ id: s, days: g.forecast.slice(0, 5) });
    }, { type: "weather/subscribe_forecast", entity_id: s, forecast_type: "daily" }).then((g) => {
      b ? x = g : g();
    }).catch(() => {
      b && p({ id: s, days: [], error: "Forecast is unavailable" });
    }), () => {
      b = !1, x?.();
    };
  }, [y, s]);
  const v = u?.attributes ?? {}, m = Ze(u);
  return u ? /* @__PURE__ */ f.jsxs(Ra, { widget: r, className: `weather-tile ${m ? "is-unavailable" : ""}`, children: [
    /* @__PURE__ */ f.jsxs("div", { className: "tile-top", children: [
      /* @__PURE__ */ f.jsx(u0, { condition: u?.state ?? "" }),
      /* @__PURE__ */ f.jsx("span", { className: "state-pill", children: m ? "Unavailable" : Yn(u.state) })
    ] }),
    /* @__PURE__ */ f.jsx("h3", { className: "tile-name truncate", children: Pn(u, r) }),
    /* @__PURE__ */ f.jsxs("p", { className: "tile-value font-light tabular-nums", children: [
      m ? "—" : bt(v.temperature),
      /* @__PURE__ */ f.jsx("small", { children: String(v.temperature_unit ?? "°C") })
    ] }),
    r.size !== "s" && /* @__PURE__ */ f.jsxs("div", { className: "weather-details", children: [
      /* @__PURE__ */ f.jsxs("span", { children: [
        /* @__PURE__ */ f.jsx(V2, { className: "size-4" }),
        m ? "—" : bt(v.humidity),
        "%"
      ] }),
      /* @__PURE__ */ f.jsxs("span", { children: [
        /* @__PURE__ */ f.jsx(ku, { className: "size-4" }),
        m ? "—" : bt(v.wind_speed),
        " ",
        String(v.wind_speed_unit ?? "km/h")
      ] })
    ] }),
    y && /* @__PURE__ */ f.jsx("div", { className: "forecast", children: d?.id === s && d.days.length ? d.days.map((b) => /* @__PURE__ */ f.jsxs("div", { children: [
      /* @__PURE__ */ f.jsx("span", { children: new Date(b.datetime).toLocaleDateString([], { weekday: "short" }) }),
      /* @__PURE__ */ f.jsx(u0, { condition: b.condition }),
      /* @__PURE__ */ f.jsxs("span", { className: "tabular-nums", children: [
        bt(b.temperature),
        "° ",
        /* @__PURE__ */ f.jsx("small", { children: b.templow !== void 0 && `${bt(b.templow)}°` })
      ] })
    ] }, b.datetime)) : /* @__PURE__ */ f.jsx("p", { className: "text-xs text-muted-foreground", children: d?.id === s ? d.error ?? "Loading forecast…" : "Loading forecast…" }) })
  ] }) : /* @__PURE__ */ f.jsx(Ml, { widget: r });
});
function w5({ name: i, role: r, initials: s, src: u, className: d, ...p }) {
  return /* @__PURE__ */ f.jsxs("div", { ...p, "data-slot": "user-chip", className: Jt("kit-user-chip", d), children: [
    /* @__PURE__ */ f.jsx("span", { className: "user-avatar", children: u ? /* @__PURE__ */ f.jsx("img", { src: u, alt: "" }) : s ?? i.split(/\s+/).map((y) => y[0]).join("").slice(0, 2).toUpperCase() }),
    /* @__PURE__ */ f.jsxs("span", { className: "min-w-0", children: [
      /* @__PURE__ */ f.jsx("span", { className: "block truncate text-sm font-medium", children: i }),
      r && /* @__PURE__ */ f.jsx("span", { className: "block truncate text-xs text-muted-foreground", children: r })
    ] })
  ] });
}
const w2 = E.memo(function({ widget: r }) {
  const s = ea(r.entity ?? ""), [u, d] = E.useState("idle"), p = E.useRef(!0), y = E.useRef(void 0), v = E.useRef(!1);
  E.useEffect(() => (p.current = !0, () => {
    p.current = !1, clearTimeout(y.current);
  }), []), r.id;
  const m = Pn(s, r), b = async () => {
    if (!(v.current || Ze(s))) {
      v.current = !0, d("running");
      try {
        await Nl(r.entity.split(".")[0], "turn_on", {}, { entity_id: r.entity }), p.current && (d("done"), y.current = setTimeout(() => {
          d("idle"), v.current = !1;
        }, 1500));
      } catch {
        p.current && d("idle"), v.current = !1, Aa(`Could not run ${m}. Try again.`);
      }
    }
  }, x = u === "running" ? Qx : u === "done" ? A2 : lv;
  return s ? r.size === "s" ? /* @__PURE__ */ f.jsx(Po, { widget: r, className: "action-tile", icon: /* @__PURE__ */ f.jsx(x, { className: "size-5" }), name: m, state: u === "idle" ? "Tap to run" : u === "running" ? "Running…" : "Done", missing: Ze(s), pending: u === "running", disabled: Ze(s) || u !== "idle", onClick: () => {
    b();
  } }) : /* @__PURE__ */ f.jsxs(Ra, { widget: r, detail: !0, className: `action-tile ${Ze(s) ? "is-unavailable" : ""}`, children: [
    /* @__PURE__ */ f.jsxs("button", { className: "action-pill", disabled: Ze(s) || u !== "idle", "aria-busy": u === "running", onClick: () => {
      b();
    }, children: [
      /* @__PURE__ */ f.jsx("span", { className: "action-icon", children: /* @__PURE__ */ f.jsx(x, { className: `size-5 ${u === "running" ? "spinner" : ""}` }) }),
      /* @__PURE__ */ f.jsxs("span", { className: "min-w-0", children: [
        /* @__PURE__ */ f.jsx("span", { className: "block truncate", title: m, children: m }),
        /* @__PURE__ */ f.jsx("small", { className: "block text-muted-foreground", role: u === "idle" ? void 0 : "status", children: Ze(s) ? "Unavailable" : u === "idle" ? "Tap to run" : u === "running" ? "Running…" : "Done" })
      ] })
    ] }),
    r.size === "l" && /* @__PURE__ */ f.jsxs("p", { className: "text-xs text-muted-foreground mt-3", children: [
      Yn(r.type),
      " · ",
      r.entity
    ] })
  ] }) : /* @__PURE__ */ f.jsx(Ml, { widget: r });
}), S5 = E.memo(function({ id: r }) {
  const s = ea(r);
  return /* @__PURE__ */ f.jsx(w5, { name: s?.attributes.friendly_name ?? r, src: typeof s?.attributes.entity_picture == "string" ? s.attributes.entity_picture : void 0, role: Ze(s) ? "Unavailable" : s?.state === "home" ? "Home" : s?.state === "not_home" ? "Away" : Yn(s.state), className: s?.state === "home" ? "is-home" : "" });
}), _5 = E.memo(function({ widget: r }) {
  r.id;
  const s = [.../* @__PURE__ */ new Set([...r.entity ? [r.entity] : [], ...r.entities ?? []])];
  return /* @__PURE__ */ f.jsxs(Ra, { widget: r, className: "presence-tile", children: [
    r.size !== "s" && /* @__PURE__ */ f.jsx("h3", { className: "text-sm text-muted-foreground mb-4", children: r.title ?? "At home" }),
    /* @__PURE__ */ f.jsx("div", { className: "presence-list", children: s.map((u) => /* @__PURE__ */ f.jsx(S5, { id: u }, u)) }),
    !s.length && /* @__PURE__ */ f.jsx("p", { className: "text-muted-foreground", children: "Unavailable" }),
    r.size === "l" && /* @__PURE__ */ f.jsx("p", { className: "text-xs text-muted-foreground mt-4", children: "Home and away status, updated live." })
  ] });
});
function Gd(i, r = !1) {
  if (!i || ["unknown", "unavailable"].includes(i)) return "Unavailable";
  const s = new Date(i.replace(" ", "T"));
  if (!Number.isFinite(s.getTime())) return "Unavailable";
  const u = s.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return r ? `${u} ${i.slice(11, 16)}` : u;
}
function E5({ ids: i, onClose: r }) {
  const s = Ur(i), [u, d] = E.useState(!1), p = async (y) => {
    y.preventDefault();
    const v = new FormData(y.currentTarget);
    d(!0);
    try {
      await Promise.all(i.map((m, b) => {
        const x = String(v.get(m)), g = b === 2 || s[b]?.attributes.has_time ? { datetime: `${x.replace("T", " ")}${x.length === 10 ? " 00:00:00" : ":00"}` } : { date: x };
        return Nl("input_datetime", "set_datetime", g, { entity_id: m });
      })), r();
    } catch {
      Aa("Could not save all holiday dates. Check the dates and try again.");
    } finally {
      d(!1);
    }
  };
  return /* @__PURE__ */ f.jsxs("form", { className: "settings-body", onSubmit: (y) => {
    p(y);
  }, children: [
    i.map((y, v) => /* @__PURE__ */ f.jsxs("label", { className: "input-label", children: [
      /* @__PURE__ */ f.jsx("span", { children: ["Start date", "End date", "Back home"][v] ?? y }),
      /* @__PURE__ */ f.jsx("input", { name: y, type: v === 2 ? "datetime-local" : "date", required: !0, disabled: u || Ze(s[v]), defaultValue: s[v]?.state.slice(0, v === 2 ? 16 : 10).replace(" ", "T") }),
      /* @__PURE__ */ f.jsx("small", { className: "text-muted-foreground", children: Ze(s[v]) ? "Unavailable" : "" })
    ] }, y)),
    /* @__PURE__ */ f.jsx(Qe, { type: "submit", disabled: u || s.some(Ze), children: u ? "Saving…" : "Save dates" })
  ] });
}
const T5 = E.memo(function({ widget: r }) {
  const { entity: s, on: u, pending: d, canToggle: p, toggle: y } = es(r.entity ?? ""), v = r.entities ?? ["input_datetime.holiday_start", "input_datetime.holiday_end", "input_datetime.holiday_return"], m = Ur(v), [b, x] = E.useState(!1);
  r.id;
  const g = Pn(s, r);
  return s ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs(Ra, { widget: r, className: `holiday-tile ${u ? "is-on" : ""} ${Ze(s) ? "is-unavailable" : ""}`, children: [
      /* @__PURE__ */ f.jsxs("button", { className: "tile-action", disabled: !p || d, "aria-pressed": u, "aria-label": `${g}: ${u ? "on" : "off"}`, onClick: () => {
        y();
      }, children: [
        /* @__PURE__ */ f.jsxs("div", { className: "tile-top", children: [
          /* @__PURE__ */ f.jsx("span", { className: "tile-icon", children: /* @__PURE__ */ f.jsx(N2, { className: "size-5" }) }),
          /* @__PURE__ */ f.jsx("span", { className: "state-pill", children: Ze(s) ? "Unavailable" : d ? "Updating…" : u ? "On holiday" : "At home" })
        ] }),
        /* @__PURE__ */ f.jsx("h3", { className: "tile-name truncate", children: g }),
        r.size !== "s" && /* @__PURE__ */ f.jsxs("p", { className: "holiday-range", children: [
          Gd(m[0]?.state),
          " → ",
          Gd(m[1]?.state),
          /* @__PURE__ */ f.jsxs("span", { children: [
            " · back ",
            Gd(m[2]?.state, !0)
          ] })
        ] }),
        r.size === "l" && /* @__PURE__ */ f.jsx("p", { className: "text-sm text-muted-foreground mt-3", children: u ? "Your holiday automations are active." : "Enable when you leave home." })
      ] }),
      /* @__PURE__ */ f.jsx(Qe, { className: "holiday-edit", variant: "secondary", size: "icon", "aria-label": "Edit holiday dates", onClick: () => x(!0), children: /* @__PURE__ */ f.jsx(av, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ f.jsx(Na, { open: b, onOpenChange: x, children: /* @__PURE__ */ f.jsxs(ja, { side: "bottom", className: "settings-sheet", style: zl[r.accent], children: [
      /* @__PURE__ */ f.jsxs(jl, { children: [
        /* @__PURE__ */ f.jsx(Al, { children: "Holiday dates" }),
        /* @__PURE__ */ f.jsx(Ol, { children: "Plan your time away and when you’ll be back." })
      ] }),
      b && /* @__PURE__ */ f.jsx(E5, { ids: v, onClose: () => x(!1) })
    ] }) })
  ] }) : /* @__PURE__ */ f.jsx(Ml, { widget: r });
}), z5 = {
  climate: h5,
  light: Lo,
  switch: Lo,
  toggle: Lo,
  automation: Lo,
  power: y5,
  "energy-summary": b5,
  weather: x5,
  sensor: v5,
  script: w2,
  scene: w2,
  holiday: T5,
  presence: _5
};
function N1(i) {
  return z5[i] ?? Lo;
}
const Zo = () => crypto.randomUUID();
function j1(i) {
  const r = i.split(".")[0];
  return i === "input_boolean.holiday_mode" ? "holiday" : r === "input_boolean" ? "toggle" : ["person", "device_tracker"].includes(r) ? "presence" : p0.includes(r) ? r : "sensor";
}
function A1({ registries: i, selected: r, onSelect: s }) {
  const [u, d] = E.useState(""), p = E.useMemo(() => {
    const y = ht.getHass().states, v = new Map(i.entities.map((g) => [g.entity_id, g])), m = new Map(i.devices.map((g) => [g.id, g])), b = /* @__PURE__ */ new Map(), x = u.trim().toLowerCase();
    for (const g of Object.values(y)) {
      const w = g.attributes.friendly_name ?? g.entity_id;
      if (!`${w} ${g.entity_id}`.toLowerCase().includes(x)) continue;
      const z = v.get(g.entity_id), k = z?.area_id ?? m.get(z?.device_id ?? "")?.area_id, B = i.areas.find((C) => C.area_id === k)?.name ?? "Other entities", j = b.get(B) ?? [];
      j.push({ id: g.entity_id, name: w }), b.set(B, j);
    }
    return [...b].sort(([g], [w]) => g.localeCompare(w)).map(([g, w]) => [g, w.sort((z, k) => z.name.localeCompare(k.name))]);
  }, [i, u]);
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs("label", { className: "search-field", children: [
      /* @__PURE__ */ f.jsx(Kx, { className: "size-5" }),
      /* @__PURE__ */ f.jsx("input", { autoFocus: !0, "aria-label": "Search entities", placeholder: "Search name or entity ID", value: u, onChange: (y) => d(y.target.value) })
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "entity-search-results", children: [
      p.map(([y, v]) => /* @__PURE__ */ f.jsxs("section", { children: [
        /* @__PURE__ */ f.jsx("h3", { children: y }),
        v.map((m) => /* @__PURE__ */ f.jsxs("button", { "aria-pressed": m.id === r, onClick: () => {
          s(m.id);
        }, children: [
          /* @__PURE__ */ f.jsx(ai, { name: j1(m.id) }),
          /* @__PURE__ */ f.jsxs("span", { children: [
            /* @__PURE__ */ f.jsx("strong", { children: m.name }),
            /* @__PURE__ */ f.jsx("small", { children: m.id })
          ] })
        ] }, m.id))
      ] }, y)),
      !p.length && /* @__PURE__ */ f.jsx("p", { className: "text-muted-foreground", children: "No matching entities." })
    ] })
  ] });
}
function C5({ view: i, section: r, registries: s, dispatch: u }) {
  const [d, p] = E.useState(!1), [y, v] = E.useState(""), [m, b] = E.useState("sensor"), [x, g] = E.useState(!1), w = () => {
    const z = m === "holiday" ? ["input_datetime.holiday_start", "input_datetime.holiday_end", "input_datetime.holiday_return"].filter((k) => k in ht.getHass().states) : m === "energy-summary" ? Object.keys(ht.getHass().states).filter((k) => /_(today_s_consumption|this_month_s_consumption)$/.test(k)) : void 0;
    u({ type: "widget/add", view: i, section: r, widget: { id: Zo(), type: m, entity: y, entities: z, options: m === "sensor" ? { sparkline: x } : void 0, size: ["holiday", "energy-summary", "weather"].includes(m) || x ? "m" : "s", accent: "auto" } }), p(!1);
  };
  return /* @__PURE__ */ f.jsxs(Na, { open: d, onOpenChange: (z) => {
    p(z), z && (v(""), g(!1));
  }, children: [
    /* @__PURE__ */ f.jsxs(Qe, { variant: "secondary", onClick: () => p(!0), children: [
      /* @__PURE__ */ f.jsx(kr, { className: "size-4" }),
      "Add widget"
    ] }),
    /* @__PURE__ */ f.jsxs(ja, { side: "bottom", className: "settings-sheet add-widget-sheet", children: [
      /* @__PURE__ */ f.jsxs(jl, { children: [
        /* @__PURE__ */ f.jsx(Al, { children: "Add a widget" }),
        /* @__PURE__ */ f.jsx(Ol, { children: "Choose an entity from your home, then its widget style." })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "settings-body", children: [
        /* @__PURE__ */ f.jsx(A1, { registries: s, selected: y, onSelect: (z) => {
          v(z), b(j1(z));
        } }),
        /* @__PURE__ */ f.jsxs("label", { className: "control-row", children: [
          /* @__PURE__ */ f.jsx("span", { children: "Widget type" }),
          /* @__PURE__ */ f.jsx(x0, { "aria-label": "Widget type", value: m, onChange: (z) => b(z.target.value), children: p0.map((z) => /* @__PURE__ */ f.jsx("option", { value: z, children: z.replaceAll("-", " ") }, z)) })
        ] }),
        m === "sensor" && /* @__PURE__ */ f.jsxs("label", { className: "control-row", children: [
          /* @__PURE__ */ f.jsx("span", { children: "Show 24-hour trend" }),
          /* @__PURE__ */ f.jsx("input", { type: "checkbox", "aria-label": "Show 24-hour trend", checked: x, onChange: (z) => g(z.target.checked) })
        ] }),
        /* @__PURE__ */ f.jsx(Qe, { disabled: !y, onClick: w, children: "Add widget" })
      ] })
    ] })
  ] });
}
function N5({ widget: i, index: r, length: s, view: u, section: d, dispatch: p, onDrag: y }) {
  const v = { view: u, section: d, id: i.id };
  return /* @__PURE__ */ f.jsxs("div", { className: "widget-toolbar", "aria-label": `Edit ${i.title ?? i.entity ?? i.type}`, children: [
    /* @__PURE__ */ f.jsxs("div", { className: "toolbar-row", children: [
      /* @__PURE__ */ f.jsx(Qe, { variant: "ghost", size: "icon", className: "drag-handle", "aria-label": "Drag to reorder widget", onPointerDown: y, children: /* @__PURE__ */ f.jsx(Yx, { className: "size-4" }) }),
      /* @__PURE__ */ f.jsx("div", { className: "size-controls", children: ["s", "m", "l"].map((m) => /* @__PURE__ */ f.jsx("button", { "aria-label": `Size ${m.toUpperCase()}`, "aria-pressed": i.size === m, onClick: () => p({ type: "widget/update", ...v, patch: { size: m } }), children: m.toUpperCase() }, m)) })
    ] }),
    /* @__PURE__ */ f.jsx("div", { className: "accent-controls", "aria-label": "Widget accent", children: ["auto", "blue", "green", "yellow", "amber", "red"].map((m) => /* @__PURE__ */ f.jsx("button", { "aria-label": `Accent ${m}`, title: m, "aria-pressed": i.accent === m, style: zl[m], onClick: () => p({ type: "widget/update", ...v, patch: { accent: m } }), children: /* @__PURE__ */ f.jsx("span", { className: m === "auto" ? "accent-auto" : "" }) }, m)) }),
    /* @__PURE__ */ f.jsxs("div", { className: "toolbar-row", children: [
      /* @__PURE__ */ f.jsx(Qe, { variant: "ghost", size: "icon", "aria-label": "Move widget up", disabled: r === 0, onClick: () => p({ type: "widget/move", ...v, to: r - 1 }), children: /* @__PURE__ */ f.jsx(f0, { className: "size-4" }) }),
      /* @__PURE__ */ f.jsx(Qe, { variant: "ghost", size: "icon", "aria-label": "Move widget down", disabled: r === s - 1, onClick: () => p({ type: "widget/move", ...v, to: r + 1 }), children: /* @__PURE__ */ f.jsx(c0, { className: "size-4" }) }),
      /* @__PURE__ */ f.jsx(Qe, { variant: "ghost", size: "icon", "aria-label": "Remove widget", onClick: () => p({ type: "widget/remove", ...v }), children: /* @__PURE__ */ f.jsx(Gu, { className: "size-4" }) })
    ] })
  ] });
}
function j5({ section: i, view: r, editing: s, registries: u, dispatch: d, navigate: p, index: y = 0, length: v = 1 }) {
  const m = E.useRef(null), b = E.useRef(void 0), [x, g] = E.useState(), w = (j, C, Y) => {
    if (j.button !== 0) return;
    j.preventDefault();
    const I = [...m.current.children].map((M) => {
      const q = M.getBoundingClientRect();
      return { x: q.x + q.width / 2, y: q.y + q.height / 2 };
    });
    b.current = { id: C.id, x: j.clientX, y: j.clientY, cx: I[Y].x, cy: I[Y].y, rects: I, to: Y, index: Y }, j.currentTarget.setPointerCapture(j.pointerId);
  }, z = (j) => {
    const C = b.current;
    b.current = void 0, g(void 0), j && C && C.to !== C.index && d({ type: "widget/move", view: r, section: i.id, id: C.id, to: C.to });
  }, k = /* @__PURE__ */ f.jsx(
    "div",
    {
      ref: m,
      className: `widget-grid ${i.widgets.every((j) => j.type === "automation") && i.widgets.length ? "automation-list" : ""}`,
      onPointerMove: (j) => {
        const C = b.current;
        if (!C) return;
        const Y = j.clientX - C.x, I = j.clientY - C.y, M = C.rects.map((q) => Math.hypot(C.cx + Y - q.x, C.cy + I - q.y));
        C.to = M.indexOf(Math.min(...M)), g({ id: C.id, x: Y, y: I, to: C.to });
      },
      onPointerUp: () => z(!0),
      onPointerCancel: () => z(!1),
      onLostPointerCapture: () => {
        b.current && z(!1);
      },
      children: i.widgets.map((j, C) => {
        const Y = N1(j.type);
        return /* @__PURE__ */ f.jsxs("div", { className: `widget-slot size-${j.size} type-${j.type} ${x?.id === j.id ? "is-dragging" : ""} ${x?.to === C && x.id !== j.id ? "drop-target" : ""}`, style: x?.id === j.id ? { transform: `translate(${x.x}px, ${x.y}px)` } : void 0, children: [
          s && /* @__PURE__ */ f.jsx(N5, { widget: j, index: C, length: i.widgets.length, view: r, section: i.id, dispatch: d, onDrag: (I) => w(I, j, C) }),
          /* @__PURE__ */ f.jsx("div", { className: "widget-content", inert: s, children: /* @__PURE__ */ f.jsx(Y, { widget: j }) })
        ] }, j.id);
      })
    }
  ), B = s ? /* @__PURE__ */ f.jsxs("div", { className: "section-editor", children: [
    /* @__PURE__ */ f.jsx("input", { "aria-label": "Section name", defaultValue: i.title, onBlur: (j) => d({ type: "section/rename", view: r, id: i.id, title: j.target.value }), onKeyDown: (j) => {
      j.key === "Enter" && j.currentTarget.blur();
    } }, i.title),
    /* @__PURE__ */ f.jsx(Qe, { variant: "ghost", size: "icon", "aria-label": "Move section up", disabled: y === 0, onClick: () => d({ type: "section/move", view: r, id: i.id, to: y - 1 }), children: /* @__PURE__ */ f.jsx(f0, { className: "size-4" }) }),
    /* @__PURE__ */ f.jsx(Qe, { variant: "ghost", size: "icon", "aria-label": "Move section down", disabled: y === v - 1, onClick: () => d({ type: "section/move", view: r, id: i.id, to: y + 1 }), children: /* @__PURE__ */ f.jsx(c0, { className: "size-4" }) }),
    /* @__PURE__ */ f.jsx(C5, { view: r, section: i.id, registries: u, dispatch: d }),
    /* @__PURE__ */ f.jsx(Qe, { variant: "ghost", size: "icon", "aria-label": `Delete section ${i.title}`, onClick: () => d({ type: "section/remove", view: r, id: i.id }), children: /* @__PURE__ */ f.jsx(Gu, { className: "size-4" }) })
  ] }) : /* @__PURE__ */ f.jsx("h2", { children: i.areaId && p ? /* @__PURE__ */ f.jsxs("button", { className: "room-heading", onClick: () => p(i.areaId), children: [
    i.title,
    /* @__PURE__ */ f.jsx("span", { "aria-hidden": !0, children: "›" })
  ] }) : i.title });
  return i.id === "automations" && !s ? /* @__PURE__ */ f.jsxs("details", { className: "dashboard-section", children: [
    /* @__PURE__ */ f.jsxs("summary", { children: [
      /* @__PURE__ */ f.jsx("h2", { children: i.title }),
      /* @__PURE__ */ f.jsxs("span", { className: "text-muted-foreground", children: [
        i.widgets.length,
        " automations"
      ] })
    ] }),
    k
  ] }) : /* @__PURE__ */ f.jsxs("section", { className: "dashboard-section", children: [
    B,
    k
  ] });
}
function A5({ view: i, views: r, dispatch: s, select: u, registries: d }) {
  const [p, y] = E.useState(""), v = r.findIndex((m) => m.id === i.id);
  return /* @__PURE__ */ f.jsxs("div", { className: "view-editor", children: [
    /* @__PURE__ */ f.jsxs("label", { className: "input-label", children: [
      /* @__PURE__ */ f.jsx("span", { children: "View name" }),
      /* @__PURE__ */ f.jsx("input", { "aria-label": "View name", defaultValue: i.title, onBlur: (m) => s({ type: "view/rename", id: i.id, title: m.target.value }), onKeyDown: (m) => {
        m.key === "Enter" && m.currentTarget.blur();
      } }, `${i.id}:${i.title}`)
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "editor-actions", children: [
      /* @__PURE__ */ f.jsx(Qe, { variant: "secondary", size: "icon", "aria-label": "Move view up", disabled: v === 0, onClick: () => s({ type: "view/move", id: i.id, to: v - 1 }), children: /* @__PURE__ */ f.jsx(f0, { className: "size-4" }) }),
      /* @__PURE__ */ f.jsx(Qe, { variant: "secondary", size: "icon", "aria-label": "Move view down", disabled: v === r.length - 1, onClick: () => s({ type: "view/move", id: i.id, to: v + 1 }), children: /* @__PURE__ */ f.jsx(c0, { className: "size-4" }) }),
      /* @__PURE__ */ f.jsx(Qe, { variant: "secondary", size: "icon", "aria-label": "Delete view", disabled: r.length === 1, onClick: () => s({ type: "view/remove", id: i.id }), children: /* @__PURE__ */ f.jsx(Gu, { className: "size-4" }) }),
      /* @__PURE__ */ f.jsxs(Qe, { variant: "secondary", onClick: () => {
        const m = Zo();
        s({ type: "view/add", view: { id: m, title: "New view", icon: "mdi:home", sections: [] } }), u(m);
      }, children: [
        /* @__PURE__ */ f.jsx(kr, { className: "size-4" }),
        "Add view"
      ] }),
      /* @__PURE__ */ f.jsxs(Qe, { variant: "secondary", onClick: () => s({ type: "section/add", view: i.id, section: { id: Zo(), title: "New section", widgets: [] } }), children: [
        /* @__PURE__ */ f.jsx(kr, { className: "size-4" }),
        "Add section"
      ] })
    ] }),
    d && i.kind !== "map" && /* @__PURE__ */ f.jsxs("div", { className: "editor-actions", children: [
      /* @__PURE__ */ f.jsxs(x0, { "aria-label": "Room section area", value: p, onChange: (m) => y(m.target.value), children: [
        /* @__PURE__ */ f.jsx("option", { value: "", children: "Choose a room" }),
        d.areas.map((m) => /* @__PURE__ */ f.jsx("option", { value: m.area_id, children: m.name }, m.area_id))
      ] }),
      /* @__PURE__ */ f.jsx(Qe, { variant: "secondary", disabled: !p, onClick: () => s({ type: "section/add", view: i.id, section: $d(p, ht.getHass().states, d, Zo()) }), children: "Add room section" })
    ] })
  ] });
}
const O5 = E.memo(function() {
  const [r, s] = E.useState(() => /* @__PURE__ */ new Date());
  return E.useEffect(() => {
    const u = setInterval(() => s(/* @__PURE__ */ new Date()), 3e4);
    return () => clearInterval(u);
  }, []), /* @__PURE__ */ f.jsx("time", { className: "weather-time", dateTime: r.toISOString(), children: r.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", timeZone: ht.getHass().config.time_zone }) });
}), M5 = E.memo(function() {
  const r = ea("weather.home");
  return r ? /* @__PURE__ */ f.jsxs("div", { className: "weather-summary", children: [
    /* @__PURE__ */ f.jsxs("div", { children: [
      /* @__PURE__ */ f.jsxs("strong", { children: [
        String(r.attributes.temperature ?? "—"),
        "°"
      ] }),
      /* @__PURE__ */ f.jsx("span", { children: Yn(r.state) }),
      /* @__PURE__ */ f.jsx(O5, {})
    ] }),
    /* @__PURE__ */ f.jsx(u0, { condition: r.state })
  ] }) : null;
}), R5 = E.memo(function({ kind: r, ids: s, title: u, widgets: d }) {
  const p = Ur(s), [y, v] = E.useState(!1), m = p.filter((x) => !Ze(x)), b = m.length ? r === "climate" ? `${m.filter((x) => x?.state !== "off").length} on` : r === "energy-summary" ? `${bt(m.reduce((x, g) => x + ei(g?.state), 0))} W${m.length < p.length ? " · partial" : ""}` : r === "holiday" ? p[0]?.state === "on" ? "On" : "Off" : m.some((x) => x?.state === "home") ? "Home" : "Away" : "Unavailable";
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs("button", { className: "summary-chip", onClick: () => v(!0), children: [
      /* @__PURE__ */ f.jsx(ai, { name: r }),
      /* @__PURE__ */ f.jsxs("span", { children: [
        /* @__PURE__ */ f.jsx("strong", { children: u }),
        /* @__PURE__ */ f.jsx("small", { children: b })
      ] })
    ] }),
    /* @__PURE__ */ f.jsx(Na, { open: y, onOpenChange: v, children: /* @__PURE__ */ f.jsxs(ja, { side: "bottom", className: "settings-sheet", children: [
      /* @__PURE__ */ f.jsxs(jl, { children: [
        /* @__PURE__ */ f.jsx(Al, { children: u }),
        /* @__PURE__ */ f.jsx(Ol, { children: b })
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "settings-body", children: /* @__PURE__ */ f.jsxs("div", { className: "widget-grid", children: [
        y && d.map((x) => {
          const g = N1(x.type);
          return /* @__PURE__ */ f.jsx("div", { className: `widget-slot size-${x.size}`, children: /* @__PURE__ */ f.jsx(g, { widget: x }) }, x.id);
        }),
        !d.length && /* @__PURE__ */ f.jsx("p", { children: "No related entities found." })
      ] }) })
    ] }) })
  ] });
}), k5 = E.memo(function({ title: r, settings: s, summary: u }) {
  const d = E.useMemo(() => {
    const p = Object.keys(ht.getHass().states), y = (w, z, k) => ({ id: `summary:${w}`, entity: w, type: z, entities: k, size: z === "climate" ? "s" : "m", accent: "auto" }), v = p.filter((w) => w.startsWith("climate.")), m = p.filter((w) => w.startsWith("sensor.") && ht.getEntity(w)?.attributes.device_class === "power"), b = p.filter((w) => /_(today_s_consumption|this_month_s_consumption)$/.test(w)), x = p.filter((w) => w.startsWith("person.")), g = p.filter((w) => w === "input_boolean.holiday_mode");
    return [
      { kind: "climate", title: "Climate", ids: v, widgets: v.map((w) => y(w, "climate")) },
      { kind: "energy-summary", title: "Energy", ids: m, widgets: [{ id: "summary:energy", type: "energy-summary", entities: b, size: "l", accent: "auto" }, ...m.map((w) => y(w, "sensor"))] },
      { kind: "holiday", title: "Holiday", ids: g, widgets: g.map((w) => y(w, "holiday", ["input_datetime.holiday_start", "input_datetime.holiday_end", "input_datetime.holiday_return"].filter((z) => p.includes(z)))) },
      { kind: "presence", title: "Presence", ids: x, widgets: [{ id: "summary:people", type: "presence", entities: x, size: "l", accent: "auto" }] }
    ];
  }, []);
  return /* @__PURE__ */ f.jsxs("header", { className: "app-header", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "header-top", children: [
      /* @__PURE__ */ f.jsx("h1", { children: r }),
      /* @__PURE__ */ f.jsxs("div", { className: "header-right", children: [
        /* @__PURE__ */ f.jsx(M5, {}),
        s
      ] })
    ] }),
    u && /* @__PURE__ */ f.jsx("div", { className: "summary-row", children: d.map((p) => /* @__PURE__ */ f.jsx(R5, { ...p }, p.kind)) })
  ] });
});
function D5({ layout: i, admin: r, onPreview: s, onSave: u, onCancel: d, onReset: p, onBegin: y, editing: v }) {
  const [m, b] = E.useState(!1), [x, g] = E.useState(!1);
  return /* @__PURE__ */ f.jsxs(Na, { open: m, onOpenChange: (w) => {
    x || (w ? y() : d(), b(w));
  }, children: [
    /* @__PURE__ */ f.jsx(ZS, { render: /* @__PURE__ */ f.jsx(Qe, { variant: "secondary", size: "icon", "aria-label": "Settings" }), children: /* @__PURE__ */ f.jsx(cv, { className: "size-5" }) }),
    /* @__PURE__ */ f.jsxs(ja, { side: "bottom", className: "settings-sheet", children: [
      /* @__PURE__ */ f.jsxs(jl, { children: [
        /* @__PURE__ */ f.jsx(Al, { children: "Make yourself at home" }),
        /* @__PURE__ */ f.jsx(Ol, { children: "Choose your palette and keep things light." })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "settings-body", children: [
        /* @__PURE__ */ f.jsxs("fieldset", { disabled: x, children: [
          /* @__PURE__ */ f.jsx("legend", { children: "Palette" }),
          /* @__PURE__ */ f.jsx("div", { className: "palette-options", children: h0.map((w) => /* @__PURE__ */ f.jsxs("button", { type: "button", className: "palette-choice", "aria-pressed": i.palette === w.name, onClick: () => s({ ...i, palette: w.name }), children: [
            /* @__PURE__ */ f.jsx("span", { style: { background: w.vars.primary, borderColor: w.vars.background } }),
            w.label
          ] }, w.name)) })
        ] }),
        /* @__PURE__ */ f.jsxs("fieldset", { disabled: x, children: [
          /* @__PURE__ */ f.jsx("legend", { children: "Lite mode" }),
          /* @__PURE__ */ f.jsx("div", { className: "lite-options", children: ["auto", "on", "off"].map((w) => /* @__PURE__ */ f.jsx(Qe, { variant: i.lite === w ? "default" : "secondary", "aria-pressed": i.lite === w, onClick: () => s({ ...i, lite: w }), children: w === "auto" ? "Automatic" : w === "on" ? "On" : "Off" }, w)) }),
          /* @__PURE__ */ f.jsx("p", { className: "settings-note", children: Tv(i.lite) ? "Lite mode is active. Soft shadows and count-up effects are disabled." : "Standard mode is active." })
        ] }),
        !r && /* @__PURE__ */ f.jsx("p", { className: "settings-note", children: "Preview your preferences here. An administrator can save them for all devices." }),
        r && /* @__PURE__ */ f.jsx(Qe, { variant: "outline", disabled: x, onClick: p, children: "Reset to default layout" }),
        /* @__PURE__ */ f.jsxs("div", { className: "settings-actions", children: [
          /* @__PURE__ */ f.jsx(Qe, { variant: "secondary", disabled: x, onClick: () => {
            d(), b(!1);
          }, children: "Close" }),
          r && /* @__PURE__ */ f.jsx(Qe, { disabled: x, onClick: () => {
            g(!0), u().then((w) => {
              w && b(!1);
            }).finally(() => g(!1));
          }, children: x ? "Saving…" : v ? "Apply settings" : "Save for all devices" })
        ] })
      ] })
    ] })
  ] });
}
const O1 = "/api/pinea_dashboard/floorplan", U5 = 5 * 1024 * 1024, H5 = /* @__PURE__ */ new Set(["image/png", "image/jpeg", "image/webp", "image/svg+xml"]);
let jr, Ou;
function B5(i = 0) {
  if (jr?.version === i) return jr.promise;
  const r = { version: i, promise: Promise.resolve(void 0) };
  return r.promise = (async () => {
    const s = await ht.getHass().fetchWithAuth(`${O1}?v=${i}`);
    if (s.status === 404) return;
    if (!s.ok) throw new Error("Could not load the floor plan. Try again.");
    const u = await s.blob();
    if (jr === r)
      return Ou && URL.revokeObjectURL(Ou), Ou = URL.createObjectURL(u), Ou;
  })().catch((s) => {
    throw jr === r && (jr = void 0), s;
  }), jr = r, r.promise;
}
async function q5(i) {
  if (!H5.has(i.type)) throw new Error("Choose a PNG, JPEG, WebP or SVG image.");
  if (!i.size || i.size > U5) throw new Error("Choose an image up to 5 MB.");
  const r = await ht.getHass().fetchWithAuth(O1, { method: "POST", headers: { "Content-Type": i.type }, body: i });
  if (!r.ok) throw new Error("Could not upload the floor plan. Check the image and try again.");
  const s = await r.json();
  if (!s || typeof s != "object" || !("version" in s) || typeof s.version != "number") throw new Error("Invalid upload response");
  return s.version;
}
const Y5 = E.memo(function({ pin: r, view: s, editing: u, dispatch: d }) {
  const { entity: p, on: y, pending: v, canToggle: m, toggle: b } = es(r.entity), [x, g] = E.useState(!1), w = E.useRef(void 0), z = E.useRef(!1), k = r.entity.startsWith("climate."), B = Wo(r.entity).find((q) => q.endsWith("_current_consumption")), j = ea(B ?? ""), C = Ze(p), Y = k ? !C && p?.state !== "off" : y, I = C ? "Unavailable" : k ? `${bt(p?.attributes.temperature ?? p?.attributes.current_temperature)}° · ${Yn(p.state)}` : B ? `${Ze(j) ? "—" : bt(j?.state)} W · ${y ? "On" : "Off"}` : m ? y ? "On" : "Off" : `${p?.state} ${p?.attributes.unit_of_measurement ?? ""}`, M = (q, Z) => {
    const X = w.current;
    if (w.current = void 0, !X) return;
    Z && z.current && d({ type: "pin/move", view: s, id: r.id, x: r.x + X.dx / X.width * 100, y: r.y + X.dy / X.height * 100 });
    const $ = q.currentTarget.parentElement;
    $.style.transform = "", q.currentTarget.hasPointerCapture(q.pointerId) && q.currentTarget.releasePointerCapture(q.pointerId);
  };
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs("div", { className: `map-pin ${Y ? "is-on" : ""} ${C ? "is-unavailable" : ""}`, style: { left: `${r.x}%`, top: `${r.y}%` }, children: [
      /* @__PURE__ */ f.jsxs("button", { className: "map-pin-pill", "aria-label": `${Pn(p)}: ${I}`, "aria-busy": v, "aria-pressed": m ? y : void 0, style: { touchAction: u ? "none" : "manipulation" }, onClick: () => {
        u || z.current || (k || !m ? g(!0) : b());
      }, onPointerDown: (q) => {
        if (z.current = !1, !u || q.button !== 0) return;
        const Z = q.currentTarget.parentElement.parentElement.getBoundingClientRect();
        w.current = { x: q.clientX, y: q.clientY, width: Z.width, height: Z.height, dx: 0, dy: 0 }, q.currentTarget.setPointerCapture(q.pointerId);
      }, onPointerMove: (q) => {
        const Z = w.current;
        Z && (Z.dx = Math.max(-r.x / 100 * Z.width, Math.min((100 - r.x) / 100 * Z.width, q.clientX - Z.x)), Z.dy = Math.max(-r.y / 100 * Z.height, Math.min((100 - r.y) / 100 * Z.height, q.clientY - Z.y)), z.current || (z.current = Math.hypot(Z.dx, Z.dy) > 3), q.currentTarget.parentElement.style.transform = `translate(${Z.dx}px, ${Z.dy}px)`);
      }, onPointerUp: (q) => M(q, !0), onPointerCancel: (q) => M(q, !1), onLostPointerCapture: (q) => M(q, !1), onKeyDown: (q) => {
        !u || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(q.key) || (q.preventDefault(), d({ type: "pin/move", view: s, id: r.id, x: r.x + (q.key === "ArrowLeft" ? -1 : q.key === "ArrowRight" ? 1 : 0), y: r.y + (q.key === "ArrowUp" ? -1 : q.key === "ArrowDown" ? 1 : 0) }));
      }, children: [
        /* @__PURE__ */ f.jsx(ai, { name: p?.attributes.icon ?? r.entity.split(".")[0] }),
        /* @__PURE__ */ f.jsxs("span", { children: [
          Pn(p),
          /* @__PURE__ */ f.jsx("small", { children: I })
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("span", { className: "map-pin-stem" }),
      /* @__PURE__ */ f.jsx("span", { className: "map-pin-dot" }),
      u && /* @__PURE__ */ f.jsx(Qe, { className: "pin-remove", variant: "secondary", size: "icon", "aria-label": `Remove pin ${Pn(p)}`, onClick: () => d({ type: "pin/remove", view: s, id: r.id }), children: /* @__PURE__ */ f.jsx(Gu, { className: "size-4" }) })
    ] }),
    k ? /* @__PURE__ */ f.jsx(m5, { id: r.entity, open: x, onOpenChange: g }) : /* @__PURE__ */ f.jsx(Na, { open: x, onOpenChange: g, children: /* @__PURE__ */ f.jsx(ja, { side: "bottom", className: "settings-sheet", children: /* @__PURE__ */ f.jsx(E1, { id: r.entity }) }) })
  ] });
});
function L5({ view: i, version: r, editing: s, admin: u, registries: d, dispatch: p }) {
  const [y, v] = E.useState(), [m, b] = E.useState(!0), [x, g] = E.useState(""), [w, z] = E.useState(0), [k, B] = E.useState(4 / 3), [j, C] = E.useState(1), [Y, I] = E.useState(!1), [M, q] = E.useState(!1), [Z, X] = E.useState(""), $ = E.useRef(null);
  E.useEffect(() => {
    let W = !0;
    return B5(r).then((J) => {
      W && (v(J), g(""), b(!1));
    }).catch((J) => {
      W && (g(J instanceof Error ? J.message : "Could not load floor plan"), b(!1));
    }), () => {
      W = !1;
    };
  }, [r, w]);
  const ee = /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx("input", { ref: $, type: "file", accept: "image/png,image/jpeg,image/webp,image/svg+xml", "aria-label": "Floor plan image", hidden: !0, onChange: (W) => {
      const J = W.target.files?.[0];
      W.target.value = "", J && (I(!0), q5(J).then((te) => p({ type: "floorplan", version: te })).catch((te) => Aa(te instanceof Error ? te.message : "Upload failed")).finally(() => I(!1)));
    } }),
    /* @__PURE__ */ f.jsxs(Qe, { variant: "secondary", disabled: Y, onClick: () => $.current?.click(), children: [
      /* @__PURE__ */ f.jsx(Wx, { className: "size-4" }),
      Y ? "Uploading…" : "Upload floor plan"
    ] })
  ] });
  return /* @__PURE__ */ f.jsxs("section", { className: "floorplan-view", "aria-label": "Floor plan", children: [
    s && /* @__PURE__ */ f.jsxs("div", { className: "editor-actions", children: [
      y && ee,
      /* @__PURE__ */ f.jsxs(Qe, { variant: "secondary", disabled: !y, onClick: () => {
        X(""), q(!0);
      }, children: [
        /* @__PURE__ */ f.jsx(kr, { className: "size-4" }),
        "Add pin"
      ] }),
      /* @__PURE__ */ f.jsx("span", { className: "settings-note", children: "Drag pins or use arrow keys to position them." })
    ] }),
    x ? /* @__PURE__ */ f.jsxs("div", { className: "map-empty", children: [
      /* @__PURE__ */ f.jsx("p", { role: "alert", children: x }),
      /* @__PURE__ */ f.jsx(Qe, { onClick: () => z((W) => W + 1), children: "Try again" })
    ] }) : y ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsxs("div", { className: "map-zoom", children: [
        /* @__PURE__ */ f.jsx(Qe, { variant: "secondary", size: "icon", "aria-label": "Zoom out", disabled: j <= 1, onClick: () => C((W) => Math.max(1, W - 0.25)), children: /* @__PURE__ */ f.jsx(ev, {}) }),
        /* @__PURE__ */ f.jsxs("span", { children: [
          Math.round(j * 100),
          "%"
        ] }),
        /* @__PURE__ */ f.jsx(Qe, { variant: "secondary", size: "icon", "aria-label": "Zoom in", disabled: j >= 3, onClick: () => C((W) => Math.min(3, W + 0.25)), children: /* @__PURE__ */ f.jsx(kr, {}) })
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "map-scroll", children: /* @__PURE__ */ f.jsx("div", { className: "map-extent", style: { width: `${j * 100}%`, aspectRatio: k }, children: /* @__PURE__ */ f.jsxs("div", { className: "map-plane", style: { width: `${100 / j}%`, transform: `scale(${j})` }, children: [
        /* @__PURE__ */ f.jsx("img", { src: y, alt: "Home floor plan", draggable: !1, onLoad: (W) => {
          const J = W.currentTarget;
          J.naturalHeight && B(J.naturalWidth / J.naturalHeight);
        } }),
        i.pins?.map((W) => /* @__PURE__ */ f.jsx(Y5, { pin: W, view: i.id, editing: s, dispatch: p }, W.id))
      ] }) }) })
    ] }) : /* @__PURE__ */ f.jsxs("div", { className: "map-empty", children: [
      /* @__PURE__ */ f.jsx(Zd, { className: "size-12 text-primary" }),
      /* @__PURE__ */ f.jsx("h2", { children: m ? "Loading floor plan…" : "Your home, at a glance" }),
      /* @__PURE__ */ f.jsx("p", { children: m ? "Opening your map." : "Add a floor plan, then place controls where they belong." }),
      !m && u && s && ee,
      !m && u && !s && /* @__PURE__ */ f.jsx("p", { children: "Open Edit dashboard to upload a floor plan." }),
      !m && !u && /* @__PURE__ */ f.jsx("p", { children: "Ask an administrator to add your floor plan." })
    ] }),
    /* @__PURE__ */ f.jsx(Na, { open: M, onOpenChange: q, children: /* @__PURE__ */ f.jsxs(ja, { side: "bottom", className: "settings-sheet", children: [
      /* @__PURE__ */ f.jsxs(jl, { children: [
        /* @__PURE__ */ f.jsx(Al, { children: "Add a pin" }),
        /* @__PURE__ */ f.jsx(Ol, { children: "Choose an entity, then drag the pin into place." })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "settings-body", children: [
        /* @__PURE__ */ f.jsx(A1, { registries: d, selected: Z, onSelect: X }),
        /* @__PURE__ */ f.jsx(Qe, { disabled: !Z, onClick: () => {
          p({ type: "pin/add", view: i.id, pin: { id: Zo(), entity: Z, x: 50, y: 50 } }), q(!1);
        }, children: "Add pin" })
      ] })
    ] }) })
  ] });
}
const V5 = Hv(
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
function M1({
  className: i,
  variant: r,
  size: s,
  ...u
}) {
  return /* @__PURE__ */ f.jsx(
    "section",
    {
      "data-slot": "panel",
      className: Jt(V5({ variant: r, size: s }), i),
      ...u
    }
  );
}
function Xd({ children: i }) {
  return /* @__PURE__ */ f.jsxs("main", { className: "loading-screen", children: [
    /* @__PURE__ */ f.jsx(d0, { className: "size-10 text-primary" }),
    /* @__PURE__ */ f.jsx(M1, { children: i })
  ] });
}
function G5({ host: i }) {
  const r = tw(), [s, u] = E.useState(), [d, p] = E.useState(), [y, v] = E.useState(""), [m, b] = E.useState(0), [x, g] = E.useState("home"), [w, z] = E.useState(!1), [k, B] = E.useState(!1), j = E.useRef(void 0), C = E.useRef(void 0), Y = E.useRef(!1), I = E.useRef(!1), M = E.useRef(void 0);
  if (E.useEffect(() => {
    if (!r) return;
    let J = !0, te, be = 0;
    const fe = async () => {
      const we = ++be;
      try {
        const [F, oe] = await Promise.all([Ed.load(), lw()]);
        if (!J || we !== be) return;
        const de = F ?? Bg(ht.getHass().states, oe);
        if (Y.current) {
          I.current = !0;
          return;
        }
        C.current = de, p(oe), u(de), v("");
      } catch (F) {
        J && we === be && v(F instanceof Error ? F.message : "Could not load dashboard");
      }
    };
    return M.current = fe, Ed.subscribe(() => {
      fe();
    }).then((we) => {
      J ? te = we : we();
    }).catch(() => {
      J && Aa("Live layout updates are unavailable. Reload to see changes from other devices.");
    }), fe(), () => {
      J = !1, te?.();
    };
  }, [r, m]), E.useEffect(() => {
    s && (i.setAttribute("data-palette", s.palette), i.setAttribute("data-lite", String(Tv(s.lite))));
  }, [s, i]), !r) return /* @__PURE__ */ f.jsx(Xd, { children: /* @__PURE__ */ f.jsx("p", { children: "Connecting to Home Assistant…" }) });
  if (y && !s) return /* @__PURE__ */ f.jsxs(Xd, { children: [
    /* @__PURE__ */ f.jsx("p", { role: "alert", children: y }),
    /* @__PURE__ */ f.jsx(Qe, { onClick: () => b((J) => J + 1), children: "Try again" })
  ] });
  if (!s) return /* @__PURE__ */ f.jsx(Xd, { children: /* @__PURE__ */ f.jsx("p", { children: "Opening your home…" }) });
  const q = s.views.find((J) => J.id === x) ?? s.views[0], Z = ht.getHass().user.is_admin, X = () => {
    z(!1), Y.current = !1, C.current && u(C.current), I.current && (I.current = !1, M.current?.());
  }, $ = (J) => {
    Y.current = !0, u((te) => te && cw(te, J));
  }, ee = async () => {
    try {
      return await Ed.save(s), C.current = s, Y.current = !1, I.current = !1, z(!1), M.current?.(), !0;
    } catch {
      return Aa("Could not save your dashboard. Try again."), !1;
    }
  }, W = /* @__PURE__ */ f.jsxs("div", { className: "header-actions", inert: k, children: [
    Z && !w && /* @__PURE__ */ f.jsx(Qe, { variant: "secondary", size: "icon", "aria-label": "Edit dashboard", onClick: () => {
      Y.current = !0, z(!0);
    }, children: /* @__PURE__ */ f.jsx(av, { className: "size-5" }) }),
    /* @__PURE__ */ f.jsx(D5, { layout: s, admin: Z, editing: w, onBegin: () => {
      j.current = s, Y.current = !0;
    }, onPreview: (J) => $({ type: "reset", layout: J }), onCancel: () => {
      w && j.current ? u(j.current) : X();
    }, onReset: () => {
      d && $({ type: "reset", layout: Bg(ht.getHass().states, d) });
    }, onSave: w ? async () => !0 : ee })
  ] });
  return /* @__PURE__ */ f.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ f.jsxs("aside", { className: "desktop-navigation", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "brand", children: [
        /* @__PURE__ */ f.jsx(d0, {}),
        /* @__PURE__ */ f.jsx("span", { children: "Pinea" })
      ] }),
      /* @__PURE__ */ f.jsx("nav", { "aria-label": "Rooms", children: s.views.map((J) => /* @__PURE__ */ f.jsxs("button", { "aria-label": J.title, "aria-current": J.id === q?.id ? "page" : void 0, onClick: () => g(J.id), children: [
        /* @__PURE__ */ f.jsx(ai, { name: J.icon }),
        /* @__PURE__ */ f.jsx("span", { children: J.title })
      ] }, J.id)) })
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "main-column", children: [
      /* @__PURE__ */ f.jsx(k5, { title: q?.title ?? "Home", settings: W, summary: q?.id === "home" }),
      w && /* @__PURE__ */ f.jsxs("div", { className: "edit-bar", children: [
        /* @__PURE__ */ f.jsx("span", { children: "Editing dashboard" }),
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsx(Qe, { variant: "secondary", disabled: k, onClick: X, children: "Cancel" }),
          /* @__PURE__ */ f.jsx(Qe, { disabled: k, onClick: () => {
            B(!0), ee().finally(() => B(!1));
          }, children: k ? "Saving…" : "Save" })
        ] })
      ] }),
      /* @__PURE__ */ f.jsxs("main", { inert: k, id: "view-content", "aria-label": q?.title ?? "Dashboard", children: [
        w && q && /* @__PURE__ */ f.jsx(A5, { view: q, views: s.views, registries: d, dispatch: $, select: g }),
        y && /* @__PURE__ */ f.jsx("p", { role: "alert", children: y }),
        q?.kind === "map" && d && /* @__PURE__ */ f.jsx(L5, { view: q, version: s.floorplanVersion, editing: w, admin: Z, registries: d, dispatch: $ }, q.id),
        q?.sections.map((J, te) => d && (w || J.widgets.length > 0) && /* @__PURE__ */ f.jsx(j5, { section: J, view: q.id, editing: w, registries: d, dispatch: $, index: te, length: q.sections.length, navigate: (be) => {
          const fe = s.views.find((we) => we.areaId === be);
          fe && g(fe.id);
        } }, J.id)),
        q?.kind !== "map" && !q?.sections.some((J) => J.widgets.length) && /* @__PURE__ */ f.jsx(M1, { children: /* @__PURE__ */ f.jsx("p", { children: "No controls in this room yet." }) })
      ] })
    ] }),
    /* @__PURE__ */ f.jsx("nav", { className: "mobile-navigation", "aria-label": "Rooms", children: s.views.map((J) => /* @__PURE__ */ f.jsxs("button", { "aria-controls": "view-content", "aria-current": J.id === q?.id ? "page" : void 0, onClick: (te) => {
      g(J.id), te.currentTarget.scrollIntoView?.({ block: "nearest", inline: "nearest" });
    }, children: [
      /* @__PURE__ */ f.jsx(ai, { name: J.icon }),
      /* @__PURE__ */ f.jsx("span", { children: J.title })
    ] }, J.id)) }),
    /* @__PURE__ */ f.jsx(t5, {})
  ] });
}
const S2 = `@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-duration:initial;--tw-ease:initial}}}@layer theme{:root,:host{--font-sans:ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;--spacing:.25rem;--container-sm:24rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--font-weight-light:300;--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--tracking-tight:-.025em;--leading-tight:1.25;--radius-2xl:calc(var(--radius) * 1.8);--radius-3xl:calc(var(--radius) * 2.2);--ease-out:cubic-bezier(0, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;--default-mono-font-family:ui-monospace, monospace}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}body{min-width:320px;margin:0}pinea-dashboard-panel{min-height:100dvh;display:block}button,summary,select{touch-action:manipulation}button{min-width:44px;min-height:44px}:focus-visible{outline:2px solid var(--ring);outline-offset:4px}::selection{background:var(--primary);color:var(--primary-foreground)}*{scrollbar-color:var(--surface-3) var(--background);scrollbar-width:thin;border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"cv11","ss01"}button:not(:disabled),[role=button]:not(:disabled){cursor:pointer}html{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.collapse{visibility:collapse}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:0}.top-\\(--active-tab-top\\){top:var(--active-tab-top)}.top-2{top:calc(var(--spacing) * 2)}.top-5{top:calc(var(--spacing) * 5)}.right-2{right:calc(var(--spacing) * 2)}.right-5{right:calc(var(--spacing) * 5)}.left-0{left:0}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-50{z-index:50}.col-span-3{grid-column:span 3/span 3}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.mt-1{margin-top:var(--spacing)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-6{margin-top:calc(var(--spacing) * 6)}.mt-auto{margin-top:auto}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-flex{display:inline-flex}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-2\\.5{width:calc(var(--spacing) * 2.5);height:calc(var(--spacing) * 2.5)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-8{width:calc(var(--spacing) * 8);height:calc(var(--spacing) * 8)}.size-9{width:calc(var(--spacing) * 9);height:calc(var(--spacing) * 9)}.size-10{width:calc(var(--spacing) * 10);height:calc(var(--spacing) * 10)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.size-12{width:calc(var(--spacing) * 12);height:calc(var(--spacing) * 12)}.size-full{width:100%;height:100%}.h-\\(--active-tab-height\\){height:var(--active-tab-height)}.h-2{height:calc(var(--spacing) * 2)}.h-7{height:calc(var(--spacing) * 7)}.h-8{height:calc(var(--spacing) * 8)}.h-9{height:calc(var(--spacing) * 9)}.h-11{height:calc(var(--spacing) * 11)}.h-14{height:calc(var(--spacing) * 14)}.h-20{height:calc(var(--spacing) * 20)}.h-full{height:100%}.w-\\(--active-tab-width\\){width:var(--active-tab-width)}.w-56{width:calc(var(--spacing) * 56)}.w-\\[3\\.875rem\\]{width:3.875rem}.w-full{width:100%}.min-w-0{min-width:0}.flex-1{flex:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.translate-x-\\(--active-tab-left\\){--tw-translate-x:var(--active-tab-left);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.list-none{list-style-type:none}.grid-cols-\\[auto_minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:auto minmax(0,1fr) auto}.grid-cols-subgrid{grid-template-columns:subgrid}.flex-col{flex-direction:column}.place-items-center{place-items:center}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-x-4{column-gap:calc(var(--spacing) * 4)}.gap-y-3{row-gap:calc(var(--spacing) * 3)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.rounded-2xl{border-radius:calc(var(--radius) * 1.8)}.rounded-3xl{border-radius:calc(var(--radius) * 2.2)}.rounded-\\[0\\.625rem\\]{border-radius:.625rem}.rounded-\\[1\\.75rem\\]{border-radius:1.75rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius)}.rounded-xl{border-radius:calc(var(--radius) * 1.4)}.border{border-style:var(--tw-border-style);border-width:1px}.border-border{border-color:var(--border)}.border-glass-border{border-color:var(--glass-border)}.border-transparent{border-color:#0000}.bg-background\\/60{background-color:var(--background)}@supports (color:color-mix(in lab,red,red)){.bg-background\\/60{background-color:color-mix(in oklab,var(--background) 60%,transparent)}}.bg-destructive\\/15{background-color:var(--destructive)}@supports (color:color-mix(in lab,red,red)){.bg-destructive\\/15{background-color:color-mix(in oklab,var(--destructive) 15%,transparent)}}.bg-foreground{background-color:var(--foreground)}.bg-glass,.bg-glass\\/50{background-color:var(--glass)}@supports (color:color-mix(in lab,red,red)){.bg-glass\\/50{background-color:color-mix(in oklab,var(--glass) 50%,transparent)}}.bg-popover{background-color:var(--popover)}.bg-primary{background-color:var(--primary)}.bg-sidebar-accent{background-color:var(--sidebar-accent)}.bg-surface-1,.bg-surface-1\\/85{background-color:var(--surface-1)}@supports (color:color-mix(in lab,red,red)){.bg-surface-1\\/85{background-color:color-mix(in oklab,var(--surface-1) 85%,transparent)}}.bg-surface-2{background-color:var(--surface-2)}.bg-surface-3{background-color:var(--surface-3)}.bg-track{background-color:var(--track)}.bg-transparent{background-color:#0000}.bg-linear-to-r{--tw-gradient-position:to right}@supports (background-image:linear-gradient(in lab,red,red)){.bg-linear-to-r{--tw-gradient-position:to right in oklab}}.bg-linear-to-r{background-image:linear-gradient(var(--tw-gradient-stops))}.bg-\\[radial-gradient\\(circle\\,var\\(--muted-foreground\\)_1px\\,transparent_1\\.5px\\)\\]{background-image:radial-gradient(circle,var(--muted-foreground) 1px,transparent 1.5px)}.from-chart-4\\/70{--tw-gradient-from:var(--chart-4)}@supports (color:color-mix(in lab,red,red)){.from-chart-4\\/70{--tw-gradient-from:color-mix(in oklab, var(--chart-4) 70%, transparent)}}.from-chart-4\\/70{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-primary-deep{--tw-gradient-from:var(--primary-deep);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-chart-3\\/70{--tw-gradient-to:var(--chart-3)}@supports (color:color-mix(in lab,red,red)){.to-chart-3\\/70{--tw-gradient-to:color-mix(in oklab, var(--chart-3) 70%, transparent)}}.to-chart-3\\/70{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-primary{--tw-gradient-to:var(--primary);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.bg-size-\\[16px_16px\\]{background-size:16px 16px}.bg-clip-padding{background-clip:padding-box}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-6{padding-inline:calc(var(--spacing) * 6)}.pt-0{padding-top:0}.pr-4{padding-right:calc(var(--spacing) * 4)}.pr-16{padding-right:calc(var(--spacing) * 16)}.pb-0{padding-bottom:0}.text-right{text-align:right}.font-heading{font-family:var(--font-sans)}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[0\\.8rem\\]{font-size:.8rem}.text-\\[0\\.95rem\\]{font-size:.95rem}.text-\\[15px\\]{font-size:15px}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-light{--tw-font-weight:var(--font-weight-light);font-weight:var(--font-weight-light)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-\\[0\\.16em\\]{--tw-tracking:.16em;letter-spacing:.16em}.tracking-tight{--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight)}.whitespace-nowrap{white-space:nowrap}.text-background{color:var(--background)}.text-card-foreground{color:var(--card-foreground)}.text-destructive{color:var(--destructive)}.text-foreground,.text-foreground\\/80{color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){.text-foreground\\/80{color:color-mix(in oklab,var(--foreground) 80%,transparent)}}.text-muted-foreground{color:var(--muted-foreground)}.text-popover-foreground{color:var(--popover-foreground)}.text-primary{color:var(--primary)}.text-primary-foreground{color:var(--primary-foreground)}.text-sidebar-accent-foreground{color:var(--sidebar-accent-foreground)}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.underline-offset-4{text-underline-offset:4px}.accent-auto{accent-color:auto}.accent-foreground{accent-color:var(--foreground)}.opacity-0{opacity:0}.opacity-35{opacity:.35}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_0_20px_-4px_var\\(--primary\\)\\]{--tw-shadow:0 0 20px -4px var(--tw-shadow-color,var(--primary));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_16px_40px_-12px_rgb\\(0_0_0\\/0\\.2\\)\\]{--tw-shadow:0 16px 40px -12px var(--tw-shadow-color,#0003);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_24px_48px_-24px_rgb\\(0_0_0\\/0\\.6\\)\\]{--tw-shadow:0 24px 48px -24px var(--tw-shadow-color,#0009);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_0_var\\(--glass-border\\)\\,0_6px_16px_-8px_rgb\\(0_0_0\\/0\\.45\\)\\]{--tw-shadow:inset 0 1px 0 0 var(--tw-shadow-color,var(--glass-border)), 0 6px 16px -8px var(--tw-shadow-color,#00000073);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_oklch\\,var\\(--primary-soft\\)_60\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--primary-soft))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_oklch\\,var\\(--primary-soft\\)_60\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in oklch,var(--primary-soft) 60%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_oklch\\,var\\(--primary-soft\\)_60\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_var\\(--glass-border\\)\\,0_24px_48px_-24px_rgb\\(0_0_0\\/0\\.6\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--glass-border)), 0 24px 48px -24px var(--tw-shadow-color,#0009);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_var\\(--glass-border\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--glass-border));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-4{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-primary\\/25{--tw-ring-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ring-primary\\/25{--tw-ring-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.ring-surface-1{--tw-ring-color:var(--surface-1)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.transition-\\[transform\\,opacity\\]{transition-property:transform,opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-none{transition-property:none}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-\\[cubic-bezier\\(0\\.32\\,0\\.72\\,0\\,1\\)\\]{--tw-ease:cubic-bezier(.32,.72,0,1);transition-timing-function:cubic-bezier(.32,.72,0,1)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}@media(hover:hover){:is(:where(.group\\/nav-item):hover .group-hover\\/nav-item\\:bg-foreground\\/5){background-color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/nav-item):hover .group-hover\\/nav-item\\:bg-foreground\\/5){background-color:color-mix(in oklab,var(--foreground) 5%,transparent)}}.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--foreground\\)\\,var\\(--background\\)_12\\%\\)\\]:hover{background-color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--foreground\\)\\,var\\(--background\\)_12\\%\\)\\]:hover{background-color:color-mix(in oklch,var(--foreground),var(--background) 12%)}}.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--glass\\)\\,var\\(--foreground\\)_10\\%\\)\\]:hover{background-color:var(--glass)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--glass\\)\\,var\\(--foreground\\)_10\\%\\)\\]:hover{background-color:color-mix(in oklch,var(--glass),var(--foreground) 10%)}}.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--primary\\)\\,var\\(--foreground\\)_12\\%\\)\\]:hover{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--primary\\)\\,var\\(--foreground\\)_12\\%\\)\\]:hover{background-color:color-mix(in oklch,var(--primary),var(--foreground) 12%)}}.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--surface-3\\)\\,var\\(--foreground\\)_8\\%\\)\\]:hover{background-color:var(--surface-3)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--surface-3\\)\\,var\\(--foreground\\)_8\\%\\)\\]:hover{background-color:color-mix(in oklch,var(--surface-3),var(--foreground) 8%)}}.hover\\:bg-destructive\\/25:hover{background-color:var(--destructive)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-destructive\\/25:hover{background-color:color-mix(in oklab,var(--destructive) 25%,transparent)}}.hover\\:bg-foreground\\/5:hover{background-color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-foreground\\/5:hover{background-color:color-mix(in oklab,var(--foreground) 5%,transparent)}}.hover\\:bg-sidebar-accent:hover{background-color:var(--sidebar-accent)}.hover\\:bg-surface-3:hover{background-color:var(--surface-3)}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:underline:hover{text-decoration-line:underline}}.focus-visible\\:ring-3:focus-visible{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-destructive\\/30:focus-visible{--tw-ring-color:var(--destructive)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:ring-destructive\\/30:focus-visible{--tw-ring-color:color-mix(in oklab, var(--destructive) 30%, transparent)}}.focus-visible\\:ring-ring\\/40:focus-visible{--tw-ring-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:ring-ring\\/40:focus-visible{--tw-ring-color:color-mix(in oklab, var(--ring) 40%, transparent)}}.focus-visible\\:ring-ring\\/50:focus-visible{--tw-ring-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:ring-ring\\/50:focus-visible{--tw-ring-color:color-mix(in oklab, var(--ring) 50%, transparent)}}.active\\:not-aria-\\[haspopup\\]\\:scale-\\[0\\.98\\]:active:not([aria-haspopup]){scale:.98}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.has-data-\\[icon\\=inline-end\\]\\:pr-2:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 2)}.has-data-\\[icon\\=inline-end\\]\\:pr-2\\.5:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 2.5)}.has-data-\\[icon\\=inline-end\\]\\:pr-3:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 3)}.has-data-\\[icon\\=inline-end\\]\\:pr-5:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 5)}.has-data-\\[icon\\=inline-start\\]\\:pl-2:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 2)}.has-data-\\[icon\\=inline-start\\]\\:pl-2\\.5:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 2.5)}.has-data-\\[icon\\=inline-start\\]\\:pl-3:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 3)}.has-data-\\[icon\\=inline-start\\]\\:pl-5:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 5)}.aria-expanded\\:bg-\\[color-mix\\(in_oklch\\,var\\(--surface-3\\)\\,var\\(--foreground\\)_8\\%\\)\\][aria-expanded=true]{background-color:var(--surface-3)}@supports (color:color-mix(in lab,red,red)){.aria-expanded\\:bg-\\[color-mix\\(in_oklch\\,var\\(--surface-3\\)\\,var\\(--foreground\\)_8\\%\\)\\][aria-expanded=true]{background-color:color-mix(in oklch,var(--surface-3),var(--foreground) 8%)}}.aria-expanded\\:bg-surface-3[aria-expanded=true]{background-color:var(--surface-3)}.aria-invalid\\:border-destructive[aria-invalid=true]{border-color:var(--destructive)}.aria-invalid\\:ring-3[aria-invalid=true]{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.aria-invalid\\:ring-destructive\\/25[aria-invalid=true]{--tw-ring-color:var(--destructive)}@supports (color:color-mix(in lab,red,red)){.aria-invalid\\:ring-destructive\\/25[aria-invalid=true]{--tw-ring-color:color-mix(in oklab, var(--destructive) 25%, transparent)}}.data-active\\:text-foreground[data-active]{color:var(--foreground)}.data-ending-style\\:opacity-0[data-ending-style],.data-starting-style\\:opacity-0[data-starting-style]{opacity:0}.data-\\[side\\=bottom\\]\\:inset-x-2[data-side=bottom]{inset-inline:calc(var(--spacing) * 2)}.data-\\[side\\=bottom\\]\\:bottom-2[data-side=bottom]{bottom:calc(var(--spacing) * 2)}.data-\\[side\\=bottom\\]\\:h-auto[data-side=bottom]{height:auto}.data-\\[side\\=bottom\\]\\:data-ending-style\\:translate-y-\\[2\\.5rem\\][data-side=bottom][data-ending-style],.data-\\[side\\=bottom\\]\\:data-starting-style\\:translate-y-\\[2\\.5rem\\][data-side=bottom][data-starting-style]{--tw-translate-y:2.5rem;translate:var(--tw-translate-x) var(--tw-translate-y)}.data-\\[side\\=left\\]\\:inset-y-2[data-side=left]{inset-block:calc(var(--spacing) * 2)}.data-\\[side\\=left\\]\\:left-2[data-side=left]{left:calc(var(--spacing) * 2)}.data-\\[side\\=left\\]\\:w-3\\/4[data-side=left]{width:75%}.data-\\[side\\=left\\]\\:data-ending-style\\:translate-x-\\[-2\\.5rem\\][data-side=left][data-ending-style],.data-\\[side\\=left\\]\\:data-starting-style\\:translate-x-\\[-2\\.5rem\\][data-side=left][data-starting-style]{--tw-translate-x:-2.5rem;translate:var(--tw-translate-x) var(--tw-translate-y)}.data-\\[side\\=right\\]\\:inset-y-2[data-side=right]{inset-block:calc(var(--spacing) * 2)}.data-\\[side\\=right\\]\\:right-2[data-side=right]{right:calc(var(--spacing) * 2)}.data-\\[side\\=right\\]\\:w-3\\/4[data-side=right]{width:75%}.data-\\[side\\=right\\]\\:data-ending-style\\:translate-x-\\[2\\.5rem\\][data-side=right][data-ending-style],.data-\\[side\\=right\\]\\:data-starting-style\\:translate-x-\\[2\\.5rem\\][data-side=right][data-starting-style]{--tw-translate-x:2.5rem;translate:var(--tw-translate-x) var(--tw-translate-y)}.data-\\[side\\=top\\]\\:inset-x-2[data-side=top]{inset-inline:calc(var(--spacing) * 2)}.data-\\[side\\=top\\]\\:top-2[data-side=top]{top:calc(var(--spacing) * 2)}.data-\\[side\\=top\\]\\:h-auto[data-side=top]{height:auto}.data-\\[side\\=top\\]\\:data-ending-style\\:translate-y-\\[-2\\.5rem\\][data-side=top][data-ending-style],.data-\\[side\\=top\\]\\:data-starting-style\\:translate-y-\\[-2\\.5rem\\][data-side=top][data-starting-style]{--tw-translate-y:-2.5rem;translate:var(--tw-translate-x) var(--tw-translate-y)}@media(prefers-reduced-motion:reduce){.motion-reduce\\:transition-none{transition-property:none}}@media(min-width:40rem){.data-\\[side\\=left\\]\\:sm\\:max-w-sm[data-side=left],.data-\\[side\\=right\\]\\:sm\\:max-w-sm[data-side=right]{max-width:var(--container-sm)}}.dark\\:shadow-\\[0_24px_64px_-16px_rgb\\(0_0_0\\/0\\.7\\)\\]:where(:host(:not([data-palette=sand])),:host(:not([data-palette=sand])) *,[data-palette]:not([data-palette=sand]),[data-palette]:not([data-palette=sand]) *){--tw-shadow:0 24px 64px -16px var(--tw-shadow-color,#000000b3);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.\\[\\&_svg\\]\\:pointer-events-none svg{pointer-events:none}.\\[\\&_svg\\]\\:size-5 svg{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}.data-active\\:\\[\\&_svg\\]\\:text-primary[data-active] svg{color:var(--primary)}.\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-3 svg:not([class*=size-]){width:calc(var(--spacing) * 3);height:calc(var(--spacing) * 3)}.\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-3\\.5 svg:not([class*=size-]){width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-4 svg:not([class*=size-]){width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}}:host,:root,[data-palette=frost],:host([data-palette=frost]){color-scheme:dark;--radius:1rem;--background:#0e171f;--foreground:#eaf1f5;--card:#16212a;--card-foreground:#eaf1f5;--popover:#1f2b34;--popover-foreground:#eaf1f5;--primary:#9de0fb;--primary-foreground:#0f2a3a;--secondary:#2b3741;--secondary-foreground:#eaf1f5;--muted:#1f2b34;--muted-foreground:#8c99a3;--accent:#2b3741;--accent-foreground:#eaf1f5;--destructive:#f2867a;--border:#ffffff14;--input:#ffffff1f;--ring:#9de0fb;--chart-1:#9de0fb;--chart-2:#5fafdf;--chart-3:#d7dee3;--chart-4:#6e7a84;--chart-5:#2b3741;--sidebar:#111b24;--sidebar-foreground:#eaf1f5;--sidebar-primary:#9de0fb;--sidebar-primary-foreground:#0f2a3a;--sidebar-accent:#4c5760;--sidebar-accent-foreground:#eaf1f5;--sidebar-border:#ffffff14;--sidebar-ring:#9de0fb;--surface-1:#16212a;--surface-2:#27343c;--surface-3:#333e47;--track:#2b3741;--glass:#ffffff12;--glass-border:#ffffff2e;--primary-deep:#5fafdf;--primary-soft:#d4eefc;--warning:#f5c76b;--poster:#617482;--poster-foreground:#f2f6f8}[data-palette=fairway],:host([data-palette=fairway]){color-scheme:dark;--radius:1rem;--background:#0c1a0d;--foreground:#eef5e6;--card:#142416;--card-foreground:#eef5e6;--popover:#1e3020;--popover-foreground:#eef5e6;--primary:#c7ed48;--primary-foreground:#16240a;--secondary:#26392a;--secondary-foreground:#eef5e6;--muted:#1e3020;--muted-foreground:#93a68f;--accent:#26392a;--accent-foreground:#eef5e6;--destructive:#f2867a;--border:#ffffff14;--input:#ffffff1f;--ring:#c7ed48;--chart-1:#c7ed48;--chart-2:#7fb83a;--chart-3:#dce6d4;--chart-4:#6e8069;--chart-5:#26392a;--sidebar:#0f1f10;--sidebar-foreground:#eef5e6;--sidebar-primary:#c7ed48;--sidebar-primary-foreground:#16240a;--sidebar-accent:#3a4a3a;--sidebar-accent-foreground:#eef5e6;--sidebar-border:#ffffff14;--sidebar-ring:#c7ed48;--surface-1:#142416;--surface-2:#1e3020;--surface-3:#26392a;--track:#26392a;--glass:#ffffff10;--glass-border:#ffffff2a;--primary-deep:#7fb83a;--primary-soft:#e3f6a6;--warning:#f5c76b;--poster:#6f816b;--poster-foreground:#f1f5ee}[data-palette=canopy],:host([data-palette=canopy]){color-scheme:dark;--radius:1rem;--background:#0a120b;--foreground:#eef3ea;--card:#121c13;--card-foreground:#eef3ea;--popover:#1b281c;--popover-foreground:#eef3ea;--primary:#c9ef4a;--primary-foreground:#16240a;--secondary:#233224;--secondary-foreground:#eef3ea;--muted:#1b281c;--muted-foreground:#90a08c;--accent:#233224;--accent-foreground:#eef3ea;--destructive:#f2867a;--border:#ffffff14;--input:#ffffff1f;--ring:#c9ef4a;--chart-1:#c9ef4a;--chart-2:#4fae5e;--chart-3:#dce4d8;--chart-4:#6c7c69;--chart-5:#233224;--sidebar:#0d170e;--sidebar-foreground:#eef3ea;--sidebar-primary:#c9ef4a;--sidebar-primary-foreground:#16240a;--sidebar-accent:#3a463a;--sidebar-accent-foreground:#eef3ea;--sidebar-border:#ffffff14;--sidebar-ring:#c9ef4a;--surface-1:#121c13;--surface-2:#1b281c;--surface-3:#233224;--track:#233224;--glass:#ffffff10;--glass-border:#ffffff2a;--primary-deep:#4fae5e;--primary-soft:#e4f7a9;--warning:#f5c76b;--poster:#98a792;--poster-foreground:#162012}[data-palette=ember],:host([data-palette=ember]){color-scheme:dark;--radius:1rem;--background:#17120d;--foreground:#f6ebdd;--card:#221a12;--card-foreground:#f6ebdd;--popover:#2e2419;--popover-foreground:#f6ebdd;--primary:#f2b25c;--primary-foreground:#2a1806;--secondary:#3a2e21;--secondary-foreground:#f6ebdd;--muted:#2e2419;--muted-foreground:#b09b83;--accent:#3a2e21;--accent-foreground:#f6ebdd;--destructive:#f2867a;--border:#ffffff14;--input:#ffffff1f;--ring:#f2b25c;--chart-1:#f2b25c;--chart-2:#d9823b;--chart-3:#ead9c2;--chart-4:#8a7660;--chart-5:#3a2e21;--sidebar:#1b150f;--sidebar-foreground:#f6ebdd;--sidebar-primary:#f2b25c;--sidebar-primary-foreground:#2a1806;--sidebar-accent:#4a3c2c;--sidebar-accent-foreground:#f6ebdd;--sidebar-border:#ffffff14;--sidebar-ring:#f2b25c;--surface-1:#221a12;--surface-2:#2e2419;--surface-3:#3a2e21;--track:#3a2e21;--glass:#ffffff10;--glass-border:#ffffff2a;--primary-deep:#d9823b;--primary-soft:#fbe1b8;--warning:#f5c76b;--poster:#d9c7ae;--poster-foreground:#2a2016}[data-palette=sand],:host([data-palette=sand]){color-scheme:light;--radius:1rem;--background:#f4ece0;--foreground:#2a2016;--card:#fbf6ef;--card-foreground:#2a2016;--popover:#fffdf9;--popover-foreground:#2a2016;--primary:#e9a24a;--primary-foreground:#2a1806;--secondary:#eadfcf;--secondary-foreground:#2a2016;--muted:#eadfcf;--muted-foreground:#6f604e;--accent:#e4d6c2;--accent-foreground:#2a2016;--destructive:#c4493b;--border:#2a20161a;--input:#2a201629;--ring:#e9a24a;--chart-1:#e9a24a;--chart-2:#b8692a;--chart-3:#2a2016;--chart-4:#a8957f;--chart-5:#e4d6c2;--sidebar:#efe5d6;--sidebar-foreground:#2a2016;--sidebar-primary:#e9a24a;--sidebar-primary-foreground:#2a1806;--sidebar-accent:#e0d1bb;--sidebar-accent-foreground:#2a2016;--sidebar-border:#2a20161a;--sidebar-ring:#e9a24a;--surface-1:#fbf6ef;--surface-2:#f1e7d9;--surface-3:#e7dac8;--track:#e4d6c2;--glass:#ffffffb3;--glass-border:#ffffffe6;--primary-deep:#b8692a;--primary-soft:#fbe1b8;--warning:#b8692a;--poster:#d9c7ae;--poster-foreground:#2a2016}:host{background:var(--background);width:100%;min-height:100%;color:var(--foreground);font-family:var(--font-sans);font-size:16px;line-height:1.5;display:block;position:relative}#pinea-root{background:var(--background);min-height:100%;position:relative}.app-shell{--nav-height:76px;background:var(--background);width:100%;min-height:max(100%,100dvh);position:relative}.main-column{padding:calc(24px + env(safe-area-inset-top)) calc(16px + env(safe-area-inset-right)) calc(var(--nav-height) + 32px + env(safe-area-inset-bottom)) calc(16px + env(safe-area-inset-left));min-width:0}.app-header{padding-bottom:4px}.header-top,.tile-top{justify-content:space-between;align-items:center;gap:12px;display:flex}.header-top{align-items:flex-start}.app-header h1{letter-spacing:-.03em;overflow-wrap:anywhere;min-width:0;font-size:46px;font-weight:300;line-height:1.15}.header-right{flex-direction:column;align-items:flex-end;gap:12px;display:flex}.weather-summary{text-align:right;align-items:center;gap:8px;display:flex}.weather-summary strong{font-size:22px;font-weight:400}.weather-summary span{color:var(--muted-foreground);font-size:12px;display:block}.weather-summary>svg{width:28px;height:28px;color:var(--primary)}.weather-time{color:var(--muted-foreground);font-size:12px;display:none}.summary-row{scrollbar-width:none;gap:8px;margin:24px -4px 0;padding:4px;display:flex;overflow-x:auto}.summary-chip{background:var(--surface-2);text-align:left;border-radius:999px;flex:none;align-items:center;gap:10px;min-height:62px;padding:10px 18px 10px 14px;display:flex}.summary-chip>svg{color:var(--primary);width:22px;height:22px}.summary-chip strong{font-size:14px;font-weight:500;display:block}.summary-chip small{color:var(--muted-foreground);font-size:12px;display:block}@supports (color:color-mix(in lab,red,red)){.summary-chip small{color:color-mix(in srgb,var(--muted-foreground) 92%,var(--foreground))}}.settings-note{color:var(--muted-foreground);font-size:13px}.presence-list{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.room-heading{text-align:left;align-items:center;gap:8px;display:inline-flex}.room-heading span{color:var(--muted-foreground);font-size:28px;font-weight:300}.dashboard-section{content-visibility:auto;contain-intrinsic-size:auto 300px;margin:32px 0}.dashboard-section h2{margin:0 0 14px;font-size:18px;font-weight:500}.dashboard-section summary{cursor:pointer;min-height:44px}.dashboard-section summary h2{margin-right:12px;display:inline}.dashboard-section details,details .widget-grid{margin-top:16px}.widget-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;display:grid}.widget-slot{min-width:0}.size-m{grid-column:span 2}.size-l{grid-column:1/-1}.entity-tile{border:1px solid var(--border);border-radius:var(--radius-2xl);background:var(--surface-1);text-align:left;overflow-wrap:anywhere;width:100%;height:100%;min-height:0;padding:20px;display:block}button.entity-tile{transition:transform .12s ease-out}button.entity-tile:active{transform:scale(.97)}button.entity-tile:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.entity-tile.is-on{background:color-mix(in srgb,var(--primary) 10%,var(--surface-1))}}.entity-tile.is-unavailable{color:var(--muted-foreground)}.tile-icon{width:40px;height:40px;color:var(--primary);background:var(--surface-3);border-radius:14px;place-items:center;display:grid}.is-on .tile-icon{color:var(--primary-foreground);background:var(--primary)}.state-pill{background:var(--surface-3);border-radius:999px;padding:5px 10px;font-size:11px}.tile-name{margin-top:18px;font-size:14px;font-weight:500}.tile-value{text-transform:capitalize;margin-top:6px;font-size:30px;line-height:1.2}.tile-value small{color:var(--muted-foreground);font-size:14px}.related-reading{justify-content:space-between;gap:12px;margin-top:10px;font-size:12px;display:flex}.related-reading>span:first-child{color:var(--muted-foreground)}.related-reading>span:last-child{white-space:nowrap}.entity-id{color:var(--muted-foreground);margin-top:6px;font-size:11px}.desktop-navigation{display:none}.mobile-navigation{bottom:calc(10px + env(safe-area-inset-bottom));left:calc(12px + env(safe-area-inset-left));right:calc(12px + env(safe-area-inset-right));z-index:20;height:var(--nav-height,76px);scrollbar-width:none;border:1px solid var(--glass-border);background:var(--surface-2);box-shadow:0 8px 20px var(--border);border-radius:999px;padding:5px;display:flex;position:fixed;overflow-x:auto}.mobile-navigation button{min-width:68px;min-height:56px;color:var(--muted-foreground);border-radius:999px;flex-direction:column;flex:none;justify-content:center;align-items:center;gap:4px;padding:4px 12px;font-size:10px;display:flex}.mobile-navigation button[aria-current=page]{background:var(--surface-3);color:var(--foreground)}.mobile-navigation button[aria-current=page] svg{color:var(--primary)}.settings-sheet{max-width:600px;max-height:90dvh;margin-inline:auto;overflow-y:auto}.settings-body{gap:28px;padding:16px 24px 28px;display:grid}.settings-body legend{margin-bottom:12px;font-weight:500}.palette-options{flex-wrap:wrap;gap:8px;display:flex}.palette-choice{border:1px solid #0000;border-radius:16px;flex-direction:column;flex:1;align-items:center;gap:8px;padding:8px 4px;font-size:12px;display:flex}.palette-choice[aria-pressed=true]{border-color:var(--ring)}.palette-choice>span{border-width:7px;border-radius:50%;width:36px;height:36px}.lite-options,.settings-actions{flex-wrap:wrap;gap:8px;display:flex}.settings-actions{justify-content:flex-end}.settings-note{margin-top:12px}.toast{z-index:100;bottom:calc(102px + env(safe-area-inset-bottom));background:var(--popover);width:max-content;max-width:calc(100vw - 32px);color:var(--foreground);border:1px solid var(--border);box-shadow:0 8px 20px var(--border);border-radius:24px;padding:14px 22px;position:fixed;left:50%;transform:translate(-50%)}.loading-screen{place-content:center;gap:24px;min-height:100dvh;padding:24px;display:grid}[data-lite=true] *,[data-lite=true] :before,[data-lite=true] :after{box-shadow:none!important}@media(min-width:768px){.app-shell{grid-template-columns:180px minmax(0,1fr);display:grid}.weather-time{display:block}.main-column{padding:calc(32px + env(safe-area-inset-top)) calc(24px + env(safe-area-inset-right)) calc(40px + env(safe-area-inset-bottom)) 24px}.desktop-navigation{height:100dvh;padding:calc(40px + env(safe-area-inset-top)) 12px calc(24px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left));flex-direction:column;display:flex;position:sticky;top:0}.brand{align-items:center;gap:10px;padding:0 14px 32px;font-size:24px;display:flex}.brand svg{color:var(--primary)}.desktop-navigation [data-slot=nav-rail]{width:100%;box-shadow:none;background:0 0;border-color:#0000}.rail-caption{color:var(--muted-foreground);margin-top:auto;padding:24px;font-size:14px;line-height:1.6}.mobile-navigation{display:none}.widget-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.toast{bottom:calc(24px + env(safe-area-inset-bottom))}}@media(min-width:1280px){.weather-time{display:none}.main-column{padding-inline:calc(32px + env(safe-area-inset-left)) calc(32px + env(safe-area-inset-right))}.widget-grid{grid-template-columns:repeat(6,minmax(0,1fr));gap:16px}}@media(prefers-reduced-motion:reduce){*,:before,:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}.entity-tile{overflow-wrap:normal;flex-direction:column;min-height:0;padding:22px;display:flex;position:relative;overflow:hidden}.widget-content{min-width:0;height:100%}.tile-action{text-align:left;border-radius:12px;width:100%;min-width:0;height:100%;display:block}.tile-action:disabled{cursor:default}.tile-top{gap:8px;min-width:0}.tile-icon{border-radius:50%;flex-shrink:0;width:38px;height:38px}.tile-name{white-space:nowrap;text-overflow:ellipsis;max-width:100%;font-weight:400;overflow:hidden}.tile-value{letter-spacing:-.03em;white-space:nowrap;align-items:baseline;gap:4px;max-width:100%;font-size:clamp(32px,4vw,46px);font-weight:300;display:flex}.tile-value small{letter-spacing:0;font-size:16px;font-weight:400}.state-pill{justify-content:center;align-items:center;gap:5px;min-width:0;max-width:100%;font-size:11px;display:inline-flex}.state-pill svg{flex-shrink:0;width:13px;height:13px}.entity-tile.is-unavailable{opacity:.58}.entity-tile.is-on{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.entity-tile.is-on{background:color-mix(in srgb,var(--primary) 8%,var(--surface-1))}}.entity-tile.is-on{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.entity-tile.is-on{border-color:color-mix(in srgb,var(--primary) 20%,var(--border))}}.entity-tile.is-off{opacity:1}.entity-tile.is-off .climate-power{opacity:1;background:var(--surface-3)}.entity-tile[data-size=s]{min-height:146px;padding:16px}.entity-tile[data-size=s] .tile-top{flex-wrap:wrap}.entity-tile[data-size=s] .tile-name{margin-top:14px;font-size:13px}.entity-tile[data-size=s] .tile-value{font-size:28px}.entity-tile[data-size=s] .tile-value small{font-size:13px}.entity-tile[data-size=l]{min-height:0;padding:26px}.entity-tile[data-size=l] .tile-value{font-size:56px}.detail-link{color:var(--muted-foreground);align-self:flex-end;min-height:44px;margin-top:auto;margin-bottom:-12px;padding:10px 0 0 12px;font-size:11px}.detail-link:hover{color:var(--foreground)}.climate-power{background:var(--primary);width:46px;height:46px;color:var(--primary-foreground);border-radius:50%;place-items:center;display:grid;position:absolute;bottom:20px;right:20px}.climate-tile .tile-value{margin-top:14px;padding-right:44px}.climate-tile[data-size=s]{padding-bottom:60px}.climate-tile[data-size=s] .climate-power{width:44px;height:44px;bottom:12px;right:12px}.target-temperature{font-variant-numeric:tabular-nums;margin-top:10px;padding-right:42px;font-size:17px}.target-temperature span{color:var(--muted-foreground);margin-left:4px;font-size:12px}.climate-secondary{color:var(--muted-foreground);flex-wrap:wrap;gap:20px;margin-top:22px;padding-right:44px;font-size:13px;display:flex}.climate-controls{padding:0 24px 28px}.climate-controls fieldset{margin:20px 0}.climate-controls legend{color:var(--muted-foreground);margin-bottom:10px;font-size:13px}.climate-dial{width:min(100%,290px);margin:auto;position:relative}.climate-dial svg{touch-action:none;-webkit-user-select:none;user-select:none;width:100%;display:block}.dial-label{pointer-events:none;flex-direction:column;justify-content:center;align-items:center;display:flex;position:absolute;inset:0}.dial-label>span{font-variant-numeric:tabular-nums;letter-spacing:-.03em;font-size:64px;font-weight:300}.dial-label small{color:var(--muted-foreground);font-size:32px}.dial-label p{color:var(--muted-foreground);font-size:12px}.dial-limits{color:var(--muted-foreground);pointer-events:none;justify-content:space-between;font-size:12px;display:flex;position:absolute;bottom:18px;left:36px;right:36px}.temperature-buttons{justify-content:center;align-items:center;gap:20px;display:flex}.control-row{border-bottom:1px solid var(--border);justify-content:space-between;align-items:center;gap:16px;min-width:0;padding:14px 0;display:flex}.control-row>span:first-child{min-width:0}.control-row small{color:var(--muted-foreground);font-size:12px;display:block}.live-power{color:var(--muted-foreground);justify-content:space-between;margin-top:20px;display:flex}.live-power span{color:var(--foreground);font-variant-numeric:tabular-nums}.kit-toggle-group{flex-wrap:wrap;gap:8px;display:flex}.kit-toggle-group button{background:var(--surface-3);border-radius:999px;align-items:center;gap:6px;padding:10px 14px;font-size:13px;display:flex}.kit-toggle-group button[aria-pressed=true]{color:var(--primary-foreground);background:var(--primary)}.kit-select{background:var(--surface-3);border-radius:999px;align-items:center;min-width:0;max-width:58%;display:inline-flex;position:relative}.kit-select select{appearance:none;text-overflow:ellipsis;outline-offset:3px;border-radius:999px;width:100%;min-height:44px;padding:10px 36px 10px 16px}.kit-select option{background:var(--popover);color:var(--foreground)}.kit-select svg{pointer-events:none;position:absolute;right:12px}.kit-switch{flex-shrink:0;justify-content:center;align-items:center;width:50px;height:44px;display:inline-flex;position:relative}.kit-switch:before{content:"";background:var(--track);border-radius:999px;width:40px;height:24px;position:absolute}.kit-switch[aria-checked=true]:before{background:var(--primary)}.kit-switch>span{background:var(--foreground);border-radius:50%;width:18px;height:18px;transition:transform .16s ease-out;display:block;position:relative;transform:translate(-8px);box-shadow:0 1px 3px #0000004d}.kit-switch[aria-checked=true]>span{background:var(--primary-foreground);transform:translate(8px)}.kit-switch:disabled{opacity:.5}.brightness{color:var(--muted-foreground);margin-top:16px;font-size:12px;display:block}.brightness>span{justify-content:space-between;display:flex}.kit-slider{appearance:none;cursor:pointer;background:linear-gradient(to right,var(--primary-deep),var(--primary)) no-repeat left center;outline-offset:0;width:100%;min-height:44px;display:block}.kit-slider::-webkit-slider-runnable-track{background:var(--track);border-radius:999px;height:6px}@supports (color:color-mix(in lab,red,red)){.kit-slider::-webkit-slider-runnable-track{background:color-mix(in srgb,var(--track) 50%,transparent)}}.kit-slider::-webkit-slider-thumb{appearance:none;border:2px solid var(--primary);background:var(--foreground);border-radius:50%;width:20px;height:20px;margin-top:-7px}.kit-slider::-moz-range-track{background:var(--track);border-radius:999px;height:6px}.kit-slider::-moz-range-thumb{border:2px solid var(--primary);background:var(--foreground);border-radius:50%;width:18px;height:18px}.secondary-value{font-variant-numeric:tabular-nums;margin-top:10px;font-size:16px}.secondary-value small{color:var(--muted-foreground);font-size:12px}.history-reading{text-align:left;margin-top:22px}.history-reading [data-slot=sparkline]{margin-bottom:4px}.overload-warning{color:var(--destructive);align-items:center;gap:6px;margin-top:10px;font-size:12px;display:flex}.energy-totals{flex-wrap:wrap;gap:24px;margin-top:18px;display:flex}.energy-totals>div{flex:1;min-width:0}.energy-totals>div>span{color:var(--muted-foreground);margin-top:8px;font-size:12px;display:block}.energy-totals .tile-value{font-size:38px}.energy-bars ul{grid-template-columns:minmax(0,1fr) minmax(24px,1fr) auto;gap:12px}.energy-bars [data-slot=score-bars-row]>span:first-child{text-overflow:ellipsis;white-space:nowrap;font-size:12px;overflow:hidden}.energy-bars [data-slot=score-bars-row]>span:last-child{white-space:nowrap;font-size:12px}.weather-icon{width:36px;height:36px;color:var(--primary);flex-shrink:0}.weather-details{color:var(--muted-foreground);flex-wrap:wrap;gap:18px;margin-top:16px;font-size:13px;display:flex}.weather-details>span{align-items:center;gap:6px;display:inline-flex}.forecast{border-top:1px solid var(--border);justify-content:space-between;gap:6px;margin-top:24px;padding-top:20px;display:flex}.forecast>div{flex-direction:column;align-items:center;gap:12px;min-width:0;font-size:12px;display:flex}.forecast small{color:var(--muted-foreground)}.forecast .weather-icon{width:24px;height:24px}.action-tile.entity-tile{background:0 0;border:0;min-height:64px;padding:0;overflow:visible}.action-pill{text-align:left;background:var(--surface-2);border:1px solid var(--border);border-radius:999px;align-items:center;gap:12px;width:100%;height:100%;min-height:64px;padding:10px 16px 10px 10px;font-size:13px;display:flex}.action-icon{background:var(--surface-3);width:40px;height:40px;color:var(--primary);border-radius:50%;flex-shrink:0;place-items:center;display:grid}.action-pill small{margin-top:3px;font-size:11px}.action-pill:disabled{cursor:default}.action-pill[aria-busy=true]{border-color:var(--primary)}.spinner{animation:1s linear infinite pinea-spin}@keyframes pinea-spin{to{transform:rotate(360deg)}}.holiday-edit{align-self:flex-end;margin-top:16px}.holiday-range{margin-top:14px;font-size:14px;line-height:1.8}.holiday-range span{color:var(--muted-foreground)}.kit-user-chip{background:var(--surface-1);border:1px solid var(--glass-border);text-align:left;border-radius:999px;align-items:center;gap:10px;max-width:100%;min-height:44px;padding:6px 16px 6px 6px;display:inline-flex}.user-avatar{background:var(--surface-3);width:32px;height:32px;color:var(--muted-foreground);border-radius:50%;flex-shrink:0;place-items:center;font-size:12px;font-weight:600;display:grid;overflow:hidden}.is-home .user-avatar{background:linear-gradient(135deg,var(--primary-soft),var(--primary));color:var(--primary-foreground)}.user-avatar img{object-fit:cover;width:100%;height:100%}.presence-tile.entity-tile{min-height:110px}.automation-list{border-radius:var(--radius-3xl);background:var(--surface-1);flex-direction:column;gap:0;padding:4px 16px;display:flex}.automation-list .widget-slot{border-bottom:1px solid var(--border)}.automation-list .widget-slot:last-child{border-bottom:0}.automation-tile.entity-tile{background:0 0;border:none;border-radius:0;flex-direction:row;align-items:center;min-height:66px;padding:8px 0}.automation-tile .tile-action{align-items:center;gap:12px;display:flex}.automation-tile .tile-top{display:contents}.automation-tile .tile-icon{width:32px;height:32px}.automation-tile .tile-name{text-align:left;flex:1;order:1;margin:0}.automation-tile .state-pill{order:2}.automation-tile .detail-link{display:none}.attribute-list{gap:12px;padding:16px 24px 28px;display:grid}.attribute-list>div{border-bottom:1px solid var(--border);grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:16px;padding-bottom:12px;display:grid}.attribute-list dt{color:var(--muted-foreground);font-size:12px}.attribute-list dd{text-align:right;overflow-wrap:anywhere;font-size:13px}.header-actions,.editor-actions{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.edit-bar{background:var(--surface-2);border:1px solid var(--primary);z-index:25;border-radius:24px;justify-content:space-between;align-items:center;gap:12px;margin-top:20px;padding:12px 16px;font-size:13px;display:flex;position:sticky;top:8px}.edit-bar>div{gap:8px;display:flex}.view-editor{background:var(--surface-2);border-radius:var(--radius-3xl);gap:16px;padding:20px;display:grid}.input-label{gap:8px;min-width:0;font-size:13px;display:grid}.input-label>span{color:var(--muted-foreground)}.input-label input,.section-editor input{border:1px solid var(--border);background:var(--surface-3);width:100%;min-width:0;min-height:44px;color:var(--foreground);border-radius:14px;padding:10px 14px}.input-label input{color-scheme:dark}[data-palette=sand] .input-label input{color-scheme:light}.section-editor{flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:16px;display:flex}.section-editor input{flex:1;min-width:120px}.widget-toolbar{background:var(--surface-2);border:1px solid var(--border);border-radius:20px 20px 0 0;padding:8px}.widget-toolbar+.widget-content .entity-tile{border-top-left-radius:0;border-top-right-radius:0}.toolbar-row{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0;display:flex}.size-controls{flex-wrap:wrap;display:flex}.size-controls button{border-radius:999px;font-size:11px}.size-controls button[aria-pressed=true]{background:var(--primary);color:var(--primary-foreground)}.accent-controls{grid-template-columns:repeat(auto-fit,minmax(44px,1fr));display:grid}.accent-controls button{border-radius:999px;place-items:center;display:grid}.accent-controls button[aria-pressed=true]{outline:1px solid var(--foreground);outline-offset:-4px}.accent-controls button>span{background:var(--primary);border-radius:50%;width:18px;height:18px}.accent-controls .accent-auto{background:var(--surface-3);border:1px dashed var(--foreground)}.drag-handle{cursor:grab;touch-action:none}.is-dragging{z-index:30;opacity:.85;position:relative}.drop-target{outline:2px dashed var(--primary);outline-offset:4px;border-radius:20px}.entity-search-results{max-height:38dvh;overflow-y:auto}.entity-search-results h3{color:var(--muted-foreground);margin:16px 0 8px;font-size:13px}.entity-search-results button{text-align:left;border-radius:16px;align-items:center;gap:12px;width:100%;min-width:0;padding:12px;display:flex}.entity-search-results button[aria-pressed=true]{background:var(--primary);color:var(--primary-foreground)}.entity-search-results button>span{min-width:0}.entity-search-results strong,.entity-search-results small{white-space:nowrap;text-overflow:ellipsis;font-weight:400;display:block;overflow:hidden}.entity-search-results small{opacity:.65;margin-top:3px;font-size:11px}.search-field{background:var(--surface-3);border-radius:999px;align-items:center;gap:10px;padding:0 16px;display:flex}.search-field input{outline-offset:0;width:100%;min-width:0;min-height:48px}.kit-glass-toast{border:1px solid var(--glass-border);background:var(--surface-2);border-radius:28px;align-items:center;gap:12px;padding:8px 20px 8px 8px;font-size:14px;display:flex}.toast-icon{background:var(--primary);width:40px;height:40px;color:var(--primary-foreground);border-radius:50%;flex-shrink:0;place-items:center;display:grid}.toast{box-shadow:none;background:0 0;border:0;padding:0}[data-lite=true] *,[data-lite=true] :before,[data-lite=true] :after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;transition:none!important;animation:none!important}@media(min-width:768px)and (max-width:1023px){.app-shell{grid-template-columns:90px minmax(0,1fr)}.main-column{padding-inline:calc(20px + env(safe-area-inset-left)) calc(20px + env(safe-area-inset-right))}.desktop-navigation{padding-inline:8px}.brand{justify-content:center;padding-inline:0}.brand span,.rail-caption{display:none}}@media(max-width:420px){.main-column{padding-inline:calc(16px + env(safe-area-inset-left)) calc(16px + env(safe-area-inset-right))}.entity-tile{padding:20px}.energy-totals{gap:16px}.energy-totals .tile-value{font-size:32px}.energy-totals .tile-value small{font-size:13px}.energy-bars ul{grid-template-columns:minmax(0,1fr) minmax(24px,.7fr) auto;gap:8px}.entity-tile[data-size=l]{padding:20px}}@media(prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}.widget-toolbar+.widget-content{flex:1;height:auto}.widget-slot:has(>.widget-toolbar){flex-direction:column;display:flex}.tile-value{text-overflow:ellipsis;display:block;overflow:hidden}.tile-value small{margin-left:4px}input[type=checkbox]{width:44px;height:44px;accent-color:var(--primary)}.entity-search-results button{content-visibility:auto;contain-intrinsic-size:auto 62px}@media(min-width:768px)and (max-width:1023px){.desktop-navigation nav button{justify-content:center;padding:0}.desktop-navigation nav button>span:last-child{display:none}}.missing-entity.entity-tile{justify-content:center;gap:8px;min-height:120px}.missing-entity p{font-size:13px}.missing-entity code{overflow-wrap:anywhere;font-size:11px}.entity-extra{color:var(--muted-foreground);gap:6px;margin-top:20px;font-size:12px;display:grid}.entity-extra>span{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.climate-tile[data-size=s] .tile-value{padding-right:0}.automation-tile[data-size=l]{display:block}.type-script,.type-scene,.type-presence{align-self:start}.climate-dial svg{border-radius:50%}.view-heading{margin-top:8px}.desktop-navigation nav{flex-direction:column;gap:4px;display:flex}.desktop-navigation nav button{text-align:left;color:var(--muted-foreground);border-radius:999px;align-items:center;gap:12px;padding:10px 16px;font-size:13px;display:flex}.desktop-navigation nav button[aria-current=page]{background:var(--surface-3);color:var(--foreground)}.desktop-navigation nav button[aria-current=page] svg{color:var(--primary)}.entity-tile.pill-tile[data-size=s]{background:var(--surface-2);border:0;border-radius:28px;height:68px;min-height:68px;padding:0;transition:transform .15s cubic-bezier(.25,.46,.45,.94);overflow:hidden}.entity-tile.pill-tile.is-on{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.entity-tile.pill-tile.is-on{background:color-mix(in srgb,var(--primary) 18%,var(--surface-2))}}.pill-action{text-align:left;border-radius:28px;align-items:center;gap:9px;width:100%;min-width:0;height:100%;padding:10px;display:flex}.pill-tile:active{transform:scale(.97)}.pill-icon{background:var(--surface-3);width:44px;height:44px;color:var(--muted-foreground);border-radius:50%;flex:0 0 44px;place-items:center;font-size:16px;font-weight:500;display:grid}.is-on .pill-icon{background:var(--primary);color:var(--primary-foreground)}.pill-copy{min-width:0}.pill-name{white-space:nowrap;text-overflow:ellipsis;font-size:15px;font-weight:500;line-height:1.4;display:block;overflow:hidden}.pill-state{white-space:nowrap;text-overflow:ellipsis;color:var(--muted-foreground);font-size:13px;display:block;overflow:hidden}@supports (color:color-mix(in lab,red,red)){.pill-state{color:color-mix(in srgb,var(--muted-foreground) 92%,var(--foreground))}}.pill-tile.is-on .pill-state{color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){.pill-tile.is-on .pill-state{color:color-mix(in srgb,var(--foreground) 78%,transparent)}}.pill-tile.is-unavailable{opacity:.5}[data-slot=sheet-content][data-side=bottom]{bottom:calc(8px + env(safe-area-inset-bottom));margin-left:env(safe-area-inset-left);margin-right:env(safe-area-inset-right);max-height:calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 24px)}.floorplan-view{margin-top:24px}.map-empty{text-align:center;border:1px dashed var(--glass-border);background:var(--surface-1);border-radius:28px;justify-items:center;gap:16px;margin-top:20px;padding:64px 24px;display:grid}.map-empty h2{font-size:24px;font-weight:300}.map-empty p{color:var(--muted-foreground);max-width:34ch;font-size:14px}.map-zoom{font-variant-numeric:tabular-nums;justify-content:flex-end;align-items:center;gap:12px;margin:16px 0;font-size:13px;display:flex}.map-scroll{border:1px solid var(--border);background:var(--surface-1);border-radius:28px;max-height:72dvh;overflow:auto}.map-extent{position:relative}.map-plane{transform-origin:0 0;position:absolute;top:0;left:0}.map-plane img{-webkit-user-select:none;user-select:none;width:100%;height:auto;display:block}.map-pin{z-index:1;flex-direction:column;align-items:center;width:max-content;max-width:180px;display:flex;position:absolute;translate:-50% calc(6px - 100%)}.map-pin-pill{border:1px solid var(--glass-border);background:var(--surface-1);color:var(--foreground);text-align:left;border-radius:999px;align-items:center;gap:8px;max-width:100%;padding:7px 12px;font-size:12px;display:flex}.map-pin-pill>svg{flex-shrink:0;width:18px;height:18px}.map-pin-pill>span{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.map-pin-pill small{opacity:.8;font-size:11px;display:block}.map-pin-stem{background:var(--foreground);width:1px;height:16px}.map-pin-dot{background:var(--foreground);border:2px solid var(--background);border-radius:50%;width:10px;height:10px}.map-pin.is-on{z-index:2}.map-pin.is-on .map-pin-pill{background:var(--primary);color:var(--primary-foreground);border-color:var(--primary);box-shadow:0 0 0 4px var(--primary)}@supports (color:color-mix(in lab,red,red)){.map-pin.is-on .map-pin-pill{box-shadow:0 0 0 4px color-mix(in srgb,var(--primary) 25%,transparent)}}.map-pin.is-on .map-pin-dot{background:var(--primary);outline:1px solid var(--primary);outline-offset:4px}.map-pin.is-unavailable{opacity:.5}.pin-remove{position:absolute;top:-24px;right:-24px}:host([data-lite=true]) *,:host([data-lite=true]) :before,:host([data-lite=true]) :after{box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;animation:none!important}:host([data-lite=true]) .map-pin.is-on .map-pin-pill{outline:1px solid var(--primary);outline-offset:2px}:host([data-palette=sand]) .input-label input{color-scheme:light}@media(min-width:768px)and (max-width:1023px){.app-shell{grid-template-columns:70px minmax(0,1fr)}}:host{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-duration:initial;--tw-ease:initial}.climate-tile .pill-icon{letter-spacing:-.02em;font-size:14px}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}`;
function X5(i) {
  try {
    const r = new CSSStyleSheet();
    r.replaceSync(S2), i.adoptedStyleSheets = [r];
  } catch {
    const r = document.createElement("style");
    r.textContent = S2, i.append(r);
  }
}
class Q5 extends HTMLElement {
  constructor() {
    super();
    We(this, "root");
    We(this, "mount", document.createElement("div"));
    We(this, "portals", document.createElement("div"));
    We(this, "narrow", !1);
    We(this, "route");
    We(this, "panel");
    const s = this.attachShadow({ mode: "open" });
    X5(s), this.mount.id = "pinea-root", this.portals.id = "pinea-portals", s.append(this.mount, this.portals);
  }
  set hass(s) {
    ht.setHass(s);
  }
  get hass() {
    return ht.getHass();
  }
  connectedCallback() {
    this.root ?? (this.root = xx.createRoot(this.mount)), this.root.render(/* @__PURE__ */ f.jsx(x1, { value: this.portals, children: /* @__PURE__ */ f.jsx(G5, { host: this }) }));
  }
  disconnectedCallback() {
    this.root?.unmount(), this.root = void 0;
  }
}
customElements.get("pinea-dashboard-panel") || customElements.define("pinea-dashboard-panel", Q5);
export {
  Q5 as PineaDashboardPanel,
  X5 as installStyles
};
