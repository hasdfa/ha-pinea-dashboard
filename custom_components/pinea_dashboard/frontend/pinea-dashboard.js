var gx = Object.defineProperty;
var vx = (i, r, s) => r in i ? gx(i, r, { enumerable: !0, configurable: !0, writable: !0, value: s }) : i[r] = s;
var We = (i, r, s) => vx(i, typeof r != "symbol" ? r + "" : r, s);
function yx(i, r) {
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
function bx(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var bd = { exports: {} }, Do = {};
var Ng;
function xx() {
  if (Ng) return Do;
  Ng = 1;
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
  return Do.Fragment = r, Do.jsx = s, Do.jsxs = s, Do;
}
var jg;
function wx() {
  return jg || (jg = 1, bd.exports = xx()), bd.exports;
}
var c = wx(), xd = { exports: {} }, Uo = {}, wd = { exports: {} }, Sd = {};
var Ag;
function Sx() {
  return Ag || (Ag = 1, (function(i) {
    function r(X, te) {
      var oe = X.length;
      X.push(te);
      e: for (; 0 < oe; ) {
        var _e = oe - 1 >>> 1, ge = X[_e];
        if (0 < d(ge, te))
          X[_e] = te, X[oe] = ge, oe = _e;
        else break e;
      }
    }
    function s(X) {
      return X.length === 0 ? null : X[0];
    }
    function u(X) {
      if (X.length === 0) return null;
      var te = X[0], oe = X.pop();
      if (oe !== te) {
        X[0] = oe;
        e: for (var _e = 0, ge = X.length, rt = ge >>> 1; _e < rt; ) {
          var zt = 2 * (_e + 1) - 1, Mt = X[zt], _ = zt + 1, Y = X[_];
          if (0 > d(Mt, oe))
            _ < ge && 0 > d(Y, Mt) ? (X[_e] = Y, X[_] = oe, _e = _) : (X[_e] = Mt, X[zt] = oe, _e = zt);
          else if (_ < ge && 0 > d(Y, oe))
            X[_e] = Y, X[_] = oe, _e = _;
          else break e;
        }
      }
      return te;
    }
    function d(X, te) {
      var oe = X.sortIndex - te.sortIndex;
      return oe !== 0 ? oe : X.id - te.id;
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
    var g = [], b = [], x = 1, m = null, w = 3, C = !1, k = !1, q = !1, D = !1, E = typeof setTimeout == "function" ? setTimeout : null, B = typeof clearTimeout == "function" ? clearTimeout : null, I = typeof setImmediate < "u" ? setImmediate : null;
    function O(X) {
      for (var te = s(b); te !== null; ) {
        if (te.callback === null) u(b);
        else if (te.startTime <= X)
          u(b), te.sortIndex = te.expirationTime, r(g, te);
        else break;
        te = s(b);
      }
    }
    function L(X) {
      if (q = !1, O(X), !k)
        if (s(g) !== null)
          k = !0, Q || (Q = !0, se());
        else {
          var te = s(b);
          te !== null && Ne(L, te.startTime - X);
        }
    }
    var Q = !1, Z = -1, K = 5, P = -1;
    function F() {
      return D ? !0 : !(i.unstable_now() - P < K);
    }
    function ee() {
      if (D = !1, Q) {
        var X = i.unstable_now();
        P = X;
        var te = !0;
        try {
          e: {
            k = !1, q && (q = !1, B(Z), Z = -1), C = !0;
            var oe = w;
            try {
              t: {
                for (O(X), m = s(g); m !== null && !(m.expirationTime > X && F()); ) {
                  var _e = m.callback;
                  if (typeof _e == "function") {
                    m.callback = null, w = m.priorityLevel;
                    var ge = _e(
                      m.expirationTime <= X
                    );
                    if (X = i.unstable_now(), typeof ge == "function") {
                      m.callback = ge, O(X), te = !0;
                      break t;
                    }
                    m === s(g) && u(g), O(X);
                  } else u(g);
                  m = s(g);
                }
                if (m !== null) te = !0;
                else {
                  var rt = s(b);
                  rt !== null && Ne(
                    L,
                    rt.startTime - X
                  ), te = !1;
                }
              }
              break e;
            } finally {
              m = null, w = oe, C = !1;
            }
            te = void 0;
          }
        } finally {
          te ? se() : Q = !1;
        }
      }
    }
    var se;
    if (typeof I == "function")
      se = function() {
        I(ee);
      };
    else if (typeof MessageChannel < "u") {
      var Ee = new MessageChannel(), pe = Ee.port2;
      Ee.port1.onmessage = ee, se = function() {
        pe.postMessage(null);
      };
    } else
      se = function() {
        E(ee, 0);
      };
    function Ne(X, te) {
      Z = E(function() {
        X(i.unstable_now());
      }, te);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(X) {
      X.callback = null;
    }, i.unstable_forceFrameRate = function(X) {
      0 > X || 125 < X ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : K = 0 < X ? Math.floor(1e3 / X) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return w;
    }, i.unstable_next = function(X) {
      switch (w) {
        case 1:
        case 2:
        case 3:
          var te = 3;
          break;
        default:
          te = w;
      }
      var oe = w;
      w = te;
      try {
        return X();
      } finally {
        w = oe;
      }
    }, i.unstable_requestPaint = function() {
      D = !0;
    }, i.unstable_runWithPriority = function(X, te) {
      switch (X) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          X = 3;
      }
      var oe = w;
      w = X;
      try {
        return te();
      } finally {
        w = oe;
      }
    }, i.unstable_scheduleCallback = function(X, te, oe) {
      var _e = i.unstable_now();
      switch (typeof oe == "object" && oe !== null ? (oe = oe.delay, oe = typeof oe == "number" && 0 < oe ? _e + oe : _e) : oe = _e, X) {
        case 1:
          var ge = -1;
          break;
        case 2:
          ge = 250;
          break;
        case 5:
          ge = 1073741823;
          break;
        case 4:
          ge = 1e4;
          break;
        default:
          ge = 5e3;
      }
      return ge = oe + ge, X = {
        id: x++,
        callback: te,
        priorityLevel: X,
        startTime: oe,
        expirationTime: ge,
        sortIndex: -1
      }, oe > _e ? (X.sortIndex = oe, r(b, X), s(g) === null && X === s(b) && (q ? (B(Z), Z = -1) : q = !0, Ne(L, oe - _e))) : (X.sortIndex = ge, r(g, X), k || C || (k = !0, Q || (Q = !0, se()))), X;
    }, i.unstable_shouldYield = F, i.unstable_wrapCallback = function(X) {
      var te = w;
      return function() {
        var oe = w;
        w = te;
        try {
          return X.apply(this, arguments);
        } finally {
          w = oe;
        }
      };
    };
  })(Sd)), Sd;
}
var Og;
function _x() {
  return Og || (Og = 1, wd.exports = Sx()), wd.exports;
}
var _d = { exports: {} }, Ce = {};
var kg;
function Ex() {
  if (kg) return Ce;
  kg = 1;
  var i = /* @__PURE__ */ Symbol.for("react.transitional.element"), r = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), p = /* @__PURE__ */ Symbol.for("react.consumer"), y = /* @__PURE__ */ Symbol.for("react.context"), v = /* @__PURE__ */ Symbol.for("react.forward_ref"), g = /* @__PURE__ */ Symbol.for("react.suspense"), b = /* @__PURE__ */ Symbol.for("react.memo"), x = /* @__PURE__ */ Symbol.for("react.lazy"), m = /* @__PURE__ */ Symbol.for("react.activity"), w = /* @__PURE__ */ Symbol.for("react.view_transition"), C = Symbol.iterator;
  function k(_) {
    return _ === null || typeof _ != "object" ? null : (_ = C && _[C] || _["@@iterator"], typeof _ == "function" ? _ : null);
  }
  var q = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, D = Object.assign, E = {};
  function B(_, Y, ie) {
    this.props = _, this.context = Y, this.refs = E, this.updater = ie || q;
  }
  B.prototype.isReactComponent = {}, B.prototype.setState = function(_, Y) {
    if (typeof _ != "object" && typeof _ != "function" && _ != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, _, Y, "setState");
  }, B.prototype.forceUpdate = function(_) {
    this.updater.enqueueForceUpdate(this, _, "forceUpdate");
  };
  function I() {
  }
  I.prototype = B.prototype;
  function O(_, Y, ie) {
    this.props = _, this.context = Y, this.refs = E, this.updater = ie || q;
  }
  var L = O.prototype = new I();
  L.constructor = O, D(L, B.prototype), L.isPureReactComponent = !0;
  var Q = Array.isArray;
  function Z() {
  }
  var K = { H: null, A: null, T: null, S: null }, P = Object.prototype.hasOwnProperty;
  function F(_, Y, ie) {
    var ce = ie.ref;
    return {
      $$typeof: i,
      type: _,
      key: Y,
      ref: ce !== void 0 ? ce : null,
      props: ie
    };
  }
  function ee(_, Y) {
    return F(_.type, Y, _.props);
  }
  function se(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === i;
  }
  function Ee(_) {
    var Y = { "=": "=0", ":": "=2" };
    return "$" + _.replace(/[=:]/g, function(ie) {
      return Y[ie];
    });
  }
  var pe = /\/+/g;
  function Ne(_, Y) {
    return typeof _ == "object" && _ !== null && _.key != null ? Ee("" + _.key) : Y.toString(36);
  }
  function X(_) {
    switch (_.status) {
      case "fulfilled":
        return _.value;
      case "rejected":
        throw _.reason;
      default:
        switch (typeof _.status == "string" ? _.then(Z, Z) : (_.status = "pending", _.then(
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
  function te(_, Y, ie, ce, De) {
    var le = typeof _;
    (le === "undefined" || le === "boolean") && (_ = null);
    var we = !1;
    if (_ === null) we = !0;
    else
      switch (le) {
        case "bigint":
        case "string":
        case "number":
          we = !0;
          break;
        case "object":
          switch (_.$$typeof) {
            case i:
            case r:
              we = !0;
              break;
            case x:
              return we = _._init, te(
                we(_._payload),
                Y,
                ie,
                ce,
                De
              );
          }
      }
    if (we)
      return De = De(_), we = ce === "" ? "." + Ne(_, 0) : ce, Q(De) ? (ie = "", we != null && (ie = we.replace(pe, "$&/") + "/"), te(De, Y, ie, "", function(Ct) {
        return Ct;
      })) : De != null && (se(De) && (De = ee(
        De,
        ie + (De.key == null || _ && _.key === De.key ? "" : ("" + De.key).replace(
          pe,
          "$&/"
        ) + "/") + we
      )), Y.push(De)), 1;
    we = 0;
    var ae = ce === "" ? "." : ce + ":";
    if (Q(_))
      for (var fe = 0; fe < _.length; fe++)
        ce = _[fe], le = ae + Ne(ce, fe), we += te(
          ce,
          Y,
          ie,
          le,
          De
        );
    else if (fe = k(_), typeof fe == "function")
      for (_ = fe.call(_), fe = 0; !(ce = _.next()).done; )
        ce = ce.value, le = ae + Ne(ce, fe++), we += te(
          ce,
          Y,
          ie,
          le,
          De
        );
    else if (le === "object") {
      if (typeof _.then == "function")
        return te(
          X(_),
          Y,
          ie,
          ce,
          De
        );
      throw Y = String(_), Error(
        "Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(_).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return we;
  }
  function oe(_, Y, ie) {
    if (_ == null) return _;
    var ce = [], De = 0;
    return te(_, ce, "", "", function(le) {
      return Y.call(ie, le, De++);
    }), ce;
  }
  function _e(_) {
    if (_._status === -1) {
      var Y = _._result, ie = Y();
      ie.then(
        function(ce) {
          (_._status === 0 || _._status === -1) && (_._status = 1, _._result = ce, ie.status === void 0 && (ie.status = "fulfilled", ie.value = ce));
        },
        function(ce) {
          (_._status === 0 || _._status === -1) && (_._status = 2, _._result = ce, ie.status === void 0 && (ie.status = "rejected", ie.reason = ce));
        }
      ), _._status === -1 && (_._status = 0, _._result = ie);
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var ge = typeof reportError == "function" ? reportError : function(_) {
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
  function rt(_) {
    var Y = K.T, ie = {};
    ie.types = Y !== null ? Y.types : null, K.T = ie;
    try {
      var ce = _(), De = K.S;
      De !== null && De(ie, ce), typeof ce == "object" && ce !== null && typeof ce.then == "function" && ce.then(Z, ge);
    } catch (le) {
      ge(le);
    } finally {
      Y !== null && ie.types !== null && (Y.types = ie.types), K.T = Y;
    }
  }
  function zt(_) {
    var Y = K.T;
    if (Y !== null) {
      var ie = Y.types;
      ie === null ? Y.types = [_] : ie.indexOf(_) === -1 && ie.push(_);
    } else rt(zt.bind(null, _));
  }
  var Mt = {
    map: oe,
    forEach: function(_, Y, ie) {
      oe(
        _,
        function() {
          Y.apply(this, arguments);
        },
        ie
      );
    },
    count: function(_) {
      var Y = 0;
      return oe(_, function() {
        Y++;
      }), Y;
    },
    toArray: function(_) {
      return oe(_, function(Y) {
        return Y;
      }) || [];
    },
    only: function(_) {
      if (!se(_))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return _;
    }
  };
  return Ce.Activity = m, Ce.Children = Mt, Ce.Component = B, Ce.Fragment = s, Ce.Profiler = d, Ce.PureComponent = O, Ce.StrictMode = u, Ce.Suspense = g, Ce.ViewTransition = w, Ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = K, Ce.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(_) {
      return K.H.useMemoCache(_);
    }
  }, Ce.addTransitionType = zt, Ce.cache = function(_) {
    return function() {
      return _.apply(null, arguments);
    };
  }, Ce.cacheSignal = function() {
    return null;
  }, Ce.cloneElement = function(_, Y, ie) {
    if (_ == null)
      throw Error(
        "The argument must be a React element, but you passed " + _ + "."
      );
    var ce = D({}, _.props), De = _.key;
    if (Y != null)
      for (le in Y.key !== void 0 && (De = "" + Y.key), Y)
        !P.call(Y, le) || le === "key" || le === "__self" || le === "__source" || le === "ref" && Y.ref === void 0 || (ce[le] = Y[le]);
    var le = arguments.length - 2;
    if (le === 1) ce.children = ie;
    else if (1 < le) {
      for (var we = Array(le), ae = 0; ae < le; ae++)
        we[ae] = arguments[ae + 2];
      ce.children = we;
    }
    return F(_.type, De, ce);
  }, Ce.createContext = function(_) {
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
  }, Ce.createElement = function(_, Y, ie) {
    var ce, De = {}, le = null;
    if (Y != null)
      for (ce in Y.key !== void 0 && (le = "" + Y.key), Y)
        P.call(Y, ce) && ce !== "key" && ce !== "__self" && ce !== "__source" && (De[ce] = Y[ce]);
    var we = arguments.length - 2;
    if (we === 1) De.children = ie;
    else if (1 < we) {
      for (var ae = Array(we), fe = 0; fe < we; fe++)
        ae[fe] = arguments[fe + 2];
      De.children = ae;
    }
    if (_ && _.defaultProps)
      for (ce in we = _.defaultProps, we)
        De[ce] === void 0 && (De[ce] = we[ce]);
    return F(_, le, De);
  }, Ce.createRef = function() {
    return { current: null };
  }, Ce.forwardRef = function(_) {
    return { $$typeof: v, render: _ };
  }, Ce.isValidElement = se, Ce.lazy = function(_) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: _ },
      _init: _e
    };
  }, Ce.memo = function(_, Y) {
    return {
      $$typeof: b,
      type: _,
      compare: Y === void 0 ? null : Y
    };
  }, Ce.startTransition = rt, Ce.unstable_useCacheRefresh = function() {
    return K.H.useCacheRefresh();
  }, Ce.use = function(_) {
    return K.H.use(_);
  }, Ce.useActionState = function(_, Y, ie) {
    return K.H.useActionState(_, Y, ie);
  }, Ce.useCallback = function(_, Y) {
    return K.H.useCallback(_, Y);
  }, Ce.useContext = function(_) {
    return K.H.useContext(_);
  }, Ce.useDebugValue = function() {
  }, Ce.useDeferredValue = function(_, Y) {
    return K.H.useDeferredValue(_, Y);
  }, Ce.useEffect = function(_, Y) {
    return K.H.useEffect(_, Y);
  }, Ce.useEffectEvent = function(_) {
    return K.H.useEffectEvent(_);
  }, Ce.useId = function() {
    return K.H.useId();
  }, Ce.useImperativeHandle = function(_, Y, ie) {
    return K.H.useImperativeHandle(_, Y, ie);
  }, Ce.useInsertionEffect = function(_, Y) {
    return K.H.useInsertionEffect(_, Y);
  }, Ce.useLayoutEffect = function(_, Y) {
    return K.H.useLayoutEffect(_, Y);
  }, Ce.useMemo = function(_, Y) {
    return K.H.useMemo(_, Y);
  }, Ce.useOptimistic = function(_, Y) {
    return K.H.useOptimistic(_, Y);
  }, Ce.useReducer = function(_, Y, ie) {
    return K.H.useReducer(_, Y, ie);
  }, Ce.useRef = function(_) {
    return K.H.useRef(_);
  }, Ce.useState = function(_) {
    return K.H.useState(_);
  }, Ce.useSyncExternalStore = function(_, Y, ie) {
    return K.H.useSyncExternalStore(
      _,
      Y,
      ie
    );
  }, Ce.useTransition = function() {
    return K.H.useTransition();
  }, Ce.version = "19.3.1", Ce;
}
var Mg;
function Fo() {
  return Mg || (Mg = 1, _d.exports = Ex()), _d.exports;
}
var Ed = { exports: {} }, rn = {};
var Rg;
function Tx() {
  if (Rg) return rn;
  Rg = 1;
  var i = Fo();
  function r(x) {
    var m = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var w = 2; w < arguments.length; w++)
        m += "&args[]=" + encodeURIComponent(arguments[w]);
    }
    return "Minified React error #" + x + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  function v(x, m, w) {
    var C = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: C == null ? null : C === y ? y : "" + C,
      children: x,
      containerInfo: m,
      implementation: w
    };
  }
  var g = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function b(x, m) {
    if (x === "font") return "";
    if (typeof m == "string")
      return m === "use-credentials" ? m : "";
  }
  return rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, rn.browser = function(x) {
    return { $$typeof: p, _reason: x };
  }, rn.createPortal = function(x, m) {
    var w = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11)
      throw Error(r(299));
    return v(x, m, null, w);
  }, rn.flushSync = function(x) {
    var m = g.T, w = u.p;
    try {
      if (g.T = null, u.p = 2, x) return x();
    } finally {
      g.T = m, u.p = w, u.d.f();
    }
  }, rn.preconnect = function(x, m) {
    typeof x == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, u.d.C(x, m));
  }, rn.prefetchDNS = function(x) {
    typeof x == "string" && u.d.D(x);
  }, rn.preinit = function(x, m) {
    if (typeof x == "string" && m && typeof m.as == "string") {
      var w = m.as, C = b(w, m.crossOrigin), k = typeof m.integrity == "string" ? m.integrity : void 0, q = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
      w === "style" ? u.d.S(
        x,
        typeof m.precedence == "string" ? m.precedence : void 0,
        {
          crossOrigin: C,
          integrity: k,
          fetchPriority: q
        }
      ) : w === "script" && u.d.X(x, {
        crossOrigin: C,
        integrity: k,
        fetchPriority: q,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0
      });
    }
  }, rn.preinitModule = function(x, m) {
    if (typeof x == "string")
      if (typeof m == "object" && m !== null) {
        if (m.as == null || m.as === "script") {
          var w = b(
            m.as,
            m.crossOrigin
          );
          u.d.M(x, {
            crossOrigin: w,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
          });
        }
      } else m == null && u.d.M(x);
  }, rn.preload = function(x, m) {
    if (typeof x == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
      var w = m.as, C = b(w, m.crossOrigin);
      u.d.L(x, w, {
        crossOrigin: C,
        integrity: typeof m.integrity == "string" ? m.integrity : void 0,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0,
        type: typeof m.type == "string" ? m.type : void 0,
        fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
        referrerPolicy: typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
        imageSrcSet: typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
        imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
        media: typeof m.media == "string" ? m.media : void 0
      });
    }
  }, rn.preloadModule = function(x, m) {
    if (typeof x == "string")
      if (m) {
        var w = b(m.as, m.crossOrigin);
        u.d.m(x, {
          as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
          crossOrigin: w,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
        });
      } else u.d.m(x);
  }, rn.requestFormReset = function(x) {
    u.d.r(x);
  }, rn.unstable_batchedUpdates = function(x, m) {
    return x(m);
  }, rn.useFormState = function(x, m, w) {
    return g.H.useFormState(x, m, w);
  }, rn.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, rn.version = "19.3.1", rn;
}
var Dg;
function N2() {
  if (Dg) return Ed.exports;
  Dg = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (r) {
        console.error(r);
      }
  }
  return i(), Ed.exports = Tx(), Ed.exports;
}
var Ug;
function zx() {
  if (Ug) return Uo;
  Ug = 1;
  var i = _x(), r = Fo(), s = N2();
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
  function g(e) {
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
          if (o === n) return g(l), e;
          if (o === a) return g(l), t;
          o = o.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== a.return) n = l, a = o;
      else {
        for (var f = !1, h = l.child; h; ) {
          if (h === n) {
            f = !0, n = l, a = o;
            break;
          }
          if (h === a) {
            f = !0, a = l, n = o;
            break;
          }
          h = h.sibling;
        }
        if (!f) {
          for (h = o.child; h; ) {
            if (h === n) {
              f = !0, n = o, a = l;
              break;
            }
            if (h === a) {
              f = !0, a = o, n = l;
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
  function m(e, t, n, a, l, o) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, l, o) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && m(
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
  function C(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function k(e) {
    var t = [null, null], n = w(e);
    return n === null || q(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function q(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && q(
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
  function D(e) {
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
  var E = null, B = null;
  function I(e, t, n) {
    return e === n ? !0 : e === t ? (E = e, !0) : !1;
  }
  function O(e, t, n) {
    return e === n ? (B = e, !1) : e === t ? (B !== null && (E = e), !0) : !1;
  }
  function L(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Q(e, t, n) {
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
  var Z = Object.assign, K = /* @__PURE__ */ Symbol.for("react.element"), P = /* @__PURE__ */ Symbol.for("react.transitional.element"), F = /* @__PURE__ */ Symbol.for("react.portal"), ee = /* @__PURE__ */ Symbol.for("react.fragment"), se = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ee = /* @__PURE__ */ Symbol.for("react.profiler"), pe = /* @__PURE__ */ Symbol.for("react.consumer"), Ne = /* @__PURE__ */ Symbol.for("react.context"), X = /* @__PURE__ */ Symbol.for("react.forward_ref"), te = /* @__PURE__ */ Symbol.for("react.suspense"), oe = /* @__PURE__ */ Symbol.for("react.suspense_list"), _e = /* @__PURE__ */ Symbol.for("react.memo"), ge = /* @__PURE__ */ Symbol.for("react.lazy"), rt = /* @__PURE__ */ Symbol.for("react.activity"), zt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Mt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), _ = /* @__PURE__ */ Symbol.for("react.view_transition"), Y = /* @__PURE__ */ Symbol.for("react.recoverable"), ie = Symbol.iterator;
  function ce(e) {
    return e === null || typeof e != "object" ? null : (e = ie && e[ie] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var De = /* @__PURE__ */ Symbol.for("react.client.reference");
  function le(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === De ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ee:
        return "Fragment";
      case Ee:
        return "Profiler";
      case se:
        return "StrictMode";
      case te:
        return "Suspense";
      case oe:
        return "SuspenseList";
      case rt:
        return "Activity";
      case _:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case F:
          return "Portal";
        case Ne:
          return e.displayName || "Context";
        case pe:
          return (e._context.displayName || "Context") + ".Consumer";
        case X:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case _e:
          return t = e.displayName || null, t !== null ? t : le(e.type) || "Memo";
        case ge:
          t = e._payload, e = e._init;
          try {
            return le(e(t));
          } catch {
          }
      }
    return null;
  }
  var we = Array.isArray, ae = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, fe = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ct = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ae = [], Ve = -1;
  function Ge(e) {
    return { current: e };
  }
  function Be(e) {
    0 > Ve || (e.current = Ae[Ve], Ae[Ve] = null, Ve--);
  }
  function Oe(e, t) {
    Ve++, Ae[Ve] = e.current, e.current = t;
  }
  var ve = Ge(null), Ke = Ge(null), ye = Ge(null), ot = Ge(null);
  function vt(e, t) {
    switch (Oe(ye, t), Oe(Ke, e), Oe(ve, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Hm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Hm(t), e = Bm(t, e);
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
    Be(ve), Oe(ve, e);
  }
  function Nt() {
    Be(ve), Be(Ke), Be(ye);
  }
  function ne(e) {
    var t = e.memoizedState;
    t !== null && (Tr._currentValue = t.memoizedState, Oe(ot, e)), t = ve.current;
    var n = Bm(t, e.type);
    t !== n && (Oe(Ke, e), Oe(ve, n));
  }
  function ue(e) {
    Ke.current === e && (Be(ve), Be(Ke)), ot.current === e && (Be(ot), Tr._currentValue = Ct);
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
                } catch (W) {
                  var N = W;
                }
                Reflect.construct(e, [], G);
              } else {
                try {
                  G.call();
                } catch (W) {
                  N = W;
                }
                G = !1;
                try {
                  var R = Object.getOwnPropertyDescriptor(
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
                  G && (R !== void 0 ? Object.defineProperty(e.prototype, "props", R) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (W) {
                N = W;
              }
              (G = e()) && typeof G.catch == "function" && G.catch(function() {
              });
            }
          } catch (W) {
            if (W && N && typeof W.stack == "string")
              return [W.stack, N.stack];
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
      var o = a.DetermineComponentFrameRoot(), f = o[0], h = o[1];
      if (f && h) {
        var S = f.split(`
`), A = h.split(`
`);
        for (l = a = 0; a < S.length && !S[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; l < A.length && !A[l].includes(
          "DetermineComponentFrameRoot"
        ); )
          l++;
        if (a === S.length || l === A.length)
          for (a = S.length - 1, l = A.length - 1; 1 <= a && 0 <= l && S[a] !== A[l]; )
            l--;
        for (; 1 <= a && 0 <= l; a--, l--)
          if (S[a] !== A[l]) {
            if (a !== 1 || l !== 1)
              do
                if (a--, l--, 0 > l || S[a] !== A[l]) {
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
  function na(e) {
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
  var Ra = Object.prototype.hasOwnProperty, Ki = i.unstable_scheduleCallback, ii = i.unstable_cancelCallback, li = i.unstable_shouldYield, qr = i.unstable_requestPaint, It = i.unstable_now, Rl = i.unstable_getCurrentPriorityLevel, ma = i.unstable_ImmediatePriority, Dl = i.unstable_UserBlockingPriority, yn = i.unstable_NormalPriority, ns = i.unstable_LowPriority, Lr = i.unstable_IdlePriority, as = i.log, is = i.unstable_setDisableYieldValue, ri = null, un = null;
  function Rt(e) {
    if (typeof as == "function" && is(e), un && typeof un.setStrictMode == "function")
      try {
        un.setStrictMode(ri, e);
      } catch {
      }
  }
  var Xt = Math.clz32 ? Math.clz32 : ui, oi = Math.log, si = Math.LN2;
  function ui(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (oi(e) / si | 0) | 0;
  }
  var Da = 256, ga = 262144, aa = 4194304;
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
  function ia(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var l = 0, o = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var h = a & 134217727;
    return h !== 0 ? (a = h & ~o, a !== 0 ? l = Ua(a) : (f &= h, f !== 0 ? l = Ua(f) : n || (n = h & ~e, n !== 0 && (l = Ua(n))))) : (h = a & ~o, h !== 0 ? l = Ua(h) : f !== 0 ? l = Ua(f) : n || (n = a & ~e, n !== 0 && (l = Ua(n)))), l === 0 ? 0 : t !== 0 && t !== l && (t & o) === 0 && (o = l & -l, n = t & -t, o >= n || o === 32 && (n & 4194048) !== 0) ? t : l;
  }
  function la(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function ci(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Xt(n), l = 1 << a;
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
  function ra() {
    var e = aa;
    return aa <<= 1, (aa & 62914560) === 0 && (aa = 4194304), e;
  }
  function Ul(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ha(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Hl(e, t, n, a, l, o) {
    var f = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var h = e.entanglements, S = e.expirationTimes, A = e.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var H = 31 - Xt(n), G = 1 << H;
      h[H] = 0, S[H] = -1;
      var N = A[H];
      if (N !== null)
        for (A[H] = null, H = 0; H < N.length; H++) {
          var R = N[H];
          R !== null && (R.lane &= -536870913);
        }
      n &= ~G;
    }
    a !== 0 && oa(e, a, 0), o !== 0 && l === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(f & ~t));
  }
  function oa(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Xt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function Bl(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - Xt(n), l = 1 << a;
      l & t | e[a] & t && (e[a] |= t), n &= ~l;
    }
  }
  function Ji(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : fi(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function fi(e) {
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
    var e = fe.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : wg(e.type));
  }
  function $i(e, t) {
    var n = fe.p;
    try {
      return fe.p = e, t();
    } finally {
      fe.p = n;
    }
  }
  var Ot = Math.random().toString(36).slice(2), _t = "__reactFiber$" + Ot, Ft = "__reactProps$" + Ot, Nn = "__reactContainer$" + Ot, Vr = "__reactEvents$" + Ot, ql = "__reactListeners$" + Ot, Ll = "__reactHandles$" + Ot, di = "__reactResources$" + Ot, Ii = "__reactMarker$" + Ot, Yl = "__reactLoad$" + Ot;
  function Vl(e) {
    delete e[_t], delete e[Ft], delete e[ql], delete e[Ll];
  }
  function sa(e) {
    var t;
    if (t = e[_t]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Nn] || n[_t]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = tg(e); e !== null; ) {
            if (n = e[_t]) return n;
            e = tg(e);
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
  function J(e) {
    var t = e[di];
    return t || (t = e[di] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function $(e) {
    e[Ii] = !0;
  }
  function he(e) {
    e[Yl] = void 0;
  }
  var je = /* @__PURE__ */ new Set(), Te = {};
  function Ue(e, t) {
    st(e, t), st(e + "Capture", t);
  }
  function st(e, t) {
    for (Te[e] = t, e = 0; e < t.length; e++)
      je.add(t[e]);
  }
  var et = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), xe = {}, ke = {};
  function Ie(e) {
    return Ra.call(ke, e) ? !0 : Ra.call(xe, e) ? !1 : et.test(e) ? ke[e] = !0 : (xe[e] = !0, !1);
  }
  var be = !1;
  function Yt() {
    var e = be;
    return be = !1, e;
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
  function Dt(e, t, n, a) {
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
  function Ut(e) {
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
  function Gl(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Gr(e, t, n) {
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
      var t = Gl(e) ? "checked" : "value";
      e._valueTracker = Gr(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Xl(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = Gl(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var ls = /[\n"\\]/g;
  function gt(e) {
    return e.replace(
      ls,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function cn(e, t, n, a, l, o, f, h) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ut(t)) : e.value !== "" + Ut(t) && (e.value = "" + Ut(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? f === "number" && e.value == t ? Ql(e, Ut(e.value)) : Ql(e, Ut(t)) : n != null ? Ql(e, Ut(n)) : a != null && e.removeAttribute("value"), l == null && o != null && (e.defaultChecked = !!o), l != null && (e.checked = l && typeof l != "function" && typeof l != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + Ut(h) : e.removeAttribute("name");
  }
  function pi(e, t, n, a, l, o, f, h) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), t != null || n != null) {
      if (!(o !== "submit" && o !== "reset" || t != null)) {
        Ba(e);
        return;
      }
      n = n != null ? "" + Ut(n) : "", t = t != null ? "" + Ut(t) : n, h || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? l, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = h ? e.checked : !!a, e.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), Ba(e);
  }
  function Ql(e, t) {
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
      for (n = "" + Ut(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, a && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Zl(e, t, n) {
    if (t != null && (t = "" + Ut(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Ut(n) : "";
  }
  function An(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(u(92));
        if (we(a)) {
          if (1 < a.length) throw Error(u(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = Ut(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), Ba(e);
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
  var hi = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Xr(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || hi.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function On(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(u(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", be = !0);
      for (var l in t)
        a = t[l], t.hasOwnProperty(l) && n[l] !== a && (Xr(e, l, a), be = !0);
    } else
      for (var o in t)
        t.hasOwnProperty(o) && Xr(e, o, t[o]);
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
  var Qr = /* @__PURE__ */ new Map([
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
  ]), Zr = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Wt(e) {
    return Zr.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function pn() {
  }
  var Pi = null;
  function el(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Je = null, Qt = null;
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
              'input[name="' + gt(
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
              a = n[t], a.form === e.form && Xl(a);
          }
          break e;
        case "textarea":
          Zl(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && bn(e, !!n.multiple, t, !1);
      }
    }
  }
  var kn = !1;
  function tl(e, t, n) {
    if (kn) return e(t, n);
    kn = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (kn = !1, (Je !== null || Qt !== null) && (lu(), Je && (t = Je, e = Qt, Qt = Je = null, Xn(t), e)))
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
      var Kr = {};
      Object.defineProperty(Kr, "passive", {
        get: function() {
          nl = !0;
        }
      }), window.addEventListener("test", Kr, Kr), window.removeEventListener("test", Kr, Kr);
    } catch {
      nl = !1;
    }
  var mi = null, nc = null, rs = null;
  function M0() {
    if (rs) return rs;
    var e, t = nc, n = t.length, a, l = "value" in mi ? mi.value : mi.textContent, o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var f = n - e;
    for (a = 1; a <= f && t[n - a] === l[o - a]; a++) ;
    return rs = l.slice(e, 1 < a ? 1 - a : void 0);
  }
  function os(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ss() {
    return !0;
  }
  function R0() {
    return !1;
  }
  function hn(e) {
    function t(n, a, l, o, f) {
      this._reactName = n, this._targetInst = l, this.type = a, this.nativeEvent = o, this.target = f, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (n = e[h], this[h] = n ? n(o) : o[h]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? ss : R0, this.isPropagationStopped = R0, this;
    }
    return Z(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ss);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ss);
      },
      persist: function() {
      },
      isPersistent: ss
    }), t;
  }
  var gi = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, us = hn(gi), Jr = Z({}, gi, { view: 0, detail: 0 }), Yy = hn(Jr), ac, ic, $r, cs = Z({}, Jr, {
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
    getModifierState: rc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== $r && ($r && e.type === "mousemove" ? (ac = e.screenX - $r.screenX, ic = e.screenY - $r.screenY) : ic = ac = 0, $r = e), ac);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : ic;
    }
  }), D0 = hn(cs), Vy = Z({}, cs, { dataTransfer: 0 }), Gy = hn(Vy), Xy = Z({}, Jr, { relatedTarget: 0 }), lc = hn(Xy), Qy = Z({}, gi, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Zy = hn(Qy), Ky = Z({}, gi, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Jy = hn(Ky), $y = Z({}, gi, { data: 0 }), U0 = hn($y), Iy = {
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
  }, Fy = {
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
  }, Wy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Py(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Wy[e]) ? !!t[e] : !1;
  }
  function rc() {
    return Py;
  }
  var e1 = Z({}, Jr, {
    key: function(e) {
      if (e.key) {
        var t = Iy[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = os(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Fy[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: rc,
    charCode: function(e) {
      return e.type === "keypress" ? os(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? os(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), t1 = hn(e1), n1 = Z({}, cs, {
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
  }), H0 = hn(n1), a1 = Z({}, gi, { submitter: 0 }), i1 = hn(a1), l1 = Z({}, Jr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: rc
  }), r1 = hn(l1), o1 = Z({}, gi, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), s1 = hn(o1), u1 = Z({}, cs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), c1 = hn(u1), f1 = Z({}, gi, {
    newState: 0,
    oldState: 0,
    source: 0
  }), d1 = hn(f1), p1 = [9, 13, 27, 32], oc = Pt && "CompositionEvent" in window, Ir = null;
  Pt && "documentMode" in document && (Ir = document.documentMode);
  var h1 = Pt && "TextEvent" in window && !Ir, B0 = Pt && (!oc || Ir && 8 < Ir && 11 >= Ir), q0 = " ", L0 = !1;
  function Y0(e, t) {
    switch (e) {
      case "keyup":
        return p1.indexOf(t.keyCode) !== -1;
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
  function V0(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Kl = !1;
  function m1(e, t) {
    switch (e) {
      case "compositionend":
        return V0(t);
      case "keypress":
        return t.which !== 32 ? null : (L0 = !0, q0);
      case "textInput":
        return e = t.data, e === q0 && L0 ? null : e;
      default:
        return null;
    }
  }
  function g1(e, t) {
    if (Kl)
      return e === "compositionend" || !oc && Y0(e, t) ? (e = M0(), rs = nc = mi = null, Kl = !1, e) : null;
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
        return B0 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var v1 = {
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
  function G0(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!v1[e.type] : t === "textarea";
  }
  function X0(e, t, n, a) {
    Je ? Qt ? Qt.push(a) : Qt = [a] : Je = a, t = fu(t, "onChange"), 0 < t.length && (n = new us(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var Fr = null, Wr = null;
  function y1(e) {
    Om(e, 0);
  }
  function fs(e) {
    var t = U(e);
    if (Xl(t)) return e;
  }
  function Q0(e, t) {
    if (e === "change") return t;
  }
  var Z0 = !1;
  if (Pt) {
    var sc;
    if (Pt) {
      var uc = "oninput" in document;
      if (!uc) {
        var K0 = document.createElement("div");
        K0.setAttribute("oninput", "return;"), uc = typeof K0.oninput == "function";
      }
      sc = uc;
    } else sc = !1;
    Z0 = sc && (!document.documentMode || 9 < document.documentMode);
  }
  function J0() {
    Fr && (Fr.detachEvent("onpropertychange", $0), Wr = Fr = null);
  }
  function $0(e) {
    if (e.propertyName === "value" && fs(Wr)) {
      var t = [];
      X0(
        t,
        Wr,
        e,
        el(e)
      ), tl(y1, t);
    }
  }
  function b1(e, t, n) {
    e === "focusin" ? (J0(), Fr = t, Wr = n, Fr.attachEvent("onpropertychange", $0)) : e === "focusout" && J0();
  }
  function x1(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return fs(Wr);
  }
  function w1(e, t) {
    if (e === "click") return fs(t);
  }
  function S1(e, t) {
    if (e === "input" || e === "change")
      return fs(t);
  }
  function _1(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Mn = typeof Object.is == "function" ? Object.is : _1;
  function Pr(e, t) {
    if (Mn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var l = n[a];
      if (!Ra.call(t, l) || !Mn(e[l], t[l]))
        return !1;
    }
    return !0;
  }
  function cc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function I0(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function F0(e, t) {
    var n = I0(e);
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
      n = I0(n);
    }
  }
  function W0(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? W0(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function P0(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = cc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = cc(e.document);
    }
    return t;
  }
  function fc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var E1 = Pt && "documentMode" in document && 11 >= document.documentMode, Jl = null, dc = null, eo = null, pc = !1;
  function ep(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    pc || Jl == null || Jl !== cc(a) || (a = Jl, "selectionStart" in a && fc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), eo && Pr(eo, a) || (eo = a, a = fu(dc, "onSelect"), 0 < a.length && (t = new us(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = Jl)));
  }
  function al(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var $l = {
    animationend: al("Animation", "AnimationEnd"),
    animationiteration: al("Animation", "AnimationIteration"),
    animationstart: al("Animation", "AnimationStart"),
    transitionrun: al("Transition", "TransitionRun"),
    transitionstart: al("Transition", "TransitionStart"),
    transitioncancel: al("Transition", "TransitionCancel"),
    transitionend: al("Transition", "TransitionEnd")
  }, hc = {}, tp = {};
  Pt && (tp = document.createElement("div").style, "AnimationEvent" in window || (delete $l.animationend.animation, delete $l.animationiteration.animation, delete $l.animationstart.animation), "TransitionEvent" in window || delete $l.transitionend.transition);
  function il(e) {
    if (hc[e]) return hc[e];
    if (!$l[e]) return e;
    var t = $l[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in tp)
        return hc[e] = t[n];
    return e;
  }
  var np = il("animationend"), ap = il("animationiteration"), ip = il("animationstart"), T1 = il("transitionrun"), z1 = il("transitionstart"), C1 = il("transitioncancel"), lp = il("transitionend"), rp = /* @__PURE__ */ new Map(), mc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  mc.push("scrollEnd");
  function ua(e, t) {
    rp.set(e, t), Ue(t, [e]);
  }
  var N1 = 0;
  function La(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = pa.identifierPrefix;
    var n = N1++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function op(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = mr;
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
  function Ya(e, t) {
    return e = op(e), t = op(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var ds = typeof reportError == "function" ? reportError : function(e) {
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
  }, Qn = [], Il = 0, gc = 0;
  function ps() {
    for (var e = Il, t = gc = Il = 0; t < e; ) {
      var n = Qn[t];
      Qn[t++] = null;
      var a = Qn[t];
      Qn[t++] = null;
      var l = Qn[t];
      Qn[t++] = null;
      var o = Qn[t];
      if (Qn[t++] = null, a !== null && l !== null) {
        var f = a.pending;
        f === null ? l.next = l : (l.next = f.next, f.next = l), a.pending = l;
      }
      o !== 0 && sp(n, l, o);
    }
  }
  function hs(e, t, n, a) {
    Qn[Il++] = e, Qn[Il++] = t, Qn[Il++] = n, Qn[Il++] = a, gc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function vc(e, t, n, a) {
    return hs(e, t, n, a), ms(e);
  }
  function ll(e, t) {
    return hs(e, null, null, t), ms(e);
  }
  function sp(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var l = !1, o = e.return; o !== null; )
      o.childLanes |= n, a = o.alternate, a !== null && (a.childLanes |= n), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (l = !0)), e = o, o = o.return;
    return e.tag === 3 ? (o = e.stateNode, l && t !== null && (l = 31 - Xt(n), e = o.hiddenUpdates, a = e[l], a === null ? e[l] = [t] : a.push(t), t.lane = n | 536870912), o) : null;
  }
  function ms(e) {
    if (50 < _o)
      throw _o = 0, iu = null, Error(u(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Fl = {};
  function j1(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xn(e, t, n, a) {
    return new j1(e, t, n, a);
  }
  function yc(e) {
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
  function up(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function gs(e, t, n, a, l, o) {
    var f = 0;
    if (a = e, typeof a == "function") yc(a) && (f = 1);
    else if (typeof a == "string")
      f = ax(
        e,
        n,
        ve.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case rt:
          return e = xn(31, n, t, l), e.elementType = rt, e.lanes = o, e;
        case ee:
          return rl(n.children, l, o, t);
        case se:
          f = 8, l |= 24;
          break;
        case Ee:
          return e = xn(12, n, t, l | 2), e.elementType = Ee, e.lanes = o, e;
        case te:
          return e = xn(13, n, t, l), e.elementType = te, e.lanes = o, e;
        case oe:
          return e = xn(19, n, t, l), e.elementType = oe, e.lanes = o, e;
        case zt:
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
              case Ne:
                f = 10;
                break e;
              case pe:
                f = 9;
                break e;
              case X:
                f = 11;
                break e;
              case _e:
                f = 14;
                break e;
              case ge:
                f = 16, a = null;
                break e;
            }
          f = 29, n = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = xn(f, n, t, l), t.elementType = e, t.type = a, t.lanes = o, t;
  }
  function rl(e, t, n, a) {
    return e = xn(7, e, a, t), e.lanes = n, e;
  }
  function bc(e, t, n) {
    return e = xn(6, e, null, t), e.lanes = n, e;
  }
  function cp(e) {
    var t = xn(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function xc(e, t, n) {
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
  var fp = /* @__PURE__ */ new WeakMap();
  function Zn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = fp.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: na(t)
      }, fp.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: na(t)
    };
  }
  var Wl = [], Pl = 0, vs = null, to = 0, Kn = [], Jn = 0, vi = null, va = 1, ya = "";
  function Ga(e, t) {
    Wl[Pl++] = to, Wl[Pl++] = vs, vs = e, to = t;
  }
  function dp(e, t, n) {
    Kn[Jn++] = va, Kn[Jn++] = ya, Kn[Jn++] = vi, vi = e;
    var a = va;
    e = ya;
    var l = 32 - Xt(a) - 1;
    a &= ~(1 << l), n += 1;
    var o = 32 - Xt(t) + l;
    if (30 < o) {
      var f = l - l % 5;
      o = (a & (1 << f) - 1).toString(32), a >>= f, l -= f, va = 1 << 32 - Xt(t) + l | n << l | a, ya = o + e;
    } else
      va = 1 << o | n << l | a, ya = e;
  }
  function ys(e) {
    e.return !== null && (Ga(e, 1), dp(e, 1, 0));
  }
  function wc(e) {
    for (; e === vs; )
      vs = Wl[--Pl], Wl[Pl] = null, to = Wl[--Pl], Wl[Pl] = null;
    for (; e === vi; )
      vi = Kn[--Jn], Kn[Jn] = null, ya = Kn[--Jn], Kn[Jn] = null, va = Kn[--Jn], Kn[Jn] = null;
  }
  function pp(e, t) {
    Kn[Jn++] = va, Kn[Jn++] = ya, Kn[Jn++] = vi, va = t.id, ya = t.overflow, vi = e;
  }
  var Zt = null, pt = null, He = !1, yi = null, $n = !1, Sc = Error(u(519));
  function bi(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw no(Zn(t, e)), Sc;
  }
  function hp(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[_t] = e, t[Ft] = a, n) {
      case "dialog":
        Le("cancel", t), Le("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Le("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < To.length; n++)
          Le(To[n], t);
        break;
      case "source":
        Le("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Le("error", t), Le("load", t);
        break;
      case "details":
        Le("toggle", t);
        break;
      case "input":
        Le("invalid", t), pi(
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
        Le("invalid", t);
        break;
      case "textarea":
        Le("invalid", t), An(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || Dm(t.textContent, n) ? (a.popover != null && (Le("beforetoggle", t), Le("toggle", t)), a.onScroll != null && Le("scroll", t), a.onScrollEnd != null && Le("scrollend", t), a.onClick != null && (t.onclick = pn), t = !0) : t = !1, t || bi(e, !0);
  }
  function bs(e) {
    for (Zt = e.return; Zt; )
      switch (Zt.tag) {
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
          Zt = Zt.return;
      }
  }
  function er(e) {
    if (e !== Zt) return !1;
    if (!He) return bs(e), He = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Pf(e.type, e.memoizedProps)), n = !n), n && pt && bi(e), bs(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      pt = eg(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      pt = eg(e);
    } else
      t === 27 ? (t = pt, Di(e.type) ? (e = sd, sd = null, pt = e) : pt = t) : pt = Zt ? Fn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ol() {
    pt = Zt = null, He = !1;
  }
  function _c() {
    var e = yi;
    return e !== null && (_n === null ? _n = e : _n.push.apply(
      _n,
      e
    ), yi = null), e;
  }
  function no(e) {
    yi === null ? yi = [e] : yi.push(e);
  }
  var Ec = Ge(null), sl = null, Xa = null;
  function xi(e, t, n) {
    Oe(Ec, t._currentValue), t._currentValue = n;
  }
  function Qa(e) {
    e._currentValue = Ec.current, Be(Ec);
  }
  function xs(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Tc(e, t, n, a) {
    var l = e.child;
    for (l !== null && (l.return = e); l !== null; ) {
      var o = l.dependencies;
      if (o !== null) {
        var f = l.child;
        o = o.firstContext;
        e: for (; o !== null; ) {
          var h = o;
          o = l;
          for (var S = 0; S < t.length; S++)
            if (h.context === t[S]) {
              o.lanes |= n, h = o.alternate, h !== null && (h.lanes |= n), xs(
                o.return,
                n,
                e
              ), a || (f = null);
              break e;
            }
          o = h.next;
        }
      } else if (l.tag === 18) {
        if (f = l.return, f === null) throw Error(u(341));
        f.lanes |= n, o = f.alternate, o !== null && (o.lanes |= n), xs(f, n, e), f = null;
      } else
        l.tag === 13 && l.memoizedState !== null && l.memoizedState.dehydrated === null ? (l.lanes |= n, f = l.alternate, f !== null && (f.lanes |= n), xs(
          l.return,
          n,
          e
        ), f = l.child, f = f !== null ? f.sibling : null) : f = l.child;
      if (f !== null) f.return = l;
      else
        for (f = l; f !== null; ) {
          if (f === e) {
            f = null;
            break;
          }
          if (l = f.sibling, l !== null) {
            l.return = f.return, f = l;
            break;
          }
          f = f.return;
        }
      l = f;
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
        var f = l.alternate;
        if (f === null) throw Error(u(387));
        if (f = f.memoizedProps, f !== null) {
          var h = l.type;
          Mn(l.pendingProps.value, f.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (l === ot.current) {
        if (f = l.alternate, f === null) throw Error(u(387));
        f.memoizedState.memoizedState !== l.memoizedState.memoizedState && (e !== null ? e.push(Tr) : e = [Tr]);
      }
      l = l.return;
    }
    return e !== null && Tc(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function ws(e) {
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
  function cl(e) {
    sl = e, Xa = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function en(e) {
    return mp(sl, e);
  }
  function Ss(e, t) {
    return sl === null && cl(e), mp(e, t);
  }
  function mp(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Xa === null) {
      if (e === null) throw Error(u(308));
      Xa = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Xa = Xa.next = t;
    return n;
  }
  var A1 = typeof AbortController < "u" ? AbortController : function() {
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
  }, O1 = i.unstable_scheduleCallback, k1 = i.unstable_NormalPriority, Ht = {
    $$typeof: Ne,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function zc() {
    return {
      controller: new A1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function ao(e) {
    e.refCount--, e.refCount === 0 && O1(k1, function() {
      e.controller.abort();
    });
  }
  function gp(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var io = null;
  function M1(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var lo = null, Cc = 0, fl = 0, tr = null;
  function R1(e, t) {
    if (lo === null) {
      var n = lo = [];
      Cc = 0, fl = Xf(), tr = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Cc++, t.then(vp, vp), t;
  }
  function vp() {
    if (--Cc === 0 && (io = null, lo !== null)) {
      tr !== null && (tr.status = "fulfilled");
      var e = lo;
      lo = null, fl = 0, tr = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function D1(e, t) {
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
  var yp = ae.S;
  ae.S = function(e, t) {
    if (cm = It(), typeof t == "object" && t !== null && typeof t.then == "function" && R1(e, t), io !== null)
      for (var n = br; n !== null; )
        gp(n, io), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = br; a !== null; )
        gp(a, n), a = a.next;
      if (fl !== 0) {
        a = io, a === null && (a = io = []);
        for (var l = 0; l < n.length; l++) {
          var o = n[l];
          a.indexOf(o) === -1 && a.push(o);
        }
      }
    }
    yp !== null && yp(e, t);
  };
  var dl = Ge(null);
  function Nc() {
    var e = dl.current;
    return e !== null ? e : dt.pooledCache;
  }
  function _s(e, t) {
    t === null ? Oe(dl, dl.current) : Oe(dl, t.pool);
  }
  function bp() {
    var e = Nc();
    return e === null ? null : { parent: Ht._currentValue, pool: e };
  }
  var nr = Error(u(460)), jc = Error(u(474)), Es = Error(u(542)), Ts = { then: function() {
  } };
  function xp(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function wp(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(pn, pn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, _p(e), e === void 0 && !("reason" in t) ? Error(u(600)) : e;
      default:
        if (typeof t.status == "string") t.then(pn, pn);
        else {
          if (e = dt, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, _p(e), e;
        }
        throw hl = t, nr;
    }
  }
  function pl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (hl = n, nr) : n;
    }
  }
  var hl = null;
  function Sp() {
    if (hl === null) throw Error(u(459));
    var e = hl;
    return hl = null, e;
  }
  function _p(e) {
    if (e === nr || e === Es)
      throw Error(u(483));
  }
  var ar = null, ro = 0;
  function zs(e) {
    var t = ro;
    return ro += 1, ar === null && (ar = []), wp(ar, e, t);
  }
  function wi(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Cs(e, t) {
    throw t.$$typeof === K ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Ep(e) {
    function t(j, z) {
      if (e) {
        var M = j.deletions;
        M === null ? (j.deletions = [z], j.flags |= 16) : M.push(z);
      }
    }
    function n(j, z) {
      if (!e) return null;
      for (; z !== null; )
        t(j, z), z = z.sibling;
      return null;
    }
    function a(j) {
      for (var z = /* @__PURE__ */ new Map(); j !== null; )
        j.key === null ? z.set(j.index, j) : z.set(j.key, j), j = j.sibling;
      return z;
    }
    function l(j, z) {
      return j = Va(j, z), j.index = 0, j.sibling = null, j;
    }
    function o(j, z, M) {
      return j.index = M, e ? (M = j.alternate, M !== null ? (M = M.index, M < z ? (j.flags |= 2, z) : M) : (j.flags |= 134217730, z)) : (j.flags |= 1048576, z);
    }
    function f(j) {
      return e && j.alternate === null && (j.flags |= 134217730), j;
    }
    function h(j, z, M, V) {
      return z === null || z.tag !== 6 ? (z = bc(M, j.mode, V), z.return = j, z) : (z = l(z, M), z.return = j, z);
    }
    function S(j, z, M, V) {
      var re = M.type;
      return re === ee ? (j = H(
        j,
        z,
        M.props.children,
        V,
        M.key
      ), wi(j, M), j) : z !== null && (z.elementType === re || typeof re == "object" && re !== null && re.$$typeof === ge && pl(re) === z.type) ? (z = l(z, M.props), wi(z, M), z.return = j, z) : (z = gs(
        M.type,
        M.key,
        M.props,
        null,
        j.mode,
        V
      ), wi(z, M), z.return = j, z);
    }
    function A(j, z, M, V) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== M.containerInfo || z.stateNode.implementation !== M.implementation ? (z = xc(M, j.mode, V), z.return = j, z) : (z = l(z, M.children || []), z.return = j, z);
    }
    function H(j, z, M, V, re) {
      return z === null || z.tag !== 7 ? (z = rl(
        M,
        j.mode,
        V,
        re
      ), z.return = j, z) : (z = l(z, M), z.return = j, z);
    }
    function G(j, z, M) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return z = bc(
          "" + z,
          j.mode,
          M
        ), z.return = j, z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case P:
            return M = gs(
              z.type,
              z.key,
              z.props,
              null,
              j.mode,
              M
            ), wi(M, z), M.return = j, M;
          case F:
            return z = xc(
              z,
              j.mode,
              M
            ), z.return = j, z;
          case ge:
            return z = pl(z), G(j, z, M);
        }
        if (we(z) || ce(z))
          return z = rl(
            z,
            j.mode,
            M,
            null
          ), z.return = j, z;
        if (typeof z.then == "function")
          return G(j, zs(z), M);
        if (z.$$typeof === Ne)
          return G(
            j,
            Ss(j, z),
            M
          );
        Cs(j, z);
      }
      return null;
    }
    function N(j, z, M, V) {
      var re = z !== null ? z.key : null;
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return re !== null ? null : h(j, z, "" + M, V);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case P:
            return M.key === re ? S(j, z, M, V) : null;
          case F:
            return M.key === re ? A(j, z, M, V) : null;
          case ge:
            return M = pl(M), N(j, z, M, V);
        }
        if (we(M) || ce(M))
          return re !== null ? null : H(j, z, M, V, null);
        if (typeof M.then == "function")
          return N(
            j,
            z,
            zs(M),
            V
          );
        if (M.$$typeof === Ne)
          return N(
            j,
            z,
            Ss(j, M),
            V
          );
        Cs(j, M);
      }
      return null;
    }
    function R(j, z, M, V, re) {
      if (typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint")
        return j = j.get(M) || null, h(z, j, "" + V, re);
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case P:
            return j = j.get(
              V.key === null ? M : V.key
            ) || null, S(z, j, V, re);
          case F:
            return j = j.get(
              V.key === null ? M : V.key
            ) || null, A(z, j, V, re);
          case ge:
            return V = pl(V), R(
              j,
              z,
              M,
              V,
              re
            );
        }
        if (we(V) || ce(V))
          return j = j.get(M) || null, H(z, j, V, re, null);
        if (typeof V.then == "function")
          return R(
            j,
            z,
            M,
            zs(V),
            re
          );
        if (V.$$typeof === Ne)
          return R(
            j,
            z,
            M,
            Ss(z, V),
            re
          );
        Cs(z, V);
      }
      return null;
    }
    function W(j, z, M, V) {
      for (var re = null, Qe = null, me = z, Se = z = 0, Lt = null; me !== null && Se < M.length; Se++) {
        me.index > Se ? (Lt = me, me = null) : Lt = me.sibling;
        var $e = N(
          j,
          me,
          M[Se],
          V
        );
        if ($e === null) {
          me === null && (me = Lt);
          break;
        }
        e && me && $e.alternate === null && t(j, me), z = o($e, z, Se), Qe === null ? re = $e : Qe.sibling = $e, Qe = $e, me = Lt;
      }
      if (Se === M.length)
        return n(j, me), He && Ga(j, Se), re;
      if (me === null) {
        for (; Se < M.length; Se++)
          me = G(j, M[Se], V), me !== null && (z = o(
            me,
            z,
            Se
          ), Qe === null ? re = me : Qe.sibling = me, Qe = me);
        return He && Ga(j, Se), re;
      }
      for (me = a(me); Se < M.length; Se++)
        Lt = R(
          me,
          j,
          Se,
          M[Se],
          V
        ), Lt !== null && (e && ($e = Lt.alternate, $e !== null && me.delete($e.key === null ? Se : $e.key)), z = o(
          Lt,
          z,
          Se
        ), Qe === null ? re = Lt : Qe.sibling = Lt, Qe = Lt);
      return e && me.forEach(function(Li) {
        return t(j, Li);
      }), He && Ga(j, Se), re;
    }
    function de(j, z, M, V) {
      if (M == null) throw Error(u(151));
      for (var re = null, Qe = null, me = z, Se = z = 0, Lt = null, $e = M.next(); me !== null && !$e.done; Se++, $e = M.next()) {
        me.index > Se ? (Lt = me, me = null) : Lt = me.sibling;
        var Li = N(j, me, $e.value, V);
        if (Li === null) {
          me === null && (me = Lt);
          break;
        }
        e && me && Li.alternate === null && t(j, me), z = o(Li, z, Se), Qe === null ? re = Li : Qe.sibling = Li, Qe = Li, me = Lt;
      }
      if ($e.done)
        return n(j, me), He && Ga(j, Se), re;
      if (me === null) {
        for (; !$e.done; Se++, $e = M.next())
          $e = G(j, $e.value, V), $e !== null && (z = o($e, z, Se), Qe === null ? re = $e : Qe.sibling = $e, Qe = $e);
        return He && Ga(j, Se), re;
      }
      for (me = a(me); !$e.done; Se++, $e = M.next())
        $e = R(me, j, Se, $e.value, V), $e !== null && (e && (Lt = $e.alternate, Lt !== null && me.delete(
          Lt.key === null ? Se : Lt.key
        )), z = o($e, z, Se), Qe === null ? re = $e : Qe.sibling = $e, Qe = $e);
      return e && me.forEach(function(mx) {
        return t(j, mx);
      }), He && Ga(j, Se), re;
    }
    function Re(j, z, M, V) {
      if (typeof M == "object" && M !== null && M.type === ee && M.key === null && M.props.ref === void 0 && (M = M.props.children), typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case P:
            e: {
              for (var re = M.key; z !== null; ) {
                if (z.key === re) {
                  if (re = M.type, re === ee) {
                    if (z.tag === 7) {
                      n(
                        j,
                        z.sibling
                      ), V = l(
                        z,
                        M.props.children
                      ), wi(V, M), V.return = j, j = V;
                      break e;
                    }
                  } else if (z.elementType === re || typeof re == "object" && re !== null && re.$$typeof === ge && pl(re) === z.type) {
                    n(
                      j,
                      z.sibling
                    ), V = l(z, M.props), wi(V, M), V.return = j, j = V;
                    break e;
                  }
                  n(j, z);
                  break;
                } else t(j, z);
                z = z.sibling;
              }
              M.type === ee ? (V = rl(
                M.props.children,
                j.mode,
                V,
                M.key
              ), wi(V, M), V.return = j, j = V) : (V = gs(
                M.type,
                M.key,
                M.props,
                null,
                j.mode,
                V
              ), wi(V, M), V.return = j, j = V);
            }
            return f(j);
          case F:
            e: {
              for (re = M.key; z !== null; ) {
                if (z.key === re)
                  if (z.tag === 4 && z.stateNode.containerInfo === M.containerInfo && z.stateNode.implementation === M.implementation) {
                    n(
                      j,
                      z.sibling
                    ), V = l(z, M.children || []), V.return = j, j = V;
                    break e;
                  } else {
                    n(j, z);
                    break;
                  }
                else t(j, z);
                z = z.sibling;
              }
              V = xc(M, j.mode, V), V.return = j, j = V;
            }
            return f(j);
          case ge:
            return M = pl(M), Re(
              j,
              z,
              M,
              V
            );
        }
        if (we(M))
          return W(
            j,
            z,
            M,
            V
          );
        if (ce(M)) {
          if (re = ce(M), typeof re != "function") throw Error(u(150));
          return M = re.call(M), de(
            j,
            z,
            M,
            V
          );
        }
        if (typeof M.then == "function")
          return Re(
            j,
            z,
            zs(M),
            V
          );
        if (M.$$typeof === Ne)
          return Re(
            j,
            z,
            Ss(j, M),
            V
          );
        Cs(j, M);
      }
      return typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint" ? (M = "" + M, z !== null && z.tag === 6 ? (n(j, z.sibling), V = l(z, M), V.return = j, j = V) : (n(j, z), V = bc(M, j.mode, V), V.return = j, j = V), f(j)) : n(j, z);
    }
    return function(j, z, M, V) {
      try {
        ro = 0;
        var re = Re(
          j,
          z,
          M,
          V
        );
        return ar = null, re;
      } catch (me) {
        if (me === nr || me === Es) throw me;
        var Qe = xn(29, me, null, j.mode);
        return Qe.lanes = V, Qe.return = j, Qe;
      }
    };
  }
  var ml = Ep(!0), Tp = Ep(!1), Si = !1;
  function Ac(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Oc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function _i(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ei(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Pe & 2) !== 0) {
      var l = a.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), a.pending = t, t = ms(e), sp(e, null, n), t;
    }
    return hs(e, a, t, n), ms(e);
  }
  function oo(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Bl(e, n);
    }
  }
  function kc(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var l = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          o === null ? l = o = f : o = o.next = f, n = n.next;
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
  var Mc = !1;
  function so() {
    if (Mc) {
      var e = tr;
      if (e !== null) throw e;
    }
  }
  function uo(e, t, n, a) {
    Mc = !1;
    var l = e.updateQueue;
    Si = !1;
    var o = l.firstBaseUpdate, f = l.lastBaseUpdate, h = l.shared.pending;
    if (h !== null) {
      l.shared.pending = null;
      var S = h, A = S.next;
      S.next = null, f === null ? o = A : f.next = A, f = S;
      var H = e.alternate;
      H !== null && (H = H.updateQueue, h = H.lastBaseUpdate, h !== f && (h === null ? H.firstBaseUpdate = A : h.next = A, H.lastBaseUpdate = S));
    }
    if (o !== null) {
      var G = l.baseState;
      f = 0, H = A = S = null, h = o;
      do {
        var N = h.lane & -536870913, R = N !== h.lane;
        if (R ? (Xe & N) === N : (a & N) === N) {
          N !== 0 && N === fl && (Mc = !0), H !== null && (H = H.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var W = e, de = h;
            N = t;
            var Re = n;
            switch (de.tag) {
              case 1:
                if (W = de.payload, typeof W == "function") {
                  G = W.call(Re, G, N);
                  break e;
                }
                G = W;
                break e;
              case 3:
                W.flags = W.flags & -65537 | 128;
              case 0:
                if (W = de.payload, N = typeof W == "function" ? W.call(Re, G, N) : W, N == null) break e;
                G = Z({}, G, N);
                break e;
              case 2:
                Si = !0;
            }
          }
          N = h.callback, N !== null && (e.flags |= 64, R && (e.flags |= 8192), R = l.callbacks, R === null ? l.callbacks = [N] : R.push(N));
        } else
          R = {
            lane: N,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, H === null ? (A = H = R, S = G) : H = H.next = R, f |= N;
        if (h = h.next, h === null) {
          if (h = l.shared.pending, h === null)
            break;
          R = h, h = R.next, R.next = null, l.lastBaseUpdate = R, l.shared.pending = null;
        }
      } while (!0);
      H === null && (S = G), l.baseState = S, l.firstBaseUpdate = A, l.lastBaseUpdate = H, o === null && (l.shared.lanes = 0), Oi |= f, e.lanes = f, e.memoizedState = G;
    }
  }
  function zp(e, t) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(t);
  }
  function Cp(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        zp(n[e], t);
  }
  var Ti = Ge(null), Ns = Ge(0);
  function Np(e, t) {
    e = Ia, Oe(Ns, e), Oe(Ti, t), Ia = e | t.baseLanes;
  }
  function Rc() {
    Oe(Ns, Ia), Oe(Ti, Ti.current);
  }
  function Dc() {
    Ia = Ns.current, Be(Ti), Be(Ns);
  }
  var tn = Ge(null), fn = null;
  function zi(e) {
    var t = e.alternate;
    Oe(nn, nn.current & 1), Oe(tn, e), fn === null && (t === null || Ti.current !== null || t.memoizedState !== null) && (fn = e);
  }
  function Uc(e) {
    Oe(nn, nn.current), Oe(tn, e), fn === null && (fn = e);
  }
  function jp(e) {
    e.tag === 22 ? (Oe(nn, nn.current), Oe(tn, e), fn === null && (fn = e)) : Ci();
  }
  function Ci() {
    Oe(nn, nn.current), Oe(tn, tn.current);
  }
  function Rn(e) {
    Be(tn), fn === e && (fn = null), Be(nn);
  }
  var nn = Ge(0);
  function co(e, t) {
    Oe(tn, tn.current), Oe(nn, t);
  }
  function Hc(e) {
    Be(nn), Be(tn), fn === e && (fn = null);
  }
  function js(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || rd(n) || od(n)))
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
  var Za = 0, Me = null, ut = null, Bt = null, As = !1, ir = !1, gl = !1, Os = 0, fo = 0, lr = null, U1 = 0;
  function jt() {
    throw Error(u(321));
  }
  function Bc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Mn(e[n], t[n])) return !1;
    return !0;
  }
  function qc(e, t, n, a, l, o) {
    return Za = o, Me = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ae.H = e === null || e.memoizedState === null ? dh : ph, gl = !1, o = n(a, l), gl = !1, ir && (o = Op(
      t,
      n,
      a,
      l
    )), Ap(e), o;
  }
  function Ap(e) {
    ae.H = Bs;
    var t = ut !== null && ut.next !== null;
    if (Za = 0, Bt = ut = Me = null, As = !1, fo = 0, lr = null, t) throw Error(u(300));
    e === null || qt || (e = e.dependencies, e !== null && ws(e) && (qt = !0));
  }
  function Op(e, t, n, a) {
    Me = e;
    var l = 0;
    do {
      if (ir && (lr = null), fo = 0, ir = !1, 25 <= l) throw Error(u(301));
      if (l += 1, Bt = ut = null, e.updateQueue != null) {
        var o = e.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      ae.H = X1, o = t(n, a);
    } while (ir);
    return o;
  }
  function H1() {
    var e = ae.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? po(t) : t, e = e.useState()[0], (ut !== null ? ut.memoizedState : null) !== e && (Me.flags |= 1024), t;
  }
  function Lc() {
    var e = Os !== 0;
    return Os = 0, e;
  }
  function Yc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Vc(e) {
    if (As) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      As = !1;
    }
    Za = 0, Bt = ut = Me = null, ir = !1, fo = Os = 0, lr = null;
  }
  function mn() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Bt === null ? Me.memoizedState = Bt = e : Bt = Bt.next = e, Bt;
  }
  function kt() {
    if (ut === null) {
      var e = Me.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ut.next;
    var t = Bt === null ? Me.memoizedState : Bt.next;
    if (t !== null)
      Bt = t, ut = e;
    else {
      if (e === null)
        throw Me.alternate === null ? Error(u(467)) : Error(u(310));
      ut = e, e = {
        memoizedState: ut.memoizedState,
        baseState: ut.baseState,
        baseQueue: ut.baseQueue,
        queue: ut.queue,
        next: null
      }, Bt === null ? Me.memoizedState = Bt = e : Bt = Bt.next = e;
    }
    return Bt;
  }
  function ks() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function po(e) {
    var t = fo;
    return fo += 1, lr === null && (lr = []), e = wp(lr, e, t), t = Me, (Bt === null ? t.memoizedState : Bt.next) === null && (t = t.alternate, ae.H = t === null || t.memoizedState === null ? dh : ph), e;
  }
  function Ms(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return po(e);
      if (e.$$typeof === Y) return;
      if (e.$$typeof === Ne) return en(e);
    }
    throw Error(u(438, String(e)));
  }
  function Gc(e) {
    var t = null, n = Me.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = Me.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(l) {
          return l.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = ks(), Me.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = Mt;
    return t.index++, n;
  }
  function Ka(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Rs(e) {
    var t = kt();
    return Xc(t, ut, e);
  }
  function Xc(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = n;
    var l = e.baseQueue, o = a.pending;
    if (o !== null) {
      if (l !== null) {
        var f = l.next;
        l.next = o.next, o.next = f;
      }
      t.baseQueue = l = o, a.pending = null;
    }
    if (o = e.baseState, l === null) e.memoizedState = o;
    else {
      t = l.next;
      var h = f = null, S = null, A = t, H = !1;
      do {
        var G = A.lane & -536870913;
        if (G !== A.lane ? (Xe & G) === G : (Za & G) === G) {
          var N = A.revertLane;
          if (N === 0)
            S !== null && (S = S.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: A.action,
              hasEagerState: A.hasEagerState,
              eagerState: A.eagerState,
              next: null
            }), G === fl && (H = !0);
          else if ((Za & N) === N) {
            A = A.next, N === fl && (H = !0);
            continue;
          } else
            G = {
              lane: 0,
              revertLane: A.revertLane,
              gesture: null,
              action: A.action,
              hasEagerState: A.hasEagerState,
              eagerState: A.eagerState,
              next: null
            }, S === null ? (h = S = G, f = o) : S = S.next = G, Me.lanes |= N, Oi |= N;
          G = A.action, gl && n(o, G), o = A.hasEagerState ? A.eagerState : n(o, G);
        } else
          N = {
            lane: G,
            revertLane: A.revertLane,
            gesture: A.gesture,
            action: A.action,
            hasEagerState: A.hasEagerState,
            eagerState: A.eagerState,
            next: null
          }, S === null ? (h = S = N, f = o) : S = S.next = N, Me.lanes |= G, Oi |= G;
        A = A.next;
      } while (A !== null && A !== t);
      if (S === null ? f = o : S.next = h, !Mn(o, e.memoizedState) && (qt = !0, H && (n = tr, n !== null)))
        throw n;
      e.memoizedState = o, e.baseState = f, e.baseQueue = S, a.lastRenderedState = o;
    }
    return l === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Qc(e) {
    var t = kt(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, l = n.pending, o = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var f = l = l.next;
      do
        o = e(o, f.action), f = f.next;
      while (f !== l);
      Mn(o, t.memoizedState) || (qt = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, a];
  }
  function kp(e, t, n) {
    var a = Me, l = kt(), o = He;
    if (o) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else n = t();
    var f = !Mn(
      (ut || l).memoizedState,
      n
    );
    if (f && (l.memoizedState = n, qt = !0), l = l.queue, Jc(Dp.bind(null, a, l, e), [
      e
    ]), e = l.getSnapshot !== t || f || Bt !== null && (Bt.memoizedState.tag & 1) !== 0, rr(
      e ? 9 : 8,
      { destroy: void 0 },
      Rp.bind(null, a, l, n, t),
      null
    ), e) {
      if (a.flags |= 2048, dt === null) throw Error(u(349));
      o || (Za & 127) !== 0 || Mp(a, t, n);
    }
    return n;
  }
  function Mp(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Me.updateQueue, t === null ? (t = ks(), Me.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Rp(e, t, n, a) {
    t.value = n, t.getSnapshot = a, Up(t) && Hp(e);
  }
  function Dp(e, t, n) {
    return n(function() {
      Up(t) && Hp(e);
    });
  }
  function Up(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Mn(e, n);
    } catch {
      return !0;
    }
  }
  function Hp(e) {
    var t = ll(e, 2);
    t !== null && En(t, e, 2);
  }
  function Zc(e) {
    var t = mn();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), gl) {
        Rt(!0);
        try {
          n();
        } finally {
          Rt(!1);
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
  function Bp(e, t, n, a) {
    return e.baseState = n, Xc(
      e,
      ut,
      typeof a == "function" ? a : Ka
    );
  }
  function B1(e, t, n, a, l) {
    if (Hs(e)) throw Error(u(485));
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
        then: function(f) {
          o.listeners.push(f);
        }
      };
      ae.T !== null ? n(!0) : o.isTransition = !1, a(o), n = t.pending, n === null ? (o.next = t.pending = o, qp(t, o)) : (o.next = n.next, t.pending = n.next = o);
    }
  }
  function qp(e, t) {
    var n = t.action, a = t.payload, l = e.state;
    if (t.isTransition) {
      var o = ae.T, f = {};
      f.types = o !== null ? o.types : null, ae.T = f;
      try {
        var h = n(l, a), S = ae.S;
        S !== null && S(f, h), Lp(e, t, h);
      } catch (A) {
        Kc(e, t, A);
      } finally {
        o !== null && f.types !== null && (o.types = f.types), ae.T = o;
      }
    } else
      try {
        o = n(l, a), Lp(e, t, o);
      } catch (A) {
        Kc(e, t, A);
      }
  }
  function Lp(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Yp(e, t, a);
      },
      function(a) {
        return Kc(e, t, a);
      }
    ) : Yp(e, t, n);
  }
  function Yp(e, t, n) {
    t.status = "fulfilled", t.value = n, Vp(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, qp(e, n)));
  }
  function Kc(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, Vp(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Vp(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Gp(e, t) {
    return t;
  }
  function Xp(e, t) {
    if (He) {
      var n = dt.formState;
      if (n !== null) {
        e: {
          var a = Me;
          if (He) {
            if (pt) {
              t: {
                for (var l = pt, o = $n; l.nodeType !== 8; ) {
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
                pt = Fn(
                  l.nextSibling
                ), a = l.data === "F!";
                break e;
              }
            }
            bi(a);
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
      lastRenderedReducer: Gp,
      lastRenderedState: t
    }, n.queue = a, n = uh.bind(
      null,
      Me,
      a
    ), a.dispatch = n, a = Zc(!1), o = Pc.bind(
      null,
      Me,
      !1,
      a.queue
    ), a = mn(), l = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = l, n = B1.bind(
      null,
      Me,
      l,
      o,
      n
    ), l.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Qp(e) {
    var t = kt();
    return Zp(t, ut, e);
  }
  function Zp(e, t, n) {
    if (t = Xc(
      e,
      t,
      Gp
    )[0], e = Rs(Ka)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = po(t);
      } catch (f) {
        throw f === nr ? Es : f;
      }
    else a = t;
    t = kt();
    var l = t.queue, o = l.dispatch;
    return n !== t.memoizedState && (Me.flags |= 2048, rr(
      9,
      { destroy: void 0 },
      q1.bind(null, l, n),
      null
    )), [a, o, e];
  }
  function q1(e, t) {
    e.action = t;
  }
  function Kp(e) {
    var t = kt(), n = ut;
    if (n !== null)
      return Zp(t, n, e);
    kt(), t = t.memoizedState, n = kt();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function rr(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = Me.updateQueue, t === null && (t = ks(), Me.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Jp() {
    return kt().memoizedState;
  }
  function Ds(e, t, n, a) {
    var l = mn();
    Me.flags |= e, l.memoizedState = rr(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function Us(e, t, n, a) {
    var l = kt();
    a = a === void 0 ? null : a;
    var o = l.memoizedState.inst;
    ut !== null && a !== null && Bc(a, ut.memoizedState.deps) ? l.memoizedState = rr(t, o, n, a) : (Me.flags |= e, l.memoizedState = rr(
      1 | t,
      o,
      n,
      a
    ));
  }
  function $p(e, t) {
    Ds(8390656, 8, e, t);
  }
  function Jc(e, t) {
    Us(2048, 8, e, t);
  }
  function L1(e) {
    Me.flags |= 4;
    var t = Me.updateQueue;
    if (t === null)
      t = ks(), Me.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Ip(e) {
    var t = kt().memoizedState;
    return L1({ ref: t, nextImpl: e }), function() {
      if ((Pe & 2) !== 0) throw Error(u(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Fp(e, t) {
    return Us(4, 2, e, t);
  }
  function Wp(e, t) {
    return Us(4, 4, e, t);
  }
  function Pp(e, t) {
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
  function eh(e, t, n) {
    n = n != null ? n.concat([e]) : null, Us(4, 4, Pp.bind(null, t, e), n);
  }
  function $c() {
  }
  function th(e, t) {
    var n = kt();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Bc(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function nh(e, t) {
    var n = kt();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Bc(t, a[1]))
      return a[0];
    if (a = e(), gl) {
      Rt(!0);
      try {
        e();
      } finally {
        Rt(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function Ic(e, t, n) {
    return n === void 0 || (Za & 1073741824) !== 0 && (Xe & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = dm(), Me.lanes |= e, Oi |= e, n);
  }
  function ah(e, t, n, a) {
    return Mn(n, t) ? n : Ti.current !== null ? (e = Ic(e, n, a), Mn(e, t) || (qt = !0), e) : (Za & 106) === 0 || (Za & 1073741824) !== 0 && (Xe & 261930) === 0 ? (qt = !0, e.memoizedState = n) : (e = dm(), Me.lanes |= e, Oi |= e, t);
  }
  function ih(e, t, n, a, l) {
    var o = fe.p;
    fe.p = o !== 0 && 8 > o ? o : 8;
    var f = ae.T, h = {};
    h.types = f !== null ? f.types : null, ae.T = h, Pc(e, !1, t, n);
    try {
      var S = l(), A = ae.S;
      if (A !== null && A(h, S), S !== null && typeof S == "object" && typeof S.then == "function") {
        var H = D1(
          S,
          a
        );
        ho(
          e,
          t,
          H,
          Bn(e)
        );
      } else
        ho(
          e,
          t,
          a,
          Bn(e)
        );
    } catch (G) {
      ho(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: G },
        Bn()
      );
    } finally {
      fe.p = o, f !== null && h.types !== null && (f.types = h.types), ae.T = f;
    }
  }
  function Y1() {
  }
  function Fc(e, t, n, a) {
    if (e.tag !== 5) throw Error(u(476));
    var l = lh(e).queue;
    ih(
      e,
      l,
      t,
      Ct,
      n === null ? Y1 : function() {
        return rh(e), n(a);
      }
    );
  }
  function lh(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Ct,
      baseState: Ct,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ka,
        lastRenderedState: Ct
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
  function rh(e) {
    var t = lh(e);
    t.next === null && (t = e.alternate.memoizedState), ho(
      e,
      t.next.queue,
      {},
      Bn()
    );
  }
  function Wc() {
    return en(Tr);
  }
  function oh() {
    return kt().memoizedState;
  }
  function sh() {
    return kt().memoizedState;
  }
  function V1(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Bn();
          e = _i(n);
          var a = Ei(t, e, n);
          a !== null && (En(a, t, n), oo(a, t, n)), t = { cache: zc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function G1(e, t, n) {
    var a = Bn();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Hs(e) ? ch(t, n) : (n = vc(e, t, n, a), n !== null && (En(n, e, a), fh(n, t, a)));
  }
  function uh(e, t, n) {
    var a = Bn();
    ho(e, t, n, a);
  }
  function ho(e, t, n, a) {
    var l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Hs(e)) ch(t, l);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null))
        try {
          var f = t.lastRenderedState, h = o(f, n);
          if (l.hasEagerState = !0, l.eagerState = h, Mn(h, f))
            return hs(e, t, l, 0), dt === null && ps(), !1;
        } catch {
        }
      if (n = vc(e, t, l, a), n !== null)
        return En(n, e, a), fh(n, t, a), !0;
    }
    return !1;
  }
  function Pc(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: Xf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Hs(e)) {
      if (t) throw Error(u(479));
    } else
      t = vc(
        e,
        n,
        a,
        2
      ), t !== null && En(t, e, 2);
  }
  function Hs(e) {
    var t = e.alternate;
    return e === Me || t !== null && t === Me;
  }
  function ch(e, t) {
    ir = As = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function fh(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Bl(e, n);
    }
  }
  var Bs = {
    readContext: en,
    use: Ms,
    useCallback: jt,
    useContext: jt,
    useEffect: jt,
    useImperativeHandle: jt,
    useLayoutEffect: jt,
    useInsertionEffect: jt,
    useMemo: jt,
    useReducer: jt,
    useRef: jt,
    useState: jt,
    useDebugValue: jt,
    useDeferredValue: jt,
    useTransition: jt,
    useSyncExternalStore: jt,
    useId: jt,
    useHostTransitionStatus: jt,
    useFormState: jt,
    useActionState: jt,
    useOptimistic: jt,
    useMemoCache: jt,
    useCacheRefresh: jt,
    useEffectEvent: jt
  }, dh = {
    readContext: en,
    use: Ms,
    useCallback: function(e, t) {
      return mn().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: en,
    useEffect: $p,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Ds(
        4194308,
        4,
        Pp.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Ds(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Ds(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = mn();
      t = t === void 0 ? null : t;
      var a = e();
      if (gl) {
        Rt(!0);
        try {
          e();
        } finally {
          Rt(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = mn();
      if (n !== void 0) {
        var l = n(t);
        if (gl) {
          Rt(!0);
          try {
            n(t);
          } finally {
            Rt(!1);
          }
        }
      } else l = t;
      return a.memoizedState = a.baseState = l, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: l
      }, a.queue = e, e = e.dispatch = G1.bind(
        null,
        Me,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = mn();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Zc(e);
      var t = e.queue, n = uh.bind(null, Me, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: $c,
    useDeferredValue: function(e, t) {
      var n = mn();
      return Ic(n, e, t);
    },
    useTransition: function() {
      var e = Zc(!1);
      return e = ih.bind(
        null,
        Me,
        e.queue,
        !0,
        !1
      ), mn().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = Me, l = mn();
      if (He) {
        if (n === void 0)
          throw Error(u(407));
        n = n();
      } else {
        if (n = t(), dt === null)
          throw Error(u(349));
        (Xe & 127) !== 0 || Mp(a, t, n);
      }
      l.memoizedState = n;
      var o = { value: n, getSnapshot: t };
      return l.queue = o, $p(Dp.bind(null, a, o, e), [
        e
      ]), a.flags |= 2048, rr(
        9,
        { destroy: void 0 },
        Rp.bind(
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
      var e = mn(), t = dt.identifierPrefix;
      if (He) {
        var n = ya, a = va;
        n = (a & ~(1 << 32 - Xt(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Os++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = U1++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Wc,
    useFormState: Xp,
    useActionState: Xp,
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
      return t.queue = n, t = Pc.bind(
        null,
        Me,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: Gc,
    useCacheRefresh: function() {
      return mn().memoizedState = V1.bind(
        null,
        Me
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
  }, ph = {
    readContext: en,
    use: Ms,
    useCallback: th,
    useContext: en,
    useEffect: Jc,
    useImperativeHandle: eh,
    useInsertionEffect: Fp,
    useLayoutEffect: Wp,
    useMemo: nh,
    useReducer: Rs,
    useRef: Jp,
    useState: function() {
      return Rs(Ka);
    },
    useDebugValue: $c,
    useDeferredValue: function(e, t) {
      var n = kt();
      return ah(
        n,
        ut.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Rs(Ka)[0], t = kt().memoizedState;
      return [
        typeof e == "boolean" ? e : po(e),
        t
      ];
    },
    useSyncExternalStore: kp,
    useId: oh,
    useHostTransitionStatus: Wc,
    useFormState: Qp,
    useActionState: Qp,
    useOptimistic: function(e, t) {
      var n = kt();
      return Bp(n, ut, e, t);
    },
    useMemoCache: Gc,
    useCacheRefresh: sh,
    useEffectEvent: Ip
  }, X1 = {
    readContext: en,
    use: Ms,
    useCallback: th,
    useContext: en,
    useEffect: Jc,
    useImperativeHandle: eh,
    useInsertionEffect: Fp,
    useLayoutEffect: Wp,
    useMemo: nh,
    useReducer: Qc,
    useRef: Jp,
    useState: function() {
      return Qc(Ka);
    },
    useDebugValue: $c,
    useDeferredValue: function(e, t) {
      var n = kt();
      return ut === null ? Ic(n, e, t) : ah(
        n,
        ut.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Qc(Ka)[0], t = kt().memoizedState;
      return [
        typeof e == "boolean" ? e : po(e),
        t
      ];
    },
    useSyncExternalStore: kp,
    useId: oh,
    useHostTransitionStatus: Wc,
    useFormState: Kp,
    useActionState: Kp,
    useOptimistic: function(e, t) {
      var n = kt();
      return ut !== null ? Bp(n, ut, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Gc,
    useCacheRefresh: sh,
    useEffectEvent: Ip
  };
  function ef(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : Z({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var tf = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Bn(), l = _i(a);
      l.payload = t, n != null && (l.callback = n), t = Ei(e, l, a), t !== null && (En(t, e, a), oo(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Bn(), l = _i(a);
      l.tag = 1, l.payload = t, n != null && (l.callback = n), t = Ei(e, l, a), t !== null && (En(t, e, a), oo(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Bn(), a = _i(n);
      a.tag = 2, t != null && (a.callback = t), t = Ei(e, a, n), t !== null && (En(t, e, n), oo(t, e, n));
    }
  };
  function hh(e, t, n, a, l, o, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, o, f) : t.prototype && t.prototype.isPureReactComponent ? !Pr(n, a) || !Pr(l, o) : !0;
  }
  function mh(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && tf.enqueueReplaceState(t, t.state, null);
  }
  function vl(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = Z({}, n));
      for (var l in e)
        n[l] === void 0 && (n[l] = e[l]);
    }
    return n;
  }
  function gh(e) {
    ds(e);
  }
  function vh(e) {
    console.error(e);
  }
  function yh(e) {
    ds(e);
  }
  function qs(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function bh(e, t, n) {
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
  function nf(e, t, n) {
    return n = _i(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      qs(e, t);
    }, n;
  }
  function xh(e) {
    return e = _i(e), e.tag = 3, e;
  }
  function wh(e, t, n, a) {
    var l = n.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var o = a.value;
      e.payload = function() {
        return l(o);
      }, e.callback = function() {
        bh(t, n, a);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      bh(t, n, a), typeof l != "function" && (ki === null ? ki = /* @__PURE__ */ new Set([this]) : ki.add(this));
      var h = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function Q1(e, t, n, a, l) {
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
            return fn === null ? ru() : n.alternate === null && At === 0 && (At = 3), n.flags &= -257, n.flags |= 65536, n.lanes = l, a === Ts ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Yf(e, a, l)), !1;
          case 22:
            return n.flags |= 65536, a === Ts ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), Yf(e, a, l)), !1;
        }
        throw Error(u(435, n.tag));
      }
      return Yf(e, a, l), ru(), !1;
    }
    if (He)
      return t = tn.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = l, a !== Sc && (e = Error(u(422), { cause: a }), no(Zn(e, n)))) : (a !== Sc && (t = Error(u(423), {
        cause: a
      }), no(
        Zn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, l &= -l, e.lanes |= l, a = Zn(a, n), l = nf(
        e.stateNode,
        a,
        l
      ), kc(e, l), At !== 4 && (At = 2)), !1;
    var o = Error(u(520), { cause: a });
    if (o = Zn(o, n), So === null ? So = [o] : So.push(o), At !== 4 && (At = 2), t === null) return !0;
    a = Zn(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = l & -l, n.lanes |= e, e = nf(n.stateNode, a, e), kc(n, e), !1;
        case 1:
          if (t = n.type, o = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (ki === null || !ki.has(o))))
            return n.flags |= 65536, l &= -l, n.lanes |= l, l = xh(l), wh(
              l,
              e,
              n,
              a
            ), kc(n, l), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var af = Error(u(461)), qt = !1;
  function Vt(e, t, n, a) {
    t.child = e === null ? Tp(t, null, n, a) : ml(
      t,
      e.child,
      n,
      a
    );
  }
  function Sh(e, t, n, a, l) {
    n = n.render;
    var o = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var h in a)
        h !== "ref" && (f[h] = a[h]);
    } else f = a;
    return cl(t), a = qc(
      e,
      t,
      n,
      f,
      o,
      l
    ), h = Lc(), e !== null && !qt ? (Yc(e, t, l), Ja(e, t, l)) : (He && h && ys(t), t.flags |= 1, Vt(e, t, a, l), t.child);
  }
  function _h(e, t, n, a, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !yc(o) && o.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = o, Eh(
        e,
        t,
        o,
        a,
        l
      )) : (e = gs(
        n.type,
        null,
        a,
        t,
        t.mode,
        l
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, !df(e, l)) {
      var f = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Pr, n(f, a) && e.ref === t.ref)
        return Ja(e, t, l);
    }
    return t.flags |= 1, e = Va(o, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Eh(e, t, n, a, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Pr(o, a) && e.ref === t.ref)
        if (qt = !1, t.pendingProps = a = o, df(e, l))
          (e.flags & 131072) !== 0 && (qt = !0);
        else
          return t.lanes = e.lanes, Ja(e, t, l);
    }
    return lf(
      e,
      t,
      n,
      a,
      l
    );
  }
  function Th(e, t, n, a) {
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
        return zh(
          e,
          t,
          o,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && _s(
          t,
          o !== null ? o.cachePool : null
        ), o !== null ? Np(t, o) : Rc(), jp(t);
      else
        return a = t.lanes = 536870912, zh(
          e,
          t,
          o !== null ? o.baseLanes | n : n,
          n,
          a
        );
    } else
      o !== null ? (_s(t, o.cachePool), Np(t, o), Ci(), t.memoizedState = null) : (e !== null && _s(t, null), Rc(), Ci());
    return Vt(e, t, l, n), t.child;
  }
  function mo(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function zh(e, t, n, a, l) {
    var o = Nc();
    return o = o === null ? null : { parent: Ht._currentValue, pool: o }, t.memoizedState = {
      baseLanes: n,
      cachePool: o
    }, e !== null && _s(t, null), Rc(), jp(t), e !== null && ul(e, t, a, !0), t.childLanes = l, null;
  }
  function Ls(e, t) {
    return t = Ys(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ch(e, t, n) {
    return ml(t, e.child, null, n), e = Ls(t, t.pendingProps), e.flags |= 2, Rn(t), t.memoizedState = null, e;
  }
  function Z1(e, t, n) {
    var a = t.pendingProps, l = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (He) {
        if (a.mode === "hidden")
          return e = Ls(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, mo(null, e);
        if (Uc(t), (e = pt) ? (e = Pm(
          e,
          $n
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: vi !== null ? { id: va, overflow: ya } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = cp(e), n.return = t, t.child = n, Zt = t, pt = null)) : e = null, e === null) throw bi(t);
        return t.lanes = 536870912, null;
      }
      return Ls(t, a);
    }
    var o = e.memoizedState;
    if (o !== null) {
      var f = o.dehydrated;
      if (Uc(t), l)
        if (t.flags & 256)
          t.flags &= -257, t = Ch(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(u(558));
      else if (qt || ul(e, t, n, !1), l = (n & e.childLanes) !== 0, qt || l) {
        if (Ti.current === null) {
          if (a = dt, a !== null && (f = Ji(a, n), f !== 0 && f !== o.retryLane))
            throw o.retryLane = f, ll(e, f), En(a, e, f), af;
          ru();
        }
        t = Ch(
          e,
          t,
          n
        );
      } else
        e = o.treeContext, pt = Fn(f.nextSibling), Zt = t, He = !0, yi = null, $n = !1, e !== null && pp(t, e), t = Ls(t, a), t.flags |= 134221824;
      return t;
    }
    return e = Va(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function or(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(u(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function lf(e, t, n, a, l) {
    return cl(t), n = qc(
      e,
      t,
      n,
      a,
      void 0,
      l
    ), a = Lc(), e !== null && !qt ? (Yc(e, t, l), Ja(e, t, l)) : (He && a && ys(t), t.flags |= 1, Vt(e, t, n, l), t.child);
  }
  function Nh(e, t, n, a, l, o) {
    return cl(t), t.updateQueue = null, n = Op(
      t,
      a,
      n,
      l
    ), Ap(e), a = Lc(), e !== null && !qt ? (Yc(e, t, o), Ja(e, t, o)) : (He && a && ys(t), t.flags |= 1, Vt(e, t, n, o), t.child);
  }
  function jh(e, t, n, a, l) {
    if (cl(t), t.stateNode === null) {
      var o = Fl, f = n.contextType;
      typeof f == "object" && f !== null && (o = en(f)), o = new n(a, o), t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = tf, t.stateNode = o, o._reactInternals = t, o = t.stateNode, o.props = a, o.state = t.memoizedState, o.refs = {}, Ac(t), f = n.contextType, o.context = typeof f == "object" && f !== null ? en(f) : Fl, o.state = t.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (ef(
        t,
        n,
        f,
        a
      ), o.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (f = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), f !== o.state && tf.enqueueReplaceState(o, o.state, null), uo(t, a, o, l), so(), o.state = t.memoizedState), typeof o.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      o = t.stateNode;
      var h = t.memoizedProps, S = vl(n, h);
      o.props = S;
      var A = o.context, H = n.contextType;
      f = Fl, typeof H == "object" && H !== null && (f = en(H));
      var G = n.getDerivedStateFromProps;
      H = typeof G == "function" || typeof o.getSnapshotBeforeUpdate == "function", h = t.pendingProps !== h, H || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (h || A !== f) && mh(
        t,
        o,
        a,
        f
      ), Si = !1;
      var N = t.memoizedState;
      o.state = N, uo(t, a, o, l), so(), A = t.memoizedState, h || N !== A || Si ? (typeof G == "function" && (ef(
        t,
        n,
        G,
        a
      ), A = t.memoizedState), (S = Si || hh(
        t,
        n,
        S,
        a,
        N,
        A,
        f
      )) ? (H || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = A), o.props = a, o.state = A, o.context = f, a = S) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      o = t.stateNode, Oc(e, t), f = t.memoizedProps, H = vl(n, f), o.props = H, G = t.pendingProps, N = o.context, A = n.contextType, S = Fl, typeof A == "object" && A !== null && (S = en(A)), h = n.getDerivedStateFromProps, (A = typeof h == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (f !== G || N !== S) && mh(
        t,
        o,
        a,
        S
      ), Si = !1, N = t.memoizedState, o.state = N, uo(t, a, o, l), so();
      var R = t.memoizedState;
      f !== G || N !== R || Si || e !== null && e.dependencies !== null && ws(e.dependencies) ? (typeof h == "function" && (ef(
        t,
        n,
        h,
        a
      ), R = t.memoizedState), (H = Si || hh(
        t,
        n,
        H,
        a,
        N,
        R,
        S
      ) || e !== null && e.dependencies !== null && ws(e.dependencies)) ? (A || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(a, R, S), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
        a,
        R,
        S
      )), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || f === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = R), o.props = a, o.state = R, o.context = S, a = H) : (typeof o.componentDidUpdate != "function" || f === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return o = a, or(e, t), a = (t.flags & 128) !== 0, o || a ? (o = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : o.render(), t.flags |= 1, e !== null && a ? (t.child = ml(
      t,
      e.child,
      null,
      l
    ), t.child = ml(
      t,
      null,
      n,
      l
    )) : Vt(e, t, n, l), t.memoizedState = o.state, e = t.child) : e = Ja(
      e,
      t,
      l
    ), e;
  }
  function Ah(e, t, n, a) {
    return ol(), t.flags |= 256, Vt(e, t, n, a), t.child;
  }
  var rf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function of(e) {
    return { baseLanes: e, cachePool: bp() };
  }
  function sf(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Hn), e;
  }
  function Oh(e, t, n) {
    var a = t.pendingProps, l = !1, o = (t.flags & 128) !== 0, f;
    if ((f = o) || (f = e !== null && e.memoizedState === null ? !1 : (nn.current & 2) !== 0), f && (l = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (He) {
        if (l ? zi(t) : Ci(), (e = pt) ? (e = Pm(
          e,
          $n
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: vi !== null ? { id: va, overflow: ya } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = cp(e), n.return = t, t.child = n, Zt = t, pt = null)) : e = null, e === null) throw bi(t);
        return od(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return o = a.children, a = a.fallback, l ? (Ci(), l = t.mode, o = Ys(
        { mode: "hidden", children: o },
        l
      ), a = rl(
        a,
        l,
        n,
        null
      ), o.return = t, a.return = t, o.sibling = a, t.child = o, a = t.child, a.memoizedState = of(n), a.childLanes = sf(
        e,
        f,
        n
      ), t.memoizedState = rf, mo(null, a)) : (zi(t), uf(t, o));
    }
    var h = e.memoizedState;
    if (h !== null) {
      var S = h.dehydrated;
      if (S !== null)
        return K1(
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
    return l ? (Ci(), l = a.fallback, o = t.mode, h = e.child, S = h.sibling, a = Va(h, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = h.subtreeFlags & 1206910976, S !== null ? l = Va(S, l) : (l = rl(
      l,
      o,
      n,
      null
    ), l.flags |= 2), l.return = t, a.return = t, a.sibling = l, t.child = a, mo(null, a), a = t.child, l = e.child.memoizedState, l === null ? l = of(n) : (o = l.cachePool, o !== null ? (h = Ht._currentValue, o = o.parent !== h ? { parent: h, pool: h } : o) : o = bp(), l = {
      baseLanes: l.baseLanes | n,
      cachePool: o
    }), a.memoizedState = l, a.childLanes = sf(
      e,
      f,
      n
    ), t.memoizedState = rf, mo(e.child, a)) : (zi(t), n = e.child, e = n.sibling, n = Va(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function uf(e, t) {
    return t = Ys(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Ys(e, t) {
    return e = xn(22, e, null, t), e.lanes = 0, e;
  }
  function Vs(e, t, n) {
    return ml(t, e.child, null, n), e = uf(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function K1(e, t, n, a, l, o, f, h) {
    if (n)
      return t.flags & 256 ? (zi(t), t.flags &= -257, Vs(
        e,
        t,
        h
      )) : t.memoizedState !== null ? (Ci(), t.child = e.child, t.flags |= 128, null) : (Ci(), o = l.fallback, f = t.mode, l = Ys(
        { mode: "visible", children: l.children },
        f
      ), o = rl(
        o,
        f,
        h,
        null
      ), o.flags |= 2, l.return = t, o.return = t, l.sibling = o, t.child = l, ml(t, e.child, null, h), l = t.child, l.memoizedState = of(h), l.childLanes = sf(
        e,
        a,
        h
      ), t.memoizedState = rf, mo(null, l));
    if (zi(t), od(o)) {
      if (a = o.nextSibling && o.nextSibling.dataset, a) var S = a.dgst;
      return a = S, a !== "" && (l = Error(u(419)), l.stack = "", l.digest = a, no({ value: l, source: null, stack: null })), Vs(
        e,
        t,
        h
      );
    }
    if (qt || ul(e, t, h, !1), a = (h & e.childLanes) !== 0, qt || a) {
      if (Ti.current !== null)
        return Vs(
          e,
          t,
          h
        );
      if (a = dt, a !== null && (l = Ji(
        a,
        h
      ), l !== 0 && l !== f.retryLane))
        throw f.retryLane = l, ll(e, l), En(a, e, l), af;
      return rd(o) || ru(), Vs(
        e,
        t,
        h
      );
    }
    return rd(o) ? (t.flags |= 192, t.child = e.child, null) : (e = f.treeContext, pt = Fn(o.nextSibling), Zt = t, He = !0, yi = null, $n = !1, e !== null && pp(t, e), t = uf(
      t,
      l.children
    ), t.flags |= 134221824, t);
  }
  function kh(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), xs(e.return, t, n);
  }
  function Mh(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && js(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Gs(e, t, n, a, l, o) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: l,
      treeForkCount: o
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = n, f.tailMode = l, f.treeForkCount = o);
  }
  function cf(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function ff(e, t, n) {
    var a = t.pendingProps, l = a.revealOrder, o = a.tail;
    a = a.children;
    var f = nn.current;
    if (t.flags & 128)
      return co(t, f), null;
    var h = (f & 2) !== 0;
    if (h ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, co(t, f), l === "backwards" && e !== null ? (cf(e), Vt(e, t, a, n), cf(e)) : Vt(e, t, a, n), a = He ? to : 0, !h && e !== null && (e.flags & 128) !== 0)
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
    switch (l) {
      case "backwards":
        n = Mh(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null, cf(t)), Gs(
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
          if (e = l.alternate, e !== null && js(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Gs(
          t,
          !0,
          n,
          null,
          o,
          a
        );
        break;
      case "together":
        Gs(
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
        n = Mh(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Gs(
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
  function Rh(e, t, n) {
    var a = t.pendingProps;
    return xi(t, t.type, a.value), Vt(e, t, a.children, n), t.child;
  }
  function Ja(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Oi |= t.lanes, (n & t.childLanes) === 0)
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
  function df(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ws(e)));
  }
  function J1(e, t, n) {
    switch (t.tag) {
      case 3:
        vt(t, t.stateNode.containerInfo), xi(t, Ht, e.memoizedState.cache), ol();
        break;
      case 27:
      case 5:
        ne(t);
        break;
      case 4:
        vt(t, t.stateNode.containerInfo);
        break;
      case 10:
        xi(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Uc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return zi(t), t.flags |= 128, null;
          a = ul(
            e,
            t,
            n,
            !1
          );
          var l = t.child.childLanes;
          return a || (n & l) !== 0 ? Oh(e, t, n) : (zi(t), e = Ja(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        zi(t);
        break;
      case 19:
        if (t.flags & 128)
          return ff(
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
            return ff(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), co(t, nn.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Th(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        xi(t, Ht, e.memoizedState.cache);
    }
    return Ja(e, t, n);
  }
  function Dh(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        qt = !0;
      else {
        if (!df(e, n) && (t.flags & 128) === 0)
          return qt = !1, J1(
            e,
            t,
            n
          );
        qt = (e.flags & 131072) !== 0;
      }
    else
      qt = !1, He && (t.flags & 1048576) !== 0 && dp(t, to, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = pl(t.elementType), t.type = e, typeof e == "function")
            yc(e) ? (a = vl(e, a), t.tag = 1, t = jh(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = lf(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var l = e.$$typeof;
              if (l === X) {
                t.tag = 11, t = Sh(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (l === _e) {
                t.tag = 14, t = _h(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (l === Ne) {
                t.tag = 10, t.type = e, t = Rh(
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
        return lf(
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
        ), jh(
          e,
          t,
          a,
          l,
          n
        );
      case 3:
        e: {
          if (vt(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          a = t.pendingProps;
          var o = t.memoizedState;
          l = o.element, Oc(e, t), uo(t, a, null, n);
          var f = t.memoizedState;
          if (a = f.cache, xi(t, Ht, a), a !== o.cache && Tc(
            t,
            [Ht],
            n,
            !0
          ), so(), a = f.element, o.isDehydrated)
            if (o = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
              t = Ah(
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
              ), no(l), t = Ah(
                e,
                t,
                a,
                n
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, pt = Fn(e.firstChild), Zt = t, He = !0, yi = null, $n = !0, n = Tp(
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
            Vt(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return or(e, t), e === null ? (n = rg(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : He || (t.stateNode = qm(
          t.type,
          t.pendingProps,
          ye.current,
          t
        )) : t.memoizedState = rg(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ne(t), e === null && He && (a = t.stateNode = ng(
          t.type,
          t.pendingProps,
          ye.current
        ), Zt = t, $n = !0, l = pt, Di(t.type) ? (sd = l, pt = Fn(a.firstChild)) : pt = l), Vt(
          e,
          t,
          t.pendingProps.children,
          n
        ), or(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && He && ((l = a = pt) && (a = Vb(
          a,
          t.type,
          t.pendingProps,
          $n
        ), a !== null ? (t.stateNode = a, Zt = t, pt = Fn(a.firstChild), $n = !1, l = !0) : l = !1), l || bi(t)), ne(t), l = t.type, o = t.pendingProps, f = e !== null ? e.memoizedProps : null, a = o.children, Pf(l, o) ? a = null : f !== null && Pf(l, f) && (t.flags |= 32), t.memoizedState !== null && (l = qc(
          e,
          t,
          H1,
          null,
          null,
          n
        ), Tr._currentValue = l), or(e, t), Vt(e, t, a, n), t.child;
      case 6:
        return e === null && He && ((e = n = pt) && (n = Gb(
          n,
          t.pendingProps,
          $n
        ), n !== null ? (t.stateNode = n, Zt = t, pt = null, e = !0) : e = !1), e || bi(t)), null;
      case 13:
        return Oh(e, t, n);
      case 4:
        return vt(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = ml(
          t,
          null,
          a,
          n
        ) : Vt(e, t, a, n), t.child;
      case 11:
        return Sh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, or(e, t), Vt(e, t, a, n), t.child;
      case 8:
        return Vt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return Vt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return Rh(e, t, n);
      case 9:
        return l = t.type._context, a = t.pendingProps.children, cl(t), l = en(l), a = a(l), t.flags |= 1, Vt(e, t, a, n), t.child;
      case 14:
        return _h(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Eh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return ff(e, t, n);
      case 31:
        return Z1(e, t, n);
      case 22:
        return Th(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return cl(t), a = en(Ht), e === null ? (l = Nc(), l === null && (l = dt, o = zc(), l.pooledCache = o, o.refCount++, o !== null && (l.pooledCacheLanes |= n), l = o), t.memoizedState = { parent: a, cache: l }, Ac(t), xi(t, Ht, l)) : ((e.lanes & n) !== 0 && (Oc(e, t), uo(t, null, null, n), so()), l = e.memoizedState, o = t.memoizedState, l.parent !== a ? (l = { parent: a, cache: a }, t.memoizedState = l, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = l), xi(t, Ht, a)) : (a = o.cache, xi(t, Ht, a), a !== l.cache && Tc(
          t,
          [Ht],
          n,
          !0
        ))), Vt(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : He && ys(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : or(e, t), Vt(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(u(156, t.tag));
  }
  function $a(e) {
    e.flags |= 4;
  }
  function pf(e, t, n, a, l) {
    var o;
    if ((o = (e.mode & 32) !== 0) && (o = n === null ? cg(t, a) : cg(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), o) {
      if (e.flags |= 16777216, (l & 335544128) === l)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (gm()) e.flags |= 8192;
        else
          throw hl = Ts, jc;
    } else e.flags &= -16777217;
  }
  function Uh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !fg(t))
      if (gm()) e.flags |= 8192;
      else
        throw hl = Ts, jc;
  }
  function Xs(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? ra() : 536870912, e.lanes |= t, dr |= t);
  }
  function go(e, t) {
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
  function ht(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var l = e.child; l !== null; )
        n |= l.lanes | l.childLanes, a |= l.subtreeFlags & 1206910976, a |= l.flags & 1206910976, l.return = e, l = l.sibling;
    else
      for (l = e.child; l !== null; )
        n |= l.lanes | l.childLanes, a |= l.subtreeFlags, a |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function $1(e, t, n) {
    var a = t.pendingProps;
    switch (wc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ht(t), null;
      case 1:
        return ht(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Qa(Ht), Nt(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (er(t) ? $a(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, _c())), ht(t), null;
      case 26:
        var l = t.type, o = t.memoizedState;
        return e === null ? ($a(t), o !== null ? (ht(t), Uh(t, o)) : (ht(t), pf(
          t,
          l,
          null,
          a,
          n
        ))) : o ? o !== e.memoizedState ? ($a(t), ht(t), Uh(t, o)) : (ht(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && $a(t), ht(t), pf(
          t,
          l,
          e,
          a,
          n
        )), null;
      case 27:
        if (ue(t), n = ye.current, l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && $a(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(u(166));
            return ht(t), t.subtreeFlags &= -33554433, null;
          }
          e = ve.current, er(t) ? hp(t) : (e = ng(l, a, n), t.stateNode = e, $a(t));
        }
        return ht(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (ue(t), l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && $a(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(u(166));
            return ht(t), t.subtreeFlags &= -33554433, null;
          }
          if (o = ve.current, er(t))
            hp(t);
          else {
            var f = Co(
              ye.current
            );
            switch (o) {
              case 1:
                o = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  l
                );
                break;
              case 2:
                o = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  l
                );
                break;
              default:
                switch (l) {
                  case "svg":
                    o = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      l
                    );
                    break;
                  case "math":
                    o = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l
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
                    o = typeof a.is == "string" ? f.createElement(l, { is: a.is }) : f.createElement(l);
                }
            }
            o[_t] = t, o[Ft] = a;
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
        return ht(t), t.subtreeFlags &= -33554433, pf(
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
          if (e = ye.current, er(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, l = Zt, l !== null)
              switch (l.tag) {
                case 27:
                case 5:
                  a = l.memoizedProps;
              }
            e[_t] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Dm(e.nodeValue, n)), e || bi(t, !0);
          } else
            e = Co(e).createTextNode(
              a
            ), e[_t] = t, t.stateNode = e;
        }
        return ht(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = er(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[_t] = t;
            } else
              ol(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ht(t), e = !1;
          } else
            n = _c(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Rn(t), t) : (Rn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return ht(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (l = er(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!l) throw Error(u(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(u(317));
              l[_t] = t;
            } else
              ol(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ht(t), l = !1;
          } else
            l = _c(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), l = !0;
          if (!l)
            return t.flags & 256 ? (Rn(t), t) : (Rn(t), null);
        }
        return Rn(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, l = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (l = a.alternate.memoizedState.cachePool.pool), o = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (o = a.memoizedState.cachePool.pool), o !== l && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Xs(t, t.updateQueue), ht(t), null);
      case 4:
        return Nt(), e === null && Jf(t.stateNode.containerInfo), t.flags |= 67108864, ht(t), null;
      case 10:
        return Qa(t.type), ht(t), null;
      case 19:
        if (Hc(t), a = t.memoizedState, a === null) return ht(t), null;
        if (l = (t.flags & 128) !== 0, o = a.rendering, o === null)
          if (l) go(a, !1);
          else {
            if (At !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (o = js(e), o !== null) {
                  for (t.flags |= 128, go(a, !1), e = o.updateQueue, t.updateQueue = e, Xs(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    up(n, e), n = n.sibling;
                  return co(
                    t,
                    nn.current & 1 | 2
                  ), He && Ga(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && It() > nu && (t.flags |= 128, l = !0, go(a, !1), t.lanes = 4194304);
          }
        else {
          if (!l)
            if (e = js(o), e !== null) {
              if (t.flags |= 128, l = !0, e = e.updateQueue, t.updateQueue = e, Xs(t, e), go(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !o.alternate && !He)
                return ht(t), null;
            } else
              2 * It() - a.renderingStartTime > nu && n !== 536870912 && (t.flags |= 128, l = !0, go(a, !1), t.lanes = 4194304);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = It(), e.sibling = null, o = nn.current, o = l ? o & 1 | 2 : o & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || He ? co(t, o) : (n = o, Oe(tn, t), Oe(nn, n), fn === null && (fn = t)), He && Ga(t, a.treeForkCount), e;
        }
        return ht(t), null;
      case 22:
      case 23:
        return Rn(t), Dc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (ht(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ht(t), n = t.updateQueue, n !== null && Xs(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && Be(dl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Qa(Ht), ht(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, ht(t), null;
    }
    throw Error(u(156, t.tag));
  }
  function I1(e, t) {
    switch (wc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Qa(Ht), Nt(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ue(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Rn(t), t.alternate === null)
            throw Error(u(340));
          ol();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Rn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(u(340));
          ol();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Hc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Nt(), null;
      case 10:
        return Qa(t.type), null;
      case 22:
      case 23:
        return Rn(t), Dc(), e !== null && Be(dl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Qa(Ht), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Hh(e, t) {
    switch (wc(t), t.tag) {
      case 3:
        Qa(Ht), Nt();
        break;
      case 26:
      case 27:
      case 5:
        ue(t);
        break;
      case 4:
        Nt();
        break;
      case 31:
        t.memoizedState !== null && Rn(t);
        break;
      case 13:
        Rn(t);
        break;
      case 19:
        Hc(t);
        break;
      case 10:
        Qa(t.type);
        break;
      case 22:
      case 23:
        Rn(t), Dc(), e !== null && Be(dl);
        break;
      case 24:
        Qa(Ht);
    }
  }
  function vo(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var l = a.next;
        n = l;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var o = n.create, f = n.inst;
            a = o(), f.destroy = a;
          }
          n = n.next;
        } while (n !== l);
      }
    } catch (h) {
      it(t, t.return, h);
    }
  }
  function Ni(e, t, n) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var o = l.next;
        a = o;
        do {
          if ((a.tag & e) === e) {
            var f = a.inst, h = f.destroy;
            if (h !== void 0) {
              f.destroy = void 0, l = t;
              var S = n, A = h;
              try {
                A();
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
  function Bh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Cp(t, n);
      } catch (a) {
        it(e, e.return, a);
      }
    }
  }
  function qh(e, t, n) {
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
  function ba(e, t) {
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
            var l = e.stateNode, o = La(e.memoizedProps, l);
            (l.ref === null || l.ref.name !== o) && (l.ref = Zm(o)), a = l.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var f = new qn(e);
              m(
                e.child,
                !1,
                Lb,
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
  function Qs(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        Wm(
          e.stateNode,
          t[n]
        );
  }
  function Lh(e) {
    for (var t = e.return; t !== null && (mf(t) && Wm(e.stateNode, t.stateNode), !hf(t)); )
      t = t.return;
  }
  function yo(e) {
    for (var t = e.return; t !== null && (mf(t) && Yb(e.stateNode, t.stateNode), !hf(t)); )
      t = t.return;
  }
  function hf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function mf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function gf(e) {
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
  function vf(e, t, n) {
    try {
      var a = e.stateNode;
      Sb(a, e.type, n, t), a[Ft] = t;
    } catch (l) {
      it(e, e.return, l);
    }
  }
  function Yh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Di(e.type) || e.tag === 4;
  }
  function yf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Yh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Di(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function bf(e, t, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(l, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(l), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = pn)), Qs(e, a), be = !0;
    else if (l !== 4 && (l === 27 && (Qs(e, a), a = null, Di(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (bf(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        bf(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Zs(e, t, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? n.insertBefore(l, t) : n.appendChild(l), Qs(e, a), be = !0;
    else if (l !== 4 && (l === 27 && (Qs(e, a), a = null, Di(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (Zs(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        Zs(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Vh(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, l = t.attributes; l.length; )
        t.removeAttributeNode(l[0]);
      ln(t, a, n), t[_t] = e, t[Ft] = n;
    } catch (o) {
      it(e, e.return, o);
    }
  }
  var Ks = !1, Dn = null;
  function Gh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Ks = !0);
  }
  var xa = null;
  function Xh() {
    var e = xa;
    return xa = null, e;
  }
  var wn = 0;
  function sr(e, t, n, a, l) {
    return wn = 0, Qh(
      e.child,
      t,
      n,
      a,
      l
    );
  }
  function Qh(e, t, n, a, l) {
    for (var o = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (a !== null) {
          var h = nd(f);
          a.push(h), h.view && (o = !0);
        } else
          o || nd(f).view && (o = !0);
        Ks = !0, Xm(
          f,
          wn === 0 ? t : t + "_" + wn,
          n
        ), wn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && l || Qh(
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
  function wa(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Qm(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || wa(
        e.child,
        t
      )), e = e.sibling;
  }
  function Js(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Js(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(u(544));
          var n = t.name;
          t = Ya(t.default, t.share), t !== "none" && (sr(
            e,
            n,
            t,
            null,
            !1
          ) || wa(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function xf(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, l = La(a, n), o = Ya(
        a.default,
        n.paired ? a.share : a.enter
      );
      o !== "none" ? sr(e, l, o, null, !1) ? (Js(e), n.paired || t || gr(e, a.onEnter)) : wa(e.child, !1) : Js(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        xf(e, t), e = e.sibling;
    else Js(e);
  }
  function wf(e) {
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
                  var o = Ya(
                    n.default,
                    n.share
                  );
                  if (o !== "none" && (sr(
                    e,
                    a,
                    o,
                    null,
                    !1
                  ) ? (o = e.stateNode, l.paired = o, o.paired = l, gr(e, n.onShare)) : wa(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            wf(e);
          }
          e = e.sibling;
        }
    }
  }
  function Sf(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = La(t, e.stateNode), a = Dn !== null ? Dn.get(n) : void 0, l = Ya(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      l !== "none" && (sr(e, n, l, null, !1) ? a !== void 0 ? (l = e.stateNode, a.paired = l, l.paired = a, Dn.delete(n), gr(e, t.onShare)) : gr(e, t.onExit) : wa(e.child, !1)), Dn !== null && wf(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Sf(e), e = e.sibling;
    else
      Dn !== null && wf(e);
  }
  function Zh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = La(t, e.stateNode);
        t = Ya(t.default, t.update), e.flags &= -5, t !== "none" && sr(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Zh(e);
      e = e.sibling;
    }
  }
  function _f(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, wa(e.child, !1));
          }
          _f(e);
        }
        e = e.sibling;
      }
  }
  function $s(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, wa(e.child, !1), _f(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        $s(e), e = e.sibling;
    else _f(e);
  }
  function Kh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? wa(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Kh(e), e = e.sibling;
  }
  function Ef(e, t, n, a, l, o, f) {
    for (var h = !1; t !== null; ) {
      if (t.tag === 5) {
        var S = t.stateNode;
        if (o !== null && wn < o.length) {
          var A = o[wn], H = nd(S);
          (A.view || H.view) && (h = !0);
          var G;
          if (G = (e.flags & 4) === 0)
            if (H.clip) G = !0;
            else {
              G = A.rect;
              var N = H.rect;
              G = G.y !== N.y || G.x !== N.x || G.height !== N.height || G.width !== N.width;
            }
          G && (e.flags |= 4), H.abs ? H = !A.abs : (A = A.rect, H = H.rect, H = A.height !== H.height || A.width !== H.width), H && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Xm(
          S,
          wn === 0 ? n : n + "_" + wn,
          l
        ), h && (e.flags & 4) !== 0 || (xa === null && (xa = []), xa.push(
          S,
          wn === 0 ? a : a + "_" + wn,
          t.memoizedProps
        )), wn++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? e.flags |= t.flags & 32 : Ef(
        e,
        t.child,
        n,
        a,
        l,
        o,
        f
      ) && (h = !0));
      t = t.sibling;
    }
    return h;
  }
  function Jh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, l = La(n, a), o = Ya(n.default, n.update), f;
        f = e.memoizedState, e.memoizedState = null, a = e;
        var h = e.child;
        wn = 0, l = Ef(
          a,
          h,
          l,
          l,
          o,
          f,
          !1
        ), (e.flags & 4) !== 0 && l && gr(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Jh(e);
      e = e.sibling;
    }
  }
  var Kt = !1, tt = !1, Sa = !1, Tf = !1, $h = typeof WeakSet == "function" ? WeakSet : Set, Jt = null, _a = !1, bo = !1, Is = !1, zf = !1;
  function F1(e, t, n) {
    if (e = e.containerInfo, Ff = zr, e = P0(e), fc(e)) {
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
            var o = l.anchorOffset, f = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break e;
            }
            var h = 0, S = -1, A = -1, H = 0, G = 0, N = e, R = null;
            t: for (; ; ) {
              for (var W; N !== a || o !== 0 && N.nodeType !== 3 || (S = h + o), N !== f || l !== 0 && N.nodeType !== 3 || (A = h + l), N.nodeType === 3 && (h += N.nodeValue.length), (W = N.firstChild) !== null; )
                R = N, N = W;
              for (; ; ) {
                if (N === e) break t;
                if (R === a && ++H === o && (S = h), R === f && ++G === l && (A = h), (W = N.nextSibling) !== null) break;
                N = R, R = N.parentNode;
              }
              N = W;
            }
            a = S === -1 || A === -1 ? null : { start: S, end: A };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Wf = { focusedElem: e, selectionRange: a }, zr = !1, n = (n & 335544064) === n, Jt = t, t = n ? 9270 : 1024; Jt !== null; ) {
      if (e = Jt, n && (a = e.deletions, a !== null))
        for (o = 0; o < a.length; o++)
          n && Sf(a[o]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && Gh(e), Fs(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && Sf(a), Fs(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && Gh(e), Fs(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, Jt = a) : (n && Zh(e), Fs(n));
      }
    }
    Dn = null;
  }
  function Fs(e) {
    for (; Jt !== null; ) {
      var t = Jt, n = e, a = t.alternate, l = t.flags;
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
              var f = vl(
                t.type,
                l
              );
              n = o.getSnapshotBeforeUpdate(
                f,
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
              ld(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ld(a);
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
          n && a !== null && (n = La(
            a.memoizedProps,
            a.stateNode
          ), l = t.memoizedProps, l = Ya(l.default, l.update), l !== "none" && sr(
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
        a.return = t.return, Jt = a;
        break;
      }
      Jt = t.return;
    }
  }
  function Ih(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Ea(e, n), a & 4 && vo(5, n);
        break;
      case 1:
        if (Ea(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (f) {
              it(n, n.return, f);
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
            } catch (f) {
              it(
                n,
                n.return,
                f
              );
            }
          }
        a & 64 && Bh(n), a & 512 && ba(n, n.return);
        break;
      case 3:
        if (Ea(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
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
            Cp(e, t);
          } catch (f) {
            it(n, n.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Vh(n);
      case 26:
      case 5:
        Ea(e, n), t === null && a & 4 && gf(n), a & 512 && ba(n, n.return);
        break;
      case 12:
        Ea(e, n);
        break;
      case 31:
        Ea(e, n), a & 4 && em(e, n);
        break;
      case 13:
        Ea(e, n), a & 4 && tm(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = ub.bind(
          null,
          n
        ), Xb(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || Kt, !a) {
          var o = t !== null && t.memoizedState !== null || tt;
          t = Kt, l = tt, Kt = a, (tt = o) && !l ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), da(
            e,
            n,
            a
          )) : Ea(e, n), Kt = t, tt = l;
        }
        break;
      case 30:
        Ea(e, n), a & 512 && ba(n, n.return);
        break;
      case 7:
        a & 512 && ba(n, n.return);
      default:
        Ea(e, n);
    }
  }
  function Cf(e, t) {
    for (e = e.child; e !== null; )
      Fh(e, t), e = e.sibling;
  }
  function Fh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var l = e.stateNode, o = e.memoizedProps.style, f = o != null && o.hasOwnProperty("display") ? o.display : null;
            l.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (S) {
          it(e, e.return, S);
        }
        Nf(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, be = !0;
        } catch (S) {
          it(e, e.return, S);
        }
        break;
      case 18:
        try {
          var h = e.stateNode;
          t ? Gm(h, !0) : Gm(e.stateNode, !1);
        } catch (S) {
          it(e, e.return, S);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Cf(e, t);
        break;
      default:
        Cf(e, t);
    }
  }
  function Nf(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              Fh(n, a);
              break e;
            case 22:
              n.memoizedState === null && Nf(n, a);
              break e;
            default:
              Nf(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function Wh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Wh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Vl(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var yt = null, Sn = !1;
  function ca(e, t, n) {
    for (n = n.child; n !== null; )
      Ph(e, t, n), n = n.sibling;
  }
  function Ph(e, t, n) {
    if (un && typeof un.onCommitFiberUnmount == "function")
      try {
        un.onCommitFiberUnmount(ri, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        tt || an(n, t), ca(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !tt && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        tt || an(n, t), yo(n);
        var a = yt, l = Sn;
        Di(n.type) && (yt = n.stateNode, Sn = !1), ca(
          e,
          t,
          n
        ), ag(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), yt = a, Sn = l;
        break;
      case 5:
        tt || an(n, t), yo(n);
      case 6:
        if (n.tag === 6 && yo(n), a = yt, l = Sn, yt = null, ca(
          e,
          t,
          n
        ), yt = a, Sn = l, yt !== null)
          if (Sn)
            try {
              (yt.nodeType === 9 ? yt.body : yt.nodeName === "HTML" ? yt.ownerDocument.body : yt).removeChild(n.stateNode), be = !0;
            } catch (o) {
              it(
                n,
                t,
                o
              );
            }
          else
            try {
              yt.removeChild(n.stateNode), be = !0;
            } catch (o) {
              it(
                n,
                t,
                o
              );
            }
        break;
      case 18:
        yt !== null && (Sn ? (e = yt, Vm(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Cr(e)) : Vm(yt, n.stateNode));
        break;
      case 4:
        a = yt, l = Sn, yt = n.stateNode.containerInfo, Sn = !0, ca(
          e,
          t,
          n
        ), yt = a, Sn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ni(2, n, t), tt || Ni(4, n, t), ca(
          e,
          t,
          n
        );
        break;
      case 1:
        tt || (an(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && qh(
          n,
          t,
          a
        )), ca(
          e,
          t,
          n
        );
        break;
      case 21:
        ca(
          e,
          t,
          n
        );
        break;
      case 22:
        tt = (a = tt) || n.memoizedState !== null, ca(
          e,
          t,
          n
        ), tt = a;
        break;
      case 30:
        an(n, t), ca(
          e,
          t,
          n
        );
        break;
      case 7:
        tt || an(n, t), ca(
          e,
          t,
          n
        );
        break;
      default:
        ca(
          e,
          t,
          n
        );
    }
  }
  function em(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Cr(e);
      } catch (n) {
        it(t, t.return, n);
      }
    }
  }
  function tm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Cr(e);
      } catch (n) {
        it(t, t.return, n);
      }
  }
  function W1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new $h()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new $h()), t;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function Ws(e, t) {
    var n = W1(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var l = cb.bind(null, e, a);
        a.then(l, l);
      }
    });
  }
  function gn(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var o = a[l], f = e, h = t, S = h;
        e: for (; S !== null; ) {
          switch (S.tag) {
            case 27:
              if (Di(S.type)) {
                yt = S.stateNode, Sn = !1;
                break e;
              }
              break;
            case 5:
              yt = S.stateNode, Sn = !1;
              break e;
            case 3:
            case 4:
              yt = S.stateNode.containerInfo, Sn = !0;
              break e;
          }
          S = S.return;
        }
        if (yt === null) throw Error(u(160));
        Ph(f, h, o), yt = null, Sn = !1, f = o.alternate, f !== null && (f.return = null), o.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        nm(t, e, n), t = t.sibling;
  }
  var fa = null;
  function nm(e, t, n) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (l & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var o = 0; o < a.length; o++) {
            var f = a[o];
            f.ref.impl = f.nextImpl;
          }
        gn(t, e, n), vn(e), l & 4 && (Ni(3, e, e.return), vo(3, e), Ni(5, e, e.return));
        break;
      case 1:
        gn(t, e, n), vn(e), l & 512 && (tt || a === null || an(a, a.return)), l & 64 && Kt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (o = fa, gn(t, e, n), vn(e), l & 512 && (tt || a === null || an(a, a.return)), l & 4)
          if (l = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (Kt)
                  e.stateNode = qm(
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
                        )), ln(a, t, n), a[_t] = e, $(a), t = a;
                        break e;
                      case "link":
                        if (o = ug(
                          "link",
                          "href",
                          l
                        ).get(t + (n.href || ""))) {
                          for (f = 0; f < o.length; f++)
                            if (a = o[f], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              o.splice(f, 1);
                              break t;
                            }
                        }
                        a = l.createElement(t), ln(a, t, n), l.head.appendChild(a);
                        break;
                      case "meta":
                        if (o = ug(
                          "meta",
                          "content",
                          l
                        ).get(t + (n.content || ""))) {
                          for (f = 0; f < o.length; f++)
                            if (a = o[f], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              o.splice(f, 1);
                              break t;
                            }
                        }
                        a = l.createElement(t), ln(a, t, n), l.head.appendChild(a);
                        break;
                      default:
                        throw Error(u(468, t));
                    }
                    a[_t] = e, $(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                Kt || dd(o, e.type, e.stateNode);
            else
              e.stateNode = sg(
                o,
                n,
                e.memoizedProps
              );
          else
            l !== n ? (l === null ? (t = a.stateNode, t === null || tt || t.parentNode.removeChild(t)) : l.count--, n === null ? Kt || dd(o, e.type, e.stateNode) : sg(o, n, e.memoizedProps)) : n === null && e.stateNode !== null && vf(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        gn(t, e, n), vn(e), l & 512 && (tt || a === null || an(a, a.return)), a !== null && l & 4 && vf(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (o = Sa, Sa = !1, gn(t, e, n), Sa = o, vn(e), l & 512 && (tt || a === null || an(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            dn(t, ""), be = !0;
          } catch (H) {
            it(e, e.return, H);
          }
        }
        l & 4 && e.stateNode != null && (t = e.memoizedProps, vf(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), l & 1024 && (Tf = !0);
        break;
      case 6:
        if (gn(t, e, n), vn(e), l & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, be = !0;
          } catch (H) {
            it(e, e.return, H);
          }
        }
        break;
      case 3:
        if (be = !1, pu = null, o = fa, fa = No(t.containerInfo), gn(t, e, n), fa = o, vn(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Cr(t.containerInfo);
          } catch (H) {
            it(e, e.return, H);
          }
        Tf && (Tf = !1, am(e)), be = !1;
        break;
      case 4:
        l = Sa, Sa = Kt, a = Yt(), o = fa, fa = No(
          e.stateNode.containerInfo
        ), gn(t, e, n), vn(e), fa = o, be && bo && (Is = !0), be = a, Sa = l;
        break;
      case 12:
        gn(t, e, n), vn(e);
        break;
      case 31:
        gn(t, e, n), vn(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ws(e, t)));
        break;
      case 13:
        gn(t, e, n), vn(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (tu = It()), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ws(e, t)));
        break;
      case 22:
        o = e.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var h = Kt, S = tt, A = Sa;
        Kt = h || o, Sa = A || o, tt = S || f, gn(t, e, n), tt = S, Sa = A, Kt = h, vn(e), l & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || a === null || f || Kt || tt || (t = f || tt, n = Kt, a = tt, Kt = o || Kt, tt = t, ji(e, 2), Kt = n, tt = a), !o && Sa || Cf(e, o)), l & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Ws(e, n))));
        break;
      case 19:
        gn(t, e, n), vn(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ws(e, t)));
        break;
      case 30:
        l & 512 && (tt || a === null || an(a, a.return)), l = Yt(), o = bo, f = (n & 335544064) === n, h = e.memoizedProps, bo = f && Ya(
          h.default,
          h.update
        ) !== "none", gn(t, e, n), vn(e), f && a !== null && be && (e.flags |= 4), bo = o, be = l;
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
          if (Yh(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var l = e.return; l !== null; ) {
          if (mf(l)) {
            var o = l.stateNode;
            a === null ? a = [o] : a.push(o);
          }
          if (hf(l)) break;
          l = l.return;
        }
        var f = a;
        if (n == null) throw Error(u(160));
        switch (n.tag) {
          case 27:
            var h = n.stateNode, S = yf(e);
            Zs(
              e,
              S,
              h,
              f
            );
            break;
          case 5:
            var A = n.stateNode;
            n.flags & 32 && (dn(A, ""), n.flags &= -33);
            var H = yf(e);
            Zs(
              e,
              H,
              A,
              f
            );
            break;
          case 3:
          case 4:
            var G = n.stateNode.containerInfo, N = yf(e);
            bf(
              e,
              N,
              G,
              f
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (R) {
        it(e, e.return, R);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function am(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        am(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, zr = !0, t.reset(), zr = !1), e = e.sibling;
      }
  }
  function ur(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        im(t, e), t = t.sibling;
    else Jh(t);
  }
  function im(e, t) {
    var n = e.alternate;
    if (n === null) xf(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (zf = _a = !1, Xh(), ur(t, e), !_a && !Is) {
            if (e = xa, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var l = e[a + 1];
                Qm(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), zf = !0;
          }
          xa = null;
          break;
        case 5:
          ur(t, e);
          break;
        case 4:
          a = _a, _a = !1, ur(t, e), _a && (Is = !0), _a = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? xf(e, !1) : ur(t, e));
          break;
        case 30:
          a = _a, l = Xh(), _a = !1, ur(t, e), _a && (e.flags |= 4);
          var o = e.memoizedProps, f = e.stateNode;
          t = La(o, f), f = La(n.memoizedProps, f);
          var h = Ya(o.default, o.update);
          h === "none" ? t = !1 : (o = n.memoizedState, n.memoizedState = null, n = e.child, wn = 0, t = Ef(
            e,
            n,
            t,
            f,
            h,
            o,
            !0
          ), wn !== (o === null ? 0 : o.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (gr(
            e,
            e.memoizedProps.onUpdate
          ), xa = l) : l !== null && (l.push.apply(l, xa), xa = l), _a = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          ur(t, e);
      }
  }
  function Ea(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Ih(e, t.alternate, t), t = t.sibling;
  }
  function ji(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ni(4, n, n.return), ji(
            n,
            a
          );
          break;
        case 1:
          an(n, n.return);
          var l = n.stateNode;
          typeof l.componentWillUnmount == "function" && qh(
            n,
            n.return,
            l
          ), ji(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && ag(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          an(n, n.return), n.tag !== 5 && n.tag !== 27 || yo(n), ji(
            n,
            a
          );
          break;
        case 6:
          yo(n);
          break;
        case 26:
          an(n, n.return), l = n.stateNode, n.memoizedState !== null || l === null || tt || l.parentNode.removeChild(l), ji(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && ji(
            n,
            a
          );
          break;
        case 30:
          an(n, n.return), ji(
            n,
            a
          );
          break;
        case 7:
          an(n, n.return);
        default:
          ji(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function da(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, l = e, o = t, f = o.flags, h = (n & 1) !== 0;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          da(
            l,
            o,
            n
          ), vo(4, o);
          break;
        case 1:
          if (da(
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
              var A = l.shared.hiddenCallbacks;
              if (A !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < A.length; l++)
                  zp(A[l], S);
            } catch (H) {
              it(a, a.return, H);
            }
          }
          h && f & 64 && Bh(o), ba(o, o.return);
          break;
        case 27:
          (n & 2) !== 0 && Vh(o);
        case 5:
          o.tag !== 5 && o.tag !== 27 || Lh(o), da(
            l,
            o,
            n
          ), h && a === null && f & 4 && gf(o), ba(o, o.return);
          break;
        case 6:
          Lh(o);
          break;
        case 26:
          S = o.stateNode, o.memoizedState !== null || S === null || Kt || dd(
            No(S.ownerDocument),
            o.type,
            S
          ), da(
            l,
            o,
            n
          ), h && a === null && f & 4 && gf(o), ba(o, o.return);
          break;
        case 12:
          da(
            l,
            o,
            n
          );
          break;
        case 31:
          da(
            l,
            o,
            n
          ), h && f & 4 && em(l, o);
          break;
        case 13:
          da(
            l,
            o,
            n
          ), h && f & 4 && tm(l, o);
          break;
        case 22:
          o.memoizedState === null && da(
            l,
            o,
            n
          ), ba(o, o.return);
          break;
        case 30:
          da(
            l,
            o,
            n
          ), ba(o, o.return);
          break;
        case 7:
          ba(o, o.return);
        default:
          da(
            l,
            o,
            n
          );
      }
      t = t.sibling;
    }
  }
  function jf(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ao(n));
  }
  function Af(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ao(e));
  }
  function In(e, t, n, a) {
    var l = (n & 335544064) === n;
    if (t.subtreeFlags & (l ? 10262 : 10256))
      for (t = t.child; t !== null; )
        lm(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else l && Kh(t);
  }
  function lm(e, t, n, a) {
    var l = (n & 335544064) === n;
    l && t.alternate === null && t.return !== null && t.return.alternate !== null && $s(t);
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
        ), o & 2048 && vo(9, t);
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
        ), l && zf && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), o & 2048 && (o = null, t.alternate !== null && (o = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== o && (t.refCount++, o != null && ao(o)));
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
            var f = t.memoizedProps, h = f.id, S = f.onPostCommit;
            typeof S == "function" && S(
              h,
              t.alternate === null ? "mount" : "update",
              o.passiveEffectDuration,
              -0
            );
          } catch (A) {
            it(t, t.return, A);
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
        f = t.stateNode, h = t.alternate, t.memoizedState !== null ? (l && h !== null && h.memoizedState === null && $s(h), f._visibility & 2 ? In(
          e,
          t,
          n,
          a
        ) : xo(
          e,
          t
        )) : (l && h !== null && h.memoizedState !== null && $s(t), f._visibility & 2 ? In(
          e,
          t,
          n,
          a
        ) : (f._visibility |= 2, cr(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), o & 2048 && jf(h, t);
        break;
      case 24:
        In(
          e,
          t,
          n,
          a
        ), o & 2048 && Af(t.alternate, t);
        break;
      case 30:
        l && (o = t.alternate, o !== null && (wa(o.child, !0), wa(t.child, !0))), In(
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
  function cr(e, t, n, a, l) {
    for (l = l && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var o = e, f = t, h = n, S = a, A = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          cr(
            o,
            f,
            h,
            S,
            l
          ), vo(8, f);
          break;
        case 23:
          break;
        case 22:
          var H = f.stateNode;
          f.memoizedState !== null ? H._visibility & 2 ? cr(
            o,
            f,
            h,
            S,
            l
          ) : xo(
            o,
            f
          ) : (H._visibility |= 2, cr(
            o,
            f,
            h,
            S,
            l
          )), l && A & 2048 && jf(
            f.alternate,
            f
          );
          break;
        case 24:
          cr(
            o,
            f,
            h,
            S,
            l
          ), l && A & 2048 && Af(f.alternate, f);
          break;
        default:
          cr(
            o,
            f,
            h,
            S,
            l
          );
      }
      t = t.sibling;
    }
  }
  function xo(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, l = a.flags;
        switch (a.tag) {
          case 22:
            xo(n, a), l & 2048 && jf(
              a.alternate,
              a
            );
            break;
          case 24:
            xo(n, a), l & 2048 && Af(a.alternate, a);
            break;
          default:
            xo(n, a);
        }
        t = t.sibling;
      }
  }
  var yl = 8192;
  function bl(e, t, n) {
    if (e.subtreeFlags & yl)
      for (e = e.child; e !== null; )
        rm(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function rm(e, t, n) {
    switch (e.tag) {
      case 26:
        bl(
          e,
          t,
          n
        ), e.flags & yl && (e.memoizedState !== null ? ix(
          n,
          fa,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && pg(n, e)));
        break;
      case 5:
        bl(
          e,
          t,
          n
        ), e.flags & yl && (e = e.stateNode, (t & 335544128) === t && pg(n, e));
        break;
      case 3:
      case 4:
        var a = fa;
        fa = No(e.stateNode.containerInfo), bl(
          e,
          t,
          n
        ), fa = a;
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
  function om(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function wo(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          Jt = a, um(
            a,
            e
          );
        }
      om(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        sm(e), e = e.sibling;
  }
  function sm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        wo(e), e.flags & 2048 && Ni(9, e, e.return);
        break;
      case 3:
        wo(e);
        break;
      case 12:
        wo(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Ps(e)) : wo(e);
        break;
      default:
        wo(e);
    }
  }
  function Ps(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          Jt = a, um(
            a,
            e
          );
        }
      om(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ni(8, t, t.return), Ps(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Ps(t));
          break;
        default:
          Ps(t);
      }
      e = e.sibling;
    }
  }
  function um(e, t) {
    for (; Jt !== null; ) {
      var n = Jt;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Ni(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          ao(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, Jt = a;
      else
        e: for (n = e; Jt !== null; ) {
          a = Jt;
          var l = a.sibling, o = a.return;
          if (Wh(a), a === n) {
            Jt = null;
            break e;
          }
          if (l !== null) {
            l.return = o, Jt = l;
            break e;
          }
          Jt = o;
        }
    }
  }
  var P1 = {
    getCacheForType: function(e) {
      var t = en(Ht), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return en(Ht).controller.signal;
    }
  }, eb = typeof WeakMap == "function" ? WeakMap : Map, Pe = 0, dt = null, qe = null, Xe = 0, at = 0, Un = null, Ai = !1, fr = !1, Of = !1, Ia = 0, At = 0, Oi = 0, xl = 0, eu = 0, Hn = 0, dr = 0, So = null, _n = null, kf = !1, tu = 0, cm = 0, nu = 1 / 0, au = null, ki = null, Tt = 0, pa = null, wl = null, Ta = 0, Mf = 0, Rf = null, fm = null, pr = null, hr = null, mr = null, _o = 0, iu = null;
  function Bn() {
    return (Pe & 2) !== 0 && Xe !== 0 ? Xe & -Xe : ae.T !== null ? Xf() : Gn();
  }
  function dm() {
    if (Hn === 0)
      if ((Xe & 536870912) === 0 || He) {
        var e = ga;
        ga <<= 1, (ga & 3932160) === 0 && (ga = 262144), Hn = e;
      } else Hn = 536870912;
    return e = tn.current, e !== null && (e.flags |= 32), Hn;
  }
  function gr(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = Zm(
        La(e.memoizedProps, n)
      )), hr === null && (hr = []), hr.push(t.bind(null, a));
    }
  }
  function En(e, t, n) {
    (e === dt && (at === 2 || at === 9) || e.cancelPendingCommit !== null) && (vr(e, 0), Mi(
      e,
      Xe,
      Hn,
      !1
    )), Ha(e, n), ((Pe & 2) === 0 || e !== dt) && (e === dt && ((Pe & 2) === 0 && (xl |= n), At === 4 && Mi(
      e,
      Xe,
      Hn,
      !1
    )), za(e));
  }
  function pm(e, t, n) {
    if ((Pe & 6) !== 0) throw Error(u(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || la(e, t), l = a ? ab(e, t) : Uf(e, t, !0), o = a;
    do {
      if (l === 0) {
        fr && !a && Mi(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, o && !tb(n)) {
          l = Uf(e, t, !1), o = !1;
          continue;
        }
        if (l === 2) {
          if (o = t, e.errorRecoveryDisabledLanes & o)
            var f = 0;
          else
            f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            e: {
              var h = e;
              l = So;
              var S = h.current.memoizedState.isDehydrated;
              if (S && (vr(h, f).flags |= 256), f = Uf(
                h,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Of && !S) {
                  h.errorRecoveryDisabledLanes |= o, xl |= o, l = 4;
                  break e;
                }
                o = _n, _n = l, o !== null && (_n === null ? _n = o : _n.push.apply(
                  _n,
                  o
                ));
              }
              l = f;
            }
            if (o = !1, l !== 2) continue;
          }
        }
        if (l === 1) {
          vr(e, 0), Mi(e, t, 0, !0);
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
              Mi(
                a,
                t,
                Hn,
                !Ai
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
          if ((t & 62914560) === t && (l = tu + 300 - It(), 10 < l)) {
            if (Mi(
              a,
              t,
              Hn,
              !Ai
            ), ia(a, 0, !0) !== 0) break e;
            Ta = t, a.timeoutHandle = td(
              hm.bind(
                null,
                a,
                n,
                _n,
                au,
                kf,
                t,
                Hn,
                xl,
                dr,
                Ai,
                o,
                "Throttled",
                -0,
                0
              ),
              l
            );
            break e;
          }
          hm(
            a,
            n,
            _n,
            au,
            kf,
            t,
            Hn,
            xl,
            dr,
            Ai,
            o,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    za(e);
  }
  function hm(e, t, n, a, l, o, f, h, S, A, H, G, N, R) {
    e.timeoutHandle = -1;
    var W = t.subtreeFlags, de = (o & 335544064) === o;
    if (G = null, (de || W & 8192 || (W & 16785408) === 16785408) && (G = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: pn
    }, Dn = null, rm(
      t,
      o,
      G
    ), de && (W = G, de = e.containerInfo, de = (de.nodeType === 9 ? de : de.ownerDocument).__reactViewTransition, de != null && (W.count++, W.waitingForViewTransition = !0, W = Oo.bind(W), de.finished.then(W, W))), W = (o & 62914560) === o ? tu - It() : (o & 4194048) === o ? cm - It() : 0, W = lx(
      G,
      W
    ), W !== null)) {
      Ta = o, e.cancelPendingCommit = W(
        Sm.bind(
          null,
          e,
          t,
          o,
          n,
          a,
          l,
          f,
          h,
          S,
          A,
          H,
          G,
          null,
          N,
          R
        )
      ), Mi(e, o, f, !A);
      return;
    }
    Sm(
      e,
      t,
      o,
      n,
      a,
      l,
      f,
      h,
      S,
      A,
      H,
      G
    );
  }
  function tb(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var l = n[a], o = l.getSnapshot;
          l = l.value;
          try {
            if (!Mn(o(), l)) return !1;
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
  function Mi(e, t, n, a) {
    t = ci(e, t), t &= ~eu, t &= ~xl, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var l = t; 0 < l; ) {
      var o = 31 - Xt(l), f = 1 << o;
      a[o] = -1, l &= ~f;
    }
    n !== 0 && oa(e, n, t);
  }
  function lu() {
    return (Pe & 6) === 0 ? (Eo(0), !1) : !0;
  }
  function Df() {
    if (qe !== null) {
      if (at === 0)
        var e = qe.return;
      else
        e = qe, Xa = sl = null, Vc(e), ar = null, ro = 0, e = qe;
      for (; e !== null; )
        Hh(e.alternate, e), e = e.return;
      qe = null;
    }
  }
  function vr(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, Tb(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Ta = 0, Df(), dt = e, qe = n = Va(e.current, null), Xe = t, at = 0, Un = null, Ai = !1, fr = la(e, t), Of = !1, dr = Hn = eu = xl = Oi = At = 0, _n = So = null, kf = !1, Ia = ci(e, t), ps(), n;
  }
  function mm(e, t) {
    Me = null, ae.H = Bs, t === nr || t === Es ? (t = Sp(), at = 3) : t === jc ? (t = Sp(), at = 4) : at = t === af ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Un = t, qe === null && (At = 1, qs(
      e,
      Zn(t, e.current)
    ));
  }
  function gm() {
    var e = tn.current;
    return e === null ? !0 : (Xe & 4194048) === Xe ? fn === null : (Xe & 62914560) === Xe || (Xe & 536870912) !== 0 ? e === fn : !1;
  }
  function vm() {
    var e = ae.H;
    return ae.H = Bs, e === null ? Bs : e;
  }
  function ym() {
    var e = ae.A;
    return ae.A = P1, e;
  }
  function ru() {
    At = 4, Ai || (Xe & 4194048) !== Xe && tn.current !== null || (fr = !0), (Oi & 134217727) === 0 && (xl & 134217727) === 0 || dt === null || Mi(
      dt,
      Xe,
      Hn,
      !1
    );
  }
  function Uf(e, t, n) {
    var a = Pe;
    Pe |= 2;
    var l = vm(), o = ym();
    (dt !== e || Xe !== t) && (au = null, vr(e, t)), t = !1;
    var f = At;
    e: do
      try {
        if (at !== 0 && qe !== null) {
          var h = qe, S = Un;
          switch (at) {
            case 8:
              Df(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              tn.current === null && (t = !0);
              var A = at;
              if (at = 0, Un = null, yr(e, h, S, A), n && fr) {
                f = 0;
                break e;
              }
              break;
            default:
              A = at, at = 0, Un = null, yr(e, h, S, A);
          }
        }
        nb(), f = At;
        break;
      } catch (H) {
        mm(e, H);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Xa = sl = null, Pe = a, ae.H = l, ae.A = o, qe === null && (dt = null, Xe = 0, ps()), f;
  }
  function nb() {
    for (; qe !== null; ) bm(qe);
  }
  function ab(e, t) {
    var n = Pe;
    Pe |= 2;
    var a = vm(), l = ym();
    dt !== e || Xe !== t ? (au = null, nu = It() + 500, vr(e, t)) : fr = la(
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
              at = 0, Un = null, yr(e, t, o, 1);
              break;
            case 2:
            case 9:
              if (xp(o)) {
                at = 0, Un = null, xm(t);
                break;
              }
              t = function() {
                at !== 2 && at !== 9 || dt !== e || (at = 7), za(e);
              }, o.then(t, t);
              break e;
            case 3:
              at = 7;
              break e;
            case 4:
              at = 5;
              break e;
            case 7:
              xp(o) ? (at = 0, Un = null, xm(t)) : (at = 0, Un = null, yr(e, t, o, 7));
              break;
            case 5:
              var f = null;
              switch (qe.tag) {
                case 26:
                  f = qe.memoizedState;
                case 5:
                case 27:
                  var h = qe;
                  if (f ? fg(f) : h.stateNode.complete) {
                    at = 0, Un = null;
                    var S = h.sibling;
                    if (S !== null) qe = S;
                    else {
                      var A = h.return;
                      A !== null ? (qe = A, ou(A)) : qe = null;
                    }
                    break t;
                  }
              }
              at = 0, Un = null, yr(e, t, o, 5);
              break;
            case 6:
              at = 0, Un = null, yr(e, t, o, 6);
              break;
            case 8:
              Df(), At = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        ib();
        break;
      } catch (H) {
        mm(e, H);
      }
    while (!0);
    return Xa = sl = null, ae.H = a, ae.A = l, Pe = n, qe !== null ? 0 : (dt = null, Xe = 0, ps(), At);
  }
  function ib() {
    for (; qe !== null && !li(); )
      bm(qe);
  }
  function bm(e) {
    var t = Dh(e.alternate, e, Ia);
    e.memoizedProps = e.pendingProps, t === null ? ou(e) : qe = t;
  }
  function xm(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Nh(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Xe
        );
        break;
      case 11:
        t = Nh(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Xe
        );
        break;
      case 5:
        Vc(t);
        var a = t;
        a === Zt && (He ? (bs(a), a.tag === 5 && a.stateNode != null && (pt = a.stateNode)) : (bs(a), He = !0));
      default:
        Hh(n, t), t = qe = up(t, Ia), t = Dh(n, t, Ia);
    }
    e.memoizedProps = e.pendingProps, t === null ? ou(e) : qe = t;
  }
  function yr(e, t, n, a) {
    Xa = sl = null, Vc(t), ar = null, ro = 0;
    var l = t.return;
    try {
      if (Q1(
        e,
        l,
        t,
        n,
        Xe
      )) {
        At = 1, qs(
          e,
          Zn(n, e.current)
        ), qe = null;
        return;
      }
    } catch (o) {
      if (l !== null) throw qe = l, o;
      At = 1, qs(
        e,
        Zn(n, e.current)
      ), qe = null;
      return;
    }
    t.flags & 32768 ? (He || a === 1 ? e = !0 : fr || (Xe & 536870912) !== 0 ? e = !1 : (Ai = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = tn.current, a !== null && a.tag === 13 && (a.flags |= 16384))), wm(t, e)) : ou(t);
  }
  function ou(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        wm(
          t,
          Ai
        );
        return;
      }
      e = t.return;
      var n = $1(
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
    At === 0 && (At = 5);
  }
  function wm(e, t) {
    do {
      var n = I1(e.alternate, e);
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
    At = 6, qe = null;
  }
  function Sm(e, t, n, a, l, o, f, h, S, A, H, G) {
    e.cancelPendingCommit = null;
    do
      su();
    while (Tt !== 0);
    if ((Pe & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      e === dt && (qe = dt = null, Xe = 0), wl = t, pa = e, Ta = n, Rf = l, fm = a, lb(
        e,
        t,
        n,
        f,
        h,
        S,
        G
      );
    }
  }
  function lb(e, t, n, a, l, o, f) {
    var h = t.lanes | t.childLanes;
    if (Mf = h, h |= gc, Hl(
      e,
      n,
      h,
      a,
      l,
      o
    ), hr = null, (n & 335544064) === n ? (mr = M1(e), a = 10262) : (mr = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, fb(yn, function() {
      return Lf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Ks = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = ae.T, ae.T = null, l = fe.p, fe.p = 2, o = Pe, Pe |= 4;
      try {
        F1(e, t, n);
      } finally {
        Pe = o, fe.p = l, ae.T = a;
      }
    }
    Tt = 1, Ks ? pr = Ob(
      f,
      e.containerInfo,
      mr,
      Hf,
      Bf,
      ob,
      qf,
      Lf,
      rb
    ) : (Hf(), Bf(), qf());
  }
  function rb(e) {
    if (Tt !== 0) {
      var t = pa.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function ob() {
    Tt === 3 && (Tt = 0, im(wl, pa), Tt = 4);
  }
  function Hf() {
    if (Tt === 1) {
      Tt = 0;
      var e = pa, t = wl, n = Ta, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = ae.T, ae.T = null;
        var l = fe.p;
        fe.p = 2;
        var o = Pe;
        Pe |= 4;
        try {
          bo = Is = !1, nm(t, e, n), n = Wf;
          var f = P0(e.containerInfo), h = n.focusedElem, S = n.selectionRange;
          if (f !== h && h && h.ownerDocument && W0(
            h.ownerDocument.documentElement,
            h
          )) {
            if (S !== null && fc(h)) {
              var A = S.start, H = S.end;
              if (H === void 0 && (H = A), "selectionStart" in h)
                h.selectionStart = A, h.selectionEnd = Math.min(
                  H,
                  h.value.length
                );
              else {
                var G = h.ownerDocument || document, N = G && G.defaultView || window;
                if (N.getSelection) {
                  var R = N.getSelection(), W = h.textContent.length, de = Math.min(S.start, W), Re = S.end === void 0 ? de : Math.min(S.end, W);
                  !R.extend && de > Re && (f = Re, Re = de, de = f);
                  var j = F0(
                    h,
                    de
                  ), z = F0(
                    h,
                    Re
                  );
                  if (j && z && (R.rangeCount !== 1 || R.anchorNode !== j.node || R.anchorOffset !== j.offset || R.focusNode !== z.node || R.focusOffset !== z.offset)) {
                    var M = G.createRange();
                    M.setStart(j.node, j.offset), R.removeAllRanges(), de > Re ? (R.addRange(M), R.extend(z.node, z.offset)) : (M.setEnd(z.node, z.offset), R.addRange(M));
                  }
                }
              }
            }
            for (G = [], R = h; R = R.parentNode; )
              R.nodeType === 1 && G.push({
                element: R,
                left: R.scrollLeft,
                top: R.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < G.length; h++) {
              var V = G[h];
              V.element.scrollLeft = V.left, V.element.scrollTop = V.top;
            }
          }
          zr = !!Ff, Wf = Ff = null;
        } finally {
          Pe = o, fe.p = l, ae.T = a;
        }
      }
      e.current = t, Tt = 2;
    }
  }
  function Bf() {
    if (Tt === 2) {
      Tt = 0;
      var e = pa, t = wl, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = ae.T, ae.T = null;
        var a = fe.p;
        fe.p = 2;
        var l = Pe;
        Pe |= 4;
        try {
          Ih(e, t.alternate, t);
        } finally {
          Pe = l, fe.p = a, ae.T = n;
        }
      }
      Tt = 3;
    }
  }
  function qf() {
    if (Tt === 4 || Tt === 3) {
      Tt = 0;
      var e = pr;
      pr = null, qr();
      var t = pa, n = wl, a = Ta, l = fm, o = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & o) !== 0 || (n.flags & o) !== 0 ? Tt = 5 : (Tt = 0, wl = pa = null, _m(t, t.pendingLanes)), o = t.pendingLanes, o === 0 && (ki = null), Vn(a), n = n.stateNode, un && typeof un.onCommitFiberRoot == "function")
        try {
          un.onCommitFiberRoot(
            ri,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        n = ae.T, o = fe.p, fe.p = 2, ae.T = null;
        try {
          for (var f = t.onRecoverableError, h = 0; h < l.length; h++) {
            var S = l[h];
            f(S.value, {
              componentStack: S.stack
            });
          }
        } finally {
          ae.T = n, fe.p = o;
        }
      }
      if (l = hr, f = mr, mr = null, l !== null && (hr = null, f === null && (f = []), e !== null))
        for (S = 0; S < l.length; S++)
          n = (0, l[S])(
            f
          ), n !== void 0 && e.finished.finally(n);
      (Ta & 3) !== 0 && su(), za(t), o = t.pendingLanes, (a & 261930) !== 0 && (o & 42) !== 0 ? t === iu ? _o++ : (_o = 0, iu = t) : (_o = 0, iu = null), Eo(0);
    }
  }
  function _m(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ao(t)));
  }
  function su() {
    return pr !== null && (pr.skipTransition(), pr = null), Hf(), Bf(), qf(), Lf();
  }
  function Lf() {
    if (Tt !== 5) return !1;
    var e = pa, t = Mf;
    Mf = 0;
    var n = Vn(Ta), a = ae.T, l = fe.p;
    try {
      fe.p = 32 > n ? 32 : n, ae.T = null, n = Rf, Rf = null;
      var o = pa, f = Ta;
      if (Tt = 0, wl = pa = null, Ta = 0, (Pe & 6) !== 0) throw Error(u(331));
      var h = Pe;
      if (Pe |= 4, sm(o.current), lm(
        o,
        o.current,
        f,
        n
      ), Pe = h, Eo(0, !1), un && typeof un.onPostCommitFiberRoot == "function")
        try {
          un.onPostCommitFiberRoot(ri, o);
        } catch {
        }
      return !0;
    } finally {
      fe.p = l, ae.T = a, _m(e, t);
    }
  }
  function Em(e, t, n) {
    t = Zn(n, t), t = nf(e.stateNode, t, 2), e = Ei(e, t, 2), e !== null && (Ha(e, 2), za(e));
  }
  function it(e, t, n) {
    if (e.tag === 3)
      Em(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Em(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ki === null || !ki.has(a))) {
            e = Zn(n, e), n = xh(2), a = Ei(t, n, 2), a !== null && (wh(
              n,
              a,
              t,
              e
            ), Ha(a, 2), za(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Yf(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new eb();
      var l = /* @__PURE__ */ new Set();
      a.set(t, l);
    } else
      l = a.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), a.set(t, l));
    l.has(n) || (Of = !0, l.add(n), e = sb.bind(null, e, t, n), t.then(e, e));
  }
  function sb(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, dt === e && (Xe & n) === n && ((At === 4 || At === 3 && (Xe & 62914560) === Xe && 300 > It() - tu) && (Pe & 2) === 0 ? vr(e, 0) : eu |= n, dr === Xe && (dr = 0)), za(e);
  }
  function Tm(e, t) {
    t === 0 && (t = ra()), e = ll(e, t), e !== null && (Ha(e, t), za(e));
  }
  function ub(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Tm(e, n);
  }
  function cb(e, t) {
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
    a !== null && a.delete(t), Tm(e, n);
  }
  function fb(e, t) {
    return Ki(e, t);
  }
  var br = null, xr = null, Vf = !1, uu = !1, Gf = !1, Ri = 0;
  function za(e) {
    e !== xr && e.next === null && (xr === null ? br = xr = e : xr = xr.next = e), uu = !0, Vf || (Vf = !0, pb());
  }
  function Eo(e, t) {
    if (!Gf && uu) {
      Gf = !0;
      do
        for (var n = !1, a = br; a !== null; ) {
          if (e !== 0) {
            var l = a.pendingLanes;
            if (l === 0) var o = 0;
            else {
              var f = a.suspendedLanes, h = a.pingedLanes;
              o = (1 << 31 - Xt(42 | e) + 1) - 1, o &= l & ~(f & ~h), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (n = !0, jm(a, o));
          } else
            o = Xe, o = ia(
              a,
              a === dt ? o : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (o & 3) === 0 || la(a, o) || (n = !0, jm(a, o));
          a = a.next;
        }
      while (n);
      Gf = !1;
    }
  }
  function db() {
    zm();
  }
  function zm() {
    uu = Vf = !1;
    var e = 0;
    Ri !== 0 && Eb() && (e = Ri);
    for (var t = It(), n = null, a = br; a !== null; ) {
      var l = a.next, o = Cm(a, t);
      o === 0 ? (a.next = null, n === null ? br = l : n.next = l, l === null && (xr = n)) : (n = a, (e !== 0 || (o & 3) !== 0) && (uu = !0)), a = l;
    }
    Tt !== 0 && Tt !== 5 || Eo(e), Ri !== 0 && (Ri = 0);
  }
  function Cm(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
      var f = 31 - Xt(o), h = 1 << f, S = l[f];
      S === -1 ? ((h & n) === 0 || (h & a) !== 0) && (l[f] = Yr(h, t)) : S <= t && (e.expiredLanes |= h), o &= ~h;
    }
    if (t = dt, n = Xe, n = ia(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (at === 2 || at === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && ii(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || la(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && ii(a), Vn(n)) {
        case 2:
        case 8:
          n = Dl;
          break;
        case 32:
          n = yn;
          break;
        case 268435456:
          n = Lr;
          break;
        default:
          n = yn;
      }
      return a = Nm.bind(null, e), n = Ki(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && ii(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Nm(e, t) {
    if (Tt !== 0 && Tt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (su() && e.callbackNode !== n)
      return null;
    var a = Xe;
    return a = ia(
      e,
      e === dt ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (pm(e, a, t), Cm(e, It()), e.callbackNode != null && e.callbackNode === n ? Nm.bind(null, e) : null);
  }
  function jm(e, t) {
    if (su()) return null;
    pm(e, t, !0);
  }
  function pb() {
    zb(function() {
      (Pe & 6) !== 0 ? Ki(
        ma,
        db
      ) : zm();
    });
  }
  function Xf() {
    if (Ri === 0) {
      var e = fl;
      e === 0 && (e = Da, Da <<= 1, (Da & 261888) === 0 && (Da = 256)), Ri = e;
    }
    return Ri;
  }
  function Am(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Wt(e);
  }
  function hb(e, t, n, a, l) {
    if (t === "submit" && n && n.stateNode === l) {
      var o = Am(
        (l[Ft] || null).action
      ), f = a.submitter;
      f && (t = (t = f[Ft] || null) ? Am(t.formAction) : f.getAttribute("formAction"), t !== null && (o = t, f = null));
      var h = new us(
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
                if (Ri !== 0) {
                  var S = new FormData(l, f);
                  Fc(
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
                typeof o == "function" && (h.preventDefault(), S = new FormData(l, f), Fc(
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
  for (var Qf = 0; Qf < mc.length; Qf++) {
    var Zf = mc[Qf], mb = Zf.toLowerCase(), gb = Zf[0].toUpperCase() + Zf.slice(1);
    ua(
      mb,
      "on" + gb
    );
  }
  ua(np, "onAnimationEnd"), ua(ap, "onAnimationIteration"), ua(ip, "onAnimationStart"), ua("dblclick", "onDoubleClick"), ua("focusin", "onFocus"), ua("focusout", "onBlur"), ua(T1, "onTransitionRun"), ua(z1, "onTransitionStart"), ua(C1, "onTransitionCancel"), ua(lp, "onTransitionEnd"), st("onMouseEnter", ["mouseout", "mouseover"]), st("onMouseLeave", ["mouseout", "mouseover"]), st("onPointerEnter", ["pointerout", "pointerover"]), st("onPointerLeave", ["pointerout", "pointerover"]), Ue(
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
  var To = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), vb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(To)
  );
  function Om(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], l = a.event;
      a = a.listeners;
      e: {
        var o = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var h = a[f], S = h.instance, A = h.currentTarget;
            if (h = h.listener, S !== o && l.isPropagationStopped())
              break e;
            o = h, l.currentTarget = A;
            try {
              o(l);
            } catch (H) {
              ds(H);
            }
            l.currentTarget = null, o = S;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (h = a[f], S = h.instance, A = h.currentTarget, h = h.listener, S !== o && l.isPropagationStopped())
              break e;
            o = h, l.currentTarget = A;
            try {
              o(l);
            } catch (H) {
              ds(H);
            }
            l.currentTarget = null, o = S;
          }
      }
    }
  }
  function Le(e, t) {
    var n = t[Vr];
    n === void 0 && (n = t[Vr] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (km(t, e, 2, !1), n.add(a));
  }
  function Kf(e, t, n) {
    var a = 0;
    t && (a |= 4), km(
      n,
      e,
      a,
      t
    );
  }
  var cu = "_reactListening" + Math.random().toString(36).slice(2);
  function Jf(e) {
    if (!e[cu]) {
      e[cu] = !0, je.forEach(function(n) {
        n !== "selectionchange" && (vb.has(n) || Kf(n, !1, e), Kf(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[cu] || (t[cu] = !0, Kf("selectionchange", !1, t));
    }
  }
  function km(e, t, n, a) {
    switch (wg(t)) {
      case 2:
        var l = ux;
        break;
      case 8:
        l = cx;
        break;
      default:
        l = hd;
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
  function $f(e, t, n, a, l) {
    var o = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var h = a.stateNode.containerInfo;
          if (h === l) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var S = f.tag;
              if ((S === 3 || S === 4) && f.stateNode.containerInfo === l)
                return;
              f = f.return;
            }
          for (; h !== null; ) {
            if (f = sa(h), f === null) return;
            if (S = f.tag, S === 5 || S === 6 || S === 26 || S === 27) {
              a = o = f;
              continue e;
            }
            h = h.parentNode;
          }
        }
        a = a.return;
      }
    tl(function() {
      var A = o, H = el(n), G = [];
      e: {
        var N = rp.get(e);
        if (N !== void 0) {
          var R = us, W = e;
          switch (e) {
            case "keypress":
              if (os(n) === 0) break e;
            case "keydown":
            case "keyup":
              R = t1;
              break;
            case "focusin":
              W = "focus", R = lc;
              break;
            case "focusout":
              W = "blur", R = lc;
              break;
            case "beforeblur":
            case "afterblur":
              R = lc;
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
              R = D0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              R = Gy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              R = r1;
              break;
            case np:
            case ap:
            case ip:
              R = Zy;
              break;
            case lp:
              R = s1;
              break;
            case "scroll":
            case "scrollend":
              R = Yy;
              break;
            case "wheel":
              R = c1;
              break;
            case "copy":
            case "cut":
            case "paste":
              R = Jy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              R = H0;
              break;
            case "submit":
              R = i1;
              break;
            case "toggle":
            case "beforetoggle":
              R = d1;
          }
          var de = (t & 4) !== 0, Re = !de && (e === "scroll" || e === "scrollend"), j = de ? N !== null ? N + "Capture" : null : N;
          de = [];
          for (var z = A, M; z !== null; ) {
            var V = z;
            if (M = V.stateNode, V = V.tag, V !== 5 && V !== 26 && V !== 27 || M === null || j === null || (V = qa(z, j), V != null && de.push(
              zo(z, V, M)
            )), Re) break;
            z = z.return;
          }
          0 < de.length && (N = new R(
            N,
            W,
            null,
            n,
            H
          ), G.push({ event: N, listeners: de }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (R = e === "mouseover" || e === "pointerover", N = e === "mouseout" || e === "pointerout", R && n !== Pi && (W = n.relatedTarget || n.fromElement) && (sa(W) || W[Nn]))
            break e;
          (N || R) && (W = H.window === H ? H : (R = H.ownerDocument) ? R.defaultView || R.parentWindow : window, N ? (R = n.relatedTarget || n.toElement, N = A, R = R ? sa(R) : null, R !== null && (Re = p(R), de = R.tag, R !== Re || de !== 5 && de !== 27 && de !== 6) && (R = null)) : (N = null, R = A), N !== R && (de = D0, V = "onMouseLeave", j = "onMouseEnter", z = "mouse", (e === "pointerout" || e === "pointerover") && (de = H0, V = "onPointerLeave", j = "onPointerEnter", z = "pointer"), Re = N == null ? W : U(N), M = R == null ? W : U(R), W = new de(
            V,
            z + "leave",
            N,
            n,
            H
          ), W.target = Re, W.relatedTarget = M, V = null, sa(H) === A && (de = new de(
            j,
            z + "enter",
            R,
            n,
            H
          ), de.target = M, de.relatedTarget = Re, V = de), Re = V, de = N && R ? Q(
            N,
            R,
            yb
          ) : null, N !== null && Mm(
            G,
            W,
            N,
            de,
            !1
          ), R !== null && Re !== null && Mm(
            G,
            Re,
            R,
            de,
            !0
          )));
        }
        e: {
          if (N = A ? U(A) : window, R = N.nodeName && N.nodeName.toLowerCase(), R === "select" || R === "input" && N.type === "file")
            var re = Q0;
          else if (G0(N))
            if (Z0)
              re = S1;
            else {
              re = x1;
              var Qe = b1;
            }
          else
            R = N.nodeName, !R || R.toLowerCase() !== "input" || N.type !== "checkbox" && N.type !== "radio" ? A && Wi(A.elementType) && (re = Q0) : re = w1;
          if (re && (re = re(e, A))) {
            X0(
              G,
              re,
              n,
              H
            );
            break e;
          }
          Qe && Qe(e, N, A);
        }
        switch (Qe = A ? U(A) : window, e) {
          case "focusin":
            (G0(Qe) || Qe.contentEditable === "true") && (Jl = Qe, dc = A, eo = null);
            break;
          case "focusout":
            eo = dc = Jl = null;
            break;
          case "mousedown":
            pc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            pc = !1, ep(G, n, H);
            break;
          case "selectionchange":
            if (E1) break;
          case "keydown":
          case "keyup":
            ep(G, n, H);
        }
        var me;
        if (oc)
          e: {
            switch (e) {
              case "compositionstart":
                var Se = "onCompositionStart";
                break e;
              case "compositionend":
                Se = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Se = "onCompositionUpdate";
                break e;
            }
            Se = void 0;
          }
        else
          Kl ? Y0(e, n) && (Se = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Se = "onCompositionStart");
        Se && (B0 && n.locale !== "ko" && (Kl || Se !== "onCompositionStart" ? Se === "onCompositionEnd" && Kl && (me = M0()) : (mi = H, nc = "value" in mi ? mi.value : mi.textContent, Kl = !0)), Qe = fu(A, Se), 0 < Qe.length && (Se = new U0(
          Se,
          e,
          null,
          n,
          H
        ), G.push({ event: Se, listeners: Qe }), me ? Se.data = me : (me = V0(n), me !== null && (Se.data = me)))), (me = h1 ? m1(e, n) : g1(e, n)) && (Se = fu(A, "onBeforeInput"), 0 < Se.length && (Qe = new U0(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          H
        ), G.push({
          event: Qe,
          listeners: Se
        }), Qe.data = me)), hb(
          G,
          e,
          A,
          n,
          H
        );
      }
      Om(G, t);
    });
  }
  function zo(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function fu(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var l = e, o = l.stateNode;
      if (l = l.tag, l !== 5 && l !== 26 && l !== 27 || o === null || (l = qa(e, n), l != null && a.unshift(
        zo(e, l, o)
      ), l = qa(e, t), l != null && a.push(
        zo(e, l, o)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function yb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Mm(e, t, n, a, l) {
    for (var o = t._reactName, f = []; n !== null && n !== a; ) {
      var h = n, S = h.alternate, A = h.stateNode;
      if (h = h.tag, S !== null && S === a) break;
      h !== 5 && h !== 26 && h !== 27 || A === null || (S = A, l ? (A = qa(n, o), A != null && f.unshift(
        zo(n, A, S)
      )) : l || (A = qa(n, o), A != null && f.push(
        zo(n, A, S)
      ))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var bb = /\r\n?/g, xb = /\u0000|\uFFFD/g;
  function Rm(e) {
    return (typeof e == "string" ? e : "" + e).replace(bb, `
`).replace(xb, "");
  }
  function Dm(e, t) {
    return t = Rm(t), Rm(e) === t;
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
        a != null && Le("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Le("scrollend", e);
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
        Le("beforetoggle", e), Le("toggle", e), Et(e, "popover", a);
        break;
      case "xlinkActuate":
        Dt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Dt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Dt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Dt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Dt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Dt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Dt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Dt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Dt(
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
          n = Qr.get(n) || n, Et(e, n, a);
        else return;
    }
    be = !0;
  }
  function If(e, t, n, a, l, o) {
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
        a != null && Le("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Le("scrollend", e);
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
            be = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : Et(e, n, a);
          }
        return;
    }
    be = !0;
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
        Le("error", e), Le("load", e);
        var a = !1, l = !1, o;
        for (o in n)
          if (n.hasOwnProperty(o)) {
            var f = n[o];
            if (f != null)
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
                  lt(e, t, o, f, n, null);
              }
          }
        l && lt(e, t, "srcSet", n.srcSet, n, null), a && lt(e, t, "src", n.src, n, null);
        return;
      case "input":
        Le("invalid", e);
        var h = o = f = l = null, S = null, A = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var H = n[a];
            if (H != null)
              switch (a) {
                case "name":
                  l = H;
                  break;
                case "type":
                  f = H;
                  break;
                case "checked":
                  S = H;
                  break;
                case "defaultChecked":
                  A = H;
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
        pi(
          e,
          o,
          h,
          S,
          A,
          f,
          l,
          !1
        );
        return;
      case "select":
        Le("invalid", e), a = f = o = null;
        for (l in n)
          if (n.hasOwnProperty(l) && (h = n[l], h != null))
            switch (l) {
              case "value":
                o = h;
                break;
              case "defaultValue":
                f = h;
                break;
              case "multiple":
                a = h;
              default:
                lt(e, t, l, h, n, null);
            }
        t = o, n = f, e.multiple = !!a, t != null ? bn(e, !!a, t, !1) : n != null && bn(e, !!a, n, !0);
        return;
      case "textarea":
        Le("invalid", e), o = l = a = null;
        for (f in n)
          if (n.hasOwnProperty(f) && (h = n[f], h != null))
            switch (f) {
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
                lt(e, t, f, h, n, null);
            }
        An(e, a, l, o);
        return;
      case "option":
        for (S in n)
          n.hasOwnProperty(S) && (a = n[S], a != null) && (S === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : lt(e, t, S, a, n, null));
        return;
      case "dialog":
        Le("beforetoggle", e), Le("toggle", e), Le("cancel", e), Le("close", e);
        break;
      case "iframe":
      case "object":
        Le("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < To.length; a++)
          Le(To[a], e);
        break;
      case "image":
        Le("error", e), Le("load", e);
        break;
      case "details":
        Le("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Le("error", e), Le("load", e);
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
        for (A in n)
          if (n.hasOwnProperty(A) && (a = n[A], a != null))
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                lt(e, t, A, a, n, null);
            }
        return;
      default:
        if (Wi(t)) {
          for (H in n)
            n.hasOwnProperty(H) && (a = n[H], a !== void 0 && If(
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
  var wb = {};
  function Sb(e, t, n, a) {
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
        var l = null, o = null, f = null, h = null, S = null, A = null, H = null;
        for (R in n) {
          var G = n[R];
          if (n.hasOwnProperty(R) && G != null)
            switch (R) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = G;
              default:
                a.hasOwnProperty(R) || lt(e, t, R, null, a, G);
            }
        }
        for (var N in a) {
          var R = a[N];
          if (G = n[N], a.hasOwnProperty(N) && (R != null || G != null))
            switch (N) {
              case "type":
                R !== G && (be = !0), o = R;
                break;
              case "name":
                R !== G && (be = !0), l = R;
                break;
              case "checked":
                R !== G && (be = !0), A = R;
                break;
              case "defaultChecked":
                R !== G && (be = !0), H = R;
                break;
              case "value":
                R !== G && (be = !0), f = R;
                break;
              case "defaultValue":
                R !== G && (be = !0), h = R;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (R != null)
                  throw Error(u(137, t));
                break;
              default:
                R !== G && lt(
                  e,
                  t,
                  N,
                  R,
                  a,
                  G
                );
            }
        }
        cn(
          e,
          f,
          h,
          S,
          A,
          H,
          o,
          l
        );
        return;
      case "select":
        R = f = h = N = null;
        for (o in n)
          if (S = n[o], n.hasOwnProperty(o) && S != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                R = S;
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
                o !== S && (be = !0), N = o;
                break;
              case "defaultValue":
                o !== S && (be = !0), h = o;
                break;
              case "multiple":
                o !== S && (be = !0), f = o;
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
        t = h, n = f, a = R, N != null ? bn(e, !!n, N, !1) : !!a != !!n && (t != null ? bn(e, !!n, t, !0) : bn(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        R = N = null;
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
        for (f in a)
          if (l = a[f], o = n[f], a.hasOwnProperty(f) && (l != null || o != null))
            switch (f) {
              case "value":
                l !== o && (be = !0), N = l;
                break;
              case "defaultValue":
                l !== o && (be = !0), R = l;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (l != null) throw Error(u(91));
                break;
              default:
                l !== o && lt(e, t, f, l, a, o);
            }
        Zl(e, N, R);
        return;
      case "option":
        for (var W in n)
          N = n[W], n.hasOwnProperty(W) && N != null && !a.hasOwnProperty(W) && (W === "selected" ? e.selected = !1 : lt(
            e,
            t,
            W,
            null,
            a,
            N
          ));
        for (S in a)
          N = a[S], R = n[S], a.hasOwnProperty(S) && N !== R && (N != null || R != null) && (S === "selected" ? (N !== R && (be = !0), e.selected = N && typeof N != "function" && typeof N != "symbol") : lt(
            e,
            t,
            S,
            N,
            a,
            R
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
        for (var de in n)
          N = n[de], n.hasOwnProperty(de) && N != null && !a.hasOwnProperty(de) && lt(e, t, de, null, a, N);
        for (A in a)
          if (N = a[A], R = n[A], a.hasOwnProperty(A) && N !== R && (N != null || R != null))
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(u(137, t));
                break;
              default:
                lt(
                  e,
                  t,
                  A,
                  N,
                  a,
                  R
                );
            }
        return;
      default:
        if (Wi(t)) {
          for (var Re in n)
            N = n[Re], n.hasOwnProperty(Re) && N !== void 0 && !a.hasOwnProperty(Re) && If(
              e,
              t,
              Re,
              void 0,
              a,
              N
            );
          for (H in a)
            N = a[H], R = n[H], !a.hasOwnProperty(H) || N === R || N === void 0 && R === void 0 || If(
              e,
              t,
              H,
              N,
              a,
              R
            );
          return;
        }
    }
    for (var j in n)
      N = n[j], n.hasOwnProperty(j) && N != null && !a.hasOwnProperty(j) && lt(e, t, j, null, a, N);
    for (G in a)
      N = a[G], R = n[G], !a.hasOwnProperty(G) || N === R || N == null && R == null || lt(e, t, G, N, a, R);
  }
  function Um(e) {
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
  function _b() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var l = n[a], o = l.transferSize, f = l.initiatorType, h = l.duration;
        if (o && h && Um(f)) {
          for (f = 0, h = l.responseEnd, a += 1; a < n.length; a++) {
            var S = n[a], A = S.startTime;
            if (A > h) break;
            var H = S.transferSize, G = S.initiatorType;
            H && Um(G) && (S = S.responseEnd, f += H * (S < h ? 1 : (h - A) / (S - A)));
          }
          if (--a, t += 8 * (o + f) / (l.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Ff = null, Wf = null;
  function Co(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Hm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Bm(e, t) {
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
  function qm(e, t, n, a) {
    return n = Co(
      n
    ).createElement(e), n[_t] = a, n[Ft] = t, ln(n, e, t), $(n), n;
  }
  function Pf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ed = null;
  function Eb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === ed ? !1 : (ed = e, !0) : (ed = null, !1);
  }
  var td = typeof setTimeout == "function" ? setTimeout : void 0, Tb = typeof clearTimeout == "function" ? clearTimeout : void 0, Lm = typeof Promise == "function" ? Promise : void 0, Ym = typeof requestAnimationFrame == "function" ? requestAnimationFrame : td, zb = typeof queueMicrotask == "function" ? queueMicrotask : typeof Lm < "u" ? function(e) {
    return Lm.resolve(null).then(e).catch(Cb);
  } : td;
  function Cb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Di(e) {
    return e === "head";
  }
  function Vm(e, t) {
    var n = t, a = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8)
        if (n = l.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(l), Cr(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          ud(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, ud(n);
          for (var o = n.firstChild; o; ) {
            var f = o.nextSibling, h = o.nodeName;
            o[Ii] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && o.rel.toLowerCase() === "stylesheet" || n.removeChild(o), o = f;
          }
        } else
          n === "body" && ud(e.ownerDocument.body);
      n = l;
    } while (n);
    Cr(t);
  }
  function Gm(e, t) {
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
  function Xm(e, t, n) {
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
  function Qm(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Nb(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function nd(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return Nb(t, n, e);
  }
  function jb(e) {
    return e.documentElement.clientHeight;
  }
  function Ab(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Ob(e, t, n, a, l, o, f, h, S) {
    var A = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var H = A.startViewTransition({
        update: function() {
          var N = A.defaultView, R = N.navigation && N.navigation.transition, W = A.fonts.status;
          a();
          var de = [];
          if (W === "loaded" && (jb(A), A.fonts.status === "loading" && de.push(A.fonts.ready)), W = de.length, e !== null)
            for (var Re = e.suspenseyImages, j = 0, z = 0; z < Re.length; z++) {
              var M = Re[z];
              if (!M.complete) {
                var V = M.getBoundingClientRect();
                if (0 < V.bottom && 0 < V.right && V.top < N.innerHeight && V.left < N.innerWidth) {
                  if (j += dg(M), j > hu) {
                    de.length = W;
                    break;
                  }
                  M = new Promise(
                    Ab.bind(M)
                  ), de.push(M);
                }
              }
            }
          if (0 < de.length)
            return N = Promise.race([
              Promise.all(de),
              new Promise(function(re) {
                return setTimeout(re, 500);
              })
            ]).then(l, l), (R ? Promise.allSettled([R.finished, N]) : N).then(o, o);
          if (l(), R)
            return R.finished.then(
              o,
              o
            );
          o();
        },
        types: n
      });
      A.__reactViewTransition = H;
      var G = [];
      return H.ready.then(
        function() {
          for (var N = A.documentElement.getAnimations({
            subtree: !0
          }), R = 0; R < N.length; R++) {
            var W = N[R], de = W.effect, Re = de.pseudoElement;
            if (Re != null && Re.startsWith("::view-transition")) {
              G.push(W), W = de.getKeyframes();
              for (var j = Re = void 0, z = !0, M = 0; M < W.length; M++) {
                var V = W[M], re = V.width;
                if (Re === void 0) Re = re;
                else if (Re !== re) {
                  z = !1;
                  break;
                }
                if (re = V.height, j === void 0) j = re;
                else if (j !== re) {
                  z = !1;
                  break;
                }
                delete V.width, delete V.height, V.transform === "none" && delete V.transform;
              }
              z && Re !== void 0 && j !== void 0 && (de.setKeyframes(W), z = getComputedStyle(
                de.target,
                de.pseudoElement
              ), z.width !== Re || z.height !== j) && (z = W[0], z.width = Re, z.height = j, z = W[W.length - 1], z.width = Re, z.height = j, de.setKeyframes(W));
            }
          }
          f();
        },
        function(N) {
          A.__reactViewTransition === H && (A.__reactViewTransition = null);
          try {
            typeof N == "object" && N !== null && N.name === "InvalidStateError" && (N.message === "View transition was skipped because document visibility state is hidden." || N.message === "Skipping view transition because document visibility state has become hidden." || N.message === "Skipping view transition because viewport size changed." || N.message === "Transition was aborted because of invalid state") && (N = null), N !== null && S(N);
          } finally {
            a(), l(), f();
          }
        }
      ), H.finished.finally(function() {
        for (var N = 0; N < G.length; N++)
          G[N].cancel();
        A.__reactViewTransition === H && (A.__reactViewTransition = null), h();
      }), H;
    } catch {
      return a(), l(), f(), null;
    }
  }
  function Sl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Sl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : Z({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Sl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], l = 0; l < n.length; l++) {
      var o = n[l].effect;
      o !== null && o.target === e && o.pseudoElement === t && a.push(n[l]);
    }
    return a;
  }, Sl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Zm(e) {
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
      if (Jm(o, e, t, n) === -1) {
        var f = this, h = t;
        n != null && typeof n != "boolean" && n.once === !0 && (h = function(S) {
          f.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, S) : t.handleEvent(S);
        }), a !== null && (l = f.removeEventListener.bind(
          f,
          e,
          t,
          n
        ), a.addEventListener("abort", l, { once: !0 }), l = a.removeEventListener.bind(a, "abort", l)), a = wr(n), o.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: h,
          cleanup: l
        }), m(
          this._fragmentFiber.child,
          !1,
          kb,
          e,
          h,
          a
        );
      }
      this._eventListeners = o;
    }
  };
  function kb(e, t, n, a) {
    return D(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  qn.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = Jm(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var l = a[t];
      n = l.attachedListener;
      var o = l.cleanup;
      l = wr(l.optionsOrUseCapture), m(
        this._fragmentFiber.child,
        !1,
        Mb,
        e,
        n,
        l
      ), a.splice(t, 1), o !== null && o();
    }
  };
  function Mb(e, t, n, a) {
    return D(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function wr(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Km(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Jm(e, t, n, a) {
    if (e.length === 0) return -1;
    a = Km(a);
    for (var l = 0; l < e.length; l++) {
      var o = e[l];
      if (o.type === t && o.listener === n && Km(o.optionsOrUseCapture) === a)
        return l;
    }
    return -1;
  }
  qn.prototype.dispatchEvent = function(e) {
    var t = w(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = D(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var l = 0; l < n.length; l++) {
          var o = n[l];
          a.addEventListener(
            o.type,
            o.attachedListener,
            wr(o.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (l = 0; l < n.length; l++)
          o = n[l], a.removeEventListener(
            o.type,
            o.attachedListener,
            wr(o.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, qn.prototype.focus = function(e) {
    m(
      this._fragmentFiber.child,
      !0,
      $m,
      e,
      void 0,
      void 0
    );
  };
  function $m(e, t) {
    return e.tag === 6 ? !1 : (e = D(e), Qb(e, t));
  }
  qn.prototype.focusLast = function(e) {
    var t = [];
    m(
      this._fragmentFiber.child,
      !0,
      ad,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !$m(t[n], e); n--) ;
  };
  function ad(e, t) {
    return t.push(e), !1;
  }
  qn.prototype.blur = function() {
    var e = w(
      this._fragmentFiber
    );
    e !== null && (e = D(e), e = Co(e).activeElement, e !== null && m(
      this._fragmentFiber.child,
      !1,
      Rb,
      e,
      void 0,
      void 0
    ));
  };
  function Rb(e, t) {
    return e.tag === 6 ? !1 : (e = D(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  qn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), m(
      this._fragmentFiber.child,
      !1,
      Db,
      e,
      void 0,
      void 0
    );
  };
  function Db(e, t) {
    return e.tag === 6 || (e = D(e), t.observe(e)), !1;
  }
  qn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), m(
        this._fragmentFiber.child,
        !1,
        Ub,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < ha.length; n++) {
        var a = ha[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : ha[t++] = a;
      }
      ha.length = t;
    }
  };
  function Ub(e, t) {
    return e.tag === 6 || (e = D(e), t.unobserve(e)), !1;
  }
  var ha = [], id = !1;
  function Hb(e, t, n) {
    ha.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), id || (id = !0, Zb(function() {
      id = !1;
      var a = ha;
      ha = [];
      for (var l = 0; l < a.length; l++) {
        var o = a[l];
        o.observer.unobserve(o.instance);
      }
    }));
  }
  qn.prototype.getClientRects = function() {
    var e = [];
    return m(
      this._fragmentFiber.child,
      !1,
      Bb,
      e,
      void 0,
      void 0
    ), e;
  };
  function Bb(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = D(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  qn.prototype.getRootNode = function(e) {
    var t = w(
      this._fragmentFiber
    );
    return t === null ? this : D(t).getRootNode(e);
  }, qn.prototype.compareDocumentPosition = function(e) {
    var t = w(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    m(
      this._fragmentFiber.child,
      !1,
      ad,
      n,
      void 0,
      void 0
    );
    var a = D(t);
    if (n.length === 0) {
      if (n = a, C(this._fragmentFiber)) {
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
      return n === e ? l = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = k(t)[1], n === null ? l = Node.DOCUMENT_POSITION_PRECEDING : (e = D(n).compareDocumentPosition(
        e
      ), l = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), l |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = D(n[0]), l = D(n[n.length - 1]);
    var o = C(this._fragmentFiber) ? t.parentElement : a;
    if (o == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = o.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, o = o.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(e), h = l.compareDocumentPosition(e), S = f & Node.DOCUMENT_POSITION_CONTAINED_BY || h & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return h = a && o && f & Node.DOCUMENT_POSITION_FOLLOWING && h & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || o && l === e || S || h ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !o && l === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || qb(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function qb(e, t, n, a, l) {
    var o = sa(l);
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!o) && !(t = o === n) && (t = Q(
      n,
      o,
      L
    ), t === null ? t = !1 : (m(
      t,
      !0,
      I,
      o,
      n
    ), o = E, E = null, t = o !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!o) && !(t = o === a) && (t = Q(
      a,
      o,
      L
    ), t === null ? t = !1 : (m(
      t,
      !0,
      O,
      o,
      a
    ), o = E, B = E = null, t = o !== null)), t) : !1;
  }
  function Im(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  qn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(u(566));
    var t = [];
    m(
      this._fragmentFiber.child,
      !1,
      ad,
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
        e = D(a), Im(e, n);
        return;
      }
      if (a = D(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var l = t[a];
      l.tag === 6 ? (l = D(l), Im(l, n)) : D(l).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function Lb(e, t) {
    return e = D(e), Fm(e, t), !1;
  }
  function Fm(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Wm(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        e.addEventListener(
          l.type,
          l.attachedListener,
          wr(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(o) {
      for (var f = 0, h = 0; h < ha.length; h++) {
        var S = ha[h];
        (S.fragmentInstance !== t || S.observer !== o || S.instance !== e) && (ha[f++] = S);
      }
      ha.length = f, o.observe(e);
    }), Fm(e, t));
  }
  function Yb(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        e.removeEventListener(
          l.type,
          l.attachedListener,
          wr(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(o) {
      typeof o.rootMargin == "string" ? Hb(
        t,
        o,
        e
      ) : o.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function ld(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ld(n), Vl(n);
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
  function Vb(e, t, n, a) {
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
  function Gb(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Fn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Pm(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Fn(e.nextSibling), e === null)) return null;
    return e;
  }
  function rd(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function od(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Xb(e, t) {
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
  var sd = null;
  function eg(e) {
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
  function tg(e) {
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
  function Qb(e, t) {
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
  function Zb(e) {
    Ym(function() {
      Ym(function(t) {
        return e(t);
      });
    });
  }
  function ng(e, t, n) {
    switch (t = Co(n), e) {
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
  function ag(e, t, n) {
    for (var a in n) {
      var l = n[a];
      n.hasOwnProperty(a) && l != null && lt(e, t, a, null, wb, l);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === pn && (e.onclick = null), Vl(e);
  }
  function ud(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Vl(e);
  }
  var Wn = /* @__PURE__ */ new Map(), ig = /* @__PURE__ */ new Set();
  function No(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Fa = fe.d;
  fe.d = {
    f: Kb,
    r: Jb,
    D: $b,
    C: Ib,
    L: Fb,
    m: Wb,
    X: ex,
    S: Pb,
    M: tx
  };
  function Kb() {
    var e = Fa.f(), t = lu();
    return e || t;
  }
  function Jb(e) {
    var t = Fi(e);
    t !== null && t.tag === 5 && t.type === "form" ? rh(t) : Fa.r(e);
  }
  var Sr = typeof document > "u" ? null : document;
  function lg(e, t, n) {
    var a = Sr;
    if (a && typeof t == "string" && t) {
      var l = gt(t);
      l = 'link[rel="' + e + '"][href="' + l + '"]', typeof n == "string" && (l += '[crossorigin="' + n + '"]'), ig.has(l) || (ig.add(l), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(l) === null && (t = a.createElement("link"), ln(t, "link", e), $(t), a.head.appendChild(t)));
    }
  }
  function $b(e) {
    Fa.D(e), lg("dns-prefetch", e, null);
  }
  function Ib(e, t) {
    Fa.C(e, t), lg("preconnect", e, t);
  }
  function Fb(e, t, n) {
    Fa.L(e, t, n);
    var a = Sr;
    if (a && e && t) {
      var l = 'link[rel="preload"][as="' + gt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (l += '[imagesrcset="' + gt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (l += '[imagesizes="' + gt(
        n.imageSizes
      ) + '"]')) : l += '[href="' + gt(e) + '"]';
      var o = l;
      switch (t) {
        case "style":
          o = _r(e);
          break;
        case "script":
          o = Er(e);
      }
      if (!(Wn.has(o) || (e = Z(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Wn.set(o, e), a.querySelector(l) !== null || t === "style" && a.querySelector(jo(o)) || t === "script" && a.querySelector(Ao(o))))) {
        var f = a.createElement("link");
        ln(f, "link", e), t === "style" && (f[Yl] = !0, f.onload = f.onerror = function() {
          he(f);
        }), $(f), a.head.appendChild(f);
      }
    }
  }
  function Wb(e, t) {
    Fa.m(e, t);
    var n = Sr;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", l = 'link[rel="modulepreload"][as="' + gt(a) + '"][href="' + gt(e) + '"]', o = l;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = Er(e);
      }
      if (!Wn.has(o) && (e = Z({ rel: "modulepreload", href: e }, t), Wn.set(o, e), n.querySelector(l) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Ao(o)))
              return;
        }
        a = n.createElement("link"), ln(a, "link", e), $(a), n.head.appendChild(a);
      }
    }
  }
  function Pb(e, t, n) {
    Fa.S(e, t, n);
    var a = Sr;
    if (a && e) {
      var l = J(a).hoistableStyles, o = _r(e);
      t = t || "default";
      var f = l.get(o);
      if (!f) {
        var h = { loading: 0, preload: null };
        if (f = a.querySelector(
          jo(o)
        ))
          h.loading = 5;
        else {
          e = Z(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Wn.get(o)) && cd(e, n);
          var S = f = a.createElement("link");
          $(S), ln(S, "link", e), S._p = new Promise(function(A, H) {
            S.onload = A, S.onerror = H;
          }), S.addEventListener("load", function() {
            h.loading |= 1;
          }), S.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, du(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: h
        }, l.set(o, f);
      }
    }
  }
  function ex(e, t) {
    Fa.X(e, t);
    var n = Sr;
    if (n && e) {
      var a = J(n).hoistableScripts, l = Er(e), o = a.get(l);
      o || (o = n.querySelector(Ao(l)), o || (e = Z({ src: e, async: !0 }, t), (t = Wn.get(l)) && fd(e, t), o = n.createElement("script"), $(o), ln(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(l, o));
    }
  }
  function tx(e, t) {
    Fa.M(e, t);
    var n = Sr;
    if (n && e) {
      var a = J(n).hoistableScripts, l = Er(e), o = a.get(l);
      o || (o = n.querySelector(Ao(l)), o || (e = Z({ src: e, async: !0, type: "module" }, t), (t = Wn.get(l)) && fd(e, t), o = n.createElement("script"), $(o), ln(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(l, o));
    }
  }
  function rg(e, t, n, a) {
    var l = (l = ye.current) ? No(l) : null;
    if (!l) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = _r(n.href), t = J(
          l
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = _r(n.href);
          var o = J(
            l
          ).hoistableStyles, f = o.get(e);
          if (f || (l = l.ownerDocument || l, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, o.set(e, f), (o = l.querySelector(
            jo(e)
          )) ? o._p || (f.instance = o, f.state.loading = 5) : (o = Wn.get(e), o || (o = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Wn.set(e, o)), nx(
            l,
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
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Er(n), t = J(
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
  function _r(e) {
    return 'href="' + gt(e) + '"';
  }
  function jo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function og(e) {
    return Z({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function nx(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Yl] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Yl] = !0, t.onload = t.onerror = he.bind(null, t), ln(t, "link", n), $(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Er(e) {
    return '[src="' + gt(e) + '"]';
  }
  function Ao(e) {
    return "script[async]" + e;
  }
  function sg(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + gt(n.href) + '"]'
          );
          if (a)
            return t.instance = a, $(a), a;
          var l = Z({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), $(a), ln(a, "style", l), du(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          l = _r(n.href);
          var o = e.querySelector(
            jo(l)
          );
          if (o)
            return t.state.loading |= 4, t.instance = o, $(o), o;
          a = og(n), (l = Wn.get(l)) && cd(a, l), o = (e.ownerDocument || e).createElement("link"), $(o);
          var f = o;
          return f._p = new Promise(function(h, S) {
            f.onload = h, f.onerror = S;
          }), ln(o, "link", a), t.state.loading |= 4, du(o, n.precedence, e), t.instance = o;
        case "script":
          return o = Er(n.src), (l = e.querySelector(
            Ao(o)
          )) ? (t.instance = l, $(l), l) : (a = n, (l = Wn.get(o)) && (a = Z({}, n), fd(a, l)), e = e.ownerDocument || e, l = e.createElement("script"), $(l), ln(l, "link", a), e.head.appendChild(l), t.instance = l);
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, du(a, n.precedence, e));
    return t.instance;
  }
  function du(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), l = a.length ? a[a.length - 1] : null, o = l, f = 0; f < a.length; f++) {
      var h = a[f];
      if (h.dataset.precedence === t) o = h;
      else if (o !== l) break;
    }
    o ? o.parentNode.insertBefore(e, o.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function cd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function fd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var pu = null;
  function ug(e, t, n) {
    if (pu === null) {
      var a = /* @__PURE__ */ new Map(), l = pu = /* @__PURE__ */ new Map();
      l.set(n, a);
    } else
      l = pu, a = l.get(n), a || (a = /* @__PURE__ */ new Map(), l.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), l = 0; l < n.length; l++) {
      var o = n[l];
      if (!(o[Ii] || o[_t] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = o.getAttribute(t) || "";
        f = e + f;
        var h = a.get(f);
        h ? h.push(o) : a.set(f, [o]);
      }
    }
    return a;
  }
  function dd(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function ax(e, t, n) {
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
  function cg(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function fg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function dg(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function pg(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += dg(t), e.suspenseyImages.push(t)), e = rx.bind(e), t.decode().then(e, e));
  }
  function ix(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var l = _r(a.href), o = t.querySelector(
          jo(l)
        );
        if (o) {
          t = o._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Oo.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = o, $(o);
          return;
        }
        o = t.ownerDocument || t, a = og(a), (l = Wn.get(l)) && cd(a, l), o = o.createElement("link"), $(o);
        var f = o;
        f._p = new Promise(function(h, S) {
          f.onload = h, f.onerror = S;
        }), ln(o, "link", a), n.instance = o;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Oo.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var hu = 0;
  function lx(e, t) {
    return e.stylesheets && e.count === 0 && gu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && gu(e, e.stylesheets), e.unsuspend) {
          var o = e.unsuspend;
          e.unsuspend = null, o();
        }
      }, 6e4 + t);
      0 < e.imgBytes && hu === 0 && (hu = 62500 * _b());
      var l = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && gu(e, e.stylesheets), e.unsuspend)) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        },
        (e.imgBytes > hu ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(l);
      };
    } : null;
  }
  function hg(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) gu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Oo() {
    this.count--, hg(this);
  }
  function rx() {
    this.imgCount--, hg(this);
  }
  var mu = null;
  function gu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, mu = /* @__PURE__ */ new Map(), t.forEach(ox, e), mu = null, Oo.call(e));
  }
  function ox(e, t) {
    if (!(t.state.loading & 4)) {
      var n = mu.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), mu.set(e, n);
        for (var l = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), o = 0; o < l.length; o++) {
          var f = l[o];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), a = f);
        }
        a && n.set(null, a);
      }
      l = t.instance, f = l.getAttribute("data-precedence"), o = n.get(f) || a, o === a && n.set(null, l), n.set(f, l), this.count++, a = Oo.bind(this), l.addEventListener("load", a), l.addEventListener("error", a), o ? o.parentNode.insertBefore(l, o.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(l, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Tr = {
    $$typeof: Ne,
    Provider: null,
    Consumer: null,
    _currentValue: Ct,
    _currentValue2: Ct,
    _threadCount: 0
  };
  function sx(e, t, n, a, l, o, f, h, S) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ul(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ul(0), this.hiddenUpdates = Ul(null), this.identifierPrefix = a, this.onUncaughtError = l, this.onCaughtError = o, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function mg(e, t, n, a, l, o, f, h, S, A, H, G) {
    return e = new sx(
      e,
      t,
      n,
      f,
      S,
      A,
      H,
      G,
      h
    ), t = 1, o === !0 && (t |= 24), o = xn(3, null, null, t), e.current = o, o.stateNode = e, t = zc(), t.refCount++, e.pooledCache = t, t.refCount++, o.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, Ac(o), e;
  }
  function gg(e) {
    return e ? (e = Fl, e) : Fl;
  }
  function vg(e, t, n, a, l, o) {
    l = gg(l), a.context === null ? a.context = l : a.pendingContext = l, a = _i(t), a.payload = { element: n }, o = o === void 0 ? null : o, o !== null && (a.callback = o), n = Ei(e, a, t), n !== null && (En(n, e, t), oo(n, e, t));
  }
  function yg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function pd(e, t) {
    yg(e, t), (e = e.alternate) && yg(e, t);
  }
  function bg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ll(e, 67108864);
      t !== null && En(t, e, 67108864), pd(e, 67108864);
    }
  }
  function xg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Bn();
      t = fi(t);
      var n = ll(e, t);
      n !== null && En(n, e, t), pd(e, t);
    }
  }
  var zr = !0;
  function ux(e, t, n, a) {
    var l = ae.T;
    ae.T = null;
    var o = fe.p;
    try {
      fe.p = 2, hd(e, t, n, a);
    } finally {
      fe.p = o, ae.T = l;
    }
  }
  function cx(e, t, n, a) {
    var l = ae.T;
    ae.T = null;
    var o = fe.p;
    try {
      fe.p = 8, hd(e, t, n, a);
    } finally {
      fe.p = o, ae.T = l;
    }
  }
  function hd(e, t, n, a) {
    if (zr) {
      var l = md(a);
      if (l === null)
        $f(
          e,
          t,
          a,
          vu,
          n
        ), Sg(e, a);
      else if (dx(
        l,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (Sg(e, a), t & 4 && -1 < fx.indexOf(e)) {
        for (; l !== null; ) {
          var o = Fi(l);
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
                    za(o), (Pe & 6) === 0 && (nu = It() + 500, Eo(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = ll(o, 2), h !== null && En(h, o, 2), lu(), pd(o, 2);
            }
          if (o = md(a), o === null && $f(
            e,
            t,
            a,
            vu,
            n
          ), o === l) break;
          l = o;
        }
        l !== null && a.stopPropagation();
      } else
        $f(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function md(e) {
    return e = el(e), gd(e);
  }
  var vu = null;
  function gd(e) {
    if (vu = null, e = sa(e), e !== null) {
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
    return vu = e, null;
  }
  function wg(e) {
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
          case ma:
            return 2;
          case Dl:
            return 8;
          case yn:
          case ns:
            return 32;
          case Lr:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var vd = !1, Ui = null, Hi = null, Bi = null, ko = /* @__PURE__ */ new Map(), Mo = /* @__PURE__ */ new Map(), qi = [], fx = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Sg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ui = null;
        break;
      case "dragenter":
      case "dragleave":
        Hi = null;
        break;
      case "mouseover":
      case "mouseout":
        Bi = null;
        break;
      case "pointerover":
      case "pointerout":
        ko.delete(t.pointerId);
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
    }, t !== null && (t = Fi(t), t !== null && bg(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function dx(e, t, n, a, l) {
    switch (t) {
      case "focusin":
        return Ui = Ro(
          Ui,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "dragenter":
        return Hi = Ro(
          Hi,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "mouseover":
        return Bi = Ro(
          Bi,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "pointerover":
        var o = l.pointerId;
        return ko.set(
          o,
          Ro(
            ko.get(o) || null,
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
  function _g(e) {
    var t = sa(e.target);
    if (t !== null) {
      var n = p(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = y(n), t !== null) {
            e.blockedOn = t, $i(e.priority, function() {
              xg(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = v(n), t !== null) {
            e.blockedOn = t, $i(e.priority, function() {
              xg(n);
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
  function yu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = md(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        Pi = a, n.target.dispatchEvent(a), Pi = null;
      } else
        return t = Fi(n), t !== null && bg(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Eg(e, t, n) {
    yu(e) && n.delete(t);
  }
  function px() {
    vd = !1, Ui !== null && yu(Ui) && (Ui = null), Hi !== null && yu(Hi) && (Hi = null), Bi !== null && yu(Bi) && (Bi = null), ko.forEach(Eg), Mo.forEach(Eg);
  }
  function bu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, vd || (vd = !0, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      px
    )));
  }
  var xu = null;
  function Tg(e) {
    xu !== e && (xu = e, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      function() {
        xu === e && (xu = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], l = e[t + 2];
          if (typeof a != "function") {
            if (gd(a || n) === null)
              continue;
            break;
          }
          var o = Fi(n);
          o !== null && (e.splice(t, 3), t -= 3, Fc(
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
  function Cr(e) {
    function t(S) {
      return bu(S, e);
    }
    Ui !== null && bu(Ui, e), Hi !== null && bu(Hi, e), Bi !== null && bu(Bi, e), ko.forEach(t), Mo.forEach(t);
    for (var n = 0; n < qi.length; n++) {
      var a = qi[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < qi.length && (n = qi[0], n.blockedOn === null); )
      _g(n), n.blockedOn === null && qi.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var l = n[a], o = n[a + 1], f = l[Ft] || null;
        if (typeof o == "function")
          f || Tg(n);
        else if (f) {
          var h = null;
          if (o && o.hasAttribute("formAction")) {
            if (l = o, f = o[Ft] || null)
              h = f.formAction;
            else if (gd(l) !== null) continue;
          } else h = f.action;
          typeof h == "function" ? n[a + 1] = h : (n.splice(a, 3), a -= 3), Tg(n);
        }
      }
  }
  function zg() {
    function e(o) {
      o.canIntercept && o.info === "react-transition" && o.intercept({
        handler: function() {
          return new Promise(function(f) {
            return l = f;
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
  function yd(e) {
    this._internalRoot = e;
  }
  wu.prototype.render = yd.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    var n = t.current, a = Bn();
    vg(n, a, e, t, null, null);
  }, wu.prototype.unmount = yd.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      vg(e.current, 2, null, e, null, null), lu(), t[Nn] = null;
    }
  };
  function wu(e) {
    this._internalRoot = e;
  }
  wu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Gn();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < qi.length && t !== 0 && t < qi[n].priority; n++) ;
      qi.splice(n, 0, e), n === 0 && _g(e);
    }
  };
  var Cg = r.version;
  if (Cg !== "19.3.1")
    throw Error(
      u(
        527,
        Cg,
        "19.3.1"
      )
    );
  fe.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = b(t), e = e !== null ? x(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var hx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ae,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Su = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Su.isDisabled && Su.supportsFiber)
      try {
        ri = Su.inject(
          hx
        ), un = Su;
      } catch {
      }
  }
  return Uo.createRoot = function(e, t) {
    if (!d(e)) throw Error(u(299));
    var n = !1, a = "", l = gh, o = vh, f = yh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (l = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = mg(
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
      f,
      zg
    ), e[Nn] = t.current, Jf(e), new yd(t);
  }, Uo.hydrateRoot = function(e, t, n) {
    if (!d(e)) throw Error(u(299));
    var a = !1, l = "", o = gh, f = vh, h = yh, S = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onUncaughtError !== void 0 && (o = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (h = n.onRecoverableError), n.formState !== void 0 && (S = n.formState)), t = mg(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      l,
      S,
      o,
      f,
      h,
      zg
    ), t.context = gg(null), n = t.current, a = Bn(), a = fi(a), l = _i(a), l.callback = null, Ei(n, l, a), n = a, t.current.lanes = n, Ha(t, n), za(t), e[Nn] = t.current, Jf(e), new wu(t);
  }, Uo.version = "19.3.1", Uo;
}
var Hg;
function Cx() {
  if (Hg) return xd.exports;
  Hg = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (r) {
        console.error(r);
      }
  }
  return i(), xd.exports = zx(), xd.exports;
}
var Nx = Cx(), T = Fo();
const jx = /* @__PURE__ */ bx(T), Ax = /* @__PURE__ */ yx({
  __proto__: null,
  default: jx
}, [T]), Ox = (i) => (i.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function kx(i, r, s = []) {
  if (r == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: Ox(i),
    size: 24,
    node: r,
    ...s.length > 0 ? { aliases: s } : {}
  };
}
const Mx = (i) => {
  let r = "", s = !1;
  for (const u of i) {
    if (u === "-" || u === "_" || u <= " ") {
      s = r.length > 0;
      continue;
    }
    r.length === 0 ? r += u.toLowerCase() : r += s ? u.toUpperCase() : u, s = !1;
  }
  return r;
}, Rx = (i) => {
  const r = Mx(i);
  return r.charAt(0).toUpperCase() + r.slice(1);
}, Jd = (...i) => {
  const r = /* @__PURE__ */ new Set();
  for (const s of i)
    if (typeof s == "string")
      for (const u of s.split(/\s+/))
        u && r.add(u);
  return [...r].join(" ");
}, Nr = {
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
function Td(i) {
  return i != null;
}
function Dx(i, r = {}) {
  const s = r.attributeNames ?? {}, u = (w) => s[w] ?? w, d = i.size ?? i.width ?? Nr.width, p = i.size ?? i.height ?? Nr.height, y = i.aliases?.filter((w) => typeof w == "string" && w.trim() !== "").map((w) => `lucide-${w}`) ?? [], v = [...i.name ? [`lucide-${i.name}`] : [], ...y], g = r.className?.split(" ").filter(Boolean) ?? [], b = r.includeDefaultClasses === !1 ? Jd(...g) : Jd("lucide", ...v, ...g);
  let x = r.strokeWidth ?? Nr["stroke-width"];
  if (r.absoluteStrokeWidth) {
    const w = Number(x) * Number(i.size ?? i.width ?? Nr.width) / Number(r.size ?? r.width ?? Nr.width);
    Number.isFinite(w) && (x = w);
  }
  return [
    "svg",
    {
      ...Object.entries(Nr).reduce((w, [C, k]) => (w[u(C)] = k, w), {}),
      ..."color" in r && r.color && {
        [u("stroke")]: r.color
      },
      ..."size" in r && Td(r.size) && {
        [u("width")]: r.size,
        [u("height")]: r.size
      },
      ..."width" in r && Td(r.width) && {
        [u("width")]: r.width
      },
      ..."height" in r && Td(r.height) && {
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
      const [C, k, q] = w, D = r.nonScalingStroke ? { [u("vector-effect")]: "non-scaling-stroke", ...k } : k;
      return q ? [C, D, q] : [C, D];
    })
  ];
}
function Ux(i, r = {}) {
  return Dx(i, {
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
const Hx = (i) => {
  if (i == null || typeof i != "object")
    return !1;
  for (const r in i)
    if (Object.prototype.hasOwnProperty.call(i, r) && (r.startsWith("aria-") || r === "role" || r === "title") && i[r] != null)
      return !0;
  return !1;
}, Bx = T.createContext({}), qx = () => T.useContext(Bx), Lx = T.forwardRef(
  ({
    color: i,
    size: r,
    width: s,
    height: u,
    strokeWidth: d,
    absoluteStrokeWidth: p,
    nonScalingStroke: y,
    className: v = "",
    children: g,
    iconNode: b = [],
    icon: x = {
      node: b,
      aliases: [],
      size: 24
    },
    ...m
  }, w) => {
    const {
      size: C = 24,
      strokeWidth: k = 2,
      absoluteStrokeWidth: q = !1,
      nonScalingStroke: D = !1,
      color: E = "currentColor",
      className: B = ""
    } = qx() ?? {}, I = Hx(m), [O, L, Q = []] = Ux(x, {
      color: i ?? E,
      width: s ?? r ?? C,
      height: u ?? r ?? C,
      strokeWidth: d ?? k,
      absoluteStrokeWidth: p ?? q,
      nonScalingStroke: y ?? D,
      className: Jd(B, v),
      hasA11yProp: I,
      attributes: m
    });
    return T.createElement(
      O,
      {
        ref: w,
        ...L
      },
      [
        ...Q.map(([Z, K]) => T.createElement(Z, K)),
        ...Array.isArray(g) ? g : [g]
      ]
    );
  }
);
function ze(i, r = [], s = []) {
  const u = typeof i == "string" ? kx(i, r, s) : i, d = T.forwardRef(
    ({ className: p, ...y }, v) => T.createElement(Lx, {
      ref: v,
      icon: u,
      className: p,
      ...y
    })
  );
  return u.name && (d.displayName = Rx(u.name)), d;
}
const j2 = {
  name: "arrow-down",
  size: 24,
  node: [
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
  ]
};
j2.node;
const p0 = ze(j2), A2 = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]
};
A2.node;
const h0 = ze(A2), O2 = {
  name: "bed-double",
  size: 24,
  node: [
    ["path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8", key: "1k78r4" }],
    ["path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4", key: "fb3tl2" }],
    ["path", { d: "M12 4v6", key: "1dcgq2" }],
    ["path", { d: "M2 18h20", key: "ajqnye" }]
  ]
};
O2.node;
const Yx = ze(O2), k2 = {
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
k2.node;
const M2 = ze(k2), R2 = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
R2.node;
const D2 = ze(R2), U2 = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
U2.node;
const Vx = ze(U2), H2 = {
  name: "circle-exclamation-point",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle", "circle-alert"]
};
H2.node;
const Gx = ze(H2), B2 = {
  name: "circle-question-mark",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5", key: "1awbb0" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["help-circle", "circle-help"]
};
B2.node;
const q2 = ze(B2), L2 = {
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
L2.node;
const Xx = ze(L2), Y2 = {
  name: "cloud-lightning",
  size: 24,
  node: [
    ["path", { d: "M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973", key: "1cez44" }],
    ["path", { d: "m13 12-3 5h4l-3 5", key: "1t22er" }]
  ]
};
Y2.node;
const Bg = ze(Y2), V2 = {
  name: "cloud-rain",
  size: 24,
  node: [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
    ["path", { d: "M16 14v6", key: "1j4efv" }],
    ["path", { d: "M8 14v6", key: "17c4r9" }],
    ["path", { d: "M12 16v6", key: "c8a4gj" }]
  ]
};
V2.node;
const qg = ze(V2), G2 = {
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
G2.node;
const zd = ze(G2), X2 = {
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
X2.node;
const Lg = ze(X2), Q2 = {
  name: "cloud",
  size: 24,
  node: [["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9", key: "1dankx" }]]
};
Q2.node;
const Qx = ze(Q2), Z2 = {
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
Z2.node;
const K2 = ze(Z2), J2 = {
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
J2.node;
const Zx = ze(J2), $2 = {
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
$2.node;
const Kx = ze($2), I2 = {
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
I2.node;
const Jx = ze(I2), F2 = {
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
F2.node;
const $x = ze(F2), W2 = {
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
W2.node;
const Ix = ze(W2), P2 = {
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
P2.node;
const Fx = ze(P2), ev = {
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
ev.node;
const Wx = ze(ev), tv = {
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
tv.node;
const Yg = ze(tv), nv = {
  name: "loader-circle",
  size: 24,
  node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  aliases: ["loader-2"]
};
nv.node;
const Px = ze(nv), av = {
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
av.node;
const Du = ze(av), iv = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
iv.node;
const lv = ze(iv), rv = {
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
rv.node;
const ew = ze(rv), ov = {
  name: "panel-top",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 9h18", key: "1pudct" }]
  ]
};
ov.node;
const tw = ze(ov), sv = {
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
sv.node;
const m0 = ze(sv), uv = {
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
uv.node;
const cv = ze(uv), fv = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
fv.node;
const Dr = ze(fv), dv = {
  name: "power",
  size: 24,
  node: [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
  ]
};
dv.node;
const Go = ze(dv), pv = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
pv.node;
const nw = ze(pv), hv = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
hv.node;
const g0 = ze(hv), mv = {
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
mv.node;
const aw = ze(mv), gv = {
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
gv.node;
const iw = ze(gv), vv = {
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
vv.node;
const lw = ze(vv), yv = {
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
yv.node;
const $d = ze(yv), bv = {
  name: "thermometer",
  size: 24,
  node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0", key: "1qwqy4" }]]
};
bv.node;
const Jo = ze(bv), xv = {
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
xv.node;
const Zu = ze(xv), wv = {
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
wv.node;
const Sv = ze(wv), _v = {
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
_v.node;
const rw = ze(_v), Ev = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
Ev.node;
const ow = ze(Ev), Tv = {
  name: "user-round",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
    ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
  ],
  aliases: ["user-2"]
};
Tv.node;
const Vg = ze(Tv), zv = {
  name: "wind",
  size: 24,
  node: [
    ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
    ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
    ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
  ]
};
zv.node;
const Uu = ze(zv), Cv = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
Cv.node;
const sw = ze(Cv), Nv = {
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
Nv.node;
const kr = ze(Nv);
function uw(i = (r) => requestAnimationFrame(r)) {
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
    subscribe(v, g) {
      let b = d.get(v);
      return b || d.set(v, b = /* @__PURE__ */ new Set()), b.add(g), () => {
        b.delete(g), b.size || d.delete(v);
      };
    },
    setHass(v) {
      const g = r;
      r = v;
      for (const x of d.keys())
        g?.states[x] !== v.states[x] && y.add(x);
      const b = `${v.user.id}:${v.user.is_admin}`;
      u !== b && (u = b, p.forEach((x) => x())), y.size && s === void 0 && (s = i(() => {
        s = void 0;
        const x = [...y];
        y.clear(), x.forEach((m) => d.get(m)?.forEach((w) => w()));
      }));
    }
  };
}
const ft = uw();
function ea(i) {
  return T.useSyncExternalStore(
    T.useCallback((r) => ft.subscribe(i, r), [i]),
    T.useCallback(() => ft.getEntity(i), [i])
  );
}
function cw() {
  return T.useSyncExternalStore(ft.subscribeReady, ft.getReady) !== "waiting";
}
function fw(i) {
  const r = JSON.parse(i);
  let s = [];
  return {
    subscribe(u) {
      const d = r.map((p) => ft.subscribe(p, u));
      return () => d.forEach((p) => p());
    },
    getSnapshot() {
      const u = r.map((d) => ft.getEntity(d));
      return (u.length !== s.length || u.some((d, p) => d !== s[p])) && (s = u), s;
    }
  };
}
function Hr(i) {
  const r = JSON.stringify(i), s = T.useMemo(() => fw(r), [r]);
  return T.useSyncExternalStore(s.subscribe, s.getSnapshot);
}
function jl(i, r, s = {}, u) {
  return ft.getHass().callService(i, r, s, u);
}
function zl(i) {
  return ft.getHass().callWS(i);
}
function dw(i, r) {
  return ft.getHass().connection.subscribeMessage(i, r);
}
function pw(i) {
  return i.entities.map((r) => ({
    entity_id: r.ei,
    area_id: r.ai,
    device_id: r.di,
    entity_category: r.ec === void 0 ? null : i.entity_categories[r.ec],
    hidden_by: r.hb ? "user" : null
  }));
}
let _u, Id;
function jv() {
  return Id;
}
function hw() {
  return _u ?? (_u = Promise.all([
    zl({ type: "config/area_registry/list" }),
    zl({ type: "config/entity_registry/list_for_display" }).then(pw).catch(() => zl({ type: "config/entity_registry/list" })),
    zl({ type: "config/device_registry/list" })
  ]).then(([i, r, s]) => (Id = { areas: i, entities: r, devices: s }, Id)).catch((i) => {
    throw _u = void 0, i;
  })), _u;
}
function mw(i = navigator) {
  return i.hardwareConcurrency !== void 0 && i.hardwareConcurrency <= 4 || i.deviceMemory !== void 0 && i.deviceMemory <= 2;
}
function Av(i) {
  return i === "auto" ? mw() : i === "on";
}
function Ov(i, r) {
  const s = new Map(r.entities.map((u) => [u.entity_id, u]));
  return Object.values(i).filter((u) => {
    const d = s.get(u.entity_id);
    return !d?.entity_category && !d?.hidden_by && !d?.disabled_by;
  }).sort((u, d) => u.entity_id.localeCompare(d.entity_id, "en"));
}
function Fd(i, r, s, u = `room:${i}`) {
  const d = new Map(s.entities.map((w) => [w.entity_id, w])), p = new Map(s.devices.map((w) => [w.id, w])), y = Ov(r, s), v = (w) => d.get(w.entity_id)?.device_id, g = y.filter((w) => {
    const C = d.get(w.entity_id);
    return (C?.area_id ?? p.get(C?.device_id ?? "")?.area_id) === i;
  }), b = /* @__PURE__ */ new Set(), x = [], m = g.filter((w) => ["climate", "light", "switch"].includes(w.entity_id.split(".")[0]));
  for (const w of m) {
    const C = v(w);
    if (w.entity_id.startsWith("switch.") && C && m.some((E) => /^(light|climate)\./.test(E.entity_id) && v(E) === C)) continue;
    const k = C ? y.filter((E) => v(E) === C) : [], D = k.find((E) => E.entity_id.endsWith("_current_consumption")) && !w.entity_id.startsWith("climate.") ? "power" : w.entity_id.split(".")[0];
    k.forEach((E) => b.add(E.entity_id)), x.push({ id: `${u}:${w.entity_id}`, type: D, entity: w.entity_id, entities: D === "power" ? k.filter((E) => /_(current_consumption|today_s_consumption|this_month_s_consumption)$/.test(E.entity_id)).map((E) => E.entity_id) : void 0, size: "s", accent: "auto" });
  }
  for (const w of g.filter((C) => C.entity_id.startsWith("sensor.") && ["power", "energy", "temperature", "humidity"].includes(C.attributes.device_class ?? "") && !b.has(C.entity_id)))
    x.push({ id: `${u}:${w.entity_id}`, type: "sensor", entity: w.entity_id, size: "s", accent: "auto" });
  return { id: u, areaId: i, title: s.areas.find((w) => w.area_id === i)?.name ?? i, widgets: x };
}
const kv = () => ({ id: "map", kind: "map", title: "Map", icon: "map", sections: [], pins: [] });
function gw(i) {
  if (i.revision === 3) return i;
  let r = "map";
  for (; i.views.some((p) => p.id === r); ) r = `pinea:${r}`;
  const s = i.views.filter((p) => p.areaId), u = new Map(s.flatMap((p) => p.sections.flatMap((y) => y.widgets.flatMap((v) => v.entity ? [[v.entity, p]] : [])))), d = i.views.map((p) => {
    if (p.id !== "home" || p.sections.some((g) => g.areaId)) return p;
    const y = /* @__PURE__ */ new Map(), v = [];
    for (const g of p.sections) {
      if (!(g.id === "climate" && g.title === "Climate" || g.id === "power" && g.title === "Power")) {
        v.push(g);
        continue;
      }
      const b = [];
      for (const x of g.widgets) {
        const m = x.entity ? u.get(x.entity) : void 0;
        if (!m?.areaId) {
          b.push(x);
          continue;
        }
        let w = y.get(m.areaId);
        if (!w) {
          let C = `room:${m.areaId}`;
          for (; p.sections.some((k) => k.id === C); ) C = `pinea:${C}`;
          w = { id: C, title: m.title, areaId: m.areaId, widgets: [] }, y.set(m.areaId, w);
        }
        w.widgets.push(x);
      }
      b.length && v.push({ ...g, widgets: b });
    }
    return y.size ? { ...p, sections: [...y.values(), ...v] } : p;
  });
  return { ...i, revision: 3, views: [...d, ...d.some((p) => p.kind === "map") ? [] : [{ ...kv(), id: r }]] };
}
function Gg(i, r) {
  const s = Ov(i, r), u = r.areas.map((v) => Fd(v.area_id, i, r)).filter((v) => v.widgets.length), d = s.filter((v) => /^(script|scene)\./.test(v.entity_id));
  return { version: 1, revision: 3, palette: "frost", lite: "auto", views: [{ id: "home", title: "Home", icon: "mdi:home", sections: [
    ...u,
    ...d.length ? [{ id: "actions", title: "Actions", widgets: d.map((v) => ({ id: `action:${v.entity_id}`, type: v.entity_id.split(".")[0], entity: v.entity_id, size: "s", accent: "auto" })) }] : [],
    ...s.some((v) => v.entity_id.startsWith("automation.")) ? [{ id: "automations", title: "Automations", widgets: s.filter((v) => v.entity_id.startsWith("automation.")).map((v) => ({ id: v.entity_id, type: "automation", entity: v.entity_id, size: "s", accent: "auto" })) }] : []
  ] }, ...u.map((v) => {
    const g = { ...Fd(v.areaId, i, r, `area:${v.areaId}:devices`), title: "Room controls", areaId: void 0 }, b = g.widgets.filter((x) => ["climate", "power"].includes(x.type)).map((x) => ({ ...x, id: `${x.id}:detail`, size: "m" }));
    return { id: `area:${v.areaId}`, title: v.title, areaId: v.areaId, icon: r.areas.find((x) => x.area_id === v.areaId)?.icon ?? void 0, sections: [g, ...b.length ? [{ id: `area:${v.areaId}:details`, title: "Room details", widgets: b }] : []] };
  }), kv()] };
}
const v0 = ["climate", "light", "switch", "toggle", "automation", "power", "energy-summary", "weather", "sensor", "script", "scene", "holiday", "presence"], vw = "pinea_dashboard_layout_updated", Yi = (i) => typeof i == "object" && i !== null && !Array.isArray(i), jr = (i) => i === void 0 || typeof i == "string";
function Xg(i) {
  return !Yi(i) || i.version !== 1 || typeof i.palette != "string" || !["frost", "fairway", "canopy", "ember", "sand"].includes(i.palette) || typeof i.lite != "string" || !["auto", "on", "off"].includes(i.lite) || !Array.isArray(i.views) || i.revision !== void 0 && i.revision !== 3 || i.floorplanVersion !== void 0 && (typeof i.floorplanVersion != "number" || !Number.isFinite(i.floorplanVersion) || i.floorplanVersion < 0) || i.backgroundVersion !== void 0 && (typeof i.backgroundVersion != "number" || !Number.isFinite(i.backgroundVersion) || i.backgroundVersion < 0) || i.views.filter((r) => Yi(r) && r.kind === "map").length > 1 ? !1 : i.views.every((r) => Yi(r) && typeof r.id == "string" && typeof r.title == "string" && jr(r.icon) && jr(r.areaId) && (r.kind === void 0 || r.kind === "map") && (r.pins === void 0 || Array.isArray(r.pins) && r.pins.every((s) => Yi(s) && typeof s.id == "string" && typeof s.entity == "string" && [s.x, s.y].every((u) => typeof u == "number" && Number.isFinite(u) && u >= 0 && u <= 100))) && Array.isArray(r.sections) && r.sections.every(
    (s) => Yi(s) && typeof s.id == "string" && typeof s.title == "string" && jr(s.icon) && jr(s.areaId) && Array.isArray(s.widgets) && s.widgets.every(
      (u) => Yi(u) && typeof u.id == "string" && v0.some((d) => d === u.type) && typeof u.size == "string" && ["s", "m", "l"].includes(u.size) && typeof u.accent == "string" && ["auto", "blue", "green", "yellow", "amber", "red"].includes(u.accent) && jr(u.entity) && jr(u.title) && (u.entities === void 0 || Array.isArray(u.entities) && u.entities.every((d) => typeof d == "string")) && (u.options === void 0 || Yi(u.options))
    )
  ));
}
function yw(i) {
  return {
    async load() {
      const r = await i.get();
      if (!Yi(r) || !("layout" in r)) throw new Error("Invalid layout response");
      if (r.layout === null) return null;
      if (!Xg(r.layout)) throw new Error("Saved layout is invalid");
      return gw(r.layout);
    },
    async save(r) {
      if (!Xg(r)) throw new Error("Invalid layout");
      await i.set(r);
    },
    subscribe: i.subscribe
  };
}
const Cd = yw({
  get: () => zl({ type: "pinea_dashboard/layout/get" }),
  set: (i) => zl({ type: "pinea_dashboard/layout/set", layout: i }),
  subscribe: (i) => ft.getHass().connection.subscribeEvents(i, vw)
});
function Nd(i, r, s) {
  const u = i.findIndex((y) => y.id === r);
  if (u < 0 || !Number.isInteger(s)) return i;
  const d = Math.max(0, Math.min(i.length - 1, s));
  if (u === d) return i;
  const p = [...i];
  return p.splice(d, 0, ...p.splice(u, 1)), p;
}
function bw(i, r) {
  return r.type === "floorplan" ? { ...i, floorplanVersion: r.version } : r.type === "reset" ? r.layout : r.type === "settings" ? { ...i, ...r.patch } : r.type === "view/add" ? i.views.some((s) => s.id === r.view.id || s.kind === "map" && r.view.kind === "map") ? i : { ...i, views: [...i.views, r.view] } : r.type === "view/move" ? { ...i, views: Nd(i.views, r.id, r.to) } : r.type === "view/remove" ? i.views.length < 2 ? i : { ...i, views: i.views.filter((s) => s.id !== r.id) } : r.type === "view/rename" ? { ...i, views: i.views.map((s) => s.id === r.id && r.title.trim() ? { ...s, title: r.title.trim() } : s) } : { ...i, views: i.views.map((s) => s.id !== r.view ? s : r.type === "pin/add" ? { ...s, pins: (s.pins ?? []).some((u) => u.id === r.pin.id) ? s.pins : [...s.pins ?? [], { ...r.pin, x: Eu(r.pin.x), y: Eu(r.pin.y) }] } : r.type === "pin/move" ? { ...s, pins: (s.pins ?? []).map((u) => u.id === r.id ? { ...u, x: Eu(r.x), y: Eu(r.y) } : u) } : r.type === "pin/remove" ? { ...s, pins: (s.pins ?? []).filter((u) => u.id !== r.id) } : r.type === "section/move" ? { ...s, sections: Nd(s.sections, r.id, r.to) } : r.type === "section/add" ? s.sections.some((u) => u.id === r.section.id) ? s : { ...s, sections: [...s.sections, r.section] } : r.type === "section/remove" ? { ...s, sections: s.sections.filter((u) => u.id !== r.id) } : r.type === "section/rename" ? { ...s, sections: s.sections.map((u) => u.id === r.id && r.title.trim() ? { ...u, title: r.title.trim() } : u) } : { ...s, sections: s.sections.map((u) => {
    if (u.id !== r.section) return u;
    let d = u.widgets;
    return r.type === "widget/add" && !d.some((p) => p.id === r.widget.id) && (d = [...d, r.widget]), r.type === "widget/remove" && (d = d.filter((p) => p.id !== r.id)), r.type === "widget/move" && (d = Nd(d, r.id, r.to)), r.type === "widget/update" && (d = d.map((p) => p.id === r.id ? { ...p, ...r.patch } : p)), d === u.widgets ? u : { ...u, widgets: d };
  }) }) };
}
const Eu = (i) => Number.isFinite(i) ? Math.min(100, Math.max(0, i)) : 50, Ho = { radius: "1rem" }, y0 = [
  {
    name: "frost",
    label: "Frost",
    product: "Pinea · Tree Farm OS",
    description: "Night conifer graphite with one cold frost-blue accent.",
    mode: "dark",
    vars: {
      ...Ho,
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
      ...Ho,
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
      ...Ho,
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
      ...Ho,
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
      ...Ho,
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
function Tu(i) {
  const r = y0.find((s) => s.name === i).vars;
  return Object.fromEntries(["primary", "primary-deep", "primary-soft", "primary-foreground"].map((s) => [`--${s}`, r[s]]));
}
const Cl = {
  auto: {},
  blue: Tu("frost"),
  green: Tu("fairway"),
  yellow: Tu("canopy"),
  amber: Tu("ember"),
  red: { "--primary": "var(--destructive)", "--primary-deep": "var(--destructive)", "--primary-soft": "var(--destructive)", "--primary-foreground": y0[0].vars["primary-foreground"] }
}, xw = {
  "mdi:home": $x,
  "mdi:sofa": iw,
  "mdi:bed": Yx,
  "mdi:mushroom": lw,
  "mdi:laptop": Fx,
  "mdi:balcony": Wx,
  "mdi:pine-tree": Sv,
  "mdi:lightbulb": Yg,
  "mdi:power": Go,
  "mdi:thermometer": Jo,
  "mdi:weather-sunny": $d,
  "mdi:account": Vg,
  "mdi:flash": kr,
  map: Du,
  "mdi:map": Du,
  climate: Uu,
  light: Yg,
  switch: Go,
  toggle: Go,
  automation: g0,
  holiday: M2,
  sensor: Jo,
  power: kr,
  "energy-summary": kr,
  weather: $d,
  presence: Vg,
  script: cv,
  scene: Ix
};
function Gi({ name: i, className: r }) {
  const s = xw[i ?? ""] ?? q2;
  return /* @__PURE__ */ c.jsx(s, { "aria-hidden": "true", className: r ?? "size-5", strokeWidth: 1.6 });
}
function Ku() {
  return typeof window < "u";
}
function Yn(i) {
  return b0(i) ? (i.nodeName || "").toLowerCase() : "#document";
}
function Oa(i) {
  var r;
  return (i == null || (r = i.ownerDocument) == null ? void 0 : r.defaultView) || window;
}
function ww(i) {
  var r;
  return (r = (b0(i) ? i.ownerDocument : i.document) || window.document) == null ? void 0 : r.documentElement;
}
function b0(i) {
  return Ku() ? i instanceof Node || i instanceof Oa(i).Node : !1;
}
function Or(i) {
  return Ku() ? i instanceof Element || i instanceof Oa(i).Element : !1;
}
function Tn(i) {
  return Ku() ? i instanceof HTMLElement || i instanceof Oa(i).HTMLElement : !1;
}
function Nl(i) {
  return !Ku() || typeof ShadowRoot > "u" ? !1 : i instanceof ShadowRoot || i instanceof Oa(i).ShadowRoot;
}
function Sw(i) {
  const {
    overflow: r,
    overflowX: s,
    overflowY: u,
    display: d
  } = Ju(i);
  return /auto|scroll|overlay|hidden|clip/.test(r + u + s) && d !== "inline" && d !== "contents";
}
function jd(i) {
  return /^(html|body|#document)$/.test(Yn(i));
}
function Ju(i) {
  return Oa(i).getComputedStyle(i);
}
function _w(i) {
  if (Yn(i) === "html")
    return i;
  const r = (
    // Step into the shadow DOM of the parent of a slotted node.
    i.assignedSlot || // DOM Element detected.
    i.parentNode || // ShadowRoot detected.
    Nl(i) && i.host || // Fallback.
    ww(i)
  );
  return Nl(r) ? r.host : r;
}
const x0 = {
  ...Ax
}, Qg = {};
function ai(i, r) {
  const s = T.useRef(Qg);
  return s.current === Qg && (s.current = i(r)), s;
}
const Ad = x0.useInsertionEffect, Ew = (
  // React 17 doesn't have useInsertionEffect.
  Ad && // Preact replaces useInsertionEffect with useLayoutEffect and fires too late.
  Ad !== x0.useLayoutEffect ? Ad : (i) => i()
);
function bt(i) {
  const r = ai(Tw).current;
  return r.next = i, Ew(r.effect), r.trampoline;
}
function Tw() {
  const i = {
    next: void 0,
    callback: zw,
    trampoline: (...r) => i.callback?.(...r),
    effect: () => {
      i.callback = i.next;
    }
  };
  return i;
}
function zw() {
}
const Cw = () => {
}, nt = typeof document < "u" ? T.useLayoutEffect : Cw;
function Wd(i, r) {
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
const Mv = {};
function w0(i, r, s, u, d) {
  if (!s && !u && !i)
    return Hu(r);
  let p = Hu(i);
  return r && (p = Mu(p, r)), s && (p = Mu(p, s)), u && (p = Mu(p, u)), p;
}
function Nw(i) {
  if (i.length === 0)
    return Mv;
  if (i.length === 1)
    return Hu(i[0]);
  let r = Hu(i[0]);
  for (let s = 1; s < i.length; s += 1)
    r = Mu(r, i[s]);
  return r;
}
function Hu(i) {
  return Dv(i) ? {
    ...i(Mv)
  } : jw(i);
}
function Mu(i, r) {
  return Dv(r) ? r(i) : Aw(i, r);
}
function jw(i) {
  const r = {
    ...i
  };
  for (const s in r) {
    const u = r[s];
    Rv(s, u) && (r[s] = Uv(u));
  }
  return r;
}
function Aw(i, r) {
  if (!r)
    return i;
  for (const s in r) {
    const u = r[s];
    switch (s) {
      case "style": {
        i[s] = Wd(i.style, u);
        break;
      }
      case "className": {
        i[s] = Hv(i.className, u);
        break;
      }
      default:
        Rv(s, u) ? i[s] = Ow(i[s], u) : i[s] = u;
    }
  }
  return i;
}
function Rv(i, r) {
  const s = i.charCodeAt(0), u = i.charCodeAt(1), d = i.charCodeAt(2);
  return s === 111 && u === 110 && d >= 65 && d <= 90 && (typeof r == "function" || typeof r > "u");
}
function Dv(i) {
  return typeof i == "function";
}
function Ow(i, r) {
  return r ? i ? (...s) => {
    const u = s[0];
    if (Bv(u)) {
      const p = u;
      Bu(p);
      const y = r(...s);
      return p.baseUIHandlerPrevented || i?.(...s), y;
    }
    const d = r(...s);
    return i?.(...s), d;
  } : Uv(r) : i;
}
function Uv(i) {
  return i && ((...r) => {
    const s = r[0];
    return Bv(s) && Bu(s), i(...r);
  });
}
function Bu(i) {
  return i.preventBaseUIHandler = () => {
    i.baseUIHandlerPrevented = !0;
  }, i;
}
function Hv(i, r) {
  return r ? i ? r + " " + i : r : i;
}
function Bv(i) {
  return i != null && typeof i == "object" && "nativeEvent" in i;
}
function kw(i, r) {
  return function(u, ...d) {
    const p = new URL(i);
    return p.searchParams.set("code", u.toString()), d.forEach((y) => p.searchParams.append("args[]", y)), `${r} error #${u}; visit ${p} for the full message.`;
  };
}
const $u = kw("https://base-ui.com/production-error", "Base UI"), Mw = /* @__PURE__ */ T.createContext(void 0);
function Rw(i = !1) {
  const r = T.useContext(Mw);
  if (r === void 0 && !i)
    throw new Error($u(16));
  return r;
}
function Dw(i) {
  const {
    focusableWhenDisabled: r,
    disabled: s,
    composite: u = !1,
    tabIndex: d = 0,
    isNativeButton: p
  } = i, y = u && r !== !1, v = u && r === !1;
  return {
    props: T.useMemo(() => {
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
function Gt(i) {
  return i?.ownerDocument || document;
}
function Od(i, r, {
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
function S0(i = {}) {
  const {
    disabled: r = !1,
    focusableWhenDisabled: s,
    tabIndex: u = 0,
    native: d = !0,
    composite: p
  } = i, y = T.useRef(null), v = Rw(!0), g = p ?? v !== void 0, {
    props: b
  } = Dw({
    focusableWhenDisabled: s,
    disabled: r,
    composite: g,
    tabIndex: u,
    isNativeButton: d
  }), x = T.useCallback(() => {
    const C = y.current;
    kd(C) && g && r && b.disabled === void 0 && C.disabled && (C.disabled = !1);
  }, [r, b.disabled, g]);
  nt(x, [x]);
  const m = T.useCallback((C = {}) => {
    const {
      onClick: k,
      onMouseDown: q,
      onKeyUp: D,
      onKeyDown: E,
      onPointerDown: B,
      ...I
    } = C;
    return w0({
      onClick(O) {
        if (r) {
          O.preventDefault();
          return;
        }
        k?.(O);
      },
      onMouseDown(O) {
        r || q?.(O);
      },
      onKeyDown(O) {
        if (r || (Bu(O), E?.(O), O.baseUIHandlerPrevented))
          return;
        const L = O.target === O.currentTarget, Q = O.currentTarget, Z = kd(Q), K = !d && Uw(Q), P = L && (d ? Z : !K), F = O.key === "Enter", ee = O.key === " ", se = Q.getAttribute("role"), Ee = se?.startsWith("menuitem") || se === "option" || se === "gridcell";
        if (L && g && ee) {
          if (O.defaultPrevented && Ee)
            return;
          O.preventDefault(), (!d || Z) && (O.preventBaseUIHandler(), Od(Q, O));
          return;
        }
        if (!P || d || !ee && !F) {
          L && K && ee && O.preventDefault();
          return;
        }
        O.defaultPrevented || (O.preventDefault(), F && (O.preventBaseUIHandler(), Od(Q, O)));
      },
      onKeyUp(O) {
        if (!r) {
          if (Bu(O), D?.(O), O.target === O.currentTarget && d && g && kd(O.currentTarget) && O.key === " ") {
            O.preventDefault();
            return;
          }
          O.baseUIHandlerPrevented || O.target === O.currentTarget && !d && !g && !O.defaultPrevented && O.key === " " && (O.preventBaseUIHandler(), Od(O.currentTarget, O));
        }
      },
      onPointerDown(O) {
        if (r) {
          O.preventDefault();
          return;
        }
        B?.(O);
      }
    }, d ? {
      type: "button"
    } : {
      role: "button"
    }, b, I);
  }, [r, b, g, d]), w = bt((C) => {
    y.current = C, x();
  });
  return {
    getButtonProps: m,
    buttonRef: w
  };
}
function kd(i) {
  return Tn(i) && i.tagName === "BUTTON";
}
function Uw(i) {
  return Tn(i) && i.tagName === "A" && !!i.href;
}
function qu(i, r, s, u) {
  const d = ai(qv).current;
  return Bw(d, i, r, s, u) && Lv(d, [i, r, s, u]), d.callback;
}
function Hw(i) {
  const r = ai(qv).current;
  return qw(r, i) && Lv(r, i), r.callback;
}
function qv() {
  return {
    callback: null,
    cleanup: null,
    refs: []
  };
}
function Bw(i, r, s, u, d) {
  return i.refs[0] !== r || i.refs[1] !== s || i.refs[2] !== u || i.refs[3] !== d;
}
function qw(i, r) {
  return i.refs.length !== r.length || i.refs.some((s, u) => s !== r[u]);
}
function Lv(i, r) {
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
const Lw = parseInt(T.version, 10);
function _0(i) {
  return Lw >= i;
}
function Zg(i) {
  if (!/* @__PURE__ */ T.isValidElement(i))
    return null;
  const r = i, s = r.props;
  return (_0(19) ? s?.ref : r.ref) ?? null;
}
function Iu() {
}
const Yw = Object.freeze([]), zn = Object.freeze({});
function Vw(i, r) {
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
function Gw(i, r) {
  return typeof i == "function" ? i(r) : i;
}
function Xw(i, r) {
  return typeof i == "function" ? i(r) : i;
}
function Qi(i, r, s = {}) {
  let u = r.render;
  s.enabled !== !1 && (u = Jw(u));
  const d = Qw(r, s, u);
  if (s.enabled === !1)
    return null;
  const p = s.state ?? zn;
  return $w(i, u, d, p);
}
function Qw(i, r, s) {
  const {
    className: u,
    style: d
  } = i, {
    state: p = zn,
    ref: y,
    props: v,
    stateAttributesMapping: g,
    enabled: b = !0
  } = r, x = b ? Gw(u, p) : void 0, m = b ? Xw(d, p) : void 0, w = b ? Vw(p, g) : zn, C = b && v ? Zw(v) : void 0, k = b ? Wd(w, C) ?? {} : zn;
  return typeof document < "u" && (b ? Array.isArray(y) ? k.ref = Hw([k.ref, Zg(s), ...y]) : k.ref = qu(k.ref, Zg(s), y) : qu(null, null)), b ? (x !== void 0 && (k.className = Hv(k.className, x)), m !== void 0 && (k.style = Wd(k.style, m)), k) : zn;
}
function Zw(i) {
  return Array.isArray(i) ? Nw(i) : w0(void 0, i);
}
const Kw = /* @__PURE__ */ Symbol.for("react.lazy");
function Jw(i) {
  if (i?.$$typeof !== Kw)
    return i;
  const r = T.Children.toArray(i)[0];
  return /* @__PURE__ */ T.isValidElement(r) ? r : i;
}
function $w(i, r, s, u) {
  if (r) {
    if (typeof r == "function")
      return r(s, u);
    const d = w0(s, r.props);
    return d.ref = s.ref, /* @__PURE__ */ T.cloneElement(r, d);
  }
  return Iw(i, s);
}
function Iw(i, r) {
  return i === "button" ? /* @__PURE__ */ T.createElement("button", {
    type: "button",
    ...r,
    key: r.key
  }) : i === "img" ? /* @__PURE__ */ T.createElement("img", {
    alt: "",
    ...r,
    key: r.key
  }) : /* @__PURE__ */ T.createElement(i, r);
}
const Fw = /* @__PURE__ */ T.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    disabled: p = !1,
    focusableWhenDisabled: y = !1,
    nativeButton: v = !0,
    style: g,
    ...b
  } = r, {
    getButtonProps: x,
    buttonRef: m
  } = S0({
    disabled: p,
    focusableWhenDisabled: y,
    native: v
  });
  return Qi("button", r, {
    state: {
      disabled: p
    },
    ref: [s, m],
    props: [b, x]
  });
});
function Yv(i) {
  var r, s, u = "";
  if (typeof i == "string" || typeof i == "number") u += i;
  else if (typeof i == "object") if (Array.isArray(i)) {
    var d = i.length;
    for (r = 0; r < d; r++) i[r] && (s = Yv(i[r])) && (u && (u += " "), u += s);
  } else for (s in i) i[s] && (u && (u += " "), u += s);
  return u;
}
function Ww() {
  for (var i, r, s = 0, u = "", d = arguments.length; s < d; s++) (i = arguments[s]) && (r = Yv(i)) && (u && (u += " "), u += r);
  return u;
}
const Kg = (i) => typeof i == "boolean" ? `${i}` : i === 0 ? "0" : i, Jg = Ww, Vv = (i, r) => (s) => {
  var u;
  if (r?.variants == null) return Jg(i, s?.class, s?.className);
  const { variants: d, defaultVariants: p } = r, y = Object.keys(d).map((b) => {
    const x = s?.[b], m = p?.[b];
    if (x === null) return null;
    const w = Kg(x) || Kg(m);
    return d[b][w];
  }), v = s && Object.entries(s).reduce((b, x) => {
    let [m, w] = x;
    return w === void 0 || (b[m] = w), b;
  }, {}), g = r == null || (u = r.compoundVariants) === null || u === void 0 ? void 0 : u.reduce((b, x) => {
    let { class: m, className: w, ...C } = x;
    return Object.entries(C).every((k) => {
      let [q, D] = k;
      return Array.isArray(D) ? D.includes({
        ...p,
        ...v
      }[q]) : {
        ...p,
        ...v
      }[q] === D;
    }) ? [
      ...b,
      m,
      w
    ] : b;
  }, []);
  return Jg(i, y, g, s?.class, s?.className);
}, Gv = 48, ka = (i, r = 0) => {
  const s = new Int32Array(i.length);
  for (let u = 0; u < i.length; u++) s[u] = i.charCodeAt(u) - Gv - r;
  return s;
}, Fu = (i) => {
  const r = new Int32Array(i.length + 1);
  for (let s = 0; s < i.length; s++) r[s + 1] = r[s] + i[s];
  return r;
}, Xi = (i) => {
  const r = new Int32Array(i.length);
  let s = 0;
  for (let u = 0; u < i.length; u++) {
    const d = i.charCodeAt(u) - Gv;
    s += d >>> 1 ^ -(d & 1), r[u] = s;
  }
  return r;
}, Pw = 384, e4 = [], El = Fu(ka("E0500002005282000000002000150000020021820000011200000003022202000300004200120000200420001200021200301200010400162000010000220021010:2192001200220012000220012000200200200400010200040000000000400200108200110100000022010313000162002000020020012020080213000228200000000082000000000120002000120020020040101020300130001001010")), t4 = Fu(ka(":11111111211111119311546544411119731869:671397415686432441111111111161114151214313433415:78311132233313187211117221449443411141111151152226611131111112212518142224214215421421542142424242516171151615616347111111111197911327451111111111111111111113134714133513411111311111111111111111111112444411111342312715245411117:3")), n4 = "@containerabcdefghinlmoprstunderlineviawzccentlignnimatespectuto-colsrowsaglorightnessckdrop-sisbcontrastfiltergrayscalehue-rotateinvertopacityslurrightnessaturateepia-coniclinearpositionradialsizeockurrderttom-belrstxyespacing-xyaretoursorlnt-umnsendspantartainentrasteividerop-shadowurationcorationlay-xyasendillexontromlter-featuresstretchapr-xyayscaleidow-colsrowsue-rotatedentlinesetvert-beringsxyeshadoweiadingftnest-clamp-imageabein-lrstxyskx--b-coniclpositionrsizet-x-y-fromto-fromto-inearfromto-fromto-adialfromto-fromtofromtofromtofromtoblockhinlinew-screenesblockhinlinewbjectpacityrutlinederigin-offsetbelrstxyesrspective-originaceholderioghtng-offsettateundedw-xyz-belrstlreseslr-endspantartaturatecepiahizekewpace-taleroll-xyz-barmpbelrstxyesbelrstxyes-thumbrackadowrink-xyxyartrokeabextora-shadowpckingnsformitionlate-xyz-offsetill-changeoom", a4 = (() => {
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
})(), i4 = ka("02000000000000900<=0?000B000F00F00ŏI0J0LNPRTVX0000]_a00000000000000000000000rst0000000zŏ00000000000ŏ0000000ŏ00000000000000000000000000000000000000000000000000000000000000Ë000000000000000000000Þ000000000000000000ð0000000ø0ùúûüýþÿĀāĂăĄąĆ000000000000000000000000000000000000000000ħ0ĨĪ00000000000000000000ļĽ00000Ŭ000000", 1), l4 = Fu(ka("123333359346463635126536711576")), r4 = ka("93203242332583253248325D>E?F@03263243255B:032523853:0325B:8GA032542H<C=12727B:0328432553;D>E?3257D>032585:0325B:;0328B:032"), o4 = ka("012113445661666666789111:5;;;;;;;;444;;;:62999<1161=62>>?61:21@ABCD4446996:64E:::;:?::64:F114GHHIHHHHIHH1HH1HH1HHHHHH::EEJ4444::EE4444441691;644444114244444:;K6666555555555555555999666664444444444444444444444226?6:66644L9M?D:111::::6DE199"), s4 = Xi("020200202020020020020020020020200200200200200200200002020202001003040106000200200200200200200200200200200200200200200200200200200200200200200200200200200200020020020020020020002020200202002002002002002002002002002020002002020020200220200200200200200200200200200200020020020000200020002000200200200020020020002000200200200020020202002020202000200200020022000200200020020002002000200220002002000200W0Z00020020002002020002002000200g0j0002002000200200020020002002000200200020020002000200002000002002002002002000200020000200002002002002002002002020020020200200200200200200200200202020020020020020020020020002002002020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020002002002002002002000200200200200200200200200200020202020002000200020002002002002000020200200"), u4 = (() => {
  const i = (/* @__PURE__ */ new Int32Array(319)).fill(-1), r = Xi("02422242:222222242224222242442222222422222244442242226224222426222422442462222422622222222626222462242622422622422424242422222222422222222242422222222222222222622442224222222222222224424442262222222222222222222226224222424242422224422422422222"), s = Xi("02222222222222222222202222222222222222222222221422222222222222222222222222222222222Y\\222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221422222222222222222222222222222222222222Ŀł222222222222222222");
  for (let u = 0; u < r.length; u++) i[r[u]] = s[u];
  return i;
})(), c4 = "container |break-after- all auto avoid avoid-page column left page right|break-before- all auto avoid avoid-page column left page right|break-inside-a uto void void-column void-page|box-decoration- clone slice|box- border content| contents flow-root hidden table table-caption table-cell table-column table-column-group table-footer-group table-header-group table-row table-row-group| not-sr-only sr-only|float- end left none right start|clear- both end left none right start|isolat e ion-auto|overflow- auto clip hidden scroll visible|overflow-x- auto clip hidden scroll visible|overflow-y- auto clip hidden scroll visible|overscroll- auto contain none|overscroll-x- auto contain none|overscroll-y- auto contain none| absolute fixed relative static sticky| collapse invisible visible|justify- around baseline between center center-safe end end-safe evenly normal start stretch|justify-items- center center-safe end end-safe normal start stretch|justify-self- auto center center-safe end end-safe start stretch|items- baseline baseline-last center center-safe end end-safe start stretch|self- auto baseline baseline-last center center-safe end end-safe start stretch|place-content- around baseline between center center-safe end end-safe evenly start stretch|place-items- baseline center center-safe end end-safe start stretch|place-self- auto center center-safe end end-safe start stretch| antialiased subpixel-antialiased| italic not-italic|normal-nums |ordinal |slashed-zero | lining-nums oldstyle-nums| proportional-nums tabular-nums| diagonal-fractions stacked-fractions| no-underline overline| capitalize lowercase normal-case uppercase|truncate |whitespace- break-spaces normal nowrap pre pre-line pre-wrap|break- all keep normal words|wrap- anywhere break-word normal|hyphens- auto manual none|mix-blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay plus-darker plus-lighter saturation screen soft-light|table- auto fixed|caption- bottom top|backface- hidden visible|appearance- auto none|scheme- dark light light-dark normal only-dark only-light|field-sizing- content fixed|pointer-events- auto none|resize  -none -x -y|snap- align-none center end start|snap- always normal|snap- both none x y|snap- mandatory proximity|touch- auto manipulation none|touch-pan- left right x|touch-pan- down up y|touch-pinch-zoom |select- all auto none text|forced-color-adjust- auto none| normal size| baseline bottom middle sub super text-bottom text-top top| bounce none ping pulse spin| auto square video| auto fr max min px|none | auto full px| fixed local scroll|clip- border content padding text|origin- border content padding| bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| no-repeat repeat repeat-round repeat-space repeat-x repeat-y| auto contain cover|blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay saturation screen soft-light|to- b bl br l r t tl tr| auto dvh fit full lh lvh max min px screen svh| dashed dotted double hidden none solid| collapse separate|px |auto |full | content none strict| inline-size size|layout |paint |style | around baseline between center center-safe end end-safe evenly normal start stretch| alias all-scroll auto cell col-resize context-menu copy crosshair default e-resize ew-resize grab grabbing help move n-resize ne-resize nesw-resize no-drop none not-allowed ns-resize nw-resize nwse-resize pointer progress row-resize s-resize se-resize sw-resize text vertical-text w-resize wait zoom-in zoom-out| dashed dotted double solid wavy| auto from-font|reverse |initial | in in-out initial linear out| col col-reverse row row-reverse| nowrap wrap wrap-reverse| auto initial none| black bold extrabold extralight light medium normal semibold thin| condensed expanded extra-condensed extra-expanded normal semi-condensed semi-expanded ultra-condensed ultra-expanded|flow- col col-dense dense row row-dense| none subgrid| auto dvh dvw fit full lh lvh lvw max min px screen svh svw| block flex grid table| auto dvw fit full lvw max min px screen svw| loose none normal px relaxed snug tight|through |item | inside outside| decimal disc none| auto px| clip-border clip-content clip-fill clip-padding clip-stroke clip-view no-clip| add exclude intersect subtract| alpha luminance match|origin- border content fill padding stroke view|type- alpha luminance| circle ellipse| closest-corner closest-side farthest-corner farthest-side|at- bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| dvh fit full lh lvh max min none px screen svh| auto dvh dvw fit full lh lvh lvw max min none px screen svh svw| dvw fit full lvw max min none px screen svw| auto dvh dvw fit full lvh lvw max min none prose px svh svw| auto dvh dvw fit full lvh lvw max min none px screen svh svw| contain cover fill none scale-down| first last none| distant dramatic midrange near none normal|inset | full none|3d | auto smooth|gutter- auto both stable| auto none thin| inner none| auto dvh dvw fit full lvh lvw max min px svh svw|base | center end justify left right start| clip ellipsis| balance nowrap pretty wrap| normal tight tighter wide wider widest| cpu gpu none| 3d flat| all colors none opacity shadow transform| discrete normal| full px| auto dvh dvw fit full lvh lvw max min px screen svh svw| auto contents scroll transform".split("|").map((i) => {
  const r = i.split(" "), s = r.shift();
  for (let u = 0; u < r.length; u++) r[u] = s + r[u];
  return r;
}), $g = Xi("0000000000000000000000000000000000000000000000000000000000000262242:6@200000006:240B428:4422400002046044222426220026642642462026224222824220022400000000\\00N222422242222222224062242222222422226264222422222222222222442804222422222222222222222222220<4<0204260002444020204224422"), f4 = Xi("ɠ222222222222222222222222222222222222222222222222222222222222˕4222226>6ʰ22ʷʺʷʺʷ42ʴ2ʓ22>621422ɶ222ɹɼɷɺɷɺ22ɱ42222ɨ2ɧ26622ɘɓ244ƸƵ222]d24242ǖǓƚÄȫ2263ȨȥȨ2222222ǣ222222222222222222ǂƽ2ƾƵ2222222422222ƜƑ22222222222222222222144Ŧţ22Ţş222222222222222222222ĸ2ı68ĦģĦɡŰ4Ġ«®ĝ822ĔđĔ2ē2222622"), d4 = Xi("02222222222222222222222222222222222222222222222222222222222222222202021422222222CF2200GJ021042222WZ222IL0ad2c10h2222U00X202[^2w0000120zy|}22:22z22222222222G000qOVI00000{2<40000@00000G¦§000ª00000000000000021K¬«00®000000000000000000000222HGH_1¸222½2¾2222ÇÊ000­°2±"), Xv = /* @__PURE__ */ new Int32Array(987), Qv = /* @__PURE__ */ new Int32Array(987), Zv = /* @__PURE__ */ new Int32Array(987);
let Pd = "";
const e0 = /* @__PURE__ */ new Int32Array(1022);
{
  const i = /* @__PURE__ */ new Map();
  let r = 0, s = 0;
  for (let u = 0; u < $g.length; u++) for (const d of c4[d4[u]]) {
    let p = i.get(d);
    p === void 0 && (p = r++, i.set(d, p), e0[p * 2] = Pd.length, e0[p * 2 + 1] = d.length, Pd += d), Xv[s] = $g[u], Qv[s] = f4[u], Zv[s] = p, s++;
  }
}
const p4 = Xi("0b2N:222@R>F@286¦2@H2D266226FB22B2>BD\\6N22222Z222D222p"), h4 = Fu(ka("1::24444432:442:44:44>222222:44:4421322511111311111114")), m4 = Xi("24A;33N=C@H4A;33N=C@<27;83:;8393NQ:3NQʰ222ˉºŴŽ2R2=18cƴÅŇ=cĞÛC1ƈǝȈ:ħ25=11D3A@4=<1;1DEr25;11B3?<6;:371BCn9@7=<8192>2E121@9@EHE@9>2T25511<398454131<=V25511<398454131<=ƧNž2Đå242L222290000f22500ɛ000ǘ222"), g4 = ka("ĳ"), v4 = ka(""), y4 = ka("1"), b4 = "* ** after backdrop before details-content file first-letter first-line marker placeholder selection";
var x4 = {
  GROUP_COUNT: Pw,
  customValidatorNames: e4,
  edgeStart: El,
  labelStart: t4,
  labelText: n4,
  edgeTarget: a4,
  nodeGroup: i4,
  nodeVlist: u4,
  vlistPat: l4,
  vlistOps: r4,
  vlistRef: o4,
  vlistGroup: s4,
  litAnchor: Xv,
  litGroup: Qv,
  litPool: Zv,
  poolOffsets: e0,
  poolText: Pd,
  adjGid: p4,
  adjStart: h4,
  adjTgt: m4,
  patGid: g4,
  patTgt: v4,
  postfixLookupGroups: y4,
  orderSensitiveModifiers: b4
};
const w4 = "line" in /* @__PURE__ */ new Error(), Ca = -1, _l = -1, Md = (i, r, s) => {
  let u = 2166136261;
  for (let d = r; d < s; d++) u = Math.imul(u ^ i.charCodeAt(d), 16777619);
  return u;
}, Ru = (i, r, s) => {
  const u = s - r;
  let d = Math.imul(u, 2654435761) ^ i.charCodeAt(r);
  if (u > 3) {
    const p = u >> 2, y = u >> 1;
    d = Math.imul(d ^ i.charCodeAt(r + 1) << 8 ^ i.charCodeAt(r + 2) << 16 ^ i.charCodeAt(r + p), 2246822507), d = Math.imul(d ^ i.charCodeAt(r + y) << 8 ^ i.charCodeAt(r + y + p) << 16 ^ i.charCodeAt(s - 3), 3266489909), d ^= i.charCodeAt(s - 2) << 8 ^ i.charCodeAt(s - 1) << 16;
    for (let v = r + 3, g = s - 4; v < r + 8 && v < g; v++, g--) d = Math.imul(d ^ i.charCodeAt(v) ^ i.charCodeAt(g) << 8, 16777619);
  }
  return d ^ d >>> 15 | 0;
}, S4 = (i, r, s = {}) => {
  const { GROUP_COUNT: u, edgeStart: d, labelStart: p, labelText: y, edgeTarget: v, nodeGroup: g, nodeVlist: b, vlistPat: x, vlistOps: m, vlistRef: w, vlistGroup: C, litAnchor: k, litGroup: q, litPool: D, poolOffsets: E, poolText: B, adjGid: I, adjStart: O, adjTgt: L, patGid: Q, patTgt: Z, postfixLookupGroups: K, customValidatorNames: P, orderSensitiveModifiers: F } = i, ee = new Int32Array(u).fill(-1);
  for (let U = 0; U < I.length; U++) ee[I[U]] = U;
  let se = 0;
  for (let U = 0; U + 1 < O.length; U++) {
    const J = O[U + 1] - O[U];
    J > se && (se = J);
  }
  let Ee = 32;
  for (; Ee < 2 * (1 + se + Q.length); ) Ee <<= 1;
  const pe = new Int32Array(w.length + 1);
  for (let U = 0; U < w.length; U++) pe[U + 1] = pe[U] + x[w[U] + 1] - x[w[U]];
  const Ne = new Uint8Array(u);
  for (let U = 0; U < K.length; U++) Ne[K[U]] = 1;
  const X = d.length - 1, te = new Uint8Array(X);
  let oe = 0, _e = !0;
  for (let U = 0; U < k.length; U++) {
    te[k[U]] = 1;
    const J = E[D[U] * 2 + 1];
    J > oe && (oe = J);
    const $ = B.charCodeAt(E[D[U] * 2]);
    ($ === 91 || $ === 40) && (_e = !1);
  }
  let ge = 1;
  for (; ge < k.length * 2; ) ge <<= 1;
  const rt = new Int32Array(ge).fill(-1);
  for (let U = 0; U < k.length; U++) {
    const J = E[D[U] * 2];
    let $ = (Md(B, J, J + E[D[U] * 2 + 1]) ^ Math.imul(k[U], 2654435761) | 0) & ge - 1;
    for (; rt[$] !== -1; ) $ = $ + 1 & ge - 1;
    rt[$] = U;
  }
  const zt = (U, J, $, he) => {
    let je = (Md(J, $, he) ^ Math.imul(U, 2654435761) | 0) & ge - 1;
    const Te = he - $;
    for (; ; ) {
      const Ue = rt[je];
      if (Ue === -1) return -1;
      if (k[Ue] === U && E[D[Ue] * 2 + 1] === Te) {
        const st = E[D[Ue] * 2];
        let et = !0;
        for (let xe = 0; xe < Te; xe++) if (B.charCodeAt(st + xe) !== J.charCodeAt($ + xe)) {
          et = !1;
          break;
        }
        if (et) return q[Ue];
      }
      je = je + 1 & ge - 1;
    }
  }, Mt = s.cacheSize ?? 8192, _ = s.prefix ?? i.prefix ?? "", Y = _ === "" ? "" : _ + ":", ie = Y.length, ce = (P ?? []).map((U) => {
    throw new Error("cn: missing validator " + U);
  }), De = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, le = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, we = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, ae = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
  let fe = 0, Ct = -1, Ae = -1, Ve = -1, Ge = -1;
  const Be = (U) => U >= 97 && U <= 122 || U >= 65 && U <= 90 || U >= 48 && U <= 57 || U === 95, Oe = (U) => /\s/.test(String.fromCharCode(U)), ve = (U, J, $) => {
    if (fe = 0, Ct = -1, $ - J < 3) return;
    const he = U.charCodeAt(J), je = U.charCodeAt($ - 1);
    if (he === 91 && je === 93) fe = 1;
    else if (he === 40 && je === 41) fe = 2;
    else return;
    Ve = J + 1, Ge = $ - 1;
    let Te = J + 1;
    if (Be(U.charCodeAt(Te))) {
      for (Te++; Te < $ - 1; ) {
        const Ue = U.charCodeAt(Te);
        if (!Be(Ue) && Ue !== 45) break;
        Te++;
      }
      Te < $ - 2 && U.charCodeAt(Te) === 58 && (Ct = J + 1, Ae = Te, Ve = Te + 1);
    }
  }, Ke = (U, J, $, he) => {
    if ($ - J !== he.length) return !1;
    for (let je = 0; je < he.length; je++) if (U.charCodeAt(J + je) !== he.charCodeAt(je)) return !1;
    return !0;
  }, ye = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, ot = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, vt = (U) => !!U && !Number.isNaN(Number(U)), Nt = (U, J, $) => {
    if ($ - J < 11 || !Ke(U, J, J + 10, "@container")) return !1;
    if (U.charCodeAt(J + 10) === 47) return $ - J >= 12;
    const he = U.charCodeAt(J + 11);
    return he === 115 && $ - J >= 17 && Ke(U, J + 10, J + 16, "-size/") || he === 110 && $ - J >= 19 && Ke(U, J + 10, J + 18, "-normal/");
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
  ], ue = "length|number|number weight|family-name|position percentage|length size bg-size|image url|shadow|length|family-name|position percentage|length size bg-size|image url|shadow|number weight".split("|").map((U) => U.split(" ")), wt = [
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
  ], St = (U, J, $, he) => {
    if (U >= 10) {
      if (U >= 25) return ce[U - 25](J.slice($, he));
      const je = U - 10;
      if (fe !== ne[je]) return !1;
      if (Ct >= 0) {
        for (const Te of ue[je]) if (Ke(J, Ct, Ae, Te)) return !0;
        return !1;
      }
      switch (wt[je]) {
        case 0:
          return !1;
        case 1:
          return !0;
        case 2: {
          const Te = J.slice(Ve, Ge);
          return De.test(Te) && !le.test(Te);
        }
        case 3:
          return vt(J.slice(Ve, Ge));
        case 4:
          return ae.test(J.slice(Ve, Ge));
        default:
          return we.test(J.slice(Ve, Ge));
      }
    }
    switch (U) {
      case 0:
        return !0;
      case 1:
        return fe === 0;
      case 2:
        return fe === 1;
      case 3:
        return fe === 2;
      case 4:
        return ye.test(J.slice($, he));
      case 5:
        return vt(J.slice($, he));
      case 6: {
        const je = J.slice($, he);
        return !!je && Number.isInteger(Number(je));
      }
      case 7:
        return he > $ && J.charCodeAt(he - 1) === 37 && vt(J.slice($, he - 1));
      case 8:
        return ot.test(J.slice($, he));
      default:
        return Nt(J, $, he);
    }
  }, Fe = new Set(typeof F == "string" ? F.split(" ") : F), Cn = (U, J, $, he, je, Te) => {
    const Ue = Md(J, $, he) ^ (je ? 2654435769 : 0) | 0;
    let st = U.get(Ue);
    if (st !== void 0) e: for (let ke = 0; ke < st.length; ke++) {
      const Ie = st[ke];
      if (!(Ie.imp !== je || Ie.k.length !== he - $)) {
        for (let be = 0; be < Ie.k.length; be++) if (Ie.k.charCodeAt(be) !== J.charCodeAt($ + be)) continue e;
        return Ie.id;
      }
    }
    else U.set(Ue, st = []);
    const et = J.slice($, he), xe = Te(et);
    return st.push({
      k: et,
      imp: je,
      id: xe
    }), xe;
  };
  let on = /* @__PURE__ */ new Map(), sn = /* @__PURE__ */ new Map(), na = 2;
  const Ra = 4096, Ki = (U, J) => {
    const $ = [];
    let he = 0, je = 0, Te = 0;
    for (let xe = 0; xe < U.length; xe++) {
      const ke = U.charCodeAt(xe);
      he === 0 && je === 0 && ke === 58 ? ($.push(U.slice(Te, xe)), Te = xe + 1) : ke === 91 ? he++ : ke === 93 ? he-- : ke === 40 ? je++ : ke === 41 && je--;
    }
    $.push(U.slice(Te));
    let Ue = $[0];
    if ($.length > 1) {
      const xe = [];
      let ke = [];
      for (const Ie of $) Ie.charCodeAt(0) === 91 || Fe.has(Ie) ? (ke.length && (xe.push(...ke.sort()), ke = []), xe.push(Ie)) : ke.push(Ie);
      ke.length && xe.push(...ke.sort()), Ue = xe.join(":");
    }
    const st = J ? Ue + " !" : Ue;
    let et = sn.get(st);
    return et === void 0 && sn.set(st, et = na++), et;
  };
  let ii = /* @__PURE__ */ new Map(), li = u;
  const qr = u + 4096, It = () => li++, Rl = 2097152, ma = 8192, Dl = new Int32Array(ma), yn = new Array(ma).fill(null), ns = new Int32Array(ma), Lr = new Int32Array(ma), as = new Uint8Array(ma);
  let is = 0;
  const ri = (U, J, $, he, je, Te, Ue, st) => {
    let et = U;
    if (yn[U] !== null)
      if (yn[U | 1] === null) et = U | 1;
      else if ((is++ & 3) === 0) et = U | is >> 2 & 1;
      else return;
    yn[et] = J.slice($, he), Dl[et] = je, ns[et] = Te, Lr[et] = Ue, as[et] = st;
  }, un = () => yn.fill(null);
  let Rt = 256, Xt = [
    new Int32Array(Rt),
    new Int32Array(Rt),
    new Int32Array(Rt),
    new Int32Array(Rt)
  ], [oi, si, ui, Da] = Xt, ga = new Uint8Array(Rt), aa = new Uint8Array(Rt);
  const Ua = () => {
    Rt *= 2, Xt = Xt.map((J) => {
      const $ = new Int32Array(Rt);
      return $.set(J), $;
    }), [oi, si, ui, Da] = Xt;
    const U = new Uint8Array(Rt);
    U.set(ga), ga = U, aa = new Uint8Array(Rt);
  };
  let ia = 64, la = new Int32Array(ia), ci = new Int32Array(ia);
  const Yr = new Int32Array(u);
  let ra = 2048, Ul = 21, Ha = new Float64Array(ra), Hl = new Int32Array(ra), oa = 0;
  const Bl = (U, J) => {
    if (U === 0 && J < u)
      return Yr[J] === oa ? 1 : (Yr[J] = oa, 0);
    const $ = U * 2097152 + J + 1;
    let he = Math.imul($, 2654435761) >>> Ul;
    for (; Hl[he] === oa; ) {
      if (Ha[he] === $) return 1;
      he = he + 1 & ra - 1;
    }
    return Ha[he] = $, Hl[he] = oa, 0;
  }, Ji = (U, J, $, he, je) => {
    if ($ - J >= 2 && U.charCodeAt(J) === 91 && U.charCodeAt($ - 1) === 93) {
      let Te = -1;
      for (let Ue = J + 1; Ue < $ - 1; Ue++) if (U.charCodeAt(Ue) === 58) {
        Te = Ue;
        break;
      }
      return Te === -1 || Te === J + 1 ? Ca : Cn(ii, U, J + 1, Te, 0, It);
    }
    if (he >= 0 && g[he] >= 0) return g[he];
    for (let Te = je - 1; Te >= 0; Te--) {
      const Ue = ci[Te];
      if (Ue > $) continue;
      const st = la[Te], et = $ - Ue;
      if (te[st] === 1 && et > 0 && et <= oe) {
        const Et = U.charCodeAt(Ue);
        if (_e === !1 || Et !== 91 && Et !== 40) {
          const jn = zt(st, U, Ue, $);
          if (jn >= 0) return jn;
        }
      }
      const xe = b[st];
      if (xe < 0) continue;
      const ke = w[xe], Ie = x[ke], be = x[ke + 1];
      if (Ie === be) continue;
      ve(U, Ue, $);
      const Yt = pe[xe] - Ie;
      for (let Et = Ie; Et < be; Et++) if (St(m[Et], U, Ue, $)) return C[Yt + Et];
    }
    return Ca;
  }, fi = (U) => {
    const J = U.length;
    let $ = 0, he = 0, je = !1;
    (na > Ra || on.size > Ra) && (on = /* @__PURE__ */ new Map(), sn = /* @__PURE__ */ new Map(), na = 2, un()), li > qr && (ii = /* @__PURE__ */ new Map(), li = u, un());
    let Te = 0;
    for (; Te < J; ) {
      let xe = U.charCodeAt(Te);
      if (xe === 32 || xe >= 9 && xe <= 13 || xe >= 160 && Oe(xe)) {
        xe !== 32 && (je = !0), Te++;
        continue;
      }
      const ke = Te;
      let Ie = 0;
      for (; Te < J; ) {
        if (xe = U.charCodeAt(Te), xe <= 32) {
          if (xe === 32) break;
          if (xe >= 9 && xe <= 13) {
            je = !0;
            break;
          }
        } else if (xe >= 160 && Oe(xe)) {
          je = !0;
          break;
        }
        Ie = Math.imul(Ie ^ xe, 16777619), Te++;
      }
      const be = Te, Yt = be - ke;
      $ === Rt && Ua();
      const Et = $++;
      oi[Et] = ke, si[Et] = be, he += Yt, Ie ^= Math.imul(Yt, 2654435761);
      const jn = Ie ^ Ie >>> 15 | 0, Dt = jn & 8190;
      {
        let Je = -1;
        if (Dl[Dt] === jn && yn[Dt] !== null && yn[Dt].length === Yt ? Je = Dt : Dl[Dt | 1] === jn && yn[Dt | 1] !== null && yn[Dt | 1].length === Yt && (Je = Dt | 1), Je >= 0) {
          const Qt = yn[Je];
          let Xn = !0;
          for (let kn = 0; kn < Yt; kn++) if (Qt.charCodeAt(kn) !== U.charCodeAt(ke + kn)) {
            Xn = !1;
            break;
          }
          if (Xn) {
            ui[Et] = ns[Je], Da[Et] = Lr[Je], ga[Et] = as[Je];
            continue;
          }
        }
      }
      let Ut = ke;
      if (ie !== 0) {
        if (be - ke <= ie || !U.startsWith(Y, ke)) {
          ui[Et] = Ca, ri(Dt, U, ke, be, jn, Ca, 0, 0);
          continue;
        }
        Ut = ke + ie;
      }
      let Gl = 0, Gr = 0, Ba = -1, Xl = -1;
      for (let Je = Ut; Je < be; Je++) {
        const Qt = U.charCodeAt(Je);
        if (Gl === 0 && Gr === 0) {
          if (Qt === 58) {
            Ba = Je;
            continue;
          }
          if (Qt === 47) {
            Xl = Je;
            continue;
          }
        }
        Qt === 91 ? Gl++ : Qt === 93 ? Gl-- : Qt === 40 ? Gr++ : Qt === 41 && Gr--;
      }
      const ls = Ba >= Ut ? Ba + 1 : Ut;
      let gt = ls, cn = be, pi = !1, Ql = 0;
      cn > gt && U.charCodeAt(cn - 1) === 33 ? (pi = !0, cn--) : cn > gt && U.charCodeAt(gt) === 33 && (pi = !0, gt++, Ql = 1);
      let bn = -1;
      Xl > ls && (bn = Xl + Ql, bn >= cn && (bn = -1));
      let Zl = gt;
      cn - gt > 1 && U.charCodeAt(gt) === 45 && (Zl = gt + 1);
      let An = 0, dn = 0, hi = 0, Xr = -1, On = 0;
      (b[0] >= 0 || te[0] === 1) && (la[0] = 0, ci[0] = Zl, On = 1);
      let Wi = _l, Qr = 0;
      for (let Je = Zl; Je < cn; Je++)
        if (Je === bn && (Wi = dn < hi ? _l : An, Qr = On), An !== _l) {
          const Qt = U.charCodeAt(Je);
          let Xn = -1;
          if (dn < hi)
            y.charCodeAt(dn) === Qt ? (dn++, dn === hi && (Xn = An = Xr)) : An = _l;
          else {
            const kn = d[An], tl = d[An + 1];
            let qa = _l;
            for (let Pt = kn; Pt < tl; Pt++) {
              const nl = p[Pt];
              if (y.charCodeAt(nl) === Qt) {
                p[Pt + 1] - nl === 1 ? Xn = qa = v[Pt] : (dn = nl + 1, hi = p[Pt + 1], Xr = v[Pt], qa = An);
                break;
              }
            }
            An = qa;
          }
          if (Xn >= 0 && (b[Xn] >= 0 || te[Xn] === 1) && Je + 1 < cn && U.charCodeAt(Je + 1) === 45) {
            if (On === ia) {
              ia *= 2;
              const kn = new Int32Array(ia);
              kn.set(la), la = kn;
              const tl = new Int32Array(ia);
              tl.set(ci), ci = tl;
            }
            la[On] = Xn, ci[On] = Je + 2, On++;
          }
        }
      bn === cn && (Wi = dn < hi ? _l : An, Qr = On);
      const Zr = dn < hi ? _l : An;
      let Wt, pn = !1;
      if (bn >= 0)
        if (pn = !0, Wt = Ji(U, gt, bn, Wi, Qr), Wt !== Ca && Wt < u && Ne[Wt]) {
          const Je = Ji(U, gt, cn, Zr, On);
          Je !== Ca && Je !== Wt && (Wt = Je, pn = !1);
        } else Wt === Ca && (Wt = Ji(U, gt, cn, Zr, On), pn = !1);
      else Wt = Ji(U, gt, cn, Zr, On);
      let Pi = 0, el = 0;
      Wt === Ca ? ui[Et] = Ca : (el = pn ? 1 : 0, Pi = Ut >= Ba ? pi ? 1 : 0 : Cn(on, U, Ut, Ba, pi ? 1 : 0, (Je) => Ki(Je, pi)), ui[Et] = Wt, ga[Et] = el, Da[Et] = Pi), ri(Dt, U, ke, be, jn, Wt, Pi, el);
    }
    if ($ === 0) return "";
    if ($ === 1) return oi[0] === 0 && si[0] === J ? U : U.slice(oi[0], si[0]);
    if ($ * Ee > ra) {
      for (; $ * Ee > ra; )
        ra <<= 1, Ul--;
      Ha = new Float64Array(ra), Hl = new Int32Array(ra);
    }
    if (na >= Rl || li >= Rl) throw new Error("cn: too many distinct classes in one merge");
    oa = oa + 1 | 0, oa === 0 && (Yr.fill(0), Hl.fill(0), oa = 1);
    let Ue = !1;
    for (let xe = $ - 1; xe >= 0; xe--) {
      const ke = ui[xe];
      if (ke === Ca) {
        aa[xe] = 1;
        continue;
      }
      const Ie = Da[xe];
      if (Bl(Ie, ke) === 1) {
        aa[xe] = 0, Ue = !0;
        continue;
      }
      if (aa[xe] = 1, ke < u) {
        const be = ee[ke];
        if (be >= 0) for (let Yt = O[be]; Yt < O[be + 1]; Yt++) Bl(Ie, L[Yt]);
        if (ga[xe] & 1)
          for (let Yt = 0; Yt < Q.length; Yt++) Q[Yt] === ke && Bl(Ie, Z[Yt]);
      }
    }
    if (!Ue && !je && J === he + $ - 1) return U;
    let st = "", et = 0;
    for (; et < $; ) {
      if (!aa[et]) {
        et++;
        continue;
      }
      const xe = oi[et];
      let ke = si[et], Ie = et + 1;
      for (; Ie < $ && aa[Ie] && oi[Ie] === ke + 1 && U.charCodeAt(ke) === 32; )
        ke = si[Ie], Ie++;
      st.length > 0 && (st += " "), st += U.slice(xe, ke), et = Ie;
    }
    return st;
  }, Vn = 16384, Gn = new Int32Array(Vn * 2);
  let $i = 0, Ot = 1, _t = /* @__PURE__ */ Object.create(null), Ft = /* @__PURE__ */ Object.create(null), Nn = /* @__PURE__ */ new Map(), Vr = /* @__PURE__ */ new Map(), ql = 0, Ll = 0;
  const di = () => {
    $i ^= Vn, Ot = Ot + 1 | 0, Ll = 0;
  }, Ii = (U) => {
    let J = _t[U];
    if (J !== void 0) return J;
    const $ = Ru(U, 0, U.length), he = ($ & 16383) + $i, je = Gn[he] === ($ ^ Ot) || Gn[he ^ Vn] === ($ ^ Ot - 1);
    return je && (J = Ft[U], J !== void 0) ? (_t[U] = J, J) : (J = fi(U), je ? (_t[U] = J, ++ql > Mt && (ql = 0, Ft = _t, _t = /* @__PURE__ */ Object.create(null), di())) : (Gn[he] = $ ^ Ot, ++Ll > Vn && di()), J);
  }, Yl = (U) => {
    let J = Nn.get(U);
    if (J !== void 0) return J;
    const $ = Ru(U, 0, U.length), he = ($ & 16383) + $i, je = Gn[he] === ($ ^ Ot) || Gn[he ^ Vn] === ($ ^ Ot - 1);
    return je && (J = Vr.get(U), J !== void 0) ? (Nn.set(U, J), J) : (J = fi(U), je ? (Nn.set(U, J), ++ql > Mt && (ql = 0, Vr = Nn, Nn = /* @__PURE__ */ new Map(), di())) : (Gn[he] = $ ^ Ot, ++Ll > Vn && di()), J);
  }, Vl = (U) => {
    const J = Ru(U, 0, U.length), $ = (J & 16383) + $i;
    return Gn[$] === (J ^ Ot) || Gn[$ ^ Vn] === (J ^ Ot - 1) ? !0 : (Gn[$] = J ^ Ot, ++Ll > Vn && di(), !1);
  }, sa = Mt === 0 ? fi : w4 ? (U) => {
    const J = Nn.get(U);
    return J !== void 0 ? J : Yl(U);
  } : Ii;
  return {
    merge: function() {
      return arguments.length === 1 && typeof arguments[0] == "string" ? sa(arguments[0]) : sa(E4.apply(null, arguments));
    },
    mergeString: sa,
    seenBefore: Mt === 0 ? () => !1 : Vl,
    mergeUncached: fi
  };
}, Lu = (i, r) => {
  if (!i) return "";
  if (typeof i == "string") return i;
  let s = "";
  if (typeof i.length == "number" && (!r || Array.isArray(i))) {
    const u = i;
    for (let d = 0; d < u.length; d++) {
      const p = u[d];
      if (!p) continue;
      const y = typeof p == "string" ? p : Lu(p, r);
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
}, _4 = (i, r) => {
  let s = "";
  for (let u = 0; u < i.length; u++) {
    const d = i[u];
    if (!d) continue;
    const p = typeof d == "string" ? d : Lu(d, r);
    p && (s && (s += " "), s += p);
  }
  return s;
}, E4 = function() {
  return _4(arguments, !1);
}, T4 = 256, Ig = 16, z4 = 1024, Rd = 4096, C4 = (i, r) => {
  const s = r === void 0 ? () => !0 : r.seenBefore, u = r === void 0 ? i : r.mergeUncached;
  let d = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), y = 0, v = null, g = null, b = [], x = [], m = 0;
  const w = (E, B, I) => {
    g === null && (g = new Array(Rd).fill(""), b = new Array(Rd).fill(""), x = new Array(Rd).fill(""));
    const O = Ru(E, 0, E.length) & 4094;
    if (g[O] === E && b[O] === B) return x[O];
    if (g[O | 1] === E && b[O | 1] === B) return x[O | 1];
    const L = i(I ? B + " " + E : E), Q = g[O] === "" ? O : O | (g[O | 1] === "" ? 1 : m++ & 1);
    return g[Q] = E, b[Q] = B, x[Q] = L, L;
  }, C = (E, B, I, O) => {
    let L = 0;
    if (B) {
      if (B !== E.a0) return !1;
      L = 1;
    }
    if (I) {
      if (I !== (L === 0 ? E.a0 : E.a1)) return !1;
      L++;
    }
    if (O) {
      if (O !== (L === 0 ? E.a0 : L === 1 ? E.a1 : E.a2)) return !1;
      L++;
    }
    return L === E.t;
  }, k = (E, B) => {
    const I = E.a;
    let O = 0;
    for (let L = 0; L < B.length; L++) {
      const Q = B[L];
      if (Q) {
        if (Q !== I[O]) return !1;
        O++;
      }
    }
    return O === E.t;
  }, q = (E, B) => {
    const I = E.length, O = v === null ? null : v.n;
    if (!B) {
      if (O !== null && k(O, E))
        return v = O, O.r;
      if (v !== null && v !== O && k(v, E)) return v.r;
    }
    let L = "", Q = -1, Z = 0, K = !1;
    for (let ee = 0; ee < I; ee++) {
      let se = E[ee];
      if (se) {
        if (typeof se != "string") {
          if (se = E[ee] = Lu(se, !0), !se) continue;
          K = !0;
        }
        Q < 0 && (L = se, Q = ee), Z++;
      }
    }
    if (Z === 0) return "";
    if (Z === 1) return i(L);
    if (K) {
      if (O !== null && k(O, E))
        return v = O, O.r;
      if (v !== null && v !== O && k(v, E)) return v.r;
    }
    let P = d.get(L);
    P === void 0 && (P = p.get(L), P !== void 0 && d.set(L, P));
    let F = null;
    if (P !== void 0) {
      if (P.skip > 0) {
        P.skip--, v = null;
        let se = L;
        for (let Ee = Q + 1; Ee < I; Ee++) {
          const pe = E[Ee];
          pe && (se += " " + pe);
        }
        return w(se, "", !1);
      }
      const ee = P.e;
      e: for (let se = 0; se < ee.length; se++) {
        const Ee = ee[se];
        if (Ee.t !== Z) continue;
        const pe = Ee.a;
        let Ne = 1;
        for (let X = Q + 1; X < I; X++) {
          const te = E[X];
          if (te && te !== pe[Ne++]) continue e;
        }
        F = Ee;
        break;
      }
      F !== null && (P.miss = 0);
    }
    if (F === null) {
      let ee = L;
      const se = [L];
      for (let pe = Q + 1; pe < I; pe++) {
        const Ne = E[pe];
        Ne && (ee += " " + Ne, se.push(Ne));
      }
      if (!s(ee)) return u(ee);
      F = {
        r: i(ee),
        t: se.length,
        a0: se[0],
        a1: se[1],
        a2: se[2] ?? "",
        a: se,
        n: null
      }, P === void 0 ? d.set(L, P = {
        e: [],
        miss: 0,
        skip: 0,
        at: 0
      }) : ++P.miss > Ig && (P.miss = Ig, P.skip = z4, P.e.length = 0, P.at = 0);
      const Ee = P.e;
      Ee.length < T4 ? Ee.push(F) : (Ee[P.at] = F, P.at = P.at + 1 & 255), ++y > 1e3 && (y = 0, p = d, d = /* @__PURE__ */ new Map());
    }
    return v !== null && v !== F && (v.n = F), v = F, F.r;
  }, D = (E) => Array.isArray(E) ? q(E.slice(), !1) : i(Lu(E, !0));
  return function(E, B, I) {
    const O = arguments.length;
    if ((O | 1) === 3) {
      const Z = v;
      if (Z !== null) {
        const K = Z.n;
        if (K !== null && C(K, E, B, I))
          return v = K, K.r;
        if (Z !== K && C(Z, E, B, I)) return Z.r;
      }
      if (O === 2 && typeof B == "string" && B !== "") {
        const K = d.get(E);
        if (K !== void 0 && K.skip > 0)
          return K.skip--, v = null, w(B, E, !0);
      }
      return q([
        E,
        B,
        I
      ], !0);
    }
    if (O === 1) return typeof E == "string" ? i(E) : D(E);
    const L = v;
    if (L !== null) {
      const Z = L.n;
      if (Z !== null) {
        const K = Z.a;
        let P = 0, F = !0;
        for (let ee = 0; ee < O; ee++) {
          const se = arguments[ee];
          if (se) {
            if (se !== K[P]) {
              F = !1;
              break;
            }
            P++;
          }
        }
        if (F && P === Z.t)
          return v = Z, Z.r;
      }
      if (L !== Z) {
        const K = L.a;
        let P = 0, F = !0;
        for (let ee = 0; ee < O; ee++) {
          const se = arguments[ee];
          if (se) {
            if (se !== K[P]) {
              F = !1;
              break;
            }
            P++;
          }
        }
        if (F && P === L.t) return L.r;
      }
    }
    const Q = [];
    for (let Z = 0; Z < O; Z++) Q.push(arguments[Z]);
    return q(Q, !0);
  };
}, Fg = /* @__PURE__ */ S4(x4), $t = /* @__PURE__ */ C4(Fg.mergeString, Fg), N4 = Vv(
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
function Ye({
  className: i,
  variant: r = "default",
  size: s = "default",
  ...u
}) {
  return /* @__PURE__ */ c.jsx(
    Fw,
    {
      "data-slot": "button",
      className: $t(N4({ variant: r, size: s, className: i })),
      ...u
    }
  );
}
function E0({ className: i, children: r, ...s }) {
  return /* @__PURE__ */ c.jsxs("span", { className: "kit-select", children: [
    /* @__PURE__ */ c.jsx("select", { ...s, className: $t("min-w-0", i), children: r }),
    /* @__PURE__ */ c.jsx(Vx, { "aria-hidden": !0, className: "size-4" })
  ] });
}
const Kv = /* @__PURE__ */ T.createContext(void 0);
function Zi(i) {
  const r = T.useContext(Kv);
  if (!i && r === void 0)
    throw new Error($u(27));
  return r;
}
const Jv = "data-starting-style", j4 = "data-ending-style", A4 = {
  [Jv]: ""
}, O4 = {
  [j4]: ""
}, $v = {
  transitionStatus(i) {
    return i === "starting" ? A4 : i === "ending" ? O4 : null;
  }
}, k4 = "data-open", M4 = "data-closed", R4 = "data-anchor-hidden", D4 = "data-popup-open", U4 = {
  [D4]: ""
}, H4 = {
  [k4]: ""
}, B4 = {
  [M4]: ""
}, q4 = {
  [R4]: ""
}, L4 = {
  open(i) {
    return i ? U4 : null;
  }
}, Iv = {
  open(i) {
    return i ? H4 : B4;
  },
  anchorHidden(i) {
    return i ? q4 : null;
  }
}, Y4 = {
  ...Iv,
  ...$v
}, V4 = /* @__PURE__ */ T.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    forceRender: y = !1,
    ...v
  } = r, g = Zi(), b = g.useState("open"), x = g.useState("nested"), m = g.useState("mounted"), w = g.useState("transitionStatus");
  return Qi("div", r, {
    state: {
      open: b,
      transitionStatus: w
    },
    ref: [g.context.backdropRef, s],
    stateAttributesMapping: Y4,
    props: [{
      role: "presentation",
      hidden: !m,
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
const G4 = "none", Fv = "trigger-press", X4 = "trigger-hover", Wv = "outside-press", Q4 = "close-press", t0 = "focus-out", Z4 = "escape-key", K4 = "imperative-action", J4 = /* @__PURE__ */ T.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    disabled: y = !1,
    nativeButton: v = !0,
    ...g
  } = r, b = Zi(), x = b.useState("open"), {
    getButtonProps: m,
    buttonRef: w
  } = S0({
    disabled: y,
    native: v
  }), C = {
    disabled: y
  };
  function k(q) {
    x && b.setOpen(!1, ti(Q4, q.nativeEvent));
  }
  return Qi("button", r, {
    state: C,
    ref: [s, w],
    props: [{
      onClick: k
    }, g, m]
  });
});
function Pv() {
  const [, i] = T.useState({});
  return T.useCallback(() => {
    i({});
  }, []);
}
let Wg = 0;
function $4(i, r = "mui") {
  const s = T.useRef(void 0), u = Pv(), d = i ?? s.current;
  return T.useEffect(() => {
    s.current == null && (Wg += 1, s.current = `${r}-${Wg}`, i == null && u());
  }, [i, r, u]), d;
}
const Pg = x0.useId;
function T0(i, r) {
  if (Pg !== void 0) {
    const s = Pg();
    return i ?? (r ? `${r}-${s}` : s);
  }
  return $4(i, r);
}
function z0(i) {
  return T0(i, "base-ui");
}
const I4 = /* @__PURE__ */ T.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    id: y,
    ...v
  } = r, g = Zi(), b = z0(y);
  return g.useSyncedValueWithCleanup("descriptionElementId", b), Qi("p", r, {
    ref: s,
    props: [{
      id: b
    }, v]
  });
});
function ey(i) {
  T.useEffect(i, Yw);
}
const Bo = 0;
class Ur {
  constructor() {
    We(this, "currentId", Bo);
    We(this, "clear", () => {
      this.currentId !== Bo && (clearTimeout(this.currentId), this.currentId = Bo);
    });
    We(this, "disposeEffect", () => this.clear);
  }
  static create() {
    return new Ur();
  }
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  start(r, s) {
    this.clear(), this.currentId = setTimeout(() => {
      this.currentId = Bo, s();
    }, r);
  }
  isStarted() {
    return this.currentId !== Bo;
  }
}
function Mr() {
  const i = ai(Ur.create).current;
  return ey(i.disposeEffect), i;
}
function F4() {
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
  userAgent: W4,
  platform: P4,
  maxTouchPoints: e3
} = F4(), Wu = W4.toLowerCase(), $o = P4.toLowerCase(), Pu = /^i(os$|p)/.test($o) || $o === "macintel" && e3 > 1, e2 = "android", n0 = $o === e2 || Wu.includes(e2), t3 = !Pu && $o.startsWith("mac");
$o.startsWith("win");
const n3 = t3 || Pu, Br = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none");
!Br && Wu.includes("firefox");
!Br && Wu.includes("chrom");
const a3 = n3, i3 = /jsdom|happydom/.test(Wu);
function l3(i) {
  i.preventDefault(), i.stopPropagation();
}
function r3(i) {
  return "nativeEvent" in i;
}
function Yu(i) {
  return i.pointerType === "" && i.isTrusted ? !0 : n0 && i.pointerType ? i.type === "click" && i.buttons === 1 : i.detail === 0 && !i.pointerType;
}
function ty(i) {
  return i3 ? !1 : !n0 && i.width === 0 && i.height === 0 || // Chrome synthesizes a screen reader press (TalkBack, VoiceOver, NVDA) as a 1x1 mouse
  // `pointerdown` with no pressure. TalkBack can report a pressed button, while desktop
  // mouse presses can report no pressure, so only require no pressed button off Android.
  i.type === "pointerdown" && i.width === 1 && i.height === 1 && i.pressure === 0 && i.detail === 0 && i.pointerType === "mouse" && (n0 || i.buttons === 0) || // iOS VoiceOver returns 0.333• for width/height.
  i.width < 1 && i.height < 1 && i.pressure === 0 && i.detail === 0 && i.pointerType === "touch";
}
function Dd(i, r) {
  return ["mouse", "pen"].includes(i);
}
function o3(i) {
  const r = i.type;
  return r === "click" || r === "mousedown" || r === "keydown" || r === "keyup";
}
function Wa(i) {
  let r = i.activeElement;
  for (; r?.shadowRoot?.activeElement != null; )
    r = r.shadowRoot.activeElement;
  return r;
}
function ct(i, r) {
  if (!i || !r)
    return !1;
  const s = r.getRootNode?.();
  if (i.contains(r))
    return !0;
  if (s && Nl(s)) {
    let u = r;
    for (; u; ) {
      if (i === u)
        return !0;
      u = u.parentNode || u.host;
    }
  }
  return !1;
}
function s3(i, r) {
  let s = i;
  for (; s; ) {
    if (Or(s) && s.matches(r))
      return s;
    s = s.assignedSlot ?? s.parentNode ?? (Nl(s) ? s.host : null);
  }
  return null;
}
function ni(i) {
  return "composedPath" in i ? i.composedPath()[0] ?? i.target : i.target;
}
const a0 = "data-base-ui-focusable", u3 = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function Ud(i, r) {
  if (r == null)
    return !1;
  if ("composedPath" in i)
    return i.composedPath().includes(r);
  const s = i;
  return s.target != null && r.contains(s.target);
}
function c3(i) {
  return i.matches("html,body");
}
function C0(i) {
  return Tn(i) && i.matches(u3);
}
function t2(i) {
  return i ? i.getAttribute("role") === "combobox" && C0(i) : !1;
}
function n2(i) {
  return i ? i.hasAttribute(a0) ? i : i.querySelector(`[${a0}]`) || i : null;
}
function mt(i, r, s, u) {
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
function qo(i) {
  const r = ai(f3, i).current;
  return r.next = i, nt(r.effect), r;
}
function f3(i) {
  const r = {
    current: i,
    next: i,
    effect: () => {
      r.current = r.next;
    }
  };
  return r;
}
const zu = null;
class d3 {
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
let Cu = new d3();
class Na {
  constructor() {
    We(this, "currentId", zu);
    We(this, "cancel", () => {
      this.currentId !== zu && (Cu.cancel(this.currentId), this.currentId = zu);
    });
    We(this, "disposeEffect", () => this.cancel);
  }
  static create() {
    return new Na();
  }
  static request(r) {
    return Cu.request(r);
  }
  static cancel(r) {
    return Cu.cancel(r);
  }
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  request(r) {
    this.cancel(), this.currentId = Cu.request(() => {
      this.currentId = zu, r();
    });
  }
}
function N0() {
  const i = ai(Na.create).current;
  return ey(i.disposeEffect), i;
}
const p3 = {
  clipPath: "inset(50%)",
  overflow: "hidden",
  whiteSpace: "nowrap",
  border: 0,
  padding: 0,
  width: 1,
  height: 1,
  margin: -1
}, h3 = {
  ...p3,
  position: "fixed",
  margin: 0,
  top: 0,
  left: 0
}, Vu = /* @__PURE__ */ T.forwardRef(function(r, s) {
  const [u, d] = T.useState();
  nt(() => {
    a3 && Br && d("button");
  }, []);
  const p = {
    tabIndex: 0,
    // Role is only for VoiceOver
    role: u
  };
  return /* @__PURE__ */ c.jsx("span", {
    ...r,
    ref: s,
    style: h3,
    "aria-hidden": u ? void 0 : !0,
    ...p,
    "data-base-ui-focus-guard": ""
  });
});
function m3(i) {
  return i.visibility === "hidden" || i.visibility === "collapse";
}
function ny(i, r = i ? Ju(i) : null) {
  return !i || !i.isConnected || !r || m3(r) ? !1 : typeof i.checkVisibility == "function" ? i.checkVisibility() : r.display !== "none" && r.display !== "contents";
}
const g3 = 'a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]';
function v3(i) {
  const r = i.assignedSlot;
  if (r)
    return r;
  if (i.parentElement)
    return i.parentElement;
  const s = i.getRootNode();
  return Nl(s) ? s.host : null;
}
function i0(i) {
  for (const r of Array.from(i.children))
    if (Yn(r) === "summary")
      return r;
  return null;
}
function y3(i, r) {
  const s = i0(r);
  return !!s && (i === s || ct(s, i));
}
function ay(i) {
  const r = i ? Yn(i) : "";
  return i != null && i.matches(g3) && (r !== "summary" || i.parentElement != null && Yn(i.parentElement) === "details" && i0(i.parentElement) === i) && (r !== "details" || i0(i) == null) && (r !== "input" || i.type !== "hidden");
}
function iy(i) {
  if (!ay(i) || !i.isConnected || i.matches(":disabled"))
    return !1;
  for (let r = i; r; r = v3(r)) {
    const s = r !== i, u = Yn(r) === "slot";
    if (r.hasAttribute("inert") || s && Yn(r) === "details" && !r.open && !y3(i, r) || r.hasAttribute("hidden") || !u && !b3(r, s))
      return !1;
  }
  return !0;
}
function b3(i, r) {
  const s = Ju(i);
  return r ? s.display !== "none" : ny(i, s);
}
function ly(i) {
  const r = i.tabIndex;
  if (r < 0) {
    const s = Yn(i);
    if (s === "details" || s === "audio" || s === "video" || Tn(i) && i.isContentEditable)
      return 0;
  }
  return r;
}
function Hd(i) {
  if (Yn(i) !== "input")
    return null;
  const r = i;
  return r.type === "radio" && r.name !== "" ? r : null;
}
function x3(i, r) {
  const s = Hd(i);
  if (!s)
    return !0;
  const u = r.find((d) => {
    const p = Hd(d);
    return p?.name === s.name && p.form === s.form && p.checked;
  });
  return u ? u === s : r.find((d) => {
    const p = Hd(d);
    return p?.name === s.name && p.form === s.form;
  }) === s;
}
function ry(i) {
  if (Tn(i) && Yn(i) === "slot") {
    const r = i.assignedElements({
      flatten: !0
    });
    if (r.length > 0)
      return r;
  }
  return Tn(i) && i.shadowRoot ? Array.from(i.shadowRoot.children) : Array.from(i.children);
}
function oy(i, r) {
  ry(i).forEach((s) => {
    ay(s) && r.push(s), oy(s, r);
  });
}
function sy(i, r, s) {
  ry(i).forEach((u) => {
    Tn(u) && u.matches(r) && s.push(u), sy(u, r, s);
  });
}
function j0(i) {
  return iy(i) && ly(i) >= 0;
}
function uy(i) {
  const r = [];
  return oy(i, r), r.filter(iy);
}
function ec(i) {
  const r = uy(i);
  return r.filter((s) => ly(s) >= 0 && x3(s, r));
}
function cy(i, r) {
  const s = ec(i), u = s.length;
  if (u === 0)
    return;
  const d = Wa(Gt(i)), p = s.indexOf(d), y = p === -1 ? r === 1 ? 0 : u - 1 : p + r;
  return s[y];
}
function fy(i) {
  return cy(Gt(i).body, 1) || i;
}
function dy(i) {
  return cy(Gt(i).body, -1) || i;
}
function Xo(i, r) {
  const s = r || i.currentTarget, u = i.relatedTarget;
  return !u || !ct(s, u);
}
function w3(i) {
  ec(i).forEach((s) => {
    s.dataset.tabindex = s.getAttribute("tabindex") || "", s.setAttribute("tabindex", "-1");
  });
}
function a2(i) {
  const r = [];
  sy(i, "[data-tabindex]", r), r.forEach((s) => {
    const u = s.dataset.tabindex;
    delete s.dataset.tabindex, u ? s.setAttribute("tabindex", u) : s.removeAttribute("tabindex");
  });
}
function Io(i, r, s = !0) {
  return i.filter((d) => d.parentId === r).flatMap((d) => [...!s || d.context?.open ? [d] : [], ...Io(i, d.id, s)]);
}
function i2(i, r) {
  let s = [], u = i.find((d) => d.id === r)?.parentId;
  for (; u; ) {
    const d = i.find((p) => p.id === u);
    u = d?.parentId, d && (s = s.concat(d));
  }
  return s;
}
function Qo(i) {
  return `data-base-ui-${i}`;
}
let Nu = 0;
function Bd(i, r = {}) {
  const {
    preventScroll: s = !1,
    sync: u = !1,
    shouldFocus: d
  } = r;
  cancelAnimationFrame(Nu);
  function p() {
    d && !d() || i?.focus({
      preventScroll: s
    });
  }
  if (u)
    return p(), Iu;
  const y = requestAnimationFrame(p);
  return Nu = y, () => {
    Nu === y && (cancelAnimationFrame(y), Nu = 0);
  };
}
const l2 = "data-base-ui-inert";
let Lo = /* @__PURE__ */ new WeakMap(), ju = /* @__PURE__ */ new WeakSet(), Yo = /* @__PURE__ */ new WeakMap(), qd = 0;
function py(i) {
  return i ? Nl(i) ? i.host : py(i.parentNode) : null;
}
const r2 = (i, r) => r.map((s) => {
  if (i.contains(s))
    return s;
  const u = py(s);
  return i.contains(u) ? u : null;
}).filter((s) => s != null), o2 = (i) => {
  const r = /* @__PURE__ */ new Set();
  return i.forEach((s) => {
    let u = s;
    for (; u && !r.has(u); )
      r.add(u), u = u.parentNode;
  }), r;
}, s2 = (i, r, s) => {
  const u = [], d = (p) => {
    !p || s.has(p) || Array.from(p.children).forEach((y) => {
      Yn(y) !== "script" && (r.has(y) ? d(y) : u.push(y));
    });
  };
  return d(i), u;
};
function S3(i, r, s, {
  mark: u = !0
}) {
  const d = r2(r, i), p = u ? s2(r, o2(d), new Set(d)) : [], y = [], v = [];
  if (s) {
    const g = r2(r, Array.from(r.querySelectorAll("[aria-live]"))), b = d.concat(g);
    s2(r, o2(b), new Set(b)).forEach((m) => {
      const w = m.getAttribute("aria-hidden"), C = w !== null && w !== "false", k = (Lo.get(m) || 0) + 1;
      Lo.set(m, k), y.push(m), k === 1 && C && ju.add(m), C || m.setAttribute("aria-hidden", "true");
    });
  }
  return u && p.forEach((g) => {
    const b = (Yo.get(g) || 0) + 1;
    Yo.set(g, b), v.push(g), b === 1 && g.setAttribute(l2, "");
  }), qd += 1, () => {
    y.forEach((g) => {
      const b = (Lo.get(g) || 0) - 1;
      Lo.set(g, b), b || (ju.has(g) || g.removeAttribute("aria-hidden"), ju.delete(g));
    }), u && v.forEach((g) => {
      const b = (Yo.get(g) || 0) - 1;
      Yo.set(g, b), b || g.removeAttribute(l2);
    }), qd -= 1, qd || (Lo = /* @__PURE__ */ new WeakMap(), ju = /* @__PURE__ */ new WeakSet(), Yo = /* @__PURE__ */ new WeakMap());
  };
}
function u2(i, r = {}) {
  const {
    ariaHidden: s = !1,
    mark: u = !0
  } = r, d = Gt(i[0]).body;
  return S3(i, d, s, {
    mark: u
  });
}
var Wo = N2();
const hy = "data-base-ui-click-trigger", _3 = {
  clipPath: "inset(50%)",
  position: "fixed",
  top: 0,
  left: 0
}, my = /* @__PURE__ */ T.createContext(null), gy = () => T.useContext(my), E3 = Qo("portal");
function T3(i = {}) {
  const {
    ref: r,
    container: s,
    componentProps: u = zn,
    elementProps: d
  } = i, p = T0(), v = gy()?.portalNode, [g, b] = T.useState(null), [x, m] = T.useState(null), w = bt((D) => {
    D !== null && m(D);
  }), C = T.useRef(null);
  nt(() => {
    if (s === null) {
      C.current && (C.current = null, m(null), b(null));
      return;
    }
    const D = (s && (b0(s) ? s : s.current)) ?? v ?? document.body;
    if (D == null) {
      C.current && (C.current = null, m(null), b(null));
      return;
    }
    C.current !== D && (C.current = D, m(null), b(D));
  }, [s, v]);
  const k = Qi("div", u, {
    ref: [r, w],
    props: [{
      id: p,
      [E3]: ""
    }, d]
  }), q = g && k ? /* @__PURE__ */ Wo.createPortal(k, g) : null;
  return {
    node: x,
    // `id` and `render` props can override or remove the generated ID. Use the exact
    // rendered value so `aria-owns` never points at an ID absent from the DOM.
    nodeId: /* @__PURE__ */ T.isValidElement(k) ? k.props.id : void 0,
    subtree: q
  };
}
const z3 = /* @__PURE__ */ T.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    children: y,
    container: v,
    portalOwnerRole: g,
    ...b
  } = r, {
    node: x,
    nodeId: m,
    subtree: w
  } = T3({
    container: v,
    ref: s,
    componentProps: r,
    elementProps: b
  }), C = T.useRef(null), k = T.useRef(null), q = T.useRef(null), D = T.useRef(null), [E, B] = T.useState(null), I = T.useRef(!1), O = E?.modal, L = E?.open, Q = !!E && !E.modal && E.open && !!x;
  T.useEffect(() => {
    if (!x || O)
      return;
    function K(P) {
      x && P.relatedTarget && Xo(P) && (P.type === "focusin" ? I.current && (a2(x), I.current = !1) : (w3(x), I.current = !0));
    }
    return Rr(mt(x, "focusin", K, !0), mt(x, "focusout", K, !0));
  }, [x, O]), nt(() => {
    !x || L !== !0 || !I.current || (a2(x), I.current = !1);
  }, [L, x]);
  const Z = T.useMemo(() => ({
    beforeOutsideRef: C,
    afterOutsideRef: k,
    beforeInsideRef: q,
    afterInsideRef: D,
    portalNode: x,
    setFocusManagerState: B
  }), [x]);
  return /* @__PURE__ */ c.jsxs(T.Fragment, {
    children: [w, /* @__PURE__ */ c.jsxs(my.Provider, {
      value: Z,
      children: [Q && x && /* @__PURE__ */ c.jsx(Vu, {
        "data-type": "outside",
        ref: C,
        onFocus: (K) => {
          if (Xo(K, x))
            q.current?.focus();
          else {
            const P = E ? E.domReference : null;
            dy(P)?.focus();
          }
        }
      }), Q && x && /* @__PURE__ */ c.jsx("span", {
        role: g,
        "aria-owns": m,
        style: _3
      }), x && /* @__PURE__ */ Wo.createPortal(y, x), Q && x && /* @__PURE__ */ c.jsx(Vu, {
        "data-type": "outside",
        ref: k,
        onFocus: (K) => {
          if (Xo(K, x))
            D.current?.focus();
          else {
            const P = E ? E.domReference : null;
            fy(P)?.focus(), E?.closeOnFocusOut && E?.onOpenChange(!1, ti(t0, K.nativeEvent));
          }
        }
      })]
    })]
  });
});
function C3() {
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
const N3 = /* @__PURE__ */ T.createContext(null), j3 = /* @__PURE__ */ T.createContext(null), A3 = () => T.useContext(N3)?.id || null, vy = (i) => {
  const r = T.useContext(j3);
  return i ?? r;
};
function Pa(i) {
  return i == null ? i : "current" in i ? i.current : i;
}
function O3(i, r) {
  const s = Oa(ni(i));
  return i instanceof s.KeyboardEvent ? "keyboard" : i instanceof s.FocusEvent ? r || "keyboard" : "pointerType" in i ? i.pointerType || (Yu(i) ? "keyboard" : r || "mouse") : "touches" in i ? "touch" : i instanceof s.MouseEvent ? r || (i.detail === 0 ? "keyboard" : "mouse") : "";
}
const c2 = 20;
let Vi = [];
function A0() {
  Vi = Vi.filter((i) => i.deref()?.isConnected);
}
function f2(i) {
  A0(), i && Yn(i) !== "body" && (Vi.push(new WeakRef(i)), Vi.length > c2 && (Vi = Vi.slice(-c2)));
}
function d2() {
  return A0(), Vi[Vi.length - 1]?.deref();
}
function k3(i) {
  return i ? j0(i) ? i : ec(i)[0] || i : null;
}
function p2(i) {
  if (i.hasAttribute("tabindex") && !i.hasAttribute("data-tabindex") || !i.getAttribute("role")?.includes("dialog"))
    return;
  const s = uy(i).filter((d) => {
    const p = d.getAttribute("data-tabindex") || "";
    return j0(d) || d.hasAttribute("data-tabindex") && !p.startsWith("-");
  }), u = i.getAttribute("tabindex");
  s.length === 0 ? u !== "0" && (i.setAttribute("tabindex", "0"), i.setAttribute("data-tabindex", "0")) : (u !== "-1" || i.hasAttribute("data-tabindex") && i.getAttribute("data-tabindex") !== "-1") && (i.setAttribute("tabindex", "-1"), i.setAttribute("data-tabindex", "-1"));
}
function M3(i) {
  const {
    context: r,
    children: s,
    disabled: u = !1,
    initialFocus: d = !0,
    returnFocus: p = !0,
    explicitReturnFocus: y,
    restoreFocus: v = !1,
    modal: g = !0,
    closeOnFocusOut: b = !0,
    openInteractionType: x = "",
    nextFocusableElement: m,
    previousFocusableElement: w,
    beforeContentFocusGuardRef: C,
    externalTree: k,
    getInsideElements: q
  } = i, D = r.useState("open"), E = r.useState("domReferenceElement"), B = r.useState("floatingElement"), {
    events: I,
    dataRef: O
  } = r.context, L = bt(() => O.current.floatingContext?.nodeId), Q = d === !1, Z = t2(E) && Q, K = qo(d), P = qo(p), F = qo(y), ee = qo(x), se = qo(D), Ee = vy(k), pe = gy(), Ne = T.useRef(!1), X = T.useRef(!1), te = T.useRef(!1), oe = T.useRef(null), _e = T.useRef(""), ge = T.useRef(""), rt = T.useRef(null), zt = T.useRef(null), Mt = qu(rt, C, pe?.beforeInsideRef), _ = qu(zt, pe?.afterInsideRef), Y = Mr(), ie = Mr(), ce = N0(), De = pe != null, le = n2(B), we = bt((Ae = le) => Ae ? ec(Ae) : []), ae = bt(() => q?.().filter((Ae) => Ae != null) ?? []);
  T.useEffect(() => {
    if (u || !g)
      return;
    function Ae(Ge) {
      Ge.key === "Tab" && ct(le, Wa(Gt(le))) && we().length === 0 && !Z && l3(Ge);
    }
    const Ve = Gt(le);
    return mt(Ve, "keydown", Ae);
  }, [u, le, g, Z, we]), T.useEffect(() => {
    if (u || !D)
      return;
    const Ae = Gt(le);
    function Ve() {
      te.current = !1;
    }
    function Ge(Oe) {
      const ve = ni(Oe), Ke = ae(), ye = ct(B, ve) || ct(E, ve) || ct(pe?.portalNode, ve) || Ke.some((ot) => ot === ve || ct(ot, ve));
      te.current = !ye, ge.current = Oe.pointerType || "keyboard", s3(ve, `[${hy}]`) && (X.current = !0, ie.start(0, () => {
        X.current = !1;
      }));
    }
    function Be() {
      ge.current = "keyboard";
    }
    return Rr(
      mt(Ae, "pointerdown", Ge, !0),
      mt(Ae, "pointerup", Ve, !0),
      mt(Ae, "pointercancel", Ve, !0),
      mt(Ae, "keydown", Be, !0),
      // Avoid a stale `true` leaking into the next open (e.g. keep-mounted popups)
      // if the popup dismissed between pointerdown and pointerup.
      Ve
    );
  }, [u, B, E, le, D, pe, ie, ae]), T.useEffect(() => {
    if (u || !b)
      return;
    const Ae = Gt(le);
    function Ve() {
      X.current = !0, ie.start(0, () => {
        X.current = !1;
      });
    }
    function Ge(Ke) {
      const ye = ni(Ke);
      j0(ye) && (oe.current = ye);
    }
    function Be(Ke) {
      const ye = Ke.relatedTarget, ot = Ke.currentTarget, vt = ni(Ke);
      g && ye == null && vt != null && ct(B, vt) && f2(vt), queueMicrotask(() => {
        const Nt = L(), ne = r.context.triggerElements, ue = ae(), wt = ye?.hasAttribute(Qo("focus-guard")) && [rt.current, zt.current, pe?.beforeInsideRef.current, pe?.afterInsideRef.current, pe?.beforeOutsideRef.current, pe?.afterOutsideRef.current, Pa(w), Pa(m)].includes(ye), St = !(ct(E, ye) || ct(B, ye) || ct(ye, B) || ct(pe?.portalNode, ye) || ue.some((Fe) => Fe === ye || ct(Fe, ye)) || ne.hasMatchingElement((Fe) => ct(Fe, ye)) || wt || Ee && (Io(Ee.nodesRef.current, Nt).find((Fe) => ct(Fe.context?.elements.floating, ye) || ct(Fe.context?.elements.domReference, ye)) || i2(Ee.nodesRef.current, Nt).find((Fe) => [Fe.context?.elements.floating, n2(Fe.context?.elements.floating)].includes(ye) || Fe.context?.elements.domReference === ye)));
        if (ot === E && le && p2(le), v && ot !== E && !ny(vt) && Wa(Ae) === Ae.body) {
          if (Tn(le) && (le.focus(), v === "popup")) {
            ce.request(() => {
              le.focus();
            });
            return;
          }
          const Fe = we(), Cn = oe.current, on = (Cn && Fe.includes(Cn) ? Cn : null) || Fe[Fe.length - 1] || le;
          Tn(on) && on.focus();
        }
        if (O.current.insideReactTree) {
          O.current.insideReactTree = !1;
          return;
        }
        (Z || !g) && ye && St && !X.current && // Fix React 18 Strict Mode returnFocus due to double rendering.
        // For an "untrapped" typeable combobox (input role=combobox with
        // initialFocus=false), re-opening the popup and tabbing out should still close it even
        // when the previously focused element (e.g. the next tabbable outside the popup) is
        // focused again. Otherwise, the popup remains open on the second Tab sequence:
        // click input -> Tab (closes) -> click input -> Tab.
        // Allow closing when `isUntrappedTypeableCombobox` regardless of the previously focused element.
        (Z || ye !== d2()) && (Ne.current = !0, r.setOpen(!1, ti(t0, Ke)));
      });
    }
    function Oe() {
      te.current || (O.current.insideReactTree = !0, Y.start(0, () => {
        O.current.insideReactTree = !1;
      }));
    }
    const ve = Tn(E) ? E : null;
    if (!(!B && !ve))
      return Rr(ve && mt(ve, "focusout", Be), ve && mt(ve, "pointerdown", Ve), B && mt(B, "focusin", Ge), B && mt(B, "focusout", Be), B && pe && mt(B, "focusout", Oe, !0));
  }, [u, E, B, le, g, Ee, pe, r, b, v, we, Z, L, O, Y, ie, ce, m, w, ae]), T.useEffect(() => {
    if (u || !B || !D)
      return;
    const Ae = Array.from(pe?.portalNode?.querySelectorAll(`[${Qo("portal")}]`) || []), Ge = (Ee ? i2(Ee.nodesRef.current, L()) : []).find((ot) => t2(ot.context?.elements.domReference || null))?.context?.elements.domReference, Oe = [...[B, ...Ae, rt.current, zt.current, pe?.beforeOutsideRef.current, pe?.afterOutsideRef.current, ...ae()], Ge, Pa(w), Pa(m), Z ? E : null].filter((ot) => ot != null), ve = u2(Oe, {
      ariaHidden: g || Z,
      mark: !1
    }), Ke = [B, ...Ae].filter((ot) => ot != null), ye = u2(Ke);
    return () => {
      ye(), ve();
    };
  }, [D, u, E, B, g, pe, Z, Ee, L, m, w, ae]), nt(() => {
    if (!D || u || !Tn(le))
      return;
    _e.current = "", ge.current = "";
    const Ae = Gt(le), Ve = Wa(Ae);
    queueMicrotask(() => {
      const Ge = K.current, Be = typeof Ge == "function" ? Ge(ee.current || "") : Ge;
      if (Be === void 0 || Be === !1 || ct(le, Ve))
        return;
      let ve = null;
      const Ke = () => (ve == null && (ve = we(le)), ve[0] || le);
      let ye;
      Be === !0 || Be === null ? ye = Ke() : ye = Pa(Be), ye = ye || Ke();
      const ot = ct(le, Wa(Ae)), vt = O.current.openEvent, Nt = vt?.type === "mousedown" && Yu(vt);
      Bd(ye, {
        sync: Nt,
        preventScroll: ye === le,
        shouldFocus() {
          if (!se.current)
            return !1;
          if (ot)
            return !0;
          const ne = Wa(Ae);
          return !(ne !== ye && ct(le, ne));
        }
      });
    });
  }, [u, D, le, we, K, ee, se, O]);
  const fe = T.useRef(null);
  nt(() => {
    if (u || !le) {
      fe.current = null;
      return;
    }
    fe.current && (fe.current.cancelled = !0, fe.current = null);
    const Ae = Gt(le), Ve = Wa(Ae), Ge = ee.current == null;
    f2(Ve);
    function Be(ve) {
      if (ve.open || (_e.current = O3(ve.nativeEvent, ge.current)), (ve.reason === t0 && ve.triggerElement?.hasAttribute(Qo("focus-guard")) || ve.reason === X4 && ve.nativeEvent.type === "mouseleave") && (Ne.current = !0), ve.reason === Wv)
        if (ve.nested)
          Ne.current = !1;
        else if (Yu(ve.nativeEvent) || ty(ve.nativeEvent))
          Ne.current = !1;
        else {
          let Ke = !1;
          Gt(le).createElement("div").focus({
            get preventScroll() {
              return Ke = !0, !1;
            }
          }), Ke ? Ne.current = !1 : Ne.current = !0;
        }
    }
    I.on("openchange", Be);
    function Oe(ve) {
      const Ke = P.current;
      let ye = typeof Ke == "function" ? Ke(ve) : Ke;
      if (ye === void 0 || ye === !1)
        return null;
      ye === null && (ye = !0);
      const ot = E?.isConnected ? E : null, vt = Ve?.isConnected && Yn(Ve) !== "body" ? Ve : null;
      let Nt = Ge ? vt || ot : ot || vt;
      return Nt || (Nt = d2() || null), typeof ye == "boolean" ? Nt : Pa(ye) || Nt || null;
    }
    return () => {
      I.off("openchange", Be);
      const ve = Wa(Ae), Ke = ae(), ye = ct(B, ve) || Ke.some((ue) => ue === ve || ct(ue, ve)) || Ee && Io(Ee.nodesRef.current, L(), !1).some((ue) => ct(ue.context?.elements.floating, ve)), ot = P.current, vt = _e.current, Nt = Oe(vt), ne = {
        cancelled: !1
      };
      fe.current = ne, queueMicrotask(() => {
        fe.current === ne && (fe.current = null);
        const ue = k3(Nt), wt = (
          // eslint-disable-next-line react-hooks/exhaustive-deps
          F.current ?? typeof ot != "boolean"
        );
        if (!ne.cancelled && ot && !Ne.current && Tn(ue) && // If the focus moved somewhere else after mount, avoid returning focus
        // since it likely entered a different element which should be
        // respected: https://github.com/floating-ui/floating-ui/issues/2607
        (!(!wt && ue !== ve && ve !== Ae.body) || ye)) {
          const St = {
            preventScroll: !0
          };
          vt === "keyboard" && (St.focusVisible = !0), ue.focus(St);
        }
        Ne.current = !1;
      });
    };
  }, [u, B, le, P, F, ee, I, Ee, E, L, ae]), nt(() => {
    if (!Br || D || !B)
      return;
    const Ae = Wa(Gt(B));
    !Tn(Ae) || !C0(Ae) || ct(B, Ae) && Ae.blur();
  }, [D, B]), nt(() => {
    if (!(u || !pe))
      return pe.setFocusManagerState({
        modal: g,
        closeOnFocusOut: b,
        open: D,
        onOpenChange: r.setOpen,
        domReference: E
      }), () => {
        pe.setFocusManagerState(null);
      };
  }, [u, pe, g, D, r, b, E]), nt(() => {
    if (!(u || !le))
      return p2(le), () => {
        queueMicrotask(A0);
      };
  }, [u, le]);
  const Ct = !u && (g ? !Z : !0) && (De || g);
  return /* @__PURE__ */ c.jsxs(T.Fragment, {
    children: [Ct && /* @__PURE__ */ c.jsx(Vu, {
      "data-type": "inside",
      ref: Mt,
      onFocus: (Ae) => {
        if (g) {
          const Ve = we();
          Bd(Ve[Ve.length - 1]);
        } else pe?.portalNode && (Ne.current = !1, Xo(Ae, pe.portalNode) ? fy(E)?.focus() : Pa(w ?? pe.beforeOutsideRef)?.focus());
      }
    }), s, Ct && /* @__PURE__ */ c.jsx(Vu, {
      "data-type": "inside",
      ref: _,
      onFocus: (Ae) => {
        g ? Bd(we()[0]) : pe?.portalNode && (b && (Ne.current = !0), Xo(Ae, pe.portalNode) ? dy(E)?.focus() : Pa(m ?? pe.afterOutsideRef)?.focus());
      }
    })]
  });
}
function R3(i, r = {}) {
  const {
    enabled: s = !0,
    event: u = "click",
    toggle: d = !0,
    ignoreMouse: p = !1,
    stickIfOpen: y = !0,
    touchOpenDelay: v = 0,
    reason: g = Fv
  } = r, b = i.context.dataRef, x = T.useRef(void 0), m = N0(), w = Mr(), C = T.useMemo(() => {
    function k(D, E, B, I) {
      const O = ti(g, E, B);
      D && I === "touch" && v > 0 ? w.start(v, () => {
        i.setOpen(!0, O);
      }) : i.setOpen(D, O);
    }
    function q(D, E, B) {
      const I = b.current.openEvent, O = i.select("domReferenceElement") !== E;
      return D && O || !D || !d ? !0 : I && (typeof y == "function" ? y() : y) ? !B(I.type) : !1;
    }
    return {
      onPointerDown(D) {
        x.current = Dd(D.pointerType) && ty(D.nativeEvent) ? "virtual" : D.pointerType;
      },
      onMouseDown(D) {
        const E = x.current, B = D.nativeEvent, I = i.select("open");
        if (D.button !== 0 || u === "click" || Dd(E) && p)
          return;
        const O = q(I, D.currentTarget, (K) => K === "click" || K === "mousedown"), L = ni(B), Q = C0(L);
        if (Q || E === "virtual") {
          k(O, B, Q ? L : D.currentTarget, E);
          return;
        }
        const Z = D.currentTarget;
        m.request(() => {
          k(O, B, Z, E);
        });
      },
      onClick(D) {
        if (u === "mousedown-only")
          return;
        const E = x.current;
        if (u === "mousedown" && E) {
          x.current = void 0;
          return;
        }
        if (Dd(E) && p)
          return;
        const B = i.select("open"), I = q(B, D.currentTarget, (O) => O === "click" || O === "mousedown" || O === "keydown" || O === "keyup");
        k(I, D.nativeEvent, D.currentTarget, E);
      },
      onKeyDown() {
        x.current = void 0;
      }
    };
  }, [b, u, p, g, i, y, d, m, w, v]);
  return T.useMemo(() => s ? {
    reference: C
  } : zn, [s, C]);
}
function D3() {
  return !1;
}
function U3(i) {
  return {
    escapeKey: typeof i == "boolean" ? i : i?.escapeKey ?? !1,
    outsidePress: typeof i == "boolean" ? i : i?.outsidePress ?? !0
  };
}
function H3(i, r = {}) {
  const {
    enabled: s = !0,
    escapeKey: u = !0,
    outsidePress: d = !0,
    outsidePressEvent: p = "sloppy",
    referencePress: y = D3,
    bubbles: v,
    externalTree: g
  } = r, b = i.useState("open"), x = i.useState("floatingElement"), {
    dataRef: m,
    events: w
  } = i.context, C = vy(g), k = bt(typeof d == "function" ? d : () => !1), q = typeof d == "function" ? k : d, D = q !== !1, E = bt(() => p), {
    escapeKey: B,
    outsidePress: I
  } = U3(v), O = T.useRef(!1), L = T.useRef(!1), Q = T.useRef(!1), Z = T.useRef(!1), K = T.useRef(!1), P = T.useRef(""), F = T.useRef(null), ee = Mr(), se = Mr(), Ee = Mr(), pe = bt(() => {
    se.clear(), m.current.insideReactTree = !1;
  }), Ne = bt((_) => {
    const Y = m.current.floatingContext?.nodeId;
    return (C ? Io(C.nodesRef.current, Y) : []).some((ce) => ce.context?.open && !ce.context.dataRef.current[_]);
  }), X = bt((_) => Ud(_, i.select("floatingElement")) || Ud(_, i.select("domReferenceElement"))), te = bt((_) => {
    y() && i.setOpen(!1, ti(Fv, _.nativeEvent));
  }), oe = bt((_) => {
    if (!b || !s || !u || _.key !== "Escape")
      return;
    const Y = r3(_) ? _.nativeEvent : _;
    if (K.current || Y.isComposing || !B && Ne("__escapeKeyBubbles"))
      return;
    const ie = ti(Z4, Y);
    i.setOpen(!1, ie), ie.isCanceled || _.preventDefault(), !B && !ie.isPropagationAllowed && _.stopPropagation();
  }), _e = bt(() => {
    m.current.insideReactTree = !0, se.start(0, pe);
  }), ge = bt((_) => {
    if (!b || !s || _.button !== 0)
      return;
    const Y = ni(_.nativeEvent);
    ct(i.select("floatingElement"), Y) && (O.current || (O.current = !0, L.current = !1));
  }), rt = bt((_) => {
    !b || !s || (_.defaultPrevented || _.nativeEvent.defaultPrevented) && O.current && (L.current = !0);
  });
  T.useEffect(() => {
    function _(Y) {
      Y.open || (Z.current = !1);
    }
    return w.on("openchange", _), () => {
      w.off("openchange", _);
    };
  }, [w]), T.useEffect(() => pe, [pe]), T.useEffect(() => {
    if (!b || !s)
      return b || (Z.current = !1, K.current = !1, P.current = "", F.current = null), pe;
    m.current.__escapeKeyBubbles = B, m.current.__outsidePressBubbles = I;
    const _ = new Ur(), Y = Gt(x);
    function ie() {
      Ee.clear(), K.current = !0;
    }
    function ce() {
      K.current = !0, Ee.start(
        // 0ms or 1ms don't work in Safari. 5ms appears to consistently work.
        // Only apply to WebKit for the test to remain 0ms.
        Br ? 5 : 0,
        () => {
          K.current = !1;
        }
      );
    }
    function De() {
      Q.current = !0, _.start(0, () => {
        Q.current = !1;
      });
    }
    function le() {
      O.current = !1, L.current = !1;
    }
    function we() {
      const ne = P.current, ue = ne === "pen" || !ne ? "mouse" : ne, wt = E(), St = typeof wt == "function" ? wt() : wt;
      return typeof St == "string" ? St : St[ue];
    }
    function ae(ne) {
      const ue = we();
      return ue === "intentional" && ne.type !== "click" || ue === "sloppy" && ne.type === "click";
    }
    function fe(ne) {
      const ue = m.current.floatingContext?.nodeId, wt = C && Io(C.nodesRef.current, ue).some((St) => Ud(ne, St.context?.elements.floating));
      return X(ne) || wt;
    }
    function Ct(ne) {
      if (ae(ne)) {
        ne.type !== "click" && !X(ne) && (_.clear(), Q.current = !1), pe();
        return;
      }
      if (m.current.insideReactTree) {
        pe();
        return;
      }
      const ue = ni(ne), wt = `[${Qo("inert")}]`, St = Or(ue) ? ue.getRootNode() : null, Fe = Array.from((Nl(St) ? St : Gt(i.select("floatingElement"))).querySelectorAll(wt)), Cn = i.context.triggerElements;
      if (ue && (Cn.hasElement(ue) || Cn.hasMatchingElement((sn) => ct(sn, ue))))
        return;
      let on = Or(ue) ? ue : null;
      for (; on && !jd(on); ) {
        const sn = _w(on);
        if (jd(sn) || !Or(sn))
          break;
        on = sn;
      }
      if (!(Fe.length && Or(ue) && !c3(ue) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
      !ct(ue, i.select("floatingElement")) && // If the target root element contains none of the markers, then the
      // element was injected after the floating element rendered.
      Fe.every((sn) => !ct(on, sn)))) {
        if (Tn(ue) && !("touches" in ne)) {
          const sn = jd(ue), na = Ju(ue), Ra = /auto|scroll/, Ki = sn || Ra.test(na.overflowX), ii = sn || Ra.test(na.overflowY), li = Ki && ue.clientWidth > 0 && ue.scrollWidth > ue.clientWidth, qr = ii && ue.clientHeight > 0 && ue.scrollHeight > ue.clientHeight, It = na.direction === "rtl", Rl = qr && (It ? ne.offsetX <= ue.offsetWidth - ue.clientWidth : ne.offsetX > ue.clientWidth), ma = li && ne.offsetY > ue.clientHeight;
          if (Rl || ma)
            return;
        }
        if (!fe(ne)) {
          if (we() === "intentional") {
            if (ne.detail !== 0 && !Yu(ne) && !Z.current)
              return;
            if (Q.current) {
              _.clear(), Q.current = !1;
              return;
            }
          }
          typeof q == "function" && !q(ne) || Ne("__outsidePressBubbles") || (i.setOpen(!1, ti(Wv, ne)), pe());
        }
      }
    }
    function Ae(ne) {
      we() !== "sloppy" || ne.pointerType === "touch" || !i.select("open") || !s || X(ne) || Ct(ne);
    }
    function Ve(ne) {
      if (we() !== "sloppy" || !i.select("open") || !s || X(ne))
        return;
      const ue = ne.touches[0];
      ue && (F.current = {
        startTime: Date.now(),
        startX: ue.clientX,
        startY: ue.clientY,
        dismissOnTouchEnd: !1,
        dismissOnMouseDown: !0
      }, ee.start(1e3, () => {
        F.current && (F.current.dismissOnTouchEnd = !1, F.current.dismissOnMouseDown = !1);
      }));
    }
    function Ge(ne, ue) {
      const wt = ni(ne);
      if (!wt)
        return;
      const St = mt(wt, ne.type, () => {
        ue(ne), St();
      });
    }
    function Be(ne) {
      P.current = "touch", Ge(ne, Ve);
    }
    function Oe(ne) {
      ee.clear(), ne.type === "pointerdown" && (ne.button === 0 && (Z.current = !0), P.current = ne.pointerType), !(ne.type === "mousedown" && F.current && !F.current.dismissOnMouseDown) && Ge(ne, (ue) => {
        ue.type === "pointerdown" ? Ae(ue) : Ct(ue);
      });
    }
    function ve(ne) {
      if (ne.type === "pointercancel" && (Z.current = !1), !O.current)
        return;
      const ue = L.current;
      if (le(), we() === "intentional") {
        if (ne.type === "pointercancel") {
          ue && De();
          return;
        }
        if (!fe(ne)) {
          if (ue) {
            De();
            return;
          }
          typeof q == "function" && !q(ne) || (_.clear(), Q.current = !0, pe());
        }
      }
    }
    function Ke(ne) {
      if (we() !== "sloppy" || !F.current || X(ne))
        return;
      const ue = ne.touches[0];
      if (!ue)
        return;
      const wt = Math.abs(ue.clientX - F.current.startX), St = Math.abs(ue.clientY - F.current.startY), Fe = Math.sqrt(wt * wt + St * St);
      Fe > 5 && (F.current.dismissOnTouchEnd = !0), Fe > 10 && (Ct(ne), ee.clear(), F.current = null);
    }
    function ye(ne) {
      Ge(ne, Ke);
    }
    function ot(ne) {
      we() !== "sloppy" || !F.current || X(ne) || (F.current.dismissOnTouchEnd && Ct(ne), ee.clear(), F.current = null);
    }
    function vt(ne) {
      Ge(ne, ot);
    }
    const Nt = Rr(u && Rr(mt(Y, "keydown", oe), mt(Y, "compositionstart", ie), mt(Y, "compositionend", ce)), D && Rr(mt(Y, "click", Oe, !0), mt(Y, "pointerdown", Oe, !0), mt(Y, "pointerup", ve, !0), mt(Y, "pointercancel", ve, !0), mt(Y, "mousedown", Oe, !0), mt(Y, "mouseup", ve, !0), mt(Y, "touchstart", Be, {
      capture: !0,
      passive: !0
    }), mt(Y, "touchmove", ye, {
      capture: !0,
      passive: !0
    }), mt(Y, "touchend", vt, {
      capture: !0,
      passive: !0
    })));
    return () => {
      Nt(), _.clear(), le(), Q.current = !1;
    };
  }, [m, x, u, D, q, b, s, B, I, oe, pe, E, Ne, X, C, i, ee, Ee]);
  const zt = T.useMemo(() => ({
    onKeyDown: oe,
    onPointerDown: te,
    onClick: te
  }), [oe, te]), Mt = T.useMemo(() => ({
    onKeyDown: oe,
    // `onMouseDown` may be blocked if `event.preventDefault()` is called in
    // `onPointerDown`, such as with <NumberField.ScrubArea>.
    // See https://github.com/mui/base-ui/pull/3379
    onPointerDown: rt,
    onMouseDown: rt,
    onClickCapture: _e,
    onMouseDownCapture(_) {
      _e(), ge(_);
    },
    onPointerDownCapture(_) {
      _e(), ge(_);
    },
    onMouseUpCapture: _e,
    onTouchEndCapture: _e,
    onTouchMoveCapture: _e
  }), [oe, _e, ge, rt]);
  return T.useMemo(() => s ? {
    reference: zt,
    floating: Mt,
    trigger: zt
  } : {}, [s, zt, Mt]);
}
function B3(i) {
  const {
    popupStore: r,
    treatPopupAsFloatingElement: s = !1,
    floatingRootContext: u,
    floatingId: d,
    nested: p,
    onOpenChange: y
  } = i, v = r.useState("open"), g = r.useState("activeTriggerElement"), b = r.useState(s ? "popupElement" : "positionerElement"), x = y;
  return r.useSyncedValue("floatingId", d), nt(() => {
    const m = {
      open: v,
      floatingId: d,
      referenceElement: g,
      floatingElement: b
    };
    Or(g) && (m.domReferenceElement = g), u.state.positionReference === u.state.referenceElement && (m.positionReference = g), u.update(m);
  }, [v, d, g, b, u]), u.context.onOpenChange = x, u.context.nested = p, u;
}
function q3(i, r = !1, s = !1, u = !1) {
  const [d, p] = T.useState(i && r ? "idle" : void 0), [y, v] = T.useState(i && !u);
  return i && !y && (v(!0), p("starting")), !i && y && d !== "ending" && !s && p("ending"), !i && !y && d === "ending" && p(void 0), nt(() => {
    if (!i && y && d !== "ending" && s) {
      const g = Na.request(() => {
        p("ending");
      });
      return () => {
        Na.cancel(g);
      };
    }
  }, [i, y, d, s]), nt(() => {
    if (!i || r || d === void 0)
      return;
    const g = Na.request(() => {
      p(void 0);
    });
    return () => {
      Na.cancel(g);
    };
  }, [r, i, d]), nt(() => {
    if (!i || !r)
      return;
    i && y && d !== "idle" && p("starting");
    const g = Na.request(() => {
      p("idle");
    });
    return () => {
      Na.cancel(g);
    };
  }, [r, i, y, d]), {
    mounted: y,
    setMounted: v,
    transitionStatus: d
  };
}
function h2(i, r) {
  return i.getAnimations(r).filter((s) => {
    const u = s.effect?.getTiming();
    return u?.duration !== 1 / 0 && u?.iterations !== 1 / 0;
  });
}
let Au = null;
function L3(i) {
  if (!Au) {
    const r = [];
    Au = r, queueMicrotask(() => {
      Au = null, Wo.flushSync(() => {
        for (const s of r)
          s();
      });
    });
  }
  Au.push(i);
}
function Y3(i, r = !1, s = !1) {
  const u = N0();
  return bt((d, p = null) => {
    u.cancel();
    const y = Pa(i);
    if (y == null)
      return;
    const v = y, g = () => {
      if (!s) {
        Wo.flushSync(d);
        return;
      }
      L3(() => {
        p?.aborted || d();
      });
    };
    if (typeof v.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
      d();
      return;
    }
    function b() {
      Promise.all(h2(v).map((x) => x.finished.then(Iu))).then(() => {
        p?.aborted || g();
      }, () => {
        if (p?.aborted)
          return;
        if (h2(v).some((m) => m.pending || m.playState !== "finished")) {
          b();
          return;
        }
        g();
      });
    }
    if (r) {
      const x = Jv;
      if (!v.hasAttribute(x)) {
        u.request(b);
        return;
      }
      const m = new MutationObserver(() => {
        v.hasAttribute(x) || (m.disconnect(), b());
      });
      m.observe(v, {
        attributes: !0,
        attributeFilter: [x]
      }), p?.addEventListener("abort", () => m.disconnect(), {
        once: !0
      });
      return;
    }
    u.request(b);
  });
}
function yy(i) {
  const {
    enabled: r = !0,
    open: s,
    ref: u,
    batch: d = !1,
    onComplete: p
  } = i, y = bt(p), v = Y3(u, s, d);
  T.useEffect(() => {
    if (!r)
      return;
    const g = new AbortController();
    return v(y, g.signal), () => {
      g.abort();
    };
  }, [r, s, y, v]);
}
function V3(i) {
  const {
    open: r,
    ref: s,
    preventUnmountOnClose: u,
    setPreventUnmountOnClose: d,
    onUnmount: p,
    animateInitialOpen: y
  } = i, v = bt(d), {
    mounted: g,
    setMounted: b,
    transitionStatus: x
  } = q3(r, !1, !1, y), m = r ? !1 : u;
  nt(() => {
    r && v(!1);
  }, [r, v]);
  const w = T.useRef(g), C = T.useRef(!1), k = Pv(), q = () => {
    w.current = !1, b(!1), p();
  };
  nt(() => {
    w.current = g, C.current && (C.current = !1, !r && g && q());
  });
  const D = bt(() => {
    if (w.current) {
      if (r) {
        C.current = !0, k();
        return;
      }
      q();
    }
  });
  return yy({
    enabled: g && !r && !m,
    open: r,
    ref: s,
    onComplete() {
      r || D();
    }
  }), {
    mounted: g,
    transitionStatus: x,
    preventUnmountingOnClose: m,
    forceUnmount: D
  };
}
const G3 = {
  tabIndex: -1,
  [a0]: ""
};
function X3(i) {
  return (r) => r === "touch" ? i.current : !0;
}
function Q3(i, r = !1) {
  const s = T0(), u = A3() != null, d = ai(() => i(s, u)).current;
  return B3({
    popupStore: d,
    treatPopupAsFloatingElement: r,
    floatingRootContext: d.state.floatingRootContext,
    floatingId: s,
    nested: u,
    onOpenChange: d.setOpen
  }), d;
}
function Z3({
  handle: i,
  store: r
}) {
  return nt(() => i.attachStore(r), [i, r]), null;
}
function m2(i) {
  const r = i.context.triggerElements.size;
  i.select("open") && i.state.triggerCount !== r && i.set("triggerCount", r);
}
function K3(i, r) {
  const s = T.useRef(null);
  return bt((u) => {
    const d = s.current;
    if (d !== null) {
      if (d.element === u && d.store === r && d.id === i)
        return;
      s.current = null;
      const p = d.store;
      p.context.triggerElements.getById(d.id) === d.element && (p.context.triggerElements.delete(d.id), m2(p));
    }
    u !== null && i !== void 0 && (s.current = {
      store: r,
      id: i,
      element: u
    }, r.context.triggerElements.add(i, u), m2(r));
  });
}
function J3(i, r, s, u = !1) {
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
function $3(i, r, s, u) {
  const d = s.useState("isMountedByTrigger", i), p = K3(i, s), y = bt((g) => {
    const b = s.select("open"), x = s.select("activeTriggerId");
    if (x === i) {
      const m = {
        activeTriggerElement: g,
        ...b ? u : null
      };
      s.update(m);
      return;
    }
    if (x == null && b && !s.state.openedWithoutTrigger) {
      const m = {
        activeTriggerId: i ?? null,
        activeTriggerElement: g,
        ...u
      };
      s.update(m);
    }
  }), v = bt((g) => {
    p(g), g && y(g);
  });
  return nt(() => (v(r.current), () => v(null)), [v, r, s, i]), nt(() => {
    if (d) {
      const g = {
        activeTriggerElement: r.current,
        ...u
      };
      s.update(g);
    }
  }, [d, s, r, ...Object.values(u)]), {
    registerTrigger: v,
    isMountedByThisTrigger: d
  };
}
function I3(i, r = {}) {
  const {
    closeOnActiveTriggerUnmount: s = !1
  } = r, u = T.useRef(null), d = i.useState("open"), p = i.useState("triggerCount"), y = i.useState("activeTriggerId"), v = i.useState("activeTriggerElement");
  nt(() => {
    if (!d) {
      u.current = null, i.state.triggerCount !== 0 && i.set("triggerCount", 0), i.state.openedWithoutTrigger && i.set("openedWithoutTrigger", !1);
      return;
    }
    const g = i.context.triggerElements.size, b = {};
    i.state.triggerCount !== g && (b.triggerCount = g);
    const x = i.select("activeTriggerId");
    let m = null;
    if (x) {
      const w = i.context.triggerElements.getById(x);
      if (w)
        u.current = x, w !== i.state.activeTriggerElement && (b.activeTriggerElement = w);
      else {
        for (const [C, k] of i.context.triggerElements.entries())
          if (k === i.state.activeTriggerElement) {
            b.activeTriggerId = C, b.activeTriggerElement = k, u.current = C;
            break;
          }
        b.activeTriggerId === void 0 && (u.current === x ? m = x : u.current = null);
      }
    } else
      u.current = null;
    if (!m && !x && !i.state.openedWithoutTrigger && g === 1) {
      const w = i.context.triggerElements.entries().next();
      if (!w.done) {
        const [C, k] = w.value;
        b.activeTriggerId = C, b.activeTriggerElement = k, u.current = C;
      }
    }
    (b.triggerCount !== void 0 || b.activeTriggerId !== void 0 || b.activeTriggerElement !== void 0) && i.update(b), m && s && queueMicrotask(() => {
      if (i.select("open") && i.select("activeTriggerId") === m && !i.context.triggerElements.getById(m)) {
        const w = ti(G4);
        i.setOpen(!1, w), w.isCanceled || i.update({
          activeTriggerId: null,
          activeTriggerElement: null
        });
      }
    });
  }, [d, i, p, y, v, s]);
}
function F3(i, r, s, u) {
  const {
    mounted: d,
    transitionStatus: p,
    forceUnmount: y
  } = V3({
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
  return ai(() => (r.set("mounted", d), null)), r.useSyncedValues({
    mounted: d,
    transitionStatus: p
  }), {
    forceUnmount: y,
    transitionStatus: p
  };
}
function W3(i, r) {
  i.useSyncedValues(r), nt(() => () => {
    i.update({
      activeTriggerProps: zn,
      inactiveTriggerProps: zn,
      popupProps: zn
    });
  }, [i]);
}
function P3(i, r) {
  nt(() => {
    !r && i.state.openMethod !== null && i.set("openMethod", null);
  }, [r, i]), nt(() => () => {
    i.state.openMethod !== null && i.set("openMethod", null);
  }, [i]);
}
class eS {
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
var Ld = { exports: {} }, Yd = {};
var g2;
function tS() {
  if (g2) return Yd;
  g2 = 1;
  var i = Fo();
  function r(m, w) {
    return m === w && (m !== 0 || 1 / m === 1 / w) || m !== m && w !== w;
  }
  var s = typeof Object.is == "function" ? Object.is : r, u = i.useState, d = i.useEffect, p = i.useLayoutEffect, y = i.useDebugValue;
  function v(m, w) {
    var C = w(), k = u({ inst: { value: C, getSnapshot: w } }), q = k[0].inst, D = k[1];
    return p(
      function() {
        q.value = C, q.getSnapshot = w, g(q) && D({ inst: q });
      },
      [m, C, w]
    ), d(
      function() {
        return g(q) && D({ inst: q }), m(function() {
          g(q) && D({ inst: q });
        });
      },
      [m]
    ), y(C), C;
  }
  function g(m) {
    var w = m.getSnapshot;
    m = m.value;
    try {
      var C = w();
      return !s(m, C);
    } catch {
      return !0;
    }
  }
  function b(m, w) {
    return w();
  }
  var x = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? b : v;
  return Yd.useSyncExternalStore = i.useSyncExternalStore !== void 0 ? i.useSyncExternalStore : x, Yd;
}
var v2;
function by() {
  return v2 || (v2 = 1, Ld.exports = tS()), Ld.exports;
}
var O0 = by(), Vd = { exports: {} }, Gd = {};
var y2;
function nS() {
  if (y2) return Gd;
  y2 = 1;
  var i = Fo(), r = by();
  function s(b, x) {
    return b === x && (b !== 0 || 1 / b === 1 / x) || b !== b && x !== x;
  }
  var u = typeof Object.is == "function" ? Object.is : s, d = r.useSyncExternalStore, p = i.useRef, y = i.useEffect, v = i.useMemo, g = i.useDebugValue;
  return Gd.useSyncExternalStoreWithSelector = function(b, x, m, w, C) {
    var k = p(null);
    if (k.current === null) {
      var q = { hasValue: !1, value: null };
      k.current = q;
    } else q = k.current;
    k = v(
      function() {
        function E(Q) {
          if (!B) {
            if (B = !0, I = Q, Q = w(Q), C !== void 0 && q.hasValue) {
              var Z = q.value;
              if (C(Z, Q))
                return O = Z;
            }
            return O = Q;
          }
          if (Z = O, u(I, Q)) return Z;
          var K = w(Q);
          return C !== void 0 && C(Z, K) ? (I = Q, Z) : (I = Q, O = K);
        }
        var B = !1, I, O, L = m === void 0 ? null : m;
        return [
          function() {
            return E(x());
          },
          L === null ? void 0 : function() {
            return E(L());
          }
        ];
      },
      [x, m, w, C]
    );
    var D = d(b, k[0], k[1]);
    return y(
      function() {
        q.hasValue = !0, q.value = D;
      },
      [D]
    ), g(D), D;
  }, Gd;
}
var b2;
function aS() {
  return b2 || (b2 = 1, Vd.exports = nS()), Vd.exports;
}
var iS = aS();
const l0 = [];
let r0;
function lS() {
  return r0;
}
function rS(i) {
  l0.push(i);
}
function xy(i) {
  const r = (s, u) => {
    const d = ai(sS).current;
    let p;
    try {
      r0 = d;
      for (const y of l0)
        y.before(d);
      p = i(s, u);
      for (const y of l0)
        y.after(d);
      d.didInitialize = !0;
    } finally {
      r0 = void 0;
    }
    return p;
  };
  return r.displayName = i.displayName || i.name, r;
}
function oS(i) {
  return /* @__PURE__ */ T.forwardRef(xy(i));
}
function sS() {
  return {
    didInitialize: !1
  };
}
const uS = _0(19), cS = uS ? dS : pS;
function wy(i, r, s, u, d) {
  return cS(i, r, s, u, d);
}
function fS(i, r, s, u, d) {
  const p = T.useCallback(() => r(i.getSnapshot(), s, u, d), [i, r, s, u, d]);
  return O0.useSyncExternalStore(i.subscribe, p, p);
}
rS({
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
    }), O0.useSyncExternalStore(i.subscribe, i.getSnapshot, i.getSnapshot));
  }
});
function dS(i, r, s, u, d) {
  const p = lS();
  if (!p)
    return fS(i, r, s, u, d);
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
function pS(i, r, s, u, d) {
  return iS.useSyncExternalStoreWithSelector(i.subscribe, i.getSnapshot, i.getSnapshot, (p) => r(p, s, u, d));
}
class hS {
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
    return wy(this, r, s, u, d);
  }
}
class Sy extends hS {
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
    T.useDebugValue(r);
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
    T.useDebugValue(r);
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
    return T.useDebugValue(r), wy(this, this.selectors[r], s, u, d);
  }
  /**
   * Wraps a function with `useStableCallback` to ensure it has a stable reference
   * and assigns it to the context.
   *
   * @param key Key of the event callback. Must be a function in the context.
   * @param fn Function to assign.
   */
  useContextCallback(r, s) {
    T.useDebugValue(r);
    const u = bt(s ?? Iu);
    this.context[r] = u;
  }
  /**
   * Returns a stable setter function for a specific key in the store's state.
   * It's commonly used to pass as a ref callback to React elements.
   *
   * @param key Key of the state to set.
   */
  useStateSetter(r) {
    const s = T.useRef(void 0);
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
const mS = {
  open: (i) => i.open,
  transitionStatus: (i) => i.transitionStatus,
  domReferenceElement: (i) => i.domReferenceElement,
  referenceElement: (i) => i.positionReference ?? i.referenceElement,
  floatingElement: (i) => i.floatingElement,
  floatingId: (i) => i.floatingId
};
class gS extends Sy {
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
      events: C3(),
      nested: d,
      triggerElements: y
    }, mS);
    /**
     * Syncs the event used by hover logic to distinguish hover-open from click-like interaction.
     */
    We(this, "syncOpenEvent", (s, u) => {
      (!s || !this.state.open || // Prevent a pending hover-open from overwriting a click-open event, while allowing
      // click events to upgrade a hover-open.
      u != null && o3(u)) && (this.context.dataRef.current.openEvent = s ? u : void 0);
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
function vS(i, r, s = !1) {
  return {
    open: !1,
    openProp: void 0,
    mounted: !1,
    transitionStatus: void 0,
    floatingRootContext: new gS({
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
const Zo = (i) => i.triggerIdProp ?? i.activeTriggerId, Gu = (i) => i.openProp ?? i.open, x2 = (i) => (i.popupElement?.id ?? i.floatingId) || void 0;
function _y(i, r) {
  return r !== void 0 && Gu(i) && Zo(i) === r;
}
function yS(i, r) {
  return _y(i, r) ? !0 : r !== void 0 && Gu(i) && Zo(i) == null && !i.openedWithoutTrigger && i.triggerCount === 1;
}
const bS = {
  open: Gu,
  mounted: (i) => i.mounted,
  // `open` is written synchronously on an open change; `mounted`/`transitionStatus` sync in a
  // layout effect. Match useTransitionStatus so a retained popup does not miss its starting phase.
  transitionStatus: (i) => Gu(i) && !i.mounted ? "starting" : i.transitionStatus,
  floatingRootContext: (i) => i.floatingRootContext,
  triggerCount: (i) => i.triggerCount,
  preventUnmountingOnClose: (i) => i.preventUnmountingOnClose,
  payload: (i) => i.payload,
  activeTriggerId: Zo,
  activeTriggerElement: (i) => i.mounted ? i.activeTriggerElement : null,
  popupId: x2,
  /**
   * Whether the trigger with the given ID was used to open the popup.
   */
  isTriggerActive: (i, r) => r !== void 0 && Zo(i) === r,
  /**
   * Whether the popup is open and was activated by a trigger with the given ID.
   */
  isOpenedByTrigger: (i, r) => _y(i, r),
  /**
   * Whether the popup is mounted and was activated by a trigger with the given ID.
   */
  isMountedByTrigger: (i, r) => r !== void 0 && Zo(i) === r && i.mounted,
  triggerProps: (i, r) => r ? i.activeTriggerProps : i.inactiveTriggerProps,
  /**
   * Popup id for the trigger that currently owns the open popup.
   */
  triggerPopupId: (i, r) => yS(i, r) ? x2(i) : void 0,
  popupProps: (i) => i.popupProps,
  popupElement: (i) => i.popupElement,
  positionerElement: (i) => i.positionerElement
};
function xS(i) {
  const r = T.useCallback((u) => i === void 0 ? Iu : i.subscribeStore(u), [i]), s = T.useCallback(() => i === void 0 ? void 0 : i.store, [i]);
  return O0.useSyncExternalStore(r, s, () => i?.serverStore);
}
const Ey = /* @__PURE__ */ T.createContext(void 0);
function wS() {
  const i = T.useContext(Ey);
  if (i === void 0)
    throw new Error($u(26));
  return i;
}
const SS = "ArrowUp", _S = "ArrowDown", ES = "ArrowLeft", TS = "ArrowRight", zS = "Home", CS = "End", NS = /* @__PURE__ */ new Set([SS, _S, ES, TS, zS, CS]), jS = "--nested-dialogs", AS = "data-nested-dialog-open", OS = {
  ...Iv,
  ...$v,
  nestedDialogOpen(i) {
    return i ? {
      [AS]: ""
    } : null;
  }
}, kS = /* @__PURE__ */ T.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    finalFocus: y,
    initialFocus: v,
    ...g
  } = r, b = Zi(), x = b.useState("descriptionElementId"), m = b.useState("disablePointerDismissal"), w = b.useState("floatingRootContext"), C = b.useState("popupProps"), k = b.useState("modal"), q = b.useState("mounted"), D = b.useState("nested"), E = b.useState("nestedOpenDialogCount"), B = b.useState("open"), I = b.useState("openMethod"), O = b.useState("titleElementId"), L = b.useState("transitionStatus"), Q = b.useState("role"), Z = w.useState("floatingId");
  wS(), yy({
    open: B,
    ref: b.context.popupRef,
    onComplete() {
      B && b.context.onOpenChangeComplete?.(!0);
    }
  });
  const K = v === void 0 ? X3(b.context.popupRef) : v, P = E > 0, F = b.useStateSetter("popupElement"), se = Qi("div", r, {
    state: {
      open: B,
      nested: D,
      transitionStatus: L,
      nestedDialogOpen: P
    },
    props: [C, {
      id: Z,
      "aria-labelledby": O,
      "aria-describedby": x,
      role: Q,
      ...G3,
      hidden: !q,
      onKeyDown(Ee) {
        NS.has(Ee.key) && Ee.stopPropagation();
      },
      style: {
        [jS]: E
      }
    }, g],
    ref: [s, b.context.popupRef, F],
    stateAttributesMapping: OS
  });
  return /* @__PURE__ */ c.jsx(M3, {
    context: w,
    openInteractionType: I,
    disabled: !q,
    closeOnFocusOut: !m,
    initialFocus: K,
    returnFocus: y,
    modal: k !== !1,
    restoreFocus: "popup",
    children: se
  });
});
function MS(i) {
  return _0(19) ? i : i ? "true" : void 0;
}
const RS = /* @__PURE__ */ T.forwardRef(function(r, s) {
  const {
    cutout: u,
    ...d
  } = r;
  let p;
  if (u) {
    const y = u.getBoundingClientRect();
    p = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${y.left}px ${y.top}px,${y.left}px ${y.bottom}px,${y.right}px ${y.bottom}px,${y.right}px ${y.top}px,${y.left}px ${y.top}px)`;
  }
  return /* @__PURE__ */ c.jsx("div", {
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
}), DS = /* @__PURE__ */ T.forwardRef(function(r, s) {
  const {
    keepMounted: u = !1,
    ...d
  } = r, p = Zi(), y = p.useState("mounted"), v = p.useState("modal"), g = p.useState("open");
  return y || u ? /* @__PURE__ */ c.jsx(Ey.Provider, {
    value: u,
    children: /* @__PURE__ */ c.jsxs(z3, {
      ref: s,
      ...d,
      children: [y && v === !0 && /* @__PURE__ */ c.jsx(RS, {
        ref: p.context.internalBackdropRef,
        inert: MS(!g)
      }), r.children]
    })
  }) : null;
});
let w2 = {}, S2 = {}, _2 = "";
function tc(i, r) {
  return Sw(i) ? i : r;
}
function E2(i, r, s) {
  return /hidden|clip/.test(i.getComputedStyle(tc(r, s)).overflowY);
}
function US(i) {
  if (typeof document > "u")
    return !1;
  const r = Gt(i);
  return Oa(r).innerWidth - r.documentElement.clientWidth > 0;
}
function HS(i) {
  if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u")
    return !1;
  const s = Gt(i), u = s.documentElement, d = s.body, p = tc(u, d), y = p.style.overflowY, v = u.style.scrollbarGutter;
  u.style.scrollbarGutter = "stable", p.style.overflowY = "scroll";
  const g = p.offsetWidth;
  p.style.overflowY = "hidden";
  const b = p.offsetWidth;
  return p.style.overflowY = y, u.style.scrollbarGutter = v, g === b;
}
function BS(i) {
  const r = Gt(i), s = r.documentElement, u = r.body, d = tc(s, u), p = {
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
function qS(i) {
  const r = Gt(i), s = r.documentElement, u = r.body, d = Oa(s);
  let p = 0, y = 0, v = !1;
  const g = Na.create();
  if (Br && (d.visualViewport?.scale ?? 1) !== 1)
    return () => {
    };
  function b() {
    const C = d.getComputedStyle(s), k = d.getComputedStyle(u), E = (C.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
    p = s.scrollTop, y = s.scrollLeft, w2 = {
      scrollbarGutter: s.style.scrollbarGutter,
      overflowY: s.style.overflowY,
      overflowX: s.style.overflowX
    }, _2 = s.style.scrollBehavior, S2 = {
      position: u.style.position,
      height: u.style.height,
      width: u.style.width,
      boxSizing: u.style.boxSizing,
      overflowY: u.style.overflowY,
      overflowX: u.style.overflowX,
      scrollBehavior: u.style.scrollBehavior
    };
    const B = s.scrollHeight > s.clientHeight, I = s.scrollWidth > s.clientWidth, O = C.overflowY === "scroll" || k.overflowY === "scroll", L = C.overflowX === "scroll" || k.overflowX === "scroll", Q = Math.max(0, d.innerWidth - u.clientWidth), Z = Math.max(0, d.innerHeight - u.clientHeight), K = parseFloat(k.marginTop) + parseFloat(k.marginBottom), P = parseFloat(k.marginLeft) + parseFloat(k.marginRight), F = tc(s, u);
    if (v = HS(i), v) {
      s.style.scrollbarGutter = E, F.style.overflowY = "hidden", F.style.overflowX = "hidden";
      return;
    }
    Object.assign(s.style, {
      scrollbarGutter: E,
      overflowY: "hidden",
      overflowX: "hidden"
    }), (B || O) && (s.style.overflowY = "scroll"), (I || L) && (s.style.overflowX = "scroll"), Object.assign(u.style, {
      position: "relative",
      height: K || Z ? `calc(100dvh - ${K + Z}px)` : "100dvh",
      width: P || Q ? `calc(100vw - ${P + Q}px)` : "100vw",
      boxSizing: "border-box",
      // Assign the longhands that `cleanup` restores, so nothing is left behind.
      overflowY: "hidden",
      overflowX: "hidden",
      scrollBehavior: "unset"
    }), u.scrollTop = p, u.scrollLeft = y, s.setAttribute("data-base-ui-scroll-locked", ""), s.style.scrollBehavior = "unset";
  }
  function x() {
    Object.assign(s.style, w2), Object.assign(u.style, S2), v || (s.scrollTop = p, s.scrollLeft = y, s.removeAttribute("data-base-ui-scroll-locked"), s.style.scrollBehavior = _2);
  }
  function m() {
    x(), g.request(b);
  }
  b();
  const w = mt(d, "resize", m);
  return () => {
    g.cancel(), x(), typeof d.removeEventListener == "function" && w();
  };
}
class LS {
  constructor() {
    We(this, "lockCount", 0);
    We(this, "restore", null);
    We(this, "timeoutLock", Ur.create());
    We(this, "timeoutUnlock", Ur.create());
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
    const s = Gt(r), u = s.documentElement, d = s.body, p = Oa(u);
    if (E2(p, u, d)) {
      const v = new p.MutationObserver(() => {
        E2(p, u, d) || (v.disconnect(), this.restore = null, this.lock(r));
      }), g = {
        attributes: !0
      };
      v.observe(u, g), v.observe(d, g), this.restore = () => v.disconnect();
      return;
    }
    const y = Pu || !US(r);
    this.restore = y ? BS(r) : qS(r);
  }
}
const YS = new LS();
function VS(i = !0, r = null) {
  nt(() => {
    if (i)
      return YS.acquire(r);
  }, [i, r]);
}
function GS({
  store: i,
  parentContext: r,
  isDrawer: s
}) {
  const u = i.useState("open"), d = i.useState("mounted"), p = i.useState("disablePointerDismissal"), y = i.useState("modal"), v = i.useState("popupElement"), g = i.useState("floatingRootContext"), [b, x] = T.useState(0), [m, w] = T.useState(0), C = b === 0, k = H3(g, {
    outsidePressEvent() {
      return i.context.internalBackdropRef.current || i.context.backdropRef.current ? "intentional" : {
        mouse: y === "trap-focus" ? "sloppy" : "intentional",
        touch: "sloppy"
      };
    },
    outsidePress(q) {
      if (!i.context.outsidePressEnabledRef.current || "button" in q && q.button !== 0)
        return !1;
      if ("touches" in q) {
        if (q.type === "touchend") {
          if (q.changedTouches.length !== 1 || q.touches.length !== 0)
            return !1;
        } else if (q.touches.length !== 1)
          return !1;
      }
      const D = ni(q);
      if (C && !p) {
        if (y) {
          const E = i.context.internalBackdropRef.current, B = i.context.backdropRef.current;
          return E || B ? E === D || B === D || ct(D, v) && !D?.hasAttribute("data-base-ui-portal") : !0;
        }
        return !0;
      }
      return !1;
    },
    escapeKey: C
  });
  return VS(u && y === !0, v), i.useContextCallback("onNestedDialogOpen", (q, D) => {
    !i.select("open") && !i.select("mounted") || (x(q), w(D));
  }), nt(() => {
    !u && !d && (x(0), w(0));
  }, [u, d]), nt(() => (r?.onNestedDialogOpen && u && r.onNestedDialogOpen(b + 1, m + (s ? 1 : 0)), () => {
    r?.onNestedDialogOpen && u && r.onNestedDialogOpen(0, 0);
  }), [s, u, b, m, r]), W3(i, {
    // `enabled` is not passed to `useDismiss`, so its props are always defined,
    // and `trigger` is the same object as `reference`.
    activeTriggerProps: k.reference,
    inactiveTriggerProps: k.trigger,
    // DialogPopup and DrawerPopup spread `FOCUSABLE_POPUP_PROPS` directly, so
    // this only needs to carry the dismiss handlers.
    popupProps: k.floating,
    nestedOpenDialogCount: b,
    nestedOpenDrawerCount: m
  }), null;
}
const XS = {
  ...bS,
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
class QS extends Sy {
  constructor(s, u, d) {
    const p = new eS(), y = ZS(s, p, u, d);
    super(y, KS(p), XS);
    We(this, "setOpen", (s, u) => {
      u.preventUnmountOnClose = () => {
        this.set("preventUnmountingOnClose", !0);
      }, !s && u.trigger == null && this.state.activeTriggerId != null && (u.trigger = this.state.activeTriggerElement ?? void 0), this.context.onOpenChange?.(s, u), !u.isCanceled && (this.state.floatingRootContext.dispatchOpenChange(s, u), this.update(J3(this.state, s, u.trigger)));
    });
  }
}
function ZS(i, r, s, u = !1) {
  return {
    ...vS(r, s, u),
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
function KS(i) {
  return {
    popupRef: /* @__PURE__ */ T.createRef(),
    backdropRef: /* @__PURE__ */ T.createRef(),
    internalBackdropRef: /* @__PURE__ */ T.createRef(),
    outsidePressEnabledRef: {
      current: !0
    },
    triggerElements: i,
    onOpenChange: void 0,
    onOpenChangeComplete: void 0
  };
}
function JS(i, r) {
  const {
    children: s,
    open: u,
    defaultOpen: d = !1,
    onOpenChange: p,
    onOpenChangeComplete: y,
    disablePointerDismissal: v = !1,
    modal: g = !0,
    actionsRef: b,
    handle: x,
    triggerId: m,
    defaultTriggerId: w = null
  } = r, C = i === "drawer", k = g, q = v, D = "dialog", E = Zi(!0), B = E != null, I = {
    modal: k,
    disablePointerDismissal: q,
    nested: B,
    role: D
  }, O = Q3((F, ee) => new QS({
    open: d,
    openProp: u,
    activeTriggerId: w,
    triggerIdProp: m,
    ...I
  }, F, ee), !0);
  O.useControlledProp("openProp", u), O.useControlledProp("triggerIdProp", m), O.useSyncedValues(I), O.useContextCallback("onOpenChange", p), O.useContextCallback("onOpenChangeComplete", y);
  const L = O.useState("open"), Q = O.useState("mounted"), Z = O.useState("payload");
  P3(O, L), I3(O);
  const {
    forceUnmount: K
  } = F3(L, O);
  T.useImperativeHandle(b, () => ({
    unmount: K,
    close: () => O.setOpen(!1, ti(K4))
  }), [K, O]);
  const P = L || Q || x != null;
  return /* @__PURE__ */ c.jsxs(Kv.Provider, {
    value: O,
    children: [x && /* @__PURE__ */ c.jsx(Z3, {
      handle: x,
      store: O
    }), P && /* @__PURE__ */ c.jsx(GS, {
      store: O,
      parentContext: E?.context,
      isDrawer: C
    }), typeof s == "function" ? s({
      payload: Z
    }) : s]
  });
}
const $S = xy(function(r) {
  return JS("dialog", r);
}), IS = /* @__PURE__ */ T.forwardRef(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    id: y,
    ...v
  } = r, g = Zi(), b = z0(y);
  return g.useSyncedValueWithCleanup("titleElementId", b), Qi("h2", r, {
    ref: s,
    props: [{
      id: b
    }, v]
  });
});
function FS(i) {
  const r = T.useRef(""), s = T.useCallback((d) => {
    d.defaultPrevented || (r.current = d.pointerType, i(d, d.pointerType));
  }, [i]);
  return {
    onClick: T.useCallback((d) => {
      if (d.detail === 0) {
        i(d, "keyboard");
        return;
      }
      "pointerType" in d ? i(d, d.pointerType) : i(d, r.current), r.current = "";
    }, [i]),
    onPointerDown: s
  };
}
function WS(i, r) {
  const s = bt((p, y) => {
    (typeof i == "function" ? i() : i) || r(y || // On iOS Safari, the hitslop around touch targets means tapping outside an element's
    // bounds does not fire `pointerdown` but does fire `mousedown`. The `interactionType`
    // will be "" in that case.
    (Pu ? "touch" : ""));
  }), {
    onClick: u,
    onPointerDown: d
  } = FS(s);
  return T.useMemo(() => ({
    onClick: u,
    onPointerDown: d
  }), [u, d]);
}
const PS = oS(function(r, s) {
  const {
    render: u,
    className: d,
    style: p,
    disabled: y = !1,
    nativeButton: v = !0,
    id: g,
    payload: b,
    handle: x,
    ...m
  } = r, w = Zi(!0), k = xS(x) ?? w;
  if (!k)
    throw new Error($u(79));
  const q = z0(g), D = k.useState("floatingRootContext"), E = k.useState("isOpenedByTrigger", q), B = k.useState("triggerPopupId", q), I = T.useRef(null), {
    registerTrigger: O,
    isMountedByThisTrigger: L
  } = $3(q, I, k, {
    payload: b
  }), {
    getButtonProps: Q,
    buttonRef: Z
  } = S0({
    disabled: y,
    native: v
  }), K = R3(D), P = WS(() => k.select("open"), (se) => {
    k.set("openMethod", se);
  }), F = {
    disabled: y,
    open: E
  }, ee = k.useState("triggerProps", L);
  return Qi("button", r, {
    state: F,
    ref: [Z, s, O, I],
    props: [K.reference, ee, P, {
      [hy]: "",
      id: q,
      "aria-haspopup": "dialog",
      "aria-expanded": E,
      "aria-controls": B
    }, m, Q],
    stateAttributesMapping: L4
  });
}), Ty = T.createContext(void 0), zy = () => T.useContext(Ty);
function e5({ children: i }) {
  const r = zy();
  return r ? Wo.createPortal(i, r) : i;
}
function ja({ ...i }) {
  return /* @__PURE__ */ c.jsx($S, { "data-slot": "sheet", ...i });
}
function t5({ ...i }) {
  return /* @__PURE__ */ c.jsx(PS, { "data-slot": "sheet-trigger", ...i });
}
function n5({ ...i }) {
  const r = zy();
  return /* @__PURE__ */ c.jsx(DS, { "data-slot": "sheet-portal", ...i, container: r });
}
function a5({ className: i, ...r }) {
  return /* @__PURE__ */ c.jsx(
    V4,
    {
      "data-slot": "sheet-overlay",
      className: $t(
        "fixed inset-0 z-50 bg-background/60 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 ",
        i
      ),
      ...r
    }
  );
}
function Aa({
  className: i,
  children: r,
  side: s = "right",
  showCloseButton: u = !0,
  ...d
}) {
  return /* @__PURE__ */ c.jsxs(n5, { children: [
    /* @__PURE__ */ c.jsx(a5, {}),
    /* @__PURE__ */ c.jsxs(
      kS,
      {
        "data-slot": "sheet-content",
        "data-side": s,
        className: $t(
          "fixed z-50 flex flex-col gap-4 overflow-hidden rounded-3xl border border-border bg-popover bg-clip-padding text-sm text-popover-foreground shadow-[0_16px_40px_-12px_rgb(0_0_0/0.2)] transition-[transform,opacity] duration-300 motion-reduce:transition-none ease-[cubic-bezier(0.32,0.72,0,1)] dark:shadow-[0_24px_64px_-16px_rgb(0_0_0/0.7)] data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-2 data-[side=bottom]:bottom-2 data-[side=bottom]:h-auto data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-2 data-[side=left]:left-2 data-[side=left]:w-3/4 data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-2 data-[side=right]:right-2 data-[side=right]:w-3/4 data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-2 data-[side=top]:top-2 data-[side=top]:h-auto data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
          i
        ),
        ...d,
        children: [
          r,
          u && /* @__PURE__ */ c.jsxs(
            J4,
            {
              "data-slot": "sheet-close",
              render: /* @__PURE__ */ c.jsx(
                Ye,
                {
                  variant: "secondary",
                  className: "absolute top-5 right-5",
                  size: "icon-sm"
                }
              ),
              children: [
                /* @__PURE__ */ c.jsx(
                  sw,
                  {}
                ),
                /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function Al({ className: i, ...r }) {
  return /* @__PURE__ */ c.jsx(
    "div",
    {
      "data-slot": "sheet-header",
      className: $t("flex flex-col gap-1 p-6 pr-16 pb-0", i),
      ...r
    }
  );
}
function Ol({ className: i, ...r }) {
  return /* @__PURE__ */ c.jsx(
    IS,
    {
      "data-slot": "sheet-title",
      className: $t(
        "font-heading text-xl leading-tight font-normal tracking-tight text-foreground",
        i
      ),
      ...r
    }
  );
}
function kl({
  className: i,
  ...r
}) {
  return /* @__PURE__ */ c.jsx(
    I4,
    {
      "data-slot": "sheet-description",
      className: $t("text-sm text-muted-foreground", i),
      ...r
    }
  );
}
const Ou = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
function i5(i) {
  const r = i.length, s = [];
  for (let p = 0; p < r - 1; p++)
    s.push((i[p + 1][1] - i[p][1]) / (i[p + 1][0] - i[p][0]));
  const u = i.map((p, y) => {
    if (y === 0) return s[0];
    if (y === r - 1) return s[r - 2];
    const v = s[y - 1], g = s[y];
    return v * g <= 0 ? 0 : 2 * v * g / (v + g);
  });
  let d = `M${i[0][0]} ${i[0][1]}`;
  for (let p = 0; p < r - 1; p++) {
    const [y, v] = i[p], [g, b] = i[p + 1], x = (g - y) / 3;
    d += ` C${y + x} ${v + u[p] * x} ${g - x} ${b - u[p + 1] * x} ${g} ${b}`;
  }
  return d;
}
function l5({
  data: i,
  variant: r = "area",
  grid: s = !1,
  activeIndex: u,
  label: d = "Trend",
  className: p,
  ...y
}) {
  const v = T.useId().replace(/[^a-zA-Z0-9_-]/g, ""), g = i.length === 1 ? [i[0], i[0]] : i, b = Math.min(...g), x = Math.max(...g), m = x - b || 1, w = 10, C = r === "area" ? 96 : 90, k = g.map(
    (B, I) => [
      I / (g.length - 1) * 100,
      w + (1 - (B - b) / m) * (C - w)
    ]
  ), q = g.length > 1 ? i5(k) : "", D = u !== void 0 ? k[u] : void 0, E = i.length > 0 ? `${d}: ${Ou.format(i[0])} to ${Ou.format(i[i.length - 1])}, low ${Ou.format(b)}, high ${Ou.format(x)}` : `${d}: no data`;
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      "data-slot": "sparkline",
      role: "img",
      "aria-label": E,
      className: $t("relative h-20 w-full", p),
      ...y,
      children: [
        s ? /* @__PURE__ */ c.jsx(
          "div",
          {
            "aria-hidden": !0,
            "data-slot": "sparkline-grid",
            className: "absolute inset-0 bg-[radial-gradient(circle,var(--muted-foreground)_1px,transparent_1.5px)] bg-size-[16px_16px] opacity-35"
          }
        ) : null,
        q ? /* @__PURE__ */ c.jsxs(
          "svg",
          {
            "aria-hidden": !0,
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            className: "absolute inset-0 size-full overflow-visible",
            children: [
              /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsxs("linearGradient", { id: `${v}-fill`, x1: "0", x2: "0", y1: "0", y2: "1", children: [
                /* @__PURE__ */ c.jsx("stop", { offset: "0", stopColor: "var(--primary)", stopOpacity: "0.45" }),
                /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "var(--primary)", stopOpacity: "0" })
              ] }) }),
              r === "area" ? /* @__PURE__ */ c.jsx("path", { d: `${q} L100 100 L0 100 Z`, fill: `url(#${v}-fill)` }) : null,
              /* @__PURE__ */ c.jsx(
                "path",
                {
                  d: q,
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
        D ? /* @__PURE__ */ c.jsx(
          "span",
          {
            "aria-hidden": !0,
            "data-slot": "sparkline-active-point",
            className: "absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-primary/25",
            style: { left: `${D[0]}%`, top: `${D[1]}%` }
          }
        ) : null
      ]
    }
  );
}
const Cy = 300 * 1e3, Xd = /* @__PURE__ */ new Map();
function r5(i) {
  const r = Xd.get(i);
  if (r && r.expires > Date.now()) return r.promise;
  const s = zl({
    type: "history/history_during_period",
    start_time: new Date(Date.now() - 1440 * 60 * 1e3).toISOString(),
    end_time: (/* @__PURE__ */ new Date()).toISOString(),
    entity_ids: [i],
    minimal_response: !0,
    no_attributes: !0
  }).then((u) => u[i] ?? []).catch((u) => {
    throw Xd.delete(i), u;
  });
  return Xd.set(i, { expires: Date.now() + Cy, promise: s }), s;
}
function o5(i) {
  const [r, s] = T.useState();
  return T.useEffect(() => {
    let u = !0;
    const d = () => {
      r5(i).then((y) => {
        u && s({ entityId: i, points: y });
      }).catch(() => {
        u && s({ entityId: i, points: [], error: "History is unavailable" });
      });
    };
    d();
    const p = setInterval(d, Cy);
    return () => {
      u = !1, clearInterval(p);
    };
  }, [i]), r?.entityId === i ? r : void 0;
}
const Ze = (i) => !i || ["unknown", "unavailable"].includes(i.state), Pn = (i, r) => r?.title ?? i?.attributes.friendly_name ?? r?.entity ?? "Missing entity", Ln = (i) => {
  const s = { MiddleTop1: "Upper‑middle", MiddleTop2: "Middle‑upper", MiddleBottom2: "Middle‑lower", MiddleBottom1: "Lower‑middle", heat_cool: "Auto", fan_only: "Fan only", not_home: "Away" }[i] ?? i.replaceAll("-", " ").replace(/([a-z])([A-Z])/g, "$1 $2").replaceAll("_", "‑").toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}, ei = (i, r = 0) => Number.isFinite(Number(i)) ? Number(i) : r, xt = (i, r = 1) => new Intl.NumberFormat(void 0, { maximumFractionDigits: r }).format(ei(i)), o0 = (i) => Array.isArray(i) ? i.filter((r) => typeof r == "string") : [], Ml = T.memo(function({ widget: r }) {
  return /* @__PURE__ */ c.jsxs("article", { "data-widget-id": r.id, className: "entity-tile missing-entity is-unavailable", style: Cl[r.accent], children: [
    /* @__PURE__ */ c.jsx(q2, { className: "size-5" }),
    /* @__PURE__ */ c.jsx("p", { children: "Unavailable" }),
    /* @__PURE__ */ c.jsx("code", { children: r.entity })
  ] });
});
function Po(i) {
  if (!i) return [];
  const r = jv(), s = r?.entities.find((g) => g.entity_id === i)?.device_id;
  if (s) return r.entities.filter((g) => g.device_id === s).map((g) => g.entity_id);
  const u = i.split(".")[1] ?? "", d = u.replace(/_ac$/, "").split("_"), p = d.length / 2, y = Number.isInteger(p) && d.slice(0, p).join("_") === d.slice(p).join("_") ? d.slice(0, p).join("_") : d.join("_"), v = i.startsWith("climate.") ? `${y}_ac` : u;
  return Object.keys(ft.getHass().states).filter((g) => g.split(".")[1]?.startsWith(v));
}
const Ny = T.memo(function({ id: r }) {
  const s = o5(r);
  return /* @__PURE__ */ c.jsxs("div", { className: "history-reading", children: [
    /* @__PURE__ */ c.jsx(l5, { data: s?.points.map((u) => Number(u.s)).filter(Number.isFinite) ?? [], label: "Last 24 hours", className: "h-14" }),
    /* @__PURE__ */ c.jsx("span", { className: "text-xs text-muted-foreground", children: s?.error ?? (s ? "Last 24 hours" : "Loading history…") })
  ] });
}), jy = T.memo(function({ id: r }) {
  const s = ea(r);
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(Al, { children: [
      /* @__PURE__ */ c.jsx(Ol, { children: s?.attributes.friendly_name ?? r }),
      /* @__PURE__ */ c.jsxs(kl, { children: [
        r,
        " · ",
        Ze(s) ? "Unavailable" : Ln(s.state)
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("dl", { className: "attribute-list", children: Object.entries(s?.attributes ?? {}).map(([u, d]) => /* @__PURE__ */ c.jsxs("div", { children: [
      /* @__PURE__ */ c.jsx("dt", { children: Ln(u) }),
      /* @__PURE__ */ c.jsx("dd", { children: typeof d == "object" ? JSON.stringify(d) : String(d) })
    ] }, u)) })
  ] });
});
function Ma({ widget: i, children: r, className: s = "", detail: u = !1, openOnTap: d = !1, accent: p }) {
  const [y, v] = T.useState(!1), g = T.useRef(void 0);
  T.useEffect(() => () => clearTimeout(g.current?.timer), []);
  const b = () => {
    clearTimeout(g.current?.timer);
  };
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(
      "article",
      {
        "data-widget-id": i.id,
        "data-size": i.size,
        className: `entity-tile ${s}`,
        style: Cl[p ?? i.accent],
        onPointerDown: (x) => {
          if (clearTimeout(g.current?.timer), g.current = void 0, !u || x.button !== 0 || x.target.closest("[data-no-detail]")) return;
          const m = { x: x.clientX, y: x.clientY, fired: !1, timer: void 0 };
          m.timer = setTimeout(() => {
            m.fired = !0, v(!0);
          }, 450), g.current = m;
        },
        onPointerMove: (x) => {
          g.current && Math.hypot(x.clientX - g.current.x, x.clientY - g.current.y) > 8 && (b(), g.current.fired = !0);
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
          g.current?.fired && (x.preventDefault(), x.stopPropagation(), g.current = void 0);
        },
        children: [
          r,
          u && i.size !== "s" && /* @__PURE__ */ c.jsx("button", { className: "detail-link", "aria-label": `Details for ${i.title ?? i.entity}`, "data-no-detail": !0, onClick: () => v(!0), children: "Details" })
        ]
      }
    ),
    u && /* @__PURE__ */ c.jsx(ja, { open: y, onOpenChange: v, children: /* @__PURE__ */ c.jsx(Aa, { side: "bottom", className: "settings-sheet", style: Cl[i.accent], children: /* @__PURE__ */ c.jsx(jy, { id: i.entity ?? "" }) }) })
  ] });
}
function s5(i) {
  const r = jv()?.areas.find((s) => i.toLowerCase().startsWith(`${s.name.toLowerCase()} `));
  return r ? i.slice(r.name.length + 1) : i;
}
function es({ widget: i, icon: r, name: s, state: u, on: d = !1, missing: p = !1, pending: y = !1, disabled: v = !1, onClick: g, accent: b, className: x = "" }) {
  const m = i.title ?? s5(s);
  return /* @__PURE__ */ c.jsx(Ma, { widget: i, detail: !0, openOnTap: !g, accent: b, className: `pill-tile ${x} ${d ? "is-on" : ""} ${p ? "is-unavailable" : ""}`, children: /* @__PURE__ */ c.jsxs("button", { className: "pill-action", "aria-label": `${s}: ${u}`, "aria-pressed": g ? d : void 0, "aria-busy": y, disabled: v, onClick: g, children: [
    /* @__PURE__ */ c.jsx("span", { className: "pill-icon", children: r }),
    /* @__PURE__ */ c.jsxs("span", { className: "pill-copy", children: [
      /* @__PURE__ */ c.jsx("span", { className: "pill-name", title: s, children: m }),
      /* @__PURE__ */ c.jsx("span", { className: "pill-state", children: p ? "Unavailable" : u })
    ] })
  ] }) });
}
function u5({ children: i, icon: r, className: s, ...u }) {
  return /* @__PURE__ */ c.jsxs("div", { ...u, "data-slot": "glass-toast", className: $t("kit-glass-toast", s), children: [
    /* @__PURE__ */ c.jsx("span", { className: "toast-icon", "aria-hidden": !0, children: r ?? /* @__PURE__ */ c.jsx(D2, { className: "size-5" }) }),
    /* @__PURE__ */ c.jsx("span", { className: "min-w-0", children: i })
  ] });
}
let s0 = "", T2;
const Xu = /* @__PURE__ */ new Set();
function ta(i) {
  s0 = i, Xu.forEach((r) => r()), clearTimeout(T2), T2 = setTimeout(() => {
    s0 = "", Xu.forEach((r) => r());
  }, 6e3);
}
function c5() {
  const i = T.useSyncExternalStore((r) => (Xu.add(r), () => {
    Xu.delete(r);
  }), () => s0);
  return /* @__PURE__ */ c.jsx(e5, { children: /* @__PURE__ */ c.jsx("div", { role: "status", "aria-live": "polite", className: i ? "toast" : "sr-only", children: i && /* @__PURE__ */ c.jsx(u5, { icon: /* @__PURE__ */ c.jsx(Gx, { className: "size-5" }), children: i }) }) });
}
const f5 = /* @__PURE__ */ new Set(["light", "switch", "input_boolean", "automation", "fan"]);
function ts(i) {
  const r = ea(i), [s, u] = T.useState(), d = s && s.source === r, p = d ? s.on : r?.state === "on", y = i.split(".")[0], v = f5.has(y) && !!r && !["unavailable", "unknown"].includes(r.state);
  async function g() {
    if (!(!v || d)) {
      u({ source: r, on: !p });
      try {
        await jl(y, p ? "turn_off" : "turn_on", {}, { entity_id: i });
      } catch {
        u(void 0), ta(`Could not update ${r.attributes.friendly_name ?? i}. Try again.`);
      }
    }
  }
  return { entity: r, on: p, pending: !!d, canToggle: v, toggle: g };
}
function d5({ value: i, onValueChange: r, onValueCommitted: s, min: u = 0, max: d = 100, className: p, ...y }) {
  return /* @__PURE__ */ c.jsx("input", { ...y, type: "range", "data-slot": "slider", min: u, max: d, value: i[0], className: $t("kit-slider", p), style: { backgroundSize: `${Math.max(0, Math.min(100, (i[0] - Number(u)) / (Number(d) - Number(u)) * 100))}% 6px` }, onChange: (v) => r([v.currentTarget.valueAsNumber]), onPointerUp: (v) => s?.([v.currentTarget.valueAsNumber]), onKeyUp: (v) => s?.([v.currentTarget.valueAsNumber]) });
}
function p5({ checked: i, onCheckedChange: r, className: s, size: u = "default", ...d }) {
  return /* @__PURE__ */ c.jsx("button", { ...d, type: "button", role: "switch", "aria-checked": i, "data-slot": "switch", "data-size": u, className: $t("kit-switch", s), onClick: () => r(!i), children: /* @__PURE__ */ c.jsx("span", { "data-slot": "switch-thumb" }) });
}
const h5 = T.memo(function({ id: r }) {
  const { entity: s, on: u, canToggle: d, toggle: p, pending: y } = ts(r);
  return /* @__PURE__ */ c.jsxs("div", { className: "control-row", children: [
    /* @__PURE__ */ c.jsxs("span", { className: "min-w-0", children: [
      /* @__PURE__ */ c.jsx("span", { className: "block truncate", children: (s?.attributes.friendly_name ?? r).replace(/.*AC /, "") }),
      /* @__PURE__ */ c.jsx("small", { children: Ze(s) ? "Unavailable" : y ? "Updating…" : u ? "On" : "Off" })
    ] }),
    /* @__PURE__ */ c.jsx(p5, { "aria-label": Pn(s), checked: u, disabled: !d || y, onCheckedChange: () => {
      p();
    } })
  ] });
});
function m5({ id: i, brightness: r }) {
  const [s, u] = T.useState(r), d = (p) => {
    jl("light", "turn_on", { brightness: Math.round(p[0] * 255 / 100) }, { entity_id: i }).catch(() => {
      u(r), ta("Could not change brightness. Try again.");
    });
  };
  return /* @__PURE__ */ c.jsxs("label", { className: "brightness", "data-no-detail": !0, children: [
    /* @__PURE__ */ c.jsxs("span", { children: [
      "Brightness ",
      /* @__PURE__ */ c.jsxs("span", { className: "tabular-nums", children: [
        Math.round(s),
        "%"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(d5, { "aria-label": "Brightness", min: 1, max: 100, value: [s], onValueChange: (p) => u(p[0]), onValueCommitted: d })
  ] });
}
const Vo = T.memo(function({ widget: r }) {
  const { entity: s, on: u, pending: d, canToggle: p, toggle: y } = ts(r.entity ?? "");
  r.id;
  const v = Pn(s, r), g = Ze(s), b = g ? "Unavailable" : d ? "Updating…" : u ? "On" : "Off", x = s?.attributes.brightness, m = r.type === "light" && (typeof x == "number" || Array.isArray(s?.attributes.supported_color_modes) && s.attributes.supported_color_modes.some((C) => !["onoff", "unknown"].includes(String(C)))), w = r.type === "automation";
  return s ? r.size === "s" && !w ? /* @__PURE__ */ c.jsx(es, { widget: r, icon: /* @__PURE__ */ c.jsx(Gi, { name: s.attributes.icon ?? r.type }), name: v, state: b, on: u, missing: g, pending: d, disabled: !p || d, onClick: () => {
    y();
  } }) : /* @__PURE__ */ c.jsxs(Ma, { widget: r, detail: !0, className: `${u ? "is-on" : ""} ${g ? "is-unavailable" : ""} ${w ? "automation-tile" : ""}`, children: [
    /* @__PURE__ */ c.jsxs("button", { className: "tile-action", disabled: !p || d, "aria-pressed": u, "aria-label": `${v}: ${u ? "on" : "off"}`, "aria-busy": d, onClick: () => {
      y();
    }, children: [
      /* @__PURE__ */ c.jsxs("div", { className: "tile-top", children: [
        /* @__PURE__ */ c.jsx("span", { className: "tile-icon", children: /* @__PURE__ */ c.jsx(Gi, { name: s?.attributes.icon ?? r.type }) }),
        /* @__PURE__ */ c.jsx("span", { className: "state-pill", children: b })
      ] }),
      /* @__PURE__ */ c.jsx("h3", { className: "tile-name", title: v, children: v }),
      r.size !== "s" && !w && /* @__PURE__ */ c.jsx("p", { className: "tile-value font-light tabular-nums", children: b }),
      !s && /* @__PURE__ */ c.jsx("p", { className: "entity-id", children: r.entity })
    ] }),
    r.size === "l" && !g && /* @__PURE__ */ c.jsxs("div", { className: "entity-extra", children: [
      /* @__PURE__ */ c.jsx("span", { children: r.entity }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        "Changed ",
        new Date(s.last_changed).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
      ] })
    ] }),
    m && !g && u && r.size !== "s" && /* @__PURE__ */ c.jsx(m5, { id: r.entity, brightness: typeof x == "number" ? x * 100 / 255 : 100 }, String(x))
  ] }) : /* @__PURE__ */ c.jsx(Ml, { widget: r });
}), Ay = T.createContext({ value: [], change: () => {
}, multiple: !1 });
function g5({ value: i, onValueChange: r, multiple: s = !1, children: u, className: d, ...p }) {
  return /* @__PURE__ */ c.jsx(Ay, { value: { value: i, change: r, multiple: s }, children: /* @__PURE__ */ c.jsx("div", { role: "group", "data-slot": "toggle-group", className: $t("kit-toggle-group", d), ...p, children: u }) });
}
function v5({ value: i, children: r, ...s }) {
  const u = T.useContext(Ay), d = u.value.includes(i);
  return /* @__PURE__ */ c.jsx("button", { ...s, type: "button", "data-slot": "toggle-group-item", "aria-pressed": d, onClick: () => u.change(u.multiple ? d ? u.value.filter((p) => p !== i) : [...u.value, i] : [i]), children: r });
}
const Qd = /* @__PURE__ */ new Map(), y5 = { heat: "amber", cool: "blue", dry: "green", fan_only: "green" }, b5 = { heat: Kx, cool: aw, dry: K2, fan_only: Zx, heat_cool: Jo, off: Go };
function Oy({ mode: i }) {
  const r = b5[i] ?? Jo;
  return /* @__PURE__ */ c.jsx(r, { "aria-hidden": !0, className: "size-4", strokeWidth: 1.6 });
}
function u0(i, r, s, u) {
  return Number(Math.max(r, Math.min(s, r + Math.round((i - r) / u) * u)).toFixed(3));
}
function x5(i, r, s, u) {
  const d = Math.atan2(i, -r) * 180 / Math.PI, p = Math.max(-135, Math.min(135, d));
  return s + (p + 135) / 270 * (u - s);
}
function w5({ value: i, min: r, max: s, step: u, disabled: d, onChange: p }) {
  const y = T.useRef(!1), v = 82, g = (q) => ({ x: 110 + v * Math.sin(q * Math.PI / 180), y: 110 - v * Math.cos(q * Math.PI / 180) }), b = g(-135), x = g(135), m = `M${b.x} ${b.y} A${v} ${v} 0 1 1 ${x.x} ${x.y}`, w = Math.max(0, Math.min(1, (i - r) / (s - r))), C = g(-135 + w * 270), k = (q) => {
    const D = q.currentTarget.getBoundingClientRect();
    p(u0(x5((q.clientX - D.left) / D.width * 220 - 110, (q.clientY - D.top) / D.height * 220 - 110, r, s), r, s, u));
  };
  return /* @__PURE__ */ c.jsxs("div", { className: "climate-dial", children: [
    /* @__PURE__ */ c.jsxs(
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
        onPointerDown: (q) => {
          d || q.button !== 0 || (y.current = !0, q.currentTarget.setPointerCapture(q.pointerId), k(q));
        },
        onPointerMove: (q) => {
          y.current && k(q);
        },
        onPointerUp: (q) => {
          y.current = !1, q.currentTarget.hasPointerCapture(q.pointerId) && q.currentTarget.releasePointerCapture(q.pointerId);
        },
        onPointerCancel: () => {
          y.current = !1;
        },
        onLostPointerCapture: () => {
          y.current = !1;
        },
        onKeyDown: (q) => {
          d || ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft", "Home", "End"].includes(q.key) && (q.preventDefault(), p(q.key === "Home" ? r : q.key === "End" ? s : u0(i + (["ArrowUp", "ArrowRight"].includes(q.key) ? u : -u), r, s, u)));
        },
        children: [
          /* @__PURE__ */ c.jsx("path", { d: m, fill: "none", stroke: "var(--track)", strokeWidth: "13", strokeLinecap: "round" }),
          w > 0 && /* @__PURE__ */ c.jsx("path", { d: m, fill: "none", stroke: "var(--primary)", strokeWidth: "13", strokeLinecap: "round", pathLength: "1", strokeDasharray: `${w} 1` }),
          /* @__PURE__ */ c.jsx("circle", { cx: C.x, cy: C.y, r: "11", fill: "var(--foreground)", stroke: "var(--primary)", strokeWidth: "4" })
        ]
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: "dial-label", "aria-hidden": !0, children: [
      /* @__PURE__ */ c.jsxs("span", { children: [
        xt(i),
        /* @__PURE__ */ c.jsx("small", { children: "°" })
      ] }),
      /* @__PURE__ */ c.jsx("p", { children: "Target temperature" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "dial-limits", children: [
      /* @__PURE__ */ c.jsxs("span", { children: [
        r,
        "°"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        s,
        "°"
      ] })
    ] })
  ] });
}
function ky(i) {
  const r = i?.attributes ?? {}, s = ei(r.temperature, 22), u = ei(r.min_temp, 16), d = ei(r.max_temp, 30), p = Math.max(0.1, ei(r.target_temp_step, 0.5)), [y, v] = T.useState(), g = y?.source === s ? y.value : s, b = T.useRef(void 0), x = T.useRef(0), m = Ze(i);
  return T.useEffect(() => () => {
    clearTimeout(b.current), x.current++;
  }, []), { value: g, min: u, max: d, step: p, disabled: m, change: (C) => {
    const k = u0(C, u, d, p), q = ++x.current;
    v({ source: s, value: k }), clearTimeout(b.current), b.current = setTimeout(() => {
      jl("climate", "set_temperature", { temperature: k }, { entity_id: i?.entity_id }).catch(() => {
        x.current === q && v(void 0), ta("Could not change the temperature. Try again.");
      });
    }, 500);
  } };
}
function S5({ control: i }) {
  const { value: r, min: s, max: u, step: d, disabled: p, change: y } = i;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(w5, { value: r, min: s, max: u, step: d, disabled: p, onChange: y }),
    /* @__PURE__ */ c.jsxs("div", { className: "temperature-buttons", children: [
      /* @__PURE__ */ c.jsx(Ye, { variant: "secondary", size: "icon", "aria-label": `Decrease temperature by ${d}`, disabled: p || r <= s, onClick: () => y(r - d), children: /* @__PURE__ */ c.jsx(lv, {}) }),
      /* @__PURE__ */ c.jsxs("span", { className: "text-sm text-muted-foreground", children: [
        d,
        "° steps"
      ] }),
      /* @__PURE__ */ c.jsx(Ye, { variant: "secondary", size: "icon", "aria-label": `Increase temperature by ${d}`, disabled: p || r >= u, onClick: () => y(r + d), children: /* @__PURE__ */ c.jsx(Dr, {}) })
    ] })
  ] });
}
function c0({ id: i, temperature: r }) {
  const s = ea(i), u = Po(i), d = u.find((b) => b.startsWith("sensor.") && b.endsWith("_ac_energy_current")), p = ea(d ?? ""), y = s?.attributes ?? {}, v = Ze(s), g = (b, x, m) => {
    jl("climate", b, { [x]: m }, { entity_id: i }).catch(() => ta("Could not update climate controls. Try again."));
  };
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(Al, { children: [
      /* @__PURE__ */ c.jsx(Ol, { children: Pn(s) }),
      /* @__PURE__ */ c.jsx(kl, { children: v ? "Unavailable" : `Room ${xt(y.current_temperature)}° · ${Ln(s.state)}` })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "climate-controls", children: [
      s && /* @__PURE__ */ c.jsx(S5, { control: r }),
      /* @__PURE__ */ c.jsxs("fieldset", { disabled: v, children: [
        /* @__PURE__ */ c.jsx("legend", { children: "Mode" }),
        /* @__PURE__ */ c.jsx(g5, { "aria-label": "HVAC mode", value: [s?.state ?? "off"], onValueChange: (b) => {
          b[0] && g("set_hvac_mode", "hvac_mode", b[0]);
        }, children: o0(y.hvac_modes).map((b) => /* @__PURE__ */ c.jsxs(v5, { value: b, children: [
          /* @__PURE__ */ c.jsx(Oy, { mode: b }),
          Ln(b)
        ] }, b)) })
      ] }),
      ["fan", "swing", "swing_horizontal"].map((b) => {
        const x = o0(y[`${b}_modes`]);
        return x.length ? /* @__PURE__ */ c.jsxs("label", { className: "control-row", children: [
          /* @__PURE__ */ c.jsx("span", { children: b === "fan" ? "Fan speed" : b === "swing" ? "Vertical swing" : "Horizontal swing" }),
          /* @__PURE__ */ c.jsx(E0, { "aria-label": b === "fan" ? "Fan speed" : b === "swing" ? "Vertical swing" : "Horizontal swing", disabled: v, value: String(y[`${b}_mode`] ?? ""), onChange: (m) => g(`set_${b}_mode`, `${b}_mode`, m.target.value), children: x.map((m) => /* @__PURE__ */ c.jsx("option", { value: m, children: Ln(m) }, m)) })
        ] }, b) : null;
      }),
      u.filter((b) => b.startsWith("switch.")).map((b) => /* @__PURE__ */ c.jsx(h5, { id: b }, b)),
      d && /* @__PURE__ */ c.jsxs("p", { className: "live-power", children: [
        "Live power ",
        /* @__PURE__ */ c.jsx("span", { children: Ze(p) ? "Unavailable" : `${xt(p?.state)} W` })
      ] })
    ] })
  ] });
}
const _5 = T.memo(function({ widget: r }) {
  const s = ea(r.entity ?? ""), u = ky(s), d = Po(r.entity ?? ""), p = Hr(r.size === "l" ? d.filter((I) => I.endsWith("_ac_energy_current")) : []), [y, v] = T.useState(!1), [g, b] = T.useState(), [x, m] = T.useState(!1);
  r.id;
  const w = Pn(s, r), C = g && g.source === s ? g.mode : s?.state ?? "off", k = Ze(s);
  T.useEffect(() => {
    s && !Ze(s) && s.state !== "off" && Qd.set(s.entity_id, s.state);
  }, [s]);
  const q = async () => {
    if (x || k) return;
    const I = o0(s?.attributes.hvac_modes), O = Qd.get(r.entity) ?? "cool", L = C === "off" ? I.includes(O) ? O : I.find((Q) => Q !== "off") ?? "cool" : "off";
    C !== "off" && Qd.set(r.entity, C), m(!0), b({ source: s, mode: L });
    try {
      await jl("climate", "set_hvac_mode", { hvac_mode: L }, { entity_id: r.entity });
    } catch {
      b(void 0), ta(`Could not update ${w}. Try again.`);
    } finally {
      m(!1);
    }
  };
  if (!s) return /* @__PURE__ */ c.jsx(Ml, { widget: r });
  const D = r.accent === "auto" ? y5[C] ?? "auto" : r.accent, E = C === "off" ? s.attributes.current_temperature : s.attributes.temperature ?? s.attributes.current_temperature, B = E == null ? "—" : xt(E);
  return r.size === "s" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(es, { widget: r, className: "climate-tile", accent: D, name: w, icon: /* @__PURE__ */ c.jsxs("span", { className: "tabular-nums", children: [
      k ? "—" : B,
      "°"
    ] }), state: k ? "Unavailable" : C === "off" ? "Off" : `${Ln(C)} · ${B}°`, on: !k && C !== "off", missing: k, onClick: () => v(!0) }),
    /* @__PURE__ */ c.jsx(ja, { open: y, onOpenChange: v, children: /* @__PURE__ */ c.jsx(Aa, { side: "bottom", className: "settings-sheet", style: Cl[D], children: y && /* @__PURE__ */ c.jsx(c0, { id: r.entity ?? "", temperature: u }) }) })
  ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(Ma, { widget: r, detail: !0, accent: D, className: `climate-tile ${C === "off" ? "is-off" : "is-on"} ${k ? "is-unavailable" : ""}`, children: [
      /* @__PURE__ */ c.jsxs("button", { className: "tile-action", "aria-label": `Open ${w} climate controls`, onClick: () => v(!0), children: [
        /* @__PURE__ */ c.jsxs("div", { className: "tile-top", children: [
          /* @__PURE__ */ c.jsx("span", { className: "tile-icon", children: C === "off" ? /* @__PURE__ */ c.jsx(Jo, { "aria-hidden": !0, className: "size-4", strokeWidth: 1.6 }) : /* @__PURE__ */ c.jsx(Oy, { mode: C }) }),
          /* @__PURE__ */ c.jsx("span", { className: "state-pill", children: k ? "Unavailable" : Ln(C) })
        ] }),
        /* @__PURE__ */ c.jsx("h3", { className: "tile-name", title: w, children: w }),
        /* @__PURE__ */ c.jsxs("div", { className: "tile-value font-light tabular-nums", children: [
          k ? "—" : xt(s?.attributes.current_temperature),
          /* @__PURE__ */ c.jsx("small", { children: "°C" })
        ] }),
        C !== "off" && !k && /* @__PURE__ */ c.jsxs("p", { className: "target-temperature", children: [
          "→ ",
          xt(s?.attributes.temperature),
          "° ",
          /* @__PURE__ */ c.jsx("span", { children: "target" })
        ] }),
        r.size === "l" && /* @__PURE__ */ c.jsxs("div", { className: "climate-secondary", children: [
          /* @__PURE__ */ c.jsxs("span", { children: [
            "Fan · ",
            Ln(String(s?.attributes.fan_mode ?? "Auto"))
          ] }),
          p.map((I) => /* @__PURE__ */ c.jsx("span", { children: Ze(I) ? "Unavailable" : `${xt(I?.state)} W` }, I?.entity_id))
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("button", { className: "climate-power", disabled: k || x, "aria-label": `${C === "off" ? "Turn on" : "Turn off"} ${w}`, "aria-pressed": C !== "off", onClick: () => {
        q();
      }, children: /* @__PURE__ */ c.jsx(Go, { className: "size-5" }) })
    ] }),
    /* @__PURE__ */ c.jsx(ja, { open: y, onOpenChange: v, children: /* @__PURE__ */ c.jsx(Aa, { side: "bottom", className: "settings-sheet", style: Cl[D], children: y && /* @__PURE__ */ c.jsx(c0, { id: r.entity ?? "", temperature: u }) }) })
  ] });
});
function E5({ id: i, open: r, onOpenChange: s }) {
  const u = ea(i), d = ky(u);
  return /* @__PURE__ */ c.jsx(ja, { open: r, onOpenChange: s, children: /* @__PURE__ */ c.jsx(Aa, { side: "bottom", className: "settings-sheet", children: r && /* @__PURE__ */ c.jsx(c0, { id: i, temperature: d }) }) });
}
function T5({
  items: i,
  highlightIndex: r,
  label: s,
  summary: u,
  className: d,
  ...p
}) {
  const y = i.reduce((g, b, x) => b.value > i[g].value ? x : g, 0), v = r ?? y;
  return /* @__PURE__ */ c.jsxs("div", { "data-slot": "score-bars", className: $t("flex flex-col gap-4", d), ...p, children: [
    s || u ? /* @__PURE__ */ c.jsxs("div", { "data-slot": "score-bars-header", className: "flex items-baseline justify-between gap-3", children: [
      /* @__PURE__ */ c.jsx("span", { className: "text-xs tracking-[0.16em] text-muted-foreground uppercase", children: s }),
      u ? /* @__PURE__ */ c.jsx("span", { className: "text-sm text-muted-foreground", children: u }) : null
    ] }) : null,
    /* @__PURE__ */ c.jsx("ul", { className: "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3", children: i.map((g, b) => {
      const x = b === v, m = Math.min(100, Math.max(0, g.value));
      return /* @__PURE__ */ c.jsxs(
        "li",
        {
          "data-slot": "score-bars-row",
          "data-highlighted": x || void 0,
          className: "col-span-3 grid grid-cols-subgrid items-center",
          children: [
            /* @__PURE__ */ c.jsxs("span", { title: g.label, className: $t("text-sm", x ? "text-foreground" : "text-foreground/80"), children: [
              g.label,
              x ? /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: " (highlighted)" }) : null
            ] }),
            /* @__PURE__ */ c.jsx(
              "div",
              {
                role: "meter",
                "aria-label": g.label,
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": m,
                "aria-valuetext": g.valueLabel,
                className: "h-2 overflow-hidden rounded-full bg-track",
                children: /* @__PURE__ */ c.jsx(
                  "div",
                  {
                    className: $t(
                      "h-full rounded-full",
                      x ? "bg-linear-to-r from-primary-deep to-primary" : "bg-linear-to-r from-chart-4/70 to-chart-3/70"
                    ),
                    style: { width: `${m}%` }
                  }
                )
              }
            ),
            /* @__PURE__ */ c.jsx(
              "span",
              {
                className: $t(
                  "text-right text-sm tabular-nums",
                  x ? "font-semibold text-foreground" : "font-medium text-foreground/80"
                ),
                children: g.valueLabel ?? `${m}%`
              }
            )
          ]
        },
        g.label
      );
    }) })
  ] });
}
const z5 = T.memo(function({ widget: r }) {
  const s = ea(r.entity ?? "");
  r.id;
  const u = Ze(s), d = Pn(s, r);
  return s ? r.size === "s" ? /* @__PURE__ */ c.jsx(es, { widget: r, icon: /* @__PURE__ */ c.jsx(Gi, { name: s.attributes.icon ?? "sensor" }), name: d, state: u ? "Unavailable" : `${Number.isFinite(Number(s.state)) ? xt(s.state, 3) : s.state} ${s.attributes.unit_of_measurement ?? ""}`, missing: u }) : /* @__PURE__ */ c.jsxs(Ma, { widget: r, detail: !0, className: u ? "is-unavailable" : "", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "tile-top", children: [
      /* @__PURE__ */ c.jsx("span", { className: "tile-icon", children: /* @__PURE__ */ c.jsx(Gi, { name: s?.attributes.icon ?? "sensor" }) }),
      /* @__PURE__ */ c.jsx("span", { className: "state-pill", children: u ? "Unavailable" : "Live" })
    ] }),
    /* @__PURE__ */ c.jsx("h3", { className: "tile-name", title: d, children: d }),
    /* @__PURE__ */ c.jsxs("div", { className: "tile-value font-light tabular-nums", children: [
      u ? "—" : Number.isFinite(Number(s?.state)) ? xt(s?.state, 3) : s?.state,
      /* @__PURE__ */ c.jsx("small", { children: s?.attributes.unit_of_measurement })
    ] }),
    r.options?.sparkline === !0 && !u && /* @__PURE__ */ c.jsx(Ny, { id: r.entity }),
    r.size === "l" && s && /* @__PURE__ */ c.jsxs("p", { className: "text-xs text-muted-foreground mt-3", children: [
      "Updated ",
      new Date(s.last_updated).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    ] })
  ] }) : /* @__PURE__ */ c.jsx(Ml, { widget: r });
}), C5 = T.memo(function({ widget: r }) {
  const { entity: s, on: u, pending: d, canToggle: p, toggle: y } = ts(r.entity ?? ""), v = [.../* @__PURE__ */ new Set([...r.entities ?? [], ...Po(r.entity ?? "")])], g = v.find((B) => B.endsWith("_current_consumption") || B.endsWith("_ac_energy_current")), b = v.find((B) => B.endsWith("_today_s_consumption")), x = v.find((B) => B.endsWith("_this_month_s_consumption")), m = v.find((B) => B.startsWith("binary_sensor.") && B.endsWith("_overloaded")), [w, C, k, q] = Hr([g ?? "", r.size !== "s" ? b ?? "" : "", ...r.size === "l" ? [x ?? ""] : [""], m ?? ""]);
  r.id;
  const D = Pn(s, r);
  if (!s) return /* @__PURE__ */ c.jsx(Ml, { widget: r });
  const E = Ze(s);
  return r.size === "s" ? /* @__PURE__ */ c.jsx(es, { widget: r, className: "power-tile", icon: /* @__PURE__ */ c.jsx(kr, { className: "size-5" }), name: D, state: E ? "Unavailable" : q?.state === "on" ? "Overloaded" : u ? Ze(w) ? "Unavailable" : `${xt(w?.state)} W` : "Off", on: u, missing: E, pending: d, disabled: !p || d, onClick: () => {
    y();
  } }) : /* @__PURE__ */ c.jsx(Ma, { widget: r, detail: !0, className: `power-tile ${u ? "is-on" : ""} ${E ? "is-unavailable" : ""}`, children: /* @__PURE__ */ c.jsxs("button", { className: "tile-action", disabled: !p || d, "aria-pressed": u, "aria-label": `${D}: ${u ? "on" : "off"}`, "aria-busy": d, onClick: () => {
    y();
  }, children: [
    /* @__PURE__ */ c.jsxs("div", { className: "tile-top", children: [
      /* @__PURE__ */ c.jsx("span", { className: "tile-icon", children: /* @__PURE__ */ c.jsx(kr, { className: "size-5" }) }),
      /* @__PURE__ */ c.jsx("span", { className: "state-pill", children: E ? "Unavailable" : d ? "Updating…" : u ? "On" : "Off" })
    ] }),
    /* @__PURE__ */ c.jsx("h3", { className: "tile-name", title: D, children: D }),
    /* @__PURE__ */ c.jsxs("div", { className: "tile-value font-light tabular-nums", children: [
      E || Ze(w) ? "—" : xt(w?.state),
      /* @__PURE__ */ c.jsx("small", { children: "W" })
    ] }),
    Ze(w) && !E && /* @__PURE__ */ c.jsx("p", { className: "text-xs text-muted-foreground", children: "Unavailable" }),
    /* @__PURE__ */ c.jsxs("p", { className: "secondary-value", children: [
      Ze(C) ? "Unavailable" : xt(C?.state, 3),
      " ",
      /* @__PURE__ */ c.jsx("small", { children: "kWh today" })
    ] }),
    g && /* @__PURE__ */ c.jsx(Ny, { id: g }),
    r.size === "l" && /* @__PURE__ */ c.jsxs("p", { className: "secondary-value", children: [
      Ze(k) ? "Unavailable" : xt(k?.state, 3),
      " ",
      /* @__PURE__ */ c.jsx("small", { children: "kWh this month" })
    ] }),
    q?.state === "on" && /* @__PURE__ */ c.jsxs("p", { className: "overload-warning", children: [
      /* @__PURE__ */ c.jsx(rw, { className: "size-4" }),
      "Overloaded"
    ] })
  ] }) });
}), N5 = T.memo(function({ widget: r }) {
  const s = Hr(r.entities ?? []);
  r.id;
  const u = s.filter((m) => m?.entity_id.endsWith("_today_s_consumption")), d = s.filter((m) => m?.entity_id.endsWith("_this_month_s_consumption")), p = (m) => m.filter((w) => !Ze(w)).reduce((w, C) => w + ei(C?.state), 0), y = !s.length || s.every(Ze), v = s.some(Ze), g = r.size === "l" ? s : u, b = Math.max(...g.map((m) => ei(m?.state)), 1e-3), x = (m, w) => {
    const C = Po(m), k = C.find((q) => q.startsWith("light.")) ?? C.find((q) => q.startsWith("switch."));
    return ft.getEntity(k ?? "")?.attributes.friendly_name ?? w.replace(/ (Today|This Month).*$/i, "");
  };
  return /* @__PURE__ */ c.jsxs(Ma, { widget: r, className: `energy-tile ${y ? "is-unavailable" : ""}`, children: [
    /* @__PURE__ */ c.jsxs("div", { className: "tile-top", children: [
      /* @__PURE__ */ c.jsx("h3", { className: "truncate text-sm text-muted-foreground", children: r.title ?? "Energy overview" }),
      /* @__PURE__ */ c.jsx(kr, { className: "size-5 text-primary shrink-0" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "energy-totals", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("p", { className: "tile-value font-light tabular-nums", children: [
          y ? "—" : xt(p(u), 3),
          /* @__PURE__ */ c.jsx("small", { children: "kWh" })
        ] }),
        /* @__PURE__ */ c.jsx("span", { children: "Today" })
      ] }),
      r.size !== "s" && /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("p", { className: "tile-value font-light tabular-nums", children: [
          y ? "—" : xt(p(d), 3),
          /* @__PURE__ */ c.jsx("small", { children: "kWh" })
        ] }),
        /* @__PURE__ */ c.jsx("span", { children: "This month" })
      ] })
    ] }),
    v || y ? /* @__PURE__ */ c.jsx("p", { className: "text-xs text-muted-foreground", children: y ? "Unavailable" : "Some readings unavailable · partial totals" }) : null,
    r.size !== "s" && /* @__PURE__ */ c.jsx(T5, { className: "mt-6 energy-bars", items: g.filter((m) => !Ze(m)).map((m) => ({ label: x(m.entity_id, m.attributes.friendly_name ?? m.entity_id) + (r.size === "l" ? m?.entity_id.endsWith("_today_s_consumption") ? " · today" : " · month" : ""), value: ei(m?.state) / b * 100, valueLabel: `${xt(m?.state, 3)} kWh` })) })
  ] });
});
function f0({ condition: i }) {
  const s = { sunny: $d, "clear-night": ew, partlycloudy: Lg, cloudy: Qx, rainy: qg, pouring: qg, lightning: Bg, "lightning-rainy": Bg, snowy: zd, "snowy-rainy": zd, windy: Uu, "windy-variant": Uu, fog: Xx, hail: zd }[i] ?? Lg;
  return /* @__PURE__ */ c.jsx(s, { "aria-hidden": !0, className: "weather-icon", strokeWidth: 1.5 });
}
const j5 = T.memo(function({ widget: r }) {
  const s = r.entity ?? "", u = ea(s), [d, p] = T.useState(), y = r.size === "l";
  r.id, T.useEffect(() => {
    if (!y || !s) return;
    let b = !0, x;
    return dw((m) => {
      b && p({ id: s, days: m.forecast.slice(0, 5) });
    }, { type: "weather/subscribe_forecast", entity_id: s, forecast_type: "daily" }).then((m) => {
      b ? x = m : m();
    }).catch(() => {
      b && p({ id: s, days: [], error: "Forecast is unavailable" });
    }), () => {
      b = !1, x?.();
    };
  }, [y, s]);
  const v = u?.attributes ?? {}, g = Ze(u);
  return u ? /* @__PURE__ */ c.jsxs(Ma, { widget: r, className: `weather-tile ${g ? "is-unavailable" : ""}`, children: [
    /* @__PURE__ */ c.jsxs("div", { className: "tile-top", children: [
      /* @__PURE__ */ c.jsx(f0, { condition: u?.state ?? "" }),
      /* @__PURE__ */ c.jsx("span", { className: "state-pill", children: g ? "Unavailable" : Ln(u.state) })
    ] }),
    /* @__PURE__ */ c.jsx("h3", { className: "tile-name truncate", children: Pn(u, r) }),
    /* @__PURE__ */ c.jsxs("p", { className: "tile-value font-light tabular-nums", children: [
      g ? "—" : xt(v.temperature),
      /* @__PURE__ */ c.jsx("small", { children: String(v.temperature_unit ?? "°C") })
    ] }),
    r.size !== "s" && /* @__PURE__ */ c.jsxs("div", { className: "weather-details", children: [
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx(K2, { className: "size-4" }),
        g ? "—" : xt(v.humidity),
        "%"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx(Uu, { className: "size-4" }),
        g ? "—" : xt(v.wind_speed),
        " ",
        String(v.wind_speed_unit ?? "km/h")
      ] })
    ] }),
    y && /* @__PURE__ */ c.jsx("div", { className: "forecast", children: d?.id === s && d.days.length ? d.days.map((b) => /* @__PURE__ */ c.jsxs("div", { children: [
      /* @__PURE__ */ c.jsx("span", { children: new Date(b.datetime).toLocaleDateString([], { weekday: "short" }) }),
      /* @__PURE__ */ c.jsx(f0, { condition: b.condition }),
      /* @__PURE__ */ c.jsxs("span", { className: "tabular-nums", children: [
        xt(b.temperature),
        "° ",
        /* @__PURE__ */ c.jsx("small", { children: b.templow !== void 0 && `${xt(b.templow)}°` })
      ] })
    ] }, b.datetime)) : /* @__PURE__ */ c.jsx("p", { className: "text-xs text-muted-foreground", children: d?.id === s ? d.error ?? "Loading forecast…" : "Loading forecast…" }) })
  ] }) : /* @__PURE__ */ c.jsx(Ml, { widget: r });
});
function A5({ name: i, role: r, initials: s, src: u, className: d, ...p }) {
  return /* @__PURE__ */ c.jsxs("div", { ...p, "data-slot": "user-chip", className: $t("kit-user-chip", d), children: [
    /* @__PURE__ */ c.jsx("span", { className: "user-avatar", children: u ? /* @__PURE__ */ c.jsx("img", { src: u, alt: "" }) : s ?? i.split(/\s+/).map((y) => y[0]).join("").slice(0, 2).toUpperCase() }),
    /* @__PURE__ */ c.jsxs("span", { className: "min-w-0", children: [
      /* @__PURE__ */ c.jsx("span", { className: "block truncate text-sm font-medium", children: i }),
      r && /* @__PURE__ */ c.jsx("span", { className: "block truncate text-xs text-muted-foreground", children: r })
    ] })
  ] });
}
const z2 = T.memo(function({ widget: r }) {
  const s = ea(r.entity ?? ""), [u, d] = T.useState("idle"), p = T.useRef(!0), y = T.useRef(void 0), v = T.useRef(!1);
  T.useEffect(() => (p.current = !0, () => {
    p.current = !1, clearTimeout(y.current);
  }), []), r.id;
  const g = Pn(s, r), b = async () => {
    if (!(v.current || Ze(s))) {
      v.current = !0, d("running");
      try {
        await jl(r.entity.split(".")[0], "turn_on", {}, { entity_id: r.entity }), p.current && (d("done"), y.current = setTimeout(() => {
          d("idle"), v.current = !1;
        }, 1500));
      } catch {
        p.current && d("idle"), v.current = !1, ta(`Could not run ${g}. Try again.`);
      }
    }
  }, x = u === "running" ? Px : u === "done" ? D2 : cv;
  return s ? r.size === "s" ? /* @__PURE__ */ c.jsx(es, { widget: r, className: "action-tile", icon: /* @__PURE__ */ c.jsx(x, { className: "size-5" }), name: g, state: u === "idle" ? "Tap to run" : u === "running" ? "Running…" : "Done", missing: Ze(s), pending: u === "running", disabled: Ze(s) || u !== "idle", onClick: () => {
    b();
  } }) : /* @__PURE__ */ c.jsxs(Ma, { widget: r, detail: !0, className: `action-tile ${Ze(s) ? "is-unavailable" : ""}`, children: [
    /* @__PURE__ */ c.jsxs("button", { className: "action-pill", disabled: Ze(s) || u !== "idle", "aria-busy": u === "running", onClick: () => {
      b();
    }, children: [
      /* @__PURE__ */ c.jsx("span", { className: "action-icon", children: /* @__PURE__ */ c.jsx(x, { className: `size-5 ${u === "running" ? "spinner" : ""}` }) }),
      /* @__PURE__ */ c.jsxs("span", { className: "min-w-0", children: [
        /* @__PURE__ */ c.jsx("span", { className: "block truncate", title: g, children: g }),
        /* @__PURE__ */ c.jsx("small", { className: "block text-muted-foreground", role: u === "idle" ? void 0 : "status", children: Ze(s) ? "Unavailable" : u === "idle" ? "Tap to run" : u === "running" ? "Running…" : "Done" })
      ] })
    ] }),
    r.size === "l" && /* @__PURE__ */ c.jsxs("p", { className: "text-xs text-muted-foreground mt-3", children: [
      Ln(r.type),
      " · ",
      r.entity
    ] })
  ] }) : /* @__PURE__ */ c.jsx(Ml, { widget: r });
}), O5 = T.memo(function({ id: r }) {
  const s = ea(r);
  return /* @__PURE__ */ c.jsx(A5, { name: s?.attributes.friendly_name ?? r, src: typeof s?.attributes.entity_picture == "string" ? s.attributes.entity_picture : void 0, role: Ze(s) ? "Unavailable" : s?.state === "home" ? "Home" : s?.state === "not_home" ? "Away" : Ln(s.state), className: s?.state === "home" ? "is-home" : "" });
}), k5 = T.memo(function({ widget: r }) {
  r.id;
  const s = [.../* @__PURE__ */ new Set([...r.entity ? [r.entity] : [], ...r.entities ?? []])];
  return /* @__PURE__ */ c.jsxs(Ma, { widget: r, className: "presence-tile", children: [
    r.size !== "s" && /* @__PURE__ */ c.jsx("h3", { className: "text-sm text-muted-foreground mb-4", children: r.title ?? "At home" }),
    /* @__PURE__ */ c.jsx("div", { className: "presence-list", children: s.map((u) => /* @__PURE__ */ c.jsx(O5, { id: u }, u)) }),
    !s.length && /* @__PURE__ */ c.jsx("p", { className: "text-muted-foreground", children: "Unavailable" }),
    r.size === "l" && /* @__PURE__ */ c.jsx("p", { className: "text-xs text-muted-foreground mt-4", children: "Home and away status, updated live." })
  ] });
});
function Zd(i, r = !1) {
  if (!i || ["unknown", "unavailable"].includes(i)) return "Unavailable";
  const s = new Date(i.replace(" ", "T"));
  if (!Number.isFinite(s.getTime())) return "Unavailable";
  const u = s.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return r ? `${u} ${i.slice(11, 16)}` : u;
}
function M5({ ids: i, onClose: r }) {
  const s = Hr(i), [u, d] = T.useState(!1), p = async (y) => {
    y.preventDefault();
    const v = new FormData(y.currentTarget);
    d(!0);
    try {
      await Promise.all(i.map((g, b) => {
        const x = String(v.get(g)), m = b === 2 || s[b]?.attributes.has_time ? { datetime: `${x.replace("T", " ")}${x.length === 10 ? " 00:00:00" : ":00"}` } : { date: x };
        return jl("input_datetime", "set_datetime", m, { entity_id: g });
      })), r();
    } catch {
      ta("Could not save all holiday dates. Check the dates and try again.");
    } finally {
      d(!1);
    }
  };
  return /* @__PURE__ */ c.jsxs("form", { className: "settings-body", onSubmit: (y) => {
    p(y);
  }, children: [
    i.map((y, v) => /* @__PURE__ */ c.jsxs("label", { className: "input-label", children: [
      /* @__PURE__ */ c.jsx("span", { children: ["Start date", "End date", "Back home"][v] ?? y }),
      /* @__PURE__ */ c.jsx("input", { name: y, type: v === 2 ? "datetime-local" : "date", required: !0, disabled: u || Ze(s[v]), defaultValue: s[v]?.state.slice(0, v === 2 ? 16 : 10).replace(" ", "T") }),
      /* @__PURE__ */ c.jsx("small", { className: "text-muted-foreground", children: Ze(s[v]) ? "Unavailable" : "" })
    ] }, y)),
    /* @__PURE__ */ c.jsx(Ye, { type: "submit", disabled: u || s.some(Ze), children: u ? "Saving…" : "Save dates" })
  ] });
}
const R5 = T.memo(function({ widget: r }) {
  const { entity: s, on: u, pending: d, canToggle: p, toggle: y } = ts(r.entity ?? ""), v = r.entities ?? ["input_datetime.holiday_start", "input_datetime.holiday_end", "input_datetime.holiday_return"], g = Hr(v), [b, x] = T.useState(!1);
  r.id;
  const m = Pn(s, r);
  return s ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(Ma, { widget: r, className: `holiday-tile ${u ? "is-on" : ""} ${Ze(s) ? "is-unavailable" : ""}`, children: [
      /* @__PURE__ */ c.jsxs("button", { className: "tile-action", disabled: !p || d, "aria-pressed": u, "aria-label": `${m}: ${u ? "on" : "off"}`, onClick: () => {
        y();
      }, children: [
        /* @__PURE__ */ c.jsxs("div", { className: "tile-top", children: [
          /* @__PURE__ */ c.jsx("span", { className: "tile-icon", children: /* @__PURE__ */ c.jsx(M2, { className: "size-5" }) }),
          /* @__PURE__ */ c.jsx("span", { className: "state-pill", children: Ze(s) ? "Unavailable" : d ? "Updating…" : u ? "On holiday" : "At home" })
        ] }),
        /* @__PURE__ */ c.jsx("h3", { className: "tile-name truncate", children: m }),
        r.size !== "s" && /* @__PURE__ */ c.jsxs("p", { className: "holiday-range", children: [
          Zd(g[0]?.state),
          " → ",
          Zd(g[1]?.state),
          /* @__PURE__ */ c.jsxs("span", { children: [
            " · back ",
            Zd(g[2]?.state, !0)
          ] })
        ] }),
        r.size === "l" && /* @__PURE__ */ c.jsx("p", { className: "text-sm text-muted-foreground mt-3", children: u ? "Your holiday automations are active." : "Enable when you leave home." })
      ] }),
      /* @__PURE__ */ c.jsx(Ye, { className: "holiday-edit", variant: "secondary", size: "icon", "aria-label": "Edit holiday dates", onClick: () => x(!0), children: /* @__PURE__ */ c.jsx(m0, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ c.jsx(ja, { open: b, onOpenChange: x, children: /* @__PURE__ */ c.jsxs(Aa, { side: "bottom", className: "settings-sheet", style: Cl[r.accent], children: [
      /* @__PURE__ */ c.jsxs(Al, { children: [
        /* @__PURE__ */ c.jsx(Ol, { children: "Holiday dates" }),
        /* @__PURE__ */ c.jsx(kl, { children: "Plan your time away and when you’ll be back." })
      ] }),
      b && /* @__PURE__ */ c.jsx(M5, { ids: v, onClose: () => x(!1) })
    ] }) })
  ] }) : /* @__PURE__ */ c.jsx(Ml, { widget: r });
}), D5 = {
  climate: _5,
  light: Vo,
  switch: Vo,
  toggle: Vo,
  automation: Vo,
  power: C5,
  "energy-summary": N5,
  weather: j5,
  sensor: z5,
  script: z2,
  scene: z2,
  holiday: R5,
  presence: k5
};
function My(i) {
  return D5[i] ?? Vo;
}
const Ko = () => crypto.randomUUID();
function Ry(i) {
  const r = i.split(".")[0];
  return i === "input_boolean.holiday_mode" ? "holiday" : r === "input_boolean" ? "toggle" : ["person", "device_tracker"].includes(r) ? "presence" : v0.includes(r) ? r : "sensor";
}
function Dy({ registries: i, selected: r, onSelect: s }) {
  const [u, d] = T.useState(""), p = T.useMemo(() => {
    const y = ft.getHass().states, v = new Map(i.entities.map((m) => [m.entity_id, m])), g = new Map(i.devices.map((m) => [m.id, m])), b = /* @__PURE__ */ new Map(), x = u.trim().toLowerCase();
    for (const m of Object.values(y)) {
      const w = m.attributes.friendly_name ?? m.entity_id;
      if (!`${w} ${m.entity_id}`.toLowerCase().includes(x)) continue;
      const C = v.get(m.entity_id), k = C?.area_id ?? g.get(C?.device_id ?? "")?.area_id, q = i.areas.find((E) => E.area_id === k)?.name ?? "Other entities", D = b.get(q) ?? [];
      D.push({ id: m.entity_id, name: w }), b.set(q, D);
    }
    return [...b].sort(([m], [w]) => m.localeCompare(w)).map(([m, w]) => [m, w.sort((C, k) => C.name.localeCompare(k.name))]);
  }, [i, u]);
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("label", { className: "search-field", children: [
      /* @__PURE__ */ c.jsx(nw, { className: "size-5" }),
      /* @__PURE__ */ c.jsx("input", { autoFocus: !0, "aria-label": "Search entities", placeholder: "Search name or entity ID", value: u, onChange: (y) => d(y.target.value) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "entity-search-results", children: [
      p.map(([y, v]) => /* @__PURE__ */ c.jsxs("section", { children: [
        /* @__PURE__ */ c.jsx("h3", { children: y }),
        v.map((g) => /* @__PURE__ */ c.jsxs("button", { "aria-pressed": g.id === r, onClick: () => {
          s(g.id);
        }, children: [
          /* @__PURE__ */ c.jsx(Gi, { name: Ry(g.id) }),
          /* @__PURE__ */ c.jsxs("span", { children: [
            /* @__PURE__ */ c.jsx("strong", { children: g.name }),
            /* @__PURE__ */ c.jsx("small", { children: g.id })
          ] })
        ] }, g.id))
      ] }, y)),
      !p.length && /* @__PURE__ */ c.jsx("p", { className: "text-muted-foreground", children: "No matching entities." })
    ] })
  ] });
}
function U5({ view: i, section: r, registries: s, dispatch: u }) {
  const [d, p] = T.useState(!1), [y, v] = T.useState(""), [g, b] = T.useState("sensor"), [x, m] = T.useState(!1), w = () => {
    const C = g === "holiday" ? ["input_datetime.holiday_start", "input_datetime.holiday_end", "input_datetime.holiday_return"].filter((k) => k in ft.getHass().states) : g === "energy-summary" ? Object.keys(ft.getHass().states).filter((k) => /_(today_s_consumption|this_month_s_consumption)$/.test(k)) : void 0;
    u({ type: "widget/add", view: i, section: r, widget: { id: Ko(), type: g, entity: y, entities: C, options: g === "sensor" ? { sparkline: x } : void 0, size: ["holiday", "energy-summary", "weather"].includes(g) || x ? "m" : "s", accent: "auto" } }), p(!1);
  };
  return /* @__PURE__ */ c.jsxs(ja, { open: d, onOpenChange: (C) => {
    p(C), C && (v(""), m(!1));
  }, children: [
    /* @__PURE__ */ c.jsxs(Ye, { variant: "secondary", onClick: () => p(!0), children: [
      /* @__PURE__ */ c.jsx(Dr, { className: "size-4" }),
      "Add widget"
    ] }),
    /* @__PURE__ */ c.jsxs(Aa, { side: "bottom", className: "settings-sheet add-widget-sheet", children: [
      /* @__PURE__ */ c.jsxs(Al, { children: [
        /* @__PURE__ */ c.jsx(Ol, { children: "Add a widget" }),
        /* @__PURE__ */ c.jsx(kl, { children: "Choose an entity from your home, then its widget style." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "settings-body", children: [
        /* @__PURE__ */ c.jsx(Dy, { registries: s, selected: y, onSelect: (C) => {
          v(C), b(Ry(C));
        } }),
        /* @__PURE__ */ c.jsxs("label", { className: "control-row", children: [
          /* @__PURE__ */ c.jsx("span", { children: "Widget type" }),
          /* @__PURE__ */ c.jsx(E0, { "aria-label": "Widget type", value: g, onChange: (C) => b(C.target.value), children: v0.map((C) => /* @__PURE__ */ c.jsx("option", { value: C, children: C.replaceAll("-", " ") }, C)) })
        ] }),
        g === "sensor" && /* @__PURE__ */ c.jsxs("label", { className: "control-row", children: [
          /* @__PURE__ */ c.jsx("span", { children: "Show 24-hour trend" }),
          /* @__PURE__ */ c.jsx("input", { type: "checkbox", "aria-label": "Show 24-hour trend", checked: x, onChange: (C) => m(C.target.checked) })
        ] }),
        /* @__PURE__ */ c.jsx(Ye, { disabled: !y, onClick: w, children: "Add widget" })
      ] })
    ] })
  ] });
}
function H5({ widget: i, index: r, length: s, view: u, section: d, dispatch: p, onDrag: y }) {
  const v = { view: u, section: d, id: i.id };
  return /* @__PURE__ */ c.jsxs("div", { className: "widget-toolbar", "aria-label": `Edit ${i.title ?? i.entity ?? i.type}`, children: [
    /* @__PURE__ */ c.jsxs("div", { className: "toolbar-row", children: [
      /* @__PURE__ */ c.jsx(Ye, { variant: "ghost", size: "icon", className: "drag-handle", "aria-label": "Drag to reorder widget", onPointerDown: y, children: /* @__PURE__ */ c.jsx(Jx, { className: "size-4" }) }),
      /* @__PURE__ */ c.jsx("div", { className: "size-controls", children: ["s", "m", "l"].map((g) => /* @__PURE__ */ c.jsx("button", { "aria-label": `Size ${g.toUpperCase()}`, "aria-pressed": i.size === g, onClick: () => p({ type: "widget/update", ...v, patch: { size: g } }), children: g.toUpperCase() }, g)) })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "accent-controls", "aria-label": "Widget accent", children: ["auto", "blue", "green", "yellow", "amber", "red"].map((g) => /* @__PURE__ */ c.jsx("button", { "aria-label": `Accent ${g}`, title: g, "aria-pressed": i.accent === g, style: Cl[g], onClick: () => p({ type: "widget/update", ...v, patch: { accent: g } }), children: /* @__PURE__ */ c.jsx("span", { className: g === "auto" ? "accent-auto" : "" }) }, g)) }),
    /* @__PURE__ */ c.jsxs("div", { className: "toolbar-row", children: [
      /* @__PURE__ */ c.jsx(Ye, { variant: "ghost", size: "icon", "aria-label": "Move widget up", disabled: r === 0, onClick: () => p({ type: "widget/move", ...v, to: r - 1 }), children: /* @__PURE__ */ c.jsx(h0, { className: "size-4" }) }),
      /* @__PURE__ */ c.jsx(Ye, { variant: "ghost", size: "icon", "aria-label": "Move widget down", disabled: r === s - 1, onClick: () => p({ type: "widget/move", ...v, to: r + 1 }), children: /* @__PURE__ */ c.jsx(p0, { className: "size-4" }) }),
      /* @__PURE__ */ c.jsx(Ye, { variant: "ghost", size: "icon", "aria-label": "Remove widget", onClick: () => p({ type: "widget/remove", ...v }), children: /* @__PURE__ */ c.jsx(Zu, { className: "size-4" }) })
    ] })
  ] });
}
function B5({ section: i, view: r, editing: s, registries: u, dispatch: d, navigate: p, index: y = 0, length: v = 1 }) {
  const g = T.useRef(null), b = T.useRef(void 0), [x, m] = T.useState(), w = (E, B, I) => {
    if (E.button !== 0) return;
    E.preventDefault();
    const O = [...g.current.children].map((L) => {
      const Q = L.getBoundingClientRect();
      return { x: Q.x + Q.width / 2, y: Q.y + Q.height / 2 };
    });
    b.current = { id: B.id, x: E.clientX, y: E.clientY, cx: O[I].x, cy: O[I].y, rects: O, to: I, index: I }, E.currentTarget.setPointerCapture(E.pointerId);
  }, C = (E) => {
    const B = b.current;
    b.current = void 0, m(void 0), E && B && B.to !== B.index && d({ type: "widget/move", view: r, section: i.id, id: B.id, to: B.to });
  }, k = /* @__PURE__ */ c.jsx(
    "div",
    {
      ref: g,
      className: `widget-grid ${i.widgets.every((E) => E.type === "automation") && i.widgets.length ? "automation-list" : ""}`,
      onPointerMove: (E) => {
        const B = b.current;
        if (!B) return;
        const I = E.clientX - B.x, O = E.clientY - B.y, L = B.rects.map((Q) => Math.hypot(B.cx + I - Q.x, B.cy + O - Q.y));
        B.to = L.indexOf(Math.min(...L)), m({ id: B.id, x: I, y: O, to: B.to });
      },
      onPointerUp: () => C(!0),
      onPointerCancel: () => C(!1),
      onLostPointerCapture: () => {
        b.current && C(!1);
      },
      children: i.widgets.map((E, B) => {
        const I = My(E.type);
        return /* @__PURE__ */ c.jsxs("div", { className: `widget-slot size-${E.size} type-${E.type} ${x?.id === E.id ? "is-dragging" : ""} ${x?.to === B && x.id !== E.id ? "drop-target" : ""}`, style: x?.id === E.id ? { transform: `translate(${x.x}px, ${x.y}px)` } : void 0, children: [
          s && /* @__PURE__ */ c.jsx(H5, { widget: E, index: B, length: i.widgets.length, view: r, section: i.id, dispatch: d, onDrag: (O) => w(O, E, B) }),
          /* @__PURE__ */ c.jsx("div", { className: "widget-content", inert: s, children: /* @__PURE__ */ c.jsx(I, { widget: E }) })
        ] }, E.id);
      })
    }
  ), q = s ? /* @__PURE__ */ c.jsxs("div", { className: "section-editor", children: [
    /* @__PURE__ */ c.jsx("input", { "aria-label": "Section name", defaultValue: i.title, onBlur: (E) => d({ type: "section/rename", view: r, id: i.id, title: E.target.value }), onKeyDown: (E) => {
      E.key === "Enter" && E.currentTarget.blur();
    } }, i.title),
    /* @__PURE__ */ c.jsx(Ye, { variant: "ghost", size: "icon", "aria-label": "Move section up", disabled: y === 0, onClick: () => d({ type: "section/move", view: r, id: i.id, to: y - 1 }), children: /* @__PURE__ */ c.jsx(h0, { className: "size-4" }) }),
    /* @__PURE__ */ c.jsx(Ye, { variant: "ghost", size: "icon", "aria-label": "Move section down", disabled: y === v - 1, onClick: () => d({ type: "section/move", view: r, id: i.id, to: y + 1 }), children: /* @__PURE__ */ c.jsx(p0, { className: "size-4" }) }),
    /* @__PURE__ */ c.jsx(U5, { view: r, section: i.id, registries: u, dispatch: d }),
    /* @__PURE__ */ c.jsx(Ye, { variant: "ghost", size: "icon", "aria-label": `Delete section ${i.title}`, onClick: () => d({ type: "section/remove", view: r, id: i.id }), children: /* @__PURE__ */ c.jsx(Zu, { className: "size-4" }) })
  ] }) : /* @__PURE__ */ c.jsx("h2", { children: i.areaId && p ? /* @__PURE__ */ c.jsxs("button", { className: "room-heading", onClick: () => p(i.areaId), children: [
    i.title,
    /* @__PURE__ */ c.jsx("span", { "aria-hidden": !0, children: "›" })
  ] }) : i.title }), D = `dashboard-section ${i.areaId ? "room-section" : "full-width-section"}`;
  return i.id === "automations" && !s ? /* @__PURE__ */ c.jsxs("details", { className: D, children: [
    /* @__PURE__ */ c.jsxs("summary", { children: [
      /* @__PURE__ */ c.jsx("h2", { children: i.title }),
      /* @__PURE__ */ c.jsxs("span", { className: "text-muted-foreground", children: [
        i.widgets.length,
        " automations"
      ] })
    ] }),
    k
  ] }) : /* @__PURE__ */ c.jsxs("section", { className: D, children: [
    q,
    k
  ] });
}
function q5({ view: i, views: r, dispatch: s, select: u, registries: d }) {
  const [p, y] = T.useState(""), v = r.findIndex((g) => g.id === i.id);
  return /* @__PURE__ */ c.jsxs("div", { className: "view-editor", children: [
    /* @__PURE__ */ c.jsxs("label", { className: "input-label", children: [
      /* @__PURE__ */ c.jsx("span", { children: "View name" }),
      /* @__PURE__ */ c.jsx("input", { "aria-label": "View name", defaultValue: i.title, onBlur: (g) => s({ type: "view/rename", id: i.id, title: g.target.value }), onKeyDown: (g) => {
        g.key === "Enter" && g.currentTarget.blur();
      } }, `${i.id}:${i.title}`)
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "editor-actions", children: [
      /* @__PURE__ */ c.jsx(Ye, { variant: "secondary", size: "icon", "aria-label": "Move view up", disabled: v === 0, onClick: () => s({ type: "view/move", id: i.id, to: v - 1 }), children: /* @__PURE__ */ c.jsx(h0, { className: "size-4" }) }),
      /* @__PURE__ */ c.jsx(Ye, { variant: "secondary", size: "icon", "aria-label": "Move view down", disabled: v === r.length - 1, onClick: () => s({ type: "view/move", id: i.id, to: v + 1 }), children: /* @__PURE__ */ c.jsx(p0, { className: "size-4" }) }),
      /* @__PURE__ */ c.jsx(Ye, { variant: "secondary", size: "icon", "aria-label": "Delete view", disabled: r.length === 1, onClick: () => s({ type: "view/remove", id: i.id }), children: /* @__PURE__ */ c.jsx(Zu, { className: "size-4" }) }),
      /* @__PURE__ */ c.jsxs(Ye, { variant: "secondary", onClick: () => {
        const g = Ko();
        s({ type: "view/add", view: { id: g, title: "New view", icon: "mdi:home", sections: [] } }), u(g);
      }, children: [
        /* @__PURE__ */ c.jsx(Dr, { className: "size-4" }),
        "Add view"
      ] }),
      /* @__PURE__ */ c.jsxs(Ye, { variant: "secondary", onClick: () => s({ type: "section/add", view: i.id, section: { id: Ko(), title: "New section", widgets: [] } }), children: [
        /* @__PURE__ */ c.jsx(Dr, { className: "size-4" }),
        "Add section"
      ] })
    ] }),
    d && i.kind !== "map" && /* @__PURE__ */ c.jsxs("div", { className: "editor-actions", children: [
      /* @__PURE__ */ c.jsxs(E0, { "aria-label": "Room section area", value: p, onChange: (g) => y(g.target.value), children: [
        /* @__PURE__ */ c.jsx("option", { value: "", children: "Choose a room" }),
        d.areas.map((g) => /* @__PURE__ */ c.jsx("option", { value: g.area_id, children: g.name }, g.area_id))
      ] }),
      /* @__PURE__ */ c.jsx(Ye, { variant: "secondary", disabled: !p, onClick: () => s({ type: "section/add", view: i.id, section: Fd(p, ft.getHass().states, d, Ko()) }), children: "Add room section" })
    ] })
  ] });
}
const L5 = T.memo(function() {
  const r = ea("weather.home");
  return r ? /* @__PURE__ */ c.jsxs("div", { className: "weather-summary", children: [
    /* @__PURE__ */ c.jsxs("div", { children: [
      /* @__PURE__ */ c.jsxs("strong", { children: [
        String(r.attributes.temperature ?? "—"),
        "°"
      ] }),
      /* @__PURE__ */ c.jsx("span", { children: Ln(r.state) })
    ] }),
    /* @__PURE__ */ c.jsx(f0, { condition: r.state })
  ] }) : null;
}), Y5 = T.memo(function({ kind: r, ids: s, title: u, widgets: d }) {
  const p = Hr(s), [y, v] = T.useState(!1), g = p.filter((x) => !Ze(x)), b = g.length ? r === "climate" ? `${g.filter((x) => x?.state !== "off").length} on` : r === "energy-summary" ? `${xt(g.reduce((x, m) => x + ei(m?.state), 0))} W${g.length < p.length ? " · partial" : ""}` : r === "holiday" ? p[0]?.state === "on" ? "On" : "Off" : g.some((x) => x?.state === "home") ? "Home" : "Away" : "Unavailable";
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("button", { className: "summary-chip", onClick: () => v(!0), children: [
      /* @__PURE__ */ c.jsx(Gi, { name: r }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: u }),
        /* @__PURE__ */ c.jsx("small", { children: b })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(ja, { open: y, onOpenChange: v, children: /* @__PURE__ */ c.jsxs(Aa, { side: "bottom", className: "settings-sheet", children: [
      /* @__PURE__ */ c.jsxs(Al, { children: [
        /* @__PURE__ */ c.jsx(Ol, { children: u }),
        /* @__PURE__ */ c.jsx(kl, { children: b })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "settings-body", children: /* @__PURE__ */ c.jsxs("div", { className: "widget-grid", children: [
        y && d.map((x) => {
          const m = My(x.type);
          return /* @__PURE__ */ c.jsx("div", { className: `widget-slot size-${x.size}`, children: /* @__PURE__ */ c.jsx(m, { widget: x }) }, x.id);
        }),
        !d.length && /* @__PURE__ */ c.jsx("p", { children: "No related entities found." })
      ] }) })
    ] }) })
  ] });
}), V5 = T.memo(function({ title: r, settings: s, summary: u }) {
  const d = T.useMemo(() => {
    const p = Object.keys(ft.getHass().states), y = (w, C, k) => ({ id: `summary:${w}`, entity: w, type: C, entities: k, size: C === "climate" ? "s" : "m", accent: "auto" }), v = p.filter((w) => w.startsWith("climate.")), g = p.filter((w) => w.startsWith("sensor.") && ft.getEntity(w)?.attributes.device_class === "power"), b = p.filter((w) => /_(today_s_consumption|this_month_s_consumption)$/.test(w)), x = p.filter((w) => w.startsWith("person.")), m = p.filter((w) => w === "input_boolean.holiday_mode");
    return [
      { kind: "climate", title: "Climate", ids: v, widgets: v.map((w) => y(w, "climate")) },
      { kind: "energy-summary", title: "Energy", ids: g, widgets: [{ id: "summary:energy", type: "energy-summary", entities: b, size: "l", accent: "auto" }, ...g.map((w) => y(w, "sensor"))] },
      { kind: "holiday", title: "Holiday", ids: m, widgets: m.map((w) => y(w, "holiday", ["input_datetime.holiday_start", "input_datetime.holiday_end", "input_datetime.holiday_return"].filter((C) => p.includes(C)))) },
      { kind: "presence", title: "Presence", ids: x, widgets: [{ id: "summary:people", type: "presence", entities: x, size: "l", accent: "auto" }] }
    ];
  }, []);
  return /* @__PURE__ */ c.jsxs("header", { className: "app-header", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "header-top", children: [
      /* @__PURE__ */ c.jsx("h1", { children: r }),
      /* @__PURE__ */ c.jsxs("div", { className: "header-right", children: [
        /* @__PURE__ */ c.jsx(L5, {}),
        s
      ] })
    ] }),
    u && /* @__PURE__ */ c.jsx("div", { className: "summary-row", children: d.map((p) => /* @__PURE__ */ c.jsx(Y5, { ...p }, p.kind)) })
  ] });
}), Uy = "/api/pinea_dashboard/floorplan", Hy = 5 * 1024 * 1024, By = /* @__PURE__ */ new Set(["image/png", "image/jpeg", "image/webp", "image/svg+xml"]);
let Ar, ku;
function G5(i = 0) {
  if (Ar?.version === i) return Ar.promise;
  const r = { version: i, promise: Promise.resolve(void 0) };
  return r.promise = (async () => {
    const s = await ft.getHass().fetchWithAuth(`${Uy}?v=${i}`);
    if (s.status === 404) return;
    if (!s.ok) throw new Error("Could not load the floor plan. Try again.");
    const u = await s.blob();
    if (Ar === r)
      return ku && URL.revokeObjectURL(ku), ku = URL.createObjectURL(u), ku;
  })().catch((s) => {
    throw Ar === r && (Ar = void 0), s;
  }), Ar = r, r.promise;
}
async function X5(i) {
  if (!By.has(i.type)) throw new Error("Choose a PNG, JPEG, WebP or SVG image.");
  if (!i.size || i.size > Hy) throw new Error("Choose an image up to 5 MB.");
  const r = await ft.getHass().fetchWithAuth(Uy, { method: "POST", headers: { "Content-Type": i.type }, body: i });
  if (!r.ok) throw new Error("Could not upload the floor plan. Check the image and try again.");
  const s = await r.json();
  if (!s || typeof s != "object" || !("version" in s) || typeof s.version != "number") throw new Error("Invalid upload response");
  return s.version;
}
const k0 = "/api/pinea_dashboard/background", Qu = "pinea-dashboard.background.";
let Tl;
function d0(i) {
  if (i !== void 0)
    try {
      const r = localStorage.getItem(`${Qu}${i}`);
      return r?.startsWith("data:image/jpeg;base64,") ? r : void 0;
    } catch {
      return;
    }
}
function Q5(i) {
  return new Promise((r, s) => {
    const u = URL.createObjectURL(i), d = new Image();
    d.onload = () => {
      try {
        const p = document.createElement("canvas"), y = Math.min(1, 48 / d.naturalWidth, 48 / d.naturalHeight);
        p.width = Math.max(1, Math.round(d.naturalWidth * y)), p.height = Math.max(1, Math.round(d.naturalHeight * y));
        const v = p.getContext("2d");
        if (!v) throw new Error("Image processing is unavailable.");
        v.drawImage(d, 0, 0, p.width, p.height), r(p.toDataURL("image/jpeg", 0.8));
      } catch (p) {
        s(p);
      } finally {
        URL.revokeObjectURL(u);
      }
    }, d.onerror = () => {
      URL.revokeObjectURL(u), s(new Error("Could not read the background image."));
    }, d.src = u;
  });
}
function Z5(i) {
  if (i === void 0) return Promise.resolve(void 0);
  const r = d0(i);
  if (r) return Promise.resolve(r);
  if (Tl?.version === i) return Tl.promise;
  const s = { version: i, promise: Promise.resolve(void 0) };
  return s.promise = (async () => {
    const u = await ft.getHass().fetchWithAuth(`${k0}?v=${i}`);
    if (u.status === 404) return;
    if (!u.ok) throw new Error("Could not load the background photo.");
    const d = await Q5(await u.blob());
    if (Tl === s) {
      try {
        for (const p of Object.keys(localStorage)) p.startsWith(Qu) && localStorage.removeItem(p);
        localStorage.setItem(`${Qu}${i}`, d);
      } catch {
      }
      return d;
    }
  })().catch((u) => {
    throw Tl === s && (Tl = void 0), u;
  }), Tl = s, s.promise;
}
async function K5(i) {
  if (!By.has(i.type)) throw new Error("Choose a PNG, JPEG, WebP or SVG image.");
  if (!i.size || i.size > Hy) throw new Error("Choose an image up to 5 MB.");
  const r = await ft.getHass().fetchWithAuth(k0, { method: "POST", headers: { "Content-Type": i.type }, body: i });
  if (!r.ok) throw new Error("Could not upload the background photo. Try again.");
  const s = await r.json();
  if (!s || typeof s != "object" || !("version" in s) || typeof s.version != "number" || !Number.isFinite(s.version) || s.version < 0) throw new Error("Invalid upload response");
  return s.version;
}
async function J5() {
  if (!(await ft.getHass().fetchWithAuth(k0, { method: "DELETE" })).ok) throw new Error("Could not remove the background photo. Try again.");
  Tl = void 0;
  try {
    for (const r of Object.keys(localStorage)) r.startsWith(Qu) && localStorage.removeItem(r);
  } catch {
  }
}
function $5({ layout: i, admin: r, onPreview: s, onSave: u, onCancel: d, onReset: p, onBegin: y, editing: v, open: g, setOpen: b, showTrigger: x }) {
  const [m, w] = T.useState(!1), [C, k] = T.useState(), q = () => {
    d(), k(void 0), b(!1);
  }, D = async () => {
    w(!0);
    try {
      let E = i;
      C && (C === "remove" ? (await J5(), E = { ...i, backgroundVersion: void 0 }) : E = { ...i, backgroundVersion: await K5(C) }, s(E), k(void 0)), await u(E) && b(!1);
    } catch (E) {
      ta(E instanceof Error ? E.message : "Could not save your settings.");
    } finally {
      w(!1);
    }
  };
  return /* @__PURE__ */ c.jsxs(ja, { open: g, onOpenChange: (E) => {
    m || (E ? (y(), b(!0)) : q());
  }, children: [
    x && /* @__PURE__ */ c.jsx(t5, { render: /* @__PURE__ */ c.jsx(Ye, { variant: "secondary", size: "icon", "aria-label": "Settings" }), children: /* @__PURE__ */ c.jsx(g0, { className: "size-5" }) }),
    /* @__PURE__ */ c.jsxs(Aa, { side: "bottom", className: "settings-sheet", children: [
      /* @__PURE__ */ c.jsxs(Al, { children: [
        /* @__PURE__ */ c.jsx(Ol, { children: "Make yourself at home" }),
        /* @__PURE__ */ c.jsx(kl, { children: "Choose your palette and keep things light." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "settings-body", children: [
        /* @__PURE__ */ c.jsxs("fieldset", { disabled: m, children: [
          /* @__PURE__ */ c.jsx("legend", { children: "Palette" }),
          /* @__PURE__ */ c.jsx("div", { className: "palette-options", children: y0.map((E) => /* @__PURE__ */ c.jsxs("button", { type: "button", className: "palette-choice", "aria-pressed": i.palette === E.name, onClick: () => s({ ...i, palette: E.name }), children: [
            /* @__PURE__ */ c.jsx("span", { style: { background: E.vars.primary, borderColor: E.vars.background } }),
            E.label
          ] }, E.name)) })
        ] }),
        /* @__PURE__ */ c.jsxs("fieldset", { disabled: m, children: [
          /* @__PURE__ */ c.jsx("legend", { children: "Lite mode" }),
          /* @__PURE__ */ c.jsx("div", { className: "lite-options", children: ["auto", "on", "off"].map((E) => /* @__PURE__ */ c.jsx(Ye, { variant: i.lite === E ? "default" : "secondary", "aria-pressed": i.lite === E, onClick: () => s({ ...i, lite: E }), children: E === "auto" ? "Automatic" : E === "on" ? "On" : "Off" }, E)) }),
          /* @__PURE__ */ c.jsx("p", { className: "settings-note", children: Av(i.lite) ? "Lite mode is active. Soft shadows and count-up effects are disabled." : "Standard mode is active." })
        ] }),
        !r && /* @__PURE__ */ c.jsx("p", { className: "settings-note", children: "Preview your preferences here. An administrator can save them for all devices." }),
        r && /* @__PURE__ */ c.jsxs("fieldset", { disabled: m, children: [
          /* @__PURE__ */ c.jsx("legend", { children: "Background photo" }),
          /* @__PURE__ */ c.jsxs("label", { className: "input-label", children: [
            /* @__PURE__ */ c.jsx("span", { children: "Upload photo" }),
            /* @__PURE__ */ c.jsx("input", { type: "file", accept: "image/png,image/jpeg,image/webp,image/svg+xml", "aria-label": "Background photo", onChange: (E) => {
              const B = E.target.files?.[0];
              B && k(B);
            } }, g ? "open" : "closed")
          ] }),
          /* @__PURE__ */ c.jsx("p", { className: "settings-note", children: C === "remove" ? "Photo will be removed when you save." : C ? `${C.name} · ready to save` : "PNG, JPEG, WebP or SVG, up to 5 MB. Softened for a calm backdrop." }),
          (i.backgroundVersion !== void 0 || C instanceof File) && /* @__PURE__ */ c.jsx(Ye, { variant: "secondary", disabled: m, onClick: () => k("remove"), children: "Remove photo" })
        ] }),
        r && /* @__PURE__ */ c.jsx(Ye, { variant: "outline", disabled: m, onClick: p, children: "Reset to default layout" }),
        /* @__PURE__ */ c.jsxs("div", { className: "settings-actions", children: [
          /* @__PURE__ */ c.jsx(Ye, { variant: "secondary", disabled: m, onClick: q, children: "Close" }),
          r && /* @__PURE__ */ c.jsx(Ye, { disabled: m, onClick: () => {
            D();
          }, children: m ? "Saving…" : v ? "Apply settings" : "Save for all devices" })
        ] })
      ] })
    ] })
  ] });
}
const I5 = T.memo(function({ pin: r, view: s, editing: u, dispatch: d }) {
  const { entity: p, on: y, pending: v, canToggle: g, toggle: b } = ts(r.entity), [x, m] = T.useState(!1), w = T.useRef(void 0), C = T.useRef(!1), k = r.entity.startsWith("climate."), q = Po(r.entity).find((L) => L.endsWith("_current_consumption")), D = ea(q ?? ""), E = Ze(p), B = k ? !E && p?.state !== "off" : y, I = E ? "Unavailable" : k ? `${xt(p?.attributes.temperature ?? p?.attributes.current_temperature)}° · ${Ln(p.state)}` : q ? `${Ze(D) ? "—" : xt(D?.state)} W · ${y ? "On" : "Off"}` : g ? y ? "On" : "Off" : `${p?.state} ${p?.attributes.unit_of_measurement ?? ""}`, O = (L, Q) => {
    const Z = w.current;
    if (w.current = void 0, !Z) return;
    Q && C.current && d({ type: "pin/move", view: s, id: r.id, x: r.x + Z.dx / Z.width * 100, y: r.y + Z.dy / Z.height * 100 });
    const K = L.currentTarget.parentElement;
    K.style.transform = "", L.currentTarget.hasPointerCapture(L.pointerId) && L.currentTarget.releasePointerCapture(L.pointerId);
  };
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: `map-pin ${B ? "is-on" : ""} ${E ? "is-unavailable" : ""}`, style: { left: `${r.x}%`, top: `${r.y}%` }, children: [
      /* @__PURE__ */ c.jsxs("button", { className: "map-pin-pill", "aria-label": `${Pn(p)}: ${I}`, "aria-busy": v, "aria-pressed": g ? y : void 0, style: { touchAction: u ? "none" : "manipulation" }, onClick: () => {
        u || C.current || (k || !g ? m(!0) : b());
      }, onPointerDown: (L) => {
        if (C.current = !1, !u || L.button !== 0) return;
        const Q = L.currentTarget.parentElement.parentElement.getBoundingClientRect();
        w.current = { x: L.clientX, y: L.clientY, width: Q.width, height: Q.height, dx: 0, dy: 0 }, L.currentTarget.setPointerCapture(L.pointerId);
      }, onPointerMove: (L) => {
        const Q = w.current;
        Q && (Q.dx = Math.max(-r.x / 100 * Q.width, Math.min((100 - r.x) / 100 * Q.width, L.clientX - Q.x)), Q.dy = Math.max(-r.y / 100 * Q.height, Math.min((100 - r.y) / 100 * Q.height, L.clientY - Q.y)), C.current || (C.current = Math.hypot(Q.dx, Q.dy) > 3), L.currentTarget.parentElement.style.transform = `translate(${Q.dx}px, ${Q.dy}px)`);
      }, onPointerUp: (L) => O(L, !0), onPointerCancel: (L) => O(L, !1), onLostPointerCapture: (L) => O(L, !1), onKeyDown: (L) => {
        !u || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(L.key) || (L.preventDefault(), d({ type: "pin/move", view: s, id: r.id, x: r.x + (L.key === "ArrowLeft" ? -1 : L.key === "ArrowRight" ? 1 : 0), y: r.y + (L.key === "ArrowUp" ? -1 : L.key === "ArrowDown" ? 1 : 0) }));
      }, children: [
        /* @__PURE__ */ c.jsx(Gi, { name: p?.attributes.icon ?? r.entity.split(".")[0] }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          Pn(p),
          /* @__PURE__ */ c.jsx("small", { children: I })
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: "map-pin-stem" }),
      /* @__PURE__ */ c.jsx("span", { className: "map-pin-dot" }),
      u && /* @__PURE__ */ c.jsx(Ye, { className: "pin-remove", variant: "secondary", size: "icon", "aria-label": `Remove pin ${Pn(p)}`, onClick: () => d({ type: "pin/remove", view: s, id: r.id }), children: /* @__PURE__ */ c.jsx(Zu, { className: "size-4" }) })
    ] }),
    k ? /* @__PURE__ */ c.jsx(E5, { id: r.entity, open: x, onOpenChange: m }) : /* @__PURE__ */ c.jsx(ja, { open: x, onOpenChange: m, children: /* @__PURE__ */ c.jsx(Aa, { side: "bottom", className: "settings-sheet", children: /* @__PURE__ */ c.jsx(jy, { id: r.entity }) }) })
  ] });
});
function F5({ view: i, version: r, editing: s, admin: u, registries: d, dispatch: p }) {
  const [y, v] = T.useState(), [g, b] = T.useState(!0), [x, m] = T.useState(""), [w, C] = T.useState(0), [k, q] = T.useState(4 / 3), [D, E] = T.useState(1), [B, I] = T.useState(!1), [O, L] = T.useState(!1), [Q, Z] = T.useState(""), K = T.useRef(null);
  T.useEffect(() => {
    let F = !0;
    return G5(r).then((ee) => {
      F && (v(ee), m(""), b(!1));
    }).catch((ee) => {
      F && (m(ee instanceof Error ? ee.message : "Could not load floor plan"), b(!1));
    }), () => {
      F = !1;
    };
  }, [r, w]);
  const P = /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("input", { ref: K, type: "file", accept: "image/png,image/jpeg,image/webp,image/svg+xml", "aria-label": "Floor plan image", hidden: !0, onChange: (F) => {
      const ee = F.target.files?.[0];
      F.target.value = "", ee && (I(!0), X5(ee).then((se) => p({ type: "floorplan", version: se })).catch((se) => ta(se instanceof Error ? se.message : "Upload failed")).finally(() => I(!1)));
    } }),
    /* @__PURE__ */ c.jsxs(Ye, { variant: "secondary", disabled: B, onClick: () => K.current?.click(), children: [
      /* @__PURE__ */ c.jsx(ow, { className: "size-4" }),
      B ? "Uploading…" : "Upload floor plan"
    ] })
  ] });
  return /* @__PURE__ */ c.jsxs("section", { className: "floorplan-view", "aria-label": "Floor plan", children: [
    s && /* @__PURE__ */ c.jsxs("div", { className: "editor-actions", children: [
      y && P,
      /* @__PURE__ */ c.jsxs(Ye, { variant: "secondary", disabled: !y, onClick: () => {
        Z(""), L(!0);
      }, children: [
        /* @__PURE__ */ c.jsx(Dr, { className: "size-4" }),
        "Add pin"
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: "settings-note", children: "Drag pins or use arrow keys to position them." })
    ] }),
    x ? /* @__PURE__ */ c.jsxs("div", { className: "map-empty", children: [
      /* @__PURE__ */ c.jsx("p", { role: "alert", children: x }),
      /* @__PURE__ */ c.jsx(Ye, { onClick: () => C((F) => F + 1), children: "Try again" })
    ] }) : y ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsxs("div", { className: "map-zoom", children: [
        /* @__PURE__ */ c.jsx(Ye, { variant: "secondary", size: "icon", "aria-label": "Zoom out", disabled: D <= 1, onClick: () => E((F) => Math.max(1, F - 0.25)), children: /* @__PURE__ */ c.jsx(lv, {}) }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          Math.round(D * 100),
          "%"
        ] }),
        /* @__PURE__ */ c.jsx(Ye, { variant: "secondary", size: "icon", "aria-label": "Zoom in", disabled: D >= 3, onClick: () => E((F) => Math.min(3, F + 0.25)), children: /* @__PURE__ */ c.jsx(Dr, {}) })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "map-scroll", children: /* @__PURE__ */ c.jsx("div", { className: "map-extent", style: { width: `${D * 100}%`, aspectRatio: k }, children: /* @__PURE__ */ c.jsxs("div", { className: "map-plane", style: { width: `${100 / D}%`, transform: `scale(${D})` }, children: [
        /* @__PURE__ */ c.jsx("img", { src: y, alt: "Home floor plan", draggable: !1, onLoad: (F) => {
          const ee = F.currentTarget;
          ee.naturalHeight && q(ee.naturalWidth / ee.naturalHeight);
        } }),
        i.pins?.map((F) => /* @__PURE__ */ c.jsx(I5, { pin: F, view: i.id, editing: s, dispatch: p }, F.id))
      ] }) }) })
    ] }) : /* @__PURE__ */ c.jsxs("div", { className: "map-empty", children: [
      /* @__PURE__ */ c.jsx(Du, { className: "size-12 text-primary" }),
      /* @__PURE__ */ c.jsx("h2", { children: g ? "Loading floor plan…" : "Your home, at a glance" }),
      /* @__PURE__ */ c.jsx("p", { children: g ? "Opening your map." : "Add a floor plan, then place controls where they belong." }),
      !g && u && s && P,
      !g && u && !s && /* @__PURE__ */ c.jsx("p", { children: "Open Edit dashboard to upload a floor plan." }),
      !g && !u && /* @__PURE__ */ c.jsx("p", { children: "Ask an administrator to add your floor plan." })
    ] }),
    /* @__PURE__ */ c.jsx(ja, { open: O, onOpenChange: L, children: /* @__PURE__ */ c.jsxs(Aa, { side: "bottom", className: "settings-sheet", children: [
      /* @__PURE__ */ c.jsxs(Al, { children: [
        /* @__PURE__ */ c.jsx(Ol, { children: "Add a pin" }),
        /* @__PURE__ */ c.jsx(kl, { children: "Choose an entity, then drag the pin into place." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "settings-body", children: [
        /* @__PURE__ */ c.jsx(Dy, { registries: d, selected: Q, onSelect: Z }),
        /* @__PURE__ */ c.jsx(Ye, { disabled: !Q, onClick: () => {
          p({ type: "pin/add", view: i.id, pin: { id: Ko(), entity: Q, x: 50, y: 50 } }), L(!1);
        }, children: "Add pin" })
      ] })
    ] }) })
  ] });
}
const W5 = Vv(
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
function qy({
  className: i,
  variant: r,
  size: s,
  ...u
}) {
  return /* @__PURE__ */ c.jsx(
    "section",
    {
      "data-slot": "panel",
      className: $t(W5({ variant: r, size: s }), i),
      ...u
    }
  );
}
const P5 = T.memo(function({ version: r }) {
  const [s, u] = T.useState(() => ({ version: r, src: d0(r) }));
  T.useEffect(() => {
    let p = !0;
    return Z5(r).then((y) => {
      p && u({ version: r, src: y });
    }).catch((y) => {
      p && ta(y instanceof Error ? y.message : "Could not load the background photo.");
    }), () => {
      p = !1;
    };
  }, [r]);
  const d = s.version === r ? s.src : d0(r);
  return d ? /* @__PURE__ */ c.jsxs("div", { className: "background-photo", "aria-hidden": !0, children: [
    /* @__PURE__ */ c.jsx("img", { src: d, alt: "" }),
    /* @__PURE__ */ c.jsx("div", { className: "background-scrim" })
  ] }) : null;
}), Ly = "(min-width: 768px)", e6 = (i) => {
  const r = window.matchMedia(Ly);
  return r.addEventListener("change", i), () => r.removeEventListener("change", i);
}, t6 = () => window.matchMedia(Ly).matches;
function n6() {
  return T.useSyncExternalStore(e6, t6, () => !1);
}
function a6({ views: i, selected: r, tablet: s, admin: u, editing: d, disabled: p, select: y, onSettings: v, onEdit: g }) {
  const b = T.useRef(null), x = () => {
    b.current && (b.current.open = !1);
  }, m = i.find((w) => w.kind === "map");
  return /* @__PURE__ */ c.jsxs("nav", { className: s ? "top-navigation" : "mobile-navigation", "aria-label": "Rooms", inert: p, children: [
    s && /* @__PURE__ */ c.jsxs("details", { ref: b, className: "navigation-menu", onBlur: (w) => {
      w.currentTarget.contains(w.relatedTarget) || x();
    }, onKeyDown: (w) => {
      w.key === "Escape" && (x(), b.current?.querySelector("summary")?.focus());
    }, children: [
      /* @__PURE__ */ c.jsx("summary", { "aria-label": "Dashboard menu", children: /* @__PURE__ */ c.jsx(tw, { className: "size-5" }) }),
      /* @__PURE__ */ c.jsxs("div", { className: "navigation-menu-items", children: [
        m && /* @__PURE__ */ c.jsxs("button", { onClick: () => {
          y(m.id), x();
        }, children: [
          /* @__PURE__ */ c.jsx(Du, { className: "size-5" }),
          "Map"
        ] }),
        /* @__PURE__ */ c.jsxs("button", { "aria-label": "Settings", onClick: () => {
          x(), b.current?.querySelector("summary")?.focus(), v();
        }, children: [
          /* @__PURE__ */ c.jsx(g0, { className: "size-5" }),
          "Settings"
        ] }),
        u && !d && /* @__PURE__ */ c.jsxs("button", { "aria-label": "Edit dashboard", onClick: () => {
          x(), g();
        }, children: [
          /* @__PURE__ */ c.jsx(m0, { className: "size-5" }),
          "Edit"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "navigation-tabs", children: i.filter((w) => !s || w.kind !== "map").map((w) => /* @__PURE__ */ c.jsxs("button", { "aria-label": w.title, "aria-controls": "view-content", "aria-current": w.id === r ? "page" : void 0, onClick: (C) => {
      y(w.id), C.currentTarget.scrollIntoView?.({ block: "nearest", inline: "nearest" });
    }, children: [
      !s && /* @__PURE__ */ c.jsx(Gi, { name: w.icon }),
      /* @__PURE__ */ c.jsx("span", { children: w.title })
    ] }, w.id)) })
  ] });
}
function Kd({ children: i }) {
  return /* @__PURE__ */ c.jsxs("main", { className: "loading-screen", children: [
    /* @__PURE__ */ c.jsx(Sv, { className: "size-10 text-primary" }),
    /* @__PURE__ */ c.jsx(qy, { children: i })
  ] });
}
function i6({ host: i }) {
  const r = cw(), [s, u] = T.useState(), [d, p] = T.useState(), [y, v] = T.useState(""), [g, b] = T.useState(0), [x, m] = T.useState("home"), [w, C] = T.useState(!1), [k, q] = T.useState(!1), [D, E] = T.useState(!1), B = n6(), I = T.useRef(void 0), O = T.useRef(void 0), L = T.useRef(!1), Q = T.useRef(!1), Z = T.useRef(void 0);
  if (T.useEffect(() => {
    if (!r) return;
    let X = !0, te, oe = 0;
    const _e = async () => {
      const ge = ++oe;
      try {
        const [rt, zt] = await Promise.all([Cd.load(), hw()]);
        if (!X || ge !== oe) return;
        const Mt = rt ?? Gg(ft.getHass().states, zt);
        if (L.current) {
          Q.current = !0;
          return;
        }
        O.current = Mt, p(zt), u(Mt), v("");
      } catch (rt) {
        X && ge === oe && v(rt instanceof Error ? rt.message : "Could not load dashboard");
      }
    };
    return Z.current = _e, Cd.subscribe(() => {
      _e();
    }).then((ge) => {
      X ? te = ge : ge();
    }).catch(() => {
      X && ta("Live layout updates are unavailable. Reload to see changes from other devices.");
    }), _e(), () => {
      X = !1, te?.();
    };
  }, [r, g]), T.useEffect(() => {
    s && (i.setAttribute("data-palette", s.palette), i.setAttribute("data-lite", String(Av(s.lite))));
  }, [s, i]), !r) return /* @__PURE__ */ c.jsx(Kd, { children: /* @__PURE__ */ c.jsx("p", { children: "Connecting to Home Assistant…" }) });
  if (y && !s) return /* @__PURE__ */ c.jsxs(Kd, { children: [
    /* @__PURE__ */ c.jsx("p", { role: "alert", children: y }),
    /* @__PURE__ */ c.jsx(Ye, { onClick: () => b((X) => X + 1), children: "Try again" })
  ] });
  if (!s) return /* @__PURE__ */ c.jsx(Kd, { children: /* @__PURE__ */ c.jsx("p", { children: "Opening your home…" }) });
  const K = s.views.find((X) => X.id === x) ?? s.views[0], P = ft.getHass().user.is_admin, F = () => {
    C(!1), L.current = !1, O.current && u(O.current), Q.current && (Q.current = !1, Z.current?.());
  }, ee = (X) => {
    L.current = !0, u((te) => te && bw(te, X));
  }, se = async (X = s) => {
    try {
      return await Cd.save(X), O.current = X, L.current = !1, Q.current = !1, C(!1), Z.current?.(), !0;
    } catch {
      return ta("Could not save your dashboard. Try again."), !1;
    }
  }, Ee = () => {
    I.current = s, L.current = !0;
  }, pe = () => {
    L.current = !0, C(!0);
  }, Ne = /* @__PURE__ */ c.jsxs("div", { className: "header-actions", inert: k, children: [
    !B && P && !w && /* @__PURE__ */ c.jsx(Ye, { variant: "secondary", size: "icon", "aria-label": "Edit dashboard", onClick: pe, children: /* @__PURE__ */ c.jsx(m0, { className: "size-5" }) }),
    /* @__PURE__ */ c.jsx($5, { layout: s, admin: P, editing: w, open: D, setOpen: E, showTrigger: !B, onBegin: Ee, onPreview: (X) => ee({ type: "reset", layout: X }), onCancel: () => {
      w && I.current ? u(I.current) : F();
    }, onReset: () => {
      d && ee({ type: "reset", layout: Gg(ft.getHass().states, d) });
    }, onSave: w ? async (X) => (u(X), !0) : se })
  ] });
  return /* @__PURE__ */ c.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ c.jsx(P5, { version: s.backgroundVersion }),
    /* @__PURE__ */ c.jsx(a6, { views: s.views, selected: K?.id, tablet: B, admin: P, editing: w, disabled: k, select: m, onSettings: () => {
      Ee(), E(!0);
    }, onEdit: pe }),
    /* @__PURE__ */ c.jsxs("div", { className: "main-column", children: [
      /* @__PURE__ */ c.jsx(V5, { title: K?.title ?? "Home", settings: Ne, summary: K?.id === "home" }),
      w && /* @__PURE__ */ c.jsxs("div", { className: "edit-bar", children: [
        /* @__PURE__ */ c.jsx("span", { children: "Editing dashboard" }),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx(Ye, { variant: "secondary", disabled: k, onClick: F, children: "Cancel" }),
          /* @__PURE__ */ c.jsx(Ye, { disabled: k, onClick: () => {
            q(!0), se().finally(() => q(!1));
          }, children: k ? "Saving…" : "Save" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("main", { inert: k, className: "section-grid", id: "view-content", "aria-label": K?.title ?? "Dashboard", children: [
        w && K && /* @__PURE__ */ c.jsx(q5, { view: K, views: s.views, registries: d, dispatch: ee, select: m }),
        y && /* @__PURE__ */ c.jsx("p", { role: "alert", children: y }),
        K?.kind === "map" && d && /* @__PURE__ */ c.jsx(F5, { view: K, version: s.floorplanVersion, editing: w, admin: P, registries: d, dispatch: ee }, K.id),
        K?.sections.map((X, te) => d && (w || X.widgets.length > 0) && /* @__PURE__ */ c.jsx(B5, { section: X, view: K.id, editing: w, registries: d, dispatch: ee, index: te, length: K.sections.length, navigate: (oe) => {
          const _e = s.views.find((ge) => ge.areaId === oe);
          _e && m(_e.id);
        } }, X.id)),
        K?.kind !== "map" && !K?.sections.some((X) => X.widgets.length) && /* @__PURE__ */ c.jsx(qy, { children: /* @__PURE__ */ c.jsx("p", { children: "No controls in this room yet." }) })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(c5, {})
  ] });
}
const C2 = `@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-duration:initial;--tw-ease:initial}}}@layer theme{:root,:host{--font-sans:ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;--spacing:.25rem;--container-sm:24rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--font-weight-light:300;--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--tracking-tight:-.025em;--leading-tight:1.25;--radius-2xl:calc(var(--radius) * 1.8);--radius-3xl:calc(var(--radius) * 2.2);--ease-out:cubic-bezier(0, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;--default-mono-font-family:ui-monospace, monospace}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}body{min-width:320px;margin:0}pinea-dashboard-panel{min-height:100dvh;display:block}button,summary,select{touch-action:manipulation}button{min-width:44px;min-height:44px}:focus-visible{outline:2px solid var(--ring);outline-offset:4px}::selection{background:var(--primary);color:var(--primary-foreground)}*{scrollbar-color:var(--surface-3) var(--background);scrollbar-width:thin;border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"cv11","ss01"}button:not(:disabled),[role=button]:not(:disabled){cursor:pointer}html{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.collapse{visibility:collapse}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:0}.top-\\(--active-tab-top\\){top:var(--active-tab-top)}.top-2{top:calc(var(--spacing) * 2)}.top-5{top:calc(var(--spacing) * 5)}.right-2{right:calc(var(--spacing) * 2)}.right-5{right:calc(var(--spacing) * 5)}.left-0{left:0}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-50{z-index:50}.col-span-3{grid-column:span 3/span 3}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.mt-1{margin-top:var(--spacing)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-6{margin-top:calc(var(--spacing) * 6)}.mt-auto{margin-top:auto}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-flex{display:inline-flex}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-2\\.5{width:calc(var(--spacing) * 2.5);height:calc(var(--spacing) * 2.5)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-8{width:calc(var(--spacing) * 8);height:calc(var(--spacing) * 8)}.size-9{width:calc(var(--spacing) * 9);height:calc(var(--spacing) * 9)}.size-10{width:calc(var(--spacing) * 10);height:calc(var(--spacing) * 10)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.size-12{width:calc(var(--spacing) * 12);height:calc(var(--spacing) * 12)}.size-full{width:100%;height:100%}.h-\\(--active-tab-height\\){height:var(--active-tab-height)}.h-2{height:calc(var(--spacing) * 2)}.h-7{height:calc(var(--spacing) * 7)}.h-8{height:calc(var(--spacing) * 8)}.h-9{height:calc(var(--spacing) * 9)}.h-11{height:calc(var(--spacing) * 11)}.h-14{height:calc(var(--spacing) * 14)}.h-20{height:calc(var(--spacing) * 20)}.h-full{height:100%}.w-\\(--active-tab-width\\){width:var(--active-tab-width)}.w-56{width:calc(var(--spacing) * 56)}.w-\\[3\\.875rem\\]{width:3.875rem}.w-full{width:100%}.min-w-0{min-width:0}.flex-1{flex:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.translate-x-\\(--active-tab-left\\){--tw-translate-x:var(--active-tab-left);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.list-none{list-style-type:none}.grid-cols-\\[auto_minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:auto minmax(0,1fr) auto}.grid-cols-subgrid{grid-template-columns:subgrid}.flex-col{flex-direction:column}.place-items-center{place-items:center}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-x-4{column-gap:calc(var(--spacing) * 4)}.gap-y-3{row-gap:calc(var(--spacing) * 3)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.rounded-2xl{border-radius:calc(var(--radius) * 1.8)}.rounded-3xl{border-radius:calc(var(--radius) * 2.2)}.rounded-\\[0\\.625rem\\]{border-radius:.625rem}.rounded-\\[1\\.75rem\\]{border-radius:1.75rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius)}.rounded-xl{border-radius:calc(var(--radius) * 1.4)}.border{border-style:var(--tw-border-style);border-width:1px}.border-border{border-color:var(--border)}.border-glass-border{border-color:var(--glass-border)}.border-transparent{border-color:#0000}.bg-background\\/60{background-color:var(--background)}@supports (color:color-mix(in lab,red,red)){.bg-background\\/60{background-color:color-mix(in oklab,var(--background) 60%,transparent)}}.bg-destructive\\/15{background-color:var(--destructive)}@supports (color:color-mix(in lab,red,red)){.bg-destructive\\/15{background-color:color-mix(in oklab,var(--destructive) 15%,transparent)}}.bg-foreground{background-color:var(--foreground)}.bg-glass,.bg-glass\\/50{background-color:var(--glass)}@supports (color:color-mix(in lab,red,red)){.bg-glass\\/50{background-color:color-mix(in oklab,var(--glass) 50%,transparent)}}.bg-popover{background-color:var(--popover)}.bg-primary{background-color:var(--primary)}.bg-sidebar-accent{background-color:var(--sidebar-accent)}.bg-surface-1,.bg-surface-1\\/85{background-color:var(--surface-1)}@supports (color:color-mix(in lab,red,red)){.bg-surface-1\\/85{background-color:color-mix(in oklab,var(--surface-1) 85%,transparent)}}.bg-surface-2{background-color:var(--surface-2)}.bg-surface-3{background-color:var(--surface-3)}.bg-track{background-color:var(--track)}.bg-transparent{background-color:#0000}.bg-linear-to-r{--tw-gradient-position:to right}@supports (background-image:linear-gradient(in lab,red,red)){.bg-linear-to-r{--tw-gradient-position:to right in oklab}}.bg-linear-to-r{background-image:linear-gradient(var(--tw-gradient-stops))}.bg-\\[radial-gradient\\(circle\\,var\\(--muted-foreground\\)_1px\\,transparent_1\\.5px\\)\\]{background-image:radial-gradient(circle,var(--muted-foreground) 1px,transparent 1.5px)}.from-chart-4\\/70{--tw-gradient-from:var(--chart-4)}@supports (color:color-mix(in lab,red,red)){.from-chart-4\\/70{--tw-gradient-from:color-mix(in oklab, var(--chart-4) 70%, transparent)}}.from-chart-4\\/70{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-primary-deep{--tw-gradient-from:var(--primary-deep);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-chart-3\\/70{--tw-gradient-to:var(--chart-3)}@supports (color:color-mix(in lab,red,red)){.to-chart-3\\/70{--tw-gradient-to:color-mix(in oklab, var(--chart-3) 70%, transparent)}}.to-chart-3\\/70{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-primary{--tw-gradient-to:var(--primary);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.bg-size-\\[16px_16px\\]{background-size:16px 16px}.bg-clip-padding{background-clip:padding-box}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-6{padding-inline:calc(var(--spacing) * 6)}.pt-0{padding-top:0}.pr-4{padding-right:calc(var(--spacing) * 4)}.pr-16{padding-right:calc(var(--spacing) * 16)}.pb-0{padding-bottom:0}.text-right{text-align:right}.font-heading{font-family:var(--font-sans)}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[0\\.8rem\\]{font-size:.8rem}.text-\\[0\\.95rem\\]{font-size:.95rem}.text-\\[15px\\]{font-size:15px}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-light{--tw-font-weight:var(--font-weight-light);font-weight:var(--font-weight-light)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-\\[0\\.16em\\]{--tw-tracking:.16em;letter-spacing:.16em}.tracking-tight{--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight)}.whitespace-nowrap{white-space:nowrap}.text-background{color:var(--background)}.text-card-foreground{color:var(--card-foreground)}.text-destructive{color:var(--destructive)}.text-foreground,.text-foreground\\/80{color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){.text-foreground\\/80{color:color-mix(in oklab,var(--foreground) 80%,transparent)}}.text-muted-foreground{color:var(--muted-foreground)}.text-popover-foreground{color:var(--popover-foreground)}.text-primary{color:var(--primary)}.text-primary-foreground{color:var(--primary-foreground)}.text-sidebar-accent-foreground{color:var(--sidebar-accent-foreground)}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.underline-offset-4{text-underline-offset:4px}.accent-auto{accent-color:auto}.accent-foreground{accent-color:var(--foreground)}.opacity-0{opacity:0}.opacity-35{opacity:.35}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_0_20px_-4px_var\\(--primary\\)\\]{--tw-shadow:0 0 20px -4px var(--tw-shadow-color,var(--primary));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_16px_40px_-12px_rgb\\(0_0_0\\/0\\.2\\)\\]{--tw-shadow:0 16px 40px -12px var(--tw-shadow-color,#0003);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_24px_48px_-24px_rgb\\(0_0_0\\/0\\.6\\)\\]{--tw-shadow:0 24px 48px -24px var(--tw-shadow-color,#0009);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_0_var\\(--glass-border\\)\\,0_6px_16px_-8px_rgb\\(0_0_0\\/0\\.45\\)\\]{--tw-shadow:inset 0 1px 0 0 var(--tw-shadow-color,var(--glass-border)), 0 6px 16px -8px var(--tw-shadow-color,#00000073);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_oklch\\,var\\(--primary-soft\\)_60\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--primary-soft))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_oklch\\,var\\(--primary-soft\\)_60\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in oklch,var(--primary-soft) 60%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_oklch\\,var\\(--primary-soft\\)_60\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_var\\(--glass-border\\)\\,0_24px_48px_-24px_rgb\\(0_0_0\\/0\\.6\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--glass-border)), 0 24px 48px -24px var(--tw-shadow-color,#0009);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_var\\(--glass-border\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--glass-border));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-4{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-primary\\/25{--tw-ring-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ring-primary\\/25{--tw-ring-color:color-mix(in oklab, var(--primary) 25%, transparent)}}.ring-surface-1{--tw-ring-color:var(--surface-1)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.transition-\\[transform\\,opacity\\]{transition-property:transform,opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-none{transition-property:none}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-\\[cubic-bezier\\(0\\.32\\,0\\.72\\,0\\,1\\)\\]{--tw-ease:cubic-bezier(.32,.72,0,1);transition-timing-function:cubic-bezier(.32,.72,0,1)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}@media(hover:hover){:is(:where(.group\\/nav-item):hover .group-hover\\/nav-item\\:bg-foreground\\/5){background-color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/nav-item):hover .group-hover\\/nav-item\\:bg-foreground\\/5){background-color:color-mix(in oklab,var(--foreground) 5%,transparent)}}.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--foreground\\)\\,var\\(--background\\)_12\\%\\)\\]:hover{background-color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--foreground\\)\\,var\\(--background\\)_12\\%\\)\\]:hover{background-color:color-mix(in oklch,var(--foreground),var(--background) 12%)}}.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--glass\\)\\,var\\(--foreground\\)_10\\%\\)\\]:hover{background-color:var(--glass)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--glass\\)\\,var\\(--foreground\\)_10\\%\\)\\]:hover{background-color:color-mix(in oklch,var(--glass),var(--foreground) 10%)}}.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--primary\\)\\,var\\(--foreground\\)_12\\%\\)\\]:hover{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--primary\\)\\,var\\(--foreground\\)_12\\%\\)\\]:hover{background-color:color-mix(in oklch,var(--primary),var(--foreground) 12%)}}.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--surface-3\\)\\,var\\(--foreground\\)_8\\%\\)\\]:hover{background-color:var(--surface-3)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-\\[color-mix\\(in_oklch\\,var\\(--surface-3\\)\\,var\\(--foreground\\)_8\\%\\)\\]:hover{background-color:color-mix(in oklch,var(--surface-3),var(--foreground) 8%)}}.hover\\:bg-destructive\\/25:hover{background-color:var(--destructive)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-destructive\\/25:hover{background-color:color-mix(in oklab,var(--destructive) 25%,transparent)}}.hover\\:bg-foreground\\/5:hover{background-color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-foreground\\/5:hover{background-color:color-mix(in oklab,var(--foreground) 5%,transparent)}}.hover\\:bg-sidebar-accent:hover{background-color:var(--sidebar-accent)}.hover\\:bg-surface-3:hover{background-color:var(--surface-3)}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:underline:hover{text-decoration-line:underline}}.focus-visible\\:ring-3:focus-visible{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-destructive\\/30:focus-visible{--tw-ring-color:var(--destructive)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:ring-destructive\\/30:focus-visible{--tw-ring-color:color-mix(in oklab, var(--destructive) 30%, transparent)}}.focus-visible\\:ring-ring\\/40:focus-visible{--tw-ring-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:ring-ring\\/40:focus-visible{--tw-ring-color:color-mix(in oklab, var(--ring) 40%, transparent)}}.focus-visible\\:ring-ring\\/50:focus-visible{--tw-ring-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:ring-ring\\/50:focus-visible{--tw-ring-color:color-mix(in oklab, var(--ring) 50%, transparent)}}.active\\:not-aria-\\[haspopup\\]\\:scale-\\[0\\.98\\]:active:not([aria-haspopup]){scale:.98}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.has-data-\\[icon\\=inline-end\\]\\:pr-2:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 2)}.has-data-\\[icon\\=inline-end\\]\\:pr-2\\.5:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 2.5)}.has-data-\\[icon\\=inline-end\\]\\:pr-3:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 3)}.has-data-\\[icon\\=inline-end\\]\\:pr-5:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 5)}.has-data-\\[icon\\=inline-start\\]\\:pl-2:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 2)}.has-data-\\[icon\\=inline-start\\]\\:pl-2\\.5:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 2.5)}.has-data-\\[icon\\=inline-start\\]\\:pl-3:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 3)}.has-data-\\[icon\\=inline-start\\]\\:pl-5:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 5)}.aria-expanded\\:bg-\\[color-mix\\(in_oklch\\,var\\(--surface-3\\)\\,var\\(--foreground\\)_8\\%\\)\\][aria-expanded=true]{background-color:var(--surface-3)}@supports (color:color-mix(in lab,red,red)){.aria-expanded\\:bg-\\[color-mix\\(in_oklch\\,var\\(--surface-3\\)\\,var\\(--foreground\\)_8\\%\\)\\][aria-expanded=true]{background-color:color-mix(in oklch,var(--surface-3),var(--foreground) 8%)}}.aria-expanded\\:bg-surface-3[aria-expanded=true]{background-color:var(--surface-3)}.aria-invalid\\:border-destructive[aria-invalid=true]{border-color:var(--destructive)}.aria-invalid\\:ring-3[aria-invalid=true]{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.aria-invalid\\:ring-destructive\\/25[aria-invalid=true]{--tw-ring-color:var(--destructive)}@supports (color:color-mix(in lab,red,red)){.aria-invalid\\:ring-destructive\\/25[aria-invalid=true]{--tw-ring-color:color-mix(in oklab, var(--destructive) 25%, transparent)}}.data-active\\:text-foreground[data-active]{color:var(--foreground)}.data-ending-style\\:opacity-0[data-ending-style],.data-starting-style\\:opacity-0[data-starting-style]{opacity:0}.data-\\[side\\=bottom\\]\\:inset-x-2[data-side=bottom]{inset-inline:calc(var(--spacing) * 2)}.data-\\[side\\=bottom\\]\\:bottom-2[data-side=bottom]{bottom:calc(var(--spacing) * 2)}.data-\\[side\\=bottom\\]\\:h-auto[data-side=bottom]{height:auto}.data-\\[side\\=bottom\\]\\:data-ending-style\\:translate-y-\\[2\\.5rem\\][data-side=bottom][data-ending-style],.data-\\[side\\=bottom\\]\\:data-starting-style\\:translate-y-\\[2\\.5rem\\][data-side=bottom][data-starting-style]{--tw-translate-y:2.5rem;translate:var(--tw-translate-x) var(--tw-translate-y)}.data-\\[side\\=left\\]\\:inset-y-2[data-side=left]{inset-block:calc(var(--spacing) * 2)}.data-\\[side\\=left\\]\\:left-2[data-side=left]{left:calc(var(--spacing) * 2)}.data-\\[side\\=left\\]\\:w-3\\/4[data-side=left]{width:75%}.data-\\[side\\=left\\]\\:data-ending-style\\:translate-x-\\[-2\\.5rem\\][data-side=left][data-ending-style],.data-\\[side\\=left\\]\\:data-starting-style\\:translate-x-\\[-2\\.5rem\\][data-side=left][data-starting-style]{--tw-translate-x:-2.5rem;translate:var(--tw-translate-x) var(--tw-translate-y)}.data-\\[side\\=right\\]\\:inset-y-2[data-side=right]{inset-block:calc(var(--spacing) * 2)}.data-\\[side\\=right\\]\\:right-2[data-side=right]{right:calc(var(--spacing) * 2)}.data-\\[side\\=right\\]\\:w-3\\/4[data-side=right]{width:75%}.data-\\[side\\=right\\]\\:data-ending-style\\:translate-x-\\[2\\.5rem\\][data-side=right][data-ending-style],.data-\\[side\\=right\\]\\:data-starting-style\\:translate-x-\\[2\\.5rem\\][data-side=right][data-starting-style]{--tw-translate-x:2.5rem;translate:var(--tw-translate-x) var(--tw-translate-y)}.data-\\[side\\=top\\]\\:inset-x-2[data-side=top]{inset-inline:calc(var(--spacing) * 2)}.data-\\[side\\=top\\]\\:top-2[data-side=top]{top:calc(var(--spacing) * 2)}.data-\\[side\\=top\\]\\:h-auto[data-side=top]{height:auto}.data-\\[side\\=top\\]\\:data-ending-style\\:translate-y-\\[-2\\.5rem\\][data-side=top][data-ending-style],.data-\\[side\\=top\\]\\:data-starting-style\\:translate-y-\\[-2\\.5rem\\][data-side=top][data-starting-style]{--tw-translate-y:-2.5rem;translate:var(--tw-translate-x) var(--tw-translate-y)}@media(prefers-reduced-motion:reduce){.motion-reduce\\:transition-none{transition-property:none}}@media(min-width:40rem){.data-\\[side\\=left\\]\\:sm\\:max-w-sm[data-side=left],.data-\\[side\\=right\\]\\:sm\\:max-w-sm[data-side=right]{max-width:var(--container-sm)}}.dark\\:shadow-\\[0_24px_64px_-16px_rgb\\(0_0_0\\/0\\.7\\)\\]:where(:host(:not([data-palette=sand])),:host(:not([data-palette=sand])) *,[data-palette]:not([data-palette=sand]),[data-palette]:not([data-palette=sand]) *){--tw-shadow:0 24px 64px -16px var(--tw-shadow-color,#000000b3);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.\\[\\&_svg\\]\\:pointer-events-none svg{pointer-events:none}.\\[\\&_svg\\]\\:size-5 svg{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}.data-active\\:\\[\\&_svg\\]\\:text-primary[data-active] svg{color:var(--primary)}.\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-3 svg:not([class*=size-]){width:calc(var(--spacing) * 3);height:calc(var(--spacing) * 3)}.\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-3\\.5 svg:not([class*=size-]){width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-4 svg:not([class*=size-]){width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}}:host,:root,[data-palette=frost],:host([data-palette=frost]){color-scheme:dark;--radius:1rem;--background:#0e171f;--foreground:#eaf1f5;--card:#16212a;--card-foreground:#eaf1f5;--popover:#1f2b34;--popover-foreground:#eaf1f5;--primary:#9de0fb;--primary-foreground:#0f2a3a;--secondary:#2b3741;--secondary-foreground:#eaf1f5;--muted:#1f2b34;--muted-foreground:#8c99a3;--accent:#2b3741;--accent-foreground:#eaf1f5;--destructive:#f2867a;--border:#ffffff14;--input:#ffffff1f;--ring:#9de0fb;--chart-1:#9de0fb;--chart-2:#5fafdf;--chart-3:#d7dee3;--chart-4:#6e7a84;--chart-5:#2b3741;--sidebar:#111b24;--sidebar-foreground:#eaf1f5;--sidebar-primary:#9de0fb;--sidebar-primary-foreground:#0f2a3a;--sidebar-accent:#4c5760;--sidebar-accent-foreground:#eaf1f5;--sidebar-border:#ffffff14;--sidebar-ring:#9de0fb;--surface-1:#16212a;--surface-2:#27343c;--surface-3:#333e47;--track:#2b3741;--glass:#ffffff12;--glass-border:#ffffff2e;--primary-deep:#5fafdf;--primary-soft:#d4eefc;--warning:#f5c76b;--poster:#617482;--poster-foreground:#f2f6f8}[data-palette=fairway],:host([data-palette=fairway]){color-scheme:dark;--radius:1rem;--background:#0c1a0d;--foreground:#eef5e6;--card:#142416;--card-foreground:#eef5e6;--popover:#1e3020;--popover-foreground:#eef5e6;--primary:#c7ed48;--primary-foreground:#16240a;--secondary:#26392a;--secondary-foreground:#eef5e6;--muted:#1e3020;--muted-foreground:#93a68f;--accent:#26392a;--accent-foreground:#eef5e6;--destructive:#f2867a;--border:#ffffff14;--input:#ffffff1f;--ring:#c7ed48;--chart-1:#c7ed48;--chart-2:#7fb83a;--chart-3:#dce6d4;--chart-4:#6e8069;--chart-5:#26392a;--sidebar:#0f1f10;--sidebar-foreground:#eef5e6;--sidebar-primary:#c7ed48;--sidebar-primary-foreground:#16240a;--sidebar-accent:#3a4a3a;--sidebar-accent-foreground:#eef5e6;--sidebar-border:#ffffff14;--sidebar-ring:#c7ed48;--surface-1:#142416;--surface-2:#1e3020;--surface-3:#26392a;--track:#26392a;--glass:#ffffff10;--glass-border:#ffffff2a;--primary-deep:#7fb83a;--primary-soft:#e3f6a6;--warning:#f5c76b;--poster:#6f816b;--poster-foreground:#f1f5ee}[data-palette=canopy],:host([data-palette=canopy]){color-scheme:dark;--radius:1rem;--background:#0a120b;--foreground:#eef3ea;--card:#121c13;--card-foreground:#eef3ea;--popover:#1b281c;--popover-foreground:#eef3ea;--primary:#c9ef4a;--primary-foreground:#16240a;--secondary:#233224;--secondary-foreground:#eef3ea;--muted:#1b281c;--muted-foreground:#90a08c;--accent:#233224;--accent-foreground:#eef3ea;--destructive:#f2867a;--border:#ffffff14;--input:#ffffff1f;--ring:#c9ef4a;--chart-1:#c9ef4a;--chart-2:#4fae5e;--chart-3:#dce4d8;--chart-4:#6c7c69;--chart-5:#233224;--sidebar:#0d170e;--sidebar-foreground:#eef3ea;--sidebar-primary:#c9ef4a;--sidebar-primary-foreground:#16240a;--sidebar-accent:#3a463a;--sidebar-accent-foreground:#eef3ea;--sidebar-border:#ffffff14;--sidebar-ring:#c9ef4a;--surface-1:#121c13;--surface-2:#1b281c;--surface-3:#233224;--track:#233224;--glass:#ffffff10;--glass-border:#ffffff2a;--primary-deep:#4fae5e;--primary-soft:#e4f7a9;--warning:#f5c76b;--poster:#98a792;--poster-foreground:#162012}[data-palette=ember],:host([data-palette=ember]){color-scheme:dark;--radius:1rem;--background:#17120d;--foreground:#f6ebdd;--card:#221a12;--card-foreground:#f6ebdd;--popover:#2e2419;--popover-foreground:#f6ebdd;--primary:#f2b25c;--primary-foreground:#2a1806;--secondary:#3a2e21;--secondary-foreground:#f6ebdd;--muted:#2e2419;--muted-foreground:#b09b83;--accent:#3a2e21;--accent-foreground:#f6ebdd;--destructive:#f2867a;--border:#ffffff14;--input:#ffffff1f;--ring:#f2b25c;--chart-1:#f2b25c;--chart-2:#d9823b;--chart-3:#ead9c2;--chart-4:#8a7660;--chart-5:#3a2e21;--sidebar:#1b150f;--sidebar-foreground:#f6ebdd;--sidebar-primary:#f2b25c;--sidebar-primary-foreground:#2a1806;--sidebar-accent:#4a3c2c;--sidebar-accent-foreground:#f6ebdd;--sidebar-border:#ffffff14;--sidebar-ring:#f2b25c;--surface-1:#221a12;--surface-2:#2e2419;--surface-3:#3a2e21;--track:#3a2e21;--glass:#ffffff10;--glass-border:#ffffff2a;--primary-deep:#d9823b;--primary-soft:#fbe1b8;--warning:#f5c76b;--poster:#d9c7ae;--poster-foreground:#2a2016}[data-palette=sand],:host([data-palette=sand]){color-scheme:light;--radius:1rem;--background:#f4ece0;--foreground:#2a2016;--card:#fbf6ef;--card-foreground:#2a2016;--popover:#fffdf9;--popover-foreground:#2a2016;--primary:#e9a24a;--primary-foreground:#2a1806;--secondary:#eadfcf;--secondary-foreground:#2a2016;--muted:#eadfcf;--muted-foreground:#6f604e;--accent:#e4d6c2;--accent-foreground:#2a2016;--destructive:#c4493b;--border:#2a20161a;--input:#2a201629;--ring:#e9a24a;--chart-1:#e9a24a;--chart-2:#b8692a;--chart-3:#2a2016;--chart-4:#a8957f;--chart-5:#e4d6c2;--sidebar:#efe5d6;--sidebar-foreground:#2a2016;--sidebar-primary:#e9a24a;--sidebar-primary-foreground:#2a1806;--sidebar-accent:#e0d1bb;--sidebar-accent-foreground:#2a2016;--sidebar-border:#2a20161a;--sidebar-ring:#e9a24a;--surface-1:#fbf6ef;--surface-2:#f1e7d9;--surface-3:#e7dac8;--track:#e4d6c2;--glass:#ffffffb3;--glass-border:#ffffffe6;--primary-deep:#b8692a;--primary-soft:#fbe1b8;--warning:#b8692a;--poster:#d9c7ae;--poster-foreground:#2a2016}:host{--sa-top:var(--safe-area-inset-top,env(safe-area-inset-top,0px));--sa-bottom:var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px));--sa-left:var(--safe-area-content-inset-left,var(--safe-area-inset-left,env(safe-area-inset-left,0px)));--sa-right:var(--safe-area-content-inset-right,var(--safe-area-inset-right,env(safe-area-inset-right,0px)));background:var(--background);width:100%;min-height:100%;color:var(--foreground);font-family:var(--font-sans);font-size:16px;line-height:1.5;display:flow-root;position:relative}#pinea-root{background:var(--background);min-height:100%;position:relative}.app-shell{--nav-height:76px;background:var(--background);width:100%;min-height:max(100%,100dvh);position:relative}.main-column{padding:calc(24px + var(--sa-top)) calc(16px + var(--sa-right)) calc(var(--nav-height) + 32px + var(--sa-bottom)) calc(16px + var(--sa-left));min-width:0}.app-header{padding-bottom:4px}.header-top,.tile-top{justify-content:space-between;align-items:center;gap:12px;display:flex}.header-top{align-items:flex-start}.app-header h1{letter-spacing:-.03em;overflow-wrap:anywhere;min-width:0;font-size:46px;font-weight:300;line-height:1.15}.header-right{flex-direction:column;align-items:flex-end;gap:12px;display:flex}.weather-summary{text-align:right;align-items:center;gap:8px;display:flex}.weather-summary strong{font-size:22px;font-weight:400}.weather-summary span{color:var(--muted-foreground);font-size:12px;display:block}.weather-summary>svg{width:28px;height:28px;color:var(--primary)}.summary-row{scrollbar-width:none;gap:8px;margin:24px -4px 0;padding:4px;display:flex;overflow-x:auto}.summary-chip{background:var(--surface-2);text-align:left;border-radius:999px;flex:none;align-items:center;gap:10px;min-height:62px;padding:10px 18px 10px 14px;display:flex}.summary-chip>svg{color:var(--primary);width:22px;height:22px}.summary-chip strong{font-size:14px;font-weight:500;display:block}.summary-chip small{color:var(--muted-foreground);font-size:12px;display:block}@supports (color:color-mix(in lab,red,red)){.summary-chip small{color:color-mix(in srgb,var(--muted-foreground) 92%,var(--foreground))}}.settings-note{color:var(--muted-foreground);font-size:13px}.presence-list{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.room-heading{text-align:left;align-items:center;gap:8px;display:inline-flex}.room-heading span{color:var(--muted-foreground);font-size:28px;font-weight:300}.dashboard-section{content-visibility:auto;contain-intrinsic-size:auto 300px;margin:32px 0}.dashboard-section h2{margin:0 0 14px;font-size:18px;font-weight:500}.dashboard-section summary{cursor:pointer;min-height:44px}.dashboard-section summary h2{margin-right:12px;display:inline}.dashboard-section details,details .widget-grid{margin-top:16px}.widget-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;display:grid}.widget-slot{min-width:0}.size-m{grid-column:span 2}.size-l{grid-column:1/-1}.entity-tile{border:1px solid var(--border);border-radius:var(--radius-2xl);background:var(--surface-1);text-align:left;overflow-wrap:anywhere;width:100%;height:100%;min-height:0;padding:20px;display:block}button.entity-tile{transition:transform .12s ease-out}button.entity-tile:active{transform:scale(.97)}button.entity-tile:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.entity-tile.is-on{background:color-mix(in srgb,var(--primary) 10%,var(--surface-1))}}.entity-tile.is-unavailable{color:var(--muted-foreground)}.tile-icon{width:40px;height:40px;color:var(--primary);background:var(--surface-3);border-radius:14px;place-items:center;display:grid}.is-on .tile-icon{color:var(--primary-foreground);background:var(--primary)}.state-pill{background:var(--surface-3);border-radius:999px;padding:5px 10px;font-size:11px}.tile-name{margin-top:18px;font-size:14px;font-weight:500}.tile-value{text-transform:capitalize;margin-top:6px;font-size:30px;line-height:1.2}.tile-value small{color:var(--muted-foreground);font-size:14px}.related-reading{justify-content:space-between;gap:12px;margin-top:10px;font-size:12px;display:flex}.related-reading>span:first-child{color:var(--muted-foreground)}.related-reading>span:last-child{white-space:nowrap}.entity-id{color:var(--muted-foreground);margin-top:6px;font-size:11px}.mobile-navigation{bottom:calc(10px + var(--sa-bottom));left:calc(12px + var(--sa-left));right:calc(12px + var(--sa-right));z-index:20;height:var(--nav-height,76px);border:1px solid var(--glass-border);background:var(--surface-2);box-shadow:0 8px 20px var(--border);border-radius:999px;padding:5px;display:flex;position:fixed}.mobile-navigation button{min-width:68px;min-height:56px;color:var(--muted-foreground);border-radius:999px;flex-direction:column;flex:none;justify-content:center;align-items:center;gap:4px;padding:4px 12px;font-size:10px;display:flex}.mobile-navigation button[aria-current=page]{background:var(--surface-3);color:var(--foreground)}.mobile-navigation button[aria-current=page] svg{color:var(--primary)}.settings-sheet{max-width:600px;max-height:90dvh;margin-inline:auto;overflow-y:auto}.settings-body{gap:28px;padding:16px 24px 28px;display:grid}.settings-body legend{margin-bottom:12px;font-weight:500}.palette-options{flex-wrap:wrap;gap:8px;display:flex}.palette-choice{border:1px solid #0000;border-radius:16px;flex-direction:column;flex:1;align-items:center;gap:8px;padding:8px 4px;font-size:12px;display:flex}.palette-choice[aria-pressed=true]{border-color:var(--ring)}.palette-choice>span{border-width:7px;border-radius:50%;width:36px;height:36px}.lite-options,.settings-actions{flex-wrap:wrap;gap:8px;display:flex}.settings-actions{justify-content:flex-end}.settings-note{margin-top:12px}.toast{z-index:100;bottom:calc(102px + var(--sa-bottom));background:var(--popover);width:max-content;max-width:calc(100vw - 32px);color:var(--foreground);border:1px solid var(--border);box-shadow:0 8px 20px var(--border);border-radius:24px;padding:14px 22px;position:fixed;left:50%;transform:translate(-50%)}.loading-screen{place-content:center;gap:24px;min-height:100dvh;padding:24px;display:grid}[data-lite=true] *,[data-lite=true] :before,[data-lite=true] :after{box-shadow:none!important}@media(min-width:768px){.main-column{padding:32px calc(32px + var(--sa-right)) calc(40px + var(--sa-bottom)) calc(32px + var(--sa-left))}.app-header h1{font-size:52px}.header-top{align-items:baseline}.weather-summary{align-items:flex-start}.weather-summary strong{font-size:30px;line-height:1.15}.weather-summary>svg{width:34px;height:34px}.summary-row{margin-top:32px}.toast{bottom:calc(24px + var(--sa-bottom))}}@media(min-width:1024px){.section-grid{grid-template-columns:repeat(auto-fill,minmax(340px,1fr));align-items:start;gap:32px 28px;margin-top:32px;display:grid}.section-grid>.dashboard-section{min-width:0;margin:0}.section-grid>:not(.room-section){grid-column:1/-1}.room-section>.widget-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.full-width-section .widget-grid{grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}}@media(prefers-reduced-motion:reduce){*,:before,:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}.entity-tile{overflow-wrap:normal;flex-direction:column;min-height:0;padding:22px;display:flex;position:relative;overflow:hidden}.widget-content{min-width:0;height:100%}.tile-action{text-align:left;border-radius:12px;width:100%;min-width:0;height:100%;display:block}.tile-action:disabled{cursor:default}.tile-top{gap:8px;min-width:0}.tile-icon{border-radius:50%;flex-shrink:0;width:38px;height:38px}.tile-name{white-space:nowrap;text-overflow:ellipsis;max-width:100%;font-weight:400;overflow:hidden}.tile-value{letter-spacing:-.03em;white-space:nowrap;align-items:baseline;gap:4px;max-width:100%;font-size:clamp(32px,4vw,46px);font-weight:300;display:flex}.tile-value small{letter-spacing:0;font-size:16px;font-weight:400}.state-pill{justify-content:center;align-items:center;gap:5px;min-width:0;max-width:100%;font-size:11px;display:inline-flex}.state-pill svg{flex-shrink:0;width:13px;height:13px}.entity-tile.is-unavailable{opacity:.58}.entity-tile.is-on{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.entity-tile.is-on{background:color-mix(in srgb,var(--primary) 8%,var(--surface-1))}}.entity-tile.is-on{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.entity-tile.is-on{border-color:color-mix(in srgb,var(--primary) 20%,var(--border))}}.entity-tile.is-off{opacity:1}.entity-tile.is-off .climate-power{opacity:1;background:var(--surface-3)}.entity-tile[data-size=s]{min-height:146px;padding:16px}.entity-tile[data-size=s] .tile-top{flex-wrap:wrap}.entity-tile[data-size=s] .tile-name{margin-top:14px;font-size:13px}.entity-tile[data-size=s] .tile-value{font-size:28px}.entity-tile[data-size=s] .tile-value small{font-size:13px}.entity-tile[data-size=l]{min-height:0;padding:26px}.entity-tile[data-size=l] .tile-value{font-size:56px}.detail-link{color:var(--muted-foreground);align-self:flex-end;min-height:44px;margin-top:auto;margin-bottom:-12px;padding:10px 0 0 12px;font-size:11px}.detail-link:hover{color:var(--foreground)}.climate-power{background:var(--primary);width:46px;height:46px;color:var(--primary-foreground);border-radius:50%;place-items:center;display:grid;position:absolute;bottom:20px;right:20px}.climate-tile .tile-value{margin-top:14px;padding-right:44px}.climate-tile[data-size=s]{padding-bottom:60px}.climate-tile[data-size=s] .climate-power{width:44px;height:44px;bottom:12px;right:12px}.target-temperature{font-variant-numeric:tabular-nums;margin-top:10px;padding-right:42px;font-size:17px}.target-temperature span{color:var(--muted-foreground);margin-left:4px;font-size:12px}.climate-secondary{color:var(--muted-foreground);flex-wrap:wrap;gap:20px;margin-top:22px;padding-right:44px;font-size:13px;display:flex}.climate-controls{padding:0 24px 28px}.climate-controls fieldset{margin:20px 0}.climate-controls legend{color:var(--muted-foreground);margin-bottom:10px;font-size:13px}.climate-dial{width:min(100%,290px);margin:auto;position:relative}.climate-dial svg{touch-action:none;-webkit-user-select:none;user-select:none;width:100%;display:block}.dial-label{pointer-events:none;flex-direction:column;justify-content:center;align-items:center;display:flex;position:absolute;inset:0}.dial-label>span{font-variant-numeric:tabular-nums;letter-spacing:-.03em;font-size:64px;font-weight:300}.dial-label small{color:var(--muted-foreground);font-size:32px}.dial-label p{color:var(--muted-foreground);font-size:12px}.dial-limits{color:var(--muted-foreground);pointer-events:none;justify-content:space-between;font-size:12px;display:flex;position:absolute;bottom:18px;left:36px;right:36px}.temperature-buttons{justify-content:center;align-items:center;gap:20px;display:flex}.control-row{border-bottom:1px solid var(--border);justify-content:space-between;align-items:center;gap:16px;min-width:0;padding:14px 0;display:flex}.control-row>span:first-child{min-width:0}.control-row small{color:var(--muted-foreground);font-size:12px;display:block}.live-power{color:var(--muted-foreground);justify-content:space-between;margin-top:20px;display:flex}.live-power span{color:var(--foreground);font-variant-numeric:tabular-nums}.kit-toggle-group{flex-wrap:wrap;gap:8px;display:flex}.kit-toggle-group button{background:var(--surface-3);border-radius:999px;align-items:center;gap:6px;padding:10px 14px;font-size:13px;display:flex}.kit-toggle-group button[aria-pressed=true]{color:var(--primary-foreground);background:var(--primary)}.kit-select{background:var(--surface-3);border-radius:999px;align-items:center;min-width:0;max-width:58%;display:inline-flex;position:relative}.kit-select select{appearance:none;text-overflow:ellipsis;outline-offset:3px;border-radius:999px;width:100%;min-height:44px;padding:10px 36px 10px 16px}.kit-select option{background:var(--popover);color:var(--foreground)}.kit-select svg{pointer-events:none;position:absolute;right:12px}.kit-switch{flex-shrink:0;justify-content:center;align-items:center;width:50px;height:44px;display:inline-flex;position:relative}.kit-switch:before{content:"";background:var(--track);border-radius:999px;width:40px;height:24px;position:absolute}.kit-switch[aria-checked=true]:before{background:var(--primary)}.kit-switch>span{background:var(--foreground);border-radius:50%;width:18px;height:18px;transition:transform .16s ease-out;display:block;position:relative;transform:translate(-8px);box-shadow:0 1px 3px #0000004d}.kit-switch[aria-checked=true]>span{background:var(--primary-foreground);transform:translate(8px)}.kit-switch:disabled{opacity:.5}.brightness{color:var(--muted-foreground);margin-top:16px;font-size:12px;display:block}.brightness>span{justify-content:space-between;display:flex}.kit-slider{appearance:none;cursor:pointer;background:linear-gradient(to right,var(--primary-deep),var(--primary)) no-repeat left center;outline-offset:0;width:100%;min-height:44px;display:block}.kit-slider::-webkit-slider-runnable-track{background:var(--track);border-radius:999px;height:6px}@supports (color:color-mix(in lab,red,red)){.kit-slider::-webkit-slider-runnable-track{background:color-mix(in srgb,var(--track) 50%,transparent)}}.kit-slider::-webkit-slider-thumb{appearance:none;border:2px solid var(--primary);background:var(--foreground);border-radius:50%;width:20px;height:20px;margin-top:-7px}.kit-slider::-moz-range-track{background:var(--track);border-radius:999px;height:6px}.kit-slider::-moz-range-thumb{border:2px solid var(--primary);background:var(--foreground);border-radius:50%;width:18px;height:18px}.secondary-value{font-variant-numeric:tabular-nums;margin-top:10px;font-size:16px}.secondary-value small{color:var(--muted-foreground);font-size:12px}.history-reading{text-align:left;margin-top:22px}.history-reading [data-slot=sparkline]{margin-bottom:4px}.overload-warning{color:var(--destructive);align-items:center;gap:6px;margin-top:10px;font-size:12px;display:flex}.energy-totals{flex-wrap:wrap;gap:24px;margin-top:18px;display:flex}.energy-totals>div{flex:1;min-width:0}.energy-totals>div>span{color:var(--muted-foreground);margin-top:8px;font-size:12px;display:block}.energy-totals .tile-value{font-size:38px}.energy-bars ul{grid-template-columns:minmax(0,1fr) minmax(24px,1fr) auto;gap:12px}.energy-bars [data-slot=score-bars-row]>span:first-child{text-overflow:ellipsis;white-space:nowrap;font-size:12px;overflow:hidden}.energy-bars [data-slot=score-bars-row]>span:last-child{white-space:nowrap;font-size:12px}.weather-icon{width:36px;height:36px;color:var(--primary);flex-shrink:0}.weather-details{color:var(--muted-foreground);flex-wrap:wrap;gap:18px;margin-top:16px;font-size:13px;display:flex}.weather-details>span{align-items:center;gap:6px;display:inline-flex}.forecast{border-top:1px solid var(--border);justify-content:space-between;gap:6px;margin-top:24px;padding-top:20px;display:flex}.forecast>div{flex-direction:column;align-items:center;gap:12px;min-width:0;font-size:12px;display:flex}.forecast small{color:var(--muted-foreground)}.forecast .weather-icon{width:24px;height:24px}.action-tile.entity-tile{background:0 0;border:0;min-height:64px;padding:0;overflow:visible}.action-pill{text-align:left;background:var(--surface-2);border:1px solid var(--border);border-radius:999px;align-items:center;gap:12px;width:100%;height:100%;min-height:64px;padding:10px 16px 10px 10px;font-size:13px;display:flex}.action-icon{background:var(--surface-3);width:40px;height:40px;color:var(--primary);border-radius:50%;flex-shrink:0;place-items:center;display:grid}.action-pill small{margin-top:3px;font-size:11px}.action-pill:disabled{cursor:default}.action-pill[aria-busy=true]{border-color:var(--primary)}.spinner{animation:1s linear infinite pinea-spin}@keyframes pinea-spin{to{transform:rotate(360deg)}}.holiday-edit{align-self:flex-end;margin-top:16px}.holiday-range{margin-top:14px;font-size:14px;line-height:1.8}.holiday-range span{color:var(--muted-foreground)}.kit-user-chip{background:var(--surface-1);border:1px solid var(--glass-border);text-align:left;border-radius:999px;align-items:center;gap:10px;max-width:100%;min-height:44px;padding:6px 16px 6px 6px;display:inline-flex}.user-avatar{background:var(--surface-3);width:32px;height:32px;color:var(--muted-foreground);border-radius:50%;flex-shrink:0;place-items:center;font-size:12px;font-weight:600;display:grid;overflow:hidden}.is-home .user-avatar{background:linear-gradient(135deg,var(--primary-soft),var(--primary));color:var(--primary-foreground)}.user-avatar img{object-fit:cover;width:100%;height:100%}.presence-tile.entity-tile{min-height:110px}.automation-list{border-radius:var(--radius-3xl);background:var(--surface-1);flex-direction:column;gap:0;padding:4px 16px;display:flex}.automation-list .widget-slot{border-bottom:1px solid var(--border)}.automation-list .widget-slot:last-child{border-bottom:0}.automation-tile.entity-tile{background:0 0;border:none;border-radius:0;flex-direction:row;align-items:center;min-height:66px;padding:8px 0}.automation-tile .tile-action{align-items:center;gap:12px;display:flex}.automation-tile .tile-top{display:contents}.automation-tile .tile-icon{width:32px;height:32px}.automation-tile .tile-name{text-align:left;flex:1;order:1;margin:0}.automation-tile .state-pill{order:2}.automation-tile .detail-link{display:none}.attribute-list{gap:12px;padding:16px 24px 28px;display:grid}.attribute-list>div{border-bottom:1px solid var(--border);grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:16px;padding-bottom:12px;display:grid}.attribute-list dt{color:var(--muted-foreground);font-size:12px}.attribute-list dd{text-align:right;overflow-wrap:anywhere;font-size:13px}.header-actions,.editor-actions{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.header-actions:empty{display:none}.edit-bar{background:var(--surface-2);border:1px solid var(--primary);z-index:25;border-radius:24px;justify-content:space-between;align-items:center;gap:12px;margin-top:20px;padding:12px 16px;font-size:13px;display:flex;position:sticky;top:8px}.edit-bar>div{gap:8px;display:flex}.view-editor{background:var(--surface-2);border-radius:var(--radius-3xl);gap:16px;padding:20px;display:grid}.input-label{gap:8px;min-width:0;font-size:13px;display:grid}.input-label>span{color:var(--muted-foreground)}.input-label input,.section-editor input{border:1px solid var(--border);background:var(--surface-3);width:100%;min-width:0;min-height:44px;color:var(--foreground);border-radius:14px;padding:10px 14px}.input-label input{color-scheme:dark}[data-palette=sand] .input-label input{color-scheme:light}.section-editor{flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:16px;display:flex}.section-editor input{flex:1;min-width:120px}.widget-toolbar{background:var(--surface-2);border:1px solid var(--border);border-radius:20px 20px 0 0;padding:8px}.widget-toolbar+.widget-content .entity-tile{border-top-left-radius:0;border-top-right-radius:0}.toolbar-row{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0;display:flex}.size-controls{flex-wrap:wrap;display:flex}.size-controls button{border-radius:999px;font-size:11px}.size-controls button[aria-pressed=true]{background:var(--primary);color:var(--primary-foreground)}.accent-controls{grid-template-columns:repeat(auto-fit,minmax(44px,1fr));display:grid}.accent-controls button{border-radius:999px;place-items:center;display:grid}.accent-controls button[aria-pressed=true]{outline:1px solid var(--foreground);outline-offset:-4px}.accent-controls button>span{background:var(--primary);border-radius:50%;width:18px;height:18px}.accent-controls .accent-auto{background:var(--surface-3);border:1px dashed var(--foreground)}.drag-handle{cursor:grab;touch-action:none}.is-dragging{z-index:30;opacity:.85;position:relative}.drop-target{outline:2px dashed var(--primary);outline-offset:4px;border-radius:20px}.entity-search-results{max-height:38dvh;overflow-y:auto}.entity-search-results h3{color:var(--muted-foreground);margin:16px 0 8px;font-size:13px}.entity-search-results button{text-align:left;border-radius:16px;align-items:center;gap:12px;width:100%;min-width:0;padding:12px;display:flex}.entity-search-results button[aria-pressed=true]{background:var(--primary);color:var(--primary-foreground)}.entity-search-results button>span{min-width:0}.entity-search-results strong,.entity-search-results small{white-space:nowrap;text-overflow:ellipsis;font-weight:400;display:block;overflow:hidden}.entity-search-results small{opacity:.65;margin-top:3px;font-size:11px}.search-field{background:var(--surface-3);border-radius:999px;align-items:center;gap:10px;padding:0 16px;display:flex}.search-field input{outline-offset:0;width:100%;min-width:0;min-height:48px}.kit-glass-toast{border:1px solid var(--glass-border);background:var(--surface-2);border-radius:28px;align-items:center;gap:12px;padding:8px 20px 8px 8px;font-size:14px;display:flex}.toast-icon{background:var(--primary);width:40px;height:40px;color:var(--primary-foreground);border-radius:50%;flex-shrink:0;place-items:center;display:grid}.toast{box-shadow:none;background:0 0;border:0;padding:0}[data-lite=true] *,[data-lite=true] :before,[data-lite=true] :after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;transition:none!important;animation:none!important}@media(min-width:768px)and (max-width:1023px){.main-column{padding-inline:calc(20px + var(--sa-left)) calc(20px + var(--sa-right))}}@media(max-width:420px){.main-column{padding-inline:calc(16px + var(--sa-left)) calc(16px + var(--sa-right))}.entity-tile{padding:20px}.energy-totals{gap:16px}.energy-totals .tile-value{font-size:32px}.energy-totals .tile-value small{font-size:13px}.energy-bars ul{grid-template-columns:minmax(0,1fr) minmax(24px,.7fr) auto;gap:8px}.entity-tile[data-size=l]{padding:20px}}@media(prefers-reduced-motion:reduce){*,:before,:after{transition:none!important;animation:none!important}}.widget-toolbar+.widget-content{flex:1;height:auto}.widget-slot:has(>.widget-toolbar){flex-direction:column;display:flex}.tile-value{text-overflow:ellipsis;display:block;overflow:hidden}.tile-value small{margin-left:4px}input[type=checkbox]{width:44px;height:44px;accent-color:var(--primary)}.entity-search-results button{content-visibility:auto;contain-intrinsic-size:auto 62px}.missing-entity.entity-tile{justify-content:center;gap:8px;min-height:120px}.missing-entity p{font-size:13px}.missing-entity code{overflow-wrap:anywhere;font-size:11px}.entity-extra{color:var(--muted-foreground);gap:6px;margin-top:20px;font-size:12px;display:grid}.entity-extra>span{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.climate-tile[data-size=s] .tile-value{padding-right:0}.automation-tile[data-size=l]{display:block}.type-script,.type-scene,.type-presence{align-self:start}.climate-dial svg{border-radius:50%}.view-heading{margin-top:8px}.entity-tile.pill-tile[data-size=s]{background:var(--surface-2);border:0;border-radius:28px;height:68px;min-height:68px;padding:0;transition:transform .15s cubic-bezier(.25,.46,.45,.94);overflow:hidden}.entity-tile.pill-tile.is-on{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.entity-tile.pill-tile.is-on{background:color-mix(in srgb,var(--primary) 18%,var(--surface-2))}}.pill-action{text-align:left;border-radius:28px;align-items:center;gap:9px;width:100%;min-width:0;height:100%;padding:10px;display:flex}.pill-tile:active{transform:scale(.97)}.pill-icon{background:var(--surface-3);width:44px;height:44px;color:var(--muted-foreground);border-radius:50%;flex:0 0 44px;place-items:center;font-size:16px;font-weight:500;display:grid}.is-on .pill-icon{background:var(--primary);color:var(--primary-foreground)}.pill-copy{min-width:0}.pill-name{white-space:nowrap;text-overflow:ellipsis;font-size:15px;font-weight:500;line-height:1.4;display:block;overflow:hidden}.pill-state{white-space:nowrap;text-overflow:ellipsis;color:var(--muted-foreground);font-size:13px;display:block;overflow:hidden}@supports (color:color-mix(in lab,red,red)){.pill-state{color:color-mix(in srgb,var(--muted-foreground) 92%,var(--foreground))}}.pill-tile.is-on .pill-state{color:var(--foreground)}@supports (color:color-mix(in lab,red,red)){.pill-tile.is-on .pill-state{color:color-mix(in srgb,var(--foreground) 78%,transparent)}}.pill-tile.is-unavailable{opacity:.5}[data-slot=sheet-content][data-side=bottom]{bottom:calc(8px + var(--sa-bottom));margin-left:var(--sa-left);margin-right:var(--sa-right);max-height:calc(100dvh - var(--sa-top) - var(--sa-bottom) - 24px)}.floorplan-view{margin-top:24px}.map-empty{text-align:center;border:1px dashed var(--glass-border);background:var(--surface-1);border-radius:28px;justify-items:center;gap:16px;margin-top:20px;padding:64px 24px;display:grid}.map-empty h2{font-size:24px;font-weight:300}.map-empty p{color:var(--muted-foreground);max-width:34ch;font-size:14px}.map-zoom{font-variant-numeric:tabular-nums;justify-content:flex-end;align-items:center;gap:12px;margin:16px 0;font-size:13px;display:flex}.map-scroll{border:1px solid var(--border);background:var(--surface-1);border-radius:28px;max-height:72dvh;overflow:auto}.map-extent{position:relative}.map-plane{transform-origin:0 0;position:absolute;top:0;left:0}.map-plane img{-webkit-user-select:none;user-select:none;width:100%;height:auto;display:block}.map-pin{z-index:1;flex-direction:column;align-items:center;width:max-content;max-width:180px;display:flex;position:absolute;translate:-50% calc(6px - 100%)}.map-pin-pill{border:1px solid var(--glass-border);background:var(--surface-1);color:var(--foreground);text-align:left;border-radius:999px;align-items:center;gap:8px;max-width:100%;padding:7px 12px;font-size:12px;display:flex}.map-pin-pill>svg{flex-shrink:0;width:18px;height:18px}.map-pin-pill>span{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.map-pin-pill small{opacity:.8;font-size:11px;display:block}.map-pin-stem{background:var(--foreground);width:1px;height:16px}.map-pin-dot{background:var(--foreground);border:2px solid var(--background);border-radius:50%;width:10px;height:10px}.map-pin.is-on{z-index:2}.map-pin.is-on .map-pin-pill{background:var(--primary);color:var(--primary-foreground);border-color:var(--primary);box-shadow:0 0 0 4px var(--primary)}@supports (color:color-mix(in lab,red,red)){.map-pin.is-on .map-pin-pill{box-shadow:0 0 0 4px color-mix(in srgb,var(--primary) 25%,transparent)}}.map-pin.is-on .map-pin-dot{background:var(--primary);outline:1px solid var(--primary);outline-offset:4px}.map-pin.is-unavailable{opacity:.5}.pin-remove{position:absolute;top:-24px;right:-24px}:host([data-lite=true]) *,:host([data-lite=true]) :before,:host([data-lite=true]) :after{box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;animation:none!important}:host([data-lite=true]) .map-pin.is-on .map-pin-pill{outline:1px solid var(--primary);outline-offset:2px}:host([data-palette=sand]) .input-label input{color-scheme:light}:host{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-duration:initial;--tw-ease:initial}.climate-tile .pill-icon{letter-spacing:-.02em;font-size:14px}.top-navigation{top:calc(12px + var(--sa-top));z-index:20;width:max-content;max-width:calc(100% - 48px - var(--sa-left) - var(--sa-right));margin:calc(16px + var(--sa-top)) auto 0;border:1px solid var(--glass-border);background:var(--surface-2);border-radius:999px;gap:4px;padding:5px;display:flex;position:sticky}.navigation-tabs{scrollbar-width:none;min-width:0;padding:1px;display:flex;overflow-x:auto}.top-navigation .navigation-tabs button{white-space:nowrap;color:var(--muted-foreground);border-radius:999px;flex:none;padding:8px 20px;font-size:16px}.top-navigation button[aria-current=page]{background:var(--surface-3);color:var(--foreground)}.top-navigation button:hover{color:var(--foreground)}.navigation-menu{flex-shrink:0;position:relative}.navigation-menu summary{cursor:pointer;border-radius:16px;place-items:center;width:44px;height:44px;list-style:none;display:grid}.navigation-menu summary::-webkit-details-marker{display:none}.navigation-menu[open] summary{background:var(--surface-3)}.navigation-menu-items{border:1px solid var(--glass-border);background:var(--surface-2);min-width:176px;box-shadow:0 8px 20px var(--border);border-radius:24px;padding:8px;position:absolute;top:calc(100% + 12px);left:0}.navigation-menu-items button{text-align:left;border-radius:16px;align-items:center;gap:12px;width:100%;padding:10px 14px;display:flex}.navigation-menu-items button:hover{background:var(--surface-3)}.navigation-tabs button:focus-visible{outline-offset:-3px}.background-photo{pointer-events:none;z-index:0;position:fixed;inset:0}.background-photo img{object-fit:cover;image-rendering:auto;width:100%;height:100%}.background-scrim{background:linear-gradient(180deg,var(--background),var(--background));position:absolute;inset:0}@supports (color:color-mix(in lab,red,red)){.background-scrim{background:linear-gradient(180deg,color-mix(in srgb,var(--background) 78%,transparent),color-mix(in srgb,var(--background) 58%,transparent))}}:host([data-palette=sand]) .background-scrim{background:linear-gradient(180deg,var(--background),var(--background))}@supports (color:color-mix(in lab,red,red)){:host([data-palette=sand]) .background-scrim{background:linear-gradient(180deg,color-mix(in srgb,var(--background) 88%,transparent),color-mix(in srgb,var(--background) 72%,transparent))}}.main-column{position:relative}.background-photo~.main-column .summary-chip,.background-photo~.main-column .entity-tile.pill-tile[data-size=s],.background-photo~.top-navigation,.background-photo~.top-navigation .navigation-menu-items,.background-photo~.mobile-navigation{background:var(--surface-2)}@supports (color:color-mix(in lab,red,red)){.background-photo~.main-column .summary-chip,.background-photo~.main-column .entity-tile.pill-tile[data-size=s],.background-photo~.top-navigation,.background-photo~.top-navigation .navigation-menu-items,.background-photo~.mobile-navigation{background:color-mix(in srgb,var(--surface-2) 88%,transparent)}}.background-photo~.main-column .entity-tile.pill-tile.is-on{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.background-photo~.main-column .entity-tile.pill-tile.is-on{background:color-mix(in srgb,var(--primary) 18%,color-mix(in srgb,var(--surface-2) 90%,transparent))}}.type-script,.type-scene{grid-column:span 2}.action-tile .pill-name{white-space:normal;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.25;display:-webkit-box}.entity-tile.pill-tile[data-size=s]{height:auto}.pill-name,.automation-tile .tile-name{white-space:normal;-webkit-line-clamp:2;overflow-wrap:anywhere;-webkit-box-orient:vertical;line-height:1.25;display:-webkit-box}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}`;
function l6(i) {
  try {
    const r = new CSSStyleSheet();
    r.replaceSync(C2), i.adoptedStyleSheets = [r];
  } catch {
    const r = document.createElement("style");
    r.textContent = C2, i.append(r);
  }
}
class r6 extends HTMLElement {
  constructor() {
    super();
    We(this, "root");
    We(this, "mount", document.createElement("div"));
    We(this, "portals", document.createElement("div"));
    We(this, "narrow", !1);
    We(this, "route");
    We(this, "panel");
    const s = this.attachShadow({ mode: "open" });
    l6(s), this.mount.id = "pinea-root", this.portals.id = "pinea-portals", s.append(this.mount, this.portals);
  }
  set hass(s) {
    ft.setHass(s);
  }
  get hass() {
    return ft.getHass();
  }
  connectedCallback() {
    this.root ?? (this.root = Nx.createRoot(this.mount)), this.root.render(/* @__PURE__ */ c.jsx(Ty, { value: this.portals, children: /* @__PURE__ */ c.jsx(i6, { host: this }) }));
  }
  disconnectedCallback() {
    this.root?.unmount(), this.root = void 0;
  }
}
customElements.get("pinea-dashboard-panel") || customElements.define("pinea-dashboard-panel", r6);
export {
  r6 as PineaDashboardPanel,
  l6 as installStyles
};
