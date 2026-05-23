(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();function ac(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Ka={exports:{}},ni={},Ga={exports:{}},R={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xn=Symbol.for("react.element"),sc=Symbol.for("react.portal"),uc=Symbol.for("react.fragment"),cc=Symbol.for("react.strict_mode"),dc=Symbol.for("react.profiler"),fc=Symbol.for("react.provider"),pc=Symbol.for("react.context"),mc=Symbol.for("react.forward_ref"),gc=Symbol.for("react.suspense"),hc=Symbol.for("react.memo"),vc=Symbol.for("react.lazy"),Il=Symbol.iterator;function yc(e){return e===null||typeof e!="object"?null:(e=Il&&e[Il]||e["@@iterator"],typeof e=="function"?e:null)}var Qa={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ya=Object.assign,Xa={};function ln(e,t,n){this.props=e,this.context=t,this.refs=Xa,this.updater=n||Qa}ln.prototype.isReactComponent={};ln.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ln.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ja(){}Ja.prototype=ln.prototype;function $o(e,t,n){this.props=e,this.context=t,this.refs=Xa,this.updater=n||Qa}var Uo=$o.prototype=new Ja;Uo.constructor=$o;Ya(Uo,ln.prototype);Uo.isPureReactComponent=!0;var Fl=Array.isArray,Za=Object.prototype.hasOwnProperty,Wo={current:null},qa={key:!0,ref:!0,__self:!0,__source:!0};function es(e,t,n){var r,i={},o=null,l=null;if(t!=null)for(r in t.ref!==void 0&&(l=t.ref),t.key!==void 0&&(o=""+t.key),t)Za.call(t,r)&&!qa.hasOwnProperty(r)&&(i[r]=t[r]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var s=Array(a),c=0;c<a;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)i[r]===void 0&&(i[r]=a[r]);return{$$typeof:Xn,type:e,key:o,ref:l,props:i,_owner:Wo.current}}function xc(e,t){return{$$typeof:Xn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ho(e){return typeof e=="object"&&e!==null&&e.$$typeof===Xn}function wc(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Dl=/\/+/g;function ki(e,t){return typeof e=="object"&&e!==null&&e.key!=null?wc(""+e.key):t.toString(36)}function wr(e,t,n,r,i){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(o){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case Xn:case sc:l=!0}}if(l)return l=e,i=i(l),e=r===""?"."+ki(l,0):r,Fl(i)?(n="",e!=null&&(n=e.replace(Dl,"$&/")+"/"),wr(i,t,n,"",function(c){return c})):i!=null&&(Ho(i)&&(i=xc(i,n+(!i.key||l&&l.key===i.key?"":(""+i.key).replace(Dl,"$&/")+"/")+e)),t.push(i)),1;if(l=0,r=r===""?".":r+":",Fl(e))for(var a=0;a<e.length;a++){o=e[a];var s=r+ki(o,a);l+=wr(o,t,n,s,i)}else if(s=yc(e),typeof s=="function")for(e=s.call(e),a=0;!(o=e.next()).done;)o=o.value,s=r+ki(o,a++),l+=wr(o,t,n,s,i);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function rr(e,t,n){if(e==null)return e;var r=[],i=0;return wr(e,r,"","",function(o){return t.call(n,o,i++)}),r}function kc(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var se={current:null},kr={transition:null},Sc={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:kr,ReactCurrentOwner:Wo};function ts(){throw Error("act(...) is not supported in production builds of React.")}R.Children={map:rr,forEach:function(e,t,n){rr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return rr(e,function(){t++}),t},toArray:function(e){return rr(e,function(t){return t})||[]},only:function(e){if(!Ho(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};R.Component=ln;R.Fragment=uc;R.Profiler=dc;R.PureComponent=$o;R.StrictMode=cc;R.Suspense=gc;R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Sc;R.act=ts;R.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Ya({},e.props),i=e.key,o=e.ref,l=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,l=Wo.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(s in t)Za.call(t,s)&&!qa.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&a!==void 0?a[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){a=Array(s);for(var c=0;c<s;c++)a[c]=arguments[c+2];r.children=a}return{$$typeof:Xn,type:e.type,key:i,ref:o,props:r,_owner:l}};R.createContext=function(e){return e={$$typeof:pc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:fc,_context:e},e.Consumer=e};R.createElement=es;R.createFactory=function(e){var t=es.bind(null,e);return t.type=e,t};R.createRef=function(){return{current:null}};R.forwardRef=function(e){return{$$typeof:mc,render:e}};R.isValidElement=Ho;R.lazy=function(e){return{$$typeof:vc,_payload:{_status:-1,_result:e},_init:kc}};R.memo=function(e,t){return{$$typeof:hc,type:e,compare:t===void 0?null:t}};R.startTransition=function(e){var t=kr.transition;kr.transition={};try{e()}finally{kr.transition=t}};R.unstable_act=ts;R.useCallback=function(e,t){return se.current.useCallback(e,t)};R.useContext=function(e){return se.current.useContext(e)};R.useDebugValue=function(){};R.useDeferredValue=function(e){return se.current.useDeferredValue(e)};R.useEffect=function(e,t){return se.current.useEffect(e,t)};R.useId=function(){return se.current.useId()};R.useImperativeHandle=function(e,t,n){return se.current.useImperativeHandle(e,t,n)};R.useInsertionEffect=function(e,t){return se.current.useInsertionEffect(e,t)};R.useLayoutEffect=function(e,t){return se.current.useLayoutEffect(e,t)};R.useMemo=function(e,t){return se.current.useMemo(e,t)};R.useReducer=function(e,t,n){return se.current.useReducer(e,t,n)};R.useRef=function(e){return se.current.useRef(e)};R.useState=function(e){return se.current.useState(e)};R.useSyncExternalStore=function(e,t,n){return se.current.useSyncExternalStore(e,t,n)};R.useTransition=function(){return se.current.useTransition()};R.version="18.3.1";Ga.exports=R;var D=Ga.exports;const ns=ac(D);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bc=D,Nc=Symbol.for("react.element"),Ec=Symbol.for("react.fragment"),jc=Object.prototype.hasOwnProperty,Cc=bc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,zc={key:!0,ref:!0,__self:!0,__source:!0};function rs(e,t,n){var r,i={},o=null,l=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(l=t.ref);for(r in t)jc.call(t,r)&&!zc.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:Nc,type:e,key:o,ref:l,props:i,_owner:Cc.current}}ni.Fragment=Ec;ni.jsx=rs;ni.jsxs=rs;Ka.exports=ni;var u=Ka.exports,Gi={},is={exports:{}},xe={},os={exports:{}},ls={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(N,_){var P=N.length;N.push(_);e:for(;0<P;){var V=P-1>>>1,X=N[V];if(0<i(X,_))N[V]=_,N[P]=X,P=V;else break e}}function n(N){return N.length===0?null:N[0]}function r(N){if(N.length===0)return null;var _=N[0],P=N.pop();if(P!==_){N[0]=P;e:for(var V=0,X=N.length,tr=X>>>1;V<tr;){var vt=2*(V+1)-1,wi=N[vt],yt=vt+1,nr=N[yt];if(0>i(wi,P))yt<X&&0>i(nr,wi)?(N[V]=nr,N[yt]=P,V=yt):(N[V]=wi,N[vt]=P,V=vt);else if(yt<X&&0>i(nr,P))N[V]=nr,N[yt]=P,V=yt;else break e}}return _}function i(N,_){var P=N.sortIndex-_.sortIndex;return P!==0?P:N.id-_.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var l=Date,a=l.now();e.unstable_now=function(){return l.now()-a}}var s=[],c=[],m=1,h=null,g=3,v=!1,k=!1,w=!1,z=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function p(N){for(var _=n(c);_!==null;){if(_.callback===null)r(c);else if(_.startTime<=N)r(c),_.sortIndex=_.expirationTime,t(s,_);else break;_=n(c)}}function y(N){if(w=!1,p(N),!k)if(n(s)!==null)k=!0,yi(b);else{var _=n(c);_!==null&&xi(y,_.startTime-N)}}function b(N,_){k=!1,w&&(w=!1,f(C),C=-1),v=!0;var P=g;try{for(p(_),h=n(s);h!==null&&(!(h.expirationTime>_)||N&&!Ce());){var V=h.callback;if(typeof V=="function"){h.callback=null,g=h.priorityLevel;var X=V(h.expirationTime<=_);_=e.unstable_now(),typeof X=="function"?h.callback=X:h===n(s)&&r(s),p(_)}else r(s);h=n(s)}if(h!==null)var tr=!0;else{var vt=n(c);vt!==null&&xi(y,vt.startTime-_),tr=!1}return tr}finally{h=null,g=P,v=!1}}var E=!1,j=null,C=-1,H=5,T=-1;function Ce(){return!(e.unstable_now()-T<H)}function un(){if(j!==null){var N=e.unstable_now();T=N;var _=!0;try{_=j(!0,N)}finally{_?cn():(E=!1,j=null)}}else E=!1}var cn;if(typeof d=="function")cn=function(){d(un)};else if(typeof MessageChannel<"u"){var Al=new MessageChannel,lc=Al.port2;Al.port1.onmessage=un,cn=function(){lc.postMessage(null)}}else cn=function(){z(un,0)};function yi(N){j=N,E||(E=!0,cn())}function xi(N,_){C=z(function(){N(e.unstable_now())},_)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(N){N.callback=null},e.unstable_continueExecution=function(){k||v||(k=!0,yi(b))},e.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<N?Math.floor(1e3/N):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_getFirstCallbackNode=function(){return n(s)},e.unstable_next=function(N){switch(g){case 1:case 2:case 3:var _=3;break;default:_=g}var P=g;g=_;try{return N()}finally{g=P}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(N,_){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var P=g;g=N;try{return _()}finally{g=P}},e.unstable_scheduleCallback=function(N,_,P){var V=e.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?V+P:V):P=V,N){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=P+X,N={id:m++,callback:_,priorityLevel:N,startTime:P,expirationTime:X,sortIndex:-1},P>V?(N.sortIndex=P,t(c,N),n(s)===null&&N===n(c)&&(w?(f(C),C=-1):w=!0,xi(y,P-V))):(N.sortIndex=X,t(s,N),k||v||(k=!0,yi(b))),N},e.unstable_shouldYield=Ce,e.unstable_wrapCallback=function(N){var _=g;return function(){var P=g;g=_;try{return N.apply(this,arguments)}finally{g=P}}}})(ls);os.exports=ls;var _c=os.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pc=D,ye=_c;function x(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var as=new Set,Tn={};function Rt(e,t){Zt(e,t),Zt(e+"Capture",t)}function Zt(e,t){for(Tn[e]=t,e=0;e<t.length;e++)as.add(t[e])}var Ke=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qi=Object.prototype.hasOwnProperty,Rc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Bl={},$l={};function Tc(e){return Qi.call($l,e)?!0:Qi.call(Bl,e)?!1:Rc.test(e)?$l[e]=!0:(Bl[e]=!0,!1)}function Mc(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Lc(e,t,n,r){if(t===null||typeof t>"u"||Mc(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ue(e,t,n,r,i,o,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=l}var te={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){te[e]=new ue(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];te[t]=new ue(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){te[e]=new ue(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){te[e]=new ue(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){te[e]=new ue(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){te[e]=new ue(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){te[e]=new ue(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){te[e]=new ue(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){te[e]=new ue(e,5,!1,e.toLowerCase(),null,!1,!1)});var Vo=/[\-:]([a-z])/g;function Ko(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Vo,Ko);te[t]=new ue(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Vo,Ko);te[t]=new ue(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Vo,Ko);te[t]=new ue(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){te[e]=new ue(e,1,!1,e.toLowerCase(),null,!1,!1)});te.xlinkHref=new ue("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){te[e]=new ue(e,1,!1,e.toLowerCase(),null,!0,!0)});function Go(e,t,n,r){var i=te.hasOwnProperty(t)?te[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Lc(t,n,i,r)&&(n=null),r||i===null?Tc(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Xe=Pc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ir=Symbol.for("react.element"),Lt=Symbol.for("react.portal"),Ot=Symbol.for("react.fragment"),Qo=Symbol.for("react.strict_mode"),Yi=Symbol.for("react.profiler"),ss=Symbol.for("react.provider"),us=Symbol.for("react.context"),Yo=Symbol.for("react.forward_ref"),Xi=Symbol.for("react.suspense"),Ji=Symbol.for("react.suspense_list"),Xo=Symbol.for("react.memo"),Ze=Symbol.for("react.lazy"),cs=Symbol.for("react.offscreen"),Ul=Symbol.iterator;function dn(e){return e===null||typeof e!="object"?null:(e=Ul&&e[Ul]||e["@@iterator"],typeof e=="function"?e:null)}var U=Object.assign,Si;function xn(e){if(Si===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Si=t&&t[1]||""}return`
`+Si+e}var bi=!1;function Ni(e,t){if(!e||bi)return"";bi=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var i=c.stack.split(`
`),o=r.stack.split(`
`),l=i.length-1,a=o.length-1;1<=l&&0<=a&&i[l]!==o[a];)a--;for(;1<=l&&0<=a;l--,a--)if(i[l]!==o[a]){if(l!==1||a!==1)do if(l--,a--,0>a||i[l]!==o[a]){var s=`
`+i[l].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=l&&0<=a);break}}}finally{bi=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?xn(e):""}function Oc(e){switch(e.tag){case 5:return xn(e.type);case 16:return xn("Lazy");case 13:return xn("Suspense");case 19:return xn("SuspenseList");case 0:case 2:case 15:return e=Ni(e.type,!1),e;case 11:return e=Ni(e.type.render,!1),e;case 1:return e=Ni(e.type,!0),e;default:return""}}function Zi(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ot:return"Fragment";case Lt:return"Portal";case Yi:return"Profiler";case Qo:return"StrictMode";case Xi:return"Suspense";case Ji:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case us:return(e.displayName||"Context")+".Consumer";case ss:return(e._context.displayName||"Context")+".Provider";case Yo:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Xo:return t=e.displayName||null,t!==null?t:Zi(e.type)||"Memo";case Ze:t=e._payload,e=e._init;try{return Zi(e(t))}catch{}}return null}function Ac(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Zi(t);case 8:return t===Qo?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ft(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ds(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ic(e){var t=ds(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(l){r=""+l,o.call(this,l)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function or(e){e._valueTracker||(e._valueTracker=Ic(e))}function fs(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ds(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Tr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function qi(e,t){var n=t.checked;return U({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Wl(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=ft(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ps(e,t){t=t.checked,t!=null&&Go(e,"checked",t,!1)}function eo(e,t){ps(e,t);var n=ft(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?to(e,t.type,n):t.hasOwnProperty("defaultValue")&&to(e,t.type,ft(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Hl(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function to(e,t,n){(t!=="number"||Tr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var wn=Array.isArray;function Kt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+ft(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function no(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(x(91));return U({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Vl(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(x(92));if(wn(n)){if(1<n.length)throw Error(x(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ft(n)}}function ms(e,t){var n=ft(t.value),r=ft(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Kl(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function gs(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ro(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?gs(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var lr,hs=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(lr=lr||document.createElement("div"),lr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=lr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Mn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Fc=["Webkit","ms","Moz","O"];Object.keys(bn).forEach(function(e){Fc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),bn[t]=bn[e]})});function vs(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||bn.hasOwnProperty(e)&&bn[e]?(""+t).trim():t+"px"}function ys(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=vs(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var Dc=U({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function io(e,t){if(t){if(Dc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(x(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(x(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(x(61))}if(t.style!=null&&typeof t.style!="object")throw Error(x(62))}}function oo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var lo=null;function Jo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ao=null,Gt=null,Qt=null;function Gl(e){if(e=qn(e)){if(typeof ao!="function")throw Error(x(280));var t=e.stateNode;t&&(t=ai(t),ao(e.stateNode,e.type,t))}}function xs(e){Gt?Qt?Qt.push(e):Qt=[e]:Gt=e}function ws(){if(Gt){var e=Gt,t=Qt;if(Qt=Gt=null,Gl(e),t)for(e=0;e<t.length;e++)Gl(t[e])}}function ks(e,t){return e(t)}function Ss(){}var Ei=!1;function bs(e,t,n){if(Ei)return e(t,n);Ei=!0;try{return ks(e,t,n)}finally{Ei=!1,(Gt!==null||Qt!==null)&&(Ss(),ws())}}function Ln(e,t){var n=e.stateNode;if(n===null)return null;var r=ai(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(x(231,t,typeof n));return n}var so=!1;if(Ke)try{var fn={};Object.defineProperty(fn,"passive",{get:function(){so=!0}}),window.addEventListener("test",fn,fn),window.removeEventListener("test",fn,fn)}catch{so=!1}function Bc(e,t,n,r,i,o,l,a,s){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(m){this.onError(m)}}var Nn=!1,Mr=null,Lr=!1,uo=null,$c={onError:function(e){Nn=!0,Mr=e}};function Uc(e,t,n,r,i,o,l,a,s){Nn=!1,Mr=null,Bc.apply($c,arguments)}function Wc(e,t,n,r,i,o,l,a,s){if(Uc.apply(this,arguments),Nn){if(Nn){var c=Mr;Nn=!1,Mr=null}else throw Error(x(198));Lr||(Lr=!0,uo=c)}}function Tt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Ns(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ql(e){if(Tt(e)!==e)throw Error(x(188))}function Hc(e){var t=e.alternate;if(!t){if(t=Tt(e),t===null)throw Error(x(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return Ql(i),e;if(o===r)return Ql(i),t;o=o.sibling}throw Error(x(188))}if(n.return!==r.return)n=i,r=o;else{for(var l=!1,a=i.child;a;){if(a===n){l=!0,n=i,r=o;break}if(a===r){l=!0,r=i,n=o;break}a=a.sibling}if(!l){for(a=o.child;a;){if(a===n){l=!0,n=o,r=i;break}if(a===r){l=!0,r=o,n=i;break}a=a.sibling}if(!l)throw Error(x(189))}}if(n.alternate!==r)throw Error(x(190))}if(n.tag!==3)throw Error(x(188));return n.stateNode.current===n?e:t}function Es(e){return e=Hc(e),e!==null?js(e):null}function js(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=js(e);if(t!==null)return t;e=e.sibling}return null}var Cs=ye.unstable_scheduleCallback,Yl=ye.unstable_cancelCallback,Vc=ye.unstable_shouldYield,Kc=ye.unstable_requestPaint,K=ye.unstable_now,Gc=ye.unstable_getCurrentPriorityLevel,Zo=ye.unstable_ImmediatePriority,zs=ye.unstable_UserBlockingPriority,Or=ye.unstable_NormalPriority,Qc=ye.unstable_LowPriority,_s=ye.unstable_IdlePriority,ri=null,De=null;function Yc(e){if(De&&typeof De.onCommitFiberRoot=="function")try{De.onCommitFiberRoot(ri,e,void 0,(e.current.flags&128)===128)}catch{}}var Te=Math.clz32?Math.clz32:Zc,Xc=Math.log,Jc=Math.LN2;function Zc(e){return e>>>=0,e===0?32:31-(Xc(e)/Jc|0)|0}var ar=64,sr=4194304;function kn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ar(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes,l=n&268435455;if(l!==0){var a=l&~i;a!==0?r=kn(a):(o&=l,o!==0&&(r=kn(o)))}else l=n&~i,l!==0?r=kn(l):o!==0&&(r=kn(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,o=t&-t,i>=o||i===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Te(t),i=1<<n,r|=e[n],t&=~i;return r}function qc(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ed(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;0<o;){var l=31-Te(o),a=1<<l,s=i[l];s===-1?(!(a&n)||a&r)&&(i[l]=qc(a,t)):s<=t&&(e.expiredLanes|=a),o&=~a}}function co(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ps(){var e=ar;return ar<<=1,!(ar&4194240)&&(ar=64),e}function ji(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Jn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Te(t),e[t]=n}function td(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-Te(n),o=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~o}}function qo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Te(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var L=0;function Rs(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Ts,el,Ms,Ls,Os,fo=!1,ur=[],it=null,ot=null,lt=null,On=new Map,An=new Map,et=[],nd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xl(e,t){switch(e){case"focusin":case"focusout":it=null;break;case"dragenter":case"dragleave":ot=null;break;case"mouseover":case"mouseout":lt=null;break;case"pointerover":case"pointerout":On.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":An.delete(t.pointerId)}}function pn(e,t,n,r,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]},t!==null&&(t=qn(t),t!==null&&el(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function rd(e,t,n,r,i){switch(t){case"focusin":return it=pn(it,e,t,n,r,i),!0;case"dragenter":return ot=pn(ot,e,t,n,r,i),!0;case"mouseover":return lt=pn(lt,e,t,n,r,i),!0;case"pointerover":var o=i.pointerId;return On.set(o,pn(On.get(o)||null,e,t,n,r,i)),!0;case"gotpointercapture":return o=i.pointerId,An.set(o,pn(An.get(o)||null,e,t,n,r,i)),!0}return!1}function As(e){var t=kt(e.target);if(t!==null){var n=Tt(t);if(n!==null){if(t=n.tag,t===13){if(t=Ns(n),t!==null){e.blockedOn=t,Os(e.priority,function(){Ms(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Sr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=po(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);lo=r,n.target.dispatchEvent(r),lo=null}else return t=qn(n),t!==null&&el(t),e.blockedOn=n,!1;t.shift()}return!0}function Jl(e,t,n){Sr(e)&&n.delete(t)}function id(){fo=!1,it!==null&&Sr(it)&&(it=null),ot!==null&&Sr(ot)&&(ot=null),lt!==null&&Sr(lt)&&(lt=null),On.forEach(Jl),An.forEach(Jl)}function mn(e,t){e.blockedOn===t&&(e.blockedOn=null,fo||(fo=!0,ye.unstable_scheduleCallback(ye.unstable_NormalPriority,id)))}function In(e){function t(i){return mn(i,e)}if(0<ur.length){mn(ur[0],e);for(var n=1;n<ur.length;n++){var r=ur[n];r.blockedOn===e&&(r.blockedOn=null)}}for(it!==null&&mn(it,e),ot!==null&&mn(ot,e),lt!==null&&mn(lt,e),On.forEach(t),An.forEach(t),n=0;n<et.length;n++)r=et[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<et.length&&(n=et[0],n.blockedOn===null);)As(n),n.blockedOn===null&&et.shift()}var Yt=Xe.ReactCurrentBatchConfig,Ir=!0;function od(e,t,n,r){var i=L,o=Yt.transition;Yt.transition=null;try{L=1,tl(e,t,n,r)}finally{L=i,Yt.transition=o}}function ld(e,t,n,r){var i=L,o=Yt.transition;Yt.transition=null;try{L=4,tl(e,t,n,r)}finally{L=i,Yt.transition=o}}function tl(e,t,n,r){if(Ir){var i=po(e,t,n,r);if(i===null)Ai(e,t,r,Fr,n),Xl(e,r);else if(rd(i,e,t,n,r))r.stopPropagation();else if(Xl(e,r),t&4&&-1<nd.indexOf(e)){for(;i!==null;){var o=qn(i);if(o!==null&&Ts(o),o=po(e,t,n,r),o===null&&Ai(e,t,r,Fr,n),o===i)break;i=o}i!==null&&r.stopPropagation()}else Ai(e,t,r,null,n)}}var Fr=null;function po(e,t,n,r){if(Fr=null,e=Jo(r),e=kt(e),e!==null)if(t=Tt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Ns(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Fr=e,null}function Is(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Gc()){case Zo:return 1;case zs:return 4;case Or:case Qc:return 16;case _s:return 536870912;default:return 16}default:return 16}}var nt=null,nl=null,br=null;function Fs(){if(br)return br;var e,t=nl,n=t.length,r,i="value"in nt?nt.value:nt.textContent,o=i.length;for(e=0;e<n&&t[e]===i[e];e++);var l=n-e;for(r=1;r<=l&&t[n-r]===i[o-r];r++);return br=i.slice(e,1<r?1-r:void 0)}function Nr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function cr(){return!0}function Zl(){return!1}function we(e){function t(n,r,i,o,l){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=l,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?cr:Zl,this.isPropagationStopped=Zl,this}return U(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=cr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=cr)},persist:function(){},isPersistent:cr}),t}var an={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rl=we(an),Zn=U({},an,{view:0,detail:0}),ad=we(Zn),Ci,zi,gn,ii=U({},Zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:il,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==gn&&(gn&&e.type==="mousemove"?(Ci=e.screenX-gn.screenX,zi=e.screenY-gn.screenY):zi=Ci=0,gn=e),Ci)},movementY:function(e){return"movementY"in e?e.movementY:zi}}),ql=we(ii),sd=U({},ii,{dataTransfer:0}),ud=we(sd),cd=U({},Zn,{relatedTarget:0}),_i=we(cd),dd=U({},an,{animationName:0,elapsedTime:0,pseudoElement:0}),fd=we(dd),pd=U({},an,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),md=we(pd),gd=U({},an,{data:0}),ea=we(gd),hd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=yd[e])?!!t[e]:!1}function il(){return xd}var wd=U({},Zn,{key:function(e){if(e.key){var t=hd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Nr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?vd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:il,charCode:function(e){return e.type==="keypress"?Nr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Nr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),kd=we(wd),Sd=U({},ii,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ta=we(Sd),bd=U({},Zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:il}),Nd=we(bd),Ed=U({},an,{propertyName:0,elapsedTime:0,pseudoElement:0}),jd=we(Ed),Cd=U({},ii,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),zd=we(Cd),_d=[9,13,27,32],ol=Ke&&"CompositionEvent"in window,En=null;Ke&&"documentMode"in document&&(En=document.documentMode);var Pd=Ke&&"TextEvent"in window&&!En,Ds=Ke&&(!ol||En&&8<En&&11>=En),na=String.fromCharCode(32),ra=!1;function Bs(e,t){switch(e){case"keyup":return _d.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $s(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var At=!1;function Rd(e,t){switch(e){case"compositionend":return $s(t);case"keypress":return t.which!==32?null:(ra=!0,na);case"textInput":return e=t.data,e===na&&ra?null:e;default:return null}}function Td(e,t){if(At)return e==="compositionend"||!ol&&Bs(e,t)?(e=Fs(),br=nl=nt=null,At=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ds&&t.locale!=="ko"?null:t.data;default:return null}}var Md={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ia(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Md[e.type]:t==="textarea"}function Us(e,t,n,r){xs(r),t=Dr(t,"onChange"),0<t.length&&(n=new rl("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var jn=null,Fn=null;function Ld(e){qs(e,0)}function oi(e){var t=Dt(e);if(fs(t))return e}function Od(e,t){if(e==="change")return t}var Ws=!1;if(Ke){var Pi;if(Ke){var Ri="oninput"in document;if(!Ri){var oa=document.createElement("div");oa.setAttribute("oninput","return;"),Ri=typeof oa.oninput=="function"}Pi=Ri}else Pi=!1;Ws=Pi&&(!document.documentMode||9<document.documentMode)}function la(){jn&&(jn.detachEvent("onpropertychange",Hs),Fn=jn=null)}function Hs(e){if(e.propertyName==="value"&&oi(Fn)){var t=[];Us(t,Fn,e,Jo(e)),bs(Ld,t)}}function Ad(e,t,n){e==="focusin"?(la(),jn=t,Fn=n,jn.attachEvent("onpropertychange",Hs)):e==="focusout"&&la()}function Id(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return oi(Fn)}function Fd(e,t){if(e==="click")return oi(t)}function Dd(e,t){if(e==="input"||e==="change")return oi(t)}function Bd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Oe=typeof Object.is=="function"?Object.is:Bd;function Dn(e,t){if(Oe(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Qi.call(t,i)||!Oe(e[i],t[i]))return!1}return!0}function aa(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function sa(e,t){var n=aa(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=aa(n)}}function Vs(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Vs(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ks(){for(var e=window,t=Tr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Tr(e.document)}return t}function ll(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function $d(e){var t=Ks(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Vs(n.ownerDocument.documentElement,n)){if(r!==null&&ll(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,o=Math.min(r.start,i);r=r.end===void 0?o:Math.min(r.end,i),!e.extend&&o>r&&(i=r,r=o,o=i),i=sa(n,o);var l=sa(n,r);i&&l&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ud=Ke&&"documentMode"in document&&11>=document.documentMode,It=null,mo=null,Cn=null,go=!1;function ua(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;go||It==null||It!==Tr(r)||(r=It,"selectionStart"in r&&ll(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Cn&&Dn(Cn,r)||(Cn=r,r=Dr(mo,"onSelect"),0<r.length&&(t=new rl("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=It)))}function dr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ft={animationend:dr("Animation","AnimationEnd"),animationiteration:dr("Animation","AnimationIteration"),animationstart:dr("Animation","AnimationStart"),transitionend:dr("Transition","TransitionEnd")},Ti={},Gs={};Ke&&(Gs=document.createElement("div").style,"AnimationEvent"in window||(delete Ft.animationend.animation,delete Ft.animationiteration.animation,delete Ft.animationstart.animation),"TransitionEvent"in window||delete Ft.transitionend.transition);function li(e){if(Ti[e])return Ti[e];if(!Ft[e])return e;var t=Ft[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Gs)return Ti[e]=t[n];return e}var Qs=li("animationend"),Ys=li("animationiteration"),Xs=li("animationstart"),Js=li("transitionend"),Zs=new Map,ca="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function mt(e,t){Zs.set(e,t),Rt(t,[e])}for(var Mi=0;Mi<ca.length;Mi++){var Li=ca[Mi],Wd=Li.toLowerCase(),Hd=Li[0].toUpperCase()+Li.slice(1);mt(Wd,"on"+Hd)}mt(Qs,"onAnimationEnd");mt(Ys,"onAnimationIteration");mt(Xs,"onAnimationStart");mt("dblclick","onDoubleClick");mt("focusin","onFocus");mt("focusout","onBlur");mt(Js,"onTransitionEnd");Zt("onMouseEnter",["mouseout","mouseover"]);Zt("onMouseLeave",["mouseout","mouseover"]);Zt("onPointerEnter",["pointerout","pointerover"]);Zt("onPointerLeave",["pointerout","pointerover"]);Rt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Rt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Rt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Rt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Rt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Rt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vd=new Set("cancel close invalid load scroll toggle".split(" ").concat(Sn));function da(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Wc(r,t,void 0,e),e.currentTarget=null}function qs(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var l=r.length-1;0<=l;l--){var a=r[l],s=a.instance,c=a.currentTarget;if(a=a.listener,s!==o&&i.isPropagationStopped())break e;da(i,a,c),o=s}else for(l=0;l<r.length;l++){if(a=r[l],s=a.instance,c=a.currentTarget,a=a.listener,s!==o&&i.isPropagationStopped())break e;da(i,a,c),o=s}}}if(Lr)throw e=uo,Lr=!1,uo=null,e}function A(e,t){var n=t[wo];n===void 0&&(n=t[wo]=new Set);var r=e+"__bubble";n.has(r)||(eu(t,e,2,!1),n.add(r))}function Oi(e,t,n){var r=0;t&&(r|=4),eu(n,e,r,t)}var fr="_reactListening"+Math.random().toString(36).slice(2);function Bn(e){if(!e[fr]){e[fr]=!0,as.forEach(function(n){n!=="selectionchange"&&(Vd.has(n)||Oi(n,!1,e),Oi(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[fr]||(t[fr]=!0,Oi("selectionchange",!1,t))}}function eu(e,t,n,r){switch(Is(t)){case 1:var i=od;break;case 4:i=ld;break;default:i=tl}n=i.bind(null,t,n,e),i=void 0,!so||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Ai(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var a=r.stateNode.containerInfo;if(a===i||a.nodeType===8&&a.parentNode===i)break;if(l===4)for(l=r.return;l!==null;){var s=l.tag;if((s===3||s===4)&&(s=l.stateNode.containerInfo,s===i||s.nodeType===8&&s.parentNode===i))return;l=l.return}for(;a!==null;){if(l=kt(a),l===null)return;if(s=l.tag,s===5||s===6){r=o=l;continue e}a=a.parentNode}}r=r.return}bs(function(){var c=o,m=Jo(n),h=[];e:{var g=Zs.get(e);if(g!==void 0){var v=rl,k=e;switch(e){case"keypress":if(Nr(n)===0)break e;case"keydown":case"keyup":v=kd;break;case"focusin":k="focus",v=_i;break;case"focusout":k="blur",v=_i;break;case"beforeblur":case"afterblur":v=_i;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=ql;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=ud;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=Nd;break;case Qs:case Ys:case Xs:v=fd;break;case Js:v=jd;break;case"scroll":v=ad;break;case"wheel":v=zd;break;case"copy":case"cut":case"paste":v=md;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=ta}var w=(t&4)!==0,z=!w&&e==="scroll",f=w?g!==null?g+"Capture":null:g;w=[];for(var d=c,p;d!==null;){p=d;var y=p.stateNode;if(p.tag===5&&y!==null&&(p=y,f!==null&&(y=Ln(d,f),y!=null&&w.push($n(d,y,p)))),z)break;d=d.return}0<w.length&&(g=new v(g,k,null,n,m),h.push({event:g,listeners:w}))}}if(!(t&7)){e:{if(g=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",g&&n!==lo&&(k=n.relatedTarget||n.fromElement)&&(kt(k)||k[Ge]))break e;if((v||g)&&(g=m.window===m?m:(g=m.ownerDocument)?g.defaultView||g.parentWindow:window,v?(k=n.relatedTarget||n.toElement,v=c,k=k?kt(k):null,k!==null&&(z=Tt(k),k!==z||k.tag!==5&&k.tag!==6)&&(k=null)):(v=null,k=c),v!==k)){if(w=ql,y="onMouseLeave",f="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(w=ta,y="onPointerLeave",f="onPointerEnter",d="pointer"),z=v==null?g:Dt(v),p=k==null?g:Dt(k),g=new w(y,d+"leave",v,n,m),g.target=z,g.relatedTarget=p,y=null,kt(m)===c&&(w=new w(f,d+"enter",k,n,m),w.target=p,w.relatedTarget=z,y=w),z=y,v&&k)t:{for(w=v,f=k,d=0,p=w;p;p=Mt(p))d++;for(p=0,y=f;y;y=Mt(y))p++;for(;0<d-p;)w=Mt(w),d--;for(;0<p-d;)f=Mt(f),p--;for(;d--;){if(w===f||f!==null&&w===f.alternate)break t;w=Mt(w),f=Mt(f)}w=null}else w=null;v!==null&&fa(h,g,v,w,!1),k!==null&&z!==null&&fa(h,z,k,w,!0)}}e:{if(g=c?Dt(c):window,v=g.nodeName&&g.nodeName.toLowerCase(),v==="select"||v==="input"&&g.type==="file")var b=Od;else if(ia(g))if(Ws)b=Dd;else{b=Id;var E=Ad}else(v=g.nodeName)&&v.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(b=Fd);if(b&&(b=b(e,c))){Us(h,b,n,m);break e}E&&E(e,g,c),e==="focusout"&&(E=g._wrapperState)&&E.controlled&&g.type==="number"&&to(g,"number",g.value)}switch(E=c?Dt(c):window,e){case"focusin":(ia(E)||E.contentEditable==="true")&&(It=E,mo=c,Cn=null);break;case"focusout":Cn=mo=It=null;break;case"mousedown":go=!0;break;case"contextmenu":case"mouseup":case"dragend":go=!1,ua(h,n,m);break;case"selectionchange":if(Ud)break;case"keydown":case"keyup":ua(h,n,m)}var j;if(ol)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else At?Bs(e,n)&&(C="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(C="onCompositionStart");C&&(Ds&&n.locale!=="ko"&&(At||C!=="onCompositionStart"?C==="onCompositionEnd"&&At&&(j=Fs()):(nt=m,nl="value"in nt?nt.value:nt.textContent,At=!0)),E=Dr(c,C),0<E.length&&(C=new ea(C,e,null,n,m),h.push({event:C,listeners:E}),j?C.data=j:(j=$s(n),j!==null&&(C.data=j)))),(j=Pd?Rd(e,n):Td(e,n))&&(c=Dr(c,"onBeforeInput"),0<c.length&&(m=new ea("onBeforeInput","beforeinput",null,n,m),h.push({event:m,listeners:c}),m.data=j))}qs(h,t)})}function $n(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Dr(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=Ln(e,n),o!=null&&r.unshift($n(e,o,i)),o=Ln(e,t),o!=null&&r.push($n(e,o,i))),e=e.return}return r}function Mt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function fa(e,t,n,r,i){for(var o=t._reactName,l=[];n!==null&&n!==r;){var a=n,s=a.alternate,c=a.stateNode;if(s!==null&&s===r)break;a.tag===5&&c!==null&&(a=c,i?(s=Ln(n,o),s!=null&&l.unshift($n(n,s,a))):i||(s=Ln(n,o),s!=null&&l.push($n(n,s,a)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var Kd=/\r\n?/g,Gd=/\u0000|\uFFFD/g;function pa(e){return(typeof e=="string"?e:""+e).replace(Kd,`
`).replace(Gd,"")}function pr(e,t,n){if(t=pa(t),pa(e)!==t&&n)throw Error(x(425))}function Br(){}var ho=null,vo=null;function yo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var xo=typeof setTimeout=="function"?setTimeout:void 0,Qd=typeof clearTimeout=="function"?clearTimeout:void 0,ma=typeof Promise=="function"?Promise:void 0,Yd=typeof queueMicrotask=="function"?queueMicrotask:typeof ma<"u"?function(e){return ma.resolve(null).then(e).catch(Xd)}:xo;function Xd(e){setTimeout(function(){throw e})}function Ii(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),In(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);In(t)}function at(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ga(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var sn=Math.random().toString(36).slice(2),Fe="__reactFiber$"+sn,Un="__reactProps$"+sn,Ge="__reactContainer$"+sn,wo="__reactEvents$"+sn,Jd="__reactListeners$"+sn,Zd="__reactHandles$"+sn;function kt(e){var t=e[Fe];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ge]||n[Fe]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ga(e);e!==null;){if(n=e[Fe])return n;e=ga(e)}return t}e=n,n=e.parentNode}return null}function qn(e){return e=e[Fe]||e[Ge],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Dt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(x(33))}function ai(e){return e[Un]||null}var ko=[],Bt=-1;function gt(e){return{current:e}}function I(e){0>Bt||(e.current=ko[Bt],ko[Bt]=null,Bt--)}function O(e,t){Bt++,ko[Bt]=e.current,e.current=t}var pt={},oe=gt(pt),fe=gt(!1),jt=pt;function qt(e,t){var n=e.type.contextTypes;if(!n)return pt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in n)i[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function pe(e){return e=e.childContextTypes,e!=null}function $r(){I(fe),I(oe)}function ha(e,t,n){if(oe.current!==pt)throw Error(x(168));O(oe,t),O(fe,n)}function tu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(x(108,Ac(e)||"Unknown",i));return U({},n,r)}function Ur(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||pt,jt=oe.current,O(oe,e),O(fe,fe.current),!0}function va(e,t,n){var r=e.stateNode;if(!r)throw Error(x(169));n?(e=tu(e,t,jt),r.__reactInternalMemoizedMergedChildContext=e,I(fe),I(oe),O(oe,e)):I(fe),O(fe,n)}var Ue=null,si=!1,Fi=!1;function nu(e){Ue===null?Ue=[e]:Ue.push(e)}function qd(e){si=!0,nu(e)}function ht(){if(!Fi&&Ue!==null){Fi=!0;var e=0,t=L;try{var n=Ue;for(L=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Ue=null,si=!1}catch(i){throw Ue!==null&&(Ue=Ue.slice(e+1)),Cs(Zo,ht),i}finally{L=t,Fi=!1}}return null}var $t=[],Ut=0,Wr=null,Hr=0,ke=[],Se=0,Ct=null,We=1,He="";function xt(e,t){$t[Ut++]=Hr,$t[Ut++]=Wr,Wr=e,Hr=t}function ru(e,t,n){ke[Se++]=We,ke[Se++]=He,ke[Se++]=Ct,Ct=e;var r=We;e=He;var i=32-Te(r)-1;r&=~(1<<i),n+=1;var o=32-Te(t)+i;if(30<o){var l=i-i%5;o=(r&(1<<l)-1).toString(32),r>>=l,i-=l,We=1<<32-Te(t)+i|n<<i|r,He=o+e}else We=1<<o|n<<i|r,He=e}function al(e){e.return!==null&&(xt(e,1),ru(e,1,0))}function sl(e){for(;e===Wr;)Wr=$t[--Ut],$t[Ut]=null,Hr=$t[--Ut],$t[Ut]=null;for(;e===Ct;)Ct=ke[--Se],ke[Se]=null,He=ke[--Se],ke[Se]=null,We=ke[--Se],ke[Se]=null}var ve=null,he=null,F=!1,Re=null;function iu(e,t){var n=be(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function ya(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,ve=e,he=at(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,ve=e,he=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Ct!==null?{id:We,overflow:He}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=be(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,ve=e,he=null,!0):!1;default:return!1}}function So(e){return(e.mode&1)!==0&&(e.flags&128)===0}function bo(e){if(F){var t=he;if(t){var n=t;if(!ya(e,t)){if(So(e))throw Error(x(418));t=at(n.nextSibling);var r=ve;t&&ya(e,t)?iu(r,n):(e.flags=e.flags&-4097|2,F=!1,ve=e)}}else{if(So(e))throw Error(x(418));e.flags=e.flags&-4097|2,F=!1,ve=e}}}function xa(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ve=e}function mr(e){if(e!==ve)return!1;if(!F)return xa(e),F=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!yo(e.type,e.memoizedProps)),t&&(t=he)){if(So(e))throw ou(),Error(x(418));for(;t;)iu(e,t),t=at(t.nextSibling)}if(xa(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(x(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){he=at(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}he=null}}else he=ve?at(e.stateNode.nextSibling):null;return!0}function ou(){for(var e=he;e;)e=at(e.nextSibling)}function en(){he=ve=null,F=!1}function ul(e){Re===null?Re=[e]:Re.push(e)}var ef=Xe.ReactCurrentBatchConfig;function hn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(x(309));var r=n.stateNode}if(!r)throw Error(x(147,e));var i=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(l){var a=i.refs;l===null?delete a[o]:a[o]=l},t._stringRef=o,t)}if(typeof e!="string")throw Error(x(284));if(!n._owner)throw Error(x(290,e))}return e}function gr(e,t){throw e=Object.prototype.toString.call(t),Error(x(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function wa(e){var t=e._init;return t(e._payload)}function lu(e){function t(f,d){if(e){var p=f.deletions;p===null?(f.deletions=[d],f.flags|=16):p.push(d)}}function n(f,d){if(!e)return null;for(;d!==null;)t(f,d),d=d.sibling;return null}function r(f,d){for(f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function i(f,d){return f=dt(f,d),f.index=0,f.sibling=null,f}function o(f,d,p){return f.index=p,e?(p=f.alternate,p!==null?(p=p.index,p<d?(f.flags|=2,d):p):(f.flags|=2,d)):(f.flags|=1048576,d)}function l(f){return e&&f.alternate===null&&(f.flags|=2),f}function a(f,d,p,y){return d===null||d.tag!==6?(d=Vi(p,f.mode,y),d.return=f,d):(d=i(d,p),d.return=f,d)}function s(f,d,p,y){var b=p.type;return b===Ot?m(f,d,p.props.children,y,p.key):d!==null&&(d.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Ze&&wa(b)===d.type)?(y=i(d,p.props),y.ref=hn(f,d,p),y.return=f,y):(y=Rr(p.type,p.key,p.props,null,f.mode,y),y.ref=hn(f,d,p),y.return=f,y)}function c(f,d,p,y){return d===null||d.tag!==4||d.stateNode.containerInfo!==p.containerInfo||d.stateNode.implementation!==p.implementation?(d=Ki(p,f.mode,y),d.return=f,d):(d=i(d,p.children||[]),d.return=f,d)}function m(f,d,p,y,b){return d===null||d.tag!==7?(d=Et(p,f.mode,y,b),d.return=f,d):(d=i(d,p),d.return=f,d)}function h(f,d,p){if(typeof d=="string"&&d!==""||typeof d=="number")return d=Vi(""+d,f.mode,p),d.return=f,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case ir:return p=Rr(d.type,d.key,d.props,null,f.mode,p),p.ref=hn(f,null,d),p.return=f,p;case Lt:return d=Ki(d,f.mode,p),d.return=f,d;case Ze:var y=d._init;return h(f,y(d._payload),p)}if(wn(d)||dn(d))return d=Et(d,f.mode,p,null),d.return=f,d;gr(f,d)}return null}function g(f,d,p,y){var b=d!==null?d.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return b!==null?null:a(f,d,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case ir:return p.key===b?s(f,d,p,y):null;case Lt:return p.key===b?c(f,d,p,y):null;case Ze:return b=p._init,g(f,d,b(p._payload),y)}if(wn(p)||dn(p))return b!==null?null:m(f,d,p,y,null);gr(f,p)}return null}function v(f,d,p,y,b){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(p)||null,a(d,f,""+y,b);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ir:return f=f.get(y.key===null?p:y.key)||null,s(d,f,y,b);case Lt:return f=f.get(y.key===null?p:y.key)||null,c(d,f,y,b);case Ze:var E=y._init;return v(f,d,p,E(y._payload),b)}if(wn(y)||dn(y))return f=f.get(p)||null,m(d,f,y,b,null);gr(d,y)}return null}function k(f,d,p,y){for(var b=null,E=null,j=d,C=d=0,H=null;j!==null&&C<p.length;C++){j.index>C?(H=j,j=null):H=j.sibling;var T=g(f,j,p[C],y);if(T===null){j===null&&(j=H);break}e&&j&&T.alternate===null&&t(f,j),d=o(T,d,C),E===null?b=T:E.sibling=T,E=T,j=H}if(C===p.length)return n(f,j),F&&xt(f,C),b;if(j===null){for(;C<p.length;C++)j=h(f,p[C],y),j!==null&&(d=o(j,d,C),E===null?b=j:E.sibling=j,E=j);return F&&xt(f,C),b}for(j=r(f,j);C<p.length;C++)H=v(j,f,C,p[C],y),H!==null&&(e&&H.alternate!==null&&j.delete(H.key===null?C:H.key),d=o(H,d,C),E===null?b=H:E.sibling=H,E=H);return e&&j.forEach(function(Ce){return t(f,Ce)}),F&&xt(f,C),b}function w(f,d,p,y){var b=dn(p);if(typeof b!="function")throw Error(x(150));if(p=b.call(p),p==null)throw Error(x(151));for(var E=b=null,j=d,C=d=0,H=null,T=p.next();j!==null&&!T.done;C++,T=p.next()){j.index>C?(H=j,j=null):H=j.sibling;var Ce=g(f,j,T.value,y);if(Ce===null){j===null&&(j=H);break}e&&j&&Ce.alternate===null&&t(f,j),d=o(Ce,d,C),E===null?b=Ce:E.sibling=Ce,E=Ce,j=H}if(T.done)return n(f,j),F&&xt(f,C),b;if(j===null){for(;!T.done;C++,T=p.next())T=h(f,T.value,y),T!==null&&(d=o(T,d,C),E===null?b=T:E.sibling=T,E=T);return F&&xt(f,C),b}for(j=r(f,j);!T.done;C++,T=p.next())T=v(j,f,C,T.value,y),T!==null&&(e&&T.alternate!==null&&j.delete(T.key===null?C:T.key),d=o(T,d,C),E===null?b=T:E.sibling=T,E=T);return e&&j.forEach(function(un){return t(f,un)}),F&&xt(f,C),b}function z(f,d,p,y){if(typeof p=="object"&&p!==null&&p.type===Ot&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case ir:e:{for(var b=p.key,E=d;E!==null;){if(E.key===b){if(b=p.type,b===Ot){if(E.tag===7){n(f,E.sibling),d=i(E,p.props.children),d.return=f,f=d;break e}}else if(E.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Ze&&wa(b)===E.type){n(f,E.sibling),d=i(E,p.props),d.ref=hn(f,E,p),d.return=f,f=d;break e}n(f,E);break}else t(f,E);E=E.sibling}p.type===Ot?(d=Et(p.props.children,f.mode,y,p.key),d.return=f,f=d):(y=Rr(p.type,p.key,p.props,null,f.mode,y),y.ref=hn(f,d,p),y.return=f,f=y)}return l(f);case Lt:e:{for(E=p.key;d!==null;){if(d.key===E)if(d.tag===4&&d.stateNode.containerInfo===p.containerInfo&&d.stateNode.implementation===p.implementation){n(f,d.sibling),d=i(d,p.children||[]),d.return=f,f=d;break e}else{n(f,d);break}else t(f,d);d=d.sibling}d=Ki(p,f.mode,y),d.return=f,f=d}return l(f);case Ze:return E=p._init,z(f,d,E(p._payload),y)}if(wn(p))return k(f,d,p,y);if(dn(p))return w(f,d,p,y);gr(f,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,d!==null&&d.tag===6?(n(f,d.sibling),d=i(d,p),d.return=f,f=d):(n(f,d),d=Vi(p,f.mode,y),d.return=f,f=d),l(f)):n(f,d)}return z}var tn=lu(!0),au=lu(!1),Vr=gt(null),Kr=null,Wt=null,cl=null;function dl(){cl=Wt=Kr=null}function fl(e){var t=Vr.current;I(Vr),e._currentValue=t}function No(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Xt(e,t){Kr=e,cl=Wt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(de=!0),e.firstContext=null)}function Ee(e){var t=e._currentValue;if(cl!==e)if(e={context:e,memoizedValue:t,next:null},Wt===null){if(Kr===null)throw Error(x(308));Wt=e,Kr.dependencies={lanes:0,firstContext:e}}else Wt=Wt.next=e;return t}var St=null;function pl(e){St===null?St=[e]:St.push(e)}function su(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,pl(t)):(n.next=i.next,i.next=n),t.interleaved=n,Qe(e,r)}function Qe(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var qe=!1;function ml(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function uu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ve(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function st(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,M&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,Qe(e,n)}return i=r.interleaved,i===null?(t.next=t,pl(r)):(t.next=i.next,i.next=t),r.interleaved=t,Qe(e,n)}function Er(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,qo(e,n)}}function ka(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var l={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?i=o=l:o=o.next=l,n=n.next}while(n!==null);o===null?i=o=t:o=o.next=t}else i=o=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Gr(e,t,n,r){var i=e.updateQueue;qe=!1;var o=i.firstBaseUpdate,l=i.lastBaseUpdate,a=i.shared.pending;if(a!==null){i.shared.pending=null;var s=a,c=s.next;s.next=null,l===null?o=c:l.next=c,l=s;var m=e.alternate;m!==null&&(m=m.updateQueue,a=m.lastBaseUpdate,a!==l&&(a===null?m.firstBaseUpdate=c:a.next=c,m.lastBaseUpdate=s))}if(o!==null){var h=i.baseState;l=0,m=c=s=null,a=o;do{var g=a.lane,v=a.eventTime;if((r&g)===g){m!==null&&(m=m.next={eventTime:v,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var k=e,w=a;switch(g=t,v=n,w.tag){case 1:if(k=w.payload,typeof k=="function"){h=k.call(v,h,g);break e}h=k;break e;case 3:k.flags=k.flags&-65537|128;case 0:if(k=w.payload,g=typeof k=="function"?k.call(v,h,g):k,g==null)break e;h=U({},h,g);break e;case 2:qe=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,g=i.effects,g===null?i.effects=[a]:g.push(a))}else v={eventTime:v,lane:g,tag:a.tag,payload:a.payload,callback:a.callback,next:null},m===null?(c=m=v,s=h):m=m.next=v,l|=g;if(a=a.next,a===null){if(a=i.shared.pending,a===null)break;g=a,a=g.next,g.next=null,i.lastBaseUpdate=g,i.shared.pending=null}}while(1);if(m===null&&(s=h),i.baseState=s,i.firstBaseUpdate=c,i.lastBaseUpdate=m,t=i.shared.interleaved,t!==null){i=t;do l|=i.lane,i=i.next;while(i!==t)}else o===null&&(i.shared.lanes=0);_t|=l,e.lanes=l,e.memoizedState=h}}function Sa(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(x(191,i));i.call(r)}}}var er={},Be=gt(er),Wn=gt(er),Hn=gt(er);function bt(e){if(e===er)throw Error(x(174));return e}function gl(e,t){switch(O(Hn,t),O(Wn,e),O(Be,er),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ro(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ro(t,e)}I(Be),O(Be,t)}function nn(){I(Be),I(Wn),I(Hn)}function cu(e){bt(Hn.current);var t=bt(Be.current),n=ro(t,e.type);t!==n&&(O(Wn,e),O(Be,n))}function hl(e){Wn.current===e&&(I(Be),I(Wn))}var B=gt(0);function Qr(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Di=[];function vl(){for(var e=0;e<Di.length;e++)Di[e]._workInProgressVersionPrimary=null;Di.length=0}var jr=Xe.ReactCurrentDispatcher,Bi=Xe.ReactCurrentBatchConfig,zt=0,$=null,Q=null,J=null,Yr=!1,zn=!1,Vn=0,tf=0;function ne(){throw Error(x(321))}function yl(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Oe(e[n],t[n]))return!1;return!0}function xl(e,t,n,r,i,o){if(zt=o,$=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,jr.current=e===null||e.memoizedState===null?lf:af,e=n(r,i),zn){o=0;do{if(zn=!1,Vn=0,25<=o)throw Error(x(301));o+=1,J=Q=null,t.updateQueue=null,jr.current=sf,e=n(r,i)}while(zn)}if(jr.current=Xr,t=Q!==null&&Q.next!==null,zt=0,J=Q=$=null,Yr=!1,t)throw Error(x(300));return e}function wl(){var e=Vn!==0;return Vn=0,e}function Ie(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return J===null?$.memoizedState=J=e:J=J.next=e,J}function je(){if(Q===null){var e=$.alternate;e=e!==null?e.memoizedState:null}else e=Q.next;var t=J===null?$.memoizedState:J.next;if(t!==null)J=t,Q=e;else{if(e===null)throw Error(x(310));Q=e,e={memoizedState:Q.memoizedState,baseState:Q.baseState,baseQueue:Q.baseQueue,queue:Q.queue,next:null},J===null?$.memoizedState=J=e:J=J.next=e}return J}function Kn(e,t){return typeof t=="function"?t(e):t}function $i(e){var t=je(),n=t.queue;if(n===null)throw Error(x(311));n.lastRenderedReducer=e;var r=Q,i=r.baseQueue,o=n.pending;if(o!==null){if(i!==null){var l=i.next;i.next=o.next,o.next=l}r.baseQueue=i=o,n.pending=null}if(i!==null){o=i.next,r=r.baseState;var a=l=null,s=null,c=o;do{var m=c.lane;if((zt&m)===m)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var h={lane:m,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(a=s=h,l=r):s=s.next=h,$.lanes|=m,_t|=m}c=c.next}while(c!==null&&c!==o);s===null?l=r:s.next=a,Oe(r,t.memoizedState)||(de=!0),t.memoizedState=r,t.baseState=l,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do o=i.lane,$.lanes|=o,_t|=o,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Ui(e){var t=je(),n=t.queue;if(n===null)throw Error(x(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var l=i=i.next;do o=e(o,l.action),l=l.next;while(l!==i);Oe(o,t.memoizedState)||(de=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function du(){}function fu(e,t){var n=$,r=je(),i=t(),o=!Oe(r.memoizedState,i);if(o&&(r.memoizedState=i,de=!0),r=r.queue,kl(gu.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||J!==null&&J.memoizedState.tag&1){if(n.flags|=2048,Gn(9,mu.bind(null,n,r,i,t),void 0,null),Z===null)throw Error(x(349));zt&30||pu(n,t,i)}return i}function pu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=$.updateQueue,t===null?(t={lastEffect:null,stores:null},$.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function mu(e,t,n,r){t.value=n,t.getSnapshot=r,hu(t)&&vu(e)}function gu(e,t,n){return n(function(){hu(t)&&vu(e)})}function hu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Oe(e,n)}catch{return!0}}function vu(e){var t=Qe(e,1);t!==null&&Me(t,e,1,-1)}function ba(e){var t=Ie();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Kn,lastRenderedState:e},t.queue=e,e=e.dispatch=of.bind(null,$,e),[t.memoizedState,e]}function Gn(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=$.updateQueue,t===null?(t={lastEffect:null,stores:null},$.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function yu(){return je().memoizedState}function Cr(e,t,n,r){var i=Ie();$.flags|=e,i.memoizedState=Gn(1|t,n,void 0,r===void 0?null:r)}function ui(e,t,n,r){var i=je();r=r===void 0?null:r;var o=void 0;if(Q!==null){var l=Q.memoizedState;if(o=l.destroy,r!==null&&yl(r,l.deps)){i.memoizedState=Gn(t,n,o,r);return}}$.flags|=e,i.memoizedState=Gn(1|t,n,o,r)}function Na(e,t){return Cr(8390656,8,e,t)}function kl(e,t){return ui(2048,8,e,t)}function xu(e,t){return ui(4,2,e,t)}function wu(e,t){return ui(4,4,e,t)}function ku(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Su(e,t,n){return n=n!=null?n.concat([e]):null,ui(4,4,ku.bind(null,t,e),n)}function Sl(){}function bu(e,t){var n=je();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&yl(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Nu(e,t){var n=je();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&yl(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Eu(e,t,n){return zt&21?(Oe(n,t)||(n=Ps(),$.lanes|=n,_t|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,de=!0),e.memoizedState=n)}function nf(e,t){var n=L;L=n!==0&&4>n?n:4,e(!0);var r=Bi.transition;Bi.transition={};try{e(!1),t()}finally{L=n,Bi.transition=r}}function ju(){return je().memoizedState}function rf(e,t,n){var r=ct(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Cu(e))zu(t,n);else if(n=su(e,t,n,r),n!==null){var i=ae();Me(n,e,r,i),_u(n,t,r)}}function of(e,t,n){var r=ct(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Cu(e))zu(t,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var l=t.lastRenderedState,a=o(l,n);if(i.hasEagerState=!0,i.eagerState=a,Oe(a,l)){var s=t.interleaved;s===null?(i.next=i,pl(t)):(i.next=s.next,s.next=i),t.interleaved=i;return}}catch{}finally{}n=su(e,t,i,r),n!==null&&(i=ae(),Me(n,e,r,i),_u(n,t,r))}}function Cu(e){var t=e.alternate;return e===$||t!==null&&t===$}function zu(e,t){zn=Yr=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function _u(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,qo(e,n)}}var Xr={readContext:Ee,useCallback:ne,useContext:ne,useEffect:ne,useImperativeHandle:ne,useInsertionEffect:ne,useLayoutEffect:ne,useMemo:ne,useReducer:ne,useRef:ne,useState:ne,useDebugValue:ne,useDeferredValue:ne,useTransition:ne,useMutableSource:ne,useSyncExternalStore:ne,useId:ne,unstable_isNewReconciler:!1},lf={readContext:Ee,useCallback:function(e,t){return Ie().memoizedState=[e,t===void 0?null:t],e},useContext:Ee,useEffect:Na,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Cr(4194308,4,ku.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Cr(4194308,4,e,t)},useInsertionEffect:function(e,t){return Cr(4,2,e,t)},useMemo:function(e,t){var n=Ie();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ie();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=rf.bind(null,$,e),[r.memoizedState,e]},useRef:function(e){var t=Ie();return e={current:e},t.memoizedState=e},useState:ba,useDebugValue:Sl,useDeferredValue:function(e){return Ie().memoizedState=e},useTransition:function(){var e=ba(!1),t=e[0];return e=nf.bind(null,e[1]),Ie().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=$,i=Ie();if(F){if(n===void 0)throw Error(x(407));n=n()}else{if(n=t(),Z===null)throw Error(x(349));zt&30||pu(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,Na(gu.bind(null,r,o,e),[e]),r.flags|=2048,Gn(9,mu.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Ie(),t=Z.identifierPrefix;if(F){var n=He,r=We;n=(r&~(1<<32-Te(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Vn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=tf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},af={readContext:Ee,useCallback:bu,useContext:Ee,useEffect:kl,useImperativeHandle:Su,useInsertionEffect:xu,useLayoutEffect:wu,useMemo:Nu,useReducer:$i,useRef:yu,useState:function(){return $i(Kn)},useDebugValue:Sl,useDeferredValue:function(e){var t=je();return Eu(t,Q.memoizedState,e)},useTransition:function(){var e=$i(Kn)[0],t=je().memoizedState;return[e,t]},useMutableSource:du,useSyncExternalStore:fu,useId:ju,unstable_isNewReconciler:!1},sf={readContext:Ee,useCallback:bu,useContext:Ee,useEffect:kl,useImperativeHandle:Su,useInsertionEffect:xu,useLayoutEffect:wu,useMemo:Nu,useReducer:Ui,useRef:yu,useState:function(){return Ui(Kn)},useDebugValue:Sl,useDeferredValue:function(e){var t=je();return Q===null?t.memoizedState=e:Eu(t,Q.memoizedState,e)},useTransition:function(){var e=Ui(Kn)[0],t=je().memoizedState;return[e,t]},useMutableSource:du,useSyncExternalStore:fu,useId:ju,unstable_isNewReconciler:!1};function _e(e,t){if(e&&e.defaultProps){t=U({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Eo(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:U({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ci={isMounted:function(e){return(e=e._reactInternals)?Tt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ae(),i=ct(e),o=Ve(r,i);o.payload=t,n!=null&&(o.callback=n),t=st(e,o,i),t!==null&&(Me(t,e,i,r),Er(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ae(),i=ct(e),o=Ve(r,i);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=st(e,o,i),t!==null&&(Me(t,e,i,r),Er(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ae(),r=ct(e),i=Ve(n,r);i.tag=2,t!=null&&(i.callback=t),t=st(e,i,r),t!==null&&(Me(t,e,r,n),Er(t,e,r))}};function Ea(e,t,n,r,i,o,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,l):t.prototype&&t.prototype.isPureReactComponent?!Dn(n,r)||!Dn(i,o):!0}function Pu(e,t,n){var r=!1,i=pt,o=t.contextType;return typeof o=="object"&&o!==null?o=Ee(o):(i=pe(t)?jt:oe.current,r=t.contextTypes,o=(r=r!=null)?qt(e,i):pt),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ci,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),t}function ja(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ci.enqueueReplaceState(t,t.state,null)}function jo(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},ml(e);var o=t.contextType;typeof o=="object"&&o!==null?i.context=Ee(o):(o=pe(t)?jt:oe.current,i.context=qt(e,o)),i.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Eo(e,t,o,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&ci.enqueueReplaceState(i,i.state,null),Gr(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function rn(e,t){try{var n="",r=t;do n+=Oc(r),r=r.return;while(r);var i=n}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:i,digest:null}}function Wi(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Co(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var uf=typeof WeakMap=="function"?WeakMap:Map;function Ru(e,t,n){n=Ve(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Zr||(Zr=!0,Io=r),Co(e,t)},n}function Tu(e,t,n){n=Ve(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){Co(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Co(e,t),typeof r!="function"&&(ut===null?ut=new Set([this]):ut.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),n}function Ca(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new uf;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=bf.bind(null,e,t,n),t.then(e,e))}function za(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function _a(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ve(-1,1),t.tag=2,st(n,t,1))),n.lanes|=1),e)}var cf=Xe.ReactCurrentOwner,de=!1;function le(e,t,n,r){t.child=e===null?au(t,null,n,r):tn(t,e.child,n,r)}function Pa(e,t,n,r,i){n=n.render;var o=t.ref;return Xt(t,i),r=xl(e,t,n,r,o,i),n=wl(),e!==null&&!de?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Ye(e,t,i)):(F&&n&&al(t),t.flags|=1,le(e,t,r,i),t.child)}function Ra(e,t,n,r,i){if(e===null){var o=n.type;return typeof o=="function"&&!Pl(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Mu(e,t,o,r,i)):(e=Rr(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&i)){var l=o.memoizedProps;if(n=n.compare,n=n!==null?n:Dn,n(l,r)&&e.ref===t.ref)return Ye(e,t,i)}return t.flags|=1,e=dt(o,r),e.ref=t.ref,e.return=t,t.child=e}function Mu(e,t,n,r,i){if(e!==null){var o=e.memoizedProps;if(Dn(o,r)&&e.ref===t.ref)if(de=!1,t.pendingProps=r=o,(e.lanes&i)!==0)e.flags&131072&&(de=!0);else return t.lanes=e.lanes,Ye(e,t,i)}return zo(e,t,n,r,i)}function Lu(e,t,n){var r=t.pendingProps,i=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},O(Vt,ge),ge|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,O(Vt,ge),ge|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,O(Vt,ge),ge|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,O(Vt,ge),ge|=r;return le(e,t,i,n),t.child}function Ou(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function zo(e,t,n,r,i){var o=pe(n)?jt:oe.current;return o=qt(t,o),Xt(t,i),n=xl(e,t,n,r,o,i),r=wl(),e!==null&&!de?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Ye(e,t,i)):(F&&r&&al(t),t.flags|=1,le(e,t,n,i),t.child)}function Ta(e,t,n,r,i){if(pe(n)){var o=!0;Ur(t)}else o=!1;if(Xt(t,i),t.stateNode===null)zr(e,t),Pu(t,n,r),jo(t,n,r,i),r=!0;else if(e===null){var l=t.stateNode,a=t.memoizedProps;l.props=a;var s=l.context,c=n.contextType;typeof c=="object"&&c!==null?c=Ee(c):(c=pe(n)?jt:oe.current,c=qt(t,c));var m=n.getDerivedStateFromProps,h=typeof m=="function"||typeof l.getSnapshotBeforeUpdate=="function";h||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(a!==r||s!==c)&&ja(t,l,r,c),qe=!1;var g=t.memoizedState;l.state=g,Gr(t,r,l,i),s=t.memoizedState,a!==r||g!==s||fe.current||qe?(typeof m=="function"&&(Eo(t,n,m,r),s=t.memoizedState),(a=qe||Ea(t,n,a,r,g,s,c))?(h||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),l.props=r,l.state=s,l.context=c,r=a):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{l=t.stateNode,uu(e,t),a=t.memoizedProps,c=t.type===t.elementType?a:_e(t.type,a),l.props=c,h=t.pendingProps,g=l.context,s=n.contextType,typeof s=="object"&&s!==null?s=Ee(s):(s=pe(n)?jt:oe.current,s=qt(t,s));var v=n.getDerivedStateFromProps;(m=typeof v=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(a!==h||g!==s)&&ja(t,l,r,s),qe=!1,g=t.memoizedState,l.state=g,Gr(t,r,l,i);var k=t.memoizedState;a!==h||g!==k||fe.current||qe?(typeof v=="function"&&(Eo(t,n,v,r),k=t.memoizedState),(c=qe||Ea(t,n,c,r,g,k,s)||!1)?(m||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,k,s),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,k,s)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||a===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=k),l.props=r,l.state=k,l.context=s,r=c):(typeof l.componentDidUpdate!="function"||a===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return _o(e,t,n,r,o,i)}function _o(e,t,n,r,i,o){Ou(e,t);var l=(t.flags&128)!==0;if(!r&&!l)return i&&va(t,n,!1),Ye(e,t,o);r=t.stateNode,cf.current=t;var a=l&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&l?(t.child=tn(t,e.child,null,o),t.child=tn(t,null,a,o)):le(e,t,a,o),t.memoizedState=r.state,i&&va(t,n,!0),t.child}function Au(e){var t=e.stateNode;t.pendingContext?ha(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ha(e,t.context,!1),gl(e,t.containerInfo)}function Ma(e,t,n,r,i){return en(),ul(i),t.flags|=256,le(e,t,n,r),t.child}var Po={dehydrated:null,treeContext:null,retryLane:0};function Ro(e){return{baseLanes:e,cachePool:null,transitions:null}}function Iu(e,t,n){var r=t.pendingProps,i=B.current,o=!1,l=(t.flags&128)!==0,a;if((a=l)||(a=e!==null&&e.memoizedState===null?!1:(i&2)!==0),a?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),O(B,i&1),e===null)return bo(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(l=r.children,e=r.fallback,o?(r=t.mode,o=t.child,l={mode:"hidden",children:l},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=l):o=pi(l,r,0,null),e=Et(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Ro(n),t.memoizedState=Po,e):bl(t,l));if(i=e.memoizedState,i!==null&&(a=i.dehydrated,a!==null))return df(e,t,l,r,a,i,n);if(o){o=r.fallback,l=t.mode,i=e.child,a=i.sibling;var s={mode:"hidden",children:r.children};return!(l&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=dt(i,s),r.subtreeFlags=i.subtreeFlags&14680064),a!==null?o=dt(a,o):(o=Et(o,l,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,l=e.child.memoizedState,l=l===null?Ro(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},o.memoizedState=l,o.childLanes=e.childLanes&~n,t.memoizedState=Po,r}return o=e.child,e=o.sibling,r=dt(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function bl(e,t){return t=pi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function hr(e,t,n,r){return r!==null&&ul(r),tn(t,e.child,null,n),e=bl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function df(e,t,n,r,i,o,l){if(n)return t.flags&256?(t.flags&=-257,r=Wi(Error(x(422))),hr(e,t,l,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,i=t.mode,r=pi({mode:"visible",children:r.children},i,0,null),o=Et(o,i,l,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&tn(t,e.child,null,l),t.child.memoizedState=Ro(l),t.memoizedState=Po,o);if(!(t.mode&1))return hr(e,t,l,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var a=r.dgst;return r=a,o=Error(x(419)),r=Wi(o,r,void 0),hr(e,t,l,r)}if(a=(l&e.childLanes)!==0,de||a){if(r=Z,r!==null){switch(l&-l){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|l)?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,Qe(e,i),Me(r,e,i,-1))}return _l(),r=Wi(Error(x(421))),hr(e,t,l,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=Nf.bind(null,e),i._reactRetry=t,null):(e=o.treeContext,he=at(i.nextSibling),ve=t,F=!0,Re=null,e!==null&&(ke[Se++]=We,ke[Se++]=He,ke[Se++]=Ct,We=e.id,He=e.overflow,Ct=t),t=bl(t,r.children),t.flags|=4096,t)}function La(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),No(e.return,t,n)}function Hi(e,t,n,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i)}function Fu(e,t,n){var r=t.pendingProps,i=r.revealOrder,o=r.tail;if(le(e,t,r.children,n),r=B.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&La(e,n,t);else if(e.tag===19)La(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(O(B,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&Qr(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Hi(t,!1,i,n,o);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Qr(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Hi(t,!0,n,null,o);break;case"together":Hi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function zr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ye(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),_t|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(x(153));if(t.child!==null){for(e=t.child,n=dt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=dt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ff(e,t,n){switch(t.tag){case 3:Au(t),en();break;case 5:cu(t);break;case 1:pe(t.type)&&Ur(t);break;case 4:gl(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;O(Vr,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(O(B,B.current&1),t.flags|=128,null):n&t.child.childLanes?Iu(e,t,n):(O(B,B.current&1),e=Ye(e,t,n),e!==null?e.sibling:null);O(B,B.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Fu(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),O(B,B.current),r)break;return null;case 22:case 23:return t.lanes=0,Lu(e,t,n)}return Ye(e,t,n)}var Du,To,Bu,$u;Du=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};To=function(){};Bu=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,bt(Be.current);var o=null;switch(n){case"input":i=qi(e,i),r=qi(e,r),o=[];break;case"select":i=U({},i,{value:void 0}),r=U({},r,{value:void 0}),o=[];break;case"textarea":i=no(e,i),r=no(e,r),o=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Br)}io(n,r);var l;n=null;for(c in i)if(!r.hasOwnProperty(c)&&i.hasOwnProperty(c)&&i[c]!=null)if(c==="style"){var a=i[c];for(l in a)a.hasOwnProperty(l)&&(n||(n={}),n[l]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Tn.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in r){var s=r[c];if(a=i!=null?i[c]:void 0,r.hasOwnProperty(c)&&s!==a&&(s!=null||a!=null))if(c==="style")if(a){for(l in a)!a.hasOwnProperty(l)||s&&s.hasOwnProperty(l)||(n||(n={}),n[l]="");for(l in s)s.hasOwnProperty(l)&&a[l]!==s[l]&&(n||(n={}),n[l]=s[l])}else n||(o||(o=[]),o.push(c,n)),n=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,a=a?a.__html:void 0,s!=null&&a!==s&&(o=o||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(o=o||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Tn.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&A("scroll",e),o||a===s||(o=[])):(o=o||[]).push(c,s))}n&&(o=o||[]).push("style",n);var c=o;(t.updateQueue=c)&&(t.flags|=4)}};$u=function(e,t,n,r){n!==r&&(t.flags|=4)};function vn(e,t){if(!F)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function re(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function pf(e,t,n){var r=t.pendingProps;switch(sl(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return re(t),null;case 1:return pe(t.type)&&$r(),re(t),null;case 3:return r=t.stateNode,nn(),I(fe),I(oe),vl(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(mr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Re!==null&&(Bo(Re),Re=null))),To(e,t),re(t),null;case 5:hl(t);var i=bt(Hn.current);if(n=t.type,e!==null&&t.stateNode!=null)Bu(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(x(166));return re(t),null}if(e=bt(Be.current),mr(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Fe]=t,r[Un]=o,e=(t.mode&1)!==0,n){case"dialog":A("cancel",r),A("close",r);break;case"iframe":case"object":case"embed":A("load",r);break;case"video":case"audio":for(i=0;i<Sn.length;i++)A(Sn[i],r);break;case"source":A("error",r);break;case"img":case"image":case"link":A("error",r),A("load",r);break;case"details":A("toggle",r);break;case"input":Wl(r,o),A("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},A("invalid",r);break;case"textarea":Vl(r,o),A("invalid",r)}io(n,o),i=null;for(var l in o)if(o.hasOwnProperty(l)){var a=o[l];l==="children"?typeof a=="string"?r.textContent!==a&&(o.suppressHydrationWarning!==!0&&pr(r.textContent,a,e),i=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&pr(r.textContent,a,e),i=["children",""+a]):Tn.hasOwnProperty(l)&&a!=null&&l==="onScroll"&&A("scroll",r)}switch(n){case"input":or(r),Hl(r,o,!0);break;case"textarea":or(r),Kl(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Br)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{l=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=gs(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=l.createElement(n,{is:r.is}):(e=l.createElement(n),n==="select"&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,n),e[Fe]=t,e[Un]=r,Du(e,t,!1,!1),t.stateNode=e;e:{switch(l=oo(n,r),n){case"dialog":A("cancel",e),A("close",e),i=r;break;case"iframe":case"object":case"embed":A("load",e),i=r;break;case"video":case"audio":for(i=0;i<Sn.length;i++)A(Sn[i],e);i=r;break;case"source":A("error",e),i=r;break;case"img":case"image":case"link":A("error",e),A("load",e),i=r;break;case"details":A("toggle",e),i=r;break;case"input":Wl(e,r),i=qi(e,r),A("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=U({},r,{value:void 0}),A("invalid",e);break;case"textarea":Vl(e,r),i=no(e,r),A("invalid",e);break;default:i=r}io(n,i),a=i;for(o in a)if(a.hasOwnProperty(o)){var s=a[o];o==="style"?ys(e,s):o==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&hs(e,s)):o==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&Mn(e,s):typeof s=="number"&&Mn(e,""+s):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Tn.hasOwnProperty(o)?s!=null&&o==="onScroll"&&A("scroll",e):s!=null&&Go(e,o,s,l))}switch(n){case"input":or(e),Hl(e,r,!1);break;case"textarea":or(e),Kl(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ft(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?Kt(e,!!r.multiple,o,!1):r.defaultValue!=null&&Kt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Br)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return re(t),null;case 6:if(e&&t.stateNode!=null)$u(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(x(166));if(n=bt(Hn.current),bt(Be.current),mr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Fe]=t,(o=r.nodeValue!==n)&&(e=ve,e!==null))switch(e.tag){case 3:pr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&pr(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Fe]=t,t.stateNode=r}return re(t),null;case 13:if(I(B),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(F&&he!==null&&t.mode&1&&!(t.flags&128))ou(),en(),t.flags|=98560,o=!1;else if(o=mr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(x(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(x(317));o[Fe]=t}else en(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;re(t),o=!1}else Re!==null&&(Bo(Re),Re=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||B.current&1?Y===0&&(Y=3):_l())),t.updateQueue!==null&&(t.flags|=4),re(t),null);case 4:return nn(),To(e,t),e===null&&Bn(t.stateNode.containerInfo),re(t),null;case 10:return fl(t.type._context),re(t),null;case 17:return pe(t.type)&&$r(),re(t),null;case 19:if(I(B),o=t.memoizedState,o===null)return re(t),null;if(r=(t.flags&128)!==0,l=o.rendering,l===null)if(r)vn(o,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(l=Qr(e),l!==null){for(t.flags|=128,vn(o,!1),r=l.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,l=o.alternate,l===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=l.childLanes,o.lanes=l.lanes,o.child=l.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=l.memoizedProps,o.memoizedState=l.memoizedState,o.updateQueue=l.updateQueue,o.type=l.type,e=l.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return O(B,B.current&1|2),t.child}e=e.sibling}o.tail!==null&&K()>on&&(t.flags|=128,r=!0,vn(o,!1),t.lanes=4194304)}else{if(!r)if(e=Qr(l),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),vn(o,!0),o.tail===null&&o.tailMode==="hidden"&&!l.alternate&&!F)return re(t),null}else 2*K()-o.renderingStartTime>on&&n!==1073741824&&(t.flags|=128,r=!0,vn(o,!1),t.lanes=4194304);o.isBackwards?(l.sibling=t.child,t.child=l):(n=o.last,n!==null?n.sibling=l:t.child=l,o.last=l)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=K(),t.sibling=null,n=B.current,O(B,r?n&1|2:n&1),t):(re(t),null);case 22:case 23:return zl(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ge&1073741824&&(re(t),t.subtreeFlags&6&&(t.flags|=8192)):re(t),null;case 24:return null;case 25:return null}throw Error(x(156,t.tag))}function mf(e,t){switch(sl(t),t.tag){case 1:return pe(t.type)&&$r(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return nn(),I(fe),I(oe),vl(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return hl(t),null;case 13:if(I(B),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(x(340));en()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return I(B),null;case 4:return nn(),null;case 10:return fl(t.type._context),null;case 22:case 23:return zl(),null;case 24:return null;default:return null}}var vr=!1,ie=!1,gf=typeof WeakSet=="function"?WeakSet:Set,S=null;function Ht(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){W(e,t,r)}else n.current=null}function Mo(e,t,n){try{n()}catch(r){W(e,t,r)}}var Oa=!1;function hf(e,t){if(ho=Ir,e=Ks(),ll(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var l=0,a=-1,s=-1,c=0,m=0,h=e,g=null;t:for(;;){for(var v;h!==n||i!==0&&h.nodeType!==3||(a=l+i),h!==o||r!==0&&h.nodeType!==3||(s=l+r),h.nodeType===3&&(l+=h.nodeValue.length),(v=h.firstChild)!==null;)g=h,h=v;for(;;){if(h===e)break t;if(g===n&&++c===i&&(a=l),g===o&&++m===r&&(s=l),(v=h.nextSibling)!==null)break;h=g,g=h.parentNode}h=v}n=a===-1||s===-1?null:{start:a,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(vo={focusedElem:e,selectionRange:n},Ir=!1,S=t;S!==null;)if(t=S,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,S=e;else for(;S!==null;){t=S;try{var k=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(k!==null){var w=k.memoizedProps,z=k.memoizedState,f=t.stateNode,d=f.getSnapshotBeforeUpdate(t.elementType===t.type?w:_e(t.type,w),z);f.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(x(163))}}catch(y){W(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,S=e;break}S=t.return}return k=Oa,Oa=!1,k}function _n(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var o=i.destroy;i.destroy=void 0,o!==void 0&&Mo(t,n,o)}i=i.next}while(i!==r)}}function di(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Lo(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Uu(e){var t=e.alternate;t!==null&&(e.alternate=null,Uu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Fe],delete t[Un],delete t[wo],delete t[Jd],delete t[Zd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Wu(e){return e.tag===5||e.tag===3||e.tag===4}function Aa(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Wu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Oo(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Br));else if(r!==4&&(e=e.child,e!==null))for(Oo(e,t,n),e=e.sibling;e!==null;)Oo(e,t,n),e=e.sibling}function Ao(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ao(e,t,n),e=e.sibling;e!==null;)Ao(e,t,n),e=e.sibling}var q=null,Pe=!1;function Je(e,t,n){for(n=n.child;n!==null;)Hu(e,t,n),n=n.sibling}function Hu(e,t,n){if(De&&typeof De.onCommitFiberUnmount=="function")try{De.onCommitFiberUnmount(ri,n)}catch{}switch(n.tag){case 5:ie||Ht(n,t);case 6:var r=q,i=Pe;q=null,Je(e,t,n),q=r,Pe=i,q!==null&&(Pe?(e=q,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):q.removeChild(n.stateNode));break;case 18:q!==null&&(Pe?(e=q,n=n.stateNode,e.nodeType===8?Ii(e.parentNode,n):e.nodeType===1&&Ii(e,n),In(e)):Ii(q,n.stateNode));break;case 4:r=q,i=Pe,q=n.stateNode.containerInfo,Pe=!0,Je(e,t,n),q=r,Pe=i;break;case 0:case 11:case 14:case 15:if(!ie&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var o=i,l=o.destroy;o=o.tag,l!==void 0&&(o&2||o&4)&&Mo(n,t,l),i=i.next}while(i!==r)}Je(e,t,n);break;case 1:if(!ie&&(Ht(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){W(n,t,a)}Je(e,t,n);break;case 21:Je(e,t,n);break;case 22:n.mode&1?(ie=(r=ie)||n.memoizedState!==null,Je(e,t,n),ie=r):Je(e,t,n);break;default:Je(e,t,n)}}function Ia(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new gf),t.forEach(function(r){var i=Ef.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function ze(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var o=e,l=t,a=l;e:for(;a!==null;){switch(a.tag){case 5:q=a.stateNode,Pe=!1;break e;case 3:q=a.stateNode.containerInfo,Pe=!0;break e;case 4:q=a.stateNode.containerInfo,Pe=!0;break e}a=a.return}if(q===null)throw Error(x(160));Hu(o,l,i),q=null,Pe=!1;var s=i.alternate;s!==null&&(s.return=null),i.return=null}catch(c){W(i,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Vu(t,e),t=t.sibling}function Vu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ze(t,e),Ae(e),r&4){try{_n(3,e,e.return),di(3,e)}catch(w){W(e,e.return,w)}try{_n(5,e,e.return)}catch(w){W(e,e.return,w)}}break;case 1:ze(t,e),Ae(e),r&512&&n!==null&&Ht(n,n.return);break;case 5:if(ze(t,e),Ae(e),r&512&&n!==null&&Ht(n,n.return),e.flags&32){var i=e.stateNode;try{Mn(i,"")}catch(w){W(e,e.return,w)}}if(r&4&&(i=e.stateNode,i!=null)){var o=e.memoizedProps,l=n!==null?n.memoizedProps:o,a=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&ps(i,o),oo(a,l);var c=oo(a,o);for(l=0;l<s.length;l+=2){var m=s[l],h=s[l+1];m==="style"?ys(i,h):m==="dangerouslySetInnerHTML"?hs(i,h):m==="children"?Mn(i,h):Go(i,m,h,c)}switch(a){case"input":eo(i,o);break;case"textarea":ms(i,o);break;case"select":var g=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var v=o.value;v!=null?Kt(i,!!o.multiple,v,!1):g!==!!o.multiple&&(o.defaultValue!=null?Kt(i,!!o.multiple,o.defaultValue,!0):Kt(i,!!o.multiple,o.multiple?[]:"",!1))}i[Un]=o}catch(w){W(e,e.return,w)}}break;case 6:if(ze(t,e),Ae(e),r&4){if(e.stateNode===null)throw Error(x(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(w){W(e,e.return,w)}}break;case 3:if(ze(t,e),Ae(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{In(t.containerInfo)}catch(w){W(e,e.return,w)}break;case 4:ze(t,e),Ae(e);break;case 13:ze(t,e),Ae(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(jl=K())),r&4&&Ia(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(ie=(c=ie)||m,ze(t,e),ie=c):ze(t,e),Ae(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!m&&e.mode&1)for(S=e,m=e.child;m!==null;){for(h=S=m;S!==null;){switch(g=S,v=g.child,g.tag){case 0:case 11:case 14:case 15:_n(4,g,g.return);break;case 1:Ht(g,g.return);var k=g.stateNode;if(typeof k.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,k.props=t.memoizedProps,k.state=t.memoizedState,k.componentWillUnmount()}catch(w){W(r,n,w)}}break;case 5:Ht(g,g.return);break;case 22:if(g.memoizedState!==null){Da(h);continue}}v!==null?(v.return=g,S=v):Da(h)}m=m.sibling}e:for(m=null,h=e;;){if(h.tag===5){if(m===null){m=h;try{i=h.stateNode,c?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=h.stateNode,s=h.memoizedProps.style,l=s!=null&&s.hasOwnProperty("display")?s.display:null,a.style.display=vs("display",l))}catch(w){W(e,e.return,w)}}}else if(h.tag===6){if(m===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(w){W(e,e.return,w)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;m===h&&(m=null),h=h.return}m===h&&(m=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:ze(t,e),Ae(e),r&4&&Ia(e);break;case 21:break;default:ze(t,e),Ae(e)}}function Ae(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Wu(n)){var r=n;break e}n=n.return}throw Error(x(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Mn(i,""),r.flags&=-33);var o=Aa(e);Ao(e,o,i);break;case 3:case 4:var l=r.stateNode.containerInfo,a=Aa(e);Oo(e,a,l);break;default:throw Error(x(161))}}catch(s){W(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function vf(e,t,n){S=e,Ku(e)}function Ku(e,t,n){for(var r=(e.mode&1)!==0;S!==null;){var i=S,o=i.child;if(i.tag===22&&r){var l=i.memoizedState!==null||vr;if(!l){var a=i.alternate,s=a!==null&&a.memoizedState!==null||ie;a=vr;var c=ie;if(vr=l,(ie=s)&&!c)for(S=i;S!==null;)l=S,s=l.child,l.tag===22&&l.memoizedState!==null?Ba(i):s!==null?(s.return=l,S=s):Ba(i);for(;o!==null;)S=o,Ku(o),o=o.sibling;S=i,vr=a,ie=c}Fa(e)}else i.subtreeFlags&8772&&o!==null?(o.return=i,S=o):Fa(e)}}function Fa(e){for(;S!==null;){var t=S;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ie||di(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ie)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:_e(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Sa(t,o,r);break;case 3:var l=t.updateQueue;if(l!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Sa(t,l,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var m=c.memoizedState;if(m!==null){var h=m.dehydrated;h!==null&&In(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(x(163))}ie||t.flags&512&&Lo(t)}catch(g){W(t,t.return,g)}}if(t===e){S=null;break}if(n=t.sibling,n!==null){n.return=t.return,S=n;break}S=t.return}}function Da(e){for(;S!==null;){var t=S;if(t===e){S=null;break}var n=t.sibling;if(n!==null){n.return=t.return,S=n;break}S=t.return}}function Ba(e){for(;S!==null;){var t=S;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{di(4,t)}catch(s){W(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(s){W(t,i,s)}}var o=t.return;try{Lo(t)}catch(s){W(t,o,s)}break;case 5:var l=t.return;try{Lo(t)}catch(s){W(t,l,s)}}}catch(s){W(t,t.return,s)}if(t===e){S=null;break}var a=t.sibling;if(a!==null){a.return=t.return,S=a;break}S=t.return}}var yf=Math.ceil,Jr=Xe.ReactCurrentDispatcher,Nl=Xe.ReactCurrentOwner,Ne=Xe.ReactCurrentBatchConfig,M=0,Z=null,G=null,ee=0,ge=0,Vt=gt(0),Y=0,Qn=null,_t=0,fi=0,El=0,Pn=null,ce=null,jl=0,on=1/0,$e=null,Zr=!1,Io=null,ut=null,yr=!1,rt=null,qr=0,Rn=0,Fo=null,_r=-1,Pr=0;function ae(){return M&6?K():_r!==-1?_r:_r=K()}function ct(e){return e.mode&1?M&2&&ee!==0?ee&-ee:ef.transition!==null?(Pr===0&&(Pr=Ps()),Pr):(e=L,e!==0||(e=window.event,e=e===void 0?16:Is(e.type)),e):1}function Me(e,t,n,r){if(50<Rn)throw Rn=0,Fo=null,Error(x(185));Jn(e,n,r),(!(M&2)||e!==Z)&&(e===Z&&(!(M&2)&&(fi|=n),Y===4&&tt(e,ee)),me(e,r),n===1&&M===0&&!(t.mode&1)&&(on=K()+500,si&&ht()))}function me(e,t){var n=e.callbackNode;ed(e,t);var r=Ar(e,e===Z?ee:0);if(r===0)n!==null&&Yl(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Yl(n),t===1)e.tag===0?qd($a.bind(null,e)):nu($a.bind(null,e)),Yd(function(){!(M&6)&&ht()}),n=null;else{switch(Rs(r)){case 1:n=Zo;break;case 4:n=zs;break;case 16:n=Or;break;case 536870912:n=_s;break;default:n=Or}n=ec(n,Gu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Gu(e,t){if(_r=-1,Pr=0,M&6)throw Error(x(327));var n=e.callbackNode;if(Jt()&&e.callbackNode!==n)return null;var r=Ar(e,e===Z?ee:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=ei(e,r);else{t=r;var i=M;M|=2;var o=Yu();(Z!==e||ee!==t)&&($e=null,on=K()+500,Nt(e,t));do try{kf();break}catch(a){Qu(e,a)}while(1);dl(),Jr.current=o,M=i,G!==null?t=0:(Z=null,ee=0,t=Y)}if(t!==0){if(t===2&&(i=co(e),i!==0&&(r=i,t=Do(e,i))),t===1)throw n=Qn,Nt(e,0),tt(e,r),me(e,K()),n;if(t===6)tt(e,r);else{if(i=e.current.alternate,!(r&30)&&!xf(i)&&(t=ei(e,r),t===2&&(o=co(e),o!==0&&(r=o,t=Do(e,o))),t===1))throw n=Qn,Nt(e,0),tt(e,r),me(e,K()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(x(345));case 2:wt(e,ce,$e);break;case 3:if(tt(e,r),(r&130023424)===r&&(t=jl+500-K(),10<t)){if(Ar(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){ae(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=xo(wt.bind(null,e,ce,$e),t);break}wt(e,ce,$e);break;case 4:if(tt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var l=31-Te(r);o=1<<l,l=t[l],l>i&&(i=l),r&=~o}if(r=i,r=K()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*yf(r/1960))-r,10<r){e.timeoutHandle=xo(wt.bind(null,e,ce,$e),r);break}wt(e,ce,$e);break;case 5:wt(e,ce,$e);break;default:throw Error(x(329))}}}return me(e,K()),e.callbackNode===n?Gu.bind(null,e):null}function Do(e,t){var n=Pn;return e.current.memoizedState.isDehydrated&&(Nt(e,t).flags|=256),e=ei(e,t),e!==2&&(t=ce,ce=n,t!==null&&Bo(t)),e}function Bo(e){ce===null?ce=e:ce.push.apply(ce,e)}function xf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],o=i.getSnapshot;i=i.value;try{if(!Oe(o(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function tt(e,t){for(t&=~El,t&=~fi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Te(t),r=1<<n;e[n]=-1,t&=~r}}function $a(e){if(M&6)throw Error(x(327));Jt();var t=Ar(e,0);if(!(t&1))return me(e,K()),null;var n=ei(e,t);if(e.tag!==0&&n===2){var r=co(e);r!==0&&(t=r,n=Do(e,r))}if(n===1)throw n=Qn,Nt(e,0),tt(e,t),me(e,K()),n;if(n===6)throw Error(x(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,wt(e,ce,$e),me(e,K()),null}function Cl(e,t){var n=M;M|=1;try{return e(t)}finally{M=n,M===0&&(on=K()+500,si&&ht())}}function Pt(e){rt!==null&&rt.tag===0&&!(M&6)&&Jt();var t=M;M|=1;var n=Ne.transition,r=L;try{if(Ne.transition=null,L=1,e)return e()}finally{L=r,Ne.transition=n,M=t,!(M&6)&&ht()}}function zl(){ge=Vt.current,I(Vt)}function Nt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Qd(n)),G!==null)for(n=G.return;n!==null;){var r=n;switch(sl(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&$r();break;case 3:nn(),I(fe),I(oe),vl();break;case 5:hl(r);break;case 4:nn();break;case 13:I(B);break;case 19:I(B);break;case 10:fl(r.type._context);break;case 22:case 23:zl()}n=n.return}if(Z=e,G=e=dt(e.current,null),ee=ge=t,Y=0,Qn=null,El=fi=_t=0,ce=Pn=null,St!==null){for(t=0;t<St.length;t++)if(n=St[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,o=n.pending;if(o!==null){var l=o.next;o.next=i,r.next=l}n.pending=r}St=null}return e}function Qu(e,t){do{var n=G;try{if(dl(),jr.current=Xr,Yr){for(var r=$.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}Yr=!1}if(zt=0,J=Q=$=null,zn=!1,Vn=0,Nl.current=null,n===null||n.return===null){Y=1,Qn=t,G=null;break}e:{var o=e,l=n.return,a=n,s=t;if(t=ee,a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,m=a,h=m.tag;if(!(m.mode&1)&&(h===0||h===11||h===15)){var g=m.alternate;g?(m.updateQueue=g.updateQueue,m.memoizedState=g.memoizedState,m.lanes=g.lanes):(m.updateQueue=null,m.memoizedState=null)}var v=za(l);if(v!==null){v.flags&=-257,_a(v,l,a,o,t),v.mode&1&&Ca(o,c,t),t=v,s=c;var k=t.updateQueue;if(k===null){var w=new Set;w.add(s),t.updateQueue=w}else k.add(s);break e}else{if(!(t&1)){Ca(o,c,t),_l();break e}s=Error(x(426))}}else if(F&&a.mode&1){var z=za(l);if(z!==null){!(z.flags&65536)&&(z.flags|=256),_a(z,l,a,o,t),ul(rn(s,a));break e}}o=s=rn(s,a),Y!==4&&(Y=2),Pn===null?Pn=[o]:Pn.push(o),o=l;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var f=Ru(o,s,t);ka(o,f);break e;case 1:a=s;var d=o.type,p=o.stateNode;if(!(o.flags&128)&&(typeof d.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(ut===null||!ut.has(p)))){o.flags|=65536,t&=-t,o.lanes|=t;var y=Tu(o,a,t);ka(o,y);break e}}o=o.return}while(o!==null)}Ju(n)}catch(b){t=b,G===n&&n!==null&&(G=n=n.return);continue}break}while(1)}function Yu(){var e=Jr.current;return Jr.current=Xr,e===null?Xr:e}function _l(){(Y===0||Y===3||Y===2)&&(Y=4),Z===null||!(_t&268435455)&&!(fi&268435455)||tt(Z,ee)}function ei(e,t){var n=M;M|=2;var r=Yu();(Z!==e||ee!==t)&&($e=null,Nt(e,t));do try{wf();break}catch(i){Qu(e,i)}while(1);if(dl(),M=n,Jr.current=r,G!==null)throw Error(x(261));return Z=null,ee=0,Y}function wf(){for(;G!==null;)Xu(G)}function kf(){for(;G!==null&&!Vc();)Xu(G)}function Xu(e){var t=qu(e.alternate,e,ge);e.memoizedProps=e.pendingProps,t===null?Ju(e):G=t,Nl.current=null}function Ju(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=mf(n,t),n!==null){n.flags&=32767,G=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Y=6,G=null;return}}else if(n=pf(n,t,ge),n!==null){G=n;return}if(t=t.sibling,t!==null){G=t;return}G=t=e}while(t!==null);Y===0&&(Y=5)}function wt(e,t,n){var r=L,i=Ne.transition;try{Ne.transition=null,L=1,Sf(e,t,n,r)}finally{Ne.transition=i,L=r}return null}function Sf(e,t,n,r){do Jt();while(rt!==null);if(M&6)throw Error(x(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(x(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(td(e,o),e===Z&&(G=Z=null,ee=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||yr||(yr=!0,ec(Or,function(){return Jt(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=Ne.transition,Ne.transition=null;var l=L;L=1;var a=M;M|=4,Nl.current=null,hf(e,n),Vu(n,e),$d(vo),Ir=!!ho,vo=ho=null,e.current=n,vf(n),Kc(),M=a,L=l,Ne.transition=o}else e.current=n;if(yr&&(yr=!1,rt=e,qr=i),o=e.pendingLanes,o===0&&(ut=null),Yc(n.stateNode),me(e,K()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(Zr)throw Zr=!1,e=Io,Io=null,e;return qr&1&&e.tag!==0&&Jt(),o=e.pendingLanes,o&1?e===Fo?Rn++:(Rn=0,Fo=e):Rn=0,ht(),null}function Jt(){if(rt!==null){var e=Rs(qr),t=Ne.transition,n=L;try{if(Ne.transition=null,L=16>e?16:e,rt===null)var r=!1;else{if(e=rt,rt=null,qr=0,M&6)throw Error(x(331));var i=M;for(M|=4,S=e.current;S!==null;){var o=S,l=o.child;if(S.flags&16){var a=o.deletions;if(a!==null){for(var s=0;s<a.length;s++){var c=a[s];for(S=c;S!==null;){var m=S;switch(m.tag){case 0:case 11:case 15:_n(8,m,o)}var h=m.child;if(h!==null)h.return=m,S=h;else for(;S!==null;){m=S;var g=m.sibling,v=m.return;if(Uu(m),m===c){S=null;break}if(g!==null){g.return=v,S=g;break}S=v}}}var k=o.alternate;if(k!==null){var w=k.child;if(w!==null){k.child=null;do{var z=w.sibling;w.sibling=null,w=z}while(w!==null)}}S=o}}if(o.subtreeFlags&2064&&l!==null)l.return=o,S=l;else e:for(;S!==null;){if(o=S,o.flags&2048)switch(o.tag){case 0:case 11:case 15:_n(9,o,o.return)}var f=o.sibling;if(f!==null){f.return=o.return,S=f;break e}S=o.return}}var d=e.current;for(S=d;S!==null;){l=S;var p=l.child;if(l.subtreeFlags&2064&&p!==null)p.return=l,S=p;else e:for(l=d;S!==null;){if(a=S,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:di(9,a)}}catch(b){W(a,a.return,b)}if(a===l){S=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,S=y;break e}S=a.return}}if(M=i,ht(),De&&typeof De.onPostCommitFiberRoot=="function")try{De.onPostCommitFiberRoot(ri,e)}catch{}r=!0}return r}finally{L=n,Ne.transition=t}}return!1}function Ua(e,t,n){t=rn(n,t),t=Ru(e,t,1),e=st(e,t,1),t=ae(),e!==null&&(Jn(e,1,t),me(e,t))}function W(e,t,n){if(e.tag===3)Ua(e,e,n);else for(;t!==null;){if(t.tag===3){Ua(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ut===null||!ut.has(r))){e=rn(n,e),e=Tu(t,e,1),t=st(t,e,1),e=ae(),t!==null&&(Jn(t,1,e),me(t,e));break}}t=t.return}}function bf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ae(),e.pingedLanes|=e.suspendedLanes&n,Z===e&&(ee&n)===n&&(Y===4||Y===3&&(ee&130023424)===ee&&500>K()-jl?Nt(e,0):El|=n),me(e,t)}function Zu(e,t){t===0&&(e.mode&1?(t=sr,sr<<=1,!(sr&130023424)&&(sr=4194304)):t=1);var n=ae();e=Qe(e,t),e!==null&&(Jn(e,t,n),me(e,n))}function Nf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Zu(e,n)}function Ef(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(x(314))}r!==null&&r.delete(t),Zu(e,n)}var qu;qu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||fe.current)de=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return de=!1,ff(e,t,n);de=!!(e.flags&131072)}else de=!1,F&&t.flags&1048576&&ru(t,Hr,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;zr(e,t),e=t.pendingProps;var i=qt(t,oe.current);Xt(t,n),i=xl(null,t,r,e,i,n);var o=wl();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,pe(r)?(o=!0,Ur(t)):o=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,ml(t),i.updater=ci,t.stateNode=i,i._reactInternals=t,jo(t,r,e,n),t=_o(null,t,r,!0,o,n)):(t.tag=0,F&&o&&al(t),le(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(zr(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=Cf(r),e=_e(r,e),i){case 0:t=zo(null,t,r,e,n);break e;case 1:t=Ta(null,t,r,e,n);break e;case 11:t=Pa(null,t,r,e,n);break e;case 14:t=Ra(null,t,r,_e(r.type,e),n);break e}throw Error(x(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:_e(r,i),zo(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:_e(r,i),Ta(e,t,r,i,n);case 3:e:{if(Au(t),e===null)throw Error(x(387));r=t.pendingProps,o=t.memoizedState,i=o.element,uu(e,t),Gr(t,r,null,n);var l=t.memoizedState;if(r=l.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){i=rn(Error(x(423)),t),t=Ma(e,t,r,n,i);break e}else if(r!==i){i=rn(Error(x(424)),t),t=Ma(e,t,r,n,i);break e}else for(he=at(t.stateNode.containerInfo.firstChild),ve=t,F=!0,Re=null,n=au(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(en(),r===i){t=Ye(e,t,n);break e}le(e,t,r,n)}t=t.child}return t;case 5:return cu(t),e===null&&bo(t),r=t.type,i=t.pendingProps,o=e!==null?e.memoizedProps:null,l=i.children,yo(r,i)?l=null:o!==null&&yo(r,o)&&(t.flags|=32),Ou(e,t),le(e,t,l,n),t.child;case 6:return e===null&&bo(t),null;case 13:return Iu(e,t,n);case 4:return gl(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=tn(t,null,r,n):le(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:_e(r,i),Pa(e,t,r,i,n);case 7:return le(e,t,t.pendingProps,n),t.child;case 8:return le(e,t,t.pendingProps.children,n),t.child;case 12:return le(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,o=t.memoizedProps,l=i.value,O(Vr,r._currentValue),r._currentValue=l,o!==null)if(Oe(o.value,l)){if(o.children===i.children&&!fe.current){t=Ye(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var a=o.dependencies;if(a!==null){l=o.child;for(var s=a.firstContext;s!==null;){if(s.context===r){if(o.tag===1){s=Ve(-1,n&-n),s.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var m=c.pending;m===null?s.next=s:(s.next=m.next,m.next=s),c.pending=s}}o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),No(o.return,n,t),a.lanes|=n;break}s=s.next}}else if(o.tag===10)l=o.type===t.type?null:o.child;else if(o.tag===18){if(l=o.return,l===null)throw Error(x(341));l.lanes|=n,a=l.alternate,a!==null&&(a.lanes|=n),No(l,n,t),l=o.sibling}else l=o.child;if(l!==null)l.return=o;else for(l=o;l!==null;){if(l===t){l=null;break}if(o=l.sibling,o!==null){o.return=l.return,l=o;break}l=l.return}o=l}le(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,Xt(t,n),i=Ee(i),r=r(i),t.flags|=1,le(e,t,r,n),t.child;case 14:return r=t.type,i=_e(r,t.pendingProps),i=_e(r.type,i),Ra(e,t,r,i,n);case 15:return Mu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:_e(r,i),zr(e,t),t.tag=1,pe(r)?(e=!0,Ur(t)):e=!1,Xt(t,n),Pu(t,r,i),jo(t,r,i,n),_o(null,t,r,!0,e,n);case 19:return Fu(e,t,n);case 22:return Lu(e,t,n)}throw Error(x(156,t.tag))};function ec(e,t){return Cs(e,t)}function jf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function be(e,t,n,r){return new jf(e,t,n,r)}function Pl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Cf(e){if(typeof e=="function")return Pl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Yo)return 11;if(e===Xo)return 14}return 2}function dt(e,t){var n=e.alternate;return n===null?(n=be(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Rr(e,t,n,r,i,o){var l=2;if(r=e,typeof e=="function")Pl(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case Ot:return Et(n.children,i,o,t);case Qo:l=8,i|=8;break;case Yi:return e=be(12,n,t,i|2),e.elementType=Yi,e.lanes=o,e;case Xi:return e=be(13,n,t,i),e.elementType=Xi,e.lanes=o,e;case Ji:return e=be(19,n,t,i),e.elementType=Ji,e.lanes=o,e;case cs:return pi(n,i,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ss:l=10;break e;case us:l=9;break e;case Yo:l=11;break e;case Xo:l=14;break e;case Ze:l=16,r=null;break e}throw Error(x(130,e==null?e:typeof e,""))}return t=be(l,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function Et(e,t,n,r){return e=be(7,e,r,t),e.lanes=n,e}function pi(e,t,n,r){return e=be(22,e,r,t),e.elementType=cs,e.lanes=n,e.stateNode={isHidden:!1},e}function Vi(e,t,n){return e=be(6,e,null,t),e.lanes=n,e}function Ki(e,t,n){return t=be(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function zf(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ji(0),this.expirationTimes=ji(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ji(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Rl(e,t,n,r,i,o,l,a,s){return e=new zf(e,t,n,a,s),t===1?(t=1,o===!0&&(t|=8)):t=0,o=be(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ml(o),e}function _f(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Lt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function tc(e){if(!e)return pt;e=e._reactInternals;e:{if(Tt(e)!==e||e.tag!==1)throw Error(x(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(pe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(x(171))}if(e.tag===1){var n=e.type;if(pe(n))return tu(e,n,t)}return t}function nc(e,t,n,r,i,o,l,a,s){return e=Rl(n,r,!0,e,i,o,l,a,s),e.context=tc(null),n=e.current,r=ae(),i=ct(n),o=Ve(r,i),o.callback=t??null,st(n,o,i),e.current.lanes=i,Jn(e,i,r),me(e,r),e}function mi(e,t,n,r){var i=t.current,o=ae(),l=ct(i);return n=tc(n),t.context===null?t.context=n:t.pendingContext=n,t=Ve(o,l),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=st(i,t,l),e!==null&&(Me(e,i,l,o),Er(e,i,l)),l}function ti(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Wa(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Tl(e,t){Wa(e,t),(e=e.alternate)&&Wa(e,t)}function Pf(){return null}var rc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ml(e){this._internalRoot=e}gi.prototype.render=Ml.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(x(409));mi(e,t,null,null)};gi.prototype.unmount=Ml.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Pt(function(){mi(null,e,null,null)}),t[Ge]=null}};function gi(e){this._internalRoot=e}gi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ls();e={blockedOn:null,target:e,priority:t};for(var n=0;n<et.length&&t!==0&&t<et[n].priority;n++);et.splice(n,0,e),n===0&&As(e)}};function Ll(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function hi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ha(){}function Rf(e,t,n,r,i){if(i){if(typeof r=="function"){var o=r;r=function(){var c=ti(l);o.call(c)}}var l=nc(t,r,e,0,null,!1,!1,"",Ha);return e._reactRootContainer=l,e[Ge]=l.current,Bn(e.nodeType===8?e.parentNode:e),Pt(),l}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var a=r;r=function(){var c=ti(s);a.call(c)}}var s=Rl(e,0,!1,null,null,!1,!1,"",Ha);return e._reactRootContainer=s,e[Ge]=s.current,Bn(e.nodeType===8?e.parentNode:e),Pt(function(){mi(t,s,n,r)}),s}function vi(e,t,n,r,i){var o=n._reactRootContainer;if(o){var l=o;if(typeof i=="function"){var a=i;i=function(){var s=ti(l);a.call(s)}}mi(t,l,e,i)}else l=Rf(n,t,e,i,r);return ti(l)}Ts=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=kn(t.pendingLanes);n!==0&&(qo(t,n|1),me(t,K()),!(M&6)&&(on=K()+500,ht()))}break;case 13:Pt(function(){var r=Qe(e,1);if(r!==null){var i=ae();Me(r,e,1,i)}}),Tl(e,1)}};el=function(e){if(e.tag===13){var t=Qe(e,134217728);if(t!==null){var n=ae();Me(t,e,134217728,n)}Tl(e,134217728)}};Ms=function(e){if(e.tag===13){var t=ct(e),n=Qe(e,t);if(n!==null){var r=ae();Me(n,e,t,r)}Tl(e,t)}};Ls=function(){return L};Os=function(e,t){var n=L;try{return L=e,t()}finally{L=n}};ao=function(e,t,n){switch(t){case"input":if(eo(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=ai(r);if(!i)throw Error(x(90));fs(r),eo(r,i)}}}break;case"textarea":ms(e,n);break;case"select":t=n.value,t!=null&&Kt(e,!!n.multiple,t,!1)}};ks=Cl;Ss=Pt;var Tf={usingClientEntryPoint:!1,Events:[qn,Dt,ai,xs,ws,Cl]},yn={findFiberByHostInstance:kt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Mf={bundleType:yn.bundleType,version:yn.version,rendererPackageName:yn.rendererPackageName,rendererConfig:yn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Xe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Es(e),e===null?null:e.stateNode},findFiberByHostInstance:yn.findFiberByHostInstance||Pf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var xr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!xr.isDisabled&&xr.supportsFiber)try{ri=xr.inject(Mf),De=xr}catch{}}xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Tf;xe.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ll(t))throw Error(x(200));return _f(e,t,null,n)};xe.createRoot=function(e,t){if(!Ll(e))throw Error(x(299));var n=!1,r="",i=rc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Rl(e,1,!1,null,null,n,!1,r,i),e[Ge]=t.current,Bn(e.nodeType===8?e.parentNode:e),new Ml(t)};xe.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(x(188)):(e=Object.keys(e).join(","),Error(x(268,e)));return e=Es(t),e=e===null?null:e.stateNode,e};xe.flushSync=function(e){return Pt(e)};xe.hydrate=function(e,t,n){if(!hi(t))throw Error(x(200));return vi(null,e,t,!0,n)};xe.hydrateRoot=function(e,t,n){if(!Ll(e))throw Error(x(405));var r=n!=null&&n.hydratedSources||null,i=!1,o="",l=rc;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),t=nc(t,null,e,1,n??null,i,!1,o,l),e[Ge]=t.current,Bn(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new gi(t)};xe.render=function(e,t,n){if(!hi(t))throw Error(x(200));return vi(null,e,t,!1,n)};xe.unmountComponentAtNode=function(e){if(!hi(e))throw Error(x(40));return e._reactRootContainer?(Pt(function(){vi(null,null,e,!1,function(){e._reactRootContainer=null,e[Ge]=null})}),!0):!1};xe.unstable_batchedUpdates=Cl;xe.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!hi(n))throw Error(x(200));if(e==null||e._reactInternals===void 0)throw Error(x(38));return vi(e,t,n,!1,r)};xe.version="18.3.1-next-f1338f8080-20240426";function ic(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ic)}catch(e){console.error(e)}}ic(),is.exports=xe;var Lf=is.exports,Va=Lf;Gi.createRoot=Va.createRoot,Gi.hydrateRoot=Va.hydrateRoot;const Le={en:{nav:{home:"Home",menu:"Menu",gallery:"Gallery"},heroTooltip:"View Menu",preview:{subtitle:"Taste the Best",title:"Our Offerings",desc:"Discover our authentic flame-grilled dishes, crafted with premium ingredients and traditional spices. From succulent grills to perfect broasted chicken.",btn:"View Full Menu"},fullMenu:{back:"Back to Home",subtitle:"Complete Selection",title:"Full Menu",backToMenu:"Back to Menu"},gallery:{subtitle:"Visual Journey",title:"Gallery"},footer:{desc:"Premium authentic flame-grilled cuisine. Every meal a celebration of fire and flavour.",hours:"Opening Hours",contact:"Get in Touch",monThu:"Sun – Wed",friSat:"Thu – Sat",sun:"Sunday",location:"Jubail, Saudi Arabia",rights:"© 2026 KAKA GRILL. ALL RIGHTS RESERVED. | Crafted by Zexo Agency",madeWith:"Designed with passion for food lovers"},stats:[{num:"30+",label:"SIGNATURE SPECIALTIES",hasStar:!1},{num:"50K+",label:"HAPPY GUESTS",hasStar:!1},{num:"5",label:"RATED EXPERIENCE",hasStar:!0},{num:"100%",label:"FRESH INGREDIENTS",hasStar:!1},{num:"15+",label:"EXPERT CHEFS",hasStar:!1}],categories:{Appetizers:"Appetizers",Shawarma:"Shawarma",Chops:"Chops",Awsal:"Awsal","Grilled - Boneless":"Grilled – Boneless","Grilled - With Bone":"Grilled – With Bone",Kabab:"Kabab","Mixed Grill":"Mixed Grill",Rice:"Rice",Broasted:"Broasted",Mojitos:"Mojitos",Kulukki:"Kulukki","Smoothie / Juice":"Smoothie / Juice",Drinks:"Drinks"}},ar:{nav:{home:"الرئيسية",menu:"القائمة",gallery:"المعرض"},heroTooltip:"عرض القائمة",preview:{subtitle:"تذوق الأفضل",title:"عروضنا",desc:"اكتشف أطباقنا المشوية على اللهب الأصيلة، المحضرة بمكونات فاخرة وتوابل تقليدية. من المشاوي الشهية إلى البروستد المثالي.",btn:"عرض القائمة الكاملة"},fullMenu:{back:"العودة للرئيسية",subtitle:"تشكيلة كاملة",title:"القائمة الكاملة",backToMenu:"العودة للقائمة"},gallery:{subtitle:"رحلة بصرية",title:"معرض الصور"},footer:{desc:"مأكولات مشوية على اللهب أصلية وفاخرة. كل وجبة هي احتفال بالنار والنكهة.",hours:"ساعات العمل",contact:"تواصل معنا",monThu:"الأحد – الأربعاء",friSat:"الخميس – السبت",sun:"الأحد",location:"الجبيل، المملكة العربية السعودية",rights:"© 2026 كاكا جريل. جميع الحقوق محفوظة. | تصميم وكالة زيكسو",madeWith:"صُمم بشغف لمحبي الطعام"},stats:[{num:"+30",label:"أطباق مميزة",hasStar:!1},{num:"+50K",label:"ضيف سعيد",hasStar:!1},{num:"5",label:"تقييم التجربة",hasStar:!0},{num:"100%",label:"مكونات طازجة",hasStar:!1},{num:"+15",label:"طهاة خبراء",hasStar:!1}],categories:{Appetizers:"المقبلات",Shawarma:"الشاورما",Chops:"ريش",Awsal:"أوصال","Grilled - Boneless":"مشوي بلا عظم","Grilled - With Bone":"مشوي بعظم",Kabab:"كباب","Mixed Grill":"مشاوي مشكلة",Rice:"أرز",Broasted:"بروستد",Mojitos:"موهيتو",Kulukki:"كولوكي","Smoothie / Juice":"سموثي / عصير",Drinks:"المشروبات"}}},Ol={Appetizers:[{name:"Muqabbilat",img:"/Muqabbilat.webp",price:"10.00 SAR"},{name:"Olive Mix Salad",img:"/Olive Mix Salad.webp",price:"15.00 SAR"},{name:"Hummus",img:"/Hummus.webp",price:"7.00 SAR"},{name:"Mutabbal",img:"/Mutabbal.webp",price:"7.00 SAR"},{name:"Tabbouleh",img:"/Tabbouleh.webp",price:"7.00 SAR"},{name:"Green Salad",img:"/Green Salad.webp",price:"7.00 SAR"},{name:"Baba Ghanoush",img:"/Baba Ghanoush.webp",price:"7.00 SAR"},{name:"Qiyar Bil Laban",img:"/Qiyar Bil Laban.webp",price:"7.00 SAR"},{name:"Olive Salad",img:"/Olive Salad.webp",price:"7.00 SAR"},{name:"Garlic Sauce",img:"/Garlic Sauce.webp",price:"3 / 5 SAR"}],Shawarma:[{name:"Shawarma Plate",img:"/Shawarma plate.webp",price:"22 / 32 / 52 SAR"},{name:"Shawarma Slices",img:"/Shawarma Slices.webp",price:"15.00 SAR"},{name:"Shawarma Roll - Large",img:"/shawarma large.webp",price:"12.00 SAR"},{name:"Shawarma Roll - Small",img:"/shawarma small.webp",price:"8.00 SAR"}],Chops:[{name:"Mutton Chops",img:"/mutton chops.webp",price:"50.00 SAR"},{name:"Beef Chops",img:"/beef chops.webp",price:"40.00 SAR"}],Awsal:[{name:"Beef Awsal / Camel Awsal (Per Skewer)",img:"/Beef Awsal.webp",price:"8.00 SAR"}],"Grilled - Boneless":[{name:"Chicken-Red / Chicken-Hari Hari / Chicken-Malai / Chicken-Capsicum (Per Skewer)",img:"/Chicken - Red (Per Skewer).webp",price:"8.00 SAR"}],"Grilled - With Bone":[{name:"Al Faham",img:"/Al Faham (Half _ Full).webp",price:"20 / 40 SAR"},{name:"Shawaya",img:"/Shawaya (Half _ Full).webp",price:"18 / 36 SAR"},{name:"Chicken-Red / Chicken-Hari Hari / Chicken-Malai / Chicken-Capsicum (Per Skewer)",img:"/Grilled – With Bone Chicken - Red (Per Skewer).webp",price:"9.00 SAR"},{name:"Chicken Wings",img:"/Chicken - Wings (Per Skewer).webp",price:"8.00 SAR"}],Kabab:[{name:"Lamb Cheese Kabab",img:"/Lamb Cheese Kabab.webp",price:"35.00 SAR"},{name:"Chicken Cheese Kabab",img:"/Chicken Cheese Kabab.webp",price:"32.00 SAR"},{name:"Chicken / Mutton Kabab",img:"/Chicken Kabab (Per Skewer).webp",price:"8.00 SAR"}],"Mixed Grill":[{name:"Mixed 18 Skewer",img:"/Mixed - 18 Skewer.webp",price:"132.00 SAR"},{name:"Mixed 11 Skewer",img:"/Mixed - 11 Skewer.webp",price:"80.00 SAR"},{name:"Mixed Chicken Bone",img:"/Mixed - Chicken with Bone 8 Skewer.webp",price:"58.00 SAR"},{name:"Mixed Chicken Boneless",img:"/Mixed - Chicken Boneless 8 Skewer.webp",price:"62.00 SAR"}],Rice:[{name:"Beef Madhgout",img:"/Beef Madhgout (Full _ Half).webp",price:"240 / 120 SAR"},{name:"Mutton Waleema",img:"/Mutton Waleema.webp",price:"150.00 SAR"},{name:"Chicken Madhgout",img:"/Chicken Madhgout (Full _ Half).webp",price:"60 / 30 SAR"},{name:"Briyani Rice With Al Faham",img:"/Briyani Rice With Al Faham (Full _ Half).webp",price:"60 / 30 SAR"},{name:"Madhgout Rice With Al Faham",img:"/Madhgout Rice With Al Faham (Full _ Half).webp",price:"60 / 30 SAR"},{name:"Briyani Rice With Shawaya",img:"/Briyani Rice With Shawaya (Full _ Half).webp",price:"56 / 28 SAR"},{name:"Madhgout Rice With Shawaya",img:"/Madhgout Rice With Shawaya (Full _ Half).webp",price:"56 / 28 SAR"},{name:"Mutton Mandi",img:"/Mutton Mandi.webp",price:"75 / 150 SAR"}],Broasted:[{name:"Broasted 4 Pcs",img:"/Broasted 4 Pcs.webp",price:"22.00 SAR"},{name:"Crispy Fried Chicken Tenders",img:"/Crispy Fried Chicken Tenders.webp",price:"20.00 SAR"},{name:"Broasted Slice",img:"/Broasted Slice.webp",price:"15.00 SAR"},{name:"French Fries Plate",img:"/French Fries Plate.webp",price:"10.00 SAR"}],Mojitos:[{name:"Strawberry Mojito",img:"/Strawberry Mojito.webp",price:"12.00 SAR"},{name:"Pomegranate Mojito",img:"/Pomegranate Mojito.webp",price:"12.00 SAR"},{name:"Blue Curacao Mojito",img:"/Blue Curacao Mojito.webp",price:"12.00 SAR"},{name:"Lime Refreshment Mojito",img:"/Lime Refreshment Mojito.webp",price:"12.00 SAR"},{name:"Mint Mojito",img:"/Mint Mint Mojito.webp",price:"12.00 SAR"}],Kulukki:[{name:"Refreshing Kulukki",img:"/Refreshing Kulukki.webp",price:"10.00 SAR"},{name:"Pineapple Kulukki",img:"/Pineapple Kulukki.webp",price:"10.00 SAR"},{name:"Green Mango Kulukki",img:"/Green Mango Kulukki.webp",price:"10.00 SAR"},{name:"Watermelon Kulukki",img:"/Watermelon Kulukki.webp",price:"10.00 SAR"},{name:"Passion Fruit Kulukki",img:"/Passion Fruit Kulukki.webp",price:"10.00 SAR"}],"Smoothie / Juice":[{name:"Kit Kat Shake",img:"/Kit Kat Shake.webp",price:"15.00 SAR"},{name:"Oreo Shake",img:"/Oreo Shake.webp",price:"15.00 SAR"},{name:"Ell Juice",img:"/Ell Shake.webp",price:"15.00 SAR"},{name:"Fresh Orange Juice",img:"/Fresh Orange Juice.webp",price:"12.00 SAR"},{name:"Fresh Avocado Juice",img:"/Fresh Avocado Juice.webp",price:"12.00 SAR"},{name:"Fresh Mango Juice",img:"/Fresh Mango Juice.webp",price:"12.00 SAR"},{name:"Fresh Pomegranate Juice",img:"/Fresh Pomegranate Juice.webp",price:"12.00 SAR"}],Drinks:[{name:"Kinza",img:"/Kinza - Cola _ Lemon _ Citrus.webp",price:"2.00 SAR"},{name:"Water",img:"/Water.webp",price:"1.00 SAR"}]},Of=[{url:"/G1.webp",captionEn:"",captionAr:""},{url:"/G2.webp",captionEn:"",captionAr:""},{url:"/G3.webp",captionEn:"",captionAr:""},{url:"/G4.webp",captionEn:"",captionAr:""},{url:"/G5.webp",captionEn:"",captionAr:""},{url:"/G6.webp",captionEn:"",captionAr:""}],Yn="https://z-cdn-media.chatglm.cn/files/933628ef-8a0b-48de-8f7e-f895e3699f2c.png?auth_key=1876156089-472319959e514a4795f3481a1a120baf-0-1358440605b60dd368f4ed8d883b6bca",Af="mainhomepagev1.webm",If="Our Offeringsv1.webm",Ff="Our Offeringsv2.webm",Df="Our Offeringsv3.webm",oc={Appetizers:"fa-leaf",Shawarma:"fa-bread-slice",Chops:"fa-bone",Awsal:"fa-fire","Grilled - Boneless":"fa-fire-flame-simple","Grilled - With Bone":"fa-fire-flame-curved",Kabab:"fa-utensils",Drinks:"fa-glass-water",Broasted:"fa-bowl-food","Mixed Grill":"fa-layer-group",Rice:"fa-seedling",Mojitos:"fa-martini-glass",Kulukki:"fa-wine-glass-alt","Smoothie / Juice":"fa-glass-whiskey"},Bf=`
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Cairo:wght@400;600;700&family=Outfit:wght@300;400;500;600;700&family=Cinzel:wght@400;600;700&display=swap');

:root {
  --primary: #C0392B;
  --primary-bright: #e84335;
  --primary-glow: rgba(192, 57, 43, 0.6);
  --primary-subtle: rgba(192, 57, 43, 0.12);
  --bg-dark: #060606;
  --bg-card: #0e0e0e;
  --bg-card2: #141414;
  --text-main: #f0f0f0;
  --text-muted: #777;
  --glass: rgba(8, 8, 8, 0.9);
  --border: rgba(255,255,255,0.06);
  --border-hover: rgba(255,255,255,0.15);
  --gold: #c9a96e;
  --gold-bright: #e8c98a;
  --gold-subtle: rgba(201,169,110,0.1);
  --ember: #ff6b35;
  --transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-body: 'Outfit', sans-serif;
  --font-ar: 'Cairo', sans-serif;
  --font-price: 'Cinzel', Georgia, serif;
}

*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  background-color: var(--bg-dark);
  color: var(--text-main);
  overflow-x: hidden;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  font-family: var(--font-body);
  direction: ltr !important;
  max-width: 100vw;
}
body.ar-mode { font-family: var(--font-ar); }

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--bg-dark); }
::-webkit-scrollbar-thumb { background: linear-gradient(180deg, var(--gold-bright), var(--gold)); border-radius: 10px; }

.ambient-bg {
  position: fixed; inset: 0; pointer-events: none; z-index: 0;
  background:
    radial-gradient(ellipse 80% 50% at 15% 10%, rgba(201,169,110,0.04) 0%, transparent 55%),
    radial-gradient(ellipse 60% 40% at 85% 85%, rgba(201,169,110,0.03) 0%, transparent 55%),
    radial-gradient(ellipse 50% 60% at 50% 50%, rgba(255,255,255,0.02) 0%, transparent 70%);
}

h1, h2, h3, h4 { font-family: var(--font-display); letter-spacing: 0.01em; }

.section-header { text-align: center; margin-bottom: 4rem; width: 100%; display: flex; flex-direction: column; align-items: center; }
.section-subtitle {
  color: var(--gold); font-size: 0.72rem; letter-spacing: 0.28em; font-weight: 600;
  margin-bottom: 1rem; text-transform: uppercase; font-family: var(--font-body);
  display: inline-flex; align-items: center; gap: 14px;
}
.section-subtitle::before, .section-subtitle::after {
  content: ''; display: block; width: 40px; height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold));
}
.section-subtitle::after { background: linear-gradient(90deg, var(--gold), transparent); }
.section-title {
  font-size: clamp(2.5rem, 8vw, 5.5rem); color: #fff; margin: 0;
  line-height: 1.2; padding-bottom: 0.15em;
  font-family: var(--font-display); font-weight: 700; font-style: italic;
  background: linear-gradient(135deg, #ffffff 30%, rgba(201,169,110,0.7) 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}

.reveal { opacity: 0; transform: translateY(60px); transition: opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1); }
.reveal.active { opacity: 1; transform: translateY(0); }
.reveal-scale { opacity: 0; transform: scale(0.85); transition: opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1); }
.reveal-scale.active { opacity: 1; transform: scale(1); }
.reveal-left { opacity: 0; transform: translateX(-50px); transition: opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1); }
.reveal-left.active { opacity: 1; transform: translateX(0); }
.reveal-right { opacity: 0; transform: translateX(50px); transition: opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1); }
.reveal-right.active { opacity: 1; transform: translateX(0); }

.offering-image-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto 200px;
  gap: 16px;
  width: 100%;
  position: relative;
  z-index: 2;
}
.oig-main {
  grid-column: 1 / -1;
  width: 100%;
  height: 320px;
  object-fit: cover;
  border-radius: 20px;
  border: 1px solid var(--border);
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
  display: block;
  background: #0a0a0a;
  transition: transform 0.6s cubic-bezier(0.16,1,0.3,1), box-shadow 0.6s;
}
.oig-main:hover {
  transform: scale(1.02);
  box-shadow: 0 16px 40px rgba(192,57,43,0.25), 0 0 0 1px rgba(192,57,43,0.2);
}
.oig-video-tile {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 20px;
  border: 1px solid var(--border);
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
  display: block;
  background: #0a0a0a;
  transition: transform 0.6s cubic-bezier(0.16,1,0.3,1), box-shadow 0.6s;
}
.oig-video-tile:hover {
  transform: scale(1.02);
  box-shadow: 0 16px 40px rgba(192,57,43,0.25), 0 0 0 1px rgba(192,57,43,0.2);
}

.nav-wrapper {
  position: fixed; top: 0; left: 0; width: 100%; z-index: 1000;
  padding: 1.5rem 5vw; transition: var(--transition); pointer-events: none;
}
.nav-wrapper.scrolled { padding: 0.8rem 4vw; }

nav {
  pointer-events: auto;
  max-width: 1200px; margin: 0 auto;
  background: rgba(12, 12, 12, 0.85); backdrop-filter: saturate(180%) blur(20px); -webkit-backdrop-filter: saturate(180%) blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 60px; padding: 0.6rem 1rem 0.6rem 2rem;
  display: flex; justify-content: space-between; align-items: center;
  box-shadow: 0 10px 40px rgba(0,0,0,0.5);
  transition: var(--transition);
  position: relative;
}
.nav-wrapper.scrolled nav {
  background: rgba(8, 8, 8, 0.95);
  border-color: rgba(255, 255, 255, 0.15);
  box-shadow: 0 15px 50px rgba(0,0,0,0.7);
}

.nav-logo { height: 36px; width: auto; object-fit: contain; cursor: pointer; transition: 0.4s; filter: drop-shadow(0 2px 8px rgba(0,0,0,0.6)); flex-shrink: 0; }
.nav-logo:hover { transform: scale(1.05); filter: drop-shadow(0 4px 15px rgba(192,57,43,0.4)); }

.nav-links-container {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 40px; padding: 4px 6px;
  display: flex; align-items: center;
}

.nav-links { display: flex; gap: 0.5rem; list-style: none; align-items: center; margin: 0; padding: 0; }

.nav-link {
  color: rgba(255,255,255,0.7); text-decoration: none; font-weight: 500; font-size: 0.85rem;
  transition: var(--transition); cursor: pointer;
  padding: 8px 20px; border-radius: 30px; letter-spacing: 0.05em; text-transform: uppercase;
  white-space: nowrap;
}
.nav-link:hover, .nav-link.active { background: rgba(255, 255, 255, 0.08); color: #fff; }

.nav-right { display: flex; align-items: center; gap: 0.75rem; flex-shrink: 0; }

.lang-toggle {
  background: var(--primary); color: white;
  padding: 8px 18px; border-radius: 40px; border: none;
  font-family: var(--font-body); font-weight: 600; font-size: 0.82rem;
  transition: var(--transition); letter-spacing: 0.06em; cursor: pointer;
  box-shadow: 0 4px 15px rgba(192,57,43,0.4);
  white-space: nowrap;
}
.lang-toggle:hover {
  background: var(--primary-bright); transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(192,57,43,0.6);
}

.hamburger {
  display: none;
  color: #fff; font-size: 1.3rem; cursor: pointer;
  background: none; border: none; padding: 6px 8px; line-height: 1;
  z-index: 10001;
  position: relative;
  min-width: 44px; min-height: 44px;
  align-items: center; justify-content: center;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}

.mobile-nav-overlay {
  display: none;
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100dvh;
  background: rgba(3, 3, 3, 0.99);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  z-index: 10000;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  padding-top: 0;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s ease;
}
.mobile-nav-overlay.open {
  display: flex;
  opacity: 1;
  pointer-events: auto;
}

.mobile-nav-close {
  position: absolute;
  top: 20px;
  right: 20px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 50%;
  width: 44px; height: 44px;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  color: #fff;
  font-size: 1.2rem;
  transition: background 0.3s, transform 0.3s;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
.mobile-nav-close:active { background: rgba(192,57,43,0.3); transform: scale(0.92); }

.mobile-nav-logo {
  padding: 32px 28px 0;
  margin-bottom: 12px;
}
.mobile-nav-logo img { height: 38px; }

.mobile-nav-divider {
  width: calc(100% - 56px);
  margin: 0 28px 24px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(201,169,110,0.4), transparent);
}

.mobile-nav-links {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 0 20px;
  overflow-y: auto;
}

.mobile-nav-link {
  color: rgba(255,255,255,0.85); text-decoration: none; font-weight: 600; font-size: 1.25rem;
  cursor: pointer; padding: 18px 20px; border-radius: 16px;
  letter-spacing: 0.06em; text-transform: uppercase; transition: var(--transition);
  border: 1px solid rgba(255,255,255,0.04);
  background: rgba(255,255,255,0.03);
  display: flex; align-items: center; justify-content: space-between;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  min-height: 60px;
}
.mobile-nav-link-arrow {
  font-size: 1rem; color: var(--gold); opacity: 0.5; transition: transform 0.3s, opacity 0.3s;
}
.mobile-nav-link:active {
  background: rgba(192,57,43,0.15);
  border-color: rgba(192,57,43,0.3);
  color: #fff;
}
.mobile-nav-link:active .mobile-nav-link-arrow { transform: translateX(4px); opacity: 1; }

.mobile-nav-bottom {
  padding: 24px 20px;
  padding-bottom: max(24px, env(safe-area-inset-bottom));
  border-top: 1px solid rgba(255,255,255,0.08);
  display: flex;
  justify-content: center;
}

body.nav-open { overflow: hidden; }

.back-btn-container {
  width: 100%;
  display: flex;
  justify-content: flex-start;
  position: absolute;
  top: 120px;
  left: 5vw;
  z-index: 100;
}
.back-btn-container-static {
  width: 100%;
  display: flex;
  justify-content: flex-start;
  margin-top: 1rem;
  margin-bottom: 2rem;
}
.back-btn-modern {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 20px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #fff;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 50px;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 8px 32px rgba(0,0,0,0.4);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
  font-family: var(--font-body);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.back-btn-modern i {
  font-size: 1.1rem;
  color: var(--gold-bright);
  transition: transform 0.3s ease;
}
.back-btn-modern:active, .back-btn-modern:hover {
  background: rgba(255,255,255,0.18);
  border-color: rgba(255,255,255,0.5);
  transform: translateY(-2px) scale(0.98);
  box-shadow: 0 4px 20px rgba(0,0,0,0.5);
}
.back-btn-modern:hover i {
  transform: translateX(-4px);
}

@media (max-width: 768px) {
  .back-btn-container {
    position: relative;
    top: auto;
    left: auto;
    margin-bottom: 2rem;
    margin-top: 1rem;
  }
}
@media (max-width: 640px) {
  .back-btn-modern {
    padding: 8px 18px;
    font-size: 0.78rem;
  }
  .back-btn-container {
    margin-bottom: 1.5rem;
    margin-top: 1rem;
  }
}

#home {
  height: 100svh;
  min-height: 600px;
  width: 100%; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden;
}

.hero-video-bg {
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: cover; z-index: -2;
  filter: brightness(0.45) saturate(1.3);
  pointer-events: none;
}

.hero-overlay {
  position: absolute; inset: 0; z-index: -1;
  background:
    radial-gradient(ellipse 120% 80% at 50% 60%, rgba(0,0,0,0.1) 0%, rgba(6,6,6,0.97) 85%),
    linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 40%);
}

.book-table-float-btn {
  position: fixed;
  right: 20px;
  bottom: 32px;
  z-index: 900;
  width: 76px;
  height: 76px;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: radial-gradient(circle at 40% 35%, rgba(232,67,53,0.32) 0%, rgba(192,57,43,0.10) 70%);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1.5px solid rgba(232, 67, 53, 0.65);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  animation: clocheSlideIn 1.2s 0.8s cubic-bezier(0.16,1,0.3,1) both, btnGlowPulse 2.8s ease-in-out infinite 2s;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  box-shadow:
    0 0 0 1px rgba(192,57,43,0.2),
    0 0 20px rgba(192,57,43,0.45),
    0 0 50px rgba(192,57,43,0.20),
    0 8px 32px rgba(0,0,0,0.6);
}

@media (max-width: 768px) {
  .offering-image-grid { grid-template-rows: auto 140px; }
  .oig-main { height: 220px; }
}
@media (max-width: 640px) {
  .offering-image-grid { gap: 12px; grid-template-rows: auto 130px; }
  .oig-main { height: 200px; border-radius: 16px; }
  .oig-video-tile { border-radius: 16px; }
}
@media (max-width: 480px) {
  .offering-image-grid { gap: 10px; grid-template-rows: auto 115px; }
  .oig-main { height: 185px; border-radius: 14px; }
}

@keyframes btnGlowPulse {
  0%, 100% {
    box-shadow:
      0 0 0 1px rgba(192,57,43,0.2),
      0 0 20px rgba(192,57,43,0.45),
      0 0 50px rgba(192,57,43,0.20),
      0 8px 32px rgba(0,0,0,0.6);
  }
  50% {
    box-shadow:
      0 0 0 1px rgba(232,67,53,0.4),
      0 0 32px rgba(232,67,53,0.70),
      0 0 80px rgba(192,57,43,0.35),
      0 8px 32px rgba(0,0,0,0.7);
  }
}

.book-table-float-btn:hover, .book-table-float-btn:active {
  background: radial-gradient(circle at 40% 35%, rgba(232,67,53,0.45) 0%, rgba(192,57,43,0.20) 70%);
  transform: scale(1.1);
  box-shadow:
    0 0 0 1px rgba(232,67,53,0.5),
    0 0 40px rgba(232,67,53,0.75),
    0 0 90px rgba(192,57,43,0.40),
    0 12px 40px rgba(0,0,0,0.7);
}

.book-table-float-btn .bt-float-icon {
  font-size: 1.4rem;
  color: #ff4a3a;
  filter: drop-shadow(0 0 8px rgba(255,74,58,0.95)) drop-shadow(0 0 16px rgba(232,67,53,0.6));
  position: relative; z-index: 2;
}

.rotating-text-wrapper {
  position: absolute; inset: -13px;
  animation: rotateText 14s linear infinite;
  pointer-events: none;
}
.rotating-text-svg { width: 100%; height: 100%; overflow: visible; }
.rotating-text {
  font-family: var(--font-body);
  font-size: 10px;
  font-weight: 700;
  fill: var(--gold-bright);
  letter-spacing: 0.18em;
}

@keyframes rotateText {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes clocheSlideIn {
  0%   { opacity: 0; transform: translateY(50px); }
  100% { opacity: 1; transform: translateY(0); }
}

.btn {
  padding: 10px 22px; font-weight: 600; font-size: 0.78rem; letter-spacing: 0.09em;
  text-transform: uppercase; text-decoration: none; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  border: none; transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); border-radius: 4px;
  font-family: var(--font-body); position: relative; overflow: hidden;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  min-height: 48px;
}
.btn::before {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%);
  opacity: 0; transition: opacity 0.4s;
}
.btn:hover::before { opacity: 1; }
.btn-primary {
  background: linear-gradient(135deg, #d64132 0%, #8b1a12 100%);
  color: white;
  box-shadow: 0 4px 24px rgba(192,57,43,0.4), inset 0 1px 0 rgba(255,255,255,0.12);
}
.btn-primary:hover, .btn-primary:active {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 16px 48px rgba(192,57,43,0.55), inset 0 1px 0 rgba(255,255,255,0.12);
}
.btn-outline {
  background: rgba(255,255,255,0.04); color: white;
  border: 1px solid rgba(255,255,255,0.15); backdrop-filter: blur(10px);
}
.btn-outline:hover, .btn-outline:active {
  background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.4);
  transform: translateY(-2px);
}

section { padding: 7rem 5vw; position: relative; z-index: 1; }

.logo-divider {
  width: 100%; display: flex; justify-content: center; align-items: center;
  gap: 20px; padding: 2.5rem 0; position: relative; z-index: 1;
}
.logo-divider-line {
  flex: 1; max-width: 200px; height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  animation: lineGlow 3s ease-in-out infinite alternate;
}
@keyframes lineGlow { 0% { opacity: 0.4; } 100% { opacity: 1; } }

.stats-strip {
  background: #080808;
  border-top: 1px solid rgba(255,255,255,0.05);
  border-bottom: 1px solid rgba(255,255,255,0.05);
  padding: 12px 0;
  position: relative; z-index: 1; overflow: hidden; width: 100%;
}
.stats-marquee {
  display: flex; overflow: hidden; width: 100%;
  mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
}
.stats-marquee-track {
  display: flex; flex-shrink: 0; min-width: 100%;
  align-items: center; justify-content: flex-start;
  animation: scrollMarquee 30s linear infinite;
}
.stats-marquee:hover .stats-marquee-track { animation-play-state: paused; }
@keyframes scrollMarquee { 0% { transform: translateX(0); } 100% { transform: translateX(-100%); } }

.stat-item { display: flex; flex-direction: row; align-items: center; gap: 10px; }
.stat-number {
  font-size: 1rem; font-weight: 700; line-height: 1; font-family: var(--font-body);
  background: linear-gradient(180deg, #ffffff 0%, #e8c98a 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  margin: 0; display: flex; align-items: center; gap: 6px; letter-spacing: 0.02em;
}
.stat-number i { font-size: 0.8em; color: #e8c98a; -webkit-text-fill-color: initial; }
.stat-label { color: #c9a96e; font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 500; font-family: var(--font-body); margin: 0; white-space: nowrap; }
.stat-separator { color: rgba(201,169,110,0.3); margin: 0 2rem; font-size: 0.8rem; }

/* ── GALLERY ACCORDION — SMOOTH ANIMATIONS ───────────────────────────────── */
.gallery-accordion {
  display: flex;
  gap: 12px;
  max-width: 1300px;
  margin: 0 auto;
  height: 480px;
  width: 100%;
}

.gallery-accordion-item {
  position: relative;
  flex: 1;
  border-radius: 20px;
  background: var(--bg-card);
  border: 1px solid rgba(255,255,255,0.05);
  overflow: hidden;
  cursor: pointer;
  transition:
    flex 0.72s cubic-bezier(0.37, 0, 0.63, 1),
    border-color 0.5s ease,
    box-shadow 0.5s ease;
  will-change: flex;
}

.gallery-accordion-item.active {
  flex: 8;
  border-color: rgba(192, 57, 43, 0.5);
  box-shadow: 0 10px 40px rgba(0,0,0,0.5);
}

.gallery-accordion-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(80%) brightness(0.3);
  transition:
    filter 0.72s cubic-bezier(0.37, 0, 0.63, 1),
    transform 0.72s cubic-bezier(0.37, 0, 0.63, 1);
  transform: scale(1);
  will-change: filter, transform;
}

.gallery-accordion-item.active .gallery-accordion-bg {
  filter: grayscale(0%) brightness(0.8);
  transform: scale(1.03);
}

.gallery-accordion-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 40%, transparent 100%);
  opacity: 0;
  transition: opacity 0.55s ease;
}
.gallery-accordion-item.active .gallery-accordion-overlay { opacity: 1; }

.gallery-collapsed-content {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 0;
  z-index: 2;
  opacity: 1;
  transition: opacity 0.3s ease;
}
.gallery-accordion-item.active .gallery-collapsed-content {
  opacity: 0;
  pointer-events: none;
}

.gallery-num {
  font-size: 1.3rem;
  font-family: var(--font-body);
  font-weight: 700;
  color: rgba(255,255,255,0.3);
  margin-bottom: auto;
}
.gallery-vertical-text {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: rgba(255,255,255,0.6);
  white-space: nowrap;
}

.gallery-expanded-content {
  position: absolute;
  inset: 0;
  padding: 30px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  z-index: 3;
  opacity: 0;
  transform: translateY(16px);
  transition:
    opacity 0.45s ease 0.18s,
    transform 0.45s cubic-bezier(0.37, 0, 0.63, 1) 0.18s;
  pointer-events: none;
}
.gallery-accordion-item.active .gallery-expanded-content {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.gallery-expanded-title {
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  color: white;
  font-family: var(--font-display);
  font-style: italic;
  margin-bottom: 0;
  text-shadow: 0 2px 10px rgba(0,0,0,0.8);
}

.gallery-accordion-bg[src=""],
.gallery-accordion-bg:not([src]) { display: none; }
/* ─────────────────────────────────────────────────────────────────────────── */

footer { background: linear-gradient(180deg, #060606 0%, #000 100%); padding: 5rem 5vw 2rem; position: relative; z-index: 1; overflow: hidden; }
.footer-glow { position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 60%; height: 200px; background: radial-gradient(ellipse at top, rgba(201,169,110,0.08) 0%, transparent 70%); pointer-events: none; }
.footer-grid { display: grid; grid-template-columns: 1.5fr 1.2fr 1.2fr; gap: 4rem; max-width: 1200px; margin: 0 auto 4rem; align-items: flex-start; text-align: left; }
.footer-col p { color: var(--text-muted); font-size: 0.92rem; line-height: 1.8; margin-bottom: 0.8rem; }

.footer-col h4 {
  color: white;
  margin-bottom: 1.5rem;
  font-size: 1.05rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-family: var(--font-body);
  font-weight: 800;
  display: flex;
  align-items: center;
  gap: 0;
  background: linear-gradient(135deg, #ffffff 0%, var(--gold-bright) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  padding-bottom: 0.75rem;
}
.footer-col h4::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 36px;
  height: 2px;
  background: linear-gradient(90deg, var(--gold), transparent);
  border-radius: 2px;
}

.social-links-pill { display: inline-flex; align-items: center; gap: 14px; margin-top: 0.5rem; text-decoration: none; transition: var(--transition); cursor: pointer; }
.social-links-pill:hover .social-icon-wrapper { border-color: var(--primary); background: rgba(192, 57, 43, 0.1); transform: scale(1.05); }
.social-icon-wrapper { width: 40px; height: 40px; border-radius: 50%; background: transparent; border: 1px solid rgba(255, 255, 255, 0.15); color: white; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; transition: var(--transition); }
.ig-handle { color: rgba(255, 255, 255, 0.95); font-size: 1.05rem; font-family: var(--font-body); font-weight: 500; letter-spacing: 0.02em; transition: var(--transition); }
.social-links-pill:hover .ig-handle { color: var(--gold); }
.footer-card { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); border-radius: 14px; padding: 20px; transition: var(--transition); }
.footer-card:hover { border-color: rgba(201,169,110,0.2); background: rgba(255,255,255,0.03); }
.footer-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.8rem; color: var(--text-muted); font-size: 0.88rem; border-bottom: 1px dashed rgba(255,255,255,0.1); padding-bottom: 10px; gap: 8px; }
.footer-row:last-child { margin-bottom: 0; border-bottom: none; padding-bottom: 0; }
.footer-row span:last-child { color: var(--gold-bright); font-weight: 600; direction: ltr; white-space: nowrap; }

.footer-contact-item { display: flex; align-items: center; gap: 14px; margin-bottom: 1.2rem; color: var(--text-muted); font-size: 0.9rem; transition: var(--transition); text-decoration: none; cursor: pointer; }
.footer-contact-item:hover { color: white; transform: translateX(4px); }
.footer-contact-icon { width: 34px; height: 34px; border-radius: 10px; background: rgba(201,169,110,0.1); color: var(--gold); display: flex; align-items: center; justify-content: center; font-size: 0.95rem; flex-shrink: 0; transition: var(--transition); }
.footer-contact-item:hover .footer-contact-icon { background: var(--gold); color: black; box-shadow: 0 4px 15px rgba(201,169,110,0.4); }
.footer-contact-item.whatsapp:hover .footer-contact-icon { background: #25D366; color: white; box-shadow: 0 4px 15px rgba(37,211,102,0.4); }
.footer-contact-text { display: flex; flex-direction: column; justify-content: center; overflow: hidden; }
.footer-contact-value { direction: ltr; font-weight: 500; color: rgba(255,255,255,0.8); font-size: 0.95rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.footer-bottom { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 2rem; color: rgba(255,255,255,0.4); font-size: 0.78rem; letter-spacing: 0.04em; font-family: var(--font-body); }

.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
  max-width: 1300px;
  margin: 0 auto;
  width: 100%;
  padding: 0 5vw 6rem;
}

.category-card {
  position: relative;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 18px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.55s cubic-bezier(0.16,1,0.3,1), box-shadow 0.55s cubic-bezier(0.16,1,0.3,1), border-color 0.4s;
  aspect-ratio: 1 / 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1.5rem 1rem;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.category-card::before {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(192,57,43,0) 0%, rgba(192,57,43,0.06) 100%);
  opacity: 0; transition: opacity 0.5s;
}
.category-card:hover::before, .category-card:active::before { opacity: 1; }

.category-card:hover, .category-card:active {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(192,57,43,0.25);
  border-color: rgba(192,57,43,0.3);
}

.category-card-icon {
  width: 52px; height: 52px;
  border-radius: 50%;
  background: rgba(192,57,43,0.12);
  border: 1px solid rgba(192,57,43,0.25);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 0.9rem;
  font-size: 1.3rem;
  color: var(--primary-bright);
  transition: all 0.5s cubic-bezier(0.16,1,0.3,1);
  position: relative; z-index: 1;
}
.category-card-icon i {
  color: var(--primary-bright);
}
.category-card:hover .category-card-icon, .category-card:active .category-card-icon {
  background: rgba(192,57,43,0.25);
  border-color: rgba(192,57,43,0.6);
  transform: scale(1.12);
  box-shadow: 0 0 24px rgba(192,57,43,0.3);
}

.category-card-name {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  color: #fff;
  line-height: 1.2;
  margin-bottom: 0.35rem;
  position: relative; z-index: 1;
}

.category-card-count {
  font-family: var(--font-body);
  font-size: 0.68rem;
  font-weight: 500;
  color: var(--gold);
  letter-spacing: 0.15em;
  text-transform: uppercase;
  position: relative; z-index: 1;
}

.category-card-arrow {
  position: absolute;
  bottom: 14px; right: 14px;
  width: 26px; height: 26px;
  border-radius: 50%;
  background: rgba(192,57,43,0.15);
  border: 1px solid rgba(192,57,43,0.2);
  display: flex; align-items: center; justify-content: center;
  font-size: 0.7rem;
  color: var(--primary-bright);
  opacity: 0;
  transform: translateX(-6px);
  transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
}
.category-card:hover .category-card-arrow {
  opacity: 1;
  transform: translateX(0);
}

@keyframes cardEnter {
  0%   { opacity: 0; transform: translateY(40px) scale(0.92); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
.category-card.animate-in { animation: cardEnter 0.6s cubic-bezier(0.16,1,0.3,1) both; }

@keyframes pageSlideIn {
  0%   { opacity: 0; transform: translateX(40px); }
  100% { opacity: 1; transform: translateX(0); }
}
@keyframes pageSlideOut {
  0%   { opacity: 1; transform: translateX(0); }
  100% { opacity: 0; transform: translateX(-40px); }
}
.detail-page { animation: pageSlideIn 0.5s cubic-bezier(0.16,1,0.3,1) both; min-height: 100vh; }
.detail-page.exit { animation: pageSlideOut 0.32s cubic-bezier(0.16,1,0.3,1) both; }

.menu-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px; max-width: 1300px; margin: 0 auto; width: 100%;
}

.menu-card {
  background: var(--bg-card); border: 1px solid var(--border);
  border-radius: 20px; position: relative; overflow: hidden;
  display: flex; flex-direction: column;
  transition: transform 0.6s cubic-bezier(0.16,1,0.3,1), box-shadow 0.6s cubic-bezier(0.16,1,0.3,1), border-color 0.5s;
}
.menu-card::before {
  content: ''; position: absolute; inset: 0; z-index: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 55%);
  pointer-events: none;
}
.menu-card:hover {
  transform: translateY(-10px) scale(1.01);
  box-shadow: 0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(192,57,43,0.2);
  border-color: rgba(192,57,43,0.25);
}

.menu-card-img-wrap { position: relative; overflow: hidden; height: auto; width: 100%; }
.menu-card-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 1s cubic-bezier(0.16,1,0.3,1), filter 0.6s; }
.menu-card:hover .menu-card-img { transform: scale(1.1); filter: brightness(1.1) saturate(1.2); }
.menu-card-img-overlay { position: absolute; inset: 0; background: linear-gradient(to top, var(--bg-card) 0%, rgba(0,0,0,0.2) 50%, transparent 100%); }

.menu-card-content { padding: 1.3rem 1.4rem 1.4rem; display: flex; flex-direction: column; flex-grow: 1; position: relative; z-index: 2; text-align: left; }
.card-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px; gap: 10px; }
.item-tag { font-size: 0.65rem; font-weight: 700; color: var(--gold-bright); background: var(--gold-subtle); border: 1px solid rgba(201,169,110,0.2); border-radius: 20px; padding: 3px 10px; text-transform: uppercase; letter-spacing: 0.09em; white-space: nowrap; flex-shrink: 0; font-family: var(--font-body); }
.item-name { font-size: 1.2rem; color: white; line-height: 1.2; font-weight: 600; font-family: var(--font-display); }
.item-name-alt { color: rgba(192,57,43,0.75); font-size: 0.85rem; font-weight: 600; margin: 5px 0 12px; display: block; }
.item-desc { color: var(--text-muted); font-size: 0.85rem; margin-bottom: 18px; line-height: 1.65; flex-grow: 1; }

.menu-card-footer {
  display: flex; justify-content: space-between; align-items: center;
  border-top: 1px solid var(--border); padding-top: 14px; margin-top: auto;
}

/* ── PRICE: solid gold, bold, readable ── */
.item-price {
  font-size: 1.05rem;
  font-weight: 700;
  font-family: var(--font-price);
  direction: ltr;
  letter-spacing: 0.03em;
  color: #c9a96e;
}

.card-footer-logo {
  height: 24px; width: auto; object-fit: contain;
  opacity: 0.6; filter: brightness(0) invert(1);
  transition: opacity 0.4s, transform 0.4s;
}
.menu-card:hover .card-footer-logo { opacity: 1; filter: none; transform: scale(1.05); }

.category-detail-hero {
  position: relative; padding: 7rem 5vw 3rem; overflow: hidden; text-align: center;
}
.category-detail-hero::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(192,57,43,0.1) 0%, transparent 70%);
  pointer-events: none;
}

.category-detail-icon-large {
  width: 72px; height: 72px; border-radius: 50%;
  background: rgba(192,57,43,0.15); border: 1px solid rgba(192,57,43,0.3);
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 1.2rem; font-size: 1.8rem; color: var(--primary-bright);
  box-shadow: 0 0 40px rgba(192,57,43,0.2);
  animation: iconPop 0.6s 0.15s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.category-detail-icon-large i {
  color: var(--primary-bright);
}
@keyframes iconPop {
  0%   { opacity: 0; transform: scale(0.5); }
  100% { opacity: 1; transform: scale(1); }
}
@keyframes itemCardEnter {
  0%   { opacity: 0; transform: translateY(40px) scale(0.94); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
.menu-card.animate-in { animation: itemCardEnter 0.5s cubic-bezier(0.16,1,0.3,1) both; }

.booking-page-container {
  max-width: 800px; margin: 0 auto;
  padding: 2rem 5vw 6rem; position: relative; z-index: 1;
}
.booking-form-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 22px;
  padding: 2.5rem 2rem;
  box-shadow: 0 30px 60px rgba(0,0,0,0.6);
}
.bt-row { display: flex; gap: 16px; margin-bottom: 16px; }
.bt-field { flex: 1; display: flex; flex-direction: column; text-align: left; }
.bt-label { font-size: 0.82rem; color: rgba(255,255,255,0.7); margin-bottom: 8px; font-weight: 500; font-family: var(--font-body); }
.bt-input {
  background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px;
  padding: 13px 14px; color: white; font-family: var(--font-body); font-size: 0.95rem;
  transition: all 0.3s; width: 100%;
  min-height: 52px;
}
.bt-input:focus { outline: none; border-color: var(--primary); background: rgba(192,57,43,0.05); }
.bt-input option { background-color: var(--bg-card); color: white; }
.bt-textarea { resize: vertical; min-height: 100px; }

@media (max-width: 900px) {
  .nav-links-container { display: none !important; }
  .hamburger { display: flex !important; }
  nav { padding: 0.7rem 1.2rem; border-radius: 50px; }
  .nav-wrapper { padding: 1rem 4vw; }
  .nav-wrapper.scrolled { padding: 0.7rem 4vw; }

  .gallery-accordion { flex-direction: column; height: auto; gap: 10px; }
  .gallery-accordion-item { min-height: 80px; border-radius: 16px; }
  .gallery-accordion-item.active { min-height: 280px; }
  .gallery-collapsed-content { flex-direction: row; padding: 0 24px; justify-content: space-between; }
  .gallery-vertical-text { writing-mode: horizontal-tb; transform: none; }
  .gallery-num { margin-bottom: 0; font-size: 1.1rem; }
  .gallery-expanded-content { padding: 24px; }

  .footer-grid { grid-template-columns: 1fr; gap: 2.5rem; }
  .footer-bottom { flex-direction: column; gap: 0.75rem; text-align: center; }

  #menu-preview > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
  .offering-image-grid { order: 1; }
  .offering-content { order: 2; text-align: center !important; }
  .offering-content .section-subtitle { justify-content: center !important; }
  .offering-content h2 { text-align: center !important; }
  .offering-content > div { justify-content: center !important; }
  .offering-content > p { text-align: center; }

  .book-table-float-btn { width: 70px; height: 70px; right: 18px; bottom: 28px; }
}

@media (max-width: 768px) {
  .bt-row { flex-direction: column; gap: 12px; margin-bottom: 12px; }
  .booking-form-card { padding: 1.8rem 1.4rem; border-radius: 18px; }
  section { padding: 5rem 4vw; }

  .category-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
    padding: 0 4vw 4rem;
  }

  .menu-grid {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 0 4vw;
  }
  .menu-card-img-wrap { height: auto; }
  .category-detail-hero { padding: 7rem 4vw 2.5rem; }
  .section-header { margin-bottom: 2.5rem; }
  footer { padding: 4rem 4vw 1.5rem; }
  .footer-row { font-size: 0.82rem; }
  .footer-contact-value { font-size: 0.88rem; }
  .book-table-float-btn { width: 68px; height: 68px; right: 16px; bottom: 26px; }
  .book-table-float-btn .bt-float-icon { font-size: 1.25rem; }
  .back-btn-container {
    position: relative; top: auto; left: auto;
    margin-bottom: 2rem; margin-top: 1rem;
  }
}

@media (max-width: 640px) {
  .nav-wrapper { padding: 0.8rem 3vw; }
  nav { padding: 0.6rem 1rem; }
  .nav-logo { height: 30px; }
  .lang-toggle { padding: 7px 14px; font-size: 0.78rem; min-height: 38px; }
  #home { min-height: 100svh; }
  .stat-number { font-size: 0.9rem; }
  .stat-label { font-size: 0.64rem; letter-spacing: 0.08em; }
  .stat-separator { margin: 0 1.2rem; }
  .section-title { font-size: clamp(2rem, 9vw, 3rem); }
  .section-subtitle { font-size: 0.65rem; letter-spacing: 0.2em; gap: 10px; }
  .section-subtitle::before, .section-subtitle::after { width: 24px; }
  .section-header { margin-bottom: 2rem; }
  section { padding: 4rem 4vw; }
  .category-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; padding: 0 4vw 3rem; }
  .category-card { border-radius: 16px; padding: 1.4rem 1rem; }
  .category-card-icon { width: 48px; height: 48px; font-size: 1.2rem; margin-bottom: 0.75rem; }
  .category-card-name { font-size: 1rem; }
  .category-card-count { font-size: 0.64rem; }
  .category-card-arrow { display: none; }
  .menu-grid { gap: 16px; padding: 0 4vw; }
  .menu-card-img-wrap { height: auto; }
  .menu-card-content { padding: 1.2rem 1.3rem 1.3rem; }
  .item-name { font-size: 1.15rem; }
  .item-desc { font-size: 0.84rem; }
  .item-price { font-size: 0.95rem; }
  .menu-card:hover { transform: none; box-shadow: none; border-color: var(--border); }
  .menu-card:active { transform: scale(0.975); border-color: rgba(192,57,43,0.35); background: rgba(192,57,43,0.03); }
  .category-detail-hero { padding: 6rem 4vw 2rem; }
  .category-detail-icon-large { width: 64px; height: 64px; font-size: 1.6rem; margin-bottom: 1rem; }
  .gallery-accordion-item.active { min-height: 240px; }
  .gallery-expanded-title { font-size: 1.4rem; }
  footer { padding: 3.5rem 4vw 2rem; }
  .footer-grid { gap: 2rem; }
  .footer-col h4 { font-size: 0.9rem; margin-bottom: 1.2rem; }
  .footer-bottom { font-size: 0.72rem; gap: 0.5rem; }
  .booking-page-container { padding: 1.5rem 4vw 5rem; }
  .booking-form-card { padding: 1.5rem 1.2rem; border-radius: 16px; }
  .bt-input { padding: 12px 12px; font-size: 0.9rem; min-height: 50px; }
  .bt-label { font-size: 0.78rem; }
  .logo-divider { padding: 2rem 0; }
  .logo-divider-line { max-width: 100px; }
  .book-table-float-btn { width: 66px; height: 66px; right: 14px; bottom: 28px; }
  .rotating-text-wrapper { inset: -11px; }
  .rotating-text { font-size: 9.5px; }
  .book-table-float-btn .bt-float-icon { font-size: 1.2rem; }
  .back-btn-modern { padding: 8px 16px; font-size: 0.78rem; }
  .back-btn-container { margin-bottom: 1rem; margin-top: 1rem; }
}

@media (max-width: 480px) {
  .nav-logo { height: 28px; }
  .lang-toggle { padding: 6px 12px; font-size: 0.74rem; }
  nav { padding: 0.55rem 0.9rem; }
  .category-grid { gap: 10px; padding: 0 3vw 2.5rem; }
  .category-card { padding: 1.2rem 0.8rem; border-radius: 14px; }
  .category-card-icon { width: 44px; height: 44px; font-size: 1.1rem; margin-bottom: 0.65rem; }
  .category-card-name { font-size: 0.92rem; }
  .category-card-count { font-size: 0.6rem; }
  .menu-grid { gap: 14px; padding: 0 3vw; }
  .menu-card-img-wrap { height: auto; }
  section { padding: 3.5rem 3vw; }
  .category-detail-hero { padding: 5.5rem 3vw 1.8rem; }
  .section-title { font-size: clamp(1.8rem, 10vw, 2.5rem); }
  .gallery-accordion-item.active { min-height: 220px; }
  .booking-form-card { padding: 1.2rem 1rem; }
  .book-table-float-btn { width: 60px; height: 60px; right: 12px; bottom: 24px; }
  .rotating-text-wrapper { inset: -10px; }
  .rotating-text { font-size: 9px; }
  .book-table-float-btn .bt-float-icon { font-size: 1.1rem; }
}

@media (max-width: 360px) {
  .category-grid { grid-template-columns: repeat(2, 1fr); gap: 8px; padding: 0 3vw 2rem; }
  .category-card { padding: 1rem 0.7rem; border-radius: 12px; }
  .category-card-name { font-size: 0.85rem; }
  .category-card-icon { width: 40px; height: 40px; font-size: 1rem; }
  .section-title { font-size: clamp(1.6rem, 11vw, 2.2rem); }
  .menu-card-img-wrap { height: auto; }
  .lang-toggle { padding: 5px 10px; font-size: 0.7rem; }
  .book-table-float-btn { width: 56px; height: 56px; right: 10px; bottom: 20px; }
  .rotating-text { font-size: 8.5px; }
  .book-table-float-btn .bt-float-icon { font-size: 1.1rem; }
}

@media (hover: none) and (pointer: coarse) {
  .menu-card:hover { transform: none; box-shadow: none; border-color: var(--border); }
  .menu-card:active { transform: scale(0.975); border-color: rgba(192,57,43,0.35); }
  .menu-card:hover .menu-card-img { transform: none; filter: none; }
  .btn:hover { transform: none; }
  .btn:active { transform: scale(0.97); opacity: 0.9; }
  .category-card:hover { transform: none; box-shadow: none; border-color: var(--border); }
  .category-card:active {
    transform: scale(0.95);
    border-color: rgba(192,57,43,0.4);
    box-shadow: 0 10px 30px rgba(0,0,0,0.4);
    background: rgba(192,57,43,0.06);
  }
  .category-card:active .category-card-icon {
    background: rgba(192,57,43,0.25);
    border-color: rgba(192,57,43,0.5);
  }
  .footer-contact-item:hover { transform: none; color: var(--text-muted); }
  .nav-logo:hover { transform: none; }
  .nav-link { min-height: 48px; display: flex; align-items: center; justify-content: center; }
  .hamburger { min-width: 44px; min-height: 44px; }
  .lang-toggle { min-height: 40px; }
  .book-table-float-btn:active {
    transform: scale(0.93) !important;
    box-shadow:
      0 0 0 1px rgba(232,67,53,0.5),
      0 0 40px rgba(232,67,53,0.8),
      0 0 80px rgba(192,57,43,0.4),
      0 8px 32px rgba(0,0,0,0.7) !important;
  }
}

@media (max-height: 500px) and (orientation: landscape) {
  #home { min-height: 100svh; }
  .book-table-float-btn { bottom: 14px; }
}

@supports (padding: env(safe-area-inset-bottom)) {
  .book-table-float-btn {
    bottom: calc(28px + env(safe-area-inset-bottom));
    right: max(14px, env(safe-area-inset-right) + 8px);
  }
  footer {
    padding-bottom: calc(2rem + env(safe-area-inset-bottom));
  }
}
`;function $f({onClick:e,lang:t}){const i=t==="en"?" ★ BOOK TABLE ★ BOOK TABLE ★":" ★ احجز طاولة ★ احجز طاولة ★";return u.jsxs("div",{className:"book-table-float-btn",onClick:e,role:"button","aria-label":"Book a Table",children:[u.jsx("div",{className:"rotating-text-wrapper",children:u.jsxs("svg",{viewBox:"0 0 100 100",className:"rotating-text-svg",children:[u.jsx("path",{id:"circlePathBT",d:"M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0",fill:"none"}),u.jsx("text",{className:"rotating-text",children:u.jsx("textPath",{href:"#circlePathBT",startOffset:"0%",children:i})})]})}),u.jsx("div",{className:"bt-float-icon",children:u.jsx("i",{className:"fas fa-concierge-bell"})})]})}function Uf({currentView:e,setCurrentView:t,lang:n,setLang:r}){const[i,o]=D.useState(!1),[l,a]=D.useState(!1),[s]=D.useState("home"),c=Le[n].nav;D.useEffect(()=>(l?document.body.classList.add("nav-open"):document.body.classList.remove("nav-open"),()=>document.body.classList.remove("nav-open")),[l]),D.useEffect(()=>{const g=()=>{o(window.scrollY>60||e!=="home")};return g(),window.addEventListener("scroll",g),()=>window.removeEventListener("scroll",g)},[e]);const m=(g,v)=>{a(!1),v?(t("home"),setTimeout(()=>{var k;return(k=document.getElementById(v))==null?void 0:k.scrollIntoView({behavior:"smooth"})},50)):t(g)},h=g=>{g.stopPropagation(),a(v=>!v)};return u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:`mobile-nav-overlay ${l?"open":""}`,children:[u.jsx("button",{className:"mobile-nav-close",onClick:()=>a(!1),"aria-label":"Close menu",children:u.jsx("i",{className:"fas fa-times"})}),u.jsx("div",{className:"mobile-nav-logo",children:u.jsx("img",{src:Yn,alt:"Kaka Grill"})}),u.jsx("div",{className:"mobile-nav-divider"}),u.jsxs("div",{className:"mobile-nav-links",children:[u.jsxs("div",{className:`mobile-nav-link ${e==="home"&&s==="home"?"active":""}`,onClick:()=>m("home"),children:[c.home,u.jsx("span",{className:"mobile-nav-link-arrow",children:"→"})]}),u.jsxs("div",{className:`mobile-nav-link ${e==="menu"?"active":""}`,onClick:()=>m("menu"),children:[c.menu,u.jsx("span",{className:"mobile-nav-link-arrow",children:"→"})]}),u.jsxs("div",{className:`mobile-nav-link ${s==="gallery"?"active":""}`,onClick:()=>m("home","gallery"),children:[c.gallery,u.jsx("span",{className:"mobile-nav-link-arrow",children:"→"})]})]}),u.jsx("div",{className:"mobile-nav-bottom",children:u.jsx("button",{className:"lang-toggle",onClick:()=>{r(n==="en"?"ar":"en"),a(!1)},children:n==="en"?"عربي":"English"})})]}),u.jsx("div",{className:`nav-wrapper ${i||e!=="home"?"scrolled":""}`,children:u.jsxs("nav",{children:[u.jsx("img",{src:Yn,alt:"Kaka Grill",className:"nav-logo",onClick:()=>m("home")}),u.jsx("div",{className:"nav-links-container",children:u.jsxs("ul",{className:"nav-links",children:[u.jsx("li",{children:u.jsx("a",{className:`nav-link ${e==="home"&&s==="home"?"active":""}`,onClick:()=>m("home"),children:c.home})}),u.jsx("li",{children:u.jsx("a",{className:`nav-link ${e==="menu"?"active":""}`,onClick:()=>m("menu"),children:c.menu})}),u.jsx("li",{children:u.jsx("a",{className:`nav-link ${s==="gallery"?"active":""}`,onClick:()=>m("home","gallery"),children:c.gallery})})]})}),u.jsxs("div",{className:"nav-right",children:[u.jsx("button",{className:"lang-toggle",onClick:()=>r(n==="en"?"ar":"en"),children:n==="en"?"عربي":"English"}),u.jsx("button",{className:"hamburger",onClick:h,"aria-label":l?"Close menu":"Open menu",children:u.jsx("i",{className:`fas ${l?"fa-times":"fa-bars"}`})})]})]})})]})}function Wf(){return u.jsxs("header",{id:"home",children:[u.jsx("video",{className:"hero-video-bg",src:Af,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"metadata",onCanPlay:e=>{e.target.play().catch(()=>{})}}),u.jsx("div",{className:"hero-overlay"})]})}function Hf({lang:e}){const n=Le[e].stats.map((r,i)=>u.jsxs(ns.Fragment,{children:[u.jsxs("div",{className:"stat-item",children:[u.jsxs("div",{className:"stat-number",children:[r.num,r.hasStar&&u.jsx("i",{className:"fas fa-star",style:{color:"#c9a96e"}})]}),u.jsx("div",{className:"stat-label",children:r.label})]}),u.jsx("div",{className:"stat-separator",children:"✦"})]},i));return u.jsx("div",{className:"stats-strip reveal",children:u.jsxs("div",{className:"stats-marquee",children:[u.jsx("div",{className:"stats-marquee-track",children:n}),u.jsx("div",{className:"stats-marquee-track","aria-hidden":"true",children:n})]})})}function Vf({onNavigateToMenu:e,lang:t}){const n=Le[t].preview,r=t==="en";return u.jsx("section",{id:"menu-preview",style:{padding:"7rem 5vw",position:"relative",zIndex:2,background:"transparent"},children:u.jsxs("div",{style:{maxWidth:"1200px",margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:"4rem",alignItems:"center"},children:[u.jsxs("div",{className:"offering-image-grid reveal-left",children:[u.jsx("video",{className:"oig-main",src:If,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"metadata",onCanPlay:i=>{i.target.play().catch(()=>{})},style:{objectFit:"cover",display:"block"}}),u.jsx("video",{className:"oig-video-tile",src:Ff,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"metadata",onCanPlay:i=>{i.target.play().catch(()=>{})}}),u.jsx("video",{className:"oig-video-tile",src:Df,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"metadata",onCanPlay:i=>{i.target.play().catch(()=>{})}})]}),u.jsxs("div",{className:"offering-content reveal-right",style:{textAlign:r?"left":"right"},children:[u.jsx("span",{className:"section-subtitle",style:{justifyContent:r?"flex-start":"flex-end",marginBottom:"1rem"},children:r?"Our Selection":"تشكيلتنا"}),u.jsx("h2",{className:"section-title",style:{fontSize:"clamp(2rem, 6vw, 4rem)",marginBottom:"1.8rem",textAlign:r?"left":"right"},children:n.title}),u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.2rem",flexDirection:r?"row":"row-reverse"},children:[u.jsx("span",{style:{fontSize:"clamp(2.5rem, 8vw, 4rem)",fontWeight:"700",color:"var(--gold)",lineHeight:"1",fontFamily:"var(--font-display)"},children:"15+"}),u.jsx("span",{style:{fontSize:"1rem",color:"rgba(255,255,255,0.9)",fontWeight:"600",textTransform:"uppercase",letterSpacing:"0.05em",maxWidth:"200px",lineHeight:"1.3"},children:r?"Years of Flavour Excellence":"سنوات من التميز في النكهة"})]}),u.jsx("p",{style:{color:"var(--text-muted)",fontSize:"1rem",lineHeight:"1.8",marginBottom:"1.8rem"},children:n.desc}),u.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.8rem",marginBottom:"2rem",justifyContent:r?"flex-start":"flex-end"},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",color:"var(--gold)",fontSize:"0.88rem",fontWeight:"500"},children:[u.jsx("i",{className:"fas fa-star"})," 4.9/5 • ",r?"Loved by thousands":"محبوب من قبل الآلاف"]}),u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",border:"1px solid rgba(201,169,110,0.3)",borderRadius:"40px",padding:"5px 14px",color:"var(--gold-bright)",fontSize:"0.82rem",fontWeight:"600",background:"rgba(201,169,110,0.05)"},children:[u.jsx("i",{className:"fas fa-check-circle"})," ",r?"100% Quality Assured":"جودة مضمونة 100%"]})]}),u.jsxs("button",{onClick:e,className:"btn btn-primary",style:{padding:"14px 32px",fontSize:"0.88rem",borderRadius:"8px",width:"100%",maxWidth:"280px"},children:[u.jsx("i",{className:"fas fa-utensils"})," ",n.btn]})]})]})})}function Kf(){return u.jsxs("div",{className:"logo-divider",children:[u.jsx("div",{className:"logo-divider-line"}),u.jsx("img",{src:Yn,alt:"",style:{height:"28px",filter:"grayscale(1) brightness(2.5)",opacity:.7,transition:"0.4s"},onMouseEnter:e=>{e.target.style.opacity="1",e.target.style.filter="none"},onMouseLeave:e=>{e.target.style.opacity="0.7",e.target.style.filter="grayscale(1) brightness(2.5)"}}),u.jsx("div",{className:"logo-divider-line",style:{background:"linear-gradient(90deg, transparent, var(--gold), transparent)"}})]})}function Gf({onNavigateHome:e,lang:t}){const[n,r]=D.useState({name:"",phone:"",date:"",time:"",members:"2",table:"Indoor",message:""}),[i,o]=D.useState(!1);D.useEffect(()=>{window.scrollTo(0,0)},[]);const l=m=>r(h=>({...h,[m.target.name]:m.target.value})),a=()=>{if(!n.name||!n.phone||!n.date||!n.time){alert(t==="en"?"Please fill in all required fields.":"يرجى ملء جميع الحقول المطلوبة.");return}o(!0);const m=(()=>{const[v,k]=n.time.split(":"),w=parseInt(v,10),z=w>=12?"PM":"AM";return`${w%12||12}:${k} ${z}`})(),h=t==="en"?`*Table Booking Request — KAKA GRILL*

Name: ${n.name}
Phone: ${n.phone}
Date: ${n.date}
Time: ${m}
Members: ${n.members}
Table Preference: ${n.table}${n.message?`
Message: ${n.message}`:""}

_Sent via kakagrill.com_`:`*طلب حجز طاولة — كاكا جريل*

الاسم: ${n.name}
الهاتف: ${n.phone}
التاريخ: ${n.date}
الوقت: ${m}
عدد الأشخاص: ${n.members}
تفضيل الطاولة: ${n.table}${n.message?`
ملاحظة: ${n.message}`:""}

_أُرسل عبر kakagrill.com_`,g=encodeURIComponent(h);window.open(`https://wa.me/966557820123?text=${g}`,"_blank"),setTimeout(()=>{o(!1)},800)},s=t==="ar",c=(m,h)=>s?h:m;return u.jsxs("div",{className:"detail-page",style:{position:"relative",zIndex:1},children:[u.jsxs("div",{className:"category-detail-hero",style:{padding:"9rem 5vw 3rem"},children:[u.jsx("div",{className:"back-btn-container",children:u.jsxs("button",{className:"back-btn-modern",onClick:e,children:[u.jsx("i",{className:"fas fa-arrow-left"})," ",Le[t].fullMenu.back]})}),u.jsx("div",{className:"category-detail-icon-large",children:u.jsx("i",{className:"fas fa-calendar-check"})}),u.jsxs("div",{className:"section-header",style:{marginBottom:0},children:[u.jsx("span",{className:"section-subtitle",children:c("Reserve Your Experience","احجز تجربتك")}),u.jsx("h2",{className:"section-title",children:c("Book a Table","احجز طاولة")})]})]}),u.jsx("div",{className:"booking-page-container",children:u.jsxs("div",{className:"booking-form-card animate-in",children:[u.jsxs("div",{className:"bt-row",children:[u.jsxs("div",{className:"bt-field",children:[u.jsx("label",{className:"bt-label",children:c("Full Name *","الاسم الكامل *")}),u.jsx("input",{className:"bt-input",name:"name",value:n.name,onChange:l,placeholder:c("Your name","اسمك")})]}),u.jsxs("div",{className:"bt-field",children:[u.jsx("label",{className:"bt-label",children:c("Phone Number *","رقم الهاتف *")}),u.jsx("input",{className:"bt-input",name:"phone",value:n.phone,onChange:l,placeholder:"+966 5X XXX XXXX",dir:"ltr",type:"tel"})]})]}),u.jsxs("div",{className:"bt-row",children:[u.jsxs("div",{className:"bt-field",children:[u.jsx("label",{className:"bt-label",children:c("Date *","التاريخ *")}),u.jsx("input",{className:"bt-input",type:"date",name:"date",value:n.date,onChange:l,min:new Date().toISOString().split("T")[0]})]}),u.jsxs("div",{className:"bt-field",children:[u.jsx("label",{className:"bt-label",children:c("Time *","الوقت *")}),u.jsx("input",{className:"bt-input",type:"time",name:"time",value:n.time,onChange:l})]})]}),u.jsxs("div",{className:"bt-row",children:[u.jsxs("div",{className:"bt-field",children:[u.jsx("label",{className:"bt-label",children:c("Number of Members","عدد الأشخاص")}),u.jsx("select",{className:"bt-input",name:"members",value:n.members,onChange:l,children:["1","2","3","4","5","6","7","8","9","10+"].map(m=>u.jsxs("option",{value:m,children:[m," ",c("Person(s)","شخص")]},m))})]}),u.jsxs("div",{className:"bt-field",children:[u.jsx("label",{className:"bt-label",children:c("Table Preference","تفضيل الطاولة")}),u.jsxs("select",{className:"bt-input",name:"table",value:n.table,onChange:l,children:[u.jsx("option",{value:"Indoor",children:c("Indoor","داخلي")}),u.jsx("option",{value:"Outdoor",children:c("Outdoor","خارجي")}),u.jsx("option",{value:"Private Room",children:c("Private Room","غرفة خاصة")}),u.jsx("option",{value:"VIP Section",children:c("VIP Section","قسم VIP")})]})]})]}),u.jsxs("div",{className:"bt-field",style:{width:"100%",marginBottom:"20px"},children:[u.jsx("label",{className:"bt-label",children:c("Special Requests (optional)","طلبات خاصة (اختياري)")}),u.jsx("textarea",{className:"bt-input bt-textarea",name:"message",value:n.message,onChange:l,placeholder:c("Any dietary requirements, occasion, or special notes...","أي متمتطلبات غذائية، مناسبة، أو ملاحظات خاصة..."),rows:4})]}),u.jsxs("div",{style:{textAlign:"center",marginTop:"1.5rem"},children:[u.jsx("button",{className:"btn btn-primary",onClick:a,disabled:i,style:{padding:"15px 32px",fontSize:"0.95rem",borderRadius:"8px",width:"100%"},children:i?u.jsxs(u.Fragment,{children:[u.jsx("i",{className:"fas fa-circle-notch fa-spin"})," ",c("Processing...","جاري المعالجة...")]}):u.jsxs(u.Fragment,{children:[u.jsx("i",{className:"fab fa-whatsapp",style:{fontSize:"1.2rem"}})," ",c("Confirm via WhatsApp","تأكيد عبر واتساب")]})}),u.jsx("p",{style:{marginTop:"1rem",color:"var(--text-muted)",fontSize:"0.82rem"},children:c("Your booking request will be sent directly to our team on WhatsApp.","سيتم إرسال طلب حجزك مباشرةً لفريقنا عبر واتساب.")})]})]})})]})}function Qf({onNavigateHome:e,onSelectCategory:t,lang:n}){const r=Le[n].fullMenu,i=Le[n].categories,o=Object.keys(Le.en.categories);return D.useEffect(()=>{window.scrollTo(0,0)},[]),u.jsxs("div",{style:{paddingTop:"100px",minHeight:"100vh",position:"relative",zIndex:1},children:[u.jsx("div",{style:{maxWidth:"1300px",margin:"0 auto",padding:"1rem 5vw 0"},children:u.jsx("div",{className:"back-btn-container-static",children:u.jsxs("button",{onClick:e,className:"back-btn-modern",children:[u.jsx("i",{className:"fas fa-arrow-left"})," ",r.back]})})}),u.jsx("section",{style:{paddingTop:"0.5rem",paddingBottom:"2rem"},children:u.jsxs("div",{className:"section-header reveal",children:[u.jsx("span",{className:"section-subtitle",children:r.subtitle}),u.jsx("h2",{className:"section-title",children:r.title})]})}),u.jsx("div",{className:"category-grid",children:o.map((l,a)=>{const s=(Ol[l]||[]).length,c=oc[l]||"fa-utensils";return u.jsxs("div",{className:"category-card animate-in",style:{animationDelay:`${a*.05}s`},onClick:()=>t(l),children:[u.jsx("div",{className:"category-card-icon",children:u.jsx("i",{className:`fas ${c}`})}),u.jsx("div",{className:"category-card-name",children:i[l]}),s>0&&u.jsxs("div",{className:"category-card-count",children:[s," ",n==="en"?"items":"أصناف"]}),u.jsx("div",{className:"category-card-arrow",children:u.jsx("i",{className:"fas fa-arrow-right"})})]},l)})})]})}function Yf({category:e,onBack:t,lang:n}){const r=Le[n].fullMenu,i=Le[n].categories,o=Ol[e]||[],l=oc[e]||"fa-utensils",[a,s]=D.useState(!1);D.useEffect(()=>{window.scrollTo(0,0)},[e]);const c=()=>{s(!0),setTimeout(()=>t(),300)};return u.jsxs("div",{className:`detail-page${a?" exit":""}`,style:{minHeight:"100vh",position:"relative",zIndex:1},children:[u.jsxs("div",{className:"category-detail-hero",children:[u.jsx("div",{className:"back-btn-container",children:u.jsxs("button",{className:"back-btn-modern",onClick:c,children:[u.jsx("i",{className:"fas fa-arrow-left"})," ",r.backToMenu]})}),u.jsx("div",{className:"category-detail-icon-large",children:u.jsx("i",{className:`fas ${l}`})}),u.jsxs("div",{className:"section-header",style:{marginBottom:"0"},children:[u.jsx("span",{className:"section-subtitle",children:n==="en"?"Our Selection":"تشكيلتنا"}),u.jsx("h2",{className:"section-title",children:i[e]})]})]}),u.jsx("section",{style:{paddingTop:"1.5rem",paddingBottom:"5rem"},children:u.jsx("div",{className:"menu-grid",children:o.map((m,h)=>u.jsxs("div",{className:"menu-card animate-in",style:{animationDelay:`${h*.07}s`},children:[u.jsxs("div",{className:"menu-card-img-wrap",children:[u.jsx("img",{src:m.img,alt:m.name,className:"menu-card-img",loading:"lazy"}),u.jsx("div",{className:"menu-card-img-overlay"})]}),u.jsxs("div",{className:"menu-card-content",children:[u.jsxs("div",{className:"card-header",children:[u.jsx("h3",{className:"item-name",children:n==="en"?m.name:m.nameAr||m.name}),m.tag&&u.jsx("span",{className:"item-tag",children:m.tag})]}),u.jsx("span",{className:"item-name-alt",style:{fontFamily:n==="en"?"var(--font-ar)":"var(--font-body)"},children:n==="en"?m.nameAr||"":m.name}),u.jsx("p",{className:"item-desc",children:n==="en"?m.desc||"":m.descAr||""}),u.jsxs("div",{className:"menu-card-footer",children:[u.jsx("span",{className:"item-price",children:m.price||""}),u.jsx("img",{src:Yn,alt:"Kaka Grill",className:"card-footer-logo"})]})]})]},m.name))})})]})}function Xf({lang:e}){const t=Le[e].gallery,[n,r]=D.useState(0),i=o=>{o.currentTarget.style.display="none";const l=o.currentTarget.parentElement;l&&(l.style.background="linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)")};return u.jsxs("section",{id:"gallery",style:{background:"linear-gradient(180deg, var(--bg-dark) 0%, #040404 100%)"},children:[u.jsxs("div",{className:"section-header reveal",children:[u.jsx("span",{className:"section-subtitle",children:t.subtitle}),u.jsx("h2",{className:"section-title",children:t.title})]}),u.jsx("div",{className:"gallery-accordion reveal-scale",children:Of.map((o,l)=>{const a=n===l,s=`0${l+1}`;return u.jsxs("div",{className:`gallery-accordion-item ${a?"active":""}`,onMouseEnter:()=>r(l),onClick:()=>r(l),children:[u.jsx("img",{src:o.url,alt:o.captionEn,className:"gallery-accordion-bg",loading:"lazy",onError:i}),u.jsx("div",{className:"gallery-accordion-overlay"}),u.jsxs("div",{className:"gallery-collapsed-content",children:[u.jsx("span",{className:"gallery-num",children:s}),u.jsx("div",{className:"gallery-vertical-text",children:e==="en"?o.captionEn:o.captionAr})]}),u.jsx("div",{className:"gallery-expanded-content",children:u.jsx("h3",{className:"gallery-expanded-title",children:e==="en"?o.captionEn:o.captionAr})})]},l)})})]})}function Jf({lang:e}){const t=Le[e].footer;return u.jsxs("footer",{children:[u.jsx("div",{className:"footer-glow"}),u.jsxs("div",{className:"footer-grid",children:[u.jsxs("div",{className:"footer-col",style:{paddingRight:"1rem"},children:[u.jsx("img",{src:Yn,alt:"Logo",style:{height:"52px",marginBottom:"20px",filter:"drop-shadow(0 4px 20px rgba(192,57,43,0.3))",display:"block"}}),u.jsx("p",{children:t.desc}),u.jsxs("a",{href:"https://www.instagram.com/kakagrilljubail?igsh=dnd1NndpcnptYXU1&utm_source=qr",target:"_blank",rel:"noopener noreferrer",className:"social-links-pill",children:[u.jsx("div",{className:"social-icon-wrapper",children:u.jsx("i",{className:"fab fa-instagram"})}),u.jsx("span",{className:"ig-handle",children:"@kakagrilljubail"})]})]}),u.jsxs("div",{className:"footer-col",children:[u.jsx("h4",{children:t.hours}),u.jsxs("div",{className:"footer-card",children:[u.jsxs("div",{className:"footer-row",children:[u.jsx("span",{children:t.monThu}),u.jsx("span",{children:"12:00 PM – 11:30 PM"})]}),u.jsxs("div",{className:"footer-row",children:[u.jsx("span",{children:t.friSat}),u.jsx("span",{children:"12:00 PM – 12:30 AM"})]})]})]}),u.jsxs("div",{className:"footer-col",children:[u.jsx("h4",{children:t.contact}),u.jsxs("a",{href:"https://maps.app.goo.gl/oFsvv6URY4f3gdUg7?g_st=ic",target:"_blank",rel:"noopener noreferrer",className:"footer-contact-item",children:[u.jsx("div",{className:"footer-contact-icon",children:u.jsx("i",{className:"fas fa-map-marker-alt"})}),u.jsx("div",{className:"footer-contact-text",children:u.jsx("span",{className:"footer-contact-value",children:t.location})})]}),u.jsxs("a",{href:"tel:+966557820123",className:"footer-contact-item",children:[u.jsx("div",{className:"footer-contact-icon",children:u.jsx("i",{className:"fas fa-phone-alt"})}),u.jsx("div",{className:"footer-contact-text",children:u.jsx("span",{className:"footer-contact-value",style:{direction:"ltr"},children:"+966 55 782 0123"})})]}),u.jsxs("a",{href:"https://wa.me/966557820123",target:"_blank",rel:"noopener noreferrer",className:"footer-contact-item whatsapp",children:[u.jsx("div",{className:"footer-contact-icon",children:u.jsx("i",{className:"fab fa-whatsapp"})}),u.jsx("div",{className:"footer-contact-text",children:u.jsx("span",{className:"footer-contact-value",style:{direction:"ltr"},children:"WhatsApp Us"})})]}),u.jsxs("a",{href:"mailto:info@kakagrill.com",className:"footer-contact-item",children:[u.jsx("div",{className:"footer-contact-icon",children:u.jsx("i",{className:"fas fa-envelope-open-text"})}),u.jsx("div",{className:"footer-contact-text",children:u.jsx("span",{className:"footer-contact-value",style:{direction:"ltr"},children:"info@kakagrill.com"})})]})]})]}),u.jsx("div",{style:{maxWidth:"1200px",margin:"0 auto"},children:u.jsxs("div",{className:"footer-bottom",children:[u.jsx("span",{children:t.rights}),u.jsxs("span",{children:[t.madeWith," ",u.jsx("i",{className:"fas fa-heart",style:{color:"var(--primary)",margin:"0 4px"}})]})]})})]})}function Zf(){const[e,t]=D.useState("home"),[n,r]=D.useState(null),[i,o]=D.useState("en"),l=(v,k)=>{let w="/";v==="menu"&&(w="/menu"),v==="booking"&&(w="/booking");let z="";k&&(z=`?category=${encodeURIComponent(k)}`);const f={view:v,category:k};window.history.pushState(f,"",`${w}${z}`),t(v),r(k),window.scrollTo(0,0)};D.useEffect(()=>{const v=window.location.pathname,w=new URLSearchParams(window.location.search).get("category");let z="home",f=null;v.startsWith("/menu")?(z="menu",w&&Ol[w]&&(f=w)):v.startsWith("/booking")&&(z="booking"),t(z),r(f);const d={view:z,category:f};window.history.replaceState(d,"")},[]),D.useEffect(()=>{const v=k=>{const w=k.state;if(w)t(w.view),r(w.category),window.scrollTo(0,0);else{const z=window.location.pathname;z.startsWith("/menu")?t("menu"):z.startsWith("/booking")?t("booking"):(t("home"),r(null)),window.scrollTo(0,0)}};return window.addEventListener("popstate",v),()=>window.removeEventListener("popstate",v)},[]),D.useEffect(()=>{i==="ar"?document.body.classList.add("ar-mode"):document.body.classList.remove("ar-mode"),document.body.style.direction="ltr",document.body.removeAttribute("dir")},[i]),D.useEffect(()=>{let v=document.querySelector('meta[name="viewport"]');v||(v=document.createElement("meta"),v.name="viewport",document.head.appendChild(v)),v.setAttribute("content","width=device-width, initial-scale=1.0, viewport-fit=cover")},[]),D.useEffect(()=>{if(!document.querySelector('link[href*="font-awesome"]')){const w=document.createElement("link");w.rel="stylesheet",w.href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css",document.head.appendChild(w)}const v=new IntersectionObserver(w=>{w.forEach(z=>{z.isIntersecting&&(z.target.classList.add("active"),v.unobserve(z.target))})},{threshold:.08}),k=setTimeout(()=>{["reveal","reveal-left","reveal-right","reveal-scale"].forEach(w=>{document.querySelectorAll(`.${w}:not(.active)`).forEach(z=>v.observe(z))})},100);return()=>{clearTimeout(k),v.disconnect()}},[e,n,i]);const a=()=>l("menu",null),s=()=>l("home",null),c=()=>l("booking",null),m=v=>l("menu",v),h=()=>l("menu",null),g=v=>{l(v,null)};return u.jsxs("div",{className:"kaka-grill-app",style:{overflowX:"hidden",width:"100%"},children:[u.jsx("style",{dangerouslySetInnerHTML:{__html:Bf}}),u.jsx("div",{className:"ambient-bg"}),u.jsx($f,{onClick:c,lang:i}),u.jsx(Uf,{currentView:e,setCurrentView:g,lang:i,setLang:o}),e==="home"?u.jsxs(u.Fragment,{children:[u.jsx(Wf,{}),u.jsx(Hf,{lang:i}),u.jsx(Vf,{onNavigateToMenu:a,lang:i}),u.jsx(Kf,{}),u.jsx(Xf,{lang:i})]}):e==="booking"?u.jsx(Gf,{onNavigateHome:s,lang:i}):n?u.jsx(Yf,{category:n,onBack:h,lang:i}):u.jsx(Qf,{onNavigateHome:s,onSelectCategory:m,lang:i}),u.jsx(Jf,{lang:i})]})}Gi.createRoot(document.getElementById("root")).render(u.jsx(ns.StrictMode,{children:u.jsx(Zf,{})}));
