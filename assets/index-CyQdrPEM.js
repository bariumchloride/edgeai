(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))d(f);new MutationObserver(f=>{for(const p of f)if(p.type==="childList")for(const y of p.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&d(y)}).observe(document,{childList:!0,subtree:!0});function u(f){const p={};return f.integrity&&(p.integrity=f.integrity),f.referrerPolicy&&(p.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?p.credentials="include":f.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function d(f){if(f.ep)return;f.ep=!0;const p=u(f);fetch(f.href,p)}})();var zc={exports:{}},Li={};var tf;function by(){if(tf)return Li;tf=1;var r=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function u(d,f,p){var y=null;if(p!==void 0&&(y=""+p),f.key!==void 0&&(y=""+f.key),"key"in f){p={};for(var T in f)T!=="key"&&(p[T]=f[T])}else p=f;return f=p.ref,{$$typeof:r,type:d,key:y,ref:f!==void 0?f:null,props:p}}return Li.Fragment=o,Li.jsx=u,Li.jsxs=u,Li}var af;function Ny(){return af||(af=1,zc.exports=by()),zc.exports}var t=Ny(),Lc={exports:{}},se={};var nf;function Sy(){if(nf)return se;nf=1;var r=Symbol.for("react.transitional.element"),o=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),p=Symbol.for("react.consumer"),y=Symbol.for("react.context"),T=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),j=Symbol.for("react.activity"),B=Symbol.iterator;function P(b){return b===null||typeof b!="object"?null:(b=B&&b[B]||b["@@iterator"],typeof b=="function"?b:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,A={};function L(b,I,q){this.props=b,this.context=I,this.refs=A,this.updater=q||E}L.prototype.isReactComponent={},L.prototype.setState=function(b,I){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,I,"setState")},L.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function R(){}R.prototype=L.prototype;function F(b,I,q){this.props=b,this.context=I,this.refs=A,this.updater=q||E}var J=F.prototype=new R;J.constructor=F,w(J,L.prototype),J.isPureReactComponent=!0;var ee=Array.isArray;function oe(){}var Z={H:null,A:null,T:null,S:null},de=Object.prototype.hasOwnProperty;function xe(b,I,q){var V=q.ref;return{$$typeof:r,type:b,key:I,ref:V!==void 0?V:null,props:q}}function Fe(b,I){return xe(b.type,I,b.props)}function Pe(b){return typeof b=="object"&&b!==null&&b.$$typeof===r}function Re(b){var I={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function(q){return I[q]})}var Bt=/\/+/g;function Ce(b,I){return typeof b=="object"&&b!==null&&b.key!=null?Re(""+b.key):I.toString(36)}function Be(b){switch(b.status){case"fulfilled":return b.value;case"rejected":throw b.reason;default:switch(typeof b.status=="string"?b.then(oe,oe):(b.status="pending",b.then(function(I){b.status==="pending"&&(b.status="fulfilled",b.value=I)},function(I){b.status==="pending"&&(b.status="rejected",b.reason=I)})),b.status){case"fulfilled":return b.value;case"rejected":throw b.reason}}throw b}function D(b,I,q,V,ie){var re=typeof b;(re==="undefined"||re==="boolean")&&(b=null);var ye=!1;if(b===null)ye=!0;else switch(re){case"bigint":case"string":case"number":ye=!0;break;case"object":switch(b.$$typeof){case r:case o:ye=!0;break;case N:return ye=b._init,D(ye(b._payload),I,q,V,ie)}}if(ye)return ie=ie(b),ye=V===""?"."+Ce(b,0):V,ee(ie)?(q="",ye!=null&&(q=ye.replace(Bt,"$&/")+"/"),D(ie,I,q,"",function(Pn){return Pn})):ie!=null&&(Pe(ie)&&(ie=Fe(ie,q+(ie.key==null||b&&b.key===ie.key?"":(""+ie.key).replace(Bt,"$&/")+"/")+ye)),I.push(ie)),1;ye=0;var Qe=V===""?".":V+":";if(ee(b))for(var Oe=0;Oe<b.length;Oe++)V=b[Oe],re=Qe+Ce(V,Oe),ye+=D(V,I,q,re,ie);else if(Oe=P(b),typeof Oe=="function")for(b=Oe.call(b),Oe=0;!(V=b.next()).done;)V=V.value,re=Qe+Ce(V,Oe++),ye+=D(V,I,q,re,ie);else if(re==="object"){if(typeof b.then=="function")return D(Be(b),I,q,V,ie);throw I=String(b),Error("Objects are not valid as a React child (found: "+(I==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":I)+"). If you meant to render a collection of children, use an array instead.")}return ye}function Y(b,I,q){if(b==null)return b;var V=[],ie=0;return D(b,V,"","",function(re){return I.call(q,re,ie++)}),V}function Q(b){if(b._status===-1){var I=b._result;I=I(),I.then(function(q){(b._status===0||b._status===-1)&&(b._status=1,b._result=q)},function(q){(b._status===0||b._status===-1)&&(b._status=2,b._result=q)}),b._status===-1&&(b._status=0,b._result=I)}if(b._status===1)return b._result.default;throw b._result}var Ne=typeof reportError=="function"?reportError:function(b){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var I=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof b=="object"&&b!==null&&typeof b.message=="string"?String(b.message):String(b),error:b});if(!window.dispatchEvent(I))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",b);return}console.error(b)},fe={map:Y,forEach:function(b,I,q){Y(b,function(){I.apply(this,arguments)},q)},count:function(b){var I=0;return Y(b,function(){I++}),I},toArray:function(b){return Y(b,function(I){return I})||[]},only:function(b){if(!Pe(b))throw Error("React.Children.only expected to receive a single React element child.");return b}};return se.Activity=j,se.Children=fe,se.Component=L,se.Fragment=u,se.Profiler=f,se.PureComponent=F,se.StrictMode=d,se.Suspense=x,se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Z,se.__COMPILER_RUNTIME={__proto__:null,c:function(b){return Z.H.useMemoCache(b)}},se.cache=function(b){return function(){return b.apply(null,arguments)}},se.cacheSignal=function(){return null},se.cloneElement=function(b,I,q){if(b==null)throw Error("The argument must be a React element, but you passed "+b+".");var V=w({},b.props),ie=b.key;if(I!=null)for(re in I.key!==void 0&&(ie=""+I.key),I)!de.call(I,re)||re==="key"||re==="__self"||re==="__source"||re==="ref"&&I.ref===void 0||(V[re]=I[re]);var re=arguments.length-2;if(re===1)V.children=q;else if(1<re){for(var ye=Array(re),Qe=0;Qe<re;Qe++)ye[Qe]=arguments[Qe+2];V.children=ye}return xe(b.type,ie,V)},se.createContext=function(b){return b={$$typeof:y,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null},b.Provider=b,b.Consumer={$$typeof:p,_context:b},b},se.createElement=function(b,I,q){var V,ie={},re=null;if(I!=null)for(V in I.key!==void 0&&(re=""+I.key),I)de.call(I,V)&&V!=="key"&&V!=="__self"&&V!=="__source"&&(ie[V]=I[V]);var ye=arguments.length-2;if(ye===1)ie.children=q;else if(1<ye){for(var Qe=Array(ye),Oe=0;Oe<ye;Oe++)Qe[Oe]=arguments[Oe+2];ie.children=Qe}if(b&&b.defaultProps)for(V in ye=b.defaultProps,ye)ie[V]===void 0&&(ie[V]=ye[V]);return xe(b,re,ie)},se.createRef=function(){return{current:null}},se.forwardRef=function(b){return{$$typeof:T,render:b}},se.isValidElement=Pe,se.lazy=function(b){return{$$typeof:N,_payload:{_status:-1,_result:b},_init:Q}},se.memo=function(b,I){return{$$typeof:m,type:b,compare:I===void 0?null:I}},se.startTransition=function(b){var I=Z.T,q={};Z.T=q;try{var V=b(),ie=Z.S;ie!==null&&ie(q,V),typeof V=="object"&&V!==null&&typeof V.then=="function"&&V.then(oe,Ne)}catch(re){Ne(re)}finally{I!==null&&q.types!==null&&(I.types=q.types),Z.T=I}},se.unstable_useCacheRefresh=function(){return Z.H.useCacheRefresh()},se.use=function(b){return Z.H.use(b)},se.useActionState=function(b,I,q){return Z.H.useActionState(b,I,q)},se.useCallback=function(b,I){return Z.H.useCallback(b,I)},se.useContext=function(b){return Z.H.useContext(b)},se.useDebugValue=function(){},se.useDeferredValue=function(b,I){return Z.H.useDeferredValue(b,I)},se.useEffect=function(b,I){return Z.H.useEffect(b,I)},se.useEffectEvent=function(b){return Z.H.useEffectEvent(b)},se.useId=function(){return Z.H.useId()},se.useImperativeHandle=function(b,I,q){return Z.H.useImperativeHandle(b,I,q)},se.useInsertionEffect=function(b,I){return Z.H.useInsertionEffect(b,I)},se.useLayoutEffect=function(b,I){return Z.H.useLayoutEffect(b,I)},se.useMemo=function(b,I){return Z.H.useMemo(b,I)},se.useOptimistic=function(b,I){return Z.H.useOptimistic(b,I)},se.useReducer=function(b,I,q){return Z.H.useReducer(b,I,q)},se.useRef=function(b){return Z.H.useRef(b)},se.useState=function(b){return Z.H.useState(b)},se.useSyncExternalStore=function(b,I,q){return Z.H.useSyncExternalStore(b,I,q)},se.useTransition=function(){return Z.H.useTransition()},se.version="19.2.4",se}var sf;function qc(){return sf||(sf=1,Lc.exports=Sy()),Lc.exports}var z=qc(),Bc={exports:{}},Bi={},Uc={exports:{}},Ic={};var lf;function wy(){return lf||(lf=1,(function(r){function o(D,Y){var Q=D.length;D.push(Y);e:for(;0<Q;){var Ne=Q-1>>>1,fe=D[Ne];if(0<f(fe,Y))D[Ne]=Y,D[Q]=fe,Q=Ne;else break e}}function u(D){return D.length===0?null:D[0]}function d(D){if(D.length===0)return null;var Y=D[0],Q=D.pop();if(Q!==Y){D[0]=Q;e:for(var Ne=0,fe=D.length,b=fe>>>1;Ne<b;){var I=2*(Ne+1)-1,q=D[I],V=I+1,ie=D[V];if(0>f(q,Q))V<fe&&0>f(ie,q)?(D[Ne]=ie,D[V]=Q,Ne=V):(D[Ne]=q,D[I]=Q,Ne=I);else if(V<fe&&0>f(ie,Q))D[Ne]=ie,D[V]=Q,Ne=V;else break e}}return Y}function f(D,Y){var Q=D.sortIndex-Y.sortIndex;return Q!==0?Q:D.id-Y.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var p=performance;r.unstable_now=function(){return p.now()}}else{var y=Date,T=y.now();r.unstable_now=function(){return y.now()-T}}var x=[],m=[],N=1,j=null,B=3,P=!1,E=!1,w=!1,A=!1,L=typeof setTimeout=="function"?setTimeout:null,R=typeof clearTimeout=="function"?clearTimeout:null,F=typeof setImmediate<"u"?setImmediate:null;function J(D){for(var Y=u(m);Y!==null;){if(Y.callback===null)d(m);else if(Y.startTime<=D)d(m),Y.sortIndex=Y.expirationTime,o(x,Y);else break;Y=u(m)}}function ee(D){if(w=!1,J(D),!E)if(u(x)!==null)E=!0,oe||(oe=!0,Re());else{var Y=u(m);Y!==null&&Be(ee,Y.startTime-D)}}var oe=!1,Z=-1,de=5,xe=-1;function Fe(){return A?!0:!(r.unstable_now()-xe<de)}function Pe(){if(A=!1,oe){var D=r.unstable_now();xe=D;var Y=!0;try{e:{E=!1,w&&(w=!1,R(Z),Z=-1),P=!0;var Q=B;try{t:{for(J(D),j=u(x);j!==null&&!(j.expirationTime>D&&Fe());){var Ne=j.callback;if(typeof Ne=="function"){j.callback=null,B=j.priorityLevel;var fe=Ne(j.expirationTime<=D);if(D=r.unstable_now(),typeof fe=="function"){j.callback=fe,J(D),Y=!0;break t}j===u(x)&&d(x),J(D)}else d(x);j=u(x)}if(j!==null)Y=!0;else{var b=u(m);b!==null&&Be(ee,b.startTime-D),Y=!1}}break e}finally{j=null,B=Q,P=!1}Y=void 0}}finally{Y?Re():oe=!1}}}var Re;if(typeof F=="function")Re=function(){F(Pe)};else if(typeof MessageChannel<"u"){var Bt=new MessageChannel,Ce=Bt.port2;Bt.port1.onmessage=Pe,Re=function(){Ce.postMessage(null)}}else Re=function(){L(Pe,0)};function Be(D,Y){Z=L(function(){D(r.unstable_now())},Y)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(D){D.callback=null},r.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):de=0<D?Math.floor(1e3/D):5},r.unstable_getCurrentPriorityLevel=function(){return B},r.unstable_next=function(D){switch(B){case 1:case 2:case 3:var Y=3;break;default:Y=B}var Q=B;B=Y;try{return D()}finally{B=Q}},r.unstable_requestPaint=function(){A=!0},r.unstable_runWithPriority=function(D,Y){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var Q=B;B=D;try{return Y()}finally{B=Q}},r.unstable_scheduleCallback=function(D,Y,Q){var Ne=r.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?Ne+Q:Ne):Q=Ne,D){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=Q+fe,D={id:N++,callback:Y,priorityLevel:D,startTime:Q,expirationTime:fe,sortIndex:-1},Q>Ne?(D.sortIndex=Q,o(m,D),u(x)===null&&D===u(m)&&(w?(R(Z),Z=-1):w=!0,Be(ee,Q-Ne))):(D.sortIndex=fe,o(x,D),E||P||(E=!0,oe||(oe=!0,Re()))),D},r.unstable_shouldYield=Fe,r.unstable_wrapCallback=function(D){var Y=B;return function(){var Q=B;B=Y;try{return D.apply(this,arguments)}finally{B=Q}}}})(Ic)),Ic}var rf;function Ty(){return rf||(rf=1,Uc.exports=wy()),Uc.exports}var Fc={exports:{}},nt={};var cf;function Ey(){if(cf)return nt;cf=1;var r=qc();function o(x){var m="https://react.dev/errors/"+x;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var N=2;N<arguments.length;N++)m+="&args[]="+encodeURIComponent(arguments[N])}return"Minified React error #"+x+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(){}var d={d:{f:u,r:function(){throw Error(o(522))},D:u,C:u,L:u,m:u,X:u,S:u,M:u},p:0,findDOMNode:null},f=Symbol.for("react.portal");function p(x,m,N){var j=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:f,key:j==null?null:""+j,children:x,containerInfo:m,implementation:N}}var y=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function T(x,m){if(x==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return nt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,nt.createPortal=function(x,m){var N=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(o(299));return p(x,m,null,N)},nt.flushSync=function(x){var m=y.T,N=d.p;try{if(y.T=null,d.p=2,x)return x()}finally{y.T=m,d.p=N,d.d.f()}},nt.preconnect=function(x,m){typeof x=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,d.d.C(x,m))},nt.prefetchDNS=function(x){typeof x=="string"&&d.d.D(x)},nt.preinit=function(x,m){if(typeof x=="string"&&m&&typeof m.as=="string"){var N=m.as,j=T(N,m.crossOrigin),B=typeof m.integrity=="string"?m.integrity:void 0,P=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;N==="style"?d.d.S(x,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:j,integrity:B,fetchPriority:P}):N==="script"&&d.d.X(x,{crossOrigin:j,integrity:B,fetchPriority:P,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},nt.preinitModule=function(x,m){if(typeof x=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var N=T(m.as,m.crossOrigin);d.d.M(x,{crossOrigin:N,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&d.d.M(x)},nt.preload=function(x,m){if(typeof x=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var N=m.as,j=T(N,m.crossOrigin);d.d.L(x,N,{crossOrigin:j,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},nt.preloadModule=function(x,m){if(typeof x=="string")if(m){var N=T(m.as,m.crossOrigin);d.d.m(x,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:N,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else d.d.m(x)},nt.requestFormReset=function(x){d.d.r(x)},nt.unstable_batchedUpdates=function(x,m){return x(m)},nt.useFormState=function(x,m,N){return y.H.useFormState(x,m,N)},nt.useFormStatus=function(){return y.H.useHostTransitionStatus()},nt.version="19.2.4",nt}var of;function Ay(){if(of)return Fc.exports;of=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(o){console.error(o)}}return r(),Fc.exports=Ey(),Fc.exports}var df;function _y(){if(df)return Bi;df=1;var r=Ty(),o=qc(),u=Ay();function d(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)a+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function p(e){var a=e,n=e;if(e.alternate)for(;a.return;)a=a.return;else{e=a;do a=e,(a.flags&4098)!==0&&(n=a.return),e=a.return;while(e)}return a.tag===3?n:null}function y(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function T(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function x(e){if(p(e)!==e)throw Error(d(188))}function m(e){var a=e.alternate;if(!a){if(a=p(e),a===null)throw Error(d(188));return a!==e?null:e}for(var n=e,i=a;;){var s=n.return;if(s===null)break;var l=s.alternate;if(l===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===l.child){for(l=s.child;l;){if(l===n)return x(s),e;if(l===i)return x(s),a;l=l.sibling}throw Error(d(188))}if(n.return!==i.return)n=s,i=l;else{for(var c=!1,h=s.child;h;){if(h===n){c=!0,n=s,i=l;break}if(h===i){c=!0,i=s,n=l;break}h=h.sibling}if(!c){for(h=l.child;h;){if(h===n){c=!0,n=l,i=s;break}if(h===i){c=!0,i=l,n=s;break}h=h.sibling}if(!c)throw Error(d(189))}}if(n.alternate!==i)throw Error(d(190))}if(n.tag!==3)throw Error(d(188));return n.stateNode.current===n?e:a}function N(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=N(e),a!==null)return a;e=e.sibling}return null}var j=Object.assign,B=Symbol.for("react.element"),P=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),w=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),L=Symbol.for("react.profiler"),R=Symbol.for("react.consumer"),F=Symbol.for("react.context"),J=Symbol.for("react.forward_ref"),ee=Symbol.for("react.suspense"),oe=Symbol.for("react.suspense_list"),Z=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),xe=Symbol.for("react.activity"),Fe=Symbol.for("react.memo_cache_sentinel"),Pe=Symbol.iterator;function Re(e){return e===null||typeof e!="object"?null:(e=Pe&&e[Pe]||e["@@iterator"],typeof e=="function"?e:null)}var Bt=Symbol.for("react.client.reference");function Ce(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Bt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case w:return"Fragment";case L:return"Profiler";case A:return"StrictMode";case ee:return"Suspense";case oe:return"SuspenseList";case xe:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case F:return e.displayName||"Context";case R:return(e._context.displayName||"Context")+".Consumer";case J:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Z:return a=e.displayName||null,a!==null?a:Ce(e.type)||"Memo";case de:a=e._payload,e=e._init;try{return Ce(e(a))}catch{}}return null}var Be=Array.isArray,D=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Y=u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q={pending:!1,data:null,method:null,action:null},Ne=[],fe=-1;function b(e){return{current:e}}function I(e){0>fe||(e.current=Ne[fe],Ne[fe]=null,fe--)}function q(e,a){fe++,Ne[fe]=e.current,e.current=a}var V=b(null),ie=b(null),re=b(null),ye=b(null);function Qe(e,a){switch(q(re,a),q(ie,e),q(V,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?wh(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=wh(a),e=Th(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}I(V),q(V,e)}function Oe(){I(V),I(ie),I(re)}function Pn(e){e.memoizedState!==null&&q(ye,e);var a=V.current,n=Th(a,e.type);a!==n&&(q(ie,e),q(V,n))}function Wi(e){ie.current===e&&(I(V),I(ie)),ye.current===e&&(I(ye),Oi._currentValue=Q)}var gl,$c;function La(e){if(gl===void 0)try{throw Error()}catch(n){var a=n.stack.trim().match(/\n( *(at )?)/);gl=a&&a[1]||"",$c=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+gl+e+$c}var xl=!1;function jl(e,a){if(!e||xl)return"";xl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(a){var H=function(){throw Error()};if(Object.defineProperty(H.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(H,[])}catch(O){var k=O}Reflect.construct(e,[],H)}else{try{H.call()}catch(O){k=O}e.call(H.prototype)}}else{try{throw Error()}catch(O){k=O}(H=e())&&typeof H.catch=="function"&&H.catch(function(){})}}catch(O){if(O&&k&&typeof O.stack=="string")return[O.stack,k.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=i.DetermineComponentFrameRoot(),c=l[0],h=l[1];if(c&&h){var g=c.split(`
`),C=h.split(`
`);for(s=i=0;i<g.length&&!g[i].includes("DetermineComponentFrameRoot");)i++;for(;s<C.length&&!C[s].includes("DetermineComponentFrameRoot");)s++;if(i===g.length||s===C.length)for(i=g.length-1,s=C.length-1;1<=i&&0<=s&&g[i]!==C[s];)s--;for(;1<=i&&0<=s;i--,s--)if(g[i]!==C[s]){if(i!==1||s!==1)do if(i--,s--,0>s||g[i]!==C[s]){var M=`
`+g[i].replace(" at new "," at ");return e.displayName&&M.includes("<anonymous>")&&(M=M.replace("<anonymous>",e.displayName)),M}while(1<=i&&0<=s);break}}}finally{xl=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?La(n):""}function Jf(e,a){switch(e.tag){case 26:case 27:case 5:return La(e.type);case 16:return La("Lazy");case 13:return e.child!==a&&a!==null?La("Suspense Fallback"):La("Suspense");case 19:return La("SuspenseList");case 0:case 15:return jl(e.type,!1);case 11:return jl(e.type.render,!1);case 1:return jl(e.type,!0);case 31:return La("Activity");default:return""}}function eo(e){try{var a="",n=null;do a+=Jf(e,n),n=e,e=e.return;while(e);return a}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var vl=Object.prototype.hasOwnProperty,bl=r.unstable_scheduleCallback,Nl=r.unstable_cancelCallback,$f=r.unstable_shouldYield,em=r.unstable_requestPaint,ht=r.unstable_now,tm=r.unstable_getCurrentPriorityLevel,to=r.unstable_ImmediatePriority,ao=r.unstable_UserBlockingPriority,Yi=r.unstable_NormalPriority,am=r.unstable_LowPriority,no=r.unstable_IdlePriority,nm=r.log,im=r.unstable_setDisableYieldValue,Wn=null,ft=null;function ua(e){if(typeof nm=="function"&&im(e),ft&&typeof ft.setStrictMode=="function")try{ft.setStrictMode(Wn,e)}catch{}}var mt=Math.clz32?Math.clz32:rm,sm=Math.log,lm=Math.LN2;function rm(e){return e>>>=0,e===0?32:31-(sm(e)/lm|0)|0}var qi=256,Vi=262144,Xi=4194304;function Ba(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Zi(e,a,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,l=e.suspendedLanes,c=e.pingedLanes;e=e.warmLanes;var h=i&134217727;return h!==0?(i=h&~l,i!==0?s=Ba(i):(c&=h,c!==0?s=Ba(c):n||(n=h&~e,n!==0&&(s=Ba(n))))):(h=i&~l,h!==0?s=Ba(h):c!==0?s=Ba(c):n||(n=i&~e,n!==0&&(s=Ba(n)))),s===0?0:a!==0&&a!==s&&(a&l)===0&&(l=s&-s,n=a&-a,l>=n||l===32&&(n&4194048)!==0)?a:s}function Yn(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function cm(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function io(){var e=Xi;return Xi<<=1,(Xi&62914560)===0&&(Xi=4194304),e}function Sl(e){for(var a=[],n=0;31>n;n++)a.push(e);return a}function qn(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function om(e,a,n,i,s,l){var c=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var h=e.entanglements,g=e.expirationTimes,C=e.hiddenUpdates;for(n=c&~n;0<n;){var M=31-mt(n),H=1<<M;h[M]=0,g[M]=-1;var k=C[M];if(k!==null)for(C[M]=null,M=0;M<k.length;M++){var O=k[M];O!==null&&(O.lane&=-536870913)}n&=~H}i!==0&&so(e,i,0),l!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=l&~(c&~a))}function so(e,a,n){e.pendingLanes|=a,e.suspendedLanes&=~a;var i=31-mt(a);e.entangledLanes|=a,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function lo(e,a){var n=e.entangledLanes|=a;for(e=e.entanglements;n;){var i=31-mt(n),s=1<<i;s&a|e[i]&a&&(e[i]|=a),n&=~s}}function ro(e,a){var n=a&-a;return n=(n&42)!==0?1:wl(n),(n&(e.suspendedLanes|a))!==0?0:n}function wl(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Tl(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function co(){var e=Y.p;return e!==0?e:(e=window.event,e===void 0?32:Xh(e.type))}function oo(e,a){var n=Y.p;try{return Y.p=e,a()}finally{Y.p=n}}var ha=Math.random().toString(36).slice(2),Je="__reactFiber$"+ha,st="__reactProps$"+ha,an="__reactContainer$"+ha,El="__reactEvents$"+ha,dm="__reactListeners$"+ha,um="__reactHandles$"+ha,uo="__reactResources$"+ha,Vn="__reactMarker$"+ha;function Al(e){delete e[Je],delete e[st],delete e[El],delete e[dm],delete e[um]}function nn(e){var a=e[Je];if(a)return a;for(var n=e.parentNode;n;){if(a=n[an]||n[Je]){if(n=a.alternate,a.child!==null||n!==null&&n.child!==null)for(e=Oh(e);e!==null;){if(n=e[Je])return n;e=Oh(e)}return a}e=n,n=e.parentNode}return null}function sn(e){if(e=e[Je]||e[an]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function Xn(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(d(33))}function ln(e){var a=e[uo];return a||(a=e[uo]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Ze(e){e[Vn]=!0}var ho=new Set,fo={};function Ua(e,a){rn(e,a),rn(e+"Capture",a)}function rn(e,a){for(fo[e]=a,e=0;e<a.length;e++)ho.add(a[e])}var hm=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),mo={},po={};function fm(e){return vl.call(po,e)?!0:vl.call(mo,e)?!1:hm.test(e)?po[e]=!0:(mo[e]=!0,!1)}function Ki(e,a,n){if(fm(a))if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var i=a.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,""+n)}}function Qi(e,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,""+n)}}function Wt(e,a,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(a,n,""+i)}}function St(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function yo(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function mm(e,a,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,l=i.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return s.call(this)},set:function(c){n=""+c,l.call(this,c)}}),Object.defineProperty(e,a,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(c){n=""+c},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function _l(e){if(!e._valueTracker){var a=yo(e)?"checked":"value";e._valueTracker=mm(e,a,""+e[a])}}function go(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var n=a.getValue(),i="";return e&&(i=yo(e)?e.checked?"true":"false":e.value),e=i,e!==n?(a.setValue(e),!0):!1}function Ji(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var pm=/[\n"\\]/g;function wt(e){return e.replace(pm,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function Cl(e,a,n,i,s,l,c,h){e.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.type=c:e.removeAttribute("type"),a!=null?c==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+St(a)):e.value!==""+St(a)&&(e.value=""+St(a)):c!=="submit"&&c!=="reset"||e.removeAttribute("value"),a!=null?kl(e,c,St(a)):n!=null?kl(e,c,St(n)):i!=null&&e.removeAttribute("value"),s==null&&l!=null&&(e.defaultChecked=!!l),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"?e.name=""+St(h):e.removeAttribute("name")}function xo(e,a,n,i,s,l,c,h){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),a!=null||n!=null){if(!(l!=="submit"&&l!=="reset"||a!=null)){_l(e);return}n=n!=null?""+St(n):"",a=a!=null?""+St(a):n,h||a===e.value||(e.value=a),e.defaultValue=a}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=h?e.checked:!!i,e.defaultChecked=!!i,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.name=c),_l(e)}function kl(e,a,n){a==="number"&&Ji(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function cn(e,a,n,i){if(e=e.options,a){a={};for(var s=0;s<n.length;s++)a["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=a.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+St(n),a=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}a!==null||e[s].disabled||(a=e[s])}a!==null&&(a.selected=!0)}}function jo(e,a,n){if(a!=null&&(a=""+St(a),a!==e.value&&(e.value=a),n==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=n!=null?""+St(n):""}function vo(e,a,n,i){if(a==null){if(i!=null){if(n!=null)throw Error(d(92));if(Be(i)){if(1<i.length)throw Error(d(93));i=i[0]}n=i}n==null&&(n=""),a=n}n=St(a),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),_l(e)}function on(e,a){if(a){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=a;return}}e.textContent=a}var ym=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function bo(e,a,n){var i=a.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":i?e.setProperty(a,n):typeof n!="number"||n===0||ym.has(a)?a==="float"?e.cssFloat=n:e[a]=(""+n).trim():e[a]=n+"px"}function No(e,a,n){if(a!=null&&typeof a!="object")throw Error(d(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||a!=null&&a.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var s in a)i=a[s],a.hasOwnProperty(s)&&n[s]!==i&&bo(e,s,i)}else for(var l in a)a.hasOwnProperty(l)&&bo(e,l,a[l])}function Rl(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gm=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),xm=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function $i(e){return xm.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Yt(){}var Ol=null;function Dl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var dn=null,un=null;function So(e){var a=sn(e);if(a&&(e=a.stateNode)){var n=e[st]||null;e:switch(e=a.stateNode,a.type){case"input":if(Cl(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),a=n.name,n.type==="radio"&&a!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+wt(""+a)+'"][type="radio"]'),a=0;a<n.length;a++){var i=n[a];if(i!==e&&i.form===e.form){var s=i[st]||null;if(!s)throw Error(d(90));Cl(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(a=0;a<n.length;a++)i=n[a],i.form===e.form&&go(i)}break e;case"textarea":jo(e,n.value,n.defaultValue);break e;case"select":a=n.value,a!=null&&cn(e,!!n.multiple,a,!1)}}}var Ml=!1;function wo(e,a,n){if(Ml)return e(a,n);Ml=!0;try{var i=e(a);return i}finally{if(Ml=!1,(dn!==null||un!==null)&&(Fs(),dn&&(a=dn,e=un,un=dn=null,So(a),e)))for(a=0;a<e.length;a++)So(e[a])}}function Zn(e,a){var n=e.stateNode;if(n===null)return null;var i=n[st]||null;if(i===null)return null;n=i[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(d(231,a,typeof n));return n}var qt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),zl=!1;if(qt)try{var Kn={};Object.defineProperty(Kn,"passive",{get:function(){zl=!0}}),window.addEventListener("test",Kn,Kn),window.removeEventListener("test",Kn,Kn)}catch{zl=!1}var fa=null,Ll=null,es=null;function To(){if(es)return es;var e,a=Ll,n=a.length,i,s="value"in fa?fa.value:fa.textContent,l=s.length;for(e=0;e<n&&a[e]===s[e];e++);var c=n-e;for(i=1;i<=c&&a[n-i]===s[l-i];i++);return es=s.slice(e,1<i?1-i:void 0)}function ts(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function as(){return!0}function Eo(){return!1}function lt(e){function a(n,i,s,l,c){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=l,this.target=c,this.currentTarget=null;for(var h in e)e.hasOwnProperty(h)&&(n=e[h],this[h]=n?n(l):l[h]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?as:Eo,this.isPropagationStopped=Eo,this}return j(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=as)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=as)},persist:function(){},isPersistent:as}),a}var Ia={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ns=lt(Ia),Qn=j({},Ia,{view:0,detail:0}),jm=lt(Qn),Bl,Ul,Jn,is=j({},Qn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Jn&&(Jn&&e.type==="mousemove"?(Bl=e.screenX-Jn.screenX,Ul=e.screenY-Jn.screenY):Ul=Bl=0,Jn=e),Bl)},movementY:function(e){return"movementY"in e?e.movementY:Ul}}),Ao=lt(is),vm=j({},is,{dataTransfer:0}),bm=lt(vm),Nm=j({},Qn,{relatedTarget:0}),Il=lt(Nm),Sm=j({},Ia,{animationName:0,elapsedTime:0,pseudoElement:0}),wm=lt(Sm),Tm=j({},Ia,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Em=lt(Tm),Am=j({},Ia,{data:0}),_o=lt(Am),_m={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Cm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},km={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rm(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=km[e])?!!a[e]:!1}function Fl(){return Rm}var Om=j({},Qn,{key:function(e){if(e.key){var a=_m[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=ts(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Cm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fl,charCode:function(e){return e.type==="keypress"?ts(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ts(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Dm=lt(Om),Mm=j({},is,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Co=lt(Mm),zm=j({},Qn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fl}),Lm=lt(zm),Bm=j({},Ia,{propertyName:0,elapsedTime:0,pseudoElement:0}),Um=lt(Bm),Im=j({},is,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Fm=lt(Im),Hm=j({},Ia,{newState:0,oldState:0}),Gm=lt(Hm),Pm=[9,13,27,32],Hl=qt&&"CompositionEvent"in window,$n=null;qt&&"documentMode"in document&&($n=document.documentMode);var Wm=qt&&"TextEvent"in window&&!$n,ko=qt&&(!Hl||$n&&8<$n&&11>=$n),Ro=" ",Oo=!1;function Do(e,a){switch(e){case"keyup":return Pm.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Mo(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var hn=!1;function Ym(e,a){switch(e){case"compositionend":return Mo(a);case"keypress":return a.which!==32?null:(Oo=!0,Ro);case"textInput":return e=a.data,e===Ro&&Oo?null:e;default:return null}}function qm(e,a){if(hn)return e==="compositionend"||!Hl&&Do(e,a)?(e=To(),es=Ll=fa=null,hn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return ko&&a.locale!=="ko"?null:a.data;default:return null}}var Vm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zo(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!Vm[e.type]:a==="textarea"}function Lo(e,a,n,i){dn?un?un.push(i):un=[i]:dn=i,a=Vs(a,"onChange"),0<a.length&&(n=new ns("onChange","change",null,n,i),e.push({event:n,listeners:a}))}var ei=null,ti=null;function Xm(e){xh(e,0)}function ss(e){var a=Xn(e);if(go(a))return e}function Bo(e,a){if(e==="change")return a}var Uo=!1;if(qt){var Gl;if(qt){var Pl="oninput"in document;if(!Pl){var Io=document.createElement("div");Io.setAttribute("oninput","return;"),Pl=typeof Io.oninput=="function"}Gl=Pl}else Gl=!1;Uo=Gl&&(!document.documentMode||9<document.documentMode)}function Fo(){ei&&(ei.detachEvent("onpropertychange",Ho),ti=ei=null)}function Ho(e){if(e.propertyName==="value"&&ss(ti)){var a=[];Lo(a,ti,e,Dl(e)),wo(Xm,a)}}function Zm(e,a,n){e==="focusin"?(Fo(),ei=a,ti=n,ei.attachEvent("onpropertychange",Ho)):e==="focusout"&&Fo()}function Km(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ss(ti)}function Qm(e,a){if(e==="click")return ss(a)}function Jm(e,a){if(e==="input"||e==="change")return ss(a)}function $m(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var pt=typeof Object.is=="function"?Object.is:$m;function ai(e,a){if(pt(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var n=Object.keys(e),i=Object.keys(a);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!vl.call(a,s)||!pt(e[s],a[s]))return!1}return!0}function Go(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Po(e,a){var n=Go(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=a&&i>=a)return{node:n,offset:a-e};e=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Go(n)}}function Wo(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?Wo(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Yo(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Ji(e.document);a instanceof e.HTMLIFrameElement;){try{var n=typeof a.contentWindow.location.href=="string"}catch{n=!1}if(n)e=a.contentWindow;else break;a=Ji(e.document)}return a}function Wl(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var ep=qt&&"documentMode"in document&&11>=document.documentMode,fn=null,Yl=null,ni=null,ql=!1;function qo(e,a,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ql||fn==null||fn!==Ji(i)||(i=fn,"selectionStart"in i&&Wl(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ni&&ai(ni,i)||(ni=i,i=Vs(Yl,"onSelect"),0<i.length&&(a=new ns("onSelect","select",null,a,n),e.push({event:a,listeners:i}),a.target=fn)))}function Fa(e,a){var n={};return n[e.toLowerCase()]=a.toLowerCase(),n["Webkit"+e]="webkit"+a,n["Moz"+e]="moz"+a,n}var mn={animationend:Fa("Animation","AnimationEnd"),animationiteration:Fa("Animation","AnimationIteration"),animationstart:Fa("Animation","AnimationStart"),transitionrun:Fa("Transition","TransitionRun"),transitionstart:Fa("Transition","TransitionStart"),transitioncancel:Fa("Transition","TransitionCancel"),transitionend:Fa("Transition","TransitionEnd")},Vl={},Vo={};qt&&(Vo=document.createElement("div").style,"AnimationEvent"in window||(delete mn.animationend.animation,delete mn.animationiteration.animation,delete mn.animationstart.animation),"TransitionEvent"in window||delete mn.transitionend.transition);function Ha(e){if(Vl[e])return Vl[e];if(!mn[e])return e;var a=mn[e],n;for(n in a)if(a.hasOwnProperty(n)&&n in Vo)return Vl[e]=a[n];return e}var Xo=Ha("animationend"),Zo=Ha("animationiteration"),Ko=Ha("animationstart"),tp=Ha("transitionrun"),ap=Ha("transitionstart"),np=Ha("transitioncancel"),Qo=Ha("transitionend"),Jo=new Map,Xl="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Xl.push("scrollEnd");function Mt(e,a){Jo.set(e,a),Ua(a,[e])}var ls=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Tt=[],pn=0,Zl=0;function rs(){for(var e=pn,a=Zl=pn=0;a<e;){var n=Tt[a];Tt[a++]=null;var i=Tt[a];Tt[a++]=null;var s=Tt[a];Tt[a++]=null;var l=Tt[a];if(Tt[a++]=null,i!==null&&s!==null){var c=i.pending;c===null?s.next=s:(s.next=c.next,c.next=s),i.pending=s}l!==0&&$o(n,s,l)}}function cs(e,a,n,i){Tt[pn++]=e,Tt[pn++]=a,Tt[pn++]=n,Tt[pn++]=i,Zl|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Kl(e,a,n,i){return cs(e,a,n,i),os(e)}function Ga(e,a){return cs(e,null,null,a),os(e)}function $o(e,a,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,l=e.return;l!==null;)l.childLanes|=n,i=l.alternate,i!==null&&(i.childLanes|=n),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(s=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,s&&a!==null&&(s=31-mt(n),e=l.hiddenUpdates,i=e[s],i===null?e[s]=[a]:i.push(a),a.lane=n|536870912),l):null}function os(e){if(50<Ti)throw Ti=0,sc=null,Error(d(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var yn={};function ip(e,a,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function yt(e,a,n,i){return new ip(e,a,n,i)}function Ql(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Vt(e,a){var n=e.alternate;return n===null?(n=yt(e.tag,a,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=a,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,a=e.dependencies,n.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ed(e,a){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,a=n.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function ds(e,a,n,i,s,l){var c=0;if(i=e,typeof e=="function")Ql(e)&&(c=1);else if(typeof e=="string")c=oy(e,n,V.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case xe:return e=yt(31,n,a,s),e.elementType=xe,e.lanes=l,e;case w:return Pa(n.children,s,l,a);case A:c=8,s|=24;break;case L:return e=yt(12,n,a,s|2),e.elementType=L,e.lanes=l,e;case ee:return e=yt(13,n,a,s),e.elementType=ee,e.lanes=l,e;case oe:return e=yt(19,n,a,s),e.elementType=oe,e.lanes=l,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case F:c=10;break e;case R:c=9;break e;case J:c=11;break e;case Z:c=14;break e;case de:c=16,i=null;break e}c=29,n=Error(d(130,e===null?"null":typeof e,"")),i=null}return a=yt(c,n,a,s),a.elementType=e,a.type=i,a.lanes=l,a}function Pa(e,a,n,i){return e=yt(7,e,i,a),e.lanes=n,e}function Jl(e,a,n){return e=yt(6,e,null,a),e.lanes=n,e}function td(e){var a=yt(18,null,null,0);return a.stateNode=e,a}function $l(e,a,n){return a=yt(4,e.children!==null?e.children:[],e.key,a),a.lanes=n,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var ad=new WeakMap;function Et(e,a){if(typeof e=="object"&&e!==null){var n=ad.get(e);return n!==void 0?n:(a={value:e,source:a,stack:eo(a)},ad.set(e,a),a)}return{value:e,source:a,stack:eo(a)}}var gn=[],xn=0,us=null,ii=0,At=[],_t=0,ma=null,Ut=1,It="";function Xt(e,a){gn[xn++]=ii,gn[xn++]=us,us=e,ii=a}function nd(e,a,n){At[_t++]=Ut,At[_t++]=It,At[_t++]=ma,ma=e;var i=Ut;e=It;var s=32-mt(i)-1;i&=~(1<<s),n+=1;var l=32-mt(a)+s;if(30<l){var c=s-s%5;l=(i&(1<<c)-1).toString(32),i>>=c,s-=c,Ut=1<<32-mt(a)+s|n<<s|i,It=l+e}else Ut=1<<l|n<<s|i,It=e}function er(e){e.return!==null&&(Xt(e,1),nd(e,1,0))}function tr(e){for(;e===us;)us=gn[--xn],gn[xn]=null,ii=gn[--xn],gn[xn]=null;for(;e===ma;)ma=At[--_t],At[_t]=null,It=At[--_t],At[_t]=null,Ut=At[--_t],At[_t]=null}function id(e,a){At[_t++]=Ut,At[_t++]=It,At[_t++]=ma,Ut=a.id,It=a.overflow,ma=e}var $e=null,De=null,ge=!1,pa=null,Ct=!1,ar=Error(d(519));function ya(e){var a=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw si(Et(a,e)),ar}function sd(e){var a=e.stateNode,n=e.type,i=e.memoizedProps;switch(a[Je]=e,a[st]=i,n){case"dialog":he("cancel",a),he("close",a);break;case"iframe":case"object":case"embed":he("load",a);break;case"video":case"audio":for(n=0;n<Ai.length;n++)he(Ai[n],a);break;case"source":he("error",a);break;case"img":case"image":case"link":he("error",a),he("load",a);break;case"details":he("toggle",a);break;case"input":he("invalid",a),xo(a,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":he("invalid",a);break;case"textarea":he("invalid",a),vo(a,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||a.textContent===""+n||i.suppressHydrationWarning===!0||Nh(a.textContent,n)?(i.popover!=null&&(he("beforetoggle",a),he("toggle",a)),i.onScroll!=null&&he("scroll",a),i.onScrollEnd!=null&&he("scrollend",a),i.onClick!=null&&(a.onclick=Yt),a=!0):a=!1,a||ya(e,!0)}function ld(e){for($e=e.return;$e;)switch($e.tag){case 5:case 31:case 13:Ct=!1;return;case 27:case 3:Ct=!0;return;default:$e=$e.return}}function jn(e){if(e!==$e)return!1;if(!ge)return ld(e),ge=!0,!1;var a=e.tag,n;if((n=a!==3&&a!==27)&&((n=a===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||vc(e.type,e.memoizedProps)),n=!n),n&&De&&ya(e),ld(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));De=Rh(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));De=Rh(e)}else a===27?(a=De,ka(e.type)?(e=Tc,Tc=null,De=e):De=a):De=$e?Rt(e.stateNode.nextSibling):null;return!0}function Wa(){De=$e=null,ge=!1}function nr(){var e=pa;return e!==null&&(dt===null?dt=e:dt.push.apply(dt,e),pa=null),e}function si(e){pa===null?pa=[e]:pa.push(e)}var ir=b(null),Ya=null,Zt=null;function ga(e,a,n){q(ir,a._currentValue),a._currentValue=n}function Kt(e){e._currentValue=ir.current,I(ir)}function sr(e,a,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,i!==null&&(i.childLanes|=a)):i!==null&&(i.childLanes&a)!==a&&(i.childLanes|=a),e===n)break;e=e.return}}function lr(e,a,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var l=s.dependencies;if(l!==null){var c=s.child;l=l.firstContext;e:for(;l!==null;){var h=l;l=s;for(var g=0;g<a.length;g++)if(h.context===a[g]){l.lanes|=n,h=l.alternate,h!==null&&(h.lanes|=n),sr(l.return,n,e),i||(c=null);break e}l=h.next}}else if(s.tag===18){if(c=s.return,c===null)throw Error(d(341));c.lanes|=n,l=c.alternate,l!==null&&(l.lanes|=n),sr(c,n,e),c=null}else c=s.child;if(c!==null)c.return=s;else for(c=s;c!==null;){if(c===e){c=null;break}if(s=c.sibling,s!==null){s.return=c.return,c=s;break}c=c.return}s=c}}function vn(e,a,n,i){e=null;for(var s=a,l=!1;s!==null;){if(!l){if((s.flags&524288)!==0)l=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var c=s.alternate;if(c===null)throw Error(d(387));if(c=c.memoizedProps,c!==null){var h=s.type;pt(s.pendingProps.value,c.value)||(e!==null?e.push(h):e=[h])}}else if(s===ye.current){if(c=s.alternate,c===null)throw Error(d(387));c.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Oi):e=[Oi])}s=s.return}e!==null&&lr(a,e,n,i),a.flags|=262144}function hs(e){for(e=e.firstContext;e!==null;){if(!pt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function qa(e){Ya=e,Zt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function et(e){return rd(Ya,e)}function fs(e,a){return Ya===null&&qa(e),rd(e,a)}function rd(e,a){var n=a._currentValue;if(a={context:a,memoizedValue:n,next:null},Zt===null){if(e===null)throw Error(d(308));Zt=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else Zt=Zt.next=a;return n}var sp=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){a.aborted=!0,e.forEach(function(n){return n()})}},lp=r.unstable_scheduleCallback,rp=r.unstable_NormalPriority,We={$$typeof:F,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rr(){return{controller:new sp,data:new Map,refCount:0}}function li(e){e.refCount--,e.refCount===0&&lp(rp,function(){e.controller.abort()})}var ri=null,cr=0,bn=0,Nn=null;function cp(e,a){if(ri===null){var n=ri=[];cr=0,bn=uc(),Nn={status:"pending",value:void 0,then:function(i){n.push(i)}}}return cr++,a.then(cd,cd),a}function cd(){if(--cr===0&&ri!==null){Nn!==null&&(Nn.status="fulfilled");var e=ri;ri=null,bn=0,Nn=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function op(e,a){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=a;for(var s=0;s<n.length;s++)(0,n[s])(a)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var od=D.S;D.S=function(e,a){qu=ht(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&cp(e,a),od!==null&&od(e,a)};var Va=b(null);function or(){var e=Va.current;return e!==null?e:_e.pooledCache}function ms(e,a){a===null?q(Va,Va.current):q(Va,a.pool)}function dd(){var e=or();return e===null?null:{parent:We._currentValue,pool:e}}var Sn=Error(d(460)),dr=Error(d(474)),ps=Error(d(542)),ys={then:function(){}};function ud(e){return e=e.status,e==="fulfilled"||e==="rejected"}function hd(e,a,n){switch(n=e[n],n===void 0?e.push(a):n!==a&&(a.then(Yt,Yt),a=n),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,md(e),e;default:if(typeof a.status=="string")a.then(Yt,Yt);else{if(e=_e,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=a,e.status="pending",e.then(function(i){if(a.status==="pending"){var s=a;s.status="fulfilled",s.value=i}},function(i){if(a.status==="pending"){var s=a;s.status="rejected",s.reason=i}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,md(e),e}throw Za=a,Sn}}function Xa(e){try{var a=e._init;return a(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Za=n,Sn):n}}var Za=null;function fd(){if(Za===null)throw Error(d(459));var e=Za;return Za=null,e}function md(e){if(e===Sn||e===ps)throw Error(d(483))}var wn=null,ci=0;function gs(e){var a=ci;return ci+=1,wn===null&&(wn=[]),hd(wn,e,a)}function oi(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function xs(e,a){throw a.$$typeof===B?Error(d(525)):(e=Object.prototype.toString.call(a),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function pd(e){function a(S,v){if(e){var _=S.deletions;_===null?(S.deletions=[v],S.flags|=16):_.push(v)}}function n(S,v){if(!e)return null;for(;v!==null;)a(S,v),v=v.sibling;return null}function i(S){for(var v=new Map;S!==null;)S.key!==null?v.set(S.key,S):v.set(S.index,S),S=S.sibling;return v}function s(S,v){return S=Vt(S,v),S.index=0,S.sibling=null,S}function l(S,v,_){return S.index=_,e?(_=S.alternate,_!==null?(_=_.index,_<v?(S.flags|=67108866,v):_):(S.flags|=67108866,v)):(S.flags|=1048576,v)}function c(S){return e&&S.alternate===null&&(S.flags|=67108866),S}function h(S,v,_,U){return v===null||v.tag!==6?(v=Jl(_,S.mode,U),v.return=S,v):(v=s(v,_),v.return=S,v)}function g(S,v,_,U){var te=_.type;return te===w?M(S,v,_.props.children,U,_.key):v!==null&&(v.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===de&&Xa(te)===v.type)?(v=s(v,_.props),oi(v,_),v.return=S,v):(v=ds(_.type,_.key,_.props,null,S.mode,U),oi(v,_),v.return=S,v)}function C(S,v,_,U){return v===null||v.tag!==4||v.stateNode.containerInfo!==_.containerInfo||v.stateNode.implementation!==_.implementation?(v=$l(_,S.mode,U),v.return=S,v):(v=s(v,_.children||[]),v.return=S,v)}function M(S,v,_,U,te){return v===null||v.tag!==7?(v=Pa(_,S.mode,U,te),v.return=S,v):(v=s(v,_),v.return=S,v)}function H(S,v,_){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=Jl(""+v,S.mode,_),v.return=S,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case P:return _=ds(v.type,v.key,v.props,null,S.mode,_),oi(_,v),_.return=S,_;case E:return v=$l(v,S.mode,_),v.return=S,v;case de:return v=Xa(v),H(S,v,_)}if(Be(v)||Re(v))return v=Pa(v,S.mode,_,null),v.return=S,v;if(typeof v.then=="function")return H(S,gs(v),_);if(v.$$typeof===F)return H(S,fs(S,v),_);xs(S,v)}return null}function k(S,v,_,U){var te=v!==null?v.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return te!==null?null:h(S,v,""+_,U);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case P:return _.key===te?g(S,v,_,U):null;case E:return _.key===te?C(S,v,_,U):null;case de:return _=Xa(_),k(S,v,_,U)}if(Be(_)||Re(_))return te!==null?null:M(S,v,_,U,null);if(typeof _.then=="function")return k(S,v,gs(_),U);if(_.$$typeof===F)return k(S,v,fs(S,_),U);xs(S,_)}return null}function O(S,v,_,U,te){if(typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint")return S=S.get(_)||null,h(v,S,""+U,te);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case P:return S=S.get(U.key===null?_:U.key)||null,g(v,S,U,te);case E:return S=S.get(U.key===null?_:U.key)||null,C(v,S,U,te);case de:return U=Xa(U),O(S,v,_,U,te)}if(Be(U)||Re(U))return S=S.get(_)||null,M(v,S,U,te,null);if(typeof U.then=="function")return O(S,v,_,gs(U),te);if(U.$$typeof===F)return O(S,v,_,fs(v,U),te);xs(v,U)}return null}function X(S,v,_,U){for(var te=null,je=null,K=v,ce=v=0,pe=null;K!==null&&ce<_.length;ce++){K.index>ce?(pe=K,K=null):pe=K.sibling;var ve=k(S,K,_[ce],U);if(ve===null){K===null&&(K=pe);break}e&&K&&ve.alternate===null&&a(S,K),v=l(ve,v,ce),je===null?te=ve:je.sibling=ve,je=ve,K=pe}if(ce===_.length)return n(S,K),ge&&Xt(S,ce),te;if(K===null){for(;ce<_.length;ce++)K=H(S,_[ce],U),K!==null&&(v=l(K,v,ce),je===null?te=K:je.sibling=K,je=K);return ge&&Xt(S,ce),te}for(K=i(K);ce<_.length;ce++)pe=O(K,S,ce,_[ce],U),pe!==null&&(e&&pe.alternate!==null&&K.delete(pe.key===null?ce:pe.key),v=l(pe,v,ce),je===null?te=pe:je.sibling=pe,je=pe);return e&&K.forEach(function(za){return a(S,za)}),ge&&Xt(S,ce),te}function ae(S,v,_,U){if(_==null)throw Error(d(151));for(var te=null,je=null,K=v,ce=v=0,pe=null,ve=_.next();K!==null&&!ve.done;ce++,ve=_.next()){K.index>ce?(pe=K,K=null):pe=K.sibling;var za=k(S,K,ve.value,U);if(za===null){K===null&&(K=pe);break}e&&K&&za.alternate===null&&a(S,K),v=l(za,v,ce),je===null?te=za:je.sibling=za,je=za,K=pe}if(ve.done)return n(S,K),ge&&Xt(S,ce),te;if(K===null){for(;!ve.done;ce++,ve=_.next())ve=H(S,ve.value,U),ve!==null&&(v=l(ve,v,ce),je===null?te=ve:je.sibling=ve,je=ve);return ge&&Xt(S,ce),te}for(K=i(K);!ve.done;ce++,ve=_.next())ve=O(K,S,ce,ve.value,U),ve!==null&&(e&&ve.alternate!==null&&K.delete(ve.key===null?ce:ve.key),v=l(ve,v,ce),je===null?te=ve:je.sibling=ve,je=ve);return e&&K.forEach(function(vy){return a(S,vy)}),ge&&Xt(S,ce),te}function Ae(S,v,_,U){if(typeof _=="object"&&_!==null&&_.type===w&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case P:e:{for(var te=_.key;v!==null;){if(v.key===te){if(te=_.type,te===w){if(v.tag===7){n(S,v.sibling),U=s(v,_.props.children),U.return=S,S=U;break e}}else if(v.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===de&&Xa(te)===v.type){n(S,v.sibling),U=s(v,_.props),oi(U,_),U.return=S,S=U;break e}n(S,v);break}else a(S,v);v=v.sibling}_.type===w?(U=Pa(_.props.children,S.mode,U,_.key),U.return=S,S=U):(U=ds(_.type,_.key,_.props,null,S.mode,U),oi(U,_),U.return=S,S=U)}return c(S);case E:e:{for(te=_.key;v!==null;){if(v.key===te)if(v.tag===4&&v.stateNode.containerInfo===_.containerInfo&&v.stateNode.implementation===_.implementation){n(S,v.sibling),U=s(v,_.children||[]),U.return=S,S=U;break e}else{n(S,v);break}else a(S,v);v=v.sibling}U=$l(_,S.mode,U),U.return=S,S=U}return c(S);case de:return _=Xa(_),Ae(S,v,_,U)}if(Be(_))return X(S,v,_,U);if(Re(_)){if(te=Re(_),typeof te!="function")throw Error(d(150));return _=te.call(_),ae(S,v,_,U)}if(typeof _.then=="function")return Ae(S,v,gs(_),U);if(_.$$typeof===F)return Ae(S,v,fs(S,_),U);xs(S,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,v!==null&&v.tag===6?(n(S,v.sibling),U=s(v,_),U.return=S,S=U):(n(S,v),U=Jl(_,S.mode,U),U.return=S,S=U),c(S)):n(S,v)}return function(S,v,_,U){try{ci=0;var te=Ae(S,v,_,U);return wn=null,te}catch(K){if(K===Sn||K===ps)throw K;var je=yt(29,K,null,S.mode);return je.lanes=U,je.return=S,je}}}var Ka=pd(!0),yd=pd(!1),xa=!1;function ur(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hr(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ja(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function va(e,a,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(be&2)!==0){var s=i.pending;return s===null?a.next=a:(a.next=s.next,s.next=a),i.pending=a,a=os(e),$o(e,null,n),a}return cs(e,i,a,n),os(e)}function di(e,a,n){if(a=a.updateQueue,a!==null&&(a=a.shared,(n&4194048)!==0)){var i=a.lanes;i&=e.pendingLanes,n|=i,a.lanes=n,lo(e,n)}}function fr(e,a){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var c={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};l===null?s=l=c:l=l.next=c,n=n.next}while(n!==null);l===null?s=l=a:l=l.next=a}else s=l=a;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:l,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=a:e.next=a,n.lastBaseUpdate=a}var mr=!1;function ui(){if(mr){var e=Nn;if(e!==null)throw e}}function hi(e,a,n,i){mr=!1;var s=e.updateQueue;xa=!1;var l=s.firstBaseUpdate,c=s.lastBaseUpdate,h=s.shared.pending;if(h!==null){s.shared.pending=null;var g=h,C=g.next;g.next=null,c===null?l=C:c.next=C,c=g;var M=e.alternate;M!==null&&(M=M.updateQueue,h=M.lastBaseUpdate,h!==c&&(h===null?M.firstBaseUpdate=C:h.next=C,M.lastBaseUpdate=g))}if(l!==null){var H=s.baseState;c=0,M=C=g=null,h=l;do{var k=h.lane&-536870913,O=k!==h.lane;if(O?(me&k)===k:(i&k)===k){k!==0&&k===bn&&(mr=!0),M!==null&&(M=M.next={lane:0,tag:h.tag,payload:h.payload,callback:null,next:null});e:{var X=e,ae=h;k=a;var Ae=n;switch(ae.tag){case 1:if(X=ae.payload,typeof X=="function"){H=X.call(Ae,H,k);break e}H=X;break e;case 3:X.flags=X.flags&-65537|128;case 0:if(X=ae.payload,k=typeof X=="function"?X.call(Ae,H,k):X,k==null)break e;H=j({},H,k);break e;case 2:xa=!0}}k=h.callback,k!==null&&(e.flags|=64,O&&(e.flags|=8192),O=s.callbacks,O===null?s.callbacks=[k]:O.push(k))}else O={lane:k,tag:h.tag,payload:h.payload,callback:h.callback,next:null},M===null?(C=M=O,g=H):M=M.next=O,c|=k;if(h=h.next,h===null){if(h=s.shared.pending,h===null)break;O=h,h=O.next,O.next=null,s.lastBaseUpdate=O,s.shared.pending=null}}while(!0);M===null&&(g=H),s.baseState=g,s.firstBaseUpdate=C,s.lastBaseUpdate=M,l===null&&(s.shared.lanes=0),Ta|=c,e.lanes=c,e.memoizedState=H}}function gd(e,a){if(typeof e!="function")throw Error(d(191,e));e.call(a)}function xd(e,a){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)gd(n[e],a)}var Tn=b(null),js=b(0);function jd(e,a){e=sa,q(js,e),q(Tn,a),sa=e|a.baseLanes}function pr(){q(js,sa),q(Tn,Tn.current)}function yr(){sa=js.current,I(Tn),I(js)}var gt=b(null),kt=null;function ba(e){var a=e.alternate;q(He,He.current&1),q(gt,e),kt===null&&(a===null||Tn.current!==null||a.memoizedState!==null)&&(kt=e)}function gr(e){q(He,He.current),q(gt,e),kt===null&&(kt=e)}function vd(e){e.tag===22?(q(He,He.current),q(gt,e),kt===null&&(kt=e)):Na()}function Na(){q(He,He.current),q(gt,gt.current)}function xt(e){I(gt),kt===e&&(kt=null),I(He)}var He=b(0);function vs(e){for(var a=e;a!==null;){if(a.tag===13){var n=a.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Sc(n)||wc(n)))return a}else if(a.tag===19&&(a.memoizedProps.revealOrder==="forwards"||a.memoizedProps.revealOrder==="backwards"||a.memoizedProps.revealOrder==="unstable_legacy-backwards"||a.memoizedProps.revealOrder==="together")){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var Qt=0,le=null,Te=null,Ye=null,bs=!1,En=!1,Qa=!1,Ns=0,fi=0,An=null,dp=0;function Ue(){throw Error(d(321))}function xr(e,a){if(a===null)return!1;for(var n=0;n<a.length&&n<e.length;n++)if(!pt(e[n],a[n]))return!1;return!0}function jr(e,a,n,i,s,l){return Qt=l,le=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,D.H=e===null||e.memoizedState===null?nu:Mr,Qa=!1,l=n(i,s),Qa=!1,En&&(l=Nd(a,n,i,s)),bd(e),l}function bd(e){D.H=yi;var a=Te!==null&&Te.next!==null;if(Qt=0,Ye=Te=le=null,bs=!1,fi=0,An=null,a)throw Error(d(300));e===null||qe||(e=e.dependencies,e!==null&&hs(e)&&(qe=!0))}function Nd(e,a,n,i){le=e;var s=0;do{if(En&&(An=null),fi=0,En=!1,25<=s)throw Error(d(301));if(s+=1,Ye=Te=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}D.H=iu,l=a(n,i)}while(En);return l}function up(){var e=D.H,a=e.useState()[0];return a=typeof a.then=="function"?mi(a):a,e=e.useState()[0],(Te!==null?Te.memoizedState:null)!==e&&(le.flags|=1024),a}function vr(){var e=Ns!==0;return Ns=0,e}function br(e,a,n){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~n}function Nr(e){if(bs){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}bs=!1}Qt=0,Ye=Te=le=null,En=!1,fi=Ns=0,An=null}function it(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ye===null?le.memoizedState=Ye=e:Ye=Ye.next=e,Ye}function Ge(){if(Te===null){var e=le.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var a=Ye===null?le.memoizedState:Ye.next;if(a!==null)Ye=a,Te=e;else{if(e===null)throw le.alternate===null?Error(d(467)):Error(d(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},Ye===null?le.memoizedState=Ye=e:Ye=Ye.next=e}return Ye}function Ss(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function mi(e){var a=fi;return fi+=1,An===null&&(An=[]),e=hd(An,e,a),a=le,(Ye===null?a.memoizedState:Ye.next)===null&&(a=a.alternate,D.H=a===null||a.memoizedState===null?nu:Mr),e}function ws(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return mi(e);if(e.$$typeof===F)return et(e)}throw Error(d(438,String(e)))}function Sr(e){var a=null,n=le.updateQueue;if(n!==null&&(a=n.memoCache),a==null){var i=le.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(a={data:i.data.map(function(s){return s.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),n===null&&(n=Ss(),le.updateQueue=n),n.memoCache=a,n=a.data[a.index],n===void 0)for(n=a.data[a.index]=Array(e),i=0;i<e;i++)n[i]=Fe;return a.index++,n}function Jt(e,a){return typeof a=="function"?a(e):a}function Ts(e){var a=Ge();return wr(a,Te,e)}function wr(e,a,n){var i=e.queue;if(i===null)throw Error(d(311));i.lastRenderedReducer=n;var s=e.baseQueue,l=i.pending;if(l!==null){if(s!==null){var c=s.next;s.next=l.next,l.next=c}a.baseQueue=s=l,i.pending=null}if(l=e.baseState,s===null)e.memoizedState=l;else{a=s.next;var h=c=null,g=null,C=a,M=!1;do{var H=C.lane&-536870913;if(H!==C.lane?(me&H)===H:(Qt&H)===H){var k=C.revertLane;if(k===0)g!==null&&(g=g.next={lane:0,revertLane:0,gesture:null,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null}),H===bn&&(M=!0);else if((Qt&k)===k){C=C.next,k===bn&&(M=!0);continue}else H={lane:0,revertLane:C.revertLane,gesture:null,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null},g===null?(h=g=H,c=l):g=g.next=H,le.lanes|=k,Ta|=k;H=C.action,Qa&&n(l,H),l=C.hasEagerState?C.eagerState:n(l,H)}else k={lane:H,revertLane:C.revertLane,gesture:C.gesture,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null},g===null?(h=g=k,c=l):g=g.next=k,le.lanes|=H,Ta|=H;C=C.next}while(C!==null&&C!==a);if(g===null?c=l:g.next=h,!pt(l,e.memoizedState)&&(qe=!0,M&&(n=Nn,n!==null)))throw n;e.memoizedState=l,e.baseState=c,e.baseQueue=g,i.lastRenderedState=l}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Tr(e){var a=Ge(),n=a.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,l=a.memoizedState;if(s!==null){n.pending=null;var c=s=s.next;do l=e(l,c.action),c=c.next;while(c!==s);pt(l,a.memoizedState)||(qe=!0),a.memoizedState=l,a.baseQueue===null&&(a.baseState=l),n.lastRenderedState=l}return[l,i]}function Sd(e,a,n){var i=le,s=Ge(),l=ge;if(l){if(n===void 0)throw Error(d(407));n=n()}else n=a();var c=!pt((Te||s).memoizedState,n);if(c&&(s.memoizedState=n,qe=!0),s=s.queue,_r(Ed.bind(null,i,s,e),[e]),s.getSnapshot!==a||c||Ye!==null&&Ye.memoizedState.tag&1){if(i.flags|=2048,_n(9,{destroy:void 0},Td.bind(null,i,s,n,a),null),_e===null)throw Error(d(349));l||(Qt&127)!==0||wd(i,a,n)}return n}function wd(e,a,n){e.flags|=16384,e={getSnapshot:a,value:n},a=le.updateQueue,a===null?(a=Ss(),le.updateQueue=a,a.stores=[e]):(n=a.stores,n===null?a.stores=[e]:n.push(e))}function Td(e,a,n,i){a.value=n,a.getSnapshot=i,Ad(a)&&_d(e)}function Ed(e,a,n){return n(function(){Ad(a)&&_d(e)})}function Ad(e){var a=e.getSnapshot;e=e.value;try{var n=a();return!pt(e,n)}catch{return!0}}function _d(e){var a=Ga(e,2);a!==null&&ut(a,e,2)}function Er(e){var a=it();if(typeof e=="function"){var n=e;if(e=n(),Qa){ua(!0);try{n()}finally{ua(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jt,lastRenderedState:e},a}function Cd(e,a,n,i){return e.baseState=n,wr(e,Te,typeof i=="function"?i:Jt)}function hp(e,a,n,i,s){if(_s(e))throw Error(d(485));if(e=a.action,e!==null){var l={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){l.listeners.push(c)}};D.T!==null?n(!0):l.isTransition=!1,i(l),n=a.pending,n===null?(l.next=a.pending=l,kd(a,l)):(l.next=n.next,a.pending=n.next=l)}}function kd(e,a){var n=a.action,i=a.payload,s=e.state;if(a.isTransition){var l=D.T,c={};D.T=c;try{var h=n(s,i),g=D.S;g!==null&&g(c,h),Rd(e,a,h)}catch(C){Ar(e,a,C)}finally{l!==null&&c.types!==null&&(l.types=c.types),D.T=l}}else try{l=n(s,i),Rd(e,a,l)}catch(C){Ar(e,a,C)}}function Rd(e,a,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Od(e,a,i)},function(i){return Ar(e,a,i)}):Od(e,a,n)}function Od(e,a,n){a.status="fulfilled",a.value=n,Dd(a),e.state=n,a=e.pending,a!==null&&(n=a.next,n===a?e.pending=null:(n=n.next,a.next=n,kd(e,n)))}function Ar(e,a,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do a.status="rejected",a.reason=n,Dd(a),a=a.next;while(a!==i)}e.action=null}function Dd(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function Md(e,a){return a}function zd(e,a){if(ge){var n=_e.formState;if(n!==null){e:{var i=le;if(ge){if(De){t:{for(var s=De,l=Ct;s.nodeType!==8;){if(!l){s=null;break t}if(s=Rt(s.nextSibling),s===null){s=null;break t}}l=s.data,s=l==="F!"||l==="F"?s:null}if(s){De=Rt(s.nextSibling),i=s.data==="F!";break e}}ya(i)}i=!1}i&&(a=n[0])}}return n=it(),n.memoizedState=n.baseState=a,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Md,lastRenderedState:a},n.queue=i,n=eu.bind(null,le,i),i.dispatch=n,i=Er(!1),l=Dr.bind(null,le,!1,i.queue),i=it(),s={state:a,dispatch:null,action:e,pending:null},i.queue=s,n=hp.bind(null,le,s,l,n),s.dispatch=n,i.memoizedState=e,[a,n,!1]}function Ld(e){var a=Ge();return Bd(a,Te,e)}function Bd(e,a,n){if(a=wr(e,a,Md)[0],e=Ts(Jt)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var i=mi(a)}catch(c){throw c===Sn?ps:c}else i=a;a=Ge();var s=a.queue,l=s.dispatch;return n!==a.memoizedState&&(le.flags|=2048,_n(9,{destroy:void 0},fp.bind(null,s,n),null)),[i,l,e]}function fp(e,a){e.action=a}function Ud(e){var a=Ge(),n=Te;if(n!==null)return Bd(a,n,e);Ge(),a=a.memoizedState,n=Ge();var i=n.queue.dispatch;return n.memoizedState=e,[a,i,!1]}function _n(e,a,n,i){return e={tag:e,create:n,deps:i,inst:a,next:null},a=le.updateQueue,a===null&&(a=Ss(),le.updateQueue=a),n=a.lastEffect,n===null?a.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,a.lastEffect=e),e}function Id(){return Ge().memoizedState}function Es(e,a,n,i){var s=it();le.flags|=e,s.memoizedState=_n(1|a,{destroy:void 0},n,i===void 0?null:i)}function As(e,a,n,i){var s=Ge();i=i===void 0?null:i;var l=s.memoizedState.inst;Te!==null&&i!==null&&xr(i,Te.memoizedState.deps)?s.memoizedState=_n(a,l,n,i):(le.flags|=e,s.memoizedState=_n(1|a,l,n,i))}function Fd(e,a){Es(8390656,8,e,a)}function _r(e,a){As(2048,8,e,a)}function mp(e){le.flags|=4;var a=le.updateQueue;if(a===null)a=Ss(),le.updateQueue=a,a.events=[e];else{var n=a.events;n===null?a.events=[e]:n.push(e)}}function Hd(e){var a=Ge().memoizedState;return mp({ref:a,nextImpl:e}),function(){if((be&2)!==0)throw Error(d(440));return a.impl.apply(void 0,arguments)}}function Gd(e,a){return As(4,2,e,a)}function Pd(e,a){return As(4,4,e,a)}function Wd(e,a){if(typeof a=="function"){e=e();var n=a(e);return function(){typeof n=="function"?n():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function Yd(e,a,n){n=n!=null?n.concat([e]):null,As(4,4,Wd.bind(null,a,e),n)}function Cr(){}function qd(e,a){var n=Ge();a=a===void 0?null:a;var i=n.memoizedState;return a!==null&&xr(a,i[1])?i[0]:(n.memoizedState=[e,a],e)}function Vd(e,a){var n=Ge();a=a===void 0?null:a;var i=n.memoizedState;if(a!==null&&xr(a,i[1]))return i[0];if(i=e(),Qa){ua(!0);try{e()}finally{ua(!1)}}return n.memoizedState=[i,a],i}function kr(e,a,n){return n===void 0||(Qt&1073741824)!==0&&(me&261930)===0?e.memoizedState=a:(e.memoizedState=n,e=Xu(),le.lanes|=e,Ta|=e,n)}function Xd(e,a,n,i){return pt(n,a)?n:Tn.current!==null?(e=kr(e,n,i),pt(e,a)||(qe=!0),e):(Qt&42)===0||(Qt&1073741824)!==0&&(me&261930)===0?(qe=!0,e.memoizedState=n):(e=Xu(),le.lanes|=e,Ta|=e,a)}function Zd(e,a,n,i,s){var l=Y.p;Y.p=l!==0&&8>l?l:8;var c=D.T,h={};D.T=h,Dr(e,!1,a,n);try{var g=s(),C=D.S;if(C!==null&&C(h,g),g!==null&&typeof g=="object"&&typeof g.then=="function"){var M=op(g,i);pi(e,a,M,bt(e))}else pi(e,a,i,bt(e))}catch(H){pi(e,a,{then:function(){},status:"rejected",reason:H},bt())}finally{Y.p=l,c!==null&&h.types!==null&&(c.types=h.types),D.T=c}}function pp(){}function Rr(e,a,n,i){if(e.tag!==5)throw Error(d(476));var s=Kd(e).queue;Zd(e,s,a,Q,n===null?pp:function(){return Qd(e),n(i)})}function Kd(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:Q,baseState:Q,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jt,lastRenderedState:Q},next:null};var n={};return a.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jt,lastRenderedState:n},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Qd(e){var a=Kd(e);a.next===null&&(a=e.alternate.memoizedState),pi(e,a.next.queue,{},bt())}function Or(){return et(Oi)}function Jd(){return Ge().memoizedState}function $d(){return Ge().memoizedState}function yp(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var n=bt();e=ja(n);var i=va(a,e,n);i!==null&&(ut(i,a,n),di(i,a,n)),a={cache:rr()},e.payload=a;return}a=a.return}}function gp(e,a,n){var i=bt();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},_s(e)?tu(a,n):(n=Kl(e,a,n,i),n!==null&&(ut(n,e,i),au(n,a,i)))}function eu(e,a,n){var i=bt();pi(e,a,n,i)}function pi(e,a,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(_s(e))tu(a,s);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=a.lastRenderedReducer,l!==null))try{var c=a.lastRenderedState,h=l(c,n);if(s.hasEagerState=!0,s.eagerState=h,pt(h,c))return cs(e,a,s,0),_e===null&&rs(),!1}catch{}if(n=Kl(e,a,s,i),n!==null)return ut(n,e,i),au(n,a,i),!0}return!1}function Dr(e,a,n,i){if(i={lane:2,revertLane:uc(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},_s(e)){if(a)throw Error(d(479))}else a=Kl(e,n,i,2),a!==null&&ut(a,e,2)}function _s(e){var a=e.alternate;return e===le||a!==null&&a===le}function tu(e,a){En=bs=!0;var n=e.pending;n===null?a.next=a:(a.next=n.next,n.next=a),e.pending=a}function au(e,a,n){if((n&4194048)!==0){var i=a.lanes;i&=e.pendingLanes,n|=i,a.lanes=n,lo(e,n)}}var yi={readContext:et,use:ws,useCallback:Ue,useContext:Ue,useEffect:Ue,useImperativeHandle:Ue,useLayoutEffect:Ue,useInsertionEffect:Ue,useMemo:Ue,useReducer:Ue,useRef:Ue,useState:Ue,useDebugValue:Ue,useDeferredValue:Ue,useTransition:Ue,useSyncExternalStore:Ue,useId:Ue,useHostTransitionStatus:Ue,useFormState:Ue,useActionState:Ue,useOptimistic:Ue,useMemoCache:Ue,useCacheRefresh:Ue};yi.useEffectEvent=Ue;var nu={readContext:et,use:ws,useCallback:function(e,a){return it().memoizedState=[e,a===void 0?null:a],e},useContext:et,useEffect:Fd,useImperativeHandle:function(e,a,n){n=n!=null?n.concat([e]):null,Es(4194308,4,Wd.bind(null,a,e),n)},useLayoutEffect:function(e,a){return Es(4194308,4,e,a)},useInsertionEffect:function(e,a){Es(4,2,e,a)},useMemo:function(e,a){var n=it();a=a===void 0?null:a;var i=e();if(Qa){ua(!0);try{e()}finally{ua(!1)}}return n.memoizedState=[i,a],i},useReducer:function(e,a,n){var i=it();if(n!==void 0){var s=n(a);if(Qa){ua(!0);try{n(a)}finally{ua(!1)}}}else s=a;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=gp.bind(null,le,e),[i.memoizedState,e]},useRef:function(e){var a=it();return e={current:e},a.memoizedState=e},useState:function(e){e=Er(e);var a=e.queue,n=eu.bind(null,le,a);return a.dispatch=n,[e.memoizedState,n]},useDebugValue:Cr,useDeferredValue:function(e,a){var n=it();return kr(n,e,a)},useTransition:function(){var e=Er(!1);return e=Zd.bind(null,le,e.queue,!0,!1),it().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,n){var i=le,s=it();if(ge){if(n===void 0)throw Error(d(407));n=n()}else{if(n=a(),_e===null)throw Error(d(349));(me&127)!==0||wd(i,a,n)}s.memoizedState=n;var l={value:n,getSnapshot:a};return s.queue=l,Fd(Ed.bind(null,i,l,e),[e]),i.flags|=2048,_n(9,{destroy:void 0},Td.bind(null,i,l,n,a),null),n},useId:function(){var e=it(),a=_e.identifierPrefix;if(ge){var n=It,i=Ut;n=(i&~(1<<32-mt(i)-1)).toString(32)+n,a="_"+a+"R_"+n,n=Ns++,0<n&&(a+="H"+n.toString(32)),a+="_"}else n=dp++,a="_"+a+"r_"+n.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:Or,useFormState:zd,useActionState:zd,useOptimistic:function(e){var a=it();a.memoizedState=a.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=n,a=Dr.bind(null,le,!0,n),n.dispatch=a,[e,a]},useMemoCache:Sr,useCacheRefresh:function(){return it().memoizedState=yp.bind(null,le)},useEffectEvent:function(e){var a=it(),n={impl:e};return a.memoizedState=n,function(){if((be&2)!==0)throw Error(d(440));return n.impl.apply(void 0,arguments)}}},Mr={readContext:et,use:ws,useCallback:qd,useContext:et,useEffect:_r,useImperativeHandle:Yd,useInsertionEffect:Gd,useLayoutEffect:Pd,useMemo:Vd,useReducer:Ts,useRef:Id,useState:function(){return Ts(Jt)},useDebugValue:Cr,useDeferredValue:function(e,a){var n=Ge();return Xd(n,Te.memoizedState,e,a)},useTransition:function(){var e=Ts(Jt)[0],a=Ge().memoizedState;return[typeof e=="boolean"?e:mi(e),a]},useSyncExternalStore:Sd,useId:Jd,useHostTransitionStatus:Or,useFormState:Ld,useActionState:Ld,useOptimistic:function(e,a){var n=Ge();return Cd(n,Te,e,a)},useMemoCache:Sr,useCacheRefresh:$d};Mr.useEffectEvent=Hd;var iu={readContext:et,use:ws,useCallback:qd,useContext:et,useEffect:_r,useImperativeHandle:Yd,useInsertionEffect:Gd,useLayoutEffect:Pd,useMemo:Vd,useReducer:Tr,useRef:Id,useState:function(){return Tr(Jt)},useDebugValue:Cr,useDeferredValue:function(e,a){var n=Ge();return Te===null?kr(n,e,a):Xd(n,Te.memoizedState,e,a)},useTransition:function(){var e=Tr(Jt)[0],a=Ge().memoizedState;return[typeof e=="boolean"?e:mi(e),a]},useSyncExternalStore:Sd,useId:Jd,useHostTransitionStatus:Or,useFormState:Ud,useActionState:Ud,useOptimistic:function(e,a){var n=Ge();return Te!==null?Cd(n,Te,e,a):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Sr,useCacheRefresh:$d};iu.useEffectEvent=Hd;function zr(e,a,n,i){a=e.memoizedState,n=n(i,a),n=n==null?a:j({},a,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Lr={enqueueSetState:function(e,a,n){e=e._reactInternals;var i=bt(),s=ja(i);s.payload=a,n!=null&&(s.callback=n),a=va(e,s,i),a!==null&&(ut(a,e,i),di(a,e,i))},enqueueReplaceState:function(e,a,n){e=e._reactInternals;var i=bt(),s=ja(i);s.tag=1,s.payload=a,n!=null&&(s.callback=n),a=va(e,s,i),a!==null&&(ut(a,e,i),di(a,e,i))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var n=bt(),i=ja(n);i.tag=2,a!=null&&(i.callback=a),a=va(e,i,n),a!==null&&(ut(a,e,n),di(a,e,n))}};function su(e,a,n,i,s,l,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,l,c):a.prototype&&a.prototype.isPureReactComponent?!ai(n,i)||!ai(s,l):!0}function lu(e,a,n,i){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(n,i),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(n,i),a.state!==e&&Lr.enqueueReplaceState(a,a.state,null)}function Ja(e,a){var n=a;if("ref"in a){n={};for(var i in a)i!=="ref"&&(n[i]=a[i])}if(e=e.defaultProps){n===a&&(n=j({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function ru(e){ls(e)}function cu(e){console.error(e)}function ou(e){ls(e)}function Cs(e,a){try{var n=e.onUncaughtError;n(a.value,{componentStack:a.stack})}catch(i){setTimeout(function(){throw i})}}function du(e,a,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Br(e,a,n){return n=ja(n),n.tag=3,n.payload={element:null},n.callback=function(){Cs(e,a)},n}function uu(e){return e=ja(e),e.tag=3,e}function hu(e,a,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var l=i.value;e.payload=function(){return s(l)},e.callback=function(){du(a,n,i)}}var c=n.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(e.callback=function(){du(a,n,i),typeof s!="function"&&(Ea===null?Ea=new Set([this]):Ea.add(this));var h=i.stack;this.componentDidCatch(i.value,{componentStack:h!==null?h:""})})}function xp(e,a,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(a=n.alternate,a!==null&&vn(a,n,s,!0),n=gt.current,n!==null){switch(n.tag){case 31:case 13:return kt===null?Hs():n.alternate===null&&Ie===0&&(Ie=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===ys?n.flags|=16384:(a=n.updateQueue,a===null?n.updateQueue=new Set([i]):a.add(i),cc(e,i,s)),!1;case 22:return n.flags|=65536,i===ys?n.flags|=16384:(a=n.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=a):(n=a.retryQueue,n===null?a.retryQueue=new Set([i]):n.add(i)),cc(e,i,s)),!1}throw Error(d(435,n.tag))}return cc(e,i,s),Hs(),!1}if(ge)return a=gt.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=s,i!==ar&&(e=Error(d(422),{cause:i}),si(Et(e,n)))):(i!==ar&&(a=Error(d(423),{cause:i}),si(Et(a,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Et(i,n),s=Br(e.stateNode,i,s),fr(e,s),Ie!==4&&(Ie=2)),!1;var l=Error(d(520),{cause:i});if(l=Et(l,n),wi===null?wi=[l]:wi.push(l),Ie!==4&&(Ie=2),a===null)return!0;i=Et(i,n),n=a;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=Br(n.stateNode,i,e),fr(n,e),!1;case 1:if(a=n.type,l=n.stateNode,(n.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(Ea===null||!Ea.has(l))))return n.flags|=65536,s&=-s,n.lanes|=s,s=uu(s),hu(s,e,n,i),fr(n,s),!1}n=n.return}while(n!==null);return!1}var Ur=Error(d(461)),qe=!1;function tt(e,a,n,i){a.child=e===null?yd(a,null,n,i):Ka(a,e.child,n,i)}function fu(e,a,n,i,s){n=n.render;var l=a.ref;if("ref"in i){var c={};for(var h in i)h!=="ref"&&(c[h]=i[h])}else c=i;return qa(a),i=jr(e,a,n,c,l,s),h=vr(),e!==null&&!qe?(br(e,a,s),$t(e,a,s)):(ge&&h&&er(a),a.flags|=1,tt(e,a,i,s),a.child)}function mu(e,a,n,i,s){if(e===null){var l=n.type;return typeof l=="function"&&!Ql(l)&&l.defaultProps===void 0&&n.compare===null?(a.tag=15,a.type=l,pu(e,a,l,i,s)):(e=ds(n.type,null,i,a,a.mode,s),e.ref=a.ref,e.return=a,a.child=e)}if(l=e.child,!qr(e,s)){var c=l.memoizedProps;if(n=n.compare,n=n!==null?n:ai,n(c,i)&&e.ref===a.ref)return $t(e,a,s)}return a.flags|=1,e=Vt(l,i),e.ref=a.ref,e.return=a,a.child=e}function pu(e,a,n,i,s){if(e!==null){var l=e.memoizedProps;if(ai(l,i)&&e.ref===a.ref)if(qe=!1,a.pendingProps=i=l,qr(e,s))(e.flags&131072)!==0&&(qe=!0);else return a.lanes=e.lanes,$t(e,a,s)}return Ir(e,a,n,i,s)}function yu(e,a,n,i){var s=i.children,l=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((a.flags&128)!==0){if(l=l!==null?l.baseLanes|n:n,e!==null){for(i=a.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~l}else i=0,a.child=null;return gu(e,a,l,n,i)}if((n&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&ms(a,l!==null?l.cachePool:null),l!==null?jd(a,l):pr(),vd(a);else return i=a.lanes=536870912,gu(e,a,l!==null?l.baseLanes|n:n,n,i)}else l!==null?(ms(a,l.cachePool),jd(a,l),Na(),a.memoizedState=null):(e!==null&&ms(a,null),pr(),Na());return tt(e,a,s,n),a.child}function gi(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function gu(e,a,n,i,s){var l=or();return l=l===null?null:{parent:We._currentValue,pool:l},a.memoizedState={baseLanes:n,cachePool:l},e!==null&&ms(a,null),pr(),vd(a),e!==null&&vn(e,a,i,!0),a.childLanes=s,null}function ks(e,a){return a=Os({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function xu(e,a,n){return Ka(a,e.child,null,n),e=ks(a,a.pendingProps),e.flags|=2,xt(a),a.memoizedState=null,e}function jp(e,a,n){var i=a.pendingProps,s=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(ge){if(i.mode==="hidden")return e=ks(a,i),a.lanes=536870912,gi(null,e);if(gr(a),(e=De)?(e=kh(e,Ct),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:ma!==null?{id:Ut,overflow:It}:null,retryLane:536870912,hydrationErrors:null},n=td(e),n.return=a,a.child=n,$e=a,De=null)):e=null,e===null)throw ya(a);return a.lanes=536870912,null}return ks(a,i)}var l=e.memoizedState;if(l!==null){var c=l.dehydrated;if(gr(a),s)if(a.flags&256)a.flags&=-257,a=xu(e,a,n);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(d(558));else if(qe||vn(e,a,n,!1),s=(n&e.childLanes)!==0,qe||s){if(i=_e,i!==null&&(c=ro(i,n),c!==0&&c!==l.retryLane))throw l.retryLane=c,Ga(e,c),ut(i,e,c),Ur;Hs(),a=xu(e,a,n)}else e=l.treeContext,De=Rt(c.nextSibling),$e=a,ge=!0,pa=null,Ct=!1,e!==null&&id(a,e),a=ks(a,i),a.flags|=4096;return a}return e=Vt(e.child,{mode:i.mode,children:i.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Rs(e,a){var n=a.ref;if(n===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(d(284));(e===null||e.ref!==n)&&(a.flags|=4194816)}}function Ir(e,a,n,i,s){return qa(a),n=jr(e,a,n,i,void 0,s),i=vr(),e!==null&&!qe?(br(e,a,s),$t(e,a,s)):(ge&&i&&er(a),a.flags|=1,tt(e,a,n,s),a.child)}function ju(e,a,n,i,s,l){return qa(a),a.updateQueue=null,n=Nd(a,i,n,s),bd(e),i=vr(),e!==null&&!qe?(br(e,a,l),$t(e,a,l)):(ge&&i&&er(a),a.flags|=1,tt(e,a,n,l),a.child)}function vu(e,a,n,i,s){if(qa(a),a.stateNode===null){var l=yn,c=n.contextType;typeof c=="object"&&c!==null&&(l=et(c)),l=new n(i,l),a.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Lr,a.stateNode=l,l._reactInternals=a,l=a.stateNode,l.props=i,l.state=a.memoizedState,l.refs={},ur(a),c=n.contextType,l.context=typeof c=="object"&&c!==null?et(c):yn,l.state=a.memoizedState,c=n.getDerivedStateFromProps,typeof c=="function"&&(zr(a,n,c,i),l.state=a.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(c=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),c!==l.state&&Lr.enqueueReplaceState(l,l.state,null),hi(a,i,l,s),ui(),l.state=a.memoizedState),typeof l.componentDidMount=="function"&&(a.flags|=4194308),i=!0}else if(e===null){l=a.stateNode;var h=a.memoizedProps,g=Ja(n,h);l.props=g;var C=l.context,M=n.contextType;c=yn,typeof M=="object"&&M!==null&&(c=et(M));var H=n.getDerivedStateFromProps;M=typeof H=="function"||typeof l.getSnapshotBeforeUpdate=="function",h=a.pendingProps!==h,M||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(h||C!==c)&&lu(a,l,i,c),xa=!1;var k=a.memoizedState;l.state=k,hi(a,i,l,s),ui(),C=a.memoizedState,h||k!==C||xa?(typeof H=="function"&&(zr(a,n,H,i),C=a.memoizedState),(g=xa||su(a,n,g,i,k,C,c))?(M||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(a.flags|=4194308)):(typeof l.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=i,a.memoizedState=C),l.props=i,l.state=C,l.context=c,i=g):(typeof l.componentDidMount=="function"&&(a.flags|=4194308),i=!1)}else{l=a.stateNode,hr(e,a),c=a.memoizedProps,M=Ja(n,c),l.props=M,H=a.pendingProps,k=l.context,C=n.contextType,g=yn,typeof C=="object"&&C!==null&&(g=et(C)),h=n.getDerivedStateFromProps,(C=typeof h=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(c!==H||k!==g)&&lu(a,l,i,g),xa=!1,k=a.memoizedState,l.state=k,hi(a,i,l,s),ui();var O=a.memoizedState;c!==H||k!==O||xa||e!==null&&e.dependencies!==null&&hs(e.dependencies)?(typeof h=="function"&&(zr(a,n,h,i),O=a.memoizedState),(M=xa||su(a,n,M,i,k,O,g)||e!==null&&e.dependencies!==null&&hs(e.dependencies))?(C||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(i,O,g),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(i,O,g)),typeof l.componentDidUpdate=="function"&&(a.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof l.componentDidUpdate!="function"||c===e.memoizedProps&&k===e.memoizedState||(a.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&k===e.memoizedState||(a.flags|=1024),a.memoizedProps=i,a.memoizedState=O),l.props=i,l.state=O,l.context=g,i=M):(typeof l.componentDidUpdate!="function"||c===e.memoizedProps&&k===e.memoizedState||(a.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&k===e.memoizedState||(a.flags|=1024),i=!1)}return l=i,Rs(e,a),i=(a.flags&128)!==0,l||i?(l=a.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:l.render(),a.flags|=1,e!==null&&i?(a.child=Ka(a,e.child,null,s),a.child=Ka(a,null,n,s)):tt(e,a,n,s),a.memoizedState=l.state,e=a.child):e=$t(e,a,s),e}function bu(e,a,n,i){return Wa(),a.flags|=256,tt(e,a,n,i),a.child}var Fr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Hr(e){return{baseLanes:e,cachePool:dd()}}function Gr(e,a,n){return e=e!==null?e.childLanes&~n:0,a&&(e|=vt),e}function Nu(e,a,n){var i=a.pendingProps,s=!1,l=(a.flags&128)!==0,c;if((c=l)||(c=e!==null&&e.memoizedState===null?!1:(He.current&2)!==0),c&&(s=!0,a.flags&=-129),c=(a.flags&32)!==0,a.flags&=-33,e===null){if(ge){if(s?ba(a):Na(),(e=De)?(e=kh(e,Ct),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:ma!==null?{id:Ut,overflow:It}:null,retryLane:536870912,hydrationErrors:null},n=td(e),n.return=a,a.child=n,$e=a,De=null)):e=null,e===null)throw ya(a);return wc(e)?a.lanes=32:a.lanes=536870912,null}var h=i.children;return i=i.fallback,s?(Na(),s=a.mode,h=Os({mode:"hidden",children:h},s),i=Pa(i,s,n,null),h.return=a,i.return=a,h.sibling=i,a.child=h,i=a.child,i.memoizedState=Hr(n),i.childLanes=Gr(e,c,n),a.memoizedState=Fr,gi(null,i)):(ba(a),Pr(a,h))}var g=e.memoizedState;if(g!==null&&(h=g.dehydrated,h!==null)){if(l)a.flags&256?(ba(a),a.flags&=-257,a=Wr(e,a,n)):a.memoizedState!==null?(Na(),a.child=e.child,a.flags|=128,a=null):(Na(),h=i.fallback,s=a.mode,i=Os({mode:"visible",children:i.children},s),h=Pa(h,s,n,null),h.flags|=2,i.return=a,h.return=a,i.sibling=h,a.child=i,Ka(a,e.child,null,n),i=a.child,i.memoizedState=Hr(n),i.childLanes=Gr(e,c,n),a.memoizedState=Fr,a=gi(null,i));else if(ba(a),wc(h)){if(c=h.nextSibling&&h.nextSibling.dataset,c)var C=c.dgst;c=C,i=Error(d(419)),i.stack="",i.digest=c,si({value:i,source:null,stack:null}),a=Wr(e,a,n)}else if(qe||vn(e,a,n,!1),c=(n&e.childLanes)!==0,qe||c){if(c=_e,c!==null&&(i=ro(c,n),i!==0&&i!==g.retryLane))throw g.retryLane=i,Ga(e,i),ut(c,e,i),Ur;Sc(h)||Hs(),a=Wr(e,a,n)}else Sc(h)?(a.flags|=192,a.child=e.child,a=null):(e=g.treeContext,De=Rt(h.nextSibling),$e=a,ge=!0,pa=null,Ct=!1,e!==null&&id(a,e),a=Pr(a,i.children),a.flags|=4096);return a}return s?(Na(),h=i.fallback,s=a.mode,g=e.child,C=g.sibling,i=Vt(g,{mode:"hidden",children:i.children}),i.subtreeFlags=g.subtreeFlags&65011712,C!==null?h=Vt(C,h):(h=Pa(h,s,n,null),h.flags|=2),h.return=a,i.return=a,i.sibling=h,a.child=i,gi(null,i),i=a.child,h=e.child.memoizedState,h===null?h=Hr(n):(s=h.cachePool,s!==null?(g=We._currentValue,s=s.parent!==g?{parent:g,pool:g}:s):s=dd(),h={baseLanes:h.baseLanes|n,cachePool:s}),i.memoizedState=h,i.childLanes=Gr(e,c,n),a.memoizedState=Fr,gi(e.child,i)):(ba(a),n=e.child,e=n.sibling,n=Vt(n,{mode:"visible",children:i.children}),n.return=a,n.sibling=null,e!==null&&(c=a.deletions,c===null?(a.deletions=[e],a.flags|=16):c.push(e)),a.child=n,a.memoizedState=null,n)}function Pr(e,a){return a=Os({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Os(e,a){return e=yt(22,e,null,a),e.lanes=0,e}function Wr(e,a,n){return Ka(a,e.child,null,n),e=Pr(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function Su(e,a,n){e.lanes|=a;var i=e.alternate;i!==null&&(i.lanes|=a),sr(e.return,a,n)}function Yr(e,a,n,i,s,l){var c=e.memoizedState;c===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:l}:(c.isBackwards=a,c.rendering=null,c.renderingStartTime=0,c.last=i,c.tail=n,c.tailMode=s,c.treeForkCount=l)}function wu(e,a,n){var i=a.pendingProps,s=i.revealOrder,l=i.tail;i=i.children;var c=He.current,h=(c&2)!==0;if(h?(c=c&1|2,a.flags|=128):c&=1,q(He,c),tt(e,a,i,n),i=ge?ii:0,!h&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Su(e,n,a);else if(e.tag===19)Su(e,n,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"forwards":for(n=a.child,s=null;n!==null;)e=n.alternate,e!==null&&vs(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=a.child,a.child=null):(s=n.sibling,n.sibling=null),Yr(a,!1,s,n,l,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,s=a.child,a.child=null;s!==null;){if(e=s.alternate,e!==null&&vs(e)===null){a.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Yr(a,!0,n,null,l,i);break;case"together":Yr(a,!1,null,null,void 0,i);break;default:a.memoizedState=null}return a.child}function $t(e,a,n){if(e!==null&&(a.dependencies=e.dependencies),Ta|=a.lanes,(n&a.childLanes)===0)if(e!==null){if(vn(e,a,n,!1),(n&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(d(153));if(a.child!==null){for(e=a.child,n=Vt(e,e.pendingProps),a.child=n,n.return=a;e.sibling!==null;)e=e.sibling,n=n.sibling=Vt(e,e.pendingProps),n.return=a;n.sibling=null}return a.child}function qr(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&hs(e)))}function vp(e,a,n){switch(a.tag){case 3:Qe(a,a.stateNode.containerInfo),ga(a,We,e.memoizedState.cache),Wa();break;case 27:case 5:Pn(a);break;case 4:Qe(a,a.stateNode.containerInfo);break;case 10:ga(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,gr(a),null;break;case 13:var i=a.memoizedState;if(i!==null)return i.dehydrated!==null?(ba(a),a.flags|=128,null):(n&a.child.childLanes)!==0?Nu(e,a,n):(ba(a),e=$t(e,a,n),e!==null?e.sibling:null);ba(a);break;case 19:var s=(e.flags&128)!==0;if(i=(n&a.childLanes)!==0,i||(vn(e,a,n,!1),i=(n&a.childLanes)!==0),s){if(i)return wu(e,a,n);a.flags|=128}if(s=a.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),q(He,He.current),i)break;return null;case 22:return a.lanes=0,yu(e,a,n,a.pendingProps);case 24:ga(a,We,e.memoizedState.cache)}return $t(e,a,n)}function Tu(e,a,n){if(e!==null)if(e.memoizedProps!==a.pendingProps)qe=!0;else{if(!qr(e,n)&&(a.flags&128)===0)return qe=!1,vp(e,a,n);qe=(e.flags&131072)!==0}else qe=!1,ge&&(a.flags&1048576)!==0&&nd(a,ii,a.index);switch(a.lanes=0,a.tag){case 16:e:{var i=a.pendingProps;if(e=Xa(a.elementType),a.type=e,typeof e=="function")Ql(e)?(i=Ja(e,i),a.tag=1,a=vu(null,a,e,i,n)):(a.tag=0,a=Ir(null,a,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===J){a.tag=11,a=fu(null,a,e,i,n);break e}else if(s===Z){a.tag=14,a=mu(null,a,e,i,n);break e}}throw a=Ce(e)||e,Error(d(306,a,""))}}return a;case 0:return Ir(e,a,a.type,a.pendingProps,n);case 1:return i=a.type,s=Ja(i,a.pendingProps),vu(e,a,i,s,n);case 3:e:{if(Qe(a,a.stateNode.containerInfo),e===null)throw Error(d(387));i=a.pendingProps;var l=a.memoizedState;s=l.element,hr(e,a),hi(a,i,null,n);var c=a.memoizedState;if(i=c.cache,ga(a,We,i),i!==l.cache&&lr(a,[We],n,!0),ui(),i=c.element,l.isDehydrated)if(l={element:i,isDehydrated:!1,cache:c.cache},a.updateQueue.baseState=l,a.memoizedState=l,a.flags&256){a=bu(e,a,i,n);break e}else if(i!==s){s=Et(Error(d(424)),a),si(s),a=bu(e,a,i,n);break e}else for(e=a.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,De=Rt(e.firstChild),$e=a,ge=!0,pa=null,Ct=!0,n=yd(a,null,i,n),a.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Wa(),i===s){a=$t(e,a,n);break e}tt(e,a,i,n)}a=a.child}return a;case 26:return Rs(e,a),e===null?(n=Lh(a.type,null,a.pendingProps,null))?a.memoizedState=n:ge||(n=a.type,e=a.pendingProps,i=Xs(re.current).createElement(n),i[Je]=a,i[st]=e,at(i,n,e),Ze(i),a.stateNode=i):a.memoizedState=Lh(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return Pn(a),e===null&&ge&&(i=a.stateNode=Dh(a.type,a.pendingProps,re.current),$e=a,Ct=!0,s=De,ka(a.type)?(Tc=s,De=Rt(i.firstChild)):De=s),tt(e,a,a.pendingProps.children,n),Rs(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&ge&&((s=i=De)&&(i=Kp(i,a.type,a.pendingProps,Ct),i!==null?(a.stateNode=i,$e=a,De=Rt(i.firstChild),Ct=!1,s=!0):s=!1),s||ya(a)),Pn(a),s=a.type,l=a.pendingProps,c=e!==null?e.memoizedProps:null,i=l.children,vc(s,l)?i=null:c!==null&&vc(s,c)&&(a.flags|=32),a.memoizedState!==null&&(s=jr(e,a,up,null,null,n),Oi._currentValue=s),Rs(e,a),tt(e,a,i,n),a.child;case 6:return e===null&&ge&&((e=n=De)&&(n=Qp(n,a.pendingProps,Ct),n!==null?(a.stateNode=n,$e=a,De=null,e=!0):e=!1),e||ya(a)),null;case 13:return Nu(e,a,n);case 4:return Qe(a,a.stateNode.containerInfo),i=a.pendingProps,e===null?a.child=Ka(a,null,i,n):tt(e,a,i,n),a.child;case 11:return fu(e,a,a.type,a.pendingProps,n);case 7:return tt(e,a,a.pendingProps,n),a.child;case 8:return tt(e,a,a.pendingProps.children,n),a.child;case 12:return tt(e,a,a.pendingProps.children,n),a.child;case 10:return i=a.pendingProps,ga(a,a.type,i.value),tt(e,a,i.children,n),a.child;case 9:return s=a.type._context,i=a.pendingProps.children,qa(a),s=et(s),i=i(s),a.flags|=1,tt(e,a,i,n),a.child;case 14:return mu(e,a,a.type,a.pendingProps,n);case 15:return pu(e,a,a.type,a.pendingProps,n);case 19:return wu(e,a,n);case 31:return jp(e,a,n);case 22:return yu(e,a,n,a.pendingProps);case 24:return qa(a),i=et(We),e===null?(s=or(),s===null&&(s=_e,l=rr(),s.pooledCache=l,l.refCount++,l!==null&&(s.pooledCacheLanes|=n),s=l),a.memoizedState={parent:i,cache:s},ur(a),ga(a,We,s)):((e.lanes&n)!==0&&(hr(e,a),hi(a,null,null,n),ui()),s=e.memoizedState,l=a.memoizedState,s.parent!==i?(s={parent:i,cache:i},a.memoizedState=s,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=s),ga(a,We,i)):(i=l.cache,ga(a,We,i),i!==s.cache&&lr(a,[We],n,!0))),tt(e,a,a.pendingProps.children,n),a.child;case 29:throw a.pendingProps}throw Error(d(156,a.tag))}function ea(e){e.flags|=4}function Vr(e,a,n,i,s){if((a=(e.mode&32)!==0)&&(a=!1),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(Ju())e.flags|=8192;else throw Za=ys,dr}else e.flags&=-16777217}function Eu(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Hh(a))if(Ju())e.flags|=8192;else throw Za=ys,dr}function Ds(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?io():536870912,e.lanes|=a,On|=a)}function xi(e,a){if(!ge)switch(e.tailMode){case"hidden":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Me(e){var a=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(a)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,a}function bp(e,a,n){var i=a.pendingProps;switch(tr(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Me(a),null;case 1:return Me(a),null;case 3:return n=a.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),a.memoizedState.cache!==i&&(a.flags|=2048),Kt(We),Oe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(jn(a)?ea(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,nr())),Me(a),null;case 26:var s=a.type,l=a.memoizedState;return e===null?(ea(a),l!==null?(Me(a),Eu(a,l)):(Me(a),Vr(a,s,null,i,n))):l?l!==e.memoizedState?(ea(a),Me(a),Eu(a,l)):(Me(a),a.flags&=-16777217):(e=e.memoizedProps,e!==i&&ea(a),Me(a),Vr(a,s,e,i,n)),null;case 27:if(Wi(a),n=re.current,s=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&ea(a);else{if(!i){if(a.stateNode===null)throw Error(d(166));return Me(a),null}e=V.current,jn(a)?sd(a):(e=Dh(s,i,n),a.stateNode=e,ea(a))}return Me(a),null;case 5:if(Wi(a),s=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&ea(a);else{if(!i){if(a.stateNode===null)throw Error(d(166));return Me(a),null}if(l=V.current,jn(a))sd(a);else{var c=Xs(re.current);switch(l){case 1:l=c.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:l=c.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":l=c.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":l=c.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":l=c.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof i.is=="string"?c.createElement("select",{is:i.is}):c.createElement("select"),i.multiple?l.multiple=!0:i.size&&(l.size=i.size);break;default:l=typeof i.is=="string"?c.createElement(s,{is:i.is}):c.createElement(s)}}l[Je]=a,l[st]=i;e:for(c=a.child;c!==null;){if(c.tag===5||c.tag===6)l.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===a)break e;for(;c.sibling===null;){if(c.return===null||c.return===a)break e;c=c.return}c.sibling.return=c.return,c=c.sibling}a.stateNode=l;e:switch(at(l,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&ea(a)}}return Me(a),Vr(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,n),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==i&&ea(a);else{if(typeof i!="string"&&a.stateNode===null)throw Error(d(166));if(e=re.current,jn(a)){if(e=a.stateNode,n=a.memoizedProps,i=null,s=$e,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[Je]=a,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Nh(e.nodeValue,n)),e||ya(a,!0)}else e=Xs(e).createTextNode(i),e[Je]=a,a.stateNode=e}return Me(a),null;case 31:if(n=a.memoizedState,e===null||e.memoizedState!==null){if(i=jn(a),n!==null){if(e===null){if(!i)throw Error(d(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[Je]=a}else Wa(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Me(a),e=!1}else n=nr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return a.flags&256?(xt(a),a):(xt(a),null);if((a.flags&128)!==0)throw Error(d(558))}return Me(a),null;case 13:if(i=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=jn(a),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(d(318));if(s=a.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(d(317));s[Je]=a}else Wa(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Me(a),s=!1}else s=nr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return a.flags&256?(xt(a),a):(xt(a),null)}return xt(a),(a.flags&128)!==0?(a.lanes=n,a):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=a.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==s&&(i.flags|=2048)),n!==e&&n&&(a.child.flags|=8192),Ds(a,a.updateQueue),Me(a),null);case 4:return Oe(),e===null&&pc(a.stateNode.containerInfo),Me(a),null;case 10:return Kt(a.type),Me(a),null;case 19:if(I(He),i=a.memoizedState,i===null)return Me(a),null;if(s=(a.flags&128)!==0,l=i.rendering,l===null)if(s)xi(i,!1);else{if(Ie!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(l=vs(e),l!==null){for(a.flags|=128,xi(i,!1),e=l.updateQueue,a.updateQueue=e,Ds(a,e),a.subtreeFlags=0,e=n,n=a.child;n!==null;)ed(n,e),n=n.sibling;return q(He,He.current&1|2),ge&&Xt(a,i.treeForkCount),a.child}e=e.sibling}i.tail!==null&&ht()>Us&&(a.flags|=128,s=!0,xi(i,!1),a.lanes=4194304)}else{if(!s)if(e=vs(l),e!==null){if(a.flags|=128,s=!0,e=e.updateQueue,a.updateQueue=e,Ds(a,e),xi(i,!0),i.tail===null&&i.tailMode==="hidden"&&!l.alternate&&!ge)return Me(a),null}else 2*ht()-i.renderingStartTime>Us&&n!==536870912&&(a.flags|=128,s=!0,xi(i,!1),a.lanes=4194304);i.isBackwards?(l.sibling=a.child,a.child=l):(e=i.last,e!==null?e.sibling=l:a.child=l,i.last=l)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=ht(),e.sibling=null,n=He.current,q(He,s?n&1|2:n&1),ge&&Xt(a,i.treeForkCount),e):(Me(a),null);case 22:case 23:return xt(a),yr(),i=a.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(a.flags|=8192):i&&(a.flags|=8192),i?(n&536870912)!==0&&(a.flags&128)===0&&(Me(a),a.subtreeFlags&6&&(a.flags|=8192)):Me(a),n=a.updateQueue,n!==null&&Ds(a,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==n&&(a.flags|=2048),e!==null&&I(Va),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),a.memoizedState.cache!==n&&(a.flags|=2048),Kt(We),Me(a),null;case 25:return null;case 30:return null}throw Error(d(156,a.tag))}function Np(e,a){switch(tr(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return Kt(We),Oe(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return Wi(a),null;case 31:if(a.memoizedState!==null){if(xt(a),a.alternate===null)throw Error(d(340));Wa()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(xt(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(d(340));Wa()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return I(He),null;case 4:return Oe(),null;case 10:return Kt(a.type),null;case 22:case 23:return xt(a),yr(),e!==null&&I(Va),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return Kt(We),null;case 25:return null;default:return null}}function Au(e,a){switch(tr(a),a.tag){case 3:Kt(We),Oe();break;case 26:case 27:case 5:Wi(a);break;case 4:Oe();break;case 31:a.memoizedState!==null&&xt(a);break;case 13:xt(a);break;case 19:I(He);break;case 10:Kt(a.type);break;case 22:case 23:xt(a),yr(),e!==null&&I(Va);break;case 24:Kt(We)}}function ji(e,a){try{var n=a.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var l=n.create,c=n.inst;i=l(),c.destroy=i}n=n.next}while(n!==s)}}catch(h){we(a,a.return,h)}}function Sa(e,a,n){try{var i=a.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var l=s.next;i=l;do{if((i.tag&e)===e){var c=i.inst,h=c.destroy;if(h!==void 0){c.destroy=void 0,s=a;var g=n,C=h;try{C()}catch(M){we(s,g,M)}}}i=i.next}while(i!==l)}}catch(M){we(a,a.return,M)}}function _u(e){var a=e.updateQueue;if(a!==null){var n=e.stateNode;try{xd(a,n)}catch(i){we(e,e.return,i)}}}function Cu(e,a,n){n.props=Ja(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){we(e,a,i)}}function vi(e,a){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(s){we(e,a,s)}}function Ft(e,a){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){we(e,a,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){we(e,a,s)}else n.current=null}function ku(e){var a=e.type,n=e.memoizedProps,i=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){we(e,e.return,s)}}function Xr(e,a,n){try{var i=e.stateNode;Wp(i,e.type,n,a),i[st]=a}catch(s){we(e,e.return,s)}}function Ru(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ka(e.type)||e.tag===4}function Zr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ru(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ka(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Kr(e,a,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,a?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,a):(a=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,a.appendChild(e),n=n._reactRootContainer,n!=null||a.onclick!==null||(a.onclick=Yt));else if(i!==4&&(i===27&&ka(e.type)&&(n=e.stateNode,a=null),e=e.child,e!==null))for(Kr(e,a,n),e=e.sibling;e!==null;)Kr(e,a,n),e=e.sibling}function Ms(e,a,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,a?n.insertBefore(e,a):n.appendChild(e);else if(i!==4&&(i===27&&ka(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Ms(e,a,n),e=e.sibling;e!==null;)Ms(e,a,n),e=e.sibling}function Ou(e){var a=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=a.attributes;s.length;)a.removeAttributeNode(s[0]);at(a,i,n),a[Je]=e,a[st]=n}catch(l){we(e,e.return,l)}}var ta=!1,Ve=!1,Qr=!1,Du=typeof WeakSet=="function"?WeakSet:Set,Ke=null;function Sp(e,a){if(e=e.containerInfo,xc=tl,e=Yo(e),Wl(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,l=i.focusNode;i=i.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var c=0,h=-1,g=-1,C=0,M=0,H=e,k=null;t:for(;;){for(var O;H!==n||s!==0&&H.nodeType!==3||(h=c+s),H!==l||i!==0&&H.nodeType!==3||(g=c+i),H.nodeType===3&&(c+=H.nodeValue.length),(O=H.firstChild)!==null;)k=H,H=O;for(;;){if(H===e)break t;if(k===n&&++C===s&&(h=c),k===l&&++M===i&&(g=c),(O=H.nextSibling)!==null)break;H=k,k=H.parentNode}H=O}n=h===-1||g===-1?null:{start:h,end:g}}else n=null}n=n||{start:0,end:0}}else n=null;for(jc={focusedElem:e,selectionRange:n},tl=!1,Ke=a;Ke!==null;)if(a=Ke,e=a.child,(a.subtreeFlags&1028)!==0&&e!==null)e.return=a,Ke=e;else for(;Ke!==null;){switch(a=Ke,l=a.alternate,e=a.flags,a.tag){case 0:if((e&4)!==0&&(e=a.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)s=e[n],s.ref.impl=s.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,n=a,s=l.memoizedProps,l=l.memoizedState,i=n.stateNode;try{var X=Ja(n.type,s);e=i.getSnapshotBeforeUpdate(X,l),i.__reactInternalSnapshotBeforeUpdate=e}catch(ae){we(n,n.return,ae)}}break;case 3:if((e&1024)!==0){if(e=a.stateNode.containerInfo,n=e.nodeType,n===9)Nc(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Nc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(d(163))}if(e=a.sibling,e!==null){e.return=a.return,Ke=e;break}Ke=a.return}}function Mu(e,a,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:na(e,n),i&4&&ji(5,n);break;case 1:if(na(e,n),i&4)if(e=n.stateNode,a===null)try{e.componentDidMount()}catch(c){we(n,n.return,c)}else{var s=Ja(n.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(s,a,e.__reactInternalSnapshotBeforeUpdate)}catch(c){we(n,n.return,c)}}i&64&&_u(n),i&512&&vi(n,n.return);break;case 3:if(na(e,n),i&64&&(e=n.updateQueue,e!==null)){if(a=null,n.child!==null)switch(n.child.tag){case 27:case 5:a=n.child.stateNode;break;case 1:a=n.child.stateNode}try{xd(e,a)}catch(c){we(n,n.return,c)}}break;case 27:a===null&&i&4&&Ou(n);case 26:case 5:na(e,n),a===null&&i&4&&ku(n),i&512&&vi(n,n.return);break;case 12:na(e,n);break;case 31:na(e,n),i&4&&Bu(e,n);break;case 13:na(e,n),i&4&&Uu(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Op.bind(null,n),Jp(e,n))));break;case 22:if(i=n.memoizedState!==null||ta,!i){a=a!==null&&a.memoizedState!==null||Ve,s=ta;var l=Ve;ta=i,(Ve=a)&&!l?ia(e,n,(n.subtreeFlags&8772)!==0):na(e,n),ta=s,Ve=l}break;case 30:break;default:na(e,n)}}function zu(e){var a=e.alternate;a!==null&&(e.alternate=null,zu(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&Al(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ze=null,rt=!1;function aa(e,a,n){for(n=n.child;n!==null;)Lu(e,a,n),n=n.sibling}function Lu(e,a,n){if(ft&&typeof ft.onCommitFiberUnmount=="function")try{ft.onCommitFiberUnmount(Wn,n)}catch{}switch(n.tag){case 26:Ve||Ft(n,a),aa(e,a,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ve||Ft(n,a);var i=ze,s=rt;ka(n.type)&&(ze=n.stateNode,rt=!1),aa(e,a,n),Ci(n.stateNode),ze=i,rt=s;break;case 5:Ve||Ft(n,a);case 6:if(i=ze,s=rt,ze=null,aa(e,a,n),ze=i,rt=s,ze!==null)if(rt)try{(ze.nodeType===9?ze.body:ze.nodeName==="HTML"?ze.ownerDocument.body:ze).removeChild(n.stateNode)}catch(l){we(n,a,l)}else try{ze.removeChild(n.stateNode)}catch(l){we(n,a,l)}break;case 18:ze!==null&&(rt?(e=ze,_h(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Fn(e)):_h(ze,n.stateNode));break;case 4:i=ze,s=rt,ze=n.stateNode.containerInfo,rt=!0,aa(e,a,n),ze=i,rt=s;break;case 0:case 11:case 14:case 15:Sa(2,n,a),Ve||Sa(4,n,a),aa(e,a,n);break;case 1:Ve||(Ft(n,a),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Cu(n,a,i)),aa(e,a,n);break;case 21:aa(e,a,n);break;case 22:Ve=(i=Ve)||n.memoizedState!==null,aa(e,a,n),Ve=i;break;default:aa(e,a,n)}}function Bu(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Fn(e)}catch(n){we(a,a.return,n)}}}function Uu(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Fn(e)}catch(n){we(a,a.return,n)}}function wp(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new Du),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new Du),a;default:throw Error(d(435,e.tag))}}function zs(e,a){var n=wp(e);a.forEach(function(i){if(!n.has(i)){n.add(i);var s=Dp.bind(null,e,i);i.then(s,s)}})}function ct(e,a){var n=a.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],l=e,c=a,h=c;e:for(;h!==null;){switch(h.tag){case 27:if(ka(h.type)){ze=h.stateNode,rt=!1;break e}break;case 5:ze=h.stateNode,rt=!1;break e;case 3:case 4:ze=h.stateNode.containerInfo,rt=!0;break e}h=h.return}if(ze===null)throw Error(d(160));Lu(l,c,s),ze=null,rt=!1,l=s.alternate,l!==null&&(l.return=null),s.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)Iu(a,e),a=a.sibling}var zt=null;function Iu(e,a){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ct(a,e),ot(e),i&4&&(Sa(3,e,e.return),ji(3,e),Sa(5,e,e.return));break;case 1:ct(a,e),ot(e),i&512&&(Ve||n===null||Ft(n,n.return)),i&64&&ta&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=zt;if(ct(a,e),ot(e),i&512&&(Ve||n===null||Ft(n,n.return)),i&4){var l=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){e:{i=e.type,n=e.memoizedProps,s=s.ownerDocument||s;t:switch(i){case"title":l=s.getElementsByTagName("title")[0],(!l||l[Vn]||l[Je]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=s.createElement(i),s.head.insertBefore(l,s.querySelector("head > title"))),at(l,i,n),l[Je]=e,Ze(l),i=l;break e;case"link":var c=Ih("link","href",s).get(i+(n.href||""));if(c){for(var h=0;h<c.length;h++)if(l=c[h],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){c.splice(h,1);break t}}l=s.createElement(i),at(l,i,n),s.head.appendChild(l);break;case"meta":if(c=Ih("meta","content",s).get(i+(n.content||""))){for(h=0;h<c.length;h++)if(l=c[h],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){c.splice(h,1);break t}}l=s.createElement(i),at(l,i,n),s.head.appendChild(l);break;default:throw Error(d(468,i))}l[Je]=e,Ze(l),i=l}e.stateNode=i}else Fh(s,e.type,e.stateNode);else e.stateNode=Uh(s,i,e.memoizedProps);else l!==i?(l===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):l.count--,i===null?Fh(s,e.type,e.stateNode):Uh(s,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Xr(e,e.memoizedProps,n.memoizedProps)}break;case 27:ct(a,e),ot(e),i&512&&(Ve||n===null||Ft(n,n.return)),n!==null&&i&4&&Xr(e,e.memoizedProps,n.memoizedProps);break;case 5:if(ct(a,e),ot(e),i&512&&(Ve||n===null||Ft(n,n.return)),e.flags&32){s=e.stateNode;try{on(s,"")}catch(X){we(e,e.return,X)}}i&4&&e.stateNode!=null&&(s=e.memoizedProps,Xr(e,s,n!==null?n.memoizedProps:s)),i&1024&&(Qr=!0);break;case 6:if(ct(a,e),ot(e),i&4){if(e.stateNode===null)throw Error(d(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(X){we(e,e.return,X)}}break;case 3:if(Qs=null,s=zt,zt=Zs(a.containerInfo),ct(a,e),zt=s,ot(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Fn(a.containerInfo)}catch(X){we(e,e.return,X)}Qr&&(Qr=!1,Fu(e));break;case 4:i=zt,zt=Zs(e.stateNode.containerInfo),ct(a,e),ot(e),zt=i;break;case 12:ct(a,e),ot(e);break;case 31:ct(a,e),ot(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,zs(e,i)));break;case 13:ct(a,e),ot(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Bs=ht()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,zs(e,i)));break;case 22:s=e.memoizedState!==null;var g=n!==null&&n.memoizedState!==null,C=ta,M=Ve;if(ta=C||s,Ve=M||g,ct(a,e),Ve=M,ta=C,ot(e),i&8192)e:for(a=e.stateNode,a._visibility=s?a._visibility&-2:a._visibility|1,s&&(n===null||g||ta||Ve||$a(e)),n=null,a=e;;){if(a.tag===5||a.tag===26){if(n===null){g=n=a;try{if(l=g.stateNode,s)c=l.style,typeof c.setProperty=="function"?c.setProperty("display","none","important"):c.display="none";else{h=g.stateNode;var H=g.memoizedProps.style,k=H!=null&&H.hasOwnProperty("display")?H.display:null;h.style.display=k==null||typeof k=="boolean"?"":(""+k).trim()}}catch(X){we(g,g.return,X)}}}else if(a.tag===6){if(n===null){g=a;try{g.stateNode.nodeValue=s?"":g.memoizedProps}catch(X){we(g,g.return,X)}}}else if(a.tag===18){if(n===null){g=a;try{var O=g.stateNode;s?Ch(O,!0):Ch(g.stateNode,!1)}catch(X){we(g,g.return,X)}}}else if((a.tag!==22&&a.tag!==23||a.memoizedState===null||a===e)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break e;for(;a.sibling===null;){if(a.return===null||a.return===e)break e;n===a&&(n=null),a=a.return}n===a&&(n=null),a.sibling.return=a.return,a=a.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,zs(e,n))));break;case 19:ct(a,e),ot(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,zs(e,i)));break;case 30:break;case 21:break;default:ct(a,e),ot(e)}}function ot(e){var a=e.flags;if(a&2){try{for(var n,i=e.return;i!==null;){if(Ru(i)){n=i;break}i=i.return}if(n==null)throw Error(d(160));switch(n.tag){case 27:var s=n.stateNode,l=Zr(e);Ms(e,l,s);break;case 5:var c=n.stateNode;n.flags&32&&(on(c,""),n.flags&=-33);var h=Zr(e);Ms(e,h,c);break;case 3:case 4:var g=n.stateNode.containerInfo,C=Zr(e);Kr(e,C,g);break;default:throw Error(d(161))}}catch(M){we(e,e.return,M)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function Fu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;Fu(a),a.tag===5&&a.flags&1024&&a.stateNode.reset(),e=e.sibling}}function na(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)Mu(e,a.alternate,a),a=a.sibling}function $a(e){for(e=e.child;e!==null;){var a=e;switch(a.tag){case 0:case 11:case 14:case 15:Sa(4,a,a.return),$a(a);break;case 1:Ft(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&Cu(a,a.return,n),$a(a);break;case 27:Ci(a.stateNode);case 26:case 5:Ft(a,a.return),$a(a);break;case 22:a.memoizedState===null&&$a(a);break;case 30:$a(a);break;default:$a(a)}e=e.sibling}}function ia(e,a,n){for(n=n&&(a.subtreeFlags&8772)!==0,a=a.child;a!==null;){var i=a.alternate,s=e,l=a,c=l.flags;switch(l.tag){case 0:case 11:case 15:ia(s,l,n),ji(4,l);break;case 1:if(ia(s,l,n),i=l,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(C){we(i,i.return,C)}if(i=l,s=i.updateQueue,s!==null){var h=i.stateNode;try{var g=s.shared.hiddenCallbacks;if(g!==null)for(s.shared.hiddenCallbacks=null,s=0;s<g.length;s++)gd(g[s],h)}catch(C){we(i,i.return,C)}}n&&c&64&&_u(l),vi(l,l.return);break;case 27:Ou(l);case 26:case 5:ia(s,l,n),n&&i===null&&c&4&&ku(l),vi(l,l.return);break;case 12:ia(s,l,n);break;case 31:ia(s,l,n),n&&c&4&&Bu(s,l);break;case 13:ia(s,l,n),n&&c&4&&Uu(s,l);break;case 22:l.memoizedState===null&&ia(s,l,n),vi(l,l.return);break;case 30:break;default:ia(s,l,n)}a=a.sibling}}function Jr(e,a){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&li(n))}function $r(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&li(e))}function Lt(e,a,n,i){if(a.subtreeFlags&10256)for(a=a.child;a!==null;)Hu(e,a,n,i),a=a.sibling}function Hu(e,a,n,i){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Lt(e,a,n,i),s&2048&&ji(9,a);break;case 1:Lt(e,a,n,i);break;case 3:Lt(e,a,n,i),s&2048&&(e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&li(e)));break;case 12:if(s&2048){Lt(e,a,n,i),e=a.stateNode;try{var l=a.memoizedProps,c=l.id,h=l.onPostCommit;typeof h=="function"&&h(c,a.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(g){we(a,a.return,g)}}else Lt(e,a,n,i);break;case 31:Lt(e,a,n,i);break;case 13:Lt(e,a,n,i);break;case 23:break;case 22:l=a.stateNode,c=a.alternate,a.memoizedState!==null?l._visibility&2?Lt(e,a,n,i):bi(e,a):l._visibility&2?Lt(e,a,n,i):(l._visibility|=2,Cn(e,a,n,i,(a.subtreeFlags&10256)!==0||!1)),s&2048&&Jr(c,a);break;case 24:Lt(e,a,n,i),s&2048&&$r(a.alternate,a);break;default:Lt(e,a,n,i)}}function Cn(e,a,n,i,s){for(s=s&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var l=e,c=a,h=n,g=i,C=c.flags;switch(c.tag){case 0:case 11:case 15:Cn(l,c,h,g,s),ji(8,c);break;case 23:break;case 22:var M=c.stateNode;c.memoizedState!==null?M._visibility&2?Cn(l,c,h,g,s):bi(l,c):(M._visibility|=2,Cn(l,c,h,g,s)),s&&C&2048&&Jr(c.alternate,c);break;case 24:Cn(l,c,h,g,s),s&&C&2048&&$r(c.alternate,c);break;default:Cn(l,c,h,g,s)}a=a.sibling}}function bi(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var n=e,i=a,s=i.flags;switch(i.tag){case 22:bi(n,i),s&2048&&Jr(i.alternate,i);break;case 24:bi(n,i),s&2048&&$r(i.alternate,i);break;default:bi(n,i)}a=a.sibling}}var Ni=8192;function kn(e,a,n){if(e.subtreeFlags&Ni)for(e=e.child;e!==null;)Gu(e,a,n),e=e.sibling}function Gu(e,a,n){switch(e.tag){case 26:kn(e,a,n),e.flags&Ni&&e.memoizedState!==null&&dy(n,zt,e.memoizedState,e.memoizedProps);break;case 5:kn(e,a,n);break;case 3:case 4:var i=zt;zt=Zs(e.stateNode.containerInfo),kn(e,a,n),zt=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=Ni,Ni=16777216,kn(e,a,n),Ni=i):kn(e,a,n));break;default:kn(e,a,n)}}function Pu(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function Si(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];Ke=i,Yu(i,e)}Pu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Wu(e),e=e.sibling}function Wu(e){switch(e.tag){case 0:case 11:case 15:Si(e),e.flags&2048&&Sa(9,e,e.return);break;case 3:Si(e);break;case 12:Si(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,Ls(e)):Si(e);break;default:Si(e)}}function Ls(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];Ke=i,Yu(i,e)}Pu(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:Sa(8,a,a.return),Ls(a);break;case 22:n=a.stateNode,n._visibility&2&&(n._visibility&=-3,Ls(a));break;default:Ls(a)}e=e.sibling}}function Yu(e,a){for(;Ke!==null;){var n=Ke;switch(n.tag){case 0:case 11:case 15:Sa(8,n,a);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:li(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,Ke=i;else e:for(n=e;Ke!==null;){i=Ke;var s=i.sibling,l=i.return;if(zu(i),i===n){Ke=null;break e}if(s!==null){s.return=l,Ke=s;break e}Ke=l}}}var Tp={getCacheForType:function(e){var a=et(We),n=a.data.get(e);return n===void 0&&(n=e(),a.data.set(e,n)),n},cacheSignal:function(){return et(We).controller.signal}},Ep=typeof WeakMap=="function"?WeakMap:Map,be=0,_e=null,ue=null,me=0,Se=0,jt=null,wa=!1,Rn=!1,ec=!1,sa=0,Ie=0,Ta=0,en=0,tc=0,vt=0,On=0,wi=null,dt=null,ac=!1,Bs=0,qu=0,Us=1/0,Is=null,Ea=null,Xe=0,Aa=null,Dn=null,la=0,nc=0,ic=null,Vu=null,Ti=0,sc=null;function bt(){return(be&2)!==0&&me!==0?me&-me:D.T!==null?uc():co()}function Xu(){if(vt===0)if((me&536870912)===0||ge){var e=Vi;Vi<<=1,(Vi&3932160)===0&&(Vi=262144),vt=e}else vt=536870912;return e=gt.current,e!==null&&(e.flags|=32),vt}function ut(e,a,n){(e===_e&&(Se===2||Se===9)||e.cancelPendingCommit!==null)&&(Mn(e,0),_a(e,me,vt,!1)),qn(e,n),((be&2)===0||e!==_e)&&(e===_e&&((be&2)===0&&(en|=n),Ie===4&&_a(e,me,vt,!1)),Ht(e))}function Zu(e,a,n){if((be&6)!==0)throw Error(d(327));var i=!n&&(a&127)===0&&(a&e.expiredLanes)===0||Yn(e,a),s=i?Cp(e,a):rc(e,a,!0),l=i;do{if(s===0){Rn&&!i&&_a(e,a,0,!1);break}else{if(n=e.current.alternate,l&&!Ap(n)){s=rc(e,a,!1),l=!1;continue}if(s===2){if(l=a,e.errorRecoveryDisabledLanes&l)var c=0;else c=e.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){a=c;e:{var h=e;s=wi;var g=h.current.memoizedState.isDehydrated;if(g&&(Mn(h,c).flags|=256),c=rc(h,c,!1),c!==2){if(ec&&!g){h.errorRecoveryDisabledLanes|=l,en|=l,s=4;break e}l=dt,dt=s,l!==null&&(dt===null?dt=l:dt.push.apply(dt,l))}s=c}if(l=!1,s!==2)continue}}if(s===1){Mn(e,0),_a(e,a,0,!0);break}e:{switch(i=e,l=s,l){case 0:case 1:throw Error(d(345));case 4:if((a&4194048)!==a)break;case 6:_a(i,a,vt,!wa);break e;case 2:dt=null;break;case 3:case 5:break;default:throw Error(d(329))}if((a&62914560)===a&&(s=Bs+300-ht(),10<s)){if(_a(i,a,vt,!wa),Zi(i,0,!0)!==0)break e;la=a,i.timeoutHandle=Eh(Ku.bind(null,i,n,dt,Is,ac,a,vt,en,On,wa,l,"Throttled",-0,0),s);break e}Ku(i,n,dt,Is,ac,a,vt,en,On,wa,l,null,-0,0)}}break}while(!0);Ht(e)}function Ku(e,a,n,i,s,l,c,h,g,C,M,H,k,O){if(e.timeoutHandle=-1,H=a.subtreeFlags,H&8192||(H&16785408)===16785408){H={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Yt},Gu(a,l,H);var X=(l&62914560)===l?Bs-ht():(l&4194048)===l?qu-ht():0;if(X=uy(H,X),X!==null){la=l,e.cancelPendingCommit=X(ih.bind(null,e,a,l,n,i,s,c,h,g,M,H,null,k,O)),_a(e,l,c,!C);return}}ih(e,a,l,n,i,s,c,h,g)}function Ap(e){for(var a=e;;){var n=a.tag;if((n===0||n===11||n===15)&&a.flags&16384&&(n=a.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],l=s.getSnapshot;s=s.value;try{if(!pt(l(),s))return!1}catch{return!1}}if(n=a.child,a.subtreeFlags&16384&&n!==null)n.return=a,a=n;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function _a(e,a,n,i){a&=~tc,a&=~en,e.suspendedLanes|=a,e.pingedLanes&=~a,i&&(e.warmLanes|=a),i=e.expirationTimes;for(var s=a;0<s;){var l=31-mt(s),c=1<<l;i[l]=-1,s&=~c}n!==0&&so(e,n,a)}function Fs(){return(be&6)===0?(Ei(0),!1):!0}function lc(){if(ue!==null){if(Se===0)var e=ue.return;else e=ue,Zt=Ya=null,Nr(e),wn=null,ci=0,e=ue;for(;e!==null;)Au(e.alternate,e),e=e.return;ue=null}}function Mn(e,a){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Vp(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),la=0,lc(),_e=e,ue=n=Vt(e.current,null),me=a,Se=0,jt=null,wa=!1,Rn=Yn(e,a),ec=!1,On=vt=tc=en=Ta=Ie=0,dt=wi=null,ac=!1,(a&8)!==0&&(a|=a&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=a;0<i;){var s=31-mt(i),l=1<<s;a|=e[s],i&=~l}return sa=a,rs(),n}function Qu(e,a){le=null,D.H=yi,a===Sn||a===ps?(a=fd(),Se=3):a===dr?(a=fd(),Se=4):Se=a===Ur?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,jt=a,ue===null&&(Ie=1,Cs(e,Et(a,e.current)))}function Ju(){var e=gt.current;return e===null?!0:(me&4194048)===me?kt===null:(me&62914560)===me||(me&536870912)!==0?e===kt:!1}function $u(){var e=D.H;return D.H=yi,e===null?yi:e}function eh(){var e=D.A;return D.A=Tp,e}function Hs(){Ie=4,wa||(me&4194048)!==me&&gt.current!==null||(Rn=!0),(Ta&134217727)===0&&(en&134217727)===0||_e===null||_a(_e,me,vt,!1)}function rc(e,a,n){var i=be;be|=2;var s=$u(),l=eh();(_e!==e||me!==a)&&(Is=null,Mn(e,a)),a=!1;var c=Ie;e:do try{if(Se!==0&&ue!==null){var h=ue,g=jt;switch(Se){case 8:lc(),c=6;break e;case 3:case 2:case 9:case 6:gt.current===null&&(a=!0);var C=Se;if(Se=0,jt=null,zn(e,h,g,C),n&&Rn){c=0;break e}break;default:C=Se,Se=0,jt=null,zn(e,h,g,C)}}_p(),c=Ie;break}catch(M){Qu(e,M)}while(!0);return a&&e.shellSuspendCounter++,Zt=Ya=null,be=i,D.H=s,D.A=l,ue===null&&(_e=null,me=0,rs()),c}function _p(){for(;ue!==null;)th(ue)}function Cp(e,a){var n=be;be|=2;var i=$u(),s=eh();_e!==e||me!==a?(Is=null,Us=ht()+500,Mn(e,a)):Rn=Yn(e,a);e:do try{if(Se!==0&&ue!==null){a=ue;var l=jt;t:switch(Se){case 1:Se=0,jt=null,zn(e,a,l,1);break;case 2:case 9:if(ud(l)){Se=0,jt=null,ah(a);break}a=function(){Se!==2&&Se!==9||_e!==e||(Se=7),Ht(e)},l.then(a,a);break e;case 3:Se=7;break e;case 4:Se=5;break e;case 7:ud(l)?(Se=0,jt=null,ah(a)):(Se=0,jt=null,zn(e,a,l,7));break;case 5:var c=null;switch(ue.tag){case 26:c=ue.memoizedState;case 5:case 27:var h=ue;if(c?Hh(c):h.stateNode.complete){Se=0,jt=null;var g=h.sibling;if(g!==null)ue=g;else{var C=h.return;C!==null?(ue=C,Gs(C)):ue=null}break t}}Se=0,jt=null,zn(e,a,l,5);break;case 6:Se=0,jt=null,zn(e,a,l,6);break;case 8:lc(),Ie=6;break e;default:throw Error(d(462))}}kp();break}catch(M){Qu(e,M)}while(!0);return Zt=Ya=null,D.H=i,D.A=s,be=n,ue!==null?0:(_e=null,me=0,rs(),Ie)}function kp(){for(;ue!==null&&!$f();)th(ue)}function th(e){var a=Tu(e.alternate,e,sa);e.memoizedProps=e.pendingProps,a===null?Gs(e):ue=a}function ah(e){var a=e,n=a.alternate;switch(a.tag){case 15:case 0:a=ju(n,a,a.pendingProps,a.type,void 0,me);break;case 11:a=ju(n,a,a.pendingProps,a.type.render,a.ref,me);break;case 5:Nr(a);default:Au(n,a),a=ue=ed(a,sa),a=Tu(n,a,sa)}e.memoizedProps=e.pendingProps,a===null?Gs(e):ue=a}function zn(e,a,n,i){Zt=Ya=null,Nr(a),wn=null,ci=0;var s=a.return;try{if(xp(e,s,a,n,me)){Ie=1,Cs(e,Et(n,e.current)),ue=null;return}}catch(l){if(s!==null)throw ue=s,l;Ie=1,Cs(e,Et(n,e.current)),ue=null;return}a.flags&32768?(ge||i===1?e=!0:Rn||(me&536870912)!==0?e=!1:(wa=e=!0,(i===2||i===9||i===3||i===6)&&(i=gt.current,i!==null&&i.tag===13&&(i.flags|=16384))),nh(a,e)):Gs(a)}function Gs(e){var a=e;do{if((a.flags&32768)!==0){nh(a,wa);return}e=a.return;var n=bp(a.alternate,a,sa);if(n!==null){ue=n;return}if(a=a.sibling,a!==null){ue=a;return}ue=a=e}while(a!==null);Ie===0&&(Ie=5)}function nh(e,a){do{var n=Np(e.alternate,e);if(n!==null){n.flags&=32767,ue=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!a&&(e=e.sibling,e!==null)){ue=e;return}ue=e=n}while(e!==null);Ie=6,ue=null}function ih(e,a,n,i,s,l,c,h,g){e.cancelPendingCommit=null;do Ps();while(Xe!==0);if((be&6)!==0)throw Error(d(327));if(a!==null){if(a===e.current)throw Error(d(177));if(l=a.lanes|a.childLanes,l|=Zl,om(e,n,l,c,h,g),e===_e&&(ue=_e=null,me=0),Dn=a,Aa=e,la=n,nc=l,ic=s,Vu=i,(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Mp(Yi,function(){return oh(),null})):(e.callbackNode=null,e.callbackPriority=0),i=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||i){i=D.T,D.T=null,s=Y.p,Y.p=2,c=be,be|=4;try{Sp(e,a,n)}finally{be=c,Y.p=s,D.T=i}}Xe=1,sh(),lh(),rh()}}function sh(){if(Xe===1){Xe=0;var e=Aa,a=Dn,n=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||n){n=D.T,D.T=null;var i=Y.p;Y.p=2;var s=be;be|=4;try{Iu(a,e);var l=jc,c=Yo(e.containerInfo),h=l.focusedElem,g=l.selectionRange;if(c!==h&&h&&h.ownerDocument&&Wo(h.ownerDocument.documentElement,h)){if(g!==null&&Wl(h)){var C=g.start,M=g.end;if(M===void 0&&(M=C),"selectionStart"in h)h.selectionStart=C,h.selectionEnd=Math.min(M,h.value.length);else{var H=h.ownerDocument||document,k=H&&H.defaultView||window;if(k.getSelection){var O=k.getSelection(),X=h.textContent.length,ae=Math.min(g.start,X),Ae=g.end===void 0?ae:Math.min(g.end,X);!O.extend&&ae>Ae&&(c=Ae,Ae=ae,ae=c);var S=Po(h,ae),v=Po(h,Ae);if(S&&v&&(O.rangeCount!==1||O.anchorNode!==S.node||O.anchorOffset!==S.offset||O.focusNode!==v.node||O.focusOffset!==v.offset)){var _=H.createRange();_.setStart(S.node,S.offset),O.removeAllRanges(),ae>Ae?(O.addRange(_),O.extend(v.node,v.offset)):(_.setEnd(v.node,v.offset),O.addRange(_))}}}}for(H=[],O=h;O=O.parentNode;)O.nodeType===1&&H.push({element:O,left:O.scrollLeft,top:O.scrollTop});for(typeof h.focus=="function"&&h.focus(),h=0;h<H.length;h++){var U=H[h];U.element.scrollLeft=U.left,U.element.scrollTop=U.top}}tl=!!xc,jc=xc=null}finally{be=s,Y.p=i,D.T=n}}e.current=a,Xe=2}}function lh(){if(Xe===2){Xe=0;var e=Aa,a=Dn,n=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||n){n=D.T,D.T=null;var i=Y.p;Y.p=2;var s=be;be|=4;try{Mu(e,a.alternate,a)}finally{be=s,Y.p=i,D.T=n}}Xe=3}}function rh(){if(Xe===4||Xe===3){Xe=0,em();var e=Aa,a=Dn,n=la,i=Vu;(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?Xe=5:(Xe=0,Dn=Aa=null,ch(e,e.pendingLanes));var s=e.pendingLanes;if(s===0&&(Ea=null),Tl(n),a=a.stateNode,ft&&typeof ft.onCommitFiberRoot=="function")try{ft.onCommitFiberRoot(Wn,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=D.T,s=Y.p,Y.p=2,D.T=null;try{for(var l=e.onRecoverableError,c=0;c<i.length;c++){var h=i[c];l(h.value,{componentStack:h.stack})}}finally{D.T=a,Y.p=s}}(la&3)!==0&&Ps(),Ht(e),s=e.pendingLanes,(n&261930)!==0&&(s&42)!==0?e===sc?Ti++:(Ti=0,sc=e):Ti=0,Ei(0)}}function ch(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,li(a)))}function Ps(){return sh(),lh(),rh(),oh()}function oh(){if(Xe!==5)return!1;var e=Aa,a=nc;nc=0;var n=Tl(la),i=D.T,s=Y.p;try{Y.p=32>n?32:n,D.T=null,n=ic,ic=null;var l=Aa,c=la;if(Xe=0,Dn=Aa=null,la=0,(be&6)!==0)throw Error(d(331));var h=be;if(be|=4,Wu(l.current),Hu(l,l.current,c,n),be=h,Ei(0,!1),ft&&typeof ft.onPostCommitFiberRoot=="function")try{ft.onPostCommitFiberRoot(Wn,l)}catch{}return!0}finally{Y.p=s,D.T=i,ch(e,a)}}function dh(e,a,n){a=Et(n,a),a=Br(e.stateNode,a,2),e=va(e,a,2),e!==null&&(qn(e,2),Ht(e))}function we(e,a,n){if(e.tag===3)dh(e,e,n);else for(;a!==null;){if(a.tag===3){dh(a,e,n);break}else if(a.tag===1){var i=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ea===null||!Ea.has(i))){e=Et(n,e),n=uu(2),i=va(a,n,2),i!==null&&(hu(n,i,a,e),qn(i,2),Ht(i));break}}a=a.return}}function cc(e,a,n){var i=e.pingCache;if(i===null){i=e.pingCache=new Ep;var s=new Set;i.set(a,s)}else s=i.get(a),s===void 0&&(s=new Set,i.set(a,s));s.has(n)||(ec=!0,s.add(n),e=Rp.bind(null,e,a,n),a.then(e,e))}function Rp(e,a,n){var i=e.pingCache;i!==null&&i.delete(a),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,_e===e&&(me&n)===n&&(Ie===4||Ie===3&&(me&62914560)===me&&300>ht()-Bs?(be&2)===0&&Mn(e,0):tc|=n,On===me&&(On=0)),Ht(e)}function uh(e,a){a===0&&(a=io()),e=Ga(e,a),e!==null&&(qn(e,a),Ht(e))}function Op(e){var a=e.memoizedState,n=0;a!==null&&(n=a.retryLane),uh(e,n)}function Dp(e,a){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(d(314))}i!==null&&i.delete(a),uh(e,n)}function Mp(e,a){return bl(e,a)}var Ws=null,Ln=null,oc=!1,Ys=!1,dc=!1,Ca=0;function Ht(e){e!==Ln&&e.next===null&&(Ln===null?Ws=Ln=e:Ln=Ln.next=e),Ys=!0,oc||(oc=!0,Lp())}function Ei(e,a){if(!dc&&Ys){dc=!0;do for(var n=!1,i=Ws;i!==null;){if(e!==0){var s=i.pendingLanes;if(s===0)var l=0;else{var c=i.suspendedLanes,h=i.pingedLanes;l=(1<<31-mt(42|e)+1)-1,l&=s&~(c&~h),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(n=!0,ph(i,l))}else l=me,l=Zi(i,i===_e?l:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(l&3)===0||Yn(i,l)||(n=!0,ph(i,l));i=i.next}while(n);dc=!1}}function zp(){hh()}function hh(){Ys=oc=!1;var e=0;Ca!==0&&qp()&&(e=Ca);for(var a=ht(),n=null,i=Ws;i!==null;){var s=i.next,l=fh(i,a);l===0?(i.next=null,n===null?Ws=s:n.next=s,s===null&&(Ln=n)):(n=i,(e!==0||(l&3)!==0)&&(Ys=!0)),i=s}Xe!==0&&Xe!==5||Ei(e),Ca!==0&&(Ca=0)}function fh(e,a){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var c=31-mt(l),h=1<<c,g=s[c];g===-1?((h&n)===0||(h&i)!==0)&&(s[c]=cm(h,a)):g<=a&&(e.expiredLanes|=h),l&=~h}if(a=_e,n=me,n=Zi(e,e===a?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===a&&(Se===2||Se===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Nl(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Yn(e,n)){if(a=n&-n,a===e.callbackPriority)return a;switch(i!==null&&Nl(i),Tl(n)){case 2:case 8:n=ao;break;case 32:n=Yi;break;case 268435456:n=no;break;default:n=Yi}return i=mh.bind(null,e),n=bl(n,i),e.callbackPriority=a,e.callbackNode=n,a}return i!==null&&i!==null&&Nl(i),e.callbackPriority=2,e.callbackNode=null,2}function mh(e,a){if(Xe!==0&&Xe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ps()&&e.callbackNode!==n)return null;var i=me;return i=Zi(e,e===_e?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Zu(e,i,a),fh(e,ht()),e.callbackNode!=null&&e.callbackNode===n?mh.bind(null,e):null)}function ph(e,a){if(Ps())return null;Zu(e,a,!0)}function Lp(){Xp(function(){(be&6)!==0?bl(to,zp):hh()})}function uc(){if(Ca===0){var e=bn;e===0&&(e=qi,qi<<=1,(qi&261888)===0&&(qi=256)),Ca=e}return Ca}function yh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:$i(""+e)}function gh(e,a){var n=a.ownerDocument.createElement("input");return n.name=a.name,n.value=a.value,e.id&&n.setAttribute("form",e.id),a.parentNode.insertBefore(n,a),e=new FormData(e),n.parentNode.removeChild(n),e}function Bp(e,a,n,i,s){if(a==="submit"&&n&&n.stateNode===s){var l=yh((s[st]||null).action),c=i.submitter;c&&(a=(a=c[st]||null)?yh(a.formAction):c.getAttribute("formAction"),a!==null&&(l=a,c=null));var h=new ns("action","action",null,i,s);e.push({event:h,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Ca!==0){var g=c?gh(s,c):new FormData(s);Rr(n,{pending:!0,data:g,method:s.method,action:l},null,g)}}else typeof l=="function"&&(h.preventDefault(),g=c?gh(s,c):new FormData(s),Rr(n,{pending:!0,data:g,method:s.method,action:l},l,g))},currentTarget:s}]})}}for(var hc=0;hc<Xl.length;hc++){var fc=Xl[hc],Up=fc.toLowerCase(),Ip=fc[0].toUpperCase()+fc.slice(1);Mt(Up,"on"+Ip)}Mt(Xo,"onAnimationEnd"),Mt(Zo,"onAnimationIteration"),Mt(Ko,"onAnimationStart"),Mt("dblclick","onDoubleClick"),Mt("focusin","onFocus"),Mt("focusout","onBlur"),Mt(tp,"onTransitionRun"),Mt(ap,"onTransitionStart"),Mt(np,"onTransitionCancel"),Mt(Qo,"onTransitionEnd"),rn("onMouseEnter",["mouseout","mouseover"]),rn("onMouseLeave",["mouseout","mouseover"]),rn("onPointerEnter",["pointerout","pointerover"]),rn("onPointerLeave",["pointerout","pointerover"]),Ua("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ua("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ua("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ua("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ua("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ua("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ai="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ai));function xh(e,a){a=(a&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;e:{var l=void 0;if(a)for(var c=i.length-1;0<=c;c--){var h=i[c],g=h.instance,C=h.currentTarget;if(h=h.listener,g!==l&&s.isPropagationStopped())break e;l=h,s.currentTarget=C;try{l(s)}catch(M){ls(M)}s.currentTarget=null,l=g}else for(c=0;c<i.length;c++){if(h=i[c],g=h.instance,C=h.currentTarget,h=h.listener,g!==l&&s.isPropagationStopped())break e;l=h,s.currentTarget=C;try{l(s)}catch(M){ls(M)}s.currentTarget=null,l=g}}}}function he(e,a){var n=a[El];n===void 0&&(n=a[El]=new Set);var i=e+"__bubble";n.has(i)||(jh(a,e,2,!1),n.add(i))}function mc(e,a,n){var i=0;a&&(i|=4),jh(n,e,i,a)}var qs="_reactListening"+Math.random().toString(36).slice(2);function pc(e){if(!e[qs]){e[qs]=!0,ho.forEach(function(n){n!=="selectionchange"&&(Fp.has(n)||mc(n,!1,e),mc(n,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[qs]||(a[qs]=!0,mc("selectionchange",!1,a))}}function jh(e,a,n,i){switch(Xh(a)){case 2:var s=my;break;case 8:s=py;break;default:s=kc}n=s.bind(null,a,n,e),s=void 0,!zl||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(a,n,{capture:!0,passive:s}):e.addEventListener(a,n,!0):s!==void 0?e.addEventListener(a,n,{passive:s}):e.addEventListener(a,n,!1)}function yc(e,a,n,i,s){var l=i;if((a&1)===0&&(a&2)===0&&i!==null)e:for(;;){if(i===null)return;var c=i.tag;if(c===3||c===4){var h=i.stateNode.containerInfo;if(h===s)break;if(c===4)for(c=i.return;c!==null;){var g=c.tag;if((g===3||g===4)&&c.stateNode.containerInfo===s)return;c=c.return}for(;h!==null;){if(c=nn(h),c===null)return;if(g=c.tag,g===5||g===6||g===26||g===27){i=l=c;continue e}h=h.parentNode}}i=i.return}wo(function(){var C=l,M=Dl(n),H=[];e:{var k=Jo.get(e);if(k!==void 0){var O=ns,X=e;switch(e){case"keypress":if(ts(n)===0)break e;case"keydown":case"keyup":O=Dm;break;case"focusin":X="focus",O=Il;break;case"focusout":X="blur",O=Il;break;case"beforeblur":case"afterblur":O=Il;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":O=Ao;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":O=bm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":O=Lm;break;case Xo:case Zo:case Ko:O=wm;break;case Qo:O=Um;break;case"scroll":case"scrollend":O=jm;break;case"wheel":O=Fm;break;case"copy":case"cut":case"paste":O=Em;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":O=Co;break;case"toggle":case"beforetoggle":O=Gm}var ae=(a&4)!==0,Ae=!ae&&(e==="scroll"||e==="scrollend"),S=ae?k!==null?k+"Capture":null:k;ae=[];for(var v=C,_;v!==null;){var U=v;if(_=U.stateNode,U=U.tag,U!==5&&U!==26&&U!==27||_===null||S===null||(U=Zn(v,S),U!=null&&ae.push(_i(v,U,_))),Ae)break;v=v.return}0<ae.length&&(k=new O(k,X,null,n,M),H.push({event:k,listeners:ae}))}}if((a&7)===0){e:{if(k=e==="mouseover"||e==="pointerover",O=e==="mouseout"||e==="pointerout",k&&n!==Ol&&(X=n.relatedTarget||n.fromElement)&&(nn(X)||X[an]))break e;if((O||k)&&(k=M.window===M?M:(k=M.ownerDocument)?k.defaultView||k.parentWindow:window,O?(X=n.relatedTarget||n.toElement,O=C,X=X?nn(X):null,X!==null&&(Ae=p(X),ae=X.tag,X!==Ae||ae!==5&&ae!==27&&ae!==6)&&(X=null)):(O=null,X=C),O!==X)){if(ae=Ao,U="onMouseLeave",S="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(ae=Co,U="onPointerLeave",S="onPointerEnter",v="pointer"),Ae=O==null?k:Xn(O),_=X==null?k:Xn(X),k=new ae(U,v+"leave",O,n,M),k.target=Ae,k.relatedTarget=_,U=null,nn(M)===C&&(ae=new ae(S,v+"enter",X,n,M),ae.target=_,ae.relatedTarget=Ae,U=ae),Ae=U,O&&X)t:{for(ae=Hp,S=O,v=X,_=0,U=S;U;U=ae(U))_++;U=0;for(var te=v;te;te=ae(te))U++;for(;0<_-U;)S=ae(S),_--;for(;0<U-_;)v=ae(v),U--;for(;_--;){if(S===v||v!==null&&S===v.alternate){ae=S;break t}S=ae(S),v=ae(v)}ae=null}else ae=null;O!==null&&vh(H,k,O,ae,!1),X!==null&&Ae!==null&&vh(H,Ae,X,ae,!0)}}e:{if(k=C?Xn(C):window,O=k.nodeName&&k.nodeName.toLowerCase(),O==="select"||O==="input"&&k.type==="file")var je=Bo;else if(zo(k))if(Uo)je=Jm;else{je=Km;var K=Zm}else O=k.nodeName,!O||O.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?C&&Rl(C.elementType)&&(je=Bo):je=Qm;if(je&&(je=je(e,C))){Lo(H,je,n,M);break e}K&&K(e,k,C),e==="focusout"&&C&&k.type==="number"&&C.memoizedProps.value!=null&&kl(k,"number",k.value)}switch(K=C?Xn(C):window,e){case"focusin":(zo(K)||K.contentEditable==="true")&&(fn=K,Yl=C,ni=null);break;case"focusout":ni=Yl=fn=null;break;case"mousedown":ql=!0;break;case"contextmenu":case"mouseup":case"dragend":ql=!1,qo(H,n,M);break;case"selectionchange":if(ep)break;case"keydown":case"keyup":qo(H,n,M)}var ce;if(Hl)e:{switch(e){case"compositionstart":var pe="onCompositionStart";break e;case"compositionend":pe="onCompositionEnd";break e;case"compositionupdate":pe="onCompositionUpdate";break e}pe=void 0}else hn?Do(e,n)&&(pe="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(pe="onCompositionStart");pe&&(ko&&n.locale!=="ko"&&(hn||pe!=="onCompositionStart"?pe==="onCompositionEnd"&&hn&&(ce=To()):(fa=M,Ll="value"in fa?fa.value:fa.textContent,hn=!0)),K=Vs(C,pe),0<K.length&&(pe=new _o(pe,e,null,n,M),H.push({event:pe,listeners:K}),ce?pe.data=ce:(ce=Mo(n),ce!==null&&(pe.data=ce)))),(ce=Wm?Ym(e,n):qm(e,n))&&(pe=Vs(C,"onBeforeInput"),0<pe.length&&(K=new _o("onBeforeInput","beforeinput",null,n,M),H.push({event:K,listeners:pe}),K.data=ce)),Bp(H,e,C,n,M)}xh(H,a)})}function _i(e,a,n){return{instance:e,listener:a,currentTarget:n}}function Vs(e,a){for(var n=a+"Capture",i=[];e!==null;){var s=e,l=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||l===null||(s=Zn(e,n),s!=null&&i.unshift(_i(e,s,l)),s=Zn(e,a),s!=null&&i.push(_i(e,s,l))),e.tag===3)return i;e=e.return}return[]}function Hp(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function vh(e,a,n,i,s){for(var l=a._reactName,c=[];n!==null&&n!==i;){var h=n,g=h.alternate,C=h.stateNode;if(h=h.tag,g!==null&&g===i)break;h!==5&&h!==26&&h!==27||C===null||(g=C,s?(C=Zn(n,l),C!=null&&c.unshift(_i(n,C,g))):s||(C=Zn(n,l),C!=null&&c.push(_i(n,C,g)))),n=n.return}c.length!==0&&e.push({event:a,listeners:c})}var Gp=/\r\n?/g,Pp=/\u0000|\uFFFD/g;function bh(e){return(typeof e=="string"?e:""+e).replace(Gp,`
`).replace(Pp,"")}function Nh(e,a){return a=bh(a),bh(e)===a}function Ee(e,a,n,i,s,l){switch(n){case"children":typeof i=="string"?a==="body"||a==="textarea"&&i===""||on(e,i):(typeof i=="number"||typeof i=="bigint")&&a!=="body"&&on(e,""+i);break;case"className":Qi(e,"class",i);break;case"tabIndex":Qi(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Qi(e,n,i);break;case"style":No(e,i,l);break;case"data":if(a!=="object"){Qi(e,"data",i);break}case"src":case"href":if(i===""&&(a!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=$i(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(n==="formAction"?(a!=="input"&&Ee(e,a,"name",s.name,s,null),Ee(e,a,"formEncType",s.formEncType,s,null),Ee(e,a,"formMethod",s.formMethod,s,null),Ee(e,a,"formTarget",s.formTarget,s,null)):(Ee(e,a,"encType",s.encType,s,null),Ee(e,a,"method",s.method,s,null),Ee(e,a,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=$i(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Yt);break;case"onScroll":i!=null&&he("scroll",e);break;case"onScrollEnd":i!=null&&he("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(d(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(d(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=$i(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":he("beforetoggle",e),he("toggle",e),Ki(e,"popover",i);break;case"xlinkActuate":Wt(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Wt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Wt(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Wt(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Wt(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Wt(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Wt(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Wt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Wt(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Ki(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=gm.get(n)||n,Ki(e,n,i))}}function gc(e,a,n,i,s,l){switch(n){case"style":No(e,i,l);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(d(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(d(60));e.innerHTML=n}}break;case"children":typeof i=="string"?on(e,i):(typeof i=="number"||typeof i=="bigint")&&on(e,""+i);break;case"onScroll":i!=null&&he("scroll",e);break;case"onScrollEnd":i!=null&&he("scrollend",e);break;case"onClick":i!=null&&(e.onclick=Yt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!fo.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),l=e[st]||null,l=l!=null?l[n]:null,typeof l=="function"&&e.removeEventListener(a,l,s),typeof i=="function")){typeof l!="function"&&l!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break e}n in e?e[n]=i:i===!0?e.setAttribute(n,""):Ki(e,n,i)}}}function at(e,a,n){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":he("error",e),he("load",e);var i=!1,s=!1,l;for(l in n)if(n.hasOwnProperty(l)){var c=n[l];if(c!=null)switch(l){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,a));default:Ee(e,a,l,c,n,null)}}s&&Ee(e,a,"srcSet",n.srcSet,n,null),i&&Ee(e,a,"src",n.src,n,null);return;case"input":he("invalid",e);var h=l=c=s=null,g=null,C=null;for(i in n)if(n.hasOwnProperty(i)){var M=n[i];if(M!=null)switch(i){case"name":s=M;break;case"type":c=M;break;case"checked":g=M;break;case"defaultChecked":C=M;break;case"value":l=M;break;case"defaultValue":h=M;break;case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(d(137,a));break;default:Ee(e,a,i,M,n,null)}}xo(e,l,h,g,C,c,s,!1);return;case"select":he("invalid",e),i=c=l=null;for(s in n)if(n.hasOwnProperty(s)&&(h=n[s],h!=null))switch(s){case"value":l=h;break;case"defaultValue":c=h;break;case"multiple":i=h;default:Ee(e,a,s,h,n,null)}a=l,n=c,e.multiple=!!i,a!=null?cn(e,!!i,a,!1):n!=null&&cn(e,!!i,n,!0);return;case"textarea":he("invalid",e),l=s=i=null;for(c in n)if(n.hasOwnProperty(c)&&(h=n[c],h!=null))switch(c){case"value":i=h;break;case"defaultValue":s=h;break;case"children":l=h;break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(d(91));break;default:Ee(e,a,c,h,n,null)}vo(e,i,s,l);return;case"option":for(g in n)n.hasOwnProperty(g)&&(i=n[g],i!=null)&&(g==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":Ee(e,a,g,i,n,null));return;case"dialog":he("beforetoggle",e),he("toggle",e),he("cancel",e),he("close",e);break;case"iframe":case"object":he("load",e);break;case"video":case"audio":for(i=0;i<Ai.length;i++)he(Ai[i],e);break;case"image":he("error",e),he("load",e);break;case"details":he("toggle",e);break;case"embed":case"source":case"link":he("error",e),he("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(C in n)if(n.hasOwnProperty(C)&&(i=n[C],i!=null))switch(C){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,a));default:Ee(e,a,C,i,n,null)}return;default:if(Rl(a)){for(M in n)n.hasOwnProperty(M)&&(i=n[M],i!==void 0&&gc(e,a,M,i,n,void 0));return}}for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!=null&&Ee(e,a,h,i,n,null))}function Wp(e,a,n,i){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,l=null,c=null,h=null,g=null,C=null,M=null;for(O in n){var H=n[O];if(n.hasOwnProperty(O)&&H!=null)switch(O){case"checked":break;case"value":break;case"defaultValue":g=H;default:i.hasOwnProperty(O)||Ee(e,a,O,null,i,H)}}for(var k in i){var O=i[k];if(H=n[k],i.hasOwnProperty(k)&&(O!=null||H!=null))switch(k){case"type":l=O;break;case"name":s=O;break;case"checked":C=O;break;case"defaultChecked":M=O;break;case"value":c=O;break;case"defaultValue":h=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(d(137,a));break;default:O!==H&&Ee(e,a,k,O,i,H)}}Cl(e,c,h,g,C,M,l,s);return;case"select":O=c=h=k=null;for(l in n)if(g=n[l],n.hasOwnProperty(l)&&g!=null)switch(l){case"value":break;case"multiple":O=g;default:i.hasOwnProperty(l)||Ee(e,a,l,null,i,g)}for(s in i)if(l=i[s],g=n[s],i.hasOwnProperty(s)&&(l!=null||g!=null))switch(s){case"value":k=l;break;case"defaultValue":h=l;break;case"multiple":c=l;default:l!==g&&Ee(e,a,s,l,i,g)}a=h,n=c,i=O,k!=null?cn(e,!!n,k,!1):!!i!=!!n&&(a!=null?cn(e,!!n,a,!0):cn(e,!!n,n?[]:"",!1));return;case"textarea":O=k=null;for(h in n)if(s=n[h],n.hasOwnProperty(h)&&s!=null&&!i.hasOwnProperty(h))switch(h){case"value":break;case"children":break;default:Ee(e,a,h,null,i,s)}for(c in i)if(s=i[c],l=n[c],i.hasOwnProperty(c)&&(s!=null||l!=null))switch(c){case"value":k=s;break;case"defaultValue":O=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(d(91));break;default:s!==l&&Ee(e,a,c,s,i,l)}jo(e,k,O);return;case"option":for(var X in n)k=n[X],n.hasOwnProperty(X)&&k!=null&&!i.hasOwnProperty(X)&&(X==="selected"?e.selected=!1:Ee(e,a,X,null,i,k));for(g in i)k=i[g],O=n[g],i.hasOwnProperty(g)&&k!==O&&(k!=null||O!=null)&&(g==="selected"?e.selected=k&&typeof k!="function"&&typeof k!="symbol":Ee(e,a,g,k,i,O));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ae in n)k=n[ae],n.hasOwnProperty(ae)&&k!=null&&!i.hasOwnProperty(ae)&&Ee(e,a,ae,null,i,k);for(C in i)if(k=i[C],O=n[C],i.hasOwnProperty(C)&&k!==O&&(k!=null||O!=null))switch(C){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(d(137,a));break;default:Ee(e,a,C,k,i,O)}return;default:if(Rl(a)){for(var Ae in n)k=n[Ae],n.hasOwnProperty(Ae)&&k!==void 0&&!i.hasOwnProperty(Ae)&&gc(e,a,Ae,void 0,i,k);for(M in i)k=i[M],O=n[M],!i.hasOwnProperty(M)||k===O||k===void 0&&O===void 0||gc(e,a,M,k,i,O);return}}for(var S in n)k=n[S],n.hasOwnProperty(S)&&k!=null&&!i.hasOwnProperty(S)&&Ee(e,a,S,null,i,k);for(H in i)k=i[H],O=n[H],!i.hasOwnProperty(H)||k===O||k==null&&O==null||Ee(e,a,H,k,i,O)}function Sh(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Yp(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],l=s.transferSize,c=s.initiatorType,h=s.duration;if(l&&h&&Sh(c)){for(c=0,h=s.responseEnd,i+=1;i<n.length;i++){var g=n[i],C=g.startTime;if(C>h)break;var M=g.transferSize,H=g.initiatorType;M&&Sh(H)&&(g=g.responseEnd,c+=M*(g<h?1:(h-C)/(g-C)))}if(--i,a+=8*(l+c)/(s.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var xc=null,jc=null;function Xs(e){return e.nodeType===9?e:e.ownerDocument}function wh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Th(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function vc(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var bc=null;function qp(){var e=window.event;return e&&e.type==="popstate"?e===bc?!1:(bc=e,!0):(bc=null,!1)}var Eh=typeof setTimeout=="function"?setTimeout:void 0,Vp=typeof clearTimeout=="function"?clearTimeout:void 0,Ah=typeof Promise=="function"?Promise:void 0,Xp=typeof queueMicrotask=="function"?queueMicrotask:typeof Ah<"u"?function(e){return Ah.resolve(null).then(e).catch(Zp)}:Eh;function Zp(e){setTimeout(function(){throw e})}function ka(e){return e==="head"}function _h(e,a){var n=a,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Fn(a);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Ci(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Ci(n);for(var l=n.firstChild;l;){var c=l.nextSibling,h=l.nodeName;l[Vn]||h==="SCRIPT"||h==="STYLE"||h==="LINK"&&l.rel.toLowerCase()==="stylesheet"||n.removeChild(l),l=c}}else n==="body"&&Ci(e.ownerDocument.body);n=s}while(n);Fn(a)}function Ch(e,a){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?a?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(a?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function Nc(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var n=a;switch(a=a.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Nc(n),Al(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Kp(e,a,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Vn])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var l=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=Rt(e.nextSibling),e===null)break}return null}function Qp(e,a,n){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Rt(e.nextSibling),e===null))return null;return e}function kh(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Rt(e.nextSibling),e===null))return null;return e}function Sc(e){return e.data==="$?"||e.data==="$~"}function wc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Jp(e,a){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||n.readyState!=="loading")a();else{var i=function(){a(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Rt(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var Tc=null;function Rh(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(a===0)return Rt(e.nextSibling);a--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||a++}e=e.nextSibling}return null}function Oh(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(a===0)return e;a--}else n!=="/$"&&n!=="/&"||a++}e=e.previousSibling}return null}function Dh(e,a,n){switch(a=Xs(n),e){case"html":if(e=a.documentElement,!e)throw Error(d(452));return e;case"head":if(e=a.head,!e)throw Error(d(453));return e;case"body":if(e=a.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function Ci(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Al(e)}var Ot=new Map,Mh=new Set;function Zs(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ra=Y.d;Y.d={f:$p,r:ey,D:ty,C:ay,L:ny,m:iy,X:ly,S:sy,M:ry};function $p(){var e=ra.f(),a=Fs();return e||a}function ey(e){var a=sn(e);a!==null&&a.tag===5&&a.type==="form"?Qd(a):ra.r(e)}var Bn=typeof document>"u"?null:document;function zh(e,a,n){var i=Bn;if(i&&typeof a=="string"&&a){var s=wt(a);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Mh.has(s)||(Mh.add(s),e={rel:e,crossOrigin:n,href:a},i.querySelector(s)===null&&(a=i.createElement("link"),at(a,"link",e),Ze(a),i.head.appendChild(a)))}}function ty(e){ra.D(e),zh("dns-prefetch",e,null)}function ay(e,a){ra.C(e,a),zh("preconnect",e,a)}function ny(e,a,n){ra.L(e,a,n);var i=Bn;if(i&&e&&a){var s='link[rel="preload"][as="'+wt(a)+'"]';a==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+wt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+wt(n.imageSizes)+'"]')):s+='[href="'+wt(e)+'"]';var l=s;switch(a){case"style":l=Un(e);break;case"script":l=In(e)}Ot.has(l)||(e=j({rel:"preload",href:a==="image"&&n&&n.imageSrcSet?void 0:e,as:a},n),Ot.set(l,e),i.querySelector(s)!==null||a==="style"&&i.querySelector(ki(l))||a==="script"&&i.querySelector(Ri(l))||(a=i.createElement("link"),at(a,"link",e),Ze(a),i.head.appendChild(a)))}}function iy(e,a){ra.m(e,a);var n=Bn;if(n&&e){var i=a&&typeof a.as=="string"?a.as:"script",s='link[rel="modulepreload"][as="'+wt(i)+'"][href="'+wt(e)+'"]',l=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=In(e)}if(!Ot.has(l)&&(e=j({rel:"modulepreload",href:e},a),Ot.set(l,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ri(l)))return}i=n.createElement("link"),at(i,"link",e),Ze(i),n.head.appendChild(i)}}}function sy(e,a,n){ra.S(e,a,n);var i=Bn;if(i&&e){var s=ln(i).hoistableStyles,l=Un(e);a=a||"default";var c=s.get(l);if(!c){var h={loading:0,preload:null};if(c=i.querySelector(ki(l)))h.loading=5;else{e=j({rel:"stylesheet",href:e,"data-precedence":a},n),(n=Ot.get(l))&&Ec(e,n);var g=c=i.createElement("link");Ze(g),at(g,"link",e),g._p=new Promise(function(C,M){g.onload=C,g.onerror=M}),g.addEventListener("load",function(){h.loading|=1}),g.addEventListener("error",function(){h.loading|=2}),h.loading|=4,Ks(c,a,i)}c={type:"stylesheet",instance:c,count:1,state:h},s.set(l,c)}}}function ly(e,a){ra.X(e,a);var n=Bn;if(n&&e){var i=ln(n).hoistableScripts,s=In(e),l=i.get(s);l||(l=n.querySelector(Ri(s)),l||(e=j({src:e,async:!0},a),(a=Ot.get(s))&&Ac(e,a),l=n.createElement("script"),Ze(l),at(l,"link",e),n.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},i.set(s,l))}}function ry(e,a){ra.M(e,a);var n=Bn;if(n&&e){var i=ln(n).hoistableScripts,s=In(e),l=i.get(s);l||(l=n.querySelector(Ri(s)),l||(e=j({src:e,async:!0,type:"module"},a),(a=Ot.get(s))&&Ac(e,a),l=n.createElement("script"),Ze(l),at(l,"link",e),n.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},i.set(s,l))}}function Lh(e,a,n,i){var s=(s=re.current)?Zs(s):null;if(!s)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(a=Un(n.href),n=ln(s).hoistableStyles,i=n.get(a),i||(i={type:"style",instance:null,count:0,state:null},n.set(a,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Un(n.href);var l=ln(s).hoistableStyles,c=l.get(e);if(c||(s=s.ownerDocument||s,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,c),(l=s.querySelector(ki(e)))&&!l._p&&(c.instance=l,c.state.loading=5),Ot.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ot.set(e,n),l||cy(s,e,n,c.state))),a&&i===null)throw Error(d(528,""));return c}if(a&&i!==null)throw Error(d(529,""));return null;case"script":return a=n.async,n=n.src,typeof n=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(a=In(n),n=ln(s).hoistableScripts,i=n.get(a),i||(i={type:"script",instance:null,count:0,state:null},n.set(a,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function Un(e){return'href="'+wt(e)+'"'}function ki(e){return'link[rel="stylesheet"]['+e+"]"}function Bh(e){return j({},e,{"data-precedence":e.precedence,precedence:null})}function cy(e,a,n,i){e.querySelector('link[rel="preload"][as="style"]['+a+"]")?i.loading=1:(a=e.createElement("link"),i.preload=a,a.addEventListener("load",function(){return i.loading|=1}),a.addEventListener("error",function(){return i.loading|=2}),at(a,"link",n),Ze(a),e.head.appendChild(a))}function In(e){return'[src="'+wt(e)+'"]'}function Ri(e){return"script[async]"+e}function Uh(e,a,n){if(a.count++,a.instance===null)switch(a.type){case"style":var i=e.querySelector('style[data-href~="'+wt(n.href)+'"]');if(i)return a.instance=i,Ze(i),i;var s=j({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),Ze(i),at(i,"style",s),Ks(i,n.precedence,e),a.instance=i;case"stylesheet":s=Un(n.href);var l=e.querySelector(ki(s));if(l)return a.state.loading|=4,a.instance=l,Ze(l),l;i=Bh(n),(s=Ot.get(s))&&Ec(i,s),l=(e.ownerDocument||e).createElement("link"),Ze(l);var c=l;return c._p=new Promise(function(h,g){c.onload=h,c.onerror=g}),at(l,"link",i),a.state.loading|=4,Ks(l,n.precedence,e),a.instance=l;case"script":return l=In(n.src),(s=e.querySelector(Ri(l)))?(a.instance=s,Ze(s),s):(i=n,(s=Ot.get(l))&&(i=j({},n),Ac(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),Ze(s),at(s,"link",i),e.head.appendChild(s),a.instance=s);case"void":return null;default:throw Error(d(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(i=a.instance,a.state.loading|=4,Ks(i,n.precedence,e));return a.instance}function Ks(e,a,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,l=s,c=0;c<i.length;c++){var h=i[c];if(h.dataset.precedence===a)l=h;else if(l!==s)break}l?l.parentNode.insertBefore(e,l.nextSibling):(a=n.nodeType===9?n.head:n,a.insertBefore(e,a.firstChild))}function Ec(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function Ac(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var Qs=null;function Ih(e,a,n){if(Qs===null){var i=new Map,s=Qs=new Map;s.set(n,i)}else s=Qs,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var l=n[s];if(!(l[Vn]||l[Je]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var c=l.getAttribute(a)||"";c=e+c;var h=i.get(c);h?h.push(l):i.set(c,[l])}}return i}function Fh(e,a,n){e=e.ownerDocument||e,e.head.insertBefore(n,a==="title"?e.querySelector("head > title"):null)}function oy(e,a,n){if(n===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;return a.rel==="stylesheet"?(e=a.disabled,typeof a.precedence=="string"&&e==null):!0;case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function Hh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function dy(e,a,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Un(i.href),l=a.querySelector(ki(s));if(l){a=l._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=Js.bind(e),a.then(e,e)),n.state.loading|=4,n.instance=l,Ze(l);return}l=a.ownerDocument||a,i=Bh(i),(s=Ot.get(s))&&Ec(i,s),l=l.createElement("link"),Ze(l);var c=l;c._p=new Promise(function(h,g){c.onload=h,c.onerror=g}),at(l,"link",i),n.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,a),(a=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Js.bind(e),a.addEventListener("load",n),a.addEventListener("error",n))}}var _c=0;function uy(e,a){return e.stylesheets&&e.count===0&&el(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&el(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+a);0<e.imgBytes&&_c===0&&(_c=62500*Yp());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&el(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>_c?50:800)+a);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function Js(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)el(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var $s=null;function el(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,$s=new Map,a.forEach(hy,e),$s=null,Js.call(e))}function hy(e,a){if(!(a.state.loading&4)){var n=$s.get(e);if(n)var i=n.get(null);else{n=new Map,$s.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<s.length;l++){var c=s[l];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(n.set(c.dataset.precedence,c),i=c)}i&&n.set(null,i)}s=a.instance,c=s.getAttribute("data-precedence"),l=n.get(c)||i,l===i&&n.set(null,s),n.set(c,s),this.count++,i=Js.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),l?l.parentNode.insertBefore(s,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),a.state.loading|=4}}var Oi={$$typeof:F,Provider:null,Consumer:null,_currentValue:Q,_currentValue2:Q,_threadCount:0};function fy(e,a,n,i,s,l,c,h,g){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sl(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sl(0),this.hiddenUpdates=Sl(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=l,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=g,this.incompleteTransitions=new Map}function Gh(e,a,n,i,s,l,c,h,g,C,M,H){return e=new fy(e,a,n,c,g,C,M,H,h),a=1,l===!0&&(a|=24),l=yt(3,null,null,a),e.current=l,l.stateNode=e,a=rr(),a.refCount++,e.pooledCache=a,a.refCount++,l.memoizedState={element:i,isDehydrated:n,cache:a},ur(l),e}function Ph(e){return e?(e=yn,e):yn}function Wh(e,a,n,i,s,l){s=Ph(s),i.context===null?i.context=s:i.pendingContext=s,i=ja(a),i.payload={element:n},l=l===void 0?null:l,l!==null&&(i.callback=l),n=va(e,i,a),n!==null&&(ut(n,e,a),di(n,e,a))}function Yh(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<a?n:a}}function Cc(e,a){Yh(e,a),(e=e.alternate)&&Yh(e,a)}function qh(e){if(e.tag===13||e.tag===31){var a=Ga(e,67108864);a!==null&&ut(a,e,67108864),Cc(e,67108864)}}function Vh(e){if(e.tag===13||e.tag===31){var a=bt();a=wl(a);var n=Ga(e,a);n!==null&&ut(n,e,a),Cc(e,a)}}var tl=!0;function my(e,a,n,i){var s=D.T;D.T=null;var l=Y.p;try{Y.p=2,kc(e,a,n,i)}finally{Y.p=l,D.T=s}}function py(e,a,n,i){var s=D.T;D.T=null;var l=Y.p;try{Y.p=8,kc(e,a,n,i)}finally{Y.p=l,D.T=s}}function kc(e,a,n,i){if(tl){var s=Rc(i);if(s===null)yc(e,a,i,al,n),Zh(e,i);else if(gy(s,e,a,n,i))i.stopPropagation();else if(Zh(e,i),a&4&&-1<yy.indexOf(e)){for(;s!==null;){var l=sn(s);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var c=Ba(l.pendingLanes);if(c!==0){var h=l;for(h.pendingLanes|=2,h.entangledLanes|=2;c;){var g=1<<31-mt(c);h.entanglements[1]|=g,c&=~g}Ht(l),(be&6)===0&&(Us=ht()+500,Ei(0))}}break;case 31:case 13:h=Ga(l,2),h!==null&&ut(h,l,2),Fs(),Cc(l,2)}if(l=Rc(i),l===null&&yc(e,a,i,al,n),l===s)break;s=l}s!==null&&i.stopPropagation()}else yc(e,a,i,null,n)}}function Rc(e){return e=Dl(e),Oc(e)}var al=null;function Oc(e){if(al=null,e=nn(e),e!==null){var a=p(e);if(a===null)e=null;else{var n=a.tag;if(n===13){if(e=y(a),e!==null)return e;e=null}else if(n===31){if(e=T(a),e!==null)return e;e=null}else if(n===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return al=e,null}function Xh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(tm()){case to:return 2;case ao:return 8;case Yi:case am:return 32;case no:return 268435456;default:return 32}default:return 32}}var Dc=!1,Ra=null,Oa=null,Da=null,Di=new Map,Mi=new Map,Ma=[],yy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Zh(e,a){switch(e){case"focusin":case"focusout":Ra=null;break;case"dragenter":case"dragleave":Oa=null;break;case"mouseover":case"mouseout":Da=null;break;case"pointerover":case"pointerout":Di.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mi.delete(a.pointerId)}}function zi(e,a,n,i,s,l){return e===null||e.nativeEvent!==l?(e={blockedOn:a,domEventName:n,eventSystemFlags:i,nativeEvent:l,targetContainers:[s]},a!==null&&(a=sn(a),a!==null&&qh(a)),e):(e.eventSystemFlags|=i,a=e.targetContainers,s!==null&&a.indexOf(s)===-1&&a.push(s),e)}function gy(e,a,n,i,s){switch(a){case"focusin":return Ra=zi(Ra,e,a,n,i,s),!0;case"dragenter":return Oa=zi(Oa,e,a,n,i,s),!0;case"mouseover":return Da=zi(Da,e,a,n,i,s),!0;case"pointerover":var l=s.pointerId;return Di.set(l,zi(Di.get(l)||null,e,a,n,i,s)),!0;case"gotpointercapture":return l=s.pointerId,Mi.set(l,zi(Mi.get(l)||null,e,a,n,i,s)),!0}return!1}function Kh(e){var a=nn(e.target);if(a!==null){var n=p(a);if(n!==null){if(a=n.tag,a===13){if(a=y(n),a!==null){e.blockedOn=a,oo(e.priority,function(){Vh(n)});return}}else if(a===31){if(a=T(n),a!==null){e.blockedOn=a,oo(e.priority,function(){Vh(n)});return}}else if(a===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function nl(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var n=Rc(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Ol=i,n.target.dispatchEvent(i),Ol=null}else return a=sn(n),a!==null&&qh(a),e.blockedOn=n,!1;a.shift()}return!0}function Qh(e,a,n){nl(e)&&n.delete(a)}function xy(){Dc=!1,Ra!==null&&nl(Ra)&&(Ra=null),Oa!==null&&nl(Oa)&&(Oa=null),Da!==null&&nl(Da)&&(Da=null),Di.forEach(Qh),Mi.forEach(Qh)}function il(e,a){e.blockedOn===a&&(e.blockedOn=null,Dc||(Dc=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,xy)))}var sl=null;function Jh(e){sl!==e&&(sl=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){sl===e&&(sl=null);for(var a=0;a<e.length;a+=3){var n=e[a],i=e[a+1],s=e[a+2];if(typeof i!="function"){if(Oc(i||n)===null)continue;break}var l=sn(n);l!==null&&(e.splice(a,3),a-=3,Rr(l,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Fn(e){function a(g){return il(g,e)}Ra!==null&&il(Ra,e),Oa!==null&&il(Oa,e),Da!==null&&il(Da,e),Di.forEach(a),Mi.forEach(a);for(var n=0;n<Ma.length;n++){var i=Ma[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Ma.length&&(n=Ma[0],n.blockedOn===null);)Kh(n),n.blockedOn===null&&Ma.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],l=n[i+1],c=s[st]||null;if(typeof l=="function")c||Jh(n);else if(c){var h=null;if(l&&l.hasAttribute("formAction")){if(s=l,c=l[st]||null)h=c.formAction;else if(Oc(s)!==null)continue}else h=c.action;typeof h=="function"?n[i+1]=h:(n.splice(i,3),i-=3),Jh(n)}}}function $h(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(c){return s=c})},focusReset:"manual",scroll:"manual"})}function a(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),s!==null&&(s(),s=null)}}}function Mc(e){this._internalRoot=e}ll.prototype.render=Mc.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(d(409));var n=a.current,i=bt();Wh(n,i,e,a,null,null)},ll.prototype.unmount=Mc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;Wh(e.current,2,null,e,null,null),Fs(),a[an]=null}};function ll(e){this._internalRoot=e}ll.prototype.unstable_scheduleHydration=function(e){if(e){var a=co();e={blockedOn:null,target:e,priority:a};for(var n=0;n<Ma.length&&a!==0&&a<Ma[n].priority;n++);Ma.splice(n,0,e),n===0&&Kh(e)}};var ef=o.version;if(ef!=="19.2.4")throw Error(d(527,ef,"19.2.4"));Y.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=m(a),e=e!==null?N(e):null,e=e===null?null:e.stateNode,e};var jy={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:D,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var rl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rl.isDisabled&&rl.supportsFiber)try{Wn=rl.inject(jy),ft=rl}catch{}}return Bi.createRoot=function(e,a){if(!f(e))throw Error(d(299));var n=!1,i="",s=ru,l=cu,c=ou;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(l=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError)),a=Gh(e,1,!1,null,null,n,i,null,s,l,c,$h),e[an]=a.current,pc(e),new Mc(a)},Bi.hydrateRoot=function(e,a,n){if(!f(e))throw Error(d(299));var i=!1,s="",l=ru,c=cu,h=ou,g=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(h=n.onRecoverableError),n.formState!==void 0&&(g=n.formState)),a=Gh(e,1,!0,a,n??null,i,s,g,l,c,h,$h),a.context=Ph(null),n=a.current,i=bt(),i=wl(i),s=ja(i),s.callback=null,va(n,s,i),n=i,a.current.lanes=n,qn(a,n),Ht(a),e[an]=a.current,pc(e),new ll(a)},Bi.version="19.2.4",Bi}var uf;function Cy(){if(uf)return Bc.exports;uf=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(o){console.error(o)}}return r(),Bc.exports=_y(),Bc.exports}var ky=Cy();var hf="popstate";function Ry(r={}){function o(d,f){let{pathname:p,search:y,hash:T}=d.location;return Wc("",{pathname:p,search:y,hash:T},f.state&&f.state.usr||null,f.state&&f.state.key||"default")}function u(d,f){return typeof f=="string"?f:Fi(f)}return Dy(o,u,null,r)}function Le(r,o){if(r===!1||r===null||typeof r>"u")throw new Error(o)}function Pt(r,o){if(!r){typeof console<"u"&&console.warn(o);try{throw new Error(o)}catch{}}}function Oy(){return Math.random().toString(36).substring(2,10)}function ff(r,o){return{usr:r.state,key:r.key,idx:o}}function Wc(r,o,u=null,d){return{pathname:typeof r=="string"?r:r.pathname,search:"",hash:"",...typeof o=="string"?Hn(o):o,state:u,key:o&&o.key||d||Oy()}}function Fi({pathname:r="/",search:o="",hash:u=""}){return o&&o!=="?"&&(r+=o.charAt(0)==="?"?o:"?"+o),u&&u!=="#"&&(r+=u.charAt(0)==="#"?u:"#"+u),r}function Hn(r){let o={};if(r){let u=r.indexOf("#");u>=0&&(o.hash=r.substring(u),r=r.substring(0,u));let d=r.indexOf("?");d>=0&&(o.search=r.substring(d),r=r.substring(0,d)),r&&(o.pathname=r)}return o}function Dy(r,o,u,d={}){let{window:f=document.defaultView,v5Compat:p=!1}=d,y=f.history,T="POP",x=null,m=N();m==null&&(m=0,y.replaceState({...y.state,idx:m},""));function N(){return(y.state||{idx:null}).idx}function j(){T="POP";let A=N(),L=A==null?null:A-m;m=A,x&&x({action:T,location:w.location,delta:L})}function B(A,L){T="PUSH";let R=Wc(w.location,A,L);m=N()+1;let F=ff(R,m),J=w.createHref(R);try{y.pushState(F,"",J)}catch(ee){if(ee instanceof DOMException&&ee.name==="DataCloneError")throw ee;f.location.assign(J)}p&&x&&x({action:T,location:w.location,delta:1})}function P(A,L){T="REPLACE";let R=Wc(w.location,A,L);m=N();let F=ff(R,m),J=w.createHref(R);y.replaceState(F,"",J),p&&x&&x({action:T,location:w.location,delta:0})}function E(A){return My(A)}let w={get action(){return T},get location(){return r(f,y)},listen(A){if(x)throw new Error("A history only accepts one active listener");return f.addEventListener(hf,j),x=A,()=>{f.removeEventListener(hf,j),x=null}},createHref(A){return o(f,A)},createURL:E,encodeLocation(A){let L=E(A);return{pathname:L.pathname,search:L.search,hash:L.hash}},push:B,replace:P,go(A){return y.go(A)}};return w}function My(r,o=!1){let u="http://localhost";typeof window<"u"&&(u=window.location.origin!=="null"?window.location.origin:window.location.href),Le(u,"No window.location.(origin|href) available to create URL");let d=typeof r=="string"?r:Fi(r);return d=d.replace(/ $/,"%20"),!o&&d.startsWith("//")&&(d=u+d),new URL(d,u)}function Ef(r,o,u="/"){return zy(r,o,u,!1)}function zy(r,o,u,d){let f=typeof o=="string"?Hn(o):o,p=oa(f.pathname||"/",u);if(p==null)return null;let y=Af(r);Ly(y);let T=null;for(let x=0;T==null&&x<y.length;++x){let m=Vy(p);T=Yy(y[x],m,d)}return T}function Af(r,o=[],u=[],d="",f=!1){let p=(y,T,x=f,m)=>{let N={relativePath:m===void 0?y.path||"":m,caseSensitive:y.caseSensitive===!0,childrenIndex:T,route:y};if(N.relativePath.startsWith("/")){if(!N.relativePath.startsWith(d)&&x)return;Le(N.relativePath.startsWith(d),`Absolute route path "${N.relativePath}" nested under path "${d}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),N.relativePath=N.relativePath.slice(d.length)}let j=ca([d,N.relativePath]),B=u.concat(N);y.children&&y.children.length>0&&(Le(y.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${j}".`),Af(y.children,o,B,j,x)),!(y.path==null&&!y.index)&&o.push({path:j,score:Py(j,y.index),routesMeta:B})};return r.forEach((y,T)=>{if(y.path===""||!y.path?.includes("?"))p(y,T);else for(let x of _f(y.path))p(y,T,!0,x)}),o}function _f(r){let o=r.split("/");if(o.length===0)return[];let[u,...d]=o,f=u.endsWith("?"),p=u.replace(/\?$/,"");if(d.length===0)return f?[p,""]:[p];let y=_f(d.join("/")),T=[];return T.push(...y.map(x=>x===""?p:[p,x].join("/"))),f&&T.push(...y),T.map(x=>r.startsWith("/")&&x===""?"/":x)}function Ly(r){r.sort((o,u)=>o.score!==u.score?u.score-o.score:Wy(o.routesMeta.map(d=>d.childrenIndex),u.routesMeta.map(d=>d.childrenIndex)))}var By=/^:[\w-]+$/,Uy=3,Iy=2,Fy=1,Hy=10,Gy=-2,mf=r=>r==="*";function Py(r,o){let u=r.split("/"),d=u.length;return u.some(mf)&&(d+=Gy),o&&(d+=Iy),u.filter(f=>!mf(f)).reduce((f,p)=>f+(By.test(p)?Uy:p===""?Fy:Hy),d)}function Wy(r,o){return r.length===o.length&&r.slice(0,-1).every((d,f)=>d===o[f])?r[r.length-1]-o[o.length-1]:0}function Yy(r,o,u=!1){let{routesMeta:d}=r,f={},p="/",y=[];for(let T=0;T<d.length;++T){let x=d[T],m=T===d.length-1,N=p==="/"?o:o.slice(p.length)||"/",j=ul({path:x.relativePath,caseSensitive:x.caseSensitive,end:m},N),B=x.route;if(!j&&m&&u&&!d[d.length-1].route.index&&(j=ul({path:x.relativePath,caseSensitive:x.caseSensitive,end:!1},N)),!j)return null;Object.assign(f,j.params),y.push({params:f,pathname:ca([p,j.pathname]),pathnameBase:Qy(ca([p,j.pathnameBase])),route:B}),j.pathnameBase!=="/"&&(p=ca([p,j.pathnameBase]))}return y}function ul(r,o){typeof r=="string"&&(r={path:r,caseSensitive:!1,end:!0});let[u,d]=qy(r.path,r.caseSensitive,r.end),f=o.match(u);if(!f)return null;let p=f[0],y=p.replace(/(.)\/+$/,"$1"),T=f.slice(1);return{params:d.reduce((m,{paramName:N,isOptional:j},B)=>{if(N==="*"){let E=T[B]||"";y=p.slice(0,p.length-E.length).replace(/(.)\/+$/,"$1")}const P=T[B];return j&&!P?m[N]=void 0:m[N]=(P||"").replace(/%2F/g,"/"),m},{}),pathname:p,pathnameBase:y,pattern:r}}function qy(r,o=!1,u=!0){Pt(r==="*"||!r.endsWith("*")||r.endsWith("/*"),`Route path "${r}" will be treated as if it were "${r.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${r.replace(/\*$/,"/*")}".`);let d=[],f="^"+r.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(y,T,x)=>(d.push({paramName:T,isOptional:x!=null}),x?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return r.endsWith("*")?(d.push({paramName:"*"}),f+=r==="*"||r==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):u?f+="\\/*$":r!==""&&r!=="/"&&(f+="(?:(?=\\/|$))"),[new RegExp(f,o?void 0:"i"),d]}function Vy(r){try{return r.split("/").map(o=>decodeURIComponent(o).replace(/\//g,"%2F")).join("/")}catch(o){return Pt(!1,`The URL path "${r}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${o}).`),r}}function oa(r,o){if(o==="/")return r;if(!r.toLowerCase().startsWith(o.toLowerCase()))return null;let u=o.endsWith("/")?o.length-1:o.length,d=r.charAt(u);return d&&d!=="/"?null:r.slice(u)||"/"}var Xy=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function Zy(r,o="/"){let{pathname:u,search:d="",hash:f=""}=typeof r=="string"?Hn(r):r,p;return u?(u=u.replace(/\/\/+/g,"/"),u.startsWith("/")?p=pf(u.substring(1),"/"):p=pf(u,o)):p=o,{pathname:p,search:Jy(d),hash:$y(f)}}function pf(r,o){let u=o.replace(/\/+$/,"").split("/");return r.split("/").forEach(f=>{f===".."?u.length>1&&u.pop():f!=="."&&u.push(f)}),u.length>1?u.join("/"):"/"}function Hc(r,o,u,d){return`Cannot include a '${r}' character in a manually specified \`to.${o}\` field [${JSON.stringify(d)}].  Please separate it out to the \`to.${u}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Ky(r){return r.filter((o,u)=>u===0||o.route.path&&o.route.path.length>0)}function Cf(r){let o=Ky(r);return o.map((u,d)=>d===o.length-1?u.pathname:u.pathnameBase)}function kf(r,o,u,d=!1){let f;typeof r=="string"?f=Hn(r):(f={...r},Le(!f.pathname||!f.pathname.includes("?"),Hc("?","pathname","search",f)),Le(!f.pathname||!f.pathname.includes("#"),Hc("#","pathname","hash",f)),Le(!f.search||!f.search.includes("#"),Hc("#","search","hash",f)));let p=r===""||f.pathname==="",y=p?"/":f.pathname,T;if(y==null)T=u;else{let j=o.length-1;if(!d&&y.startsWith("..")){let B=y.split("/");for(;B[0]==="..";)B.shift(),j-=1;f.pathname=B.join("/")}T=j>=0?o[j]:"/"}let x=Zy(f,T),m=y&&y!=="/"&&y.endsWith("/"),N=(p||y===".")&&u.endsWith("/");return!x.pathname.endsWith("/")&&(m||N)&&(x.pathname+="/"),x}var ca=r=>r.join("/").replace(/\/\/+/g,"/"),Qy=r=>r.replace(/\/+$/,"").replace(/^\/*/,"/"),Jy=r=>!r||r==="?"?"":r.startsWith("?")?r:"?"+r,$y=r=>!r||r==="#"?"":r.startsWith("#")?r:"#"+r,eg=class{constructor(r,o,u,d=!1){this.status=r,this.statusText=o||"",this.internal=d,u instanceof Error?(this.data=u.toString(),this.error=u):this.data=u}};function tg(r){return r!=null&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.internal=="boolean"&&"data"in r}function ag(r){return r.map(o=>o.route.path).filter(Boolean).join("/").replace(/\/\/*/g,"/")||"/"}var Rf=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Of(r,o){let u=r;if(typeof u!="string"||!Xy.test(u))return{absoluteURL:void 0,isExternal:!1,to:u};let d=u,f=!1;if(Rf)try{let p=new URL(window.location.href),y=u.startsWith("//")?new URL(p.protocol+u):new URL(u),T=oa(y.pathname,o);y.origin===p.origin&&T!=null?u=T+y.search+y.hash:f=!0}catch{Pt(!1,`<Link to="${u}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:d,isExternal:f,to:u}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Df=["POST","PUT","PATCH","DELETE"];new Set(Df);var ng=["GET",...Df];new Set(ng);var Gn=z.createContext(null);Gn.displayName="DataRouter";var fl=z.createContext(null);fl.displayName="DataRouterState";var ig=z.createContext(!1),Mf=z.createContext({isTransitioning:!1});Mf.displayName="ViewTransition";var sg=z.createContext(new Map);sg.displayName="Fetchers";var lg=z.createContext(null);lg.displayName="Await";var Dt=z.createContext(null);Dt.displayName="Navigation";var Hi=z.createContext(null);Hi.displayName="Location";var da=z.createContext({outlet:null,matches:[],isDataRoute:!1});da.displayName="Route";var Vc=z.createContext(null);Vc.displayName="RouteError";var zf="REACT_ROUTER_ERROR",rg="REDIRECT",cg="ROUTE_ERROR_RESPONSE";function og(r){if(r.startsWith(`${zf}:${rg}:{`))try{let o=JSON.parse(r.slice(28));if(typeof o=="object"&&o&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.location=="string"&&typeof o.reloadDocument=="boolean"&&typeof o.replace=="boolean")return o}catch{}}function dg(r){if(r.startsWith(`${zf}:${cg}:{`))try{let o=JSON.parse(r.slice(40));if(typeof o=="object"&&o&&typeof o.status=="number"&&typeof o.statusText=="string")return new eg(o.status,o.statusText,o.data)}catch{}}function ug(r,{relative:o}={}){Le(Gi(),"useHref() may be used only in the context of a <Router> component.");let{basename:u,navigator:d}=z.useContext(Dt),{hash:f,pathname:p,search:y}=Pi(r,{relative:o}),T=p;return u!=="/"&&(T=p==="/"?u:ca([u,p])),d.createHref({pathname:T,search:y,hash:f})}function Gi(){return z.useContext(Hi)!=null}function tn(){return Le(Gi(),"useLocation() may be used only in the context of a <Router> component."),z.useContext(Hi).location}var Lf="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Bf(r){z.useContext(Dt).static||z.useLayoutEffect(r)}function hg(){let{isDataRoute:r}=z.useContext(da);return r?Tg():fg()}function fg(){Le(Gi(),"useNavigate() may be used only in the context of a <Router> component.");let r=z.useContext(Gn),{basename:o,navigator:u}=z.useContext(Dt),{matches:d}=z.useContext(da),{pathname:f}=tn(),p=JSON.stringify(Cf(d)),y=z.useRef(!1);return Bf(()=>{y.current=!0}),z.useCallback((x,m={})=>{if(Pt(y.current,Lf),!y.current)return;if(typeof x=="number"){u.go(x);return}let N=kf(x,JSON.parse(p),f,m.relative==="path");r==null&&o!=="/"&&(N.pathname=N.pathname==="/"?o:ca([o,N.pathname])),(m.replace?u.replace:u.push)(N,m.state,m)},[o,u,p,f,r])}z.createContext(null);function Pi(r,{relative:o}={}){let{matches:u}=z.useContext(da),{pathname:d}=tn(),f=JSON.stringify(Cf(u));return z.useMemo(()=>kf(r,JSON.parse(f),d,o==="path"),[r,f,d,o])}function mg(r,o){return Uf(r,o)}function Uf(r,o,u,d,f){Le(Gi(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:p}=z.useContext(Dt),{matches:y}=z.useContext(da),T=y[y.length-1],x=T?T.params:{},m=T?T.pathname:"/",N=T?T.pathnameBase:"/",j=T&&T.route;{let R=j&&j.path||"";Ff(m,!j||R.endsWith("*")||R.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${R}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${R}"> to <Route path="${R==="/"?"*":`${R}/*`}">.`)}let B=tn(),P;if(o){let R=typeof o=="string"?Hn(o):o;Le(N==="/"||R.pathname?.startsWith(N),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${N}" but pathname "${R.pathname}" was given in the \`location\` prop.`),P=R}else P=B;let E=P.pathname||"/",w=E;if(N!=="/"){let R=N.replace(/^\//,"").split("/");w="/"+E.replace(/^\//,"").split("/").slice(R.length).join("/")}let A=Ef(r,{pathname:w});Pt(j||A!=null,`No routes matched location "${P.pathname}${P.search}${P.hash}" `),Pt(A==null||A[A.length-1].route.element!==void 0||A[A.length-1].route.Component!==void 0||A[A.length-1].route.lazy!==void 0,`Matched leaf route at location "${P.pathname}${P.search}${P.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let L=jg(A&&A.map(R=>Object.assign({},R,{params:Object.assign({},x,R.params),pathname:ca([N,p.encodeLocation?p.encodeLocation(R.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:R.pathname]),pathnameBase:R.pathnameBase==="/"?N:ca([N,p.encodeLocation?p.encodeLocation(R.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:R.pathnameBase])})),y,u,d,f);return o&&L?z.createElement(Hi.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...P},navigationType:"POP"}},L):L}function pg(){let r=wg(),o=tg(r)?`${r.status} ${r.statusText}`:r instanceof Error?r.message:JSON.stringify(r),u=r instanceof Error?r.stack:null,d="rgba(200,200,200, 0.5)",f={padding:"0.5rem",backgroundColor:d},p={padding:"2px 4px",backgroundColor:d},y=null;return console.error("Error handled by React Router default ErrorBoundary:",r),y=z.createElement(z.Fragment,null,z.createElement("p",null,"💿 Hey developer 👋"),z.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",z.createElement("code",{style:p},"ErrorBoundary")," or"," ",z.createElement("code",{style:p},"errorElement")," prop on your route.")),z.createElement(z.Fragment,null,z.createElement("h2",null,"Unexpected Application Error!"),z.createElement("h3",{style:{fontStyle:"italic"}},o),u?z.createElement("pre",{style:f},u):null,y)}var yg=z.createElement(pg,null),If=class extends z.Component{constructor(r){super(r),this.state={location:r.location,revalidation:r.revalidation,error:r.error}}static getDerivedStateFromError(r){return{error:r}}static getDerivedStateFromProps(r,o){return o.location!==r.location||o.revalidation!=="idle"&&r.revalidation==="idle"?{error:r.error,location:r.location,revalidation:r.revalidation}:{error:r.error!==void 0?r.error:o.error,location:o.location,revalidation:r.revalidation||o.revalidation}}componentDidCatch(r,o){this.props.onError?this.props.onError(r,o):console.error("React Router caught the following error during render",r)}render(){let r=this.state.error;if(this.context&&typeof r=="object"&&r&&"digest"in r&&typeof r.digest=="string"){const u=dg(r.digest);u&&(r=u)}let o=r!==void 0?z.createElement(da.Provider,{value:this.props.routeContext},z.createElement(Vc.Provider,{value:r,children:this.props.component})):this.props.children;return this.context?z.createElement(gg,{error:r},o):o}};If.contextType=ig;var Gc=new WeakMap;function gg({children:r,error:o}){let{basename:u}=z.useContext(Dt);if(typeof o=="object"&&o&&"digest"in o&&typeof o.digest=="string"){let d=og(o.digest);if(d){let f=Gc.get(o);if(f)throw f;let p=Of(d.location,u);if(Rf&&!Gc.get(o))if(p.isExternal||d.reloadDocument)window.location.href=p.absoluteURL||p.to;else{const y=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(p.to,{replace:d.replace}));throw Gc.set(o,y),y}return z.createElement("meta",{httpEquiv:"refresh",content:`0;url=${p.absoluteURL||p.to}`})}}return r}function xg({routeContext:r,match:o,children:u}){let d=z.useContext(Gn);return d&&d.static&&d.staticContext&&(o.route.errorElement||o.route.ErrorBoundary)&&(d.staticContext._deepestRenderedBoundaryId=o.route.id),z.createElement(da.Provider,{value:r},u)}function jg(r,o=[],u=null,d=null,f=null){if(r==null){if(!u)return null;if(u.errors)r=u.matches;else if(o.length===0&&!u.initialized&&u.matches.length>0)r=u.matches;else return null}let p=r,y=u?.errors;if(y!=null){let N=p.findIndex(j=>j.route.id&&y?.[j.route.id]!==void 0);Le(N>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(y).join(",")}`),p=p.slice(0,Math.min(p.length,N+1))}let T=!1,x=-1;if(u)for(let N=0;N<p.length;N++){let j=p[N];if((j.route.HydrateFallback||j.route.hydrateFallbackElement)&&(x=N),j.route.id){let{loaderData:B,errors:P}=u,E=j.route.loader&&!B.hasOwnProperty(j.route.id)&&(!P||P[j.route.id]===void 0);if(j.route.lazy||E){T=!0,x>=0?p=p.slice(0,x+1):p=[p[0]];break}}}let m=u&&d?(N,j)=>{d(N,{location:u.location,params:u.matches?.[0]?.params??{},unstable_pattern:ag(u.matches),errorInfo:j})}:void 0;return p.reduceRight((N,j,B)=>{let P,E=!1,w=null,A=null;u&&(P=y&&j.route.id?y[j.route.id]:void 0,w=j.route.errorElement||yg,T&&(x<0&&B===0?(Ff("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),E=!0,A=null):x===B&&(E=!0,A=j.route.hydrateFallbackElement||null)));let L=o.concat(p.slice(0,B+1)),R=()=>{let F;return P?F=w:E?F=A:j.route.Component?F=z.createElement(j.route.Component,null):j.route.element?F=j.route.element:F=N,z.createElement(xg,{match:j,routeContext:{outlet:N,matches:L,isDataRoute:u!=null},children:F})};return u&&(j.route.ErrorBoundary||j.route.errorElement||B===0)?z.createElement(If,{location:u.location,revalidation:u.revalidation,component:w,error:P,children:R(),routeContext:{outlet:null,matches:L,isDataRoute:!0},onError:m}):R()},null)}function Xc(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function vg(r){let o=z.useContext(Gn);return Le(o,Xc(r)),o}function bg(r){let o=z.useContext(fl);return Le(o,Xc(r)),o}function Ng(r){let o=z.useContext(da);return Le(o,Xc(r)),o}function Zc(r){let o=Ng(r),u=o.matches[o.matches.length-1];return Le(u.route.id,`${r} can only be used on routes that contain a unique "id"`),u.route.id}function Sg(){return Zc("useRouteId")}function wg(){let r=z.useContext(Vc),o=bg("useRouteError"),u=Zc("useRouteError");return r!==void 0?r:o.errors?.[u]}function Tg(){let{router:r}=vg("useNavigate"),o=Zc("useNavigate"),u=z.useRef(!1);return Bf(()=>{u.current=!0}),z.useCallback(async(f,p={})=>{Pt(u.current,Lf),u.current&&(typeof f=="number"?await r.navigate(f):await r.navigate(f,{fromRouteId:o,...p}))},[r,o])}var yf={};function Ff(r,o,u){!o&&!yf[r]&&(yf[r]=!0,Pt(!1,u))}z.memo(Eg);function Eg({routes:r,future:o,state:u,onError:d}){return Uf(r,void 0,u,d,o)}function ke(r){Le(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Ag({basename:r="/",children:o=null,location:u,navigationType:d="POP",navigator:f,static:p=!1,unstable_useTransitions:y}){Le(!Gi(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let T=r.replace(/^\/*/,"/"),x=z.useMemo(()=>({basename:T,navigator:f,static:p,unstable_useTransitions:y,future:{}}),[T,f,p,y]);typeof u=="string"&&(u=Hn(u));let{pathname:m="/",search:N="",hash:j="",state:B=null,key:P="default"}=u,E=z.useMemo(()=>{let w=oa(m,T);return w==null?null:{location:{pathname:w,search:N,hash:j,state:B,key:P},navigationType:d}},[T,m,N,j,B,P,d]);return Pt(E!=null,`<Router basename="${T}"> is not able to match the URL "${m}${N}${j}" because it does not start with the basename, so the <Router> won't render anything.`),E==null?null:z.createElement(Dt.Provider,{value:x},z.createElement(Hi.Provider,{children:o,value:E}))}function _g({children:r,location:o}){return mg(Yc(r),o)}function Yc(r,o=[]){let u=[];return z.Children.forEach(r,(d,f)=>{if(!z.isValidElement(d))return;let p=[...o,f];if(d.type===z.Fragment){u.push.apply(u,Yc(d.props.children,p));return}Le(d.type===ke,`[${typeof d.type=="string"?d.type:d.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Le(!d.props.index||!d.props.children,"An index route cannot have child routes.");let y={id:d.props.id||p.join("-"),caseSensitive:d.props.caseSensitive,element:d.props.element,Component:d.props.Component,index:d.props.index,path:d.props.path,middleware:d.props.middleware,loader:d.props.loader,action:d.props.action,hydrateFallbackElement:d.props.hydrateFallbackElement,HydrateFallback:d.props.HydrateFallback,errorElement:d.props.errorElement,ErrorBoundary:d.props.ErrorBoundary,hasErrorBoundary:d.props.hasErrorBoundary===!0||d.props.ErrorBoundary!=null||d.props.errorElement!=null,shouldRevalidate:d.props.shouldRevalidate,handle:d.props.handle,lazy:d.props.lazy};d.props.children&&(y.children=Yc(d.props.children,p)),u.push(y)}),u}var ol="get",dl="application/x-www-form-urlencoded";function ml(r){return typeof HTMLElement<"u"&&r instanceof HTMLElement}function Cg(r){return ml(r)&&r.tagName.toLowerCase()==="button"}function kg(r){return ml(r)&&r.tagName.toLowerCase()==="form"}function Rg(r){return ml(r)&&r.tagName.toLowerCase()==="input"}function Og(r){return!!(r.metaKey||r.altKey||r.ctrlKey||r.shiftKey)}function Dg(r,o){return r.button===0&&(!o||o==="_self")&&!Og(r)}var cl=null;function Mg(){if(cl===null)try{new FormData(document.createElement("form"),0),cl=!1}catch{cl=!0}return cl}var zg=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Pc(r){return r!=null&&!zg.has(r)?(Pt(!1,`"${r}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${dl}"`),null):r}function Lg(r,o){let u,d,f,p,y;if(kg(r)){let T=r.getAttribute("action");d=T?oa(T,o):null,u=r.getAttribute("method")||ol,f=Pc(r.getAttribute("enctype"))||dl,p=new FormData(r)}else if(Cg(r)||Rg(r)&&(r.type==="submit"||r.type==="image")){let T=r.form;if(T==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let x=r.getAttribute("formaction")||T.getAttribute("action");if(d=x?oa(x,o):null,u=r.getAttribute("formmethod")||T.getAttribute("method")||ol,f=Pc(r.getAttribute("formenctype"))||Pc(T.getAttribute("enctype"))||dl,p=new FormData(T,r),!Mg()){let{name:m,type:N,value:j}=r;if(N==="image"){let B=m?`${m}.`:"";p.append(`${B}x`,"0"),p.append(`${B}y`,"0")}else m&&p.append(m,j)}}else{if(ml(r))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');u=ol,d=null,f=dl,y=r}return p&&f==="text/plain"&&(y=p,p=void 0),{action:d,method:u.toLowerCase(),encType:f,formData:p,body:y}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Kc(r,o){if(r===!1||r===null||typeof r>"u")throw new Error(o)}function Bg(r,o,u,d){let f=typeof r=="string"?new URL(r,typeof window>"u"?"server://singlefetch/":window.location.origin):r;return u?f.pathname.endsWith("/")?f.pathname=`${f.pathname}_.${d}`:f.pathname=`${f.pathname}.${d}`:f.pathname==="/"?f.pathname=`_root.${d}`:o&&oa(f.pathname,o)==="/"?f.pathname=`${o.replace(/\/$/,"")}/_root.${d}`:f.pathname=`${f.pathname.replace(/\/$/,"")}.${d}`,f}async function Ug(r,o){if(r.id in o)return o[r.id];try{let u=await import(r.module);return o[r.id]=u,u}catch(u){return console.error(`Error loading route module \`${r.module}\`, reloading page...`),console.error(u),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Ig(r){return r==null?!1:r.href==null?r.rel==="preload"&&typeof r.imageSrcSet=="string"&&typeof r.imageSizes=="string":typeof r.rel=="string"&&typeof r.href=="string"}async function Fg(r,o,u){let d=await Promise.all(r.map(async f=>{let p=o.routes[f.route.id];if(p){let y=await Ug(p,u);return y.links?y.links():[]}return[]}));return Wg(d.flat(1).filter(Ig).filter(f=>f.rel==="stylesheet"||f.rel==="preload").map(f=>f.rel==="stylesheet"?{...f,rel:"prefetch",as:"style"}:{...f,rel:"prefetch"}))}function gf(r,o,u,d,f,p){let y=(x,m)=>u[m]?x.route.id!==u[m].route.id:!0,T=(x,m)=>u[m].pathname!==x.pathname||u[m].route.path?.endsWith("*")&&u[m].params["*"]!==x.params["*"];return p==="assets"?o.filter((x,m)=>y(x,m)||T(x,m)):p==="data"?o.filter((x,m)=>{let N=d.routes[x.route.id];if(!N||!N.hasLoader)return!1;if(y(x,m)||T(x,m))return!0;if(x.route.shouldRevalidate){let j=x.route.shouldRevalidate({currentUrl:new URL(f.pathname+f.search+f.hash,window.origin),currentParams:u[0]?.params||{},nextUrl:new URL(r,window.origin),nextParams:x.params,defaultShouldRevalidate:!0});if(typeof j=="boolean")return j}return!0}):[]}function Hg(r,o,{includeHydrateFallback:u}={}){return Gg(r.map(d=>{let f=o.routes[d.route.id];if(!f)return[];let p=[f.module];return f.clientActionModule&&(p=p.concat(f.clientActionModule)),f.clientLoaderModule&&(p=p.concat(f.clientLoaderModule)),u&&f.hydrateFallbackModule&&(p=p.concat(f.hydrateFallbackModule)),f.imports&&(p=p.concat(f.imports)),p}).flat(1))}function Gg(r){return[...new Set(r)]}function Pg(r){let o={},u=Object.keys(r).sort();for(let d of u)o[d]=r[d];return o}function Wg(r,o){let u=new Set;return new Set(o),r.reduce((d,f)=>{let p=JSON.stringify(Pg(f));return u.has(p)||(u.add(p),d.push({key:p,link:f})),d},[])}function Hf(){let r=z.useContext(Gn);return Kc(r,"You must render this element inside a <DataRouterContext.Provider> element"),r}function Yg(){let r=z.useContext(fl);return Kc(r,"You must render this element inside a <DataRouterStateContext.Provider> element"),r}var Qc=z.createContext(void 0);Qc.displayName="FrameworkContext";function Gf(){let r=z.useContext(Qc);return Kc(r,"You must render this element inside a <HydratedRouter> element"),r}function qg(r,o){let u=z.useContext(Qc),[d,f]=z.useState(!1),[p,y]=z.useState(!1),{onFocus:T,onBlur:x,onMouseEnter:m,onMouseLeave:N,onTouchStart:j}=o,B=z.useRef(null);z.useEffect(()=>{if(r==="render"&&y(!0),r==="viewport"){let w=L=>{L.forEach(R=>{y(R.isIntersecting)})},A=new IntersectionObserver(w,{threshold:.5});return B.current&&A.observe(B.current),()=>{A.disconnect()}}},[r]),z.useEffect(()=>{if(d){let w=setTimeout(()=>{y(!0)},100);return()=>{clearTimeout(w)}}},[d]);let P=()=>{f(!0)},E=()=>{f(!1),y(!1)};return u?r!=="intent"?[p,B,{}]:[p,B,{onFocus:Ui(T,P),onBlur:Ui(x,E),onMouseEnter:Ui(m,P),onMouseLeave:Ui(N,E),onTouchStart:Ui(j,P)}]:[!1,B,{}]}function Ui(r,o){return u=>{r&&r(u),u.defaultPrevented||o(u)}}function Vg({page:r,...o}){let{router:u}=Hf(),d=z.useMemo(()=>Ef(u.routes,r,u.basename),[u.routes,r,u.basename]);return d?z.createElement(Zg,{page:r,matches:d,...o}):null}function Xg(r){let{manifest:o,routeModules:u}=Gf(),[d,f]=z.useState([]);return z.useEffect(()=>{let p=!1;return Fg(r,o,u).then(y=>{p||f(y)}),()=>{p=!0}},[r,o,u]),d}function Zg({page:r,matches:o,...u}){let d=tn(),{future:f,manifest:p,routeModules:y}=Gf(),{basename:T}=Hf(),{loaderData:x,matches:m}=Yg(),N=z.useMemo(()=>gf(r,o,m,p,d,"data"),[r,o,m,p,d]),j=z.useMemo(()=>gf(r,o,m,p,d,"assets"),[r,o,m,p,d]),B=z.useMemo(()=>{if(r===d.pathname+d.search+d.hash)return[];let w=new Set,A=!1;if(o.forEach(R=>{let F=p.routes[R.route.id];!F||!F.hasLoader||(!N.some(J=>J.route.id===R.route.id)&&R.route.id in x&&y[R.route.id]?.shouldRevalidate||F.hasClientLoader?A=!0:w.add(R.route.id))}),w.size===0)return[];let L=Bg(r,T,f.unstable_trailingSlashAwareDataRequests,"data");return A&&w.size>0&&L.searchParams.set("_routes",o.filter(R=>w.has(R.route.id)).map(R=>R.route.id).join(",")),[L.pathname+L.search]},[T,f.unstable_trailingSlashAwareDataRequests,x,d,p,N,o,r,y]),P=z.useMemo(()=>Hg(j,p),[j,p]),E=Xg(j);return z.createElement(z.Fragment,null,B.map(w=>z.createElement("link",{key:w,rel:"prefetch",as:"fetch",href:w,...u})),P.map(w=>z.createElement("link",{key:w,rel:"modulepreload",href:w,...u})),E.map(({key:w,link:A})=>z.createElement("link",{key:w,nonce:u.nonce,...A,crossOrigin:A.crossOrigin??u.crossOrigin})))}function Kg(...r){return o=>{r.forEach(u=>{typeof u=="function"?u(o):u!=null&&(u.current=o)})}}var Qg=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Qg&&(window.__reactRouterVersion="7.13.0")}catch{}function Jg({basename:r,children:o,unstable_useTransitions:u,window:d}){let f=z.useRef();f.current==null&&(f.current=Ry({window:d,v5Compat:!0}));let p=f.current,[y,T]=z.useState({action:p.action,location:p.location}),x=z.useCallback(m=>{u===!1?T(m):z.startTransition(()=>T(m))},[u]);return z.useLayoutEffect(()=>p.listen(x),[p,x]),z.createElement(Ag,{basename:r,children:o,location:y.location,navigationType:y.action,navigator:p,unstable_useTransitions:u})}var Pf=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,$=z.forwardRef(function({onClick:o,discover:u="render",prefetch:d="none",relative:f,reloadDocument:p,replace:y,state:T,target:x,to:m,preventScrollReset:N,viewTransition:j,unstable_defaultShouldRevalidate:B,...P},E){let{basename:w,unstable_useTransitions:A}=z.useContext(Dt),L=typeof m=="string"&&Pf.test(m),R=Of(m,w);m=R.to;let F=ug(m,{relative:f}),[J,ee,oe]=qg(d,P),Z=tx(m,{replace:y,state:T,target:x,preventScrollReset:N,relative:f,viewTransition:j,unstable_defaultShouldRevalidate:B,unstable_useTransitions:A});function de(Fe){o&&o(Fe),Fe.defaultPrevented||Z(Fe)}let xe=z.createElement("a",{...P,...oe,href:R.absoluteURL||F,onClick:R.isExternal||p?o:de,ref:Kg(E,ee),target:x,"data-discover":!L&&u==="render"?"true":void 0});return J&&!L?z.createElement(z.Fragment,null,xe,z.createElement(Vg,{page:F})):xe});$.displayName="Link";var Ii=z.forwardRef(function({"aria-current":o="page",caseSensitive:u=!1,className:d="",end:f=!1,style:p,to:y,viewTransition:T,children:x,...m},N){let j=Pi(y,{relative:m.relative}),B=tn(),P=z.useContext(fl),{navigator:E,basename:w}=z.useContext(Dt),A=P!=null&&lx(j)&&T===!0,L=E.encodeLocation?E.encodeLocation(j).pathname:j.pathname,R=B.pathname,F=P&&P.navigation&&P.navigation.location?P.navigation.location.pathname:null;u||(R=R.toLowerCase(),F=F?F.toLowerCase():null,L=L.toLowerCase()),F&&w&&(F=oa(F,w)||F);const J=L!=="/"&&L.endsWith("/")?L.length-1:L.length;let ee=R===L||!f&&R.startsWith(L)&&R.charAt(J)==="/",oe=F!=null&&(F===L||!f&&F.startsWith(L)&&F.charAt(L.length)==="/"),Z={isActive:ee,isPending:oe,isTransitioning:A},de=ee?o:void 0,xe;typeof d=="function"?xe=d(Z):xe=[d,ee?"active":null,oe?"pending":null,A?"transitioning":null].filter(Boolean).join(" ");let Fe=typeof p=="function"?p(Z):p;return z.createElement($,{...m,"aria-current":de,className:xe,ref:N,style:Fe,to:y,viewTransition:T},typeof x=="function"?x(Z):x)});Ii.displayName="NavLink";var $g=z.forwardRef(({discover:r="render",fetcherKey:o,navigate:u,reloadDocument:d,replace:f,state:p,method:y=ol,action:T,onSubmit:x,relative:m,preventScrollReset:N,viewTransition:j,unstable_defaultShouldRevalidate:B,...P},E)=>{let{unstable_useTransitions:w}=z.useContext(Dt),A=ix(),L=sx(T,{relative:m}),R=y.toLowerCase()==="get"?"get":"post",F=typeof T=="string"&&Pf.test(T),J=ee=>{if(x&&x(ee),ee.defaultPrevented)return;ee.preventDefault();let oe=ee.nativeEvent.submitter,Z=oe?.getAttribute("formmethod")||y,de=()=>A(oe||ee.currentTarget,{fetcherKey:o,method:Z,navigate:u,replace:f,state:p,relative:m,preventScrollReset:N,viewTransition:j,unstable_defaultShouldRevalidate:B});w&&u!==!1?z.startTransition(()=>de()):de()};return z.createElement("form",{ref:E,method:R,action:L,onSubmit:d?x:J,...P,"data-discover":!F&&r==="render"?"true":void 0})});$g.displayName="Form";function ex(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Wf(r){let o=z.useContext(Gn);return Le(o,ex(r)),o}function tx(r,{target:o,replace:u,state:d,preventScrollReset:f,relative:p,viewTransition:y,unstable_defaultShouldRevalidate:T,unstable_useTransitions:x}={}){let m=hg(),N=tn(),j=Pi(r,{relative:p});return z.useCallback(B=>{if(Dg(B,o)){B.preventDefault();let P=u!==void 0?u:Fi(N)===Fi(j),E=()=>m(r,{replace:P,state:d,preventScrollReset:f,relative:p,viewTransition:y,unstable_defaultShouldRevalidate:T});x?z.startTransition(()=>E()):E()}},[N,m,j,u,d,o,r,f,p,y,T,x])}var ax=0,nx=()=>`__${String(++ax)}__`;function ix(){let{router:r}=Wf("useSubmit"),{basename:o}=z.useContext(Dt),u=Sg(),d=r.fetch,f=r.navigate;return z.useCallback(async(p,y={})=>{let{action:T,method:x,encType:m,formData:N,body:j}=Lg(p,o);if(y.navigate===!1){let B=y.fetcherKey||nx();await d(B,u,y.action||T,{unstable_defaultShouldRevalidate:y.unstable_defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:N,body:j,formMethod:y.method||x,formEncType:y.encType||m,flushSync:y.flushSync})}else await f(y.action||T,{unstable_defaultShouldRevalidate:y.unstable_defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:N,body:j,formMethod:y.method||x,formEncType:y.encType||m,replace:y.replace,state:y.state,fromRouteId:u,flushSync:y.flushSync,viewTransition:y.viewTransition})},[d,f,o,u])}function sx(r,{relative:o}={}){let{basename:u}=z.useContext(Dt),d=z.useContext(da);Le(d,"useFormAction must be used inside a RouteContext");let[f]=d.matches.slice(-1),p={...Pi(r||".",{relative:o})},y=tn();if(r==null){p.search=y.search;let T=new URLSearchParams(p.search),x=T.getAll("index");if(x.some(N=>N==="")){T.delete("index"),x.filter(j=>j).forEach(j=>T.append("index",j));let N=T.toString();p.search=N?`?${N}`:""}}return(!r||r===".")&&f.route.index&&(p.search=p.search?p.search.replace(/^\?/,"?index&"):"?index"),u!=="/"&&(p.pathname=p.pathname==="/"?u:ca([u,p.pathname])),Fi(p)}function lx(r,{relative:o}={}){let u=z.useContext(Mf);Le(u!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:d}=Wf("useViewTransitionState"),f=Pi(r,{relative:o});if(!u.isTransitioning)return!1;let p=oa(u.currentLocation.pathname,d)||u.currentLocation.pathname,y=oa(u.nextLocation.pathname,d)||u.nextLocation.pathname;return ul(f.pathname,y)!=null||ul(f.pathname,p)!=null}const rx=({isVisible:r})=>{const o=[{id:1,title:"Embedded C",duration:"1 Month",weeks:[{id:1,title:"Data Types & Bitwise",path:"/phase1/week1",days:"1-7"},{id:2,title:"Pointers & Memory",path:"/phase1/week2",days:"8-14"},{id:3,title:"Structs & Unions",path:"/phase1/week3",days:"15-21"},{id:4,title:"Final Project",path:"/phase1/week4",days:"22-28"}]},{id:2,title:"Modern C++",duration:"1 Month",weeks:[{id:1,title:"Classes & Objects",path:"/phase2/week1",days:"29-35"},{id:2,title:"Memory & References",path:"/phase2/week2",days:"36-42"},{id:3,title:"Templates",path:"/phase2/week3",days:"43-49"},{id:4,title:"STL & Modern C++",path:"/phase2/week4",days:"50-56"}]},{id:3,title:"Hardware Integration",duration:"1 Month",weeks:[{id:1,title:"Sensors & DSP",path:"/phase3/week1",days:"57-63"},{id:2,title:"Data Collection & Models",path:"/phase3/week2",days:"64-70"},{id:3,title:"Inference Engine",path:"/phase3/week3",days:"71-77"},{id:4,title:"Final Product",path:"/phase3/week4",days:"78-84"}]},{id:4,title:"Safe Edge AI (Rust)",duration:"1 Month",weeks:[{id:1,title:"Rewiring: Ownership",path:"/phase4/week1",days:"85-91"},{id:2,title:"Embedded Rust",path:"/phase4/week2",days:"92-98"},{id:3,title:"FFI: Talking to C++",path:"/phase4/week3",days:"99-105"},{id:4,title:"Native Rust AI",path:"/phase4/week4",days:"106-112"}]}],[u,d]=z.useState(()=>{const m=localStorage.getItem("edgeai_progress");return m?JSON.parse(m):{}});z.useEffect(()=>{localStorage.setItem("edgeai_progress",JSON.stringify(u))},[u]);const f=(m,N)=>{const j=`${m}-${N}`;d(B=>({...B,[j]:!B[j]}))},p=m=>{const N=o.find(E=>E.id===m);if(!N)return;const j=N.weeks.every(E=>u[`${N.id}-${E.id}`]),B={...u},P=!j;N.weeks.forEach(E=>{B[`${N.id}-${E.id}`]=P}),d(B)},y=o.reduce((m,N)=>m+N.weeks.length,0),T=Object.values(u).filter(Boolean).length,x=Math.round(T/y*100);return t.jsxs("aside",{className:`sidebar ${r?"":"hidden"}`,children:[t.jsx("div",{className:"sidebar-header",children:t.jsxs(Ii,{to:"/",className:"logo",children:[t.jsx("span",{className:"logo-icon",children:"⚡"}),t.jsxs("div",{className:"logo-text",children:[t.jsx("h1",{children:"EdgeAI"}),t.jsx("span",{children:"Learning Path"})]})]})}),t.jsxs("nav",{className:"sidebar-nav",children:[t.jsxs(Ii,{to:"/",className:({isActive:m})=>`nav-item home-link ${m?"active":""}`,children:[t.jsx("span",{className:"nav-icon",children:"🏠"}),t.jsx("span",{children:"Overview"})]}),o.map(m=>{const N=m.weeks.every(j=>u[`${m.id}-${j.id}`]);return t.jsxs("div",{className:"nav-section",children:[t.jsxs("div",{className:"nav-section-title-container",children:[t.jsxs("label",{className:"phase-checkbox-label",children:[t.jsx("input",{type:"checkbox",checked:N,onChange:()=>p(m.id)}),t.jsx("span",{className:"checkmark"})]}),t.jsx(Ii,{to:`/phase${m.id}`,className:"nav-section-title-link",children:t.jsxs("h3",{className:"nav-section-title",children:[t.jsxs("span",{className:`phase-badge phase-${m.id}`,children:["Phase ",m.id]}),m.title]})})]}),t.jsx("p",{className:"nav-section-subtitle",children:m.duration}),t.jsx("div",{className:"weeks-list",children:m.weeks.map(j=>t.jsxs("div",{className:"week-item-container",children:[t.jsxs("label",{className:"week-checkbox-label",onClick:B=>B.stopPropagation(),children:[t.jsx("input",{type:"checkbox",checked:!!u[`${m.id}-${j.id}`],onChange:()=>f(m.id,j.id)}),t.jsx("span",{className:"checkmark"})]}),t.jsxs(Ii,{to:j.path,className:({isActive:B})=>`week-item ${B?"active":""}`,children:[t.jsxs("div",{className:"week-number",children:["W",j.id]}),t.jsxs("div",{className:"week-info",children:[t.jsx("span",{className:"week-title",children:j.title}),t.jsxs("span",{className:"week-days",children:["Days ",j.days]})]}),u[`${m.id}-${j.id}`]&&t.jsx("span",{className:"check-icon",children:"✓"})]})]},`${m.id}-${j.id}`))})]},m.id)})]}),t.jsx("div",{className:"sidebar-footer",children:t.jsxs("div",{className:"progress-section",children:[t.jsxs("div",{className:"progress-header",children:[t.jsx("span",{children:"Overall Progress "}),t.jsxs("span",{className:"progress-percent",children:[x,"%"]})]}),t.jsx("div",{className:"progress-bar",children:t.jsx("div",{className:"progress-fill",style:{width:`${x}%`}})})]})})]})},cx=()=>{const r=[{phase:1,title:"Solidify Embedded C",duration:"1 Month",status:"current",description:"Master the foundation of embedded systems programming. Learn pointers, memory management, bitwise operations, and hardware interaction.",weeks:[{num:1,title:"Introduction & Setup",focus:"Environment, basics, first programs"},{num:2,title:"Pointers Deep Dive",focus:"Pointer arithmetic, arrays, strings"},{num:3,title:"Structs & Memory",focus:"Custom types, stack vs heap"},{num:4,title:"Final Project",focus:"Apply all concepts in a project"}]},{phase:2,title:"Master Modern C++",duration:"3 Months",status:"locked",description:"Transition to C++ with object-oriented programming, templates, and modern C++ features essential for AI frameworks."},{phase:3,title:"Apply to Hardware",duration:"1 Month",status:"locked",description:"Combine ML knowledge with embedded systems. Run TensorFlow Lite models on ESP32 and build real Edge AI projects."},{phase:4,title:"Safe Edge AI (Rust)",duration:"1 Month",status:"locked",description:"Learn the future of safety with Rust. Master memory safety, no_std environments, and native Rust AI inference."}];return t.jsxs("main",{className:"main-content home-page",children:[t.jsxs("section",{className:"hero animate-fade-in",children:[t.jsx("div",{className:"hero-badge",children:"🚀 Edge/Embedded AI Path"}),t.jsx("h1",{children:"Master Embedded Systems for AI"}),t.jsx("p",{className:"hero-subtitle",children:"A structured learning path from Python ML to running AI models on microcontrollers. Build the skills to deploy machine learning at the edge."}),t.jsxs("div",{className:"hero-cta",children:[t.jsx($,{to:"/phase1/week1",className:"btn btn-primary",children:"Start Learning →"}),t.jsx("a",{href:"#roadmap",className:"btn btn-secondary",children:"View Roadmap"})]})]}),t.jsxs("section",{className:"prerequisites glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"✅ Your Prerequisites"}),t.jsxs("div",{className:"prereq-grid",children:[t.jsxs("div",{className:"prereq-item completed",children:[t.jsx("span",{className:"check",children:"✓"}),t.jsx("span",{children:"Python Programming"})]}),t.jsxs("div",{className:"prereq-item completed",children:[t.jsx("span",{className:"check",children:"✓"}),t.jsx("span",{children:"ML Basics & Model Training"})]}),t.jsxs("div",{className:"prereq-item completed",children:[t.jsx("span",{className:"check",children:"✓"}),t.jsx("span",{children:"PyTorch Fundamentals"})]}),t.jsxs("div",{className:"prereq-item in-progress",children:[t.jsx("span",{className:"current",children:"→"}),t.jsx("span",{children:"Embedded C (Starting Now)"})]})]})]}),t.jsxs("section",{id:"roadmap",className:"roadmap-section animate-fade-in animate-delay-2",children:[t.jsxs("div",{className:"section-header",children:[t.jsx("h2",{children:"Learning Roadmap"}),t.jsx("p",{children:"Your 4.5+ month journey from Python to Edge AI Developer"})]}),t.jsx("div",{className:"phases-container",children:r.map(o=>t.jsxs("div",{className:`phase-card glass-card ${o.status}`,children:[t.jsxs("div",{className:"phase-header",children:[t.jsxs("span",{className:`phase-number phase-${o.phase}`,children:["Phase ",o.phase]}),t.jsx("span",{className:"phase-duration",children:o.duration})]}),t.jsx("h3",{children:o.title}),t.jsx("p",{children:o.description}),o.weeks&&t.jsx("div",{className:"phase-weeks",children:o.weeks.map(u=>t.jsxs("div",{className:"week-preview",children:[t.jsxs("span",{className:"week-num",children:["W",u.num]}),t.jsxs("div",{className:"week-detail",children:[t.jsx("strong",{children:u.title}),t.jsx("span",{children:u.focus})]})]},u.num))}),o.status==="current"&&t.jsx($,{to:"/phase1/week1",className:"btn btn-primary",style:{marginTop:"var(--space-lg)"},children:"Start Phase 1 →"}),o.status==="locked"&&t.jsx("span",{className:"locked-badge",children:"🔒 Locked"})]},o.phase))})]}),t.jsxs("section",{className:"tools-section glass-card animate-fade-in animate-delay-3",children:[t.jsx("h3",{children:"🛠️ Tools You'll Use"}),t.jsxs("div",{className:"tools-grid",children:[t.jsxs("div",{className:"tool-item",children:[t.jsx("span",{className:"tool-icon",children:"📝"}),t.jsx("strong",{children:"VS Code"}),t.jsx("span",{children:"With C/C++ Extension"})]}),t.jsxs("div",{className:"tool-item",children:[t.jsx("span",{className:"tool-icon",children:"⚙️"}),t.jsx("strong",{children:"GCC Compiler"}),t.jsx("span",{children:"MinGW or Linux GCC"})]}),t.jsxs("div",{className:"tool-item",children:[t.jsx("span",{className:"tool-icon",children:"🌐"}),t.jsx("strong",{children:"Wokwi.com"}),t.jsx("span",{children:"Free ESP32 Simulator"})]}),t.jsxs("div",{className:"tool-item",children:[t.jsx("span",{className:"tool-icon",children:"🔌"}),t.jsx("strong",{children:"ESP32 (Optional)"}),t.jsx("span",{children:"Real hardware later"})]})]})]})]})};function Yf(r){var o,u,d="";if(typeof r=="string"||typeof r=="number")d+=r;else if(typeof r=="object")if(Array.isArray(r)){var f=r.length;for(o=0;o<f;o++)r[o]&&(u=Yf(r[o]))&&(d&&(d+=" "),d+=u)}else for(u in r)r[u]&&(d&&(d+=" "),d+=u);return d}function qf(){for(var r,o,u=0,d="",f=arguments.length;u<f;u++)(r=arguments[u])&&(o=Yf(r))&&(d&&(d+=" "),d+=o);return d}var ox=Object.create,pl=Object.defineProperty,dx=Object.defineProperties,ux=Object.getOwnPropertyDescriptor,hx=Object.getOwnPropertyDescriptors,Vf=Object.getOwnPropertyNames,hl=Object.getOwnPropertySymbols,fx=Object.getPrototypeOf,Jc=Object.prototype.hasOwnProperty,Xf=Object.prototype.propertyIsEnumerable,xf=(r,o,u)=>o in r?pl(r,o,{enumerable:!0,configurable:!0,writable:!0,value:u}):r[o]=u,Gt=(r,o)=>{for(var u in o||(o={}))Jc.call(o,u)&&xf(r,u,o[u]);if(hl)for(var u of hl(o))Xf.call(o,u)&&xf(r,u,o[u]);return r},yl=(r,o)=>dx(r,hx(o)),Zf=(r,o)=>{var u={};for(var d in r)Jc.call(r,d)&&o.indexOf(d)<0&&(u[d]=r[d]);if(r!=null&&hl)for(var d of hl(r))o.indexOf(d)<0&&Xf.call(r,d)&&(u[d]=r[d]);return u},mx=(r,o)=>function(){return o||(0,r[Vf(r)[0]])((o={exports:{}}).exports,o),o.exports},px=(r,o)=>{for(var u in o)pl(r,u,{get:o[u],enumerable:!0})},yx=(r,o,u,d)=>{if(o&&typeof o=="object"||typeof o=="function")for(let f of Vf(o))!Jc.call(r,f)&&f!==u&&pl(r,f,{get:()=>o[f],enumerable:!(d=ux(o,f))||d.enumerable});return r},gx=(r,o,u)=>(u=r!=null?ox(fx(r)):{},yx(!r||!r.__esModule?pl(u,"default",{value:r,enumerable:!0}):u,r)),xx=mx({"../../node_modules/.pnpm/prismjs@1.29.0_patch_hash=vrxx3pzkik6jpmgpayxfjunetu/node_modules/prismjs/prism.js"(r,o){var u=(function(){var d=/(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i,f=0,p={},y={util:{encode:function E(w){return w instanceof T?new T(w.type,E(w.content),w.alias):Array.isArray(w)?w.map(E):w.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\u00a0/g," ")},type:function(E){return Object.prototype.toString.call(E).slice(8,-1)},objId:function(E){return E.__id||Object.defineProperty(E,"__id",{value:++f}),E.__id},clone:function E(w,A){A=A||{};var L,R;switch(y.util.type(w)){case"Object":if(R=y.util.objId(w),A[R])return A[R];L={},A[R]=L;for(var F in w)w.hasOwnProperty(F)&&(L[F]=E(w[F],A));return L;case"Array":return R=y.util.objId(w),A[R]?A[R]:(L=[],A[R]=L,w.forEach(function(J,ee){L[ee]=E(J,A)}),L);default:return w}},getLanguage:function(E){for(;E;){var w=d.exec(E.className);if(w)return w[1].toLowerCase();E=E.parentElement}return"none"},setLanguage:function(E,w){E.className=E.className.replace(RegExp(d,"gi"),""),E.classList.add("language-"+w)},isActive:function(E,w,A){for(var L="no-"+w;E;){var R=E.classList;if(R.contains(w))return!0;if(R.contains(L))return!1;E=E.parentElement}return!!A}},languages:{plain:p,plaintext:p,text:p,txt:p,extend:function(E,w){var A=y.util.clone(y.languages[E]);for(var L in w)A[L]=w[L];return A},insertBefore:function(E,w,A,L){L=L||y.languages;var R=L[E],F={};for(var J in R)if(R.hasOwnProperty(J)){if(J==w)for(var ee in A)A.hasOwnProperty(ee)&&(F[ee]=A[ee]);A.hasOwnProperty(J)||(F[J]=R[J])}var oe=L[E];return L[E]=F,y.languages.DFS(y.languages,function(Z,de){de===oe&&Z!=E&&(this[Z]=F)}),F},DFS:function E(w,A,L,R){R=R||{};var F=y.util.objId;for(var J in w)if(w.hasOwnProperty(J)){A.call(w,J,w[J],L||J);var ee=w[J],oe=y.util.type(ee);oe==="Object"&&!R[F(ee)]?(R[F(ee)]=!0,E(ee,A,null,R)):oe==="Array"&&!R[F(ee)]&&(R[F(ee)]=!0,E(ee,A,J,R))}}},plugins:{},highlight:function(E,w,A){var L={code:E,grammar:w,language:A};if(y.hooks.run("before-tokenize",L),!L.grammar)throw new Error('The language "'+L.language+'" has no grammar.');return L.tokens=y.tokenize(L.code,L.grammar),y.hooks.run("after-tokenize",L),T.stringify(y.util.encode(L.tokens),L.language)},tokenize:function(E,w){var A=w.rest;if(A){for(var L in A)w[L]=A[L];delete w.rest}var R=new N;return j(R,R.head,E),m(E,R,w,R.head,0),P(R)},hooks:{all:{},add:function(E,w){var A=y.hooks.all;A[E]=A[E]||[],A[E].push(w)},run:function(E,w){var A=y.hooks.all[E];if(!(!A||!A.length))for(var L=0,R;R=A[L++];)R(w)}},Token:T};function T(E,w,A,L){this.type=E,this.content=w,this.alias=A,this.length=(L||"").length|0}T.stringify=function E(w,A){if(typeof w=="string")return w;if(Array.isArray(w)){var L="";return w.forEach(function(oe){L+=E(oe,A)}),L}var R={type:w.type,content:E(w.content,A),tag:"span",classes:["token",w.type],attributes:{},language:A},F=w.alias;F&&(Array.isArray(F)?Array.prototype.push.apply(R.classes,F):R.classes.push(F)),y.hooks.run("wrap",R);var J="";for(var ee in R.attributes)J+=" "+ee+'="'+(R.attributes[ee]||"").replace(/"/g,"&quot;")+'"';return"<"+R.tag+' class="'+R.classes.join(" ")+'"'+J+">"+R.content+"</"+R.tag+">"};function x(E,w,A,L){E.lastIndex=w;var R=E.exec(A);if(R&&L&&R[1]){var F=R[1].length;R.index+=F,R[0]=R[0].slice(F)}return R}function m(E,w,A,L,R,F){for(var J in A)if(!(!A.hasOwnProperty(J)||!A[J])){var ee=A[J];ee=Array.isArray(ee)?ee:[ee];for(var oe=0;oe<ee.length;++oe){if(F&&F.cause==J+","+oe)return;var Z=ee[oe],de=Z.inside,xe=!!Z.lookbehind,Fe=!!Z.greedy,Pe=Z.alias;if(Fe&&!Z.pattern.global){var Re=Z.pattern.toString().match(/[imsuy]*$/)[0];Z.pattern=RegExp(Z.pattern.source,Re+"g")}for(var Bt=Z.pattern||Z,Ce=L.next,Be=R;Ce!==w.tail&&!(F&&Be>=F.reach);Be+=Ce.value.length,Ce=Ce.next){var D=Ce.value;if(w.length>E.length)return;if(!(D instanceof T)){var Y=1,Q;if(Fe){if(Q=x(Bt,Be,E,xe),!Q||Q.index>=E.length)break;var I=Q.index,Ne=Q.index+Q[0].length,fe=Be;for(fe+=Ce.value.length;I>=fe;)Ce=Ce.next,fe+=Ce.value.length;if(fe-=Ce.value.length,Be=fe,Ce.value instanceof T)continue;for(var b=Ce;b!==w.tail&&(fe<Ne||typeof b.value=="string");b=b.next)Y++,fe+=b.value.length;Y--,D=E.slice(Be,fe),Q.index-=Be}else if(Q=x(Bt,0,D,xe),!Q)continue;var I=Q.index,q=Q[0],V=D.slice(0,I),ie=D.slice(I+q.length),re=Be+D.length;F&&re>F.reach&&(F.reach=re);var ye=Ce.prev;V&&(ye=j(w,ye,V),Be+=V.length),B(w,ye,Y);var Qe=new T(J,de?y.tokenize(q,de):q,Pe,q);if(Ce=j(w,ye,Qe),ie&&j(w,Ce,ie),Y>1){var Oe={cause:J+","+oe,reach:re};m(E,w,A,Ce.prev,Be,Oe),F&&Oe.reach>F.reach&&(F.reach=Oe.reach)}}}}}}function N(){var E={value:null,prev:null,next:null},w={value:null,prev:E,next:null};E.next=w,this.head=E,this.tail=w,this.length=0}function j(E,w,A){var L=w.next,R={value:A,prev:w,next:L};return w.next=R,L.prev=R,E.length++,R}function B(E,w,A){for(var L=w.next,R=0;R<A&&L!==E.tail;R++)L=L.next;w.next=L,L.prev=w,E.length-=R}function P(E){for(var w=[],A=E.head.next;A!==E.tail;)w.push(A.value),A=A.next;return w}return y})();o.exports=u,u.default=u}}),G=gx(xx());G.languages.markup={comment:{pattern:/<!--(?:(?!<!--)[\s\S])*?-->/,greedy:!0},prolog:{pattern:/<\?[\s\S]+?\?>/,greedy:!0},doctype:{pattern:/<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,greedy:!0,inside:{"internal-subset":{pattern:/(^[^\[]*\[)[\s\S]+(?=\]>$)/,lookbehind:!0,greedy:!0,inside:null},string:{pattern:/"[^"]*"|'[^']*'/,greedy:!0},punctuation:/^<!|>$|[[\]]/,"doctype-tag":/^DOCTYPE/i,name:/[^\s<>'"]+/}},cdata:{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,greedy:!0},tag:{pattern:/<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,greedy:!0,inside:{tag:{pattern:/^<\/?[^\s>\/]+/,inside:{punctuation:/^<\/?/,namespace:/^[^\s>\/:]+:/}},"special-attr":[],"attr-value":{pattern:/=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,inside:{punctuation:[{pattern:/^=/,alias:"attr-equals"},{pattern:/^(\s*)["']|["']$/,lookbehind:!0}]}},punctuation:/\/?>/,"attr-name":{pattern:/[^\s>\/]+/,inside:{namespace:/^[^\s>\/:]+:/}}}},entity:[{pattern:/&[\da-z]{1,8};/i,alias:"named-entity"},/&#x?[\da-f]{1,8};/i]},G.languages.markup.tag.inside["attr-value"].inside.entity=G.languages.markup.entity,G.languages.markup.doctype.inside["internal-subset"].inside=G.languages.markup,G.hooks.add("wrap",function(r){r.type==="entity"&&(r.attributes.title=r.content.replace(/&amp;/,"&"))}),Object.defineProperty(G.languages.markup.tag,"addInlined",{value:function(r,d){var u={},u=(u["language-"+d]={pattern:/(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,lookbehind:!0,inside:G.languages[d]},u.cdata=/^<!\[CDATA\[|\]\]>$/i,{"included-cdata":{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,inside:u}}),d=(u["language-"+d]={pattern:/[\s\S]+/,inside:G.languages[d]},{});d[r]={pattern:RegExp(/(<__[^>]*>)(?:<!\[CDATA\[(?:[^\]]|\](?!\]>))*\]\]>|(?!<!\[CDATA\[)[\s\S])*?(?=<\/__>)/.source.replace(/__/g,function(){return r}),"i"),lookbehind:!0,greedy:!0,inside:u},G.languages.insertBefore("markup","cdata",d)}}),Object.defineProperty(G.languages.markup.tag,"addAttribute",{value:function(r,o){G.languages.markup.tag.inside["special-attr"].push({pattern:RegExp(/(^|["'\s])/.source+"(?:"+r+")"+/\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))/.source,"i"),lookbehind:!0,inside:{"attr-name":/^[^\s=]+/,"attr-value":{pattern:/=[\s\S]+/,inside:{value:{pattern:/(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,lookbehind:!0,alias:[o,"language-"+o],inside:G.languages[o]},punctuation:[{pattern:/^=/,alias:"attr-equals"},/"|'/]}}}})}}),G.languages.html=G.languages.markup,G.languages.mathml=G.languages.markup,G.languages.svg=G.languages.markup,G.languages.xml=G.languages.extend("markup",{}),G.languages.ssml=G.languages.xml,G.languages.atom=G.languages.xml,G.languages.rss=G.languages.xml,(function(r){var o={pattern:/\\[\\(){}[\]^$+*?|.]/,alias:"escape"},u=/\\(?:x[\da-fA-F]{2}|u[\da-fA-F]{4}|u\{[\da-fA-F]+\}|0[0-7]{0,2}|[123][0-7]{2}|c[a-zA-Z]|.)/,d="(?:[^\\\\-]|"+u.source+")",d=RegExp(d+"-"+d),f={pattern:/(<|')[^<>']+(?=[>']$)/,lookbehind:!0,alias:"variable"};r.languages.regex={"char-class":{pattern:/((?:^|[^\\])(?:\\\\)*)\[(?:[^\\\]]|\\[\s\S])*\]/,lookbehind:!0,inside:{"char-class-negation":{pattern:/(^\[)\^/,lookbehind:!0,alias:"operator"},"char-class-punctuation":{pattern:/^\[|\]$/,alias:"punctuation"},range:{pattern:d,inside:{escape:u,"range-punctuation":{pattern:/-/,alias:"operator"}}},"special-escape":o,"char-set":{pattern:/\\[wsd]|\\p\{[^{}]+\}/i,alias:"class-name"},escape:u}},"special-escape":o,"char-set":{pattern:/\.|\\[wsd]|\\p\{[^{}]+\}/i,alias:"class-name"},backreference:[{pattern:/\\(?![123][0-7]{2})[1-9]/,alias:"keyword"},{pattern:/\\k<[^<>']+>/,alias:"keyword",inside:{"group-name":f}}],anchor:{pattern:/[$^]|\\[ABbGZz]/,alias:"function"},escape:u,group:[{pattern:/\((?:\?(?:<[^<>']+>|'[^<>']+'|[>:]|<?[=!]|[idmnsuxU]+(?:-[idmnsuxU]+)?:?))?/,alias:"punctuation",inside:{"group-name":f}},{pattern:/\)/,alias:"punctuation"}],quantifier:{pattern:/(?:[+*?]|\{\d+(?:,\d*)?\})[?+]?/,alias:"number"},alternation:{pattern:/\|/,alias:"keyword"}}})(G),G.languages.clike={comment:[{pattern:/(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,lookbehind:!0,greedy:!0},{pattern:/(^|[^\\:])\/\/.*/,lookbehind:!0,greedy:!0}],string:{pattern:/(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,greedy:!0},"class-name":{pattern:/(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,lookbehind:!0,inside:{punctuation:/[.\\]/}},keyword:/\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,boolean:/\b(?:false|true)\b/,function:/\b\w+(?=\()/,number:/\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,operator:/[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,punctuation:/[{}[\];(),.:]/},G.languages.javascript=G.languages.extend("clike",{"class-name":[G.languages.clike["class-name"],{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,lookbehind:!0}],keyword:[{pattern:/((?:^|\})\s*)catch\b/,lookbehind:!0},{pattern:/(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,lookbehind:!0}],function:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,number:{pattern:RegExp(/(^|[^\w$])/.source+"(?:"+/NaN|Infinity/.source+"|"+/0[bB][01]+(?:_[01]+)*n?/.source+"|"+/0[oO][0-7]+(?:_[0-7]+)*n?/.source+"|"+/0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source+"|"+/\d+(?:_\d+)*n/.source+"|"+/(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source+")"+/(?![\w$])/.source),lookbehind:!0},operator:/--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/}),G.languages.javascript["class-name"][0].pattern=/(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/,G.languages.insertBefore("javascript","keyword",{regex:{pattern:RegExp(/((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source+/\//.source+"(?:"+/(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source+"|"+/(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source+")"+/(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source),lookbehind:!0,greedy:!0,inside:{"regex-source":{pattern:/^(\/)[\s\S]+(?=\/[a-z]*$)/,lookbehind:!0,alias:"language-regex",inside:G.languages.regex},"regex-delimiter":/^\/|\/$/,"regex-flags":/^[a-z]+$/}},"function-variable":{pattern:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,alias:"function"},parameter:[{pattern:/(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,lookbehind:!0,inside:G.languages.javascript},{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,lookbehind:!0,inside:G.languages.javascript},{pattern:/(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,lookbehind:!0,inside:G.languages.javascript},{pattern:/((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,lookbehind:!0,inside:G.languages.javascript}],constant:/\b[A-Z](?:[A-Z_]|\dx?)*\b/}),G.languages.insertBefore("javascript","string",{hashbang:{pattern:/^#!.*/,greedy:!0,alias:"comment"},"template-string":{pattern:/`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,greedy:!0,inside:{"template-punctuation":{pattern:/^`|`$/,alias:"string"},interpolation:{pattern:/((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,lookbehind:!0,inside:{"interpolation-punctuation":{pattern:/^\$\{|\}$/,alias:"punctuation"},rest:G.languages.javascript}},string:/[\s\S]+/}},"string-property":{pattern:/((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,lookbehind:!0,greedy:!0,alias:"property"}}),G.languages.insertBefore("javascript","operator",{"literal-property":{pattern:/((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,lookbehind:!0,alias:"property"}}),G.languages.markup&&(G.languages.markup.tag.addInlined("script","javascript"),G.languages.markup.tag.addAttribute(/on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source,"javascript")),G.languages.js=G.languages.javascript,G.languages.actionscript=G.languages.extend("javascript",{keyword:/\b(?:as|break|case|catch|class|const|default|delete|do|dynamic|each|else|extends|final|finally|for|function|get|if|implements|import|in|include|instanceof|interface|internal|is|namespace|native|new|null|override|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|use|var|void|while|with)\b/,operator:/\+\+|--|(?:[+\-*\/%^]|&&?|\|\|?|<<?|>>?>?|[!=]=?)=?|[~?@]/}),G.languages.actionscript["class-name"].alias="function",delete G.languages.actionscript.parameter,delete G.languages.actionscript["literal-property"],G.languages.markup&&G.languages.insertBefore("actionscript","string",{xml:{pattern:/(^|[^.])<\/?\w+(?:\s+[^\s>\/=]+=("|')(?:\\[\s\S]|(?!\2)[^\\])*\2)*\s*\/?>/,lookbehind:!0,inside:G.languages.markup}}),(function(r){var o=/#(?!\{).+/,u={pattern:/#\{[^}]+\}/,alias:"variable"};r.languages.coffeescript=r.languages.extend("javascript",{comment:o,string:[{pattern:/'(?:\\[\s\S]|[^\\'])*'/,greedy:!0},{pattern:/"(?:\\[\s\S]|[^\\"])*"/,greedy:!0,inside:{interpolation:u}}],keyword:/\b(?:and|break|by|catch|class|continue|debugger|delete|do|each|else|extend|extends|false|finally|for|if|in|instanceof|is|isnt|let|loop|namespace|new|no|not|null|of|off|on|or|own|return|super|switch|then|this|throw|true|try|typeof|undefined|unless|until|when|while|window|with|yes|yield)\b/,"class-member":{pattern:/@(?!\d)\w+/,alias:"variable"}}),r.languages.insertBefore("coffeescript","comment",{"multiline-comment":{pattern:/###[\s\S]+?###/,alias:"comment"},"block-regex":{pattern:/\/{3}[\s\S]*?\/{3}/,alias:"regex",inside:{comment:o,interpolation:u}}}),r.languages.insertBefore("coffeescript","string",{"inline-javascript":{pattern:/`(?:\\[\s\S]|[^\\`])*`/,inside:{delimiter:{pattern:/^`|`$/,alias:"punctuation"},script:{pattern:/[\s\S]+/,alias:"language-javascript",inside:r.languages.javascript}}},"multiline-string":[{pattern:/'''[\s\S]*?'''/,greedy:!0,alias:"string"},{pattern:/"""[\s\S]*?"""/,greedy:!0,alias:"string",inside:{interpolation:u}}]}),r.languages.insertBefore("coffeescript","keyword",{property:/(?!\d)\w+(?=\s*:(?!:))/}),delete r.languages.coffeescript["template-string"],r.languages.coffee=r.languages.coffeescript})(G),(function(r){var o=r.languages.javadoclike={parameter:{pattern:/(^[\t ]*(?:\/{3}|\*|\/\*\*)\s*@(?:arg|arguments|param)\s+)\w+/m,lookbehind:!0},keyword:{pattern:/(^[\t ]*(?:\/{3}|\*|\/\*\*)\s*|\{)@[a-z][a-zA-Z-]+\b/m,lookbehind:!0},punctuation:/[{}]/};Object.defineProperty(o,"addSupport",{value:function(u,d){(u=typeof u=="string"?[u]:u).forEach(function(f){var p=function(j){j.inside||(j.inside={}),j.inside.rest=d},y="doc-comment";if(T=r.languages[f]){var T,x=T[y];if((x=x||(T=r.languages.insertBefore(f,"comment",{"doc-comment":{pattern:/(^|[^\\])\/\*\*[^/][\s\S]*?(?:\*\/|$)/,lookbehind:!0,alias:"comment"}}))[y])instanceof RegExp&&(x=T[y]={pattern:x}),Array.isArray(x))for(var m=0,N=x.length;m<N;m++)x[m]instanceof RegExp&&(x[m]={pattern:x[m]}),p(x[m]);else p(x)}})}}),o.addSupport(["java","javascript","php"],o)})(G),(function(r){var o=/(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/,o=(r.languages.css={comment:/\/\*[\s\S]*?\*\//,atrule:{pattern:RegExp("@[\\w-](?:"+/[^;{\s"']|\s+(?!\s)/.source+"|"+o.source+")*?"+/(?:;|(?=\s*\{))/.source),inside:{rule:/^@[\w-]+/,"selector-function-argument":{pattern:/(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,lookbehind:!0,alias:"selector"},keyword:{pattern:/(^|[^\w-])(?:and|not|only|or)(?![\w-])/,lookbehind:!0}}},url:{pattern:RegExp("\\burl\\((?:"+o.source+"|"+/(?:[^\\\r\n()"']|\\[\s\S])*/.source+")\\)","i"),greedy:!0,inside:{function:/^url/i,punctuation:/^\(|\)$/,string:{pattern:RegExp("^"+o.source+"$"),alias:"url"}}},selector:{pattern:RegExp(`(^|[{}\\s])[^{}\\s](?:[^{};"'\\s]|\\s+(?![\\s{])|`+o.source+")*(?=\\s*\\{)"),lookbehind:!0},string:{pattern:o,greedy:!0},property:{pattern:/(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,lookbehind:!0},important:/!important\b/i,function:{pattern:/(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,lookbehind:!0},punctuation:/[(){};:,]/},r.languages.css.atrule.inside.rest=r.languages.css,r.languages.markup);o&&(o.tag.addInlined("style","css"),o.tag.addAttribute("style","css"))})(G),(function(r){var o=/("|')(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,o=(r.languages.css.selector={pattern:r.languages.css.selector.pattern,lookbehind:!0,inside:o={"pseudo-element":/:(?:after|before|first-letter|first-line|selection)|::[-\w]+/,"pseudo-class":/:[-\w]+/,class:/\.[-\w]+/,id:/#[-\w]+/,attribute:{pattern:RegExp(`\\[(?:[^[\\]"']|`+o.source+")*\\]"),greedy:!0,inside:{punctuation:/^\[|\]$/,"case-sensitivity":{pattern:/(\s)[si]$/i,lookbehind:!0,alias:"keyword"},namespace:{pattern:/^(\s*)(?:(?!\s)[-*\w\xA0-\uFFFF])*\|(?!=)/,lookbehind:!0,inside:{punctuation:/\|$/}},"attr-name":{pattern:/^(\s*)(?:(?!\s)[-\w\xA0-\uFFFF])+/,lookbehind:!0},"attr-value":[o,{pattern:/(=\s*)(?:(?!\s)[-\w\xA0-\uFFFF])+(?=\s*$)/,lookbehind:!0}],operator:/[|~*^$]?=/}},"n-th":[{pattern:/(\(\s*)[+-]?\d*[\dn](?:\s*[+-]\s*\d+)?(?=\s*\))/,lookbehind:!0,inside:{number:/[\dn]+/,operator:/[+-]/}},{pattern:/(\(\s*)(?:even|odd)(?=\s*\))/i,lookbehind:!0}],combinator:/>|\+|~|\|\|/,punctuation:/[(),]/}},r.languages.css.atrule.inside["selector-function-argument"].inside=o,r.languages.insertBefore("css","property",{variable:{pattern:/(^|[^-\w\xA0-\uFFFF])--(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*/i,lookbehind:!0}}),{pattern:/(\b\d+)(?:%|[a-z]+(?![\w-]))/,lookbehind:!0}),u={pattern:/(^|[^\w.-])-?(?:\d+(?:\.\d+)?|\.\d+)/,lookbehind:!0};r.languages.insertBefore("css","function",{operator:{pattern:/(\s)[+\-*\/](?=\s)/,lookbehind:!0},hexcode:{pattern:/\B#[\da-f]{3,8}\b/i,alias:"color"},color:[{pattern:/(^|[^\w-])(?:AliceBlue|AntiqueWhite|Aqua|Aquamarine|Azure|Beige|Bisque|Black|BlanchedAlmond|Blue|BlueViolet|Brown|BurlyWood|CadetBlue|Chartreuse|Chocolate|Coral|CornflowerBlue|Cornsilk|Crimson|Cyan|DarkBlue|DarkCyan|DarkGoldenRod|DarkGr[ae]y|DarkGreen|DarkKhaki|DarkMagenta|DarkOliveGreen|DarkOrange|DarkOrchid|DarkRed|DarkSalmon|DarkSeaGreen|DarkSlateBlue|DarkSlateGr[ae]y|DarkTurquoise|DarkViolet|DeepPink|DeepSkyBlue|DimGr[ae]y|DodgerBlue|FireBrick|FloralWhite|ForestGreen|Fuchsia|Gainsboro|GhostWhite|Gold|GoldenRod|Gr[ae]y|Green|GreenYellow|HoneyDew|HotPink|IndianRed|Indigo|Ivory|Khaki|Lavender|LavenderBlush|LawnGreen|LemonChiffon|LightBlue|LightCoral|LightCyan|LightGoldenRodYellow|LightGr[ae]y|LightGreen|LightPink|LightSalmon|LightSeaGreen|LightSkyBlue|LightSlateGr[ae]y|LightSteelBlue|LightYellow|Lime|LimeGreen|Linen|Magenta|Maroon|MediumAquaMarine|MediumBlue|MediumOrchid|MediumPurple|MediumSeaGreen|MediumSlateBlue|MediumSpringGreen|MediumTurquoise|MediumVioletRed|MidnightBlue|MintCream|MistyRose|Moccasin|NavajoWhite|Navy|OldLace|Olive|OliveDrab|Orange|OrangeRed|Orchid|PaleGoldenRod|PaleGreen|PaleTurquoise|PaleVioletRed|PapayaWhip|PeachPuff|Peru|Pink|Plum|PowderBlue|Purple|RebeccaPurple|Red|RosyBrown|RoyalBlue|SaddleBrown|Salmon|SandyBrown|SeaGreen|SeaShell|Sienna|Silver|SkyBlue|SlateBlue|SlateGr[ae]y|Snow|SpringGreen|SteelBlue|Tan|Teal|Thistle|Tomato|Transparent|Turquoise|Violet|Wheat|White|WhiteSmoke|Yellow|YellowGreen)(?![\w-])/i,lookbehind:!0},{pattern:/\b(?:hsl|rgb)\(\s*\d{1,3}\s*,\s*\d{1,3}%?\s*,\s*\d{1,3}%?\s*\)\B|\b(?:hsl|rgb)a\(\s*\d{1,3}\s*,\s*\d{1,3}%?\s*,\s*\d{1,3}%?\s*,\s*(?:0|0?\.\d+|1)\s*\)\B/i,inside:{unit:o,number:u,function:/[\w-]+(?=\()/,punctuation:/[(),]/}}],entity:/\\[\da-f]{1,8}/i,unit:o,number:u})})(G),(function(r){var o=/[*&][^\s[\]{},]+/,u=/!(?:<[\w\-%#;/?:@&=+$,.!~*'()[\]]+>|(?:[a-zA-Z\d-]*!)?[\w\-%#;/?:@&=+$.~*'()]+)?/,d="(?:"+u.source+"(?:[ 	]+"+o.source+")?|"+o.source+"(?:[ 	]+"+u.source+")?)",f=/(?:[^\s\x00-\x08\x0e-\x1f!"#%&'*,\-:>?@[\]`{|}\x7f-\x84\x86-\x9f\ud800-\udfff\ufffe\uffff]|[?:-]<PLAIN>)(?:[ \t]*(?:(?![#:])<PLAIN>|:<PLAIN>))*/.source.replace(/<PLAIN>/g,function(){return/[^\s\x00-\x08\x0e-\x1f,[\]{}\x7f-\x84\x86-\x9f\ud800-\udfff\ufffe\uffff]/.source}),p=/"(?:[^"\\\r\n]|\\.)*"|'(?:[^'\\\r\n]|\\.)*'/.source;function y(T,x){x=(x||"").replace(/m/g,"")+"m";var m=/([:\-,[{]\s*(?:\s<<prop>>[ \t]+)?)(?:<<value>>)(?=[ \t]*(?:$|,|\]|\}|(?:[\r\n]\s*)?#))/.source.replace(/<<prop>>/g,function(){return d}).replace(/<<value>>/g,function(){return T});return RegExp(m,x)}r.languages.yaml={scalar:{pattern:RegExp(/([\-:]\s*(?:\s<<prop>>[ \t]+)?[|>])[ \t]*(?:((?:\r?\n|\r)[ \t]+)\S[^\r\n]*(?:\2[^\r\n]+)*)/.source.replace(/<<prop>>/g,function(){return d})),lookbehind:!0,alias:"string"},comment:/#.*/,key:{pattern:RegExp(/((?:^|[:\-,[{\r\n?])[ \t]*(?:<<prop>>[ \t]+)?)<<key>>(?=\s*:\s)/.source.replace(/<<prop>>/g,function(){return d}).replace(/<<key>>/g,function(){return"(?:"+f+"|"+p+")"})),lookbehind:!0,greedy:!0,alias:"atrule"},directive:{pattern:/(^[ \t]*)%.+/m,lookbehind:!0,alias:"important"},datetime:{pattern:y(/\d{4}-\d\d?-\d\d?(?:[tT]|[ \t]+)\d\d?:\d{2}:\d{2}(?:\.\d*)?(?:[ \t]*(?:Z|[-+]\d\d?(?::\d{2})?))?|\d{4}-\d{2}-\d{2}|\d\d?:\d{2}(?::\d{2}(?:\.\d*)?)?/.source),lookbehind:!0,alias:"number"},boolean:{pattern:y(/false|true/.source,"i"),lookbehind:!0,alias:"important"},null:{pattern:y(/null|~/.source,"i"),lookbehind:!0,alias:"important"},string:{pattern:y(p),lookbehind:!0,greedy:!0},number:{pattern:y(/[+-]?(?:0x[\da-f]+|0o[0-7]+|(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|\.inf|\.nan)/.source,"i"),lookbehind:!0},tag:u,important:o,punctuation:/---|[:[\]{}\-,|>?]|\.\.\./},r.languages.yml=r.languages.yaml})(G),(function(r){var o=/(?:\\.|[^\\\n\r]|(?:\n|\r\n?)(?![\r\n]))/.source;function u(m){return m=m.replace(/<inner>/g,function(){return o}),RegExp(/((?:^|[^\\])(?:\\{2})*)/.source+"(?:"+m+")")}var d=/(?:\\.|``(?:[^`\r\n]|`(?!`))+``|`[^`\r\n]+`|[^\\|\r\n`])+/.source,f=/\|?__(?:\|__)+\|?(?:(?:\n|\r\n?)|(?![\s\S]))/.source.replace(/__/g,function(){return d}),p=/\|?[ \t]*:?-{3,}:?[ \t]*(?:\|[ \t]*:?-{3,}:?[ \t]*)+\|?(?:\n|\r\n?)/.source,y=(r.languages.markdown=r.languages.extend("markup",{}),r.languages.insertBefore("markdown","prolog",{"front-matter-block":{pattern:/(^(?:\s*[\r\n])?)---(?!.)[\s\S]*?[\r\n]---(?!.)/,lookbehind:!0,greedy:!0,inside:{punctuation:/^---|---$/,"front-matter":{pattern:/\S+(?:\s+\S+)*/,alias:["yaml","language-yaml"],inside:r.languages.yaml}}},blockquote:{pattern:/^>(?:[\t ]*>)*/m,alias:"punctuation"},table:{pattern:RegExp("^"+f+p+"(?:"+f+")*","m"),inside:{"table-data-rows":{pattern:RegExp("^("+f+p+")(?:"+f+")*$"),lookbehind:!0,inside:{"table-data":{pattern:RegExp(d),inside:r.languages.markdown},punctuation:/\|/}},"table-line":{pattern:RegExp("^("+f+")"+p+"$"),lookbehind:!0,inside:{punctuation:/\||:?-{3,}:?/}},"table-header-row":{pattern:RegExp("^"+f+"$"),inside:{"table-header":{pattern:RegExp(d),alias:"important",inside:r.languages.markdown},punctuation:/\|/}}}},code:[{pattern:/((?:^|\n)[ \t]*\n|(?:^|\r\n?)[ \t]*\r\n?)(?: {4}|\t).+(?:(?:\n|\r\n?)(?: {4}|\t).+)*/,lookbehind:!0,alias:"keyword"},{pattern:/^```[\s\S]*?^```$/m,greedy:!0,inside:{"code-block":{pattern:/^(```.*(?:\n|\r\n?))[\s\S]+?(?=(?:\n|\r\n?)^```$)/m,lookbehind:!0},"code-language":{pattern:/^(```).+/,lookbehind:!0},punctuation:/```/}}],title:[{pattern:/\S.*(?:\n|\r\n?)(?:==+|--+)(?=[ \t]*$)/m,alias:"important",inside:{punctuation:/==+$|--+$/}},{pattern:/(^\s*)#.+/m,lookbehind:!0,alias:"important",inside:{punctuation:/^#+|#+$/}}],hr:{pattern:/(^\s*)([*-])(?:[\t ]*\2){2,}(?=\s*$)/m,lookbehind:!0,alias:"punctuation"},list:{pattern:/(^\s*)(?:[*+-]|\d+\.)(?=[\t ].)/m,lookbehind:!0,alias:"punctuation"},"url-reference":{pattern:/!?\[[^\]]+\]:[\t ]+(?:\S+|<(?:\\.|[^>\\])+>)(?:[\t ]+(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^)\\])*\)))?/,inside:{variable:{pattern:/^(!?\[)[^\]]+/,lookbehind:!0},string:/(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^)\\])*\))$/,punctuation:/^[\[\]!:]|[<>]/},alias:"url"},bold:{pattern:u(/\b__(?:(?!_)<inner>|_(?:(?!_)<inner>)+_)+__\b|\*\*(?:(?!\*)<inner>|\*(?:(?!\*)<inner>)+\*)+\*\*/.source),lookbehind:!0,greedy:!0,inside:{content:{pattern:/(^..)[\s\S]+(?=..$)/,lookbehind:!0,inside:{}},punctuation:/\*\*|__/}},italic:{pattern:u(/\b_(?:(?!_)<inner>|__(?:(?!_)<inner>)+__)+_\b|\*(?:(?!\*)<inner>|\*\*(?:(?!\*)<inner>)+\*\*)+\*/.source),lookbehind:!0,greedy:!0,inside:{content:{pattern:/(^.)[\s\S]+(?=.$)/,lookbehind:!0,inside:{}},punctuation:/[*_]/}},strike:{pattern:u(/(~~?)(?:(?!~)<inner>)+\2/.source),lookbehind:!0,greedy:!0,inside:{content:{pattern:/(^~~?)[\s\S]+(?=\1$)/,lookbehind:!0,inside:{}},punctuation:/~~?/}},"code-snippet":{pattern:/(^|[^\\`])(?:``[^`\r\n]+(?:`[^`\r\n]+)*``(?!`)|`[^`\r\n]+`(?!`))/,lookbehind:!0,greedy:!0,alias:["code","keyword"]},url:{pattern:u(/!?\[(?:(?!\])<inner>)+\](?:\([^\s)]+(?:[\t ]+"(?:\\.|[^"\\])*")?\)|[ \t]?\[(?:(?!\])<inner>)+\])/.source),lookbehind:!0,greedy:!0,inside:{operator:/^!/,content:{pattern:/(^\[)[^\]]+(?=\])/,lookbehind:!0,inside:{}},variable:{pattern:/(^\][ \t]?\[)[^\]]+(?=\]$)/,lookbehind:!0},url:{pattern:/(^\]\()[^\s)]+/,lookbehind:!0},string:{pattern:/(^[ \t]+)"(?:\\.|[^"\\])*"(?=\)$)/,lookbehind:!0}}}}),["url","bold","italic","strike"].forEach(function(m){["url","bold","italic","strike","code-snippet"].forEach(function(N){m!==N&&(r.languages.markdown[m].inside.content.inside[N]=r.languages.markdown[N])})}),r.hooks.add("after-tokenize",function(m){m.language!=="markdown"&&m.language!=="md"||(function N(j){if(j&&typeof j!="string")for(var B=0,P=j.length;B<P;B++){var E,w=j[B];w.type!=="code"?N(w.content):(E=w.content[1],w=w.content[3],E&&w&&E.type==="code-language"&&w.type==="code-block"&&typeof E.content=="string"&&(E=E.content.replace(/\b#/g,"sharp").replace(/\b\+\+/g,"pp"),E="language-"+(E=(/[a-z][\w-]*/i.exec(E)||[""])[0].toLowerCase()),w.alias?typeof w.alias=="string"?w.alias=[w.alias,E]:w.alias.push(E):w.alias=[E]))}})(m.tokens)}),r.hooks.add("wrap",function(m){if(m.type==="code-block"){for(var N="",j=0,B=m.classes.length;j<B;j++){var P=m.classes[j],P=/language-(.+)/.exec(P);if(P){N=P[1];break}}var E,w=r.languages[N];w?m.content=r.highlight((function(A){return A=A.replace(y,""),A=A.replace(/&(\w{1,8}|#x?[\da-f]{1,8});/gi,function(L,R){var F;return(R=R.toLowerCase())[0]==="#"?(F=R[1]==="x"?parseInt(R.slice(2),16):Number(R.slice(1)),x(F)):T[R]||L})})(m.content),w,N):N&&N!=="none"&&r.plugins.autoloader&&(E="md-"+new Date().valueOf()+"-"+Math.floor(1e16*Math.random()),m.attributes.id=E,r.plugins.autoloader.loadLanguages(N,function(){var A=document.getElementById(E);A&&(A.innerHTML=r.highlight(A.textContent,r.languages[N],N))}))}}),RegExp(r.languages.markup.tag.pattern.source,"gi")),T={amp:"&",lt:"<",gt:">",quot:'"'},x=String.fromCodePoint||String.fromCharCode;r.languages.md=r.languages.markdown})(G),G.languages.graphql={comment:/#.*/,description:{pattern:/(?:"""(?:[^"]|(?!""")")*"""|"(?:\\.|[^\\"\r\n])*")(?=\s*[a-z_])/i,greedy:!0,alias:"string",inside:{"language-markdown":{pattern:/(^"(?:"")?)(?!\1)[\s\S]+(?=\1$)/,lookbehind:!0,inside:G.languages.markdown}}},string:{pattern:/"""(?:[^"]|(?!""")")*"""|"(?:\\.|[^\\"\r\n])*"/,greedy:!0},number:/(?:\B-|\b)\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/i,boolean:/\b(?:false|true)\b/,variable:/\$[a-z_]\w*/i,directive:{pattern:/@[a-z_]\w*/i,alias:"function"},"attr-name":{pattern:/\b[a-z_]\w*(?=\s*(?:\((?:[^()"]|"(?:\\.|[^\\"\r\n])*")*\))?:)/i,greedy:!0},"atom-input":{pattern:/\b[A-Z]\w*Input\b/,alias:"class-name"},scalar:/\b(?:Boolean|Float|ID|Int|String)\b/,constant:/\b[A-Z][A-Z_\d]*\b/,"class-name":{pattern:/(\b(?:enum|implements|interface|on|scalar|type|union)\s+|&\s*|:\s*|\[)[A-Z_]\w*/,lookbehind:!0},fragment:{pattern:/(\bfragment\s+|\.{3}\s*(?!on\b))[a-zA-Z_]\w*/,lookbehind:!0,alias:"function"},"definition-mutation":{pattern:/(\bmutation\s+)[a-zA-Z_]\w*/,lookbehind:!0,alias:"function"},"definition-query":{pattern:/(\bquery\s+)[a-zA-Z_]\w*/,lookbehind:!0,alias:"function"},keyword:/\b(?:directive|enum|extend|fragment|implements|input|interface|mutation|on|query|repeatable|scalar|schema|subscription|type|union)\b/,operator:/[!=|&]|\.{3}/,"property-query":/\w+(?=\s*\()/,object:/\w+(?=\s*\{)/,punctuation:/[!(){}\[\]:=,]/,property:/\w+/},G.hooks.add("after-tokenize",function(r){if(r.language==="graphql")for(var o=r.tokens.filter(function(E){return typeof E!="string"&&E.type!=="comment"&&E.type!=="scalar"}),u=0;u<o.length;){var d=o[u++];if(d.type==="keyword"&&d.content==="mutation"){var f=[];if(j(["definition-mutation","punctuation"])&&N(1).content==="("){u+=2;var p=B(/^\($/,/^\)$/);if(p===-1)continue;for(;u<p;u++){var y=N(0);y.type==="variable"&&(P(y,"variable-input"),f.push(y.content))}u=p+1}if(j(["punctuation","property-query"])&&N(0).content==="{"&&(u++,P(N(0),"property-mutation"),0<f.length)){var T=B(/^\{$/,/^\}$/);if(T!==-1)for(var x=u;x<T;x++){var m=o[x];m.type==="variable"&&0<=f.indexOf(m.content)&&P(m,"variable-input")}}}}function N(E){return o[u+E]}function j(E,w){w=w||0;for(var A=0;A<E.length;A++){var L=N(A+w);if(!L||L.type!==E[A])return}return 1}function B(E,w){for(var A=1,L=u;L<o.length;L++){var R=o[L],F=R.content;if(R.type==="punctuation"&&typeof F=="string"){if(E.test(F))A++;else if(w.test(F)&&--A===0)return L}}return-1}function P(E,w){var A=E.alias;A?Array.isArray(A)||(E.alias=A=[A]):E.alias=A=[],A.push(w)}}),G.languages.sql={comment:{pattern:/(^|[^\\])(?:\/\*[\s\S]*?\*\/|(?:--|\/\/|#).*)/,lookbehind:!0},variable:[{pattern:/@(["'`])(?:\\[\s\S]|(?!\1)[^\\])+\1/,greedy:!0},/@[\w.$]+/],string:{pattern:/(^|[^@\\])("|')(?:\\[\s\S]|(?!\2)[^\\]|\2\2)*\2/,greedy:!0,lookbehind:!0},identifier:{pattern:/(^|[^@\\])`(?:\\[\s\S]|[^`\\]|``)*`/,greedy:!0,lookbehind:!0,inside:{punctuation:/^`|`$/}},function:/\b(?:AVG|COUNT|FIRST|FORMAT|LAST|LCASE|LEN|MAX|MID|MIN|MOD|NOW|ROUND|SUM|UCASE)(?=\s*\()/i,keyword:/\b(?:ACTION|ADD|AFTER|ALGORITHM|ALL|ALTER|ANALYZE|ANY|APPLY|AS|ASC|AUTHORIZATION|AUTO_INCREMENT|BACKUP|BDB|BEGIN|BERKELEYDB|BIGINT|BINARY|BIT|BLOB|BOOL|BOOLEAN|BREAK|BROWSE|BTREE|BULK|BY|CALL|CASCADED?|CASE|CHAIN|CHAR(?:ACTER|SET)?|CHECK(?:POINT)?|CLOSE|CLUSTERED|COALESCE|COLLATE|COLUMNS?|COMMENT|COMMIT(?:TED)?|COMPUTE|CONNECT|CONSISTENT|CONSTRAINT|CONTAINS(?:TABLE)?|CONTINUE|CONVERT|CREATE|CROSS|CURRENT(?:_DATE|_TIME|_TIMESTAMP|_USER)?|CURSOR|CYCLE|DATA(?:BASES?)?|DATE(?:TIME)?|DAY|DBCC|DEALLOCATE|DEC|DECIMAL|DECLARE|DEFAULT|DEFINER|DELAYED|DELETE|DELIMITERS?|DENY|DESC|DESCRIBE|DETERMINISTIC|DISABLE|DISCARD|DISK|DISTINCT|DISTINCTROW|DISTRIBUTED|DO|DOUBLE|DROP|DUMMY|DUMP(?:FILE)?|DUPLICATE|ELSE(?:IF)?|ENABLE|ENCLOSED|END|ENGINE|ENUM|ERRLVL|ERRORS|ESCAPED?|EXCEPT|EXEC(?:UTE)?|EXISTS|EXIT|EXPLAIN|EXTENDED|FETCH|FIELDS|FILE|FILLFACTOR|FIRST|FIXED|FLOAT|FOLLOWING|FOR(?: EACH ROW)?|FORCE|FOREIGN|FREETEXT(?:TABLE)?|FROM|FULL|FUNCTION|GEOMETRY(?:COLLECTION)?|GLOBAL|GOTO|GRANT|GROUP|HANDLER|HASH|HAVING|HOLDLOCK|HOUR|IDENTITY(?:COL|_INSERT)?|IF|IGNORE|IMPORT|INDEX|INFILE|INNER|INNODB|INOUT|INSERT|INT|INTEGER|INTERSECT|INTERVAL|INTO|INVOKER|ISOLATION|ITERATE|JOIN|KEYS?|KILL|LANGUAGE|LAST|LEAVE|LEFT|LEVEL|LIMIT|LINENO|LINES|LINESTRING|LOAD|LOCAL|LOCK|LONG(?:BLOB|TEXT)|LOOP|MATCH(?:ED)?|MEDIUM(?:BLOB|INT|TEXT)|MERGE|MIDDLEINT|MINUTE|MODE|MODIFIES|MODIFY|MONTH|MULTI(?:LINESTRING|POINT|POLYGON)|NATIONAL|NATURAL|NCHAR|NEXT|NO|NONCLUSTERED|NULLIF|NUMERIC|OFF?|OFFSETS?|ON|OPEN(?:DATASOURCE|QUERY|ROWSET)?|OPTIMIZE|OPTION(?:ALLY)?|ORDER|OUT(?:ER|FILE)?|OVER|PARTIAL|PARTITION|PERCENT|PIVOT|PLAN|POINT|POLYGON|PRECEDING|PRECISION|PREPARE|PREV|PRIMARY|PRINT|PRIVILEGES|PROC(?:EDURE)?|PUBLIC|PURGE|QUICK|RAISERROR|READS?|REAL|RECONFIGURE|REFERENCES|RELEASE|RENAME|REPEAT(?:ABLE)?|REPLACE|REPLICATION|REQUIRE|RESIGNAL|RESTORE|RESTRICT|RETURN(?:ING|S)?|REVOKE|RIGHT|ROLLBACK|ROUTINE|ROW(?:COUNT|GUIDCOL|S)?|RTREE|RULE|SAVE(?:POINT)?|SCHEMA|SECOND|SELECT|SERIAL(?:IZABLE)?|SESSION(?:_USER)?|SET(?:USER)?|SHARE|SHOW|SHUTDOWN|SIMPLE|SMALLINT|SNAPSHOT|SOME|SONAME|SQL|START(?:ING)?|STATISTICS|STATUS|STRIPED|SYSTEM_USER|TABLES?|TABLESPACE|TEMP(?:ORARY|TABLE)?|TERMINATED|TEXT(?:SIZE)?|THEN|TIME(?:STAMP)?|TINY(?:BLOB|INT|TEXT)|TOP?|TRAN(?:SACTIONS?)?|TRIGGER|TRUNCATE|TSEQUAL|TYPES?|UNBOUNDED|UNCOMMITTED|UNDEFINED|UNION|UNIQUE|UNLOCK|UNPIVOT|UNSIGNED|UPDATE(?:TEXT)?|USAGE|USE|USER|USING|VALUES?|VAR(?:BINARY|CHAR|CHARACTER|YING)|VIEW|WAITFOR|WARNINGS|WHEN|WHERE|WHILE|WITH(?: ROLLUP|IN)?|WORK|WRITE(?:TEXT)?|YEAR)\b/i,boolean:/\b(?:FALSE|NULL|TRUE)\b/i,number:/\b0x[\da-f]+\b|\b\d+(?:\.\d*)?|\B\.\d+\b/i,operator:/[-+*\/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|\b(?:AND|BETWEEN|DIV|ILIKE|IN|IS|LIKE|NOT|OR|REGEXP|RLIKE|SOUNDS LIKE|XOR)\b/i,punctuation:/[;[\]()`,.]/},(function(r){var o=r.languages.javascript["template-string"],u=o.pattern.source,d=o.inside.interpolation,f=d.inside["interpolation-punctuation"],p=d.pattern.source;function y(j,B){if(r.languages[j])return{pattern:RegExp("((?:"+B+")\\s*)"+u),lookbehind:!0,greedy:!0,inside:{"template-punctuation":{pattern:/^`|`$/,alias:"string"},"embedded-code":{pattern:/[\s\S]+/,alias:j}}}}function T(j,B,P){return j={code:j,grammar:B,language:P},r.hooks.run("before-tokenize",j),j.tokens=r.tokenize(j.code,j.grammar),r.hooks.run("after-tokenize",j),j.tokens}function x(j,B,P){var A=r.tokenize(j,{interpolation:{pattern:RegExp(p),lookbehind:!0}}),E=0,w={},A=T(A.map(function(R){if(typeof R=="string")return R;for(var F,J,R=R.content;j.indexOf((J=E++,F="___"+P.toUpperCase()+"_"+J+"___"))!==-1;);return w[F]=R,F}).join(""),B,P),L=Object.keys(w);return E=0,(function R(F){for(var J=0;J<F.length;J++){if(E>=L.length)return;var ee,oe,Z,de,xe,Fe,Pe,Re=F[J];typeof Re=="string"||typeof Re.content=="string"?(ee=L[E],(Pe=(Fe=typeof Re=="string"?Re:Re.content).indexOf(ee))!==-1&&(++E,oe=Fe.substring(0,Pe),xe=w[ee],Z=void 0,(de={})["interpolation-punctuation"]=f,(de=r.tokenize(xe,de)).length===3&&((Z=[1,1]).push.apply(Z,T(de[1],r.languages.javascript,"javascript")),de.splice.apply(de,Z)),Z=new r.Token("interpolation",de,d.alias,xe),de=Fe.substring(Pe+ee.length),xe=[],oe&&xe.push(oe),xe.push(Z),de&&(R(Fe=[de]),xe.push.apply(xe,Fe)),typeof Re=="string"?(F.splice.apply(F,[J,1].concat(xe)),J+=xe.length-1):Re.content=xe)):(Pe=Re.content,Array.isArray(Pe)?R(Pe):R([Pe]))}})(A),new r.Token(P,A,"language-"+P,j)}r.languages.javascript["template-string"]=[y("css",/\b(?:styled(?:\([^)]*\))?(?:\s*\.\s*\w+(?:\([^)]*\))*)*|css(?:\s*\.\s*(?:global|resolve))?|createGlobalStyle|keyframes)/.source),y("html",/\bhtml|\.\s*(?:inner|outer)HTML\s*\+?=/.source),y("svg",/\bsvg/.source),y("markdown",/\b(?:markdown|md)/.source),y("graphql",/\b(?:gql|graphql(?:\s*\.\s*experimental)?)/.source),y("sql",/\bsql/.source),o].filter(Boolean);var m={javascript:!0,js:!0,typescript:!0,ts:!0,jsx:!0,tsx:!0};function N(j){return typeof j=="string"?j:Array.isArray(j)?j.map(N).join(""):N(j.content)}r.hooks.add("after-tokenize",function(j){j.language in m&&(function B(P){for(var E=0,w=P.length;E<w;E++){var A,L,R,F=P[E];typeof F!="string"&&(A=F.content,Array.isArray(A)?F.type==="template-string"?(F=A[1],A.length===3&&typeof F!="string"&&F.type==="embedded-code"&&(L=N(F),F=F.alias,F=Array.isArray(F)?F[0]:F,R=r.languages[F])&&(A[1]=x(L,R,F))):B(A):typeof A!="string"&&B([A]))}})(j.tokens)})})(G),(function(r){r.languages.typescript=r.languages.extend("javascript",{"class-name":{pattern:/(\b(?:class|extends|implements|instanceof|interface|new|type)\s+)(?!keyof\b)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?:\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>)?/,lookbehind:!0,greedy:!0,inside:null},builtin:/\b(?:Array|Function|Promise|any|boolean|console|never|number|string|symbol|unknown)\b/}),r.languages.typescript.keyword.push(/\b(?:abstract|declare|is|keyof|readonly|require)\b/,/\b(?:asserts|infer|interface|module|namespace|type)\b(?=\s*(?:[{_$a-zA-Z\xA0-\uFFFF]|$))/,/\btype\b(?=\s*(?:[\{*]|$))/),delete r.languages.typescript.parameter,delete r.languages.typescript["literal-property"];var o=r.languages.extend("typescript",{});delete o["class-name"],r.languages.typescript["class-name"].inside=o,r.languages.insertBefore("typescript","function",{decorator:{pattern:/@[$\w\xA0-\uFFFF]+/,inside:{at:{pattern:/^@/,alias:"operator"},function:/^[\s\S]+/}},"generic-function":{pattern:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>(?=\s*\()/,greedy:!0,inside:{function:/^#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*/,generic:{pattern:/<[\s\S]+/,alias:"class-name",inside:o}}}}),r.languages.ts=r.languages.typescript})(G),(function(r){var o=r.languages.javascript,u=/\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})+\}/.source,d="(@(?:arg|argument|param|property)\\s+(?:"+u+"\\s+)?)";r.languages.jsdoc=r.languages.extend("javadoclike",{parameter:{pattern:RegExp(d+/(?:(?!\s)[$\w\xA0-\uFFFF.])+(?=\s|$)/.source),lookbehind:!0,inside:{punctuation:/\./}}}),r.languages.insertBefore("jsdoc","keyword",{"optional-parameter":{pattern:RegExp(d+/\[(?:(?!\s)[$\w\xA0-\uFFFF.])+(?:=[^[\]]+)?\](?=\s|$)/.source),lookbehind:!0,inside:{parameter:{pattern:/(^\[)[$\w\xA0-\uFFFF\.]+/,lookbehind:!0,inside:{punctuation:/\./}},code:{pattern:/(=)[\s\S]*(?=\]$)/,lookbehind:!0,inside:o,alias:"language-javascript"},punctuation:/[=[\]]/}},"class-name":[{pattern:RegExp(/(@(?:augments|class|extends|interface|memberof!?|template|this|typedef)\s+(?:<TYPE>\s+)?)[A-Z]\w*(?:\.[A-Z]\w*)*/.source.replace(/<TYPE>/g,function(){return u})),lookbehind:!0,inside:{punctuation:/\./}},{pattern:RegExp("(@[a-z]+\\s+)"+u),lookbehind:!0,inside:{string:o.string,number:o.number,boolean:o.boolean,keyword:r.languages.typescript.keyword,operator:/=>|\.\.\.|[&|?:*]/,punctuation:/[.,;=<>{}()[\]]/}}],example:{pattern:/(@example\s+(?!\s))(?:[^@\s]|\s+(?!\s))+?(?=\s*(?:\*\s*)?(?:@\w|\*\/))/,lookbehind:!0,inside:{code:{pattern:/^([\t ]*(?:\*\s*)?)\S.*$/m,lookbehind:!0,inside:o,alias:"language-javascript"}}}}),r.languages.javadoclike.addSupport("javascript",r.languages.jsdoc)})(G),(function(r){r.languages.flow=r.languages.extend("javascript",{}),r.languages.insertBefore("flow","keyword",{type:[{pattern:/\b(?:[Bb]oolean|Function|[Nn]umber|[Ss]tring|[Ss]ymbol|any|mixed|null|void)\b/,alias:"class-name"}]}),r.languages.flow["function-variable"].pattern=/(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=\s*(?:function\b|(?:\([^()]*\)(?:\s*:\s*\w+)?|(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/i,delete r.languages.flow.parameter,r.languages.insertBefore("flow","operator",{"flow-punctuation":{pattern:/\{\||\|\}/,alias:"punctuation"}}),Array.isArray(r.languages.flow.keyword)||(r.languages.flow.keyword=[r.languages.flow.keyword]),r.languages.flow.keyword.unshift({pattern:/(^|[^$]\b)(?:Class|declare|opaque|type)\b(?!\$)/,lookbehind:!0},{pattern:/(^|[^$]\B)\$(?:Diff|Enum|Exact|Keys|ObjMap|PropertyType|Record|Shape|Subtype|Supertype|await)\b(?!\$)/,lookbehind:!0})})(G),G.languages.n4js=G.languages.extend("javascript",{keyword:/\b(?:Array|any|boolean|break|case|catch|class|const|constructor|continue|debugger|declare|default|delete|do|else|enum|export|extends|false|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|module|new|null|number|package|private|protected|public|return|set|static|string|super|switch|this|throw|true|try|typeof|var|void|while|with|yield)\b/}),G.languages.insertBefore("n4js","constant",{annotation:{pattern:/@+\w+/,alias:"operator"}}),G.languages.n4jsd=G.languages.n4js,(function(r){function o(y,T){return RegExp(y.replace(/<ID>/g,function(){return/(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*/.source}),T)}r.languages.insertBefore("javascript","function-variable",{"method-variable":{pattern:RegExp("(\\.\\s*)"+r.languages.javascript["function-variable"].pattern.source),lookbehind:!0,alias:["function-variable","method","function","property-access"]}}),r.languages.insertBefore("javascript","function",{method:{pattern:RegExp("(\\.\\s*)"+r.languages.javascript.function.source),lookbehind:!0,alias:["function","property-access"]}}),r.languages.insertBefore("javascript","constant",{"known-class-name":[{pattern:/\b(?:(?:Float(?:32|64)|(?:Int|Uint)(?:8|16|32)|Uint8Clamped)?Array|ArrayBuffer|BigInt|Boolean|DataView|Date|Error|Function|Intl|JSON|(?:Weak)?(?:Map|Set)|Math|Number|Object|Promise|Proxy|Reflect|RegExp|String|Symbol|WebAssembly)\b/,alias:"class-name"},{pattern:/\b(?:[A-Z]\w*)Error\b/,alias:"class-name"}]}),r.languages.insertBefore("javascript","keyword",{imports:{pattern:o(/(\bimport\b\s*)(?:<ID>(?:\s*,\s*(?:\*\s*as\s+<ID>|\{[^{}]*\}))?|\*\s*as\s+<ID>|\{[^{}]*\})(?=\s*\bfrom\b)/.source),lookbehind:!0,inside:r.languages.javascript},exports:{pattern:o(/(\bexport\b\s*)(?:\*(?:\s*as\s+<ID>)?(?=\s*\bfrom\b)|\{[^{}]*\})/.source),lookbehind:!0,inside:r.languages.javascript}}),r.languages.javascript.keyword.unshift({pattern:/\b(?:as|default|export|from|import)\b/,alias:"module"},{pattern:/\b(?:await|break|catch|continue|do|else|finally|for|if|return|switch|throw|try|while|yield)\b/,alias:"control-flow"},{pattern:/\bnull\b/,alias:["null","nil"]},{pattern:/\bundefined\b/,alias:"nil"}),r.languages.insertBefore("javascript","operator",{spread:{pattern:/\.{3}/,alias:"operator"},arrow:{pattern:/=>/,alias:"operator"}}),r.languages.insertBefore("javascript","punctuation",{"property-access":{pattern:o(/(\.\s*)#?<ID>/.source),lookbehind:!0},"maybe-class-name":{pattern:/(^|[^$\w\xA0-\uFFFF])[A-Z][$\w\xA0-\uFFFF]+/,lookbehind:!0},dom:{pattern:/\b(?:document|(?:local|session)Storage|location|navigator|performance|window)\b/,alias:"variable"},console:{pattern:/\bconsole(?=\s*\.)/,alias:"class-name"}});for(var u=["function","function-variable","method","method-variable","property-access"],d=0;d<u.length;d++){var p=u[d],f=r.languages.javascript[p],p=(f=r.util.type(f)==="RegExp"?r.languages.javascript[p]={pattern:f}:f).inside||{};(f.inside=p)["maybe-class-name"]=/^[A-Z][\s\S]*/}})(G),(function(r){var o=r.util.clone(r.languages.javascript),u=/(?:\s|\/\/.*(?!.)|\/\*(?:[^*]|\*(?!\/))\*\/)/.source,d=/(?:\{(?:\{(?:\{[^{}]*\}|[^{}])*\}|[^{}])*\})/.source,f=/(?:\{<S>*\.{3}(?:[^{}]|<BRACES>)*\})/.source;function p(x,m){return x=x.replace(/<S>/g,function(){return u}).replace(/<BRACES>/g,function(){return d}).replace(/<SPREAD>/g,function(){return f}),RegExp(x,m)}f=p(f).source,r.languages.jsx=r.languages.extend("markup",o),r.languages.jsx.tag.pattern=p(/<\/?(?:[\w.:-]+(?:<S>+(?:[\w.:$-]+(?:=(?:"(?:\\[\s\S]|[^\\"])*"|'(?:\\[\s\S]|[^\\'])*'|[^\s{'"/>=]+|<BRACES>))?|<SPREAD>))*<S>*\/?)?>/.source),r.languages.jsx.tag.inside.tag.pattern=/^<\/?[^\s>\/]*/,r.languages.jsx.tag.inside["attr-value"].pattern=/=(?!\{)(?:"(?:\\[\s\S]|[^\\"])*"|'(?:\\[\s\S]|[^\\'])*'|[^\s'">]+)/,r.languages.jsx.tag.inside.tag.inside["class-name"]=/^[A-Z]\w*(?:\.[A-Z]\w*)*$/,r.languages.jsx.tag.inside.comment=o.comment,r.languages.insertBefore("inside","attr-name",{spread:{pattern:p(/<SPREAD>/.source),inside:r.languages.jsx}},r.languages.jsx.tag),r.languages.insertBefore("inside","special-attr",{script:{pattern:p(/=<BRACES>/.source),alias:"language-javascript",inside:{"script-punctuation":{pattern:/^=(?=\{)/,alias:"punctuation"},rest:r.languages.jsx}}},r.languages.jsx.tag);function y(x){for(var m=[],N=0;N<x.length;N++){var j=x[N],B=!1;typeof j!="string"&&(j.type==="tag"&&j.content[0]&&j.content[0].type==="tag"?j.content[0].content[0].content==="</"?0<m.length&&m[m.length-1].tagName===T(j.content[0].content[1])&&m.pop():j.content[j.content.length-1].content!=="/>"&&m.push({tagName:T(j.content[0].content[1]),openedBraces:0}):0<m.length&&j.type==="punctuation"&&j.content==="{"?m[m.length-1].openedBraces++:0<m.length&&0<m[m.length-1].openedBraces&&j.type==="punctuation"&&j.content==="}"?m[m.length-1].openedBraces--:B=!0),(B||typeof j=="string")&&0<m.length&&m[m.length-1].openedBraces===0&&(B=T(j),N<x.length-1&&(typeof x[N+1]=="string"||x[N+1].type==="plain-text")&&(B+=T(x[N+1]),x.splice(N+1,1)),0<N&&(typeof x[N-1]=="string"||x[N-1].type==="plain-text")&&(B=T(x[N-1])+B,x.splice(N-1,1),N--),x[N]=new r.Token("plain-text",B,null,B)),j.content&&typeof j.content!="string"&&y(j.content)}}var T=function(x){return x?typeof x=="string"?x:typeof x.content=="string"?x.content:x.content.map(T).join(""):""};r.hooks.add("after-tokenize",function(x){x.language!=="jsx"&&x.language!=="tsx"||y(x.tokens)})})(G),(function(r){var o=r.util.clone(r.languages.typescript),o=(r.languages.tsx=r.languages.extend("jsx",o),delete r.languages.tsx.parameter,delete r.languages.tsx["literal-property"],r.languages.tsx.tag);o.pattern=RegExp(/(^|[^\w$]|(?=<\/))/.source+"(?:"+o.pattern.source+")",o.pattern.flags),o.lookbehind=!0})(G),G.languages.swift={comment:{pattern:/(^|[^\\:])(?:\/\/.*|\/\*(?:[^/*]|\/(?!\*)|\*(?!\/)|\/\*(?:[^*]|\*(?!\/))*\*\/)*\*\/)/,lookbehind:!0,greedy:!0},"string-literal":[{pattern:RegExp(/(^|[^"#])/.source+"(?:"+/"(?:\\(?:\((?:[^()]|\([^()]*\))*\)|\r\n|[^(])|[^\\\r\n"])*"/.source+"|"+/"""(?:\\(?:\((?:[^()]|\([^()]*\))*\)|[^(])|[^\\"]|"(?!""))*"""/.source+")"+/(?!["#])/.source),lookbehind:!0,greedy:!0,inside:{interpolation:{pattern:/(\\\()(?:[^()]|\([^()]*\))*(?=\))/,lookbehind:!0,inside:null},"interpolation-punctuation":{pattern:/^\)|\\\($/,alias:"punctuation"},punctuation:/\\(?=[\r\n])/,string:/[\s\S]+/}},{pattern:RegExp(/(^|[^"#])(#+)/.source+"(?:"+/"(?:\\(?:#+\((?:[^()]|\([^()]*\))*\)|\r\n|[^#])|[^\\\r\n])*?"/.source+"|"+/"""(?:\\(?:#+\((?:[^()]|\([^()]*\))*\)|[^#])|[^\\])*?"""/.source+")\\2"),lookbehind:!0,greedy:!0,inside:{interpolation:{pattern:/(\\#+\()(?:[^()]|\([^()]*\))*(?=\))/,lookbehind:!0,inside:null},"interpolation-punctuation":{pattern:/^\)|\\#+\($/,alias:"punctuation"},string:/[\s\S]+/}}],directive:{pattern:RegExp(/#/.source+"(?:"+/(?:elseif|if)\b/.source+"(?:[ 	]*"+/(?:![ \t]*)?(?:\b\w+\b(?:[ \t]*\((?:[^()]|\([^()]*\))*\))?|\((?:[^()]|\([^()]*\))*\))(?:[ \t]*(?:&&|\|\|))?/.source+")+|"+/(?:else|endif)\b/.source+")"),alias:"property",inside:{"directive-name":/^#\w+/,boolean:/\b(?:false|true)\b/,number:/\b\d+(?:\.\d+)*\b/,operator:/!|&&|\|\||[<>]=?/,punctuation:/[(),]/}},literal:{pattern:/#(?:colorLiteral|column|dsohandle|file(?:ID|Literal|Path)?|function|imageLiteral|line)\b/,alias:"constant"},"other-directive":{pattern:/#\w+\b/,alias:"property"},attribute:{pattern:/@\w+/,alias:"atrule"},"function-definition":{pattern:/(\bfunc\s+)\w+/,lookbehind:!0,alias:"function"},label:{pattern:/\b(break|continue)\s+\w+|\b[a-zA-Z_]\w*(?=\s*:\s*(?:for|repeat|while)\b)/,lookbehind:!0,alias:"important"},keyword:/\b(?:Any|Protocol|Self|Type|actor|as|assignment|associatedtype|associativity|async|await|break|case|catch|class|continue|convenience|default|defer|deinit|didSet|do|dynamic|else|enum|extension|fallthrough|fileprivate|final|for|func|get|guard|higherThan|if|import|in|indirect|infix|init|inout|internal|is|isolated|lazy|left|let|lowerThan|mutating|none|nonisolated|nonmutating|open|operator|optional|override|postfix|precedencegroup|prefix|private|protocol|public|repeat|required|rethrows|return|right|safe|self|set|some|static|struct|subscript|super|switch|throw|throws|try|typealias|unowned|unsafe|var|weak|where|while|willSet)\b/,boolean:/\b(?:false|true)\b/,nil:{pattern:/\bnil\b/,alias:"constant"},"short-argument":/\$\d+\b/,omit:{pattern:/\b_\b/,alias:"keyword"},number:/\b(?:[\d_]+(?:\.[\de_]+)?|0x[a-f0-9_]+(?:\.[a-f0-9p_]+)?|0b[01_]+|0o[0-7_]+)\b/i,"class-name":/\b[A-Z](?:[A-Z_\d]*[a-z]\w*)?\b/,function:/\b[a-z_]\w*(?=\s*\()/i,constant:/\b(?:[A-Z_]{2,}|k[A-Z][A-Za-z_]+)\b/,operator:/[-+*/%=!<>&|^~?]+|\.[.\-+*/%=!<>&|^~?]+/,punctuation:/[{}[\]();,.:\\]/},G.languages.swift["string-literal"].forEach(function(r){r.inside.interpolation.inside=G.languages.swift}),(function(r){r.languages.kotlin=r.languages.extend("clike",{keyword:{pattern:/(^|[^.])\b(?:abstract|actual|annotation|as|break|by|catch|class|companion|const|constructor|continue|crossinline|data|do|dynamic|else|enum|expect|external|final|finally|for|fun|get|if|import|in|infix|init|inline|inner|interface|internal|is|lateinit|noinline|null|object|open|operator|out|override|package|private|protected|public|reified|return|sealed|set|super|suspend|tailrec|this|throw|to|try|typealias|val|var|vararg|when|where|while)\b/,lookbehind:!0},function:[{pattern:/(?:`[^\r\n`]+`|\b\w+)(?=\s*\()/,greedy:!0},{pattern:/(\.)(?:`[^\r\n`]+`|\w+)(?=\s*\{)/,lookbehind:!0,greedy:!0}],number:/\b(?:0[xX][\da-fA-F]+(?:_[\da-fA-F]+)*|0[bB][01]+(?:_[01]+)*|\d+(?:_\d+)*(?:\.\d+(?:_\d+)*)?(?:[eE][+-]?\d+(?:_\d+)*)?[fFL]?)\b/,operator:/\+[+=]?|-[-=>]?|==?=?|!(?:!|==?)?|[\/*%<>]=?|[?:]:?|\.\.|&&|\|\||\b(?:and|inv|or|shl|shr|ushr|xor)\b/}),delete r.languages.kotlin["class-name"];var o={"interpolation-punctuation":{pattern:/^\$\{?|\}$/,alias:"punctuation"},expression:{pattern:/[\s\S]+/,inside:r.languages.kotlin}};r.languages.insertBefore("kotlin","string",{"string-literal":[{pattern:/"""(?:[^$]|\$(?:(?!\{)|\{[^{}]*\}))*?"""/,alias:"multiline",inside:{interpolation:{pattern:/\$(?:[a-z_]\w*|\{[^{}]*\})/i,inside:o},string:/[\s\S]+/}},{pattern:/"(?:[^"\\\r\n$]|\\.|\$(?:(?!\{)|\{[^{}]*\}))*"/,alias:"singleline",inside:{interpolation:{pattern:/((?:^|[^\\])(?:\\{2})*)\$(?:[a-z_]\w*|\{[^{}]*\})/i,lookbehind:!0,inside:o},string:/[\s\S]+/}}],char:{pattern:/'(?:[^'\\\r\n]|\\(?:.|u[a-fA-F0-9]{0,4}))'/,greedy:!0}}),delete r.languages.kotlin.string,r.languages.insertBefore("kotlin","keyword",{annotation:{pattern:/\B@(?:\w+:)?(?:[A-Z]\w*|\[[^\]]+\])/,alias:"builtin"}}),r.languages.insertBefore("kotlin","function",{label:{pattern:/\b\w+@|@\w+\b/,alias:"symbol"}}),r.languages.kt=r.languages.kotlin,r.languages.kts=r.languages.kotlin})(G),G.languages.c=G.languages.extend("clike",{comment:{pattern:/\/\/(?:[^\r\n\\]|\\(?:\r\n?|\n|(?![\r\n])))*|\/\*[\s\S]*?(?:\*\/|$)/,greedy:!0},string:{pattern:/"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"/,greedy:!0},"class-name":{pattern:/(\b(?:enum|struct)\s+(?:__attribute__\s*\(\([\s\S]*?\)\)\s*)?)\w+|\b[a-z]\w*_t\b/,lookbehind:!0},keyword:/\b(?:_Alignas|_Alignof|_Atomic|_Bool|_Complex|_Generic|_Imaginary|_Noreturn|_Static_assert|_Thread_local|__attribute__|asm|auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|inline|int|long|register|return|short|signed|sizeof|static|struct|switch|typedef|typeof|union|unsigned|void|volatile|while)\b/,function:/\b[a-z_]\w*(?=\s*\()/i,number:/(?:\b0x(?:[\da-f]+(?:\.[\da-f]*)?|\.[\da-f]+)(?:p[+-]?\d+)?|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?)[ful]{0,4}/i,operator:/>>=?|<<=?|->|([-+&|:])\1|[?:~]|[-+*/%&|^!=<>]=?/}),G.languages.insertBefore("c","string",{char:{pattern:/'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n]){0,32}'/,greedy:!0}}),G.languages.insertBefore("c","string",{macro:{pattern:/(^[\t ]*)#\s*[a-z](?:[^\r\n\\/]|\/(?!\*)|\/\*(?:[^*]|\*(?!\/))*\*\/|\\(?:\r\n|[\s\S]))*/im,lookbehind:!0,greedy:!0,alias:"property",inside:{string:[{pattern:/^(#\s*include\s*)<[^>]+>/,lookbehind:!0},G.languages.c.string],char:G.languages.c.char,comment:G.languages.c.comment,"macro-name":[{pattern:/(^#\s*define\s+)\w+\b(?!\()/i,lookbehind:!0},{pattern:/(^#\s*define\s+)\w+\b(?=\()/i,lookbehind:!0,alias:"function"}],directive:{pattern:/^(#\s*)[a-z]+/,lookbehind:!0,alias:"keyword"},"directive-hash":/^#/,punctuation:/##|\\(?=[\r\n])/,expression:{pattern:/\S[\s\S]*/,inside:G.languages.c}}}}),G.languages.insertBefore("c","function",{constant:/\b(?:EOF|NULL|SEEK_CUR|SEEK_END|SEEK_SET|__DATE__|__FILE__|__LINE__|__TIMESTAMP__|__TIME__|__func__|stderr|stdin|stdout)\b/}),delete G.languages.c.boolean,G.languages.objectivec=G.languages.extend("c",{string:{pattern:/@?"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"/,greedy:!0},keyword:/\b(?:asm|auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|in|inline|int|long|register|return|self|short|signed|sizeof|static|struct|super|switch|typedef|typeof|union|unsigned|void|volatile|while)\b|(?:@interface|@end|@implementation|@protocol|@class|@public|@protected|@private|@property|@try|@catch|@finally|@throw|@synthesize|@dynamic|@selector)\b/,operator:/-[->]?|\+\+?|!=?|<<?=?|>>?=?|==?|&&?|\|\|?|[~^%?*\/@]/}),delete G.languages.objectivec["class-name"],G.languages.objc=G.languages.objectivec,G.languages.reason=G.languages.extend("clike",{string:{pattern:/"(?:\\(?:\r\n|[\s\S])|[^\\\r\n"])*"/,greedy:!0},"class-name":/\b[A-Z]\w*/,keyword:/\b(?:and|as|assert|begin|class|constraint|do|done|downto|else|end|exception|external|for|fun|function|functor|if|in|include|inherit|initializer|lazy|let|method|module|mutable|new|nonrec|object|of|open|or|private|rec|sig|struct|switch|then|to|try|type|val|virtual|when|while|with)\b/,operator:/\.{3}|:[:=]|\|>|->|=(?:==?|>)?|<=?|>=?|[|^?'#!~`]|[+\-*\/]\.?|\b(?:asr|land|lor|lsl|lsr|lxor|mod)\b/}),G.languages.insertBefore("reason","class-name",{char:{pattern:/'(?:\\x[\da-f]{2}|\\o[0-3][0-7][0-7]|\\\d{3}|\\.|[^'\\\r\n])'/,greedy:!0},constructor:/\b[A-Z]\w*\b(?!\s*\.)/,label:{pattern:/\b[a-z]\w*(?=::)/,alias:"symbol"}}),delete G.languages.reason.function,(function(r){for(var o=/\/\*(?:[^*/]|\*(?!\/)|\/(?!\*)|<self>)*\*\//.source,u=0;u<2;u++)o=o.replace(/<self>/g,function(){return o});o=o.replace(/<self>/g,function(){return/[^\s\S]/.source}),r.languages.rust={comment:[{pattern:RegExp(/(^|[^\\])/.source+o),lookbehind:!0,greedy:!0},{pattern:/(^|[^\\:])\/\/.*/,lookbehind:!0,greedy:!0}],string:{pattern:/b?"(?:\\[\s\S]|[^\\"])*"|b?r(#*)"(?:[^"]|"(?!\1))*"\1/,greedy:!0},char:{pattern:/b?'(?:\\(?:x[0-7][\da-fA-F]|u\{(?:[\da-fA-F]_*){1,6}\}|.)|[^\\\r\n\t'])'/,greedy:!0},attribute:{pattern:/#!?\[(?:[^\[\]"]|"(?:\\[\s\S]|[^\\"])*")*\]/,greedy:!0,alias:"attr-name",inside:{string:null}},"closure-params":{pattern:/([=(,:]\s*|\bmove\s*)\|[^|]*\||\|[^|]*\|(?=\s*(?:\{|->))/,lookbehind:!0,greedy:!0,inside:{"closure-punctuation":{pattern:/^\||\|$/,alias:"punctuation"},rest:null}},"lifetime-annotation":{pattern:/'\w+/,alias:"symbol"},"fragment-specifier":{pattern:/(\$\w+:)[a-z]+/,lookbehind:!0,alias:"punctuation"},variable:/\$\w+/,"function-definition":{pattern:/(\bfn\s+)\w+/,lookbehind:!0,alias:"function"},"type-definition":{pattern:/(\b(?:enum|struct|trait|type|union)\s+)\w+/,lookbehind:!0,alias:"class-name"},"module-declaration":[{pattern:/(\b(?:crate|mod)\s+)[a-z][a-z_\d]*/,lookbehind:!0,alias:"namespace"},{pattern:/(\b(?:crate|self|super)\s*)::\s*[a-z][a-z_\d]*\b(?:\s*::(?:\s*[a-z][a-z_\d]*\s*::)*)?/,lookbehind:!0,alias:"namespace",inside:{punctuation:/::/}}],keyword:[/\b(?:Self|abstract|as|async|await|become|box|break|const|continue|crate|do|dyn|else|enum|extern|final|fn|for|if|impl|in|let|loop|macro|match|mod|move|mut|override|priv|pub|ref|return|self|static|struct|super|trait|try|type|typeof|union|unsafe|unsized|use|virtual|where|while|yield)\b/,/\b(?:bool|char|f(?:32|64)|[ui](?:8|16|32|64|128|size)|str)\b/],function:/\b[a-z_]\w*(?=\s*(?:::\s*<|\())/,macro:{pattern:/\b\w+!/,alias:"property"},constant:/\b[A-Z_][A-Z_\d]+\b/,"class-name":/\b[A-Z]\w*\b/,namespace:{pattern:/(?:\b[a-z][a-z_\d]*\s*::\s*)*\b[a-z][a-z_\d]*\s*::(?!\s*<)/,inside:{punctuation:/::/}},number:/\b(?:0x[\dA-Fa-f](?:_?[\dA-Fa-f])*|0o[0-7](?:_?[0-7])*|0b[01](?:_?[01])*|(?:(?:\d(?:_?\d)*)?\.)?\d(?:_?\d)*(?:[Ee][+-]?\d+)?)(?:_?(?:f32|f64|[iu](?:8|16|32|64|size)?))?\b/,boolean:/\b(?:false|true)\b/,punctuation:/->|\.\.=|\.{1,3}|::|[{}[\];(),:]/,operator:/[-+*\/%!^]=?|=[=>]?|&[&=]?|\|[|=]?|<<?=?|>>?=?|[@?]/},r.languages.rust["closure-params"].inside.rest=r.languages.rust,r.languages.rust.attribute.inside.string=r.languages.rust.string})(G),G.languages.go=G.languages.extend("clike",{string:{pattern:/(^|[^\\])"(?:\\.|[^"\\\r\n])*"|`[^`]*`/,lookbehind:!0,greedy:!0},keyword:/\b(?:break|case|chan|const|continue|default|defer|else|fallthrough|for|func|go(?:to)?|if|import|interface|map|package|range|return|select|struct|switch|type|var)\b/,boolean:/\b(?:_|false|iota|nil|true)\b/,number:[/\b0(?:b[01_]+|o[0-7_]+)i?\b/i,/\b0x(?:[a-f\d_]+(?:\.[a-f\d_]*)?|\.[a-f\d_]+)(?:p[+-]?\d+(?:_\d+)*)?i?(?!\w)/i,/(?:\b\d[\d_]*(?:\.[\d_]*)?|\B\.\d[\d_]*)(?:e[+-]?[\d_]+)?i?(?!\w)/i],operator:/[*\/%^!=]=?|\+[=+]?|-[=-]?|\|[=|]?|&(?:=|&|\^=?)?|>(?:>=?|=)?|<(?:<=?|=|-)?|:=|\.\.\./,builtin:/\b(?:append|bool|byte|cap|close|complex|complex(?:64|128)|copy|delete|error|float(?:32|64)|u?int(?:8|16|32|64)?|imag|len|make|new|panic|print(?:ln)?|real|recover|rune|string|uintptr)\b/}),G.languages.insertBefore("go","string",{char:{pattern:/'(?:\\.|[^'\\\r\n]){0,10}'/,greedy:!0}}),delete G.languages.go["class-name"],(function(r){var o=/\b(?:alignas|alignof|asm|auto|bool|break|case|catch|char|char16_t|char32_t|char8_t|class|co_await|co_return|co_yield|compl|concept|const|const_cast|consteval|constexpr|constinit|continue|decltype|default|delete|do|double|dynamic_cast|else|enum|explicit|export|extern|final|float|for|friend|goto|if|import|inline|int|int16_t|int32_t|int64_t|int8_t|long|module|mutable|namespace|new|noexcept|nullptr|operator|override|private|protected|public|register|reinterpret_cast|requires|return|short|signed|sizeof|static|static_assert|static_cast|struct|switch|template|this|thread_local|throw|try|typedef|typeid|typename|uint16_t|uint32_t|uint64_t|uint8_t|union|unsigned|using|virtual|void|volatile|wchar_t|while)\b/,u=/\b(?!<keyword>)\w+(?:\s*\.\s*\w+)*\b/.source.replace(/<keyword>/g,function(){return o.source});r.languages.cpp=r.languages.extend("c",{"class-name":[{pattern:RegExp(/(\b(?:class|concept|enum|struct|typename)\s+)(?!<keyword>)\w+/.source.replace(/<keyword>/g,function(){return o.source})),lookbehind:!0},/\b[A-Z]\w*(?=\s*::\s*\w+\s*\()/,/\b[A-Z_]\w*(?=\s*::\s*~\w+\s*\()/i,/\b\w+(?=\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>\s*::\s*\w+\s*\()/],keyword:o,number:{pattern:/(?:\b0b[01']+|\b0x(?:[\da-f']+(?:\.[\da-f']*)?|\.[\da-f']+)(?:p[+-]?[\d']+)?|(?:\b[\d']+(?:\.[\d']*)?|\B\.[\d']+)(?:e[+-]?[\d']+)?)[ful]{0,4}/i,greedy:!0},operator:/>>=?|<<=?|->|--|\+\+|&&|\|\||[?:~]|<=>|[-+*/%&|^!=<>]=?|\b(?:and|and_eq|bitand|bitor|not|not_eq|or|or_eq|xor|xor_eq)\b/,boolean:/\b(?:false|true)\b/}),r.languages.insertBefore("cpp","string",{module:{pattern:RegExp(/(\b(?:import|module)\s+)/.source+"(?:"+/"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|<[^<>\r\n]*>/.source+"|"+/<mod-name>(?:\s*:\s*<mod-name>)?|:\s*<mod-name>/.source.replace(/<mod-name>/g,function(){return u})+")"),lookbehind:!0,greedy:!0,inside:{string:/^[<"][\s\S]+/,operator:/:/,punctuation:/\./}},"raw-string":{pattern:/R"([^()\\ ]{0,16})\([\s\S]*?\)\1"/,alias:"string",greedy:!0}}),r.languages.insertBefore("cpp","keyword",{"generic-function":{pattern:/\b(?!operator\b)[a-z_]\w*\s*<(?:[^<>]|<[^<>]*>)*>(?=\s*\()/i,inside:{function:/^\w+/,generic:{pattern:/<[\s\S]+/,alias:"class-name",inside:r.languages.cpp}}}}),r.languages.insertBefore("cpp","operator",{"double-colon":{pattern:/::/,alias:"punctuation"}}),r.languages.insertBefore("cpp","class-name",{"base-clause":{pattern:/(\b(?:class|struct)\s+\w+\s*:\s*)[^;{}"'\s]+(?:\s+[^;{}"'\s]+)*(?=\s*[;{])/,lookbehind:!0,greedy:!0,inside:r.languages.extend("cpp",{})}}),r.languages.insertBefore("inside","double-colon",{"class-name":/\b[a-z_]\w*\b(?!\s*::)/i},r.languages.cpp["base-clause"])})(G),G.languages.python={comment:{pattern:/(^|[^\\])#.*/,lookbehind:!0,greedy:!0},"string-interpolation":{pattern:/(?:f|fr|rf)(?:("""|''')[\s\S]*?\1|("|')(?:\\.|(?!\2)[^\\\r\n])*\2)/i,greedy:!0,inside:{interpolation:{pattern:/((?:^|[^{])(?:\{\{)*)\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}])+\})+\})+\}/,lookbehind:!0,inside:{"format-spec":{pattern:/(:)[^:(){}]+(?=\}$)/,lookbehind:!0},"conversion-option":{pattern:/![sra](?=[:}]$)/,alias:"punctuation"},rest:null}},string:/[\s\S]+/}},"triple-quoted-string":{pattern:/(?:[rub]|br|rb)?("""|''')[\s\S]*?\1/i,greedy:!0,alias:"string"},string:{pattern:/(?:[rub]|br|rb)?("|')(?:\\.|(?!\1)[^\\\r\n])*\1/i,greedy:!0},function:{pattern:/((?:^|\s)def[ \t]+)[a-zA-Z_]\w*(?=\s*\()/g,lookbehind:!0},"class-name":{pattern:/(\bclass\s+)\w+/i,lookbehind:!0},decorator:{pattern:/(^[\t ]*)@\w+(?:\.\w+)*/m,lookbehind:!0,alias:["annotation","punctuation"],inside:{punctuation:/\./}},keyword:/\b(?:_(?=\s*:)|and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|exec|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|print|raise|return|try|while|with|yield)\b/,builtin:/\b(?:__import__|abs|all|any|apply|ascii|basestring|bin|bool|buffer|bytearray|bytes|callable|chr|classmethod|cmp|coerce|compile|complex|delattr|dict|dir|divmod|enumerate|eval|execfile|file|filter|float|format|frozenset|getattr|globals|hasattr|hash|help|hex|id|input|int|intern|isinstance|issubclass|iter|len|list|locals|long|map|max|memoryview|min|next|object|oct|open|ord|pow|property|range|raw_input|reduce|reload|repr|reversed|round|set|setattr|slice|sorted|staticmethod|str|sum|super|tuple|type|unichr|unicode|vars|xrange|zip)\b/,boolean:/\b(?:False|None|True)\b/,number:/\b0(?:b(?:_?[01])+|o(?:_?[0-7])+|x(?:_?[a-f0-9])+)\b|(?:\b\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\B\.\d+(?:_\d+)*)(?:e[+-]?\d+(?:_\d+)*)?j?(?!\w)/i,operator:/[-+%=]=?|!=|:=|\*\*?=?|\/\/?=?|<[<=>]?|>[=>]?|[&|^~]/,punctuation:/[{}[\];(),.:]/},G.languages.python["string-interpolation"].inside.interpolation.inside.rest=G.languages.python,G.languages.py=G.languages.python,G.languages.json={property:{pattern:/(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?=\s*:)/,lookbehind:!0,greedy:!0},string:{pattern:/(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?!\s*:)/,lookbehind:!0,greedy:!0},comment:{pattern:/\/\/.*|\/\*[\s\S]*?(?:\*\/|$)/,greedy:!0},number:/-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/i,punctuation:/[{}[\],]/,operator:/:/,boolean:/\b(?:false|true)\b/,null:{pattern:/\bnull\b/,alias:"keyword"}},G.languages.webmanifest=G.languages.json;var Kf={};px(Kf,{dracula:()=>vx,duotoneDark:()=>Nx,duotoneLight:()=>wx,github:()=>Ex,gruvboxMaterialDark:()=>tj,gruvboxMaterialLight:()=>nj,jettwaveDark:()=>Vx,jettwaveLight:()=>Zx,nightOwl:()=>_x,nightOwlLight:()=>kx,oceanicNext:()=>Ox,okaidia:()=>Mx,oneDark:()=>Qx,oneLight:()=>$x,palenight:()=>Lx,shadesOfPurple:()=>Ux,synthwave84:()=>Fx,ultramin:()=>Gx,vsDark:()=>Qf,vsLight:()=>Yx});var jx={plain:{color:"#F8F8F2",backgroundColor:"#282A36"},styles:[{types:["prolog","constant","builtin"],style:{color:"rgb(189, 147, 249)"}},{types:["inserted","function"],style:{color:"rgb(80, 250, 123)"}},{types:["deleted"],style:{color:"rgb(255, 85, 85)"}},{types:["changed"],style:{color:"rgb(255, 184, 108)"}},{types:["punctuation","symbol"],style:{color:"rgb(248, 248, 242)"}},{types:["string","char","tag","selector"],style:{color:"rgb(255, 121, 198)"}},{types:["keyword","variable"],style:{color:"rgb(189, 147, 249)",fontStyle:"italic"}},{types:["comment"],style:{color:"rgb(98, 114, 164)"}},{types:["attr-name"],style:{color:"rgb(241, 250, 140)"}}]},vx=jx,bx={plain:{backgroundColor:"#2a2734",color:"#9a86fd"},styles:[{types:["comment","prolog","doctype","cdata","punctuation"],style:{color:"#6c6783"}},{types:["namespace"],style:{opacity:.7}},{types:["tag","operator","number"],style:{color:"#e09142"}},{types:["property","function"],style:{color:"#9a86fd"}},{types:["tag-id","selector","atrule-id"],style:{color:"#eeebff"}},{types:["attr-name"],style:{color:"#c4b9fe"}},{types:["boolean","string","entity","url","attr-value","keyword","control","directive","unit","statement","regex","atrule","placeholder","variable"],style:{color:"#ffcc99"}},{types:["deleted"],style:{textDecorationLine:"line-through"}},{types:["inserted"],style:{textDecorationLine:"underline"}},{types:["italic"],style:{fontStyle:"italic"}},{types:["important","bold"],style:{fontWeight:"bold"}},{types:["important"],style:{color:"#c4b9fe"}}]},Nx=bx,Sx={plain:{backgroundColor:"#faf8f5",color:"#728fcb"},styles:[{types:["comment","prolog","doctype","cdata","punctuation"],style:{color:"#b6ad9a"}},{types:["namespace"],style:{opacity:.7}},{types:["tag","operator","number"],style:{color:"#063289"}},{types:["property","function"],style:{color:"#b29762"}},{types:["tag-id","selector","atrule-id"],style:{color:"#2d2006"}},{types:["attr-name"],style:{color:"#896724"}},{types:["boolean","string","entity","url","attr-value","keyword","control","directive","unit","statement","regex","atrule"],style:{color:"#728fcb"}},{types:["placeholder","variable"],style:{color:"#93abdc"}},{types:["deleted"],style:{textDecorationLine:"line-through"}},{types:["inserted"],style:{textDecorationLine:"underline"}},{types:["italic"],style:{fontStyle:"italic"}},{types:["important","bold"],style:{fontWeight:"bold"}},{types:["important"],style:{color:"#896724"}}]},wx=Sx,Tx={plain:{color:"#393A34",backgroundColor:"#f6f8fa"},styles:[{types:["comment","prolog","doctype","cdata"],style:{color:"#999988",fontStyle:"italic"}},{types:["namespace"],style:{opacity:.7}},{types:["string","attr-value"],style:{color:"#e3116c"}},{types:["punctuation","operator"],style:{color:"#393A34"}},{types:["entity","url","symbol","number","boolean","variable","constant","property","regex","inserted"],style:{color:"#36acaa"}},{types:["atrule","keyword","attr-name","selector"],style:{color:"#00a4db"}},{types:["function","deleted","tag"],style:{color:"#d73a49"}},{types:["function-variable"],style:{color:"#6f42c1"}},{types:["tag","selector","keyword"],style:{color:"#00009f"}}]},Ex=Tx,Ax={plain:{color:"#d6deeb",backgroundColor:"#011627"},styles:[{types:["changed"],style:{color:"rgb(162, 191, 252)",fontStyle:"italic"}},{types:["deleted"],style:{color:"rgba(239, 83, 80, 0.56)",fontStyle:"italic"}},{types:["inserted","attr-name"],style:{color:"rgb(173, 219, 103)",fontStyle:"italic"}},{types:["comment"],style:{color:"rgb(99, 119, 119)",fontStyle:"italic"}},{types:["string","url"],style:{color:"rgb(173, 219, 103)"}},{types:["variable"],style:{color:"rgb(214, 222, 235)"}},{types:["number"],style:{color:"rgb(247, 140, 108)"}},{types:["builtin","char","constant","function"],style:{color:"rgb(130, 170, 255)"}},{types:["punctuation"],style:{color:"rgb(199, 146, 234)"}},{types:["selector","doctype"],style:{color:"rgb(199, 146, 234)",fontStyle:"italic"}},{types:["class-name"],style:{color:"rgb(255, 203, 139)"}},{types:["tag","operator","keyword"],style:{color:"rgb(127, 219, 202)"}},{types:["boolean"],style:{color:"rgb(255, 88, 116)"}},{types:["property"],style:{color:"rgb(128, 203, 196)"}},{types:["namespace"],style:{color:"rgb(178, 204, 214)"}}]},_x=Ax,Cx={plain:{color:"#403f53",backgroundColor:"#FBFBFB"},styles:[{types:["changed"],style:{color:"rgb(162, 191, 252)",fontStyle:"italic"}},{types:["deleted"],style:{color:"rgba(239, 83, 80, 0.56)",fontStyle:"italic"}},{types:["inserted","attr-name"],style:{color:"rgb(72, 118, 214)",fontStyle:"italic"}},{types:["comment"],style:{color:"rgb(152, 159, 177)",fontStyle:"italic"}},{types:["string","builtin","char","constant","url"],style:{color:"rgb(72, 118, 214)"}},{types:["variable"],style:{color:"rgb(201, 103, 101)"}},{types:["number"],style:{color:"rgb(170, 9, 130)"}},{types:["punctuation"],style:{color:"rgb(153, 76, 195)"}},{types:["function","selector","doctype"],style:{color:"rgb(153, 76, 195)",fontStyle:"italic"}},{types:["class-name"],style:{color:"rgb(17, 17, 17)"}},{types:["tag"],style:{color:"rgb(153, 76, 195)"}},{types:["operator","property","keyword","namespace"],style:{color:"rgb(12, 150, 155)"}},{types:["boolean"],style:{color:"rgb(188, 84, 84)"}}]},kx=Cx,Nt={char:"#D8DEE9",comment:"#999999",keyword:"#c5a5c5",primitive:"#5a9bcf",string:"#8dc891",variable:"#d7deea",boolean:"#ff8b50",tag:"#fc929e",function:"#79b6f2",className:"#FAC863"},Rx={plain:{backgroundColor:"#282c34",color:"#ffffff"},styles:[{types:["attr-name"],style:{color:Nt.keyword}},{types:["attr-value"],style:{color:Nt.string}},{types:["comment","block-comment","prolog","doctype","cdata","shebang"],style:{color:Nt.comment}},{types:["property","number","function-name","constant","symbol","deleted"],style:{color:Nt.primitive}},{types:["boolean"],style:{color:Nt.boolean}},{types:["tag"],style:{color:Nt.tag}},{types:["string"],style:{color:Nt.string}},{types:["punctuation"],style:{color:Nt.string}},{types:["selector","char","builtin","inserted"],style:{color:Nt.char}},{types:["function"],style:{color:Nt.function}},{types:["operator","entity","url","variable"],style:{color:Nt.variable}},{types:["keyword"],style:{color:Nt.keyword}},{types:["atrule","class-name"],style:{color:Nt.className}},{types:["important"],style:{fontWeight:"400"}},{types:["bold"],style:{fontWeight:"bold"}},{types:["italic"],style:{fontStyle:"italic"}},{types:["namespace"],style:{opacity:.7}}]},Ox=Rx,Dx={plain:{color:"#f8f8f2",backgroundColor:"#272822"},styles:[{types:["changed"],style:{color:"rgb(162, 191, 252)",fontStyle:"italic"}},{types:["deleted"],style:{color:"#f92672",fontStyle:"italic"}},{types:["inserted"],style:{color:"rgb(173, 219, 103)",fontStyle:"italic"}},{types:["comment"],style:{color:"#8292a2",fontStyle:"italic"}},{types:["string","url"],style:{color:"#a6e22e"}},{types:["variable"],style:{color:"#f8f8f2"}},{types:["number"],style:{color:"#ae81ff"}},{types:["builtin","char","constant","function","class-name"],style:{color:"#e6db74"}},{types:["punctuation"],style:{color:"#f8f8f2"}},{types:["selector","doctype"],style:{color:"#a6e22e",fontStyle:"italic"}},{types:["tag","operator","keyword"],style:{color:"#66d9ef"}},{types:["boolean"],style:{color:"#ae81ff"}},{types:["namespace"],style:{color:"rgb(178, 204, 214)",opacity:.7}},{types:["tag","property"],style:{color:"#f92672"}},{types:["attr-name"],style:{color:"#a6e22e !important"}},{types:["doctype"],style:{color:"#8292a2"}},{types:["rule"],style:{color:"#e6db74"}}]},Mx=Dx,zx={plain:{color:"#bfc7d5",backgroundColor:"#292d3e"},styles:[{types:["comment"],style:{color:"rgb(105, 112, 152)",fontStyle:"italic"}},{types:["string","inserted"],style:{color:"rgb(195, 232, 141)"}},{types:["number"],style:{color:"rgb(247, 140, 108)"}},{types:["builtin","char","constant","function"],style:{color:"rgb(130, 170, 255)"}},{types:["punctuation","selector"],style:{color:"rgb(199, 146, 234)"}},{types:["variable"],style:{color:"rgb(191, 199, 213)"}},{types:["class-name","attr-name"],style:{color:"rgb(255, 203, 107)"}},{types:["tag","deleted"],style:{color:"rgb(255, 85, 114)"}},{types:["operator"],style:{color:"rgb(137, 221, 255)"}},{types:["boolean"],style:{color:"rgb(255, 88, 116)"}},{types:["keyword"],style:{fontStyle:"italic"}},{types:["doctype"],style:{color:"rgb(199, 146, 234)",fontStyle:"italic"}},{types:["namespace"],style:{color:"rgb(178, 204, 214)"}},{types:["url"],style:{color:"rgb(221, 221, 221)"}}]},Lx=zx,Bx={plain:{color:"#9EFEFF",backgroundColor:"#2D2A55"},styles:[{types:["changed"],style:{color:"rgb(255, 238, 128)"}},{types:["deleted"],style:{color:"rgba(239, 83, 80, 0.56)"}},{types:["inserted"],style:{color:"rgb(173, 219, 103)"}},{types:["comment"],style:{color:"rgb(179, 98, 255)",fontStyle:"italic"}},{types:["punctuation"],style:{color:"rgb(255, 255, 255)"}},{types:["constant"],style:{color:"rgb(255, 98, 140)"}},{types:["string","url"],style:{color:"rgb(165, 255, 144)"}},{types:["variable"],style:{color:"rgb(255, 238, 128)"}},{types:["number","boolean"],style:{color:"rgb(255, 98, 140)"}},{types:["attr-name"],style:{color:"rgb(255, 180, 84)"}},{types:["keyword","operator","property","namespace","tag","selector","doctype"],style:{color:"rgb(255, 157, 0)"}},{types:["builtin","char","constant","function","class-name"],style:{color:"rgb(250, 208, 0)"}}]},Ux=Bx,Ix={plain:{backgroundColor:"linear-gradient(to bottom, #2a2139 75%, #34294f)",backgroundImage:"#34294f",color:"#f92aad",textShadow:"0 0 2px #100c0f, 0 0 5px #dc078e33, 0 0 10px #fff3"},styles:[{types:["comment","block-comment","prolog","doctype","cdata"],style:{color:"#495495",fontStyle:"italic"}},{types:["punctuation"],style:{color:"#ccc"}},{types:["tag","attr-name","namespace","number","unit","hexcode","deleted"],style:{color:"#e2777a"}},{types:["property","selector"],style:{color:"#72f1b8",textShadow:"0 0 2px #100c0f, 0 0 10px #257c5575, 0 0 35px #21272475"}},{types:["function-name"],style:{color:"#6196cc"}},{types:["boolean","selector-id","function"],style:{color:"#fdfdfd",textShadow:"0 0 2px #001716, 0 0 3px #03edf975, 0 0 5px #03edf975, 0 0 8px #03edf975"}},{types:["class-name","maybe-class-name","builtin"],style:{color:"#fff5f6",textShadow:"0 0 2px #000, 0 0 10px #fc1f2c75, 0 0 5px #fc1f2c75, 0 0 25px #fc1f2c75"}},{types:["constant","symbol"],style:{color:"#f92aad",textShadow:"0 0 2px #100c0f, 0 0 5px #dc078e33, 0 0 10px #fff3"}},{types:["important","atrule","keyword","selector-class"],style:{color:"#f4eee4",textShadow:"0 0 2px #393a33, 0 0 8px #f39f0575, 0 0 2px #f39f0575"}},{types:["string","char","attr-value","regex","variable"],style:{color:"#f87c32"}},{types:["parameter"],style:{fontStyle:"italic"}},{types:["entity","url"],style:{color:"#67cdcc"}},{types:["operator"],style:{color:"ffffffee"}},{types:["important","bold"],style:{fontWeight:"bold"}},{types:["italic"],style:{fontStyle:"italic"}},{types:["entity"],style:{cursor:"help"}},{types:["inserted"],style:{color:"green"}}]},Fx=Ix,Hx={plain:{color:"#282a2e",backgroundColor:"#ffffff"},styles:[{types:["comment"],style:{color:"rgb(197, 200, 198)"}},{types:["string","number","builtin","variable"],style:{color:"rgb(150, 152, 150)"}},{types:["class-name","function","tag","attr-name"],style:{color:"rgb(40, 42, 46)"}}]},Gx=Hx,Px={plain:{color:"#9CDCFE",backgroundColor:"#1E1E1E"},styles:[{types:["prolog"],style:{color:"rgb(0, 0, 128)"}},{types:["comment"],style:{color:"rgb(106, 153, 85)"}},{types:["builtin","changed","keyword","interpolation-punctuation"],style:{color:"rgb(86, 156, 214)"}},{types:["number","inserted"],style:{color:"rgb(181, 206, 168)"}},{types:["constant"],style:{color:"rgb(100, 102, 149)"}},{types:["attr-name","variable"],style:{color:"rgb(156, 220, 254)"}},{types:["deleted","string","attr-value","template-punctuation"],style:{color:"rgb(206, 145, 120)"}},{types:["selector"],style:{color:"rgb(215, 186, 125)"}},{types:["tag"],style:{color:"rgb(78, 201, 176)"}},{types:["tag"],languages:["markup"],style:{color:"rgb(86, 156, 214)"}},{types:["punctuation","operator"],style:{color:"rgb(212, 212, 212)"}},{types:["punctuation"],languages:["markup"],style:{color:"#808080"}},{types:["function"],style:{color:"rgb(220, 220, 170)"}},{types:["class-name"],style:{color:"rgb(78, 201, 176)"}},{types:["char"],style:{color:"rgb(209, 105, 105)"}}]},Qf=Px,Wx={plain:{color:"#000000",backgroundColor:"#ffffff"},styles:[{types:["comment"],style:{color:"rgb(0, 128, 0)"}},{types:["builtin"],style:{color:"rgb(0, 112, 193)"}},{types:["number","variable","inserted"],style:{color:"rgb(9, 134, 88)"}},{types:["operator"],style:{color:"rgb(0, 0, 0)"}},{types:["constant","char"],style:{color:"rgb(129, 31, 63)"}},{types:["tag"],style:{color:"rgb(128, 0, 0)"}},{types:["attr-name"],style:{color:"rgb(255, 0, 0)"}},{types:["deleted","string"],style:{color:"rgb(163, 21, 21)"}},{types:["changed","punctuation"],style:{color:"rgb(4, 81, 165)"}},{types:["function","keyword"],style:{color:"rgb(0, 0, 255)"}},{types:["class-name"],style:{color:"rgb(38, 127, 153)"}}]},Yx=Wx,qx={plain:{color:"#f8fafc",backgroundColor:"#011627"},styles:[{types:["prolog"],style:{color:"#000080"}},{types:["comment"],style:{color:"#6A9955"}},{types:["builtin","changed","keyword","interpolation-punctuation"],style:{color:"#569CD6"}},{types:["number","inserted"],style:{color:"#B5CEA8"}},{types:["constant"],style:{color:"#f8fafc"}},{types:["attr-name","variable"],style:{color:"#9CDCFE"}},{types:["deleted","string","attr-value","template-punctuation"],style:{color:"#cbd5e1"}},{types:["selector"],style:{color:"#D7BA7D"}},{types:["tag"],style:{color:"#0ea5e9"}},{types:["tag"],languages:["markup"],style:{color:"#0ea5e9"}},{types:["punctuation","operator"],style:{color:"#D4D4D4"}},{types:["punctuation"],languages:["markup"],style:{color:"#808080"}},{types:["function"],style:{color:"#7dd3fc"}},{types:["class-name"],style:{color:"#0ea5e9"}},{types:["char"],style:{color:"#D16969"}}]},Vx=qx,Xx={plain:{color:"#0f172a",backgroundColor:"#f1f5f9"},styles:[{types:["prolog"],style:{color:"#000080"}},{types:["comment"],style:{color:"#6A9955"}},{types:["builtin","changed","keyword","interpolation-punctuation"],style:{color:"#0c4a6e"}},{types:["number","inserted"],style:{color:"#B5CEA8"}},{types:["constant"],style:{color:"#0f172a"}},{types:["attr-name","variable"],style:{color:"#0c4a6e"}},{types:["deleted","string","attr-value","template-punctuation"],style:{color:"#64748b"}},{types:["selector"],style:{color:"#D7BA7D"}},{types:["tag"],style:{color:"#0ea5e9"}},{types:["tag"],languages:["markup"],style:{color:"#0ea5e9"}},{types:["punctuation","operator"],style:{color:"#475569"}},{types:["punctuation"],languages:["markup"],style:{color:"#808080"}},{types:["function"],style:{color:"#0e7490"}},{types:["class-name"],style:{color:"#0ea5e9"}},{types:["char"],style:{color:"#D16969"}}]},Zx=Xx,Kx={plain:{backgroundColor:"hsl(220, 13%, 18%)",color:"hsl(220, 14%, 71%)",textShadow:"0 1px rgba(0, 0, 0, 0.3)"},styles:[{types:["comment","prolog","cdata"],style:{color:"hsl(220, 10%, 40%)"}},{types:["doctype","punctuation","entity"],style:{color:"hsl(220, 14%, 71%)"}},{types:["attr-name","class-name","maybe-class-name","boolean","constant","number","atrule"],style:{color:"hsl(29, 54%, 61%)"}},{types:["keyword"],style:{color:"hsl(286, 60%, 67%)"}},{types:["property","tag","symbol","deleted","important"],style:{color:"hsl(355, 65%, 65%)"}},{types:["selector","string","char","builtin","inserted","regex","attr-value"],style:{color:"hsl(95, 38%, 62%)"}},{types:["variable","operator","function"],style:{color:"hsl(207, 82%, 66%)"}},{types:["url"],style:{color:"hsl(187, 47%, 55%)"}},{types:["deleted"],style:{textDecorationLine:"line-through"}},{types:["inserted"],style:{textDecorationLine:"underline"}},{types:["italic"],style:{fontStyle:"italic"}},{types:["important","bold"],style:{fontWeight:"bold"}},{types:["important"],style:{color:"hsl(220, 14%, 71%)"}}]},Qx=Kx,Jx={plain:{backgroundColor:"hsl(230, 1%, 98%)",color:"hsl(230, 8%, 24%)"},styles:[{types:["comment","prolog","cdata"],style:{color:"hsl(230, 4%, 64%)"}},{types:["doctype","punctuation","entity"],style:{color:"hsl(230, 8%, 24%)"}},{types:["attr-name","class-name","boolean","constant","number","atrule"],style:{color:"hsl(35, 99%, 36%)"}},{types:["keyword"],style:{color:"hsl(301, 63%, 40%)"}},{types:["property","tag","symbol","deleted","important"],style:{color:"hsl(5, 74%, 59%)"}},{types:["selector","string","char","builtin","inserted","regex","attr-value","punctuation"],style:{color:"hsl(119, 34%, 47%)"}},{types:["variable","operator","function"],style:{color:"hsl(221, 87%, 60%)"}},{types:["url"],style:{color:"hsl(198, 99%, 37%)"}},{types:["deleted"],style:{textDecorationLine:"line-through"}},{types:["inserted"],style:{textDecorationLine:"underline"}},{types:["italic"],style:{fontStyle:"italic"}},{types:["important","bold"],style:{fontWeight:"bold"}},{types:["important"],style:{color:"hsl(230, 8%, 24%)"}}]},$x=Jx,ej={plain:{color:"#ebdbb2",backgroundColor:"#292828"},styles:[{types:["imports","class-name","maybe-class-name","constant","doctype","builtin","function"],style:{color:"#d8a657"}},{types:["property-access"],style:{color:"#7daea3"}},{types:["tag"],style:{color:"#e78a4e"}},{types:["attr-name","char","url","regex"],style:{color:"#a9b665"}},{types:["attr-value","string"],style:{color:"#89b482"}},{types:["comment","prolog","cdata","operator","inserted"],style:{color:"#a89984"}},{types:["delimiter","boolean","keyword","selector","important","atrule","property","variable","deleted"],style:{color:"#ea6962"}},{types:["entity","number","symbol"],style:{color:"#d3869b"}}]},tj=ej,aj={plain:{color:"#654735",backgroundColor:"#f9f5d7"},styles:[{types:["delimiter","boolean","keyword","selector","important","atrule","property","variable","deleted"],style:{color:"#af2528"}},{types:["imports","class-name","maybe-class-name","constant","doctype","builtin"],style:{color:"#b4730e"}},{types:["string","attr-value"],style:{color:"#477a5b"}},{types:["property-access"],style:{color:"#266b79"}},{types:["function","attr-name","char","url"],style:{color:"#72761e"}},{types:["tag"],style:{color:"#b94c07"}},{types:["comment","prolog","cdata","operator","inserted"],style:{color:"#a89984"}},{types:["entity","number","symbol"],style:{color:"#924f79"}}]},nj=aj,ij=r=>z.useCallback(o=>{var u=o,{className:d,style:f,line:p}=u,y=Zf(u,["className","style","line"]);const T=yl(Gt({},y),{className:qf("token-line",d)});return typeof r=="object"&&"plain"in r&&(T.style=r.plain),typeof f=="object"&&(T.style=Gt(Gt({},T.style||{}),f)),T},[r]),sj=r=>{const o=z.useCallback(({types:u,empty:d})=>{if(r!=null){{if(u.length===1&&u[0]==="plain")return d!=null?{display:"inline-block"}:void 0;if(u.length===1&&d!=null)return r[u[0]]}return Object.assign(d!=null?{display:"inline-block"}:{},...u.map(f=>r[f]))}},[r]);return z.useCallback(u=>{var d=u,{token:f,className:p,style:y}=d,T=Zf(d,["token","className","style"]);const x=yl(Gt({},T),{className:qf("token",...f.types,p),children:f.content,style:o(f)});return y!=null&&(x.style=Gt(Gt({},x.style||{}),y)),x},[o])},lj=/\r\n|\r|\n/,jf=r=>{r.length===0?r.push({types:["plain"],content:`
`,empty:!0}):r.length===1&&r[0].content===""&&(r[0].content=`
`,r[0].empty=!0)},vf=(r,o)=>{const u=r.length;return u>0&&r[u-1]===o?r:r.concat(o)},rj=r=>{const o=[[]],u=[r],d=[0],f=[r.length];let p=0,y=0,T=[];const x=[T];for(;y>-1;){for(;(p=d[y]++)<f[y];){let m,N=o[y];const B=u[y][p];if(typeof B=="string"?(N=y>0?N:["plain"],m=B):(N=vf(N,B.type),B.alias&&(N=vf(N,B.alias)),m=B.content),typeof m!="string"){y++,o.push(N),u.push(m),d.push(0),f.push(m.length);continue}const P=m.split(lj),E=P.length;T.push({types:N,content:P[0]});for(let w=1;w<E;w++)jf(T),x.push(T=[]),T.push({types:N,content:P[w]})}y--,o.pop(),u.pop(),d.pop(),f.pop()}return jf(T),x},bf=rj,cj=({prism:r,code:o,grammar:u,language:d})=>z.useMemo(()=>{if(u==null)return bf([o]);const f={code:o,grammar:u,language:d,tokens:[]};return r.hooks.run("before-tokenize",f),f.tokens=r.tokenize(o,u),r.hooks.run("after-tokenize",f),bf(f.tokens)},[o,u,d,r]),oj=(r,o)=>{const{plain:u}=r,d=r.styles.reduce((f,p)=>{const{languages:y,style:T}=p;return y&&!y.includes(o)||p.types.forEach(x=>{const m=Gt(Gt({},f[x]),T);f[x]=m}),f},{});return d.root=u,d.plain=yl(Gt({},u),{backgroundColor:void 0}),d},dj=oj,uj=({children:r,language:o,code:u,theme:d,prism:f})=>{const p=o.toLowerCase(),y=dj(d,p),T=ij(y),x=sj(y),m=f.languages[p],N=cj({prism:f,language:p,code:u,grammar:m});return r({tokens:N,className:`prism-code language-${p}`,style:y!=null?y.root:{},getLineProps:T,getTokenProps:x})},hj=r=>z.createElement(uj,yl(Gt({},r),{prism:r.prism||G,theme:r.theme||Qf,code:r.code,language:r.language}));const W=({code:r,language:o="c",title:u})=>{const[d,f]=z.useState(!1),p=async()=>{await navigator.clipboard.writeText(r),f(!0),setTimeout(()=>f(!1),2e3)};return t.jsxs("div",{className:"code-block-wrapper",children:[t.jsxs("div",{className:"code-block-header",children:[t.jsx("span",{className:"code-block-lang",children:u||o}),t.jsx("button",{className:"copy-btn",onClick:p,children:d?"✓ Copied!":"📋 Copy"})]}),t.jsx(hj,{theme:Kf.nightOwl,code:r.trim(),language:o,children:({className:y,style:T,tokens:x,getLineProps:m,getTokenProps:N})=>t.jsx("pre",{className:"code-block",style:T,children:t.jsx("code",{children:x.map((j,B)=>t.jsxs("div",{...m({line:j}),children:[t.jsx("span",{className:"line-number",children:B+1}),j.map((P,E)=>t.jsx("span",{...N({token:P})},E))]},B))})})})]})},ne=({type:r,title:o,description:u,url:d,author:f})=>{const p={book:{icon:"📚",badge:"badge-book",label:"Book"},video:{icon:"🎬",badge:"badge-video",label:"Video"},article:{icon:"📄",badge:"badge-article",label:"Article"},interactive:{icon:"🎮",badge:"badge-interactive",label:"Interactive"}},y=p[r]||p.article;return t.jsxs("a",{href:d,target:"_blank",rel:"noopener noreferrer",className:"resource-card",children:[t.jsx("div",{className:"resource-icon",children:y.icon}),t.jsxs("div",{className:"resource-content",children:[t.jsx("span",{className:`badge ${y.badge}`,children:y.label}),t.jsx("h5",{children:o}),f&&t.jsxs("span",{className:"resource-author",children:["by ",f]}),t.jsx("p",{children:u})]}),t.jsx("span",{className:"resource-arrow",children:"→"})]})},Nf=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge",children:"Phase 1 • Week 1"}),t.jsx("h1",{children:'The "Bit" Level'}),t.jsx("p",{className:"week-subtitle",children:"Data Types & Bitwise Operations — The Foundation of Edge AI Memory Efficiency"}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"🎯 6 Lessons"}),t.jsx("span",{className:"meta-item",children:"🚀 1 Project"})]})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"🧠 Why This Matters for Edge AI"}),t.jsxs("p",{children:["In Edge AI, you often work with ",t.jsx("strong",{children:"Quantized models"})," that use ",t.jsx("code",{children:"int8"}),"instead of ",t.jsx("code",{children:"float32"}),". Understanding how to pack data into tiny spaces is crucial. A single byte can represent 8 different states — that's how microcontrollers control hardware and how quantized neural networks achieve 4x memory savings!"]}),t.jsxs("div",{className:"highlight-box",children:[t.jsx("span",{className:"highlight-icon",children:"💡"}),t.jsxs("span",{children:["Memory is precious on microcontrollers. An ESP32 has only ",t.jsx("strong",{children:"520KB of RAM"})," — your laptop has 16GB+. Every byte counts!"]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"The Truth About Types"}),t.jsxs("p",{children:["Monday — Stop Using ",t.jsx("code",{children:"int"}),"!"]})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Why Standard Types Are Dangerous"}),t.jsxs("p",{children:["When you write ",t.jsx("code",{children:"int x = 5;"})," in C, the actual size of ",t.jsx("code",{children:"x"})," depends on your computer! On a 32-bit microcontroller, ",t.jsx("code",{children:"int"})," might be 2 bytes. On your laptop, it's 4 bytes. This inconsistency causes bugs when code written on a PC runs on an embedded device."]}),t.jsxs("div",{className:"callout callout-warning",children:[t.jsx("div",{className:"callout-title",children:"⚠️ The Problem"}),t.jsxs("p",{children:["The C standard only guarantees ",t.jsx("strong",{children:"minimum"})," sizes: ",t.jsx("code",{children:"int"})," is at least 16 bits, ",t.jsx("code",{children:"long"}),` is at least 32 bits. But "at least" isn't good enough when you're mapping data to hardware registers that expect exact sizes!`]})]}),t.jsx("h4",{children:"The Solution: Fixed-Width Integers"}),t.jsxs("p",{children:["The ",t.jsx("code",{children:"<stdint.h>"})," header provides types with ",t.jsx("strong",{children:"guaranteed sizes"}),":"]}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:"int8_t"})," / ",t.jsx("code",{children:"uint8_t"})," — Exactly 8 bits (1 byte)"]}),t.jsxs("li",{children:[t.jsx("code",{children:"int16_t"})," / ",t.jsx("code",{children:"uint16_t"})," — Exactly 16 bits (2 bytes)"]}),t.jsxs("li",{children:[t.jsx("code",{children:"int32_t"})," / ",t.jsx("code",{children:"uint32_t"})," — Exactly 32 bits (4 bytes)"]}),t.jsxs("li",{children:[t.jsx("code",{children:"int64_t"})," / ",t.jsx("code",{children:"uint64_t"})," — Exactly 64 bits (8 bytes)"]})]}),t.jsxs("p",{children:["The ",t.jsx("code",{children:"u"}),' prefix means "unsigned" (only positive numbers, but double the range). For example, ',t.jsx("code",{children:"int8_t"})," ranges from -128 to 127, while ",t.jsx("code",{children:"uint8_t"})," ranges from 0 to 255."]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>  // For fixed-width integers

int main() {
    // Standard C types - SIZE VARIES BY PLATFORM!
    printf("=== Standard C Types (Platform Dependent) ===\\n");
    printf("sizeof(char)   = %zu bytes\\n", sizeof(char));
    printf("sizeof(short)  = %zu bytes\\n", sizeof(short));
    printf("sizeof(int)    = %zu bytes\\n", sizeof(int));
    printf("sizeof(long)   = %zu bytes\\n", sizeof(long));
    
    printf("\\n=== Fixed-Width Types (ALWAYS Same Size) ===\\n");
    printf("sizeof(int8_t)   = %zu byte  (Range: -128 to 127)\\n", sizeof(int8_t));
    printf("sizeof(uint8_t)  = %zu byte  (Range: 0 to 255)\\n", sizeof(uint8_t));
    printf("sizeof(int16_t)  = %zu bytes (Range: -32768 to 32767)\\n", sizeof(int16_t));
    printf("sizeof(uint16_t) = %zu bytes (Range: 0 to 65535)\\n", sizeof(uint16_t));
    printf("sizeof(int32_t)  = %zu bytes\\n", sizeof(int32_t));
    printf("sizeof(uint32_t) = %zu bytes\\n", sizeof(uint32_t));
    
    // Why this matters for Edge AI:
    // Quantized models use int8_t instead of float32 (4 bytes)
    // That's 4x memory savings!
    printf("\\n=== Memory Comparison ===\\n");
    printf("float:   %zu bytes\\n", sizeof(float));
    printf("int8_t:  %zu byte\\n", sizeof(int8_t));
    printf("Memory saved: %.0f%% per value!\\n", 
           (1.0 - (float)sizeof(int8_t)/sizeof(float)) * 100);
    
    return 0;
}`,language:"c",title:"day1_sizeof.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"article",title:"Fixed-Width Integer Types",author:"Barr Group",description:"The definitive guide to using stdint.h types in embedded C. Essential reading!",url:"https://barrgroup.com/embedded-systems/how-to/c-fixed-width-integers-c99"}),t.jsx(ne,{type:"video",title:"Stop Using int in Embedded C!",author:"Low Level Learning",description:"Visual explanation of why int is dangerous and how fixed-width types save your code.",url:"https://www.youtube.com/watch?v=ITqmMw6Oh9M"})]})]}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Task"}),t.jsxs("p",{children:["Write a C program that prints the size of standard types vs fixed-width types. See the difference between ",t.jsx("code",{children:"sizeof(int)"})," and ",t.jsx("code",{children:"sizeof(int32_t)"}),". Run it on your computer, then try ",t.jsx("a",{href:"https://wokwi.com",target:"_blank",rel:"noopener noreferrer",children:"Wokwi.com"}),"(ESP32 simulator) to see how sizes might differ!"]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Binary & Hexadecimal"}),t.jsx("p",{children:"Tuesday — The Languages Computers Actually Speak"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Why You Need to Think in Binary"}),t.jsxs("p",{children:["Computers don't understand decimal. They work in ",t.jsx("strong",{children:"binary"})," (base 2: 0s and 1s). Each digit is called a ",t.jsx("strong",{children:"bit"}),". Eight bits make a ",t.jsx("strong",{children:"byte"}),". When you write ",t.jsx("code",{children:"255"}),", the computer sees ",t.jsx("code",{children:"11111111"}),"."]}),t.jsx("h4",{children:"Hexadecimal: Binary Made Readable"}),t.jsxs("p",{children:["Writing ",t.jsx("code",{children:"11111111"})," is tedious. Hexadecimal (base 16) groups 4 bits into one character: ",t.jsx("code",{children:"0-9"})," and ",t.jsx("code",{children:"A-F"}),". So ",t.jsx("code",{children:"11111111"})," becomes",t.jsx("code",{children:"FF"})," (written as ",t.jsx("code",{children:"0xFF"})," in C)."]}),t.jsx("div",{className:"table-wrapper",children:t.jsxs("table",{className:"data-table",children:[t.jsx("thead",{children:t.jsxs("tr",{children:[t.jsx("th",{children:"Decimal"}),t.jsx("th",{children:"Binary"}),t.jsx("th",{children:"Hex"}),t.jsx("th",{children:"Meaning"})]})}),t.jsxs("tbody",{children:[t.jsxs("tr",{children:[t.jsx("td",{children:"0"}),t.jsx("td",{children:"0000 0000"}),t.jsx("td",{children:"0x00"}),t.jsx("td",{children:"All bits OFF"})]}),t.jsxs("tr",{children:[t.jsx("td",{children:"1"}),t.jsx("td",{children:"0000 0001"}),t.jsx("td",{children:"0x01"}),t.jsx("td",{children:"Bit 0 ON"})]}),t.jsxs("tr",{children:[t.jsx("td",{children:"15"}),t.jsx("td",{children:"0000 1111"}),t.jsx("td",{children:"0x0F"}),t.jsx("td",{children:"Lower nibble ON"})]}),t.jsxs("tr",{children:[t.jsx("td",{children:"16"}),t.jsx("td",{children:"0001 0000"}),t.jsx("td",{children:"0x10"}),t.jsx("td",{children:"Bit 4 ON"})]}),t.jsxs("tr",{children:[t.jsx("td",{children:"240"}),t.jsx("td",{children:"1111 0000"}),t.jsx("td",{children:"0xF0"}),t.jsx("td",{children:"Upper nibble ON"})]}),t.jsxs("tr",{children:[t.jsx("td",{children:"255"}),t.jsx("td",{children:"1111 1111"}),t.jsx("td",{children:"0xFF"}),t.jsx("td",{children:"All bits ON"})]})]})]})}),t.jsxs("div",{className:"callout callout-info",children:[t.jsx("div",{className:"callout-title",children:"💡 Quick Tip"}),t.jsxs("p",{children:["A ",t.jsx("strong",{children:"nibble"})," is 4 bits (half a byte). Each hex digit represents one nibble. So ",t.jsx("code",{children:"0xA5"})," = ",t.jsx("code",{children:"1010 0101"})," in binary."]})]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

int main() {
    // Understanding number representations
    uint8_t decimal_val = 255;      // Decimal notation
    uint8_t hex_val = 0xFF;          // Hexadecimal (base 16)
    uint8_t binary_val = 0b11111111; // Binary (C99 extension)
    
    // All three are the SAME number!
    printf("Decimal: %d, Hex: 0x%X, Binary: 11111111\\n", 
           decimal_val, hex_val);
    
    // Common hex values you'll see everywhere:
    printf("\\n=== Common Hex Values ===\\n");
    printf("0x00 = %3d (all bits OFF)\\n", 0x00);
    printf("0x01 = %3d (bit 0 ON)\\n", 0x01);
    printf("0x0F = %3d (lower 4 bits ON)\\n", 0x0F);
    printf("0xF0 = %3d (upper 4 bits ON)\\n", 0xF0);
    printf("0xFF = %3d (all 8 bits ON)\\n", 0xFF);
    
    // Print any number as hex
    int my_number = 2559;
    printf("\\nNumber %d in hex: 0x%X\\n", my_number, my_number);
    
    // Your birthdate example: Jan 31 = 31
    int birthdate = 31;
    printf("Birthdate %d in hex: 0x%X\\n", birthdate, birthdate);
    // 31 = 16 + 15 = 0x1F
    
    return 0;
}`,language:"c",title:"day2_hex_binary.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"video",title:"Representing Numbers in Binary",author:"Ben Eater",description:"The legendary hardware educator explains binary from first principles with visual demonstrations.",url:"https://www.youtube.com/watch?v=1GSjbWt0c9M"}),t.jsx(ne,{type:"interactive",title:"Binary to Decimal Converter",author:"RapidTables",description:"Practice converting between number systems interactively.",url:"https://www.rapidtables.com/convert/number/binary-to-decimal.html"})]})]}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Tasks"}),t.jsxs("ol",{children:[t.jsxs("li",{children:["Convert your birthdate (the day number) into hex and binary ",t.jsx("strong",{children:"on paper first"})]}),t.jsxs("li",{children:["Write a C program to print any decimal number in hex format using ",t.jsx("code",{children:"%x"})]}),t.jsxs("li",{children:["Memorize these: ",t.jsx("code",{children:"0x0F = 15"}),", ",t.jsx("code",{children:"0xF0 = 240"}),", ",t.jsx("code",{children:"0xFF = 255"})]})]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Bitwise Logic (AND / OR / XOR)"}),t.jsx("p",{children:"Wednesday — The Foundation of All Bit Manipulation"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Understanding Bitwise Operators"}),t.jsxs("p",{children:["Unlike regular operators that work on whole numbers, ",t.jsx("strong",{children:"bitwise operators"})," work on individual bits. Each bit in the first number is compared with the corresponding bit in the second number."]}),t.jsxs("div",{className:"operator-grid",children:[t.jsxs("div",{className:"operator-card",children:[t.jsx("code",{children:"&"}),t.jsx("span",{className:"op-name",children:"AND"}),t.jsxs("p",{children:["Result is 1 only if ",t.jsx("strong",{children:"both"})," bits are 1"]}),t.jsx("span",{className:"op-use",children:"Use: Extract/mask bits"})]}),t.jsxs("div",{className:"operator-card",children:[t.jsx("code",{children:"|"}),t.jsx("span",{className:"op-name",children:"OR"}),t.jsxs("p",{children:["Result is 1 if ",t.jsx("strong",{children:"either"})," bit is 1"]}),t.jsx("span",{className:"op-use",children:"Use: Set/combine bits"})]}),t.jsxs("div",{className:"operator-card",children:[t.jsx("code",{children:"^"}),t.jsx("span",{className:"op-name",children:"XOR"}),t.jsxs("p",{children:["Result is 1 if bits are ",t.jsx("strong",{children:"different"})]}),t.jsx("span",{className:"op-use",children:"Use: Toggle bits"})]}),t.jsxs("div",{className:"operator-card",children:[t.jsx("code",{children:"~"}),t.jsx("span",{className:"op-name",children:"NOT"}),t.jsx("p",{children:"Flips all bits (0→1, 1→0)"}),t.jsx("span",{className:"op-use",children:"Use: Create inverse masks"})]})]}),t.jsx("h4",{children:"Masking: The Key Concept"}),t.jsxs("p",{children:["A ",t.jsx("strong",{children:"mask"})," is a pattern of bits used to extract or modify specific parts of a value. By ANDing with a mask, you can isolate bits. By ORing with a mask, you can set bits."]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

// Helper function to print binary representation
void printBinary(uint8_t num) {
    for (int i = 7; i >= 0; i--) {
        printf("%d", (num >> i) & 1);
        if (i == 4) printf(" "); // Space for readability
    }
}

int main() {
    uint8_t a = 0b11001010;  // 202 in decimal
    uint8_t b = 0b10101100;  // 172 in decimal
    
    printf("=== Bitwise AND (&) - Both bits must be 1 ===\\n");
    printf("a     = "); printBinary(a); printf(" (0x%02X)\\n", a);
    printf("b     = "); printBinary(b); printf(" (0x%02X)\\n", b);
    printf("a & b = "); printBinary(a & b); printf(" (0x%02X)\\n\\n", a & b);
    
    printf("=== Bitwise OR (|) - Either bit can be 1 ===\\n");
    printf("a     = "); printBinary(a); printf(" (0x%02X)\\n", a);
    printf("b     = "); printBinary(b); printf(" (0x%02X)\\n", b);
    printf("a | b = "); printBinary(a | b); printf(" (0x%02X)\\n\\n", a | b);
    
    // PRACTICAL: Extracting data with AND (masking)
    uint8_t sensor_data = 0b10110101;  // Imagine this comes from hardware
    uint8_t lower_mask  = 0x0F;         // 0000 1111 - extract lower 4 bits
    uint8_t upper_mask  = 0xF0;         // 1111 0000 - extract upper 4 bits
    
    printf("=== Practical: Data Extraction ===\\n");
    printf("Sensor Data:  "); printBinary(sensor_data); printf("\\n");
    printf("Lower 4 bits: "); printBinary(sensor_data & lower_mask); 
    printf(" (value: %d)\\n", sensor_data & lower_mask);
    printf("Upper 4 bits: "); printBinary((sensor_data & upper_mask) >> 4); 
    printf(" (value: %d)\\n", (sensor_data & upper_mask) >> 4);
    
    return 0;
}`,language:"c",title:"day3_bitwise_and_or.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"article",title:"Bitwise Operators in C",author:"GeeksforGeeks",description:"Comprehensive guide with visual truth tables and examples for all bitwise operators.",url:"https://www.geeksforgeeks.org/bitwise-operators-in-c-cpp/"}),t.jsx(ne,{type:"video",title:"Bitwise AND, OR, XOR Explained",author:"Core Dumped",description:"Deep dive into practical uses of bitwise operations in real programs.",url:"https://www.youtube.com/watch?v=jlQmeyce65Q"})]})]}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Tasks"}),t.jsxs("ol",{children:[t.jsxs("li",{children:["Given ",t.jsx("code",{children:"data = 0b11010110"}),", use AND to extract only the lower 4 bits"]}),t.jsxs("li",{children:["Use OR to combine ",t.jsx("code",{children:"0x0F"})," and ",t.jsx("code",{children:"0xF0"})," — what do you get?"]}),t.jsx("li",{children:"Write a program that uses XOR to swap two variables without a temp variable"})]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Shifting & Bit Masks"}),t.jsxs("p",{children:["Thursday — The Power of ",t.jsx("code",{children:"1 << n"})]})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Shift Operators"}),t.jsx("p",{children:"Shift operators move all bits left or right by a specified number of positions. This is incredibly powerful because shifting left is the same as multiplying by powers of 2, and shifting right is the same as dividing."}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:"<<"})," ",t.jsx("strong",{children:"Left Shift"}),": Each shift left multiplies by 2"]}),t.jsxs("li",{children:[t.jsx("code",{children:">>"})," ",t.jsx("strong",{children:"Right Shift"}),": Each shift right divides by 2"]})]}),t.jsxs("h4",{children:["The Magic Formula: ",t.jsx("code",{children:"1 << n"})]}),t.jsxs("p",{children:["This creates a number with ONLY bit ",t.jsx("code",{children:"n"})," set to 1. This is so common in embedded programming that you'll see it everywhere:"]}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:"1 << 0"})," = ",t.jsx("code",{children:"0b00000001"})," = 1"]}),t.jsxs("li",{children:[t.jsx("code",{children:"1 << 3"})," = ",t.jsx("code",{children:"0b00001000"})," = 8"]}),t.jsxs("li",{children:[t.jsx("code",{children:"1 << 7"})," = ",t.jsx("code",{children:"0b10000000"})," = 128"]})]}),t.jsxs("div",{className:"callout callout-success",children:[t.jsx("div",{className:"callout-title",children:"🔥 Pro Pattern"}),t.jsxs("p",{children:["Define a macro: ",t.jsx("code",{children:"#define BIT(x) (1 << (x))"}),t.jsx("br",{}),"Now ",t.jsx("code",{children:"BIT(3)"})," gives you a mask for bit 3. This is standard practice in all embedded codebases."]})]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

// THE most important macro in embedded C!
#define BIT(x) (1 << (x))

void printBinary(uint8_t num) {
    for (int i = 7; i >= 0; i--) {
        printf("%d", (num >> i) & 1);
        if (i == 4) printf(" ");
    }
}

int main() {
    printf("=== Left Shift (<<) - Multiply by powers of 2 ===\\n");
    printf("1 << 0 = "); printBinary(1 << 0); printf(" = %3d (Bit 0)\\n", 1 << 0);
    printf("1 << 1 = "); printBinary(1 << 1); printf(" = %3d (Bit 1)\\n", 1 << 1);
    printf("1 << 2 = "); printBinary(1 << 2); printf(" = %3d (Bit 2)\\n", 1 << 2);
    printf("1 << 3 = "); printBinary(1 << 3); printf(" = %3d (Bit 3)\\n", 1 << 3);
    printf("1 << 7 = "); printBinary(1 << 7); printf(" = %3d (Bit 7)\\n", 1 << 7);
    
    printf("\\n=== Using BIT(x) Macro ===\\n");
    printf("BIT(0) = %d\\n", BIT(0));
    printf("BIT(3) = %d\\n", BIT(3));
    printf("BIT(5) = %d\\n", BIT(5));  // This is your task answer: 32
    printf("BIT(7) = %d\\n", BIT(7));
    
    printf("\\n=== Right Shift (>>) - Divide by powers of 2 ===\\n");
    uint8_t value = 240;  // 1111 0000
    printf("Original: "); printBinary(value); printf(" = %d\\n", value);
    printf(">> 1:     "); printBinary(value >> 1); printf(" = %d\\n", value >> 1);
    printf(">> 4:     "); printBinary(value >> 4); printf(" = %d\\n", value >> 4);
    
    printf("\\n=== Combining Multiple Bits ===\\n");
    uint8_t combined = BIT(0) | BIT(2) | BIT(4);  // Bits 0, 2, 4
    printf("BIT(0) | BIT(2) | BIT(4) = "); 
    printBinary(combined); 
    printf(" = %d\\n", combined);
    
    return 0;
}`,language:"c",title:"day4_shifting.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"video",title:"Bit Shifting in C",author:"Jacob Sorber",description:"Excellent tutorial on shift operators with practical embedded examples.",url:"https://www.youtube.com/watch?v=BGeVjwM7PaI"}),t.jsx(ne,{type:"article",title:"Left Shift and Right Shift Operators",author:"Programiz",description:"Clear explanation with visualizations of how bits move during shifts.",url:"https://www.programiz.com/c-programming/bitwise-operators#left-shift"})]})]}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Task"}),t.jsxs("p",{children:["Write a macro ",t.jsx("code",{children:"#define BIT(x) (1 << x)"}),". Use it to print the integer value of just the 5th bit set to 1. Answer: ",t.jsx("code",{children:"BIT(5) = 32"})]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"5"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Setting, Clearing, and Toggling Bits"}),t.jsx("p",{children:"Friday — The Three Operations You'll Use Forever"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"The Three Essential Formulas"}),t.jsx("p",{children:"These three patterns are the core of all embedded programming. Memorize them — you'll use them every single day when working with hardware registers."}),t.jsxs("div",{className:"formula-grid",children:[t.jsxs("div",{className:"formula-card set",children:[t.jsx("h5",{children:"SET a bit (Turn ON)"}),t.jsx("code",{children:"reg |= (1 << n)"}),t.jsx("p",{children:"OR with a mask sets the bit"})]}),t.jsxs("div",{className:"formula-card clear",children:[t.jsx("h5",{children:"CLEAR a bit (Turn OFF)"}),t.jsx("code",{children:"reg &= ~(1 << n)"}),t.jsx("p",{children:"AND with inverted mask clears the bit"})]}),t.jsxs("div",{className:"formula-card toggle",children:[t.jsx("h5",{children:"TOGGLE a bit (Flip)"}),t.jsx("code",{children:"reg ^= (1 << n)"}),t.jsx("p",{children:"XOR flips the bit state"})]})]}),t.jsx("h4",{children:"Checking if a Bit is Set"}),t.jsxs("p",{children:["To read a bit's state: ",t.jsx("code",{children:"(reg & (1 << n)) != 0"}),t.jsx("br",{}),"This returns true if bit ",t.jsx("code",{children:"n"})," is 1, false otherwise."]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

#define BIT(x) (1 << (x))

void printBinary(uint8_t num) {
    for (int i = 7; i >= 0; i--) {
        printf("%d", (num >> i) & 1);
        if (i == 4) printf(" ");
    }
}

int main() {
    uint8_t reg = 0x00;  // Start with all bits OFF (00000000)
    
    printf("=== BIT MANIPULATION FORMULAS ===\\n\\n");
    
    // 1. SET a bit (turn ON)
    // Formula: reg |= (1 << n)  or  reg |= BIT(n)
    printf("SET bit 3:\\n");
    printf("Before: "); printBinary(reg); printf("\\n");
    reg |= BIT(3);  // Set bit 3
    printf("After:  "); printBinary(reg); printf("\\n\\n");
    
    // Set more bits
    reg |= BIT(0);  // Set bit 0
    reg |= BIT(7);  // Set bit 7
    printf("After setting bits 0, 3, 7: "); printBinary(reg); printf("\\n\\n");
    
    // 2. CLEAR a bit (turn OFF)
    // Formula: reg &= ~(1 << n)  or  reg &= ~BIT(n)
    printf("CLEAR bit 3:\\n");
    printf("Before: "); printBinary(reg); printf("\\n");
    reg &= ~BIT(3);  // Clear bit 3
    printf("After:  "); printBinary(reg); printf("\\n\\n");
    
    // 3. TOGGLE a bit (flip: ON->OFF or OFF->ON)
    // Formula: reg ^= (1 << n)  or  reg ^= BIT(n)
    printf("TOGGLE bit 0 (currently ON, will turn OFF):\\n");
    printf("Before: "); printBinary(reg); printf("\\n");
    reg ^= BIT(0);
    printf("After:  "); printBinary(reg); printf("\\n\\n");
    
    printf("TOGGLE bit 0 again (currently OFF, will turn ON):\\n");
    printf("Before: "); printBinary(reg); printf("\\n");
    reg ^= BIT(0);
    printf("After:  "); printBinary(reg); printf("\\n\\n");
    
    // 4. CHECK if a bit is set
    // Formula: (reg & BIT(n)) != 0  or  (reg >> n) & 1
    printf("CHECK bits:\\n");
    printf("Bit 0 is %s\\n", (reg & BIT(0)) ? "ON" : "OFF");
    printf("Bit 3 is %s\\n", (reg & BIT(3)) ? "ON" : "OFF");
    printf("Bit 7 is %s\\n", (reg & BIT(7)) ? "ON" : "OFF");
    
    return 0;
}`,language:"c",title:"day5_set_clear_toggle.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"article",title:"Bit Manipulation in Embedded C",author:"Embedded Artistry",description:"Industry-standard patterns for bit manipulation with practical hardware examples.",url:"https://embeddedartistry.com/fieldmanual/bit-manipulation/"}),t.jsx(ne,{type:"video",title:"Working with Hardware Registers",author:"Fastbit Embedded Brain Academy",description:"How bit manipulation applies to real microcontroller programming.",url:"https://www.youtube.com/watch?v=aYps7bgqwW4"})]})]}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Tasks"}),t.jsxs("ol",{children:[t.jsxs("li",{children:["Start with ",t.jsx("code",{children:"reg = 0x00"}),". Set bits 0, 2, and 4. What's the final hex value?"]}),t.jsx("li",{children:"Now clear bit 2. What's the value?"}),t.jsx("li",{children:"Toggle bit 7 twice. Verify it returns to the original state."})]})]})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Weekly Project: Virtual Home Automation"}),t.jsx("p",{children:"Saturday — Put It All Together"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🏠 The Challenge"}),t.jsxs("p",{children:["Build a smart home controller that manages ",t.jsx("strong",{children:"8 different appliances"})," using ONLY ",t.jsx("strong",{children:"1 byte"})," of memory. No arrays, no booleans — just bitwise math!"]}),t.jsxs("div",{className:"project-specs",children:[t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Appliance Mapping"}),t.jsxs("ul",{children:[t.jsx("li",{children:"Bit 0: Kitchen Light"}),t.jsx("li",{children:"Bit 1: Living Room Fan"}),t.jsx("li",{children:"Bit 2: Air Conditioner"}),t.jsx("li",{children:"Bit 3: Bedroom Light"}),t.jsx("li",{children:"Bit 4: TV"}),t.jsx("li",{children:"Bit 5: Water Heater"}),t.jsx("li",{children:"Bit 6: Security Alarm"}),t.jsx("li",{children:"Bit 7: Garage Door"})]})]}),t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Required Functions"}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:"turnOn(id)"})," — Set the bit"]}),t.jsxs("li",{children:[t.jsx("code",{children:"turnOff(id)"})," — Clear the bit"]}),t.jsxs("li",{children:[t.jsx("code",{children:"toggle(id)"})," — Toggle the bit"]}),t.jsxs("li",{children:[t.jsx("code",{children:"isOn(id)"})," — Check the bit"]}),t.jsxs("li",{children:[t.jsx("code",{children:"showStatus()"})," — Display all states"]})]})]}),t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Bonus Challenges"}),t.jsxs("ul",{children:[t.jsx("li",{children:'Create "scenes" (e.g., Night Mode = specific pattern)'}),t.jsxs("li",{children:["Add a ",t.jsx("code",{children:"printBinary()"})," helper"]}),t.jsx("li",{children:"Count how many devices are ON"}),t.jsx("li",{children:'Store previous state for "undo"'})]})]})]})]}),t.jsx(W,{code:`/*
 * Week 1 Project: Virtual Home Automation System
 * ================================================
 * Manage 8 appliances using ONLY 1 byte (8 bits)!
 * 
 * This demonstrates why bit manipulation is crucial in embedded systems:
 * - Memory efficiency: 8 states in just 1 byte
 * - Speed: Bit operations are the fastest CPU operations
 * - Hardware register control: This is EXACTLY how you control GPIO pins
 * 
 * Appliance Mapping:
 * ------------------
 * Bit 0: Kitchen Light
 * Bit 1: Living Room Fan
 * Bit 2: Air Conditioner (AC)
 * Bit 3: Bedroom Light
 * Bit 4: TV
 * Bit 5: Water Heater
 * Bit 6: Security Alarm
 * Bit 7: Garage Door
 */

#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>

// Our "hardware register" - simulates a real GPIO register
uint8_t appliances = 0x00;

// Appliance definitions using an enum makes code readable
typedef enum {
    KITCHEN_LIGHT  = 0,
    LIVING_FAN     = 1,
    AC             = 2,
    BEDROOM_LIGHT  = 3,
    TV             = 4,
    WATER_HEATER   = 5,
    SECURITY_ALARM = 6,
    GARAGE_DOOR    = 7
} Appliance;

// Names for printing
const char* applianceNames[] = {
    "Kitchen Light",
    "Living Room Fan",
    "Air Conditioner",
    "Bedroom Light",
    "TV",
    "Water Heater",
    "Security Alarm",
    "Garage Door"
};

// ============================================
// CORE FUNCTIONS - The heart of bit manipulation
// ============================================

/**
 * Turn ON an appliance
 * Uses OR operation to SET a specific bit
 * Formula: register |= (1 << bit_position)
 */
void turnOn(Appliance id) {
    appliances |= (1 << id);
    printf("[ON]  %s activated\\n", applianceNames[id]);
}

/**
 * Turn OFF an appliance  
 * Uses AND with NOT to CLEAR a specific bit
 * Formula: register &= ~(1 << bit_position)
 */
void turnOff(Appliance id) {
    appliances &= ~(1 << id);
    printf("[OFF] %s deactivated\\n", applianceNames[id]);
}

/**
 * Toggle an appliance (flip its state)
 * Uses XOR to TOGGLE a specific bit
 * Formula: register ^= (1 << bit_position)
 */
void toggle(Appliance id) {
    appliances ^= (1 << id);
    printf("[TOG] %s toggled to %s\\n", 
           applianceNames[id],
           isOn(id) ? "ON" : "OFF");
}

/**
 * Check if an appliance is ON
 * Uses AND to check if a specific bit is set
 * Returns true if bit is 1, false if 0
 */
bool isOn(Appliance id) {
    return (appliances & (1 << id)) != 0;
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Display binary representation of the register
 * Shows the "raw" hardware state
 */
void printBinary(void) {
    printf("Register: ");
    for (int i = 7; i >= 0; i--) {
        printf("%d", (appliances >> i) & 1);
        if (i == 4) printf(" ");
    }
    printf(" (0x%02X)\\n", appliances);
}

/**
 * Display status of all appliances
 * Human-readable state display
 */
void showStatus(void) {
    printf("\\n╔══════════════════════════════════════╗\\n");
    printf("║       HOME AUTOMATION STATUS           ║\\n");
    printf("╠══════════════════════════════════════╣\\n");
    
    for (int i = 0; i < 8; i++) {
        printf("║ Bit %d: %-18s [%s]    ║\\n", 
               i, 
               applianceNames[i],
               isOn(i) ? "●" : "○");
    }
    
    printf("╠══════════════════════════════════════╣\\n");
    printf("║ Memory used: 1 byte | Value: 0x%02X    ║\\n", appliances);
    printf("╚══════════════════════════════════════╝\\n");
    printBinary();
}

/**
 * BONUS: Control multiple appliances at once
 * This is powerful - you can set patterns directly!
 */
void setScene(const char* name, uint8_t pattern) {
    printf("\\n=== Scene: %s ===\\n", name);
    appliances = pattern;
    showStatus();
}

// ============================================
// MAIN PROGRAM
// ============================================

int main() {
    printf("╔══════════════════════════════════════════════╗\\n");
    printf("║     WEEK 1 PROJECT: VIRTUAL HOME AUTOMATION  ║\\n");
    printf("║     Managing 8 devices with just 1 BYTE!     ║\\n");
    printf("╚══════════════════════════════════════════════╝\\n\\n");
    
    // Initial state - everything OFF
    printf("Initial state: All appliances OFF\\n");
    showStatus();
    
    // Morning routine
    printf("\\n--- MORNING ROUTINE ---\\n");
    turnOn(KITCHEN_LIGHT);
    turnOn(WATER_HEATER);
    showStatus();
    
    // Afternoon - getting hot
    printf("\\n--- AFTERNOON ---\\n");
    turnOff(WATER_HEATER);
    turnOn(AC);
    turnOn(LIVING_FAN);
    showStatus();
    
    // Evening entertainment
    printf("\\n--- EVENING ---\\n");
    turnOn(TV);
    turnOn(BEDROOM_LIGHT);
    toggle(KITCHEN_LIGHT);  // Turn off kitchen
    showStatus();
    
    // Night mode - using scene (direct pattern)
    setScene("NIGHT MODE", 0b01001000);  // Only security + bedroom
    
    // Leaving home - all off except security
    setScene("AWAY MODE", 0b01000000);  // Only security alarm
    
    // Show final memory usage
    printf("\\n=== MEMORY EFFICIENCY ===\\n");
    printf("States managed: 8\\n");
    printf("Memory used:    1 byte\\n");
    printf("Without bit ops: 8 bytes (one bool per device)\\n");
    printf("Memory saved:   87.5%%!\\n");
    
    return 0;
}`,language:"c",title:"home_automation.c"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Review & Rest"}),t.jsx("p",{children:"Sunday — Consolidate Your Knowledge"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📝 Week 1 Review Checklist"}),t.jsxs("ul",{className:"review-list",children:[t.jsxs("li",{children:["☐ I understand why ",t.jsx("code",{children:"int"})," is dangerous in embedded systems"]}),t.jsxs("li",{children:["☐ I can use ",t.jsx("code",{children:"int8_t"}),", ",t.jsx("code",{children:"uint16_t"}),", ",t.jsx("code",{children:"uint32_t"})," confidently"]}),t.jsx("li",{children:"☐ I can convert between decimal, binary, and hexadecimal"}),t.jsx("li",{children:"☐ I know what AND, OR, XOR, and NOT do to bits"}),t.jsxs("li",{children:["☐ I can create a bit mask with ",t.jsx("code",{children:"1 << n"})]}),t.jsx("li",{children:"☐ I can SET, CLEAR, TOGGLE, and CHECK individual bits"}),t.jsx("li",{children:"☐ I completed the Home Automation project"})]}),t.jsx("h4",{children:"🔧 Optimization Ideas for Your Project"}),t.jsxs("ul",{children:[t.jsxs("li",{children:["Use ",t.jsx("code",{children:"enum"})," for appliance IDs instead of magic numbers"]}),t.jsxs("li",{children:['Add a "turn all on" or "turn all off" function using ',t.jsx("code",{children:"0xFF"})," or ",t.jsx("code",{children:"0x00"})]}),t.jsx("li",{children:"Implement a simple menu for user input"}),t.jsx("li",{children:"Add functions that operate on multiple bits at once"})]}),t.jsxs("div",{className:"callout callout-success",children:[t.jsx("div",{className:"callout-title",children:"🎉 Congratulations!"}),t.jsx("p",{children:"You've completed Week 1! You now understand the foundation of embedded systems programming. These bit manipulation skills will be used every time you work with hardware registers, GPIO pins, or quantized AI models."})]})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Week 1 Summary"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"6"}),t.jsx("span",{children:"Lessons"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"1"}),t.jsx("span",{children:"Project"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"12+"}),t.jsx("span",{children:"Resources"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"4"}),t.jsx("span",{children:"Key Formulas"})]})]}),t.jsx("h4",{style:{marginTop:"var(--space-xl)"},children:"📚 Recommended Books for Deeper Learning"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"book",title:"Programming Embedded Systems in C and C++",author:"Michael Barr",description:"The bible of embedded C programming. Covers bit manipulation, memory management, and hardware interfacing in depth.",url:"https://www.amazon.com/Programming-Embedded-Systems-C/dp/1565923545"}),t.jsx(ne,{type:"book",title:"Embedded C Coding Standard",author:"Barr Group",description:"Industry coding standards for safe, reliable embedded C code. Free PDF available.",url:"https://barrgroup.com/embedded-systems/books/embedded-c-coding-standard"})]})]})]}),Sf=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge",children:"Phase 1 • Week 2"}),t.jsx("h1",{children:"Pointers & Memory"}),t.jsx("p",{className:"week-subtitle",children:"The Hardest Part — Mastering Memory to Handle AI Buffers Efficiently"}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"🎯 6 Lessons"}),t.jsx("span",{className:"meta-item",children:"🚀 1 Project"})]}),t.jsx($,{to:"/phase1/week1",className:"back-link",children:"← Back to Week 1"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"🧠 Why Pointers Are Critical for Edge AI"}),t.jsxs("p",{children:["AI models are essentially ",t.jsx("strong",{children:"huge arrays"})," (tensors, buffers, weight matrices). If you pass these arrays by ",t.jsx("strong",{children:"value"})," (copying), your embedded device will crash from memory exhaustion. You ",t.jsx("strong",{children:"must"})," use pointers to pass data efficiently."]}),t.jsxs("div",{className:"highlight-box",children:[t.jsx("span",{className:"highlight-icon",children:"💡"}),t.jsxs("span",{children:["A 1MB audio buffer passed by value = 1MB copied per function call.",t.jsx("br",{}),"The same buffer passed by pointer = ",t.jsx("strong",{children:"8 bytes"})," copied. That's 125,000x more efficient!"]})]}),t.jsxs("div",{className:"callout callout-warning",style:{marginTop:"var(--space-lg)"},children:[t.jsx("div",{className:"callout-title",children:"⚠️ Warning"}),t.jsx("p",{children:"Pointers are the #1 source of bugs in C: null pointer dereferences, dangling pointers, memory leaks, buffer overflows. This week will be challenging, but mastering pointers separates hobbyists from professional embedded developers."})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Address & Dereferencing"}),t.jsxs("p",{children:["Monday — Understanding the Two Operators: ",t.jsx("code",{children:"&"})," and ",t.jsx("code",{children:"*"})]})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"What Is a Pointer?"}),t.jsxs("p",{children:["Every variable in your program lives at a specific ",t.jsx("strong",{children:"memory address"}),". Think of memory like a giant array of bytes, where each byte has a unique index (address). A ",t.jsx("strong",{children:"pointer"})," is simply a variable that stores one of these addresses."]}),t.jsxs("div",{className:"concept-grid",children:[t.jsxs("div",{className:"concept-card",children:[t.jsx("code",{children:"&"}),t.jsx("span",{className:"concept-name",children:"Address-of Operator"}),t.jsx("p",{children:"Gets the memory address of a variable"}),t.jsxs("span",{className:"concept-example",children:[t.jsx("code",{children:"&x"}),' → "Where x lives"']})]}),t.jsxs("div",{className:"concept-card",children:[t.jsx("code",{children:"*"}),t.jsx("span",{className:"concept-name",children:"Dereference Operator"}),t.jsx("p",{children:"Accesses the value at an address"}),t.jsxs("span",{className:"concept-example",children:[t.jsx("code",{children:"*p"}),' → "Value at address p"']})]})]}),t.jsx("h4",{children:"Pointer Syntax"}),t.jsxs("p",{children:["When declaring a pointer, the ",t.jsx("code",{children:"*"}),' indicates "pointer to":']}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:"int *p;"})," — p is a pointer to an integer"]}),t.jsxs("li",{children:[t.jsx("code",{children:"float *f;"})," — f is a pointer to a float"]}),t.jsxs("li",{children:[t.jsx("code",{children:"char *s;"})," — s is a pointer to a character (often used for strings)"]}),t.jsxs("li",{children:[t.jsx("code",{children:"uint8_t *buf;"})," — buf is a pointer to bytes (common for AI buffers)"]})]}),t.jsxs("div",{className:"callout callout-info",children:[t.jsx("div",{className:"callout-title",children:"💡 Memory Mental Model"}),t.jsxs("p",{children:["Imagine RAM as a street of houses. Each house has an address (0x1000, 0x1004, etc.) and contains a value. A pointer is a slip of paper with a house address written on it. The ",t.jsx("code",{children:"&"})," operator gives you the address of a house. The ",t.jsx("code",{children:"*"})," operator lets you look inside the house at that address."]})]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

int main() {
    // Every variable lives at a memory ADDRESS
    int x = 10;
    
    // A POINTER is a variable that stores an address
    // The type 'int*' means "pointer to an integer"
    int *p;
    
    // The '&' operator gets the ADDRESS of a variable
    p = &x;  // p now holds the address of x
    
    printf("=== Understanding Addresses ===\\n");
    printf("Value of x:      %d\\n", x);
    printf("Address of x:    %p\\n", (void*)&x);
    printf("Value of p:      %p (same as address of x!)\\n", (void*)p);
    printf("Address of p:    %p (pointer has its own address)\\n\\n", (void*)&p);
    
    // The '*' operator DEREFERENCES a pointer
    // It reads or writes the value AT that address
    printf("=== Dereferencing ===\\n");
    printf("*p (value at p): %d (same as x!)\\n\\n", *p);
    
    // MODIFYING x through the pointer
    printf("=== Modifying Through Pointer ===\\n");
    printf("Before: x = %d\\n", x);
    *p = 20;  // This changes x!
    printf("After *p = 20: x = %d\\n\\n", x);
    
    // Why this matters: You can pass addresses to functions
    // and let them modify the original variables!
    
    // Visual representation:
    // Memory layout (simplified):
    // Address      Name    Value
    // 0x1000       x       20
    // 0x1008       p       0x1000 (points to x)
    
    printf("=== Memory Visualization ===\\n");
    printf("| Address    | Name | Value       |\\n");
    printf("|------------|------|-------------|\\n");
    printf("| %p | x    | %-11d |\\n", (void*)&x, x);
    printf("| %p | p    | %p |\\n", (void*)&p, (void*)p);
    
    return 0;
}`,language:"c",title:"day1_pointer_basics.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"video",title:"Pointers in C",author:"Jacob Sorber",description:"Clear, practical introduction to pointers with visual memory diagrams.",url:"https://www.youtube.com/watch?v=mw1qsMieK5c"}),t.jsx(ne,{type:"article",title:"C Pointers",author:"Tutorialspoint",description:"Comprehensive written guide covering pointer syntax, operators, and usage.",url:"https://www.tutorialspoint.com/cprogramming/c_pointers.htm"})]})]}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Task"}),t.jsxs("ol",{children:[t.jsxs("li",{children:["Create an ",t.jsx("code",{children:"int x = 10;"})]}),t.jsxs("li",{children:["Create a pointer ",t.jsx("code",{children:"int *p"})," pointing to x"]}),t.jsxs("li",{children:["Change x by using ",t.jsx("code",{children:"*p = 20;"})]}),t.jsx("li",{children:"Print x to verify it changed"}),t.jsx("li",{children:"Print both the address of x and the value of p — they should match!"})]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Pointer Arithmetic"}),t.jsx("p",{children:"Tuesday — Moving Through Memory Like a Pro"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"The Magic of Pointer Math"}),t.jsxs("p",{children:["When you add 1 to a pointer, it doesn't add 1 byte — it adds ",t.jsx("code",{children:"sizeof(type)"})," bytes! This is incredibly powerful because you can iterate through arrays without knowing their internal memory layout."]}),t.jsx("div",{className:"table-wrapper",children:t.jsxs("table",{className:"data-table",children:[t.jsx("thead",{children:t.jsxs("tr",{children:[t.jsx("th",{children:"Type"}),t.jsx("th",{children:"Size"}),t.jsx("th",{children:"ptr + 1 adds"})]})}),t.jsxs("tbody",{children:[t.jsxs("tr",{children:[t.jsx("td",{children:"char*"}),t.jsx("td",{children:"1 byte"}),t.jsx("td",{children:"1 byte"})]}),t.jsxs("tr",{children:[t.jsx("td",{children:"int16_t*"}),t.jsx("td",{children:"2 bytes"}),t.jsx("td",{children:"2 bytes"})]}),t.jsxs("tr",{children:[t.jsx("td",{children:"int* / float*"}),t.jsx("td",{children:"4 bytes"}),t.jsx("td",{children:"4 bytes"})]}),t.jsxs("tr",{children:[t.jsx("td",{children:"double*"}),t.jsx("td",{children:"8 bytes"}),t.jsx("td",{children:"8 bytes"})]})]})]})}),t.jsx("h4",{children:"Array Indexing vs Pointer Arithmetic"}),t.jsxs("p",{children:["These expressions are ",t.jsx("strong",{children:"equivalent"}),":"]}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:"arr[i]"})," is the same as ",t.jsx("code",{children:"*(arr + i)"})]}),t.jsxs("li",{children:[t.jsx("code",{children:"&arr[i]"})," is the same as ",t.jsx("code",{children:"arr + i"})]})]}),t.jsx("p",{children:"The compiler converts array notation to pointer arithmetic anyway! Understanding this helps you read low-level AI library code that often uses direct pointer manipulation."})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

int main() {
    // Arrays are stored in CONTIGUOUS memory
    int arr[] = {10, 20, 30, 40, 50};
    
    // A pointer to the first element
    int *p = arr;  // arr decays to &arr[0]
    
    printf("=== Array Memory Layout ===\\n");
    printf("sizeof(int) = %zu bytes\\n\\n", sizeof(int));
    
    for (int i = 0; i < 5; i++) {
        printf("arr[%d] at address %p = %d\\n", i, (void*)&arr[i], arr[i]);
    }
    
    printf("\\n=== Pointer Arithmetic ===\\n");
    printf("p points to:      %p (value: %d)\\n", (void*)p, *p);
    printf("p + 1 points to:  %p (value: %d)\\n", (void*)(p + 1), *(p + 1));
    printf("p + 2 points to:  %p (value: %d)\\n", (void*)(p + 2), *(p + 2));
    
    // KEY INSIGHT: (p + 1) doesn't add 1 byte!
    // It adds 1 * sizeof(type) bytes = 4 bytes for int
    printf("\\n=== The Magic ===\\n");
    printf("Address difference between p and (p+1):\\n");
    printf("%ld bytes = sizeof(int)!\\n", (char*)(p + 1) - (char*)p);
    
    // Different ways to access arr[2]:
    printf("\\n=== Equivalent Expressions for arr[2] ===\\n");
    printf("arr[2]      = %d\\n", arr[2]);
    printf("*(arr + 2)  = %d\\n", *(arr + 2));
    printf("*(p + 2)    = %d\\n", *(p + 2));
    printf("p[2]        = %d (yes, pointers support [] too!)\\n", p[2]);
    printf("*(2 + arr)  = %d (addition is commutative)\\n", *(2 + arr));
    printf("2[arr]      = %d (this actually works!)\\n\\n", 2[arr]);
    
    // Traversing with pointer increment
    printf("=== Traversing Array with Pointer ===\\n");
    int *end = arr + 5;  // One past the last element
    for (int *ptr = arr; ptr < end; ptr++) {
        printf("*ptr = %d (at %p)\\n", *ptr, (void*)ptr);
    }
    
    return 0;
}`,language:"c",title:"day2_pointer_arithmetic.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"video",title:"Pointer Arithmetic",author:"mycodeschool",description:"One of the best explanations of pointer arithmetic on YouTube. Watch multiple times!",url:"https://www.youtube.com/watch?v=ASVB8KAFypk"}),t.jsx(ne,{type:"article",title:"Pointer Arithmetic in C",author:"GeeksforGeeks",description:"Detailed examples with diagrams showing how pointer math works.",url:"https://www.geeksforgeeks.org/pointer-arithmetics-in-c-with-examples/"})]})]}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Task"}),t.jsxs("ol",{children:[t.jsxs("li",{children:["Create an array ",t.jsxs("code",{children:["int arr[] = ","{","10, 20, 30","}"]})]}),t.jsxs("li",{children:["Create a pointer ",t.jsx("code",{children:"int *p = arr;"})]}),t.jsxs("li",{children:["Print ",t.jsx("code",{children:"20"})," using ",t.jsx("code",{children:"*(p + 1)"})]}),t.jsxs("li",{children:["Print ",t.jsx("code",{children:"30"})," using ",t.jsx("code",{children:"*(p + 2)"})]}),t.jsxs("li",{children:["Verify that ",t.jsx("code",{children:"p[1]"})," gives the same result as ",t.jsx("code",{children:"*(p + 1)"})]})]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Arrays as Pointers"}),t.jsx("p",{children:"Wednesday — The Array-Pointer Duality"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"The Fundamental Truth"}),t.jsxs("p",{children:["In C, an array name ",t.jsx("strong",{children:"decays"})," into a pointer to its first element in most contexts. This means when you pass an array to a function, you're actually passing a pointer!"]}),t.jsxs("div",{className:"callout callout-warning",children:[t.jsx("div",{className:"callout-title",children:"⚠️ Critical Implication"}),t.jsxs("p",{children:["When you modify an array inside a function, you're modifying the ",t.jsx("strong",{children:"original"})," array, not a copy! This is both a feature (efficiency) and a danger (accidental modification)."]})]}),t.jsx("h4",{children:"Arrays vs Pointers: Not Completely Identical"}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:"sizeof(array)"})," gives total array size"]}),t.jsxs("li",{children:[t.jsx("code",{children:"sizeof(pointer)"})," gives pointer size (8 bytes on 64-bit)"]}),t.jsx("li",{children:"Arrays cannot be reassigned; pointers can"}),t.jsxs("li",{children:[t.jsx("code",{children:"&array"})," has different semantics than ",t.jsx("code",{children:"&pointer"})]})]}),t.jsxs("p",{children:["In function parameters, ",t.jsx("code",{children:"int arr[]"})," and ",t.jsx("code",{children:"int *arr"})," are ",t.jsx("strong",{children:"identical"}),". The ",t.jsx("code",{children:"[]"})," notation is just syntactic sugar — the compiler treats both as pointers."]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

// This function receives a POINTER, not a copy of the array!
// 'int arr[]' and 'int *arr' are identical in function parameters
void modifyArray(int *arr, int size) {
    printf("Inside function: arr points to %p\\n", (void*)arr);
    
    // Modifying arr[0] here modifies the ORIGINAL array!
    arr[0] = 999;
    
    // We can use pointer arithmetic too
    *(arr + 1) = 888;
}

// Calculating sum using pointer notation
int sum(int *arr, int size) {
    int total = 0;
    for (int i = 0; i < size; i++) {
        total += *(arr + i);  // Same as arr[i]
    }
    return total;
}

// Proving that array size info is lost when passed
void printSize(int arr[]) {
    // This gives size of POINTER, not array!
    printf("sizeof(arr) inside function: %zu (pointer size!)\\n", sizeof(arr));
}

int main() {
    int myArray[] = {10, 20, 30, 40, 50};
    int size = sizeof(myArray) / sizeof(myArray[0]);
    
    printf("=== Array vs Pointer ===\\n");
    printf("myArray address:     %p\\n", (void*)myArray);
    printf("&myArray[0] address: %p (same!)\\n\\n", (void*)&myArray[0]);
    
    printf("sizeof(myArray) in main: %zu bytes (total array size)\\n", sizeof(myArray));
    printSize(myArray);
    
    printf("\\n=== Before Calling modifyArray ===\\n");
    printf("myArray[0] = %d, myArray[1] = %d\\n", myArray[0], myArray[1]);
    
    modifyArray(myArray, size);
    
    printf("\\n=== After Calling modifyArray ===\\n");
    printf("myArray[0] = %d (MODIFIED!)\\n", myArray[0]);
    printf("myArray[1] = %d (MODIFIED!)\\n\\n", myArray[1]);
    
    // This is WHY we can pass huge AI model buffers efficiently!
    // We pass a pointer (8 bytes) instead of copying megabytes of data
    
    printf("=== Efficiency Demonstrated ===\\n");
    printf("Array has %d elements = %zu bytes\\n", size, sizeof(myArray));
    printf("Pointer size = %zu bytes\\n", sizeof(int*));
    printf("Memory saved by passing pointer: %zu bytes!\\n",
           sizeof(myArray) - sizeof(int*));
    
    // For a 1MB AI model buffer:
    // Passing by value: Copy 1MB every function call (CRASH!)
    // Passing by pointer: Copy 8 bytes every call (FAST!)
    
    return 0;
}`,language:"c",title:"day3_arrays_as_pointers.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"article",title:"Array vs Pointer in C",author:"GeeksforGeeks",description:"Detailed comparison of arrays and pointers with key differences highlighted.",url:"https://www.geeksforgeeks.org/difference-pointer-array-c/"}),t.jsx(ne,{type:"video",title:"Passing Arrays to Functions",author:"Neso Academy",description:"Clear demonstration of how arrays decay to pointers when passed to functions.",url:"https://www.youtube.com/watch?v=CpjVucvAc3g"})]})]}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Task"}),t.jsxs("ol",{children:[t.jsxs("li",{children:["Write a function ",t.jsx("code",{children:"void sum(int *arr, int size)"})," that calculates the sum"]}),t.jsxs("li",{children:["Inside the function, also modify ",t.jsx("code",{children:"arr[0] = 999;"})]}),t.jsx("li",{children:"Pass an array from main and print the sum"}),t.jsxs("li",{children:["After the function returns, print ",t.jsx("code",{children:"arr[0]"})," to prove it was modified!"]})]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Generic Pointers (void*)"}),t.jsx("p",{children:"Thursday — The Universal Pointer Type"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"What is void*?"}),t.jsxs("p",{children:["A ",t.jsx("code",{children:"void*"})," is a pointer that can point to ",t.jsx("strong",{children:"any type"})," of data. It's used when you need to write generic functions that work with different data types — extremely common in AI libraries!"]}),t.jsx("h4",{children:"Use Cases in AI/Embedded"}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("strong",{children:"Image buffers:"})," Function receives ",t.jsx("code",{children:"void*"})," — could be RGB or grayscale"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Model weights:"})," Could be float32, float16, int8, etc."]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Memory operations:"})," ",t.jsx("code",{children:"memcpy"}),", ",t.jsx("code",{children:"memset"})," use ",t.jsx("code",{children:"void*"})]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Callbacks:"})," Pass user data through ",t.jsx("code",{children:"void*"})]})]}),t.jsxs("div",{className:"callout callout-info",children:[t.jsx("div",{className:"callout-title",children:"💡 Key Rule"}),t.jsxs("p",{children:["You cannot dereference a ",t.jsx("code",{children:"void*"})," directly — you must cast it first! The compiler doesn't know the size of data at that address:",t.jsx("br",{}),t.jsx("code",{children:"*(void*)ptr"})," — ERROR! Size unknown",t.jsx("br",{}),t.jsx("code",{children:"*(int*)ptr"})," — OK! Read 4 bytes as int"]})]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

// void* is a "generic" pointer - it can point to ANY type
// Used extensively in AI libraries for flexibility

// This function can print int, float, or uint8_t depending on the type flag
// Type: 0 = int, 1 = float, 2 = uint8_t
void printValue(void *ptr, int type) {
    switch (type) {
        case 0:
            printf("int value: %d\\n", *(int*)ptr);
            break;
        case 1:
            printf("float value: %.2f\\n", *(float*)ptr);
            break;
        case 2:
            printf("uint8_t value: %u\\n", *(uint8_t*)ptr);
            break;
        default:
            printf("Unknown type\\n");
    }
}

// Simulating an AI image processing function
// Takes a generic buffer - could be RGB (3 bytes/pixel) or grayscale (1 byte/pixel)
void processImageBuffer(void *buffer, int size, int bytesPerPixel) {
    if (bytesPerPixel == 1) {
        // Grayscale
        uint8_t *pixels = (uint8_t*)buffer;
        printf("Processing %d grayscale pixels:\\n", size);
        for (int i = 0; i < size && i < 5; i++) {
            printf("  Pixel %d: brightness = %u\\n", i, pixels[i]);
        }
    } else if (bytesPerPixel == 3) {
        // RGB
        uint8_t *pixels = (uint8_t*)buffer;
        printf("Processing %d RGB pixels:\\n", size / 3);
        for (int i = 0; i < size && i < 9; i += 3) {
            printf("  Pixel %d: R=%u, G=%u, B=%u\\n", 
                   i/3, pixels[i], pixels[i+1], pixels[i+2]);
        }
    }
}

// Memory copy using void pointers (like memcpy)
void myMemcpy(void *dest, const void *src, size_t n) {
    // Cast to byte pointer for byte-by-byte copy
    uint8_t *d = (uint8_t*)dest;
    const uint8_t *s = (const uint8_t*)src;
    
    for (size_t i = 0; i < n; i++) {
        d[i] = s[i];
    }
}

int main() {
    printf("=== void* Pointer Basics ===\\n\\n");
    
    int intVal = 42;
    float floatVal = 3.14f;
    uint8_t byteVal = 255;
    
    void *genericPtr;
    
    // void* can point to any type without casting
    genericPtr = &intVal;
    printf("genericPtr points to int: ");
    printValue(genericPtr, 0);
    
    genericPtr = &floatVal;
    printf("genericPtr points to float: ");
    printValue(genericPtr, 1);
    
    genericPtr = &byteVal;
    printf("genericPtr points to uint8_t: ");
    printValue(genericPtr, 2);
    
    // Cannot dereference void* directly - must cast first!
    // printf("%d", *genericPtr);  // ERROR: size of *void is unknown
    
    printf("\\n=== AI Use Case: Image Buffers ===\\n\\n");
    
    // Grayscale image (1 byte per pixel)
    uint8_t grayscale[] = {128, 200, 50, 255, 100};
    processImageBuffer(grayscale, 5, 1);
    
    printf("\\n");
    
    // RGB image (3 bytes per pixel)
    uint8_t rgb[] = {255, 0, 0,    // Red pixel
                     0, 255, 0,    // Green pixel
                     0, 0, 255};   // Blue pixel
    processImageBuffer(rgb, 9, 3);
    
    printf("\\n=== Generic Memory Copy ===\\n");
    int source[] = {1, 2, 3, 4, 5};
    int dest[5] = {0};
    
    myMemcpy(dest, source, sizeof(source));
    printf("Copied array: ");
    for (int i = 0; i < 5; i++) {
        printf("%d ", dest[i]);
    }
    printf("\\n");
    
    return 0;
}`,language:"c",title:"day4_void_pointer.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"video",title:"Void Pointers in C",author:"Jacob Sorber",description:"Excellent explanation of void pointers with practical use cases.",url:"https://www.youtube.com/watch?v=1MTOOvcr-0A"}),t.jsx(ne,{type:"article",title:"void pointer in C",author:"GeeksforGeeks",description:"Comprehensive guide to void pointers with examples.",url:"https://www.geeksforgeeks.org/void-pointer-c-cpp/"})]})]}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Task"}),t.jsxs("p",{children:["Write a function ",t.jsx("code",{children:"void printValue(void *ptr, int type)"})," that:"]}),t.jsxs("ol",{children:[t.jsxs("li",{children:["If ",t.jsx("code",{children:"type == 0"}),", cast to ",t.jsx("code",{children:"int*"})," and print the int"]}),t.jsxs("li",{children:["If ",t.jsx("code",{children:"type == 1"}),", cast to ",t.jsx("code",{children:"float*"})," and print the float"]}),t.jsx("li",{children:"Test it with both integer and float variables"})]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"5"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Function Pointers"}),t.jsx("p",{children:"Friday — The Key to Callbacks and Flexible Code"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"What Are Function Pointers?"}),t.jsxs("p",{children:["Just like data lives at memory addresses, ",t.jsx("strong",{children:"functions"})," also live at addresses! A function pointer stores the address of a function, allowing you to call different functions through the same pointer variable."]}),t.jsx("h4",{children:"The Callback Pattern"}),t.jsxs("p",{children:["In embedded AI, you often don't wait for operations to complete. Instead, you register a ",t.jsx("strong",{children:"callback function"})," that gets called when the operation finishes. This is how interrupt handlers, AI inference completion handlers, and event systems work."]}),t.jsxs("div",{className:"syntax-box",children:[t.jsx("h5",{children:"Function Pointer Syntax"}),t.jsx("code",{children:"return_type (*pointer_name)(param_types);"}),t.jsx("p",{children:"Examples:"}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:"int (*op)(int, int);"})," — pointer to function taking 2 ints, returning int"]}),t.jsxs("li",{children:[t.jsx("code",{children:"void (*callback)(void);"})," — pointer to function taking nothing, returning nothing"]}),t.jsxs("li",{children:[t.jsx("code",{children:"void (*handler)(uint8_t*, size_t);"})," — buffer processing callback"]})]})]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

// Function prototypes
int add(int a, int b) { return a + b; }
int subtract(int a, int b) { return a - b; }
int multiply(int a, int b) { return a * b; }

// These are "callback" functions - called when AI processing completes
void onInferenceComplete(const char* modelName, float confidence) {
    printf("✓ Model '%s' finished! Confidence: %.1f%%\\n", 
           modelName, confidence * 100);
}

void onInferenceError(const char* modelName, float confidence) {
    printf("✗ Model '%s' FAILED! Error code: %.0f\\n", 
           modelName, confidence);
}

// A function that takes a callback - simulates an AI inference engine
typedef void (*InferenceCallback)(const char*, float);

void runInference(const char* modelName, int simulateSuccess, 
                  InferenceCallback onSuccess, InferenceCallback onError) {
    printf("Running inference on '%s'...\\n", modelName);
    
    // Simulate AI processing...
    if (simulateSuccess) {
        float confidence = 0.95f;
        onSuccess(modelName, confidence);  // Call the success callback
    } else {
        onError(modelName, -1);  // Call the error callback
    }
}

// Array of function pointers - like a lookup table
typedef int (*MathOperation)(int, int);

int main() {
    printf("=== Function Pointer Basics ===\\n\\n");
    
    // Declare a pointer to a function that takes 2 ints and returns int
    int (*operation)(int, int);
    
    // Point to the 'add' function (no () means address, not call)
    operation = add;  // or: operation = &add; (both work)
    
    printf("5 + 3 using function pointer: %d\\n", operation(5, 3));
    
    operation = subtract;
    printf("5 - 3 using function pointer: %d\\n", operation(5, 3));
    
    operation = multiply;
    printf("5 * 3 using function pointer: %d\\n\\n", operation(5, 3));
    
    // Array of function pointers
    printf("=== Array of Function Pointers ===\\n");
    MathOperation operations[] = {add, subtract, multiply};
    const char* opNames[] = {"add", "subtract", "multiply"};
    
    for (int i = 0; i < 3; i++) {
        printf("%s(10, 4) = %d\\n", opNames[i], operations[i](10, 4));
    }
    
    printf("\\n=== Callback Pattern (AI Use Case) ===\\n\\n");
    
    // Simulate successful inference
    runInference("face_detection", 1, onInferenceComplete, onInferenceError);
    
    // Simulate failed inference
    runInference("speech_recognition", 0, onInferenceComplete, onInferenceError);
    
    printf("\\n=== Why Callbacks Matter ===\\n");
    printf("In embedded AI, you don't wait for model completion.\\n");
    printf("Instead, you register callbacks and continue processing.\\n");
    printf("The callback fires when the model finishes - asynchronously!\\n");
    
    return 0;
}`,language:"c",title:"day5_function_pointers.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"video",title:"Function Pointers in C",author:"Jacob Sorber",description:"Clear explanation of function pointers with practical callback examples.",url:"https://www.youtube.com/watch?v=ynxj6bDn-CE"}),t.jsx(ne,{type:"article",title:"Function Pointer in C",author:"GeeksforGeeks",description:"Comprehensive guide to function pointers with syntax and examples.",url:"https://www.geeksforgeeks.org/function-pointer-in-c/"})]})]}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Task"}),t.jsxs("ol",{children:[t.jsxs("li",{children:["Declare a function pointer: ",t.jsx("code",{children:"int (*operation)(int, int);"})]}),t.jsxs("li",{children:["Create two functions: ",t.jsx("code",{children:"add(int a, int b)"})," and ",t.jsx("code",{children:"multiply(int a, int b)"})]}),t.jsxs("li",{children:["Point ",t.jsx("code",{children:"operation"})," to ",t.jsx("code",{children:"add"})," and call ",t.jsx("code",{children:"operation(5, 3)"})]}),t.jsxs("li",{children:["Point ",t.jsx("code",{children:"operation"})," to ",t.jsx("code",{children:"multiply"})," and call again"]}),t.jsx("li",{children:"BONUS: Create an array of function pointers!"})]})]})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Weekly Project: Audio Buffer Manager"}),t.jsx("p",{children:"Saturday — Build a Circular Buffer for Streaming AI"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🎤 The Challenge: Real-Time Audio Processing"}),t.jsxs("p",{children:["You're building a voice assistant. The microphone continuously produces audio samples, while the AI model continuously consumes them. You need a buffer that can handle this producer-consumer pattern ",t.jsx("strong",{children:"without"})," wasting memory or losing data."]}),t.jsxs("div",{className:"callout callout-info",children:[t.jsx("div",{className:"callout-title",children:"💡 Why Circular Buffers?"}),t.jsx("p",{children:"A circular buffer (ring buffer) reuses the same memory by wrapping around when it reaches the end. This is essential for embedded systems where you can't allocate new memory during runtime!"})]}),t.jsxs("div",{className:"project-specs",children:[t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Buffer Requirements"}),t.jsxs("ul",{children:[t.jsxs("li",{children:["Create ",t.jsx("code",{children:"int16_t audio_buffer[1024]"})]}),t.jsxs("li",{children:["Track with ",t.jsx("code",{children:"*write_ptr"})," and ",t.jsx("code",{children:"*read_ptr"})]}),t.jsx("li",{children:"Pointers must wrap around at buffer end"}),t.jsx("li",{children:"Track available samples count"})]})]}),t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Required Functions"}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:"buffer_init()"})," — Initialize pointers"]}),t.jsxs("li",{children:[t.jsx("code",{children:"buffer_write(sample)"})," — Add sample"]}),t.jsxs("li",{children:[t.jsx("code",{children:"buffer_read(&sample)"})," — Consume sample"]}),t.jsxs("li",{children:[t.jsx("code",{children:"buffer_status()"})," — Print stats"]})]})]}),t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Bonus Challenges"}),t.jsxs("ul",{children:[t.jsx("li",{children:"Block read/write functions"}),t.jsx("li",{children:"Overflow/underflow detection"}),t.jsx("li",{children:"Calculate audio RMS (volume)"}),t.jsx("li",{children:"Visualize buffer state"})]})]})]}),t.jsxs("div",{className:"diagram-box",children:[t.jsx("h5",{children:"Circular Buffer Visualization"}),t.jsx("pre",{children:`
Memory: [0][1][2][3][4][5][6][7]...[1022][1023]
              ^write         ^read
                   
After wrapping:
Memory: [0][1][2][3][4][5][6][7]...[1022][1023]
         ^read     ^write
                   
New data overwrites old consumed data!
            `})]})]}),t.jsx(W,{code:`/*
 * Week 2 Project: Audio Buffer Manager (Circular Buffer)
 * =======================================================
 * 
 * This is EXACTLY how audio is handled in embedded AI:
 * - Microphone continuously produces data (write_ptr)
 * - AI model continuously consumes data (read_ptr)
 * - Buffer must "wrap around" when it reaches the end
 * 
 * Why Circular Buffer?
 * - Fixed memory usage (no malloc/free)
 * - No data copying when wrapping
 * - Perfect for streaming audio/video
 * 
 * Memory Layout (1024 samples):
 * [0][1][2]...[1022][1023] -> wraps to [0]
 *     ^write_ptr   ^read_ptr
 */

#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>
#include <string.h>

#define BUFFER_SIZE 1024
#define SAMPLE_RATE 16000  // 16kHz audio (common for speech recognition)

// The audio buffer - typically int16 for audio samples
int16_t audio_buffer[BUFFER_SIZE];

// Write and read pointers
int16_t *write_ptr;
int16_t *read_ptr;

// Track buffer state
size_t samples_available = 0;  // How many unread samples

// Initialize the buffer
void buffer_init(void) {
    // Clear the buffer
    memset(audio_buffer, 0, sizeof(audio_buffer));
    
    // Both pointers start at the beginning
    write_ptr = audio_buffer;
    read_ptr = audio_buffer;
    samples_available = 0;
    
    printf("[INIT] Buffer initialized\\n");
    printf("       Buffer size: %d samples (%.2f ms at %d Hz)\\n",
           BUFFER_SIZE, 
           (float)BUFFER_SIZE / SAMPLE_RATE * 1000,
           SAMPLE_RATE);
}

// Wrap pointer to start if it goes past the end
static inline int16_t* wrap_pointer(int16_t *ptr) {
    // Using pointer arithmetic!
    // If ptr >= buffer_end, wrap to start
    if (ptr >= audio_buffer + BUFFER_SIZE) {
        return audio_buffer;
    }
    return ptr;
}

// Write a single sample (called by microphone ISR in real hardware)
bool buffer_write(int16_t sample) {
    // Check if buffer is full
    if (samples_available >= BUFFER_SIZE) {
        return false;  // Buffer overflow!
    }
    
    // Write sample at write pointer location
    *write_ptr = sample;
    
    // Advance and wrap write pointer
    write_ptr++;
    write_ptr = wrap_pointer(write_ptr);
    
    samples_available++;
    return true;
}

// Write multiple samples (simulating a DMA transfer from microphone)
size_t buffer_write_block(const int16_t *data, size_t count) {
    size_t written = 0;
    
    for (size_t i = 0; i < count; i++) {
        if (!buffer_write(data[i])) {
            break;  // Buffer full
        }
        written++;
    }
    
    return written;
}

// Read a single sample (AI processing consumes data)
bool buffer_read(int16_t *sample) {
    if (samples_available == 0) {
        return false;  // Buffer empty!
    }
    
    // Read sample from read pointer location
    *sample = *read_ptr;
    
    // Advance and wrap read pointer
    read_ptr++;
    read_ptr = wrap_pointer(read_ptr);
    
    samples_available--;
    return true;
}

// Read a block of samples (for AI frame processing)
// AI typically processes 256 or 512 samples at a time
size_t buffer_read_block(int16_t *output, size_t count) {
    size_t read_count = 0;
    
    for (size_t i = 0; i < count; i++) {
        if (!buffer_read(&output[i])) {
            break;  // Buffer empty
        }
        read_count++;
    }
    
    return read_count;
}

// Peek at data without consuming it
bool buffer_peek(size_t offset, int16_t *sample) {
    if (offset >= samples_available) {
        return false;
    }
    
    int16_t *peek_ptr = read_ptr + offset;
    
    // Handle wrap-around for peek
    if (peek_ptr >= audio_buffer + BUFFER_SIZE) {
        peek_ptr -= BUFFER_SIZE;
    }
    
    *sample = *peek_ptr;
    return true;
}

// Get buffer status
void buffer_status(void) {
    // Calculate pointer positions as indices
    size_t write_idx = write_ptr - audio_buffer;
    size_t read_idx = read_ptr - audio_buffer;
    
    printf("\\n╔══════════════════════════════════════╗\\n");
    printf("║        BUFFER STATUS                   ║\\n");
    printf("╠══════════════════════════════════════╣\\n");
    printf("║ Samples Available: %4zu / %4d        ║\\n", 
           samples_available, BUFFER_SIZE);
    printf("║ Buffer Usage:      %.1f%%              ║\\n",
           (float)samples_available / BUFFER_SIZE * 100);
    printf("║ Write Index:       %4zu               ║\\n", write_idx);
    printf("║ Read Index:        %4zu               ║\\n", read_idx);
    printf("╚══════════════════════════════════════╝\\n");
}

// Visualize the circular buffer (simplified view)
void buffer_visualize(void) {
    size_t write_idx = write_ptr - audio_buffer;
    size_t read_idx = read_ptr - audio_buffer;
    
    printf("\\nCircular Buffer Visualization (showing 32 slots):\\n");
    printf("R = Read pointer, W = Write pointer, * = Data\\n\\n");
    
    // Show first 32 positions
    printf("Index:  ");
    for (int i = 0; i < 32; i++) {
        printf("%2d ", i);
    }
    printf("\\nStatus: ");
    
    for (int i = 0; i < 32; i++) {
        if (i == read_idx && i == write_idx) {
            printf("RW ");
        } else if (i == read_idx) {
            printf(" R ");
        } else if (i == write_idx) {
            printf(" W ");
        } else if (audio_buffer[i] != 0) {
            printf(" * ");
        } else {
            printf(" . ");
        }
    }
    printf("\\n");
}

// ============================================
// Simulate AI Processing
// ============================================

// Simulated AI: Calculate RMS (Root Mean Square) for volume detection
float calculate_rms(int16_t *samples, size_t count) {
    int64_t sum_squares = 0;
    
    for (size_t i = 0; i < count; i++) {
        sum_squares += (int64_t)samples[i] * samples[i];
    }
    
    return (float)sqrt((double)sum_squares / count);
}

// ============================================
// Main Demonstration
// ============================================

#include <math.h>
#include <stdlib.h>

int main() {
    printf("╔══════════════════════════════════════════════╗\\n");
    printf("║   WEEK 2 PROJECT: AUDIO BUFFER MANAGER       ║\\n");
    printf("║   Circular Buffer for Edge AI Audio          ║\\n");
    printf("╚══════════════════════════════════════════════╝\\n\\n");
    
    buffer_init();
    buffer_visualize();
    
    // SIMULATION: Microphone produces 256 samples
    printf("\\n[MIC] Simulating microphone recording 256 samples...\\n");
    
    int16_t mic_data[256];
    for (int i = 0; i < 256; i++) {
        // Generate fake audio: sine wave with some noise
        mic_data[i] = (int16_t)(sin(i * 0.1) * 10000 + (rand() % 500 - 250));
    }
    
    size_t written = buffer_write_block(mic_data, 256);
    printf("[MIC] Wrote %zu samples to buffer\\n", written);
    
    buffer_status();
    buffer_visualize();
    
    // SIMULATION: AI processes 128 samples (one frame)
    printf("\\n[AI] Processing first frame (128 samples)...\\n");
    
    int16_t ai_frame[128];
    size_t read_samples = buffer_read_block(ai_frame, 128);
    printf("[AI] Read %zu samples for processing\\n", read_samples);
    
    float rms = calculate_rms(ai_frame, read_samples);
    printf("[AI] Frame RMS (volume): %.2f\\n", rms);
    
    buffer_status();
    
    // More mic data arrives
    printf("\\n[MIC] Recording 512 more samples...\\n");
    
    int16_t more_mic_data[512];
    for (int i = 0; i < 512; i++) {
        more_mic_data[i] = (int16_t)(cos(i * 0.2) * 8000 + (rand() % 300 - 150));
    }
    
    written = buffer_write_block(more_mic_data, 512);
    printf("[MIC] Wrote %zu samples\\n", written);
    
    buffer_status();
    
    // AI catches up by processing multiple frames
    printf("\\n[AI] Processing remaining data in 128-sample frames...\\n");
    int frame_count = 0;
    
    while (samples_available >= 128) {
        read_samples = buffer_read_block(ai_frame, 128);
        rms = calculate_rms(ai_frame, read_samples);
        printf("[AI] Frame %d: RMS = %.2f\\n", ++frame_count, rms);
    }
    
    buffer_status();
    
    // Demonstrate pointer wrap-around
    printf("\\n=== DEMONSTRATING WRAP-AROUND ===\\n");
    printf("Writing/reading until pointers wrap...\\n\\n");
    
    // Fill buffer close to capacity
    for (int round = 0; round < 10; round++) {
        // Write 100 samples
        for (int i = 0; i < 100; i++) {
            buffer_write((int16_t)(round * 100 + i));
        }
        
        // Read 80 samples
        int16_t dummy;
        for (int i = 0; i < 80; i++) {
            buffer_read(&dummy);
        }
        
        size_t w_idx = write_ptr - audio_buffer;
        size_t r_idx = read_ptr - audio_buffer;
        printf("Round %2d: Write@%4zu, Read@%4zu, Available: %zu\\n",
               round + 1, w_idx, r_idx, samples_available);
    }
    
    printf("\\n=== POINTER WRAP-AROUND COMPLETE ===\\n");
    printf("Notice how pointers cycle back through the buffer!\\n");
    
    buffer_status();
    
    printf("\\n=== KEY LESSONS ===\\n");
    printf("1. Circular buffers use fixed memory (no malloc!)\\n");
    printf("2. Pointer arithmetic handles wrap-around efficiently\\n");
    printf("3. Producer (mic) and consumer (AI) work independently\\n");
    printf("4. This pattern is used in ALL real-time audio/video AI!\\n\\n");
    
    return 0;
}`,language:"c",title:"audio_buffer_manager.c"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Review & Debug"}),t.jsx("p",{children:"Sunday — Master the Errors You'll See Forever"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📝 Week 2 Review Checklist"}),t.jsxs("ul",{className:"review-list",children:[t.jsxs("li",{children:["☐ I understand the difference between ",t.jsx("code",{children:"&"})," and ",t.jsx("code",{children:"*"})]}),t.jsx("li",{children:"☐ I can declare and use pointers to different types"}),t.jsxs("li",{children:["☐ I understand pointer arithmetic and why ",t.jsx("code",{children:"p + 1"})," adds ",t.jsx("code",{children:"sizeof(type)"})," bytes"]}),t.jsx("li",{children:"☐ I know that arrays decay to pointers when passed to functions"}),t.jsxs("li",{children:["☐ I can use ",t.jsx("code",{children:"void*"})," for generic data handling"]}),t.jsx("li",{children:"☐ I can declare and use function pointers for callbacks"}),t.jsx("li",{children:"☐ I completed the circular buffer project"})]}),t.jsx("h4",{children:"🐛 Common Pointer Bugs to Recognize"}),t.jsxs("div",{className:"bug-grid",children:[t.jsxs("div",{className:"bug-card",children:[t.jsx("h5",{children:"Segmentation Fault"}),t.jsx("p",{children:"Dereferencing NULL or invalid pointer"}),t.jsx("code",{children:"int *p = NULL; *p = 5; // CRASH!"})]}),t.jsxs("div",{className:"bug-card",children:[t.jsx("h5",{children:"Dangling Pointer"}),t.jsx("p",{children:"Using pointer after memory is freed"}),t.jsx("code",{children:"free(p); *p = 5; // UNDEFINED!"})]}),t.jsxs("div",{className:"bug-card",children:[t.jsx("h5",{children:"Buffer Overflow"}),t.jsx("p",{children:"Writing past array bounds"}),t.jsx("code",{children:"int arr[5]; arr[10] = 1; // DANGER!"})]}),t.jsxs("div",{className:"bug-card",children:[t.jsx("h5",{children:"Uninitialized Pointer"}),t.jsx("p",{children:"Using pointer before assignment"}),t.jsx("code",{children:"int *p; *p = 5; // RANDOM ADDRESS!"})]})]}),t.jsxs("div",{className:"callout callout-success",children:[t.jsx("div",{className:"callout-title",children:"🎉 Congratulations!"}),t.jsx("p",{children:"You've completed the hardest week! Pointers are notoriously difficult, but you now understand why they're essential. In embedded AI, you'll use pointers constantly to efficiently pass buffers, model weights, and inference results. Take a well-deserved rest!"})]})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Week 2 Summary"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"6"}),t.jsx("span",{children:"Lessons"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"1"}),t.jsx("span",{children:"Project"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"12+"}),t.jsx("span",{children:"Resources"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"∞"}),t.jsx("span",{children:"Bugs Fixed"})]})]}),t.jsx("h4",{style:{marginTop:"var(--space-xl)"},children:"📚 Recommended Deep Dives"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"book",title:"Expert C Programming: Deep C Secrets",author:"Peter van der Linden",description:"The classic book on understanding C at a deep level. Chapter on pointers is legendary.",url:"https://www.amazon.com/Expert-Programming-Deep-Secrets-ebook/dp/B00E0LASCU"}),t.jsx(ne,{type:"book",title:"Pointers on C",author:"Kenneth Reek",description:"Entire book dedicated to mastering pointers. If you want to go deep, this is it.",url:"https://www.amazon.com/Pointers-C-Kenneth-Reek/dp/0673999866"})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)",display:"flex",gap:"var(--space-md)",justifyContent:"center"},children:[t.jsx($,{to:"/phase1/week1",className:"btn btn-secondary",children:"← Week 1: Bitwise"}),t.jsx($,{to:"/phase1/week3",className:"btn btn-secondary",children:"Week 3: Structs →"})]})]})]}),wf=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge",children:"Phase 1 • Week 3"}),t.jsx("h1",{children:"Structs, Unions & Volatile"}),t.jsx("p",{className:"week-subtitle",children:"Hardware Register Mapping — The Bridge Between C and Silicon"}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"🎯 6 Lessons"}),t.jsx("span",{className:"meta-item",children:"🚀 1 Project"})]}),t.jsx($,{to:"/phase1/week2",className:"back-link",children:"← Back to Week 2"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"🧠 Why This Matters for Edge AI"}),t.jsxs("p",{children:["Hardware registers on microcontrollers are accessed through ",t.jsx("strong",{children:"memory-mapped structs"}),". The ",t.jsx("code",{children:"volatile"})," keyword prevents the compiler from breaking your hardware code. Without these concepts, your AI model can't read sensors or control outputs!"]}),t.jsxs("div",{className:"highlight-box",children:[t.jsx("span",{className:"highlight-icon",children:"💡"}),t.jsx("span",{children:"Every GPIO pin, ADC channel, I2C bus, and SPI port is controlled through structs and volatile pointers. This week bridges the gap between software and hardware."})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Structs & Memory Padding"}),t.jsx("p",{children:"Monday — Grouping Data and Understanding Memory Layout"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"What Are Structs?"}),t.jsxs("p",{children:["A ",t.jsx("code",{children:"struct"})," groups related variables together into a single unit. Unlike Python classes, C structs are purely data — no methods attached."]}),t.jsx("h4",{children:"Memory Padding: The Hidden Cost"}),t.jsxs("p",{children:["CPUs access memory most efficiently at ",t.jsx("strong",{children:"aligned addresses"}),". A 4-byte",t.jsx("code",{children:"int"}),' prefers addresses divisible by 4. The compiler automatically adds "padding bytes" between struct members to ensure alignment.']}),t.jsxs("div",{className:"callout callout-warning",children:[t.jsx("div",{className:"callout-title",children:"⚠️ Critical for Embedded"}),t.jsx("p",{children:"In memory-constrained systems, bad struct layout wastes precious RAM! Always order members from largest to smallest to minimize padding."})]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

// A struct groups related data together
// Think of it like a Python class, but ONLY data (no methods)
struct NeuralNode {
    float weight;    // 4 bytes
    float bias;      // 4 bytes
    uint8_t active;  // 1 byte
};

// Memory Padding Example - WHY does this matter?
struct BadLayout {
    char a;      // 1 byte
    int b;       // 4 bytes
    char c;      // 1 byte
};  // Expected: 6 bytes, Actual: 12 bytes!

struct GoodLayout {
    int b;       // 4 bytes
    char a;      // 1 byte
    char c;      // 1 byte
};  // Actual: 8 bytes (saved 4 bytes!)

int main() {
    printf("=== Struct Basics ===\\n\\n");
    
    // Creating a struct variable
    struct NeuralNode node1;
    node1.weight = 0.75f;
    node1.bias = 0.1f;
    node1.active = 1;
    
    // Or initialize inline
    struct NeuralNode node2 = {0.5f, -0.2f, 1};
    
    printf("Node 1: weight=%.2f, bias=%.2f, active=%d\\n",
           node1.weight, node1.bias, node1.active);
    printf("Node 2: weight=%.2f, bias=%.2f, active=%d\\n\\n",
           node2.weight, node2.bias, node2.active);
    
    // Pointer to struct
    struct NeuralNode *ptr = &node1;
    printf("Access via pointer: ptr->weight = %.2f\\n\\n", ptr->weight);
    
    printf("=== Memory Padding Demo ===\\n\\n");
    printf("struct BadLayout:  sizeof = %zu bytes\\n", sizeof(struct BadLayout));
    printf("struct GoodLayout: sizeof = %zu bytes\\n", sizeof(struct GoodLayout));
    printf("Memory saved: %zu bytes (33%% reduction!)\\n\\n",
           sizeof(struct BadLayout) - sizeof(struct GoodLayout));
    
    printf("=== Why Padding Happens ===\\n");
    printf("CPUs read memory faster at aligned addresses.\\n");
    printf("4-byte int wants address divisible by 4.\\n");
    printf("Compiler adds 'padding' bytes to maintain alignment.\\n\\n");
    
    // Visualize padding
    printf("BadLayout memory:\\n");
    printf("| a (1B) | pad (3B) | b (4B) | c (1B) | pad (3B) |\\n");
    printf("Total: 12 bytes\\n\\n");
    
    printf("GoodLayout memory:\\n");
    printf("| b (4B) | a (1B) | c (1B) | pad (2B) |\\n");
    printf("Total: 8 bytes\\n");
    
    return 0;
}`,language:"c",title:"day1_structs.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"video",title:"Struct Packing in C",author:"Low Level Learning",description:"Visual explanation of memory padding and how to optimize struct layout.",url:"https://www.youtube.com/watch?v=aROgtACPjjg"}),t.jsx(ne,{type:"article",title:"Structure Padding in C",author:"GeeksforGeeks",description:"Detailed explanation with diagrams of how padding works.",url:"https://www.geeksforgeeks.org/structure-member-alignment-padding-and-data-packing/"})]})]}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Task"}),t.jsxs("ol",{children:[t.jsxs("li",{children:["Define a struct ",t.jsx("code",{children:"NeuralNode"})," with ",t.jsx("code",{children:"float weight"}),", ",t.jsx("code",{children:"float bias"}),", ",t.jsx("code",{children:"uint8_t active"})]}),t.jsxs("li",{children:["Print ",t.jsx("code",{children:"sizeof(struct NeuralNode)"})]}),t.jsx("li",{children:"Reorder the members and see if size changes"}),t.jsxs("li",{children:["Try adding ",t.jsx("code",{children:"#pragma pack(1)"})," to disable padding"]})]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Unions"}),t.jsx("p",{children:"Tuesday — Multiple Views of the Same Memory"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"What Are Unions?"}),t.jsxs("p",{children:["A ",t.jsx("code",{children:"union"})," stores different data types in the ",t.jsx("strong",{children:"same memory location"}),'. Only one member is "active" at a time, and the size equals the largest member.']}),t.jsx("h4",{children:"Common Use Cases"}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("strong",{children:"Type punning:"})," View a float's bit pattern as an integer"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Byte splitting:"})," Access a 32-bit value as 4 separate bytes"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Hardware registers:"})," Read full register or individual fields"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Network protocols:"})," Parse packet headers flexibly"]})]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

// A UNION stores different types in the SAME memory location
// Only ONE member is valid at a time!
// Size = size of largest member

union DataConverter {
    uint32_t full;      // 4 bytes
    uint16_t halves[2]; // 4 bytes (same memory!)
    uint8_t bytes[4];   // 4 bytes (same memory!)
};

// Common use: Type punning (reinterpreting bits)
union FloatBits {
    float f;
    uint32_t bits;
};

int main() {
    printf("=== Union Basics ===\\n\\n");
    
    union DataConverter data;
    data.full = 0xAABBCCDD;
    
    printf("full = 0x%08X\\n\\n", data.full);
    
    printf("Accessing as bytes (same memory!):\\n");
    for (int i = 0; i < 4; i++) {
        printf("  bytes[%d] = 0x%02X\\n", i, data.bytes[i]);
    }
    
    printf("\\nAccessing as halves:\\n");
    printf("  halves[0] = 0x%04X\\n", data.halves[0]);
    printf("  halves[1] = 0x%04X\\n\\n", data.halves[1]);
    
    // Note: Result depends on endianness!
    // Little-endian (x86, ARM): bytes[0] = 0xDD (least significant)
    // Big-endian: bytes[0] = 0xAA (most significant)
    
    printf("=== Float Bit Representation ===\\n\\n");
    
    union FloatBits fb;
    fb.f = 3.14159f;
    
    printf("float value: %f\\n", fb.f);
    printf("bit pattern: 0x%08X\\n", fb.bits);
    printf("(IEEE 754 representation)\\n\\n");
    
    printf("=== Union Size ===\\n");
    printf("sizeof(union DataConverter) = %zu bytes\\n", 
           sizeof(union DataConverter));
    printf("Size equals largest member (uint32_t = 4 bytes)\\n");
    
    return 0;
}`,language:"c",title:"day2_unions.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"article",title:"C Unions",author:"Tutorialspoint",description:"Clear explanation of unions with practical examples.",url:"https://www.tutorialspoint.com/cprogramming/c_unions.htm"}),t.jsx(ne,{type:"video",title:"Unions in C",author:"Jacob Sorber",description:"When and why to use unions in embedded systems.",url:"https://www.youtube.com/watch?v=b9_0bqrm2G8"})]})]}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Task"}),t.jsxs("ol",{children:[t.jsxs("li",{children:["Create a union with ",t.jsx("code",{children:"uint32_t full"})," and ",t.jsx("code",{children:"uint8_t bytes[4]"})]}),t.jsxs("li",{children:["Set ",t.jsx("code",{children:"full = 0xAABBCCDD"})]}),t.jsxs("li",{children:["Print ",t.jsx("code",{children:"bytes[0]"})," through ",t.jsx("code",{children:"bytes[3]"})]}),t.jsx("li",{children:"Observe endianness of your system!"})]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Typedef & Enums"}),t.jsx("p",{children:"Wednesday — Writing Self-Documenting Code"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Typedef: Creating Type Aliases"}),t.jsxs("p",{children:[t.jsx("code",{children:"typedef"})," creates an alias (new name) for an existing type. This makes code more readable and portable."]}),t.jsx("h4",{children:"Enums: Named Integer Constants"}),t.jsxs("p",{children:[t.jsx("code",{children:"enum"})," defines a set of named integer constants. Perfect for state machines, error codes, and configuration options."]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

// typedef creates an ALIAS for a type
typedef uint8_t byte;
typedef uint32_t u32;

// typedef with structs - very common pattern
typedef struct {
    float x;
    float y;
    float z;
} Vector3D;  // Now "Vector3D" is a type, no need for "struct"

// Enums give names to integer constants
typedef enum {
    IDLE = 0,
    PROCESSING = 1,
    COMPLETE = 2,
    ERROR = 3
} SystemState;

// Enums for hardware - common in embedded
typedef enum {
    GPIO_LOW = 0,
    GPIO_HIGH = 1
} GpioState;

typedef enum {
    LED_OFF = 0,
    LED_RED = 1,
    LED_GREEN = 2,
    LED_BLUE = 3,
    LED_WHITE = 7
} LedColor;

// State machine example
const char* stateNames[] = {"IDLE", "PROCESSING", "COMPLETE", "ERROR"};

void printState(SystemState state) {
    printf("Current state: %s (%d)\\n", stateNames[state], state);
}

int main() {
    printf("=== Typedef Benefits ===\\n\\n");
    
    byte data = 255;
    u32 bigNum = 0xDEADBEEF;
    printf("byte data = %u\\n", data);
    printf("u32 bigNum = 0x%X\\n\\n", bigNum);
    
    // Using typedef'd struct
    Vector3D position = {1.0f, 2.5f, -3.0f};
    printf("Position: (%.1f, %.1f, %.1f)\\n\\n", 
           position.x, position.y, position.z);
    
    printf("=== Enum State Machine ===\\n\\n");
    
    SystemState state = IDLE;
    printState(state);
    
    state = PROCESSING;
    printState(state);
    
    state = COMPLETE;
    printState(state);
    
    printf("\\n=== Enum in Switch ===\\n\\n");
    
    LedColor led = LED_GREEN;
    switch(led) {
        case LED_OFF:   printf("LED is OFF\\n"); break;
        case LED_RED:   printf("LED is RED\\n"); break;
        case LED_GREEN: printf("LED is GREEN\\n"); break;
        case LED_BLUE:  printf("LED is BLUE\\n"); break;
        default:        printf("LED color: %d\\n", led);
    }
    
    printf("\\n=== Why Enums Matter ===\\n");
    printf("1. Self-documenting code\\n");
    printf("2. Compiler warns on missing switch cases\\n");
    printf("3. Type safety (to some extent)\\n");
    printf("4. Easy to add new values\\n");
    
    return 0;
}`,language:"c",title:"day3_typedef_enum.c"}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Task"}),t.jsx("p",{children:"Refactor your Week 1 Home Automation code to use enums for appliances instead of magic numbers!"})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"The volatile Keyword"}),t.jsx("p",{children:"Thursday — The Most Important Keyword for Hardware"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Why volatile Is Critical"}),t.jsxs("p",{children:["Without ",t.jsx("code",{children:"volatile"}),', the compiler assumes variables only change when your code changes them. It will "optimize" by reading a variable once and reusing that value. But hardware registers can change at ANY moment—breaking your code!']}),t.jsxs("div",{className:"callout callout-warning",children:[t.jsx("div",{className:"callout-title",children:"⚠️ CRITICAL"}),t.jsx("p",{children:"If you skip this concept, your hardware code WILL fail in mysterious ways. The code works in debug mode but breaks in release mode (with optimizations)."})]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

// VOLATILE tells compiler: "This variable can change unexpectedly!"
// The compiler must ALWAYS read from memory, never optimize away

// Simulated hardware register (in real code, this would be a memory address)
volatile uint32_t HARDWARE_STATUS = 0;
volatile uint32_t ADC_VALUE = 0;

// Without volatile, compiler might optimize this to infinite loop
// or remove it entirely!
void waitForHardware(void) {
    // In real embedded code, HARDWARE_STATUS would be mapped
    // to an actual hardware register address like:
    // volatile uint32_t *STATUS = (volatile uint32_t*)0x40020000;
    
    printf("Waiting for hardware ready signal...\\n");
    
    // Simulating: In real code, hardware would set this
    // For demo, we'll just show the concept
    int count = 0;
    while (HARDWARE_STATUS == 0) {
        count++;
        if (count > 1000000) {
            HARDWARE_STATUS = 1;  // Simulate hardware setting flag
        }
    }
    printf("Hardware ready! (checked %d times)\\n", count);
}

int main() {
    printf("=== The volatile Keyword ===\\n\\n");
    
    printf("WHY volatile is CRITICAL:\\n");
    printf("---------------------------------\\n");
    printf("1. Hardware can change values at ANY time\\n");
    printf("2. Interrupt handlers can modify variables\\n");
    printf("3. Compiler optimization would break your code!\\n\\n");
    
    printf("=== What Happens Without volatile ===\\n\\n");
    
    printf("Code you write:\\n");
    printf("  while (flag == 0) { }\\n\\n");
    
    printf("What compiler MIGHT generate (optimized):\\n");
    printf("  if (flag == 0) { infinite_loop(); }\\n");
    printf("  // Or even: delete the loop entirely!\\n\\n");
    
    printf("WHY? Compiler sees flag never changes in loop,\\n");
    printf("so it 'optimizes' by reading flag only once.\\n\\n");
    
    printf("=== With volatile ===\\n\\n");
    printf("volatile int flag;\\n");
    printf("while (flag == 0) { }\\n\\n");
    printf("Compiler MUST read 'flag' from memory EVERY iteration.\\n");
    printf("Hardware/interrupts can change it, and we'll see it!\\n\\n");
    
    // Demo the wait function
    waitForHardware();
    
    printf("\\n=== Common Uses of volatile ===\\n");
    printf("1. Memory-mapped hardware registers\\n");
    printf("2. Variables modified by interrupts\\n");
    printf("3. Variables shared between threads\\n");
    printf("4. DMA buffers\\n\\n");
    
    printf("=== volatile Pointer Examples ===\\n\\n");
    printf("volatile uint32_t *GPIO = (volatile uint32_t*)0x40020000;\\n");
    printf("// Read: value = *GPIO;\\n");
    printf("// Write: *GPIO = value;\\n");
    printf("// Compiler reads/writes memory EVERY time!\\n");
    
    return 0;
}`,language:"c",title:"day4_volatile.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"article",title:"How to use C's volatile keyword",author:"Barr Group",description:"The definitive guide to volatile in embedded systems. MUST READ!",url:"https://barrgroup.com/embedded-systems/how-to/c-volatile-keyword"}),t.jsx(ne,{type:"video",title:"volatile keyword in C",author:"Jacob Sorber",description:"Clear explanation with hardware examples.",url:"https://www.youtube.com/watch?v=G-ADd10HQEE"})]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"5"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"const vs #define"}),t.jsx("p",{children:"Friday — Flash Memory and Compile-Time Constants"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"The Difference"}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:"#define"})," — Preprocessor text replacement (no type checking)"]}),t.jsxs("li",{children:[t.jsx("code",{children:"const"})," — Real typed variable (can go in Flash memory)"]})]})]}),t.jsx(W,{code:`#include <stdio.h>
#include <stdint.h>

// #define is PREPROCESSOR text replacement
// Happens BEFORE compilation - just string substitution
#define MAX_BUFFER 1024
#define PI_MACRO 3.14159f
#define SQUARE(x) ((x) * (x))

// const is a REAL variable (takes memory)
// Often placed in Flash (read-only) on embedded systems
const float PI_CONST = 3.14159f;
const uint32_t MAX_SIZE = 1024;

// const with pointers - tricky but important!
// Read right-to-left
const int *ptr1;        // Pointer to const int (value is const)
int *const ptr2 = NULL; // Const pointer to int (pointer is const)
const int *const ptr3 = NULL; // Both const

int main() {
    printf("=== #define vs const ===\\n\\n");
    
    printf("Using #define:\\n");
    printf("  MAX_BUFFER = %d\\n", MAX_BUFFER);
    printf("  PI_MACRO = %f\\n", PI_MACRO);
    printf("  SQUARE(5) = %d\\n\\n", SQUARE(5));
    
    // DANGER with macros!
    int x = 3;
    printf("DANGER: SQUARE(x++) = %d\\n", SQUARE(x++));
    printf("x is now %d (incremented TWICE!)\\n\\n", x);
    // SQUARE(x++) becomes ((x++) * (x++))
    
    printf("Using const:\\n");
    printf("  PI_CONST = %f\\n", PI_CONST);
    printf("  MAX_SIZE = %u\\n\\n", MAX_SIZE);
    
    printf("=== Key Differences ===\\n\\n");
    
    printf("| Feature        | #define        | const          |\\n");
    printf("|----------------|----------------|----------------|\\n");
    printf("| Type checking  | None           | Yes            |\\n");
    printf("| Scope          | Global         | Respects scope |\\n");
    printf("| Debuggable     | No (replaced)  | Yes            |\\n");
    printf("| Memory         | None           | Uses memory    |\\n");
    printf("| Address        | No address     | Has address    |\\n\\n");
    
    printf("=== Embedded Memory Consideration ===\\n\\n");
    printf("On microcontrollers:\\n");
    printf("- const data often goes to FLASH (read-only, plenty)\\n");
    printf("- Regular variables go to RAM (limited!)\\n\\n");
    
    printf("Example: ESP32 has 4MB Flash but only 520KB RAM\\n");
    printf("Large lookup tables should use 'const'!\\n\\n");
    
    printf("=== Best Practices ===\\n");
    printf("1. Use const for typed constants\\n");
    printf("2. Use #define for conditional compilation\\n");
    printf("3. Use enum for related integer constants\\n");
    printf("4. AVOID function-like macros (use inline)\\n");
    
    return 0;
}`,language:"c",title:"day5_const_define.c"}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Task"}),t.jsxs("ol",{children:[t.jsxs("li",{children:["Convert ",t.jsx("code",{children:"#define PI 3.14"})," to ",t.jsx("code",{children:"const float PI = 3.14f"})]}),t.jsxs("li",{children:["Understand why ",t.jsx("code",{children:"const"})," enables type checking"]}),t.jsxs("li",{children:["Research where ",t.jsx("code",{children:"const"})," data is stored on your target MCU"]})]})]})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Weekly Project: Fake Sensor Driver"}),t.jsx("p",{children:"Saturday — Bit Fields for Hardware Register Parsing"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🌡️ The Challenge"}),t.jsxs("p",{children:["Build a sensor driver that parses raw 16-bit hardware data using ",t.jsx("strong",{children:"bit fields"}),". No manual bit shifting needed!"]}),t.jsxs("div",{className:"project-specs",children:[t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Bit Layout (16 bits)"}),t.jsxs("ul",{children:[t.jsx("li",{children:"Bits 0-1: Status (2 bits)"}),t.jsx("li",{children:"Bits 2-13: Temperature (12 bits)"}),t.jsx("li",{children:"Bit 14: Alert flag"}),t.jsx("li",{children:"Bit 15: Valid data flag"})]})]}),t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Required Functions"}),t.jsxs("ul",{children:[t.jsx("li",{children:"Parse raw hex to struct"}),t.jsx("li",{children:"Get temperature in °C"}),t.jsx("li",{children:"Print formatted reading"}),t.jsx("li",{children:"Show bit layout"})]})]})]})]}),t.jsx(W,{code:`/*
 * Week 3 Project: Fake Sensor Driver with Bit Fields
 * ===================================================
 * 
 * Bit fields let you access SPECIFIC BITS within a struct!
 * This is EXACTLY how hardware register drivers work.
 * 
 * Our "sensor" returns raw 16-bit data:
 * - Bits 0-1:   Status (0=OK, 1=Warming, 2=Error, 3=Offline)
 * - Bits 2-13:  Temperature (12 bits = 0-4095, represents 0-409.5°C)
 * - Bit 14:     Alert flag
 * - Bit 15:     Valid data flag
 */

#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>

// Bit field struct - compiler handles bit extraction!
typedef struct {
    uint16_t status    : 2;   // Bits 0-1 (2 bits)
    uint16_t temp_raw  : 12;  // Bits 2-13 (12 bits)
    uint16_t alert     : 1;   // Bit 14
    uint16_t valid     : 1;   // Bit 15
} SensorData;

// Union to access same memory as raw or parsed
typedef union {
    uint16_t raw;
    SensorData parsed;
} SensorReading;

// Status names
const char* statusNames[] = {"OK", "WARMING", "ERROR", "OFFLINE"};

// Simulated "hardware register"
volatile uint16_t SENSOR_REG = 0;

// Parse temperature (raw is 0-4095, represents 0.0-409.5°C)
float getTemperature(SensorData *data) {
    return data->temp_raw * 0.1f;  // Each unit = 0.1°C
}

// Print sensor data
void printSensorData(SensorReading *reading) {
    printf("\\n╔════════════════════════════════════╗\\n");
    printf("║       SENSOR READING                ║\\n");
    printf("╠════════════════════════════════════╣\\n");
    printf("║ Raw Value:     0x%04X              ║\\n", reading->raw);
    printf("║ Valid:         %s                  ║\\n", 
           reading->parsed.valid ? "YES" : "NO");
    printf("║ Status:        %-10s           ║\\n", 
           statusNames[reading->parsed.status]);
    printf("║ Temperature:   %.1f°C              ║\\n", 
           getTemperature(&reading->parsed));
    printf("║ Alert:         %s                  ║\\n",
           reading->parsed.alert ? "YES!" : "No");
    printf("╚════════════════════════════════════╝\\n");
}

// Show bit layout
void showBitLayout(uint16_t raw) {
    printf("\\nBit Layout of 0x%04X:\\n", raw);
    printf("┌─────┬─────┬──────────────────────────┬───────┐\\n");
    printf("│ V   │ A   │ Temperature (12 bits)    │ Status│\\n");
    printf("│ Bit │ Bit │                          │ 2 bits│\\n");
    printf("│ 15  │ 14  │ 13 12 11 10  9  8  7  6  5  4  3  2 │ 1  0  │\\n");
    printf("├─────┼─────┼──────────────────────────┼───────┤\\n");
    printf("│  %d  │  %d  │ ", (raw >> 15) & 1, (raw >> 14) & 1);
    
    for (int i = 13; i >= 2; i--) {
        printf("%d  ", (raw >> i) & 1);
    }
    printf("│  %d  %d  │\\n", (raw >> 1) & 1, raw & 1);
    printf("└─────┴─────┴──────────────────────────┴───────┘\\n");
}

int main() {
    printf("╔══════════════════════════════════════════════╗\\n");
    printf("║   WEEK 3 PROJECT: FAKE SENSOR DRIVER         ║\\n");
    printf("║   Using Bit Fields for Hardware Parsing      ║\\n");
    printf("╚══════════════════════════════════════════════╝\\n");
    
    SensorReading sensor;
    
    // Test 1: Normal reading (25.5°C, Valid, OK)
    // temp_raw = 255 (25.5°C * 10)
    // status = 0 (OK), valid = 1, alert = 0
    sensor.raw = 0x83FC;  // 1000 0011 1111 1100
    showBitLayout(sensor.raw);
    printSensorData(&sensor);
    
    // Test 2: High temperature with alert
    // temp_raw = 1000 (100.0°C)
    sensor.parsed.status = 0;   // OK
    sensor.parsed.temp_raw = 1000;
    sensor.parsed.alert = 1;    // Alert!
    sensor.parsed.valid = 1;
    
    showBitLayout(sensor.raw);
    printSensorData(&sensor);
    
    // Test 3: Sensor error
    sensor.parsed.status = 2;   // ERROR
    sensor.parsed.temp_raw = 0;
    sensor.parsed.alert = 0;
    sensor.parsed.valid = 0;    // Invalid
    
    printSensorData(&sensor);
    
    // Compare bit fields vs manual bit manipulation
    printf("\\n=== Bit Fields vs Manual ===\\n\\n");
    
    uint16_t raw = 0xC7D1;  // Example raw reading
    sensor.raw = raw;
    
    printf("Using Bit Fields:\\n");
    printf("  status = %d\\n", sensor.parsed.status);
    printf("  temp   = %d\\n", sensor.parsed.temp_raw);
    printf("  alert  = %d\\n", sensor.parsed.alert);
    printf("  valid  = %d\\n\\n", sensor.parsed.valid);
    
    printf("Using Manual Bit Ops (equivalent):\\n");
    printf("  status = %d\\n", raw & 0x03);
    printf("  temp   = %d\\n", (raw >> 2) & 0x0FFF);
    printf("  alert  = %d\\n", (raw >> 14) & 0x01);
    printf("  valid  = %d\\n\\n", (raw >> 15) & 0x01);
    
    printf("=== Advantages of Bit Fields ===\\n");
    printf("1. Self-documenting code\\n");
    printf("2. No manual shift/mask calculations\\n");
    printf("3. Compiler optimizes to efficient code\\n");
    printf("4. Matches hardware documentation\\n\\n");
    
    printf("=== Caution ===\\n");
    printf("- Bit order may vary by compiler/architecture\\n");
    printf("- Use #pragma pack for guaranteed layout\\n");
    printf("- Test on target hardware!\\n");
    
    return 0;
}`,language:"c",title:"sensor_driver.c"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Review & Rest"}),t.jsx("p",{children:"Sunday — Consolidate Your Knowledge"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📝 Week 3 Review Checklist"}),t.jsxs("ul",{className:"review-list",children:[t.jsx("li",{children:"☐ I understand struct memory padding and how to optimize layouts"}),t.jsx("li",{children:"☐ I can use unions to view the same memory as different types"}),t.jsx("li",{children:"☐ I use typedef and enums to write readable code"}),t.jsx("li",{children:"☐ I understand why volatile is critical for hardware code"}),t.jsx("li",{children:"☐ I know when to use const vs #define"}),t.jsx("li",{children:"☐ I can use bit fields to parse hardware registers"})]}),t.jsxs("div",{className:"callout callout-success",children:[t.jsx("div",{className:"callout-title",children:"🎉 Great Progress!"}),t.jsx("p",{children:"You now understand how C interfaces with hardware! Next week brings the final project combining everything you've learned."})]})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Week 3 Summary"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"6"}),t.jsx("span",{children:"Lessons"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"1"}),t.jsx("span",{children:"Project"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"10+"}),t.jsx("span",{children:"Resources"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"5"}),t.jsx("span",{children:"Key Concepts"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase1/week2",className:"btn btn-secondary",children:"← Week 2: Pointers"}),t.jsx($,{to:"/phase1/week4",className:"btn btn-secondary",children:"Week 4: Final Project →"})]})]})]}),Tf=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge",children:"Phase 1 • Week 4"}),t.jsx("h1",{children:"Integration & Simulation"}),t.jsx("p",{className:"week-subtitle",children:"State Machines and Wokwi — Bringing Code to Life"}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"🎯 Simulation"}),t.jsx("span",{className:"meta-item",children:"🏆 Final Project"})]}),t.jsx($,{to:"/phase1/week3",className:"back-link",children:"← Back to Week 3"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:'🧠 The "Integration" Week'}),t.jsxs("p",{children:["Embedded systems don't just run simple scripts from top to bottom. They are ",t.jsx("strong",{children:"event-driven"}),'. They run in infinite loops, responding to button presses, sensor data, and timers. This week, we stop writing "C scripts" and start building "Embedded Applications" using',t.jsx("strong",{children:"State Machines"})," and simulated hardware on Wokwi."]}),t.jsxs("div",{className:"highlight-box",children:[t.jsx("span",{className:"highlight-icon",children:"⚡"}),t.jsxs("span",{children:[t.jsx("strong",{children:"Wokwi"})," is a free online simulator for ESP32/Arduino. You will run your Final Project code there without needing physical hardware!"]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Intro to Wokwi"}),t.jsx("p",{children:"Monday — Your Virtual Hardware Lab"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"What is Wokwi?"}),t.jsxs("p",{children:[t.jsx("a",{href:"https://wokwi.com",target:"_blank",rel:"noreferrer",children:"Wokwi.com"})," is an incredible tool that simulates microcontrollers like ESP32, STM32, and Arduino right in your browser. It simulates:"]}),t.jsxs("ul",{children:[t.jsx("li",{children:"The Processor (Dual Core ESP32)"}),t.jsx("li",{children:"WiFi & Bluetooth"}),t.jsx("li",{children:"Peripherals (LEDs, OLED screens, Motors, Sensors)"}),t.jsx("li",{children:"Circuit wiring"})]}),t.jsxs("div",{className:"callout callout-info",children:[t.jsx("div",{className:"callout-title",children:"📝 Task"}),t.jsxs("p",{children:["1. Go to ",t.jsx("a",{href:"https://wokwi.com/projects/new/esp32",target:"_blank",rel:"noreferrer",children:"Wokwi ESP32 Starter"}),".",t.jsx("br",{}),"2. You will see a ",t.jsx("code",{children:"setup()"})," and ",t.jsx("code",{children:"loop()"})," function.",t.jsx("br",{}),'3. Click the Green "Play" button to run the default Blink simulation.',t.jsx("br",{}),"4. Look at the ",t.jsx("code",{children:"diagram.json"})," tab — this defines the hardware wiring!"]})]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Finite State Machines (FSM)"}),t.jsx("p",{children:"Tuesday — The Logic of Embedded Systems"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Stop Writing Spaghetti Code!"}),t.jsxs("p",{children:["Beginners often use endless ",t.jsx("code",{children:"if-else"})," chains and ",t.jsx("code",{children:"delay()"})," calls. This freezes the system. The professional way is to use a ",t.jsx("strong",{children:"Finite State Machine"}),"."]}),t.jsx("p",{children:"An FSM has:"}),t.jsxs("ol",{children:[t.jsxs("li",{children:[t.jsx("strong",{children:"States"})," (e.g., IDLE, RUNNING, ERROR)"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Events"})," (e.g., BUTTON_PRESSED, TIMER_EXPIRED)"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Transitions"})," (Logic to switch states)"]})]})]}),t.jsx(W,{code:`#include <stdio.h>

// 1. Define device states using an enum
typedef enum {
    STATE_LOCKED,
    STATE_UNLOCKED
} TurnstileState;

// 2. Define events that trigger state changes
typedef enum {
    EVENT_PUSH,
    EVENT_COIN
} InputEvent;

// The current state variable
TurnstileState currentState = STATE_LOCKED;

// Function to handle state transitions
void handleEvent(InputEvent event) {
    switch (currentState) {
        case STATE_LOCKED:
            if (event == EVENT_COIN) {
                printf("  [Coin] -> Unlocking...\\n");
                currentState = STATE_UNLOCKED;
            } else if (event == EVENT_PUSH) {
                printf("  [Push] -> It's locked! (Alarm)\\n");
            }
            break;

        case STATE_UNLOCKED:
            if (event == EVENT_PUSH) {
                printf("  [Push] -> Person passes -> Locking...\\n");
                currentState = STATE_LOCKED;
            } else if (event == EVENT_COIN) {
                printf("  [Coin] -> Already unlocked! (Refund)\\n");
            }
            break;
    }
}

const char* getStateName(TurnstileState state) {
    return state == STATE_LOCKED ? "LOCKED" : "UNLOCKED";
}

int main() {
    printf("=== Finite State Machine (Turnstile) ===\\n");
    printf("Initial State: %s\\n\\n", getStateName(currentState));

    // Simulate a sequence of events
    InputEvent events[] = {EVENT_PUSH, EVENT_COIN, EVENT_COIN, EVENT_PUSH, EVENT_PUSH};
    const char* eventNames[] = {"PUSH", "COIN", "COIN", "PUSH", "PUSH"};

    for (int i = 0; i < 5; i++) {
        printf("Event: %s\\n", eventNames[i]);
        handleEvent(events[i]);
        printf("Current State: %s\\n\\n", getStateName(currentState));
    }

    return 0;
}`,language:"c",title:"day2_fsm_example.c"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Today's Resources"}),t.jsx("div",{className:"resources-grid",children:t.jsx(ne,{type:"video",title:"State Machines in C",author:"CodeVault",description:"Excellent visual explanation of implementing FSMs with structs and function pointers.",url:"https://www.youtube.com/watch?v=TyD-V88b6ns"})})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Interrupts"}),t.jsx("p",{children:'Wednesday — "Hardware, Pay Attention!"'})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Polling vs Interrupts"}),t.jsxs("p",{children:[t.jsx("strong",{children:"Polling:"}),' Checking "Are we there yet?" in a loop. Wastes CPU.',t.jsx("br",{}),t.jsx("strong",{children:"Interrupts:"}),' Hardware taps the CPU on the shoulder. "Hey! Button pressed!"']}),t.jsxs("div",{className:"callout callout-warning",children:[t.jsx("div",{className:"callout-title",children:"⚠️ ISR Rules"}),t.jsxs("p",{children:["An Interrupt Service Routine (ISR) must be ",t.jsx("strong",{children:"FAST"}),".",t.jsx("br",{}),"- NEVER use ",t.jsx("code",{children:"delay()"})," inside an ISR.",t.jsx("br",{}),"- NEVER use ",t.jsx("code",{children:"printf()"})," or ",t.jsx("code",{children:"Serial.print()"})," (usually).",t.jsx("br",{}),"- Use ",t.jsx("code",{children:"volatile"})," for shared variables."]})]})]}),t.jsx(W,{code:`/*
 * Wokwi Example: ESP32 Button Interrupt
 * 
 * Hardware Setup:
 * - Button connected to GPIO 18 (one side to Pin 18, other to GND)
 *   (Use INPUT_PULLUP in software)
 * - LED connected to GPIO 2 (Built-in LED)
 * 
 * Concept:
 * The loop() does its own thing. When button is pressed,
 * the processor PAUSES loop(), runs the ISR, then resumes.
 */

#include <Arduino.h>

const int BUTTON_PIN = 18;
const int LED_PIN = 2; // Built-in LED on ESP32

// 'volatile' is CRITICAL for variables shared with ISRs!
volatile bool buttonPressed = false;
volatile int pressCount = 0;

// Interrupt Service Routine (ISR)
// Keep this SHORT and FAST! No Serial.print(), no delays!
void IRAM_ATTR handleButtonPress() {
    buttonPressed = true;
    pressCount++;
}

void setup() {
    Serial.begin(115200);
    pinMode(BUTTON_PIN, INPUT_PULLUP);
    pinMode(LED_PIN, OUTPUT);

    // Attach interrupt to the pin
    // FALLING means signal goes High -> Low (when pressed to GND)
    attachInterrupt(digitalPinToInterrupt(BUTTON_PIN), handleButtonPress, FALLING);
    
    Serial.println("System Initialized. Press the button!");
}

void loop() {
    // Main task: Blink LED slowly
    digitalWrite(LED_PIN, HIGH);
    delay(500);
    digitalWrite(LED_PIN, LOW);
    delay(500);

    // Check if interrupt happened
    if (buttonPressed) {
        // Now we can do slow things (like printing)
        // because we are back in the main loop
        Serial.printf("Interrupt Triggered! Count: %d\\n", pressCount);
        
        // Clear flag
        buttonPressed = false;
    }
}`,language:"c",title:"day3_interrupts_wokwi.c"}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ Today's Task (in Wokwi)"}),t.jsxs("ol",{children:[t.jsx("li",{children:'Add a "Pushbutton" part in Wokwi.'}),t.jsx("li",{children:"Connect one pin to GND, the other to GPIO 18."}),t.jsx("li",{children:"Paste the code above."}),t.jsx("li",{children:'Run it and see the "Interrupt Triggered" message appear instantly when pressed.'})]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Static Variables"}),t.jsx("p",{children:"Thursday — Memory That Remembers"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"State Retention"}),t.jsxs("p",{children:["Inside a function, normal variables are forgotten when the function ends.",t.jsx("code",{children:"static"}),' variables are stored in global memory but scope-limited to the function. They "remember" their value next time you call the function.']})]}),t.jsx(W,{code:`#include <stdio.h>

void count_events() {
    // 'static' means this variable persists between function calls
    // It is initialized ONLY ONCE.
    static int counter = 0;
    
    counter++;
    printf("Event occurred! Total count: %d\\n", counter);
}

void normal_function() {
    // Regular variable - created and destroyed every call
    int temp = 0;
    temp++;
    printf("Normal variable: %d\\n", temp);
}

int main() {
    printf("=== Static Variables ===\\n");
    
    printf("\\nCalling count_events() 3 times:\\n");
    count_events();
    count_events();
    count_events();
    
    printf("\\nCalling normal_function() 3 times:\\n");
    normal_function();
    normal_function();
    normal_function();
    
    return 0;
}`,language:"c",title:"day4_static.c"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"5"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Modular Code (.h and .c)"}),t.jsx("p",{children:"Friday — Organizing Large Projects"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Breaking Up main.c"}),t.jsxs("p",{children:["Real projects possess thousands of lines of code. You can't put everything in ",t.jsx("code",{children:"main.c"}),"."]}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("strong",{children:"Header (.h):"}),' The "Menu". Lists available functions (declarations).']}),t.jsxs("li",{children:[t.jsx("strong",{children:"Source (.c):"}),' The "Kitchen". Contains the actual code (definitions).']})]})]}),t.jsxs("div",{className:"carousel-container",style:{display:"flex",gap:"20px",overflowX:"auto"},children:[t.jsxs("div",{style:{minWidth:"300px",flex:1},children:[t.jsx("h5",{children:"sensor.h (Interface)"}),t.jsx(W,{code:`// sensor.h
// Header guard prevents multiple inclusion
#ifndef SENSOR_H
#define SENSOR_H

// Function Prototypes (Public API)
void sensor_init(void);
int sensor_read_temp(void);

// Constants (Public)
#define MAX_TEMP 100

#endif`,language:"c",title:"sensor.h"})]}),t.jsxs("div",{style:{minWidth:"300px",flex:1},children:[t.jsx("h5",{children:"sensor.c (Implementation)"}),t.jsx(W,{code:`// sensor.c
#include <stdio.h>
#include "sensor.h"

// Private variable (not visible in main.c)
static int calibration_offset = 5;

void sensor_init(void) {
    printf("[Sensor] Initializing... Done.\\n");
}

int sensor_read_temp(void) {
    // Simulate hardware read
    int raw_val = 20;
    return raw_val + calibration_offset;
}`,language:"c",title:"sensor.c"})]})]}),t.jsxs("div",{style:{marginTop:"20px"},children:[t.jsx("h5",{children:"main.c (Usage)"}),t.jsx(W,{code:`// main.c
#include <stdio.h>
#include "sensor.h"  // Include our header

int main() {
    printf("=== Modular Code Demo ===\\n");
    
    sensor_init();
    
    int temp = sensor_read_temp();
    printf("Current Temp: %d\\n", temp);
    
    return 0;
}`,language:"c",title:"main.c"})]})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Final Project: Smart Security System"}),t.jsx("p",{children:"Saturday — Build a Real Logic System on Wokwi"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🚨 The Scenario"}),t.jsx("p",{children:"You are building a motion-activated security alarm. It needs to handle specific states without blocking the CPU."}),t.jsxs("div",{className:"project-specs",children:[t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Hardware (Wokwi)"}),t.jsxs("ul",{children:[t.jsx("li",{children:t.jsx("strong",{children:"ESP32 DevKit v1"})}),t.jsxs("li",{children:[t.jsx("strong",{children:"PIR Motion Sensor"})," (Connect to GPIO 13)"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"LED"})," (GPIO 2 or External)"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Button"})," (Reset, GPIO 18)"]})]})]}),t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"State Machine Logic"}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("strong",{children:"ARMED:"})," System ready. LED Off. Waiting for PIR High."]}),t.jsxs("li",{children:[t.jsx("strong",{children:"TRIGGERED:"})," Motion detected! LED Blinks (10Hz). Wait for Button."]}),t.jsxs("li",{children:[t.jsx("strong",{children:"RESETTING:"})," Button pressed. Pause 2s. Check PIR is Low. Return to ARMED."]})]})]})]})]}),t.jsx(W,{code:`/*
 * Week 4 Final Project: Smart Security System
 * Platform: ESP32 (Wokwi Simulator)
 * 
 * Logic (State Machine):
 * 1. ARMED (Idle): LED Off. PIR Sensor active.
 * 2. TRIGGERED (Motion): LED Blinks FAST (Alarm).
 * 3. RESET (Button): LED Off, 2 sec delay, return to ARMED.
 */

#include <Arduino.h>

// === HARDWARE CONFIGURATION ===
const int PIN_PIR     = 13; // Motion Sensor
const int PIN_LED     = 2;  // Alarm LED
const int PIN_BUTTON  = 18; // Reset Button

// === STATE DEFINITIONS ===
typedef enum {
  STATE_ARMED,
  STATE_TRIGGERED,
  STATE_RESETTING
} SystemState;

// System Data Struct
struct {
  SystemState state;
  unsigned long lastBlinkTime;
  bool ledState;
} securitySys;

// === CONSTANTS ===
const unsigned long BLINK_INTERVAL = 100; // 100ms fast blink

void setup() {
  Serial.begin(115200);
  
  pinMode(PIN_PIR, INPUT);
  pinMode(PIN_LED, OUTPUT);
  pinMode(PIN_BUTTON, INPUT_PULLUP);
  
  // Initialize System
  securitySys.state = STATE_ARMED;
  securitySys.ledState = false;
  securitySys.lastBlinkTime = 0;
  
  Serial.println("System Initialized.");
  Serial.println("State: ARMED (Waiting for motion...)");
}

void loop() {
  // Read Inputs
  bool motionDetected = digitalRead(PIN_PIR);
  bool buttonPressed = (digitalRead(PIN_BUTTON) == LOW); // Active LOW
  unsigned long currentTime = millis();

  // === STATE MACHINE LOGIC ===
  switch (securitySys.state) {
    
    // CASE 1: ARMED (Waiting)
    case STATE_ARMED:
      digitalWrite(PIN_LED, LOW); // Ensure LED is off
      
      if (motionDetected) {
        securitySys.state = STATE_TRIGGERED;
        Serial.println("MOTION DETECTED! -> ALARM TRIGGERED!");
      }
      break;

    // CASE 2: TRIGGERED (Alarm Active)
    case STATE_TRIGGERED:
      // Non-blocking Blink Logic
      if (currentTime - securitySys.lastBlinkTime >= BLINK_INTERVAL) {
        securitySys.lastBlinkTime = currentTime;
        securitySys.ledState = !securitySys.ledState; // Toggle
        digitalWrite(PIN_LED, securitySys.ledState);
      }
      
      if (buttonPressed) {
        securitySys.state = STATE_RESETTING;
        Serial.println("Reset Button Pressed -> Resetting...");
        digitalWrite(PIN_LED, LOW); // Alarm off
      }
      break;

    // CASE 3: RESETTING (Delay before Arming)
    case STATE_RESETTING:
      Serial.println("System Resetting...");
      delay(2000); // Simple blocking delay is okay for reset sequence
      while(digitalRead(PIN_PIR)); // Safety: Wait for PIR to settle (low)
      
      securitySys.state = STATE_ARMED;
      Serial.println("State: ARMED");
      break;
  }
}`,language:"cpp",title:"final_project.ino"}),t.jsxs("div",{className:"task-box",children:[t.jsx("h4",{children:"✅ How to Run This"}),t.jsxs("ol",{children:[t.jsxs("li",{children:["Open ",t.jsx("a",{href:"https://wokwi.com/projects/new/esp32",target:"_blank",rel:"noreferrer",children:"Wokwi ESP32"}),"."]}),t.jsxs("li",{children:['Click "+" to add parts: ',t.jsx("strong",{children:"PIR Motion Sensor"}),", ",t.jsx("strong",{children:"LED"}),", ",t.jsx("strong",{children:"Pushbutton"}),"."]}),t.jsx("li",{children:"Connect Wires: PIR Signal -> GPIO 13, Button -> GPIO 18 (one side) & GND (other side), LED Anode -> GPIO 2."}),t.jsxs("li",{children:["Paste the code above into ",t.jsx("code",{children:"sketch.ino"}),"."]}),t.jsx("li",{children:"Start Simulation. Click the PIR to simulate motion. Click Button to reset."})]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Phase 1 Retrospective"}),t.jsx("p",{children:"Sunday — You Are Now an Embedded Developer"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"🎉 Congratulations!"}),t.jsxs("p",{children:["You have completed Phase 1: ",t.jsx("strong",{children:"Embedded C Foundations"}),"."]}),t.jsx("p",{children:"You started with simple variables and moved to:"}),t.jsxs("ul",{children:[t.jsxs("li",{children:["Manipulating individual ",t.jsx("strong",{children:"Bits"})," to control hardware."]}),t.jsxs("li",{children:["Using ",t.jsx("strong",{children:"Pointers"})," to manage memory efficiently."]}),t.jsxs("li",{children:["Mapping ",t.jsx("strong",{children:"Structs"})," to hardware registers."]}),t.jsxs("li",{children:["Building ",t.jsx("strong",{children:"State Machines"})," to handle logic flow."]})]}),t.jsx("h4",{children:"What's Next? Phase 2: Modern C++"}),t.jsxs("p",{children:["In Phase 2, we will take these concepts and wrap them in ",t.jsx("strong",{children:"Classes"})," and ",t.jsx("strong",{children:"Objects"}),". We will learn how to write safer, cleaner code for complex AI applications."]})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Phase 1 Completion"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"4"}),t.jsx("span",{children:"Weeks"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"4"}),t.jsx("span",{children:"Projects"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"100%"}),t.jsx("span",{children:"C Mastery"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase1/week3",className:"btn btn-secondary",children:"← Week 3: Structs"}),t.jsx("button",{className:"btn btn-primary",disabled:!0,style:{opacity:.7,cursor:"not-allowed"},children:"Phase 2: Modern C++ (Coming Soon)"})]})]})]}),fj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-2",children:"Phase 2 • Week 1"}),t.jsx("h1",{children:"Object-Oriented Hardware"}),t.jsx("p",{className:"week-subtitle",children:'From "C Hacker" to "C++ Architect" — Encapsulating Hardware in Classes'}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"🎯 Modern C++"}),t.jsx("span",{className:"meta-item",children:"🏆 Traffic Project"})]}),t.jsx($,{to:"/phase1/week4",className:"back-link",children:"← Back to Phase 1"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"🚀 Phase 2 Logic Update"}),t.jsxs("p",{children:["Welcome to Phase 2! We are transitioning from raw C to ",t.jsx("strong",{children:"Modern C++"}),". In C, variables are scattered. In AI/Robotics, we bundle data into ",t.jsx("strong",{children:"Objects"}),'. The goal is to write "Abstraction" code—hiding the messy hardware registers behind clean interfaces.']}),t.jsxs("div",{className:"highlight-box",children:[t.jsx("span",{className:"highlight-icon",children:"⚠️"}),t.jsxs("span",{children:[t.jsx("strong",{children:"The Golden Rule of Embedded C++:"}),' We use C++ for Abstraction (Classes, Templates), not Bloat (Rtti, Exceptions). This is "C with Classes".']})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"0"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Tools Update"}),t.jsx("p",{children:"Phase 1 was Vim/Nano style. Phase 2 needs real power."})]})]}),t.jsx("div",{className:"content-block",children:t.jsxs("ul",{className:"tools-list",children:[t.jsxs("li",{children:[t.jsx("strong",{children:"Compiler Explorer (godbolt.org):"}),'Essential to verify if your C++ "abstraction" compiles down to efficient Assembly or bloat.']}),t.jsxs("li",{children:[t.jsx("strong",{children:"PlatformIO (VS Code):"}),"The professional alternative to Arduino IDE. Proper dependency management and C++ support."]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Wokwi (Simulator):"}),"Allows testing C++ classes on virtual ESP32 hardware efficiently."]})]})})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"From Struct to Class"}),t.jsx("p",{children:"Monday — Data + Functions = Object"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Encapsulation: Protecting the Hardware"}),t.jsxs("p",{children:["In C, anyone can overwrite your struct data. In C++, we use ",t.jsx("code",{children:"private"})," to protect sensitive state (like hardware register values) and ",t.jsx("code",{children:"public"})," methods to access them safely."]})]}),t.jsx(W,{code:`// C-style Struct (Phase 1)
struct SensorC {
    float temperature;
    int id;
};

void init_sensor(struct SensorC* s, int id) {
    s->id = id;
    s->temperature = 0.0f;
}

// C++ Class (Phase 2)
class SensorCPP {
private:
    // Encapsulation: These are hidden from the outside world!
    // No one can accidentally do: sensor.temperature = 999;
    float temperature;
    int id;

public:
    // Function inside the class!
    void init(int sensorId) {
        id = sensorId;
        temperature = 0.0f;
    }

    // Getter (Read-only access)
    float getTemperature() {
        return temperature;
    }
    
    // Setter (Controlled access)
    void setTemperature(float t) {
        if (t > -50.0f && t < 150.0f) { // Sanity check
            temperature = t;
        }
    }
};

int main() {
    // Usage
    SensorCPP mySensor;
    mySensor.init(1);
    
    // mySensor.temperature = 50; // ERROR! Private
    mySensor.setTemperature(25.5f);
    
    return 0;
}`,language:"cpp",title:"struct_vs_class.cpp"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Resources"}),t.jsx("div",{className:"resources-grid",children:t.jsx(ne,{type:"video",title:"Classes in C++",author:"The Cherno",description:"The absolute best C++ series. Watch this specific episode.",url:"https://www.youtube.com/watch?v=2eD1c-525CSa"})})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Constructors"}),t.jsx("p",{children:"Tuesday — Automatic Setup"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"No More `init()` Functions"}),t.jsxs("p",{children:["A ",t.jsx("strong",{children:"Constructor"})," is a special function that runs ",t.jsx("em",{children:"instantly"})," when you create an object. We use it to setup hardware (pinMode) so you can never forget to initialize your device."]}),t.jsxs("div",{className:"callout callout-info",children:[t.jsx("div",{className:"callout-title",children:"💡 Initializer Lists"}),t.jsxs("p",{children:["Note the syntax: ",t.jsxs("code",{children:["Led(int p) : pin(p) ","{}"]}),". ",t.jsx("br",{}),"This initializes the variable ",t.jsx("code",{children:"pin"})," ",t.jsx("em",{children:"before"})," the constructor body runs. Always use this—it's more efficient than assignment!"]})]})]}),t.jsx(W,{code:`class Led {
private:
    int pin;

public:
    // CONSTRUCTOR
    // Runs automatically when you create object: Led statusLed(2);
    // Uses "Initializer List" syntax : pin(p) for efficiency
    Led(int p) : pin(p) {
        // Hardware setup happens HERE
        pinMode(pin, OUTPUT);
        digitalWrite(pin, LOW);
        printf("LED on pin %d initialized!\\n", pin);
    }
    
    void on() {
        digitalWrite(pin, HIGH);
    }
    
    void off() {
        digitalWrite(pin, LOW);
    }
};

int main() {
    // No more forgeting setup() code!
    // The moment this line runs, the pin is OUTPUT and LOW.
    Led powerLed(5); 
    Led statusLed(13);
    
    powerLed.on();
    statusLed.on();
    
    return 0;
}`,language:"cpp",title:"constructor_demo.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Destructors & RAII"}),t.jsx("p",{children:"Wednesday — Automatic Cleanup"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Resource Acquisition Is Initialization (RAII)"}),t.jsxs("p",{children:['This scary acronym just means: "Acquire resource in Constructor, Release in Destructor". When an object goes out of scope (function ends), the destructor ',t.jsx("code",{children:"~Class()"}),"runs automatically."]}),t.jsx("p",{children:"Great for: Turning off motors on error, closing files, or measuring execution time (scoping)."})]}),t.jsx(W,{code:`class ScopeTimer {
private:
    unsigned long startTime;
    const char* name;

public:
    // Constructor: Start timer
    ScopeTimer(const char* n) : name(n) {
        startTime = millis();
        printf("[START] %s\\n", name);
    }

    // DESTRUCTOR (~Class)
    // Runs automatically when object goes out of scope (function ends)
    ~ScopeTimer() {
        unsigned long duration = millis() - startTime;
        printf("[END]   %s took %lu ms\\n", name, duration);
    }
};

void complexCalculation() {
    // Create object on stack
    ScopeTimer t("AI Inference"); 
    
    // Simulate long work
    delay(50);
    
    // --> Function ends here
    // Destructor runs AUTOMATICALLY here!
    // You don't need to manually verify cleanup.
}

int main() {
    complexCalculation();
    return 0;
}`,language:"cpp",title:"destructor_raii.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Static Members"}),t.jsx("p",{children:"Thursday — Shared Memory"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"One Variable to Rule Them All"}),t.jsxs("p",{children:["A ",t.jsx("code",{children:"static"})," member variable is shared by ALL instances of a class. Useful for:"]}),t.jsxs("ul",{children:[t.jsx("li",{children:"Counting active objects (e.g., active network connections)"}),t.jsx("li",{children:"Shared configuration"}),t.jsx("li",{children:"Singleton patterns (one hardware manager)"})]})]}),t.jsx(W,{code:`class Sensor {
private:
    int id;
    
    // Static member: One variable SHARED by ALL Sensor objects
    static int totalSensors;

public:
    Sensor() {
        totalSensors++; // Increment global count
        id = totalSensors;
        printf("Sensor #%d created. Total: %d\\n", id, totalSensors);
    }
    
    ~Sensor() {
        totalSensors--;
        printf("Sensor #%d destroyed. Total: %d\\n", id, totalSensors);
    }
    
    // Static method: Can be called without an object
    static int getCount() {
        return totalSensors;
    }
};

// Initialize static member (required in .cpp file usually)
int Sensor::totalSensors = 0;

int main() {
    printf("Start count: %d\\n", Sensor::getCount());
    
    Sensor s1;
    Sensor s2;
    
    {
        Sensor s3; // Created in local scope
    } // s3 destroyed here
    
    printf("End count: %d\\n", Sensor::getCount());
    
    return 0;
}`,language:"cpp",title:"static_members.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"5"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Namespaces"}),t.jsx("p",{children:"Friday — Avoiding Name Collisions"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Who owns `Serial`?"}),t.jsx("p",{children:"As your project grows, names usually clash (e.g., `Buffer` or `Screen`). Namespaces create a container for your code."})]}),t.jsx(W,{code:`// Without namespaces, "Led" might conflict with another library's "Led"
namespace NepAI {

    class Led {
    public:
        void on() { printf("NepAI LED ON\\n"); }
    };

}

namespace VendorLib {

    class Led { // Same name, no conflict!
    public:
        void on() { printf("Vendor LED ON\\n"); }
    };

}

int main() {
    NepAI::Led myLed;
    myLed.on();
    
    VendorLib::Led otherLed;
    otherLed.on();
    
    // "using namespace" lets you skip the prefix (use carefully!)
    using namespace NepAI;
    Led shortcutLed; // Refers to NepAI::Led
    
    return 0;
}`,language:"cpp",title:"namespaces.cpp"})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Weekly Project: OOP Traffic Light"}),t.jsx("p",{children:"Saturday — Clean Hardware Interfaces"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🚦 The Goal"}),t.jsxs("p",{children:["Control a complex system (3 LEDs state machine) using a clean, readable Class interface. Your ",t.jsx("code",{children:"loop()"})," should look like English, not register bits."]}),t.jsxs("div",{className:"project-specs",children:[t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Requirements"}),t.jsxs("ul",{children:[t.jsxs("li",{children:["Create class ",t.jsx("code",{children:"TrafficLight"})]}),t.jsx("li",{children:"Constructor sets pinMode"}),t.jsxs("li",{children:["Methods: ",t.jsx("code",{children:"stop()"}),", ",t.jsx("code",{children:"slow()"}),", ",t.jsx("code",{children:"go()"})]}),t.jsx("li",{children:"Encapsulate all pin numbers"})]})]}),t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Wokwi Setup"}),t.jsxs("ul",{children:[t.jsx("li",{children:t.jsx("strong",{children:"ESP32"})}),t.jsxs("li",{children:[t.jsx("strong",{children:"Red LED"})," (GPIO 25)"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Yellow LED"})," (GPIO 26)"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Green LED"})," (GPIO 27)"]})]})]})]})]}),t.jsx(W,{code:`/*
 * Week 1 Project: OOP Traffic Light Controller
 * Platform: ESP32 (Wokwi)
 * 
 * Goal: Clean "English-like" main loop using Classes.
 * NO digitalWrite() in main()!
 */

#include <Arduino.h>

// === THE ABSTRACTION (Class) ===
class TrafficLight {
private:
    int redPin;
    int yellowPin;
    int greenPin;

public:
    // Constructor: Setup hardware
    TrafficLight(int r, int y, int g) 
        : redPin(r), yellowPin(y), greenPin(g) {
        
        pinMode(redPin, OUTPUT);
        pinMode(yellowPin, OUTPUT);
        pinMode(greenPin, OUTPUT);
        
        // Start in safe state (Red)
        stop();
    }
    
    void stop() {
        digitalWrite(redPin, HIGH);
        digitalWrite(yellowPin, LOW);
        digitalWrite(greenPin, LOW);
        Serial.println("[Traffic] STOP (Red)");
    }
    
    void slow() {
        digitalWrite(redPin, LOW);
        digitalWrite(yellowPin, HIGH);
        digitalWrite(greenPin, LOW);
        Serial.println("[Traffic] SLOW (Yellow)");
    }
    
    void go() {
        digitalWrite(redPin, LOW);
        digitalWrite(yellowPin, LOW);
        digitalWrite(greenPin, HIGH);
        Serial.println("[Traffic] GO (Green)");
    }
    
    // Method to turn all off (for blinking/night mode)
    void off() {
        digitalWrite(redPin, LOW);
        digitalWrite(yellowPin, LOW);
        digitalWrite(greenPin, LOW);
    }
};

// === THE HARDWARE ===
// Create the global object
// (In simulation: Red=25, Yellow=26, Green=27)
TrafficLight intersection(25, 26, 27);

void setup() {
    Serial.begin(115200);
    // No pinMode here! The constructor handled it.
    Serial.println("System Initialized.");
}

void loop() {
    // Look how readable this is!
    // An AI engineer doesn't need to know GPIO numbers.
    
    intersection.stop();
    delay(3000);
    
    intersection.go();
    delay(3000);
    
    intersection.slow();
    delay(1000);
}`,language:"cpp",title:"TrafficLight.ino"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Review & Refactor"}),t.jsx("p",{children:"Sunday — The C++ Mindset"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📝 Checklist"}),t.jsxs("ul",{className:"review-list",children:[t.jsxs("li",{children:["☐ I use ",t.jsx("code",{children:"private"})," variables and ",t.jsx("code",{children:"public"})," functions"]}),t.jsxs("li",{children:["☐ I use Constructors with Initializer Lists ",t.jsx("code",{children:": x(10)"})]}),t.jsx("li",{children:"☐ I understand RAII and Destructors"}),t.jsx("li",{children:"☐ I avoid extensive use of getters/setters (use logic methods instead)"})]})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Week 1 Summary"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"5"}),t.jsx("span",{children:"OOP Concepts"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"1"}),t.jsx("span",{children:"Class Logic"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"C++"}),t.jsx("span",{children:"Language"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase1/week4",className:"btn btn-secondary",children:"← Back to Phase 1"}),t.jsx("button",{className:"btn btn-primary",disabled:!0,style:{opacity:.5},children:"Week 2 (Inheirtance) →"})]})]})]}),mj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-2",children:"Phase 2 • Week 2"}),t.jsx("h1",{children:"Memory & References"}),t.jsx("p",{className:"week-subtitle",children:"Safer than Pointers, Faster than Copies — Mastering C++ Memory"}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"🎯 RAII Pattern"}),t.jsx("span",{className:"meta-item",children:"🛡️ Safe References"})]}),t.jsx($,{to:"/phase2/week1",className:"back-link",children:"← Back to Week 1"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"⚡ Why No More Pointers?"}),t.jsxs("p",{children:["Pointers (",t.jsx("code",{children:"int*"}),") are powerful but dangerous (uninitialized, NULL, dangling). C++ introduces ",t.jsxs("strong",{children:["References (",t.jsx("code",{children:"int&"}),")"]})," — aliases that are guaranteed to exist. Combined with ",t.jsx("strong",{children:"RAII"}),", we can manage memory and hardware resources without ever leaking them."]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"References vs Pointers"}),t.jsx("p",{children:"Monday — The Safer Alias"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"What is a Reference?"}),t.jsxs("p",{children:["A reference is an ",t.jsx("strong",{children:"alias"})," for an existing variable. It's like giving a nickname. Once created, it ",t.jsx("em",{children:"must"})," point to something. It cannot be NULL (easily)."]}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("strong",{children:"Pointer:"})," holds memory address (can be NULL)."]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Reference:"})," acts like the object itself (no dereferencing `*` needed)."]})]})]}),t.jsx(W,{code:`// Pointers (Old Way)
void swap_ptr(int *a, int *b) {
    if (a != NULL && b != NULL) { // Must check NULL!
        int temp = *a;
        *a = *b;
        *b = temp;
    }
}

// References (New Way)
// 'int &a' means 'a' is an ALIAS for the variable passed in.
// No NULL check needed. No dereferencing (*) needed.
void swap_ref(int &a, int &b) {
    int temp = a;
    a = b; 
    b = temp;
}

int main() {
    int x = 10, y = 20;
    
    printf("Before: x=%d, y=%d\\n", x, y);
    
    // Call: Clean syntax, looks like normal pass-by-value
    swap_ref(x, y);
    
    printf("After:  x=%d, y=%d\\n", x, y);
    
    // Pointers require address-of &
    // swap_ptr(&x, &y); 
    
    return 0;
}`,language:"cpp",title:"swap_ref.cpp"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Resources"}),t.jsx("div",{className:"resources-grid",children:t.jsx(ne,{type:"video",title:"References in C++",author:"The Cherno",description:"Understand how references work under the hood (syntax sugar for pointers).",url:"https://www.youtube.com/watch?v=IzoFn3dfsPA"})})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Const References"}),t.jsx("p",{children:"Tuesday — Zero-Copy Read Access"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"The Golden Rule of Performance"}),t.jsxs("p",{children:["If you pass an object (like an Image or Matrix) to a function,",t.jsx("strong",{children:"ALWAYS"})," use ",t.jsx("code",{children:"const Type&"}),"."]}),t.jsxs("p",{children:[t.jsx("code",{children:"void func(Image img)"})," → COPIES the data (Slow!)",t.jsx("br",{}),t.jsx("code",{children:"void func(const Image& img)"})," → POINTS to data (Fast & Safe!)"]})]}),t.jsx(W,{code:`#include <vector>

struct Image {
    int width;
    int height;
    std::vector<int> pixels; // Heavy data!
};

// ❌ BAD: Pass by Value
// This copies the ENTIRE image (slow, wastes RAM)
void processBad(Image img) { 
    // ...
}

// ✅ GOOD: Pass by Const Reference
// 'const': We promise not to change it
// '&': We look at the original memory (no copy)
// This is as fast as a pointer, but safer!
void processGood(const Image &img) {
   // img.width = 0; // Error! Read-only.
   printf("Processing %dx%d image...\\n", img.width, img.height);
}

// ✅ GOOD: Pass by Reference (Mutable)
// If we WANT to modify the original
void invertColors(Image &img) {
    for(int &p : img.pixels) {
        p = 255 - p;
    }
}
`,language:"cpp",title:"pass_by_ref.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Stack vs Heap"}),t.jsx("p",{children:"Wednesday — Avoiding `new` in Embedded"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"The Heap is Lava"}),t.jsxs("p",{children:["On desktop (16GB RAM), we use ",t.jsx("code",{children:"new"}),"/",t.jsx("code",{children:"malloc"})," freely. On microcontroller (320KB RAM), ",t.jsx("strong",{children:"Heap Fragmentation"})," will kill your device after days of running."]}),t.jsxs("p",{children:[t.jsx("strong",{children:"Rule:"})," In embedded AI, prefer ",t.jsx("strong",{children:"Static"})," (global) or ",t.jsx("strong",{children:"Stack"}),' (local) allocation. If you need dynamic size, allocate a fixed "worst-case" pool at startup.']})]}),t.jsx(W,{code:`// The Dangers of Dynamic Memory on Embedded

void dangerousFunction() {
    // 'new' allocates on the HEAP
    int *largeArray = new int[1000];
    
    // ... logic ...
    
    // FORGOT TO DELETE! -> Memory Leak
    // On a PC with 16GB RAM: No big deal.
    // On ESP32 with 320KB RAM: Crash in minutes.
}

void fragmentationDemo() {
    // Allocating random sizes creates "holes" in heap
    // Eventally, you have free RAM, but no contiguous block big enough!
    // Result: The dreaded OOM (Out of Memory) crash.
    
    // SOLUTION:
    // Prefer Stack allocation (local variables) 
    // or Static allocation (global/static objects)
    
    int safeArray[100]; // Stack: Fast, Auto-cleanup
}
`,language:"cpp",title:"heap_danger.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"RAII Pattern"}),t.jsx("p",{children:"Thursday — The Most Important Pattern"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Resource Acquisition Is Initialization"}),t.jsxs("p",{children:["It sounds academic, but it's simple: ",t.jsx("br",{}),t.jsx("strong",{children:"Constructor"})," = Lock Mutex / Open File.",t.jsx("br",{}),t.jsx("strong",{children:"Destructor"})," = Unlock Mutex / Close File."]}),t.jsxs("p",{children:["Since the Destructor runs ",t.jsx("strong",{children:"automatically"})," when the block ",t.jsx("code",{children:"{ }"})," ends, you can NEVER forget to unlock/close resources. This prevents deadlocks and leaks."]})]}),t.jsx(W,{code:`class ScopeLock {
private:
    const char* resourceID;
    
public:
    // Constructor: Acquires resource
    ScopeLock(const char* id) : resourceID(id) {
        printf("[LOCK] Acquired resource: %s\\n", resourceID);
        // In real driver: mutex.take() or spi.beginTransaction()
    }
    
    // Destructor: Releases resource
    ~ScopeLock() {
        printf("[FREE] Released resource: %s\\n", resourceID);
        // In real driver: mutex.give() or spi.endTransaction()
    }
};

void criticalTask() {
    printf("Starting critical task...\\n");
    
    // Create scope for the lock
    {
        ScopeLock spiLock("SPI_BUS"); // <--- LOCK START
        
        printf("  >>> sending data to visual sensor...\\n");
        // ... sending data ...
        
    } // <--- LOCK END (Destructor runs automatically!)
    
    printf("Task finished. Bus is free.\\n");
}
`,language:"cpp",title:"scope_lock.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"5"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Copy Constructors"}),t.jsx("p",{children:"Friday — Prevention of Hardware Copying"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Deep vs Shallow Copy"}),t.jsxs("p",{children:["If you copy a `LedDriver` class, do you want TWO software objects controlling the SAME pin? Usually ",t.jsx("strong",{children:"NO"}),"."]}),t.jsxs("p",{children:["We can explicitly ",t.jsx("strong",{children:"delete"})," the copy constructor to prevent the compiler from making copies. This forces you to pass by reference!"]})]}),t.jsx(W,{code:`class LedDriver {
private:
    int pin;

public:
    LedDriver(int p) : pin(p) {
        pinMode(pin, OUTPUT);
    }
    
    // DELETE COPY CONSTRUCTOR
    // Why? It doesn't make sense to copy a hardware driver.
    // If we copy it, we might have two objects controlling the same pin!
    LedDriver(const LedDriver&) = delete;
    
    // DELETE ASSIGNMENT OPERATOR
    LedDriver& operator=(const LedDriver&) = delete;
    
    void on() { digitalWrite(pin, HIGH); }
};

int main() {
    LedDriver led1(2);
    
    // LedDriver led2 = led1; // COMPILER ERROR! Good.
    // led2 = led1;           // COMPILER ERROR! Good.
    
    // We want this error. 
    // Hardware resources should usually be Unique.
    
    return 0;
}`,language:"cpp",title:"no_copy.cpp"})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Weekly Project: Safe Image Processor"}),t.jsx("p",{children:"Saturday — Zero-Copy Processing Pipeline"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🖼️ The Goal"}),t.jsxs("p",{children:["Simulate an Image Processing pipeline where large data buffers are passed between functions",t.jsx("strong",{children:"without a single byte being copied"}),"."]}),t.jsxs("div",{className:"project-specs",children:[t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Requirements"}),t.jsxs("ul",{children:[t.jsxs("li",{children:["Class ",t.jsx("code",{children:"ImageBuffer"})," (holds array of ints)"]}),t.jsxs("li",{children:[t.jsx("code",{children:"printStats(const ImageBuffer& img)"})," (Read Only)"]}),t.jsxs("li",{children:[t.jsx("code",{children:"applyFilter(ImageBuffer& img)"})," (Mutable)"]}),t.jsx("li",{children:"Verify memory addresses match in all functions"})]})]}),t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Success Check"}),t.jsxs("ul",{children:[t.jsx("li",{children:"Output addresses must be identical."}),t.jsxs("li",{children:[t.jsx("code",{children:"printStats"})," shouldn't allow modification."]}),t.jsxs("li",{children:["No ",t.jsx("code",{children:"new"})," or ",t.jsx("code",{children:"malloc"})," used (using std::vector internally handles heap, but we treat it as stack object)."]})]})]})]})]}),t.jsx(W,{code:`/*
 * Week 2 Project: The Safe Image Processor
 * Concept: Zero-Copy Processing using References
 */

#include <vector>
#include <cstdio>
#include <numeric> // for std::iota

// 1. The Heavy Object
class ImageBuffer {
private:
    std::vector<int> pixels;
    int width, height;

public:
    ImageBuffer(int w, int h) : width(w), height(h) {
        // Reserve memory to prevent re-allocations
        pixels.resize(width * height);
        
        // Fill with dummy data (0, 1, 2...)
        std::iota(pixels.begin(), pixels.end(), 0);
        
        printf("[Image] Created buffer %dx%d at address %p\\n", 
               width, height, (void*)this);
    }
    
    // Const Accessor (Read Only)
    // Note: returning const int& is safer than int
    const int& at(int x, int y) const {
        return pixels[y * width + x];
    }
    
    // Mutable Accessor (Read/Write)
    int& at(int x, int y) {
        return pixels[y * width + x];
    }
    
    int getSize() const { return pixels.size(); }
};

// 2. Read-Only Function (Const Reference)
void printStats(const ImageBuffer &img) {
    printf("\\n[Stats] Analyzing Image at address %p...\\n", (void*)&img);
    // img.at(0,0) = 999; // ERROR! Can't modify const object
    
    long sum = 0;
    for(int i = 0; i < img.getSize(); i++) {
        // access raw data logic here...
    }
    printf(" - Size: %d pixels\\n", img.getSize());
    printf(" - Read-only access successful.\\n");
}

// 3. Modifier Function (Reference)
void applyFilter(ImageBuffer &img) {
    printf("\\n[Filter] Modifying Image at address %p...\\n", (void*)&img);
    
    // We CAN modify 'img' because it's non-const reference
    int oldVal = img.at(5, 5);
    img.at(5, 5) = 999; // Set a pixel
    
    printf(" - Changed pixel(5,5) from %d to %d\\n", oldVal, img.at(5,5));
}

int main() {
    printf("=== Safe Image Processor ===\\n");
    
    // Create on stack (no 'new')
    ImageBuffer myCamera(10, 10);
    
    // 1. Analyze (No copy made)
    printStats(myCamera);
    
    // 2. Modify (No copy made)
    applyFilter(myCamera);
    
    // Verify addresses in output!
    // They should all be IDENTICAL. 
    // If they differ, you accidentally copied the object!
    
    printf("\\n[Main] Done.\\n");
    return 0;
}`,language:"cpp",title:"SafeImageProcessor.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Review"}),t.jsx("p",{children:"Sunday — Syntax Drills"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📝 Can you read this?"}),t.jsxs("ul",{className:"review-list",children:[t.jsxs("li",{children:[t.jsx("code",{children:"void func(int x)"})," : Pass by value (Copy)"]}),t.jsxs("li",{children:[t.jsx("code",{children:"void func(int* x)"})," : Pass by pointer (Address)"]}),t.jsxs("li",{children:[t.jsx("code",{children:"void func(int& x)"})," : Pass by reference (Alias)"]}),t.jsxs("li",{children:[t.jsx("code",{children:"void func(const int& x)"})," : Read-only reference (Efficient)"]})]})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Week 2 Summary"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Safe"}),t.jsx("span",{children:"Memory"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"0"}),t.jsx("span",{children:"Copies"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"RAII"}),t.jsx("span",{children:"Pattern"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase2/week1",className:"btn btn-secondary",children:"← Week 1"}),t.jsx("button",{className:"btn btn-primary",disabled:!0,style:{opacity:.5},children:"Week 3 (Templates) →"})]})]})]}),pj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-2",children:"Phase 2 • Week 3"}),t.jsx("h1",{children:"Templates & Generics"}),t.jsx("p",{className:"week-subtitle",children:"The engine behind AI: Write logic once, run on any data type."}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"🧬 Code Reuse"}),t.jsx("span",{className:"meta-item",children:"🧠 AI Core Logic"})]}),t.jsx($,{to:"/phase2/week2",className:"back-link",children:"← Back to Week 2"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"⚡ The AI Powerhouse"}),t.jsxs("p",{children:["Why do we need Templates? ",t.jsx("strong",{children:"Neural Networks."})," ",t.jsx("br",{}),"The math for a convolution is the same whether you use ",t.jsx("code",{children:"float"})," (high precision),",t.jsx("code",{children:"double"})," (scientific), or ",t.jsx("code",{children:"int8_t"})," (quantized for edge). Templates allow us to write the algorithm ",t.jsx("strong",{children:"once"})," and let the compiler generate the optimized code for each type."]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Intro to Templates"}),t.jsx("p",{children:`Monday — "I'll tell you the type later"`})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Don't Repeat Yourself (DRY)"}),t.jsxs("p",{children:["Instead of writing ",t.jsx("code",{children:"add_int"}),", ",t.jsx("code",{children:"add_float"}),", etc., we describe the ",t.jsx("strong",{children:"logic"})," pattern. The compiler generates the actual functions when you call them. This is called ",t.jsx("strong",{children:"Instantiation"}),"."]})]}),t.jsx(W,{code:`// ❌ THE OLD WAY (Code Duplication)
int add(int a, int b) { return a + b; }
float add(float a, float b) { return a + b; }

// ✅ THE TEMPLATE WAY (Write Once, Use Anywhere)
// 'typename T' tells the compiler: "T is a placeholder type"
template <typename T>
T add(T a, T b) {
    return a + b;
}

// Example: Max Value
template <typename T>
T max_value(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    int i = max_value(10, 20);       // T becomes int
    float f = max_value(3.14f, 2.5f); // T becomes float
    // max_value("apple", "banana"); // Error! > operator needed
    return 0;
}`,language:"cpp",title:"max_value.cpp"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Resources"}),t.jsx("div",{className:"resources-grid",children:t.jsx(ne,{type:"video",title:"Templates in C++",author:"The Cherno",description:"How generated code works at the assembly level.",url:"https://www.youtube.com/watch?v=IzoFn3dfsPA"})})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Class Templates"}),t.jsx("p",{children:"Tuesday — Generic Wrappers"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Containers for Anything"}),t.jsxs("p",{children:["Just like ",t.jsx("code",{children:"std::vector<int>"}),", we can create our own classes that hold any type. This is perfect for creating hardware buffers (e.g., a RingBuffer that holds `char` for UART or `int` for ADC)."]})]}),t.jsx(W,{code:`// A Generic Buffer that works for Ints, Floats, or Structs
template <typename T>
class Storage {
private:
    T data;
public:
    Storage(T d) : data(d) {}
    
    T getValue() const { return data; }
    void setValue(T d) { data = d; }
};

int main() {
    // Storage for an LED pin number (int)
    Storage<int> ledPin(25);
    
    // Storage for a sensor reading (float)
    Storage<float> temperature(23.5f);
    
    // Storage for a complex object
    // Storage<TrafficLight> light(trafficInstance); 
    
    return 0;
}`,language:"cpp",title:"Storage.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Template Specialization"}),t.jsx("p",{children:"Wednesday — Handling Edge Cases"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:'"Except for..."'}),t.jsx("p",{children:"Sometimes generic code works for 99% of types, but fails for one (like `bool` or `char*`). Specialization lets you provide custom logic for specific types while keeping the same interface."})]}),t.jsx(W,{code:`template <typename T>
void printData(T data) {
    // Default implementation
    std::cout << "Data: " << data << std::endl;
}

// SPECIALIZATION for bool
// "If T is bool, run THIS code instead"
template <>
void printData(bool data) {
    if (data) {
        std::cout << "Data: True" << std::endl;
    } else {
        std::cout << "Data: False" << std::endl;
    }
}

int main() {
    printData(100);  // Prints "Data: 100"
    printData(true); // Prints "Data: True" (Not 1)
}`,language:"cpp",title:"specialization.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Non-Type Parameters"}),t.jsx("p",{children:"Thursday — Removing Malloc"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Compile-Time Configuration"}),t.jsxs("p",{children:["Templates aren't just for Types! You can pass Integers too. This allows us to create ",t.jsx("strong",{children:"Fixed-Size Data Structures"})," allocated on the stack. No `malloc`, no fragmentation, just blazing speed."]})]}),t.jsx(W,{code:`// Non-Type Parameters
// We pass an INT (Size) instead of a TYPE
// Essential for creating fixed-size arrays without new/malloc!

template <typename T, int Size>
class FixedArray {
private:
    T arr[Size]; // Stack allocation! Fast.
public:
    int getSize() const { return Size; }
    
    T& operator[](int index) {
        if (index >= Size) {
            // Panic / Error
        }
        return arr[index];
    }
};

int main() {
    // Creates a class FixedArray_int_5
    FixedArray<int, 5> buffer; 
    
    // Creates a TOTALLY DIFFERENT class FixedArray_float_10
    FixedArray<float, 10> history;
    
    // buffer = history; // Error! Different types.
}`,language:"cpp",title:"FixedArray.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"5"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Modern Casting"}),t.jsx("p",{children:"Friday — Safety First"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Stop using (int)x"}),t.jsx("p",{children:'C-style casts are dangerous "hammers". Modern C++ provides specific tools:'}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:"static_cast"}),": Safe, compile-time checked conversions."]}),t.jsxs("li",{children:[t.jsx("code",{children:"reinterpret_cast"}),": Unsafe, memory re-interpretation (for hardware registers)."]}),t.jsxs("li",{children:[t.jsx("code",{children:"const_cast"}),": Removing const (rarely needed)."]})]})]}),t.jsx(W,{code:`// ❌ C-Style Cast (The Hammer)
// Tries to force it, usually unsafe
float f = 3.14;
int i = (int)f; 

// ✅ static_cast (The Scalpel)
// Checks if conversion is logical at compile time
int safe_i = static_cast<int>(f);

// ⚠️ reinterpret_cast (The Chainsaw)
// "Treat these bytes as something else"
// Dangerous, but needed for hardware drivers
long address = 0x40001000;
// Reg* ptr = address; // Error
Reg* ptr = reinterpret_cast<Reg*>(address); // OK (I know what I'm doing)
`,language:"cpp",title:"casts.cpp"})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Weekly Project: Generic Tensor Lib"}),t.jsx("p",{children:"Saturday — The Foundation of TinyML"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🧠 The Goal"}),t.jsx("p",{children:"Build a mini-library that performs linear algebra (Dot Product) on vectors of ANY type. This demonstrates how frameworks like TensorFlow Lite Micro handle reduced precision (Quantization) using the exact same source code as float models."}),t.jsx("div",{className:"project-specs",children:t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Requirements"}),t.jsxs("ul",{children:[t.jsx("li",{children:t.jsx("code",{children:"class Tensor<T, Size>"})}),t.jsxs("li",{children:["Method ",t.jsx("code",{children:"dotProduct()"})]}),t.jsxs("li",{children:["Support ",t.jsx("code",{children:"float"})," (Weights) and ",t.jsx("code",{children:"int"})," (Quantized)"]}),t.jsx("li",{children:"Zero dynamic memory allocation"})]})]})})]}),t.jsx(W,{code:`/*
 * Week 3 Project: The Generic Tensor Library
 * Core Logic for AI Frameworks like TFLite Micro
 */
#include <iostream>
#include <vector>
#include <numeric>

// T = Data Type (float, int8_t, double)
// Size = Number of elements (Fixed at compile time)
template <typename T, int Size>
class Tensor {
private:
    T data[Size]; // No malloc!

public:
    // Constructor (Variadic args would be better, but keeping simple)
    Tensor() {
        for(int i=0; i<Size; i++) data[i] = 0;
    }
    
    // Set data
    void set(int index, T value) {
        if(index < Size) data[index] = value;
    }
    
    T get(int index) const {
        return (index < Size) ? data[index] : 0;
    }
    
    // Generic Dot Product
    // Works for <float, 3> and <int, 3>
    T dotProduct(const Tensor<T, Size>& other) const {
        T result = 0;
        for(int i=0; i<Size; i++) {
            result += data[i] * other.data[i];
        }
        return result;
    }
    
    void print() const {
        std::cout << "[ ";
        for(int i=0; i<Size; i++) std::cout << data[i] << " ";
        std::cout << "]" << std::endl;
    }
};

int main() {
    // 1. Float Tensor (Neural Network Weights)
    Tensor<float, 3> weights;
    weights.set(0, 0.5f); weights.set(1, 0.2f); weights.set(2, 0.1f);
    
    Tensor<float, 3> input;
    input.set(0, 1.0f); input.set(1, 2.0f); input.set(2, 5.0f);
    
    std::cout << "Float Dot: " << weights.dotProduct(input) << std::endl;
    
    // 2. Int Tensor (Quantized Model)
    // EXACT same logic, handled by compiler!
    Tensor<int, 3> qWeights;
    qWeights.set(0, 10); qWeights.set(1, 20); qWeights.set(2, 5);
    
    Tensor<int, 3> qInput;
    qInput.set(0, 1); qInput.set(1, 1); qInput.set(2, 1);
    
    std::cout << "Int Dot:   " << qWeights.dotProduct(qInput) << std::endl;
    
    return 0;
}`,language:"cpp",title:"TensorLib.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Review"}),t.jsx("p",{children:"Sunday — Real World Code"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"🔎 Look at TensorFlow Lite"}),t.jsxs("p",{children:["Go to the TFLite Micro GitHub repository. Search for ",t.jsx("code",{children:"template"}),". You will see thousands of lines using exactly these concepts to run AI on microcontrollers efficiently."]})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Week 3 Summary"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"DRY"}),t.jsx("span",{children:"Code"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"No"}),t.jsx("span",{children:"Malloc"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"AI"}),t.jsx("span",{children:"Ready"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase2/week2",className:"btn btn-secondary",children:"← Week 2"}),t.jsx("button",{className:"btn btn-secondary",disabled:!0,style:{opacity:.5},children:"Week 4 (Application) →"})]})]})]}),yj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-2",children:"Phase 2 • Week 4"}),t.jsx("h1",{children:"STL & Modern Features"}),t.jsx("p",{className:"week-subtitle",children:"Don't reinvent the wheel. Use the Standard Library (wisely) to build robust pipelines."}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"🧰 STL Tools"}),t.jsx("span",{className:"meta-item",children:"🎓 Phase 2 Final"})]}),t.jsx($,{to:"/phase2/week3",className:"back-link",children:"← Back to Week 3"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"⚡ The Modern C++ Toolbox"}),t.jsxs("p",{children:["You don't need to write sorting algorithms or dynamic arrays from scratch anymore. The ",t.jsx("strong",{children:"Standard Template Library (STL)"}),' provides battle-tested tools. However, for Embedded, we must choose "Zero-Overhead" tools like ',t.jsx("code",{children:"std::array"}),'and avoid "Heavy" tools like ',t.jsx("code",{children:"std::map"})," or ",t.jsx("code",{children:"std::vector"})," (unless necessary)."]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"std::array"}),t.jsx("p",{children:"Monday — The Safer C-Array"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Zero Overhead, Maximum Safety"}),t.jsxs("p",{children:[t.jsx("code",{children:"std::array<T, Size>"})," is just a thin wrapper around a raw array. It takes up the ",t.jsx("strong",{children:"exact same RAM"}),", but it knows its own size (`.size()`) and has iterator support. Use this everywhere you used `int arr[5]`."]})]}),t.jsx(W,{code:`// ❌ OLD C-STYLE ARRAY
// Problems: Decays to pointer, don't know its size, unsafe access
int oldArr[5] = {1, 2, 3, 4, 5};
// int n = sizeof(oldArr) / sizeof(oldArr[0]); // Ugly hack

// ✅ STD::ARRAY (Modern C++)
// Zero overhead wrapper. Knows size. Safe access.
#include <array>

std::array<int, 5> arr = {1, 2, 3, 4, 5};

void demo() {
    // 1. Knows its size
    for(size_t i = 0; i < arr.size(); i++) {
        // ...
    }

    // 2. Safe Bounds Checking (Optional)
    try {
        arr.at(10) = 99; // Throws exception (on PC) or crashes cleanly
    } catch (...) {
        printf("Out of bounds!\\n");
    }

    // 3. Doesn't decay to pointer automatically
    // func(arr); // Passes by Value (Copy) - Consistent!
    // func(&arr); // Pass by Pointer
}`,language:"cpp",title:"std_array_demo.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Auto & Range Loops"}),t.jsx("p",{children:"Tuesday — Syntactic Sugar"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Cleaner Code"}),t.jsxs("p",{children:[t.jsx("code",{children:"auto"}),' asks the compiler: "You know the type, so fill it in for me." Combined with range-based for loops, we can iterate through arrays without index errors.']})]}),t.jsx(W,{code:`// ❌ VERBOSE
std::vector<int>::iterator it = myVector.begin();

// ✅ AUTO (Type Inference)
// The compiler knows what 'it' is.
auto it = myVector.begin();

// ✅ RANGE-BASED FOR LOOPS
// Read: "For each item in container"
std::array<int, 5> data = {10, 20, 30, 40, 50};

// By Reference (Modify)
for(auto& item : data) {
    item *= 2; // Doubles every element
}

// By Const Reference (Read-Only)
for(const auto& item : data) {
    printf("%d\\n", item);
}
`,language:"cpp",title:"auto_loops.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Lambdas"}),t.jsx("p",{children:"Wednesday — Anonymous Functions"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Code as Data"}),t.jsxs("p",{children:["Lambdas ",t.jsx("code",{children:"[]()"})," let you define small snippets of code ",t.jsx("em",{children:"inside"})," another function. This is critical for ",t.jsx("strong",{children:"Callbacks"}),' (e.g., "When button is pressed, run this") and ',t.jsx("strong",{children:"Filtering"})," algorithms."]})]}),t.jsx(W,{code:`// ❌ OLD WAY: Function Pointers
void printDouble(int n) { printf("%d ", n*2); }

void process(std::array<int, 3>& arr, void (*func)(int)) {
    for(auto n : arr) func(n);
}

// ✅ NEW WAY: Lambdas
// [] Capture list (variables from outside)
// () Parameters
// {} Body
void demo() {
    std::array<int, 3> arr = {1, 2, 3};
    int multiplier = 5;
    
    // Pass logic INLINE. Capture 'multiplier' by value [=]
    std::for_each(arr.begin(), arr.end(), [=](int n) {
        printf("%d ", n * multiplier);
    });
}`,language:"cpp",title:"lambdas.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"std::algorithm"}),t.jsx("p",{children:"Thursday — The Swiss Army Knife"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Don't Sort It Yourself"}),t.jsx("p",{children:"The STL includes highly optimized algorithms for sorting, searching, counting, and transforming data. These work on ANY container that has iterators (Arrays, Vectors, etc.)."})]}),t.jsx(W,{code:`#include <algorithm> // The Swiss Army Knife
#include <array>

void algoDemo() {
    std::array<int, 8> readings = {45, 23, 10, 89, 44, 100, 5, 23};
    
    // 1. Sort (O(N log N) - Efficient QuickSort/IntroSort)
    std::sort(readings.begin(), readings.end());
    
    // 2. Find Min/Max
    // Returns an ITERATOR (pointer) to the element
    auto minIt = std::min_element(readings.begin(), readings.end());
    auto maxIt = std::max_element(readings.begin(), readings.end());
    
    printf("Min: %d, Max: %d\\n", *minIt, *maxIt); // Dereference to get value
    
    // 3. Count occurrences
    int errorCount = std::count(readings.begin(), readings.end(), 0);
}`,language:"cpp",title:"algo_demo.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"5"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Smart Pointers"}),t.jsx("p",{children:"Friday — Auto-Deleting Pointers"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Intro to std::unique_ptr"}),t.jsxs("p",{children:["If you MUST use the cloud or dynamic memory, use Smart Pointers. They own the memory and automatically define ",t.jsx("code",{children:"delete"})," when they go out of scope. This prevents memory leaks forever."]})]}),t.jsx(W,{code:`#include <memory>

struct SensorHelper {
    SensorHelper() { printf("Sensor Init\\n"); }
    ~SensorHelper() { printf("Sensor Shutdown\\n"); } // Auto-cleanup
};

void safeFunction() {
    // ❌ OLD:
    // SensorHelper* s = new SensorHelper();
    // ... if we return here, we LEAK memory! ...
    // delete s;
    
    // ✅ UNIQUE_PTR
    // "I own this memory. If I die, it dies."
    std::unique_ptr<SensorHelper> ptr = std::make_unique<SensorHelper>();
    
    // Use it like a pointer
    // ptr->doSomething();
    
} // <--- End of scope. ptr is destroyed. ~SensorHelper() is called. NO LEAK.
`,language:"cpp",title:"smart_pointers.cpp"})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Weekly Project: TinyML Pre-processor"}),t.jsx("p",{children:"Saturday — Sensor Data Pipeline"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🧠 The Goal"}),t.jsx("p",{children:"Create a data pipeline that simulates an Edge AI device. Take raw accelerometer data, store it in a generic `std::array`, filter out noise using `std::transform` + lambdas, and normalize it for a Neural Network."}),t.jsxs("div",{className:"project-specs",children:[t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Requirements"}),t.jsxs("ul",{children:[t.jsx("li",{children:'Simulate "Window" of 10 samples (Sliding Window)'}),t.jsxs("li",{children:["Use ",t.jsx("code",{children:"std::algorithm"})," (sort, max_element)"]}),t.jsx("li",{children:"Use Lambda functions for filtering logic"}),t.jsx("li",{children:"Use templates for normalization logic"})]})]}),t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Project Files"}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:"main.cpp"})," - The Pipeline"]}),t.jsxs("li",{children:[t.jsx("code",{children:"Vector3"})," - Struct for X,Y,Z"]})]})]})]})]}),t.jsx(W,{code:`/*
 * Week 4 Final Project: The TinyML Pre-processor
 * Real-world sensor pipeline using Modern C++ features.
 */
#include <iostream>
#include <array>
#include <algorithm>
#include <cmath>
#include <vector>

// 3D Vector for Accelerometer
struct Vector3 {
    float x, y, z;
};

// Template Function for Normalization (0.0 to 1.0)
template <typename T>
void normalize(T& val, T minVal, T maxVal) {
    val = (val - minVal) / (maxVal - minVal);
}

int main() {
    std::cout << "=== TinyML Pre-processor ===\\n";

    // 1. The Data Window (std::array - Fixed size on stack)
    // Simulating 5 samples of movement
    std::array<Vector3, 5> window = {{
        {0.1f, 0.2f, 9.8f}, // Standing still
        {0.5f, 0.1f, 10.2f}, 
        {2.5f, 0.5f, 15.0f}, // Shake
        {0.0f, 0.0f, 9.8f},       
        {-0.1f, 0.2f, 9.7f}
    }};

    std::cout << "Raw Z-Axis Data: ";
    for(const auto& sample : window) std::cout << sample.z << " ";
    std::cout << "\\n";

    // 2. Filter Noise using Lambda + std::transform
    // If movement < 0.2g deviation from gravity (9.8), set to 9.8 (Gravity)
    float baseGravity = 9.8f;
    float noiseThresh = 0.5f;

    std::for_each(window.begin(), window.end(), [=](Vector3& v) {
        if (std::abs(v.z - baseGravity) < noiseThresh) {
             v.z = baseGravity; // Snap to gravity (ignore noise)
        }
    });

    std::cout << "Filtered Data:   ";
    for(const auto& sample : window) std::cout << sample.z << " ";
    std::cout << "\\n";

    // 3. Find Peak Acceleration using std::max_element
    // Comparator lambda: Compare two Vector3s based on Z axis
    auto peakIt = std::max_element(window.begin(), window.end(), 
        [](const Vector3& a, const Vector3& b) {
            return a.z < b.z;
        }
    );

    std::cout << "Peak Z-Accel:    " << peakIt->z << " m/s^2\\n";

    // 4. Normalize for Neural Network (0.0 - 20.0 range)
    std::cout << "Normalized Input: ";
    for(auto& sample : window) {
        normalize(sample.z, 0.0f, 20.0f);
        std::cout << sample.z << " ";
    }
    std::cout << "\\n\\n[System] Ready for Inference.\\n";

    return 0;
}`,language:"cpp",title:"TinyML_Pipeline.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Graduation & Roadmap"}),t.jsx("p",{children:"Sunday — What comes next?"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"🎓 Phase 2 Complete!"}),t.jsxs("p",{children:['You have graduated from writing "C with Classes" to writing ',t.jsx("strong",{children:"Modern Embedded C++"}),". You now possess the toolkit to read and write professional embedded libraries like TensorFlow Lite Micro."]})]}),t.jsxs("div",{className:"roadmap-card glass-card",style:{marginTop:"2rem",borderLeft:"4px solid var(--accent-primary)"},children:[t.jsx("h3",{style:{color:"var(--accent-primary)"},children:"🚀 Extended Roadmap: Beyond Phase 2"}),t.jsx("p",{children:"Now that you know the language, it's time to build the systems."}),t.jsxs("div",{className:"roadmap-steps",children:[t.jsxs("div",{className:"roadmap-step",children:[t.jsx("div",{className:"step-marker",children:"Month 2"}),t.jsxs("div",{className:"step-content",children:[t.jsx("h4",{children:"TensorFlow Lite for Microcontrollers"}),t.jsx("p",{children:"Read the actual C++ source code. Understand how `TfLiteTensor`, `OpResolver`, and `Interpreter` are implemented using the Templates and Classes you just learned."})]})]}),t.jsxs("div",{className:"roadmap-step",children:[t.jsx("div",{className:"step-marker",children:"Month 3"}),t.jsxs("div",{className:"step-content",children:[t.jsx("h4",{children:"Linux & Edge AI (Jetson / RPi)"}),t.jsxs("p",{children:["Buy a NVIDIA Jetson Nano or Raspberry Pi. Learn ",t.jsx("strong",{children:"PyBind11"})," to wrap your C++ High-Performance code into Python modules for PyTorch."]})]})]})]})]}),t.jsxs("div",{className:"content-block",style:{marginTop:"2rem"},children:[t.jsx("h4",{children:"📚 Resources to Keep"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"book",title:"A Tour of C++",author:"Bjarne Stroustrup",description:"The creator of C++ explains the modern features quickly."}),t.jsx(ne,{type:"video",title:"The Cherno C++",author:"YouTube",description:"Best visual explanations of references, pointers, and memory."}),t.jsx(ne,{type:"book",title:"Real-Time C++",author:"Christopher Kormanyos",description:"Specifically for low-latency embedded systems."})]})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Phase 2 Completed"}),t.jsx("p",{style:{marginBottom:"1rem"},children:"You've mastered the transition from C to Modern C++. You are ready for Phase 3 (Hardware)."}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"STL"}),t.jsx("span",{children:"Tools"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Modern"}),t.jsx("span",{children:"Syntax"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Roadmap"}),t.jsx("span",{children:"Ready"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase2/week3",className:"btn btn-secondary",children:"← Week 3"}),t.jsx($,{to:"/phase3",className:"btn btn-primary",children:"Go to Phase 3 →"})]})]})]}),gj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-3",children:"Phase 3 • Week 1"}),t.jsx("h1",{children:"Sensors & Signal Processing"}),t.jsx("p",{className:"week-subtitle",children:'The "Ears" of AI. Extracting clean, meaningful data from the noisy physical world.'}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"🔌 I2C / SPI"}),t.jsx("span",{className:"meta-item",children:"📡 The Sensor Pipeline"})]}),t.jsx($,{to:"/phase3",className:"back-link",children:"← Back to Overview"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"👂 Why this matters?"}),t.jsxs("p",{children:["In Python, you just load a clean CSV file. ",t.jsx("br",{}),"In Embedded AI, ",t.jsx("strong",{children:"YOU"})," are responsible for creating that CSV file. If your I2C driver is slow, your AI lags. If your data is noisy, your AI hallucinates.",t.jsx("br",{}),t.jsx("strong",{children:"Garbage In, Garbage Out."})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"I2C & SPI Deep Dive"}),t.jsx("p",{children:"Monday — Talking to Chips"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Understanding the Wire"}),t.jsxs("p",{children:["Don't just copy-paste libraries. Understand the protocol.",t.jsx("strong",{children:"I2C"})," is a 2-wire bus (SDA, SCL). Requires addresses.",t.jsx("strong",{children:"SPI"})," is a 4-wire bus (MISO, MOSI, SCK, CS). Fastest option."]})]}),t.jsx(W,{code:`// ⚡ Reading MPU6050 WHO_AM_I Register (Raw I2C)
// No libraries. Just pure Wire.h logic.

#include <Wire.h>

#define MPU_ADDR 0x68
#define WHO_AM_I 0x75

void setup() {
  Serial.begin(115200);
  Wire.begin(); // Join I2C bus as Master

  // 1. Begin Transmission to Device
  Wire.beginTransmission(MPU_ADDR);
  
  // 2. Queue the Register Address we want to read
  Wire.write(WHO_AM_I);
  
  // 3. Send the queued commands
  Wire.endTransmission(false); // Restart condition (Keep connection alive)

  // 4. Request 1 Byte from Device
  Wire.requestFrom(MPU_ADDR, 1);

  if (Wire.available()) {
    byte id = Wire.read();
    Serial.print("Sensor ID: 0x");
    Serial.println(id, HEX); // Should be 0x68
  }
}`,language:"cpp",title:"Raw_I2C_Read.cpp"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Resources"}),t.jsx("div",{className:"resources-grid",children:t.jsx(ne,{type:"video",title:"I2C and SPI Explained",author:"DroneBot Workshop",description:"Visualizing the bits on an oscilloscope.",url:"https://www.youtube.com/watch?v=IyGnarGNZCE"})})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Sampling Freq & Interrupts"}),t.jsx("p",{children:"Tuesday — Consistency is Key"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"The Nyquist Theorem"}),t.jsxs("p",{children:["If you read sensors inside `loop()` with `delay(10)`, your timing will jitter (10ms, 12ms, 9ms). FFT and Frequency features ",t.jsx("strong",{children:"REQUIRE"})," perfect timing. Use Hardware Timer Interrupts."]})]}),t.jsx(W,{code:`// 🕒 Hardware Timer Interrupt (ESP32)
// Why? Ensures sensor is read EXACTLY every 10ms.

hw_timer_t * timer = NULL;
volatile bool dataReady = false;

// Interrupt Service Routine (Keep it SHORT!)
void IRAM_ATTR onTimer() {
  dataReady = true; // Just set a flag
}

void setup() {
  Serial.begin(115200);

  // Set timer frequency to 1Mhz
  timer = timerBegin(0, 80, true); 

  // Attach onTimer function to our timer
  timerAttachInterrupt(timer, &onTimer, true);

  // Trigger every 10,000 ticks (10ms)
  timerAlarmWrite(timer, 10000, true); 

  // Enable the alarm
  timerAlarmEnable(timer);
}

void loop() {
  if (dataReady) {
    dataReady = false; // Reset flag
    readSensor(); // Read I2C sensor safely here
  }
}`,language:"cpp",title:"Timer_Interrupt.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Circular Buffers"}),t.jsx("p",{children:"Wednesday — Efficient History"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:'The "Window"'}),t.jsx("p",{children:'To detect a "Wait Word" or "Gesture", you need to see the history (e.g., last 1 second). Moving data in arrays (`arr[i] = arr[i+1]`) is slow (O(N)). Ring Buffers are O(1).'})]}),t.jsx(W,{code:`// 🔄 Ring Buffer Implementation
// Essential for storing streaming data (Audio/Vibration)

template <typename T, int Size>
class RingBuffer {
private:
    T buffer[Size];
    int head = 0;
    int count = 0; // Items currently in buffer

public:
    void push(T value) {
        buffer[head] = value;
        head = (head + 1) % Size; // Wrap around
        if (count < Size) count++;
    }

    T get(int index) {
        // Compute "Virtual" index
        // index 0 = Oldest, index Size-1 = Newest
        int actualIndex = (head - count + index + Size) % Size;
        return buffer[actualIndex];
    }
    
    bool isFull() { return count == Size; }
};

RingBuffer<float, 50> sensorHistory;`,language:"cpp",title:"RingBuffer.hpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Digital Signal Processing"}),t.jsx("p",{children:"Thursday — Cleaning the Data"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Filtering & Normalization"}),t.jsx("p",{children:"Sensors are noisy. A Simple Moving Average (SMA) filter can clean up the signal before your AI sees it."})]}),t.jsx(W,{code:`// 🧹 Simple Moving Average Filter
// Removes high-frequency noise

float buffer[5] = {0}; // Small window
int bufferIndex = 0;

float smooth(float rawVal) {
    // Overwrite oldest value
    buffer[bufferIndex] = rawVal;
    bufferIndex = (bufferIndex + 1) % 5;

    // Calculate Average
    float sum = 0;
    for (int i=0; i<5; i++) sum += buffer[i];
    
    return sum / 5.0; // Smoothed Value
}

// Result:
// Raw:   10, 12, 100 (Noise), 11, 10
// Out:   10, 11, 29 (Dampened), 26, 20
`,language:"cpp",title:"Filter.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"5"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Intro to FFT"}),t.jsx("p",{children:"Friday — Time vs Frequency"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Seeing Hidden Patterns"}),t.jsx("p",{children:"Vibration motors and voices look messy in Time Domain. In Frequency Domain (FFT), they are clean peaks. We will use `arduinoFFT` library (available in PlatformIO) to extract these features."})]})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Weekly Project: Smart Data Logger"}),t.jsx("p",{children:"Saturday — Capturing Datasets"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🧠 The Goal"}),t.jsxs("p",{children:["Build a device that sits quietly, checks sensor data 50 times a second, and ",t.jsx("strong",{children:"automatically saves"}),' a 2-second "clip" when it detects something interesting (like a shake). This is how you build a training dataset!']}),t.jsx("div",{className:"project-specs",children:t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Specs"}),t.jsxs("ul",{children:[t.jsx("li",{children:"Sampling Rate: 50Hz (20ms interval)"}),t.jsx("li",{children:"Buffer: 100 samples (2 seconds)"}),t.jsx("li",{children:"Trigger: Acceleration > 15 m/s²"}),t.jsx("li",{children:"Output: CSV over Serial"})]})]})})]}),t.jsx(W,{code:`/*
 * Week 1 Project: The Smart Data Logger
 * Captures "Gestures" using RingBuffer and Thresholding
 */
#include <Wire.h>

// Settings
#define MPU_ADDR 0x68
#define THRESHOLD 15.0 // Shake Threshold (m/s^2)
const int BUFFER_SIZE = 100; // 2 seconds @ 50Hz

// Ring Buffer (Mock implementation for simplicity)
struct Vector3 { float x, y, z; };
Vector3 history[BUFFER_SIZE];
int head = 0;

void setup() {
  Serial.begin(115200);
  Wire.begin();
  
  // MPU Init (Wake up)
  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x6B); // Power Management
  Wire.write(0);
  Wire.endTransmission();
}

void loop() {
  // 1. Read Raw Accelerometer
  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x3B); // Starting register for Accel Data
  Wire.endTransmission(false);
  Wire.requestFrom(MPU_ADDR, 6, true);

  int16_t ax = (Wire.read() << 8 | Wire.read());
  int16_t ay = (Wire.read() << 8 | Wire.read());
  int16_t az = (Wire.read() << 8 | Wire.read());

  // 2. Convert to G-Force (approx)
  float x = ax / 16384.0 * 9.8;
  float y = ay / 16384.0 * 9.8;
  float z = az / 16384.0 * 9.8;

  // 3. Store in Buffer
  history[head] = {x, y, z};
  head = (head + 1) % BUFFER_SIZE;

  // 4. Detect Shake (Magnitude > Threshold)
  float magnitude = sqrt(x*x + y*y + z*z);
  
  if (magnitude > THRESHOLD) {
    Serial.println("--- GESTURE DETECTED (DUMPING DATA) ---");
    Serial.println("timestamp,x,y,z");
    
    // Dump entire buffer for analysis
    for (int i=0; i<BUFFER_SIZE; i++) {
       int idx = (head + i) % BUFFER_SIZE; // Start from oldest
       Serial.printf("%d,%.2f,%.2f,%.2f\\n", i*20, history[idx].x, history[idx].y, history[idx].z);
    }
    Serial.println("---------------------------------------");
    delay(2000); // Debounce
  }
  
  delay(20); // ~50Hz Loop
}`,language:"cpp",title:"DataLogger.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Review"}),t.jsx("p",{children:"Sunday — Preparation"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Next Week: Data Collection"}),t.jsx("p",{children:"Now that we can capture data, next week we will write a Python script to automatically read your Serial port and save thousands of CSV files to train a real Neural Network."})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Week 1 Summary"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"I2C"}),t.jsx("span",{children:"Mastered"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"DSP"}),t.jsx("span",{children:"Basics"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Data"}),t.jsx("span",{children:"Ready"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase3",className:"btn btn-secondary",children:"← Overview"}),t.jsx("button",{className:"btn btn-secondary",disabled:!0,style:{opacity:.5},children:"Week 2 (Locked) →"})]})]})]}),xj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-3",children:"Phase 3 • Week 2"}),t.jsx("h1",{children:"The Bridge: Training & Quantization"}),t.jsx("p",{className:"week-subtitle",children:"Python → TFLite → C++. How to shrink massive AI models to fit on a $5 chip."}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"🐍 Python & TensorFlow"}),t.jsx("span",{className:"meta-item",children:"⚖️ Quantization (Int8)"})]}),t.jsx($,{to:"/phase3/week1",className:"back-link",children:"← Back to Week 1"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:'🌉 Why "The Bridge"?'}),t.jsxs("p",{children:["You cannot run a ",t.jsx("code",{children:".h5"})," or PyTorch model directly on a microcontroller. It's too big and uses the wrong format. We must ",t.jsx("strong",{children:"Convert"})," it to TensorFlow Lite and ",t.jsx("strong",{children:"Quantize"})," it (shrink 32-bit floats to 8-bit integers) to save RAM and Flash."]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Training for Edge"}),t.jsx("p",{children:"Monday — Small Models Only"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Keep it Tiny"}),t.jsx("p",{children:"On a Desktop, you use ResNet50 (25 Million Params). On ESP32, you have ~300KB RAM. You must design small architectures (MobileNet, Dense Layers)."})]}),t.jsx(W,{code:`# 🧠 Python Training Script (Colab)
import tensorflow as tf
import numpy as np

# 1. Generate Fake "Gestures"
# 0 = Idle (Noise), 1 = Shake (Sine Wave)
X_data = []
y_label = []

for i in range(1000):
    if i % 2 == 0:
        # Idle: Random Noise
        X_data.append(np.random.normal(0, 0.1, 100))
        y_label.append(0)
    else:
        # Shake: Sine Wave
        x = np.linspace(0, 4*np.pi, 100)
        X_data.append(np.sin(x) + np.random.normal(0, 0.1, 100))
        y_label.append(1)

X_data = np.array(X_data).reshape(-1, 100)
y_label = np.array(y_label)

# 2. Build Tiny Model
model = tf.keras.Sequential([
    tf.keras.layers.Dense(16, activation='relu', input_shape=(100,)),
    tf.keras.layers.Dense(8, activation='relu'),
    tf.keras.layers.Dense(2, activation='softmax') # [Prob_Idle, Prob_Shake]
])

model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
model.fit(X_data, y_label, epochs=20)

# 3. Save Keras Model
model.save("gesture_model.h5")`,language:"python",title:"train.py"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Resources"}),t.jsx("div",{className:"resources-grid",children:t.jsx(ne,{type:"link",title:"Google Colab",author:"Google",description:"Free GPU for training models in the cloud.",url:"https://colab.research.google.com/"})})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"2-3"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"TFLite Converter & Quantization"}),t.jsx("p",{children:"Tue/Wed — Shrink Ray"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"What is Quantization?"}),t.jsxs("p",{children:["Neural Networks work surprisingly well with low precision. By converting ",t.jsx("code",{children:"float32"})," (4 bytes) to ",t.jsx("code",{children:"int8"})," (1 byte), we reduce the model size by ",t.jsx("strong",{children:"4x"})," and speed up inference, with <1% accuracy loss."]})]}),t.jsx(W,{code:`# 🛠️ Convert to TFLite (Python)
import tensorflow as tf

# Load the trained model
model = tf.keras.models.load_model("gesture_model.h5")

# Initialize Converter
converter = tf.lite.TFLiteConverter.from_keras_model(model)

# ✅ OPTIMIZATION: QUANTIZATION
# Reduce size by 4x (Float32 -> Int8)
converter.optimizations = [tf.lite.Optimize.DEFAULT]

# Generates 'model.tflite' (Binary file)
tflite_model = converter.convert()

with open("model.tflite", "wb") as f:
    f.write(tflite_model)

print("Model Converted & Quantized!")`,language:"python",title:"convert.py"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Looking Inside: Netron"}),t.jsx("p",{children:"Thursday — Visualizing the Graph"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Know your Shapes"}),t.jsxs("p",{children:["Drag your ",t.jsx("code",{children:".tflite"})," file into ",t.jsx("a",{href:"https://netron.app",target:"_blank",style:{color:"var(--accent-primary)"},children:"Netron.app"}),". Check the ",t.jsx("strong",{children:"Input Shape"})," (e.g., `[1, 100]`) and ",t.jsx("strong",{children:"Data Type"})," (`int8`). If your C++ input buffer doesn't match this exactly, the model will crash."]})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"5"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Converting to C Array"}),t.jsx("p",{children:"Friday — xxd"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Everything is Bytes"}),t.jsx("p",{children:"The ESP32 compiler understands C++ files, not binary `.tflite` files. We convert the binary into a giant C array (byte array) so it gets compiled into the flash memory."})]}),t.jsx(W,{code:`# 🖥️ Convert Binary to C Array (Terminal)

# Mac/Linux:
xxd -i model.tflite > model_data.cc

# Output (model_data.cc):
# unsigned char model_tflite[] = {
#   0x1c, 0x00, 0x00, 0x00, 0x54, 0x46, 0x4c, 0x33, ...
# };
# unsigned int model_tflite_len = 2640;
`,language:"bash",title:"Terminal"})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Weekly Project: The Pipeline"}),t.jsx("p",{children:"Saturday — Python to C++"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🧠 The Goal"}),t.jsx("p",{children:"Automate the full loop: Train a model in Python, convert it, quantization it, and generate a C++ header file that compiles in your PlatformIO project."}),t.jsx("div",{className:"project-specs",children:t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Checklist"}),t.jsxs("ul",{children:[t.jsx("li",{children:"✅ Train `gesture_model.h5`"}),t.jsx("li",{children:"✅ Convert to `model.tflite` (Quantized)"}),t.jsx("li",{children:"✅ Generate `model_data.cc` using `xxd`"}),t.jsx("li",{children:"✅ Include in C++ Project"})]})]})})]}),t.jsx(W,{code:`// 📂 Week 2 Project: The C++ Pipeline
// Integrate the converted model array into your PlatformIO project

// 1. Include the generated model
#include "model_data.cc"

// 2. Wrap it for TFLite Micro
// In Week 3, we will pass this 'model_tflite' array
// to the Interpreter.

void setup() {
    Serial.begin(115200);

    Serial.println("AI Model Loaded!");
    Serial.print("Model Size: ");
    Serial.print(model_tflite_len);
    Serial.println(" bytes");

    // Check basic integrity
    if (model_tflite[0] == 0x1C) { 
        // 0x1C is a common start byte for FlatBuffers
        Serial.println("Integrity Check: PASSED");
    } else {
        Serial.println("Integrity Check: FAILED");
    }
}

void loop() {
    // Week 3 Preview: Run Inference here...
    delay(1000);
}`,language:"cpp",title:"main.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Review"}),t.jsx("p",{children:"Sunday — Preparation"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Next Week: Deployment"}),t.jsxs("p",{children:["We have the data (Week 1) and the model (Week 2). Next week, we will write the ",t.jsx("strong",{children:"TFLite Micro Inference Engine"})," in C++ to actually run this model on the live sensor data."]})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Week 2 Summary"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Tiny"}),t.jsx("span",{children:"Model"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Int8"}),t.jsx("span",{children:"Quantized"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"C++"}),t.jsx("span",{children:"Ready"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase3/week1",className:"btn btn-secondary",children:"← Week 1"}),t.jsx("button",{className:"btn btn-secondary",disabled:!0,style:{opacity:.5},children:"Week 3 (Locked) →"})]})]})]}),jj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-3",children:"Phase 3 • Week 3"}),t.jsx("h1",{children:"The Inference Engine"}),t.jsx("p",{className:"week-subtitle",children:"Running Neural Networks on bare metal using TensorFlow Lite for Microcontrollers (TFLM)."}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"🧠 TFLite Micro"}),t.jsx("span",{className:"meta-item",children:"⚡ Manual Memory"})]}),t.jsx($,{to:"/phase3/week2",className:"back-link",children:"← Back to Week 2"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:'🧠 "The Engine"'}),t.jsxs("p",{children:["You have the map (Model Array). Now you need the driver (Interpreter).",t.jsx("br",{}),t.jsx("strong",{children:"TFLite Micro (TFLM)"}),' is a stripped-down version of TensorFlow designed for devices with KB of RAM. There is no `malloc()`. You must manually allocate a "Tensor Arena" memory block.']})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1-2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Tensor Arena & Setup"}),t.jsx("p",{children:"Mon/Tue — The Scratchpad"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Memory Management"}),t.jsxs("p",{children:["The hardest part of TinyML is guessing the ",t.jsx("code",{children:"kArenaSize"}),". This block holds Input/Output tensors AND intermediate calculation buffers."]})]}),t.jsx(W,{code:`// 🏗️ The Tensor Arena
// This is the "RAM Scratchpad" for your AI.
// If it's too small, the model crashes. If too big, you waste precious RAM.

#include <TensorFlowLite_ESP32.h>

// Define Arena Size (Trial & Error)
const int kArenaSize = 2 * 1024; // 2KB for a small sine model

// Allocate memory (Aligned)
uint8_t tensor_arena[kArenaSize];

// NOTE: For bigger models (Vision), you might need 60KB+!
// On ESP32, you have ~300KB usable RAM. Use it wisely.`,language:"cpp",title:"arena.cpp"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Resources"}),t.jsx("div",{className:"resources-grid",children:t.jsx(ne,{type:"link",title:"PlatformIO TFLite Lib",author:"Tanaka",description:"The easiest way to install TFLM on ESP32.",url:"https://github.com/tanakamasayuki/Arduino_TensorFlowLite_ESP32"})})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3-4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Ops Resolver"}),t.jsx("p",{children:"Wed/Thu — The Linker"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Don't Include Everything"}),t.jsxs("p",{children:["Your ESP32 has 1MB Flash. If you include ",t.jsx("code",{children:"AllOpsResolver"}),", you waste 300KB on math ops you don't use (like Conv2D for a Dense model). Use ",t.jsx("code",{children:"MicroMutableOpResolver"})," to pick only what you need."]})]}),t.jsx(W,{code:`// 🧩 The Ops Resolver
// Tells the Linker which math functions to include.

// Option 1: AllOpsResolver (EASY but HUGE)
// Includes every single math operation TFLite knows.
// tflite::AllOpsResolver resolver; // Blob size: +200-300KB!

// Option 2: MicroMutableOpResolver (HARD but TINY)
// Manually add ONLY what you use. Saves Flash.
static tflite::MicroMutableOpResolver<3> resolver;

void setup_resolver() {
    resolver.AddFullyConnected();
    resolver.AddRelu();
    resolver.AddSoftmax();
}
`,language:"cpp",title:"resolver.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"5"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Invoking Inference"}),t.jsx("p",{children:"Friday — The Magic Moment"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Input → Invoke → Output"}),t.jsx("p",{children:"Unlike Python where `model(x)` does everything, here you: 1. Find the Input Tensor Pointer. 2. Write specific bytes to that address. 3. Call `Invoke()`. 4. Read bytes from the Output Tensor Pointer."})]}),t.jsx(W,{code:`// 🔮 Invoking Inference
// The Moment of Truth

// 1. Get Input Pointer
TfLiteTensor* input = interpreter->input(0);

// 2. Fill Data (e.g., from Sensor)
input->data.f[0] = 1.57; // PI/2

// 3. Run Model
TfLiteStatus invoke_status = interpreter->Invoke();

if (invoke_status != kTfLiteOk) {
    Serial.println("Invoke failed!");
    return;
}

// 4. Read Output
TfLiteTensor* output = interpreter->output(0);
float prediction = output->data.f[0];

Serial.print("Input: 1.57, Prediction: ");
Serial.println(prediction); // Should be close to 1.0 (Sin(PI/2))`,language:"cpp",title:"inference.cpp"})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Weekly Project: Artificial Sine Wave"}),t.jsx("p",{children:"Saturday — First Run"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🧠 The Goal"}),t.jsxs("p",{children:["Run a Neural Network on the ESP32 that mimics the ",t.jsx("code",{children:"sin(x)"}),' function. We will feed it numbers 0 to 6.28, and verify via Serial Plotter that the network "draws" a sine wave.']}),t.jsx("div",{className:"project-specs",children:t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Checklist"}),t.jsxs("ul",{children:[t.jsx("li",{children:"✅ Load `model_data.h`"}),t.jsx("li",{children:"✅ Allocate 2KB Tensor Arena"}),t.jsx("li",{children:"✅ Run Loop 0..2PI"}),t.jsx("li",{children:"✅ Plot `pred` vs `actual`"})]})]})})]}),t.jsx(W,{code:`/*
 * Week 3 Project: The Artificial Sine Wave
 * Running a Neural Network on ESP32 to predict sin(x)
 */
#include "model_data.h" // Created in Week 2
#include <TensorFlowLite_ESP32.h>
#include "tensorflow/lite/micro/all_ops_resolver.h"
#include "tensorflow/lite/micro/micro_interpreter.h"
#include "tensorflow/lite/schema/schema_generated.h"

// Globals
const int kArenaSize = 2048;
uint8_t tensor_arena[kArenaSize];
tflite::MicroInterpreter* interpreter = nullptr;
TfLiteTensor* input = nullptr;
TfLiteTensor* output = nullptr;

void setup() {
  Serial.begin(115200);

  // 1. Load Model
  const tflite::Model* model = tflite::GetModel(model_data);
  if (model->version() != TFLITE_SCHEMA_VERSION) {
    Serial.println("Model Schema Mismatch!");
    return;
  }

  // 2. Resolver (Math Ops)
  static tflite::AllOpsResolver resolver;

  // 3. Interpreter
  static tflite::MicroInterpreter static_interpreter(
      model, resolver, tensor_arena, kArenaSize, nullptr, nullptr);
  interpreter = &static_interpreter;

  // 4. Allocate Tensors
  if (interpreter->AllocateTensors() != kTfLiteOk) {
    Serial.println("AllocateTensors Failed!");
    return;
  }

  // 5. Shortcuts
  input = interpreter->input(0);
  output = interpreter->output(0);
}

void loop() {
  // Generate x from 0 to 2*PI
  for (float x = 0; x <= 6.28; x += 0.1) {
      
      // Feed Input
      input->data.f[0] = x;

      // Run
      interpreter->Invoke();

      // Read Output
      float y_pred = output->data.f[0];

      // Format for Serial Plotter
      Serial.print("ref:"); Serial.print(sin(x));
      Serial.print(",pred:"); Serial.println(y_pred);
      
      delay(50);
  }
}`,language:"cpp",title:"main.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Review"}),t.jsx("p",{children:"Sunday — Preparation"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Next Week: The Final Product"}),t.jsxs("p",{children:["You have the Sensor (Week 1), the Model (Week 2), and the Engine (Week 3). Next week, we combine them all to build the ",t.jsx("strong",{children:"Magic Wand"})," gesture controller."]})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Week 3 Summary"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"TFLM"}),t.jsx("span",{children:"Library"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Arena"}),t.jsx("span",{children:"Allocated"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Sine"}),t.jsx("span",{children:"Predicted"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase3/week2",className:"btn btn-secondary",children:"← Week 2"}),t.jsx("button",{className:"btn btn-secondary",disabled:!0,style:{opacity:.5},children:"Week 4 (Locked) →"})]})]})]}),vj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-3",children:"Phase 3 • Week 4"}),t.jsx("h1",{children:"Capstone: The Magic Wand"}),t.jsx("p",{className:"week-subtitle",children:"The Grand Finale. Combining hardware, signal processing, and AI into a physical product."}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"🪄 Gesture recognition"}),t.jsx("span",{className:"meta-item",children:"🏁 Graduation"})]}),t.jsx($,{to:"/phase3/week3",className:"back-link",children:"← Back to Week 3"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"🏆 The Final Challenge"}),t.jsxs("p",{children:["It's time to build a real project from scratch. No more boilerplate. You will tape your ESP32 to a stick, wave it in the air like a sorcerer, and have an AI model classify your movements in real-time.",t.jsx("br",{}),t.jsx("strong",{children:"This is what TinyML is all about."})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1-2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Data & Training"}),t.jsx("p",{children:"Monday/Tuesday — Gathering Spells"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Building the Dataset"}),t.jsx("p",{children:'High accuracy comes from high-quality data. Perform your "Circle" and "Z" gestures at different speeds and angles. Record the raw accelerometer/gyro data using the logger you built in Week 1.'})]}),t.jsx(W,{code:`# 📊 Mon: Data Collection Strategy
# Collect 50 samples each: "Circle", "Z", "Idle"
# Use your Week 1 Data Logger!

gesture_name = "circle" # Change to "z_shape", "idle" as needed
sample_count = 50

# Logic:
# 1. Start Serial Data Logger
# 2. Perform gesture
# 3. Save to gesture_name_X.csv
`,language:"python",title:"data_prep.py"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3-4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Firmware & Tuning"}),t.jsx("p",{children:"Wednesday/Thursday — Refining the Magic"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"The Debounce Logic"}),t.jsxs("p",{children:["Real-world sensors are noisy. If the model is 84% sure it's a circle, then 86% sure it's Z, your LED will flicker. We use ",t.jsx("strong",{children:"Thresholding"})," and ",t.jsx("strong",{children:"Consecutive Streaks"}),"to ensure a stable user experience."]})]}),t.jsx(W,{code:`// 🧹 Thu: Post-Processing & Debouncing
// Prevent "flickering" between predictions

float thresholds[] = {0.85, 0.85, 0.85}; // [Idle, Circle, Z]
int consecutive_counts[] = {0, 0, 0};
const int TRIGGER_STREAK = 3;

void process_prediction(int gesture_index, float probability) {
    if (probability > thresholds[gesture_index]) {
        consecutive_counts[gesture_index]++;
        
        if (consecutive_counts[gesture_index] >= TRIGGER_STREAK) {
            trigger_gesture(gesture_index);
            reset_counts();
        }
    } else {
        consecutive_counts[gesture_index] = 0;
    }
}
`,language:"cpp",title:"post_processing.cpp"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"5"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Latency Analysis"}),t.jsx("p",{children:"Friday — Speed Matters"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Optimizing the Loop"}),t.jsx("p",{children:"If your inference takes 500ms, your wand will feel laggy. Ideally, we want <100ms. If it's slow, consider: - Reducing the model size. - Increasing I2C clock speed (400kHz). - Optimizing the buffer copy logic."})]}),t.jsx(W,{code:`// ⏱️ Fri: Latency Measurement
void loop() {
    long start_time = millis();
    
    // RUN INFERENCE
    interpreter->Invoke();
    
    long end_time = millis();
    long latency = end_time - start_time;
    
    Serial.print("Inference Time: ");
    Serial.print(latency);
    Serial.println(" ms");
}
`,language:"cpp",title:"benchmark.cpp"})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Grand Project: The Magic Wand"}),t.jsx("p",{children:"Saturday — Graduation"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🧠 Hardware Setup"}),t.jsx("p",{children:"ESP32 + MPU6050 + 2 LEDs (Red & Blue). Tape the sensor to a 1-foot stick/wand."}),t.jsx("div",{className:"project-specs",children:t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Functionality"}),t.jsxs("ul",{children:[t.jsxs("li",{children:["✨ ",t.jsx("strong",{children:"Circle"})," → Blue LED"]}),t.jsxs("li",{children:["✨ ",t.jsx("strong",{children:"'Z' Shape"})," → Red LED"]}),t.jsxs("li",{children:["✨ ",t.jsx("strong",{children:"Idle"})," → Both OFF"]})]})]})})]}),t.jsx(W,{code:`/*
 * 🪄 Week 4 Grand Project: The Magic Wand
 * Hardware: ESP32 + MPU6050 + RGB LED
 */

#include <Wire.h>
#include <TensorFlowLite_ESP32.h>
#include "model_data.h"

// PIN DEFS
#define LED_RED 25
#define LED_BLUE 26

void setup() {
  pinMode(LED_RED, OUTPUT);
  pinMode(LED_BLUE, OUTPUT);
  // ... TFLM Init code from Week 3 ...
}

void loop() {
  // 1. Read Sensor
  // 2. Buffer 2 Seconds of data
  // 3. Normalize
  // 4. Invoke()
  
  float* results = interpreter->output(0)->data.f;
  
  // Results: [Idle, Circle, Z]
  if (results[1] > 0.85) { 
    // CIRCLE -> BLUE
    digitalWrite(LED_BLUE, HIGH);
    digitalWrite(LED_RED, LOW);
  } else if (results[2] > 0.85) {
    // Z-SHAPE -> RED
    digitalWrite(LED_BLUE, LOW);
    digitalWrite(LED_RED, HIGH);
  } else {
    // IDLE -> OFF
    digitalWrite(LED_BLUE, LOW);
    digitalWrite(LED_RED, LOW);
  }
}
`,language:"cpp",title:"magic_wand.cpp"})]}),t.jsxs("section",{className:"resources-section animate-fade-in",children:[t.jsx("h2",{children:"🎓 Essential TinyML Resources"}),t.jsxs("div",{className:"resources-grid",children:[t.jsx(ne,{type:"book",title:"TinyML (O'Reilly)",author:"Pete Warden & Daniel Situnayake",description:"The core text for this entire phase. Must-read for career professionals.",url:"https://tinymlbook.com/"}),t.jsx(ne,{type:"video",title:"Shawn Hymel TinyML Series",author:"DigiKey",description:"The gold standard video series. Covers everything from data to deployment.",url:"https://youtube.com/playlist?list=PL_m_yS06YfVfNqYhNo3_x5R7zM1n_kP7Y"}),t.jsx(ne,{type:"link",title:"Edge Impulse",description:"Professional TinyML platform. Automates the pipeline. Keyword for recruiters.",url:"https://edgeimpulse.com/"})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"🏁 Phase 3 Graduation"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"End-to-End"}),t.jsx("span",{children:"Workflow"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Real-Time"}),t.jsx("span",{children:"Inference"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Hired!"}),t.jsx("span",{children:"Ready"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase3/week3",className:"btn btn-secondary",children:"← Week 3 Review"}),t.jsx($,{to:"/phase3",className:"btn btn-primary",children:"Course Completed! 🎉"})]})]})]}),bj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge",children:"Phase 1"}),t.jsx("h1",{children:"Embedded C Foundations"}),t.jsx("p",{className:"week-subtitle",children:"Master the language of hardware. From bit manipulation to pointers and state machines."}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"⏱️ 4 Weeks"}),t.jsx("span",{className:"meta-item",children:"🛠️ 4 Projects"}),t.jsx("span",{className:"meta-item",children:"✅ Complete"})]})]}),t.jsxs("section",{className:"overview-grid animate-fade-in animate-delay-1",children:[t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 1: Data Types & Bits"}),t.jsx("span",{className:"status-badge completed",children:"Completed"})]}),t.jsx("p",{children:"Learn why `int` is dangerous and `uint8_t` is your friend. Master bitwise logic to control individual hardware pins."}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"Fixed-width Integers"}),t.jsx("li",{children:"Bitwise AND, OR, XOR"}),t.jsx("li",{children:"Bit Masks & Shifting"})]}),t.jsx($,{to:"/phase1/week1",className:"btn btn-secondary full-width",children:"View Week 1 →"})]}),t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 2: Pointers & Memory"}),t.jsx("span",{className:"status-badge completed",children:"Completed"})]}),t.jsx("p",{children:"Demystify pointers, arrays, and memory management. Learn to handle data buffers efficiently for AI."}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"Pointer Arithmetic"}),t.jsx("li",{children:"Arrays as Pointers"}),t.jsx("li",{children:"Void Pointers & Callbacks"})]}),t.jsx($,{to:"/phase1/week2",className:"btn btn-secondary full-width",children:"View Week 2 →"})]}),t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 3: Structs & Hardware"}),t.jsx("span",{className:"status-badge completed",children:"Completed"})]}),t.jsx("p",{children:"Structure your data to match hardware registers. Understand `volatile` and memory padding."}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"Structs & Padding"}),t.jsx("li",{children:"Unions & Bit Fields"}),t.jsx("li",{children:"Volatile & Const"})]}),t.jsx($,{to:"/phase1/week3",className:"btn btn-secondary full-width",children:"View Week 3 →"})]}),t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 4: Integration"}),t.jsx("span",{className:"status-badge completed",children:"Completed"})]}),t.jsx("p",{children:"Bring it all together with State Machines and hardware simulation on Wokwi."}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"Finite State Machines"}),t.jsx("li",{children:"Interrupts"}),t.jsx("li",{children:"Modular Code (.h/.c)"})]}),t.jsx($,{to:"/phase1/week4",className:"btn btn-secondary full-width",children:"View Week 4 →"})]})]}),t.jsxs("section",{className:"project-showcase glass-card animate-fade-in animate-delay-2",style:{marginTop:"2rem"},children:[t.jsx("h3",{children:"🚀 Final Project: Smart Security System"}),t.jsx("p",{children:"A fully simulated security system using ESP32, State Machines, and Non-blocking I/O. Integrates all concepts from Phase 1."}),t.jsx($,{to:"/phase1/week4",className:"btn btn-primary",children:"View Project Details"})]})]}),Nj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-2",children:"Phase 2"}),t.jsx("h1",{children:"Modern C++ for Embedded"}),t.jsx("p",{className:"week-subtitle",children:"Write cleaner, safer, and more abstraction-friendly code without sacrificing performance."}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"⏱️ 4 Weeks"}),t.jsx("span",{className:"meta-item",children:"🛠️ 4 Projects"}),t.jsx("span",{className:"meta-item",children:"🚧 In Progress"})]})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"🧠 Why Modern C++?"}),t.jsxs("p",{children:["As embedded systems grow complex (AI, WiFi, Displays), pure C becomes unmanageable.",t.jsx("strong",{children:'"Embedded C++"'})," (or C+Classes) gives us zero-cost abstractions: encapsulating hardware registers in classes and managing resources automatically with RAII."]})]}),t.jsxs("section",{className:"overview-grid animate-fade-in animate-delay-2",style:{marginTop:"2rem"},children:[t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 1: Classes & Objects"}),t.jsx("span",{className:"status-badge completed",children:"Completed"})]}),t.jsx("p",{children:"Move from Structs to Classes. Encapsulate hardware (GPIOs, LEDs) into reusable objects."}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"Encapsulation (private/public)"}),t.jsx("li",{children:"Constructors & Init Lists"}),t.jsx("li",{children:"Destructors (RAII)"})]}),t.jsx($,{to:"/phase2/week1",className:"btn btn-secondary full-width",children:"View Week 1 →"})]}),t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 2: Memory & References"}),t.jsx("span",{className:"status-badge completed",children:"Completed"})]}),t.jsx("p",{children:"Stop using raw pointers. Use References and Const References for safe, zero-copy data passing."}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"References vs Pointers"}),t.jsx("li",{children:"Const Correctness"}),t.jsx("li",{children:"Stack vs Heap"})]}),t.jsx($,{to:"/phase2/week2",className:"btn btn-secondary full-width",children:"View Week 2 →"})]}),t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 3: Templates"}),t.jsx("span",{className:"status-badge completed",children:"Completed"})]}),t.jsx("p",{children:"Write generic code that works for any data type (int, float) or hardware pin."}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"Function Templates"}),t.jsx("li",{children:"Class Templates"}),t.jsx("li",{children:"Hardware Abstraction"})]}),t.jsx($,{to:"/phase2/week3",className:"btn btn-secondary full-width",children:"View Week 3 →"})]}),t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 4: STL & Modern C++"}),t.jsx("span",{className:"status-badge active_status",children:"Current"})]}),t.jsx("p",{children:'Build a complete "Neural Network Inference Engine" using all C++ concepts.'}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"std::array, std::algorithm"}),t.jsx("li",{children:"Lambdas & Auto"}),t.jsx("li",{children:"Final Project"})]}),t.jsx($,{to:"/phase2/week4",className:"btn btn-primary full-width",children:"Continue Week 4 →"})]})]})]}),Sj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-3",children:"Phase 3"}),t.jsx("h1",{children:"The TinyML Integration"}),t.jsx("p",{className:"week-subtitle",children:'Where Software Meets Hardware. Build the "End-to-End" Pipeline.'}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"⏱️ 4 Weeks"}),t.jsx("span",{className:"meta-item",children:"🔌 ESP32 / Wokwi"}),t.jsx("span",{className:"meta-item",children:"🤖 Real AI"})]})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"🔌 Software Meets Hardware"}),t.jsx("p",{children:"You know C. You know C++. Now we connect it to the real world. In this phase, we will collect data from sensors, clean it with DSP, and eventually run the same Neural Networks you use in Python, but on a $5 chip."}),t.jsxs("div",{className:"hardware-list",style:{marginTop:"1rem",padding:"1rem",background:"rgba(255,255,255,0.05)",borderRadius:"8px"},children:[t.jsx("strong",{children:"Hardware Required:"}),t.jsxs("ul",{children:[t.jsx("li",{children:"ESP32 Development Board"}),t.jsx("li",{children:"MPU6050 (Accelerometer) or INMP441 (Microphone)"}),t.jsx("li",{children:"(Optional) Wokwi Simulator if hardware unavailable"})]})]})]}),t.jsxs("section",{className:"overview-grid animate-fade-in animate-delay-2",style:{marginTop:"2rem"},children:[t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 1: Sensors & DSP"}),t.jsx("span",{className:"status-badge completed",children:"Completed"})]}),t.jsx("p",{children:'The "Ears" of AI. Extract clean data using I2C/SPI and Signal Processing.'}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"I2C & SPI Drivers"}),t.jsx("li",{children:"Circular Buffers"}),t.jsx("li",{children:"FFT & Filtering"})]}),t.jsx($,{to:"/phase3/week1",className:"btn btn-secondary full-width",children:"View Week 1 →"})]}),t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 2: Data & Models"}),t.jsx("span",{className:"status-badge completed",children:"Completed"})]}),t.jsx("p",{children:'Building the "Dataset". Automate data capturing for training.'}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"TFLite Converter"}),t.jsx("li",{children:"Quantization (Int8)"}),t.jsx("li",{children:"Netron & xxd"})]}),t.jsx($,{to:"/phase3/week2",className:"btn btn-secondary full-width",children:"View Week 2 →"})]}),t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 3: Inference Engine"}),t.jsx("span",{className:"status-badge completed",children:"Completed"})]}),t.jsx("p",{children:"Train in Python, Run in C++."}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"TFLite for Microcontrollers"}),t.jsx("li",{children:"Tensor Arena & Ops"}),t.jsx("li",{children:"Interpreter Invoke"})]}),t.jsx($,{to:"/phase3/week3",className:"btn btn-secondary full-width",children:"View Week 3 →"})]}),t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 4: Final Product"}),t.jsx("span",{className:"status-badge active_status",children:"Current"})]}),t.jsx("p",{children:'The "Magic Wand". A gesture recognition device.'}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"End-to-End Pipeline"}),t.jsx("li",{children:"Optimization"}),t.jsx("li",{children:"Power Management"})]}),t.jsx($,{to:"/phase3/week4",className:"btn btn-primary full-width",children:"Start Week 4 →"})]})]})]}),wj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-4",children:"Phase 4"}),t.jsx("h1",{children:"Safe Edge AI with Rust"}),t.jsx("p",{className:"week-subtitle",children:"The Modern Standard for Mission-Critical AI. Mathematical Safety Meets High-Performance."}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"⏱️ 4 Weeks"}),t.jsx("span",{className:"meta-item",children:"🦀 Memory Safety"}),t.jsx("span",{className:"meta-item",children:"⚡ Zero-Cost Abstractions"})]})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"🦀 Why Rust for Edge AI?"}),t.jsxs("p",{children:["You've mastered C and C++. You've seen the power (and the danger). 95% of today's Edge AI is C++, but the future belongs to Rust. In industries like ",t.jsx("strong",{children:"Automotive"})," and ",t.jsx("strong",{children:"Aerospace"}),", memory corruption is not just a bug—it's a safety hazard. Rust makes segfaults and data races mathematically impossible."]}),t.jsxs("div",{className:"hardware-list",style:{marginTop:"1rem",padding:"1rem",background:"rgba(255,255,255,0.05)",borderRadius:"8px"},children:[t.jsx("strong",{children:"Hardware Recommendation:"}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("strong",{children:"ESP32-C3 (RISC-V)"}),": The Golden Standard for Rust on ESP."]}),t.jsx("li",{children:"Classic ESP32: Works, but setup is slightly more complex."})]})]})]}),t.jsxs("section",{className:"overview-grid animate-fade-in animate-delay-2",style:{marginTop:"2rem"},children:[t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 1: Rewiring Your Brain"}),t.jsx("span",{className:"status-badge active_status",children:"Current"})]}),t.jsx("p",{children:"Forget pointers. Learn Ownership, Borrowing, and the Lifetimes that keep your code safe."}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"Ownership & Borrowing"}),t.jsx("li",{children:"Option & Result (No Nulls)"}),t.jsx("li",{children:"Functional Iterators"})]}),t.jsx($,{to:"/phase4/week1",className:"btn btn-primary full-width",children:"Start Week 1 →"})]}),t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 2: Embedded Rust"}),t.jsx("span",{className:"status-badge available",children:"Available"})]}),t.jsxs("p",{children:["Living without an OS. Mastering ",t.jsx("code",{children:"no_std"}),", HALs, and Async with Embassy."]}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"no_std Environment"}),t.jsx("li",{children:"Hardware Abstraction Layers"}),t.jsx("li",{children:"Async/Await on Chips"})]}),t.jsx($,{to:"/phase4/week2",className:"btn btn-secondary full-width",children:"Start Week 2 →"})]}),t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 3: FFI (Talking to C++)"}),t.jsx("span",{className:"status-badge available",children:"Available"})]}),t.jsx("p",{children:"The Bridge. Wrapping legacy C++ TFLite libraries in safe Rust interfaces."}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"Unsafe Rust"}),t.jsx("li",{children:"Bindgen & cc Crate"}),t.jsx("li",{children:"C-ABI Interface"})]}),t.jsx($,{to:"/phase4/week3",className:"btn btn-secondary full-width",children:"Start Week 3 →"})]}),t.jsxs("div",{className:"overview-card glass-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsx("h3",{children:"Week 4: Native Rust AI"}),t.jsx("span",{className:"status-badge available",children:"Available"})]}),t.jsx("p",{children:"The Pure Rust Future. Running ONNX models directly using Tract and Burn."}),t.jsxs("ul",{className:"concepts-list",children:[t.jsx("li",{children:"ONNX Format"}),t.jsx("li",{children:"Tract Inference Engine"}),t.jsx("li",{children:"Size Optimization"})]}),t.jsx($,{to:"/phase4/week4",className:"btn btn-secondary full-width",children:"Start Week 4 →"})]})]})]}),Tj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-4",children:"Phase 4 • Week 1"}),t.jsx("h1",{children:"Rewiring Your Brain"}),t.jsx("p",{className:"week-subtitle",children:"Learning to collaborate with the Borrow Checker. Safety by Design."}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"Ownership"}),t.jsx("span",{className:"meta-item",children:"Functional Style"})]}),t.jsx($,{to:"/phase4",className:"back-link",children:"← Back to Phase 4 Overview"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"🧠 The Rust Mindset"}),t.jsxs("p",{children:["In C++, memory is a wild west. In Rust, memory has a ",t.jsx("strong",{children:"Sheriff"}),": The Borrow Checker. You cannot write Rust like C++. If you try to share pointers and mutate data without explicit rules, the compiler will stop you before you even flash the chip.",t.jsx("br",{}),t.jsx("strong",{children:"This is frustrating at first, but it is the secret to zero-crash firmware."})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1-2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Ownership & Syntax"}),t.jsx("p",{children:"Mon/Tue — The Rules of the Game"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Ownership Rules"}),t.jsxs("ol",{children:[t.jsxs("li",{children:["Each value in Rust has a variable that’s called its ",t.jsx("strong",{children:"owner"}),"."]}),t.jsxs("li",{children:["There can only be ",t.jsx("strong",{children:"one owner"})," at a time."]}),t.jsx("li",{children:"When the owner goes out of scope, the value will be dropped."})]})]}),t.jsx(W,{code:`// 🦀 Day 2: The Borrow Checker
fn main() {
    let s1 = String::from("hello");
    
    // Ownership is MOVED to s2. s1 is now invalid!
    let s2 = s1; 
    
    // println!("{}", s1); // ❌ ERROR: borrow of moved value: \`s1\`

    let s3 = s2.clone(); // Deep copy
    println!("s2: {}, s3: {}", s2, s3); // ✅ Works
    
    // BORROWING (References)
    let len = calculate_length(&s2); // Pass by reference
    println!("The length of '{}' is {}.", s2, len); // ✅ s2 still valid
}

fn calculate_length(s: &String) -> usize {
    s.len()
}
`,language:"rust",title:"ownership.rs"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Resources"}),t.jsx("div",{className:"resources-grid",children:t.jsx(ne,{type:"book",title:"The Rust Book - Ch 4",author:"Rust Team",description:"The definitive guide to Ownership and Borrowing.",url:"https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html"})})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3-4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Enums & Error Handling"}),t.jsx("p",{children:"Wed/Thu — No More Segfaults"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"The Power of Enums"}),t.jsxs("p",{children:["In C++, Enums are just numbers. In Rust, they are ",t.jsx("strong",{children:"Algebraic Data Types"}),"—they can hold data. Combine this with ",t.jsx("code",{children:"match"}),", and you have a type-safe way to handle sensor states."]})]}),t.jsx(W,{code:`// 🦀 Day 3: Enums with Data
enum SensorOutput {
    Temperature(f32),
    Humidity(f32),
    Status(bool),
}

fn process_sensor(output: SensorOutput) {
    match output {
        SensorOutput::Temperature(t) => println!("Temp: {}°C", t),
        SensorOutput::Humidity(h) => println!("Humidity: {}%", h),
        SensorOutput::Status(s) => println!("System OK: {}", s),
    }
}
`,language:"rust",title:"enums.rs"}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"No NULLs allowed"}),t.jsxs("p",{children:["Rust completely removes ",t.jsx("code",{children:"NULL"}),". Instead, it uses ",t.jsx("code",{children:"Option<T>"}),". If a sensor might fail, it returns ",t.jsx("code",{children:"None"}),". You are ",t.jsx("strong",{children:"forced"})," to handle the error."]})]}),t.jsx(W,{code:`// 🦀 Day 4: Error Handling
fn read_sensor_data(id: u32) -> Option<f32> {
    if id > 10 {
        None // "Null" equivalent
    } else {
        Some(25.5)
    }
}

fn main() {
    let data = read_sensor_data(5);
    
    match data {
        Some(val) => println!("Sensor read: {}", val),
        None => println!("Sensor error: No value found"),
    }
    
    // Or use the "safe" unwrap
    let safe_val = data.unwrap_or(0.0);
}
`,language:"rust",title:"error_handling.rs"})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"5-6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Weekly Project: CLI Data Processor"}),t.jsx("p",{children:"Fri/Sat — Functional Mastery"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"📊 The Goal"}),t.jsxs("p",{children:["Process sensor data without using a single ",t.jsx("code",{children:"for"})," loop. Master Rust's functional approach using Iterators, Closures, and Filters."]}),t.jsx("div",{className:"project-specs",children:t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Requirements"}),t.jsxs("ul",{children:[t.jsxs("li",{children:["✨ Use ",t.jsx("code",{children:"struct SensorReading"})]}),t.jsx("li",{children:"✨ Filter out invalid data (< 0.0)"}),t.jsxs("li",{children:["✨ Transform values using ",t.jsx("code",{children:".map()"})]}),t.jsx("li",{children:"✨ Collect results into a new Vector"})]})]})})]}),t.jsx(W,{code:`// 🦀 Week 1 Project: Functional Data Processor
struct SensorReading {
    id: u32,
    value: f32,
}

fn main() {
    let readings = vec![
        SensorReading { id: 1, value: 10.5 },
        SensorReading { id: 2, value: -1.0 },
        SensorReading { id: 3, value: 22.3 },
    ];

    // Functional style: No for loops!
    let processed: Vec<f32> = readings.iter()
        .filter(|r| r.value >= 0.0)    // Remove negatives
        .map(|r| r.value * 2.0)        // Double values
        .collect();

    println!("Processed readings: {:?}", processed);
}
`,language:"rust",title:"processor.rs"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Review & Rustlings"}),t.jsx("p",{children:"Sunday — Practice makes Permanent"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("p",{children:"Concepts to review:"}),t.jsxs("ul",{children:[t.jsx("li",{children:"Mutable vs Immutable Borrows"}),t.jsxs("li",{children:["The ",t.jsx("code",{children:"derive"})," macro"]}),t.jsx("li",{children:"Iterators and Lazy Evaluation"})]})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Week 1 Summary"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Safe"}),t.jsx("span",{children:"Memory"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"0"}),t.jsx("span",{children:"NullPtrs"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Match"}),t.jsx("span",{children:"Logic"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase4",className:"btn btn-secondary",children:"← Overview"}),t.jsx($,{to:"/phase4/week2",className:"btn btn-primary",children:"Week 2: Embedded Rust →"})]})]})]}),Ej=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-4",children:"Phase 4 • Week 2"}),t.jsx("h1",{children:"Embedded Rust (no_std)"}),t.jsx("p",{className:"week-subtitle",children:"Bare Metal Safety. No OS, No Nulls, No Data Races."}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"no_std"}),t.jsx("span",{className:"meta-item",children:"HAL & PAC"})]}),t.jsx($,{to:"/phase4",className:"back-link",children:"← Back to Phase 4 Overview"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"🚫 The no_std World"}),t.jsxs("p",{children:["Most Rust code uses the standard library (",t.jsx("code",{children:"std"}),"), which requires an OS (Linux/Windows). On the ESP32, we have no OS. We use ",t.jsx("code",{children:"#![no_std]"}),". This means no ",t.jsx("code",{children:"HashMap"}),", no ",t.jsx("code",{children:"String"})," (unless we use an allocator), and no ",t.jsx("code",{children:"File"}),".",t.jsx("br",{}),t.jsx("strong",{children:"But we gain absolute control and safety."})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1-2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Setup & GPIO"}),t.jsx("p",{children:"Mon/Tue — Taking Control"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"The Peripheral Singleton"}),t.jsxs("p",{children:["In C, anyone can write to a register. In Rust, peripherals are ",t.jsx("strong",{children:"Singletons"}),". You must ",t.jsx("code",{children:"take()"})," them. Once you have the GPIO pin, no other part of the code can control it accidentally."]})]}),t.jsx(W,{code:`# 🦀 Day 1: The Rustup Toolchain
# 1. Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# 2. ESP32 Special Requirements
cargo install espup
cargo install ldproxy
espup install

# 3. Generate Template
cargo generate esp-rs/esp-template
`,language:"bash",title:"setup.sh"}),t.jsx(W,{code:`// 🦀 Day 2: GPIO Ownership
use esp_hal::{peripherals::Peripherals, gpio::Io, prelude::*};

#[entry]
fn main() -> ! {
    let peripherals = Peripherals::take();
    let io = Io::new(peripherals.GPIO, peripherals.IO_MUX);
    
    // TAKE OWNERSHIP of Pin 2
    let mut led = io.pins.gpio2.into_push_pull_output();
    
    // ❌ Error: peripherals.GPIO moved. Cannot call again!
    // let p2 = Peripherals::take(); 

    loop {
        led.toggle().unwrap();
        delay(1000);
    }
}
`,language:"rust",title:"blinky.rs"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3-4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"I2C & Embassy"}),t.jsx("p",{children:"Wed/Thu — The Fast Path"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Async on Bare Metal"}),t.jsxs("p",{children:[t.jsx("strong",{children:"Embassy"})," is the game changer. It allows you to use ",t.jsx("code",{children:"async/await"}),' on microcontrollers. Instead of complex state machines or busy-waiting, the CPU "sleeps" until the sensor is ready.']})]}),t.jsx(W,{code:`// 🦀 Day 4: Embassy (Async Rust)
// Looks like JavaScript, performs like C.

#[embassy_executor::task]
async fn blinky(mut led: AnyPin) {
    loop {
        led.set_high();
        Timer::after(Duration::from_millis(500)).await;
        led.set_low();
        Timer::after(Duration::from_millis(500)).await;
    }
}

#[embassy_executor::main]
async fn main(spawner: Spawner) {
    // ... init HAL ...
    spawner.spawn(blinky(led)).unwrap();
}
`,language:"rust",title:"async_blinky.rs"})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"5-6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Weekly Project: Safe Sensor Monitor"}),t.jsx("p",{children:"Fri/Sat — Real Hardware"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🌡️ The Goal"}),t.jsxs("p",{children:["Read the MPU6050 Accelerometer via I2C. If the I2C bus crashes (common in embedded), use Rust's ",t.jsx("code",{children:"Result"})," to catch the error and blink an SOS pattern instead of freezing."]}),t.jsx("div",{className:"project-specs",children:t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Requirements"}),t.jsxs("ul",{children:[t.jsxs("li",{children:["✨ Init ",t.jsx("code",{children:"esp-hal"})," I2C"]}),t.jsx("li",{children:"✨ Read Accel data strictly"}),t.jsxs("li",{children:["✨ Match on ",t.jsx("code",{children:"Result<T, E>"})]}),t.jsx("li",{children:"✨ Pattern-based LED feedback"})]})]})})]}),t.jsx(W,{code:`// 🦀 Week 2 Project: Safe Sensor Monitor
#[entry]
fn main() -> ! {
    let peripherals = Peripherals::take();
    let i2c = I2c::new(peripherals.I2C0, ...);

    loop {
        let data = i2c.read_mpu6050();
        
        match data {
            Ok(accel) if accel > 1.0 => led.set_high(),
            Ok(_) => led.set_low(),
            Err(_) => {
                // I2C Crash? Blink SOS.
                blink_sos(&mut led);
            }
        }
    }
}
`,language:"rust",title:"monitor.rs"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Review"}),t.jsx("p",{children:"Sunday — Panic Handlers"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("p",{children:"What happens when things go wrong?"}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:"panic-halt"}),": Stop everything."]}),t.jsxs("li",{children:[t.jsx("code",{children:"panic-probe"}),": Print error to console."]}),t.jsxs("li",{children:["The ",t.jsx("code",{children:"#[entry]"})," macro."]})]})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Week 2 Summary"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Async"}),t.jsx("span",{children:"Embassy"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Hardware"}),t.jsx("span",{children:"Safe"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"0"}),t.jsx("span",{children:"DataRaces"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase4/week1",className:"btn btn-secondary",children:"← Week 1"}),t.jsx($,{to:"/phase4/week3",className:"btn btn-primary",children:"Week 3: FFI →"})]})]})]}),Aj=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-4",children:"Phase 4 • Week 3"}),t.jsx("h1",{children:"FFI (Talking to C++)"}),t.jsx("p",{className:"week-subtitle",children:"The Bridge. Integrating 30 years of C++ AI libraries into modern Rust."}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"unsafe "}),t.jsx("span",{className:"meta-item",children:"Bindgen"})]}),t.jsx($,{to:"/phase4",className:"back-link",children:"← Back to Phase 4 Overview"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"🌉 Why Bridge?"}),t.jsxs("p",{children:["Rust is the future, but C++ is the present. TensorFlow Lite Micro is written in C++. Most hardware vendors provide C drivers. Mastering ",t.jsx("strong",{children:"Foreign Function Interface (FFI)"})," is how you use the best of both worlds. You write your logic in safe Rust, and call optimized C/C++ math kernels when needed."]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1-2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Unsafe & Linking"}),t.jsx("p",{children:"Mon/Tue — Removing the Training Wheels"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsxs("h4",{children:["The unsafe "," Block"]}),t.jsxs("p",{children:['In C, every line is "unsafe". In Rust, unsafe code is isolated. Inside an ',t.jsx("code",{children:"unsafe"})," block, you can dereference raw pointers and call external functions. Cargo uses a ",t.jsx("code",{children:"build.rs"})," script to compile C files and link them automatically."]})]}),t.jsx(W,{code:`// 🦀 Day 1: The "Unsafe" Escape Hatch
fn main() {
    let mut num = 5;

    // Create raw pointers (Safe)
    let r1 = &num as *const i32;
    let r2 = &mut num as *mut i32;

    // Accessing them is UNSAFE
    unsafe {
        println!("r1 is: {}", *r1);
        *r2 = 10;
        println!("r2 modified num to: {}", num);
    }
}
`,language:"rust",title:"pointers.rs"}),t.jsx(W,{code:`// 🦀 Day 2: build.rs
// Tell Cargo to compile our C/C++ code.

fn main() {
    cc::Build::new()
        .file("src/c_code/dsp.c")
        .compile("dsp_lib");
}
`,language:"rust",title:"build.rs"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3-4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Bindgen & Wrappers"}),t.jsx("p",{children:"Wed/Thu — Automatic Automation"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"No Manual Bindings"}),t.jsxs("p",{children:["Don't write ",t.jsx("code",{children:'extern "C"'})," for 1000 functions. Use ",t.jsx("strong",{children:"Bindgen"}),". It reads your C header file (",t.jsx("code",{children:".h"}),") and generates the Rust equivalent automatically."]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Resources"}),t.jsx("div",{className:"resources-grid",children:t.jsx(ne,{type:"link",title:"Rust Bindgen User Guide",description:"Automatically generate Rust FFI bindings to C and C++ libraries.",url:"https://rust-lang.github.io/rust-bindgen/"})})]}),t.jsx(W,{code:`// 🦀 Day 4: The C Wrapper Strategy
// Rust doesn't speak C++ Classes. 
// We must expose them as C functions.

/* C++: 
class AIModel {
  public: void run();
}; 
*/

/* C Wrapper:
extern "C" {
  void* create_model() { return new AIModel(); }
  void run_model(void* ptr) { static_cast<AIModel*>(ptr)->run(); }
}
*/

// Rust:
extern "C" {
    fn create_model() -> *mut c_void;
    fn run_model(ptr: *mut c_void);
}
`,language:"rust",title:"wrapper.rs"})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"5-6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Weekly Project: The Hybrid Runner"}),t.jsx("p",{children:"Fri/Sat — Crossing the Border"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"⚙️ The Goal"}),t.jsx("p",{children:"Write a high-performance Moving Average filter in C. Compile it within your Cargo project and call it from Rust. This simulates the workflow of passing sensor data to a TFLite C++ engine."}),t.jsx("div",{className:"project-specs",children:t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Requirements"}),t.jsxs("ul",{children:[t.jsxs("li",{children:["✨ Write ",t.jsx("code",{children:"dsp.c"})," math kernel"]}),t.jsxs("li",{children:["✨ Configure ",t.jsx("code",{children:"build.rs"})," with ",t.jsx("code",{children:"cc"})," crate"]}),t.jsxs("li",{children:["✨ Use ",t.jsx("code",{children:"unsafe"})," to pass pointers"]}),t.jsx("li",{children:"✨ Verify results in Rust console"})]})]})})]}),t.jsx(W,{code:`// 🦀 Week 3 Project: The Hybrid Runner
extern "C" {
    // Calling our C Moving Average kernel
    fn dsp_process(input: *const f32, output: *mut f32, len: i32);
}

fn main() {
    let sensor_data = vec![1.0, 2.0, 3.0, 4.0, 5.0];
    let mut result = vec![0.0; 5];

    unsafe {
        dsp_process(
            sensor_data.as_ptr(),
            result.as_mut_ptr(),
            5
        );
    }

    println!("C-processed data: {:?}", result);
}
`,language:"rust",title:"main.rs"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number rest",children:"7"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Review"}),t.jsx("p",{children:"Sunday — C ABI & Pointers"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("p",{children:"Key takeaways:"}),t.jsxs("ul",{children:[t.jsxs("li",{children:[t.jsx("code",{children:'extern "C"'})," for ABI compatibility."]}),t.jsxs("li",{children:[t.jsx("code",{children:"*const T"})," and ",t.jsx("code",{children:"*mut T"})," raw pointers."]}),t.jsxs("li",{children:["The ",t.jsx("code",{children:"libc"})," crate for C types."]})]})]})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"📊 Week 3 Summary"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Pure"}),t.jsx("span",{children:"Rust UI"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Fast"}),t.jsx("span",{children:"C Engine"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Safe"}),t.jsx("span",{children:"Wrapped"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase4/week2",className:"btn btn-secondary",children:"← Week 2"}),t.jsx($,{to:"/phase4/week4",className:"btn btn-primary",children:"Week 4: Pure AI →"})]})]})]}),_j=()=>t.jsxs("main",{className:"main-content week-page",children:[t.jsxs("header",{className:"week-header animate-fade-in",children:[t.jsx("div",{className:"week-badge phase-4",children:"Phase 4 • Week 4"}),t.jsx("h1",{children:"Native Rust AI"}),t.jsx("p",{className:"week-subtitle",children:"The Holy Grail. Zero-dependency, crash-proof, pure Rust inference."}),t.jsxs("div",{className:"week-meta",children:[t.jsx("span",{className:"meta-item",children:"📅 7 Days"}),t.jsx("span",{className:"meta-item",children:"ONNX"}),t.jsx("span",{className:"meta-item",children:"Tract / Burn"})]}),t.jsx($,{to:"/phase4",className:"back-link",children:"← Back to Phase 4 Overview"})]}),t.jsxs("section",{className:"why-section glass-card animate-fade-in animate-delay-1",children:[t.jsx("h3",{children:"💎 The Pure Rust Vision"}),t.jsxs("p",{children:['Wrapping C++ is a temporary bridge. The "Final Boss" of this course is running AI directly in Rust. Using the ',t.jsx("strong",{children:"ONNX"})," format, we can train in Python and deployment in Rust using ",t.jsx("code",{children:"Tract"})," (for CPU) or ",t.jsx("code",{children:"Burn"})," (for GPU/NPU). No C compiler required. No linking errors. Just pure, safe binary."]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"1-2"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"ONNX & Tract"}),t.jsx("p",{children:"Mon/Tue — The Universal Format"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Why ONNX?"}),t.jsxs("p",{children:["Open Neural Network Exchange (ONNX) is supported by every major AI framework. In Rust, ",t.jsx("strong",{children:"Tract"})," is the most mature engine for running these models on CPUs (including ARM/RISC-V)."]})]}),t.jsx(W,{code:`# 🐍 Day 1: Exporting to ONNX (Python)
import torch

class SimpleModel(torch.nn.Module):
    def __init__(self):
        super().__init__()
        self.fc = torch.nn.Linear(1, 1)
    def forward(self, x):
        return self.fc(x)

model = SimpleModel()
dummy_input = torch.randn(1, 1)

# Export to ONNX
torch.onnx.export(model, dummy_input, "sine_model.onnx")
print("Model saved as sine_model.onnx")
`,language:"python",title:"export.py"}),t.jsx(W,{code:`// 🦀 Day 2: Inference with Tract (Pure Rust)
use tract_onnx::prelude::*;

fn main() -> TractResult<()> {
    // 1. Load Model
    let model = tract_onnx::onnx()
        .model_for_path("model.onnx")?
        .into_runnable()?;

    // 2. Prepare Input
    let input = tensor1(&[1.57f32]); // Pi/2

    // 3. Run Inference
    let result = model.run(tvec!(input))?;
    
    // 4. Read Output
    let prediction: f32 = result[0].to_scalar()?;
    println!("Res: {}", prediction);
    
    Ok(())
}
`,language:"rust",title:"inference.rs"})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"3-4"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Burn & Embeddings"}),t.jsx("p",{children:"Wed/Thu — Deep Learning native"})]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"Embedding the Model"}),t.jsxs("p",{children:["Since there is no hard drive on the ESP32, we use the ",t.jsx("code",{children:"include_bytes!()"})," macro to bake the entire AI model directly into the binary's ",t.jsx("code",{children:".rodata"})," section."]})]}),t.jsxs("div",{className:"content-block",children:[t.jsx("h4",{children:"📚 Resources"}),t.jsx("div",{className:"resources-grid",children:t.jsx(ne,{type:"link",title:"Burn - no_std guide",description:"Deep learning in Rust that can run on any device.",url:"https://burn.dev/docs/burn/"})})]})]}),t.jsxs("section",{className:"day-section animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number",children:"5"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Optimization"}),t.jsx("p",{children:"Friday — Trimming the Fat"})]})]}),t.jsx("div",{className:"content-block",children:t.jsx("p",{children:"Rust binaries can be large by default. For a 400KB ESP32, we must strip symbols and use LTO (Link Time Optimization) to keep our AI small and fast."})}),t.jsx(W,{code:`# 🦀 Day 5: Optimizing for Size (Cargo.toml)
[profile.release]
opt-level = "z"     # Optimize for size
lto = true          # Link Time Optimization
codegen-units = 1   # Slow but small
panic = "abort"     # Remove unwinding code
strip = true        # Remove symbols
`,language:"toml",title:"Cargo.toml"})]}),t.jsxs("section",{className:"day-section project-day animate-fade-in",children:[t.jsxs("div",{className:"day-header",children:[t.jsx("div",{className:"day-number project",children:"6"}),t.jsxs("div",{className:"day-title",children:[t.jsx("h3",{children:"Grand Project: The Rust AI Sentinel"}),t.jsx("p",{children:"Saturday — The Graduation Project"})]})]}),t.jsxs("div",{className:"project-card",children:[t.jsx("h4",{children:"🛡️ The Goal"}),t.jsxs("p",{children:["Build a crash-proof monitoring device. Use ",t.jsx("strong",{children:"Embassy"})," for an async loop that waits for a button press, reads a sensor, and runs a pure-Rust/Hybrid AI model to detect anomalies."]}),t.jsx("div",{className:"project-specs",children:t.jsxs("div",{className:"spec-card",children:[t.jsx("h5",{children:"Requirements"}),t.jsxs("ul",{children:[t.jsxs("li",{children:["✨ Native Rust ",t.jsx("code",{children:"#[entry]"})]}),t.jsx("li",{children:"✨ Async Button/Sensor Loop"}),t.jsxs("li",{children:["✨ Model Inference with ",t.jsx("code",{children:"match"})]}),t.jsx("li",{children:"✨ Release Profile Optimization"})]})]})})]}),t.jsx(W,{code:`// 🦀 Week 4 Grand Project: The Rust AI Sentinel
#[embassy_executor::main]
async fn main(spawner: Spawner) {
    let p = embassy_esp32::init(Default::default());
    
    // 1. Static Model
    let model_bytes = include_bytes!("model.onnx");
    
    loop {
        // 2. Async GPIO Wait
        button.wait_for_low().await;
        
        // 3. Read Sensor
        let data = sensor.read().await;
        
        // 4. Safe Inference
        match model.run(data) {
            Ok(prediction) if prediction > 0.5 => {
                led.set_high(); // Sentinel Alert!
            }
            Ok(_) => led.set_low(),
            Err(e) => println!("AI Error: {:?}", e),
        }
    }
}
`,language:"rust",title:"sentinel.rs"})]}),t.jsxs("section",{className:"week-summary glass-card animate-fade-in",children:[t.jsx("h3",{children:"🏁 Final Course Summary"}),t.jsxs("div",{className:"summary-grid",children:[t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"12"}),t.jsx("span",{children:"Weeks"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"3"}),t.jsx("span",{children:"Languages"})]}),t.jsxs("div",{className:"summary-item",children:[t.jsx("span",{className:"summary-number",children:"Pure"}),t.jsx("span",{children:"Safety"})]})]}),t.jsxs("div",{className:"nav-buttons",style:{marginTop:"var(--space-xl)"},children:[t.jsx($,{to:"/phase4/week3",className:"btn btn-secondary",children:"← Week 3"}),t.jsx($,{to:"/",className:"btn btn-primary",children:"Go to Home 🎉"})]})]})]});function Cj(){const[r,o]=z.useState(!0),u=()=>{o(!r)};return t.jsxs("div",{className:`app-container ${r?"sidebar-visible":"sidebar-hidden"}`,children:[t.jsx("button",{className:`sidebar-toggle ${r?"active":""}`,onClick:u,"aria-label":r?"Hide Sidebar":"Show Sidebar",children:r?"✕":"☰"}),t.jsx(rx,{isVisible:r}),t.jsx("main",{className:`main-content ${r?"sidebar-open":"sidebar-closed"}`,children:t.jsxs(_g,{children:[t.jsx(ke,{path:"/",element:t.jsx(cx,{})}),t.jsx(ke,{path:"/phase1",element:t.jsx(bj,{})}),t.jsx(ke,{path:"/phase2",element:t.jsx(Nj,{})}),t.jsx(ke,{path:"/phase3",element:t.jsx(Sj,{})}),t.jsx(ke,{path:"/phase1/week1",element:t.jsx(Nf,{})}),t.jsx(ke,{path:"/phase1/week2",element:t.jsx(Sf,{})}),t.jsx(ke,{path:"/phase1/week3",element:t.jsx(wf,{})}),t.jsx(ke,{path:"/phase1/week4",element:t.jsx(Tf,{})}),t.jsx(ke,{path:"/phase2/week1",element:t.jsx(fj,{})}),t.jsx(ke,{path:"/phase2/week2",element:t.jsx(mj,{})}),t.jsx(ke,{path:"/phase2/week3",element:t.jsx(pj,{})}),t.jsx(ke,{path:"/phase2/week4",element:t.jsx(yj,{})}),t.jsx(ke,{path:"/phase3/week1",element:t.jsx(gj,{})}),t.jsx(ke,{path:"/phase3/week2",element:t.jsx(xj,{})}),t.jsx(ke,{path:"/phase3/week3",element:t.jsx(jj,{})}),t.jsx(ke,{path:"/phase3/week4",element:t.jsx(vj,{})}),t.jsx(ke,{path:"/phase4",element:t.jsx(wj,{})}),t.jsx(ke,{path:"/phase4/week1",element:t.jsx(Tj,{})}),t.jsx(ke,{path:"/phase4/week2",element:t.jsx(Ej,{})}),t.jsx(ke,{path:"/phase4/week3",element:t.jsx(Aj,{})}),t.jsx(ke,{path:"/phase4/week4",element:t.jsx(_j,{})}),t.jsx(ke,{path:"/week1",element:t.jsx(Nf,{})}),t.jsx(ke,{path:"/week2",element:t.jsx(Sf,{})}),t.jsx(ke,{path:"/week3",element:t.jsx(wf,{})}),t.jsx(ke,{path:"/week4",element:t.jsx(Tf,{})})]})})]})}ky.createRoot(document.getElementById("root")).render(t.jsx(z.StrictMode,{children:t.jsx(Jg,{children:t.jsx(Cj,{})})}));
