import{b as Ao}from"./chunk-6LIYXTUT.js";import{a as Fe}from"./chunk-5EFCJFSW.js";import{a as _t}from"./chunk-2SRGLRZO.js";import{a as _o,b as yo,c as wo,e as So,f as bt,g as Ne,h as Co,i as xo}from"./chunk-7VZSFL4M.js";import{$a as kn,Ab as Re,D as Se,Db as Pe,F as ji,Fb as Mt,Fc as go,G as Vi,H as Hi,Hb as ht,I as Ui,Ib as An,J as Ki,Jb as ne,La as to,Lb as so,M as Ce,Mb as Tn,N as Wi,Nb as Dn,O as Yi,P as Ut,Pa as z,Q as qi,Qb as Ot,Qc as bo,R as C,Rb as lo,Sb as A,Ta as eo,Tb as co,U as E,Ua as Tt,Ub as ie,Uc as vo,Va as Te,Vc as Eo,Wa as ut,Wc as ko,X as P,Xa as De,Y as xe,Z as d,_a as xn,a as D,aa as Kt,b as wn,ca as ke,cb as j,d as Mi,da as Ae,ea as $i,eb as tt,ec as uo,fb as Dt,g as Oi,ga as K,gb as no,h as Ri,ha as N,i as Pi,jb as io,k as Ii,ka as kt,l as B,la as I,lb as Me,m as Ni,mb as Oe,oa as Xi,ob as et,oc as mo,p as xt,pa as Gi,pb as nt,q as Fi,ra as Cn,sc as ho,t as Li,ta as Z,tc as po,ub as oo,v as Sn,va as Qi,vb as w,vc as Rt,w as Bi,wb as x,wc as fo,xa as Zi,xb as it,xc as Ie,ya as At,yb as ro,z as zi,za as Ji,zb as ao}from"./chunk-U37W7K2V.js";var Y=(i,e)=>!0;var To=[{path:"",loadComponent:()=>import("./chunk-AU3QHZCR.js").then(i=>i.HomeComponent)},{path:"account/login",loadComponent:()=>import("./chunk-PTLWIYNV.js").then(i=>i.LoginComponent)},{path:"account/register",loadComponent:()=>import("./chunk-PPOQTVIP.js").then(i=>i.RegisterComponent)},{path:"orders",loadComponent:()=>import("./chunk-NFQCKUAV.js").then(i=>i.OrderListComponent),title:"\u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E01\u0E32\u0E23\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D - SecondHand Shop",canActivate:[Y]},{path:"create-shop",loadComponent:()=>import("./chunk-YEBYTNK2.js").then(i=>i.CreateShopComponent),canActivate:[Y]},{path:"seller-dashboard",loadComponent:()=>import("./chunk-AL36NVCO.js").then(i=>i.SellerDashboardComponent),canActivate:[Y]},{path:"seller-dashboard/products",loadComponent:()=>import("./chunk-QGE6TEC5.js").then(i=>i.ManageProductComponent),canActivate:[Y]},{path:"seller-dashboard/orders",loadComponent:()=>import("./chunk-LO6PEKGC.js").then(i=>i.OrderListComponent),canActivate:[Y]},{path:"seller-dashboard/scan",loadComponent:()=>import("./chunk-G6KXTG2I.js").then(i=>i.ScanShipmentComponent),canActivate:[Y]},{path:"shop/:id",loadComponent:()=>import("./chunk-JENG6QWU.js").then(i=>i.ShopProfileComponent)},{path:"product/:id",loadComponent:()=>import("./chunk-7MFBSPYZ.js").then(i=>i.ProductDetailComponent)},{path:"cart",loadComponent:()=>import("./chunk-KMN4TMTR.js").then(i=>i.CartComponent),canActivate:[Y]},{path:"checkout",loadComponent:()=>import("./chunk-3GYLD3RZ.js").then(i=>i.CheckoutComponent),canActivate:[Y]},{path:"checkout/success",loadComponent:()=>import("./chunk-ZE3OCANW.js").then(i=>i.CheckoutSuccessComponent),canActivate:[Y]},{path:"exchange",loadComponent:()=>import("./chunk-STPB7BFU.js").then(i=>i.ExchangeListComponent),canActivate:[Y]},{path:"exchange/customer/detail/:id",loadComponent:()=>import("./chunk-TSTFHNVS.js").then(i=>i.ExchangeDetailComponent),canActivate:[Y]},{path:"seller-dashboard/exchange/detail/:id",loadComponent:()=>import("./chunk-FBDIBZFL.js").then(i=>i.ExchangeDetailComponent),canActivate:[Y]},{path:"chat",loadComponent:()=>import("./chunk-WPLJ7SPD.js").then(i=>i.ChatlistComponent),canActivate:[Y]},{path:"shops",loadComponent:()=>import("./chunk-7BZO4RDB.js").then(i=>i.ShopListComponent),title:"\u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14 - SecondHand Shop"},{path:"**",redirectTo:"",pathMatch:"full"}];function oe(i){return i.buttons===0||i.detail===0}function re(i){let e=i.touches&&i.touches[0]||i.changedTouches&&i.changedTouches[0];return!!e&&e.identifier===-1&&(e.radiusX==null||e.radiusX===1)&&(e.radiusY==null||e.radiusY===1)}var Mn;function Do(){if(Mn==null){let i=typeof document<"u"?document.head:null;Mn=!!(i&&(i.createShadowRoot||i.attachShadow))}return Mn}function On(i){if(Do()){let e=i.getRootNode?i.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&e instanceof ShadowRoot)return e}return null}function q(i){return i.composedPath?i.composedPath()[0]:i.target}var Rn;try{Rn=typeof Intl<"u"&&Intl.v8BreakIterator}catch(i){Rn=!1}var $=(()=>{class i{_platformId=d(Zi);isBrowser=this._platformId?bo(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||Rn)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;constructor(){}static \u0275fac=function(n){return new(n||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var ae;function Mo(){if(ae==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>ae=!0}))}finally{ae=ae||!1}return ae}function Wt(i){return Mo()?i:!!i.capture}function yt(i){return i instanceof Z?i.nativeElement:i}var Oo=new P("cdk-input-modality-detector-options"),Ro={ignoreKeys:[18,17,224,91,16]},Po=650,Pn={passive:!0,capture:!0},Io=(()=>{class i{_platform=d($);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new Ni(null);_options;_lastTouchMs=0;_onKeydown=t=>{this._options?.ignoreKeys?.some(n=>n===t.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=q(t))};_onMousedown=t=>{Date.now()-this._lastTouchMs<Po||(this._modality.next(oe(t)?"keyboard":"mouse"),this._mostRecentTarget=q(t))};_onTouchstart=t=>{if(re(t)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=q(t)};constructor(){let t=d(I),n=d(N),o=d(Oo,{optional:!0});if(this._options=D(D({},Ro),o),this.modalityDetected=this._modality.pipe(Ce(1)),this.modalityChanged=this.modalityDetected.pipe(Ui()),this._platform.isBrowser){let r=d(ut).createRenderer(null,null);this._listenerCleanups=t.runOutsideAngular(()=>[r.listen(n,"keydown",this._onKeydown,Pn),r.listen(n,"mousedown",this._onMousedown,Pn),r.listen(n,"touchstart",this._onTouchstart,Pn)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(t=>t())}static \u0275fac=function(n){return new(n||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),se=(function(i){return i[i.IMMEDIATE=0]="IMMEDIATE",i[i.EVENTUAL=1]="EVENTUAL",i})(se||{}),No=new P("cdk-focus-monitor-default-options"),Le=Wt({passive:!0,capture:!0}),In=(()=>{class i{_ngZone=d(I);_platform=d($);_inputModalityDetector=d(Io);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=d(N);_stopInputModalityDetector=new B;constructor(){let t=d(No,{optional:!0});this._detectionMode=t?.detectionMode||se.IMMEDIATE}_rootNodeFocusAndBlurListener=t=>{let n=q(t);for(let o=n;o;o=o.parentElement)t.type==="focus"?this._onFocus(t,o):this._onBlur(t,o)};monitor(t,n=!1){let o=yt(t);if(!this._platform.isBrowser||o.nodeType!==1)return xt();let r=On(o)||this._document,a=this._elementInfo.get(o);if(a)return n&&(a.checkChildren=!0),a.subject;let s={checkChildren:n,subject:new B,rootNode:r};return this._elementInfo.set(o,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(t){let n=yt(t),o=this._elementInfo.get(n);o&&(o.subject.complete(),this._setClasses(n),this._elementInfo.delete(n),this._removeGlobalListeners(o))}focusVia(t,n,o){let r=yt(t),a=this._document.activeElement;r===a?this._getClosestElementsInfo(r).forEach(([s,l])=>this._originChanged(s,n,l)):(this._setOrigin(n),typeof r.focus=="function"&&r.focus(o))}ngOnDestroy(){this._elementInfo.forEach((t,n)=>this.stopMonitoring(n))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(t){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(t)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:t&&this._isLastInteractionFromInputLabel(t)?"mouse":"program"}_shouldBeAttributedToTouch(t){return this._detectionMode===se.EVENTUAL||!!t?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(t,n){t.classList.toggle("cdk-focused",!!n),t.classList.toggle("cdk-touch-focused",n==="touch"),t.classList.toggle("cdk-keyboard-focused",n==="keyboard"),t.classList.toggle("cdk-mouse-focused",n==="mouse"),t.classList.toggle("cdk-program-focused",n==="program")}_setOrigin(t,n=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=t,this._originFromTouchInteraction=t==="touch"&&n,this._detectionMode===se.IMMEDIATE){clearTimeout(this._originTimeoutId);let o=this._originFromTouchInteraction?Po:1;this._originTimeoutId=setTimeout(()=>this._origin=null,o)}})}_onFocus(t,n){let o=this._elementInfo.get(n),r=q(t);!o||!o.checkChildren&&n!==r||this._originChanged(n,this._getFocusOrigin(r),o)}_onBlur(t,n){let o=this._elementInfo.get(n);!o||o.checkChildren&&t.relatedTarget instanceof Node&&n.contains(t.relatedTarget)||(this._setClasses(n),this._emitOrigin(o,null))}_emitOrigin(t,n){t.subject.observers.length&&this._ngZone.run(()=>t.subject.next(n))}_registerGlobalListeners(t){if(!this._platform.isBrowser)return;let n=t.rootNode,o=this._rootNodeFocusListenerCount.get(n)||0;o||this._ngZone.runOutsideAngular(()=>{n.addEventListener("focus",this._rootNodeFocusAndBlurListener,Le),n.addEventListener("blur",this._rootNodeFocusAndBlurListener,Le)}),this._rootNodeFocusListenerCount.set(n,o+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(Ut(this._stopInputModalityDetector)).subscribe(r=>{this._setOrigin(r,!0)}))}_removeGlobalListeners(t){let n=t.rootNode;if(this._rootNodeFocusListenerCount.has(n)){let o=this._rootNodeFocusListenerCount.get(n);o>1?this._rootNodeFocusListenerCount.set(n,o-1):(n.removeEventListener("focus",this._rootNodeFocusAndBlurListener,Le),n.removeEventListener("blur",this._rootNodeFocusAndBlurListener,Le),this._rootNodeFocusListenerCount.delete(n))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(t,n,o){this._setClasses(t,n),this._emitOrigin(o,n),this._lastFocusOrigin=n}_getClosestElementsInfo(t){let n=[];return this._elementInfo.forEach((o,r)=>{(r===t||o.checkChildren&&r.contains(t))&&n.push([r,o])}),n}_isLastInteractionFromInputLabel(t){let{_mostRecentTarget:n,mostRecentModality:o}=this._inputModalityDetector;if(o!=="mouse"||!n||n===t||t.nodeName!=="INPUT"&&t.nodeName!=="TEXTAREA"||t.disabled)return!1;let r=t.labels;if(r){for(let a=0;a<r.length;a++)if(r[a].contains(n))return!0}return!1}static \u0275fac=function(n){return new(n||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var Be=new WeakMap,vt=(()=>{class i{_appRef;_injector=d(K);_environmentInjector=d(Kt);load(t){let n=this._appRef=this._appRef||this._injector.get(Me),o=Be.get(n);o||(o={loaders:new Set,refs:[]},Be.set(n,o),n.onDestroy(()=>{Be.get(n)?.refs.forEach(r=>r.destroy()),Be.delete(n)})),o.loaders.has(t)||(o.loaders.add(t),o.refs.push(Ie(t,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(n){return new(n||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var ze;function ba(){if(ze===void 0&&(ze=null,typeof window<"u")){let i=window;i.trustedTypes!==void 0&&(ze=i.trustedTypes.createPolicy("angular#components",{createHTML:e=>e}))}return ze}function _a(i){return ba()?.createHTML(i)||i}function Fo(i,e,t){let n=t.sanitize(to.HTML,e);i.innerHTML=_a(n||"")}function le(i){return Array.isArray(i)?i:[i]}var Lo=new Set,Pt,je=(()=>{class i{_platform=d($);_nonce=d(Ji,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):va}matchMedia(t){return(this._platform.WEBKIT||this._platform.BLINK)&&ya(t,this._nonce),this._matchMedia(t)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();function ya(i,e){if(!Lo.has(i))try{Pt||(Pt=document.createElement("style"),e&&Pt.setAttribute("nonce",e),Pt.setAttribute("type","text/css"),document.head.appendChild(Pt)),Pt.sheet&&(Pt.sheet.insertRule(`@media ${i} {body{ }}`,0),Lo.add(i))}catch(t){console.error(t)}}function va(i){return{matches:i==="all"||i==="",media:i,addListener:()=>{},removeListener:()=>{}}}var Nn=(()=>{class i{_mediaMatcher=d(je);_zone=d(I);_queries=new Map;_destroySubject=new B;constructor(){}ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(t){return Bo(le(t)).some(o=>this._registerQuery(o).mql.matches)}observe(t){let o=Bo(le(t)).map(a=>this._registerQuery(a).observable),r=Bi(o);return r=zi(r.pipe(Vi(1)),r.pipe(Ce(1),ji(0))),r.pipe(Sn(a=>{let s={matches:!1,breakpoints:{}};return a.forEach(({matches:l,query:c})=>{s.matches=s.matches||l,s.breakpoints[c]=l}),s}))}_registerQuery(t){if(this._queries.has(t))return this._queries.get(t);let n=this._mediaMatcher.matchMedia(t),r={observable:new Ii(a=>{let s=l=>this._zone.run(()=>a.next(l));return n.addListener(s),()=>{n.removeListener(s)}}).pipe(Wi(n),Sn(({matches:a})=>({query:t,matches:a})),Ut(this._destroySubject)),mql:n};return this._queries.set(t,r),r}static \u0275fac=function(n){return new(n||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();function Bo(i){return i.map(e=>e.split(",")).reduce((e,t)=>e.concat(t)).map(e=>e.trim())}var zo=new P("liveAnnouncerElement",{providedIn:"root",factory:()=>null}),jo=new P("LIVE_ANNOUNCER_DEFAULT_OPTIONS"),wa=0,Fn=(()=>{class i{_ngZone=d(I);_defaultOptions=d(jo,{optional:!0});_liveElement;_document=d(N);_sanitizer=d(wo);_previousTimeout;_currentPromise;_currentResolve;constructor(){let t=d(zo,{optional:!0});this._liveElement=t||this._createLiveElement()}announce(t,...n){let o=this._defaultOptions,r,a;return n.length===1&&typeof n[0]=="number"?a=n[0]:[r,a]=n,this.clear(),clearTimeout(this._previousTimeout),r||(r=o&&o.politeness?o.politeness:"polite"),a==null&&o&&(a=o.duration),this._liveElement.setAttribute("aria-live",r),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(s=>this._currentResolve=s)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!t||typeof t=="string"?this._liveElement.textContent=t:Fo(this._liveElement,t,this._sanitizer),typeof a=="number"&&(this._previousTimeout=setTimeout(()=>this.clear(),a)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent="")}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let t="cdk-live-announcer-element",n=this._document.getElementsByClassName(t),o=this._document.createElement("div");for(let r=0;r<n.length;r++)n[r].remove();return o.classList.add(t),o.classList.add("cdk-visually-hidden"),o.setAttribute("aria-atomic","true"),o.setAttribute("aria-live","polite"),o.id=`cdk-live-announcer-${wa++}`,this._document.body.appendChild(o),o}_exposeAnnouncerToModals(t){let n=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let o=0;o<n.length;o++){let r=n[o],a=r.getAttribute("aria-owns");a?a.indexOf(t)===-1&&r.setAttribute("aria-owns",a+" "+t):r.setAttribute("aria-owns",t)}}static \u0275fac=function(n){return new(n||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var Ln={},It=class i{_appId=d(Qi);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(e,t=!1){return this._appId!=="ng"&&(e+=this._appId),Ln.hasOwnProperty(e)||(Ln[e]=0),`${e}${t?i._infix+"-":""}${Ln[e]++}`}static \u0275fac=function(t){return new(t||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})};var Vo={XSmall:"(max-width: 599.98px)",Small:"(min-width: 600px) and (max-width: 959.98px)",Medium:"(min-width: 960px) and (max-width: 1279.98px)",Large:"(min-width: 1280px) and (max-width: 1919.98px)",XLarge:"(min-width: 1920px)",Handset:"(max-width: 599.98px) and (orientation: portrait), (max-width: 959.98px) and (orientation: landscape)",Tablet:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait), (min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",Web:"(min-width: 840px) and (orientation: portrait), (min-width: 1280px) and (orientation: landscape)",HandsetPortrait:"(max-width: 599.98px) and (orientation: portrait)",TabletPortrait:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait)",WebPortrait:"(min-width: 840px) and (orientation: portrait)",HandsetLandscape:"(max-width: 959.98px) and (orientation: landscape)",TabletLandscape:"(min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",WebLandscape:"(min-width: 1280px) and (orientation: landscape)"};function Bn(){return typeof __karma__<"u"&&!!__karma__||typeof jasmine<"u"&&!!jasmine||typeof jest<"u"&&!!jest||typeof Mocha<"u"&&!!Mocha}function Nt(i){return i==null?"":typeof i=="string"?i:`${i}px`}var Sa=new P("cdk-dir-doc",{providedIn:"root",factory:()=>d(N)}),Ca=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function xa(i){let e=i?.toLowerCase()||"";return e==="auto"&&typeof navigator<"u"&&navigator?.language?Ca.test(navigator.language)?"rtl":"ltr":e==="rtl"?"rtl":"ltr"}var Ho=(()=>{class i{get value(){return this.valueSignal()}valueSignal=Gi("ltr");change=new kt;constructor(){let t=d(Sa,{optional:!0});if(t){let n=t.body?t.body.dir:null,o=t.documentElement?t.documentElement.dir:null;this.valueSignal.set(xa(n||o||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(n){return new(n||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var ue=class{_attachedHost=null;attach(e){return this._attachedHost=e,e.attach(this)}detach(){let e=this._attachedHost;e!=null&&(this._attachedHost=null,e.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(e){this._attachedHost=e}},Yt=class extends ue{component;viewContainerRef;injector;projectableNodes;bindings;constructor(e,t,n,o,r){super(),this.component=e,this.viewContainerRef=t,this.injector=n,this.projectableNodes=o,this.bindings=r||null}},qt=class extends ue{templateRef;viewContainerRef;context;injector;constructor(e,t,n,o){super(),this.templateRef=e,this.viewContainerRef=t,this.context=n,this.injector=o}get origin(){return this.templateRef.elementRef}attach(e,t=this.context){return this.context=t,super.attach(e)}detach(){return this.context=void 0,super.detach()}},zn=class extends ue{element;constructor(e){super(),this.element=e instanceof Z?e.nativeElement:e}},$t=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(e){if(e instanceof Yt)return this._attachedPortal=e,this.attachComponentPortal(e);if(e instanceof qt)return this._attachedPortal=e,this.attachTemplatePortal(e);if(this.attachDomPortal&&e instanceof zn)return this._attachedPortal=e,this.attachDomPortal(e)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(e){this._disposeFn=e}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}},Ve=class extends $t{outletElement;_appRef;_defaultInjector;constructor(e,t,n){super(),this.outletElement=e,this._appRef=t,this._defaultInjector=n}attachComponentPortal(e){let t;if(e.viewContainerRef){let n=e.injector||e.viewContainerRef.injector,o=n.get(kn,null,{optional:!0})||void 0;t=e.viewContainerRef.createComponent(e.component,{index:e.viewContainerRef.length,injector:n,ngModuleRef:o,projectableNodes:e.projectableNodes||void 0,bindings:e.bindings||void 0}),this.setDisposeFn(()=>t.destroy())}else{let n=this._appRef,o=e.injector||this._defaultInjector||K.NULL,r=o.get(Kt,n.injector);t=Ie(e.component,{elementInjector:o,environmentInjector:r,projectableNodes:e.projectableNodes||void 0,bindings:e.bindings||void 0}),n.attachView(t.hostView),this.setDisposeFn(()=>{n.viewCount>0&&n.detachView(t.hostView),t.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(t)),this._attachedPortal=e,t}attachTemplatePortal(e){let t=e.viewContainerRef,n=t.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return n.rootNodes.forEach(o=>this.outletElement.appendChild(o)),n.detectChanges(),this.setDisposeFn(()=>{let o=t.indexOf(n);o!==-1&&t.remove(o)}),this._attachedPortal=e,n}attachDomPortal=e=>{let t=e.element;t.parentNode;let n=this.outletElement.ownerDocument.createComment("dom-portal");t.parentNode.insertBefore(n,t),this.outletElement.appendChild(t),this._attachedPortal=e,super.setDisposeFn(()=>{n.parentNode&&n.parentNode.replaceChild(t,n)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(e){return e.hostView.rootNodes[0]}};var jn=(()=>{class i extends $t{_moduleRef=d(kn,{optional:!0});_document=d(N);_viewContainerRef=d(xn);_isInitialized=!1;_attachedRef=null;constructor(){super()}get portal(){return this._attachedPortal}set portal(t){this.hasAttached()&&!t&&!this._isInitialized||(this.hasAttached()&&super.detach(),t&&super.attach(t),this._attachedPortal=t||null)}attached=new kt;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(t){t.setAttachedHost(this);let n=t.viewContainerRef!=null?t.viewContainerRef:this._viewContainerRef,o=n.createComponent(t.component,{index:n.length,injector:t.injector||n.injector,projectableNodes:t.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:t.bindings||void 0});return n!==this._viewContainerRef&&this._getRootNode().appendChild(o.hostView.rootNodes[0]),super.setDisposeFn(()=>o.destroy()),this._attachedPortal=t,this._attachedRef=o,this.attached.emit(o),o}attachTemplatePortal(t){t.setAttachedHost(this);let n=this._viewContainerRef.createEmbeddedView(t.templateRef,t.context,{injector:t.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=t,this._attachedRef=n,this.attached.emit(n),n}attachDomPortal=t=>{let n=t.element;n.parentNode;let o=this._document.createComment("dom-portal");t.setAttachedHost(this),n.parentNode.insertBefore(o,n),this._getRootNode().appendChild(n),this._attachedPortal=t,super.setDisposeFn(()=>{o.parentNode&&o.parentNode.replaceChild(n,o)})};_getRootNode(){let t=this._viewContainerRef.element.nativeElement;return t.nodeType===t.ELEMENT_NODE?t:t.parentNode}static \u0275fac=function(n){return new(n||i)};static \u0275dir=tt({type:i,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[Dt]})}return i})();var He=class{enable(){}disable(){}attach(){}};var Xt=class{positionStrategy;scrollStrategy=new He;panelClass="";hasBackdrop=!1;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(e){if(e){let t=Object.keys(e);for(let n of t)e[n]!==void 0&&(this[n]=e[n])}}};var Wo=(()=>{class i{_attachedOverlays=[];_document=d(N);_isAttached=!1;constructor(){}ngOnDestroy(){this.detach()}add(t){this.remove(t),this._attachedOverlays.push(t)}remove(t){let n=this._attachedOverlays.indexOf(t);n>-1&&this._attachedOverlays.splice(n,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(t,n,o){return o.observers.length<1?!1:t.eventPredicate?t.eventPredicate(n):!0}static \u0275fac=function(n){return new(n||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),Yo=(()=>{class i extends Wo{_ngZone=d(I);_renderer=d(ut).createRenderer(null,null);_cleanupKeydown;add(t){super.add(t),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=t=>{let n=this._attachedOverlays;for(let o=n.length-1;o>-1;o--){let r=n[o];if(this.canReceiveEvent(r,t,r._keydownEvents)){this._ngZone.run(()=>r._keydownEvents.next(t));break}}};static \u0275fac=(()=>{let t;return function(o){return(t||(t=Cn(i)))(o||i)}})();static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),qo=(()=>{class i extends Wo{_platform=d($);_ngZone=d(I);_renderer=d(ut).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(t){if(super.add(t),!this._isAttached){let n=this._document.body,o={capture:!0},r=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[r.listen(n,"pointerdown",this._pointerDownListener,o),r.listen(n,"click",this._clickListener,o),r.listen(n,"auxclick",this._clickListener,o),r.listen(n,"contextmenu",this._clickListener,o)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=n.style.cursor,n.style.cursor="pointer",this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(t=>t()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=t=>{this._pointerDownEventTarget=q(t)};_clickListener=t=>{let n=q(t),o=t.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:n;this._pointerDownEventTarget=null;let r=this._attachedOverlays.slice();for(let a=r.length-1;a>-1;a--){let s=r[a],l=s._outsidePointerEvents;if(!(!s.hasAttached()||!this.canReceiveEvent(s,t,l))){if(Uo(s.overlayElement,n)||Uo(s.overlayElement,o))break;this._ngZone?this._ngZone.run(()=>l.next(t)):l.next(t)}}};static \u0275fac=(()=>{let t;return function(o){return(t||(t=Cn(i)))(o||i)}})();static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();function Uo(i,e){let t=typeof ShadowRoot<"u"&&ShadowRoot,n=e;for(;n;){if(n===i)return!0;n=t&&n instanceof ShadowRoot?n.host:n.parentNode}return!1}var $o=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275cmp=j({type:i,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(n,o){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2,changeDetection:0})}return i})(),Aa=(()=>{class i{_platform=d($);_containerElement;_document=d(N);_styleLoader=d(vt);constructor(){}ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let t="cdk-overlay-container";if(this._platform.isBrowser||Bn()){let o=this._document.querySelectorAll(`.${t}[platform="server"], .${t}[platform="test"]`);for(let r=0;r<o.length;r++)o[r].remove()}let n=this._document.createElement("div");n.classList.add(t),Bn()?n.setAttribute("platform","test"):this._platform.isBrowser||n.setAttribute("platform","server"),this._document.body.appendChild(n),this._containerElement=n}_loadStyles(){this._styleLoader.load($o)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),Vn=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(e,t,n,o){this._renderer=t,this._ngZone=n,this.element=e.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=t.listen(this.element,"click",o)}detach(){this._ngZone.runOutsideAngular(()=>{let e=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(e,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),e.style.pointerEvents="none",e.classList.remove("cdk-overlay-backdrop-showing")})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function Xo(i){return i&&i.nodeType===1}var Ue=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new B;_attachments=new B;_detachments=new B;_positionStrategy;_scrollStrategy;_locationChanges=Ri.EMPTY;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new B;_outsidePointerEvents=new B;_afterNextRenderRef;constructor(e,t,n,o,r,a,s,l,c,u=!1,m,y){this._portalOutlet=e,this._host=t,this._pane=n,this._config=o,this._ngZone=r,this._keyboardDispatcher=a,this._document=s,this._location=l,this._outsideClickDispatcher=c,this._animationsDisabled=u,this._injector=m,this._renderer=y,o.scrollStrategy&&(this._scrollStrategy=o.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=o.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(e){if(this._disposed)return null;this._attachHost();let t=this._portalOutlet.attach(e);return this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Tt(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation&&(this._locationChanges=this._location.subscribe(()=>this.dispose())),this._outsideClickDispatcher.add(this),typeof t?.onDestroy=="function"&&t.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),t}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let e=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges.unsubscribe(),this._outsideClickDispatcher.remove(this),e}dispose(){if(this._disposed)return;let e=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges.unsubscribe(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,e&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(e){e!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=e,this.hasAttached()&&(e.attach(this),this.updatePosition()))}updateSize(e){this._config=D(D({},this._config),e),this._updateElementSize()}setDirection(e){this._config=wn(D({},this._config),{direction:e}),this._updateElementDirection()}addPanelClass(e){this._pane&&this._toggleClasses(this._pane,e,!0)}removePanelClass(e){this._pane&&this._toggleClasses(this._pane,e,!1)}getDirection(){let e=this._config.direction;return e?typeof e=="string"?e:e.value:"ltr"}updateScrollStrategy(e){e!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=e,this.hasAttached()&&(e.attach(this),e.enable()))}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection())}_updateElementSize(){if(!this._pane)return;let e=this._pane.style;e.width=Nt(this._config.width),e.height=Nt(this._config.height),e.minWidth=Nt(this._config.minWidth),e.minHeight=Nt(this._config.minHeight),e.maxWidth=Nt(this._config.maxWidth),e.maxHeight=Nt(this._config.maxHeight)}_togglePointerEvents(e){this._pane.style.pointerEvents=e?"":"none"}_attachHost(){if(!this._host.parentElement){let e=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;Xo(e)?e.after(this._host):e?.type==="parent"?e.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch(e){}}_attachBackdrop(){let e="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new Vn(this._document,this._renderer,this._ngZone,t=>{this._backdropClick.next(t)}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(e))}):this._backdropRef.element.classList.add(e)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(e,t,n){let o=le(t||[]).filter(r=>!!r);o.length&&(n?e.classList.add(...o):e.classList.remove(...o))}_detachContentWhenEmpty(){let e=!1;try{this._detachContentAfterRenderRef=Tt(()=>{e=!0,this._detachContent()},{injector:this._injector})}catch(t){if(e)throw t;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let e=this._scrollStrategy;e?.disable(),e?.detach?.()}};var Ko="cdk-global-overlay-wrapper";function Hn(i){return new Ke}var Ke=class{_overlayRef;_cssPosition="static";_topOffset="";_bottomOffset="";_alignItems="";_xPosition="";_xOffset="";_width="";_height="";_isDisposed=!1;attach(e){let t=e.getConfig();this._overlayRef=e,this._width&&!t.width&&e.updateSize({width:this._width}),this._height&&!t.height&&e.updateSize({height:this._height}),e.hostElement.classList.add(Ko),this._isDisposed=!1}top(e=""){return this._bottomOffset="",this._topOffset=e,this._alignItems="flex-start",this}left(e=""){return this._xOffset=e,this._xPosition="left",this}bottom(e=""){return this._topOffset="",this._bottomOffset=e,this._alignItems="flex-end",this}right(e=""){return this._xOffset=e,this._xPosition="right",this}start(e=""){return this._xOffset=e,this._xPosition="start",this}end(e=""){return this._xOffset=e,this._xPosition="end",this}width(e=""){return this._overlayRef?this._overlayRef.updateSize({width:e}):this._width=e,this}height(e=""){return this._overlayRef?this._overlayRef.updateSize({height:e}):this._height=e,this}centerHorizontally(e=""){return this.left(e),this._xPosition="center",this}centerVertically(e=""){return this.top(e),this._alignItems="center",this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let e=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement.style,n=this._overlayRef.getConfig(),{width:o,height:r,maxWidth:a,maxHeight:s}=n,l=(o==="100%"||o==="100vw")&&(!a||a==="100%"||a==="100vw"),c=(r==="100%"||r==="100vh")&&(!s||s==="100%"||s==="100vh"),u=this._xPosition,m=this._xOffset,y=this._overlayRef.getConfig().direction==="rtl",b="",h="",f="";l?f="flex-start":u==="center"?(f="center",y?h=m:b=m):y?u==="left"||u==="end"?(f="flex-end",b=m):(u==="right"||u==="start")&&(f="flex-start",h=m):u==="left"||u==="start"?(f="flex-start",b=m):(u==="right"||u==="end")&&(f="flex-end",h=m),e.position=this._cssPosition,e.marginLeft=l?"0":b,e.marginTop=c?"0":this._topOffset,e.marginBottom=this._bottomOffset,e.marginRight=l?"0":h,t.justifyContent=f,t.alignItems=c?"flex-start":this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let e=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement,n=t.style;t.classList.remove(Ko),n.justifyContent=n.alignItems=e.marginTop=e.marginBottom=e.marginLeft=e.marginRight=e.position="",this._overlayRef=null,this._isDisposed=!0}};var Go=new P("OVERLAY_DEFAULT_CONFIG");function Un(i,e){i.get(vt).load($o);let t=i.get(Aa),n=i.get(N),o=i.get(It),r=i.get(Me),a=i.get(Ho),s=i.get(De,null,{optional:!0})||i.get(ut).createRenderer(null,null),l=new Xt(e),c=i.get(Go,null,{optional:!0})?.usePopover??!0;l.direction=l.direction||a.value,"showPopover"in n.body?l.usePopover=e?.usePopover??c:l.usePopover=!1;let u=n.createElement("div"),m=n.createElement("div");u.id=o.getId("cdk-overlay-"),u.classList.add("cdk-overlay-pane"),m.appendChild(u),l.usePopover&&(m.setAttribute("popover","manual"),m.classList.add("cdk-overlay-popover"));let y=l.usePopover?l.positionStrategy?.getPopoverInsertionPoint?.():null;return Xo(y)?y.after(m):y?.type==="parent"?y.element.appendChild(m):t.getContainerElement().appendChild(m),new Ue(new Ve(u,r,i),m,u,l,i.get(I),i.get(Yo),n,i.get(go),i.get(qo),e?.disableAnimations??i.get(At,null,{optional:!0})==="NoopAnimations",i.get(Kt),s)}var Da=new P("MATERIAL_ANIMATIONS"),Qo=null;function Ma(){return d(Da,{optional:!0})?.animationsDisabled||d(At,{optional:!0})==="NoopAnimations"?"di-disabled":(Qo??=d(je).matchMedia("(prefers-reduced-motion)").matches,Qo?"reduced-motion":"enabled")}function Ft(){return Ma()!=="enabled"}var ot=(function(i){return i[i.FADING_IN=0]="FADING_IN",i[i.VISIBLE=1]="VISIBLE",i[i.FADING_OUT=2]="FADING_OUT",i[i.HIDDEN=3]="HIDDEN",i})(ot||{}),Kn=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=ot.HIDDEN;constructor(e,t,n,o=!1){this._renderer=e,this.element=t,this.config=n,this._animationForciblyDisabledThroughCss=o}fadeOut(){this._renderer.fadeOutRipple(this)}},Zo=Wt({passive:!0,capture:!0}),Wn=class{_events=new Map;addHandler(e,t,n,o){let r=this._events.get(t);if(r){let a=r.get(n);a?a.add(o):r.set(n,new Set([o]))}else this._events.set(t,new Map([[n,new Set([o])]])),e.runOutsideAngular(()=>{document.addEventListener(t,this._delegateEventHandler,Zo)})}removeHandler(e,t,n){let o=this._events.get(e);if(!o)return;let r=o.get(t);r&&(r.delete(n),r.size===0&&o.delete(t),o.size===0&&(this._events.delete(e),document.removeEventListener(e,this._delegateEventHandler,Zo)))}_delegateEventHandler=e=>{let t=q(e);t&&this._events.get(e.type)?.forEach((n,o)=>{(o===t||o.contains(t))&&n.forEach(r=>r.handleEvent(e))})}},me={enterDuration:225,exitDuration:150},Oa=800,Jo=Wt({passive:!0,capture:!0}),tr=["mousedown","touchstart"],er=["mouseup","mouseleave","touchend","touchcancel"],Ra=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275cmp=j({type:i,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(n,o){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--mat-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2,changeDetection:0})}return i})(),We=class i{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Wn;constructor(e,t,n,o,r){this._target=e,this._ngZone=t,this._platform=o,o.isBrowser&&(this._containerElement=yt(n)),r&&r.get(vt).load(Ra)}fadeInRipple(e,t,n={}){let o=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),r=D(D({},me),n.animation);n.centered&&(e=o.left+o.width/2,t=o.top+o.height/2);let a=n.radius||Pa(e,t,o),s=e-o.left,l=t-o.top,c=r.enterDuration,u=document.createElement("div");u.classList.add("mat-ripple-element"),u.style.left=`${s-a}px`,u.style.top=`${l-a}px`,u.style.height=`${a*2}px`,u.style.width=`${a*2}px`,n.color!=null&&(u.style.backgroundColor=n.color),u.style.transitionDuration=`${c}ms`,this._containerElement.appendChild(u);let m=window.getComputedStyle(u),y=m.transitionProperty,b=m.transitionDuration,h=y==="none"||b==="0s"||b==="0s, 0s"||o.width===0&&o.height===0,f=new Kn(this,u,n,h);u.style.transform="scale3d(1, 1, 1)",f.state=ot.FADING_IN,n.persistent||(this._mostRecentTransientRipple=f);let k=null;return!h&&(c||r.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let M=()=>{k&&(k.fallbackTimer=null),clearTimeout(F),this._finishRippleTransition(f)},O=()=>this._destroyRipple(f),F=setTimeout(O,c+100);u.addEventListener("transitionend",M),u.addEventListener("transitioncancel",O),k={onTransitionEnd:M,onTransitionCancel:O,fallbackTimer:F}}),this._activeRipples.set(f,k),(h||!c)&&this._finishRippleTransition(f),f}fadeOutRipple(e){if(e.state===ot.FADING_OUT||e.state===ot.HIDDEN)return;let t=e.element,n=D(D({},me),e.config.animation);t.style.transitionDuration=`${n.exitDuration}ms`,t.style.opacity="0",e.state=ot.FADING_OUT,(e._animationForciblyDisabledThroughCss||!n.exitDuration)&&this._finishRippleTransition(e)}fadeOutAll(){this._getActiveRipples().forEach(e=>e.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(e=>{e.config.persistent||e.fadeOut()})}setupTriggerEvents(e){let t=yt(e);!this._platform.isBrowser||!t||t===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=t,tr.forEach(n=>{i._eventManager.addHandler(this._ngZone,n,t,this)}))}handleEvent(e){e.type==="mousedown"?this._onMousedown(e):e.type==="touchstart"?this._onTouchStart(e):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{er.forEach(t=>{this._triggerElement.addEventListener(t,this,Jo)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(e){e.state===ot.FADING_IN?this._startFadeOutTransition(e):e.state===ot.FADING_OUT&&this._destroyRipple(e)}_startFadeOutTransition(e){let t=e===this._mostRecentTransientRipple,{persistent:n}=e.config;e.state=ot.VISIBLE,!n&&(!t||!this._isPointerDown)&&e.fadeOut()}_destroyRipple(e){let t=this._activeRipples.get(e)??null;this._activeRipples.delete(e),this._activeRipples.size||(this._containerRect=null),e===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),e.state=ot.HIDDEN,t!==null&&(e.element.removeEventListener("transitionend",t.onTransitionEnd),e.element.removeEventListener("transitioncancel",t.onTransitionCancel),t.fallbackTimer!==null&&clearTimeout(t.fallbackTimer)),e.element.remove()}_onMousedown(e){let t=oe(e),n=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+Oa;!this._target.rippleDisabled&&!t&&!n&&(this._isPointerDown=!0,this.fadeInRipple(e.clientX,e.clientY,this._target.rippleConfig))}_onTouchStart(e){if(!this._target.rippleDisabled&&!re(e)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let t=e.changedTouches;if(t)for(let n=0;n<t.length;n++)this.fadeInRipple(t[n].clientX,t[n].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(e=>{let t=e.state===ot.VISIBLE||e.config.terminateOnPointerUp&&e.state===ot.FADING_IN;!e.config.persistent&&t&&e.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let e=this._triggerElement;e&&(tr.forEach(t=>i._eventManager.removeHandler(t,e,this)),this._pointerUpEventsRegistered&&(er.forEach(t=>e.removeEventListener(t,this,Jo)),this._pointerUpEventsRegistered=!1))}};function Pa(i,e,t){let n=Math.max(Math.abs(i-t.left),Math.abs(i-t.right)),o=Math.max(Math.abs(e-t.top),Math.abs(e-t.bottom));return Math.sqrt(n*n+o*o)}var nr=new P("mat-ripple-global-options");var Ia={capture:!0},Na=["focus","mousedown","mouseenter","touchstart"],Yn="mat-ripple-loader-uninitialized",qn="mat-ripple-loader-class-name",ir="mat-ripple-loader-centered",Ye="mat-ripple-loader-disabled",or=(()=>{class i{_document=d(N);_animationsDisabled=Ft();_globalRippleOptions=d(nr,{optional:!0});_platform=d($);_ngZone=d(I);_injector=d(K);_eventCleanups;_hosts=new Map;constructor(){let t=d(ut).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>Na.map(n=>t.listen(this._document,n,this._onInteraction,Ia)))}ngOnDestroy(){let t=this._hosts.keys();for(let n of t)this.destroyRipple(n);this._eventCleanups.forEach(n=>n())}configureRipple(t,n){t.setAttribute(Yn,this._globalRippleOptions?.namespace??""),(n.className||!t.hasAttribute(qn))&&t.setAttribute(qn,n.className||""),n.centered&&t.setAttribute(ir,""),n.disabled&&t.setAttribute(Ye,"")}setDisabled(t,n){let o=this._hosts.get(t);o?(o.target.rippleDisabled=n,!n&&!o.hasSetUpEvents&&(o.hasSetUpEvents=!0,o.renderer.setupTriggerEvents(t))):n?t.setAttribute(Ye,""):t.removeAttribute(Ye)}_onInteraction=t=>{let n=q(t);if(n instanceof HTMLElement){let o=n.closest(`[${Yn}="${this._globalRippleOptions?.namespace??""}"]`);o&&this._createRipple(o)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(".mat-ripple")?.remove();let n=this._document.createElement("span");n.classList.add("mat-ripple",t.getAttribute(qn)),t.append(n);let o=this._globalRippleOptions,r=this._animationsDisabled?0:o?.animation?.enterDuration??me.enterDuration,a=this._animationsDisabled?0:o?.animation?.exitDuration??me.exitDuration,s={rippleDisabled:this._animationsDisabled||o?.disabled||t.hasAttribute(Ye),rippleConfig:{centered:t.hasAttribute(ir),terminateOnPointerUp:o?.terminateOnPointerUp,animation:{enterDuration:r,exitDuration:a}}},l=new We(s,this._ngZone,n,this._platform,this._injector),c=!s.rippleDisabled;c&&l.setupTriggerEvents(t),this._hosts.set(t,{target:s,renderer:l,hasSetUpEvents:c}),t.removeAttribute(Yn)}destroyRipple(t){let n=this._hosts.get(t);n&&(n.renderer._removeTriggerEvents(),this._hosts.delete(t))}static \u0275fac=function(n){return new(n||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var rr=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275cmp=j({type:i,selectors:[["structural-styles"]],decls:0,vars:0,template:function(n,o){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--mat-focus-indicator-display, none);
  border-width: var(--mat-focus-indicator-border-width, 3px);
  border-style: var(--mat-focus-indicator-border-style, solid);
  border-color: var(--mat-focus-indicator-border-color, transparent);
  border-radius: var(--mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --mat-focus-indicator-display: block;
  }
}
`],encapsulation:2,changeDetection:0})}return i})();var Fa=new P("MAT_BUTTON_CONFIG");function ar(i){return i==null?void 0:fo(i)}var sr=(()=>{class i{_elementRef=d(Z);_ngZone=d(I);_animationsDisabled=Ft();_config=d(Fa,{optional:!0});_focusMonitor=d(In);_cleanupClick;_renderer=d(De);_rippleLoader=d(or);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}constructor(){d(vt).load(rr);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t="program",n){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,n):this._elementRef.nativeElement.focus(n)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static \u0275fac=function(n){return new(n||i)};static \u0275dir=tt({type:i,hostAttrs:[1,"mat-mdc-button-base"],hostVars:13,hostBindings:function(n,o){n&2&&(Oe("disabled",o._getDisabledAttribute())("aria-disabled",o._getAriaDisabled())("tabindex",o._getTabIndex()),lo(o.color?"mat-"+o.color:""),Ot("mat-mdc-button-disabled",o.disabled)("mat-mdc-button-disabled-interactive",o.disabledInteractive)("mat-unthemed",!o.color)("_mat-animation-noopable",o._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",Rt],disabled:[2,"disabled","disabled",Rt],ariaDisabled:[2,"aria-disabled","ariaDisabled",Rt],disabledInteractive:[2,"disabledInteractive","disabledInteractive",Rt],tabIndex:[2,"tabIndex","tabIndex",ar],_tabindex:[2,"tabindex","_tabindex",ar]}})}return i})();var La=["matButton",""],Ba=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""]]],za=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]"];var lr=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),cr=(()=>{class i extends sr{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let t=ja(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let n=this._elementRef.nativeElement.classList,o=this._appearance?lr.get(this._appearance):null,r=lr.get(t);o&&n.remove(...o),n.add(...r),this._appearance=t}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=j({type:i,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[Dt],attrs:La,ngContentSelectors:za,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(n,o){n&1&&(An(Ba),Re(0,"span",0),ne(1),ro(2,"span",1),ne(3,1),ao(),ne(4,2),Re(5,"span",2)(6,"span",3)),n&2&&Ot("mdc-button__ripple",!o._isFab)("mdc-fab__ripple",o._isFab)},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--mat-button-text-horizontal-padding, 12px);
  height: var(--mat-button-text-container-height, 40px);
  font-family: var(--mat-button-text-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-text-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-text-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-text-label-text-transform);
  font-weight: var(--mat-button-text-label-text-weight, var(--mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--mat-button-text-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--mat-button-text-label-text-color, var(--mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding: 0 var(--mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--mat-button-text-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-text-touch-target-size, 48px);
  display: var(--mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-filled-container-height, 40px);
  font-family: var(--mat-button-filled-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-filled-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-filled-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-filled-label-text-transform);
  font-weight: var(--mat-button-filled-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--mat-button-filled-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-state-layer-color, var(--mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-filled-touch-target-size, 48px);
  display: var(--mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--mat-button-filled-label-text-color, var(--mat-sys-on-primary));
  background-color: var(--mat-button-filled-container-color, var(--mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--mat-button-filled-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--mat-button-protected-container-elevation-shadow, var(--mat-sys-level1));
  height: var(--mat-button-protected-container-height, 40px);
  font-family: var(--mat-button-protected-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-protected-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-protected-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-protected-label-text-transform);
  font-weight: var(--mat-button-protected-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--mat-button-protected-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-protected-touch-target-size, 48px);
  display: var(--mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--mat-button-protected-label-text-color, var(--mat-sys-primary));
  background-color: var(--mat-button-protected-container-color, var(--mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--mat-button-protected-container-shape, var(--mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--mat-button-protected-hover-container-elevation-shadow, var(--mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--mat-button-protected-focus-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--mat-button-protected-pressed-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-protected-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--mat-button-protected-disabled-container-elevation-shadow, var(--mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-outlined-container-height, 40px);
  font-family: var(--mat-button-outlined-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-outlined-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-outlined-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-outlined-label-text-transform);
  font-weight: var(--mat-button-outlined-label-text-weight, var(--mat-sys-label-large-weight));
  border-radius: var(--mat-button-outlined-container-shape, var(--mat-sys-corner-full));
  border-width: var(--mat-button-outlined-outline-width, 1px);
  padding: 0 var(--mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--mat-button-outlined-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-outlined-touch-target-size, 48px);
  display: var(--mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--mat-button-outlined-label-text-color, var(--mat-sys-primary));
  border-color: var(--mat-button-outlined-outline-color, var(--mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: var(--mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-tonal-container-height, 40px);
  font-family: var(--mat-button-tonal-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-tonal-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-tonal-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-tonal-label-text-transform);
  font-weight: var(--mat-button-tonal-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--mat-button-tonal-label-text-color, var(--mat-sys-on-secondary-container));
  background-color: var(--mat-button-tonal-container-color, var(--mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--mat-button-tonal-container-shape, var(--mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--mat-button-tonal-ripple-color, color-mix(in srgb, var(--mat-sys-on-secondary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-tonal-touch-target-size, 48px);
  display: var(--mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px) * -1);
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return i})();function ja(i){return i.hasAttribute("mat-raised-button")?"elevated":i.hasAttribute("mat-stroked-button")?"outlined":i.hasAttribute("mat-flat-button")?"filled":i.hasAttribute("mat-button")?"text":null}function Va(i,e){if(i&1){let t=Pe();w(0,"div",1)(1,"button",2),Mt("click",function(){ke(t);let o=ht();return Ae(o.action())}),A(2),x()()}if(i&2){let t=ht();z(2),ie(" ",t.data.action," ")}}var Ha=["label"];function Ua(i,e){}var Ka=Math.pow(2,31)-1,he=class{_overlayRef;instance;containerInstance;_afterDismissed=new B;_afterOpened=new B;_onAction=new B;_durationTimeoutId;_dismissedByAction=!1;constructor(e,t){this._overlayRef=t,this.containerInstance=e,e._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(e){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(e,Ka))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}},dr=new P("MatSnackBarData"),Gt=class{politeness="polite";announcementMessage="";viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition="center";verticalPosition="bottom"},Wa=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=tt({type:i,selectors:[["","matSnackBarLabel",""]],hostAttrs:[1,"mat-mdc-snack-bar-label","mdc-snackbar__label"]})}return i})(),Ya=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=tt({type:i,selectors:[["","matSnackBarActions",""]],hostAttrs:[1,"mat-mdc-snack-bar-actions","mdc-snackbar__actions"]})}return i})(),qa=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=tt({type:i,selectors:[["","matSnackBarAction",""]],hostAttrs:[1,"mat-mdc-snack-bar-action","mdc-snackbar__action"]})}return i})(),$a=(()=>{class i{snackBarRef=d(he);data=d(dr);constructor(){}action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=j({type:i,selectors:[["simple-snack-bar"]],hostAttrs:[1,"mat-mdc-simple-snack-bar"],exportAs:["matSnackBar"],decls:3,vars:2,consts:[["matSnackBarLabel",""],["matSnackBarActions",""],["matButton","","matSnackBarAction","",3,"click"]],template:function(n,o){n&1&&(w(0,"div",0),A(1),x(),et(2,Va,3,1,"div",1)),n&2&&(z(),ie(" ",o.data.message,`
`),z(),nt(o.hasAction?2:-1))},dependencies:[cr,Wa,Ya,qa],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2,changeDetection:0})}return i})(),$n="_mat-snack-bar-enter",Xn="_mat-snack-bar-exit",Xa=(()=>{class i extends $t{_ngZone=d(I);_elementRef=d(Z);_changeDetectorRef=d(po);_platform=d($);_animationsDisabled=Ft();snackBarConfig=d(Gt);_document=d(N);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=d(K);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new B;_onExit=new B;_onEnter=new B;_animationState="void";_live;_label;_role;_liveElementId=d(It).getId("mat-snack-bar-container-live-");constructor(){super();let t=this.snackBarConfig;t.politeness==="assertive"&&!t.announcementMessage?this._live="assertive":t.politeness==="off"?this._live="off":this._live="polite",this._platform.FIREFOX&&(this._live==="polite"&&(this._role="status"),this._live==="assertive"&&(this._role="alert"))}attachComponentPortal(t){this._assertNotAttached();let n=this._portalOutlet.attachComponentPortal(t);return this._afterPortalAttached(),n}attachTemplatePortal(t){this._assertNotAttached();let n=this._portalOutlet.attachTemplatePortal(t);return this._afterPortalAttached(),n}attachDomPortal=t=>{this._assertNotAttached();let n=this._portalOutlet.attachDomPortal(t);return this._afterPortalAttached(),n};onAnimationEnd(t){t===Xn?this._completeExit():t===$n&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState="visible",this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?Tt(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd($n)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-snack-bar-fallback-visible"),this.onAnimationEnd($n)},200)))}exit(){return this._destroyed?xt(void 0):(this._ngZone.run(()=>{this._animationState="hidden",this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute("mat-exit",""),clearTimeout(this._announceTimeoutId),this._animationsDisabled?Tt(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Xn)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(Xn),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let t=this._elementRef.nativeElement,n=this.snackBarConfig.panelClass;n&&(Array.isArray(n)?n.forEach(a=>t.classList.add(a)):t.classList.add(n)),this._exposeToModals();let o=this._label.nativeElement,r="mdc-snackbar__label";o.classList.toggle(r,!o.querySelector(`.${r}`))}_exposeToModals(){let t=this._liveElementId,n=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let o=0;o<n.length;o++){let r=n[o],a=r.getAttribute("aria-owns");this._trackedModals.add(r),a?a.indexOf(t)===-1&&r.setAttribute("aria-owns",a+" "+t):r.setAttribute("aria-owns",t)}}_clearFromModals(){this._trackedModals.forEach(t=>{let n=t.getAttribute("aria-owns");if(n){let o=n.replace(this._liveElementId,"").trim();o.length>0?t.setAttribute("aria-owns",o):t.removeAttribute("aria-owns")}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let t=this._elementRef.nativeElement,n=t.querySelector("[aria-hidden]"),o=t.querySelector("[aria-live]");if(n&&o){let r=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&n.contains(document.activeElement)&&(r=document.activeElement),n.removeAttribute("aria-hidden"),o.appendChild(n),r?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=j({type:i,selectors:[["mat-snack-bar-container"]],viewQuery:function(n,o){if(n&1&&so(jn,7)(Ha,7),n&2){let r;Tn(r=Dn())&&(o._portalOutlet=r.first),Tn(r=Dn())&&(o._label=r.first)}},hostAttrs:[1,"mdc-snackbar","mat-mdc-snack-bar-container"],hostVars:6,hostBindings:function(n,o){n&1&&Mt("animationend",function(a){return o.onAnimationEnd(a.animationName)})("animationcancel",function(a){return o.onAnimationEnd(a.animationName)}),n&2&&Ot("mat-snack-bar-container-enter",o._animationState==="visible")("mat-snack-bar-container-exit",o._animationState==="hidden")("mat-snack-bar-container-animations-enabled",!o._animationsDisabled)},features:[Dt],decls:6,vars:3,consts:[["label",""],[1,"mdc-snackbar__surface","mat-mdc-snackbar-surface"],[1,"mat-mdc-snack-bar-label"],["aria-hidden","true"],["cdkPortalOutlet",""]],template:function(n,o){n&1&&(w(0,"div",1)(1,"div",2,0)(3,"div",3),no(4,Ua,0,0,"ng-template",4),x(),it(5,"div"),x()()),n&2&&(z(5),Oe("aria-live",o._live)("role",o._role)("id",o._liveElementId))},dependencies:[jn],styles:[`@keyframes _mat-snack-bar-enter {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes _mat-snack-bar-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-snack-bar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  margin: 8px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snack-bar-container {
  width: 100vw;
}

.mat-snack-bar-container-animations-enabled {
  opacity: 0;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-fallback-visible {
  opacity: 1;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-enter {
  animation: _mat-snack-bar-enter 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-exit {
  animation: _mat-snack-bar-exit 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}

.mat-mdc-snackbar-surface {
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 8px;
}
[dir=rtl] .mat-mdc-snackbar-surface {
  padding-right: 0;
  padding-left: 8px;
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  min-width: 344px;
  max-width: 672px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snackbar-surface {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: active) {
  .mat-mdc-snackbar-surface {
    outline: solid 1px;
  }
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  color: var(--mat-snack-bar-supporting-text-color, var(--mat-sys-inverse-on-surface));
  border-radius: var(--mat-snack-bar-container-shape, var(--mat-sys-corner-extra-small));
  background-color: var(--mat-snack-bar-container-color, var(--mat-sys-inverse-surface));
}

.mdc-snackbar__label {
  width: 100%;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  padding: 14px 8px 14px 16px;
}
[dir=rtl] .mdc-snackbar__label {
  padding-left: 8px;
  padding-right: 16px;
}
.mat-mdc-snack-bar-container .mdc-snackbar__label {
  font-family: var(--mat-snack-bar-supporting-text-font, var(--mat-sys-body-medium-font));
  font-size: var(--mat-snack-bar-supporting-text-size, var(--mat-sys-body-medium-size));
  font-weight: var(--mat-snack-bar-supporting-text-weight, var(--mat-sys-body-medium-weight));
  line-height: var(--mat-snack-bar-supporting-text-line-height, var(--mat-sys-body-medium-line-height));
}

.mat-mdc-snack-bar-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
}

.mat-mdc-snack-bar-handset,
.mat-mdc-snack-bar-container,
.mat-mdc-snack-bar-label {
  flex: 1 1 auto;
}

.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled).mat-unthemed {
  color: var(--mat-snack-bar-button-color, var(--mat-sys-inverse-primary));
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) {
  --mat-button-text-state-layer-color: currentColor;
  --mat-button-text-ripple-color: currentColor;
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) .mat-ripple-element {
  opacity: 0.1;
}
`],encapsulation:2})}return i})(),Ga=new P("mat-snack-bar-default-options",{providedIn:"root",factory:()=>new Gt}),ur=(()=>{class i{_live=d(Fn);_injector=d(K);_breakpointObserver=d(Nn);_parentSnackBar=d(i,{optional:!0,skipSelf:!0});_defaultConfig=d(Ga);_animationsDisabled=Ft();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=$a;snackBarContainerComponent=Xa;handsetCssClass="mat-mdc-snack-bar-handset";get _openedSnackBarRef(){let t=this._parentSnackBar;return t?t._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(t){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=t:this._snackBarRefAtThisLevel=t}constructor(){}openFromComponent(t,n){return this._attach(t,n)}openFromTemplate(t,n){return this._attach(t,n)}open(t,n="",o){let r=D(D({},this._defaultConfig),o);return r.data={message:t,action:n},r.announcementMessage===t&&(r.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,r)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(t,n){let o=n&&n.viewContainerRef&&n.viewContainerRef.injector,r=K.create({parent:o||this._injector,providers:[{provide:Gt,useValue:n}]}),a=new Yt(this.snackBarContainerComponent,n.viewContainerRef,r),s=t.attach(a);return s.instance.snackBarConfig=n,s.instance}_attach(t,n){let o=D(D(D({},new Gt),this._defaultConfig),n),r=this._createOverlay(o),a=this._attachSnackBarContainer(r,o),s=new he(a,r);if(t instanceof Te){let l=new qt(t,null,{$implicit:o.data,snackBarRef:s});s.instance=a.attachTemplatePortal(l)}else{let l=this._createInjector(o,s),c=new Yt(t,void 0,l),u=a.attachComponentPortal(c);s.instance=u.instance}return this._breakpointObserver.observe(Vo.HandsetPortrait).pipe(Ut(r.detachments())).subscribe(l=>{r.overlayElement.classList.toggle(this.handsetCssClass,l.matches)}),o.announcementMessage&&a._onAnnounce.subscribe(()=>{this._live.announce(o.announcementMessage,o.politeness)}),this._animateSnackBar(s,o),this._openedSnackBarRef=s,this._openedSnackBarRef}_animateSnackBar(t,n){t.afterDismissed().subscribe(()=>{this._openedSnackBarRef==t&&(this._openedSnackBarRef=null),n.announcementMessage&&this._live.clear()}),n.duration&&n.duration>0&&t.afterOpened().subscribe(()=>t._dismissAfter(n.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{t.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):t.containerInstance.enter()}_createOverlay(t){let n=new Xt;n.direction=t.direction;let o=Hn(this._injector),r=t.direction==="rtl",a=t.horizontalPosition==="left"||t.horizontalPosition==="start"&&!r||t.horizontalPosition==="end"&&r,s=!a&&t.horizontalPosition!=="center";return a?o.left("0"):s?o.right("0"):o.centerHorizontally(),t.verticalPosition==="top"?o.top("0"):o.bottom("0"),n.positionStrategy=o,n.disableAnimations=this._animationsDisabled,Un(this._injector,n)}_createInjector(t,n){let o=t&&t.viewContainerRef&&t.viewContainerRef.injector;return K.create({parent:o||this._injector,providers:[{provide:he,useValue:n},{provide:dr,useValue:t.data}]})}static \u0275fac=function(n){return new(n||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var qe=class i{snackbar=d(ur);error(e){this.snackbar.open(e,"Close",{duration:5e3,panelClass:["snack-error"]})}success(e){this.snackbar.open(e,"Close",{duration:5e3,panelClass:["snack-success"]})}static \u0275fac=function(t){return new(t||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})};var mr=(i,e)=>{let t=d(bt),n=d(qe);return e(i).pipe(Se(o=>{if(o.status===400)if(o.error.errors){let r=[];for(let a in o.error.errors)o.error.errors[a]&&r.push(o.error.errors[a]);throw r.flat()}else n.error(o.error.title||o.error);if(o.status===401&&n.error(o.error.title||o.error),o.status===403&&n.error("Forbidden"),o.status===404&&t.navigateByUrl("/not-found"),o.status===500){let r={state:{error:o.error}};t.navigateByUrl("/server-error",r)}return Fi(()=>o)}))};var $e=class i{loading=!1;busyRequestCount=0;busy(){this.busyRequestCount++,setTimeout(()=>this.loading=!0)}idle(){this.busyRequestCount--,this.busyRequestCount<=0&&(this.busyRequestCount=0,setTimeout(()=>this.loading=!0))}static \u0275fac=function(t){return new(t||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})};var hr=(i,e)=>{let t=d($e);return t.busy(),e(i).pipe(ko.production?Pi:Hi(100),Ki(()=>t.idle()))};var pr=(i,e)=>{let t=i.clone({withCredentials:!0});return e(t)};var Xe=class i{cartService=d(Fe);accountService=d(_t);init(){return this.accountService.getUserInfo().pipe(qi(e=>{}),Yi(e=>e?this.cartService.getCart():xt(null)),Se(()=>xt(null)))}static \u0275fac=function(t){return new(t||i)};static \u0275prov=E({token:i,factory:i.\u0275fac,providedIn:"root"})};var fr=new P("mat-mdc-dialog-default-options");var v=(function(i){return i[i.State=0]="State",i[i.Transition=1]="Transition",i[i.Sequence=2]="Sequence",i[i.Group=3]="Group",i[i.Animate=4]="Animate",i[i.Keyframes=5]="Keyframes",i[i.Style=6]="Style",i[i.Trigger=7]="Trigger",i[i.Reference=8]="Reference",i[i.AnimateChild=9]="AnimateChild",i[i.AnimateRef=10]="AnimateRef",i[i.Query=11]="Query",i[i.Stagger=12]="Stagger",i})(v||{}),at="*";function gr(i,e=null){return{type:v.Sequence,steps:i,options:e}}function Gn(i){return{type:v.Style,styles:i,offset:null}}var pt=class{_onDoneFns=[];_onStartFns=[];_onDestroyFns=[];_originalOnDoneFns=[];_originalOnStartFns=[];_started=!1;_destroyed=!1;_finished=!1;_position=0;parentPlayer=null;totalTime;constructor(e=0,t=0){this.totalTime=e+t}_onFinish(){this._finished||(this._finished=!0,this._onDoneFns.forEach(e=>e()),this._onDoneFns=[])}onStart(e){this._originalOnStartFns.push(e),this._onStartFns.push(e)}onDone(e){this._originalOnDoneFns.push(e),this._onDoneFns.push(e)}onDestroy(e){this._onDestroyFns.push(e)}hasStarted(){return this._started}init(){}play(){this.hasStarted()||(this._onStart(),this.triggerMicrotask()),this._started=!0}triggerMicrotask(){queueMicrotask(()=>this._onFinish())}_onStart(){this._onStartFns.forEach(e=>e()),this._onStartFns=[]}pause(){}restart(){}finish(){this._onFinish()}destroy(){this._destroyed||(this._destroyed=!0,this.hasStarted()||this._onStart(),this.finish(),this._onDestroyFns.forEach(e=>e()),this._onDestroyFns=[])}reset(){this._started=!1,this._finished=!1,this._onStartFns=this._originalOnStartFns,this._onDoneFns=this._originalOnDoneFns}setPosition(e){this._position=this.totalTime?e*this.totalTime:1}getPosition(){return this.totalTime?this._position/this.totalTime:1}triggerCallback(e){let t=e=="start"?this._onStartFns:this._onDoneFns;t.forEach(n=>n()),t.length=0}},Qt=class{_onDoneFns=[];_onStartFns=[];_finished=!1;_started=!1;_destroyed=!1;_onDestroyFns=[];parentPlayer=null;totalTime=0;players;constructor(e){this.players=e;let t=0,n=0,o=0,r=this.players.length;r==0?queueMicrotask(()=>this._onFinish()):this.players.forEach(a=>{a.onDone(()=>{++t==r&&this._onFinish()}),a.onDestroy(()=>{++n==r&&this._onDestroy()}),a.onStart(()=>{++o==r&&this._onStart()})}),this.totalTime=this.players.reduce((a,s)=>Math.max(a,s.totalTime),0)}_onFinish(){this._finished||(this._finished=!0,this._onDoneFns.forEach(e=>e()),this._onDoneFns=[])}init(){this.players.forEach(e=>e.init())}onStart(e){this._onStartFns.push(e)}_onStart(){this.hasStarted()||(this._started=!0,this._onStartFns.forEach(e=>e()),this._onStartFns=[])}onDone(e){this._onDoneFns.push(e)}onDestroy(e){this._onDestroyFns.push(e)}hasStarted(){return this._started}play(){this.parentPlayer||this.init(),this._onStart(),this.players.forEach(e=>e.play())}pause(){this.players.forEach(e=>e.pause())}restart(){this.players.forEach(e=>e.restart())}finish(){this._onFinish(),this.players.forEach(e=>e.finish())}destroy(){this._onDestroy()}_onDestroy(){this._destroyed||(this._destroyed=!0,this._onFinish(),this.players.forEach(e=>e.destroy()),this._onDestroyFns.forEach(e=>e()),this._onDestroyFns=[])}reset(){this.players.forEach(e=>e.reset()),this._destroyed=!1,this._finished=!1,this._started=!1}setPosition(e){let t=e*this.totalTime;this.players.forEach(n=>{let o=n.totalTime?Math.min(1,t/n.totalTime):1;n.setPosition(o)})}getPosition(){let e=this.players.reduce((t,n)=>t===null||n.totalTime>t.totalTime?n:t,null);return e!=null?e.getPosition():0}beforeDestroy(){this.players.forEach(e=>{e.beforeDestroy&&e.beforeDestroy()})}triggerCallback(e){let t=e=="start"?this._onStartFns:this._onDoneFns;t.forEach(n=>n()),t.length=0}},pe="!";function br(i){return new C(3e3,!1)}function Qa(){return new C(3100,!1)}function Za(){return new C(3101,!1)}function Ja(i){return new C(3001,!1)}function ts(i){return new C(3003,!1)}function es(i){return new C(3004,!1)}function yr(i,e){return new C(3005,!1)}function vr(){return new C(3006,!1)}function Er(){return new C(3007,!1)}function wr(i,e){return new C(3008,!1)}function Sr(i){return new C(3002,!1)}function Cr(i,e,t,n,o){return new C(3010,!1)}function xr(){return new C(3011,!1)}function kr(){return new C(3012,!1)}function Ar(){return new C(3200,!1)}function Tr(){return new C(3202,!1)}function Dr(){return new C(3013,!1)}function Mr(i){return new C(3014,!1)}function Or(i){return new C(3015,!1)}function Rr(i){return new C(3016,!1)}function Pr(i,e){return new C(3404,!1)}function ns(i){return new C(3502,!1)}function Ir(i){return new C(3503,!1)}function Nr(){return new C(3300,!1)}function Fr(i){return new C(3504,!1)}function Lr(i){return new C(3301,!1)}function Br(i,e){return new C(3302,!1)}function zr(i){return new C(3303,!1)}function jr(i,e){return new C(3400,!1)}function Vr(i){return new C(3401,!1)}function Hr(i){return new C(3402,!1)}function Ur(i,e){return new C(3505,!1)}function ft(i){switch(i.length){case 0:return new pt;case 1:return i[0];default:return new Qt(i)}}function ti(i,e,t=new Map,n=new Map){let o=[],r=[],a=-1,s=null;if(e.forEach(l=>{let c=l.get("offset"),u=c==a,m=u&&s||new Map;l.forEach((y,b)=>{let h=b,f=y;if(b!=="offset")switch(h=i.normalizePropertyName(h,o),f){case pe:f=t.get(b);break;case at:f=n.get(b);break;default:f=i.normalizeStyleValue(b,h,f,o);break}m.set(h,f)}),u||r.push(m),s=m,a=c}),o.length)throw ns(o);return r}function Ge(i,e,t,n){switch(e){case"start":i.onStart(()=>n(t&&Qn(t,"start",i)));break;case"done":i.onDone(()=>n(t&&Qn(t,"done",i)));break;case"destroy":i.onDestroy(()=>n(t&&Qn(t,"destroy",i)));break}}function Qn(i,e,t){let n=t.totalTime,o=!!t.disabled,r=Qe(i.element,i.triggerName,i.fromState,i.toState,e||i.phaseName,n??i.totalTime,o),a=i._data;return a!=null&&(r._data=a),r}function Qe(i,e,t,n,o="",r=0,a){return{element:i,triggerName:e,fromState:t,toState:n,phaseName:o,totalTime:r,disabled:!!a}}function X(i,e,t){let n=i.get(e);return n||i.set(e,n=t),n}function ei(i){let e=i.indexOf(":"),t=i.substring(1,e),n=i.slice(e+1);return[t,n]}var is=typeof document>"u"?null:document.documentElement;function Ze(i){let e=i.parentNode||i.host||null;return e===is?null:e}function os(i){return i.substring(1,6)=="ebkit"}var Lt=null,_r=!1;function Kr(i){Lt||(Lt=rs()||{},_r=Lt.style?"WebkitAppearance"in Lt.style:!1);let e=!0;return Lt.style&&!os(i)&&(e=i in Lt.style,!e&&_r&&(e="Webkit"+i.charAt(0).toUpperCase()+i.slice(1)in Lt.style)),e}function rs(){return typeof document<"u"?document.body:null}function ni(i,e){for(;e;){if(e===i)return!0;e=Ze(e)}return!1}function ii(i,e,t){if(t)return Array.from(i.querySelectorAll(e));let n=i.querySelector(e);return n?[n]:[]}var as=1e3,oi="{{",ss="}}",ri="ng-enter",Je="ng-leave",fe="ng-trigger",ge=".ng-trigger",ai="ng-animating",tn=".ng-animating";function mt(i){if(typeof i=="number")return i;let e=i.match(/^(-?[\.\d]+)(m?s)/);return!e||e.length<2?0:Zn(parseFloat(e[1]),e[2])}function Zn(i,e){return e==="s"?i*as:i}function be(i,e,t){return i.hasOwnProperty("duration")?i:cs(i,e,t)}var ls=/^(-?[\.\d]+)(m?s)(?:\s+(-?[\.\d]+)(m?s))?(?:\s+([-a-z]+(?:\(.+?\))?))?$/i;function cs(i,e,t){let n,o=0,r="";if(typeof i=="string"){let a=i.match(ls);if(a===null)return e.push(br(i)),{duration:0,delay:0,easing:""};n=Zn(parseFloat(a[1]),a[2]);let s=a[3];s!=null&&(o=Zn(parseFloat(s),a[4]));let l=a[5];l&&(r=l)}else n=i;if(!t){let a=!1,s=e.length;n<0&&(e.push(Qa()),a=!0),o<0&&(e.push(Za()),a=!0),a&&e.splice(s,0,br(i))}return{duration:n,delay:o,easing:r}}function Wr(i){return i.length?i[0]instanceof Map?i:i.map(e=>new Map(Object.entries(e))):[]}function st(i,e,t){e.forEach((n,o)=>{let r=en(o);t&&!t.has(o)&&t.set(o,i.style[r]),i.style[r]=n})}function Et(i,e){e.forEach((t,n)=>{let o=en(n);i.style[o]=""})}function Zt(i){return Array.isArray(i)?i.length==1?i[0]:gr(i):i}function Yr(i,e,t){let n=e.params||{},o=si(i);o.length&&o.forEach(r=>{n.hasOwnProperty(r)||t.push(Ja(r))})}var Jn=new RegExp(`${oi}\\s*(.+?)\\s*${ss}`,"g");function si(i){let e=[];if(typeof i=="string"){let t;for(;t=Jn.exec(i);)e.push(t[1]);Jn.lastIndex=0}return e}function Jt(i,e,t){let n=`${i}`,o=n.replace(Jn,(r,a)=>{let s=e[a];return s==null&&(t.push(ts(a)),s=""),s.toString()});return o==n?i:o}var ds=/-+([a-z0-9])/g;function en(i){return i.replace(ds,(...e)=>e[1].toUpperCase())}function qr(i,e){return i===0||e===0}function $r(i,e,t){if(t.size&&e.length){let n=e[0],o=[];if(t.forEach((r,a)=>{n.has(a)||o.push(a),n.set(a,r)}),o.length)for(let r=1;r<e.length;r++){let a=e[r];o.forEach(s=>a.set(s,nn(i,s)))}}return e}function G(i,e,t){switch(e.type){case v.Trigger:return i.visitTrigger(e,t);case v.State:return i.visitState(e,t);case v.Transition:return i.visitTransition(e,t);case v.Sequence:return i.visitSequence(e,t);case v.Group:return i.visitGroup(e,t);case v.Animate:return i.visitAnimate(e,t);case v.Keyframes:return i.visitKeyframes(e,t);case v.Style:return i.visitStyle(e,t);case v.Reference:return i.visitReference(e,t);case v.AnimateChild:return i.visitAnimateChild(e,t);case v.AnimateRef:return i.visitAnimateRef(e,t);case v.Query:return i.visitQuery(e,t);case v.Stagger:return i.visitStagger(e,t);default:throw es(e.type)}}function nn(i,e){return window.getComputedStyle(i)[e]}var Ci=(()=>{class i{validateStyleProperty(t){return Kr(t)}containsElement(t,n){return ni(t,n)}getParentElement(t){return Ze(t)}query(t,n,o){return ii(t,n,o)}computeStyle(t,n,o){return o||""}animate(t,n,o,r,a,s=[],l){return new pt(o,r)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=E({token:i,factory:i.\u0275fac})}return i})(),zt=class{static NOOP=new Ci},jt=class{};var us=new Set(["width","height","minWidth","minHeight","maxWidth","maxHeight","left","top","bottom","right","fontSize","outlineWidth","outlineOffset","paddingTop","paddingLeft","paddingBottom","paddingRight","marginTop","marginLeft","marginBottom","marginRight","borderRadius","borderWidth","borderTopWidth","borderLeftWidth","borderRightWidth","borderBottomWidth","textIndent","perspective"]),ln=class extends jt{normalizePropertyName(e,t){return en(e)}normalizeStyleValue(e,t,n,o){let r="",a=n.toString().trim();if(us.has(t)&&n!==0&&n!=="0")if(typeof n=="number")r="px";else{let s=n.match(/^[+-]?[\d\.]+([a-z]*)$/);s&&s[1].length==0&&o.push(yr(e,n))}return a+r}};var cn="*";function ms(i,e){let t=[];return typeof i=="string"?i.split(/\s*,\s*/).forEach(n=>hs(n,t,e)):t.push(i),t}function hs(i,e,t){if(i[0]==":"){let l=ps(i,t);if(typeof l=="function"){e.push(l);return}i=l}let n=i.match(/^(\*|[-\w]+)\s*(<?[=-]>)\s*(\*|[-\w]+)$/);if(n==null||n.length<4)return t.push(Or(i)),e;let o=n[1],r=n[2],a=n[3];e.push(Xr(o,a));let s=o==cn&&a==cn;r[0]=="<"&&!s&&e.push(Xr(a,o))}function ps(i,e){switch(i){case":enter":return"void => *";case":leave":return"* => void";case":increment":return(t,n)=>parseFloat(n)>parseFloat(t);case":decrement":return(t,n)=>parseFloat(n)<parseFloat(t);default:return e.push(Rr(i)),"* => *"}}var on=new Set(["true","1"]),rn=new Set(["false","0"]);function Xr(i,e){let t=on.has(i)||rn.has(i),n=on.has(e)||rn.has(e);return(o,r)=>{let a=i==cn||i==o,s=e==cn||e==r;return!a&&t&&typeof o=="boolean"&&(a=o?on.has(i):rn.has(i)),!s&&n&&typeof r=="boolean"&&(s=r?on.has(e):rn.has(e)),a&&s}}var ra=":self",fs=new RegExp(`s*${ra}s*,?`,"g");function aa(i,e,t,n){return new hi(i).build(e,t,n)}var Gr="",hi=class{_driver;constructor(e){this._driver=e}build(e,t,n){let o=new pi(t);return this._resetContextStyleTimingState(o),G(this,Zt(e),o)}_resetContextStyleTimingState(e){e.currentQuerySelector=Gr,e.collectedStyles=new Map,e.collectedStyles.set(Gr,new Map),e.currentTime=0}visitTrigger(e,t){let n=t.queryCount=0,o=t.depCount=0,r=[],a=[];return e.name.charAt(0)=="@"&&t.errors.push(vr()),e.definitions.forEach(s=>{if(this._resetContextStyleTimingState(t),s.type==v.State){let l=s,c=l.name;c.toString().split(/\s*,\s*/).forEach(u=>{l.name=u,r.push(this.visitState(l,t))}),l.name=c}else if(s.type==v.Transition){let l=this.visitTransition(s,t);n+=l.queryCount,o+=l.depCount,a.push(l)}else t.errors.push(Er())}),{type:v.Trigger,name:e.name,states:r,transitions:a,queryCount:n,depCount:o,options:null}}visitState(e,t){let n=this.visitStyle(e.styles,t),o=e.options&&e.options.params||null;if(n.containsDynamicStyles){let r=new Set,a=o||{};n.styles.forEach(s=>{s instanceof Map&&s.forEach(l=>{si(l).forEach(c=>{a.hasOwnProperty(c)||r.add(c)})})}),r.size&&t.errors.push(wr(e.name,[...r.values()]))}return{type:v.State,name:e.name,style:n,options:o?{params:o}:null}}visitTransition(e,t){t.queryCount=0,t.depCount=0;let n=G(this,Zt(e.animation),t),o=ms(e.expr,t.errors);return{type:v.Transition,matchers:o,animation:n,queryCount:t.queryCount,depCount:t.depCount,options:Bt(e.options)}}visitSequence(e,t){return{type:v.Sequence,steps:e.steps.map(n=>G(this,n,t)),options:Bt(e.options)}}visitGroup(e,t){let n=t.currentTime,o=0,r=e.steps.map(a=>{t.currentTime=n;let s=G(this,a,t);return o=Math.max(o,t.currentTime),s});return t.currentTime=o,{type:v.Group,steps:r,options:Bt(e.options)}}visitAnimate(e,t){let n=ys(e.timings,t.errors);t.currentAnimateTimings=n;let o,r=e.styles?e.styles:Gn({});if(r.type==v.Keyframes)o=this.visitKeyframes(r,t);else{let a=e.styles,s=!1;if(!a){s=!0;let c={};n.easing&&(c.easing=n.easing),a=Gn(c)}t.currentTime+=n.duration+n.delay;let l=this.visitStyle(a,t);l.isEmptyStep=s,o=l}return t.currentAnimateTimings=null,{type:v.Animate,timings:n,style:o,options:null}}visitStyle(e,t){let n=this._makeStyleAst(e,t);return this._validateStyleAst(n,t),n}_makeStyleAst(e,t){let n=[],o=Array.isArray(e.styles)?e.styles:[e.styles];for(let s of o)typeof s=="string"?s===at?n.push(s):t.errors.push(Sr(s)):n.push(new Map(Object.entries(s)));let r=!1,a=null;return n.forEach(s=>{if(s instanceof Map&&(s.has("easing")&&(a=s.get("easing"),s.delete("easing")),!r)){for(let l of s.values())if(l.toString().indexOf(oi)>=0){r=!0;break}}}),{type:v.Style,styles:n,easing:a,offset:e.offset,containsDynamicStyles:r,options:null}}_validateStyleAst(e,t){let n=t.currentAnimateTimings,o=t.currentTime,r=t.currentTime;n&&r>0&&(r-=n.duration+n.delay),e.styles.forEach(a=>{typeof a!="string"&&a.forEach((s,l)=>{let c=t.collectedStyles.get(t.currentQuerySelector),u=c.get(l),m=!0;u&&(r!=o&&r>=u.startTime&&o<=u.endTime&&(t.errors.push(Cr(l,u.startTime,u.endTime,r,o)),m=!1),r=u.startTime),m&&c.set(l,{startTime:r,endTime:o}),t.options&&Yr(s,t.options,t.errors)})})}visitKeyframes(e,t){let n={type:v.Keyframes,styles:[],options:null};if(!t.currentAnimateTimings)return t.errors.push(xr()),n;let o=1,r=0,a=[],s=!1,l=!1,c=0,u=e.steps.map(M=>{let O=this._makeStyleAst(M,t),F=O.offset!=null?O.offset:_s(O.styles),V=0;return F!=null&&(r++,V=O.offset=F),l=l||V<0||V>1,s=s||V<c,c=V,a.push(V),O});l&&t.errors.push(kr()),s&&t.errors.push(Ar());let m=e.steps.length,y=0;r>0&&r<m?t.errors.push(Tr()):r==0&&(y=o/(m-1));let b=m-1,h=t.currentTime,f=t.currentAnimateTimings,k=f.duration;return u.forEach((M,O)=>{let F=y>0?O==b?1:y*O:a[O],V=F*k;t.currentTime=h+f.delay+V,f.duration=V,this._validateStyleAst(M,t),M.offset=F,n.styles.push(M)}),n}visitReference(e,t){return{type:v.Reference,animation:G(this,Zt(e.animation),t),options:Bt(e.options)}}visitAnimateChild(e,t){return t.depCount++,{type:v.AnimateChild,options:Bt(e.options)}}visitAnimateRef(e,t){return{type:v.AnimateRef,animation:this.visitReference(e.animation,t),options:Bt(e.options)}}visitQuery(e,t){let n=t.currentQuerySelector,o=e.options||{};t.queryCount++,t.currentQuery=e;let[r,a]=gs(e.selector);t.currentQuerySelector=n.length?n+" "+r:r,X(t.collectedStyles,t.currentQuerySelector,new Map);let s=G(this,Zt(e.animation),t);return t.currentQuery=null,t.currentQuerySelector=n,{type:v.Query,selector:r,limit:o.limit||0,optional:!!o.optional,includeSelf:a,animation:s,originalSelector:e.selector,options:Bt(e.options)}}visitStagger(e,t){t.currentQuery||t.errors.push(Dr());let n=e.timings==="full"?{duration:0,delay:0,easing:"full"}:be(e.timings,t.errors,!0);return{type:v.Stagger,animation:G(this,Zt(e.animation),t),timings:n,options:null}}};function gs(i){let e=!!i.split(/\s*,\s*/).find(t=>t==ra);return e&&(i=i.replace(fs,"")),i=i.replace(/@\*/g,ge).replace(/@\w+/g,t=>ge+"-"+t.slice(1)).replace(/:animating/g,tn),[i,e]}function bs(i){return i?D({},i):null}var pi=class{errors;queryCount=0;depCount=0;currentTransition=null;currentQuery=null;currentQuerySelector=null;currentAnimateTimings=null;currentTime=0;collectedStyles=new Map;options=null;unsupportedCSSPropertiesFound=new Set;constructor(e){this.errors=e}};function _s(i){if(typeof i=="string")return null;let e=null;if(Array.isArray(i))i.forEach(t=>{if(t instanceof Map&&t.has("offset")){let n=t;e=parseFloat(n.get("offset")),n.delete("offset")}});else if(i instanceof Map&&i.has("offset")){let t=i;e=parseFloat(t.get("offset")),t.delete("offset")}return e}function ys(i,e){if(i.hasOwnProperty("duration"))return i;if(typeof i=="number"){let r=be(i,e).duration;return li(r,0,"")}let t=i;if(t.split(/\s+/).some(r=>r.charAt(0)=="{"&&r.charAt(1)=="{")){let r=li(0,0,"");return r.dynamic=!0,r.strValue=t,r}let o=be(t,e);return li(o.duration,o.delay,o.easing)}function Bt(i){return i?(i=D({},i),i.params&&(i.params=bs(i.params))):i={},i}function li(i,e,t){return{duration:i,delay:e,easing:t}}function xi(i,e,t,n,o,r,a=null,s=!1){return{type:1,element:i,keyframes:e,preStyleProps:t,postStyleProps:n,duration:o,delay:r,totalTime:o+r,easing:a,subTimeline:s}}var ye=class{_map=new Map;get(e){return this._map.get(e)||[]}append(e,t){let n=this._map.get(e);n||this._map.set(e,n=[]),n.push(...t)}has(e){return this._map.has(e)}clear(){this._map.clear()}},vs=1,Es=":enter",ws=new RegExp(Es,"g"),Ss=":leave",Cs=new RegExp(Ss,"g");function sa(i,e,t,n,o,r=new Map,a=new Map,s,l,c=[]){return new fi().buildKeyframes(i,e,t,n,o,r,a,s,l,c)}var fi=class{buildKeyframes(e,t,n,o,r,a,s,l,c,u=[]){c=c||new ye;let m=new gi(e,t,c,o,r,u,[]);m.options=l;let y=l.delay?mt(l.delay):0;m.currentTimeline.delayNextStep(y),m.currentTimeline.setStyles([a],null,m.errors,l),G(this,n,m);let b=m.timelines.filter(h=>h.containsAnimation());if(b.length&&s.size){let h;for(let f=b.length-1;f>=0;f--){let k=b[f];if(k.element===t){h=k;break}}h&&!h.allowOnlyTimelineStyles()&&h.setStyles([s],null,m.errors,l)}return b.length?b.map(h=>h.buildKeyframes()):[xi(t,[],[],[],0,y,"",!1)]}visitTrigger(e,t){}visitState(e,t){}visitTransition(e,t){}visitAnimateChild(e,t){let n=t.subInstructions.get(t.element);if(n){let o=t.createSubContext(e.options),r=t.currentTimeline.currentTime,a=this._visitSubInstructions(n,o,o.options);r!=a&&t.transformIntoNewTimeline(a)}t.previousNode=e}visitAnimateRef(e,t){let n=t.createSubContext(e.options);n.transformIntoNewTimeline(),this._applyAnimationRefDelays([e.options,e.animation.options],t,n),this.visitReference(e.animation,n),t.transformIntoNewTimeline(n.currentTimeline.currentTime),t.previousNode=e}_applyAnimationRefDelays(e,t,n){for(let o of e){let r=o?.delay;if(r){let a=typeof r=="number"?r:mt(Jt(r,o?.params??{},t.errors));n.delayNextStep(a)}}}_visitSubInstructions(e,t,n){let r=t.currentTimeline.currentTime,a=n.duration!=null?mt(n.duration):null,s=n.delay!=null?mt(n.delay):null;return a!==0&&e.forEach(l=>{let c=t.appendInstructionToTimeline(l,a,s);r=Math.max(r,c.duration+c.delay)}),r}visitReference(e,t){t.updateOptions(e.options,!0),G(this,e.animation,t),t.previousNode=e}visitSequence(e,t){let n=t.subContextCount,o=t,r=e.options;if(r&&(r.params||r.delay)&&(o=t.createSubContext(r),o.transformIntoNewTimeline(),r.delay!=null)){o.previousNode.type==v.Style&&(o.currentTimeline.snapshotCurrentStyles(),o.previousNode=dn);let a=mt(r.delay);o.delayNextStep(a)}e.steps.length&&(e.steps.forEach(a=>G(this,a,o)),o.currentTimeline.applyStylesToKeyframe(),o.subContextCount>n&&o.transformIntoNewTimeline()),t.previousNode=e}visitGroup(e,t){let n=[],o=t.currentTimeline.currentTime,r=e.options&&e.options.delay?mt(e.options.delay):0;e.steps.forEach(a=>{let s=t.createSubContext(e.options);r&&s.delayNextStep(r),G(this,a,s),o=Math.max(o,s.currentTimeline.currentTime),n.push(s.currentTimeline)}),n.forEach(a=>t.currentTimeline.mergeTimelineCollectedStyles(a)),t.transformIntoNewTimeline(o),t.previousNode=e}_visitTiming(e,t){if(e.dynamic){let n=e.strValue,o=t.params?Jt(n,t.params,t.errors):n;return be(o,t.errors)}else return{duration:e.duration,delay:e.delay,easing:e.easing}}visitAnimate(e,t){let n=t.currentAnimateTimings=this._visitTiming(e.timings,t),o=t.currentTimeline;n.delay&&(t.incrementTime(n.delay),o.snapshotCurrentStyles());let r=e.style;r.type==v.Keyframes?this.visitKeyframes(r,t):(t.incrementTime(n.duration),this.visitStyle(r,t),o.applyStylesToKeyframe()),t.currentAnimateTimings=null,t.previousNode=e}visitStyle(e,t){let n=t.currentTimeline,o=t.currentAnimateTimings;!o&&n.hasCurrentStyleProperties()&&n.forwardFrame();let r=o&&o.easing||e.easing;e.isEmptyStep?n.applyEmptyStep(r):n.setStyles(e.styles,r,t.errors,t.options),t.previousNode=e}visitKeyframes(e,t){let n=t.currentAnimateTimings,o=t.currentTimeline.duration,r=n.duration,s=t.createSubContext().currentTimeline;s.easing=n.easing,e.styles.forEach(l=>{let c=l.offset||0;s.forwardTime(c*r),s.setStyles(l.styles,l.easing,t.errors,t.options),s.applyStylesToKeyframe()}),t.currentTimeline.mergeTimelineCollectedStyles(s),t.transformIntoNewTimeline(o+r),t.previousNode=e}visitQuery(e,t){let n=t.currentTimeline.currentTime,o=e.options||{},r=o.delay?mt(o.delay):0;r&&(t.previousNode.type===v.Style||n==0&&t.currentTimeline.hasCurrentStyleProperties())&&(t.currentTimeline.snapshotCurrentStyles(),t.previousNode=dn);let a=n,s=t.invokeQuery(e.selector,e.originalSelector,e.limit,e.includeSelf,!!o.optional,t.errors);t.currentQueryTotal=s.length;let l=null;s.forEach((c,u)=>{t.currentQueryIndex=u;let m=t.createSubContext(e.options,c);r&&m.delayNextStep(r),c===t.element&&(l=m.currentTimeline),G(this,e.animation,m),m.currentTimeline.applyStylesToKeyframe();let y=m.currentTimeline.currentTime;a=Math.max(a,y)}),t.currentQueryIndex=0,t.currentQueryTotal=0,t.transformIntoNewTimeline(a),l&&(t.currentTimeline.mergeTimelineCollectedStyles(l),t.currentTimeline.snapshotCurrentStyles()),t.previousNode=e}visitStagger(e,t){let n=t.parentContext,o=t.currentTimeline,r=e.timings,a=Math.abs(r.duration),s=a*(t.currentQueryTotal-1),l=a*t.currentQueryIndex;switch(r.duration<0?"reverse":r.easing){case"reverse":l=s-l;break;case"full":l=n.currentStaggerTime;break}let u=t.currentTimeline;l&&u.delayNextStep(l);let m=u.currentTime;G(this,e.animation,t),t.previousNode=e,n.currentStaggerTime=o.currentTime-m+(o.startTime-n.currentTimeline.startTime)}},dn={},gi=class i{_driver;element;subInstructions;_enterClassName;_leaveClassName;errors;timelines;parentContext=null;currentTimeline;currentAnimateTimings=null;previousNode=dn;subContextCount=0;options={};currentQueryIndex=0;currentQueryTotal=0;currentStaggerTime=0;constructor(e,t,n,o,r,a,s,l){this._driver=e,this.element=t,this.subInstructions=n,this._enterClassName=o,this._leaveClassName=r,this.errors=a,this.timelines=s,this.currentTimeline=l||new un(this._driver,t,0),s.push(this.currentTimeline)}get params(){return this.options.params}updateOptions(e,t){if(!e)return;let n=e,o=this.options;n.duration!=null&&(o.duration=mt(n.duration)),n.delay!=null&&(o.delay=mt(n.delay));let r=n.params;if(r){let a=o.params;a||(a=this.options.params={}),Object.keys(r).forEach(s=>{(!t||!a.hasOwnProperty(s))&&(a[s]=Jt(r[s],a,this.errors))})}}_copyOptions(){let e={};if(this.options){let t=this.options.params;if(t){let n=e.params={};Object.keys(t).forEach(o=>{n[o]=t[o]})}}return e}createSubContext(e=null,t,n){let o=t||this.element,r=new i(this._driver,o,this.subInstructions,this._enterClassName,this._leaveClassName,this.errors,this.timelines,this.currentTimeline.fork(o,n||0));return r.previousNode=this.previousNode,r.currentAnimateTimings=this.currentAnimateTimings,r.options=this._copyOptions(),r.updateOptions(e),r.currentQueryIndex=this.currentQueryIndex,r.currentQueryTotal=this.currentQueryTotal,r.parentContext=this,this.subContextCount++,r}transformIntoNewTimeline(e){return this.previousNode=dn,this.currentTimeline=this.currentTimeline.fork(this.element,e),this.timelines.push(this.currentTimeline),this.currentTimeline}appendInstructionToTimeline(e,t,n){let o={duration:t??e.duration,delay:this.currentTimeline.currentTime+(n??0)+e.delay,easing:""},r=new bi(this._driver,e.element,e.keyframes,e.preStyleProps,e.postStyleProps,o,e.stretchStartingKeyframe);return this.timelines.push(r),o}incrementTime(e){this.currentTimeline.forwardTime(this.currentTimeline.duration+e)}delayNextStep(e){e>0&&this.currentTimeline.delayNextStep(e)}invokeQuery(e,t,n,o,r,a){let s=[];if(o&&s.push(this.element),e.length>0){e=e.replace(ws,"."+this._enterClassName),e=e.replace(Cs,"."+this._leaveClassName);let l=n!=1,c=this._driver.query(this.element,e,l);n!==0&&(c=n<0?c.slice(c.length+n,c.length):c.slice(0,n)),s.push(...c)}return!r&&s.length==0&&a.push(Mr(t)),s}},un=class i{_driver;element;startTime;_elementTimelineStylesLookup;duration=0;easing=null;_previousKeyframe=new Map;_currentKeyframe=new Map;_keyframes=new Map;_styleSummary=new Map;_localTimelineStyles=new Map;_globalTimelineStyles;_pendingStyles=new Map;_backFill=new Map;_currentEmptyStepKeyframe=null;constructor(e,t,n,o){this._driver=e,this.element=t,this.startTime=n,this._elementTimelineStylesLookup=o,this._elementTimelineStylesLookup||(this._elementTimelineStylesLookup=new Map),this._globalTimelineStyles=this._elementTimelineStylesLookup.get(t),this._globalTimelineStyles||(this._globalTimelineStyles=this._localTimelineStyles,this._elementTimelineStylesLookup.set(t,this._localTimelineStyles)),this._loadKeyframe()}containsAnimation(){switch(this._keyframes.size){case 0:return!1;case 1:return this.hasCurrentStyleProperties();default:return!0}}hasCurrentStyleProperties(){return this._currentKeyframe.size>0}get currentTime(){return this.startTime+this.duration}delayNextStep(e){let t=this._keyframes.size===1&&this._pendingStyles.size;this.duration||t?(this.forwardTime(this.currentTime+e),t&&this.snapshotCurrentStyles()):this.startTime+=e}fork(e,t){return this.applyStylesToKeyframe(),new i(this._driver,e,t||this.currentTime,this._elementTimelineStylesLookup)}_loadKeyframe(){this._currentKeyframe&&(this._previousKeyframe=this._currentKeyframe),this._currentKeyframe=this._keyframes.get(this.duration),this._currentKeyframe||(this._currentKeyframe=new Map,this._keyframes.set(this.duration,this._currentKeyframe))}forwardFrame(){this.duration+=vs,this._loadKeyframe()}forwardTime(e){this.applyStylesToKeyframe(),this.duration=e,this._loadKeyframe()}_updateStyle(e,t){this._localTimelineStyles.set(e,t),this._globalTimelineStyles.set(e,t),this._styleSummary.set(e,{time:this.currentTime,value:t})}allowOnlyTimelineStyles(){return this._currentEmptyStepKeyframe!==this._currentKeyframe}applyEmptyStep(e){e&&this._previousKeyframe.set("easing",e);for(let[t,n]of this._globalTimelineStyles)this._backFill.set(t,n||at),this._currentKeyframe.set(t,at);this._currentEmptyStepKeyframe=this._currentKeyframe}setStyles(e,t,n,o){t&&this._previousKeyframe.set("easing",t);let r=o&&o.params||{},a=xs(e,this._globalTimelineStyles);for(let[s,l]of a){let c=Jt(l,r,n);this._pendingStyles.set(s,c),this._localTimelineStyles.has(s)||this._backFill.set(s,this._globalTimelineStyles.get(s)??at),this._updateStyle(s,c)}}applyStylesToKeyframe(){this._pendingStyles.size!=0&&(this._pendingStyles.forEach((e,t)=>{this._currentKeyframe.set(t,e)}),this._pendingStyles.clear(),this._localTimelineStyles.forEach((e,t)=>{this._currentKeyframe.has(t)||this._currentKeyframe.set(t,e)}))}snapshotCurrentStyles(){for(let[e,t]of this._localTimelineStyles)this._pendingStyles.set(e,t),this._updateStyle(e,t)}getFinalKeyframe(){return this._keyframes.get(this.duration)}get properties(){let e=[];for(let t in this._currentKeyframe)e.push(t);return e}mergeTimelineCollectedStyles(e){e._styleSummary.forEach((t,n)=>{let o=this._styleSummary.get(n);(!o||t.time>o.time)&&this._updateStyle(n,t.value)})}buildKeyframes(){this.applyStylesToKeyframe();let e=new Set,t=new Set,n=this._keyframes.size===1&&this.duration===0,o=[];this._keyframes.forEach((s,l)=>{let c=new Map([...this._backFill,...s]);c.forEach((u,m)=>{u===pe?e.add(m):u===at&&t.add(m)}),n||c.set("offset",l/this.duration),o.push(c)});let r=[...e.values()],a=[...t.values()];if(n){let s=o[0],l=new Map(s);s.set("offset",0),l.set("offset",1),o=[s,l]}return xi(this.element,o,r,a,this.duration,this.startTime,this.easing,!1)}},bi=class extends un{keyframes;preStyleProps;postStyleProps;_stretchStartingKeyframe;timings;constructor(e,t,n,o,r,a,s=!1){super(e,t,a.delay),this.keyframes=n,this.preStyleProps=o,this.postStyleProps=r,this._stretchStartingKeyframe=s,this.timings={duration:a.duration,delay:a.delay,easing:a.easing}}containsAnimation(){return this.keyframes.length>1}buildKeyframes(){let e=this.keyframes,{delay:t,duration:n,easing:o}=this.timings;if(this._stretchStartingKeyframe&&t){let r=[],a=n+t,s=t/a,l=new Map(e[0]);l.set("offset",0),r.push(l);let c=new Map(e[0]);c.set("offset",Qr(s)),r.push(c);let u=e.length-1;for(let m=1;m<=u;m++){let y=new Map(e[m]),b=y.get("offset"),h=t+b*n;y.set("offset",Qr(h/a)),r.push(y)}n=a,t=0,o="",e=r}return xi(this.element,e,this.preStyleProps,this.postStyleProps,n,t,o,!0)}};function Qr(i,e=3){let t=Math.pow(10,e-1);return Math.round(i*t)/t}function xs(i,e){let t=new Map,n;return i.forEach(o=>{if(o==="*"){n??=e.keys();for(let r of n)t.set(r,at)}else for(let[r,a]of o)t.set(r,a)}),t}function Zr(i,e,t,n,o,r,a,s,l,c,u,m,y){return{type:0,element:i,triggerName:e,isRemovalTransition:o,fromState:t,fromStyles:r,toState:n,toStyles:a,timelines:s,queriedElements:l,preStyleProps:c,postStyleProps:u,totalTime:m,errors:y}}var ci={},mn=class{_triggerName;ast;_stateStyles;constructor(e,t,n){this._triggerName=e,this.ast=t,this._stateStyles=n}match(e,t,n,o){return ks(this.ast.matchers,e,t,n,o)}buildStyles(e,t,n){let o=this._stateStyles.get("*");return e!==void 0&&(o=this._stateStyles.get(e?.toString())||o),o?o.buildStyles(t,n):new Map}build(e,t,n,o,r,a,s,l,c,u){let m=[],y=this.ast.options&&this.ast.options.params||ci,b=s&&s.params||ci,h=this.buildStyles(n,b,m),f=l&&l.params||ci,k=this.buildStyles(o,f,m),M=new Set,O=new Map,F=new Map,V=o==="void",Vt={params:la(f,y),delay:this.ast.options?.delay},ct=u?[]:sa(e,t,this.ast.animation,r,a,h,k,Vt,c,m),U=0;return ct.forEach(W=>{U=Math.max(W.duration+W.delay,U)}),m.length?Zr(t,this._triggerName,n,o,V,h,k,[],[],O,F,U,m):(ct.forEach(W=>{let wt=W.element,Ht=X(O,wt,new Set);W.preStyleProps.forEach(St=>Ht.add(St));let ki=X(F,wt,new Set);W.postStyleProps.forEach(St=>ki.add(St)),wt!==t&&M.add(wt)}),Zr(t,this._triggerName,n,o,V,h,k,ct,[...M.values()],O,F,U))}};function ks(i,e,t,n,o){return i.some(r=>r(e,t,n,o))}function la(i,e){let t=D({},e);return Object.entries(i).forEach(([n,o])=>{o!=null&&(t[n]=o)}),t}var _i=class{styles;defaultParams;normalizer;constructor(e,t,n){this.styles=e,this.defaultParams=t,this.normalizer=n}buildStyles(e,t){let n=new Map,o=la(e,this.defaultParams);return this.styles.styles.forEach(r=>{typeof r!="string"&&r.forEach((a,s)=>{a&&(a=Jt(a,o,t));let l=this.normalizer.normalizePropertyName(s,t);a=this.normalizer.normalizeStyleValue(s,l,a,t),n.set(s,a)})}),n}};function As(i,e,t){return new yi(i,e,t)}var yi=class{name;ast;_normalizer;transitionFactories=[];fallbackTransition;states=new Map;constructor(e,t,n){this.name=e,this.ast=t,this._normalizer=n,t.states.forEach(o=>{let r=o.options&&o.options.params||{};this.states.set(o.name,new _i(o.style,r,n))}),Jr(this.states,"true","1"),Jr(this.states,"false","0"),t.transitions.forEach(o=>{this.transitionFactories.push(new mn(e,o,this.states))}),this.fallbackTransition=Ts(e,this.states)}get containsQueries(){return this.ast.queryCount>0}matchTransition(e,t,n,o){return this.transitionFactories.find(a=>a.match(e,t,n,o))||null}matchStyles(e,t,n){return this.fallbackTransition.buildStyles(e,t,n)}};function Ts(i,e,t){let n=[(a,s)=>!0],o={type:v.Sequence,steps:[],options:null},r={type:v.Transition,animation:o,matchers:n,options:null,queryCount:0,depCount:0};return new mn(i,r,e)}function Jr(i,e,t){i.has(e)?i.has(t)||i.set(t,i.get(e)):i.has(t)&&i.set(e,i.get(t))}var Ds=new ye,vi=class{bodyNode;_driver;_normalizer;_animations=new Map;_playersById=new Map;players=[];constructor(e,t,n){this.bodyNode=e,this._driver=t,this._normalizer=n}register(e,t){let n=[],o=[],r=aa(this._driver,t,n,o);if(n.length)throw Ir(n);this._animations.set(e,r)}_buildPlayer(e,t,n){let o=e.element,r=ti(this._normalizer,e.keyframes,t,n);return this._driver.animate(o,r,e.duration,e.delay,e.easing,[],!0)}create(e,t,n={}){let o=[],r=this._animations.get(e),a,s=new Map;if(r?(a=sa(this._driver,t,r,ri,Je,new Map,new Map,n,Ds,o),a.forEach(u=>{let m=X(s,u.element,new Map);u.postStyleProps.forEach(y=>m.set(y,null))})):(o.push(Nr()),a=[]),o.length)throw Fr(o);s.forEach((u,m)=>{u.forEach((y,b)=>{u.set(b,this._driver.computeStyle(m,b,at))})});let l=a.map(u=>{let m=s.get(u.element);return this._buildPlayer(u,new Map,m)}),c=ft(l);return this._playersById.set(e,c),c.onDestroy(()=>this.destroy(e)),this.players.push(c),c}destroy(e){let t=this._getPlayer(e);t.destroy(),this._playersById.delete(e);let n=this.players.indexOf(t);n>=0&&this.players.splice(n,1)}_getPlayer(e){let t=this._playersById.get(e);if(!t)throw Lr(e);return t}listen(e,t,n,o){let r=Qe(t,"","","");return Ge(this._getPlayer(e),n,r,o),()=>{}}command(e,t,n,o){if(n=="register"){this.register(e,o[0]);return}if(n=="create"){let a=o[0]||{};this.create(e,t,a);return}let r=this._getPlayer(e);switch(n){case"play":r.play();break;case"pause":r.pause();break;case"reset":r.reset();break;case"restart":r.restart();break;case"finish":r.finish();break;case"init":r.init();break;case"setPosition":r.setPosition(parseFloat(o[0]));break;case"destroy":this.destroy(e);break}}},ta="ng-animate-queued",Ms=".ng-animate-queued",di="ng-animate-disabled",Os=".ng-animate-disabled",Rs="ng-star-inserted",Ps=".ng-star-inserted",Is=[],ca={namespaceId:"",setForRemoval:!1,setForMove:!1,hasAnimation:!1,removedBeforeQueried:!1},Ns={namespaceId:"",setForMove:!1,setForRemoval:!1,hasAnimation:!1,removedBeforeQueried:!0},lt="__ng_removed",ve=class{namespaceId;value;options;get params(){return this.options.params}constructor(e,t=""){this.namespaceId=t;let n=e&&e.hasOwnProperty("value"),o=n?e.value:e;if(this.value=Ls(o),n){let r=e,{value:a}=r,s=Mi(r,["value"]);this.options=s}else this.options={};this.options.params||(this.options.params={})}absorbOptions(e){let t=e.params;if(t){let n=this.options.params;Object.keys(t).forEach(o=>{n[o]==null&&(n[o]=t[o])})}}},_e="void",ui=new ve(_e),Ei=class{id;hostElement;_engine;players=[];_triggers=new Map;_queue=[];_elementListeners=new Map;_hostClassName;constructor(e,t,n){this.id=e,this.hostElement=t,this._engine=n,this._hostClassName="ng-tns-"+e,rt(t,this._hostClassName)}listen(e,t,n,o){if(!this._triggers.has(t))throw Br(n,t);if(n==null||n.length==0)throw zr(t);if(!Bs(n))throw jr(n,t);let r=X(this._elementListeners,e,[]),a={name:t,phase:n,callback:o};r.push(a);let s=X(this._engine.statesByElement,e,new Map);return s.has(t)||(rt(e,fe),rt(e,fe+"-"+t),s.set(t,ui)),()=>{this._engine.afterFlush(()=>{let l=r.indexOf(a);l>=0&&r.splice(l,1),this._triggers.has(t)||s.delete(t)})}}register(e,t){return this._triggers.has(e)?!1:(this._triggers.set(e,t),!0)}_getTrigger(e){let t=this._triggers.get(e);if(!t)throw Vr(e);return t}trigger(e,t,n,o=!0){let r=this._getTrigger(t),a=new Ee(this.id,t,e),s=this._engine.statesByElement.get(e);s||(rt(e,fe),rt(e,fe+"-"+t),this._engine.statesByElement.set(e,s=new Map));let l=s.get(t),c=new ve(n,this.id);if(!(n&&n.hasOwnProperty("value"))&&l&&c.absorbOptions(l.options),s.set(t,c),l||(l=ui),!(c.value===_e)&&l.value===c.value){if(!Vs(l.params,c.params)){let f=[],k=r.matchStyles(l.value,l.params,f),M=r.matchStyles(c.value,c.params,f);f.length?this._engine.reportError(f):this._engine.afterFlush(()=>{Et(e,k),st(e,M)})}return}let y=X(this._engine.playersByElement,e,[]);y.forEach(f=>{f.namespaceId==this.id&&f.triggerName==t&&f.queued&&f.destroy()});let b=r.matchTransition(l.value,c.value,e,c.params),h=!1;if(!b){if(!o)return;b=r.fallbackTransition,h=!0}return this._engine.totalQueuedPlayers++,this._queue.push({element:e,triggerName:t,transition:b,fromState:l,toState:c,player:a,isFallbackTransition:h}),h||(rt(e,ta),a.onStart(()=>{te(e,ta)})),a.onDone(()=>{let f=this.players.indexOf(a);f>=0&&this.players.splice(f,1);let k=this._engine.playersByElement.get(e);if(k){let M=k.indexOf(a);M>=0&&k.splice(M,1)}}),this.players.push(a),y.push(a),a}deregister(e){this._triggers.delete(e),this._engine.statesByElement.forEach(t=>t.delete(e)),this._elementListeners.forEach((t,n)=>{this._elementListeners.set(n,t.filter(o=>o.name!=e))})}clearElementCache(e){this._engine.statesByElement.delete(e),this._elementListeners.delete(e);let t=this._engine.playersByElement.get(e);t&&(t.forEach(n=>n.destroy()),this._engine.playersByElement.delete(e))}_signalRemovalForInnerTriggers(e,t){let n=this._engine.driver.query(e,ge,!0);n.forEach(o=>{if(o[lt])return;let r=this._engine.fetchNamespacesByElement(o);r.size?r.forEach(a=>a.triggerLeaveAnimation(o,t,!1,!0)):this.clearElementCache(o)}),this._engine.afterFlushAnimationsDone(()=>n.forEach(o=>this.clearElementCache(o)))}triggerLeaveAnimation(e,t,n,o){let r=this._engine.statesByElement.get(e),a=new Map;if(r){let s=[];if(r.forEach((l,c)=>{if(a.set(c,l.value),this._triggers.has(c)){let u=this.trigger(e,c,_e,o);u&&s.push(u)}}),s.length)return this._engine.markElementAsRemoved(this.id,e,!0,t,a),n&&ft(s).onDone(()=>this._engine.processLeaveNode(e)),!0}return!1}prepareLeaveAnimationListeners(e){let t=this._elementListeners.get(e),n=this._engine.statesByElement.get(e);if(t&&n){let o=new Set;t.forEach(r=>{let a=r.name;if(o.has(a))return;o.add(a);let l=this._triggers.get(a).fallbackTransition,c=n.get(a)||ui,u=new ve(_e),m=new Ee(this.id,a,e);this._engine.totalQueuedPlayers++,this._queue.push({element:e,triggerName:a,transition:l,fromState:c,toState:u,player:m,isFallbackTransition:!0})})}}removeNode(e,t){let n=this._engine;if(e.childElementCount&&this._signalRemovalForInnerTriggers(e,t),this.triggerLeaveAnimation(e,t,!0))return;let o=!1;if(n.totalAnimations){let r=n.players.length?n.playersByQueriedElement.get(e):[];if(r&&r.length)o=!0;else{let a=e;for(;a=a.parentNode;)if(n.statesByElement.get(a)){o=!0;break}}}if(this.prepareLeaveAnimationListeners(e),o)n.markElementAsRemoved(this.id,e,!1,t);else{let r=e[lt];(!r||r===ca)&&(n.afterFlush(()=>this.clearElementCache(e)),n.destroyInnerAnimations(e),n._onRemovalComplete(e,t))}}insertNode(e,t){rt(e,this._hostClassName)}drainQueuedTransitions(e){let t=[];return this._queue.forEach(n=>{let o=n.player;if(o.destroyed)return;let r=n.element,a=this._elementListeners.get(r);a&&a.forEach(s=>{if(s.name==n.triggerName){let l=Qe(r,n.triggerName,n.fromState.value,n.toState.value);l._data=e,Ge(n.player,s.phase,l,s.callback)}}),o.markedForDestroy?this._engine.afterFlush(()=>{o.destroy()}):t.push(n)}),this._queue=[],t.sort((n,o)=>{let r=n.transition.ast.depCount,a=o.transition.ast.depCount;return r==0||a==0?r-a:this._engine.driver.containsElement(n.element,o.element)?1:-1})}destroy(e){this.players.forEach(t=>t.destroy()),this._signalRemovalForInnerTriggers(this.hostElement,e)}},wi=class{bodyNode;driver;_normalizer;players=[];newHostElements=new Map;playersByElement=new Map;playersByQueriedElement=new Map;statesByElement=new Map;disabledNodes=new Set;totalAnimations=0;totalQueuedPlayers=0;_namespaceLookup={};_namespaceList=[];_flushFns=[];_whenQuietFns=[];namespacesByHostElement=new Map;collectedEnterElements=[];collectedLeaveElements=[];onRemovalComplete=(e,t)=>{};_onRemovalComplete(e,t){this.onRemovalComplete(e,t)}constructor(e,t,n){this.bodyNode=e,this.driver=t,this._normalizer=n}get queuedPlayers(){let e=[];return this._namespaceList.forEach(t=>{t.players.forEach(n=>{n.queued&&e.push(n)})}),e}createNamespace(e,t){let n=new Ei(e,t,this);return this.bodyNode&&this.driver.containsElement(this.bodyNode,t)?this._balanceNamespaceList(n,t):(this.newHostElements.set(t,n),this.collectEnterElement(t)),this._namespaceLookup[e]=n}_balanceNamespaceList(e,t){let n=this._namespaceList,o=this.namespacesByHostElement;if(n.length-1>=0){let a=!1,s=this.driver.getParentElement(t);for(;s;){let l=o.get(s);if(l){let c=n.indexOf(l);n.splice(c+1,0,e),a=!0;break}s=this.driver.getParentElement(s)}a||n.unshift(e)}else n.push(e);return o.set(t,e),e}register(e,t){let n=this._namespaceLookup[e];return n||(n=this.createNamespace(e,t)),n}registerTrigger(e,t,n){let o=this._namespaceLookup[e];o&&o.register(t,n)&&this.totalAnimations++}destroy(e,t){e&&(this.afterFlush(()=>{}),this.afterFlushAnimationsDone(()=>{let n=this._fetchNamespace(e);this.namespacesByHostElement.delete(n.hostElement);let o=this._namespaceList.indexOf(n);o>=0&&this._namespaceList.splice(o,1),n.destroy(t),delete this._namespaceLookup[e]}))}_fetchNamespace(e){return this._namespaceLookup[e]}fetchNamespacesByElement(e){let t=new Set,n=this.statesByElement.get(e);if(n){for(let o of n.values())if(o.namespaceId){let r=this._fetchNamespace(o.namespaceId);r&&t.add(r)}}return t}trigger(e,t,n,o){if(an(t)){let r=this._fetchNamespace(e);if(r)return r.trigger(t,n,o),!0}return!1}insertNode(e,t,n,o){if(!an(t))return;let r=t[lt];if(r&&r.setForRemoval){r.setForRemoval=!1,r.setForMove=!0;let a=this.collectedLeaveElements.indexOf(t);a>=0&&this.collectedLeaveElements.splice(a,1)}if(e){let a=this._fetchNamespace(e);a&&a.insertNode(t,n)}o&&this.collectEnterElement(t)}collectEnterElement(e){this.collectedEnterElements.push(e)}markElementAsDisabled(e,t){t?this.disabledNodes.has(e)||(this.disabledNodes.add(e),rt(e,di)):this.disabledNodes.has(e)&&(this.disabledNodes.delete(e),te(e,di))}removeNode(e,t,n){if(an(t)){let o=e?this._fetchNamespace(e):null;o?o.removeNode(t,n):this.markElementAsRemoved(e,t,!1,n);let r=this.namespacesByHostElement.get(t);r&&r.id!==e&&r.removeNode(t,n)}else this._onRemovalComplete(t,n)}markElementAsRemoved(e,t,n,o,r){this.collectedLeaveElements.push(t),t[lt]={namespaceId:e,setForRemoval:o,hasAnimation:n,removedBeforeQueried:!1,previousTriggersValues:r}}listen(e,t,n,o,r){return an(t)?this._fetchNamespace(e).listen(t,n,o,r):()=>{}}_buildInstruction(e,t,n,o,r){return e.transition.build(this.driver,e.element,e.fromState.value,e.toState.value,n,o,e.fromState.options,e.toState.options,t,r)}destroyInnerAnimations(e){let t=this.driver.query(e,ge,!0);t.forEach(n=>this.destroyActiveAnimationsForElement(n)),this.playersByQueriedElement.size!=0&&(t=this.driver.query(e,tn,!0),t.forEach(n=>this.finishActiveQueriedAnimationOnElement(n)))}destroyActiveAnimationsForElement(e){let t=this.playersByElement.get(e);t&&t.forEach(n=>{n.queued?n.markedForDestroy=!0:n.destroy()})}finishActiveQueriedAnimationOnElement(e){let t=this.playersByQueriedElement.get(e);t&&t.forEach(n=>n.finish())}whenRenderingDone(){return new Promise(e=>{if(this.players.length)return ft(this.players).onDone(()=>e());e()})}processLeaveNode(e){let t=e[lt];if(t&&t.setForRemoval){if(e[lt]=ca,t.namespaceId){this.destroyInnerAnimations(e);let n=this._fetchNamespace(t.namespaceId);n&&n.clearElementCache(e)}this._onRemovalComplete(e,t.setForRemoval)}e.classList?.contains(di)&&this.markElementAsDisabled(e,!1),this.driver.query(e,Os,!0).forEach(n=>{this.markElementAsDisabled(n,!1)})}flush(e=-1){let t=[];if(this.newHostElements.size&&(this.newHostElements.forEach((n,o)=>this._balanceNamespaceList(n,o)),this.newHostElements.clear()),this.totalAnimations&&this.collectedEnterElements.length)for(let n=0;n<this.collectedEnterElements.length;n++){let o=this.collectedEnterElements[n];rt(o,Rs)}if(this._namespaceList.length&&(this.totalQueuedPlayers||this.collectedLeaveElements.length)){let n=[];try{t=this._flushAnimations(n,e)}finally{for(let o=0;o<n.length;o++)n[o]()}}else for(let n=0;n<this.collectedLeaveElements.length;n++){let o=this.collectedLeaveElements[n];this.processLeaveNode(o)}if(this.totalQueuedPlayers=0,this.collectedEnterElements.length=0,this.collectedLeaveElements.length=0,this._flushFns.forEach(n=>n()),this._flushFns=[],this._whenQuietFns.length){let n=this._whenQuietFns;this._whenQuietFns=[],t.length?ft(t).onDone(()=>{n.forEach(o=>o())}):n.forEach(o=>o())}}reportError(e){throw Hr(e)}_flushAnimations(e,t){let n=new ye,o=[],r=new Map,a=[],s=new Map,l=new Map,c=new Map,u=new Set;this.disabledNodes.forEach(p=>{u.add(p);let g=this.driver.query(p,Ms,!0);for(let _=0;_<g.length;_++)u.add(g[_])});let m=this.bodyNode,y=Array.from(this.statesByElement.keys()),b=ia(y,this.collectedEnterElements),h=new Map,f=0;b.forEach((p,g)=>{let _=ri+f++;h.set(g,_),p.forEach(S=>rt(S,_))});let k=[],M=new Set,O=new Set;for(let p=0;p<this.collectedLeaveElements.length;p++){let g=this.collectedLeaveElements[p],_=g[lt];_&&_.setForRemoval&&(k.push(g),M.add(g),_.hasAnimation?this.driver.query(g,Ps,!0).forEach(S=>M.add(S)):O.add(g))}let F=new Map,V=ia(y,Array.from(M));V.forEach((p,g)=>{let _=Je+f++;F.set(g,_),p.forEach(S=>rt(S,_))}),e.push(()=>{b.forEach((p,g)=>{let _=h.get(g);p.forEach(S=>te(S,_))}),V.forEach((p,g)=>{let _=F.get(g);p.forEach(S=>te(S,_))}),k.forEach(p=>{this.processLeaveNode(p)})});let Vt=[],ct=[];for(let p=this._namespaceList.length-1;p>=0;p--)this._namespaceList[p].drainQueuedTransitions(t).forEach(_=>{let S=_.player,L=_.element;if(Vt.push(S),this.collectedEnterElements.length){let H=L[lt];if(H&&H.setForMove){if(H.previousTriggersValues&&H.previousTriggersValues.has(_.triggerName)){let Ct=H.previousTriggersValues.get(_.triggerName),J=this.statesByElement.get(_.element);if(J&&J.has(_.triggerName)){let we=J.get(_.triggerName);we.value=Ct,J.set(_.triggerName,we)}}S.destroy();return}}let dt=!m||!this.driver.containsElement(m,L),Q=F.get(L),gt=h.get(L),T=this._buildInstruction(_,n,gt,Q,dt);if(T.errors&&T.errors.length){ct.push(T);return}if(dt){S.onStart(()=>Et(L,T.fromStyles)),S.onDestroy(()=>st(L,T.toStyles)),o.push(S);return}if(_.isFallbackTransition){S.onStart(()=>Et(L,T.fromStyles)),S.onDestroy(()=>st(L,T.toStyles)),o.push(S);return}let Di=[];T.timelines.forEach(H=>{H.stretchStartingKeyframe=!0,this.disabledNodes.has(H.element)||Di.push(H)}),T.timelines=Di,n.append(L,T.timelines);let ga={instruction:T,player:S,element:L};a.push(ga),T.queriedElements.forEach(H=>X(s,H,[]).push(S)),T.preStyleProps.forEach((H,Ct)=>{if(H.size){let J=l.get(Ct);J||l.set(Ct,J=new Set),H.forEach((we,En)=>J.add(En))}}),T.postStyleProps.forEach((H,Ct)=>{let J=c.get(Ct);J||c.set(Ct,J=new Set),H.forEach((we,En)=>J.add(En))})});if(ct.length){let p=[];ct.forEach(g=>{p.push(Ur(g.triggerName,g.errors))}),Vt.forEach(g=>g.destroy()),this.reportError(p)}let U=new Map,W=new Map;a.forEach(p=>{let g=p.element;n.has(g)&&(W.set(g,g),this._beforeAnimationBuild(p.player.namespaceId,p.instruction,U))}),o.forEach(p=>{let g=p.element;this._getPreviousPlayers(g,!1,p.namespaceId,p.triggerName,null).forEach(S=>{X(U,g,[]).push(S),S.destroy()})});let wt=k.filter(p=>oa(p,l,c)),Ht=new Map;na(Ht,this.driver,O,c,at).forEach(p=>{oa(p,l,c)&&wt.push(p)});let St=new Map;b.forEach((p,g)=>{na(St,this.driver,new Set(p),l,pe)}),wt.forEach(p=>{let g=Ht.get(p),_=St.get(p);Ht.set(p,new Map([...g?.entries()??[],..._?.entries()??[]]))});let vn=[],Ai=[],Ti={};a.forEach(p=>{let{element:g,player:_,instruction:S}=p;if(n.has(g)){if(u.has(g)){_.onDestroy(()=>st(g,S.toStyles)),_.disabled=!0,_.overrideTotalTime(S.totalTime),o.push(_);return}let L=Ti;if(W.size>1){let Q=g,gt=[];for(;Q=Q.parentNode;){let T=W.get(Q);if(T){L=T;break}gt.push(Q)}gt.forEach(T=>W.set(T,L))}let dt=this._buildAnimation(_.namespaceId,S,U,r,St,Ht);if(_.setRealPlayer(dt),L===Ti)vn.push(_);else{let Q=this.playersByElement.get(L);Q&&Q.length&&(_.parentPlayer=ft(Q)),o.push(_)}}else Et(g,S.fromStyles),_.onDestroy(()=>st(g,S.toStyles)),Ai.push(_),u.has(g)&&o.push(_)}),Ai.forEach(p=>{let g=r.get(p.element);if(g&&g.length){let _=ft(g);p.setRealPlayer(_)}}),o.forEach(p=>{p.parentPlayer?p.syncPlayerEvents(p.parentPlayer):p.destroy()});for(let p=0;p<k.length;p++){let g=k[p],_=g[lt];if(te(g,Je),_&&_.hasAnimation)continue;let S=[];if(s.size){let dt=s.get(g);dt&&dt.length&&S.push(...dt);let Q=this.driver.query(g,tn,!0);for(let gt=0;gt<Q.length;gt++){let T=s.get(Q[gt]);T&&T.length&&S.push(...T)}}let L=S.filter(dt=>!dt.destroyed);L.length?zs(this,g,L):this.processLeaveNode(g)}return k.length=0,vn.forEach(p=>{this.players.push(p),p.onDone(()=>{p.destroy();let g=this.players.indexOf(p);this.players.splice(g,1)}),p.play()}),vn}afterFlush(e){this._flushFns.push(e)}afterFlushAnimationsDone(e){this._whenQuietFns.push(e)}_getPreviousPlayers(e,t,n,o,r){let a=[];if(t){let s=this.playersByQueriedElement.get(e);s&&(a=s)}else{let s=this.playersByElement.get(e);if(s){let l=!r||r==_e;s.forEach(c=>{c.queued||!l&&c.triggerName!=o||a.push(c)})}}return(n||o)&&(a=a.filter(s=>!(n&&n!=s.namespaceId||o&&o!=s.triggerName))),a}_beforeAnimationBuild(e,t,n){let o=t.triggerName,r=t.element,a=t.isRemovalTransition?void 0:e,s=t.isRemovalTransition?void 0:o;for(let l of t.timelines){let c=l.element,u=c!==r,m=X(n,c,[]);this._getPreviousPlayers(c,u,a,s,t.toState).forEach(b=>{let h=b.getRealPlayer();h.beforeDestroy&&h.beforeDestroy(),b.destroy(),m.push(b)})}Et(r,t.fromStyles)}_buildAnimation(e,t,n,o,r,a){let s=t.triggerName,l=t.element,c=[],u=new Set,m=new Set,y=t.timelines.map(h=>{let f=h.element;u.add(f);let k=f[lt];if(k&&k.removedBeforeQueried)return new pt(h.duration,h.delay);let M=f!==l,O=js((n.get(f)||Is).map(U=>U.getRealPlayer())).filter(U=>{let W=U;return W.element?W.element===f:!1}),F=r.get(f),V=a.get(f),Vt=ti(this._normalizer,h.keyframes,F,V),ct=this._buildPlayer(h,Vt,O);if(h.subTimeline&&o&&m.add(f),M){let U=new Ee(e,s,f);U.setRealPlayer(ct),c.push(U)}return ct});c.forEach(h=>{X(this.playersByQueriedElement,h.element,[]).push(h),h.onDone(()=>Fs(this.playersByQueriedElement,h.element,h))}),u.forEach(h=>rt(h,ai));let b=ft(y);return b.onDestroy(()=>{u.forEach(h=>te(h,ai)),st(l,t.toStyles)}),m.forEach(h=>{X(o,h,[]).push(b)}),b}_buildPlayer(e,t,n){return t.length>0?this.driver.animate(e.element,t,e.duration,e.delay,e.easing,n):new pt(e.duration,e.delay)}},Ee=class{namespaceId;triggerName;element;_player=new pt;_containsRealPlayer=!1;_queuedCallbacks=new Map;destroyed=!1;parentPlayer=null;markedForDestroy=!1;disabled=!1;queued=!0;totalTime=0;constructor(e,t,n){this.namespaceId=e,this.triggerName=t,this.element=n}setRealPlayer(e){this._containsRealPlayer||(this._player=e,this._queuedCallbacks.forEach((t,n)=>{t.forEach(o=>Ge(e,n,void 0,o))}),this._queuedCallbacks.clear(),this._containsRealPlayer=!0,this.overrideTotalTime(e.totalTime),this.queued=!1)}getRealPlayer(){return this._player}overrideTotalTime(e){this.totalTime=e}syncPlayerEvents(e){let t=this._player;t.triggerCallback&&e.onStart(()=>t.triggerCallback("start")),e.onDone(()=>this.finish()),e.onDestroy(()=>this.destroy())}_queueEvent(e,t){X(this._queuedCallbacks,e,[]).push(t)}onDone(e){this.queued&&this._queueEvent("done",e),this._player.onDone(e)}onStart(e){this.queued&&this._queueEvent("start",e),this._player.onStart(e)}onDestroy(e){this.queued&&this._queueEvent("destroy",e),this._player.onDestroy(e)}init(){this._player.init()}hasStarted(){return this.queued?!1:this._player.hasStarted()}play(){!this.queued&&this._player.play()}pause(){!this.queued&&this._player.pause()}restart(){!this.queued&&this._player.restart()}finish(){this._player.finish()}destroy(){this.destroyed=!0,this._player.destroy()}reset(){!this.queued&&this._player.reset()}setPosition(e){this.queued||this._player.setPosition(e)}getPosition(){return this.queued?0:this._player.getPosition()}triggerCallback(e){let t=this._player;t.triggerCallback&&t.triggerCallback(e)}};function Fs(i,e,t){let n=i.get(e);if(n){if(n.length){let o=n.indexOf(t);n.splice(o,1)}n.length==0&&i.delete(e)}return n}function Ls(i){return i??null}function an(i){return i&&i.nodeType===1}function Bs(i){return i=="start"||i=="done"}function ea(i,e){let t=i.style.display;return i.style.display=e??"none",t}function na(i,e,t,n,o){let r=[];t.forEach(l=>r.push(ea(l)));let a=[];n.forEach((l,c)=>{let u=new Map;l.forEach(m=>{let y=e.computeStyle(c,m,o);u.set(m,y),(!y||y.length==0)&&(c[lt]=Ns,a.push(c))}),i.set(c,u)});let s=0;return t.forEach(l=>ea(l,r[s++])),a}function ia(i,e){let t=new Map;if(i.forEach(s=>t.set(s,[])),e.length==0)return t;let n=1,o=new Set(e),r=new Map;function a(s){if(!s)return n;let l=r.get(s);if(l)return l;let c=s.parentNode;return t.has(c)?l=c:o.has(c)?l=n:l=a(c),r.set(s,l),l}return e.forEach(s=>{let l=a(s);l!==n&&t.get(l).push(s)}),t}function rt(i,e){i.classList?.add(e)}function te(i,e){i.classList?.remove(e)}function zs(i,e,t){ft(t).onDone(()=>i.processLeaveNode(e))}function js(i){let e=[];return da(i,e),e}function da(i,e){for(let t=0;t<i.length;t++){let n=i[t];n instanceof Qt?da(n.players,e):e.push(n)}}function Vs(i,e){let t=Object.keys(i),n=Object.keys(e);if(t.length!=n.length)return!1;for(let o=0;o<t.length;o++){let r=t[o];if(!e.hasOwnProperty(r)||i[r]!==e[r])return!1}return!0}function oa(i,e,t){let n=t.get(i);if(!n)return!1;let o=e.get(i);return o?n.forEach(r=>o.add(r)):e.set(i,n),t.delete(i),!0}var ee=class{_driver;_normalizer;_transitionEngine;_timelineEngine;_triggerCache={};onRemovalComplete=(e,t)=>{};constructor(e,t,n){this._driver=t,this._normalizer=n,this._transitionEngine=new wi(e.body,t,n),this._timelineEngine=new vi(e.body,t,n),this._transitionEngine.onRemovalComplete=(o,r)=>this.onRemovalComplete(o,r)}registerTrigger(e,t,n,o,r){let a=e+"-"+o,s=this._triggerCache[a];if(!s){let l=[],c=[],u=aa(this._driver,r,l,c);if(l.length)throw Pr(o,l);s=As(o,u,this._normalizer),this._triggerCache[a]=s}this._transitionEngine.registerTrigger(t,o,s)}register(e,t){this._transitionEngine.register(e,t)}destroy(e,t){this._transitionEngine.destroy(e,t)}onInsert(e,t,n,o){this._transitionEngine.insertNode(e,t,n,o)}onRemove(e,t,n){this._transitionEngine.removeNode(e,t,n)}disableAnimations(e,t){this._transitionEngine.markElementAsDisabled(e,t)}process(e,t,n,o){if(n.charAt(0)=="@"){let[r,a]=ei(n),s=o;this._timelineEngine.command(r,t,a,s)}else this._transitionEngine.trigger(e,t,n,o)}listen(e,t,n,o,r){if(n.charAt(0)=="@"){let[a,s]=ei(n);return this._timelineEngine.listen(a,t,s,r)}return this._transitionEngine.listen(e,t,n,o,r)}flush(e=-1){this._transitionEngine.flush(e)}get players(){return[...this._transitionEngine.players,...this._timelineEngine.players]}whenRenderingDone(){return this._transitionEngine.whenRenderingDone()}afterFlushAnimationsDone(e){this._transitionEngine.afterFlushAnimationsDone(e)}};function Hs(i,e){let t=null,n=null;return Array.isArray(e)&&e.length?(t=mi(e[0]),e.length>1&&(n=mi(e[e.length-1]))):e instanceof Map&&(t=mi(e)),t||n?new Us(i,t,n):null}var Us=(()=>{class i{_element;_startStyles;_endStyles;static initialStylesByElement=new WeakMap;_state=0;_initialStyles;constructor(t,n,o){this._element=t,this._startStyles=n,this._endStyles=o;let r=i.initialStylesByElement.get(t);r||i.initialStylesByElement.set(t,r=new Map),this._initialStyles=r}start(){this._state<1&&(this._startStyles&&st(this._element,this._startStyles,this._initialStyles),this._state=1)}finish(){this.start(),this._state<2&&(st(this._element,this._initialStyles),this._endStyles&&(st(this._element,this._endStyles),this._endStyles=null),this._state=1)}destroy(){this.finish(),this._state<3&&(i.initialStylesByElement.delete(this._element),this._startStyles&&(Et(this._element,this._startStyles),this._endStyles=null),this._endStyles&&(Et(this._element,this._endStyles),this._endStyles=null),st(this._element,this._initialStyles),this._state=3)}}return i})();function mi(i){let e=null;return i.forEach((t,n)=>{Ks(n)&&(e=e||new Map,e.set(n,t))}),e}function Ks(i){return i==="display"||i==="position"}var hn=class{element;keyframes;options;_specialStyles;_onDoneFns=[];_onStartFns=[];_onDestroyFns=[];_duration;_delay;_initialized=!1;_finished=!1;_started=!1;_destroyed=!1;_finalKeyframe;_originalOnDoneFns=[];_originalOnStartFns=[];domPlayer=null;time=0;parentPlayer=null;currentSnapshot=new Map;constructor(e,t,n,o){this.element=e,this.keyframes=t,this.options=n,this._specialStyles=o,this._duration=n.duration,this._delay=n.delay||0,this.time=this._duration+this._delay}_onFinish(){this._finished||(this._finished=!0,this._onDoneFns.forEach(e=>e()),this._onDoneFns=[])}init(){this._buildPlayer()&&this._preparePlayerBeforeStart()}_buildPlayer(){if(this._initialized)return this.domPlayer;this._initialized=!0;let e=this.keyframes,t=this._triggerWebAnimation(this.element,e,this.options);if(!t)return this._onFinish(),null;this.domPlayer=t,this._finalKeyframe=e.length?e[e.length-1]:new Map;let n=()=>this._onFinish();return t.addEventListener("finish",n),this.onDestroy(()=>{t.removeEventListener("finish",n)}),t}_preparePlayerBeforeStart(){this._delay?this._resetDomPlayerState():this.domPlayer?.pause()}_convertKeyframesToObject(e){let t=[];return e.forEach(n=>{t.push(Object.fromEntries(n))}),t}_triggerWebAnimation(e,t,n){let o=this._convertKeyframesToObject(t);try{return e.animate(o,n)}catch(r){return null}}onStart(e){this._originalOnStartFns.push(e),this._onStartFns.push(e)}onDone(e){this._originalOnDoneFns.push(e),this._onDoneFns.push(e)}onDestroy(e){this._onDestroyFns.push(e)}play(){let e=this._buildPlayer();e&&(this.hasStarted()||(this._onStartFns.forEach(t=>t()),this._onStartFns=[],this._started=!0,this._specialStyles&&this._specialStyles.start()),e.play())}pause(){this.init(),this.domPlayer?.pause()}finish(){this.init(),this.domPlayer&&(this._specialStyles&&this._specialStyles.finish(),this._onFinish(),this.domPlayer.finish())}reset(){this._resetDomPlayerState(),this._destroyed=!1,this._finished=!1,this._started=!1,this._onStartFns=this._originalOnStartFns,this._onDoneFns=this._originalOnDoneFns}_resetDomPlayerState(){this.domPlayer?.cancel()}restart(){this.reset(),this.play()}hasStarted(){return this._started}destroy(){this._destroyed||(this._destroyed=!0,this._resetDomPlayerState(),this._onFinish(),this._specialStyles&&this._specialStyles.destroy(),this._onDestroyFns.forEach(e=>e()),this._onDestroyFns=[])}setPosition(e){this.domPlayer||this.init(),this.domPlayer&&(this.domPlayer.currentTime=e*this.time)}getPosition(){return this.domPlayer?+(this.domPlayer.currentTime??0)/this.time:this._initialized?1:0}get totalTime(){return this._delay+this._duration}beforeDestroy(){let e=new Map;this.hasStarted()&&this._finalKeyframe.forEach((n,o)=>{o!=="offset"&&e.set(o,this._finished?n:nn(this.element,o))}),this.currentSnapshot=e}triggerCallback(e){let t=e==="start"?this._onStartFns:this._onDoneFns;t.forEach(n=>n()),t.length=0}},pn=class{validateStyleProperty(e){return!0}validateAnimatableStyleProperty(e){return!0}containsElement(e,t){return ni(e,t)}getParentElement(e){return Ze(e)}query(e,t,n){return ii(e,t,n)}computeStyle(e,t,n){return nn(e,t)}animate(e,t,n,o,r,a=[]){let s=o==0?"both":"forwards",l={duration:n,delay:o,fill:s};r&&(l.easing=r);let c=new Map,u=a.filter(b=>b instanceof hn);qr(n,o)&&u.forEach(b=>{b.currentSnapshot.forEach((h,f)=>c.set(f,h))});let m=Wr(t).map(b=>new Map(b));m=$r(e,m,c);let y=Hs(e,m);return new hn(e,m,l,y)}};var sn="@",ua="@.disabled",fn=class{namespaceId;delegate;engine;_onDestroy;\u0275type=0;constructor(e,t,n,o){this.namespaceId=e,this.delegate=t,this.engine=n,this._onDestroy=o}get data(){return this.delegate.data}destroyNode(e){this.delegate.destroyNode?.(e)}destroy(){this.engine.destroy(this.namespaceId,this.delegate),this.engine.afterFlushAnimationsDone(()=>{queueMicrotask(()=>{this.delegate.destroy()})}),this._onDestroy?.()}createElement(e,t){return this.delegate.createElement(e,t)}createComment(e){return this.delegate.createComment(e)}createText(e){return this.delegate.createText(e)}appendChild(e,t){this.delegate.appendChild(e,t),this.engine.onInsert(this.namespaceId,t,e,!1)}insertBefore(e,t,n,o=!0){this.delegate.insertBefore(e,t,n),this.engine.onInsert(this.namespaceId,t,e,o)}removeChild(e,t,n,o){if(o){this.delegate.removeChild(e,t,n,o);return}this.parentNode(t)&&this.engine.onRemove(this.namespaceId,t,this.delegate)}selectRootElement(e,t){return this.delegate.selectRootElement(e,t)}parentNode(e){return this.delegate.parentNode(e)}nextSibling(e){return this.delegate.nextSibling(e)}setAttribute(e,t,n,o){this.delegate.setAttribute(e,t,n,o)}removeAttribute(e,t,n){this.delegate.removeAttribute(e,t,n)}addClass(e,t){this.delegate.addClass(e,t)}removeClass(e,t){this.delegate.removeClass(e,t)}setStyle(e,t,n,o){this.delegate.setStyle(e,t,n,o)}removeStyle(e,t,n){this.delegate.removeStyle(e,t,n)}setProperty(e,t,n){t.charAt(0)==sn&&t==ua?this.disableAnimations(e,!!n):this.delegate.setProperty(e,t,n)}setValue(e,t){this.delegate.setValue(e,t)}listen(e,t,n,o){return this.delegate.listen(e,t,n,o)}disableAnimations(e,t){this.engine.disableAnimations(e,t)}},Si=class extends fn{factory;constructor(e,t,n,o,r){super(t,n,o,r),this.factory=e,this.namespaceId=t}setProperty(e,t,n){t.charAt(0)==sn?t.charAt(1)=="."&&t==ua?(n=n===void 0?!0:!!n,this.disableAnimations(e,n)):this.engine.process(this.namespaceId,e,t.slice(1),n):this.delegate.setProperty(e,t,n)}listen(e,t,n,o){if(t.charAt(0)==sn){let r=Ws(e),a=t.slice(1),s="";return a.charAt(0)!=sn&&([a,s]=Ys(a)),this.engine.listen(this.namespaceId,r,a,s,l=>{let c=l._data||-1;this.factory.scheduleListenerCallback(c,n,l)})}return this.delegate.listen(e,t,n,o)}};function Ws(i){switch(i){case"body":return document.body;case"document":return document;case"window":return window;default:return i}}function Ys(i){let e=i.indexOf("."),t=i.substring(0,e),n=i.slice(e+1);return[t,n]}var gn=class{delegate;engine;_zone;_currentId=0;_microtaskId=1;_animationCallbacksBuffer=[];_rendererCache=new Map;_cdRecurDepth=0;constructor(e,t,n){this.delegate=e,this.engine=t,this._zone=n,t.onRemovalComplete=(o,r)=>{r?.removeChild(null,o)}}createRenderer(e,t){let o=this.delegate.createRenderer(e,t);if(!e||!t?.data?.animation){let c=this._rendererCache,u=c.get(o);if(!u){let m=()=>c.delete(o);u=new fn("",o,this.engine,m),c.set(o,u)}return u}let r=t.id,a=t.id+"-"+this._currentId;this._currentId++,this.engine.register(a,e);let s=c=>{Array.isArray(c)?c.forEach(s):this.engine.registerTrigger(r,a,e,c.name,c)};return t.data.animation.forEach(s),new Si(this,a,o,this.engine)}begin(){this._cdRecurDepth++,this.delegate.begin&&this.delegate.begin()}_scheduleCountTask(){queueMicrotask(()=>{this._microtaskId++})}scheduleListenerCallback(e,t,n){if(e>=0&&e<this._microtaskId){this._zone.run(()=>t(n));return}let o=this._animationCallbacksBuffer;o.length==0&&queueMicrotask(()=>{this._zone.run(()=>{o.forEach(r=>{let[a,s]=r;a(s)}),this._animationCallbacksBuffer=[]})}),o.push([t,n])}end(){this._cdRecurDepth--,this._cdRecurDepth==0&&this._zone.runOutsideAngular(()=>{this._scheduleCountTask(),this.engine.flush(this._microtaskId)}),this.delegate.end&&this.delegate.end()}whenRenderingDone(){return this.engine.whenRenderingDone()}componentReplaced(e){this.engine.flush(),this.delegate.componentReplaced?.(e)}};var $s=(()=>{class i extends ee{constructor(t,n,o){super(t,n,o)}ngOnDestroy(){this.flush()}static \u0275fac=function(n){return new(n||i)(xe(N),xe(zt),xe(jt))};static \u0275prov=E({token:i,factory:i.\u0275fac})}return i})();function Xs(){return new ln}function Gs(){return new gn(d(_o),d(ee),d(I))}var ma=[{provide:jt,useFactory:Xs},{provide:ee,useClass:$s},{provide:ut,useFactory:Gs}],Hm=[{provide:zt,useClass:Ci},{provide:At,useValue:"NoopAnimations"},...ma],Qs=[{provide:zt,useFactory:()=>new pn},{provide:At,useFactory:()=>"BrowserAnimations"},...ma];function ha(){return eo("NgEagerAnimations"),[...Qs]}var pa={providers:[Xi(),ho({eventCoalescing:!0}),xo(To),vo(Eo([mr,hr,pr])),ha(),Ao({positionClass:"toast-bottom-right",preventDuplicates:!0,timeOut:1500,progressBar:!0}),io(()=>Oi(null,null,function*(){let i=d(Xe);return Li(i.init()).finally(()=>{let e=document.getElementById("initial-splash");e&&e.remove()})})),{provide:fr,useValue:{autoFocus:"dialog",restoreFocus:!0}}]};function Zs(i,e){if(i&1&&(w(0,"span",12),A(1),x()),i&2){let t=ht(2);z(),ie(" ",t.itemCount()," ")}}function Js(i,e){if(i&1&&(w(0,"a",6),$i(),w(1,"svg",10),it(2,"path",11),x(),et(3,Zs,2,1,"span",12),x()),i&2){let t=ht();z(3),nt(t.itemCount()>0?3:-1)}}function tl(i,e){i&1&&(w(0,"a",7),it(1,"span"),A(2," \u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D "),x())}function el(i,e){i&1&&(w(0,"a",8)(1,"span",13),A(2,"\u{1F504}"),x(),w(3,"span"),A(4,"\u0E02\u0E49\u0E2D\u0E40\u0E2A\u0E19\u0E2D\u0E41\u0E25\u0E01\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19"),x()())}function nl(i,e){i&1&&(w(0,"a",14),it(1,"span"),A(2," \u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32\u0E02\u0E2D\u0E07\u0E09\u0E31\u0E19 "),x())}function il(i,e){i&1&&(w(0,"a",15),it(1,"span"),A(2," \u0E40\u0E1B\u0E34\u0E14\u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32\u0E1F\u0E23\u0E35 "),x())}function ol(i,e){if(i&1&&et(0,nl,3,0,"a",14)(1,il,3,0,"a",15),i&2){let t=ht();nt(t.accountService.isSeller()?0:1)}}function rl(i,e){if(i&1){let t=Pe();w(0,"div",5)(1,"span",16),A(2," \u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E35, "),w(3,"strong",17),A(4),x()(),w(5,"button",18),Mt("click",function(){ke(t);let o=ht();return Ae(o.logout())}),A(6," \u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E30\u0E1A\u0E1A "),x()()}if(i&2){let t,n=ht();z(4),co((t=n.accountService.currentUser())==null?null:t.fullName)}}function al(i,e){i&1&&(w(0,"a",19),A(1,"\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A"),x(),w(2,"a",20),A(3," \u0E2A\u0E21\u0E31\u0E04\u0E23\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01 "),x())}var bn=class i{accountService=d(_t);router=d(bt);cartService=d(Fe);itemCount=mo(()=>{let e=this.cartService.cart();return!e||!e.cartItems?0:e.cartItems.reduce((t,n)=>t+n.quantity,0)});logout(){this.accountService.logout().subscribe({next:()=>{this.router.navigateByUrl("/account/login")}})}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["app-header"]],decls:16,vars:5,consts:[[1,"bg-white","shadow-sm","border-b","border-gray-200","h-16","flex","items-center","justify-between","px-6","sticky","top-0","z-50"],[1,"flex","items-center","gap-2"],[1,"text-2xl"],["routerLink","/",1,"text-xl","font-bold","text-blue-600","tracking-wide"],["routerLink","/shops",1,"text-xl","font-bold","text-blue-600","tracking-wide"],[1,"flex","items-center","gap-4"],["routerLink","/cart",1,"relative","p-2","text-gray-600","hover:text-blue-600","transition-colors"],["routerLink","/orders",1,"text-gray-600","hover:text-blue-600","font-medium","px-3","py-2","flex","items-center","gap-1","transition-colors"],["routerLink","/exchange","routerLinkActive","bg-purple-50 text-purple-600 font-bold",1,"flex","items-center","gap-3","px-4","py-3","text-gray-700","hover:bg-gray-50","rounded-xl","transition-colors"],[1,"h-5","w-px","bg-gray-300","hidden","sm:block"],["xmlns","http://www.w3.org/2000/svg","fill","none","viewBox","0 0 24 24","stroke","currentColor",1,"h-7","w-7"],["stroke-linecap","round","stroke-linejoin","round","stroke-width","2","d","M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"],[1,"absolute","-top-1","-right-1","bg-red-500","text-white","text-[10px]","font-bold","rounded-full","h-5","w-5","flex","items-center","justify-center","border-2","border-white","shadow-sm"],[1,"text-xl"],["routerLink","/seller-dashboard",1,"text-gray-600","hover:text-blue-600","font-medium","px-3","py-2","flex","items-center","gap-1","transition-colors"],["routerLink","/create-shop",1,"text-gray-600","hover:text-blue-600","font-medium","px-3","py-2","flex","items-center","gap-1","transition-colors"],[1,"text-gray-600","text-sm"],[1,"text-gray-900"],[1,"px-4","py-2","text-sm","font-medium","text-red-600","bg-red-50","hover:bg-red-100","rounded-lg","transition-colors",3,"click"],["routerLink","/account/login",1,"text-gray-600","hover:text-blue-600","font-medium","px-3","py-2"],["routerLink","/account/register",1,"bg-blue-600","hover:bg-blue-700","text-white","px-4","py-2","rounded-lg","font-medium","transition-colors","shadow-sm"]],template:function(t,n){t&1&&(w(0,"header",0)(1,"div",1)(2,"span",2),A(3,"\u267B\uFE0F"),x(),w(4,"a",3),A(5," SecondHand Shop "),x()(),w(6,"a",4),A(7," \u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14 "),x(),w(8,"div",5),et(9,Js,4,1,"a",6),et(10,tl,3,0,"a",7),et(11,el,5,0,"a",8),et(12,ol,2,1),it(13,"div",9),et(14,rl,7,1,"div",5)(15,al,4,0),x()()),t&2&&(z(9),nt(n.accountService.currentUser()?9:-1),z(),nt(n.accountService.currentUser()?10:-1),z(),nt(n.accountService.currentUser()?11:-1),z(),nt(n.accountService.currentUser()?12:-1),z(2),nt(n.accountService.currentUser()?14:15))},dependencies:[Ne],encapsulation:2})};var sl=()=>({exact:!0}),_n=class i{accountService=d(_t);router=d(bt);onLogout(){this.accountService.logout().subscribe({next:()=>{this.router.navigateByUrl("/")}})}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["app-sidebar"]],decls:20,vars:2,consts:[[1,"w-64","bg-white","border-r","h-full","flex","flex-col","justify-between"],[1,"p-4","space-y-2"],["routerLink","/",1,"flex","items-center","gap-3","p-3","mb-4","text-blue-600","bg-blue-50","rounded-lg","hover:bg-blue-100","font-bold","transition-colors"],["routerLink","/seller-dashboard","routerLinkActive","bg-gray-100 text-gray-900",1,"flex","items-center","gap-3","p-3","rounded-lg","hover:bg-gray-50","font-medium","text-gray-700",3,"routerLinkActiveOptions"],["routerLink","/seller-dashboard/products","routerLinkActive","bg-gray-100 text-gray-900",1,"flex","items-center","gap-3","p-3","rounded-lg","hover:bg-gray-50","font-medium","text-gray-700"],["routerLink","/seller-dashboard/orders","routerLinkActive","bg-gray-100 text-gray-900",1,"flex","items-center","gap-3","p-3","rounded-lg","hover:bg-gray-50","font-medium","text-gray-700"],["routerLink","/chat","routerLinkActive","bg-gray-100 text-gray-900",1,"flex","items-center","gap-3","p-3","rounded-lg","hover:bg-gray-50","font-medium","text-gray-700"],["routerLink","/seller-dashboard/scan","routerLinkActive","bg-gray-100 text-gray-900",1,"flex","items-center","gap-3","p-3","rounded-lg","hover:bg-gray-50","font-medium","text-gray-700"],["routerLink","/exchange","routerLinkActive","bg-purple-50 text-purple-600 font-bold",1,"flex","items-center","gap-3","px-4","py-3","text-gray-700","hover:bg-gray-50","rounded-xl","transition-colors"],[1,"p-4","border-t"],[1,"w-full","flex","items-center","gap-3","p-3","text-red-600","hover:bg-red-50","rounded-lg","transition","font-medium",3,"click"]],template:function(t,n){t&1&&(w(0,"aside",0)(1,"nav",1)(2,"a",2),A(3," \u2B05 \u0E01\u0E25\u0E31\u0E1A\u0E42\u0E2B\u0E21\u0E14\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32 "),x(),w(4,"a",3),A(5," \u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01\u0E1C\u0E39\u0E49\u0E02\u0E32\u0E22 "),x(),w(6,"a",4),A(7," \u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32 "),x(),w(8,"a",5),A(9," \u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D "),x(),w(10,"a",6),A(11," \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21 "),x(),w(12,"a",7),A(13," \u0E17\u0E14\u0E2A\u0E2D\u0E1A\u0E1A\u0E32\u0E42\u0E04\u0E49\u0E14\u0E1E\u0E31\u0E2A\u0E14\u0E38 "),x(),w(14,"a",8)(15,"span"),A(16,"\u0E02\u0E49\u0E2D\u0E40\u0E2A\u0E19\u0E2D\u0E41\u0E25\u0E01\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19"),x()()(),w(17,"div",9)(18,"button",10),Mt("click",function(){return n.onLogout()}),A(19," \u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E30\u0E1A\u0E1A "),x()()()),t&2&&(z(4),oo("routerLinkActiveOptions",uo(1,sl)))},dependencies:[Ne,Co],encapsulation:2})};function ll(i,e){i&1&&it(0,"app-sidebar",2)}var yn=class i{accountService=d(_t);router=d(bt);title="client";ngOnInit(){this.loadCurrentUser()}loadCurrentUser(){this.accountService.getUserInfo().subscribe({next:e=>console.log("\u0E42\u0E2B\u0E25\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08:",e),error:()=>console.log("\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A \u0E2B\u0E23\u0E37\u0E2D Cookie \u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38")})}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["app-root"]],decls:6,vars:1,consts:[[1,"flex","flex-col","h-screen","bg-gray-50"],[1,"flex","flex-1","overflow-hidden"],[1,"hidden","md:block","transition-all","duration-300"],[1,"flex-1","overflow-y-auto","p-6"]],template:function(t,n){t&1&&(w(0,"div",0),it(1,"app-header"),w(2,"div",1),et(3,ll,1,0,"app-sidebar",2),w(4,"main",3),it(5,"router-outlet"),x()()()),t&2&&(z(3),nt(n.accountService.hasSidebarAccess()&&n.router.url.includes("/seller-dashboard")?3:-1))},dependencies:[So,bn,_n],encapsulation:2})};yo(yn,pa).catch(i=>console.error(i));
