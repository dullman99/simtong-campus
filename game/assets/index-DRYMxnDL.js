(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();/*! Capacitor: https://capacitorjs.com/ - MIT License */const ft=e=>{const t=new Map;t.set("web",{name:"web"});const n=e.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:t},i=(r,l)=>{n.platforms.set(r,l)},s=r=>{n.platforms.has(r)&&(n.currentPlatform=n.platforms.get(r))};return n.addPlatform=i,n.setPlatform=s,n},ht=e=>e.CapacitorPlatforms=ft(e),Ke=ht(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});Ke.addPlatform;Ke.setPlatform;var te;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(te||(te={}));class Se extends Error{constructor(t,n,i){super(t),this.message=t,this.code=n,this.data=i}}const pt=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},yt=e=>{var t,n,i,s,r;const l=e.CapacitorCustomPlatform||null,a=e.Capacitor||{},f=a.Plugins=a.Plugins||{},u=e.CapacitorPlatforms,c=()=>l!==null?l.name:pt(e),y=((t=u==null?void 0:u.currentPlatform)===null||t===void 0?void 0:t.getPlatform)||c,v=()=>y()!=="web",F=((n=u==null?void 0:u.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||v,p=d=>{const m=oe.get(d);return!!(m!=null&&m.platforms.has(y())||K(d))},k=((i=u==null?void 0:u.currentPlatform)===null||i===void 0?void 0:i.isPluginAvailable)||p,se=d=>{var m;return(m=a.PluginHeaders)===null||m===void 0?void 0:m.find(A=>A.name===d)},K=((s=u==null?void 0:u.currentPlatform)===null||s===void 0?void 0:s.getPluginHeader)||se,be=d=>e.console.error(d),re=(d,m,A)=>Promise.reject(`${A} does not have an implementation of "${m}".`),oe=new Map,he=(d,m={})=>{const A=oe.get(d);if(A)return console.warn(`Capacitor plugin "${d}" already registered. Cannot register plugins twice.`),A.proxy;const T=y(),L=K(d);let M;const H=async()=>(!M&&T in m?M=typeof m[T]=="function"?M=await m[T]():M=m[T]:l!==null&&!M&&"web"in m&&(M=typeof m.web=="function"?M=await m.web():M=m.web),M),dt=(P,E)=>{var R,U;if(L){const Z=L==null?void 0:L.methods.find($=>E===$.name);if(Z)return Z.rtype==="promise"?$=>a.nativePromise(d,E.toString(),$):($,pe)=>a.nativeCallback(d,E.toString(),$,pe);if(P)return(R=P[E])===null||R===void 0?void 0:R.bind(P)}else{if(P)return(U=P[E])===null||U===void 0?void 0:U.bind(P);throw new Se(`"${d}" plugin is not implemented on ${T}`,te.Unimplemented)}},Pe=P=>{let E;const R=(...U)=>{const Z=H().then($=>{const pe=dt($,P);if(pe){const ye=pe(...U);return E=ye==null?void 0:ye.remove,ye}else throw new Se(`"${d}.${P}()" is not implemented on ${T}`,te.Unimplemented)});return P==="addListener"&&(Z.remove=async()=>E()),Z};return R.toString=()=>`${P.toString()}() { [capacitor code] }`,Object.defineProperty(R,"name",{value:P,writable:!1,configurable:!1}),R},Ue=Pe("addListener"),Ze=Pe("removeListener"),ut=(P,E)=>{const R=Ue({eventName:P},E),U=async()=>{const $=await R;Ze({eventName:P,callbackId:$},E)},Z=new Promise($=>R.then(()=>$({remove:U})));return Z.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await U()},Z},Ce=new Proxy({},{get(P,E){switch(E){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return L?ut:Ue;case"removeListener":return Ze;default:return Pe(E)}}});return f[d]=Ce,oe.set(d,{name:d,proxy:Ce,platforms:new Set([...Object.keys(m),...L?[T]:[]])}),Ce},h=((r=u==null?void 0:u.currentPlatform)===null||r===void 0?void 0:r.registerPlugin)||he;return a.convertFileSrc||(a.convertFileSrc=d=>d),a.getPlatform=y,a.handleError=be,a.isNativePlatform=F,a.isPluginAvailable=k,a.pluginMethodNoop=re,a.registerPlugin=h,a.Exception=Se,a.DEBUG=!!a.DEBUG,a.isLoggingEnabled=!!a.isLoggingEnabled,a.platform=a.getPlatform(),a.isNative=a.isNativePlatform(),a},mt=e=>e.Capacitor=yt(e),j=mt(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),q=j.registerPlugin;j.Plugins;class Je{constructor(t){this.listeners={},this.retainedEventArguments={},this.windowListeners={},t&&(console.warn(`Capacitor WebPlugin "${t.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=t)}addListener(t,n){let i=!1;this.listeners[t]||(this.listeners[t]=[],i=!0),this.listeners[t].push(n);const r=this.windowListeners[t];r&&!r.registered&&this.addWindowListener(r),i&&this.sendRetainedArgumentsForEvent(t);const l=async()=>this.removeListener(t,n);return Promise.resolve({remove:l})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,i){const s=this.listeners[t];if(!s){if(i){let r=this.retainedEventArguments[t];r||(r=[]),r.push(n),this.retainedEventArguments[t]=r}return}s.forEach(r=>r(n))}hasListeners(t){return!!this.listeners[t].length}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:i=>{this.notifyListeners(n,i)}}}unimplemented(t="not implemented"){return new j.Exception(t,te.Unimplemented)}unavailable(t="not available"){return new j.Exception(t,te.Unavailable)}async removeListener(t,n){const i=this.listeners[t];if(!i)return;const s=i.indexOf(n);this.listeners[t].splice(s,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(i=>{this.notifyListeners(t,i)}))}}const je=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Ve=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class gt extends Je{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(i=>{if(i.length<=0)return;let[s,r]=i.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=Ve(s).trim(),r=Ve(r).trim(),n[s]=r}),n}async setCookie(t){try{const n=je(t.key),i=je(t.value),s=`; expires=${(t.expires||"").replace("expires=","")}`,r=(t.path||"/").replace("path=",""),l=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${i||""}${s}; path=${r}; ${l};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}q("CapacitorCookies",{web:()=>new gt});const Ft=async e=>new Promise((t,n)=>{const i=new FileReader;i.onload=()=>{const s=i.result;t(s.indexOf(",")>=0?s.split(",")[1]:s)},i.onerror=s=>n(s),i.readAsDataURL(e)}),wt=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(s=>s.toLocaleLowerCase()).reduce((s,r,l)=>(s[r]=e[t[l]],s),{})},vt=(e,t=!0)=>e?Object.entries(e).reduce((i,s)=>{const[r,l]=s;let a,f;return Array.isArray(l)?(f="",l.forEach(u=>{a=t?encodeURIComponent(u):u,f+=`${r}=${a}&`}),f.slice(0,-1)):(a=t?encodeURIComponent(l):l,f=`${r}=${a}`),`${i}&${f}`},"").substr(1):null,kt=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),s=wt(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(s.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[l,a]of Object.entries(e.data||{}))r.set(l,a);n.body=r.toString()}else if(s.includes("multipart/form-data")||e.data instanceof FormData){const r=new FormData;if(e.data instanceof FormData)e.data.forEach((a,f)=>{r.append(f,a)});else for(const a of Object.keys(e.data))r.append(a,e.data[a]);n.body=r;const l=new Headers(n.headers);l.delete("content-type"),n.headers=l}else(s.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class xt extends Je{async request(t){const n=kt(t,t.webFetchExtra),i=vt(t.params,t.shouldEncodeUrlParams),s=i?`${t.url}?${i}`:t.url,r=await fetch(s,n),l=r.headers.get("content-type")||"";let{responseType:a="text"}=r.ok?t:{};l.includes("application/json")&&(a="json");let f,u;switch(a){case"arraybuffer":case"blob":u=await r.blob(),f=await Ft(u);break;case"json":f=await r.json();break;case"document":case"text":default:f=await r.text()}const c={};return r.headers.forEach((y,v)=>{c[v]=y}),{data:f,headers:c,status:r.status,url:r.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}q("CapacitorHttp",{web:()=>new xt});const bt="modulepreload",Pt=function(e,t){return new URL(e,t).href},Ge={},de=function(t,n,i){let s=Promise.resolve();if(n&&n.length>0){const l=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),f=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=Promise.allSettled(n.map(u=>{if(u=Pt(u,i),u in Ge)return;Ge[u]=!0;const c=u.endsWith(".css"),y=c?'[rel="stylesheet"]':"";if(!!i)for(let p=l.length-1;p>=0;p--){const k=l[p];if(k.href===u&&(!c||k.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${y}`))return;const F=document.createElement("link");if(F.rel=c?"stylesheet":bt,c||(F.as="script"),F.crossOrigin="",F.href=u,f&&F.setAttribute("nonce",f),document.head.appendChild(F),c)return new Promise((p,k)=>{F.addEventListener("load",p),F.addEventListener("error",()=>k(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(l){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=l,window.dispatchEvent(a),!a.defaultPrevented)throw l}return s.then(l=>{for(const a of l||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},Me=q("App",{web:()=>de(()=>import("./web-C-dhLlED.js"),[],import.meta.url).then(e=>new e.AppWeb)});var Fe;(function(e){e.Heavy="HEAVY",e.Medium="MEDIUM",e.Light="LIGHT"})(Fe||(Fe={}));var we;(function(e){e.Success="SUCCESS",e.Warning="WARNING",e.Error="ERROR"})(we||(we={}));const Ee=q("Haptics",{web:()=>de(()=>import("./web-C-FGlXM9.js"),[],import.meta.url).then(e=>new e.HapticsWeb)});var ce;(function(e){e.Documents="DOCUMENTS",e.Data="DATA",e.Library="LIBRARY",e.Cache="CACHE",e.External="EXTERNAL",e.ExternalStorage="EXTERNAL_STORAGE"})(ce||(ce={}));var We;(function(e){e.UTF8="utf8",e.ASCII="ascii",e.UTF16="utf16"})(We||(We={}));const Te=q("Filesystem",{web:()=>de(()=>import("./web-Cy8yyyu_.js"),[],import.meta.url).then(e=>new e.FilesystemWeb)}),Ct=q("Share",{web:()=>de(()=>import("./web-BRGVxL__.js"),[],import.meta.url).then(e=>new e.ShareWeb)}),Le=q("Preferences",{web:()=>de(()=>import("./web-crw0IXs5.js"),[],import.meta.url).then(e=>new e.PreferencesWeb)});async function St(){if(j.isNativePlatform())try{const{files:e}=await Te.readdir({path:"",directory:ce.Cache}),t=(e||[]).filter(n=>{const i=typeof n=="string"?n:n.name;return typeof i=="string"&&i.startsWith("simtong_card_")&&i.endsWith(".png")});await Promise.all(t.map(n=>{const i=typeof n=="string"?n:n.name;return Te.deleteFile({path:i,directory:ce.Cache}).catch(()=>{})}))}catch{}}const O={isNative(){return j.isNativePlatform()},getPlatform(){return j.getPlatform()},Haptics:{async trigger(e="light"){try{e==="success"?await Ee.notification({type:we.Success}):e==="warning"?await Ee.notification({type:we.Warning}):await Ee.impact({style:e==="medium"?Fe.Medium:Fe.Light})}catch{}}},Filesystem:{async writeCachePng(e,t){const n=await Te.writeFile({path:e,data:t,directory:ce.Cache});return n&&n.uri?n.uri:null}},Share:{async shareImageFile({title:e,text:t,fileUri:n,dialogTitle:i}){await Ct.share({title:e,text:t,files:[n],dialogTitle:i})}},Preferences:{async get(e){try{const t=await Le.get({key:e});return t?t.value:null}catch{return null}},async set(e,t){try{return await Le.set({key:e,value:String(t)}),!0}catch{return!1}},async remove(e){try{return await Le.remove({key:e}),!0}catch{return!1}}}};let ze=!1;function Mt({onBackButton:e,onAppResume:t}={}){ze||!j.isNativePlatform()||(ze=!0,St(),Me.addListener("backButton",()=>{(typeof e=="function"?e():!1)||Me.exitApp()}).catch(()=>{}),Me.addListener("appStateChange",({isActive:n})=>{n&&typeof t=="function"&&t()}).catch(()=>{}))}const w=Object.freeze({mode:"free_only",version:"1.0.0-v5",productId:"com.simtong.app.expansion_pack_01",privacyPolicyUrl:"https://dullman99.github.io/SIMTONG/privacy.html"});function ne(){return O.isNative()}const b={DONE:"simtong_done_v5",SOUND:"simtong_sound_v5",STATS:"simtong_stats_v5"},Re=new Set(["1-1","1-2","1-3","2-1","2-2","2-3","3-1","3-2","3-3","4-1","4-2","4-3"]);function Ne(e,t){try{const n=window.localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}function Et(){const e=Ne(b.DONE,[]);return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&Re.has(t)))]:[]}function Ye(){const e=Ne(b.STATS,{});if(!e||typeof e!="object"||Array.isArray(e))return{};const t={};return Object.keys(e).forEach(n=>{if(!Re.has(n))return;const i=e[n];if(!i||typeof i!="object")return;const s=Number.isFinite(i.activeMs)&&i.activeMs>0?Math.round(i.activeMs):null;s!==null&&(t[n]={activeMs:s,usedHint:!!i.usedHint,attempts:Array.isArray(i.attempts)?i.attempts.filter(r=>r&&Number.isFinite(r.activeMs)&&r.activeMs>0).slice(-5).map(r=>({activeMs:Math.round(r.activeMs),usedHint:!!r.usedHint})):[{activeMs:s,usedHint:!!i.usedHint}]})}),t}function Lt(){const e=Ne(b.SOUND,!0);return typeof e=="boolean"?e:!0}function Y(e,t){try{return window.localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}function Tt(){try{return Object.values(b).forEach(e=>window.localStorage.removeItem(e)),ne()&&Object.values(b).forEach(e=>{O.Preferences.remove(e)}),!0}catch{return!1}}let J=null;async function At(){try{if(!J){const e=window.AudioContext||window.webkitAudioContext;e&&(J=new e)}return J&&J.state==="suspended"&&await J.resume(),J}catch{return null}}async function g(e){if(!o.soundOn)return;const t=await At();if(t)try{const n=t.currentTime;if(e==="tap"){const i=t.createOscillator(),s=t.createGain();i.type="triangle",i.frequency.setValueAtTime(520,n),i.frequency.exponentialRampToValueAtTime(220,n+.045),s.gain.setValueAtTime(.08,n),s.gain.exponentialRampToValueAtTime(.001,n+.05),i.connect(s),s.connect(t.destination),i.start(n),i.stop(n+.055)}else if(e==="clue"){const i=t.createOscillator(),s=t.createGain();i.type="sine",i.frequency.setValueAtTime(587.33,n),i.frequency.setValueAtTime(880,n+.08),s.gain.setValueAtTime(.1,n),s.gain.exponentialRampToValueAtTime(.001,n+.28),i.connect(s),s.connect(t.destination),i.start(n),i.stop(n+.3)}else if(e==="complete")[523.25,659.25,783.99].forEach((i,s)=>{const r=t.createOscillator(),l=t.createGain();r.type="sine",r.frequency.setValueAtTime(i,n+s*.07),l.gain.setValueAtTime(.08,n+s*.07),l.gain.exponentialRampToValueAtTime(.001,n+s*.07+.26),r.connect(l),l.connect(t.destination),r.start(n+s*.07),r.stop(n+s*.07+.28)});else if(e==="lock"){const i=t.createOscillator(),s=t.createGain();i.type="square",i.frequency.setValueAtTime(190,n),i.frequency.setValueAtTime(150,n+.06),s.gain.setValueAtTime(.05,n),s.gain.exponentialRampToValueAtTime(.001,n+.13),i.connect(s),s.connect(t.destination),i.start(n),i.stop(n+.14)}}catch{}}function S(e="light"){if(ne()){O.Haptics.trigger(e);return}try{navigator.vibrate&&(e==="success"?navigator.vibrate([18,40,24]):e==="warning"?navigator.vibrate([25,30,25]):navigator.vibrate(12))}catch{}}const ue={productId:w.productId,getAdapter(){return window.SimtongBillingAdapter||null},async loadProduct(){const e=this.getAdapter();if(!e||typeof e.loadProduct!="function")return{ok:!1,code:"BILLING_UNAVAILABLE",product:null};try{const t=await e.loadProduct(this.productId);return t&&t.productId&&t.priceString?{ok:!0,code:"OK",product:t}:{ok:!1,code:"PRODUCT_NOT_FOUND",product:null}}catch{return{ok:!1,code:"LOAD_ERROR",product:null}}},async getEntitlement(){const e=this.getAdapter();if(!e||typeof e.getEntitlement!="function")return!1;try{const t=await e.getEntitlement(this.productId);return!!(t&&t.verified&&t.entitlementActive)}catch{return!1}},async purchase(){const e=this.getAdapter();if(!e||typeof e.purchase!="function")return{ok:!1,code:"BILLING_UNAVAILABLE"};try{const t=await e.purchase(this.productId);return t&&t.cancelled?{ok:!1,code:"USER_CANCELLED"}:t&&t.pending?{ok:!1,code:"PENDING"}:t&&t.verified&&t.entitlementActive?{ok:!0,code:"VERIFIED"}:{ok:!1,code:t&&t.code||"NOT_VERIFIED"}}catch{return{ok:!1,code:"PURCHASE_ERROR"}}},async restore(){const e=this.getAdapter();if(!e||typeof e.restore!="function")return{ok:!1,code:"BILLING_UNAVAILABLE"};try{const t=await e.restore(this.productId);return t&&t.verified&&t.entitlementActive?{ok:!0,code:"VERIFIED"}:{ok:!1,code:t&&t.code||"NO_PURCHASE"}}catch{return{ok:!1,code:"RESTORE_ERROR"}}}},$t='<svg class="inline-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" stroke-width="1.8"/><path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',Ae='<svg class="inline-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',V=[{id:1,shortName:"손전등",name:"손전등 렌즈",theory:"선택적 주의",homeDesc:"눈앞의 한 점을 넘어 어둠 속 주변 단서를 비춰봅니다.",intent:"불안할수록 눈에 띄는 한 반응에만 시선이 갇히기 쉽습니다.",how:"어두운 화면 곳곳을 손가락으로 비춰 주변 단서를 찾아보세요.",stages:[{id:"1-1",num:1,free:!0,title:"약속 자리의 긴 침묵",shortTitle:"긴 침묵",sceneAlt:"식탁 맞은편에 고개를 숙이고 앉은 친구와 어둠 속에 가려진 테이블 주변",clue:"단서 발견 · 테이블 위 응급 부재중 연락",hintDirection:"테이블 오른쪽 아래쪽을 천천히 비춰 보세요.",clueTarget:{x:78,y:66,rPx:34},beforeDesc:"말없이 굳은 표정만 보며 내 탓이라 단정함",afterDesc:"테이블 위 스마트폰의 급한 병원 연락이 눈에 들어옴",theoryText:"마음이 급할수록 침묵 한 점에만 <span class='hl'>선택적 주의</span>가 쏠립니다.<br/>빛이 닿지 않은 자리에 다른 상황 단서가 남아 있을 수 있습니다.",detailText:"어둠 밖을 비추자 <span class='hl'>급한 병원 연락</span>이라는 관찰 단서가 보입니다.<br/>이유를 확정하기보다 <span class='hl'>무슨 일이 있는지 물어볼 여지</span>가 생깁니다.",summaryText:"침묵을 내 탓으로 단정하기 전에, 가려진 상황 단서가 있는지 먼저 살펴보세요.",sceneType:"flashlight_cafe"}]},{id:2,shortName:"크롭",name:"크롭 렌즈",theory:"부분과 전체 맥락",homeDesc:"잘라낸 한 컷을 넓혀 주변 장면의 맥락을 함께 봅니다.",intent:"좁게 잘린 한 장면은 전체와 전혀 다른 인상을 만듭니다.",how:"슬라이더를 오른쪽 끝(100%)까지 밀어 전체 장면을 확인하세요.",stages:[{id:"2-1",num:1,free:!0,title:"잘린 화면 너머의 표정",shortTitle:"잘린 표정",sceneAlt:"교실 안에서 한쪽을 바라보는 친구의 클로즈업 장면",clue:"시야 확장 · 문쪽 친구에게 향한 손짓 확인",hintDirection:"아래 슬라이더를 오른쪽 끝(100%)까지 쭉 밀어 보세요.",beforeDesc:"문쪽을 응시하는 굳은 클로즈업만 보임",afterDesc:"프레임을 넓히니 문쪽 친구에게 손을 뻗는 장면이 보임",theoryText:"표정 한 컷만 떼어내면 <span class='hl'>부분과 전체 맥락</span>이 끊어집니다.<br/>주변 인물과 동작이 빠지면 실제와 다른 인상이 굳어집니다.",detailText:"시야를 넓히자 <span class='hl'>문쪽 친구와 빈자리 방향 손짓</span>이 함께 보입니다.<br/>날카로워 보이던 시선이 <span class='hl'>자리를 안내하는 동작일 가능성</span>을 볼 수 있습니다.",summaryText:"잘린 한 컷의 인상으로 단정하지 말고, 시야를 넓혀 주변 장면의 맥락을 함께 읽어보세요.",sceneType:"crop_classroom"}]},{id:3,shortName:"안개",name:"안개 렌즈",theory:"추측과 사실 구분",homeDesc:"마음속 추측의 서리를 걷고 관찰 가능한 단서를 확인합니다.",intent:"서운한 추측이 확인된 사실처럼 들러붙기 쉽습니다.",how:"서리 낀 화면을 충분히 문질러 관찰 가능한 장면을 확인하세요.",stages:[{id:"3-1",num:1,free:!0,title:"서리 낀 창문과 차가운 말투",shortTitle:"차가운 말투",sceneAlt:"서리에 가려진 책상 앞 인물의 장면",clue:"서리 제거 · 쌓인 서류와 55분을 가리킨 시계",hintDirection:"화면 가운데와 양옆의 서리를 골고루 넓게 문질러 보세요.",beforeDesc:"나를 귀찮아해 차갑게 대한다고 먼저 추측함",afterDesc:"쌓인 서류와 55분을 가리킨 시계 앞의 모습이 보임",theoryText:"서운한 추측이 그대로 사실처럼 굳으면 대화가 닫힙니다.<br/><span class='hl'>추측과 사실 구분</span>은 내 해석과 눈앞의 관찰 단서를 떼어 보는 연습입니다.",detailText:"관찰한 단서는 <span class='hl'>쌓인 서류와 55분 시계</span>입니다.<br/>'귀찮아한다'는 생각도, <span class='hl'>'시간에 쫓긴다'는 설명도 확인 전의 해석</span>일 수 있으니 직접 물어볼 여지를 남깁니다.",summaryText:"'귀찮아한다'는 추측과 '서류와 시계가 놓여 있다'는 관찰 단서를 분리해 바라보세요.",sceneType:"fog_deadline"}]},{id:4,shortName:"타임라인",name:"타임라인 렌즈",theory:"시간과 맥락 효과",homeDesc:"멈춘 0초의 앞뒤 5초를 함께 보며 상황의 흐름을 읽습니다.",intent:"잘려 나간 1초만 보면 어떤 행동도 낯설게 보입니다.",how:"순서는 자유입니다. -5초와 +5초를 각각 눌러 흐름을 확인하세요.",stages:[{id:"4-1",num:1,free:!0,title:"멈춘 순간 앞뒤의 시간",shortTitle:"멈춘 순간",sceneAlt:"대화 중 자리를 일어나는 0초와 앞뒤 5초의 장면",clue:"흐름 확인 · -5초 긴급 알림 / +5초 돌아와 양해",hintDirection:"아래 -5초 버튼과 +5초 버튼을 각각 한 번씩 눌러 보세요.",beforeDesc:"대화 도중 갑자기 자리를 뜬 0초만 보임",afterDesc:"직전 긴급 알림과 직후 돌아와 고개 숙이는 흐름이 보임",theoryText:"한 순간만 잘라내면 <span class='hl'>시간과 맥락 효과</span>가 사라집니다.<br/>앞뒤 정보는 행동을 다르게 이해하게 하지만, 내면까지 확정하진 않습니다.",detailText:"<span class='hl'>-5초의 긴급 알림</span>과 <span class='hl'>+5초의 양해 동작</span>이 이어지며 장면이 달라집니다.<br/>급박한 상황이었을 가능성을 참고하되, <span class='hl'>서운했다면 솔직히 나눌</span> 수도 있습니다.",summaryText:"멈춰 선 1초의 행동만 보지 말고, 그 앞뒤 시간의 흐름을 함께 살펴보세요.",sceneType:"time_leave"}]}];let o={screen:"home",lensIdx:0,stageIdx:0,completed:Et(),isPro:!1,entitlementChecking:w.mode==="store_iap",soundOn:Lt(),stats:Ye(),storageWarning:"",playGen:0,activeElapsedMs:0,activeSegmentStart:0,usedHintCurrent:!1,hintStep:0,flashPos:{x:50,y:34},flashFound:!1,cropSliderVal:0,cropFound:!1,fogPercent:0,fogFound:!1,fogStrokes:[],timePoint:0,visitedMinus:!1,visitedZero:!0,visitedPlus:!1},me=null,ae=null,X=null,I=null,G=null,D=!1,ke=0,$e=0,N=null,le=null,ge=!1;function Ie(e){o.storageWarning=e||"";const t=document.getElementById("noticeBar");t&&(o.storageWarning?(t.textContent=o.storageWarning,t.classList.remove("hidden")):(t.textContent="",t.classList.add("hidden")))}function De(){o.activeSegmentStart>0&&(o.activeElapsedMs+=Math.max(0,performance.now()-o.activeSegmentStart),o.activeSegmentStart=0)}function Xe(){o.screen==="play"&&!document.hidden&&o.activeSegmentStart===0&&(o.activeSegmentStart=performance.now())}function ie(){me&&(clearTimeout(me),me=null)}function z(){ie(),!(document.hidden||o.screen!=="play"||Be()||o.hintStep>=1)&&(me=setTimeout(()=>{if(document.hidden||o.screen!=="play"||Be())return;o.hintStep=1;const e=document.getElementById("delayedHintBtn");e&&e.classList.remove("hidden")},1e4))}function It(){X!==null&&(cancelAnimationFrame(X),X=null)}function xe(){if(It(),ae&&(ae.disconnect(),ae=null),I&&G)try{I.removeEventListener?I.removeEventListener("change",G):I.removeListener&&I.removeListener(G)}catch{}I=null,G=null}document.addEventListener("visibilitychange",()=>{document.hidden?(De(),ie()):(Xe(),z(),w.mode==="store_iap"&&et())});async function et(){if(w.mode!=="store_iap")return;const e=await ue.getEntitlement();o.entitlementChecking=!1,e!==o.isPro?(o.isPro=e,C()):o.screen==="home"&&He()}function tt(){if(N&&N.objectUrl)try{URL.revokeObjectURL(N.objectUrl)}catch{}N=null}function nt(){const e=Y(b.DONE,o.completed),t=Y(b.SOUND,o.soundOn),n=Y(b.STATS,o.stats);ne()&&(O.Preferences.set(b.DONE,JSON.stringify(o.completed)),O.Preferences.set(b.SOUND,JSON.stringify(o.soundOn)),O.Preferences.set(b.STATS,JSON.stringify(o.stats)));const i=e&&t&&n;return i?o.storageWarning&&Ie(""):Ie("기기 저장 공간이 제한되어 이번 체험 기록이 저장되지 않을 수 있습니다."),i}function it(e){return w.mode==="free_only"?e.stages.filter(t=>t.free):e.stages}function st(){return w.mode==="free_only"?4:12}function rt(){return w.mode==="free_only"?ve():o.completed.length}function Q(){return V[o.lensIdx]}function _(){return Q().stages[o.stageIdx]}function ve(){return["1-1","2-1","3-1","4-1"].filter(e=>o.completed.includes(e)).length}function ee(){o.playGen+=1,ie(),xe(),o.activeElapsedMs=0,o.activeSegmentStart=0,o.usedHintCurrent=!1,o.hintStep=0,o.flashPos={x:50,y:34},o.flashFound=!1,o.cropSliderVal=0,o.cropFound=!1,o.fogPercent=0,o.fogFound=!1,o.fogStrokes=[],o.timePoint=0,o.visitedMinus=!1,o.visitedZero=!0,o.visitedPlus=!1}function x(e,t="main"){const n=t==="minus_wide"||t==="plus_wide",i=n?'<svg viewBox="0 66 400 186" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#FFFFFF"/>':'<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#FFFFFF"/>',s="</svg>";if(e==="flashlight_cafe")return i+`
          <line x1="20" y1="224" x2="380" y2="224" stroke="#111111" stroke-width="3"/>
          <rect x="28" y="24" width="90" height="115" fill="#FFFFFF" stroke="#111111" stroke-width="2"/>
          <line x1="28" y1="82" x2="118" y2="82" stroke="#111111" stroke-width="2"/>
          <path d="M114 224 C114 166, 138 142, 184 142 C230 142, 248 166, 248 224 Z" fill="#111111"/>
          <circle cx="182" cy="100" r="29" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <path d="M152 97 C152 67, 212 67, 212 97 C201 84, 188 83, 182 88 C172 82, 160 86, 152 97 Z" fill="#111111"/>
          <path d="M168 103 Q173 107 178 103" fill="none" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M186 103 Q191 107 196 103" fill="none" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="176" y1="117" x2="188" y2="117" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M214 214 Q236 205 250 218" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <rect x="64" y="186" width="28" height="38" rx="3" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <path d="M92 194 H101 V214 H92" fill="none" stroke="#111111" stroke-width="2.5"/>
          <rect x="276" y="162" width="72" height="58" rx="8" fill="#111111"/>
          <rect x="282" y="168" width="60" height="46" rx="4" fill="#FFFFFF"/>
          <rect x="307" y="176" width="10" height="24" fill="#111111"/>
          <rect x="300" y="183" width="24" height="10" fill="#111111"/>
          <path d="M268 174 Q262 190 268 206" fill="none" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M356 174 Q362 190 356 206" fill="none" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="344" cy="162" r="10" fill="#111111"/>
          <line x1="344" y1="157" x2="344" y2="163" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="344" cy="167" r="1.5" fill="#FFFFFF"/>
        `+s;if(e==="flashlight_desk")return i+`
          <line x1="20" y1="184" x2="380" y2="184" stroke="#111111" stroke-width="3"/>
          <path d="M188 184 C194 134, 224 114, 268 114 C310 114, 336 140, 344 184 Z" fill="#111111"/>
          <circle cx="252" cy="96" r="26" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <path d="M225 94 C226 66, 279 66, 279 94 C266 80, 238 80, 225 94 Z" fill="#111111"/>
          <line x1="238" y1="100" x2="248" y2="100" stroke="#111111" stroke-width="2.5"/>
          <line x1="256" y1="100" x2="266" y2="100" stroke="#111111" stroke-width="2.5"/>
          <line x1="158" y1="184" x2="158" y2="280" stroke="#111111" stroke-width="3"/>
          <line x1="352" y1="184" x2="352" y2="280" stroke="#111111" stroke-width="3"/>
          <rect x="44" y="196" width="62" height="76" rx="14" fill="#111111"/>
          <rect x="54" y="218" width="42" height="28" rx="4" fill="#FFFFFF"/>
          <line x1="75" y1="196" x2="75" y2="218" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="67" cy="230" r="5" fill="#111111"/>
          <line x1="76" y1="227" x2="90" y2="227" stroke="#111111" stroke-width="2.5"/>
          <line x1="76" y1="235" x2="88" y2="235" stroke="#111111" stroke-width="2"/>
          <rect x="92" y="220" width="56" height="52" rx="3" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <line x1="102" y1="232" x2="138" y2="232" stroke="#111111" stroke-width="2.5"/>
          <line x1="102" y1="242" x2="134" y2="242" stroke="#111111" stroke-width="2"/>
          <line x1="102" y1="252" x2="138" y2="252" stroke="#111111" stroke-width="2"/>
          <line x1="102" y1="262" x2="126" y2="262" stroke="#111111" stroke-width="2"/>
          <path d="M128 196 A12 12 0 1 0 142 210 A9 9 0 1 1 128 196 Z" fill="#111111"/>
        `+s;if(e==="flashlight_study")return i+`
          <line x1="20" y1="236" x2="380" y2="236" stroke="#111111" stroke-width="3"/>
          <path d="M52 236 C56 176, 86 150, 134 150 C180 150, 206 176, 212 236 Z" fill="#111111"/>
          <circle cx="132" cy="112" r="28" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <path d="M104 108 C104 78, 160 78, 160 108 C146 95, 118 95, 104 108 Z" fill="#111111"/>
          <circle cx="123" cy="116" r="2.2" fill="#111111"/>
          <circle cx="141" cy="116" r="2.2" fill="#111111"/>
          <polygon points="96,236 122,208 214,208 232,236" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <rect x="252" y="54" width="96" height="106" rx="6" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <circle cx="272" cy="78" r="8" fill="none" stroke="#111111" stroke-width="2.5"/>
          <path d="M266 78 L272 84 L282 70" fill="none" stroke="#111111" stroke-width="2.5"/>
          <line x1="292" y1="76" x2="334" y2="76" stroke="#111111" stroke-width="2.5"/>
          <line x1="292" y1="86" x2="326" y2="86" stroke="#111111" stroke-width="2"/>
          <line x1="266" y1="106" x2="334" y2="106" stroke="#111111" stroke-width="2"/>
          <line x1="266" y1="118" x2="320" y2="118" stroke="#111111" stroke-width="2"/>
          <circle cx="336" cy="144" r="18" fill="#111111"/>
          <path d="M330 148 H342 L340 139 A4 4 0 0 0 332 139 Z" fill="#FFFFFF"/>
          <line x1="325" y1="133" x2="347" y2="155" stroke="#FFFFFF" stroke-width="2.5"/>
          <circle cx="272" cy="142" r="14" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <line x1="272" y1="142" x2="272" y2="133" stroke="#111111" stroke-width="2.5"/>
          <line x1="272" y1="142" x2="280" y2="142" stroke="#111111" stroke-width="2.5"/>
        `+s;if(e==="crop_classroom")return i+`
          <line x1="16" y1="252" x2="384" y2="252" stroke="#111111" stroke-width="3"/>
          <rect x="24" y="28" width="124" height="72" fill="#111111"/>
          <line x1="40" y1="54" x2="118" y2="54" stroke="#FFFFFF" stroke-width="2.5"/>
          <line x1="40" y1="70" x2="96" y2="70" stroke="#FFFFFF" stroke-width="2"/>
          <rect x="64" y="176" width="54" height="76" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <line x1="64" y1="210" x2="118" y2="210" stroke="#111111" stroke-width="2.5"/>
          <path d="M150 252 C152 194, 168 170, 200 170 C232 170, 248 194, 250 252 Z" fill="#111111"/>
          <circle cx="200" cy="128" r="28" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <path d="M172 124 C172 94, 228 94, 228 124 C216 110, 184 110, 172 124 Z" fill="#111111"/>
          <circle cx="194" cy="130" r="2.6" fill="#111111"/>
          <circle cx="212" cy="130" r="2.6" fill="#111111"/>
          <line x1="186" y1="122" x2="198" y2="124" stroke="#111111" stroke-width="2"/>
          <line x1="205" y1="124" x2="217" y2="122" stroke="#111111" stroke-width="2"/>
          <path d="M194 142 Q201 146 208 141" fill="none" stroke="#111111" stroke-width="2.3" stroke-linecap="round"/>
          <path d="M244 192 L292 156" stroke="#111111" stroke-width="7" stroke-linecap="round"/>
          <circle cx="296" cy="152" r="8" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <rect x="302" y="56" width="80" height="196" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <circle cx="342" cy="134" r="19" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <path d="M323 130 C323 111, 361 111, 361 130 Z" fill="#111111"/>
          <path d="M318 220 C318 176, 364 176, 368 220 Z" fill="#111111"/>
          <rect x="364" y="168" width="14" height="36" rx="5" fill="#111111"/>
          <line x1="308" y1="164" x2="318" y2="164" stroke="#111111" stroke-width="2"/>
          <line x1="306" y1="172" x2="316" y2="172" stroke="#111111" stroke-width="2"/>
        `+s;if(e==="crop_lunch")return i+`
          <line x1="16" y1="234" x2="384" y2="234" stroke="#111111" stroke-width="3"/>
          <path d="M154 234 C156 184, 170 166, 200 166 C230 166, 244 184, 246 234 Z" fill="#111111"/>
          <circle cx="200" cy="128" r="27" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <path d="M173 124 C173 96, 227 96, 227 124 C214 111, 186 111, 173 124 Z" fill="#111111"/>
          <circle cx="192" cy="130" r="2.4" fill="#111111"/>
          <circle cx="208" cy="130" r="2.4" fill="#111111"/>
          <line x1="194" y1="142" x2="206" y2="142" stroke="#111111" stroke-width="2.2"/>
          <rect x="34" y="206" width="84" height="28" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <rect x="42" y="212" width="22" height="14" fill="#111111"/>
          <rect x="70" y="212" width="16" height="14" fill="#FFFFFF" stroke="#111111" stroke-width="2"/>
          <rect x="122" y="202" width="16" height="32" rx="2" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <rect x="282" y="206" width="84" height="28" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <rect x="290" y="212" width="22" height="14" fill="#111111"/>
          <rect x="318" y="212" width="16" height="14" fill="#FFFFFF" stroke="#111111" stroke-width="2"/>
          <rect x="262" y="202" width="16" height="32" rx="2" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <circle cx="62" cy="112" r="14" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <path d="M48 110 C48 96, 76 96, 76 110 Z" fill="#111111"/>
          <path d="M44 166 C44 134, 80 134, 80 166 Z" fill="#111111"/>
          <circle cx="342" cy="112" r="14" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <path d="M328 110 C328 96, 356 96, 356 110 Z" fill="#111111"/>
          <path d="M324 166 C324 134, 360 134, 360 166 Z" fill="#111111"/>
        `+s;if(e==="crop_hallway")return i+`
          <line x1="16" y1="262" x2="384" y2="262" stroke="#111111" stroke-width="3"/>
          <rect x="20" y="34" width="68" height="228" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <line x1="54" y1="34" x2="54" y2="262" stroke="#111111" stroke-width="2"/>
          <path d="M156 262 L162 162 C162 146, 238 146, 238 162 L244 262 Z" fill="#111111"/>
          <circle cx="200" cy="118" r="27" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <path d="M173 114 C173 86, 227 86, 227 114 C214 101, 186 101, 173 114 Z" fill="#111111"/>
          <path d="M188 124 Q193 128 198 124" fill="none" stroke="#111111" stroke-width="2.3"/>
          <path d="M204 124 Q209 128 214 124" fill="none" stroke="#111111" stroke-width="2.3"/>
          <path d="M234 176 L278 212" stroke="#111111" stroke-width="8" stroke-linecap="round"/>
          <rect x="266" y="210" width="38" height="14" transform="rotate(-12 266 210)" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <rect x="256" y="246" width="44" height="14" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <circle cx="332" cy="192" r="18" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <path d="M314 189 C314 172, 350 172, 350 189 Z" fill="#111111"/>
          <path d="M306 262 C308 218, 358 218, 362 262 Z" fill="#111111"/>
          <line x1="104" y1="252" x2="142" y2="244" stroke="#111111" stroke-width="3" stroke-linecap="round"/>
        `+s;if(e==="fog_deadline")return i+`
          <line x1="20" y1="242" x2="380" y2="242" stroke="#111111" stroke-width="3"/>
          <circle cx="330" cy="68" r="30" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <line x1="330" y1="68" x2="330" y2="47" stroke="#111111" stroke-width="3" stroke-linecap="round"/>
          <line x1="330" y1="68" x2="318" y2="52" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="330" cy="68" r="3" fill="#111111"/>
          <line x1="292" y1="54" x2="284" y2="48" stroke="#111111" stroke-width="2.5"/>
          <line x1="368" y1="54" x2="376" y2="48" stroke="#111111" stroke-width="2.5"/>
          <rect x="34" y="168" width="76" height="16" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <rect x="42" y="184" width="76" height="16" fill="#111111"/>
          <rect x="32" y="200" width="80" height="18" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <rect x="38" y="218" width="78" height="24" fill="#111111"/>
          <path d="M138 242 C140 180, 160 152, 206 152 C252 152, 272 180, 274 242 Z" fill="#111111"/>
          <circle cx="206" cy="112" r="29" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <path d="M177 108 C177 77, 235 77, 235 108 C221 94, 191 94, 177 108 Z" fill="#111111"/>
          <line x1="190" y1="108" x2="201" y2="112" stroke="#111111" stroke-width="2.5"/>
          <line x1="222" y1="108" x2="211" y2="112" stroke="#111111" stroke-width="2.5"/>
          <circle cx="197" cy="118" r="2.4" fill="#111111"/>
          <circle cx="215" cy="118" r="2.4" fill="#111111"/>
          <polygon points="264,242 284,186 356,186 336,242" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <line x1="286" y1="204" x2="334" y2="204" stroke="#111111" stroke-width="2.5"/>
          <line x1="280" y1="218" x2="322" y2="218" stroke="#111111" stroke-width="2"/>
        `+s;if(e==="fog_headache")return i+`
          <line x1="20" y1="242" x2="380" y2="242" stroke="#111111" stroke-width="3"/>
          <path d="M132 242 C134 182, 156 154, 200 154 C244 154, 266 182, 268 242 Z" fill="#111111"/>
          <circle cx="200" cy="112" r="29" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <path d="M171 108 C171 78, 229 78, 229 108 C215 95, 185 95, 171 108 Z" fill="#111111"/>
          <path d="M185 114 L195 118 L185 122" fill="none" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M215 114 L205 118 L215 122" fill="none" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M150 184 L166 122 L182 118" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>
          <path d="M150 184 L166 122 L182 118" fill="none" stroke="#111111" stroke-width="3" stroke-linecap="round"/>
          <polyline points="242,74 256,82 246,90 262,98" fill="none" stroke="#111111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="154,70 142,80 152,88 138,96" fill="none" stroke="#111111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="284" y="210" width="52" height="32" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <circle cx="298" cy="220" r="4" fill="#111111"/>
          <circle cx="312" cy="220" r="4" fill="#111111"/>
          <circle cx="326" cy="220" r="4" fill="#FFFFFF" stroke="#111111" stroke-width="2"/>
          <circle cx="298" cy="233" r="4" fill="#FFFFFF" stroke="#111111" stroke-width="2"/>
          <circle cx="312" cy="233" r="4" fill="#111111"/>
          <circle cx="326" cy="233" r="4" fill="#111111"/>
          <polygon points="68,242 62,196 98,196 92,242" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <line x1="65" y1="214" x2="95" y2="214" stroke="#111111" stroke-width="2"/>
        `+s;if(e==="fog_morning")return i+`
          <line x1="16" y1="256" x2="384" y2="256" stroke="#111111" stroke-width="3"/>
          <rect x="28" y="88" width="32" height="168" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <circle cx="44" cy="60" r="22" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
          <line x1="44" y1="60" x2="32" y2="66" stroke="#111111" stroke-width="2.5"/>
          <line x1="44" y1="60" x2="42" y2="42" stroke="#111111" stroke-width="2.5"/>
          <path d="M166 256 L186 154 C190 140, 250 140, 258 156 L278 256 Z" fill="#111111"/>
          <circle cx="222" cy="108" r="28" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <path d="M194 104 C194 75, 250 75, 250 104 C236 91, 208 91, 194 104 Z" fill="#111111"/>
          <circle cx="247" cy="112" r="7" fill="#111111"/>
          <line x1="247" y1="119" x2="244" y2="148" stroke="#111111" stroke-width="2.5"/>
          <rect x="256" y="86" width="16" height="34" rx="3" fill="#111111"/>
          <path d="M278 92 Q288 103 278 114" fill="none" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M286 84 Q300 103 286 122" fill="none" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="104" y1="138" x2="152" y2="138" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="92" y1="164" x2="144" y2="164" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="110" y1="192" x2="150" y2="192" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
        `+s;const r=t==="minus"||t==="minus_wide"?-5:t==="plus"||t==="plus_wide"?5:t==="zero"?0:o.timePoint;let a=`
        ${n?"":`
          <rect x="166" y="16" width="68" height="26" rx="13" fill="#111111"/>
          <text x="200" y="34" fill="#FFFFFF" font-size="13" font-weight="900" text-anchor="middle">${r===-5?"-5초":r===5?"+5초":"0초"}</text>
        `}
        <line x1="22" y1="246" x2="378" y2="246" stroke="#111111" stroke-width="3"/>
      `;return e==="time_leave"?r===-5?a+=`
            <path d="M138 246 C140 184, 162 156, 200 156 C238 156, 260 184, 262 246 Z" fill="#111111"/>
            <circle cx="200" cy="116" r="27" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
            <path d="M173 112 C173 84, 227 84, 227 112 C214 99, 186 99, 173 112 Z" fill="#111111"/>
            <circle cx="190" cy="118" r="2.8" fill="#111111"/>
            <circle cx="210" cy="118" r="2.8" fill="#111111"/>
            <circle cx="200" cy="130" r="4" fill="#FFFFFF" stroke="#111111" stroke-width="2.2"/>
            <rect x="40" y="92" width="76" height="96" rx="10" fill="#111111"/>
            <rect x="46" y="100" width="64" height="80" rx="5" fill="#FFFFFF"/>
            <rect x="73" y="114" width="10" height="28" fill="#111111"/>
            <rect x="64" y="123" width="28" height="10" fill="#111111"/>
            <line x1="56" y1="158" x2="100" y2="158" stroke="#111111" stroke-width="3"/>
            <path d="M32 114 Q24 140 32 166" fill="none" stroke="#111111" stroke-width="2.5"/>
          `:r===0?a+=`
            <polygon points="84,246 96,178 134,186 122,246" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
            <path d="M174 246 L192 150 C196 136, 250 136, 256 152 L286 246 Z" fill="#111111"/>
            <circle cx="226" cy="108" r="27" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
            <path d="M199 104 C199 76, 253 76, 253 104 C240 91, 212 91, 199 104 Z" fill="#111111"/>
            <circle cx="304" cy="102" r="20" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
            <line x1="304" y1="92" x2="304" y2="105" stroke="#111111" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="304" cy="112" r="2.2" fill="#111111"/>
            <line x1="126" y1="138" x2="168" y2="138" stroke="#111111" stroke-width="2.5"/>
            <line x1="136" y1="156" x2="174" y2="156" stroke="#111111" stroke-width="2.5"/>
          `:a+=`
            <path d="M138 246 C142 184, 168 156, 202 156 C236 156, 260 184, 264 246 Z" fill="#111111"/>
            <circle cx="192" cy="126" r="27" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
            <path d="M165 122 C165 94, 219 94, 219 122 C206 109, 178 109, 165 122 Z" fill="#111111"/>
            <path d="M180 130 Q186 125 192 130" fill="none" stroke="#111111" stroke-width="2.3"/>
            <path d="M198 130 Q204 125 210 130" fill="none" stroke="#111111" stroke-width="2.3"/>
            <polygon points="168,186 184,162 200,186" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
            <rect x="266" y="96" width="76" height="54" rx="12" fill="#111111"/>
            <path d="M290 124 L300 134 L320 112" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          `:e==="time_paper"?r===-5?a+=`
            <polygon points="92,188 144,174 152,210 100,224" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
            <path d="M150 202 C180 202, 198 228, 256 232 C288 234, 304 246, 240 246 L142 246 Z" fill="#111111"/>
            <polygon points="180,214 310,214 334,246 164,246" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
            <path d="M204 226 C220 218, 252 222, 266 236 C248 242, 212 240, 204 226 Z" fill="#111111"/>
            <line x1="158" y1="154" x2="170" y2="172" stroke="#111111" stroke-width="2.5"/>
            <line x1="184" y1="148" x2="188" y2="168" stroke="#111111" stroke-width="2.5"/>
          `:r===0?a+=`
            <path d="M138 246 C140 184, 162 154, 200 154 C238 154, 260 184, 262 246 Z" fill="#111111"/>
            <circle cx="200" cy="112" r="27" fill="#111111"/>
            <polygon points="266,184 282,168 302,174 308,194 292,208 272,202" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
            <polyline points="274,186 286,180 296,192" fill="none" stroke="#111111" stroke-width="2"/>
          `:a+=`
            <rect x="116" y="106" width="168" height="124" rx="6" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
            <line x1="142" y1="138" x2="258" y2="138" stroke="#111111" stroke-width="2.5"/>
            <line x1="142" y1="160" x2="258" y2="160" stroke="#111111" stroke-width="2.5"/>
            <line x1="142" y1="182" x2="226" y2="182" stroke="#111111" stroke-width="2.5"/>
            <polygon points="234,184 294,124 308,138 248,198 228,200" fill="#111111"/>
            <path d="M84 114 L88 126 L100 130 L88 134 L84 146 L80 134 L68 130 L80 126 Z" fill="#111111"/>
          `:r===-5?a+=`
            <rect x="118" y="96" width="164" height="136" rx="6" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
            <line x1="140" y1="126" x2="232" y2="126" stroke="#111111" stroke-width="2.5"/>
            <line x1="140" y1="146" x2="216" y2="146" stroke="#111111" stroke-width="2.5"/>
            <rect x="210" y="148" width="66" height="66" fill="#111111"/>
            <path d="M243 196 C243 196, 224 184, 224 172 C224 165, 232 162, 238 167 L243 172 L248 167 C254 162, 262 165, 262 172 C262 184, 243 196, 243 196 Z" fill="#FFFFFF"/>
          `:r===0?a+=`
            <path d="M148 214 C150 166, 170 144, 200 144 C230 144, 250 166, 252 214 Z" fill="#111111"/>
            <circle cx="200" cy="116" r="26" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
            <path d="M174 112 C174 86, 226 86, 226 112 C214 100, 186 100, 174 112 Z" fill="#111111"/>
            <rect x="128" y="206" width="144" height="40" fill="#111111"/>
            <rect x="256" y="84" width="76" height="38" rx="19" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
            <circle cx="278" cy="103" r="3.5" fill="#111111"/>
            <circle cx="294" cy="103" r="3.5" fill="#111111"/>
            <circle cx="310" cy="103" r="3.5" fill="#111111"/>
          `:a+=`
            <path d="M148 214 C150 166, 170 144, 200 144 C230 144, 250 166, 252 214 Z" fill="#111111"/>
            <circle cx="200" cy="108" r="26" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
            <path d="M174 104 C174 78, 226 78, 226 104 C214 92, 186 92, 174 104 Z" fill="#111111"/>
            <path d="M191 118 Q200 126 209 118" fill="none" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
            <rect x="128" y="206" width="144" height="40" fill="#111111"/>
            <path d="M244 96 Q256 108 244 120" fill="none" stroke="#111111" stroke-width="2.8" stroke-linecap="round"/>
            <path d="M258 86 Q274 108 258 130" fill="none" stroke="#111111" stroke-width="2.8" stroke-linecap="round"/>
            <path d="M96 98 L101 112 L115 117 L101 122 L96 136 L91 122 L77 117 L91 112 Z" fill="#111111"/>
          `,i+a+s}function He(){const e=document.getElementById("topNav"),t=o.soundOn?"소리 ON":"소리 OFF",n=st(),i=rt();if(o.screen==="home")e.innerHTML=`
          <div class="nav-left">
            <button class="icon-btn" onclick="openReportModal()">리포트 ${i}/${n}</button>
          </div>
          <div class="nav-center">
            심통
            <span class="brand-en">SIMTONG</span>
          </div>
          <div class="nav-right">
            <button class="icon-btn ${o.soundOn?"solid":""}" aria-pressed="${o.soundOn}" onclick="toggleSound()">${t}</button>
          </div>
        `;else{const s=Q(),r=_();e.innerHTML=`
          <div class="nav-left">
            <button class="icon-btn" onclick="goHome()">← 홈</button>
          </div>
          <div class="nav-center">
            ${r.id} · ${s.shortName}
          </div>
          <div class="nav-right">
            <button class="icon-btn ${o.soundOn?"solid":""}" aria-pressed="${o.soundOn}" onclick="toggleSound()">${t}</button>
          </div>
        `}}function Bt(){const e=document.getElementById("mainView");if(o.screen==="home"){const i=ve(),s=w.mode==="free_only",r=o.entitlementChecking?"권한 확인 중...":o.isPro?"확장 팩 해금됨":"확장 팩 8편 보기",l=V.map((a,f)=>{const c=it(a).map(y=>{const v=a.stages.indexOf(y),F=o.completed.includes(y.id),p=!s&&!y.free&&o.entitlementChecking,k=!s&&!y.free&&!o.isPro&&!p,se=p?"확인 중":k?`${$t} 잠김`:F?`${Ae} 완료`:y.free?"무료":"확장 팩";return`
              <button class="stage-btn ${F?"done":""} ${k||p?"locked":""}" onclick="openStage(${f}, ${v})">
                <span class="st-code">${y.id} · ${se}</span>
                <span class="st-label">${s?y.title:y.shortTitle}</span>
              </button>
            `}).join("");return`
            <section class="lens-card">
              <div class="lens-card-head">
                <span class="lens-num">0${a.id} · ${a.theory}</span>
                <h2 class="lens-card-title">${a.name}</h2>
                <p class="lens-card-desc">${a.homeDesc}</p>
              </div>
              <div class="stage-grid ${s?"free-only-grid":""}">${c}</div>
            </section>
          `}).join("");e.innerHTML=`
          <section class="hero-box">
            <span class="hero-tag">SIMTONG · 마음이 통하는 시선</span>
            <h1 class="hero-title">오해가 이해로 바뀌는<br/>심통의 4가지 시선</h1>
            <p class="hero-sub">${s?"4가지 렌즈의 대표 에피소드를 무료로 체험해 보세요.":"각 렌즈의 Stage 1(4편)은 무료로 체험할 수 있습니다."}</p>
            <div class="home-actions ${s?"single":""}">
              <button class="icon-btn solid" style="padding:11px 8px;border-radius:10px;width:100%;" onclick="openReportModal()">
                ${i>=2?"나의 시선 체험 리포트":`체험 진행 ${i}/4`}
              </button>
              ${s?"":`
                <button class="icon-btn" style="padding:11px 8px;border-radius:10px;width:100%;" ${o.entitlementChecking?"disabled":""} onclick="openPaywallModal()">
                  ${r}
                </button>
              `}
            </div>
          </section>
          ${l}
          <footer class="home-footer">
            <div class="footer-brand">심통 · SIMTONG (${w.version})</div>
            <div class="footer-links">
              <button class="icon-btn" onclick="openPrivacyModal()">개인정보 처리방침</button>
              <button class="icon-btn" onclick="openContactModal()">개발자 문의 안내</button>
            </div>
            <p class="footer-copy">오프라인 우선 동작 · 기기 내 기록만 저장합니다.</p>
          </footer>
        `;return}const t=Q(),n=_();if(o.screen==="start"){let i="";t.id===1?i=`
            ${x(n.sceneType,"main")}
            <div class="flashlight-overlay" style="background: radial-gradient(circle 46px at 46% 36%, transparent 0%, transparent 94%, #111111 96%, #111111 100%);"></div>
          `:t.id===2?i=`
            <div class="crop-viewport" style="transform: scale(2.35);">
              ${x(n.sceneType,"main")}
            </div>
          `:t.id===3?i=`
            ${x(n.sceneType,"main")}
            <div class="frost-teaser-overlay">
              <span class="frost-teaser-tag">추측의 서리에 가려진 장면</span>
            </div>
          `:i=x(n.sceneType,"zero");const s=w.mode==="free_only"?`${t.name} · 대표 에피소드`:`${t.name} · Stage ${n.num} ${n.free?"(무료)":"(확장 팩)"}`;e.innerHTML=`
          <div class="center-stage">
            <span class="badge">${s}</span>
            <h2 class="ep-title">${n.title}</h2>
            <div class="guide-box">
              <p class="guide-line1">${t.intent}</p>
              <p class="guide-line2">${t.how}</p>
            </div>
            <div class="art-frame" role="img" aria-label="${n.sceneAlt}">${i}</div>
            <button class="primary-btn" onclick="startPlay()">체험 시작하기</button>
          </div>
        `;return}if(o.screen==="play"){t.id===1?(e.innerHTML=`
            <div class="center-stage">
              <h2 class="ep-title">${n.title}</h2>
              <div class="clue-pill" id="cluePill" role="status" aria-live="polite">어둠 속을 문질러 단서를 찾아보세요</div>
              <div class="art-frame" id="flashBox" role="img" aria-label="${n.sceneAlt}">
                ${x(n.sceneType,"main")}
                <div class="flashlight-overlay" id="flashOverlay" style="background: radial-gradient(circle 66px at ${o.flashPos.x}% ${o.flashPos.y}%, transparent 0%, transparent 94%, #111111 96%, #111111 100%);"></div>
                <div class="clue-ring hidden" id="clueRing"></div>
              </div>
              <p class="action-hint">화면 곳곳을 문지르거나 아래 탐색 버튼으로 주변 단서를 비춰보세요.</p>
              <div class="a11y-pad" role="group" aria-label="손전등 키보드 방향 탐색">
                <button class="a11y-btn" onclick="nudgeFlashlight(-14, 0)" aria-label="손전등 왼쪽으로 이동">← 왼쪽</button>
                <button class="a11y-btn" onclick="nudgeFlashlight(0, -14)" aria-label="손전등 위로 이동">↑ 위</button>
                <button class="a11y-btn" onclick="nudgeFlashlight(0, 14)" aria-label="손전등 아래로 이동">↓ 아래</button>
                <button class="a11y-btn" onclick="nudgeFlashlight(14, 0)" aria-label="손전등 오른쪽으로 이동">→ 오른쪽</button>
              </div>
              <div id="hintNudgeSlot" class="hint-nudge-box hidden" role="status" aria-live="polite"></div>
              <div style="width:100%;" id="playActionArea">
                <button class="hint-btn hidden" id="delayedHintBtn" onclick="showHintNudge()">힌트 보기 · 관찰 방향 확인</button>
              </div>
            </div>
          `,Ot()):t.id===2?(e.innerHTML=`
            <div class="center-stage">
              <h2 class="ep-title">${n.title}</h2>
              <div class="clue-pill" id="cluePill" role="status" aria-live="polite">좁은 시야 · 오른쪽 끝까지 밀어 넓히세요</div>
              <div class="art-frame" role="img" aria-label="${n.sceneAlt}">
                <div class="crop-viewport" id="cropView" style="transform: scale(2.35);">
                  ${x(n.sceneType,"main")}
                </div>
              </div>
              <div class="slider-wrap">
                <label class="slider-label-title" for="cropSlider">시야 넓히기</label>
                <div class="slider-meta">
                  <span>좁은 한 컷</span>
                  <span id="cropZoomLabel">시야 0%</span>
                  <span>전체 장면</span>
                </div>
                <input
                  type="range"
                  id="cropSlider"
                  min="0"
                  max="100"
                  value="0"
                  aria-label="잘린 장면에서 전체 장면으로 시야 넓히기"
                  aria-valuetext="시야 0퍼센트"
                />
              </div>
              <p class="action-hint">슬라이더를 오른쪽 끝(100%)까지 밀어 전체 장면을 확인하세요.</p>
              <div id="hintNudgeSlot" class="hint-nudge-box hidden" role="status" aria-live="polite"></div>
              <div style="width:100%;" id="playActionArea">
                <button class="hint-btn hidden" id="delayedHintBtn" onclick="showHintNudge()">힌트 보기 · 조작 안내 확인</button>
              </div>
            </div>
          `,_t()):t.id===3?(e.innerHTML=`
            <div class="center-stage">
              <h2 class="ep-title">${n.title}</h2>
              <div class="clue-pill" id="cluePill" role="status" aria-live="polite">서리 제거율 0% · 충분히 닦아내 보세요</div>
              <div class="art-frame" id="fogBox" role="img" aria-label="${n.sceneAlt}">
                ${x(n.sceneType,"main")}
                <canvas class="fog-canvas" id="fogCanvas"></canvas>
              </div>
              <p class="action-hint">서리를 충분히 닦아내면(75% 이상) 전체 장면이 드러납니다.</p>
              <div class="a11y-pad" role="group" aria-label="서리 닦기 보조 조작">
                <button class="a11y-btn" id="fogStepBtn" onclick="stepWipeFog()">서리 조금씩 닦기 (+25%)</button>
              </div>
              <div id="hintNudgeSlot" class="hint-nudge-box hidden" role="status" aria-live="polite"></div>
              <div style="width:100%;" id="playActionArea">
                <button class="hint-btn hidden" id="delayedHintBtn" onclick="showHintNudge()">힌트 보기 · 닦을 영역 안내</button>
              </div>
            </div>
          `,Rt()):t.id===4&&(e.innerHTML=`
            <div class="center-stage">
              <h2 class="ep-title">${n.title}</h2>
              <div class="clue-pill" id="cluePill" role="status" aria-live="polite">순서는 자유 · -5초와 +5초를 각각 눌러보세요</div>
              <div class="art-frame" id="timelineFrame" role="img" aria-label="${n.sceneAlt}">
                ${x(n.sceneType,"zero")}
              </div>
              <div class="time-controls" role="group" aria-label="시간 이동 버튼">
                <button class="time-btn" id="timeBtnMinus" aria-pressed="false" onclick="setTime(-5)">-5초</button>
                <button class="time-btn active" id="timeBtnZero" aria-pressed="true" onclick="setTime(0)">0초</button>
                <button class="time-btn" id="timeBtnPlus" aria-pressed="false" onclick="setTime(5)">+5초</button>
              </div>
              <p class="action-hint">순서는 자유입니다. -5초와 +5초를 각각 확인해 앞뒤 흐름을 이어보세요.</p>
              <div id="hintNudgeSlot" class="hint-nudge-box hidden" role="status" aria-live="polite"></div>
              <div style="width:100%;" id="playActionArea">
                <button class="hint-btn hidden" id="delayedHintBtn" onclick="showHintNudge()">힌트 보기 · 확인 순서 안내</button>
              </div>
            </div>
          `),Xe(),z();return}if(o.screen==="result"){let i="",s="";t.id===1?(i=`
            <div class="compare-inner">${x(n.sceneType,"main")}</div>
            <div class="flashlight-overlay" style="background: radial-gradient(circle 28px at 46% 36%, transparent 0%, transparent 93%, #111111 96%, #111111 100%);"></div>
          `,s=`<div class="compare-inner">${x(n.sceneType,"main")}</div>`):t.id===2?(i=`<div class="compare-inner crop-zoomed">${x(n.sceneType,"main")}</div>`,s=`<div class="compare-inner">${x(n.sceneType,"main")}</div>`):t.id===3?(i=`
            <div class="compare-inner">${x(n.sceneType,"main")}</div>
            <div class="frost-teaser-overlay"></div>
          `,s=`<div class="compare-inner">${x(n.sceneType,"main")}</div>`):(i=`<div class="compare-inner">${x(n.sceneType,"zero")}</div>`,s=`
            <div class="compare-split">
              <div>
                <span class="split-badge">-5초</span>
                ${x(n.sceneType,"minus_wide")}
              </div>
              <div>
                <span class="split-badge">+5초</span>
                ${x(n.sceneType,"plus_wide")}
              </div>
            </div>
          `);const r=!o.isPro&&ve()>=4;e.innerHTML=`
          <span class="badge">마지막 해석 · ${n.id} ${t.name}</span>
          <h2 class="ep-title">${n.title}</h2>

          <!-- 1. 관련 개념 및 의도 (형광 옐로우 #EAFF00 하이라이트 허용 구역) -->
          <section class="result-section result-hl-section">
            <div class="sec-label">1. 관련 개념 및 의도 · ${t.theory}</div>
            <p class="sec-body">${n.theoryText}</p>
          </section>

          <!-- 2. 시선 전환 전후 비교 (100% 순수 흑백) -->
          <section class="result-section">
            <div class="sec-label">2. 시선 전환 전후 비교</div>
            <div class="compare-grid">
              <div class="compare-card">
                <div class="compare-tag">적용 전</div>
                <div class="compare-svg">${i}</div>
                <p class="compare-desc">${n.beforeDesc}</p>
              </div>
              <div class="compare-card">
                <div class="compare-tag after">적용 후</div>
                <div class="compare-svg">${s}</div>
                <p class="compare-desc">${n.afterDesc}</p>
              </div>
            </div>
          </section>

          <!-- 3. 관찰 단서와 상세 해석 (형광 옐로우 #EAFF00 하이라이트 허용 구역) -->
          <section class="result-section result-hl-section">
            <div class="sec-label">3. 관찰 단서와 상세 해석</div>
            <p class="sec-body">${n.detailText}</p>
          </section>

          <!-- 4. 핵심 한 줄 요약 (검정 바탕 #111111 + 순백 글자 #FFFFFF) -->
          <section class="summary-black-box">
            <div class="sec-label">4. 핵심 한 줄 요약</div>
            <p class="summary-text">${n.summaryText}</p>
            <button class="card-share-btn" onclick="openShareCardModal()">9:16 심통 카드 저장 · 공유</button>
          </section>

          ${r?'<button class="primary-btn" onclick="openReportModal(true)">4가지 렌즈 완료 · 나의 체험 리포트 보기</button>':'<button class="primary-btn" onclick="nextStage()">다음 에피소드로 이어하기</button>'}
          <button class="secondary-btn" onclick="replayStage()">이 에피소드 다시 체험하기</button>
        `}}function Be(){const e=Q().id;return e===1?o.flashFound:e===2?o.cropFound:e===3?o.fogFound:o.visitedMinus&&o.visitedPlus}function W(e){ie(),g("clue"),S("success");const t=document.getElementById("hintNudgeSlot");t&&t.classList.add("hidden");const n=document.getElementById("fogStepBtn");n&&(n.disabled=!0);const i=document.getElementById("cluePill");i&&(i.textContent=e,i.classList.add("found"));const s=document.getElementById("playActionArea");s&&(s.innerHTML='<button class="primary-btn" onclick="finishStage()">마지막 해석 보기</button>')}function ot(e,t,n){const i=_(),s=document.getElementById("flashOverlay"),r=document.getElementById("clueRing");if(o.flashPos={x:e,y:t},s&&(s.style.background=`radial-gradient(circle 66px at ${e}% ${t}%, transparent 0%, transparent 94%, #111111 96%, #111111 100%)`),z(),!o.flashFound&&n&&n.width&&n.height){const l=e/100*n.width,a=t/100*n.height,f=i.clueTarget.x/100*n.width,u=i.clueTarget.y/100*n.height,c=Math.hypot(l-f,a-u),y=Math.max(28,Math.min(44,i.clueTarget.rPx||34));c<=y&&(o.flashFound=!0,r&&(r.style.left=i.clueTarget.x+"%",r.style.top=i.clueTarget.y+"%",r.classList.remove("hidden")),W(i.clue))}}window.nudgeFlashlight=function(e,t){g("tap"),S("light");const n=document.getElementById("flashBox");if(!n)return;const i=Math.max(6,Math.min(94,o.flashPos.x+e)),s=Math.max(8,Math.min(92,o.flashPos.y+t));if(ot(i,s,n.getBoundingClientRect()),!o.flashFound){const r=document.getElementById("cluePill"),l=i<38?"왼쪽":i>62?"오른쪽":"가운데",a=s<38?"위쪽":s>62?"아래쪽":"중앙";r&&(r.textContent=`탐색 위치 · ${l} ${a} 비추는 중`)}};function Ot(){const e=document.getElementById("flashBox");if(!e)return;let t=null;function n(s,r){const l=e.getBoundingClientRect();if(!l.width||!l.height)return;const a=Math.max(0,Math.min(100,(s-l.left)/l.width*100)),f=Math.max(0,Math.min(100,(r-l.top)/l.height*100));ot(a,f,l)}const i=s=>{s.pointerId===t&&(t=null)};e.onpointerdown=s=>{if(!(!s.isPrimary||t!==null)){t=s.pointerId;try{e.setPointerCapture(s.pointerId)}catch{}n(s.clientX,s.clientY)}},e.onpointermove=s=>{s.pointerId===t&&n(s.clientX,s.clientY)},e.onpointerup=i,e.onpointercancel=i,e.onlostpointercapture=i}function _t(){const e=document.getElementById("cropSlider"),t=document.getElementById("cropView"),n=document.getElementById("cropZoomLabel");if(!e||!t)return;const i=_();e.oninput=s=>{let r=Number(s.target.value);r>=98&&(r=100,e.value="100"),o.cropSliderVal=r;const l=r>=100?1:2.35-r/100*1.35;t.style.transform=`scale(${l.toFixed(3)})`,n&&(n.textContent=`시야 ${r}%`),e.setAttribute("aria-valuetext",`시야 ${r}퍼센트`),z(),!o.cropFound&&r>=100&&(o.cropFound=!0,W(i.clue))}}let Oe=null;window.stepWipeFog=function(){typeof Oe=="function"&&Oe()};function Rt(){const e=document.getElementById("fogCanvas");if(!e)return;const t=_(),n=t.id,i=o.playGen,s=75;let r=0,l=0,a=1,f=0,u=0,c=null,y=null,v=null,F=0;function p(){return i!==o.playGen||o.screen!=="play"||_().id!==n}function k(){if(!(!c||!r||!l)){c.globalCompositeOperation="source-over",c.fillStyle="#FFFFFF",c.fillRect(0,0,r,l),c.strokeStyle="#111111",c.lineWidth=1.5;for(let h=-l;h<r+l;h+=12)c.beginPath(),c.moveTo(h,0),c.lineTo(h-l*.7,l),c.stroke();c.fillStyle="#FFFFFF",c.fillRect(r/2-108,l/2-18,216,36),c.strokeStyle="#111111",c.lineWidth=2,c.strokeRect(r/2-108,l/2-18,216,36),c.fillStyle="#111111",c.font="800 13px -apple-system, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText("손가락으로 문질러 서리를 닦으세요",r/2,l/2)}}function se(){!c||o.fogStrokes.length===0||(c.globalCompositeOperation="destination-out",c.lineCap="round",c.lineJoin="round",o.fogStrokes.forEach(h=>{if(h.type==="band"){c.fillRect(0,h.y0*l,r,(h.y1-h.y0)*l);return}if(!(!Array.isArray(h)||h.length===0))if(c.lineWidth=48,c.beginPath(),h.length===1)c.arc(h[0].nx*r,h[0].ny*l,24,0,Math.PI*2),c.fill();else{c.moveTo(h[0].nx*r,h[0].ny*l);for(let d=1;d<h.length;d++)c.lineTo(h[d].nx*r,h[d].ny*l);c.stroke()}}))}function K(){if(p()||o.fogFound)return;const h=e.getBoundingClientRect();!h.width||!h.height||(a=Math.min(window.devicePixelRatio||1,2),r=Math.round(h.width),l=Math.round(h.height),f=Math.round(r*a),u=Math.round(l*a),e.width=f,e.height=u,c=e.getContext("2d",{willReadFrequently:!0}),c.setTransform(a,0,0,a,0,0),k(),se())}function be(){if(!c||!f||!u)return 0;const h=c.getImageData(0,0,f,u).data;let d=0,m=0;const A=Math.max(8,Math.round(8*a)),T=Math.max(8,Math.round(8*a));for(let L=0;L<u;L+=T){const M=L*f*4;for(let H=0;H<f;H+=A)d++,h[M+H*4+3]===0&&m++}return d>0?Math.round(m/d*100):0}function re(){if(X=null,p()||o.fogFound)return;const h=be();o.fogPercent=h;const d=document.getElementById("cluePill");d&&(d.textContent=`서리 제거율 ${h}% · 75% 이상 닦아보세요`),h>=s&&(o.fogFound=!0,e.classList.add("cleared"),W(t.clue))}function oe(){X===null&&(X=requestAnimationFrame(re))}Oe=()=>{if(p()||o.fogFound||!c)return;g("tap"),S("light");const h=[{y0:0,y1:.27},{y0:.25,y1:.52},{y0:.5,y1:.77},{y0:.75,y1:1}],d=h[Math.min(F,h.length-1)];F+=1,o.fogStrokes.push({type:"band",y0:d.y0,y1:d.y1}),c.globalCompositeOperation="destination-out",c.fillRect(0,d.y0*l,r,(d.y1-d.y0)*l),z(),re()};function he(h,d){if(p()||o.fogFound||!c)return;const m=e.getBoundingClientRect();if(!m.width||!m.height)return;const A=Math.max(0,Math.min(1,(h-m.left)/m.width)),T=Math.max(0,Math.min(1,(d-m.top)/m.height)),L=A*r,M=T*l;if(c.globalCompositeOperation="destination-out",c.lineCap="round",c.lineJoin="round",c.lineWidth=48,c.beginPath(),v&&v.length>0){const H=v[v.length-1];c.moveTo(H.nx*r,H.ny*l),c.lineTo(L,M),c.stroke()}else c.arc(L,M,24,0,Math.PI*2),c.fill();v&&v.push({nx:A,ny:T}),z(),oe()}requestAnimationFrame(()=>{if(p())return;if(K(),xe(),typeof ResizeObserver<"u"&&(ae=new ResizeObserver(()=>{!p()&&!o.fogFound&&K()}),ae.observe(e)),window.matchMedia)try{I=window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`),G=()=>{!p()&&!o.fogFound&&K()},I.addEventListener?I.addEventListener("change",G):I.addListener&&I.addListener(G)}catch{}const h=d=>{d.pointerId===y&&(y=null,v=null,re())};e.onpointerdown=d=>{if(!(!d.isPrimary||y!==null)){y=d.pointerId,v=[],o.fogStrokes.push(v);try{e.setPointerCapture(d.pointerId)}catch{}he(d.clientX,d.clientY)}},e.onpointermove=d=>{d.pointerId===y&&he(d.clientX,d.clientY)},e.onpointerup=h,e.onpointercancel=h,e.onlostpointercapture=h})}window.setTime=function(e){g("tap"),S("light"),o.timePoint=e,e===-5&&(o.visitedMinus=!0),e===0&&(o.visitedZero=!0),e===5&&(o.visitedPlus=!0),z();const t=_(),n=document.getElementById("timelineFrame");if(n){const l=e===-5?"minus":e===5?"plus":"zero";n.innerHTML=x(t.sceneType,l),n.setAttribute("aria-label",`${t.title} ${e===-5?"-5초":e===5?"+5초":"0초"} 장면`),n.classList.remove("frame-flash"),n.offsetWidth,n.classList.add("frame-flash")}const i=document.getElementById("timeBtnMinus"),s=document.getElementById("timeBtnZero"),r=document.getElementById("timeBtnPlus");if(i&&(i.className="time-btn"+(e===-5?" active":""),i.setAttribute("aria-pressed",String(e===-5)),i.innerHTML=o.visitedMinus?`-5초 ${Ae}`:"-5초"),s&&(s.className="time-btn"+(e===0?" active":""),s.setAttribute("aria-pressed",String(e===0))),r&&(r.className="time-btn"+(e===5?" active":""),r.setAttribute("aria-pressed",String(e===5)),r.innerHTML=o.visitedPlus?`+5초 ${Ae}`:"+5초"),o.visitedMinus&&o.visitedPlus){const l=document.getElementById("playActionArea");l&&!l.querySelector(".primary-btn")&&W(t.clue)}};window.showHintNudge=function(){g("tap"),S("light"),o.usedHintCurrent=!0,o.hintStep=2;const e=_(),t=document.getElementById("hintNudgeSlot");t&&(t.textContent=`관찰 힌트 · ${e.hintDirection}`,t.classList.remove("hidden"));const n=document.getElementById("playActionArea");n&&!Be()&&(n.innerHTML='<button class="hint-btn" onclick="revealStageDirectly()">직접 조작이 어려우면 장면 바로 열기</button>')};window.revealStageDirectly=function(){o.usedHintCurrent=!0;const e=Q(),t=_();if(e.id===1){const n=document.getElementById("flashOverlay"),i=document.getElementById("clueRing");o.flashPos={x:t.clueTarget.x,y:t.clueTarget.y},n&&(n.style.background=`radial-gradient(circle 66px at ${t.clueTarget.x}% ${t.clueTarget.y}%, transparent 0%, transparent 94%, #111111 96%, #111111 100%)`),i&&(i.style.left=t.clueTarget.x+"%",i.style.top=t.clueTarget.y+"%",i.classList.remove("hidden")),o.flashFound=!0,W(t.clue)}else if(e.id===2){const n=document.getElementById("cropSlider"),i=document.getElementById("cropView"),s=document.getElementById("cropZoomLabel");n&&(n.value="100",n.setAttribute("aria-valuetext","시야 100퍼센트")),i&&(i.style.transform="scale(1)"),s&&(s.textContent="시야 100%"),o.cropSliderVal=100,o.cropFound=!0,W(t.clue)}else if(e.id===3){const n=document.getElementById("fogCanvas");n&&n.classList.add("cleared"),o.fogPercent=100,o.fogFound=!0,W(t.clue)}else e.id===4&&(o.visitedMinus=!0,o.visitedPlus=!0,setTime(5))};window.toggleSound=function(){o.soundOn=!o.soundOn,nt(),o.soundOn&&g("tap"),S("light"),He()};window.goHome=function(){o.playGen+=1,De(),ie(),xe(),g("tap"),S("light"),o.screen="home",C(),window.scrollTo({top:0,behavior:"smooth"})};window.openStage=function(e,t){const n=V[e].stages[t];if(!(w.mode==="free_only"&&!n.free)){if(!n.free&&o.entitlementChecking){Ie("구매 권한을 확인하는 중입니다. 잠시 후 다시 눌러 주세요.");return}if(!n.free&&!o.isPro){g("lock"),S("warning"),openPaywallModal();return}g("tap"),S("light"),o.lensIdx=e,o.stageIdx=t,o.screen="start",ee(),C(),window.scrollTo({top:0,behavior:"smooth"})}};window.startPlay=function(){g("tap"),S("light"),ee(),o.screen="play",C(),window.scrollTo({top:0,behavior:"smooth"})};window.finishStage=function(){o.playGen+=1,De(),ie(),xe(),g("complete"),S("success");const e=_().id,t=Math.max(1e3,Math.round(o.activeElapsedMs));o.completed.includes(e)||o.completed.push(e);const n=o.stats[e],s=[...(n&&Array.isArray(n.attempts)?n.attempts:[]).slice(-4),{activeMs:t,usedHint:o.usedHintCurrent}];o.stats[e]={activeMs:t,usedHint:o.usedHintCurrent,attempts:s},nt(),o.screen="result",C(),window.scrollTo({top:0,behavior:"smooth"})};window.replayStage=function(){g("tap"),ee(),o.screen="play",C(),window.scrollTo({top:0,behavior:"smooth"})};window.nextStage=function(){g("tap");const e=Q(),t=w.mode==="free_only",n=o.stageIdx+1;if(!t&&n<e.stages.length&&(e.stages[n].free||o.isPro)){o.stageIdx=n,o.screen="start",ee(),C(),window.scrollTo({top:0,behavior:"smooth"});return}if(t||!o.isPro){const i=V.findIndex((s,r)=>r!==o.lensIdx&&!o.completed.includes(s.stages[0].id));if(i!==-1){o.lensIdx=i,o.stageIdx=0,o.screen="start",ee(),C(),window.scrollTo({top:0,behavior:"smooth"});return}openReportModal(!0);return}o.lensIdx=(o.lensIdx+1)%V.length,o.stageIdx=0,o.screen="start",ee(),C(),window.scrollTo({top:0,behavior:"smooth"})};function lt(e){return e?Array.from(e.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')):[]}function _e(e){const t=document.querySelector("#modalRoot .modal-card");if(t){if(e.key==="Escape"){if(D)return;e.preventDefault(),closeModal();return}if(e.key==="Tab"){const n=lt(t);if(n.length===0){e.preventDefault(),t.focus();return}const i=n[0],s=n[n.length-1];e.shiftKey?(document.activeElement===i||!t.contains(document.activeElement))&&(e.preventDefault(),s.focus()):(document.activeElement===s||!t.contains(document.activeElement))&&(e.preventDefault(),i.focus())}}}function fe(e){const t=document.getElementById("modalRoot"),n=document.getElementById("appShell");t.innerHTML||(le=document.activeElement),n&&(n.inert=!0,n.setAttribute("aria-hidden","true")),t.innerHTML=`
        <div class="modal-backdrop" onclick="handleBackdropClick()">
          <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalTitle" tabindex="-1" onclick="event.stopPropagation()">
            ${e}
          </div>
        </div>
      `,document.removeEventListener("keydown",_e),document.addEventListener("keydown",_e);const i=t.querySelector(".modal-card");i&&(lt(i)[0]||i).focus()}window.handleBackdropClick=function(){D||closeModal()};window.closeModal=function(){ke+=1,$e+=1,tt(),document.removeEventListener("keydown",_e);const e=document.getElementById("modalRoot");e&&(e.innerHTML="");const t=document.getElementById("appShell");if(t&&(t.inert=!1,t.removeAttribute("aria-hidden")),le&&typeof le.focus=="function")try{le.focus()}catch{}le=null};function Nt(){const e=Object.keys(o.stats),t={};let n=0,i=0,s=0;e.forEach(F=>{const p=o.stats[F];if(!p||typeof p!="object"||!Number.isFinite(p.activeMs))return;const k=Number(F.split("-")[0])-1;k<0||k>=V.length||(n+=p.activeMs,i+=1,p.usedHint&&(s+=1),t[k]||(t[k]={sumMs:0,count:0}),t[k].sumMs+=p.activeMs,t[k].count+=1)});const r=Object.keys(t).length,l=i>0?`${(n/i/1e3).toFixed(1)}초`:"0.0초";if(r<2)return{hasData:!1,isTie:!1,title:`체험 기록을 모으는 중입니다 (${r}/4)`,body:"최소 2개 이상의 렌즈를 완료하면 체험별 소요 시간과 힌트 기록이 비교 요약됩니다.",avgSec:l,hintUsedCount:s,longestShort:"-"};const a=Object.keys(t).map(F=>{const p=Number(F);return{idx:p,meanMs:t[p].sumMs/t[p].count,count:t[p].count}}),f=Math.max(...a.map(F=>F.meanMs)),u=a.filter(F=>Math.abs(F.meanMs-f)<500);if(u.length!==1)return{hasData:!0,isTie:!0,title:"완료한 체험의 소요 시간이 비슷합니다",body:"이번 기록만으로 어느 한 렌즈에서 유독 오래 걸렸다고 보기 어렵습니다. 인상 깊었던 장면의 요약을 다시 읽어보세요.",avgSec:l,hintUsedCount:s,longestShort:"고름"};const c=V[u[0].idx],v=u[0].count<2?`이번 체험에서 가장 긴 시간이 기록된 렌즈는 '${c.name}(${c.theory})'입니다. 렌즈별 1편 기준의 잠정 기록입니다.`:`지금까지 가장 긴 평균 시간이 기록된 체험은 '${c.name}(${c.theory})'입니다.`;return{hasData:!0,isTie:!1,title:`'${c.name}'에서 가장 오래 머물렀습니다`,body:v,avgSec:l,hintUsedCount:s,longestShort:c.shortName}}window.openReportModal=function(e=!1){g("tap");const t=Nt(),n=ve(),i=w.mode==="free_only",s=V.map(l=>it(l).map(a=>{const f=o.completed.includes(a.id);return`
            <div class="report-item">
              <div style="font-size:11px;font-weight:900;margin-bottom:4px;">
                ${a.id} · ${l.shortName} (${f?"완료":"미완료"})
              </div>
              <div style="font-size:14px;font-weight:900;margin-bottom:4px;">${a.title}</div>
              <div style="font-size:12px;font-weight:600;line-height:1.58;word-break:keep-all;">
                ${f?a.summaryText:"에피소드를 완료하면 핵심 한 줄 요약이 기록됩니다."}
              </div>
            </div>
          `}).join("")).join(""),r=!i&&!o.isPro&&!o.entitlementChecking&&(n>=4||e);fe(`
        <span class="badge">심통 (simtong) · 나의 시선 체험 리포트</span>
        <h3 id="modalTitle" class="ep-title" style="font-size:19px;">${t.title}</h3>
        <div class="report-box">
          <p class="sec-body" style="font-size:13.5px;">${t.body}</p>
          <div class="stat-row">
            <div class="stat-cell">
              <div class="stat-num">${t.avgSec}</div>
              <div class="stat-lbl">평균 활성 시간</div>
            </div>
            <div class="stat-cell">
              <div class="stat-num">${t.longestShort}</div>
              <div class="stat-lbl">가장 긴 체험 기록</div>
            </div>
          </div>
          <p class="small-note" style="margin-top:0;margin-bottom:10px;">
            힌트 사용 기록 ${t.hintUsedCount}편 · 이 요약은 체험 기록 메모이며 검증된 심리검사나 성향 진단이 아닙니다.
          </p>
          ${r?`
            <button class="primary-btn" onclick="openPaywallModal()">확장 팩 8편의 에피소드 보기</button>
          `:""}
        </div>
        <hr class="divider" />
        <div style="font-size:12px;font-weight:900;margin-bottom:10px;">전체 요약 노트 (${rt()}/${st()})</div>
        ${s}
        <button class="secondary-btn" onclick="closeModal()">닫기</button>
      `)};window.openPaywallModal=function(e="",t=!1){if(w.mode==="free_only")return;g("tap");const n=++ke,i=o.isPro?'<p class="restore-status solid">확장 팩 8편이 모두 해금되어 있습니다.</p>':`
          <button id="buyProBtn" class="primary-btn" disabled onclick="handlePurchasePro()">스토어 가격 정보를 불러오는 중...</button>
          <button id="retryProductBtn" class="secondary-btn hidden" onclick="retryLoadPaywallProduct()">상품 정보 다시 불러오기</button>
        `;fe(`
        <span class="badge">심통 (simtong) 확장 팩</span>
        <h3 id="modalTitle" class="ep-title" style="font-size:20px;">일상 속 8가지 시선 더 열기</h3>
        <p class="sec-body" style="font-size:13.5px;margin-bottom:14px;">
          각 렌즈의 Stage 2·3 심화 에피소드 8편을<br/>
          1회 결제로 영구 해금합니다.
        </p>
        <div class="report-box" style="margin-bottom:14px;">
          <div style="font-size:13px;font-weight:900;margin-bottom:6px;">포함 에피소드 (총 8편 · 1회 결제)</div>
          <div style="font-size:12px;font-weight:600;line-height:1.7;">
            · 손전등: 처진 어깨 · 단톡방<br/>
            · 크롭: 혼자 점심 · 복도 뒷모습<br/>
            · 안개: 한숨 소리 · 등굣길 인사<br/>
            · 타임라인: 구겨진 종이 · 끊긴 발표
          </div>
        </div>
        ${i}
        <button id="restoreProBtn" class="secondary-btn" onclick="handleRestorePro()">구매 복원 (Restore Purchases)</button>
        <button class="secondary-btn" style="border-style:dashed;" onclick="closeModal()">닫기</button>
        <p id="restoreStatusMsg" class="restore-status ${e?t?"solid":"":"hidden"}" role="status" aria-live="polite">${e}</p>
      `),o.isPro||at(n)};async function at(e){const t=await ue.loadProduct();if(e!==ke)return;const n=document.getElementById("buyProBtn"),i=document.getElementById("retryProductBtn");n&&(t.ok&&t.product&&t.product.priceString?(n.textContent=`확장 팩 8편 영구 해금 · ${t.product.priceString}`,n.disabled=!1,i&&i.classList.add("hidden")):(n.textContent="스토어 상품을 불러올 수 없습니다",n.disabled=!0,i&&i.classList.remove("hidden"),B("스토어 가격 정보를 확인하지 못했습니다. 네트워크 상태를 확인하거나 스토어 앱에서 이용해 주세요.")))}window.retryLoadPaywallProduct=function(){g("tap");const e=document.getElementById("buyProBtn"),t=document.getElementById("retryProductBtn");e&&(e.textContent="스토어 가격 정보를 불러오는 중...",e.disabled=!0),t&&t.classList.add("hidden"),B("상품 정보를 다시 조회하고 있습니다..."),at(++ke)};function ct(e){const t=document.getElementById("buyProBtn"),n=document.getElementById("restoreProBtn"),i=document.getElementById("retryProductBtn");t&&(t.disabled=e),n&&(n.disabled=e),i&&(i.disabled=e)}function B(e,t=!1){const n=document.getElementById("restoreStatusMsg");n&&(n.textContent=e,n.className="restore-status"+(t?" solid":""))}window.handlePurchasePro=async function(){if(!D){D=!0,ct(!0),B("결제 상태를 확인하는 중입니다...");try{const e=await ue.purchase();if(e.ok){o.isPro=!0,g("complete"),S("success"),closeModal(),C();return}g("tap"),e.code==="USER_CANCELLED"?B("구매가 취소되었습니다."):e.code==="PENDING"?B("결제 승인 확인 중입니다. 반영되지 않으면 앱을 다시 열거나 구매 복원을 시도해 주세요."):e.code==="BILLING_UNAVAILABLE"?B("현재 환경에서는 인앱 결제를 이용할 수 없습니다. 스토어 앱에서 이용해 주세요."):B("구매를 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.")}finally{D=!1;const e=document.getElementById("buyProBtn"),t=document.getElementById("restoreProBtn"),n=document.getElementById("retryProductBtn");t&&(t.disabled=!1),n&&(n.disabled=!1),e&&e.textContent.includes("·")&&(e.disabled=!1)}}};window.handleRestorePro=async function(){if(!D){D=!0,ct(!0),B("구매 내역을 확인하는 중입니다...");try{const e=await ue.restore();e.ok?(o.isPro=!0,g("complete"),S("success"),C(),openPaywallModal("확장 팩 구매 내역이 복원되었습니다.",!0)):(g("tap"),S("light"),e.code==="BILLING_UNAVAILABLE"?B("현재 환경에서는 스토어 구매 내역을 조회할 수 없습니다."):e.code==="RESTORE_ERROR"?B("네트워크 상태를 확인한 뒤 다시 시도해 주세요."):B("복원할 구매 내역이 아직 없습니다."))}finally{D=!1;const e=document.getElementById("buyProBtn"),t=document.getElementById("restoreProBtn"),n=document.getElementById("retryProductBtn");t&&(t.disabled=!1),n&&(n.disabled=!1),e&&e.textContent.includes("·")&&(e.disabled=!1)}}};window.openPrivacyModal=function(e="",t=!1){g("tap"),ge=!1;const n=w.mode==="store_iap"?"확장 팩 결제 및 복원 시 Apple App Store 또는 Google Play 결제 서비스가 구매 내역을 처리합니다.":"현재 무료 버전은 회원가입이나 외부 분석 서버 없이 오프라인 우선으로 동작합니다.";fe(`
        <span class="badge">개인정보 처리방침</span>
        <h3 id="modalTitle" class="ep-title" style="font-size:19px;">심통 (simtong) 데이터 안내</h3>
        <div class="report-box" style="font-size:12.5px;font-weight:600;line-height:1.7;">
          <strong>1. 데이터 처리 원칙</strong><br/>
          심통은 별도의 회원 계정을 요구하지 않으며, 개발자가 운영하는 외부 서버로 개인정보를 전송하지 않습니다. ${n}<br/><br/>
          <strong>2. 기기 내 저장 항목</strong><br/>
          에피소드 완료 기록, 체험 소요 시간, 힌트 사용 여부, 사운드 설정이 기기 내부 저장소에 보관됩니다.<br/><br/>
          <strong>3. 공유 및 삭제</strong><br/>
          9:16 심통 카드는 사용자가 공유 버튼을 눌렀을 때만 OS 공유 시트로 전달됩니다. 기기 내 체험 기록은 아래 버튼 또는 앱 삭제로 초기화할 수 있습니다.
        </div>
        ${w.privacyPolicyUrl?`<a class="secondary-btn" style="display:block;text-decoration:none;" href="${w.privacyPolicyUrl}" target="_blank" rel="noopener noreferrer">웹 개인정보 처리방침 전문 보기</a>`:""}
        <button id="resetDataBtn" class="secondary-btn" onclick="handleResetLocalData()">기기 내 저장된 체험 기록 초기화</button>
        <p id="privacyStatusMsg" class="restore-status ${e?t?"solid":"":"hidden"}" role="status" aria-live="polite">${e}</p>
        <button class="primary-btn" style="margin-top:12px;" onclick="closeModal()">닫기</button>
      `)};window.handleResetLocalData=function(){const e=document.getElementById("resetDataBtn"),t=document.getElementById("privacyStatusMsg");if(!ge){ge=!0,g("tap"),e&&(e.textContent="한 번 더 누르면 모든 체험 기록이 삭제됩니다"),t&&(t.textContent="완료 에피소드와 체험 시간 기록이 모두 지워집니다.",t.className="restore-status");return}if(!Tt()){g("lock"),ge=!1,e&&(e.textContent="기기 내 저장된 체험 기록 초기화"),t&&(t.textContent="기록을 모두 지우지 못했습니다. 기기 저장 설정을 확인한 뒤 다시 시도해 주세요.",t.className="restore-status");return}o.completed=[],o.stats={},g("tap"),C(),openPrivacyModal("기기 내 저장된 모든 체험 기록이 초기화되었습니다.",!0)};window.openContactModal=function(){g("tap"),fe(`
        <span class="badge">개발자 문의 안내</span>
        <h3 id="modalTitle" class="ep-title" style="font-size:19px;">심통 (simtong) 지원</h3>
        <div class="report-box" style="font-size:13px;font-weight:600;line-height:1.7;">
          앱 이용 중 불편한 점, 에피소드 제안, 또는 오류 제보는<br/>
          스토어 앱 페이지의 <strong>개발자 연락처(지원 링크)</strong>를 통해 보내실 수 있습니다.<br/><br/>
          현재 빌드 버전: <strong>${w.version}</strong>
        </div>
        <button class="primary-btn" onclick="closeModal()">닫기</button>
      `)};function qe(e,t,n){const i=t.split(" "),s=[];let r="";const l=a=>{let f="";for(const u of a)e.measureText(f+u).width>n&&f?(s.push(f),f=u):f+=u;return f};return i.forEach(a=>{const f=r?r+" "+a:a;e.measureText(f).width<=n?r=f:(r&&s.push(r),r=e.measureText(a).width>n?l(a):a)}),r&&s.push(r),s}function Dt(e,t){return new Promise((n,i)=>{const s=document.createElement("canvas");s.width=1080,s.height=1920;const r=s.getContext("2d"),l='-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Pretendard", "Noto Sans KR", sans-serif';r.fillStyle="#111111",r.fillRect(0,0,1080,1920),r.strokeStyle="#FFFFFF",r.lineWidth=6,r.strokeRect(72,72,936,1776),r.fillStyle="#FFFFFF",r.textAlign="center",r.font=`900 44px ${l}`,r.fillText("심통",540,220),r.font=`700 24px ${l}`,r.fillText("SIMTONG · 마음이 통하는 시선",540,272),r.fillRect(460,320,160,4),r.strokeStyle="#FFFFFF",r.lineWidth=4,r.strokeRect(300,430,480,74),r.font=`800 30px ${l}`,r.fillText(`${t.id} · ${e.name}`,540,478),r.font=`900 50px ${l}`,qe(r,t.title,780).forEach((c,y)=>{r.fillText(c,540,610+y*68)}),r.font=`800 54px ${l}`;const f=qe(r,t.summaryText,780),u=1020-(f.length-1)*44;f.forEach((c,y)=>{r.fillText(c,540,u+y*92)}),r.fillRect(460,1580,160,4),r.font=`700 28px ${l}`,r.fillText(e.theory,540,1660),r.font=`700 24px ${l}`,r.fillText("심통 · SIMTONG",540,1730),s.toBlob(c=>{c?n(c):i(new Error("CARD_BLOB_FAILED"))},"image/png")})}function Ht(e){return new Promise((t,n)=>{const i=new FileReader;i.onloadend=()=>{const s=typeof i.result=="string"?i.result:"";t(s.includes(",")?s.split(",")[1]:s)},i.onerror=n,i.readAsDataURL(e)})}window.openShareCardModal=async function(){g("tap"),S("light");const e=++$e,t=Q(),n=_(),i=ne();let s;try{s=await Dt(t,n)}catch{return}if(e!==$e)return;tt();const r=URL.createObjectURL(s);N={reqId:e,stageId:n.id,title:n.title,summary:n.summaryText,blob:s,objectUrl:r},fe(`
        <span class="badge">9:16 심통 카드</span>
        <h3 id="modalTitle" class="ep-title" style="font-size:18px;">오늘의 시선 한 줄 저장</h3>
        <img src="${N.objectUrl}" alt="${N.title} 9:16 심통 카드 미리보기" class="card-preview-img" />
        <button class="primary-btn" onclick="shareSimtongCard()">카드 이미지 공유 · 저장</button>
        ${i?"":'<button class="secondary-btn" onclick="downloadSimtongCard()">이미지 파일로 다운로드</button>'}
        <button class="secondary-btn" style="border-style:dashed;" onclick="closeModal()">닫기</button>
        <p id="shareStatusMsg" class="restore-status hidden" role="status" aria-live="polite"></p>
      `)};function Qe(e){const t=document.getElementById("shareStatusMsg");t&&(t.textContent=e,t.className="restore-status")}window.shareSimtongCard=async function(){const e=N;if(!(!e||!e.blob)){if(ne()){let t=null;try{const n=await Ht(e.blob),i=`simtong_card_${e.stageId}_${Date.now()}.png`;t=await O.Filesystem.writeCachePng(i,n)}catch{Qe("카드 이미지를 임시 저장하지 못했습니다. 저장 공간을 확인한 뒤 다시 시도해 주세요.");return}if(!t){Qe("카드 이미지 파일 경로를 만들지 못했습니다. 다시 시도해 주세요.");return}try{await O.Share.shareImageFile({title:`심통(simtong) — ${e.title}`,text:e.summary,fileUri:t,dialogTitle:"심통 카드 공유하기"})}catch{}return}try{const t=new File([e.blob],`simtong_${e.stageId}.png`,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[t]})){await navigator.share({title:`심통(simtong) — ${e.title}`,text:e.summary,files:[t]});return}}catch(t){if(t&&t.name==="AbortError")return}downloadSimtongCard()}};window.downloadSimtongCard=function(){const e=N;if(!e||!e.objectUrl)return;const t=document.createElement("a");t.href=e.objectUrl,t.download=`simtong_card_${e.stageId}.png`,document.body.appendChild(t),t.click(),document.body.removeChild(t)};async function Ut(){if(ne())try{let e=!1;const t=await O.Preferences.get(b.DONE);if(t&&o.completed.length===0){const s=JSON.parse(t);if(Array.isArray(s)){const r=[...new Set(s.filter(l=>typeof l=="string"&&Re.has(l)))];r.length>0&&(o.completed=r,Y(b.DONE,r),e=!0)}}const n=await O.Preferences.get(b.STATS);if(n&&Object.keys(o.stats).length===0){const s=JSON.parse(n);s&&typeof s=="object"&&!Array.isArray(s)&&(Y(b.STATS,s),o.stats=Ye(),e=!0)}const i=await O.Preferences.get(b.SOUND);if(i!==null){const s=JSON.parse(i);typeof s=="boolean"&&s!==o.soundOn&&(o.soundOn=s,Y(b.SOUND,s),e=!0)}e&&C()}catch{}}async function Zt(){if(C(),Mt({onBackButton:()=>document.querySelector("#modalRoot .modal-card")?(D||window.closeModal(),!0):o.screen!=="home"?(window.goHome(),!0):!1,onAppResume:()=>{w.mode==="store_iap"&&et()}}),await Ut(),w.mode==="store_iap"){const e=await ue.getEntitlement();o.isPro=e,o.entitlementChecking=!1,C()}}function C(){He(),Bt()}Zt();export{We as E,Fe as I,we as N,Je as W,kt as b};
