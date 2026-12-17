(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function i(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(n){if(n.ep)return;n.ep=!0;const a=i(n);fetch(n.href,a)}})();function H(e,t={}){const{stageEl:i=null,getScale:o=()=>1,lockX:n=!1,lockY:a=!1,onStart:s=null,onMove:r=null,onEnd:l=null}=t;e.style.touchAction="none",e.style.cursor="grab";let c=!1,u=0,p=0,d=0,h=0,m=!1;const b=()=>({left:parseFloat(e.style.left||e.offsetLeft||0),top:parseFloat(e.style.top||e.offsetTop||0)});e.addEventListener("pointerdown",g=>{var k;if(g.button!==void 0&&g.button!==0)return;g.preventDefault(),g.stopPropagation(),c=!0,m=!1,u=g.clientX,p=g.clientY;const v=b();d=v.left,h=v.top,e.style.cursor="grabbing",(k=e.setPointerCapture)==null||k.call(e,g.pointerId),s==null||s(e,g)}),e.addEventListener("pointermove",g=>{if(!c)return;const v=o()||1,k=(g.clientX-u)/v,w=(g.clientY-p)/v;Math.hypot(k,w)>4&&(m=!0);let L=n?d:d+k,T=a?h:h+w;if(i){const E=Math.max(0,i.offsetWidth-e.offsetWidth),S=Math.max(0,i.offsetHeight-e.offsetHeight);L=Math.max(-30,Math.min(E+30,L)),T=Math.max(-30,Math.min(S+30,T))}e.style.left=`${L}px`,e.style.top=`${T}px`,r==null||r(e,{left:L,top:T,dx:k,dy:w,moved:m,event:g})});const f=g=>{var v;c&&(c=!1,e.style.cursor="grab",(v=e.releasePointerCapture)==null||v.call(e,g.pointerId),l==null||l(e,{moved:m,event:g,baseLeft:d,baseTop:h}))};e.addEventListener("pointerup",f),e.addEventListener("pointercancel",f)}function _(e,t,i=0){if(!e||!t)return!1;const o=e.getBoundingClientRect(),n=t.getBoundingClientRect();return!(o.right+i<n.left||o.left-i>n.right||o.bottom+i<n.top||o.top-i>n.bottom)}const Pn=`
<svg viewBox="0 0 90 90" width="76" height="76">
  <ellipse cx="45" cy="82" rx="22" ry="5" fill="rgba(0,0,0,0.16)"/>
  <path d="M62 66c12 0 18-10 14-20" fill="none" stroke="#ea580c" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="45" cy="60" rx="22" ry="20" fill="#fb923c" stroke="#1e293b" stroke-width="3.5"/>
  <polygon points="24,36 22,14 38,26" fill="#fb923c" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <polygon points="66,36 68,14 52,26" fill="#fb923c" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <circle cx="45" cy="38" r="19" fill="#fdba74" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="38" cy="36" r="3.4" fill="#1e293b"/>
  <circle cx="52" cy="36" r="3.4" fill="#1e293b"/>
  <circle cx="39" cy="35" r="1.1" fill="#ffffff"/>
  <circle cx="53" cy="35" r="1.1" fill="#ffffff"/>
  <polygon points="45,42 42,39 48,39" fill="#f43f5e"/>
  <path d="M40 45q5 4 10 0" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
  <line x1="20" y1="38" x2="31" y2="40" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
  <line x1="20" y1="43" x2="31" y2="43" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
  <line x1="70" y1="38" x2="59" y2="40" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
  <line x1="70" y1="43" x2="59" y2="43" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
</svg>`;function mt(e){const t={riya:{hair:"#1e293b",skin:"#f1c27d",shirt:"#ec4899",brow:"M32 34h10 M48 34h10",mouth:"M38 50q7 4 14 0"},aarav:{hair:"#0f172a",skin:"#ffdbac",shirt:"#3b82f6",brow:"M31 32l10 3 M59 32l-10 3",mouth:"M39 51q6-3 12 0"},kabir:{hair:"#292524",skin:"#c68642",shirt:"#10b981",brow:"M32 34h10 M48 34h10",mouth:"M39 50h12"}}[e];return`
  <svg viewBox="0 0 90 100" width="76" height="84">
    <path d="M18 96c0-18 12-28 27-28s27 10 27 28z" fill="${t.shirt}" stroke="#1e293b" stroke-width="3.5"/>
    <circle cx="45" cy="40" r="22" fill="${t.skin}" stroke="#1e293b" stroke-width="3.5"/>
    <path d="M23 36c2-15 14-22 22-22s20 7 22 22c-6-6-13-8-22-8s-16 2-22 8z" fill="${t.hair}" stroke="#1e293b" stroke-width="3"/>
    <path d="${t.brow}" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="37" cy="41" r="3.2" fill="#1e293b"/>
    <circle cx="53" cy="41" r="3.2" fill="#1e293b"/>
    <path d="${t.mouth}" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
  </svg>`}const dt=`
<svg viewBox="0 0 80 50" width="70" height="44">
  <path d="M14 34c0-16 12-26 26-26s24 10 24 26z" fill="#ef4444" stroke="#1e293b" stroke-width="3.5"/>
  <path d="M10 34h62c4 0 5 6-2 7H14c-6 0-7-7-4-7z" fill="#dc2626" stroke="#1e293b" stroke-width="3"/>
  <circle cx="40" cy="8" r="4" fill="#fef08a" stroke="#1e293b" stroke-width="2.5"/>
</svg>`,Rt=`
<svg viewBox="0 0 80 60" width="68" height="52">
  <path d="M26 20v-6c0-5 6-8 14-8s14 3 14 8v6" fill="none" stroke="#1e293b" stroke-width="4"/>
  <rect x="12" y="20" width="56" height="32" rx="12" fill="#8b5cf6" stroke="#1e293b" stroke-width="3.5"/>
  <line x1="22" y1="34" x2="58" y2="34" stroke="#ddd6fe" stroke-width="3" stroke-linecap="round"/>
</svg>`,Ve=`
<svg viewBox="0 0 70 70" width="58" height="58">
  <rect x="14" y="10" width="44" height="52" rx="6" fill="#0ea5e9" stroke="#1e293b" stroke-width="3.5"/>
  <rect x="14" y="10" width="11" height="52" rx="3" fill="#0284c7" stroke="#1e293b" stroke-width="3"/>
  <rect x="31" y="20" width="20" height="10" rx="2" fill="#fef08a" stroke="#1e293b" stroke-width="2"/>
</svg>`,Dt=`
<svg viewBox="0 0 60 60" width="52" height="52">
  <circle cx="30" cy="30" r="24" fill="#f59e0b" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="30" cy="30" r="17" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/>
  <text x="30" y="36" text-anchor="middle" font-size="20" font-weight="900" fill="#78350f">$</text>
</svg>`,qn=`
<svg viewBox="0 0 70 60" width="58" height="50">
  <path d="M14 42c16 10 38 2 44-24 2-6-5-8-8-2-6 18-20 24-32 18-6-2-9 4-4 8z" fill="#fde047" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <rect x="49" y="10" width="6" height="8" rx="2" fill="#78350f" stroke="#1e293b" stroke-width="2"/>
</svg>`,ct=`
<svg viewBox="0 0 80 46" width="68" height="40">
  <rect x="8" y="8" width="64" height="12" rx="6" fill="#ec4899" stroke="#1e293b" stroke-width="3"/>
  ${[14,22,30,38,46,54,62].map(e=>`<rect x="${e}" y="19" width="4" height="18" rx="2" fill="#f472b6" stroke="#1e293b" stroke-width="2"/>`).join("")}
</svg>`,Pt=`
<svg viewBox="0 0 90 70" width="84" height="64">
  <path d="M18 44v-8c0-15 12-26 27-26s27 11 27 26v8" fill="none" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>
  <path d="M18 44v-8c0-15 12-26 27-26s27 11 27 26v8" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
  <rect x="8" y="34" width="16" height="26" rx="7" fill="#0284c7" stroke="#1e293b" stroke-width="3"/>
  <rect x="66" y="34" width="16" height="26" rx="7" fill="#0284c7" stroke="#1e293b" stroke-width="3"/>
</svg>`,Hn=`
<svg viewBox="0 0 120 90" width="108" height="80">
  <circle cx="60" cy="46" r="30" fill="#ffdbac" stroke="#1e293b" stroke-width="3.5"/>
  <path d="M31 40c4-16 16-24 29-24s25 8 29 24c-8-6-18-8-29-8s-21 2-29 8z" fill="#334155" stroke="#1e293b" stroke-width="3"/>
  <path d="M40 46q6 5 12 0 M68 46q6 5 12 0" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="60" cy="60" rx="6" ry="5" fill="#fb7185" stroke="#1e293b" stroke-width="2.5"/>
</svg>`,gt=`
<svg viewBox="0 0 90 105" width="84" height="98">
  <path d="M18 86V46c0-18 12-32 27-32s27 14 27 32v40l-9-8-9 8-9-8-9 8-9-8-9 8z" fill="#f8fafc" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <ellipse cx="36" cy="46" rx="4.5" ry="6" fill="#1e293b"/>
  <ellipse cx="54" cy="46" rx="4.5" ry="6" fill="#1e293b"/>
  <ellipse cx="45" cy="59" rx="5" ry="6" fill="#1e293b"/>
</svg>`,Gn=`
<svg viewBox="0 0 90 65" width="76" height="55">
  <ellipse cx="44" cy="42" rx="26" ry="18" fill="#16a34a" stroke="#1e293b" stroke-width="3.5"/>
  <path d="M24 42c6-12 34-12 40 0" fill="none" stroke="#14532d" stroke-width="2.5"/>
  <circle cx="72" cy="36" r="10" fill="#86efac" stroke="#1e293b" stroke-width="3"/>
  <circle cx="75" cy="34" r="2.2" fill="#1e293b"/>
  <rect x="24" y="52" width="10" height="8" rx="3" fill="#86efac" stroke="#1e293b" stroke-width="2.5"/>
  <rect x="52" y="52" width="10" height="8" rx="3" fill="#86efac" stroke="#1e293b" stroke-width="2.5"/>
</svg>`,Nn=`
<svg viewBox="0 0 90 75" width="76" height="64">
  <ellipse cx="42" cy="50" rx="22" ry="14" fill="#e2e8f0" stroke="#1e293b" stroke-width="3.5"/>
  <ellipse cx="52" cy="18" rx="6" ry="15" transform="rotate(-12 52 18)" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>
  <ellipse cx="62" cy="18" rx="6" ry="15" transform="rotate(8 62 18)" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>
  <circle cx="62" cy="38" r="13" fill="#f8fafc" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="67" cy="36" r="2.6" fill="#1e293b"/>
  <circle cx="74" cy="40" r="2.5" fill="#fb7185"/>
  <circle cx="19" cy="48" r="6" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
</svg>`,jn=`
<svg viewBox="0 0 220 240" width="210" height="230">
  <rect x="10" y="10" width="200" height="220" rx="28" fill="#475569" stroke="#1e293b" stroke-width="5"/>
  <rect x="26" y="26" width="168" height="188" rx="20" fill="#64748b" stroke="#1e293b" stroke-width="4"/>
  <circle cx="110" cy="120" r="56" fill="#94a3b8" stroke="#1e293b" stroke-width="4"/>
  <circle cx="110" cy="120" r="42" fill="#fbbf24" stroke="#1e293b" stroke-width="4"/>
  <line x1="110" y1="78" x2="110" y2="162" stroke="#1e293b" stroke-width="5"/>
  <line x1="68" y1="120" x2="152" y2="120" stroke="#1e293b" stroke-width="5"/>
  <circle cx="110" cy="120" r="18" fill="#1e293b"/>
</svg>`,On=`
<svg viewBox="0 0 70 70" width="56" height="56">
  <line x1="42" y1="42" x2="60" y2="60" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>
  <circle cx="28" cy="28" r="18" fill="rgba(186,230,253,0.45)" stroke="#1e293b" stroke-width="4"/>
  <path d="M18 20a11 11 0 0 1 12-6" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
</svg>`;function nt(e,t){return`
  <svg viewBox="0 0 64 80" width="54" height="68">
    <rect x="24" y="6" width="16" height="10" rx="3" fill="#b45309" stroke="#1e293b" stroke-width="2.5"/>
    <path d="M22 16h20v12l12 22c4 8-2 20-12 20H22c-10 0-16-12-12-20l12-22z" fill="#e2e8f0" stroke="#1e293b" stroke-width="3"/>
    <path d="M14 48h36l4 6c2 6-3 13-11 13H21c-8 0-13-7-11-13z" fill="${e}"/>
    <text x="32" y="59" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">${t}</text>
  </svg>`}const ai=`
<svg viewBox="0 0 90 90" width="76" height="76" class="anim-spin-slow">
  <g stroke="#f59e0b" stroke-width="5" stroke-linecap="round">
    <line x1="45" y1="6" x2="45" y2="16"/><line x1="45" y1="74" x2="45" y2="84"/>
    <line x1="6" y1="45" x2="16" y2="45"/><line x1="74" y1="45" x2="84" y2="45"/>
    <line x1="17" y1="17" x2="24" y2="24"/><line x1="66" y1="66" x2="73" y2="73"/>
    <line x1="73" y1="17" x2="66" y2="24"/><line x1="24" y1="66" x2="17" y2="73"/>
  </g>
  <circle cx="45" cy="45" r="21" fill="#fde047" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="38" cy="42" r="2.5" fill="#1e293b"/><circle cx="52" cy="42" r="2.5" fill="#1e293b"/>
  <path d="M39 50q6 5 12 0" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;function Je(e=!1){return`
  <svg viewBox="0 0 120 75" width="112" height="70">
    <path d="M26 58h68c12 0 20-8 20-18s-8-18-19-18c-3-11-13-18-26-18-13 0-24 8-27 20-12 1-21 9-21 20 0 8 5 14 15 14z" fill="${e?"#475569":"#ffffff"}" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M26 52h68c7 0 12-3 15-8H14c2 5 6 8 12 8z" fill="${e?"#334155":"#e2e8f0"}"/>
    ${e?'<polygon points="56,56 48,71 58,71 52,82 70,63 59,63" fill="#fde047" stroke="#1e293b" stroke-width="2"/>':""}
  </svg>`}function li(e=!1){return e?`
  <svg viewBox="0 0 100 115" width="92" height="106" class="anim-pop-bob">
    <ellipse cx="50" cy="105" rx="24" ry="6" fill="rgba(0,0,0,0.14)"/>
    <line x1="50" y1="103" x2="50" y2="48" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
    <path d="M50 82q16-10 22-4q-6 12-22 4z" fill="#4ade80" stroke="#1e293b" stroke-width="2.5"/>
    <path d="M50 74q-16-10-22-4q6 12 22 4z" fill="#4ade80" stroke="#1e293b" stroke-width="2.5"/>
    ${[0,45,90,135,180,225,270,315].map(t=>`<ellipse cx="50" cy="18" rx="9" ry="15" transform="rotate(${t} 50 38)" fill="#fde047" stroke="#1e293b" stroke-width="2.5"/>`).join("")}
    <circle cx="50" cy="38" r="16" fill="#92400e" stroke="#1e293b" stroke-width="3"/>
    <circle cx="44" cy="36" r="2.5" fill="#fef08a"/><circle cx="56" cy="36" r="2.5" fill="#fef08a"/>
    <path d="M44 43q6 5 12 0" fill="none" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`:`
    <svg viewBox="0 0 90 110" width="84" height="102">
      <ellipse cx="45" cy="100" rx="22" ry="6" fill="rgba(0,0,0,0.14)"/>
      <path d="M45 98V56q0-14 16-18" fill="none" stroke="#65a30d" stroke-width="6" stroke-linecap="round"/>
      <path d="M45 78q-14-6-16-14q12 0 16 14z" fill="#84cc16" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="62" cy="40" r="14" fill="#fb7185" stroke="#1e293b" stroke-width="3"/>
      <path d="M56 38l4 4 M64 38l-4 4" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`}function qe(e=!1){const t=e?48:74;return`
  <svg viewBox="0 0 80 75" width="${t}" height="${Math.round(t*.92)}">
    <ellipse cx="38" cy="50" rx="22" ry="15" fill="${e?"#fde047":"#f8fafc"}" stroke="#1e293b" stroke-width="3.5"/>
    <circle cx="52" cy="26" r="14" fill="${e?"#fde047":"#16a34a"}" stroke="#1e293b" stroke-width="3.5"/>
    <polygon points="64,24 76,28 64,32" fill="#f97316" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="56" cy="23" r="2.8" fill="#1e293b"/><circle cx="57" cy="22" r="1" fill="#ffffff"/>
    <path d="M26 48q10-6 18 2" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
  </svg>`}const qt=`
<svg viewBox="0 0 130 90" width="122" height="84">
  <circle cx="38" cy="54" r="24" fill="#22c55e" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="92" cy="54" r="24" fill="#22c55e" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="65" cy="38" r="28" fill="#4ade80" stroke="#1e293b" stroke-width="3.5"/>
  <rect x="20" y="54" width="90" height="22" rx="10" fill="#16a34a" stroke="#1e293b" stroke-width="3"/>
</svg>`,Fn=`
<svg viewBox="0 0 120 70" width="112" height="65">
  <path d="M16 42l10-18c3-6 9-10 16-10h34c8 0 14 4 18 10l12 18z" fill="#ef4444" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <rect x="10" y="34" width="100" height="20" rx="9" fill="#dc2626" stroke="#1e293b" stroke-width="3.5"/>
  <polygon points="34,20 56,20 56,34 26,34" fill="#bae6fd" stroke="#1e293b" stroke-width="2.5"/>
  <polygon points="62,20 82,20 90,34 62,34" fill="#bae6fd" stroke="#1e293b" stroke-width="2.5"/>
  <circle cx="34" cy="55" r="11" fill="#1e293b"/><circle cx="34" cy="55" r="5" fill="#cbd5e1"/>
  <circle cx="86" cy="55" r="11" fill="#1e293b"/><circle cx="86" cy="55" r="5" fill="#cbd5e1"/>
</svg>`,_n=`
<svg viewBox="0 0 70 95" width="64" height="86">
  <path class="anim-flicker" d="M35 6c8 10 11 18 6 24-3 4-9 4-12 0-5-6-2-14 6-24z" fill="#f97316" stroke="#1e293b" stroke-width="2.5"/>
  <path class="anim-flicker" d="M35 14c4 6 5 11 2 14-2 2-4 2-6 0-3-3-1-8 4-14z" fill="#fde047"/>
  <line x1="35" y1="30" x2="35" y2="36" stroke="#1e293b" stroke-width="3"/>
  <rect x="20" y="36" width="30" height="48" rx="7" fill="#fef3c7" stroke="#1e293b" stroke-width="3.5"/>
  <path d="M20 42c6 6 12-4 18 4c4 4 8 0 12-4" fill="none" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>
</svg>`,We=`
<svg viewBox="0 0 80 70" width="72" height="64">
  <polygon points="20,12 60,12 74,30 40,62 6,30" fill="#38bdf8" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <polygon points="20,12 40,30 60,12" fill="#bae6fd" stroke="#1e293b" stroke-width="2"/>
  <polygon points="6,30 40,30 40,62" fill="#0284c7" opacity="0.45"/>
</svg>`,Un=`
<svg viewBox="0 0 84 84" width="74" height="74">
  <rect x="38" y="32" width="12" height="44" rx="5" fill="#b45309" stroke="#1e293b" stroke-width="3.5" transform="rotate(-32 44 54)"/>
  <rect x="18" y="14" width="44" height="22" rx="7" fill="#94a3b8" stroke="#1e293b" stroke-width="3.5" transform="rotate(-32 40 25)"/>
</svg>`;function ri(e=!1){return`
  <svg viewBox="0 0 100 105" width="94" height="98" class="${e?"":"anim-pop-bob"}">
    <ellipse cx="50" cy="60" rx="30" ry="34" fill="#92400e" stroke="#1e293b" stroke-width="4"/>
    <ellipse cx="50" cy="68" rx="19" ry="22" fill="#fef3c7" stroke="#1e293b" stroke-width="2.5"/>
    <polygon points="26,32 22,16 40,26" fill="#78350f" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="74,32 78,16 60,26" fill="#78350f" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="38" cy="42" r="12" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
    <circle cx="62" cy="42" r="12" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
    ${e?'<path d="M32 42q6 5 12 0 M56 42q6 5 12 0" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>':'<circle cx="38" cy="42" r="5" fill="#1e293b"/><circle cx="62" cy="42" r="5" fill="#1e293b"/><circle cx="39" cy="40" r="1.8" fill="#ffffff"/><circle cx="63" cy="40" r="1.8" fill="#ffffff"/>'}
    <polygon points="50,48 45,56 55,56" fill="#f59e0b" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
  </svg>`}const Hi=`
<svg viewBox="0 0 110 90" width="98" height="80">
  <ellipse cx="52" cy="52" rx="32" ry="24" fill="#94a3b8" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="76" cy="38" r="18" fill="#cbd5e1" stroke="#1e293b" stroke-width="3.5"/>
  <ellipse cx="62" cy="38" rx="11" ry="15" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
  <path d="M92 40c8 2 10 16 4 22c-3 3-8 1-7-4" fill="none" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
  <path d="M92 40c8 2 10 16 4 22c-3 3-8 1-7-4" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
  <circle cx="81" cy="34" r="3" fill="#1e293b"/>
  <rect x="30" y="68" width="12" height="14" rx="4" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
  <rect x="58" y="68" width="12" height="14" rx="4" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
</svg>`,Gi=`
<svg viewBox="0 0 70 55" width="58" height="46">
  <circle cx="24" cy="20" r="9" fill="#cbd5e1" stroke="#1e293b" stroke-width="3"/>
  <circle cx="36" cy="20" r="9" fill="#cbd5e1" stroke="#1e293b" stroke-width="3"/>
  <ellipse cx="38" cy="34" rx="18" ry="12" fill="#e2e8f0" stroke="#1e293b" stroke-width="3"/>
  <circle cx="48" cy="32" r="2.2" fill="#1e293b"/>
  <circle cx="56" cy="35" r="2.6" fill="#fb7185"/>
  <path d="M20 38c-10 4-14-4-10-10" fill="none" stroke="#fb7185" stroke-width="3" stroke-linecap="round"/>
</svg>`;function Vn(e,t="#38bdf8"){return`
  <svg viewBox="0 0 90 95" width="76" height="80">
    <line x1="45" y1="8" x2="45" y2="20" stroke="#1e293b" stroke-width="3.5"/>
    <circle cx="45" cy="7" r="5" fill="#fde047" stroke="#1e293b" stroke-width="2.5"/>
    <rect x="20" y="20" width="50" height="34" rx="10" fill="#cbd5e1" stroke="#1e293b" stroke-width="3.5"/>
    <rect x="28" y="28" width="34" height="14" rx="6" fill="#0f172a"/>
    <circle cx="37" cy="35" r="3.2" fill="${t}"/><circle cx="53" cy="35" r="3.2" fill="${t}"/>
    <rect x="24" y="56" width="42" height="32" rx="8" fill="#94a3b8" stroke="#1e293b" stroke-width="3.5"/>
    <text x="45" y="76" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">${e}</text>
  </svg>`}const Wn=`
<svg viewBox="0 0 80 60" width="72" height="54" class="anim-pop-bob">
  <polygon points="18,30 4,18 8,30 4,42" fill="#fb923c" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="42" cy="30" rx="24" ry="15" fill="#f97316" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="54" cy="26" r="3.5" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
  <circle cx="55" cy="26" r="1.5" fill="#1e293b"/>
  <path d="M56 35q4 3 8 0" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
</svg>`;function Yn(e=!1){return`
  <svg viewBox="0 0 56 56" width="44" height="44">
    <circle cx="28" cy="28" r="22" fill="#0f172a" stroke="#1e293b" stroke-width="3"/>
    <circle cx="28" cy="28" r="16" fill="${e?"#22c55e":"#ef4444"}" stroke="#1e293b" stroke-width="2.5"/>
    <path d="M19 22a11 11 0 0 1 13-6" fill="none" stroke="${e?"#bbf7d0":"#fecaca"}" stroke-width="3.2" stroke-linecap="round"/>
  </svg>`}const Kn=`
<svg viewBox="0 0 120 100" width="110" height="92">
  <polygon points="22,82 14,50 32,20 74,14 104,42 98,82" fill="#94a3b8" stroke="#1e293b" stroke-width="4.5" stroke-linejoin="round"/>
  <polygon points="22,82 48,74 74,82 98,82 104,42 82,58" fill="#64748b" opacity="0.55"/>
  <path d="M46 24l8 18-10 14 10 16" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M76 34l-10 14" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
</svg>`,Ni=`
<svg viewBox="0 0 80 80" width="72" height="72" class="anim-pop-bob">
  <polygon points="26,10 54,10 68,28 54,68 26,68 12,28" fill="#10b981" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
  <polygon points="28,22 52,22 58,34 40,56 22,34" fill="#6ee7b7" stroke="#1e293b" stroke-width="2.5"/>
</svg>`,Qn=`
<svg viewBox="0 0 70 60" width="54" height="46">
  <ellipse cx="18" cy="34" rx="9" ry="7" fill="#dc2626" stroke="#1e293b" stroke-width="2.8"/>
  <circle cx="34" cy="30" r="7" fill="#b91c1c" stroke="#1e293b" stroke-width="2.8"/>
  <circle cx="48" cy="27" r="7" fill="#dc2626" stroke="#1e293b" stroke-width="2.8"/>
  <circle cx="51" cy="25" r="1.8" fill="#ffffff"/>
  <path d="M52 21l7-8M47 21l4-9M28 36l-6 11M35 37v11M42 36l6 11" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
</svg>`,Jn=`
<svg viewBox="0 0 80 70" width="66" height="58">
  <ellipse cx="40" cy="40" rx="22" ry="18" fill="#fbbf24" stroke="#1e293b" stroke-width="3.5"/>
  <ellipse cx="18" cy="34" rx="7" ry="13" fill="#b45309" stroke="#1e293b" stroke-width="3" transform="rotate(12 18 34)"/>
  <ellipse cx="62" cy="34" rx="7" ry="13" fill="#b45309" stroke="#1e293b" stroke-width="3" transform="rotate(-12 62 34)"/>
  <circle cx="33" cy="35" r="3" fill="#1e293b"/><circle cx="47" cy="35" r="3" fill="#1e293b"/>
  <ellipse cx="40" cy="44" rx="5" ry="3.5" fill="#1e293b"/>
  <path d="M35 49q5 5 10 0" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
</svg>`,ji=`
<svg viewBox="0 0 28 20" width="26" height="19" style="display:block; flex-shrink:0;" aria-hidden="true">
  <rect x="0.5" y="0.5" width="27" height="19" rx="5.5" fill="#FF0000"/>
  <polygon points="11,5.5 11,14.5 19,10" fill="#FFFFFF"/>
</svg>`;function Xe(e,t="default",i=44){const o={L:{outer:"#0ea5e9",inner:"#7dd3fc",rim:"#0369a1",ink:"#0f172a"},R:{outer:"#8b5cf6",inner:"#c4b5fd",rim:"#5b21b6",ink:"#0f172a"},pick:{outer:"#f43f5e",inner:"#fda4af",rim:"#be123c",ink:"#ffffff"},default:{outer:"#f59e0b",inner:"#fde047",rim:"#b45309",ink:"#78350f"}}[t]||{outer:"#f59e0b",inner:"#fde047",rim:"#b45309",ink:"#78350f"};return`
  <svg viewBox="0 0 56 56" width="${i}" height="${i}" style="display:block; pointer-events:none;">
    <circle cx="28" cy="28" r="24" fill="${o.outer}" stroke="#1e293b" stroke-width="3.5"/>
    <circle cx="28" cy="28" r="18.5" fill="${o.inner}" stroke="${o.rim}" stroke-width="2.2" stroke-dasharray="4 2"/>
    <path d="M16 20a14 14 0 0 1 18-6" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="2.6" stroke-linecap="round"/>
    <text x="28" y="33.5" text-anchor="middle" font-size="14" font-weight="900" font-family="Nunito, Segoe UI, sans-serif" fill="${o.ink}">${e}</text>
  </svg>`}function Ne(e=24){return`
  <svg viewBox="0 0 36 30" width="${e}" height="${Math.round(e*.83)}" style="display:inline-block; vertical-align:middle; flex-shrink:0;" aria-hidden="true">
    <path d="M4 23L2 9l9 6 7-11 7 11 9-6-2 14z" fill="#fbbf24" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/>
    <rect x="4" y="22" width="28" height="5" rx="2.2" fill="#f59e0b" stroke="#1e293b" stroke-width="2.4"/>
    <circle cx="18" cy="5" r="2.2" fill="#ef4444" stroke="#1e293b" stroke-width="1.4"/>
    <circle cx="9" cy="17" r="1.8" fill="#38bdf8"/>
    <circle cx="18" cy="16" r="2.1" fill="#ef4444"/>
    <circle cx="27" cy="17" r="1.8" fill="#10b981"/>
  </svg>`}const Oi=`
<svg viewBox="0 0 80 80" width="66" height="66" style="pointer-events:none;">
  <rect x="10" y="10" width="60" height="60" rx="10" fill="#d97706" stroke="#1e293b" stroke-width="3.5"/>
  <rect x="18" y="18" width="44" height="44" rx="5" fill="#f59e0b" stroke="#1e293b" stroke-width="2.5"/>
  <line x1="18" y1="18" x2="62" y2="62" stroke="#92400e" stroke-width="4"/>
  <line x1="62" y1="18" x2="18" y2="62" stroke="#92400e" stroke-width="4"/>
</svg>`,Xn=`
<svg viewBox="0 0 80 76" width="68" height="64" style="pointer-events:none;">
  <line x1="30" y1="16" x2="20" y2="6" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
  <line x1="50" y1="16" x2="60" y2="6" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
  <rect x="10" y="16" width="60" height="46" rx="10" fill="#475569" stroke="#1e293b" stroke-width="3.5"/>
  <rect x="17" y="23" width="36" height="32" rx="6" fill="#bae6fd" stroke="#1e293b" stroke-width="2.5"/>
  <circle cx="61" cy="31" r="3.5" fill="#fbbf24" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="61" cy="43" r="3.5" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8"/>
</svg>`,Fi=`
<svg viewBox="0 0 80 72" width="66" height="60" style="pointer-events:none;">
  <path d="M29 20v-6c0-4 5-7 11-7s11 3 11 7v6" fill="none" stroke="#1e293b" stroke-width="4"/>
  <rect x="12" y="20" width="56" height="42" rx="10" fill="#0ea5e9" stroke="#1e293b" stroke-width="3.5"/>
  <line x1="25" y1="20" x2="25" y2="62" stroke="#1e293b" stroke-width="3"/>
  <line x1="55" y1="20" x2="55" y2="62" stroke="#1e293b" stroke-width="3"/>
  <rect x="22" y="34" width="6" height="10" rx="2" fill="#fde047" stroke="#1e293b" stroke-width="2"/>
  <rect x="52" y="34" width="6" height="10" rx="2" fill="#fde047" stroke="#1e293b" stroke-width="2"/>
</svg>`,_i=`
<svg viewBox="0 0 70 46" width="52" height="36" style="pointer-events:none;">
  <circle cx="20" cy="23" r="13" fill="#fbbf24" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="20" cy="23" r="5" fill="#fef9c3" stroke="#1e293b" stroke-width="2.2"/>
  <path d="M32 23h28v8h-6v-4h-6v4h-6v-8z" fill="#fbbf24" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
</svg>`;function Zn(e=!1){return e?'<svg viewBox="0 0 32 32" width="26" height="26" style="pointer-events:none;"><polygon points="18,2 7,18 16,18 13,30 25,14 16,14" fill="#fde047" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 32 32" width="24" height="24" style="pointer-events:none;"><circle cx="16" cy="16" r="10" fill="none" stroke="#64748b" stroke-width="3"/><circle cx="16" cy="16" r="3" fill="#64748b"/></svg>'}function eo(e){return e===0?'<svg viewBox="0 0 40 40" width="34" height="34" style="pointer-events:none;"><polygon points="20,4 36,20 20,36 4,20" fill="#e0f2fe" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/></svg>':e===1?'<svg viewBox="0 0 40 40" width="34" height="34" style="pointer-events:none;"><polygon points="20,4 25,14 36,15 28,23 30,35 20,29 10,35 12,23 4,15 15,14" fill="#fef9c3" stroke="#1e293b" stroke-width="2.8" stroke-linejoin="round"/></svg>':e===2?'<svg viewBox="0 0 40 40" width="34" height="34" style="pointer-events:none;"><polygon points="20,6 35,33 5,33" fill="#ffe4e6" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 40 40" width="34" height="34" style="pointer-events:none;"><circle cx="20" cy="20" r="13" fill="#dcfce7" stroke="#1e293b" stroke-width="3"/></svg>'}const to=`
<svg viewBox="0 0 64 64" width="44" height="44" style="pointer-events:none; flex-shrink:0;">
  <rect x="20" y="6" width="24" height="10" rx="4" fill="#b45309" stroke="#1e293b" stroke-width="2.8"/>
  <rect x="14" y="15" width="36" height="43" rx="12" fill="#e0f2fe" stroke="#1e293b" stroke-width="3"/>
  <path d="M21 22v28" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
  <circle cx="26" cy="49" r="2.2" fill="#d97706"/>
  <circle cx="34" cy="51" r="1.8" fill="#92400e"/>
  <circle cx="39" cy="48" r="2" fill="#d97706"/>
</svg>`;function di(e=!1){return e?'<svg viewBox="0 0 64 42" width="54" height="36" style="pointer-events:none;"><rect x="6" y="7" width="46" height="28" rx="7" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/><rect x="52" y="14" width="6" height="14" rx="2.5" fill="#94a3b8"/><rect x="11" y="12" width="11" height="18" rx="3" fill="#4ade80"/><rect x="24" y="12" width="11" height="18" rx="3" fill="#4ade80"/><rect x="37" y="12" width="10" height="18" rx="3" fill="#4ade80"/></svg>':'<svg viewBox="0 0 64 42" width="54" height="36" style="pointer-events:none;"><rect x="6" y="7" width="46" height="28" rx="7" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/><rect x="52" y="14" width="6" height="14" rx="2.5" fill="#94a3b8"/><rect x="11" y="12" width="7" height="18" rx="2.5" fill="#f43f5e"/><polygon points="33,10 26,22 31,22 29,32 37,19 32,19" fill="#fde047"/></svg>'}const io=`
<svg viewBox="0 0 56 44" width="42" height="34" style="pointer-events:none;">
  <rect x="6" y="10" width="28" height="24" rx="7" fill="#0284c7" stroke="#1e293b" stroke-width="3"/>
  <rect x="34" y="14" width="14" height="5" rx="2.2" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.2"/>
  <rect x="34" y="25" width="14" height="5" rx="2.2" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.2"/>
  <path d="M12 18h14" stroke="#bae6fd" stroke-width="2.8" stroke-linecap="round"/>
</svg>`,no=`
<svg viewBox="0 0 84 56" width="72" height="48" style="pointer-events:none;">
  <rect x="6" y="10" width="72" height="36" rx="14" fill="#facc15" stroke="#1e293b" stroke-width="3.5"/>
  <rect x="10" y="34" width="64" height="10" rx="5" fill="#ea580c" opacity="0.85"/>
  <circle cx="24" cy="21" r="4" fill="#ca8a04" opacity="0.55"/>
  <circle cx="44" cy="25" r="5" fill="#ca8a04" opacity="0.5"/>
  <circle cx="62" cy="19" r="3.5" fill="#ca8a04" opacity="0.55"/>
  <circle cx="16" cy="8" r="5" fill="#ffffff" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="68" cy="7" r="4" fill="#ffffff" stroke="#38bdf8" stroke-width="2"/>
</svg>`,oo=`
<svg viewBox="0 0 76 62" width="66" height="54" style="pointer-events:none;">
  <polygon points="16,48 10,30 24,14 52,12 66,30 60,48" fill="#94a3b8" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <polygon points="24,14 40,26 52,12" fill="#cbd5e1" opacity="0.8"/>
  <path d="M26 36l12-6 10 8" fill="none" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;function ke(e="wise",t=76){const i=e==="happy"?"M34 52q11 8 22 0":e==="hmm"?"M38 53h14":"M36 52q9 5 18 0";return`
  <svg viewBox="0 0 90 98" width="${t}" height="${Math.round(t*1.09)}" style="pointer-events:none; flex-shrink:0;">
    <circle cx="45" cy="15" r="11" fill="#e2e8f0" stroke="#1e293b" stroke-width="3"/>
    <path d="M16 94c0-20 12-30 29-30s29 10 29 30z" fill="#a855f7" stroke="#1e293b" stroke-width="3.5"/>
    <path d="M24 68l21 20 21-20" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <circle cx="45" cy="42" r="23" fill="#fde68a" stroke="#1e293b" stroke-width="3.5"/>
    <path d="M22 38c2-15 13-22 23-22s21 7 23 22c-7-5-14-7-23-7s-16 2-23 7z" fill="#f1f5f9" stroke="#1e293b" stroke-width="3"/>
    <circle cx="36" cy="42" r="7" fill="rgba(255,255,255,0.45)" stroke="#92400e" stroke-width="2.4"/>
    <circle cx="54" cy="42" r="7" fill="rgba(255,255,255,0.45)" stroke="#92400e" stroke-width="2.4"/>
    <line x1="43" y1="42" x2="47" y2="42" stroke="#92400e" stroke-width="2.4"/>
    <circle cx="36" cy="42" r="2.2" fill="#1e293b"/>
    <circle cx="54" cy="42" r="2.2" fill="#1e293b"/>
    <circle cx="45" cy="47" r="2.2" fill="#fb7185"/>
    <path d="${i}" fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`}const so=`
<svg viewBox="0 0 110 100" width="96" height="88" style="pointer-events:none;">
  <path d="M36 18c0-6 6-8 4-13 M55 16c0-6 6-8 4-13 M74 18c0-6 6-8 4-13" fill="none" stroke="#a855f7" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
  <ellipse cx="55" cy="36" rx="34" ry="9" fill="#0d9488" stroke="#1e293b" stroke-width="3"/>
  <path d="M21 36c-3 28 8 46 34 46s37-18 34-46z" fill="#334155" stroke="#1e293b" stroke-width="3.5"/>
  <ellipse cx="55" cy="36" rx="37" ry="8" fill="none" stroke="#1e293b" stroke-width="3.5"/>
  <ellipse cx="55" cy="36" rx="28" ry="5" fill="#2dd4bf" opacity="0.8"/>
  <path d="M32 78l-6 12 M78 78l6 12" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
  <polygon points="55,48 58,55 66,56 60,61 62,68 55,64 48,68 50,61 44,56 52,55" fill="#fde047" stroke="#1e293b" stroke-width="2"/>
</svg>`;function ao(e,t=44){const i={tulsi:'<circle cx="28" cy="28" r="22" fill="#dcfce7" stroke="#1e293b" stroke-width="3"/><path d="M18 36c2-14 14-20 24-20 0 12-8 22-24 20z" fill="#22c55e" stroke="#1e293b" stroke-width="2.5"/><line x1="18" y1="36" x2="36" y2="20" stroke="#14532d" stroke-width="2"/>',saffron:'<circle cx="28" cy="28" r="22" fill="#fef3c7" stroke="#1e293b" stroke-width="3"/><path d="M28 40v-18 M28 32c-7-6-10-12-8-18 M28 32c7-6 10-12 8-18" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>',ginger:'<circle cx="28" cy="28" r="22" fill="#ffedd5" stroke="#1e293b" stroke-width="3"/><ellipse cx="26" cy="31" rx="11" ry="8" fill="#d97706" stroke="#1e293b" stroke-width="2.5"/><circle cx="37" cy="24" r="6" fill="#f59e0b" stroke="#1e293b" stroke-width="2.5"/>',moon:'<circle cx="28" cy="28" r="22" fill="#e0e7ff" stroke="#1e293b" stroke-width="3"/><path d="M33 14a13 13 0 1 0 10 21 10 10 0 0 1-10-21z" fill="#fde047" stroke="#1e293b" stroke-width="2.4"/>',lotus:'<circle cx="28" cy="28" r="22" fill="#fce7f3" stroke="#1e293b" stroke-width="3"/><ellipse cx="28" cy="27" rx="7" ry="13" fill="#ec4899" stroke="#1e293b" stroke-width="2.2"/><ellipse cx="20" cy="31" rx="6" ry="10" transform="rotate(-24 20 31)" fill="#f472b6" stroke="#1e293b" stroke-width="2"/><ellipse cx="36" cy="31" rx="6" ry="10" transform="rotate(24 36 31)" fill="#f472b6" stroke="#1e293b" stroke-width="2"/>',ember:'<circle cx="28" cy="28" r="22" fill="#fee2e2" stroke="#1e293b" stroke-width="3"/><path d="M28 12c7 8 10 14 7 21a9 9 0 0 1-14 0c-3-7 0-13 7-21z" fill="#f97316" stroke="#1e293b" stroke-width="2.4"/><circle cx="28" cy="31" r="4" fill="#fde047"/>'};return`<svg viewBox="0 0 56 56" width="${t}" height="${t}" style="pointer-events:none; display:block;">${i[e]||i.tulsi}</svg>`}function ot(e="#b45309",t=!1){return`
  <svg viewBox="0 0 90 76" width="78" height="66" style="pointer-events:none;">
    <rect x="12" y="${t?28:22}" width="66" height="42" rx="10" fill="${e}" stroke="#1e293b" stroke-width="3.5"/>
    <path d="M12 ${t?20:28}h66v10H12z" fill="#fbbf24" stroke="#1e293b" stroke-width="3"/>
    <rect x="38" y="34" width="14" height="16" rx="4" fill="#fde047" stroke="#1e293b" stroke-width="2.8"/>
    <circle cx="45" cy="41" r="2.5" fill="#1e293b"/>
    ${t?'<circle cx="45" cy="18" r="9" fill="#fde047" stroke="#1e293b" stroke-width="2.5"/>':""}
  </svg>`}function lo(){return`
  <svg viewBox="0 0 80 80" width="68" height="68" style="pointer-events:none;">
    <circle cx="40" cy="13" r="5" fill="#b45309" stroke="#1e293b" stroke-width="2.8"/>
    <path d="M40 16c-15 0-22 14-24 32l-6 10h60l-6-10c-2-18-9-32-24-32z" fill="#fbbf24" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="40" cy="64" r="7" fill="#d97706" stroke="#1e293b" stroke-width="3"/>
    <path d="M30 28c-3 6-4 14-4 18" fill="none" stroke="#fef9c3" stroke-width="3" stroke-linecap="round"/>
  </svg>`}function ro(e=0,t="#0ea5e9",i=!1){return`
  <svg viewBox="0 0 64 64" width="54" height="54" style="pointer-events:none; transform:rotate(${e}deg); transition:transform 0.2s ease;">
    <rect x="6" y="6" width="52" height="52" rx="12" fill="${i?"#dcfce7":"#fef3c7"}" stroke="#1e293b" stroke-width="3"/>
    <path d="M32 10v44 M10 32h22" stroke="${t}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="32" cy="32" r="8" fill="#fde047" stroke="#1e293b" stroke-width="2.5"/>
    <polygon points="32,8 37,17 27,17" fill="#ef4444" stroke="#1e293b" stroke-width="1.8"/>
  </svg>`}function bt(e,t="top"){const i=typeof t=="number"?t:t==="top"?0:t==="mid"?1:2;return e===1?i===0?`<svg viewBox="0 0 110 105" width="94" height="90" aria-hidden="true">
        <ellipse cx="55" cy="96" rx="40" ry="7" fill="rgba(21,128,61,0.22)"/>
        <path d="M68 18c2-6 8-7 6-12" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="4" stroke-linecap="round"/>
        <rect x="64" y="18" width="11" height="18" rx="3" fill="#b45309" stroke="#1e293b" stroke-width="2.6"/>
        <rect x="26" y="46" width="58" height="44" rx="10" fill="#fef3c7" stroke="#1e293b" stroke-width="3.2"/>
        <polygon points="18,48 55,18 92,48" fill="#ea580c" stroke="#1e293b" stroke-width="3.2" stroke-linejoin="round"/>
        <polygon points="26,44 55,21 84,44" fill="#fb923c" opacity="0.55"/>
        <rect x="46" y="60" width="18" height="30" rx="6" fill="#78350f" stroke="#1e293b" stroke-width="2.6"/>
        <circle cx="60" cy="75" r="2.2" fill="#fde047"/>
        <circle cx="36" cy="65" r="6" fill="#fde047" stroke="#1e293b" stroke-width="2.4"/>
        <circle cx="74" cy="65" r="6" fill="#fde047" stroke="#1e293b" stroke-width="2.4"/>
        <circle cx="55" cy="36" r="5" fill="#fef08a" stroke="#1e293b" stroke-width="2"/>
        <circle cx="24" cy="87" r="7" fill="#22c55e" stroke="#1e293b" stroke-width="2.2"/>
        <circle cx="86" cy="87" r="7" fill="#4ade80" stroke="#1e293b" stroke-width="2.2"/>
        <circle cx="24" cy="84" r="2.5" fill="#fb7185"/>
        <circle cx="86" cy="84" r="2.5" fill="#facc15"/>
      </svg>`:i===1?`<svg viewBox="0 0 110 105" width="90" height="86" aria-hidden="true">
        <ellipse cx="55" cy="94" rx="34" ry="7" fill="rgba(21,128,61,0.2)"/>
        <rect x="47" y="54" width="16" height="38" rx="5" fill="#92400e" stroke="#1e293b" stroke-width="3"/>
        <circle cx="55" cy="40" r="24" fill="#22c55e" stroke="#1e293b" stroke-width="3.2"/>
        <circle cx="38" cy="44" r="15" fill="#4ade80" stroke="#1e293b" stroke-width="2.8"/>
        <circle cx="72" cy="44" r="15" fill="#16a34a" stroke="#1e293b" stroke-width="2.8"/>
        <circle cx="46" cy="32" r="4" fill="#fde047"/>
        <circle cx="64" cy="38" r="3.5" fill="#fde047"/>
        <circle cx="54" cy="47" r="3.5" fill="#fb7185"/>
      </svg>`:`<svg viewBox="0 0 100 100" width="84" height="84" aria-hidden="true">
      <ellipse cx="50" cy="90" rx="28" ry="6" fill="rgba(21,128,61,0.22)"/>
      <rect x="46" y="24" width="8" height="64" rx="3" fill="#78350f" stroke="#1e293b" stroke-width="2.8"/>
      <polygon points="22,30 70,30 78,38 70,46 22,46" fill="#fde047" stroke="#1e293b" stroke-width="2.8" stroke-linejoin="round"/>
      <polygon points="78,52 32,52 24,60 32,68 78,68" fill="#38bdf8" stroke="#1e293b" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="50" cy="20" r="9" fill="#fef08a" stroke="#1e293b" stroke-width="2.6"/>
      <circle cx="50" cy="20" r="4" fill="#f59e0b"/>
    </svg>`:e===2?i===0?`<svg viewBox="0 0 110 105" width="90" height="86" aria-hidden="true">
        <polygon points="64,22 108,10 108,36" fill="#fef08a" opacity="0.55"/>
        <ellipse cx="48" cy="94" rx="32" ry="7" fill="rgba(15,23,42,0.18)"/>
        <polygon points="34,90 62,90 56,34 40,34" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>
        <polygon points="37,68 59,68 58,54 38,54" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
        <rect x="36" y="18" width="24" height="16" rx="4" fill="#fbbf24" stroke="#1e293b" stroke-width="3"/>
        <polygon points="33,18 48,7 63,18" fill="#0284c7" stroke="#1e293b" stroke-width="3"/>
      </svg>`:`<svg viewBox="0 0 100 100" width="84" height="84" aria-hidden="true">
      <circle cx="50" cy="50" r="30" fill="#fbbf24" stroke="#1e293b" stroke-width="3.4" stroke-dasharray="11 5"/>
      <circle cx="50" cy="50" r="18" fill="#fef3c7" stroke="#1e293b" stroke-width="3"/>
      <circle cx="50" cy="50" r="6" fill="#0284c7" stroke="#1e293b" stroke-width="2.2"/>
    </svg>`:e===3?i===0?`<svg viewBox="0 0 110 105" width="90" height="86" aria-hidden="true">
        <ellipse cx="55" cy="93" rx="34" ry="7" fill="rgba(49,46,129,0.22)"/>
        <rect x="28" y="54" width="54" height="36" rx="8" fill="#e0e7ff" stroke="#1e293b" stroke-width="3.2"/>
        <path d="M28 54a27 27 0 0 1 54 0z" fill="#6366f1" stroke="#1e293b" stroke-width="3.2"/>
        <rect x="64" y="22" width="24" height="10" rx="4" transform="rotate(-32 64 22)" fill="#facc15" stroke="#1e293b" stroke-width="2.6"/>
        <circle cx="55" cy="72" r="9" fill="#38bdf8" stroke="#1e293b" stroke-width="2.6"/>
      </svg>`:`<svg viewBox="0 0 96 96" width="82" height="82" aria-hidden="true">
      <polygon points="48,10 74,44 60,84 36,84 22,44" fill="#818cf8" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="48,10 60,44 48,84 36,44" fill="#c7d2fe" opacity="0.72"/>
      <polygon points="22,44 48,44 74,44" stroke="#ffffff" stroke-width="2" opacity="0.5"/>
    </svg>`:`<svg viewBox="0 0 110 105" width="92" height="88" aria-hidden="true">
    <ellipse cx="55" cy="95" rx="36" ry="7" fill="rgba(15,23,42,0.35)"/>
    <rect x="24" y="38" width="62" height="52" rx="8" fill="#fef08a" stroke="#1e293b" stroke-width="3.4"/>
    <polygon points="18,38 55,12 92,38" fill="#9333ea" stroke="#1e293b" stroke-width="3.4" stroke-linejoin="round"/>
    <rect x="44" y="58" width="22" height="32" rx="8" fill="#1e1b4b" stroke="#1e293b" stroke-width="2.8"/>
    <circle cx="55" cy="46" r="7" fill="#f43f5e" stroke="#1e293b" stroke-width="2.4"/>
    <polygon points="55,4 58,12 52,12" fill="#facc15"/>
  </svg>`}function co(e){const t={1:{skyGlow:"#fde68a",mtnFar:"#34d399",mtnMid:"#10b981",hillBack:"#059669"},2:{skyGlow:"#fed7aa",mtnFar:"#38bdf8",mtnMid:"#14b8a6",hillBack:"#0f766e"},3:{skyGlow:"#e9d5ff",mtnFar:"#818cf8",mtnMid:"#6366f1",hillBack:"#4338ca"},4:{skyGlow:"#f5d0fe",mtnFar:"#6d28d9",mtnMid:"#5b21b6",hillBack:"#3b0764"}},i=t[e]||t[1],o=e>=3?"rgba(224,231,255,0.2)":"rgba(255,255,255,0.48)";return`
    <svg class="saga-sky-hills" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <circle cx="322" cy="56" r="44" fill="${i.skyGlow}" opacity="0.22"/>
      <path d="M36 48c0-10 9-18 21-18 8 0 15 4 18 11 9 1 16 7 16 15 0 8-7 15-16 15H41c-9 0-16-6-16-14 0-5 5-9 11-9z" fill="${o}"/>
      <path d="M238 148c0-9 8-15 18-15 7 0 13 4 16 10 8 1 14 6 14 13 0 7-6 13-14 13h-30c-8 0-14-5-14-12 0-4 4-8 10-9z" fill="${o}"/>
      <ellipse cx="90" cy="190" rx="135" ry="48" fill="${i.mtnFar}" opacity="0.16"/>
      <ellipse cx="310" cy="245" rx="145" ry="52" fill="${i.mtnMid}" opacity="0.15"/>
      <ellipse cx="140" cy="275" rx="150" ry="38" fill="${i.hillBack}" opacity="0.12"/>
    </svg>
  `}function se(e){let t=e>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function ne(e,t){return t[Math.floor(e()*t.length)]}function z(e,t,i){return t+Math.floor(e()*(i-t+1))}function N(e,t){const i=[...t];for(let o=i.length-1;o>0;o--){const n=Math.floor(e()*(o+1));[i[o],i[n]]=[i[n],i[o]]}return i}const ci=[{clue:"I follow you in sunlight, yet vanish in total dark.",answer:"SHADOW"},{clue:"I repeat everything you shout across a canyon, without a mouth.",answer:"ECHO"},{clue:"The more you take away from me, the bigger I get.",answer:"HOLE"},{clue:"I have hands that cannot clap, and a face that never smiles.",answer:"CLOCK"},{clue:"Say my name once and you immediately break me.",answer:"SILENCE"},{clue:"I grow tall while young and shrink short as I burn.",answer:"CANDLE"},{clue:"I am full of keys, yet I cannot open a single door.",answer:"PIANO"},{clue:"I travel around the whole world while staying in one corner.",answer:"STAMP"},{clue:"I have cities and roads, yet zero houses or cars.",answer:"MAP"},{clue:"You break me right before you are able to eat me.",answer:"EGG"},{clue:"I have a single eye, yet I cannot see anything at all.",answer:"NEEDLE"},{clue:"I stay dry even while drying everything else you touch.",answer:"TOWEL"},{clue:"I reflect your face perfectly without using ink or paint.",answer:"MIRROR"},{clue:"I always arrive tomorrow, yet never become today.",answer:"FUTURE"},{clue:"I have teeth that never bite, keeping hair neat every morning.",answer:"COMB"},{clue:"Feed me air and I float; prick me once and I burst.",answer:"BALLOON"},{clue:"I run forward forever along banks, yet never walk a step.",answer:"RIVER"},{clue:"I point north across oceans so lost sailors find home.",answer:"COMPASS"},{clue:"Drop me from a roof and I survive, drop me in water and I vanish.",answer:"PAPER"},{clue:"I hold endless stories inside pages without uttering a word.",answer:"BOOK"},{clue:"I hold lots of water even though I am covered in tiny holes.",answer:"SPONGE"},{clue:"You leave me behind with every step you take across sand.",answer:"PRINTS"},{clue:"I wear no crown yet guard chests until the right tooth turns me.",answer:"KEY"},{clue:"I shine brightest only after darkness falls.",answer:"STAR"},{clue:"I have four legs in the morning yet cannot walk across the floor.",answer:"TABLE"},{clue:"I link two cliffs without moving an inch.",answer:"BRIDGE"},{clue:"Light me inside glass and darkness runs away.",answer:"LANTERN"},{clue:"Keep me hidden between friends or I stop existing.",answer:"SECRET"}];function Ui(e,t,i){const o=ci[(i*7+t*5)%ci.length],n=N(e,o.answer.split("")).map((a,s)=>({id:s,ch:a}));return{tag:"Word Riddle",title:`Riddle Cipher #${i}`,prompt:`Solve the riddle and tap letters in order: "${o.clue}"`,hint:`Starts with "${o.answer[0]}" and has ${o.answer.length} letters (${o.answer}).`,winLine:`Brilliant! The answer was "${o.answer}".`,mount(a){const{stage:s,sound:r,toast:l,win:c}=a;let u=[];s.innerHTML=`
        <div style="position:absolute; inset:0; padding:18px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="background:#fef08a; border:3px solid #1e293b; border-radius:16px; padding:12px 16px; font-weight:800; font-size:0.95rem; text-align:center; color:#1e293b; box-shadow:0 4px 0 #1e293b; width:100%;">
            🧩 ${o.clue}
          </div>
          <div id="wc-slots" style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;"></div>
          <div id="wc-bank" style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; max-width:460px;"></div>
          <button id="wc-clr" class="btn btn-sm">↺ Clear Word</button>
        </div>
      `;const p=s.querySelector("#wc-slots"),d=s.querySelector("#wc-bank"),h=()=>{p.innerHTML=Array.from({length:o.answer.length},(m,b)=>{const f=u[b];return`<div style="width:44px; height:48px; border-radius:12px; border:3px solid #1e293b; background:${f?"#bae6fd":"#ffffff"}; display:flex; align-items:center; justify-content:center; font-size:1.3rem; font-weight:900; color:#1e293b;">${f?f.ch:""}</div>`}).join(""),d.innerHTML="",n.forEach(m=>{const b=u.some(g=>g.id===m.id),f=document.createElement("button");f.className=`btn ${b?"":"btn-gold"}`,f.style.width="48px",f.style.height="50px",f.style.fontSize="1.2rem",f.style.opacity=b?"0.35":"1",f.disabled=b,f.textContent=m.ch,f.onclick=()=>{if(r.playTap(),u.push(m),h(),u.length===o.answer.length){const g=u.map(v=>v.ch).join("");g===o.answer?c():(r.playBuzz(),l(`❌ "${g}" is not right — think about the riddle!`),u=[],h())}},d.appendChild(f)})};s.querySelector("#wc-clr").onclick=()=>{u=[],r.playTap(),h()},h()}}}function po(e,t,i,o){const n=[1,2,3,4,5,6,7,8,0];let a=8;const s=Math.min(26,10+o*3),r=[];let l=-1;for(let c=0;c<s;c++){const u=Math.floor(a/3),p=a%3,d=[];u>0&&d.push(a-3),u<2&&d.push(a+3),p>0&&d.push(a-1),p<2&&d.push(a+1);const h=d.filter(b=>b!==l),m=ne(e,h.length?h:d);r.unshift(n[m]),[n[a],n[m]]=[n[m],n[a]],l=a,a=m}return n.every((c,u)=>c===(u<8?u+1:0))&&(r.unshift(n[7]),[n[8],n[7]]=[n[7],n[8]]),{tag:"Tile Slider",title:`Sliding Order #${i}`,prompt:"Slide tiles into the open slot to restore order 1 through 8!",hint:`Try sliding tile #${r[0]} first into the empty spot, working row 1 → 2 → 3!`,winLine:"Smooth sliding! All 8 tiles snapped into place.",mount(c){const{stage:u,sound:p,win:d}=c,h=[...n];u.innerHTML=`
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center;">
          <div id="sl-grid" style="display:grid; grid-template-columns:repeat(3, 86px); gap:10px; background:#e2e8f0; border:4px solid #1e293b; border-radius:20px; padding:12px; box-shadow:0 6px 0 #1e293b;"></div>
        </div>
      `;const m=u.querySelector("#sl-grid"),b=()=>{m.innerHTML="";const f=h.indexOf(0),g=Math.floor(f/3),v=f%3;h.forEach((k,w)=>{const L=Math.floor(w/3),T=w%3,E=Math.abs(L-g)+Math.abs(T-v)===1,S=document.createElement("button");if(k===0)S.style.cssText="height:82px; border-radius:14px; border:3px dashed #94a3b8; background:#f8fafc;",S.disabled=!0;else{const C=k===w+1;S.className=`btn ${C?"btn-primary":"btn-gold"}`,S.style.height="82px",S.style.fontSize="1.65rem",S.textContent=String(k),S.onclick=()=>{if(!E){p.playBuzz();return}p.playTap(),[h[f],h[w]]=[h[w],h[f]],b(),h.every((B,I)=>B===(I<8?I+1:0))&&d()}}m.appendChild(S)})};b()}}}function uo(e,t,i){const o=[[[0,0],[0,1],[1,1],[1,2],[2,2],[2,3]],[[0,0],[1,0],[2,0],[2,1],[1,1],[1,2],[1,3],[2,3]],[[0,0],[0,1],[0,2],[1,2],[2,2],[2,3]],[[0,0],[1,0],[1,1],[0,1],[0,2],[0,3],[1,3],[2,3]]],n=o[(i+t)%o.length],a=3,s=4,r=Array.from({length:a},()=>Array(s).fill(0)),l=(d,h)=>d===-1?1:h===1?2:d===1?4:8;for(let d=0;d<n.length;d++){const[h,m]=n[d];if(d===0&&(r[h][m]|=8),d===n.length-1&&(r[h][m]|=2),d>0){const[b,f]=n[d-1];r[h][m]|=l(b-h,f-m)}if(d<n.length-1){const[b,f]=n[d+1];r[h][m]|=l(b-h,f-m)}}const c=(d,h)=>{let m=d;for(let b=0;b<h;b++){let f=0;m&1&&(f|=2),m&2&&(f|=4),m&4&&(f|=8),m&8&&(f|=1),m=f}return m},u=Array.from({length:a},(d,h)=>Array.from({length:s},(m,b)=>{const f=r[h][b]||ne(e,[5,10,3,6,12,9]),g=r[h][b]?z(e,1,3):z(e,0,3);return c(f,g)})),p=d=>({5:"│",10:"─",3:"└",6:"┌",12:"┐",9:"┘"})[d]||"┼";return{tag:"Pipe Flow",title:`Water Route #${i}`,prompt:"Tap pipes to rotate them and connect the Water Tap 🚰 to the Flower 🌻!",hint:"Start from the Top-Left tap (🚰) and align each pipe opening continuously to Bottom-Right (🌻).",winLine:"Splash! Pure water reached the thirsty flower.",mount(d){const{stage:h,sound:m,win:b}=d,f=u.map(w=>[...w]);h.innerHTML=`
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:12px; padding:12px;">
          <div style="font-size:2.1rem; align-self:flex-start; margin-top:46px;">🚰</div>
          <div id="pipe-grid" style="display:grid; grid-template-columns:repeat(4, 78px); gap:8px; background:#e0f2fe; border:4px solid #1e293b; border-radius:20px; padding:10px; box-shadow:0 5px 0 #1e293b;"></div>
          <div style="font-size:2.1rem; align-self:flex-end; margin-bottom:46px;">🌻</div>
        </div>
      `;const g=h.querySelector("#pipe-grid"),v=()=>{const w=new Set;if((f[0][0]&8)===0)return w;const L=[[0,0]];w.add("0,0");const T=[[-1,0,1,4],[0,1,2,8],[1,0,4,1],[0,-1,8,2]];for(;L.length;){const[E,S]=L.shift();for(const[C,B,I,F]of T){const P=E+C,O=S+B;P<0||P>=a||O<0||O>=s||f[E][S]&I&&f[P][O]&F&&!w.has(`${P},${O}`)&&(w.add(`${P},${O}`),L.push([P,O]))}}return w},k=()=>{const w=v(),L=w.has(`${a-1},${s-1}`)&&!!(f[a-1][s-1]&2);g.innerHTML="";for(let T=0;T<a;T++)for(let E=0;E<s;E++){const S=w.has(`${T},${E}`),C=document.createElement("button");C.className="btn",C.style.height="76px",C.style.fontSize="2.2rem",C.style.background=S?"#bae6fd":"#ffffff",C.style.color=S?"#0284c7":"#1e293b",C.textContent=p(f[T][E]),C.onclick=()=>{m.playTap(),f[T][E]=c(f[T][E],1),k()},g.appendChild(C)}L&&b()};k()}}}function fo(e,t,i){const o=[{startRow:0,m1:[0,2],t1:"\\",m2:[3,2],t2:"/",gem:[3,3]},{startRow:1,m1:[1,3],t1:"\\",m2:[3,3],t2:"/",gem:[3,0]},{startRow:3,m1:[3,1],t1:"/",m2:[0,1],t2:"\\",gem:[0,3]},{startRow:0,m1:[0,1],t1:"\\",m2:[2,1],t2:"/",gem:[2,3]}],n=o[(i+t)%o.length],a=n.t1==="/"?"\\":"/",s=n.t2==="/"?"\\":"/";return{tag:"Laser Bounce",title:`Mirror Beam #${i}`,prompt:"Tap the 2 mirror tiles to angle the Laser Beam right into the Crystal 💎!",hint:`Set mirror #1 (${n.m1[0]+1},${n.m1[1]+1}) to "${n.t1}" and mirror #2 (${n.m2[0]+1},${n.m2[1]+1}) to "${n.t2}".`,winLine:"Beam aligned! Crystal charged at full power.",mount(r){const{stage:l,sound:c,win:u}=r,p={m1:a,m2:s};l.innerHTML=`
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:10px;">
          <div id="lz-grid" style="display:grid; grid-template-columns:repeat(4, 74px); gap:8px; background:#0f172a; border:4px solid #1e293b; border-radius:20px; padding:12px;"></div>
        </div>
      `;const d=l.querySelector("#lz-grid"),h=()=>{const b=new Set;let f=n.startRow,g=0,v=0,k=1;for(let w=0;w<20&&!(f<0||f>=4||g<0||g>=4);w++){if(b.add(`${f},${g}`),f===n.gem[0]&&g===n.gem[1])return{hit:b,won:!0};let L=null;f===n.m1[0]&&g===n.m1[1]?L=p.m1:f===n.m2[0]&&g===n.m2[1]&&(L=p.m2),L==="/"?[v,k]=[-k,-v]:L==="\\"&&([v,k]=[k,v]),f+=v,g+=k}return{hit:b,won:!1}},m=()=>{const{hit:b,won:f}=h();d.innerHTML="";for(let g=0;g<4;g++)for(let v=0;v<4;v++){const k=g===n.m1[0]&&v===n.m1[1],w=g===n.m2[0]&&v===n.m2[1],L=g===n.gem[0]&&v===n.gem[1],T=g===n.startRow&&v===0,E=b.has(`${g},${v}`),S=document.createElement(k||w?"button":"div");S.style.cssText=`height:70px; border-radius:14px; border:3px solid ${E?"#fde047":"#334155"}; background:${k||w?"#38bdf8":E?"rgba(250, 204, 21, 0.25)":"#1e293b"}; display:flex; align-items:center; justify-content:center; font-size:1.7rem; font-weight:900; color:${k||w?"#082f49":"#fef08a"}; cursor:${k||w?"pointer":"default"};`,k?(S.textContent=p.m1,S.onclick=()=>{p.m1=p.m1==="/"?"\\":"/",c.playTap(),m()}):w?(S.textContent=p.m2,S.onclick=()=>{p.m2=p.m2==="/"?"\\":"/",c.playTap(),m()}):L?S.textContent="💎":T?S.textContent="🔦":S.textContent=E?"⚡":"",d.appendChild(S)}f&&u()};m()}}}function Vi(e,t,i){const o=N(e,[{name:"RED",hex:"#ef4444"},{name:"BLUE",hex:"#0284c7"},{name:"GOLD",hex:"#eab308"},{name:"GREEN",hex:"#16a34a"}]),n=o.map(s=>s.name),a=[`1. Cut ${n[0]} first (never last!).`,`2. ${n[1]} comes immediately after ${n[0]}.`,`3. Cut ${n[3]} only AFTER ${n[2]} is cut.`];return{tag:"Wire Defusal",title:`Snip the Wires #${i}`,prompt:"Follow every logic clue carefully and cut the 4 wires in exact order!",hint:`Exact safe sequence: ${n.join(" → ")}`,winLine:`Timer stopped cleanly! Cut order ${n.join(" → ")} worked.`,mount(s){const{stage:r,sound:l,toast:c,win:u}=s;let p=0;r.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="background:#fef08a; border:3px solid #1e293b; border-radius:14px; padding:10px 14px; font-size:0.82rem; font-weight:800; color:#1e293b; width:100%; line-height:1.45;">
            ${a.join("<br/>")}
          </div>
          <div id="wire-list" style="display:flex; flex-direction:column; gap:10px; width:100%; max-width:390px;"></div>
        </div>
      `;const d=r.querySelector("#wire-list"),h=new Set,m=()=>{d.innerHTML="",N(se(i*31+t),o).forEach(b=>{const f=h.has(b.name),g=document.createElement("button");g.className="btn",g.style.height="44px",g.style.justifyContent="space-between",g.style.background=f?"#e2e8f0":b.hex,g.style.color=f?"#64748b":"#ffffff",g.disabled=f,g.innerHTML=`<span>✂️ ${b.name} WIRE</span><span>${f?"✓ CUT":"SNIP"}</span>`,g.onclick=()=>{b.name===n[p]?(l.playPop(),h.add(b.name),p++,m(),p===n.length&&u()):(l.playBuzz(),p=0,h.clear(),c("⚡ Sparks! Wrong wire order — sequence reset!"),m())},d.appendChild(g)})};m()}}}function Wi(e,t,i){const o=z(e,2,9),n=z(e,2,8),a=z(e,1,7),s=["+","-","×"],r=ne(e,["+","×",...o>n?["-"]:["+"]]),c=(r==="+"?o+n:r==="-"?o-n:o*n)-a>=2?ne(e,["+","-"]):"+",u=(d,h,m,b,f)=>{const g=h==="+"?d+m:h==="-"?d-m:d*m;return b==="+"?g+f:b==="-"?g-f:g*f},p=u(o,r,n,c,a);return{tag:"Math Builder",title:`Hit Exact ${p} #${i}`,prompt:`Tap the [?] boxes to choose +, -, or × (left to right) to make ${p}!`,hint:`Set operators to: (${o} ${r} ${n}) ${c} ${a} = ${p}`,winLine:`Calculated! (${o} ${r} ${n}) ${c} ${a} = ${p}.`,mount(d){const{stage:h,sound:m,toast:b,win:f}=d;let g=(s.indexOf(r)+1)%3,v=(s.indexOf(c)+1)%3;h.innerHTML=`
        <div style="position:absolute; inset:0; padding:20px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:20px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; justify-content:center; font-size:1.55rem; font-weight:900;">
            <span class="badge" style="font-size:1.35rem; padding:10px 16px;">${o}</span>
            <button id="op-1" class="btn btn-gold" style="width:58px; height:58px; font-size:1.45rem;">+</button>
            <span class="badge" style="font-size:1.35rem; padding:10px 16px;">${n}</span>
            <button id="op-2" class="btn btn-gold" style="width:58px; height:58px; font-size:1.45rem;">+</button>
            <span class="badge" style="font-size:1.35rem; padding:10px 16px;">${a}</span>
            <span style="color:var(--text);">=</span>
            <span class="badge" style="background:#bbf7d0; font-size:1.35rem; padding:10px 16px;">${p}</span>
          </div>
          <div id="op-cur" style="font-weight:900; color:#0284c7; font-size:1rem;"></div>
          <button id="op-go" class="btn btn-primary" style="width:200px;">✓ Check Equation</button>
        </div>
      `;const k=h.querySelector("#op-1"),w=h.querySelector("#op-2"),L=h.querySelector("#op-cur"),T=()=>{k.textContent=s[g],w.textContent=s[v];const E=u(o,s[g],n,s[v],a);L.textContent=`Current value (left → right): ${E}`};k.onclick=()=>{g=(g+1)%3,m.playTap(),T()},w.onclick=()=>{v=(v+1)%3,m.playTap(),T()},h.querySelector("#op-go").onclick=()=>{const E=u(o,s[g],n,s[v],a);E===p?f():(m.playBuzz(),b(`❌ Equals ${E}, not ${p}! Tap operators to adjust.`))},T()}}}function Yi(e,t,i,o){const n=o<=2?3:4,a=[["🚀","🪐","🛸","🌟"],["🦊","🦉","🐸","🦋"],["💎","👑","🗝️","🪙"],["🍕","🍩","🍓","🥑"]],s=a[(i+t)%a.length].slice(0,n),r=N(e,[...s,...s]);return{tag:"Card Memory",title:`Match ${n} Pairs #${i}`,prompt:`Flip cards two at a time and match all ${n} identical pairs!`,hint:`Top-left card is ${r[0]} — memorize positions as you flip!`,winLine:`Sharp recall! All ${n} pairs matched.`,mount(l){const{stage:c,sound:u,win:p}=l,d=new Set;let h=[],m=!1;c.innerHTML=`
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:16px;">
          <div id="pm-grid" style="display:grid; grid-template-columns:repeat(${n}, 96px); gap:12px;"></div>
        </div>
      `;const b=c.querySelector("#pm-grid"),f=()=>{b.innerHTML="",r.forEach((g,v)=>{const k=d.has(v)||h.includes(v),w=document.createElement("button");w.className=`btn ${d.has(v)?"btn-primary":k?"btn-gold":"btn-blue"}`,w.style.height="106px",w.style.fontSize=k?"2.1rem":"1.4rem",w.textContent=k?g:"❓",w.onclick=()=>{if(!(m||k)&&(u.playTap(),h.push(v),f(),h.length===2)){const[L,T]=h;r[L]===r[T]?(d.add(L),d.add(T),h=[],u.playPop(),f(),d.size===r.length&&p()):(m=!0,u.playBuzz(),setTimeout(()=>{h=[],m=!1,f()},480))}},b.appendChild(w)})};f()}}}function ho(e,t,i){const n=Array.from({length:5},()=>Array(5).fill(0)),a=Array.from({length:5},()=>Array(5).fill(!1)),s=[[-1,0,1,4],[0,1,2,8],[1,0,4,1],[0,-1,8,2]],r=(u,p)=>{a[u][p]=!0;for(const[d,h,m,b]of N(e,s)){const f=u+d,g=p+h;f>=0&&f<5&&g>=0&&g<5&&!a[f][g]&&(n[u][p]|=m,n[f][g]|=b,r(f,g))}};r(0,0);const l=[z(e,1,3),z(e,1,3)],c=[4,4];return{tag:"Maze Escape",title:`Key Labyrinth #${i}`,prompt:"Grab the Gold Key 🗝️ first, then guide your Explorer to the Exit Door 🚪!",hint:`Every cell is reachable in this maze — head toward row ${l[0]+1}, col ${l[1]+1} for 🗝️, then bottom-right (🚪).`,winLine:"Maze escaped! Key unlocked the exit door.",mount(u){const{stage:p,sound:d,toast:h,win:m}=u;let b=0,f=0,g=!1;p.innerHTML=`
        <div style="position:absolute; inset:0; padding:14px; display:flex; align-items:center; justify-content:space-around;">
          <div id="mz-grid" style="display:grid; grid-template-columns:repeat(5, 54px); background:#f8fafc; border:4px solid #1e293b; border-radius:14px; overflow:hidden;"></div>
          <div style="display:flex; flex-direction:column; align-items:center; gap:8px;">
            <div id="mz-status" class="badge">Need 🗝️ Key</div>
            <button class="btn btn-sm mz-mv" data-d="N" style="width:52px; height:48px;">▲</button>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-sm mz-mv" data-d="W" style="width:52px; height:48px;">◀</button>
              <button class="btn btn-sm mz-mv" data-d="S" style="width:52px; height:48px;">▼</button>
              <button class="btn btn-sm mz-mv" data-d="E" style="width:52px; height:48px;">▶</button>
            </div>
          </div>
        </div>
      `;const v=p.querySelector("#mz-grid"),k=p.querySelector("#mz-status"),w=()=>{v.innerHTML="";for(let T=0;T<5;T++)for(let E=0;E<5;E++){const S=n[T][E],C=document.createElement("div");C.style.cssText=`width:54px; height:54px; display:flex; align-items:center; justify-content:center; font-size:1.35rem; background:${T===b&&E===f?"#bae6fd":"#ffffff"}; border-top:${S&1?"1px solid #e2e8f0":"3px solid #1e293b"}; border-right:${S&2?"1px solid #e2e8f0":"3px solid #1e293b"}; border-bottom:${S&4?"1px solid #e2e8f0":"3px solid #1e293b"}; border-left:${S&8?"1px solid #e2e8f0":"3px solid #1e293b"};`,T===b&&E===f?C.textContent="🧑":!g&&T===l[0]&&E===l[1]?C.textContent="🗝️":T===c[0]&&E===c[1]&&(C.textContent="🚪"),v.appendChild(C)}},L=T=>{const E=T==="N"?1:T==="E"?2:T==="S"?4:8;if(!(n[b][f]&E)){d.playBuzz();return}T==="N"&&b--,T==="E"&&f++,T==="S"&&b++,T==="W"&&f--,d.playTap(),!g&&b===l[0]&&f===l[1]&&(g=!0,d.playPop(),k.textContent="🗝️ Unlocked!",h("🗝️ Got the key! Head to the Exit Door 🚪.")),w(),b===c[0]&&f===c[1]&&(g?m():(d.playBuzz(),h("🔒 Exit locked! Grab the Gold Key 🗝️ first.")))};p.querySelectorAll(".mz-mv").forEach(T=>T.onclick=()=>L(T.dataset.d)),w()}}}function Ki(e,t,i){const o=[["Maya","Rohan","Zoya"],["Neha","Vikram","Tina"],["Arjun","Dia","Karan"],["Sia","Dev","Tara"]],n=o[(i+t)%o.length],a=z(e,0,2),s=(a+1)%3,r=(a+2)%3,l=n.map((c,u)=>u===r?'"I am completely innocent!"':u===a?`"It wasn't me! I never touched it."`:`"I saw ${n[r]} take it!"`);return{tag:"Truth & Lies",title:`Only 1 Honest #${i}`,prompt:"Exactly ONE suspect tells the truth and TWO are lying. Tap the real thief!",hint:`Check who agrees: if ${n[r]} is innocent, then ${n[s]} is lying — making ${n[a]} the liar claiming innocence!`,winLine:`Logical catch! ${n[a]} was the culprit.`,mount(c){const{stage:u,sound:p,toast:d,win:h}=c,m=["🕵️‍♀️","🧑‍💻","👩‍🎨"];u.innerHTML=`
        <div style="position:absolute; inset:0; padding:18px; display:flex; align-items:center; justify-content:center; gap:14px;">
          ${n.map((b,f)=>`
            <button class="btn liar-pick" data-i="${f}" style="width:152px; height:235px; flex-direction:column; gap:10px; padding:12px;">
              <span style="font-size:2.4rem;">${m[f]}</span>
              <span style="font-size:1.05rem;">${b}</span>
              <span style="font-size:0.74rem; line-height:1.3; color:#475569; font-weight:700;">${l[f]}</span>
            </button>
          `).join("")}
        </div>
      `,u.querySelectorAll(".liar-pick").forEach(b=>{b.onclick=()=>{Number(b.dataset.i)===a?h():(p.playBuzz(),d("🤔 Test what happens if only ONE statement is true!"))}})}}}function Qi(e,t,i){const o=i%2===0,n=z(e,1,11),a=ne(e,[0,15,30,45]),s=z(e,2,5),r=ne(e,[15,30,45]);let l=n,c=a,u="",p="";const d=(h,m)=>`${h}:${String(m).padStart(2,"0")}`;if(o){const m=(720-(n*60+a)+720)%720||720;l=Math.floor(m/60)||12,c=m%60,u=`Looking in a MIRROR, a clock reads ${d(n,a)}. Set the REAL time!`,p=`Subtract ${d(n,a)} from 12:00 → real time is ${d(l,c)}.`}else{const h=n*60+a+s*60+r;l=(Math.floor(h/60)-1)%12+1,c=h%60,u=`The clock starts at ${d(n,a)}. Fast-forward +${s}h ${r}m!`,p=`Add ${s} hours and ${r} minutes to ${d(n,a)} → ${d(l,c)}.`}return{tag:"Clockwork IQ",title:`${o?"Mirror":"Time Jump"} Clock #${i}`,prompt:u,hint:p,winLine:`Right on time! ${d(l,c)} locked in.`,mount(h){const{stage:m,sound:b,toast:f,win:g}=h;let v=n,k=a;m.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px; display:flex; align-items:center; justify-content:space-around;">
          <div style="width:180px; height:180px; border-radius:999px; background:#ffffff; border:6px solid #1e293b; box-shadow:0 6px 0 #1e293b; position:relative;">
            <div style="position:absolute; left:50%; top:8px; transform:translateX(-50%); font-weight:900;">12</div>
            <div style="position:absolute; right:10px; top:50%; transform:translateY(-50%); font-weight:900;">3</div>
            <div style="position:absolute; left:50%; bottom:8px; transform:translateX(-50%); font-weight:900;">6</div>
            <div style="position:absolute; left:10px; top:50%; transform:translateY(-50%); font-weight:900;">9</div>
            <div id="ck-h" style="position:absolute; left:86px; top:42px; width:8px; height:48px; background:#1e293b; border-radius:4px; transform-origin:50% 48px;"></div>
            <div id="ck-m" style="position:absolute; left:88px; top:24px; width:4px; height:66px; background:#dc2626; border-radius:4px; transform-origin:50% 66px;"></div>
            <div style="position:absolute; left:83px; top:83px; width:14px; height:14px; background:#fde047; border:3px solid #1e293b; border-radius:999px;"></div>
          </div>

          <div style="display:flex; flex-direction:column; align-items:center; gap:10px;">
            <div id="ck-read" class="badge" style="font-size:1.35rem; padding:8px 18px;">${d(v,k)}</div>
            <div style="display:flex; gap:8px;">
              <button id="ck-hp" class="btn btn-gold btn-sm">+1 Hour</button>
              <button id="ck-mp" class="btn btn-blue btn-sm">+15 Min</button>
            </div>
            <button id="ck-go" class="btn btn-primary" style="width:175px;">✓ Set Time</button>
          </div>
        </div>
      `;const w=()=>{m.querySelector("#ck-read").textContent=d(v,k);const L=v%12*30+k*.5,T=k*6;m.querySelector("#ck-h").style.transform=`rotate(${L}deg)`,m.querySelector("#ck-m").style.transform=`rotate(${T}deg)`};m.querySelector("#ck-hp").onclick=()=>{v=v%12+1,b.playTap(),w()},m.querySelector("#ck-mp").onclick=()=>{k=(k+15)%60,b.playTap(),w()},m.querySelector("#ck-go").onclick=()=>{v===l&&k===c?g():(b.playBuzz(),f(`⏰ Currently set to ${d(v,k)} — check the target!`))},w()}}}function Ji(e,t,i){const o=[0,0,0],n=[z(e,1,3),z(e,1,3),z(e,1,3)],a=(s,r,l)=>{r===0?(s[0]=(s[0]+l+4)%4,s[1]=(s[1]+l+4)%4):(r===1&&(s[1]=(s[1]+l+4)%4),s[2]=(s[2]+l+4)%4)};return n.forEach((s,r)=>a(o,r,-s)),o.every(s=>s===0)&&a(o,0,-1),{tag:"Gear Mechanism",title:`Coupled Gears #${i}`,prompt:"Rotate the linked gears until all 3 arrows point straight UP (⬆️)!",hint:"Gear 1 turns 1+2, Gear 2 turns 2+3, Gear 3 turns only itself. Fix Gear 1 first, then Gear 2, then Gear 3!",winLine:"Gears meshed! Clockwork gate unlocked.",mount(s){const{stage:r,sound:l,win:c}=s,u=[...o],p=["⬆️","➡️","⬇️","⬅️"];r.innerHTML=`
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:20px; padding:16px;">
          <div id="gear-row" style="display:flex; gap:18px;"></div>
        </div>
      `;const d=r.querySelector("#gear-row"),h=()=>{d.innerHTML="",u.forEach((m,b)=>{const f=m===0,g=document.createElement("button");g.className=`btn ${f?"btn-primary":"btn-gold"}`,g.style.cssText="width:118px; height:128px; border-radius:999px; flex-direction:column; gap:6px;",g.innerHTML=`<span style="font-size:2.2rem;">${p[m]}</span><span style="font-size:0.78rem;">Gear ${b+1}</span>`,g.onclick=()=>{l.playClink(),a(u,b,1),h(),u.every(v=>v===0)&&c()},d.appendChild(g)})};h()}}}function Xi(e,t,i){const o=[{a:"🍎",b:"🍍"},{a:"💎",b:"🪙"},{a:"🧁",b:"🍩"}],n=o[(i+t)%o.length],a=z(e,3,7),s=z(e,2,6),r=z(e,1,3),l=z(e,1,3),c=r*a+l*s;return{tag:"Weight Logic",title:`Balance Tray #${i}`,prompt:`Load the basket with ${n.a} and ${n.b} to reach EXACTLY ${c}kg!`,hint:`${n.a} = ${a}kg and ${n.b} = ${s}kg → try ${r}×${n.a} + ${l}×${n.b} = ${c}kg.`,winLine:`Balanced perfectly at ${c}kg!`,mount(u){const{stage:p,sound:d,win:h}=u;let m=0,b=0;p.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:flex; gap:14px; width:100%; justify-content:center;">
            <div class="badge" style="font-size:1rem; padding:8px 14px;">${n.a}${n.a} = ${a*2}kg</div>
            <div class="badge" style="font-size:1rem; padding:8px 14px;">${n.a}+${n.b} = ${a+s}kg</div>
          </div>

          <div style="background:#fef3c7; border:3.5px solid #1e293b; border-radius:18px; padding:14px 24px; text-align:center; width:340px; box-shadow:0 5px 0 #1e293b;">
            <div id="sa-tray" style="font-size:1.7rem; min-height:36px;">🧺 Empty</div>
            <div id="sa-kg" style="font-weight:900; color:#0284c7; margin-top:4px;">0kg / Target: ${c}kg</div>
          </div>

          <div style="display:flex; gap:10px;">
            <button id="sa-addA" class="btn btn-gold btn-sm">+ ${n.a}</button>
            <button id="sa-addB" class="btn btn-blue btn-sm">+ ${n.b}</button>
            <button id="sa-clr" class="btn btn-sm">Clear</button>
          </div>
        </div>
      `;const f=()=>{const g=m*a+b*s,v=`${n.a.repeat(m)}${n.b.repeat(b)}`||"🧺 Empty";p.querySelector("#sa-tray").textContent=v,p.querySelector("#sa-kg").textContent=`${g}kg / Target: ${c}kg`,g===c&&h()};p.querySelector("#sa-addA").onclick=()=>{m<6&&(m++,d.playPop(),f())},p.querySelector("#sa-addB").onclick=()=>{b<6&&(b++,d.playPop(),f())},p.querySelector("#sa-clr").onclick=()=>{m=0,b=0,d.playTap(),f()}}}}function Zi(e,t,i){const o=["☀️","🌙","⭐","🔥"],n=N(e,[0,1,2,3]).slice(0,3),a=[`1. Left dial = ${o[n[0]]}.`,`2. Middle dial ≠ ${o[n[0]]} and comes right before ${o[(n[1]+1)%4]} in [☀️,🌙,⭐,🔥].`,`3. Right dial = ${o[n[2]]}.`];return{tag:"Cryptex Lock",title:`Symbol Dials #${i}`,prompt:"Rotate the 3 symbol wheels to match the Cryptex Clues!",hint:`Set wheels to: ${n.map(s=>o[s]).join(" • ")}`,winLine:`Cryptex opened! Symbols ${n.map(s=>o[s]).join(" ")} aligned.`,mount(s){const{stage:r,sound:l,toast:c,win:u}=s,p=[(n[0]+1)%4,(n[1]+2)%4,(n[2]+3)%4];r.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="background:#e0f2fe; border:3px solid #1e293b; border-radius:14px; padding:9px 14px; font-size:0.78rem; font-weight:800; color:#1e293b; width:100%; line-height:1.4;">
            ${a.join("<br/>")}
          </div>
          <div style="display:flex; gap:18px;">
            ${p.map((d,h)=>`
              <button class="btn btn-gold ring-btn" data-i="${h}" style="width:94px; height:102px; font-size:2.4rem;">${o[d]}</button>
            `).join("")}
          </div>
          <button id="cr-open" class="btn btn-primary" style="width:200px;">🔓 Unlock Cryptex</button>
        </div>
      `,r.querySelectorAll(".ring-btn").forEach(d=>{d.onclick=()=>{const h=Number(d.dataset.i);p[h]=(p[h]+1)%o.length,d.textContent=o[p[h]],l.playTap()}}),r.querySelector("#cr-open").onclick=()=>{p[0]===n[0]&&p[1]===n[1]&&p[2]===n[2]?u():(l.playBuzz(),c("❌ Cryptex jammed — verify all 3 clues!"))}}}}function en(e,t,i,o){const n=2.4+Math.min(2.2,o*.45),a=Math.max(18,28-o*2);return{tag:"Timing Vault",title:`Laser Lock #${i}`,prompt:"Tap STOP BEAM when the pointer hits the bright Green Zone! (3 Locks)",hint:"Watch the pointer rhythm once across the bar, then tap STOP right inside the green zone!",winLine:"Ninja reflexes! All 3 vault pins locked.",mount(s){const{stage:r,sound:l,toast:c,win:u}=s;let p=1,d=10,h=1,m=z(e,25,58),b=!0,f=0;r.innerHTML=`
        <div style="position:absolute; inset:0; padding:22px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:22px;">
          <div id="rc-lbl" class="badge" style="font-size:1rem; padding:8px 18px;">Lock Pin 1 / 3</div>
          <div style="position:relative; width:400px; height:44px; background:#e2e8f0; border:4px solid #1e293b; border-radius:999px; overflow:hidden; box-shadow:0 5px 0 #1e293b;">
            <div id="rc-zone" style="position:absolute; top:0; bottom:0; left:${m}%; width:${a}%; background:#4ade80;"></div>
            <div id="rc-pin" style="position:absolute; top:0; bottom:0; left:10%; width:12px; background:#dc2626; border-radius:4px;"></div>
          </div>
          <button id="rc-stop" class="btn btn-primary" style="width:210px; height:58px; font-size:1.2rem;">🎯 STOP BEAM!</button>
        </div>
      `;const g=r.querySelector("#rc-pin"),v=r.querySelector("#rc-zone"),k=r.querySelector("#rc-lbl"),w=()=>{b&&(d+=h*n,d>=96&&(d=96,h=-1),d<=1&&(d=1,h=1),g.style.left=`${d}%`,f=requestAnimationFrame(w))};return f=requestAnimationFrame(w),r.querySelector("#rc-stop").onclick=()=>{if(b)if(d>=m-2&&d<=m+a+2){if(l.playPop(),p>=3){b=!1,cancelAnimationFrame(f),u();return}p++,k.textContent=`Lock Pin ${p} / 3`,m=(m+31)%62+12,v.style.left=`${m}%`}else l.playBuzz(),c("⚡ Missed the green zone — watch the bounce!")},()=>{b=!1,cancelAnimationFrame(f)}}}}function tn(e,t,i){const o=[{name:"Blue Diamond",icon:We,label:"Diamond"},{name:"Gold Coin",icon:Dt,label:"Gold Coin"},{name:"Red Cap",icon:dt,label:"Red Cap"},{name:"Lost Book",icon:Ve,label:"Blue Book"}],n=(i+t)%o.length,a=o[n],s=N(e,o),r=N(e,[[62,52],[390,56],[76,265],[395,260],[225,160]]);return{tag:"Spotlight Hunt",title:`Night Search #${i}`,prompt:`Move the Torch around the dark room to spot and tap the ${a.label}!`,hint:`Slide your finger or mouse across the dark room — the ${a.label} glows brightly under your beam!`,winLine:`Spotted in the dark! Found the ${a.label}.`,mount(l){const{stage:c,getScale:u,sound:p,toast:d,win:h}=l;let m=270,b=200;c.innerHTML=`
        <div id="fl-room" style="position:absolute; inset:0; background:radial-gradient(circle at 50% 50%,#1e293b,#0f172a); overflow:hidden; touch-action:none;">
          ${s.map((w,L)=>{const[T,E]=r[L];return`<button class="fl-item" data-ok="${w.label===a.label}" style="position:absolute; left:${T}px; top:${E}px; background:transparent; border:none; padding:6px; cursor:pointer;">${w.icon}</button>`}).join("")}
          <div id="fl-mask" style="position:absolute; inset:0; pointer-events:none; background:radial-gradient(circle 92px at ${m}px ${b}px, rgba(254,240,138,0.12) 0%, rgba(15,23,42,0.96) 92px);"></div>
          <div id="fl-hint-pill" class="badge" style="position:absolute; left:14px; top:12px; pointer-events:none;">🔦 Find: ${a.label}</div>
        </div>
      `;const f=c.querySelector("#fl-room"),g=c.querySelector("#fl-mask"),v=(w,L)=>{const T=f.getBoundingClientRect(),E=Math.max(.2,u());m=Math.max(0,Math.min(540,(w-T.left)/E)),b=Math.max(0,Math.min(400,(L-T.top)/E)),g.style.background=`radial-gradient(circle 92px at ${m}px ${b}px, rgba(254,240,138,0.14) 0%, rgba(15,23,42,0.97) 92px)`},k=w=>v(w.clientX,w.clientY);return f.addEventListener("pointermove",k),f.addEventListener("pointerdown",k),c.querySelectorAll(".fl-item").forEach(w=>{w.onclick=()=>{w.dataset.ok==="true"?(g.style.background="transparent",p.playPop(),h()):(p.playBuzz(),d(`🔦 Not that one — keep sweeping for the ${a.label}!`))}}),()=>{f.removeEventListener("pointermove",k),f.removeEventListener("pointerdown",k)}}}}function Ht(e,t,i){const o=z(e,0,2),n=[60,210,360];return{tag:"Scrub & Find",title:`Wipe the Grime #${i}`,prompt:"One stone slab hides a real Diamond! Scrub the dust off with the Sponge and tap it.",hint:`Drag the Sponge back and forth over Slab #${o+1} until the dust clears!`,winLine:`Sparkling find! Uncovered the buried gem under Slab #${o+1}.`,mount(a){const{stage:s,getScale:r,sound:l,toast:c,win:u}=a,p=[1,1,1];let d=0;s.innerHTML=`
        <div style="position:absolute; inset:0; background:linear-gradient(180deg,#fef3c7,#fde68a);">
          ${n.map((f,g)=>{const v=g===o;return`
              <div class="slab-box" data-i="${g}" style="position:absolute; left:${f}px; top:66px; width:124px; height:150px; background:#f8fafc; border:4px solid #1e293b; border-radius:20px; box-shadow:0 5px 0 #1e293b; overflow:hidden; display:flex; align-items:center; justify-content:center;">
                <button class="slab-loot" data-gem="${v}" style="background:transparent; border:none; cursor:pointer; display:flex; align-items:center; justify-content:center;">
                  ${v?We:oo}
                </button>
                <div class="slab-dust" data-i="${g}" style="position:absolute; inset:0; background:repeating-radial-gradient(circle,#94a3b8,#64748b 14px); display:flex; align-items:center; justify-content:center; color:#ffffff; font-weight:900; font-size:0.86rem; letter-spacing:0.06em;">
                  GRIME #${g+1}
                </div>
              </div>
            `}).join("")}
          <div id="scrub-sponge" class="prop-item" style="left:222px; top:264px; width:96px; height:64px; background:#ffffff; border:3.5px solid #1e293b; border-radius:18px; box-shadow:0 5px 0 #1e293b; display:flex; align-items:center; justify-content:center; z-index:9;">${no}</div>
        </div>
      `;const h=[...s.querySelectorAll(".slab-box")],m=[...s.querySelectorAll(".slab-dust")],b=s.querySelector("#scrub-sponge");H(b,{stageEl:s,getScale:r,onMove:f=>{const g=Date.now();g-d<45||h.forEach((v,k)=>{p[k]>0&&_(f,v,4)&&(d=g,p[k]=Math.max(0,p[k]-.18),m[k].style.opacity=String(p[k]),p[k]===0?(m[k].style.display="none",l.playPop()):l.playSpark())})}}),s.querySelectorAll(".slab-loot").forEach(f=>{f.onclick=()=>{f.dataset.gem==="true"?u():(l.playBuzz(),c("🪨 Just an ordinary pebble! Check another dusty slab."))}})}}}function nn(e,t,i){const o=N(e,[qt,Ve,dt,Rt,ct,Pt]),n=z(e,0,o.length-1),a=(i+t)%2===0,s=[[68,56],[222,46],[378,60],[82,210],[228,204],[370,216]];return{tag:"Room Search",title:`Desk Hide & Seek #${i}`,prompt:`Find the hidden ${a?"Diamond":"Gold Coin"}! Drag room objects aside to peek underneath.`,hint:`Drag the item at spot #${n+1} completely out of the way!`,winLine:`Found it! That ${a?"Diamond":"Gold Coin"} was tucked neatly underneath.`,mount(r){const{stage:l,getScale:c,sound:u,win:p}=r;l.innerHTML='<div style="position:absolute; inset:0; background:linear-gradient(155deg,#fef9c3,#e0f2fe);"></div>';const[d,h]=s[n],m=document.createElement("button");m.style.cssText=`position:absolute; left:${d+10}px; top:${h+8}px; background:#fef08a; border:3.5px solid #1e293b; border-radius:16px; padding:6px; cursor:pointer; z-index:2;`,m.innerHTML=a?We:Dt,m.onclick=()=>{u.playPop(),p()},l.appendChild(m),o.forEach((b,f)=>{const[g,v]=s[f],k=document.createElement("div");k.className="prop-item anim-pop-bob",k.style.cssText=`left:${g}px; top:${v}px; background:#ffffff; border:3.5px solid #1e293b; border-radius:20px; padding:8px; box-shadow:0 5px 0 #1e293b; z-index:${8+f};`,k.innerHTML=b,l.appendChild(k),H(k,{stageEl:l,getScale:c,onStart:()=>{k.classList.remove("anim-pop-bob"),u.playTap()}})})}}}function on(e,t,i,o=1){const n=o>=3,a=[{id:"RED",hex:"#ef4444"},{id:"BLUE",hex:"#2563eb"},{id:"YELLOW",hex:"#facc15"}];if(n){const l=[{name:"TEAL",targetHex:"#0d9488",counts:{BLUE:2,YELLOW:1,RED:0},formula:"2x BLUE + 1x YELLOW"},{name:"AMBER",targetHex:"#d97706",counts:{RED:2,YELLOW:1,BLUE:0},formula:"2x RED + 1x YELLOW"},{name:"VIOLET",targetHex:"#7e22ce",counts:{BLUE:2,RED:1,YELLOW:0},formula:"2x BLUE + 1x RED"},{name:"CRIMSON",targetHex:"#be123c",counts:{RED:2,BLUE:1,YELLOW:0},formula:"2x RED + 1x BLUE"}],c=l[(i+t)%l.length];return{tag:"Master Alchemy",title:`Ratio Brew ${c.name} #${i}`,prompt:`Exact 3-drop formula for ${c.name}: "${c.formula}". Tap flasks in exact measure!`,hint:`Count carefully: add ${c.formula} (3 pours total).`,winLine:`Precision brew! ${c.formula} formed pure ${c.name}.`,mount(u){const{stage:p,sound:d,toast:h,win:m}=u;let b=[];p.innerHTML=`
          <div style="position:absolute; inset:0; padding:14px 16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; justify-content:center;">
              <span class="badge">TARGET (${c.formula})</span>
              <span class="badge" style="background:${c.targetHex}; color:#ffffff; padding:6px 14px;">${c.name}</span>
            </div>

            <div style="width:136px; height:138px; border:5px solid #1e293b; border-top:none; border-radius:0 0 30px 30px; background:#f8fafc; position:relative; overflow:hidden; box-shadow:0 6px 0 #1e293b;">
              <div id="mix-liq" style="position:absolute; left:0; right:0; bottom:0; height:0%; background:#cbd5e1; transition:height 0.3s ease, background 0.3s ease;"></div>
              <div id="mix-lbl" style="position:relative; z-index:2; height:100%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:0.86rem;">0 / 3 Drops</div>
            </div>

            <div style="display:flex; gap:16px; align-items:center;">
              ${a.map(v=>`<button class="btn flask-pick" data-c="${v.id}" style="background:transparent; border:none; box-shadow:none; padding:4px;">${nt(v.hex,v.id)}</button>`).join("")}
            </div>
          </div>
        `;const f=p.querySelector("#mix-liq"),g=p.querySelector("#mix-lbl");p.querySelectorAll(".flask-pick").forEach(v=>{v.onclick=()=>{if(b.length>=3)return;const k=v.dataset.c;if(d.playPop(),b.push(k),f.style.height=`${b.length*30}%`,f.style.background=a.find(w=>w.id===k).hex,g.textContent=`${b.length} / 3 Drops`,b.length===3){const w={RED:0,BLUE:0,YELLOW:0};b.forEach(T=>w[T]++),["RED","BLUE","YELLOW"].every(T=>w[T]===c.counts[T])?(f.style.background=c.targetHex,g.style.color="#ffffff",g.textContent=`${c.name}!`,d.playSpark(),setTimeout(()=>m(),420)):(f.style.background="#64748b",g.textContent="Wrong Ratio",d.playBuzz(),h(`🧪 Need exact ${c.formula}! Beaker reset.`),setTimeout(()=>{b=[],f.style.height="0%",g.style.color="#1e293b",g.textContent="0 / 3 Drops"},520))}}})}}}const s=[{name:"PURPLE",targetHex:"#9333ea",need:["RED","BLUE"]},{name:"GREEN",targetHex:"#16a34a",need:["BLUE","YELLOW"]},{name:"ORANGE",targetHex:"#f97316",need:["RED","YELLOW"]}],r=s[(i+t)%s.length];return{tag:"Alchemy Mix",title:`Brew ${r.name} Potion #${i}`,prompt:`Pour 2 primary color flasks into the beaker to brew pure ${r.name}!`,hint:`Mix ${r.need.join(" + ")} to create ${r.name}!`,winLine:`Magic brew! ${r.need.join(" + ")} mixed into ${r.name}.`,mount(l){const{stage:c,sound:u,toast:p,win:d}=l;let h=[];c.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:12px;">
            <span class="badge">TARGET COLOR:</span>
            <span class="badge" style="background:${r.targetHex}; color:#ffffff; padding:6px 16px;">${r.name}</span>
          </div>

          <div style="width:128px; height:142px; border:5px solid #1e293b; border-top:none; border-radius:0 0 30px 30px; background:#f8fafc; position:relative; overflow:hidden; box-shadow:0 6px 0 #1e293b;">
            <div id="mix-liq" style="position:absolute; left:0; right:0; bottom:0; height:0%; background:#cbd5e1; transition:height 0.35s ease, background 0.35s ease;"></div>
            <div id="mix-lbl" style="position:relative; z-index:2; height:100%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:0.86rem;">Empty</div>
          </div>

          <div style="display:flex; gap:18px; align-items:center;">
            ${a.map(f=>`<button class="btn flask-pick" data-c="${f.id}" style="background:transparent; border:none; box-shadow:none; padding:4px;">${nt(f.hex,f.id)}</button>`).join("")}
          </div>
        </div>
      `;const m=c.querySelector("#mix-liq"),b=c.querySelector("#mix-lbl");c.querySelectorAll(".flask-pick").forEach(f=>{f.onclick=()=>{const g=f.dataset.c;if(h.includes(g))return;if(u.playPop(),h.push(g),h.length===1){const k=a.find(w=>w.id===g).hex;m.style.height="45%",m.style.background=k,b.textContent=`${g}...`;return}const v=r.need.every(k=>h.includes(k));if(m.style.height="85%",v)m.style.background=r.targetHex,b.style.color="#ffffff",b.textContent=`${r.name}!`,u.playSpark(),setTimeout(()=>d(),420);else{const k=h.join(" + ");m.style.background="#64748b",b.textContent="Oops!",u.playBuzz(),p(`🧪 ${k} did not make ${r.name} — beaker cleared!`),setTimeout(()=>{h=[],m.style.height="0%",b.style.color="#1e293b",b.textContent="Empty"},460)}}})}}}function Gt(e,t,i,o=3){const n=o>=4?4:3,a=N(e,["1","2","3","4","5","6","7","8","9"]).slice(0,n+3),s=a.slice(0,n),r=(u,p)=>{let d=0,h=0;for(let m=0;m<p.length;m++)u[m]===p[m]?d++:p.includes(u[m])&&h++;return{bulls:d,cows:h}},l=[];if(n===3){const u=a[3],p=a[4],d=[s[0],u,p],h=[u,s[2],p],m=[s[2],s[1],p],b=[p,s[0],s[1]];[d,h,m,b].forEach(f=>l.push({guess:f,...r(f,s)}))}else{const u=a[4],p=a[5],d=[s[0],u,p,s[3]],h=[u,s[1],s[2],p],m=[s[2],s[0],p,s[1]],b=[p,u,s[3],s[2]],f=[s[3],s[2],s[1],s[0]];[d,h,m,b,f].forEach(g=>l.push({guess:g,...r(g,s)}))}const c=s.join("");return{tag:"Master Codebreaker",title:`Crack ${n}-Digit PIN #${i}`,prompt:`Use the test-probe clues below to deduce the unique ${n}-digit Vault Code!`,hint:`Match the 🟢 Exact Spot and 🟡 Wrong Spot clues digit by digit → Code is ${c}.`,winLine:`Master deduction! Cracked ${c} from pure clue logic.`,mount(u){const{stage:p,sound:d,toast:h,win:m}=u;let b="";p.innerHTML=`
        <div style="position:absolute; inset:0; padding:12px 14px; display:flex; gap:12px; align-items:stretch;">
          <div style="flex:1.15; display:flex; flex-direction:column; gap:6px; justify-content:center;">
            <div style="font-size:0.74rem; font-weight:900; color:#475569; text-align:center;">PROBE LOG (NO REPEATS)</div>
            ${l.map(g=>`
              <div style="display:flex; align-items:center; justify-content:space-between; background:#ffffff; border:2.5px solid #1e293b; border-radius:12px; padding:6px 10px; box-shadow:0 2px 0 #1e293b;">
                <span style="font-weight:900; font-size:1rem; letter-spacing:4px; color:#0f172a;">${g.guess.join("")}</span>
                <span style="font-size:0.74rem; font-weight:900; display:flex; gap:6px;">
                  <span style="background:#dcfce7; color:#166534; padding:2px 6px; border-radius:8px;">🟢 ${g.bulls}</span>
                  <span style="background:#fef3c7; color:#92400e; padding:2px 6px; border-radius:8px;">🟡 ${g.cows}</span>
                </span>
              </div>`).join("")}
            <div style="font-size:0.68rem; font-weight:800; color:#64748b; text-align:center;">🟢 Right Spot • 🟡 Wrong Spot</div>
          </div>

          <div style="flex:0.95; background:#e2e8f0; border:3.5px solid #1e293b; border-radius:18px; padding:10px; display:flex; flex-direction:column; justify-content:space-between; box-shadow:0 4px 0 #1e293b;">
            <div id="cb-disp" style="background:#0f172a; color:#38bdf8; border:2.5px solid #1e293b; border-radius:10px; padding:7px; text-align:center; font-weight:900; font-size:1.3rem; letter-spacing:5px;">${"-".repeat(n)}</div>
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:5px; margin-top:6px;">
              ${[...a.slice(0,6)].sort().concat(["C","✓"]).map(g=>`<button class="safe-key cb-key" data-k="${g}" style="padding:7px 2px; font-size:0.92rem; ${g==="✓"?"grid-column:span 2; background:#4ade80;":g==="C"?"background:#fecaca;":""}">${g}</button>`).join("")}
            </div>
          </div>
        </div>
      `;const f=p.querySelector("#cb-disp");p.querySelectorAll(".cb-key").forEach(g=>{g.onclick=()=>{const v=g.dataset.k;if(d.playTap(),v==="C")b="";else if(v==="✓"){if(b===c){m();return}d.playBuzz(),h("🔐 Check 🟢 Exact vs 🟡 Misplaced digits across every probe row!"),b=""}else b.length<n&&!b.includes(v)&&(b+=v);f.textContent=b.padEnd(n,"-")}})}}}function Nt(e,t,i,o=3){const n=z(e,0,5),a=[[8,1,6],[3,5,7],[4,9,2]],s=(i+t)%2===1,r=a.map(h=>(s?[...h].reverse():[...h]).map(m=>m+n)),l=15+n*3,c=o<=2?3:o===3?4:5,u=N(e,[0,1,2].flatMap(h=>[0,1,2].map(m=>[h,m]))).slice(0,c),p=new Set(u.map(([h,m])=>`${h}-${m}`)),d=N(e,u.map(([h,m])=>r[h][m]));return{tag:"Sum Matrix",title:`Target Sum ${l} #${i}`,prompt:`Place missing numbers so EVERY row and column adds up to exact ${l}!`,hint:"Check incomplete rows/cols first: solve one line that has 2 numbers filled! (Missing tiles fit one exact arrangement.)",winLine:`Balanced to perfection! Every row & column equals ${l}.`,mount(h){const{stage:m,sound:b,win:f}=h,g=r.map((S,C)=>S.map((B,I)=>p.has(`${C}-${I}`)?null:B));let v=[...d],k=null;m.innerHTML=`
        <div style="position:absolute; inset:0; padding:12px 16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="badge">TARGET ROW &amp; COL SUM:</span>
            <span class="badge" style="background:#bae6fd;">${l}</span>
          </div>
          <div id="ms-grid" style="display:grid; grid-template-columns:repeat(3,64px); gap:8px;"></div>
          <div id="ms-bank" style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;"></div>
        </div>
      `;const w=m.querySelector("#ms-grid"),L=m.querySelector("#ms-bank"),T=()=>{for(let S=0;S<3;S++){const C=g[S][0]+g[S][1]+g[S][2],B=g[0][S]+g[1][S]+g[2][S];if(g[S].some(I=>I===null)||C!==l||B!==l)return!1}return!0},E=()=>{w.innerHTML="";for(let S=0;S<3;S++)for(let C=0;C<3;C++){const B=!p.has(`${S}-${C}`),I=g[S][C],F=g[S].every(G=>G!==null)&&g[S][0]+g[S][1]+g[S][2]===l,P=[0,1,2].every(G=>g[G][C]!==null)&&g[0][C]+g[1][C]+g[2][C]===l,O=document.createElement("button");O.className="btn",O.style.cssText=`height:58px; padding:0; font-size:1.25rem; font-weight:900; ${B?"background:#e2e8f0; color:#0f172a; cursor:default;":I!==null?`background:${F||P?"#bbf7d0":"#fef08a"};`:"background:#ffffff; border-style:dashed;"}`,O.textContent=I!==null?String(I):"?",B||(O.onclick=()=>{b.playTap(),I!==null?(v.push(I),g[S][C]=null,k=null):k!==null&&v[k]!==void 0?(g[S][C]=v[k],v.splice(k,1),k=null):v.length===1&&(g[S][C]=v.pop()),E(),T()&&f()}),w.appendChild(O)}L.innerHTML="",v.forEach((S,C)=>{const B=document.createElement("button");B.className=`btn btn-sm ${k===C?"btn-blue":"btn-gold"}`,B.style.minWidth="48px",B.textContent=String(S),B.onclick=()=>{b.playTap(),k=k===C?null:C,E()},L.appendChild(B)})};E()}}}function jt(e,t,i,o=2){const n=[{fn:(d,h)=>d*h+d,explain:(d,h)=>`(${d} × ${h}) + ${d}`,pairs:[[2,3],[4,5],[3,7],[5,6+i%3]]},{fn:(d,h)=>(d+h)*2-d,explain:(d,h)=>`(${d} + ${h}) × 2 − ${d}`,pairs:[[3,4],[5,2],[4,6],[6,3+i%4]]},{fn:(d,h)=>d*d+h,explain:(d,h)=>`${d}² + ${h}`,pairs:[[2,5],[3,4],[4,2],[5,3+o%3]]}],a=n[(i+t+o)%n.length],s=a.pairs.slice(0,3).map(([d,h])=>`${d} ★ ${h} = ${a.fn(d,h)}`),[r,l]=a.pairs[3],c=a.fn(r,l),u=new Set([c+3,c-2,r*l,(r+l)*2]);u.delete(c);const p=N(e,[c,...[...u].slice(0,3)]);return{tag:"Rule Deduction",title:`Crack the ★ Law #${i}`,prompt:`Every line obeys one hidden mathematical rule for ★. Solve: ${r} ★ ${l} = ?`,hint:`Test two-step arithmetic: rule is ${a.explain("A","B")} → ${r} ★ ${l} = ${c}.`,winLine:`Genius pattern crack! ${a.explain(r,l)} = ${c}.`,mount(d){const{stage:h,sound:m,toast:b,win:f}=d;h.innerHTML=`
        <div style="position:absolute; inset:0; padding:14px 20px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="width:100%; max-width:340px; display:flex; flex-direction:column; gap:7px;">
            ${s.map(g=>`<div style="background:#ffffff; border:3px solid #1e293b; border-radius:14px; padding:7px 14px; text-align:center; font-weight:900; font-size:1.05rem; box-shadow:0 3px 0 #1e293b;">${g}</div>`).join("")}
            <div style="background:#fef08a; border:3.5px solid #1e293b; border-radius:14px; padding:9px 14px; text-align:center; font-weight:900; font-size:1.18rem; box-shadow:0 4px 0 #1e293b;">
              ${r} ★ ${l} = ?
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px; width:100%; max-width:360px;">
            ${p.map(g=>`<button class="btn btn-blue rb-opt" data-v="${g}" style="height:54px; font-size:1.15rem;">${g}</button>`).join("")}
          </div>
        </div>
      `,h.querySelectorAll(".rb-opt").forEach(g=>{g.onclick=()=>{Number(g.dataset.v)===c?f():(m.playBuzz(),b("🧮 Check if all 3 examples above obey the formula you tested!"))}})}}}const mo=[Ui,po,uo,fo,Vi,Wi,Yi,ho,Ki,Qi,Ji,Xi,Zi,en,tn,Ht,nn,on,Gt,Nt,jt],go=[{id:"tulsi",name:"Holy Tulsi Leaf",label:"Tulsi Leaf",clue:"the sacred green leaf of the courtyard"},{id:"saffron",name:"Kashmiri Saffron",label:"Saffron",clue:"the crimson spice strands more precious than gold"},{id:"ginger",name:"Sun-Dried Ginger",label:"Dry Ginger",clue:"the knobby warm root from the spice cellar"},{id:"moon",name:"Moonlight Petal",label:"Moon Petal",clue:"the pale crescent glow harvested at midnight"},{id:"lotus",name:"Temple Lotus",label:"Lotus Bloom",clue:"the pink sacred bloom from the pond"},{id:"ember",name:"Phoenix Ember",label:"Ember Spark",clue:"the tiny glowing spark from the hearth"}];function Ot(e,t,i,o=1){const n=N(e,go),a=o>=3?3:2,s=n.slice(0,a),r=new Set(s.map(c=>c.id)),l=N(e,n.slice(0,a+3));return{tag:"Ancient Grandma Brew",title:`Grandma's Elixir #${i}`,prompt:`Grandma needs her ancient tea! Drop ONLY ${s.map(c=>c.clue).join(" + ")} into the cauldron!`,hint:`Grandma whispers: Drop ${s.map(c=>c.name).join(" and ")} into the glowing brass cauldron!`,winLine:"Bless your sharp mind! Grandma's Elixir healed the whole village.",isGrandma:!0,mount(c){const{stage:u,getScale:p,sound:d,toast:h,win:m}=c,b=new Set;u.innerHTML=`
        <div style="position:absolute; inset:0; background:linear-gradient(180deg, #fef3c7 0%, #fde68a 100%); padding:10px 14px; display:flex; flex-direction:column; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div id="gm-face">${ke("wise",64)}</div>
            <div style="flex:1; background:#ffffff; border:3px solid #1e293b; border-radius:16px; padding:7px 11px; font-size:0.78rem; font-weight:800; color:#1e293b; box-shadow:0 3px 0 #1e293b; line-height:1.35;">
              <div style="color:#9333ea; font-weight:900; font-size:0.72rem;">👵 ANCIENT GRANDMA'S RECIPE (<span id="brew-prog">0/${a}</span>)</div>
              <div>Add ${s.map(k=>`<b>${k.clue}</b>`).join(" &amp; ")}!</div>
            </div>
          </div>

          <div id="gm-cauldron" style="position:relative; margin:0 auto; width:130px; height:104px; display:flex; align-items:center; justify-content:center; border-radius:20px; border:3px dashed rgba(13,148,136,0.45); background:rgba(255,255,255,0.45);">
            ${so}
          </div>

          <div id="herb-tray" style="height:82px; position:relative; background:rgba(255,255,255,0.72); border:3px solid #1e293b; border-radius:16px; padding:6px 10px;"></div>
        </div>
      `;const f=u.querySelector("#gm-cauldron"),g=u.querySelector("#brew-prog"),v=u.querySelector("#gm-face");l.forEach((k,w)=>{const L=document.createElement("div");L.className="prop-item";const T=Math.floor(460/l.length),E=24+w*T;L.style.cssText=`left:${E}px; top:298px; width:74px; padding:5px 4px; background:#ffffff; border:2.5px solid #1e293b; border-radius:14px; display:flex; flex-direction:column; align-items:center; gap:3px; box-shadow:0 3px 0 #1e293b; z-index:9;`,L.innerHTML=`${ao(k.id,38)}<span style="font-size:0.56rem; font-weight:900; color:#1e293b; text-align:center; line-height:1.1;">${k.label||k.name}</span>`,u.appendChild(L),H(L,{stageEl:u,getScale:p,onEnd:(S,{baseLeft:C,baseTop:B})=>{_(S,f,8)?r.has(k.id)&&!b.has(k.id)?(b.add(k.id),S.style.display="none",g.textContent=`${b.size}/${a}`,d.playPop(),b.size>=a?(v.innerHTML=ke("happy",64),m()):h(`✨ ${k.name} added! ${a-b.size} more to go.`)):(d.playBuzz(),v.innerHTML=ke("hmm",64),h(`👵 Grandma shakes her head: Not ${k.name}! Read her clue!`),S.style.left=`${C}px`,S.style.top=`${B}px`):(S.style.left=`${C}px`,S.style.top=`${B}px`)}})})}}}function pt(e,t,i){const o=z(e,0,2),n=["Brass Chest","Jade Chest","Ruby Chest"],a=["#d97706","#0d9488","#be123c"],s=[o===0?['"Gold is in Brass!"','"Gold is in Jade!"','"Gold is in Ruby!"']:o===1?['"Gold is in Brass!"','"Both others are lying!"','"Gold is in Ruby!"']:['"Gold is in Brass!"','"Gold is in Jade!"','"Both Brass & Jade are lying!"']][0];return{tag:"Grandma Proverbs",title:`Grandma's Chests #${i}`,prompt:"Grandma engraved 3 ancient chests: ONLY ONE chest tells the truth, and that chest holds her Golden Amulet!",hint:`Test each chest! If only 1 proverb can be true without contradiction, open ${n[o]}!`,winLine:`Wise deduction! Grandma's ${n[o]} sprang open with the Golden Amulet!`,isGrandma:!0,mount(r){const{stage:l,sound:c,toast:u,win:p}=r;l.innerHTML=`
        <div style="position:absolute; inset:0; background:linear-gradient(180deg, #fffbeb 0%, #fef3c7 100%); padding:14px; display:flex; flex-direction:column; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:10px; background:#ffffff; border:3px solid #1e293b; border-radius:16px; padding:8px 12px; box-shadow:0 3px 0 #1e293b;">
            ${ke("wise",56)}
            <div style="font-size:0.8rem; font-weight:800; color:#1e293b; line-height:1.35;">
              <div style="color:#b45309; font-weight:900; font-size:0.72rem;">👵 ONLY ONE PROVERB IS TRUE!</div>
              Find the single truthful chest holding the treasure.
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; align-items:end;">
            ${n.map((d,h)=>`
              <button class="gm-chest-btn" data-i="${h}" style="background:#ffffff; border:3px solid #1e293b; border-radius:18px; padding:10px 6px; display:flex; flex-direction:column; align-items:center; gap:6px; cursor:pointer; box-shadow:0 5px 0 #1e293b;">
                <div class="chest-art">${ot(a[h],!1)}</div>
                <div style="font-weight:900; font-size:0.78rem; color:#1e293b;">${d}</div>
                <div style="background:#fef3c7; border:2px solid #1e293b; border-radius:10px; padding:5px 6px; font-size:0.68rem; font-weight:800; color:#78350f; min-height:42px; display:flex; align-items:center; justify-content:center; text-align:center;">
                  ${s[h]}
                </div>
              </button>
            `).join("")}
          </div>
        </div>
      `,l.querySelectorAll(".gm-chest-btn").forEach(d=>{d.onclick=()=>{const h=Number(d.dataset.i);h===o?(d.querySelector(".chest-art").innerHTML=ot(a[h],!0),c.playPop(),p()):(c.playBuzz(),u(`👵 Grandma hints: Check if selecting ${n[h]} forces two proverbs to be true!`))}})}}}function Ft(e,t,i,o=1){const n=o<=1?4:6,a=Array.from({length:n},()=>z(e,1,3)*90),s=["#0ea5e9","#10b981","#a855f7","#f97316","#ec4899","#eab308"];return{tag:"Grandma Tapestry",title:`Grandma's Loom #${i}`,prompt:`Rotate all ${n} ancient loom tiles so EVERY red arrow points straight UP (▲) to finish Grandma's tapestry!`,hint:"Tap each stone tile to turn it 90° clockwise until every red pointer faces straight upward!",winLine:"Harmony restored! Grandma's sacred mandala tapestry shines bright.",isGrandma:!0,mount(r){const{stage:l,sound:c,win:u}=r,p=[...a];l.innerHTML=`
        <div style="position:absolute; inset:0; background:linear-gradient(180deg, #faf5ff 0%, #ede9fe 100%); padding:14px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:10px; background:#ffffff; border:3px solid #1e293b; border-radius:16px; padding:6px 12px; width:100%; box-shadow:0 3px 0 #1e293b;">
            ${ke("wise",52)}
            <div style="font-size:0.78rem; font-weight:800; color:#1e293b;">
              <div style="color:#7e22ce; font-weight:900; font-size:0.72rem;">👵 SACRED LOOM TRIAL</div>
              Align all ${n} arrows straight UP ▲ (<span id="loom-ok">0</span>/${n})
            </div>
          </div>

          <div id="loom-grid" style="display:grid; grid-template-columns:repeat(${n===4?2:3}, 90px); gap:12px;"></div>
        </div>
      `;const d=l.querySelector("#loom-grid"),h=l.querySelector("#loom-ok"),m=()=>{d.innerHTML="";let b=0;p.forEach((f,g)=>{const v=f%360===0;v&&b++;const k=document.createElement("button");k.style.cssText=`width:86px; height:86px; background:${v?"#dcfce7":"#ffffff"}; border:3px solid ${v?"#16a34a":"#1e293b"}; border-radius:18px; display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 4px 0 #1e293b;`,k.innerHTML=ro(f,s[g%s.length],v),k.onclick=()=>{p[g]=(p[g]+90)%360,c.playTap(),m(),p.every(w=>w%360===0)&&u()},d.appendChild(k)}),h.textContent=String(b)};m()}}}function _t(e,t,i,o=1){const n=z(e,2,5),a=z(e,1,3),s=o>=3?n+a*2:n+a;return{tag:"Grandma Bell Ritual",title:`Grandma's Bell #${i}`,prompt:`Grandma says: "At sunset I rang ${n} times, plus ${o>=3?`${a} pairs of`:`${a}`} blessing chimes." Ring the Bell exact ${s} times, then tap Seal!`,hint:`Math clue: ${n} + ${o>=3?a*2:a} = ${s} bell rings!`,winLine:`Peaceful echoes! Exact ${s} golden chimes completed the ritual.`,isGrandma:!0,mount(r){const{stage:l,sound:c,toast:u,win:p}=r;let d=0;l.innerHTML=`
        <div style="position:absolute; inset:0; background:linear-gradient(180deg, #fff7ed 0%, #ffedd5 100%); padding:14px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:10px; background:#ffffff; border:3px solid #1e293b; border-radius:16px; padding:6px 12px; width:100%; box-shadow:0 3px 0 #1e293b;">
            ${ke("wise",50)}
            <div style="font-size:0.78rem; font-weight:800; color:#1e293b;">
              <div style="color:#c2410c; font-weight:900; font-size:0.7rem;">👵 SUNSET CHIMES</div>
              Tap bell to ring, then Seal! Current Rings: <span id="chime-num" style="font-size:1rem; color:#0284c7;">0</span>
            </div>
          </div>

          <button id="gm-bell-btn" style="width:128px; height:128px; border-radius:999px; background:#fef3c7; border:4px solid #1e293b; box-shadow:0 6px 0 #1e293b; display:flex; align-items:center; justify-content:center; cursor:pointer; transition:transform 0.1s ease;">
            ${lo()}
          </button>

          <div style="display:flex; gap:10px;">
            <button id="bell-reset" class="btn btn-sm">↺ Reset (0)</button>
            <button id="bell-seal" class="btn btn-primary btn-sm">✓ Seal Ritual</button>
          </div>
        </div>
      `;const h=l.querySelector("#gm-bell-btn"),m=l.querySelector("#chime-num");h.onclick=()=>{d++,m.textContent=String(d),c.playClink(),h.style.transform="rotate(-10deg) scale(1.06)",setTimeout(()=>{h.style.transform=""},120)},l.querySelector("#bell-reset").onclick=()=>{d=0,m.textContent="0",c.playTap()},l.querySelector("#bell-seal").onclick=()=>{d===s?p():(c.playBuzz(),u(`🔔 You rang ${d} times! Calculate Grandma's chime total carefully.`))}}}}function Ut(e,t,i){const n=ne(e,[{name:"Grandma's Golden Key",svg:_i},{name:"Royal Diamond Locket",svg:We}]),a=N(e,[Oi,Fi,Ve,ct,ot("#92400e"),ot("#0f766e")]),s=z(e,0,a.length-1);return{tag:"Grandma Attic Hunt",title:`Grandma's Attic #${i}`,prompt:`Grandma misplaced ${n.name} inside her dusty attic! Slide old trunks & books aside to rescue it!`,hint:`Slide trunk/prop #${s+1} out of the way to uncover ${n.name}!`,winLine:`Found ${n.name}! Grandma is thrilled you remembered where to look.`,isGrandma:!0,mount(r){const{stage:l,getScale:c,sound:u,win:p}=r,d=[[45,95],[220,95],[395,95],[45,240],[220,240],[395,240]];l.innerHTML=`
        <div style="position:absolute; inset:0; background:linear-gradient(180deg, #fefce8 0%, #fde68a 100%);">
          <div style="position:absolute; left:14px; right:14px; top:10px; background:#ffffff; border:3px solid #1e293b; border-radius:14px; padding:5px 10px; display:flex; align-items:center; gap:8px; box-shadow:0 3px 0 #1e293b;">
            ${ke("wise",44)}
            <span style="font-size:0.78rem; font-weight:800; color:#1e293b;">👵 "Move my old keepsakes aside to find my heirloom!"</span>
          </div>
        </div>
      `;const[h,m]=d[s],b=document.createElement("button");b.style.cssText=`position:absolute; left:${h+18}px; top:${m+18}px; width:66px; height:66px; background:#fef08a; border:3px solid #1e293b; border-radius:16px; display:flex; align-items:center; justify-content:center; cursor:pointer; z-index:2; box-shadow:0 3px 0 #1e293b;`,b.innerHTML=n.svg,b.onclick=()=>{u.playPop(),p()},l.appendChild(b),a.forEach((f,g)=>{const[v,k]=d[g],w=document.createElement("div");w.className="prop-item",w.style.cssText=`left:${v}px; top:${k}px; width:100px; height:98px; background:#ffffff; border:3px solid #1e293b; border-radius:18px; box-shadow:0 4px 0 #1e293b; display:flex; align-items:center; justify-content:center; z-index:8;`,w.innerHTML=f,l.appendChild(w),H(w,{stageEl:l,getScale:c,onStart:()=>u.playTap()})})}}}function bo(e,t,i,o=1){const n=z(e,2,5+o),a=z(e,3,7+o),s=z(e,1,6+o),r=n+n,l=n+a,c=a*2+s,u=N(e,[c,c+2,c-2,c+4]);return{tag:"Picture Math",title:`Relic Value #${i}`,prompt:"Crack the visual value of each herb/gem and compute the final line!",hint:`🌿 = ${n} (${r}÷2), 🌸 = ${a} (${l}-${n}), 🌙 = ${s} → Total = ${c}.`,winLine:`Lightning mental math! 2×🌸 + 🌙 = ${c}.`,mount(p){const{stage:d,sound:h,toast:m,win:b}=p;d.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px 22px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="width:100%; max-width:360px; display:flex; flex-direction:column; gap:8px;">
            <div class="relic-eq-row"><span>🌿 + 🌿 = ${r}</span></div>
            <div class="relic-eq-row"><span>🌿 + 🌸 = ${l}</span></div>
            <div class="relic-eq-row"><span>🌙 = ${s} &nbsp;|&nbsp; 🌸 + 🌸 + 🌙 = <b style="color:#0284c7;">?</b></span></div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:10px; width:100%; max-width:360px;">
            ${u.map(f=>`<button class="btn btn-blue va-opt" data-v="${f}" style="height:56px; font-size:1.15rem;">${f}</button>`).join("")}
          </div>
        </div>
      `,d.querySelectorAll(".va-opt").forEach(f=>{f.onclick=()=>{Number(f.dataset.v)===c?b():(h.playBuzz(),m("🔎 Solve line 1 first to find 🌿, then substitute into line 2!"))}})}}}function yo(e,t,i){const o=[{name:"Hex Shield",pts:"50,10 86,28 86,72 50,90 14,72 14,28"},{name:"Crown Cut",pts:"14,80 14,32 34,50 50,18 66,50 86,32 86,80"},{name:"Star Spear",pts:"50,8 62,38 92,50 62,62 50,92 38,62 8,50 38,38"},{name:"Twin Blade",pts:"20,16 50,36 80,16 70,84 50,64 30,84"}],n=z(e,0,o.length-1),a=N(e,o.map((s,r)=>({...s,isMatch:r===n})));return{tag:"Shadow Silhouette",title:`Match the Shadow #${i}`,prompt:"Which relic below casts the exact black shadow shown at the top?",hint:`Count the vertices & top notches on the shadow — match "${o[n].name}"!`,winLine:`Eagle eyes! Matched the ${o[n].name} silhouette.`,mount(s){const{stage:r,sound:l,toast:c,win:u}=s;r.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="background:#f8fafc; border:3.5px solid #1e293b; border-radius:20px; padding:10px 26px; box-shadow:0 4px 0 #1e293b; display:flex; align-items:center; gap:14px;">
            <span style="font-weight:900; font-size:0.84rem; color:#475569;">TARGET SHADOW:</span>
            <svg viewBox="0 0 100 100" width="76" height="76">
              <polygon points="${o[n].pts}" fill="#0f172a"/>
            </svg>
          </div>
          <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:10px; width:100%; max-width:450px;">
            ${a.map((p,d)=>`<button class="btn sh-opt" data-m="${p.isMatch}" style="height:108px; flex-direction:column; padding:6px;">
                  <svg viewBox="0 0 100 100" width="60" height="60"><polygon points="${p.pts}" fill="${["#38bdf8","#fbbf24","#4ade80","#f472b6"][d%4]}" stroke="#1e293b" stroke-width="5" stroke-linejoin="round"/></svg>
                </button>`).join("")}
          </div>
        </div>
      `,r.querySelectorAll(".sh-opt").forEach(p=>{p.onclick=()=>{p.dataset.m==="true"?u():(l.playBuzz(),c("🌑 Look closely at the outer corners of the black shadow!"))}})}}}function xo(e,t,i,o=1){const n=o<=1?6:o>=3?8:7,a=new Set;for(;a.size<n;)a.add(z(e,1,35+o*20));const s=[...a].sort((l,c)=>l-c),r=N(e,s);return{tag:"Ascending Chain",title:`Chain Order #${i}`,prompt:`Tap all ${n} gem tiles in strict ASCENDING order (Smallest → Largest)!`,hint:`Start with ${s[0]}, then ${s[1]}, ending with ${s[s.length-1]}!`,winLine:`Flawless chain! Ordered ${n} values without hesitation.`,mount(l){const{stage:c,sound:u,toast:p,win:d}=l;let h=0;c.innerHTML=`
        <div style="position:absolute; inset:0; padding:18px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:18px;">
          <div class="badge">PROGRESS: <span id="ac-prog">0 / ${n}</span></div>
          <div id="ac-grid" style="display:grid; grid-template-columns:repeat(${n<=6?3:4}, 96px); gap:10px;">
            ${r.map(b=>`<button class="btn btn-gold ac-tile" data-v="${b}" style="height:74px; font-size:1.35rem; font-weight:900;">${b}</button>`).join("")}
          </div>
        </div>
      `;const m=c.querySelector("#ac-prog");c.querySelectorAll(".ac-tile").forEach(b=>{b.onclick=()=>{Number(b.dataset.v)===s[h]?(b.disabled=!0,b.style.background="#bbf7d0",b.style.opacity="0.65",h++,m.textContent=`${h} / ${n}`,u.playPop(),h>=s.length&&d()):(u.playBuzz(),p(`🔢 Find the smallest remaining tile (${s[h]} comes next)!`))}})}}}function vo(e,t,i,o=1){const n=[{ch:"SOS",seq:["•","•","•","—","—","—"]},{ch:"KEY",seq:["—","•","—","•"]},{ch:"GOLD",seq:["—","—","•","—"]},{ch:"SUN",seq:["•","•","—","•"]}],a=n[(i+t)%n.length],s=a.seq;return{tag:"Telegraph Code",title:`Signal Relay #${i}`,prompt:"Transmit the secret brass signal pattern strictly using DOT (•) and DASH (—)!",hint:`Tap buttons in this exact order: ${s.join(" ")}!`,winLine:`Signal "${a.ch}" decoded loud and clear!`,mount(r){const{stage:l,sound:c,toast:u,win:p}=r;let d=0;l.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between; background:linear-gradient(180deg, #0f172a 0%, #1e293b 100%); color:#f8fafc;">
          <div style="text-align:center;">
            <div style="font-size:0.74rem; color:#fde047; font-weight:900; letter-spacing:0.06em;">TELEGRAPH CODE: "${a.ch}"</div>
            <div id="mr-pattern" style="display:flex; gap:8px; justify-content:center; margin-top:10px;">
              ${s.map((b,f)=>`<div class="mr-slot" data-i="${f}" style="width:42px; height:42px; border-radius:12px; border:2px solid #475569; background:rgba(255,255,255,0.08); display:flex; align-items:center; justify-content:center; font-size:1.35rem; font-weight:900; color:#38bdf8;">${b}</div>`).join("")}
            </div>
          </div>

          <div style="display:flex; gap:14px;">
            <button id="mr-dot" class="btn btn-blue" style="width:136px; height:76px; font-size:1.3rem;">• DOT</button>
            <button id="mr-dash" class="btn btn-gold" style="width:136px; height:76px; font-size:1.3rem;">— DASH</button>
          </div>

          <div style="font-size:0.76rem; color:#94a3b8; font-weight:800;">Matched <span id="mr-prog">0</span> / ${s.length}</div>
        </div>
      `;const h=l.querySelector("#mr-prog"),m=b=>{if(s[d]===b){const f=l.querySelector(`.mr-slot[data-i="${d}"]`);f&&(f.style.background="#22c55e",f.style.color="#052e16"),d++,h.textContent=String(d),c.playPop(),d>=s.length&&p()}else c.playBuzz(),u(`📡 Next pulse is ${s[d]==="•"?"DOT (•)":"DASH (—)"}!`)};l.querySelector("#mr-dot").onclick=()=>m("•"),l.querySelector("#mr-dash").onclick=()=>m("—")}}}function ko(e,t,i,o=1){const s=[];let r=0;for(let l=0;l<3;l++){const c=[];for(let u=0;u<2;u++){const p=e()>.45?1:0;c.push(p),p&&r++}s.push(c)}return r<2&&(s[0][1]=1,s[1][0]=1),{tag:"Mirror Mosaic",title:`Mirror Glyph #${i}`,prompt:"Tap tiles on the RIGHT grid to mirror the LEFT golden mosaic symmetrically!",hint:"Flip each row horizontally (left-to-right mirror image of the left side)!",winLine:"Perfect reflection! Ancient symmetry seal opened.",mount(l){const{stage:c,sound:u,win:p}=l,d=Array.from({length:3},()=>Array(2).fill(0)),h=()=>{for(let m=0;m<3;m++)for(let b=0;b<2;b++){const f=1-b;if(d[m][b]!==s[m][f])return!1}return!0};c.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px;">
          <div style="display:flex; align-items:center; gap:14px;">
            <div style="display:grid; grid-template-columns:repeat(2, 54px); gap:6px;">
              ${s.flatMap(m=>m.map(b=>`<div style="height:54px; border-radius:12px; border:3px solid #1e293b; background:${b?"#facc15":"#e2e8f0"}; display:flex; align-items:center; justify-content:center; font-size:1.3rem;">${b?"✦":""}</div>`)).join("")}
            </div>
            <div style="width:4px; height:176px; border-radius:99px; background:#0284c7;"></div>
            <div id="sym-right" style="display:grid; grid-template-columns:repeat(2, 54px); gap:6px;">
              ${d.flatMap((m,b)=>m.map((f,g)=>`<button class="btn sym-cell" data-r="${b}" data-c="${g}" style="height:54px; padding:0; font-size:1.3rem; background:#ffffff;"></button>`)).join("")}
            </div>
          </div>
          <div style="font-size:0.78rem; font-weight:800; color:#475569;">Blue line = Mirror Axis • Tap right tiles to match</div>
        </div>
      `,c.querySelectorAll(".sym-cell").forEach(m=>{m.onclick=()=>{const b=Number(m.dataset.r),f=Number(m.dataset.c);d[b][f]=d[b][f]?0:1,m.style.background=d[b][f]?"#facc15":"#ffffff",m.textContent=d[b][f]?"✦":"",u.playTap(),h()&&p()}})}}}function wo(e,t,i,o=1){const n=N(e,[{id:"crown",icon:"👑",label:"Crown"},{id:"urn",icon:"🏺",label:"Urn"},{id:"gem",icon:"💎",label:"Crystal"},{id:"key",icon:"🗝️",label:"Relic Key"}]).slice(0,3),a=n[0],s=n[1],r=n[2],l=N(e,[a,s,r]);return{tag:"Weight Order",title:`Relic Balance #${i}`,prompt:`Tap relics from LIGHTEST → HEAVIEST! Clues: ${s.icon} is heavier than ${a.icon}, and ${r.icon} is heavier than ${s.icon}.`,hint:`Correct order from Lightest to Heaviest: ${a.label} → ${s.label} → ${r.label}!`,winLine:`Master deduction! Ranked ${a.label} < ${s.label} < ${r.label}.`,mount(c){const{stage:u,sound:p,toast:d,win:h}=c,m=[a.id,s.id,r.id];let b=0;u.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="width:100%; max-width:450px; background:#fef9c3; border:3px solid #1e293b; border-radius:16px; padding:10px 14px; font-weight:800; font-size:0.84rem; color:#1e293b; text-align:center;">
            ⚖️ ${s.icon} <b>${s.label}</b> &gt; ${a.icon} <b>${a.label}</b> &nbsp;|&nbsp; ${r.icon} <b>${r.label}</b> &gt; ${s.icon} <b>${s.label}</b>
          </div>
          <div class="badge">PICK #<span id="sr-step">1 (LIGHTEST)</span></div>
          <div style="display:flex; gap:12px; justify-content:center;">
            ${l.map(v=>`<button class="btn sr-item" data-id="${v.id}" style="width:120px; height:118px; flex-direction:column; font-size:2.3rem;">
                  <span>${v.icon}</span>
                  <span style="font-size:0.8rem;">${v.label}</span>
                </button>`).join("")}
          </div>
        </div>
      `;const f=u.querySelector("#sr-step"),g=["1 (LIGHTEST)","2 (MEDIUM)","3 (HEAVIEST)"];u.querySelectorAll(".sr-item").forEach(v=>{v.onclick=()=>{v.dataset.id===m[b]?(v.disabled=!0,v.style.background="#bbf7d0",b++,p.playPop(),b>=3?h():f.textContent=g[b]):(p.playBuzz(),d("⚖️ Check which item is lighter!"))}})}}}function $o(e,t,i,o=1){const n=z(e,1,9),a=z(e,2,4),s=(n+a-1)%12+1,r=ne(e,[0,30]),l=(n-1)%12+1;return{tag:"Clockwork Dial",title:`Time Shift #${i}`,prompt:`Clock starts at ${l}:00. Move hands FORWARD by ${a} hours${r?" & 30 minutes":""}!`,hint:`Set the clock dial to ${s}:${r?"30":"00"} and tap SET!`,winLine:`Tick-tock right on time (${s}:${r?"30":"00"})!`,mount(c){const{stage:u,sound:p,toast:d,win:h}=c;let m=l,b=0;u.innerHTML=`
        <div style="position:absolute; inset:0; padding:14px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div id="cs-clock-wrap"></div>
          <div id="cs-readout" style="font-size:1.3rem; font-weight:900; color:#0f172a; background:#fef08a; border:2.5px solid #1e293b; border-radius:999px; padding:4px 18px;">${m}:00</div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            <button id="cs-hr" class="btn btn-blue btn-sm">+1 Hour</button>
            <button id="cs-min" class="btn btn-gold btn-sm">+30 Min</button>
            <button id="cs-set" class="btn btn-primary btn-sm">✓ Lock Time</button>
          </div>
        </div>
      `;const f=u.querySelector("#cs-clock-wrap"),g=u.querySelector("#cs-readout"),v=()=>{const k=m%12*30+b*.5,w=b*6;f.innerHTML=`
          <svg viewBox="0 0 160 160" width="150" height="150">
            <circle cx="80" cy="80" r="70" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
            <text x="80" y="27" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">12</text>
            <text x="136" y="85" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">3</text>
            <text x="80" y="143" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">6</text>
            <text x="24" y="85" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">9</text>
            <line x1="80" y1="80" x2="80" y2="38" stroke="#1e293b" stroke-width="6" stroke-linecap="round" transform="rotate(${k} 80 80)"/>
            <line x1="80" y1="80" x2="80" y2="24" stroke="#0284c7" stroke-width="4" stroke-linecap="round" transform="rotate(${w} 80 80)"/>
            <circle cx="80" cy="80" r="6" fill="#f59e0b" stroke="#1e293b" stroke-width="2.5"/>
          </svg>
        `,g.textContent=`${m}:${b?"30":"00"}`};v(),u.querySelector("#cs-hr").onclick=()=>{m=m%12+1,p.playTap(),v()},u.querySelector("#cs-min").onclick=()=>{b=b===0?30:0,p.playTap(),v()},u.querySelector("#cs-set").onclick=()=>{m===s&&b===r?h():(p.playBuzz(),d(`⏰ Add ${a} hours${r?" and 30 min":""} from ${l}:00!`))}}}}function So(e,t,i,o=1){const n=["CLUE","GOLD","STAR","KEY","MIND","HERO"],a=n[(i+t)%n.length],s=z(e,1,3),l=((p,d)=>p.split("").map(h=>String.fromCharCode((h.charCodeAt(0)-65+d)%26+65)).join(""))(a,s),c=N(e,n.filter(p=>p!==a)).slice(0,3),u=N(e,[a,...c]);return{tag:"Cipher Decoder",title:`Shift Cipher #${i}`,prompt:`Each letter in "${l}" was shifted FORWARD by +${s}. Decode the REAL word!`,hint:`Move each letter backward ${s} step(s) in the alphabet → "${a}"!`,winLine:`Cipher cracked! "${l}" minus ${s} spells "${a}".`,mount(p){const{stage:d,sound:h,toast:m,win:b}=p;d.innerHTML=`
        <div style="position:absolute; inset:0; padding:18px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="background:#0f172a; color:#38bdf8; border:3px solid #1e293b; border-radius:18px; padding:14px 28px; text-align:center;">
            <div style="font-size:0.72rem; color:#fde047; font-weight:900;">ENCRYPTED CODE (SHIFT -${s})</div>
            <div style="font-size:2.2rem; font-weight:900; letter-spacing:8px; margin-top:4px;">${l}</div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(2, 165px); gap:12px;">
            ${u.map(f=>`<button class="btn btn-gold wc-opt" data-w="${f}" style="height:60px; font-size:1.15rem;">${f}</button>`).join("")}
          </div>
        </div>
      `,d.querySelectorAll(".wc-opt").forEach(f=>{f.onclick=()=>{f.dataset.w===a?b():(h.playBuzz(),m(`🔤 Shift every letter of ${l} back by ${s}!`))}})}}}const Eo=[Ot,pt,Ft,_t,Ut,bo,yo,xo,vo,ko,wo,$o,So],Co=[{id:1,tag:"Out-of-the-Box",title:"Turn On the Light!",prompt:"It is way too dark to see anything!",hint:'The wall switch is busted! Grab the yellow word "DARK" and throw it into the Trash Bin.',winLine:"Genius! You literally threw the darkness in the trash.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;t.classList.add("scene-dark"),t.innerHTML=`
        <div class="prop" style="left:235px; top:0px; width:70px; pointer-events:none;">
          <svg viewBox="0 0 80 120">
            <line x1="40" y1="0" x2="40" y2="48" stroke="#94a3b8" stroke-width="5"/>
            <path id="bulb-glass" d="M40 46c-18 0-30 13-30 29 0 12 7 21 15 27h30c8-6 15-15 15-27 0-16-12-29-30-29z" fill="#334155" stroke="#cbd5e1" stroke-width="3.5"/>
            <rect x="28" y="102" width="24" height="12" rx="4" fill="#94a3b8"/>
          </svg>
        </div>

        <button id="broken-switch" class="prop-btn" style="left:66px; top:190px; width:100px; height:114px;">
          <svg viewBox="0 0 80 96">
            <rect x="8" y="6" width="64" height="84" rx="12" fill="#e2e8f0" stroke="#1e293b" stroke-width="4"/>
            <rect x="26" y="24" width="28" height="44" rx="6" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
            <path d="M18 18l14 14m24 36l-10-12" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/>
          </svg>
          <span class="prop-label">Switch</span>
        </button>

        <div id="trash-bin" class="prop" style="left:388px; top:248px; width:100px; height:116px; text-align:center;">
          <svg viewBox="0 0 90 100">
            <rect x="18" y="24" width="54" height="66" rx="10" fill="#64748b" stroke="#1e293b" stroke-width="4"/>
            <rect x="12" y="14" width="66" height="12" rx="5" fill="#94a3b8" stroke="#1e293b" stroke-width="3.5"/>
            <rect x="34" y="6" width="22" height="10" rx="4" fill="#cbd5e1" stroke="#1e293b" stroke-width="3"/>
            <line x1="33" y1="38" x2="33" y2="76" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
            <line x1="45" y1="38" x2="45" y2="76" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
            <line x1="57" y1="38" x2="57" y2="76" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
          </svg>
          <span class="prop-label">Trash</span>
        </div>
      `;const s=document.createElement("div");s.className="draggable-word",s.textContent="DARK",s.style.left="278px",s.style.top="144px",t.appendChild(s);const r=document.createElement("div");r.className="stage-subcaption",r.innerHTML='This room is way too <span class="ghost-gap">[ _____ ]</span> right now!',t.appendChild(r);const l=r.querySelector(".ghost-gap");if(l){l.style.display="inline-block",l.style.width=`${Math.max(86,s.offsetWidth+8)}px`,l.style.textAlign="center";const d=r.offsetLeft+l.offsetLeft+Math.round((l.offsetWidth-s.offsetWidth)/2),h=r.offsetTop+l.offsetTop-6;s.style.left=`${d}px`,s.style.top=`${h}px`}const c=t.querySelector("#broken-switch");c.onclick=()=>{o.playSpark(),c.classList.remove("shake"),c.offsetWidth,c.classList.add("shake"),n("⚡ Switch is fried! Try another way to get rid of the dark.")};const u=t.querySelector("#trash-bin"),p=t.querySelector("#bulb-glass");H(s,{stageEl:t,getScale:i,onEnd:(d,{baseLeft:h,baseTop:m})=>{_(d,u,10)?(o.playPop(),d.style.display="none",t.classList.remove("scene-dark"),t.classList.add("scene-lit"),p.setAttribute("fill","#fde047"),p.setAttribute("stroke","#1e293b"),a()):(d.style.left=`${h}px`,d.style.top=`${m}px`)}})}},{id:2,tag:"Mini Detective",title:"Who Stole the Cookies?",prompt:"Inspect their stuff to find proof, then tap the thief!",hint:"Drag their Bag, Book, and Cap aside! One of them is hiding the stolen cookies.",winLine:"Busted! Aarav stuffed the cookies under his red cap!",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=!1;t.innerHTML=`
        <div class="prop" style="left:175px; top:10px; width:190px; text-align:center; pointer-events:none;">
          <div style="display:inline-flex; align-items:center; gap:6px; background:#e0f2fe; border:3px solid #1e293b; border-radius:16px; padding:4px 12px 4px 8px; font-weight:900; font-size:0.78rem; box-shadow:0 3px 0 #1e293b;">
            ${to}
            <span>Empty Cookie Jar</span>
          </div>
        </div>

        <div class="suspect-card" id="sus-riya" style="left:24px; top:78px;">
          <div class="speech">"I was at the gym!"</div>
          ${mt("riya")}
          <div class="name">Riya</div>
          <div id="riya-clue" class="hidden-clue" style="color:#0284c7;">🏋️‍♀️ Dumbbell</div>
        </div>
        <div id="drag-bag" class="prop-item" style="left:64px; top:284px;">${Rt}</div>

        <div class="suspect-card" id="sus-aarav" style="left:196px; top:78px;">
          <div class="speech">"I was napping!"</div>
          ${mt("aarav")}
          <div class="name">Aarav</div>
          <div id="aarav-clue" class="hidden-clue" style="color:#dc2626;">🍪 STOLEN COOKIES!</div>
        </div>
        <div id="drag-cap" class="prop-item" style="left:235px; top:104px;">${dt}</div>

        <div class="suspect-card" id="sus-kabir" style="left:368px; top:78px;">
          <div class="speech">"I was studying!"</div>
          ${mt("kabir")}
          <div class="name">Kabir</div>
          <div id="kabir-clue" class="hidden-clue" style="color:#16a34a;">📐 Math Notes</div>
        </div>
        <div id="drag-book" class="prop-item" style="left:412px; top:280px;">${Ve}</div>
      `;const r=t.querySelector("#drag-bag"),l=t.querySelector("#drag-cap"),c=t.querySelector("#drag-book");H(r,{stageEl:t,getScale:i,onMove:()=>t.querySelector("#riya-clue").classList.add("revealed")}),H(c,{stageEl:t,getScale:i,onMove:()=>t.querySelector("#kabir-clue").classList.add("revealed")}),H(l,{stageEl:t,getScale:i,onMove:(u,{dx:p,dy:d})=>{Math.hypot(p,d)>26&&!s&&(s=!0,o.playPop(),t.querySelector("#aarav-clue").classList.add("revealed"),n("🍪 Caught red-handed! Now tap Aarav to accuse him!"))}}),t.querySelector("#sus-riya").onclick=()=>{o.playBuzz(),n("❌ Riya really does have gym gear. Not her!")},t.querySelector("#sus-kabir").onclick=()=>{o.playBuzz(),n("❌ Kabir only has math notes!")},t.querySelector("#sus-aarav").onclick=()=>{if(!s){o.playBuzz(),n("🔍 Need hard proof first! Drag their items to inspect.");return}a()}}},{id:3,tag:"Visual Twist",title:"Rescue the Kitten!",prompt:"The ladder is way too short to reach the high shelf!",hint:"Grab the yellow STRETCH handle on top of the ladder and pull it upward, then position it under the shelf!",winLine:"Purr-fect! Elastic engineering saves the day.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;t.innerHTML=`
        <div style="position:absolute; left:300px; top:86px; width:190px; height:16px; background:#b45309; border:3px solid #1e293b; border-radius:8px;"></div>
        <div id="cat-box" style="position:absolute; left:356px; top:12px;">${Pn}</div>

        <div id="ladder-wrap" style="position:absolute; left:105px; top:220px; width:88px; height:140px;">
          <div id="ladder-handle" style="position:absolute; top:-20px; left:6px; right:6px; height:26px; background:#fde047; color:#1e293b; border:2.5px solid #1e293b; border-radius:999px; font-size:0.7rem; font-weight:900; display:flex; align-items:center; justify-content:center; cursor:ns-resize; box-shadow:0 3px 0 #1e293b;">
            ▲ STRETCH
          </div>
          <div style="width:100%; height:100%; border-left:9px solid #d97706; border-right:9px solid #d97706; background:repeating-linear-gradient(to bottom, transparent 0px, transparent 22px, #92400e 22px, #92400e 29px); border-radius:4px;"></div>
        </div>
      `;const s=t.querySelector("#ladder-wrap"),r=t.querySelector("#ladder-handle");H(s,{stageEl:t,getScale:i,onEnd:()=>h()});let l=!1,c=0,u=220,p=140;r.addEventListener("pointerdown",m=>{var b;m.stopPropagation(),m.preventDefault(),l=!0,c=m.clientY,u=parseFloat(s.style.top),p=parseFloat(s.style.height),(b=r.setPointerCapture)==null||b.call(r,m.pointerId)}),r.addEventListener("pointermove",m=>{if(!l)return;const b=i()||1,f=(m.clientY-c)/b,g=Math.max(90,Math.min(315,p-f)),v=Math.max(48,u-(g-p));s.style.height=`${g}px`,s.style.top=`${v}px`});const d=m=>{var b;l&&(l=!1,(b=r.releasePointerCapture)==null||b.call(r,m.pointerId),o.playPop(),h())};r.addEventListener("pointerup",d),r.addEventListener("pointercancel",d);function h(){const m=parseFloat(s.style.height),b=parseFloat(s.style.top),f=parseFloat(s.style.left);m>=240&&b<=118&&f>=255&&f<=440?a():m<220&&f>=255&&n("📏 Still too short! Drag the yellow top handle upward.")}}},{id:4,tag:"Science Trick",title:"Charge the Dead Phone!",prompt:"The charger cable snapped! Fix the circuit and plug it in.",hint:"Metal conducts electricity! Drop the Copper Coin into the broken wire gap, then drag the Plug to the Wall Socket.",winLine:"100% Charged! The copper coin completed the electrical loop.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=!1;t.innerHTML=`
        <div id="wall-socket" style="position:absolute; left:412px; top:68px; width:88px; height:98px; background:#ffffff; border-radius:16px; border:3.5px solid #1e293b; box-shadow:0 4px 0 #1e293b; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;">
          <div style="display:flex; gap:14px;">
            <div style="width:9px; height:18px; background:#1e293b; border-radius:4px;"></div>
            <div style="width:9px; height:18px; background:#1e293b; border-radius:4px;"></div>
          </div>
          <span style="font-size:0.7rem; font-weight:900;">OUTLET</span>
        </div>

        <div id="phone-box" style="position:absolute; left:36px; top:66px; width:104px; height:164px; background:#1e293b; border:4px solid #0f172a; border-radius:20px; box-shadow:0 6px 0 #0f172a; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; color:#ffffff;">
          <div id="phone-emoji" style="display:flex; align-items:center; justify-content:center;">${di(!1)}</div>
          <div id="batt-pct" style="font-weight:900; color:#fb7185; font-size:1.2rem;">0%</div>
        </div>

        <svg viewBox="0 0 540 400" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">
          <path d="M140 155 L220 155" stroke="#0284c7" stroke-width="8" stroke-linecap="round"/>
          <path d="M295 155 L350 155" stroke="#0284c7" stroke-width="8" stroke-linecap="round"/>
        </svg>

        <div id="wire-gap" style="position:absolute; left:220px; top:128px; width:74px; height:54px; border:3px dashed #eab308; background:rgba(250,204,21,0.18); border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:0.72rem; color:#854d0e; font-weight:900;">
          GAP
        </div>

        <div id="plug-item" class="prop-item" style="left:336px; top:126px; background:#ffffff; border:3px solid #1e293b; border-radius:14px; padding:6px 8px; display:flex; align-items:center; justify-content:center; box-shadow:0 3px 0 #1e293b;">${io}</div>

        <div id="item-banana" class="prop-item" style="left:76px; top:282px;">${qn}</div>
        <div id="item-comb" class="prop-item" style="left:224px; top:288px;">${ct}</div>
        <div id="item-coin" class="prop-item" style="left:382px; top:282px;">${Dt}</div>
      `;const r=t.querySelector("#wire-gap"),l=t.querySelector("#wall-socket"),c=t.querySelector("#plug-item");H(t.querySelector("#item-banana"),{stageEl:t,getScale:i,onEnd:(u,{baseLeft:p,baseTop:d})=>{_(u,r,8)&&(o.playBuzz(),n("🍌 Bananas do not conduct electricity!")),u.style.left=`${p}px`,u.style.top=`${d}px`}}),H(t.querySelector("#item-comb"),{stageEl:t,getScale:i,onEnd:(u,{baseLeft:p,baseTop:d})=>{_(u,r,8)&&(o.playBuzz(),n("🪮 Plastic is an insulator!")),u.style.left=`${p}px`,u.style.top=`${d}px`}}),H(t.querySelector("#item-coin"),{stageEl:t,getScale:i,onEnd:(u,{baseLeft:p,baseTop:d})=>{_(u,r,10)?(s=!0,o.playPop(),u.style.left="235px",u.style.top="132px",r.style.borderColor="#16a34a",r.textContent="",n("⚡ Circuit bridged! Now plug the charger into the outlet!")):(u.style.left=`${p}px`,u.style.top=`${d}px`)}}),H(c,{stageEl:t,getScale:i,onEnd:(u,{baseLeft:p,baseTop:d})=>{if(_(u,l,12)){if(!s){o.playBuzz(),n("🔌 Fix the broken wire gap first!"),u.style.left=`${p}px`,u.style.top=`${d}px`;return}u.style.left="424px",u.style.top="88px",t.querySelector("#phone-emoji").innerHTML=di(!0),t.querySelector("#batt-pct").textContent="100%",t.querySelector("#batt-pct").style.color="#4ade80",a()}else u.style.left=`${p}px`,u.style.top=`${d}px`}})}},{id:5,tag:"Comedy Trick",title:"Wake Up the Sleeper!",prompt:"He is late for work! Find a way to wake him up.",hint:"His noise-canceling headphones block the alarm! Drag the headphones off first, then ring the alarm or tickle him with the feather.",winLine:"Wide awake! Those noise-canceling headphones were too good.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=!1;t.innerHTML=`
        <div style="position:absolute; left:52px; top:135px; width:240px; height:150px; background:#dbeafe; border:3.5px solid #1e293b; border-radius:22px; box-shadow:0 5px 0 #1e293b; display:flex; flex-direction:column; align-items:center; justify-content:center;">
          <div id="sleeper-face">${Hn}</div>
          <div id="zzz-tag" style="font-size:0.95rem; color:#0284c7; font-weight:900;">Zzz... Zzz...</div>
        </div>

        <div id="headphones" class="prop-item" style="left:130px; top:124px;">${Pt}</div>

        <button id="alarm-btn" class="prop-btn" style="left:355px; top:102px; width:100px; height:100px; background:#ffffff; border:3px solid #1e293b; border-radius:20px; box-shadow:0 4px 0 #1e293b; font-size:2.5rem;">
          ⏰
          <span style="font-size:0.74rem; font-weight:900;">Ring</span>
        </button>

        <div id="feather" class="prop-item" style="left:368px; top:242px; background:#ffffff; border:3px solid #1e293b; border-radius:16px; padding:6px 14px; font-size:2.3rem; box-shadow:0 4px 0 #1e293b;">🪶</div>
      `;const r=t.querySelector("#headphones"),l=t.querySelector("#alarm-btn"),c=t.querySelector("#feather"),u=t.querySelector("#sleeper-face");H(r,{stageEl:t,getScale:i,onMove:(p,{dx:d,dy:h})=>{Math.hypot(d,h)>45&&!s&&(s=!0,o.playPop(),n("🎧 Headphones off! Now ring the alarm or tickle his nose!"))}}),l.onclick=()=>{if(!s){o.playSpark(),l.classList.remove("shake"),l.offsetWidth,l.classList.add("shake"),n("🔊 Alarm is ringing, but his headphones block everything!");return}u.textContent="😳",t.querySelector("#zzz-tag").textContent="AWAKE!",a()},H(c,{stageEl:t,getScale:i,onEnd:(p,{baseLeft:d,baseTop:h})=>{if(_(p,u,20)){if(!s){o.playBuzz(),n("😴 He is in deep sleep — remove the headphones first!"),p.style.left=`${d}px`,p.style.top=`${h}px`;return}u.textContent="😂",t.querySelector("#zzz-tag").textContent="HAHAHA!",a()}else p.style.left=`${d}px`,p.style.top=`${h}px`}})}},{id:6,tag:"Weather Trick",title:"Make It Rain!",prompt:"The poor sunflower is drying out! Make it rain to help it bloom.",hint:"Drag the two white clouds together so they merge into a dark storm cloud above the flower!",winLine:"Boom! Merged clouds turned into a refreshing rainstorm!",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=!1;t.innerHTML=`
        <div id="weather-sky" style="position:absolute; inset:0; background:linear-gradient(180deg,#bae6fd,#fef9c3); transition:background 0.4s;">
          <div style="position:absolute; right:26px; top:18px;">${ai}</div>
          <div id="c-left" class="prop-item" style="left:56px; top:32px; z-index:8;">${Je(!1)}</div>
          <div id="c-right" class="prop-item" style="left:255px; top:44px; z-index:8;">${Je(!1)}</div>
          <div id="storm" style="position:absolute; left:208px; top:24px; display:none; z-index:9;">${Je(!0)}</div>
          <div id="rain-drops" class="rain-stream" style="position:absolute; left:222px; top:104px; font-size:1.7rem; display:none; letter-spacing:10px; color:#0284c7;">💧💧💧</div>
          <div id="flower" style="position:absolute; left:222px; bottom:18px;">${li(!1)}</div>
          <button id="pot-tap" class="btn btn-sm" style="position:absolute; left:34px; bottom:26px;">🪴 Empty Can</button>
        </div>
      `;const r=t.querySelector("#c-left"),l=t.querySelector("#c-right"),c=t.querySelector("#storm"),u=t.querySelector("#rain-drops"),p=t.querySelector("#flower"),d=t.querySelector("#weather-sky");t.querySelector("#pot-tap").onclick=()=>{o.playBuzz(),n("🪴 Watering can is bone dry! Look up at the clouds.")};const h=()=>{s||_(r,l,-12)&&(s=!0,r.style.display="none",l.style.display="none",c.style.display="block",u.style.display="block",d.style.background="linear-gradient(180deg,#64748b,#cbd5e1)",p.innerHTML=li(!0),o.playSpark(),setTimeout(()=>a(),520))};[r,l].forEach(m=>H(m,{stageEl:t,getScale:i,onStart:()=>o.playTap(),onMove:h}))}},{id:7,tag:"Hidden Count",title:"Count All the Ducks!",prompt:"How many ducks are in the pond? Count every single one!",hint:"Not everything is visible at first! Drag the green bush aside to check behind it.",winLine:"Sharp eyes! 3 big ducks + 2 hidden ducklings = 5!",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;t.innerHTML=`
        <div style="position:absolute; left:36px; top:24px; width:468px; height:234px; background:linear-gradient(180deg,#bae6fd,#7dd3fc); border:4px solid #1e293b; border-radius:24px; overflow:hidden;">
          <div class="anim-pop-bob" style="position:absolute; left:32px; top:52px;">${qe(!1)}</div>
          <div class="anim-pop-bob" style="position:absolute; left:138px; top:114px;">${qe(!1)}</div>
          <div class="anim-pop-bob" style="position:absolute; left:352px; top:44px;">${qe(!1)}</div>
          <div style="position:absolute; left:232px; top:130px;">${qe(!0)}</div>
          <div style="position:absolute; left:284px; top:136px;">${qe(!0)}</div>
          <div id="duck-bush" class="prop-item" style="left:214px; top:102px; z-index:9;">${qt}</div>
        </div>
        <div style="position:absolute; left:40px; right:40px; bottom:24px; display:flex; justify-content:center; gap:14px;">
          ${[3,4,5,6].map(s=>`<button class="btn btn-gold duck-ans" data-n="${s}" style="width:86px; height:64px; font-size:1.35rem;">${s}</button>`).join("")}
        </div>
      `,H(t.querySelector("#duck-bush"),{stageEl:t,getScale:i,onStart:()=>o.playTap()}),t.querySelectorAll(".duck-ans").forEach(s=>{s.onclick=()=>{Number(s.dataset.n)===5?a():(o.playBuzz(),n("🦆 Try dragging the bush aside to see who is hiding!"))}})}},{id:8,tag:"Bridge Hack",title:"Cross the Broken Bridge!",prompt:"Get the red car safely across the canyon gap!",hint:'No wooden planks in sight? Drag the wooden "BRIDGE OUT" sign horizontally over the gap!',winLine:"Genius engineering! That warning sign held like a pro.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=!1;t.innerHTML=`
        <div style="position:absolute; left:0; top:220px; width:190px; height:180px; background:#64748b; border-top:6px solid #1e293b;"></div>
        <div style="position:absolute; right:0; top:220px; width:190px; height:180px; background:#64748b; border-top:6px solid #1e293b;"></div>
        <div id="gap-zone" style="position:absolute; left:190px; top:205px; width:160px; height:42px; border:3px dashed #94a3b8; border-radius:10px;"></div>

        <div id="plank-sign" class="prop-item" style="left:36px; top:70px; width:174px; height:40px; background:#f59e0b; border:3.5px solid #1e293b; border-radius:10px; box-shadow:0 4px 0 #1e293b; font-weight:900; font-size:0.86rem; color:#1e293b; z-index:9;">
          ⚠️ BRIDGE OUT
        </div>

        <div id="red-car" style="position:absolute; left:32px; top:160px; transition:left 0.7s ease-in-out;">${Fn}</div>
        <button id="drive-btn" class="btn btn-primary" style="position:absolute; right:36px; top:64px;">▶ DRIVE!</button>
      `;const r=t.querySelector("#plank-sign"),l=t.querySelector("#gap-zone"),c=t.querySelector("#red-car");H(r,{stageEl:t,getScale:i,onEnd:u=>{_(u,l,-4)&&(s=!0,u.style.left="184px",u.style.top="208px",o.playPop(),n("🪵 Sign locked across the canyon! Hit DRIVE!"))}}),t.querySelector("#drive-btn").onclick=()=>{if(!s){o.playBuzz(),n("💥 Too wide to jump! Use something sturdy to cover the gap.");return}o.playPop(),c.style.left="415px",setTimeout(()=>a(),750)}}},{id:9,tag:"Physics Trick",title:"Melt the Frozen Key!",prompt:"The golden key is frozen solid inside an ice block. Free it!",hint:"Pick up the lit Candle and hold it over the ice block until the ice completely melts!",winLine:"Hot thinking! Melted the ice and grabbed the treasure key.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=1,r=0;t.innerHTML=`
        <div id="ice-box" style="position:absolute; left:185px; top:74px; width:176px; height:176px; display:flex; align-items:center; justify-content:center;">
          <button id="free-key" class="btn btn-gold" style="font-size:2.6rem; width:96px; height:96px; border-radius:22px;">🗝️</button>
          <div id="ice-cover" style="position:absolute; inset:0; background:linear-gradient(135deg,#bae6fd,#38bdf8); opacity:0.93; border:5px solid #0284c7; border-radius:28px; display:flex; align-items:center; justify-content:center; font-size:3rem; box-shadow:inset 0 8px 0 rgba(255,255,255,0.65);">❄️</div>
        </div>

        <div id="candle" class="prop-item" style="left:58px; top:242px; background:#fef3c7; border:3.5px solid #1e293b; border-radius:20px; padding:6px 12px; box-shadow:0 4px 0 #1e293b; z-index:9;">${_n}</div>
      `;const l=t.querySelector("#ice-box"),c=t.querySelector("#ice-cover"),u=t.querySelector("#candle");H(u,{stageEl:t,getScale:i,onMove:p=>{if(_(p,l,8)&&s>0){const d=Date.now();d-r>75&&(r=d,s=Math.max(0,s-.16),c.style.opacity=String(s*.92),c.style.transform=`scale(${.4+s*.6})`,s===0&&(c.style.display="none",o.playPop(),n("💧 Ice melted! Tap the Golden Key!")))}}}),t.querySelector("#free-key").onclick=()=>{if(s>0){o.playBuzz(),n("🥶 Frozen solid! Melt the ice with heat first.");return}a()}}},{id:10,tag:"Material Test",title:"Spot the Real Diamond!",prompt:"Two of these 3 diamonds are cheap glass fakes. Find the unbreakable real one!",hint:"Real diamonds are the hardest mineral! Drag the Hammer onto each gem — fakes will shatter!",winLine:"Unbreakable sparkle! You proved which gem was 100% real.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e,s=1,r=[!1,!1,!1];t.innerHTML=`
        <div style="position:absolute; left:40px; right:40px; top:68px; display:flex; justify-content:space-around;">
          ${[0,1,2].map(u=>`
            <div class="gem-slot" data-i="${u}" style="width:124px; height:136px; background:#f8fafc; border:4px solid #1e293b; border-radius:22px; box-shadow:0 5px 0 #1e293b; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; cursor:pointer;">
              <span class="gem-ico">${We}</span>
              <span class="gem-lbl" style="font-size:0.78rem; font-weight:900; color:#475569;">Gem #${u+1}</span>
            </div>
          `).join("")}
        </div>

        <div id="hammer" class="prop-item" style="left:222px; top:242px; background:#fef08a; border:4px solid #1e293b; border-radius:20px; padding:6px 14px; box-shadow:0 5px 0 #1e293b; z-index:9;">${Un}</div>
      `;const l=t.querySelector("#hammer"),c=[...t.querySelectorAll(".gem-slot")];c.forEach(u=>{u.onclick=()=>{o.playBuzz(),n("🔨 Don’t guess visually! Test each gem with the Hammer.")}}),H(l,{stageEl:t,getScale:i,onEnd:(u,{baseLeft:p,baseTop:d})=>{c.forEach((h,m)=>{_(u,h,6)&&(m===s?(o.playClink(),h.style.background="#bbf7d0",h.querySelector(".gem-lbl").textContent="100% REAL!",a()):r[m]||(r[m]=!0,o.playBuzz(),h.style.background="#fee2e2",h.querySelector(".gem-ico").textContent="💥",h.querySelector(".gem-lbl").textContent="FAKE GLASS",n(`💥 Gem #${m+1} shattered! Try testing the others.`)))}),u.style.left=`${p}px`,u.style.top=`${d}px`}})}},{id:11,tag:"Day & Night",title:"Put the Owl to Sleep!",prompt:"Owls only sleep at night, and it is blazing noon outside!",hint:"Cover the bright Sun completely with the dark Raincloud so night falls!",winLine:"Sweet dreams! Covering the sun brought instant night.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=!1;t.innerHTML=`
        <div id="owl-sky" style="position:absolute; inset:0; background:linear-gradient(180deg,#7dd3fc,#fef9c3); transition:background 0.4s;">
          <div id="sun-orb" style="position:absolute; right:48px; top:28px;">${ai}</div>
          <div id="dark-cloud" class="prop-item" style="left:52px; top:40px; z-index:9;">${Je(!0)}</div>
          <div id="owl-bird" style="position:absolute; left:218px; top:195px;">${ri(!1)}</div>
          <div id="owl-msg" class="badge" style="position:absolute; left:175px; bottom:24px;">Wide Awake! 👀</div>
        </div>
      `;const r=t.querySelector("#sun-orb"),l=t.querySelector("#dark-cloud"),c=t.querySelector("#owl-sky"),u=t.querySelector("#owl-bird"),p=t.querySelector("#owl-msg");u.onclick=()=>{o.playBuzz(),n("☀️ Way too bright for an owl! Turn daytime into night.")},H(l,{stageEl:t,getScale:i,onMove:d=>{!s&&_(d,r,-4)&&(s=!0,c.style.background="linear-gradient(180deg,#0f172a,#1e293b)",u.innerHTML=ri(!0),p.textContent="Zzz... Fast Asleep! 😴",o.playPop(),setTimeout(()=>a(),480))}})}},{id:12,tag:"Outsmart Sports",title:"Score the Impossible Goal!",prompt:"The giant Goalkeeper covers 100% of the net. Score anyway!",hint:"Kick button gets blocked? Grab the Goalkeeper and drag him right out of the goalmouth!",winLine:"GOOOAL! Nobody said the goalie was glued to the net.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=!1;t.innerHTML=`
        <div id="goal-box" style="position:absolute; left:135px; top:34px; width:270px; height:128px; border:6px solid #1e293b; border-bottom:none; background:repeating-linear-gradient(45deg,#ffffff,#ffffff 12px,#e2e8f0 12px,#e2e8f0 14px);"></div>
        <div id="gk" class="prop-item" style="left:212px; top:66px; width:116px; height:94px; background:#ef4444; border:4px solid #1e293b; border-radius:18px; font-size:2.7rem; box-shadow:0 4px 0 #1e293b; z-index:9;">🧤</div>
        <div id="ball" style="position:absolute; left:245px; top:250px; font-size:3rem; transition:top 0.45s ease-out;">⚽</div>
        <button id="kick-btn" class="btn btn-primary" style="position:absolute; left:185px; bottom:20px; width:170px;">⚽ KICK BALL!</button>
      `;const r=t.querySelector("#goal-box"),l=t.querySelector("#gk"),c=t.querySelector("#ball");H(l,{stageEl:t,getScale:i,onMove:u=>{s=!_(u,r,-12)}}),t.querySelector("#kick-btn").onclick=()=>{if(!s){o.playBuzz(),n("🧤 Blocked! Move that massive Goalkeeper out of the way!");return}o.playPop(),c.style.top="82px",setTimeout(()=>a(),500)}}},{id:13,tag:"Care Trick",title:"Warm the Baby’s Milk!",prompt:"Feed the hungry baby, but the bottle is freezing cold!",hint:"Warm the Milk Bottle over the Campfire flame first, then drag the warm bottle to the Baby!",winLine:"Warm milk served! Happy smiling baby.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=!1;t.innerHTML=`
        <div id="baby" style="position:absolute; left:46px; top:112px; width:130px; height:140px; background:#fef3c7; border:4px solid #1e293b; border-radius:24px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px;">
          <span id="baby-face" style="font-size:3.5rem;">😭</span>
          <span id="baby-st" style="font-size:0.78rem; font-weight:900;">Hungry!</span>
        </div>

        <div id="fire" style="position:absolute; right:52px; top:56px; font-size:4rem;">🔥</div>

        <div id="milk" class="prop-item" style="left:235px; top:235px; background:#bae6fd; border:4px solid #1e293b; border-radius:18px; padding:10px 16px; display:flex; flex-direction:column; align-items:center; box-shadow:0 4px 0 #1e293b; z-index:9;">
          <span style="font-size:2.4rem;">🍼</span>
          <span id="milk-temp" style="font-size:0.74rem; font-weight:900; color:#0284c7;">❄️ COLD</span>
        </div>
      `;const r=t.querySelector("#baby"),l=t.querySelector("#fire"),c=t.querySelector("#milk"),u=t.querySelector("#milk-temp");H(c,{stageEl:t,getScale:i,onMove:p=>{!s&&_(p,l,6)&&(s=!0,p.style.background="#fef08a",u.style.color="#ca8a04",u.textContent="♨️ WARM!",o.playSpark(),n("♨️ Perfect temperature! Now feed the baby!"))},onEnd:(p,{baseLeft:d,baseTop:h})=>{if(_(p,r,10)){if(!s){o.playBuzz(),n("🥶 Too cold! Heat the bottle over the fire first."),p.style.left=`${d}px`,p.style.top=`${h}px`;return}t.querySelector("#baby-face").textContent="👶",t.querySelector("#baby-st").textContent="Yum! ❤️",a()}}})}},{id:14,tag:"Matchstick Flip",title:"Fix the Broken Equation!",prompt:'Make this equation true by moving ONE bar from "+" onto "6"!',hint:'Grab the glowing yellow bar on "+" to turn "6 + 4 = 4" into "8 - 4 = 4"!',winLine:"Sharp eyes! Turning + into - turns 6 into 8: 8 - 4 = 4!",mount(e){const{stage:t,getScale:i,sound:o,win:n}=e;let a=!1;t.innerHTML=`
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:24px; background:#065f46; border-radius:20px; margin:24px; border:6px solid #92400e;">
          <div id="target-six" style="position:relative; font-size:5.6rem; font-weight:900; color:#fef08a; padding:6px 18px; border:3px dashed rgba(255,255,255,0.28); border-radius:16px;">
            <span id="six-digit">6</span>
          </div>
          <div style="position:relative; width:74px; height:84px; display:flex; align-items:center; justify-content:center;">
            <div style="width:54px; height:12px; background:#fef08a; border-radius:6px;"></div>
            <div id="plus-stick" class="prop-item" style="left:31px; top:14px; width:14px; height:56px; background:#fde047; border:3px solid #1e293b; border-radius:8px; z-index:9;"></div>
          </div>
          <div style="font-size:5.6rem; font-weight:900; color:#fef08a;">4 = 4</div>
        </div>
      `;const s=t.querySelector("#plus-stick"),r=t.querySelector("#target-six"),l=t.querySelector("#six-digit");H(s,{stageEl:t,getScale:i,onEnd:c=>{!a&&_(c,r,10)&&(a=!0,c.style.display="none",l.textContent="8",o.playPop(),setTimeout(()=>n(),360))}})}},{id:15,tag:"X-Ray Inspector",title:"Catch the Lying Robot!",prompt:'All 3 robots claim "Battery 100%". Spot who is hiding an overloaded battery!',hint:"Drag the metal chest panels off each robot to inspect their real battery gauge!",winLine:"Busted! Robot B hid a dangerously overloaded 999% cell.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;t.innerHTML=`
        <div style="position:absolute; left:30px; right:30px; top:48px; display:flex; justify-content:space-around;">
          ${[{id:"A",gauge:"🔋 98%",bad:!1},{id:"B",gauge:"⚠️ 999%",bad:!0},{id:"C",gauge:"🔋 100%",bad:!1}].map((s,r)=>`
            <div style="position:relative; width:136px; height:246px; background:#e2e8f0; border:4px solid #1e293b; border-radius:22px; box-shadow:0 5px 0 #1e293b; display:flex; flex-direction:column; align-items:center; justify-content:space-between; padding:14px;">
              <span style="margin-top:-4px;">${Vn(s.id,s.bad?"#f43f5e":"#38bdf8")}</span>
              <span style="font-weight:900; font-size:0.84rem;">Bot ${s.id}</span>
              <button class="btn btn-sm rob-pick" data-bad="${s.bad}" style="width:100%; background:${s.bad?"#fecdd3":"#bbf7d0"};">${s.gauge}</button>
              <div class="prop-item rob-lid" style="left:16px; top:140px; width:96px; height:76px; background:#64748b; color:#ffffff; border:3px solid #1e293b; border-radius:14px; font-size:0.75rem; font-weight:900; z-index:9;">
                🔧 PANEL ${s.id}
              </div>
            </div>
          `).join("")}
        </div>
      `,t.querySelectorAll(".rob-lid").forEach(s=>H(s,{stageEl:t,getScale:i,onStart:()=>o.playTap()})),t.querySelectorAll(".rob-pick").forEach(s=>{s.onclick=()=>{s.dataset.bad==="true"?a():(o.playBuzz(),n("🔋 This robot’s battery is totally normal!"))}})}},{id:16,tag:"Number Size Trap",title:"Pop Smallest to Biggest!",prompt:"Tap the balloons strictly from SMALLEST number to BIGGEST number!",hint:"Ignore balloon size — read the actual numbers (2 → 5 → 9 → 14)!",winLine:"Did not fall for big-font deception! 2 → 5 → 9 → 14.",mount(e){const{stage:t,sound:i,toast:o,win:n}=e,a=[{val:2,scale:"3.4rem",color:"#bae6fd",x:70,y:80},{val:14,scale:"1.35rem",color:"#fecdd3",x:350,y:74},{val:9,scale:"2.6rem",color:"#fef08a",x:135,y:225},{val:5,scale:"1.85rem",color:"#bbf7d0",x:325,y:215}],s=[2,5,9,14];let r=0;t.innerHTML=a.map(l=>`
        <button class="btn bal-btn" data-v="${l.val}" style="position:absolute; left:${l.x}px; top:${l.y}px; width:108px; height:108px; border-radius:999px; background:${l.color}; font-size:${l.scale};">
          ${l.val}
        </button>
      `).join(""),t.querySelectorAll(".bal-btn").forEach(l=>{l.onclick=()=>{Number(l.dataset.v)===s[r]?(i.playPop(),l.style.visibility="hidden",r++,r===s.length&&n()):(i.playBuzz(),o("🎈 Wrong! Look at the numbers, not how huge the circle looks."))}})}},{id:17,tag:"Balance Twist",title:"Level the Seesaw!",prompt:"The giant Elephant crushes the seesaw down! Make the beam level.",hint:"Nothing in the weight tray matches an Elephant — just drag the Elephant straight off the seesaw!",winLine:"Problem solved! Empty seesaw balances effortlessly.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=!1;t.innerHTML=`
        <div id="beam-wrap" style="position:absolute; left:95px; top:175px; width:350px; height:18px; background:#f59e0b; border:4px solid #1e293b; border-radius:10px; transform:rotate(-13deg); transition:transform 0.35s ease;"></div>
        <div style="position:absolute; left:252px; top:188px; font-size:2.4rem;">🔺</div>
        <div id="ele" class="prop-item" style="left:98px; top:106px; z-index:9;">${Hi}</div>
        <div style="position:absolute; right:102px; top:112px;">${Gi}</div>
        <button id="wt-add" class="btn btn-sm" style="position:absolute; left:195px; bottom:24px;">⚖️ Add 1kg Weight</button>
      `;const r=t.querySelector("#beam-wrap"),l=t.querySelector("#ele");t.querySelector("#wt-add").onclick=()=>{o.playBuzz(),n("⚖️ 1kg against a 5,000kg Elephant?! Think outside the seesaw.")},H(l,{stageEl:t,getScale:i,onMove:c=>{!s&&!_(c,r,22)&&(s=!0,r.style.transform="rotate(0deg)",o.playPop(),setTimeout(()=>a(),380))}})}},{id:18,tag:"Hidden Control",title:"Escape the Jammed Lift!",prompt:"All floor buttons are broken! Find a way to call the Master Rescue Lift.",hint:'Pull off the yellow "OUT OF ORDER" warning plate at the bottom to expose the Master Switch!',winLine:"Rescue hatch unlocked! Always inspect behind warning signs.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;t.innerHTML=`
        <div style="position:absolute; left:155px; top:32px; width:230px; height:336px; background:#cbd5e1; border:5px solid #1e293b; border-radius:24px; box-shadow:0 7px 0 #1e293b; padding:18px; display:flex; flex-direction:column; align-items:center; gap:14px;">
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; width:100%;">
            ${[1,2,3,4,5,6].map(s=>`<button class="btn btn-sm dead-flr" style="height:46px;">${s}</button>`).join("")}
          </div>
          <button id="master-call" class="btn btn-primary" style="width:100%; height:64px; margin-top:26px;">🚨 MASTER LIFT</button>
        </div>

        <div id="ood-plate" class="prop-item" style="left:168px; top:250px; width:204px; height:84px; background:#fde047; border:4px solid #1e293b; border-radius:16px; box-shadow:0 5px 0 #1e293b; font-weight:900; font-size:0.95rem; color:#1e293b; z-index:9;">
          🚧 OUT OF ORDER
        </div>
      `,t.querySelectorAll(".dead-flr").forEach(s=>{s.onclick=()=>{o.playBuzz(),n("⚡ Floor buttons are dead! Look around the panel.")}}),H(t.querySelector("#ood-plate"),{stageEl:t,getScale:i,onStart:()=>o.playTap()}),t.querySelector("#master-call").onclick=()=>a()}},{id:19,tag:"Fix & Fill",title:"Save the Leaking Bowl!",prompt:"The goldfish bowl is cracked and leaking! Patch the leak before refilling.",hint:"Drag the Bandage (🩹) directly onto the crack first, THEN tap the Water Pitcher (🫗)!",winLine:"Splash saved! Patched the leak before pouring water.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=!1;t.innerHTML=`
        <div id="fish-bowl" style="position:absolute; left:175px; top:76px; width:190px; height:175px; border:5px solid #1e293b; border-radius:40px 40px 80px 80px; background:#e0f2fe; overflow:hidden; display:flex; align-items:center; justify-content:center;">
          <div id="water-lvl" style="position:absolute; left:0; right:0; bottom:0; height:24%; background:#38bdf8; transition:height 0.4s;"></div>
          <span style="position:relative; z-index:2;">${Wn}</span>
          <div id="bowl-crack" style="position:absolute; right:26px; bottom:24px; font-size:2rem; z-index:3;">⚡</div>
        </div>

        <div id="bandaid" class="prop-item" style="left:44px; top:112px; background:#ffffff; border:3.5px solid #1e293b; border-radius:16px; padding:10px 16px; font-size:2.3rem; box-shadow:0 4px 0 #1e293b; z-index:9;">🩹</div>
        <button id="pour-btn" class="btn btn-blue" style="position:absolute; left:165px; bottom:24px; width:210px;">🫗 Pour Fresh Water</button>
      `;const r=t.querySelector("#bowl-crack"),l=t.querySelector("#bandaid"),c=t.querySelector("#water-lvl");H(l,{stageEl:t,getScale:i,onEnd:u=>{!s&&_(u,r,12)&&(s=!0,r.textContent="🩹",u.style.display="none",o.playPop(),n("🩹 Crack sealed tight! Now pour the water!"))}}),t.querySelector("#pour-btn").onclick=()=>{if(!s){o.playBuzz(),n("💧 Water keeps leaking straight out of the crack!");return}o.playPop(),c.style.height="76%",setTimeout(()=>a(),460)}}},{id:20,tag:"Chapter Boss",title:"Boss: Mirror Clock!",prompt:"Looking into a wall MIRROR, a clock shows 3:30. Set the REAL clock time!",hint:"Mirror flips 12:00 horizontally → 12:00 minus 3:30 = 8:30!",winLine:"Chapter 1 Foundation Boss mastered! 8:30 is exact.",mount(e){const{stage:t,sound:i,toast:o,win:n}=e;let a=3,s=30;const r=(c,u)=>`${c}:${String(u).padStart(2,"0")}`;t.innerHTML=`
        <div style="position:absolute; inset:0; padding:18px; display:flex; align-items:center; justify-content:space-around;">
          <div style="background:#f8fafc; border:4px solid #1e293b; border-radius:20px; padding:14px 18px; text-align:center; box-shadow:0 5px 0 #1e293b;">
            <div style="font-size:0.78rem; font-weight:900; color:#64748b;">🪞 MIRROR REFLECTION</div>
            <div style="font-size:2.4rem; font-weight:900; color:#1e293b; margin-top:4px;">3:30</div>
          </div>

          <div style="background:#fef3c7; border:4px solid #1e293b; border-radius:20px; padding:16px 20px; display:flex; flex-direction:column; align-items:center; gap:10px; box-shadow:0 5px 0 #1e293b;">
            <div style="font-size:0.78rem; font-weight:900; color:#92400e;">REAL CLOCK TIME</div>
            <div id="mc-read" style="font-size:2.2rem; font-weight:900; color:#1e293b;">3:30</div>
            <div style="display:flex; gap:8px;">
              <button id="mc-hp" class="btn btn-gold btn-sm">+1 Hour</button>
              <button id="mc-mp" class="btn btn-blue btn-sm">+30 Min</button>
            </div>
            <button id="mc-go" class="btn btn-primary btn-sm" style="width:160px;">✓ Unlock Boss</button>
          </div>
        </div>
      `;const l=t.querySelector("#mc-read");t.querySelector("#mc-hp").onclick=()=>{a=a%12+1,i.playTap(),l.textContent=r(a,s)},t.querySelector("#mc-mp").onclick=()=>{s=(s+30)%60,i.playTap(),l.textContent=r(a,s)},t.querySelector("#mc-go").onclick=()=>{a===8&&s===30?n():(i.playBuzz(),o("🪞 Hint: Subtract the mirror time (3:30) from 12:00!"))}}},{...Ot(se(1021),1,21,1),id:21,title:"Ancient Grandma's Secret Tea"},{...Ut(se(1022),1,22),id:22,title:"Grandma's Locked Heirloom"},{...Ft(se(1023),1,23,1),id:23,title:"Ancient Grandma's Sacred Loom"},{..._t(se(1024),1,24,1),id:24,title:"Grandma's Temple Bell Ritual"},{...pt(se(1025),1,25),id:25,title:"Grandma's Three Proverb Chests"}],To=[{id:6,tag:"Wipe & Crack",title:"Open the Secret Safe!",prompt:"Find the hidden 4-digit PIN and unlock the steel vault.",hint:"Drag the Sponge back and forth across the dusty chalkboard on the left to reveal the code!",winLine:"Jackpot! Code 4829 was hiding right under the dust.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=1,r="";t.innerHTML=`
        <div id="chalkboard" style="position:absolute; left:28px; top:55px; width:210px; height:150px; background:#065f46; border:8px solid #92400e; border-radius:14px; box-shadow:0 5px 0 #1e293b; display:flex; flex-direction:column; align-items:center; justify-content:center; overflow:hidden;">
          <div style="font-size:0.78rem; color:#a7f3d0; font-weight:900;">SECRET PIN</div>
          <div style="font-size:2.3rem; font-weight:900; letter-spacing:4px; color:#fef08a;">4829</div>
          <div id="dust-layer" style="position:absolute; inset:0; background:radial-gradient(circle, #94a3b8 25%, #64748b 85%); display:flex; align-items:center; justify-content:center; color:#ffffff; font-size:0.9rem; font-weight:900;">
            ☁️ Thick Dust
          </div>
        </div>

        <div id="cloth" class="prop-item" style="left:90px; top:252px; font-size:2.5rem; background:#ffffff; border:3px solid #1e293b; border-radius:16px; padding:6px 14px; box-shadow:0 4px 0 #1e293b;">🧽</div>

        <div style="position:absolute; left:275px; top:42px; width:235px; height:322px; background:#cbd5e1; border:4px solid #1e293b; border-radius:20px; box-shadow:0 6px 0 #1e293b; padding:14px; display:flex; flex-direction:column; align-items:center; gap:10px;">
          <div style="font-weight:900; font-size:0.86rem; color:#334155;">VAULT LOCK</div>
          <div id="pin-display" style="width:100%; background:#0f172a; border:3px solid #1e293b; border-radius:12px; padding:8px; text-align:center; font-size:1.35rem; font-weight:900; letter-spacing:6px; color:#38bdf8;">----</div>
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; width:100%;">
            ${[1,2,3,4,5,6,7,8,9,"C",0,"OK"].map(h=>`<button class="safe-key" data-k="${h}">${h}</button>`).join("")}
          </div>
        </div>
      `;const l=t.querySelector("#dust-layer"),c=t.querySelector("#chalkboard"),u=t.querySelector("#cloth"),p=t.querySelector("#pin-display");let d=0;H(u,{stageEl:t,getScale:i,onMove:h=>{if(_(h,c,0)&&s>0){const m=Date.now();m-d>45&&(d=m,s=Math.max(0,s-.14),l.style.opacity=String(s),s===0&&(l.style.display="none",o.playPop(),n("✨ Code revealed: 4829! Punch it into the keypad.")))}}}),t.querySelectorAll(".safe-key").forEach(h=>{h.onclick=()=>{const m=h.dataset.k;if(o.playTap(),m==="C")r="";else if(m==="OK"){if(r==="4829"){a();return}o.playBuzz(),n("❌ Wrong PIN! Try wiping the dusty chalkboard."),r=""}else r.length<4&&(r+=m);p.textContent=r.padEnd(4,"-")}})}},{id:7,tag:"Rule Breaker",title:"Help the Tortoise Win!",prompt:"The Hare is 10x faster. Make the Tortoise cross the Finish Line first!",hint:"Nobody locked the Finish Flag! Drag the Finish Flag right in front of the Tortoise, then hit START RACE!",winLine:"Work smarter, not harder! Moving the finish line always works.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=!1;t.innerHTML=`
        <div style="position:absolute; left:24px; right:24px; top:92px; height:72px; background:#dcfce7; border:3px solid #1e293b; border-radius:16px;"></div>
        <div style="position:absolute; left:24px; right:24px; top:192px; height:72px; background:#dcfce7; border:3px solid #1e293b; border-radius:16px;"></div>

        <div id="finish-flag" class="prop-item" style="left:442px; top:82px; width:64px; height:192px; border-left:5px dashed #ef4444; display:flex; flex-direction:column; align-items:flex-start; padding-left:4px;">
          <span style="font-size:1.9rem;">🏁</span>
          <span style="font-size:0.7rem; font-weight:900; color:#1e293b; background:#fde047; border:2px solid #1e293b; padding:2px 6px; border-radius:8px;">FINISH</span>
        </div>

        <div id="hare" style="position:absolute; left:38px; top:94px; transition:left 0.68s ease-in;">${Nn}</div>
        <div id="tortoise" style="position:absolute; left:38px; top:200px; transition:left 1.05s linear;">${Gn}</div>

        <button id="race-go" class="btn btn-primary" style="position:absolute; left:185px; top:308px; width:170px;">
          🏁 START RACE!
        </button>
      `;const r=t.querySelector("#finish-flag"),l=t.querySelector("#hare"),c=t.querySelector("#tortoise"),u=t.querySelector("#race-go");H(r,{stageEl:t,getScale:i,lockY:!0}),u.onclick=()=>{if(s)return;s=!0,o.playTap();const p=parseFloat(r.style.left);if(p<=190&&p>=60){c.style.left=`${p+8}px`,l.style.left=`${Math.max(38,p-6)}px`,setTimeout(()=>a(),800);return}l.style.left=`${Math.min(445,p)}px`,c.style.left="130px",setTimeout(()=>{o.playBuzz(),n("🐇 Too slow! Can you drag the Finish Flag closer to the Tortoise?"),l.style.left="38px",c.style.left="38px",s=!1},900)}}},{id:8,tag:"Pure Logic",title:"Measure Exactly 4 Liters!",prompt:"Using a 5L Beaker and a 3L Beaker, get exactly 4L inside the 5L Beaker.",hint:"Fill 5L → Pour into 3L (2L left) → Empty 3L → Pour 2L into 3L → Fill 5L → Top up 3L = 4L!",winLine:"Sharp math! Classic water-jug puzzle solved cleanly.",mount(e){const{stage:t,sound:i,win:o}=e;let n=0,a=0;t.innerHTML=`
        <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:18px; padding:16px;">
          <div style="display:flex; gap:36px; align-items:flex-end;">
            <div style="display:flex; flex-direction:column; align-items:center; gap:10px;">
              <div style="width:110px; height:170px; border:4px solid #1e293b; border-top:none; border-radius:0 0 20px 20px; position:relative; overflow:hidden; background:#e0f2fe; box-shadow:0 5px 0 #1e293b;">
                <div id="fill-5" style="position:absolute; bottom:0; left:0; right:0; height:0%; background:linear-gradient(180deg, #38bdf8, #0284c7); transition:height 0.25s ease;"></div>
                <div id="label-5" style="position:relative; z-index:2; height:100%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:1.3rem; color:#1e293b;">0 / 5 L</div>
              </div>
              <div style="display:flex; gap:6px;">
                <button id="fill5-btn" class="btn btn-blue btn-sm">Fill</button>
                <button id="empty5-btn" class="btn btn-sm">Empty</button>
              </div>
            </div>

            <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:48px;">
              <button id="pour-5to3" class="btn btn-gold btn-sm">5L → 3L</button>
              <button id="pour-3to5" class="btn btn-gold btn-sm">3L → 5L</button>
            </div>

            <div style="display:flex; flex-direction:column; align-items:center; gap:10px;">
              <div style="width:90px; height:118px; border:4px solid #1e293b; border-top:none; border-radius:0 0 18px 18px; position:relative; overflow:hidden; background:#f3e8ff; box-shadow:0 5px 0 #1e293b;">
                <div id="fill-3" style="position:absolute; bottom:0; left:0; right:0; height:0%; background:linear-gradient(180deg, #c084fc, #7e22ce); transition:height 0.25s ease;"></div>
                <div id="label-3" style="position:relative; z-index:2; height:100%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:1.15rem; color:#1e293b;">0 / 3 L</div>
              </div>
              <div style="display:flex; gap:6px;">
                <button id="fill3-btn" class="btn btn-blue btn-sm">Fill</button>
                <button id="empty3-btn" class="btn btn-sm">Empty</button>
              </div>
            </div>
          </div>
        </div>
      `;const s=()=>{t.querySelector("#fill-5").style.height=`${n/5*100}%`,t.querySelector("#label-5").textContent=`${n} / 5 L`,t.querySelector("#fill-3").style.height=`${a/3*100}%`,t.querySelector("#label-3").textContent=`${a} / 3 L`,n===4&&o()};t.querySelector("#fill5-btn").onclick=()=>{i.playPop(),n=5,s()},t.querySelector("#empty5-btn").onclick=()=>{i.playTap(),n=0,s()},t.querySelector("#fill3-btn").onclick=()=>{i.playPop(),a=3,s()},t.querySelector("#empty3-btn").onclick=()=>{i.playTap(),a=0,s()},t.querySelector("#pour-5to3").onclick=()=>{const r=Math.min(n,3-a);n-=r,a+=r,i.playPop(),s()},t.querySelector("#pour-3to5").onclick=()=>{const r=Math.min(a,5-n);a-=r,n+=r,i.playPop(),s()}}},{id:9,tag:"Detective UV",title:"Spot the Fake Ghost!",prompt:"One ghost is a prankster in a bedsheet! Scan and expose the fake.",hint:"Drag the glowing UV Flashlight over each ghost to see what is hiding underneath!",winLine:"Unmasked! Real ghosts definitely do not wear sneakers.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;t.classList.add("scene-spooky");let s=!1;t.innerHTML=`
        <div class="ghost-wrap" id="g1" style="left:52px; top:70px;">
          ${gt}
          <div class="uv-reveal" id="uv1" style="color:#38bdf8;">✨ Real Spirit</div>
        </div>

        <div class="ghost-wrap" id="g2" style="left:212px; top:70px; animation-delay:0.4s;">
          ${gt}
          <div class="uv-reveal" id="uv2" style="color:#38bdf8;">✨ Real Spirit</div>
        </div>

        <div class="ghost-wrap" id="g3" style="left:372px; top:70px; animation-delay:0.8s;">
          ${gt}
          <div class="uv-reveal" id="uv3" style="color:#fde047;">👟 SNEAKERS!</div>
        </div>

        <div id="uv-torch" class="prop-item" style="left:222px; top:286px; background:#fde047; color:#1e293b; border:3px solid #1e293b; border-radius:999px; padding:8px 18px; font-size:1.3rem; font-weight:900; box-shadow:0 4px 0 #1e293b;">
          🔦 UV SCAN
        </div>
      `;const r=t.querySelector("#uv-torch"),l=t.querySelector("#g1"),c=t.querySelector("#g2"),u=t.querySelector("#g3");H(r,{stageEl:t,getScale:i,onMove:p=>{t.querySelector("#uv1").style.opacity=_(p,l,16)?"1":"0",t.querySelector("#uv2").style.opacity=_(p,c,16)?"1":"0";const d=_(p,u,16);t.querySelector("#uv3").style.opacity=d?"1":"0",d&&!s&&(s=!0,o.playPop(),n("👟 Sneakers spotted under the sheet! Tap that fake ghost!"))}}),l.onclick=()=>{o.playBuzz(),n("👻 Nope, that ghost is genuinely floating!")},c.onclick=()=>{o.playBuzz(),n("👻 That one is real too!")},u.onclick=()=>{if(!s){o.playBuzz(),n("🔦 Scan with the UV Flashlight first — no blind guessing!");return}a()}}},{id:10,tag:"Meta Finale",title:"Unlock the Boss Vault!",prompt:"There is NO key inside the room... or is it hiding on your screen?",hint:'Look at the top bar! Drag the golden 🔑 icon right off the "Hint" button and drop it onto the Vault keyhole!',winLine:"LEGENDARY! You broke the 4th wall and outsmarted every puzzle!",mount(e){const{stage:t,sound:i,toast:o,win:n,headerKeyEl:a}=e;t.innerHTML=`
        <div style="position:absolute; left:165px; top:38px;">
          ${jn}
        </div>
        <div id="keyhole" style="position:absolute; left:240px; top:125px; width:68px; height:68px; border-radius:999px; background:#0f172a; border:3.5px dashed #fde047; display:flex; align-items:center; justify-content:center; font-size:1.9rem; cursor:pointer;">
          🔒
        </div>
        <div style="position:absolute; left:100px; right:100px; bottom:24px; text-align:center; font-weight:900; font-size:0.92rem; color:#475569;">
          Search the whole screen carefully...
        </div>
      `;const s=t.querySelector("#keyhole");if(s.onclick=()=>{i.playBuzz(),o("🔒 Locked tight! Look closely at the buttons at the top of your screen...")},a){a.classList.add("active-meta-key");let r=!1,l=null;const c=d=>{d.preventDefault(),d.stopPropagation(),r=!0,i.playTap(),l=document.createElement("div"),l.textContent="🔑",l.style.position="fixed",l.style.fontSize="2.5rem",l.style.zIndex="9999",l.style.pointerEvents="none",l.style.left=`${d.clientX-20}px`,l.style.top=`${d.clientY-20}px`,l.style.filter="drop-shadow(0 4px 10px rgba(250,204,21,0.8))",document.body.appendChild(l),a.style.opacity="0.2"},u=d=>{!r||!l||(l.style.left=`${d.clientX-20}px`,l.style.top=`${d.clientY-20}px`)},p=()=>{if(r){if(r=!1,l){const d=l.getBoundingClientRect(),h=s.getBoundingClientRect(),m=!(d.right<h.left-14||d.left>h.right+14||d.bottom<h.top-14||d.top>h.bottom+14);if(l.remove(),l=null,m){s.textContent="🔓",s.style.borderColor="#4ade80",n();return}}a.style.opacity="1"}};return a.addEventListener("pointerdown",c),window.addEventListener("pointermove",u),window.addEventListener("pointerup",p),()=>{a.removeEventListener("pointerdown",c),window.removeEventListener("pointermove",u),window.removeEventListener("pointerup",p),a.classList.remove("active-meta-key"),a.style.opacity="1",l==null||l.remove()}}}}],Lo=[{id:11,tag:"Deduction",difficulty:"Hard",title:"Find the Heavy Fake Coin!",prompt:"One of these 8 gold coins is slightly heavier. Use only 2 weighings!",hint:"Compare 3 vs 3 first! If balanced, compare the remaining 2. If tilted, compare 1 vs 1 from the heavier group of 3!",winLine:"Pure logic! Classic 8-coin balance deduction solved in 2 weighings.",mount(e){const{stage:t,sound:i,toast:o,win:n}=e,a=6;let s=2,r=!1;const l={};t.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <!-- Balance Scale -->
          <div style="width:100%; display:flex; flex-direction:column; align-items:center; gap:8px;">
            <div id="scale-beam" style="width:400px; display:flex; justify-content:space-between; align-items:flex-end; transition:transform 0.35s ease;">
              <div id="pan-left" style="width:155px; min-height:66px; background:#fef3c7; border:3px solid #1e293b; border-radius:14px; padding:6px; display:flex; flex-wrap:wrap; gap:4px; justify-content:center; align-items:center;">
                <span style="font-size:0.74rem; font-weight:900; color:#92400e;">LEFT PAN</span>
              </div>
              <div id="pan-right" style="width:155px; min-height:66px; background:#fef3c7; border:3px solid #1e293b; border-radius:14px; padding:6px; display:flex; flex-wrap:wrap; gap:4px; justify-content:center; align-items:center;">
                <span style="font-size:0.74rem; font-weight:900; color:#92400e;">RIGHT PAN</span>
              </div>
            </div>
            <div style="width:18px; height:28px; background:#475569; border:2.5px solid #1e293b; border-radius:4px;"></div>
            <div id="scale-result" style="font-weight:900; font-size:0.86rem; color:#0284c7;">Tap coins below to place Left / Right</div>
          </div>

          <!-- Coin Tray -->
          <div id="coin-tray" style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            ${[1,2,3,4,5,6,7,8].map(f=>`<button class="coin-chip" data-c="${f}" style="width:52px; height:52px; border-radius:999px; background:#fbbf24; border:3px solid #1e293b; font-weight:900; font-size:1rem; cursor:pointer; box-shadow:0 3px 0 #1e293b;">#${f}</button>`).join("")}
          </div>

          <!-- Controls -->
          <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            <button id="btn-weigh" class="btn btn-primary btn-sm">⚖️ Weigh (2 left)</button>
            <button id="btn-clear-pans" class="btn btn-sm">Clear Pans</button>
            <button id="btn-accuse-mode" class="btn btn-gold btn-sm">🎯 Pick Fake Coin</button>
          </div>
        </div>
      `;const c=t.querySelector("#pan-left"),u=t.querySelector("#pan-right"),p=t.querySelector("#scale-beam"),d=t.querySelector("#scale-result"),h=t.querySelector("#btn-weigh"),m=t.querySelector("#btn-accuse-mode"),b=()=>{const f=Object.keys(l).filter(v=>l[v]==="L"),g=Object.keys(l).filter(v=>l[v]==="R");c.innerHTML=f.length?f.map(v=>`<span class="badge">#${v}</span>`).join(""):'<span style="font-size:0.74rem; font-weight:900; color:#92400e;">LEFT PAN</span>',u.innerHTML=g.length?g.map(v=>`<span class="badge">#${v}</span>`).join(""):'<span style="font-size:0.74rem; font-weight:900; color:#92400e;">RIGHT PAN</span>',t.querySelectorAll(".coin-chip").forEach(v=>{const k=v.dataset.c,w=l[k];v.style.background=r?"#fb7185":w==="L"?"#7dd3fc":w==="R"?"#c4b5fd":"#fbbf24",v.textContent=w&&!r?`#${k}(${w})`:`#${k}`})};t.querySelectorAll(".coin-chip").forEach(f=>{f.onclick=()=>{const g=Number(f.dataset.c);if(r){g===a?n():(i.playBuzz(),r=!1,m.textContent="🎯 Pick Fake Coin",o(`❌ Coin #${g} is genuine! Use the scale carefully.`),b());return}i.playClink();const v=l[g];l[g]=v?v==="L"?"R":null:"L",b()}}),t.querySelector("#btn-clear-pans").onclick=()=>{Object.keys(l).forEach(f=>delete l[f]),p.style.transform="rotate(0deg)",i.playTap(),b()},m.onclick=()=>{r=!r,i.playTap(),m.textContent=r?"⬅️ Back to Scale":"🎯 Pick Fake Coin",o(r?"🎯 Tap the coin you think is HEAVIER!":"Tap coins to assign Left or Right pan."),b()},h.onclick=()=>{if(s<=0){i.playBuzz(),o('⚖️ Out of weighings! Tap "Pick Fake Coin" to make your final call.');return}const f=Object.keys(l).filter(w=>l[w]==="L").map(Number),g=Object.keys(l).filter(w=>l[w]==="R").map(Number);if(f.length===0||g.length===0){i.playBuzz(),o("⚖️ Put at least 1 coin on BOTH pans!");return}s--,h.textContent=`⚖️ Weigh (${s} left)`,i.playClink();const v=f.reduce((w,L)=>w+(L===a?1.5:1),0),k=g.reduce((w,L)=>w+(L===a?1.5:1),0);v>k?(p.style.transform="rotate(-6deg)",d.textContent="⬅️ LEFT PAN IS HEAVIER!"):k>v?(p.style.transform="rotate(6deg)",d.textContent="➡️ RIGHT PAN IS HEAVIER!"):(p.style.transform="rotate(0deg)",d.textContent="⚖️ PERFECTLY BALANCED!")}}},{id:12,tag:"Code Logic",difficulty:"Hard",title:"Crack the Color Safe!",prompt:"Deduce the 3-digit RGB code from the scientist’s sticky notes.",hint:"Blue is even and between 2 & 6 → Blue = 4. Red + 4 = 7 → Red = 3. Green = 3 + 3 = 6!",winLine:"Code 3-4-6 cracked! Pure deductive reasoning.",mount(e){const{stage:t,sound:i,toast:o,win:n}=e,a=[0,0,0],s=[{name:"RED",bg:"#fecdd3",accent:"#e11d48"},{name:"BLUE",bg:"#bae6fd",accent:"#0284c7"},{name:"GREEN",bg:"#bbf7d0",accent:"#16a34a"}];t.innerHTML=`
        <div style="position:absolute; inset:0; padding:18px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; width:100%;">
            <div style="background:#fef08a; border:2.5px solid #1e293b; border-radius:12px; padding:10px; font-size:0.8rem; font-weight:800; box-shadow:0 3px 0 #1e293b;">
              📝 Clue 1:<br/><b>Red + Blue = 7</b>
            </div>
            <div style="background:#fef08a; border:2.5px solid #1e293b; border-radius:12px; padding:10px; font-size:0.8rem; font-weight:800; box-shadow:0 3px 0 #1e293b;">
              📝 Clue 2:<br/><b>Green = Red + 3</b>
            </div>
            <div style="background:#fef08a; border:2.5px solid #1e293b; border-radius:12px; padding:10px; font-size:0.8rem; font-weight:800; box-shadow:0 3px 0 #1e293b;">
              📝 Clue 3:<br/><b>Blue is even, 2 &lt; Blue &lt; 6</b>
            </div>
          </div>

          <div style="display:flex; gap:20px; align-items:center;">
            ${s.map((l,c)=>`
              <div style="background:${l.bg}; border:3px solid #1e293b; border-radius:18px; padding:12px 16px; display:flex; flex-direction:column; align-items:center; gap:6px; box-shadow:0 4px 0 #1e293b;">
                <span style="font-size:0.76rem; font-weight:900; color:${l.accent};">${l.name}</span>
                <button class="btn btn-sm dial-up" data-i="${c}">▲</button>
                <div id="dial-${c}" style="font-size:2rem; font-weight:900; width:44px; text-align:center;">0</div>
                <button class="btn btn-sm dial-dn" data-i="${c}">▼</button>
              </div>
            `).join("")}
          </div>

          <button id="unlock-rgb" class="btn btn-primary" style="width:210px;">🔓 Unlock Safe</button>
        </div>
      `;const r=()=>{a.forEach((l,c)=>{t.querySelector(`#dial-${c}`).textContent=String(l)})};t.querySelectorAll(".dial-up").forEach(l=>{l.onclick=()=>{const c=Number(l.dataset.i);a[c]=(a[c]+1)%10,i.playTap(),r()}}),t.querySelectorAll(".dial-dn").forEach(l=>{l.onclick=()=>{const c=Number(l.dataset.i);a[c]=(a[c]+9)%10,i.playTap(),r()}}),t.querySelector("#unlock-rgb").onclick=()=>{a[0]===3&&a[1]===4&&a[2]===6?n():(i.playBuzz(),o("❌ Wrong combination! Re-read all 3 sticky notes."))}}},{id:13,tag:"River Crossing",difficulty:"Hard",title:"Cross the River Safely!",prompt:"Carry Fox, Chicken & Corn across. Never leave Fox+Chicken or Chicken+Corn alone!",hint:"Step 1: Take Chicken → Return alone → Take Fox → Bring Chicken BACK! → Take Corn → Return alone → Take Chicken!",winLine:"Smooth sailing! Every passenger made it across intact.",mount(e){const{stage:t,sound:i,toast:o,win:n}=e,a={fox:"L",chicken:"L",corn:"L"};let s="L";const r=[{id:"fox",label:"🦊 Fox"},{id:"chicken",label:"🐔 Chicken"},{id:"corn",label:"🌽 Corn"}];t.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px; display:grid; grid-template-columns:130px 1fr 130px; gap:10px; align-items:stretch;">
          <div style="background:#dcfce7; border:3px solid #1e293b; border-radius:16px; padding:10px; display:flex; flex-direction:column; gap:8px; align-items:center;">
            <div style="font-weight:900; font-size:0.78rem;">LEFT BANK</div>
            <div id="bank-L" style="display:flex; flex-direction:column; gap:8px; width:100%;"></div>
          </div>

          <div style="background:linear-gradient(180deg,#7dd3fc,#38bdf8); border:3px solid #1e293b; border-radius:16px; padding:12px; display:flex; flex-direction:column; justify-content:space-between; align-items:center;">
            <div id="boat-pos" style="font-weight:900; font-size:0.84rem; background:#ffffff; border:2px solid #1e293b; padding:4px 10px; border-radius:999px;">Boat on LEFT</div>
            <div id="boat-slot" style="width:140px; min-height:92px; background:#b45309; border:3px solid #1e293b; border-radius:14px 14px 36px 36px; padding:10px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; color:#ffffff;">
              <span style="font-size:0.76rem; font-weight:800;">👨‍🌾 Farmer +</span>
              <div id="boat-cargo"></div>
            </div>
            <button id="btn-row" class="btn btn-gold btn-sm">🚣 Row Across</button>
          </div>

          <div style="background:#dcfce7; border:3px solid #1e293b; border-radius:16px; padding:10px; display:flex; flex-direction:column; gap:8px; align-items:center;">
            <div style="font-weight:900; font-size:0.78rem;">RIGHT BANK</div>
            <div id="bank-R" style="display:flex; flex-direction:column; gap:8px; width:100%;"></div>
          </div>
        </div>
      `;const l=()=>{const c=t.querySelector("#bank-L"),u=t.querySelector("#bank-R"),p=t.querySelector("#boat-cargo");t.querySelector("#boat-pos").textContent=`Boat on ${s==="L"?"LEFT ⬅️":"RIGHT ➡️"}`,c.innerHTML="",u.innerHTML="",p.innerHTML="";for(const d of r){const h=document.createElement("button");h.className="btn btn-sm",h.textContent=d.label,h.onclick=()=>{const m=a[d.id];if(m==="B"){a[d.id]=s,i.playTap(),l();return}if(m!==s){i.playBuzz(),o("🚣 Row the boat to that bank first!");return}if(Object.values(a).filter(f=>f==="B").length>=1){i.playBuzz(),o("⛵ Boat can only carry 1 passenger at a time!");return}a[d.id]="B",i.playPop(),l()},a[d.id]==="L"?c.appendChild(h):a[d.id]==="R"?u.appendChild(h):p.appendChild(h)}};t.querySelector("#btn-row").onclick=()=>{const c=s,u=Object.keys(a).filter(p=>a[p]===c);if(u.includes("fox")&&u.includes("chicken")){i.playBuzz(),o("🦊 Oh no! The Fox ate the Chicken on that bank!");return}if(u.includes("chicken")&&u.includes("corn")){i.playBuzz(),o("🐔 Oh no! The Chicken ate the Corn!");return}if(s=s==="L"?"R":"L",i.playPop(),s==="R"&&Object.keys(a).filter(p=>a[p]==="R"||a[p]==="B").length===3){Object.keys(a).forEach(p=>{a[p]==="B"&&(a[p]="R")}),l(),n();return}l()},l()}},{id:14,tag:"Crime Board",difficulty:"Hard",title:"Spot the 3 Lies!",prompt:"Inspect the room with the Magnifying Glass and tap the 3 clues proving he is lying!",hint:'Compare his 3 claims ("left at 8:00", "dry outside", "clean shoes") against the Clock, Umbrella, and Floor Prints!',winLine:"3/3 Lies Exposed! Detective instincts on point.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e,s=new Set;t.innerHTML=`
        <div style="position:absolute; left:18px; right:18px; top:14px; background:#fef08a; border:3px solid #1e293b; border-radius:14px; padding:8px 12px; font-size:0.78rem; font-weight:800;">
          🗣️ Suspect: <i>"I arrived at <b>8:00 PM</b>, it was <b>bone dry</b> outside, and my shoes are <b>spotless</b>!"</i>
        </div>

        <button class="clue-spot" data-id="clock" data-lie="1" style="left:45px; top:95px;">
          <div style="font-size:2.3rem;">🕰️</div>
          <div class="clue-reveal" id="cr-clock">9:45 PM!</div>
        </button>

        <button class="clue-spot" data-id="plant" data-lie="0" style="left:220px; top:95px;">
          <div style="font-size:2.3rem;">🪴</div>
          <div class="clue-reveal" id="cr-plant">Normal</div>
        </button>

        <button class="clue-spot" data-id="umbrella" data-lie="1" style="left:395px; top:95px;">
          <div style="font-size:2.3rem;">☂️</div>
          <div class="clue-reveal" id="cr-umbrella">Dripping Wet!</div>
        </button>

        <button class="clue-spot" data-id="cup" data-lie="0" style="left:85px; top:235px;">
          <div style="font-size:2.3rem;">☕</div>
          <div class="clue-reveal" id="cr-cup">Cold</div>
        </button>

        <button class="clue-spot" data-id="prints" data-lie="1" style="left:350px; top:235px;">
          <div style="font-size:2.3rem;">🥾</div>
          <div class="clue-reveal" id="cr-prints">Muddy Prints!</div>
        </button>

        <div id="mag" class="prop-item" style="left:240px; top:248px;">${On}</div>
      `;const r=t.querySelector("#mag"),l=[...t.querySelectorAll(".clue-spot")];H(r,{stageEl:t,getScale:i,onMove:c=>{l.forEach(u=>{_(c,u,8)&&(u.querySelector(".clue-reveal").style.opacity="1",u.dataset.inspected="1")})}}),l.forEach(c=>{c.onclick=()=>{if(c.dataset.inspected!=="1"){o.playBuzz(),n("🔍 Inspect items with the Magnifying Glass first!");return}c.dataset.lie==="1"?s.has(c.dataset.id)||(s.add(c.dataset.id),c.style.borderColor="#16a34a",c.style.background="#dcfce7",o.playPop(),n(`✅ Lie ${s.size}/3 exposed!`),s.size===3&&a()):(o.playBuzz(),n("❌ That matches his story — look for contradictions!"))}})}},{id:15,tag:"Meta Bomb",difficulty:"Hard",title:"Defuse the Impossible Bomb!",prompt:"Every wire triggers the blast! Stop the timer before it hits 0.",hint:'Do not cut ANY wire! Slide off the "BACK COVER" on the bomb and pull out the Battery!',winLine:"Boom avoided! No power = no explosion.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=15,r=!1,l=!1;t.innerHTML=`
        <div style="position:absolute; left:115px; top:48px; width:310px; height:305px; background:#334155; border:4px solid #1e293b; border-radius:24px; box-shadow:0 7px 0 #1e293b; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div id="bomb-clock" style="width:190px; background:#0f172a; border:3px solid #1e293b; border-radius:12px; padding:8px; text-align:center; font-size:2rem; font-weight:900; color:#fb7185; font-family:monospace;">
            00:15
          </div>

          <div style="display:flex; gap:16px;">
            <button class="btn btn-sm wire-btn" style="background:#fecdd3;">✂️ Red</button>
            <button class="btn btn-sm wire-btn" style="background:#bae6fd;">✂️ Blue</button>
            <button class="btn btn-sm wire-btn" style="background:#fef08a;">✂️ Yellow</button>
          </div>

          <div style="position:relative; width:170px; height:72px; background:#1e293b; border-radius:12px; display:flex; align-items:center; justify-content:center;">
            <div id="bomb-battery" class="prop-item" style="left:55px; top:14px; background:#4ade80; border:2.5px solid #1e293b; border-radius:8px; padding:4px 10px; font-weight:900; font-size:0.85rem;">🔋 9V</div>
            <div id="battery-cover" class="prop-item" style="left:0; top:0; width:170px; height:72px; background:#64748b; border:3px solid #1e293b; border-radius:12px; color:#ffffff; font-weight:900; font-size:0.8rem;">
              BACK COVER (Slide)
            </div>
          </div>
        </div>
      `;const c=t.querySelector("#bomb-clock"),u=t.querySelector("#battery-cover"),p=t.querySelector("#bomb-battery"),d=setInterval(()=>{l||(s--,c.textContent=`00:${String(s).padStart(2,"0")}`,s<=0&&(o.playBuzz(),n("💥 Time up! Timer reset — think fast, skip the wires!"),s=15))},1e3);return t.querySelectorAll(".wire-btn").forEach(h=>{h.onclick=()=>{o.playSpark(),n("💥 Trap wire! Timer reset! Look somewhere else on the bomb."),s=15}}),H(u,{stageEl:t,getScale:i,onMove:(h,{dx:m,dy:b})=>{Math.hypot(m,b)>45&&!r&&(r=!0,o.playPop(),n("🔋 Battery exposed! Pull the 9V Battery right out!"))}}),H(p,{stageEl:t,getScale:i,onMove:(h,{dx:m,dy:b})=>{r&&Math.hypot(m,b)>55&&!l&&(l=!0,clearInterval(d),c.textContent="DEAD",c.style.color="#4ade80",a())}}),()=>{l=!0,clearInterval(d)}}}],Mo=[{id:16,tag:"Master Grid",difficulty:"Master",title:"Lights Out Security Panel!",prompt:"Tapping a tile flips it AND its neighbors. Turn ALL 9 nodes Green!",hint:"From this exact pattern, tap Top-Left (1,1), Middle-Right (2,3), and Bottom-Left (3,1)!",winLine:"Security grid bypassed! 3-move Lights-Out mastery.",mount(e){const{stage:t,sound:i,win:o}=e,n=[[0,0,0],[1,0,0],[0,0,0]];t.innerHTML=`
        <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px;">
          <div id="lights-grid" style="display:grid; grid-template-columns:repeat(3, 86px); gap:10px;"></div>
        </div>
      `;const a=t.querySelector("#lights-grid"),s=(l,c)=>{l>=0&&l<3&&c>=0&&c<3&&(n[l][c]=n[l][c]?0:1)},r=()=>{a.innerHTML="";let l=!0;for(let c=0;c<3;c++)for(let u=0;u<3;u++){const p=n[c][u]===1;p||(l=!1);const d=document.createElement("button");d.className="btn",d.style.height="82px",d.style.fontSize="1.5rem",d.style.background=p?"#4ade80":"#fb7185",d.textContent=p?"🟢":"🔴",d.onclick=()=>{i.playTap(),s(c,u),s(c-1,u),s(c+1,u),s(c,u-1),s(c,u+1),r()},a.appendChild(d)}l&&o()};r()}},{id:17,tag:"Alchemy Logic",difficulty:"Master",title:"Order the Antidote Potions!",prompt:"Place all 4 potions into Slots 1–4 following every clue.",hint:"Red = Slot 4. Blue is directly left of Gold (neither end for Gold), and Green cannot touch Red → Green, Blue, Gold, Red!",winLine:"Alchemist Master! Exact sequence: Green → Blue → Gold → Red.",mount(e){const{stage:t,sound:i,toast:o,win:n}=e,a=[null,null,null,null];let s=null;const r=[{id:"green",color:"#22c55e",label:"GRN"},{id:"blue",color:"#38bdf8",label:"BLU"},{id:"gold",color:"#facc15",label:"GLD"},{id:"red",color:"#ef4444",label:"RED"}];t.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="background:#fef08a; border:2.5px solid #1e293b; border-radius:14px; padding:10px 14px; font-size:0.78rem; font-weight:800; line-height:1.45; width:100%;">
            • <b>Red</b> is in Slot 4. &nbsp;• <b>Gold</b> is NOT in Slot 1 or 4.<br/>
            • <b>Blue</b> is immediately left of <b>Gold</b>. &nbsp;• <b>Green</b> is NOT next to Red.
          </div>

          <div id="potion-slots" style="display:flex; gap:14px;">
            ${[0,1,2,3].map(c=>`
              <button class="potion-slot" data-s="${c}" style="width:88px; height:102px; background:#ffffff; border:3px dashed #1e293b; border-radius:16px; display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer;">
                <span style="font-size:0.74rem; font-weight:900; color:#64748b;">Slot ${c+1}</span>
              </button>
            `).join("")}
          </div>

          <div id="potion-tray" style="display:flex; gap:14px;"></div>
          <button id="check-potions" class="btn btn-primary btn-sm">🧪 Brew Formula</button>
        </div>
      `;const l=()=>{const c=t.querySelector("#potion-tray");c.innerHTML="",r.forEach(u=>{const p=a.includes(u.id),d=document.createElement("button");d.className="btn btn-sm",d.style.padding="6px 10px",d.style.opacity=p?"0.35":"1",d.style.outline=s===u.id?"3px solid #0284c7":"none",d.disabled=p,d.innerHTML=nt(u.color,u.label),d.onclick=()=>{i.playTap(),s=u.id,l()},c.appendChild(d)}),t.querySelectorAll(".potion-slot").forEach(u=>{const p=Number(u.dataset.s),d=a[p];if(d){const h=r.find(m=>m.id===d);u.innerHTML=nt(h.color,h.label)}else u.innerHTML=`<span style="font-size:0.74rem; font-weight:900; color:#64748b;">Slot ${p+1}</span>`;u.onclick=()=>{if(d&&!s){a[p]=null,i.playTap(),l();return}s&&(a[p]=s,s=null,i.playPop(),l())}})};t.querySelector("#check-potions").onclick=()=>{if(a.includes(null)){i.playBuzz(),o("🧪 Fill all 4 slots first! Tap a bottle, then tap a slot.");return}a[0]==="green"&&a[1]==="blue"&&a[2]==="gold"&&a[3]==="red"?n():(i.playBuzz(),o("❌ Poison! Check every clue again (tap a slot to remove)."))},l()}},{id:18,tag:"Stealth Puzzle",difficulty:"Master",title:"Bypass the Laser Vault!",prompt:"Grab the Ruby Jewel without triggering the alarm lasers!",hint:"Something suspicious is hanging on the wall! Slide the Painting aside to find the Power Breaker!",winLine:"Smooth heist! Always check behind wall art.",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e;let s=!0;t.innerHTML=`
        <div style="position:absolute; left:60px; top:85px; width:130px; height:120px; background:#e2e8f0; border:3px solid #1e293b; border-radius:14px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px;">
          <span style="font-size:0.72rem; font-weight:900;">LASER POWER</span>
          <button id="breaker-btn" class="btn btn-sm" style="background:#ef4444; color:#ffffff;">ON</button>
        </div>

        <div id="painting" class="prop-item" style="left:50px; top:76px; width:150px; height:138px; background:#fef3c7; border:6px solid #92400e; border-radius:10px; box-shadow:0 5px 0 #1e293b; flex-direction:column;">
          <span style="font-size:2.4rem;">🖼️</span>
          <span style="font-size:0.74rem; font-weight:900; color:#78350f;">Mona Cat</span>
        </div>

        <div id="laser-grid" style="position:absolute; left:290px; top:55px; width:205px; height:270px; border:3px solid #1e293b; border-radius:18px; background:#0f172a; display:flex; align-items:center; justify-content:center;">
          <button id="ruby-btn" style="background:transparent; border:none; font-size:3.6rem; cursor:pointer;">💎</button>
          <div id="laser-beams" style="position:absolute; inset:0; pointer-events:none; display:flex; flex-direction:column; justify-content:space-evenly; padding:18px;">
            <div style="height:5px; background:#f43f5e; box-shadow:0 0 12px #f43f5e;"></div>
            <div style="height:5px; background:#f43f5e; box-shadow:0 0 12px #f43f5e;"></div>
            <div style="height:5px; background:#f43f5e; box-shadow:0 0 12px #f43f5e;"></div>
          </div>
        </div>
      `,H(t.querySelector("#painting"),{stageEl:t,getScale:i});const r=t.querySelector("#breaker-btn");r.onclick=()=>{s=!1,o.playPop(),r.textContent="OFF",r.style.background="#4ade80",r.style.color="#052e16",t.querySelector("#laser-beams").style.display="none",n("🔌 Lasers powered down! Grab the diamond!")},t.querySelector("#ruby-btn").onclick=()=>{if(s){o.playBuzz(),n("🚨 ALARM! You cannot reach past active lasers!");return}a()}}},{id:19,tag:"Paradox Logic",difficulty:"Master",title:"The Two Guards Riddle!",prompt:"One guard ALWAYS tells the truth, one ALWAYS lies. Ask 1 question, then pick the Safe Door!",hint:'Ask "Which door would the OTHER guard say is SAFE?" Both guards will point to the TRAP door — so pick the opposite!',winLine:"Master logician! Double-negation always exposes the truth.",mount(e){const{stage:t,sound:i,toast:o,win:n}=e;let a=!1,s="L";t.innerHTML=`
        <div style="position:absolute; inset:0; padding:14px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:flex; gap:36px;">
            <button id="door-A" class="btn" style="width:120px; height:84px; background:#fed7aa; flex-direction:column;">
              🚪 <b>Door A</b>
            </button>
            <button id="door-B" class="btn" style="width:120px; height:84px; background:#fed7aa; flex-direction:column;">
              🚪 <b>Door B</b>
            </button>
          </div>

          <div style="display:flex; gap:24px; align-items:center;">
            <button id="g-left" class="btn btn-blue btn-sm">🛡️ Guard 1 (Selected)</button>
            <button id="g-right" class="btn btn-sm">🛡️ Guard 2</button>
          </div>

          <div id="guard-reply" style="width:100%; min-height:46px; background:#e0f2fe; border:2.5px solid #1e293b; border-radius:12px; padding:8px 12px; font-weight:800; font-size:0.86rem; text-align:center;">
            Select a guard and ask 1 question below:
          </div>

          <div style="display:flex; flex-direction:column; gap:6px; width:100%;">
            <button class="btn btn-sm q-btn" data-q="1">"Are you the truth-teller?"</button>
            <button class="btn btn-sm q-btn" data-q="2">"Is Door A safe?"</button>
            <button class="btn btn-gold btn-sm q-btn" data-q="3">"Which door would the OTHER guard say is SAFE?"</button>
          </div>
        </div>
      `;const r=t.querySelector("#g-left"),l=t.querySelector("#g-right"),c=t.querySelector("#guard-reply");r.onclick=()=>{s="L",r.className="btn btn-blue btn-sm",r.textContent="🛡️ Guard 1 (Selected)",l.className="btn btn-sm",l.textContent="🛡️ Guard 2"},l.onclick=()=>{s="R",l.className="btn btn-blue btn-sm",l.textContent="🛡️ Guard 2 (Selected)",r.className="btn btn-sm",r.textContent="🛡️ Guard 1"},t.querySelectorAll(".q-btn").forEach(u=>{u.onclick=()=>{if(a){i.playBuzz(),o("☝️ Only 1 question allowed! Choose a door above.");return}a=!0,i.playPop();const p=u.dataset.q,d=s==="L"?"Guard 1":"Guard 2";p==="1"?c.textContent=`${d}: "Yes, of course I always tell the truth!"`:p==="2"?c.textContent=s==="L"?`${d}: "No, Door A is NOT safe."`:`${d}: "Yes, Door A is 100% safe!"`:c.textContent=`${d}: "The other guard would definitely say Door A is SAFE!"`}}),t.querySelector("#door-A").onclick=()=>{i.playBuzz(),o("🕳️ Trap Door! Resetting level — think about that 3rd question!"),a=!1,c.textContent="Trap hit! Ask 1 question again and deduce wisely:"},t.querySelector("#door-B").onclick=()=>{if(!a){i.playBuzz(),o("🗣️ Ask 1 question first — no guessing!");return}n()}}},{id:20,tag:"Grandmaster Boss",difficulty:"Master",title:"The Grandmaster Paradox!",prompt:"Uncover the secret UV switch, decode the wall runes, and open the Master Chest!",hint:'Drag the heavy "FINAL BOSS" plaque aside → press the UV Switch → match the 3 glowing symbols (★ ▲ ◆) on the chest!',winLine:"GRANDMASTER! You conquered all 20 levels of OUTSMART!",mount(e){const{stage:t,getScale:i,sound:o,toast:n,win:a}=e,s=["●","★","▲","◆","■"],r=[0,0,0];let l=!1;t.innerHTML=`
        <div style="position:absolute; left:36px; top:38px; width:160px; height:90px; background:#e2e8f0; border:3px solid #1e293b; border-radius:14px; display:flex; align-items:center; justify-content:center;">
          <button id="uv-power" class="btn btn-sm" style="background:#a855f7; color:#ffffff;">⚡ UV LIGHT</button>
        </div>

        <div id="boss-plaque" class="prop-item" style="left:28px; top:30px; width:176px; height:106px; background:#facc15; border:4px solid #1e293b; border-radius:16px; box-shadow:0 5px 0 #1e293b; font-weight:900; font-size:1rem;">
          👑 FINAL BOSS
        </div>

        <div id="secret-wall" style="position:absolute; left:240px; top:32px; width:266px; height:104px; background:#0f172a; border:4px solid #1e293b; border-radius:16px; display:flex; align-items:center; justify-content:center; font-size:2.1rem; letter-spacing:14px; color:#1e293b;">
          <span id="uv-runes" style="opacity:0.06; color:#38bdf8; text-shadow:0 0 16px #38bdf8;">★ ▲ ◆</span>
        </div>

        <div style="position:absolute; left:80px; right:80px; bottom:24px; background:#cbd5e1; border:4px solid #1e293b; border-radius:20px; box-shadow:0 6px 0 #1e293b; padding:16px; display:flex; flex-direction:column; align-items:center; gap:12px;">
          <div style="display:flex; gap:16px;">
            ${[0,1,2].map(c=>`<button class="btn rune-dial" data-i="${c}" style="width:74px; height:64px; font-size:1.7rem;">●</button>`).join("")}
          </div>
          <button id="open-boss-chest" class="btn btn-primary" style="width:220px;">👑 Open Grandmaster Chest</button>
        </div>
      `,H(t.querySelector("#boss-plaque"),{stageEl:t,getScale:i}),t.querySelector("#uv-power").onclick=()=>{l=!0,o.playPop(),t.querySelector("#uv-runes").style.opacity="1",n("🔮 UV Runes revealed on the dark panel!")},t.querySelectorAll(".rune-dial").forEach(c=>{c.onclick=()=>{const u=Number(c.dataset.i);r[u]=(r[u]+1)%s.length,c.textContent=s[r[u]],o.playTap()}}),t.querySelector("#open-boss-chest").onclick=()=>{if(!l){o.playBuzz(),n("🔍 Find the UV Light switch hidden on the screen first!");return}s[r[0]]==="★"&&s[r[1]]==="▲"&&s[r[2]]==="◆"?a():(o.playBuzz(),n("❌ Wrong rune combo! Match ★ ▲ ◆."))}}}];function sn(e,t){return e===1?t<=180?1:2:e===2?t<=250?2:3:e===3?t<=250?3:4:t<=200?4:5}function Bo(e){return e<=1?"Easy":e===2?"Medium":e===3?"Hard":"Master"}function an(e,t,i,o){const n=o<=1?2:o>=4?4:3,a=o<=1?2:o===2?3:o===3?4:5,s=Array.from({length:n},()=>Array(n).fill(1)),r=[],l=(d,h)=>{d>=0&&d<n&&h>=0&&h<n&&(s[d][h]=s[d][h]?0:1)},c=(d,h)=>{l(d,h),l(d-1,h),l(d+1,h),l(d,h-1),l(d,h+1)},u=[];for(let d=0;d<n;d++)for(let h=0;h<n;h++)u.push([d,h]);const p=N(e,u).slice(0,Math.min(a,u.length));for(const[d,h]of p)c(d,h),r.push(`(${d+1},${h+1})`);return s.every(d=>d.every(h=>h===1))&&(c(0,0),r.push("(1,1)")),{tag:"Security Grid",title:`Node Matrix #${i}`,prompt:`Tapping a node flips it and its neighbors. Turn all ${n*n} LEDs Green!`,hint:`Tap these coordinates (row,col) in any order: ${r.join(", ")}`,winLine:`Matrix synced! Cleared in ${a}-step logic.`,mount(d){const{stage:h,sound:m,win:b}=d,f=s.map(T=>[...T]),g=n===2?105:n===4?66:82,v=n===2?"96px":n===4?"62px":"78px";h.innerHTML=`
        <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px;">
          <div id="lo-grid" style="display:grid; grid-template-columns:repeat(${n}, ${g}px); gap:8px;"></div>
        </div>
      `;const k=h.querySelector("#lo-grid"),w=(T,E)=>{T>=0&&T<n&&E>=0&&E<n&&(f[T][E]=f[T][E]?0:1)},L=()=>{k.innerHTML="";let T=!0;for(let E=0;E<n;E++)for(let S=0;S<n;S++){const C=f[E][S]===1;C||(T=!1);const B=document.createElement("button");B.className="btn",B.style.height=v,B.style.padding="4px",B.style.background=C?"#dcfce7":"#ffe4e6",B.innerHTML=Yn(C),B.onclick=()=>{m.playTap(),w(E,S),w(E-1,S),w(E+1,S),w(E,S-1),w(E,S+1),L()},k.appendChild(B)}T&&b()};L()}}}function Ao(e,t,i,o){const n=o<=1?4:o===2?6:o===3?8:o===4?10:12,a=n<=4||n<=9?2:3,s=z(e,1,n);return{tag:"Balance Scale",title:`Heavier Coin #${i}`,prompt:`One of ${n} coins is heavier! Find it using at most ${a} weighings.`,hint:`Split into 3 roughly equal groups! Weigh two equal groups first to eliminate 2/3 of the coins. (Spoiler: Coin #${s})`,winLine:`Sharp deduction! Coin #${s} was the heavier fake.`,mount(r){const{stage:l,sound:c,toast:u,win:p}=r;let d=a,h=!1;const m={};l.innerHTML=`
        <div style="position:absolute; inset:0; padding:14px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="width:100%; display:flex; flex-direction:column; align-items:center; gap:6px;">
            <div id="sc-beam" style="width:410px; display:flex; justify-content:space-between; transition:transform 0.3s ease;">
              <div id="sc-L" style="width:165px; min-height:60px; background:#fef3c7; border:3px solid #1e293b; border-radius:14px; padding:5px; display:flex; flex-wrap:wrap; gap:4px; justify-content:center; align-items:center;"></div>
              <div id="sc-R" style="width:165px; min-height:60px; background:#fef3c7; border:3px solid #1e293b; border-radius:14px; padding:5px; display:flex; flex-wrap:wrap; gap:4px; justify-content:center; align-items:center;"></div>
            </div>
            <div id="sc-res" style="font-weight:900; font-size:0.85rem; color:#0284c7;">Tap coins to place Left / Right</div>
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center; max-width:440px;">
            ${Array.from({length:n},(T,E)=>E+1).map(T=>`<button class="coin-chip" data-c="${T}" title="Coin #${T}" style="width:50px; height:50px; padding:0; border:none; background:transparent; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; filter:drop-shadow(0 3px 0 #1e293b); transition:transform 0.12s ease;">${Xe(`#${T}`,"default",46)}</button>`).join("")}
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button id="sc-weigh" class="btn btn-primary btn-sm">⚖️ Weigh (${d} left)</button>
            <button id="sc-clr" class="btn btn-sm">Clear</button>
            <button id="sc-pick" class="btn btn-gold btn-sm">🎯 Pick Fake</button>
          </div>
        </div>
      `;const b=l.querySelector("#sc-L"),f=l.querySelector("#sc-R"),g=l.querySelector("#sc-beam"),v=l.querySelector("#sc-res"),k=l.querySelector("#sc-weigh"),w=l.querySelector("#sc-pick"),L=()=>{const T=Object.keys(m).filter(S=>m[S]==="L"),E=Object.keys(m).filter(S=>m[S]==="R");b.innerHTML=T.length?T.map(S=>`<span style="display:inline-flex;">${Xe(`#${S}`,"L",30)}</span>`).join(""):'<span style="font-size:0.72rem;font-weight:900;color:#92400e;">LEFT</span>',f.innerHTML=E.length?E.map(S=>`<span style="display:inline-flex;">${Xe(`#${S}`,"R",30)}</span>`).join(""):'<span style="font-size:0.72rem;font-weight:900;color:#92400e;">RIGHT</span>',l.querySelectorAll(".coin-chip").forEach(S=>{const C=S.dataset.c,B=m[C],I=h?"pick":B==="L"?"L":B==="R"?"R":"default",F=B&&!h?`#${C}${B}`:`#${C}`;S.innerHTML=Xe(F,I,46),S.style.transform=B?"translateY(-3px) scale(1.04)":""})};l.querySelectorAll(".coin-chip").forEach(T=>{T.onclick=()=>{const E=Number(T.dataset.c);if(h){E===s?p():(c.playBuzz(),h=!1,w.textContent="🎯 Pick Fake",u(`❌ Coin #${E} is real! Try weighing again.`),L());return}c.playClink(),m[E]=m[E]?m[E]==="L"?"R":null:"L",L()}}),l.querySelector("#sc-clr").onclick=()=>{Object.keys(m).forEach(T=>delete m[T]),g.style.transform="rotate(0deg)",c.playTap(),L()},w.onclick=()=>{h=!h,c.playTap(),w.textContent=h?"⬅️ Scale Mode":"🎯 Pick Fake",u(h?"🎯 Tap the heavier coin!":"Assign coins to pans."),L()},k.onclick=()=>{if(d<=0){c.playBuzz(),u('⚖️ No weighings left! Tap "Pick Fake".');return}const T=Object.keys(m).filter(B=>m[B]==="L").map(Number),E=Object.keys(m).filter(B=>m[B]==="R").map(Number);if(!T.length||!E.length){c.playBuzz(),u("⚖️ Put coins on BOTH pans!");return}d--,k.textContent=`⚖️ Weigh (${d} left)`,c.playClink();const S=T.reduce((B,I)=>B+(I===s?1.5:1),0),C=E.reduce((B,I)=>B+(I===s?1.5:1),0);S>C?(g.style.transform="rotate(-6deg)",v.textContent="⬅️ LEFT IS HEAVIER!"):C>S?(g.style.transform="rotate(6deg)",v.textContent="➡️ RIGHT IS HEAVIER!"):(g.style.transform="rotate(0deg)",v.textContent="⚖️ BALANCED!")},L()}}}function ln(e,t,i,o){const n=z(e,1,7),a=z(e,1,8),s=z(e,1,9),r=`Blue = ${a}`,l=`Red + Blue = ${n+a}`,c=o>=3?`Green × 2 + Red = ${s*2+n}`:`Green + Red = ${s+n}`;return{tag:"Code Deduction",title:`Safe Lock #${i}`,prompt:"Crack the 3-digit combination from the clues!",hint:`Start with Blue = ${a}, then Red = ${n}, and Green = ${s} → Code ${n}-${a}-${s}.`,winLine:`Vault opened! Code ${n}-${a}-${s} deduced.`,mount(u){const{stage:p,sound:d,toast:h,win:m}=u,b=[0,0,0],f=[{name:"RED",bg:"#fecdd3",accent:"#e11d48"},{name:"BLUE",bg:"#bae6fd",accent:"#0284c7"},{name:"GREEN",bg:"#bbf7d0",accent:"#16a34a"}];p.innerHTML=`
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; width:100%;">
            ${[r,l,c].map((v,k)=>`<div style="background:#fef08a; border:2.5px solid #1e293b; border-radius:12px; padding:10px; font-size:0.8rem; font-weight:800; box-shadow:0 3px 0 #1e293b;">📝 Clue ${k+1}:<br/><b>${v}</b></div>`).join("")}
          </div>

          <div style="display:flex; gap:18px; align-items:center;">
            ${f.map((v,k)=>`
              <div style="background:${v.bg}; border:3px solid #1e293b; border-radius:18px; padding:10px 14px; display:flex; flex-direction:column; align-items:center; gap:5px; box-shadow:0 4px 0 #1e293b;">
                <span style="font-size:0.74rem; font-weight:900; color:${v.accent};">${v.name}</span>
                <button class="btn btn-sm d-up" data-i="${k}">▲</button>
                <div id="d-${k}" style="font-size:1.9rem; font-weight:900; width:40px; text-align:center;">0</div>
                <button class="btn btn-sm d-dn" data-i="${k}">▼</button>
              </div>
            `).join("")}
          </div>

          <button id="d-go" class="btn btn-primary" style="width:200px;">🔓 Unlock Safe</button>
        </div>
      `;const g=()=>b.forEach((v,k)=>p.querySelector(`#d-${k}`).textContent=String(v));p.querySelectorAll(".d-up").forEach(v=>{v.onclick=()=>{const k=Number(v.dataset.i);b[k]=(b[k]+1)%10,d.playTap(),g()}}),p.querySelectorAll(".d-dn").forEach(v=>{v.onclick=()=>{const k=Number(v.dataset.i);b[k]=(b[k]+9)%10,d.playTap(),g()}}),p.querySelector("#d-go").onclick=()=>{b[0]===n&&b[1]===a&&b[2]===s?m():(d.playBuzz(),h("❌ Combination mismatch! Double-check the clues."))}}}}function rn(e,t,i,o){const n=o<=1?3:o<=3?4:5,a=n*n,s=[["🐱","🐯"],["🍏","🍐"],["🔵","🟣"],["⭐","🌟"],["🔒","🔓"],["🧭","⏱️"],["💎","🔷"],["🌙","🌛"],["🦊","🐺"],["🍄","🌷"],["🐝","🐞"],["🍎","🍅"],["🦉","🦅"],["🦋","🪲"],["🥨","🥐"],["🚀","🛸"],["🌵","🌴"],["🐢","🐊"],["🐙","🦑"],["🍉","🍓"],["🔔","🛎️"],["🎻","🎸"],["👒","🎓"],["🍋","🍍"]],[r,l]=s[(i*5+t*3)%s.length],c=Math.floor(e()*a);return{tag:"Sharp Eye",title:`Spot the Odd One #${i}`,prompt:"One tile is slightly different from the rest. Spot and tap it!",hint:`Scan row ${Math.floor(c/n)+1}, column ${c%n+1} closely!`,winLine:"Eagle eyes! Found the impostor immediately.",mount(u){const{stage:p,sound:d,toast:h,win:m}=u;p.innerHTML=`
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:16px;">
          <div id="odd-grid" style="display:grid; grid-template-columns:repeat(${n}, ${n===5?64:n===4?76:92}px); gap:8px;"></div>
        </div>
      `;const b=p.querySelector("#odd-grid");for(let f=0;f<a;f++){const g=document.createElement("button");g.className="btn",g.style.height=n===5?"58px":n===4?"68px":"84px",g.style.fontSize=n===5?"1.5rem":"1.9rem",g.textContent=f===c?l:r,g.onclick=()=>{f===c?m():(d.playBuzz(),g.classList.remove("shake"),g.offsetWidth,g.classList.add("shake"),h("👀 Look closer — that one matches the crowd!"))},b.appendChild(g)}}}}function dn(e,t,i,o){const n=Math.floor(e()*3);let a="",s=0,r="";if(n===0){const u=z(e,2,12),p=z(e,2,6),d=o<=1?0:z(e,1,3),h=[u];let m=p;for(let b=1;b<5;b++)h.push(h[b-1]+m),m+=d;s=h[4]+m,a=`${h.join(" → ")} → ?`,r=d===0?`Add +${p} each step!`:`The gap grows by +${d} each step (+${m} next)!`}else if(n===1){const u=z(e,3,12),p=z(e,2,9),d=z(e,2,7),h=ne(e,[["🍎","🍌","🍇"],["💎","🪙","🔑"],["🚀","🪐","⭐"]]);a=`${h[0]} + ${h[0]} = ${u*2}
${h[0]} + ${h[1]} = ${u+p}
${h[1]} × ${h[2]} = ${p*d}
${h[0]} + ${h[2]} = ?`,s=u+d,r=`${h[0]} = ${u}, ${h[1]} = ${p}, ${h[2]} = ${d} → ${u} + ${d} = ${s}`}else{const u=z(e,2,5),p=[u,u*2+1,(u*2+1)*2+1,((u*2+1)*2+1)*2+1];s=p[3]*2+1,a=`${p.join(" → ")} → ?`,r="Each number is (previous × 2) + 1!"}const l=new Set([s]);for(;l.size<4;){const u=ne(e,[-6,-4,-2,-1,1,2,4,6,8]),p=Math.max(1,s+u);l.add(p)}const c=N(e,[...l]);return{tag:"Pattern IQ",title:`Logic Sequence #${i}`,prompt:"Solve the hidden pattern and tap the missing number!",hint:r,winLine:`Spot on! Answer is ${s}.`,mount(u){const{stage:p,sound:d,toast:h,win:m}=u;p.innerHTML=`
        <div style="position:absolute; inset:0; padding:22px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:18px;">
          <div style="background:#fef08a; border:3.5px solid #1e293b; border-radius:18px; padding:16px 20px; font-size:1.15rem; font-weight:900; text-align:center; white-space:pre-line; box-shadow:0 5px 0 #1e293b; width:100%; max-width:440px;">
            ${a}
          </div>
          <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:12px; width:100%; max-width:340px;">
            ${c.map(b=>`<button class="btn btn-blue opt-btn" data-v="${b}" style="height:56px; font-size:1.15rem;">${b}</button>`).join("")}
          </div>
        </div>
      `,p.querySelectorAll(".opt-btn").forEach(b=>{b.onclick=()=>{Number(b.dataset.v)===s?m():(d.playBuzz(),b.classList.remove("shake"),b.offsetWidth,b.classList.add("shake"),h("❌ Look closer at the pattern!"))}})}}}function Io(e,t,i,o){const n=[{capA:5,capB:3,target:4},{capA:7,capB:4,target:6},{capA:8,capB:5,target:6},{capA:9,capB:4,target:7},{capA:7,capB:3,target:5},{capA:10,capB:3,target:4}],a=n[(i+t)%n.length];return{tag:"Fluid Logic",title:`Exact ${a.target}L Jugs #${i}`,prompt:`Measure exactly ${a.target} Liters inside the ${a.capA}L Beaker!`,hint:`Fill & pour back and forth between ${a.capA}L and ${a.capB}L until ${a.capA}L reads ${a.target}L!`,winLine:`Exact ${a.target}L measured!`,mount(s){const{stage:r,sound:l,win:c}=s;let u=0,p=0;r.innerHTML=`
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:28px; padding:16px;">
          <div style="display:flex; flex-direction:column; align-items:center; gap:8px;">
            <div style="width:108px; height:170px; border:4px solid #1e293b; border-top:none; border-radius:0 0 18px 18px; position:relative; overflow:hidden; background:#e0f2fe; box-shadow:0 5px 0 #1e293b;">
              <div id="fA" style="position:absolute; bottom:0; left:0; right:0; height:0%; background:#0ea5e9; transition:height 0.2s;"></div>
              <div id="lA" style="position:relative; z-index:2; height:100%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:1.2rem;">0 / ${a.capA}L</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button id="fillA" class="btn btn-blue btn-sm">Fill</button>
              <button id="empA" class="btn btn-sm">Empty</button>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:40px;">
            <button id="pAB" class="btn btn-gold btn-sm">${a.capA}L → ${a.capB}L</button>
            <button id="pBA" class="btn btn-gold btn-sm">${a.capB}L → ${a.capA}L</button>
          </div>

          <div style="display:flex; flex-direction:column; align-items:center; gap:8px;">
            <div style="width:90px; height:128px; border:4px solid #1e293b; border-top:none; border-radius:0 0 16px 16px; position:relative; overflow:hidden; background:#f3e8ff; box-shadow:0 5px 0 #1e293b;">
              <div id="fB" style="position:absolute; bottom:0; left:0; right:0; height:0%; background:#a855f7; transition:height 0.2s;"></div>
              <div id="lB" style="position:relative; z-index:2; height:100%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:1.1rem;">0 / ${a.capB}L</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button id="fillB" class="btn btn-blue btn-sm">Fill</button>
              <button id="empB" class="btn btn-sm">Empty</button>
            </div>
          </div>
        </div>
      `;const d=()=>{r.querySelector("#fA").style.height=`${u/a.capA*100}%`,r.querySelector("#lA").textContent=`${u} / ${a.capA}L`,r.querySelector("#fB").style.height=`${p/a.capB*100}%`,r.querySelector("#lB").textContent=`${p} / ${a.capB}L`,u===a.target&&c()};r.querySelector("#fillA").onclick=()=>{l.playPop(),u=a.capA,d()},r.querySelector("#empA").onclick=()=>{l.playTap(),u=0,d()},r.querySelector("#fillB").onclick=()=>{l.playPop(),p=a.capB,d()},r.querySelector("#empB").onclick=()=>{l.playTap(),p=0,d()},r.querySelector("#pAB").onclick=()=>{const h=Math.min(u,a.capB-p);u-=h,p+=h,l.playPop(),d()},r.querySelector("#pBA").onclick=()=>{const h=Math.min(p,a.capA-u);p-=h,u+=h,l.playPop(),d()}}}}function zo(e,t,i,o){const n=Math.min(6,2+o),a=Array.from({length:n},()=>z(e,0,3)),s=[{name:"BLUE",color:"#38bdf8",icon:"🔷"},{name:"GOLD",color:"#facc15",icon:"⭐"},{name:"PINK",color:"#fb7185",icon:"🔺"},{name:"MINT",color:"#4ade80",icon:"🟢"}];return{tag:"Memory Lock",title:`Flash Sequence #${i}`,prompt:`Watch the ${n}-step flash pattern, then repeat it in exact order!`,hint:`Sequence order: ${a.map(r=>s[r].name).join(" → ")}`,winLine:`Photographic memory! ${n}-step lock opened.`,mount(r){const{stage:l,sound:c,toast:u,win:p}=r;let d=0,h=!1;const m=[];l.innerHTML=`
        <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:16px;">
          <div style="display:grid; grid-template-columns:repeat(2,120px); gap:14px;">
            ${s.map((k,w)=>`<button class="btn mem-pad" data-i="${w}" style="height:94px; background:${k.color}; display:flex; align-items:center; justify-content:center;">${eo(w)}</button>`).join("")}
          </div>
          <div style="display:flex; gap:12px; align-items:center;">
            <button id="mem-replay" class="btn btn-gold btn-sm">▶ Play Pattern</button>
            <span id="mem-prog" style="font-weight:900; font-size:0.9rem;">0 / ${n}</span>
          </div>
        </div>
      `;const b=[...l.querySelectorAll(".mem-pad")],f=l.querySelector("#mem-prog"),g=k=>{const w=b[k];w.style.transform="scale(1.1)",w.style.filter="brightness(1.3)",c.playTone(400+k*130,.16,"sine",.1),setTimeout(()=>{w.style.transform="",w.style.filter=""},260)},v=()=>{h||(h=!0,d=0,f.textContent=`0 / ${n}`,a.forEach((k,w)=>{const L=setTimeout(()=>{g(k),w===a.length-1&&setTimeout(()=>{h=!1},300)},420*(w+1));m.push(L)}))};return l.querySelector("#mem-replay").onclick=v,b.forEach(k=>{k.onclick=()=>{if(h)return;const w=Number(k.dataset.i);g(w),w===a[d]?(d++,f.textContent=`${d} / ${n}`,d===a.length&&p()):(c.playBuzz(),d=0,f.textContent=`0 / ${n}`,u('❌ Wrong pad! Press "Play Pattern" to watch again.'))}}),v(),()=>m.forEach(clearTimeout)}}}function cn(e,t,i,o){const n=o<=2?4:5,a=N(e,[1,2,4,8,16,3,5,7,11]).slice(0,n),s=N(e,Array.from({length:n},(l,c)=>c)).slice(0,z(e,2,n-1)),r=s.reduce((l,c)=>l+a[c],0);return{tag:"Circuit Power",title:`Exact Voltage #${i}`,prompt:`Flip switches ON so total power equals exactly ${r}V!`,hint:`Turn ON switches: ${s.map(l=>`${a[l]}V`).join(" + ")} = ${r}V`,winLine:`Circuit powered at exact ${r}V!`,mount(l){const{stage:c,sound:u,win:p}=l,d=Array(n).fill(!1);c.innerHTML=`
        <div style="position:absolute; inset:0; padding:20px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:20px;">
          <div style="background:#0f172a; color:#38bdf8; border:4px solid #1e293b; border-radius:16px; padding:12px 24px; font-weight:900; font-size:1.3rem;">
            Current: <span id="v-cur">0</span>V / Target: ${r}V
          </div>
          <div id="sw-row" style="display:flex; gap:12px; flex-wrap:wrap; justify-content:center;"></div>
        </div>
      `;const h=c.querySelector("#sw-row"),m=c.querySelector("#v-cur"),b=()=>{h.innerHTML="";let f=0;a.forEach((g,v)=>{d[v]&&(f+=g);const k=document.createElement("button");k.className=`btn ${d[v]?"btn-primary":""}`,k.style.width="82px",k.style.height="86px",k.style.flexDirection="column",k.innerHTML=`${Zn(d[v])}<span>${g}V</span>`,k.onclick=()=>{d[v]=!d[v],u.playTap(),b()},h.appendChild(k)}),m.textContent=String(f),f===r&&p()};b()}}}function pn(e,t,i,o){const n=o<=1?6:8,a=N(e,[{name:"Wooden Crate",svg:Oi},{name:"Green Bush",svg:qt},{name:"Red Cap",svg:dt},{name:"Gym Bag",svg:Rt},{name:"Blue Book",svg:Ve},{name:"Pink Comb",svg:ct},{name:"Suitcase",svg:Fi},{name:"Retro TV",svg:Xn},{name:"Headphones",svg:Pt}]).slice(0,n),s=ne(e,[{label:"Emerald Gem",svg:Ni},{label:"Royal Crown",svg:Ne(46)},{label:"Golden Key",svg:_i}]),r=Math.floor(e()*n);return{tag:"Hidden Clue",title:`Find the Hidden Loot #${i}`,prompt:`A hidden ${s.label} is behind one of these props. Drag them aside to find and tap it!`,hint:`Check behind item #${r+1} (${a[r].name}) by dragging it away!`,winLine:`Found the ${s.label} hiding behind the ${a[r].name}!`,mount(l){const{stage:c,getScale:u,sound:p,win:d}=l,h=[[65,55],[215,55],[365,55],[65,200],[215,200],[365,200],[140,128],[295,128]];c.innerHTML="";const m=h[r][0]+14,b=h[r][1]+14,f=document.createElement("button");f.style.cssText=`position:absolute; left:${m}px; top:${b}px; width:68px; height:68px; background:#fef08a; border:3px solid #1e293b; border-radius:16px; display:flex; align-items:center; justify-content:center; cursor:pointer; z-index:2; box-shadow:0 3px 0 #1e293b;`,f.innerHTML=s.svg,f.onclick=()=>{p.playPop(),d()},c.appendChild(f),a.forEach((g,v)=>{const[k,w]=h[v],L=document.createElement("div");L.className="prop-item",L.title=g.name,L.style.cssText=`left:${k}px; top:${w}px; width:96px; height:96px; background:#ffffff; border:3px solid #1e293b; border-radius:18px; box-shadow:0 4px 0 #1e293b; display:flex; align-items:center; justify-content:center; z-index:8;`,L.innerHTML=g.svg,c.appendChild(L),H(L,{stageEl:c,getScale:u,onStart:()=>p.playTap()})})}}}function Ro(e,t,i,o=1){const n=o>=3?[0,2,4,6][(i+t)%4]:Math.floor((i+t*3)%7);if(n===0){const l=[{name:"RED",hex:"#ef4444"},{name:"BLUE",hex:"#0284c7"},{name:"GREEN",hex:"#16a34a"},{name:"GOLD",hex:"#ca8a04"}],c=ne(e,l),u=N(e,l).map((p,d)=>({word:p.name,ink:l[(l.indexOf(p)+1)%l.length],idx:d}));return{tag:"Brain Trap",title:`Color Trick #${i}`,prompt:`Tap the button whose INK COLOR is ${c.name} (ignore the word)!`,hint:`Do not read the word — tap the text painted in ${c.name} ink!`,winLine:`Tricky eyes defeated! You spotted the ${c.name} ink.`,mount(p){const{stage:d,sound:h,toast:m,win:b}=p;d.innerHTML=`
          <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:20px;">
            <div id="stroop-grid" style="display:grid; grid-template-columns:repeat(2,180px); gap:16px;"></div>
          </div>
        `;const f=d.querySelector("#stroop-grid");u.forEach(g=>{const v=document.createElement("button");v.className="btn",v.style.height="84px",v.style.fontSize="1.4rem",v.style.color=g.ink.hex,v.textContent=g.word,v.onclick=()=>{g.ink.name===c.name?b():(h.playBuzz(),v.classList.remove("shake"),v.offsetWidth,v.classList.add("shake"),m(`🎨 Trap! That ink is ${g.ink.name}, not ${c.name}!`))},f.appendChild(v)})}}}if(n===1){const l=N(e,[{name:"Ant",svg:Qn,scale:1.35,realRank:1},{name:"Mouse",svg:Gi,scale:1.22,realRank:2},{name:"Dog",svg:Jn,scale:.92,realRank:3},{name:"Elephant",svg:Hi,scale:.56,realRank:4}]);return{tag:"Trick Question",title:`Biggest One? #${i}`,prompt:"Tap the animal that is BIGGEST in real life — look closely!",hint:"Ignore how huge the drawings look! An Elephant is still the biggest in real life.",winLine:"Classic trick! Tiny drawing, giant Elephant.",mount(c){const{stage:u,sound:p,toast:d,win:h}=c;u.innerHTML=`
          <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:20px;">
            <div id="ani-grid" style="display:grid; grid-template-columns:repeat(2,175px); gap:16px;"></div>
          </div>
        `;const m=u.querySelector("#ani-grid");l.forEach(b=>{const f=document.createElement("button");f.className="btn",f.style.height="112px",f.innerHTML=`<div style="transform:scale(${b.scale}); display:flex; align-items:center; justify-content:center;">${b.svg}</div>`,f.onclick=()=>{b.realRank===4?h():(p.playBuzz(),d(`🐾 A ${b.name} is small in real life!`))},m.appendChild(f)})}}}if(n===2)return{tag:"Mind Trap",title:`Do NOT Tap! #${i}`,prompt:"Whatever happens... DO NOT press the big shiny Red Button for 4 seconds!",hint:"Literally keep your hands off the button until the 4-second timer hits 0!",winLine:"Self-control master! Patience beats impulse.",mount(l){const{stage:c,sound:u,toast:p,win:d}=l;let h=4,m=!1;c.innerHTML=`
          <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:18px;">
            <div id="pat-timer" style="font-size:1.5rem; font-weight:900; color:#0284c7;">Wait: 4s</div>
            <button id="dont-tap" class="btn" style="width:210px; height:110px; background:#ef4444; color:#ffffff; font-size:1.25rem; border-radius:24px;">
              🚫 DO NOT TAP!
            </button>
          </div>
        `;const b=c.querySelector("#pat-timer"),f=setInterval(()=>{m||(h--,b.textContent=`Wait: ${h}s`,h<=0&&(m=!0,clearInterval(f),d()))},1e3);return c.querySelector("#dont-tap").onclick=()=>{m||(h=4,b.textContent="Wait: 4s",u.playBuzz(),p("😜 Gotcha! Timer reset to 4s — resist the urge!"))},()=>{m=!0,clearInterval(f)}}};if(n===3){const l=N(e,[{txt:"🪨 10kg Rock",ok:!1},{txt:"🪶 10kg Cotton",ok:!1},{txt:"⚖️ Both Weigh Same",ok:!0},{txt:"🧱 5kg Brick",ok:!1}]);return{tag:"Weight Trick",title:`Which Is Heavier? #${i}`,prompt:"Which weighs MORE: 10kg of solid Rock or 10kg of fluffy Cotton?",hint:"Read the units carefully! 10kg equals 10kg regardless of material.",winLine:"Did not flinch! 10kg = 10kg every time.",mount(c){const{stage:u,sound:p,toast:d,win:h}=c;u.innerHTML=`
          <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:20px;">
            <div style="display:grid; grid-template-columns:repeat(2, 200px); gap:14px;">
              ${l.map((m,b)=>`<button class="btn btn-gold wt-pick" data-ok="${m.ok}" data-i="${b}" style="height:88px; font-size:0.96rem;">${m.txt}</button>`).join("")}
            </div>
          </div>
        `,u.querySelectorAll(".wt-pick").forEach(m=>{m.onclick=()=>{m.dataset.ok==="true"?h():(p.playBuzz(),d("⚖️ Look at the numbers again: both say 10kg!"))}})}}}if(n===4){const l=N(e,[{word:"GIANT",px:"0.95rem",ok:!1},{word:"HUGE",px:"1.15rem",ok:!1},{word:"TINY",px:"2.35rem",ok:!0},{word:"MICRO",px:"1.5rem",ok:!1}]);return{tag:"Visual Trap",title:`Tallest Letters #${i}`,prompt:"Tap the word drawn in the BIGGEST physical font size!",hint:'Do not read meanings like GIANT or HUGE — tap the visually largest letters ("TINY")!',winLine:'Visual mastery! "TINY" had the largest font.',mount(c){const{stage:u,sound:p,toast:d,win:h}=c;u.innerHTML=`
          <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:20px;">
            <div style="display:grid; grid-template-columns:repeat(2, 185px); gap:14px;">
              ${l.map(m=>`<button class="btn wt-sz" data-ok="${m.ok}" style="height:96px; font-size:${m.px};">${m.word}</button>`).join("")}
            </div>
          </div>
        `,u.querySelectorAll(".wt-sz").forEach(m=>{m.onclick=()=>{m.dataset.ok==="true"?h():(p.playBuzz(),d("🔍 Look at how big the actual letters are, not what the word means!"))}})}}}if(n===5){const l=5+i%3;return{tag:"Action Smash",title:`Crack the Boulder #${i}`,prompt:`Find the hidden emerald inside the rock! Tap rapidly ${l} times to shatter it.`,hint:`Keep tapping the boulder until all ${l} cracks break open!`,winLine:"Smashed wide open! Hidden emerald recovered.",mount(c){const{stage:u,sound:p,win:d}=c;let h=0;u.innerHTML=`
          <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px;">
            <div id="rock-hp" class="badge" style="font-size:0.95rem;">Cracks: 0 / ${l}</div>
            <button id="rock-btn" class="btn" style="width:176px; height:152px; border-radius:28px; background:#e2e8f0;">${Kn}</button>
          </div>
        `;const m=u.querySelector("#rock-btn"),b=u.querySelector("#rock-hp");m.onclick=()=>{h++,p.playClink(),m.classList.remove("shake"),m.offsetWidth,m.classList.add("shake"),b.textContent=`Cracks: ${Math.min(h,l)} / ${l}`,h>=l&&(m.innerHTML=Ni,d())}}}}const s=[{shown:"18",flipped:"81"},{shown:"68",flipped:"89"},{shown:"16",flipped:"91"},{shown:"69",flipped:"69"}][(i+t)%3],r=N(e,[s.flipped,s.shown,String(Number(s.shown)+10),String(Number(s.flipped)-7)]);return{tag:"Perspective Trick",title:`Flip View #${i}`,prompt:`A parking spot number looks like "${s.shown}" upside-down. What is the REAL number?`,hint:`Rotate "${s.shown}" 180 degrees upside-down → reads "${s.flipped}"!`,winLine:`Rotated perspective! Upside-down ${s.shown} becomes ${s.flipped}.`,mount(l){const{stage:c,sound:u,toast:p,win:d}=l;c.innerHTML=`
        <div style="position:absolute; inset:0; padding:20px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:20px;">
          <div style="background:#fef08a; border:4px solid #1e293b; border-radius:18px; padding:16px 34px; font-size:3rem; font-weight:900; transform:rotate(180deg); box-shadow:0 -5px 0 #1e293b;">
            ${s.shown}
          </div>
          <div style="display:grid; grid-template-columns:repeat(2, 150px); gap:12px;">
            ${r.map(h=>`<button class="btn btn-blue fl-opt" data-v="${h}" style="height:56px; font-size:1.25rem;">${h}</button>`).join("")}
          </div>
        </div>
      `,c.querySelectorAll(".fl-opt").forEach(h=>{h.onclick=()=>{h.dataset.v===s.flipped?d():(u.playBuzz(),p("🔄 Turn the yellow tile 180° upside down in your head!"))}})}}}const ve=[dn,an,rn,ln,Ao,cn,zo,Io,pn,Ro,...mo,...Eo],Do=new Set([Gt,Nt,jt,pt]),Po=new Set([pn,en,Ht]);function qo(e){return ve.map((t,i)=>({fn:t,idx:i})).filter(({fn:t})=>!(e<=1&&Do.has(t)||e>=3&&Po.has(t))).map(({idx:t})=>t)}const pi=new Map;function Ho(e,t){const i=pi.get(e)||[];if(i.length>=t)return i;const o=[...i],n=Math.max(500,t);let a=i._blockIdx||0;if(o.length===0&&e===1){const s={21:ve.indexOf(Ot),22:ve.indexOf(Ut),23:ve.indexOf(Ft),24:ve.indexOf(_t),25:ve.indexOf(pt)};for(let r=1;r<=25;r++)o.push(s[r]??-1)}for(;o.length<n;){const s=o.length+1,r=sn(e,s),l=qo(r),c=se(e*99991+s*7919+r*313+a*17),u=N(c,l),p=new Set(o.slice(-28));let d=u.find(h=>!p.has(h));if(d===void 0){const h=new Set(o.slice(-18));d=u.find(m=>!h.has(m))}d===void 0&&(d=u.find(h=>h!==o[o.length-1])??u[0]),o.push(d),a++}return o._blockIdx=a,pi.set(e,o),o}const yt=["Dawn","Jade","Amber","Velvet","Silver","Harbor","Lantern","Compass","Prism","Clockwork","Mystic","Emerald","Cobalt","Golden","Falcon","Solar","Lunar","Cipher","Royal","Secret","Ancient","Crown","Shadow","Mirage"];function Go(e,t,i){const o=String(e||"Mystery Trial").replace(/\s*#\d+$/,"").trim(),n=yt[(i*7+t*11)%yt.length],a=Math.ceil(i/yt.length);return`${n} ${o} • Case ${i}${a>99,""}`}function un(e,t,i){const o=e*100003+t*7919+4242,n=se(o),a=sn(e,t),s=Ho(e,t),r=s[t-1]>=0?s[t-1]:0,l=ve[r](n,e,t,a),c=Go(l.title,e,t);return{id:i,chapterId:e,levelInChapter:t,archetypeIndex:r,difficultyTier:a,difficultyLabel:Bo(a),...l,title:c}}const ce=500,No={1:Co,2:To,3:Lo,4:Mo},be=[{id:1,title:"Chapter 1: Clever Foundations",subtitle:"500 progressive levels — Tricks, clues & foundations",totalLevels:ce},{id:2,title:"Chapter 2: Investigation & Trickery",subtitle:"500 progressive levels — Detective scans & mind traps",totalLevels:ce},{id:3,title:"Chapter 3: Advanced Mind Benders",subtitle:"500 progressive levels — Scales, codes & deductions",totalLevels:ce},{id:4,title:"Chapter 4: Mastermind Trials",subtitle:"500 progressive levels — Paradoxes & high-IQ mastery",totalLevels:ce}];function fn(e,t){return`ch${e}-${t}`}function Vt(e,t){const i=be.find(s=>s.id===e);if(!i||t<1||t>ce)return null;const o=fn(e,t),n=No[e]||[];return t<=n.length?{...n[t-1],key:o,chapterId:e,levelInChapter:t,chapterTitle:i.title}:{...un(e,t,o),key:o,chapterId:e,levelInChapter:t,chapterTitle:i.title}}function jo(e,t){return t>1?{chapterId:e,levelInChapter:t-1}:e>1?{chapterId:e-1,levelInChapter:ce}:null}function $t(e,t){return t<ce?{chapterId:e,levelInChapter:t+1}:e<be.length?{chapterId:e+1,levelInChapter:1}:null}function He(e){const t=Math.min(8,4+Math.ceil(e/100));return{...un(t,e,`inf-${e}`),key:`inf-${e}`,isInfinity:!0,stageNum:e,title:`Infinity Stage #${e}`}}function Oo(e){let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0}function Z(){const e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}const ui=[{tag:"Daily IQ",title:"Missing Number Vault",prompt:'What number replaces "?" to unlock today’s Daily Safe?',questionBox:"2 → 6 → 12 → 20 → 30 → ?",options:["38","40","42","44"],answer:"42",hint:"Notice the gaps: +4, +6, +8, +10... so add +12 to 30!",winLine:"Sharp! +4, +6, +8, +10, +12 gives 42!"},{tag:"Daily IQ",title:"Clockwork Riddle",prompt:"If 3 cats catch 3 mice in 3 minutes, how many minutes does 1 cat need for 1 mouse?",questionBox:"3 Cats : 3 Mice = 3 Mins  |  1 Cat : 1 Mouse = ?",options:["1 min","3 mins","6 mins","9 mins"],answer:"3 mins",hint:"Each cat works in parallel on its own mouse at the exact same time!",winLine:"Classic trap avoided! All cats work simultaneously: 3 minutes."},{tag:"Daily IQ",title:"Odd Symbol Out",prompt:"Tap the ONE clock equation that follows the hidden pattern!",questionBox:"1+4=5  |  2+5=12  |  3+6=21  |  5+8=?",options:["13","34","45","53"],answer:"45",hint:"Multiply the two numbers and add the first: A + B = (A × B) + A → (5 × 8) + 5!",winLine:"Genius! (5 × 8) + 5 = 45!"},{tag:"Daily IQ",title:"Word Switch Trap",prompt:"A farmer has 17 sheep. All but 9 run away. How many sheep are left?",questionBox:'17 Sheep • "All but 9" ran away → Remaining = ?',options:["8","9","17","0"],answer:"9",hint:'Read carefully: "All BUT 9" means 9 stayed behind!',winLine:'Gotcha! "All but 9" means 9 sheep stayed.'}];function St(e=Z(),t=[]){const i=Array.isArray(t)&&t.length>0?[...ui,...t]:ui,o=Oo(`CLUEGLEAM-DAILY-${e}`)%i.length,n=i[o];return{id:`daily-${e}`,isDaily:!0,dateKey:e,tag:n.tag,title:n.title,prompt:n.prompt,hint:n.hint,winLine:n.winLine,mount(a){const{stage:s,sound:r,toast:l,win:c}=a;s.innerHTML=`
        <div style="position:absolute; inset:0; padding:22px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:20px;">
          <div style="background:#fef08a; border:3.5px solid #1e293b; border-radius:18px; padding:18px 22px; font-size:1.25rem; font-weight:900; text-align:center; box-shadow:0 5px 0 #1e293b; width:100%; max-width:440px;">
            ${n.questionBox}
          </div>

          <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:14px; width:100%; max-width:360px;">
            ${n.options.map(u=>`<button class="btn btn-blue daily-opt" data-val="${u}" style="height:58px; font-size:1.1rem;">${u}</button>`).join("")}
          </div>
        </div>
      `,s.querySelectorAll(".daily-opt").forEach(u=>{u.onclick=()=>{u.dataset.val===n.answer?c():(r.playBuzz(),u.classList.remove("shake"),u.offsetWidth,u.classList.add("shake"),l("❌ Not quite! Think carefully before tapping."))}})}}}const hn="cluegleam_ota_manifest_v1",Fo="https://raw.githubusercontent.com/Santosh823358/ClueGleam/main/public/content-manifest.json";function _o(e){return e&&typeof e.title=="string"&&typeof e.prompt=="string"&&typeof e.questionBox=="string"&&Array.isArray(e.options)&&e.options.length===4&&typeof e.answer=="string"&&e.options.includes(e.answer)&&typeof e.hint=="string"&&typeof e.winLine=="string"}function mn(e,t){if(typeof e!="string"||typeof t!="string")return!1;const i=e.replace(/^v/i,"").split(".").map(a=>parseInt(a,10)||0),o=t.replace(/^v/i,"").split(".").map(a=>parseInt(a,10)||0),n=Math.max(i.length,o.length);for(let a=0;a<n;a++){const s=i[a]||0,r=o[a]||0;if(s>r)return!0;if(s<r)return!1}return!1}function Et(e){if(!e||typeof e!="object"||typeof e.version!="string")return null;const t=Array.isArray(e.bonusDailyBank)?e.bonusDailyBank.filter(_o):[],i=e.liveConfig&&typeof e.liveConfig=="object"?e.liveConfig:{},o=(n,a,s,r)=>{const l=Number(n);return Number.isFinite(l)?Math.max(a,Math.min(s,Math.round(l))):r};return{version:e.version,apkVersion:typeof e.apkVersion=="string"?e.apkVersion:e.version,apkDownloadUrl:typeof e.apkDownloadUrl=="string"?e.apkDownloadUrl:"https://santosh823358.github.io/ClueGleam/download.html",directApkUrl:typeof e.directApkUrl=="string"?e.directApkUrl:"https://santosh823358.github.io/ClueGleam/downloads/ClueGleam-v1.0.apk",liveConfig:{skipWaitSeconds:o(i.skipWaitSeconds,0,30,10),skipWaitAdSeconds:o(i.skipWaitAdSeconds,2,15,4),hintAdSeconds:o(i.hintAdSeconds,1,10,2),googleClientId:typeof i.googleClientId=="string"?i.googleClientId.trim():""},liveNotice:typeof e.liveNotice=="string"?e.liveNotice:"",releaseNotes:Array.isArray(e.releaseNotes)?e.releaseNotes.filter(n=>typeof n=="string"):[],bonusDailyBank:t,upcomingChapters:Array.isArray(e.upcomingChapters)?e.upcomingChapters:[]}}function Uo(){try{const e=localStorage.getItem(hn);return e?Et(JSON.parse(e)):null}catch{return null}}async function fi(e,t=3500){const i=new AbortController,o=setTimeout(()=>i.abort(),t);try{const n=await fetch(e,{cache:"no-cache",signal:i.signal});return n.ok?await n.json():null}catch{return null}finally{clearTimeout(o)}}async function gn(e=!1){let t=null;try{const n=await fi("./content-manifest.json",2500);t=Et(n)}catch{t=null}const i=Uo(),o=t||i;if(e||typeof navigator<"u"&&navigator.onLine!==!1){const n=await fi(`${Fo}?t=${Date.now()}`,3500),a=Et(n);if(a){try{localStorage.setItem(hn,JSON.stringify(a))}catch{}return{manifest:a,source:"live-ota"}}}return{manifest:o,source:t?"bundled":"cached"}}/*! Capacitor: https://capacitorjs.com/ - MIT License */var Me;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(Me||(Me={}));class xt extends Error{constructor(t,i,o){super(t),this.message=t,this.code=i,this.data=o}}const Vo=e=>{var t,i;return e!=null&&e.androidBridge?"android":!((i=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||i===void 0)&&i.bridge?"ios":"web"},Wo=e=>{const t=e.CapacitorCustomPlatform||null,i=e.Capacitor||{},o=i.Plugins=i.Plugins||{},n=()=>t!==null?t.name:Vo(e),a=()=>n()!=="web",s=p=>{const d=c.get(p);return!!(d!=null&&d.platforms.has(n())||r(p))},r=p=>{var d;return(d=i.PluginHeaders)===null||d===void 0?void 0:d.find(h=>h.name===p)},l=p=>e.console.error(p),c=new Map,u=(p,d={})=>{const h=c.get(p);if(h)return console.warn(`Capacitor plugin "${p}" already registered. Cannot register plugins twice.`),h.proxy;const m=n(),b=r(p);let f;const g=async()=>(!f&&m in d?f=typeof d[m]=="function"?f=await d[m]():f=d[m]:t!==null&&!f&&"web"in d&&(f=typeof d.web=="function"?f=await d.web():f=d.web),f),v=(S,C)=>{var B,I;if(b){const F=b==null?void 0:b.methods.find(P=>C===P.name);if(F)return F.rtype==="promise"?P=>i.nativePromise(p,C.toString(),P):(P,O)=>i.nativeCallback(p,C.toString(),P,O);if(S)return(B=S[C])===null||B===void 0?void 0:B.bind(S)}else{if(S)return(I=S[C])===null||I===void 0?void 0:I.bind(S);throw new xt(`"${p}" plugin is not implemented on ${m}`,Me.Unimplemented)}},k=S=>{let C;const B=(...I)=>{const F=g().then(P=>{const O=v(P,S);if(O){const G=O(...I);return C=G==null?void 0:G.remove,G}else throw new xt(`"${p}.${S}()" is not implemented on ${m}`,Me.Unimplemented)});return S==="addListener"&&(F.remove=async()=>C()),F};return B.toString=()=>`${S.toString()}() { [capacitor code] }`,Object.defineProperty(B,"name",{value:S,writable:!1,configurable:!1}),B},w=k("addListener"),L=k("removeListener"),T=(S,C)=>{const B=w({eventName:S},C).then(P=>P),I=async()=>{const P=await B;await L({eventName:S,callbackId:P})},F=new Promise(P=>B.then(()=>P({remove:I})));return F.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await I()},F},E=new Proxy({},{get(S,C){switch(C){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return b?T:w;case"removeListener":return L;default:return k(C)}}});return o[p]=E,c.set(p,{name:p,proxy:E,platforms:new Set([...Object.keys(d),...b?[m]:[]])}),E};return i.convertFileSrc||(i.convertFileSrc=p=>p),i.getPlatform=n,i.handleError=l,i.isNativePlatform=a,i.isPluginAvailable=s,i.registerPlugin=u,i.Exception=xt,i.DEBUG=!!i.DEBUG,i.isLoggingEnabled=!!i.isLoggingEnabled,i},Yo=e=>e.Capacitor=Wo(e),fe=Yo(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),ut=fe.registerPlugin;class Wt{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,i){let o=!1;this.listeners[t]||(this.listeners[t]=[],o=!0),this.listeners[t].push(i);const a=this.windowListeners[t];a&&!a.registered&&this.addWindowListener(a),o&&this.sendRetainedArgumentsForEvent(t);const s=async()=>this.removeListener(t,i);return Promise.resolve({remove:s})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,i,o){const n=this.listeners[t];if(!n){if(o){let a=this.retainedEventArguments[t];a||(a=[]),a.push(i),this.retainedEventArguments[t]=a}return}n.forEach(a=>a(i))}hasListeners(t){var i;return!!(!((i=this.listeners[t])===null||i===void 0)&&i.length)}registerWindowListener(t,i){this.windowListeners[i]={registered:!1,windowEventName:t,pluginEventName:i,handler:o=>{this.notifyListeners(i,o)}}}unimplemented(t="not implemented"){return new fe.Exception(t,Me.Unimplemented)}unavailable(t="not available"){return new fe.Exception(t,Me.Unavailable)}async removeListener(t,i){const o=this.listeners[t];if(!o)return;const n=o.indexOf(i);n!==-1&&this.listeners[t].splice(n,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const i=this.retainedEventArguments[t];i&&(delete this.retainedEventArguments[t],i.forEach(o=>{this.notifyListeners(t,o)}))}}const hi=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),mi=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Ko extends Wt{async getCookies(){const t=document.cookie,i={};return t.split(";").forEach(o=>{if(o.length<=0)return;let[n,a]=o.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");n=mi(n).trim(),a=mi(a).trim(),i[n]=a}),i}async setCookie(t){try{const i=hi(t.key),o=hi(t.value),n=t.expires?`; expires=${t.expires.replace("expires=","")}`:"",a=(t.path||"/").replace("path=",""),s=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${i}=${o||""}${n}; path=${a}; ${s};`}catch(i){return Promise.reject(i)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(i){return Promise.reject(i)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const i of t)document.cookie=i.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}ut("CapacitorCookies",{web:()=>new Ko});const Qo=async e=>new Promise((t,i)=>{const o=new FileReader;o.onload=()=>{const n=o.result;t(n.indexOf(",")>=0?n.split(",")[1]:n)},o.onerror=n=>i(n),o.readAsDataURL(e)}),Jo=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(n=>n.toLocaleLowerCase()).reduce((n,a,s)=>(n[a]=e[t[s]],n),{})},Xo=(e,t=!0)=>e?Object.entries(e).reduce((o,n)=>{const[a,s]=n;let r,l;return Array.isArray(s)?(l="",s.forEach(c=>{r=t?encodeURIComponent(c):c,l+=`${a}=${r}&`}),l.slice(0,-1)):(r=t?encodeURIComponent(s):s,l=`${a}=${r}`),`${o}&${l}`},"").substr(1):null,Zo=(e,t={})=>{const i=Object.assign({method:e.method||"GET",headers:e.headers},t),n=Jo(e.headers)["content-type"]||"";if(typeof e.data=="string")i.body=e.data;else if(n.includes("application/x-www-form-urlencoded")){const a=new URLSearchParams;for(const[s,r]of Object.entries(e.data||{}))a.set(s,r);i.body=a.toString()}else if(n.includes("multipart/form-data")||e.data instanceof FormData){const a=new FormData;if(e.data instanceof FormData)e.data.forEach((r,l)=>{a.append(l,r)});else for(const r of Object.keys(e.data))a.append(r,e.data[r]);i.body=a;const s=new Headers(i.headers);s.delete("content-type"),i.headers=s}else(n.includes("application/json")||typeof e.data=="object")&&(i.body=JSON.stringify(e.data));return i};class es extends Wt{async request(t){const i=Zo(t,t.webFetchExtra),o=Xo(t.params,t.shouldEncodeUrlParams),n=o?`${t.url}?${o}`:t.url,a=await fetch(n,i),s=a.headers.get("content-type")||"";let{responseType:r="text"}=a.ok?t:{};s.includes("application/json")&&(r="json");let l,c;switch(r){case"arraybuffer":case"blob":c=await a.blob(),l=await Qo(c);break;case"json":l=await a.json();break;case"document":case"text":default:l=await a.text()}const u={};return a.headers.forEach((p,d)=>{u[d]=p}),{data:l,headers:u,status:a.status,url:a.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}ut("CapacitorHttp",{web:()=>new es});var gi;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(gi||(gi={}));var bi;(function(e){e.StatusBar="StatusBar",e.NavigationBar="NavigationBar"})(bi||(bi={}));class ts extends Wt{async setStyle(){this.unavailable("not available for web")}async getStyle(){throw this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}ut("SystemBars",{web:()=>new ts});const is="modulepreload",ns=function(e,t){return new URL(e,t).href},yi={},os=function(t,i,o){let n=Promise.resolve();if(i&&i.length>0){let s=function(u){return Promise.all(u.map(p=>Promise.resolve(p).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const r=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));n=s(i.map(u=>{if(u=ns(u,o),u in yi)return;yi[u]=!0;const p=u.endsWith(".css"),d=p?'[rel="stylesheet"]':"";if(!!o)for(let b=r.length-1;b>=0;b--){const f=r[b];if(f.href===u&&(!p||f.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const m=document.createElement("link");if(m.rel=p?"stylesheet":is,p||(m.as="script"),m.crossOrigin="",m.href=u,c&&m.setAttribute("nonce",c),document.head.appendChild(m),p)return new Promise((b,f)=>{m.addEventListener("load",b),m.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${u}`)))})}))}function a(s){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=s,window.dispatchEvent(r),!r.defaultPrevented)throw s}return n.then(s=>{for(const r of s||[])r.status==="rejected"&&a(r.reason);return t().catch(a)})};var xi;(function(e){e.Small="small",e.Medium="medium"})(xi||(xi={}));var vi;(function(e){e.General="General",e.ParentalGuidance="ParentalGuidance",e.Teen="Teen",e.MatureAudience="MatureAudience"})(vi||(vi={}));var ki;(function(e){e.SizeChanged="bannerAdSizeChanged",e.Loaded="bannerAdLoaded",e.FailedToLoad="bannerAdFailedToLoad",e.Opened="bannerAdOpened",e.Closed="bannerAdClosed",e.AdImpression="bannerAdImpression",e.AdPaid="bannerAdPaid"})(ki||(ki={}));var wi;(function(e){e.TOP_CENTER="TOP_CENTER",e.CENTER="CENTER",e.BOTTOM_CENTER="BOTTOM_CENTER"})(wi||(wi={}));var $i;(function(e){e.BANNER="BANNER",e.FULL_BANNER="FULL_BANNER",e.LARGE_BANNER="LARGE_BANNER",e.MEDIUM_RECTANGLE="MEDIUM_RECTANGLE",e.LEADERBOARD="LEADERBOARD",e.ADAPTIVE_BANNER="ADAPTIVE_BANNER",e.SMART_BANNER="SMART_BANNER"})($i||($i={}));var Si;(function(e){e.Loaded="interstitialAdLoaded",e.FailedToLoad="interstitialAdFailedToLoad",e.Showed="interstitialAdShowed",e.FailedToShow="interstitialAdFailedToShow",e.Dismissed="interstitialAdDismissed",e.AdImpression="interstitialAdImpression"})(Si||(Si={}));var Ei;(function(e){e.Loaded="onRewardedInterstitialAdLoaded",e.FailedToLoad="onRewardedInterstitialAdFailedToLoad",e.Showed="onRewardedInterstitialAdShowed",e.FailedToShow="onRewardedInterstitialAdFailedToShow",e.Dismissed="onRewardedInterstitialAdDismissed",e.Rewarded="onRewardedInterstitialAdReward",e.AdImpression="onRewardedInterstitialAdImpression"})(Ei||(Ei={}));var Ci;(function(e){e.adClicked="onRewardedVideoAdClicked",e.Loaded="onRewardedVideoAdLoaded",e.FailedToLoad="onRewardedVideoAdFailedToLoad",e.Showed="onRewardedVideoAdShowed",e.FailedToShow="onRewardedVideoAdFailedToShow",e.Dismissed="onRewardedVideoAdDismissed",e.Rewarded="onRewardedVideoAdReward",e.AdImpression="onRewardedVideoAdImpression"})(Ci||(Ci={}));var Ti;(function(e){e.NOT_REQUIRED="NOT_REQUIRED",e.OBTAINED="OBTAINED",e.REQUIRED="REQUIRED",e.UNKNOWN="UNKNOWN"})(Ti||(Ti={}));var Li;(function(e){e[e.DISABLED=0]="DISABLED",e[e.EEA=1]="EEA",e[e.NOT_EEA=2]="NOT_EEA",e[e.US=3]="US",e[e.OTHER=4]="OTHER"})(Li||(Li={}));var Mi;(function(e){e[e.Unknown=0]="Unknown",e[e.Estimated=1]="Estimated",e[e.PublisherProvided=2]="PublisherProvided",e[e.Precise=3]="Precise"})(Mi||(Mi={}));var Bi;(function(e){e.Loaded="appOpenAdLoaded",e.FailedToLoad="appOpenAdFailedToLoad",e.Opened="appOpenAdOpened",e.Closed="appOpenAdClosed",e.FailedToShow="appOpenAdFailedToShow",e.AdImpression="appOpenAdImpression"})(Bi||(Bi={}));var Ai;(function(e){e.Loaded="nativeAdLoaded",e.FailedToLoad="nativeAdFailedToLoad",e.Clicked="nativeAdClicked",e.AdImpression="nativeAdImpression",e.Opened="nativeAdOpened",e.Closed="nativeAdClosed",e.AdPaid="nativeAdPaid"})(Ai||(Ai={}));const ss=ut("AdMob",{web:()=>os(()=>import("./web-DCzICT_5.js"),[],import.meta.url).then(e=>new e.AdMobWeb)}),Ee=ss,pe={isTesting:!0,interstitialId:"ca-app-pub-3940256099942544/1033173712",rewardedId:"ca-app-pub-3940256099942544/5224354917"};let Ct=!1;async function Yt(){if(!(!fe.isNativePlatform()||Ct))try{await Ee.initialize({initializeForTesting:pe.isTesting}),Ct=!0,Kt()}catch{}}async function Kt(){if(!(!fe.isNativePlatform()||!Ct)){try{await Ee.prepareRewardVideoAd({adId:pe.rewardedId,isTesting:pe.isTesting})}catch{}try{await Ee.prepareInterstitial({adId:pe.interstitialId,isTesting:pe.isTesting})}catch{}}}async function as(){if(!fe.isNativePlatform())return!1;try{return await Yt(),await Ee.prepareRewardVideoAd({adId:pe.rewardedId,isTesting:pe.isTesting}),await Ee.showRewardVideoAd(),Kt(),!0}catch{return!1}}async function ls(){if(!fe.isNativePlatform())return!1;try{return await Yt(),await Ee.prepareInterstitial({adId:pe.interstitialId,isTesting:pe.isTesting}),await Ee.showInterstitial(),Kt(),!0}catch{return!1}}const Qt="cluegleam_save_v1",bn="cluegleam_save_backup_v1",rs=["cluetwist_save_v1","cluetwist_save_backup_v1","outsmart_lab_save_v6"],yn="CG-BL-9482-INTEGRITY",ds="CT-BL-9482-INTEGRITY",cs="cluegleam_persistent_store",Be="saves",xn="primary_v1",ps=[1,2,3,4],ee=500,vn=[{day:1,hints:2,coins:50,iq:10},{day:2,hints:3,coins:75,iq:15},{day:3,hints:3,coins:100,iq:20},{day:4,hints:4,coins:125,iq:25},{day:5,hints:5,coins:150,iq:30},{day:6,hints:6,coins:200,iq:40},{day:7,hints:10,coins:500,iq:75}],J=[{id:"sky",label:"Sky",icon:"🌤️",themeColor:"#38bdf8"},{id:"light",label:"White",icon:"☀️",themeColor:"#ffffff"},{id:"dark",label:"Black",icon:"🌙",themeColor:"#050811"}],Jt=[{id:"sketch",name:"Sketchbook",cost:0,bg:"#fffdf7",dot:"#cbd5e1",preview:"#fef3c7"},{id:"cyber",name:"Cyber Mint",cost:150,bg:"#ecfdf5",dot:"#6ee7b7",preview:"#a7f3d0"},{id:"royal",name:"Royal Gold",cost:300,bg:"#fefce8",dot:"#fde047",preview:"#fde047"},{id:"midnight",name:"Midnight Lab",cost:450,bg:"#0f172a",dot:"#334155",preview:"#1e293b"}],kn=[{id:"first_win",title:"First Spark",desc:"Solve your first puzzle",rewardCoins:50,check:e=>Object.keys(e.completed).length>=1},{id:"five_wins",title:"Rising Sleuth",desc:"Solve 5 campaign puzzles",rewardCoins:100,check:e=>Object.keys(e.completed).length>=5},{id:"twenty_wins",title:"Logic Veteran",desc:"Solve 20 campaign puzzles",rewardCoins:250,check:e=>Object.keys(e.completed).length>=20},{id:"iq_150",title:"Sharp Brain",desc:"Reach 150 IQ",rewardCoins:150,check:e=>e.iq>=150},{id:"daily_player",title:"Daily Habit",desc:"Claim a Daily Login Reward",rewardCoins:75,check:e=>e.rewardDay>=1},{id:"wheel_spinner",title:"Lucky Spinner",desc:"Spin the Lucky Wheel",rewardCoins:50,check:e=>e.totalSpins>=1}],us=new Set(["preset:sleuth","preset:spark","preset:fox","preset:owl","preset:bot","preset:crown","preset:ninja","preset:star"]);function Xt(e){return typeof e!="string"?"Player":e.replace(/[<>]/g,"").replace(/\s+/g," ").trim().slice(0,22)||"Player"}function st(e){return typeof e!="string"?"preset:sleuth":us.has(e)||/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(e)&&e.length<=16e4?e:"preset:sleuth"}const we={saveVersion:3,playerName:"Player",playerAvatar:"preset:sleuth",completed:{},chapterUnlocked:{1:1,2:0,3:0,4:0},chaptersCompleted:{1:!1,2:!1,3:!1,4:!1},infinityStage:1,unlockAllPreview:!1,iq:100,coins:100,hintsBalance:5,muted:!1,musicEnabled:!0,hapticsEnabled:!0,adsRemoved:!1,winStreak:0,bestStreak:0,activeTheme:"sketch",uiMode:"sky",ownedThemes:["sketch"],claimedAchievements:{},dailyCompleted:{},dailyStreak:0,lastDailyDate:null,rewardDay:0,lastRewardClaimDate:null,lastSpinDate:null,totalSpins:0,duelWins:0,duelPlayed:0,levelsSinceAd:0,lastUpdatedAt:0,dailyMissions:{date:null,solvedCount:0,threeStarCount:0,specialCount:0,claimed:{}},googleAccount:{linked:!1,email:"",displayName:"",lastSyncedAt:0,driveSynced:!1},googlePromptDismissed:!1},Zt=[{id:"m1",target:3,key:"solvedCount",title:"Warmup Streak",desc:"Solve 3 Campaign Levels today",coins:60,hints:1},{id:"m2",target:2,key:"threeStarCount",title:"Master Perfector",desc:"Earn 2 Perfect 3★ Clears today",coins:90,hints:2},{id:"m3",target:1,key:"specialCount",title:"Arena Explorer",desc:"Clear 1 Daily IQ, 1v1 Duel or Infinity",coins:75,hints:1}];function fs(e){const t=e&&typeof e=="object"?e:{},i=t.claimed&&typeof t.claimed=="object"?t.claimed:{};return{date:typeof t.date=="string"?t.date:null,solvedCount:V(t.solvedCount,0,9999,0),threeStarCount:V(t.threeStarCount,0,9999,0),specialCount:V(t.specialCount,0,9999,0),claimed:{m1:!!i.m1,m2:!!i.m2,m3:!!i.m3}}}function hs(e){const t=e&&typeof e=="object"?e:{},i=typeof t.email=="string"?t.email.trim().slice(0,80):"",o=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i)?i:"",n=typeof t.displayName=="string"?Xt(t.displayName):"";return{linked:!!(t.linked&&o),email:o,displayName:n,lastSyncedAt:V(t.lastSyncedAt,0,9999999999999,0),driveSynced:!!t.driveSynced}}function Ye(e,t){return(!e.dailyMissions||e.dailyMissions.date!==t)&&(e.dailyMissions={date:t,solvedCount:0,threeStarCount:0,specialCount:0,claimed:{m1:!1,m2:!1,m3:!1}}),e.dailyMissions}function ms(e,t,{isCampaign:i=!1,stars:o=3,isSpecial:n=!1}){const a=Ye(e,t);i&&a.solvedCount++,o===3&&a.threeStarCount++,n&&a.specialCount++}function gs(e,t,i){const o=Ye(e,t),n=Zt.find(a=>a.id===i);return!n||o.claimed[i]||(o[n.key]||0)<n.target?null:(o.claimed[i]=!0,e.coins+=n.coins,e.hintsBalance+=n.hints,D(e),n)}function Tt(e,t){const i=Ye(e,t);return Zt.filter(o=>!i.claimed[o.id]&&(i[o.key]||0)>=o.target).length}function at(e,t=yn){let i=2166136261;const o=`${t}:${e}`;for(let n=0;n<o.length;n++)i^=o.charCodeAt(n),i=Math.imul(i,16777619);return(i>>>0).toString(36)}function V(e,t,i,o){const n=Number(e);return Number.isFinite(n)?Math.max(t,Math.min(i,Math.floor(n))):o}function bs(e){const t={};if(!e||typeof e!="object")return t;for(const[i,o]of Object.entries(e))!/^ch[1-4]-\d+$/.test(i)||!o||(t[i]=typeof o=="number"?V(o,1,3,3):!0);return t}function ys(e){const t={1:1,2:0,3:0,4:0};for(const i of Object.keys(e)){const o=/^ch([1-4])-(\d+)$/.exec(i);if(!o)continue;const n=Number(o[1]),a=Number(o[2]);if(a>=1&&a<=ee){const s=Math.min(ee,a+1);s>t[n]&&(t[n]=s)}}return t}function je(e){const t=structuredClone(we);if(!e||typeof e!="object")return t;const i=e.chapterUnlocked||{},o=e.chaptersCompleted||{},n=bs(e.completed),a=ys(n),s=new Set(Jt.map(b=>b.id)),r=new Set(J.map(b=>b.id)),l=Array.isArray(e.ownedThemes)?[...new Set(e.ownedThemes.filter(b=>s.has(b)))]:["sketch"];l.includes("sketch")||l.unshift("sketch");const c=!!o[1]||!!n[`ch1-${ee}`],u=!!o[2]||!!n[`ch2-${ee}`],p=!!o[3]||!!n[`ch3-${ee}`],d=!!o[4]||!!n[`ch4-${ee}`],h={1:c,2:c&&u,3:c&&u&&p,4:c&&u&&p&&d},m={1:Math.max(1,V(i[1],1,ee,1),a[1]),2:0,3:0,4:0};for(const b of[2,3,4])if(h[b-1]&&m[b-1]>0){const f=V(i[b],1,ee,1);m[b]=Math.max(1,f,a[b])}else m[b]=0;return{...t,saveVersion:3,playerName:Xt(e.playerName),playerAvatar:st(e.playerAvatar),completed:n,chapterUnlocked:m,chaptersCompleted:h,infinityStage:V(e.infinityStage,1,999999,1),unlockAllPreview:!1,iq:V(e.iq,100,999999,100),coins:V(e.coins,0,9999999,100),hintsBalance:V(e.hintsBalance,0,9999,5),muted:!!e.muted,musicEnabled:e.musicEnabled===void 0?!0:!!e.musicEnabled,hapticsEnabled:e.hapticsEnabled===void 0?!0:!!e.hapticsEnabled,adsRemoved:!!e.adsRemoved,winStreak:V(e.winStreak,0,99999,0),bestStreak:V(e.bestStreak,0,99999,0),activeTheme:l.includes(e.activeTheme)?e.activeTheme:"sketch",uiMode:r.has(e.uiMode)?e.uiMode:"sky",ownedThemes:l,claimedAchievements:e.claimedAchievements&&typeof e.claimedAchievements=="object"?e.claimedAchievements:{},dailyCompleted:e.dailyCompleted&&typeof e.dailyCompleted=="object"?e.dailyCompleted:{},dailyStreak:V(e.dailyStreak,0,99999,0),lastDailyDate:typeof e.lastDailyDate=="string"?e.lastDailyDate:null,rewardDay:V(e.rewardDay,0,7,0),lastRewardClaimDate:typeof e.lastRewardClaimDate=="string"?e.lastRewardClaimDate:null,lastSpinDate:typeof e.lastSpinDate=="string"?e.lastSpinDate:null,totalSpins:V(e.totalSpins,0,999999,0),duelWins:V(e.duelWins,0,999999,0),duelPlayed:V(e.duelPlayed,0,999999,0),levelsSinceAd:V(e.levelsSinceAd,0,10,0),lastUpdatedAt:V(e.lastUpdatedAt,0,9999999999999,0),dailyMissions:fs(e.dailyMissions),googleAccount:hs(e.googleAccount),googlePromptDismissed:!!e.googlePromptDismissed}}function ei(e,t){var i,o;return!e||t<1||t>4?!1:!!((i=e.chaptersCompleted)!=null&&i[t]||(o=e.completed)!=null&&o[`ch${t}-${ee}`])}function ue(e,t){return e?t===1?!0:t<1||t>4?!1:ue(e,t-1)&&ei(e,t-1):t===1}function Oe(e,t,i){var n;if(!ue(e,t))return!1;const o=Math.max(1,((n=e==null?void 0:e.chapterUnlocked)==null?void 0:n[t])||1);return i>=1&&i<=o}function Fe(e){var t;for(const i of ps){if(!ue(e,i))break;if(!ei(e,i)){const o=Math.max(1,Math.min(ee,((t=e.chapterUnlocked)==null?void 0:t[i])||1));return{chapterId:i,levelInChapter:o}}}return{chapterId:4,levelInChapter:ee}}function Ii(e,t,i,o=3,n=!1){const a=`ch${t}-${i}`;let s=0,r=0,l=null;if(!n){const u=e.completed[a];u?(r=15,typeof u=="number"&&o>u&&(e.completed[a]=o)):(e.completed[a]=o,s=10,r=25,e.iq+=s)}n&&(e.winStreak=0);const c=Math.max(1,e.chapterUnlocked[t]||1);return i>=c&&i<ee?e.chapterUnlocked[t]=i+1:!n&&i>=ee&&(e.chaptersCompleted[t]=!0,e.chapterUnlocked[t]=ee,t<4&&(e.chapterUnlocked[t+1]||0)<1&&(e.chapterUnlocked[t+1]=1,l=t+1)),{iqGain:s,coinsGain:r,unlockedNextChapter:l}}function ti(e){const t=je(e),i=JSON.stringify(t);return JSON.stringify({v:1,sig:at(i),payload:i})}function zi(e){if(!e||typeof e!="string")return structuredClone(we);const t=JSON.parse(e);return t&&t.v===1&&typeof t.payload=="string"?at(t.payload)!==t.sig?structuredClone(we):je(JSON.parse(t.payload)):je(t)}function Le(e,t=!1){if(!e||typeof e!="string")return{ok:!1,state:null};try{const i=JSON.parse(e);if(i&&i.v===1&&typeof i.payload=="string"){const o=at(i.payload,yn)===i.sig,n=t&&at(i.payload,ds)===i.sig;return!o&&!n?{ok:!1,tampered:!0,state:null}:{ok:!0,state:je(JSON.parse(i.payload))}}if(i&&typeof i=="object")return{ok:!0,state:je(i)}}catch{return{ok:!1,corrupted:!0,state:null}}return{ok:!1,state:null}}function wn(){return new Promise(e=>{if(typeof indexedDB>"u"){e(null);return}try{const t=indexedDB.open(cs,1);t.onupgradeneeded=()=>{const i=t.result;i.objectStoreNames.contains(Be)||i.createObjectStore(Be)},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)}catch{e(null)}})}function xs(e){wn().then(t=>{if(t)try{const i=t.transaction(Be,"readwrite");i.objectStore(Be).put(e,xn),i.oncomplete=()=>t.close(),i.onerror=()=>t.close()}catch{t.close()}})}async function vs(){try{const e=localStorage.getItem(Qt),t=Le(e);if(t.tampered)return null;const i=await wn();return i?await new Promise(o=>{try{const a=i.transaction(Be,"readonly").objectStore(Be).get(xn);a.onsuccess=()=>{const s=a.result;i.close();const r=Le(s);if(!r.ok||!r.state){o(null);return}const l=t.ok?t.state.lastUpdatedAt||0:-1,c=r.state.lastUpdatedAt||0;if(!t.ok||c>l){D(r.state),o(r.state);return}o(null)},a.onerror=()=>{i.close(),o(null)}}catch{i.close(),o(null)}}):null}catch{return null}}function ks(){try{const e=localStorage.getItem(Qt);if(e){const i=Le(e);if(i.ok&&i.state){const o=JSON.parse(e);if((o==null?void 0:o.v)===1&&typeof o.payload=="string"){const n=JSON.parse(o.payload);(!n.saveVersion||n.saveVersion<3||n.unlockAllPreview)&&D(i.state)}return i.state}if(i.tampered){const o=structuredClone(we);return D(o),o}}const t=localStorage.getItem(bn);if(t){const i=Le(t);if(i.ok&&i.state)return D(i.state),i.state}for(const i of rs){const o=localStorage.getItem(i);if(o){const n=Le(o,!0);if(n.ok&&n.state)return D(n.state),n.state}}return structuredClone(we)}catch{return structuredClone(we)}}function D(e){try{e&&typeof e=="object"&&(e.lastUpdatedAt=Date.now());const t=ti(e);localStorage.setItem(Qt,t),localStorage.setItem(bn,t),xs(t)}catch{}}function $n(){const e=structuredClone(we);return D(e),e}function Ke(e,t){return e.lastRewardClaimDate!==t}function ws(e,t){if(!Ke(e,t))return null;const i=e.rewardDay>=7?0:e.rewardDay,o=vn[i];return e.rewardDay=i+1,e.lastRewardClaimDate=t,e.hintsBalance+=o.hints,e.coins+=o.coins,e.iq+=o.iq,D(e),o}function tt(e){const t=[];for(const i of kn)!e.claimedAchievements[i.id]&&i.check(e)&&(e.claimedAchievements[i.id]=!0,e.coins+=i.rewardCoins,t.push(i));return t.length>0&&D(e),t}function Lt(e){return e>=1e3?"Cosmic Brain":e>=500?"Grandmaster":e>=260?"Mastermind":e>=180?"Genius":e>=140?"Sharp Detective":e>=115?"Clever Thinker":"Rookie Sleuth"}function ii(e){const t=[{name:"Rookie Sleuth",min:100},{name:"Clever Thinker",min:115},{name:"Sharp Detective",min:140},{name:"Genius",min:180},{name:"Mastermind",min:260},{name:"Grandmaster",min:500},{name:"Cosmic Brain",min:1e3}];let i=0;for(let r=0;r<t.length;r++)e>=t[r].min&&(i=r);const o=t[i],n=t[i+1]||null;if(!n)return{rank:o.name,nextRank:null,nextIq:null,pct:100};const a=Math.max(1,n.min-o.min),s=Math.max(4,Math.min(100,Math.round((e-o.min)/a*100)));return{rank:o.name,nextRank:n.name,nextIq:n.min,pct:s}}function Ri(e){try{const t=String(e||"").trim();if(!t)return{ok:!1,error:"Please paste a ClueGleam backup code first."};let i=t;t.startsWith("{")||(i=decodeURIComponent(escape(atob(t))));const o=Le(i,!0);return!o.ok||!o.state?{ok:!1,error:"Invalid or tampered ClueGleam backup code."}:{ok:!0,state:o.state}}catch{return{ok:!1,error:"Could not read backup code. Copy the full code and retry."}}}function vt(e){const t=ti(e);return btoa(unescape(encodeURIComponent(t)))}function Ge(e,t,i){if(fe.isNativePlatform()){as().then(o=>{o?e():t(e,i)});return}t(e,i)}function $s(e,t){return e.adsRemoved||t&&t<=3&&e.chapterUnlocked[1]<=3?!1:(e.levelsSinceAd=(e.levelsSinceAd||0)+1,e.levelsSinceAd>=3?(e.levelsSinceAd=0,D(e),!0):(D(e),!1))}async function Ss(){return fe.isNativePlatform()?await ls():!1}const Sn="cluegleam_cloud_save_v1.json",Mt="cluegleam_google_client_id";function Es(e=""){try{const t=localStorage.getItem(Mt)||"";if(t&&t.includes(".apps.googleusercontent.com"))return t.trim()}catch{}return typeof e=="string"&&e.includes(".apps.googleusercontent.com")?e.trim():""}function Cs(e=""){try{const t=String(e||"").trim();t?localStorage.setItem(Mt,t):localStorage.removeItem(Mt)}catch{}}function Ts(){return new Promise(e=>{var o,n,a,s;if(typeof window>"u"||(n=(o=window.google)==null?void 0:o.accounts)!=null&&n.oauth2){e(!!((s=(a=window.google)==null?void 0:a.accounts)!=null&&s.oauth2));return}const t=document.querySelector('script[data-cg-gsi="1"]');if(t){t.addEventListener("load",()=>{var r,l;return e(!!((l=(r=window.google)==null?void 0:r.accounts)!=null&&l.oauth2))}),t.addEventListener("error",()=>e(!1));return}const i=document.createElement("script");i.src="https://accounts.google.com/gsi/client",i.async=!0,i.defer=!0,i.dataset.cgGsi="1",i.onload=()=>{var r,l;return e(!!((l=(r=window.google)==null?void 0:r.accounts)!=null&&l.oauth2))},i.onerror=()=>e(!1),document.head.appendChild(i)})}async function Ls(e){const t=await fetch("https://www.googleapis.com/oauth2/v3/userinfo",{headers:{Authorization:`Bearer ${e}`}});return t.ok?t.json():null}async function Ms(e){var n;const t=encodeURIComponent(`name='${Sn}' and trashed=false`),i=await fetch(`https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=${t}&fields=files(id,name,modifiedTime)`,{headers:{Authorization:`Bearer ${e}`}});return i.ok&&((n=(await i.json()).files)==null?void 0:n[0])||null}async function Bs({clientId:e,currentProgress:t}){var o,n;return!e||typeof e!="string"||!e.includes(".apps.googleusercontent.com")?{ok:!1,mode:"needs-client-id",error:"Live Google Drive OAuth Client ID is not configured yet."}:!await Ts()||!((n=(o=window.google)==null?void 0:o.accounts)!=null&&n.oauth2)?{ok:!1,mode:"offline",error:"Could not load Google Sign-In SDK (check internet connection)."}:new Promise(a=>{try{window.google.accounts.oauth2.initTokenClient({client_id:e,prompt:"select_account",scope:"https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/drive.appdata",callback:async r=>{if(!r||r.error||!r.access_token){a({ok:!1,mode:"cancelled",error:(r==null?void 0:r.error_description)||"Sign-in cancelled."});return}const l=r.access_token;try{const c=await Ls(l),u=await Ms(l);let p=null;if(u!=null&&u.id){const f=await fetch(`https://www.googleapis.com/drive/v3/files/${u.id}?alt=media`,{headers:{Authorization:`Bearer ${l}`}});if(f.ok){const g=await f.text();p=zi(g)}}const d=Object.keys((t==null?void 0:t.completed)||{}).length,h=Object.keys((p==null?void 0:p.completed)||{}).length,m=p&&(h>d||h===d&&(p.iq||0)>(t.iq||0))?p:t,b=ti({...m,playerName:(c==null?void 0:c.name)||m.playerName,googleAccount:{linked:!0,email:(c==null?void 0:c.email)||"",displayName:(c==null?void 0:c.name)||m.playerName||"Player",lastSyncedAt:Date.now(),driveSynced:!0}});if(u!=null&&u.id)await fetch(`https://www.googleapis.com/upload/drive/v3/files/${u.id}?uploadType=media`,{method:"PATCH",headers:{Authorization:`Bearer ${l}`,"Content-Type":"application/json"},body:b});else{const f={name:Sn,parents:["appDataFolder"]},g="cluegleam_boundary_7492",v=`--${g}\r
Content-Type: application/json; charset=UTF-8\r
\r
${JSON.stringify(f)}\r
--${g}\r
Content-Type: application/json\r
\r
${b}\r
--${g}--`;await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart",{method:"POST",headers:{Authorization:`Bearer ${l}`,"Content-Type":`multipart/related; boundary=${g}`},body:v})}a({ok:!0,mode:"google-drive-live",email:(c==null?void 0:c.email)||"",displayName:(c==null?void 0:c.name)||m.playerName||"Player",restoredFromCloud:!!(p&&h>d),mergedState:zi(b)})}catch{a({ok:!1,mode:"error",error:"Google Drive sync failed. Please try again."})}}}).requestAccessToken({prompt:"select_account"})}catch{a({ok:!1,mode:"error",error:"Google Sign-In unavailable in this browser."})}})}const Di=3,ni=3e3,As=15e3,Is="CLUEGLEAM-DUEL-2026",zs=[Gt,Nt,jt,tn,Ht,nn,on,rn,ln,dn,Ui,Vi,Wi,Ki,Qi,Ji,Xi,Zi,Yi,cn,an];function En(e){let t=2166136261;const i=`${Is}:${e}`;for(let o=0;o<i.length;o++)t^=i.charCodeAt(o),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function Rs(){return Math.floor(1e5+Math.random()*899999)}function ie(e){return`${(Math.max(0,Number(e)||0)/1e3).toFixed(1)}s`}function Ds(e,t="mixed"){const i=Math.max(1,Math.floor(Number(e)||100001)),o=se(i);return N(o,zs).slice(0,Di).map((a,s)=>{const r=t==="easy"?1:t==="medium"?2:t==="hard"?4:Math.min(4,s+2),l=se(i*7919+(s+1)*3571),c=Math.min(4,r);return{...a(l,c,s+1,r),id:`duel-${i}-${s+1}`,isDuel:!0,duelRound:s+1,duelTotal:Di}})}function Ps(e){return btoa(unescape(encodeURIComponent(e))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function qs(e){let t=e.replace(/-/g,"+").replace(/_/g,"/");for(;t.length%4;)t+="=";return decodeURIComponent(escape(atob(t)))}function Hs({seed:e,diff:t="mixed",hostName:i="Player",hostAvatar:o="preset:sleuth",rawMs:n=0,mistakes:a=0}){const s={v:1,s:Math.max(1,Math.floor(Number(e)||100001)),d:["easy","medium","hard","mixed"].includes(t)?t:"mixed",n:String(i||"Player").trim().slice(0,16)||"Player",a:String(o||"preset:sleuth").slice(0,64),t:Math.max(100,Math.round(Number(n)||100)),m:Math.max(0,Math.floor(Number(a)||0))},r=JSON.stringify(s),l=JSON.stringify({p:s,g:En(r)}),c=`CGD1-${Ps(l)}`,u=`https://santosh823358.github.io/ClueGleam/?duel=${encodeURIComponent(c)}`,p=s.t+s.m*ni;return{code:c,url:u,scoreMs:p}}function Cn(e){try{let t=String(e||"").trim();if(!t)return{ok:!1,error:"Paste a valid Challenge Code or Link first."};if(t.includes("duel=")){const r=/[?&]duel=([^&\s]+)/.exec(t);r&&(t=decodeURIComponent(r[1]))}if(!t.startsWith("CGD1-"))return{ok:!1,error:"Invalid Challenge format (must start with CGD1-)."};const i=JSON.parse(qs(t.slice(5)));if(!i||!i.p||typeof i.g!="string")return{ok:!1,error:"Corrupted challenge payload."};const o=JSON.stringify(i.p);if(En(o)!==i.g)return{ok:!1,error:"Challenge signature verification failed."};const n=i.p,a=Math.max(100,Math.round(Number(n.t)||100)),s=Math.max(0,Math.floor(Number(n.m)||0));return{ok:!0,code:t,challenge:{seed:Math.max(1,Math.floor(Number(n.s)||100001)),diff:["easy","medium","hard","mixed"].includes(n.d)?n.d:"mixed",hostName:String(n.n||"Friend").slice(0,16),hostAvatar:String(n.a||"preset:sleuth"),rawMs:a,mistakes:s,scoreMs:a+s*ni}}}catch{return{ok:!1,error:"Could not read that challenge code."}}}class Gs{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.musicEnabled=!0,this.hapticsEnabled=!0,this._bgmTimer=null,this._bgmStep=0,this._mood="lobby",this._unlocked=!1,typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.hidden?this.stopMusic():this._unlocked&&!this.muted&&this.musicEnabled&&(this.ensureContext(),this.startMusicIfAllowed(!0))})}isRunning(){return!!(this.ctx&&this.ctx.state==="running")}ensureContext(){if(this.muted||typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(t){this.ctx=new t;const i=this.ctx.createDynamicsCompressor();i.threshold.value=-16,i.knee.value=18,i.ratio.value=4,i.attack.value=.005,i.release.value=.12,i.connect(this.ctx.destination),this.master=i}}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().then(()=>{this._unlocked&&!this.muted&&this.musicEnabled&&!this._bgmTimer&&this.startMusicIfAllowed(!0)}).catch(()=>{}),this.ctx}unlockFromGesture(){this._unlocked=!0;const t=this.ensureContext();return!this.muted&&this.musicEnabled&&this.startMusicIfAllowed(!0),!!(t&&t.state==="running")}setMusicMood(t="lobby"){const i=["lobby","play","duel"].includes(t)?t:"lobby";this._mood!==i&&(this._mood=i,this._bgmTimer&&(this.stopMusic(),this.startMusicIfAllowed(!1)))}setMuted(t){this.muted=!!t,this.muted?this.stopMusic():this._unlocked&&(this.ensureContext(),this.musicEnabled&&this.startMusicIfAllowed(!0))}setMusicEnabled(t){this.musicEnabled=!!t,this.musicEnabled?this._unlocked&&!this.muted&&(this.ensureContext(),this.startMusicIfAllowed(!0)):this.stopMusic()}setHapticsEnabled(t){this.hapticsEnabled=!!t}vibrate(t){if(!(!this.hapticsEnabled||typeof navigator>"u"||!navigator.vibrate))try{navigator.vibrate(t)}catch{}}startMusicIfAllowed(t=!1){if(this.muted||!this.musicEnabled||this._bgmTimer||typeof window>"u"||typeof document<"u"&&document.hidden)return;const i={lobby:{stepMs:380,lead:[523.25,0,659.25,587.33,523.25,0,392,440,523.25,0,659.25,783.99,659.25,587.33,440,392],bass:[130.81,0,196,0,164.81,0,196,0,174.61,0,196,0,146.83,0,196,0],leadVol:.048,bassVol:.045},play:{stepMs:360,lead:[392,523.25,0,659.25,587.33,523.25,440,0,392,493.88,587.33,0,659.25,587.33,523.25,0],bass:[130.81,0,130.81,196,146.83,0,146.83,196,164.81,0,164.81,220,146.83,0,196,0],leadVol:.042,bassVol:.038},duel:{stepMs:280,lead:[523.25,659.25,783.99,0,659.25,783.99,880,0,783.99,659.25,587.33,659.25,523.25,0,783.99,0],bass:[130.81,130.81,196,130.81,146.83,146.83,220,146.83,164.81,164.81,246.94,164.81,196,196,293.66,196],leadVol:.052,bassVol:.05}},o=i[this._mood]||i.lobby,n=()=>{if(this.muted||!this.musicEnabled||typeof document<"u"&&document.hidden){this.stopMusic();return}const a=this.ensureContext();if(!a||a.state!=="running")return;const s=this._bgmStep%o.lead.length,r=o.lead[s],l=o.bass[s];this._bgmStep++,r>0&&(this._playSoftNote(a,r,.28,"sine",o.leadVol),this._playSoftNote(a,r*1.5,.16,"triangle",o.leadVol*.22)),l>0&&this._playSoftNote(a,l,.32,"triangle",o.bassVol),s%2===1&&this._playTickHat(a,s%4===3?.016:.008)};t&&n(),this._bgmTimer=window.setInterval(n,o.stepMs)}stopMusic(){this._bgmTimer&&typeof window<"u"&&(window.clearInterval(this._bgmTimer),this._bgmTimer=null)}_playSoftNote(t,i,o,n,a){const s=this.master||t.destination,r=t.currentTime,l=t.createOscillator(),c=t.createGain();l.type=n,l.frequency.setValueAtTime(i,r),c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(a,r+.018),c.gain.exponentialRampToValueAtTime(1e-4,r+o),l.connect(c),c.connect(s),l.start(r),l.stop(r+o+.02)}_playTickHat(t,i=.012){const o=this.master||t.destination,n=t.currentTime,a=t.createOscillator(),s=t.createGain();a.type="square",a.frequency.setValueAtTime(3200,n),a.frequency.exponentialRampToValueAtTime(1400,n+.03),s.gain.setValueAtTime(1e-4,n),s.gain.exponentialRampToValueAtTime(i,n+.004),s.gain.exponentialRampToValueAtTime(1e-4,n+.035),a.connect(s),s.connect(o),a.start(n),a.stop(n+.04)}playTone(t,i=.08,o="sine",n=.1,a=0,s=null){this._unlocked=!0;const r=this.ensureContext();if(!r)return;this.musicEnabled&&!this._bgmTimer&&this.startMusicIfAllowed(!1);const l=this.master||r.destination,c=r.currentTime+a,u=r.createOscillator(),p=r.createGain();u.type=o,u.frequency.setValueAtTime(t,c),s&&u.frequency.exponentialRampToValueAtTime(s,c+i),p.gain.setValueAtTime(1e-4,c),p.gain.exponentialRampToValueAtTime(n,c+.012),p.gain.exponentialRampToValueAtTime(1e-4,c+i),u.connect(p),p.connect(l),u.start(c),u.stop(c+i+.02)}playTap(){this.vibrate(10),this.playTone(580,.055,"triangle",.1)}playPop(){this.vibrate(16),this.playTone(420,.09,"sine",.12,0,820)}playCoin(){this.vibrate([12,20,16]),this.playTone(1046.5,.09,"sine",.11,0),this.playTone(1318.5,.18,"triangle",.11,.07)}playClink(){this.vibrate(12),this.playTone(1080,.11,"triangle",.1,0,880)}playBuzz(){this.vibrate([32,26,32]),this.playTone(170,.14,"sawtooth",.08,0,120),this.playTone(140,.16,"sawtooth",.08,.11,100)}playSpark(){this.vibrate(14),this.playTone(880,.09,"square",.055,0,440)}playHint(){this.vibrate(18),this.playTone(660,.1,"sine",.1),this.playTone(990,.16,"sine",.1,.07)}playVictory(){this.vibrate([18,35,25,35,45]),[523.25,659.25,783.99,1046.5,1318.5].forEach((i,o)=>{this.playTone(i,.34,o%2===0?"triangle":"sine",.12,o*.062)})}playCombo(t=2){const i=523.25*Math.pow(1.06,Math.min(8,t));this.vibrate([14,18,22]),this.playTone(i,.16,"triangle",.11,0),this.playTone(i*1.25,.22,"sine",.11,.055)}}const $=new Gs;typeof window<"u"&&(window.__cgSoundEngine=$);function Ns(e,t){e.beginPath();for(let i=0;i<10;i++){const o=i%2===0?t:t*.45,n=i*Math.PI/5-Math.PI/2,a=Math.cos(n)*o,s=Math.sin(n)*o;i===0?e.moveTo(a,s):e.lineTo(a,s)}e.closePath(),e.fill()}function re(){const e=document.createElement("canvas");e.style.position="fixed",e.style.inset="0",e.style.width="100%",e.style.height="100%",e.style.pointerEvents="none",e.style.zIndex="100",document.body.appendChild(e);const t=Math.min(window.devicePixelRatio||1,2);e.width=window.innerWidth*t,e.height=window.innerHeight*t;const i=e.getContext("2d");i.setTransform(t,0,0,t,0,0);const o=["#facc15","#38bdf8","#f43f5e","#4ade80","#a855f7","#fb923c","#fde047"],n=["rect","rect","circle","star"],a=window.innerWidth,s=window.innerHeight,r=Array.from({length:84},(u,p)=>{const d=p%3,h=d===0?a*.16:d===1?a*.84:a*(.3+Math.random()*.4),m=d===2?s*.42:s*.62;return{x:h,y:m,vx:(d===0?4.5:d===1?-4.5:0)+(Math.random()-.5)*11,vy:(d===2?-8:-11)-Math.random()*8,w:6+Math.random()*6,h:4.5+Math.random()*5,rot:Math.random()*Math.PI*2,vrot:(Math.random()-.5)*.24,shape:n[p%n.length],color:o[Math.floor(Math.random()*o.length)],life:1}});let l=0;function c(){l++,i.clearRect(0,0,a,s);let u=!1;for(const p of r)p.x+=p.vx,p.y+=p.vy,p.vy+=.34,p.vx*=.985,p.rot+=p.vrot,l>58&&(p.life-=.025),p.life>0&&p.y<s+40&&(u=!0,i.save(),i.globalAlpha=Math.max(0,p.life),i.translate(p.x,p.y),i.rotate(p.rot),i.fillStyle=p.color,p.shape==="star"?Ns(i,p.w*.65):p.shape==="circle"?(i.beginPath(),i.arc(0,0,p.w*.42,0,Math.PI*2),i.fill()):i.fillRect(-p.w/2,-p.h/2,p.w,p.h),i.restore());u&&l<130?requestAnimationFrame(c):e.remove()}requestAnimationFrame(c)}const js=[{chapterId:1,levelInChapter:1,badge:"Beginner Trick",diffCls:"diff-easy",diffIco:"🟢",diffTxt:"EASY",desc:"Throw the word DARK in the trash to light the room!"},{chapterId:1,levelInChapter:2,badge:"Mini Detective",diffCls:"diff-easy",diffIco:"🟢",diffTxt:"EASY",desc:"Inspect suspects & lift hats to catch the cookie thief."},{chapterId:1,levelInChapter:21,badge:"Ancient Grandma",diffCls:"diff-easy",diffIco:"👵",diffTxt:"GRANDMA",desc:"Brew Grandma's secret herbal potion matching her poetic recipe!"},{chapterId:2,levelInChapter:1,badge:"Wipe & Crack",diffCls:"diff-medium",diffIco:"🟡",diffTxt:"MEDIUM",desc:"Scrub dust off the chalkboard to crack the safe PIN."},{chapterId:3,levelInChapter:1,badge:"Advanced Logic",diffCls:"diff-hard",diffIco:"🟠",diffTxt:"HARD",desc:"Find 1 heavy fake coin among 8 in just 2 weighings."},{chapterId:4,levelInChapter:1,badge:"Mastermind Grid",diffCls:"diff-master",diffIco:"🟣",diffTxt:"MASTER",desc:"Flip connected security nodes to turn all 9 green."}],Os=`
<svg viewBox="0 0 36 36" width="28" height="28" style="pointer-events:none;">
  <polygon points="18,3 22.6,12.5 33,14 25.5,21.3 27.3,31.7 18,26.8 8.7,31.7 10.5,21.3 3,14 13.4,12.5" fill="#fde047" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/>
</svg>`,Pi=`
<svg viewBox="0 0 32 32" width="22" height="22" style="pointer-events:none; flex-shrink:0;">
  <circle cx="16" cy="16" r="13" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
  <circle cx="16" cy="16" r="8" fill="#ef4444"/>
  <circle cx="16" cy="16" r="3.5" fill="#ffffff"/>
</svg>`;function Fs(e,t){var g,v;const{onBack:i,onPlayShowcase:o,onSoundTap:n,onSoundPop:a,onOpenLines:s,onOpenDots:r}=t;e.innerHTML=`
    <div class="container">
      <div class="play-topbar">
        <button id="demo-lines" class="play-icon-btn menu-trig-btn" title="Game Menu">☰</button>
        <div class="play-level-heading" style="font-size:1.3rem;">Demo Lab</div>
        <div style="display:flex; gap:6px; align-items:center;">
          <button id="demo-back" class="play-icon-btn" title="Home">←</button>
          <button id="demo-dots" class="play-icon-btn menu-trig-btn" title="Quick Options">⋮</button>
        </div>
      </div>

      <div class="hero" style="margin-top:12px;">
        <div class="badge">🧪 Interactive Practice</div>
        <h1 style="font-size:clamp(1.75rem, 4.4vw, 2.35rem);">TRY THE DEMO LAB</h1>
        <p>
          Practice dragging &amp; dropping on the sandbox pad below,
          or test 5 signature puzzles from Easy to Master!
        </p>

        <!-- 5-Second Interactive Practice Pad -->
        <div id="practice-pad" style="position:relative; margin:16px auto 4px; max-width:460px; height:114px; background:#fffbeb; color:#1e293b; border:3px dashed #1e293b; border-radius:20px; overflow:hidden; box-shadow:inset 0 2px 6px rgba(15,23,42,0.06);">
          <div style="position:absolute; left:14px; top:10px; font-size:0.76rem; font-weight:900; color:#64748b;">
            PRACTICE PAD: Drag the Golden Star into the Target
          </div>
          <div id="prac-target" style="position:absolute; right:22px; top:38px; width:126px; height:54px; background:#dcfce7; border:3px solid #1e293b; border-radius:14px; display:flex; align-items:center; justify-content:center; gap:6px; font-weight:900; font-size:0.84rem; box-shadow:0 3px 0 #1e293b;">
            ${Pi}
            <span>DROP HERE</span>
          </div>
          <div id="prac-star" style="position:absolute; left:30px; top:40px; width:54px; height:54px; background:#fef9c3; border:3px solid #1e293b; border-radius:16px; display:flex; align-items:center; justify-content:center; cursor:grab; box-shadow:0 4px 0 #1e293b; touch-action:none;">
            ${Os}
          </div>
        </div>
      </div>

      <div class="level-grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
        ${js.map(k=>`
          <div class="chapter-card" style="margin-top:0; display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="badge">${k.badge}</span>
                <span class="diff-pill ${k.diffCls}">${k.diffIco} ${k.diffTxt}</span>
              </div>
              <h3 style="margin:8px 0 4px;">Ch${k.chapterId} • Level ${k.levelInChapter}</h3>
              <p style="margin:0; font-size:0.86rem; color:var(--muted); font-weight:700;">${k.desc}</p>
            </div>
            <button class="btn btn-primary btn-sm demo-launch" data-ch="${k.chapterId}" data-lvl="${k.levelInChapter}">
              ▶ Try This Demo
            </button>
          </div>
        `).join("")}
      </div>
    </div>
  `,document.getElementById("demo-back").onclick=()=>{n(),i()},(g=document.getElementById("demo-lines"))==null||g.addEventListener("click",()=>{n(),s==null||s()}),(v=document.getElementById("demo-dots"))==null||v.addEventListener("click",()=>{n(),r==null||r()}),e.querySelectorAll(".demo-launch").forEach(k=>{k.onclick=()=>{n(),o(Number(k.dataset.ch),Number(k.dataset.lvl))}});const l=document.getElementById("prac-star"),c=document.getElementById("prac-target"),u=document.getElementById("practice-pad");let p=!1,d=0,h=0,m=34,b=40;l.addEventListener("pointerdown",k=>{var w;k.preventDefault(),p=!0,d=k.clientX,h=k.clientY,m=parseFloat(l.style.left),b=parseFloat(l.style.top),(w=l.setPointerCapture)==null||w.call(l,k.pointerId),l.style.cursor="grabbing"}),l.addEventListener("pointermove",k=>{if(!p)return;const w=Math.max(6,Math.min(u.clientWidth-60,m+k.clientX-d)),L=Math.max(28,Math.min(u.clientHeight-58,b+k.clientY-h));l.style.left=`${w}px`,l.style.top=`${L}px`});const f=k=>{var E;if(!p)return;p=!1,l.style.cursor="grab",(E=l.releasePointerCapture)==null||E.call(l,k.pointerId);const w=l.getBoundingClientRect(),L=c.getBoundingClientRect();!(w.right<L.left||w.left>L.right||w.bottom<L.top||w.top>L.bottom)&&(a(),c.innerHTML=`${Pi}<span>SOLVED!</span>`,c.style.background="#fde047",l.style.left="34px",l.style.top="40px")};l.addEventListener("pointerup",f),l.addEventListener("pointercancel",f)}function _s(e,t){var u,p,d;const{onBack:i,onStartFirstLevel:o,onOpenDemo:n,onSoundTap:a,onOpenLines:s,onOpenDots:r}=t,l=[{num:"01",badgeColor:"#bae6fd",icon:"👆",title:"Tap & Inspect Everything",body:"Do not just tap the obvious answer! Tap switches, doors, suspects, buttons, and even suspicious objects to see how the scene reacts."},{num:"02",badgeColor:"#fde047",icon:"✋",title:"Drag, Move & Stretch",body:"Almost anything can move! Drag hats off suspects, slide paintings off walls, stretch ladders, move finish flags, or even drag words from the question!"},{num:"03",badgeColor:"#fed7aa",icon:"🔦",title:"Wipe, Scan & Combine",body:"Use sponges to scrub away dust, drag UV flashlights or magnifying glasses to uncover hidden lies, and combine items like coins into broken circuits."},{num:"04",badgeColor:"#e9d5ff",icon:"🧠",title:"Read Clues & Deduce",body:"In Chapters 3 & 4, read sticky-note math clues, balance gold coins on scales, pour exact water volumes, and outsmart liar guards."},{num:"05",badgeColor:"#bbf7d0",icon:"🔑",title:"Stuck? Use the Hint Vault",body:"Tap Hint anytime during a puzzle for a clear nudge. Out of Hints? Claim your 7-Day Daily Reward, solve the Daily IQ, or watch a short Rewarded Ad."},{num:"06",badgeColor:"#fbcfe8",icon:"🎁",title:"Play Daily for Rewards & Updates",body:"Open the Daily Rewards calendar every day for free Hints & IQ boosts! Future updates will keep adding new 500-level chapters automatically."}];e.innerHTML=`
    <div class="container">
      <div class="play-topbar">
        <button id="htp-lines" class="play-icon-btn menu-trig-btn" title="Game Menu">☰</button>
        <div class="play-level-heading" style="font-size:1.28rem;">Player Guide</div>
        <div style="display:flex; gap:6px; flex-shrink:0; align-items:center;">
          <button id="htp-play" class="btn btn-primary btn-sm">▶ Play</button>
          <button id="htp-dots" class="play-icon-btn menu-trig-btn" title="Quick Options">⋮</button>
        </div>
      </div>

      <div class="hero" style="margin-top:12px;">
        <div class="badge">📖 How to Play ClueGleam</div>
        <h1 style="font-size:clamp(1.7rem, 4.2vw, 2.3rem);">MASTER EVERY TRAP</h1>
        <p>
          Watch the 19-second walkthrough video below or read the 6 simple tips — anyone can play on Mobile, Laptop, or PC!
        </p>

        <div class="video-guide-box">
          <video
            id="tutorial-video"
            src="./tutorial-guide.mp4"
            controls
            playsinline
            preload="metadata"
            style="width:100%; display:block; border-radius:16px; background:#0f172a;"
          ></video>
        </div>
      </div>

      <div class="level-grid" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));">
        ${l.map(h=>`
          <div class="chapter-card" style="margin-top:0;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
              <span class="guide-step-pill" style="background:${h.badgeColor};">STEP ${h.num}</span>
              <span style="font-size:1.45rem; line-height:1;">${h.icon}</span>
            </div>
            <h3 style="margin:0 0 6px;">${h.title}</h3>
            <p style="margin:0; font-size:0.88rem; color:var(--muted); font-weight:700; line-height:1.45;">
              ${h.body}
            </p>
          </div>
        `).join("")}
      </div>
    </div>
  `,(u=document.getElementById("htp-lines"))==null||u.addEventListener("click",()=>{a(),s==null||s()}),(p=document.getElementById("htp-dots"))==null||p.addEventListener("click",()=>{a(),r==null||r()}),(d=document.getElementById("htp-back"))==null||d.addEventListener("click",()=>{a(),i()});const c=document.getElementById("htp-demo");c&&n&&(c.onclick=()=>{a(),n()}),document.getElementById("htp-play").onclick=()=>{a(),o()}}function Us(e){const t=Z(),i=Ke(e,t),o=e.rewardDay||0;return`
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:480px;">
        <div class="badge">🎁 7-Day Daily Rewards</div>
        <h2 style="margin:10px 0 4px;">Daily Play Streak Bonus</h2>
        <p style="color:var(--muted); font-weight:700; font-size:0.86rem; margin:0 0 12px;">
          Come back every day to earn free Hints &amp; IQ points!
        </p>

        <div class="reward-grid">
          ${vn.map((n,a)=>{const s=a<o,r=i&&a===(o>=7?0:o);return`
              <div class="reward-cell ${s?"claimed":""} ${r?"today":""} ${n.day===7?"jackpot":""}">
                <div style="font-size:0.72rem; font-weight:900;">DAY ${n.day}</div>
                <div style="font-size:1.15rem;">${s?"✅":n.day===7?"👑":"🔑"}</div>
                <div style="font-size:0.72rem; font-weight:800;">+${n.hints}🔑 +${n.coins}🪙<br/>+${n.iq} IQ</div>
              </div>
            `}).join("")}
        </div>

        <div class="modal-actions">
          ${i?`<button id="claim-daily-btn" class="btn btn-primary">🎁 Claim Today's Reward!</button>`:`<button class="btn" disabled>✓ Today's Reward Already Claimed</button>`}
          <button id="open-daily-iq-from-rew" class="btn btn-blue">📅 Play Today's Daily IQ Puzzle</button>
          <button id="close-modal" class="btn">Close</button>
        </div>
      </div>
    </div>
  `}function Vs(e){const t=Z(),i=Ke(e,t);return`
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:440px;">
        <div class="badge">🔑 Hint Vault</div>
        <h2 style="margin:10px 0 6px;">Balance: ${e.hintsBalance} Hints</h2>
        <p style="color:var(--muted); font-weight:700; font-size:0.88rem; margin:0 0 10px;">
          Coins: <b>🪙 ${e.coins}</b> • Earn or trade Coins for Hints anytime!
        </p>

        <div class="modal-actions">
          <button id="hv-watch-ad" class="btn btn-gold">🎬 Sponsored Bonus (+3 Free Hints)</button>
          <button id="hv-buy-coins" class="btn btn-blue" ${e.coins<100?"disabled":""}>
            🪙 Trade 100 Coins → +3 Hints
          </button>
          <button id="hv-daily-reward" class="btn btn-primary" ${i?"":"disabled"}>
            ${i?"🎁 Claim Daily Login Bonus":"✓ Daily Login Bonus Claimed"}
          </button>
          <button id="hv-open-store" class="btn">🛒 Open Store &amp; Themes</button>
          <button id="close-modal" class="btn">Close</button>
        </div>
      </div>
    </div>
  `}const Bt=[{label:"+50 🪙",coins:50,hints:0},{label:"+2 🔑",coins:0,hints:2},{label:"+100 🪙",coins:100,hints:0},{label:"+3 🔑",coins:0,hints:3},{label:"+200 🪙",coins:200,hints:0},{label:"+5 🔑",coins:0,hints:5}];function Ws(e,t){const i=Z(),o=e.lastSpinDate!==i;return`
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:430px;">
        <div class="badge">🎡 Lucky Spin Wheel</div>
        <h2 style="margin:8px 0 4px;">Win Coins &amp; Hints!</h2>
        <p style="color:var(--muted); font-weight:700; font-size:0.84rem; margin:0;">
          Prizes: +50🪙, +100🪙, +200🪙, +2🔑, +3🔑, +5🔑
        </p>

        <div class="wheel-wrap">
          <div class="wheel-pointer">🔻</div>
          <div id="lucky-disc" class="wheel-disc" style="transform:rotate(${t.angle}deg);">
            ${Array.from({length:12},(n,a)=>`<span class="wheel-peg" style="transform:rotate(${a*30}deg) translateY(-105px);"></span>`).join("")}
            ${Bt.map((n,a)=>`<div class="wheel-slice-label" style="transform:rotate(${a*60+30}deg) translateY(-68px);">${n.label}</div>`).join("")}
          </div>
          <button id="wheel-center-spin" class="wheel-spin-hub" ${t.spinning?"disabled":""}>
            SPIN
          </button>
        </div>

        <div id="wheel-result" style="min-height:24px; font-weight:900; color:#0284c7; font-size:0.95rem;">
          ${t.lastMsg||(o?"🎁 1 Free Daily Spin Ready!":"Tap SPIN or Watch Bonus for another spin!")}
        </div>

        <div class="modal-actions">
          ${o?`<button id="btn-spin-free" class="btn btn-primary" ${t.spinning?"disabled":""}>🎡 Spin Free Now!</button>`:`<button id="btn-spin-ad" class="btn btn-gold" ${t.spinning?"disabled":""}>🎬 Claim Bonus Spin!</button>`}
          <button id="close-modal" class="btn" ${t.spinning?"disabled":""}>Close</button>
        </div>
      </div>
    </div>
  `}function Ys(e){const t=ii(e.iq);return`
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:460px;">
        <div class="badge">🏆 Trophies &amp; Milestones</div>
        <h2 style="margin:10px 0 6px;">Your Brain Badges</h2>

        <div class="rank-progress-box">
          <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:900;">
            <span>🧠 ${t.rank} (IQ ${e.iq})</span>
            <span>🔥 Best Streak: ${e.bestStreak||0}x</span>
          </div>
          <div class="progress-wrap" style="margin-top:6px; height:9px;">
            <div class="progress-fill" style="width:${t.pct}%"></div>
          </div>
          <div style="font-size:0.72rem; color:var(--muted); font-weight:800; margin-top:4px;">
            ${t.nextRank?`Next Rank: ${t.nextRank} at ${t.nextIq} IQ`:"🏆 Highest Brain Rank Reached!"}
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:8px; max-height:260px; overflow-y:auto; text-align:left;">
          ${kn.map(i=>{const o=!!e.claimedAchievements[i.id];return`
              <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 12px; border:2.5px solid #1e293b; border-radius:14px; color:#1e293b; background:${o?"#dcfce7":"#f8fafc"};">
                <div>
                  <div style="font-weight:900; font-size:0.9rem;">${o?"🏆":"🔒"} ${i.title}</div>
                  <div style="font-size:0.78rem; color:#64748b; font-weight:700;">${i.desc}</div>
                </div>
                <span class="badge" style="background:${o?"#bbf7d0":"#fef08a"};">+${i.rewardCoins} 🪙</span>
              </div>
            `}).join("")}
        </div>

        <div class="modal-actions">
          <button id="close-modal" class="btn btn-primary">Back</button>
        </div>
      </div>
    </div>
  `}function Ks(e,t=""){return`
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:470px; max-height:90dvh; overflow-y:auto;">
        <div class="badge">🛒 ClueGleam Store &amp; Themes</div>
        <h2 style="margin:8px 0 4px;">VIP, Packs &amp; Themes</h2>
        <p style="color:var(--muted); font-weight:700; font-size:0.86rem; margin:0 0 8px;">
          Balance: <b>🪙 ${e.coins} Coins</b> &nbsp;|&nbsp; <b>🔑 ${e.hintsBalance} Hints</b>
        </p>
        ${t?`<div style="background:#dbeafe; color:#1e3a8a; border:2px solid #1e293b; border-radius:12px; padding:6px 10px; font-size:0.8rem; font-weight:900; margin-bottom:8px;">${t}</div>`:""}

        <div class="modal-actions" style="margin-top:8px;">
          <button id="buy-noads" class="btn btn-primary" ${e.adsRemoved?"disabled":""}>
            ${e.adsRemoved?"✓ VIP No-Ads Active":"🚫 Activate VIP • Remove Forced Ads"}
          </button>
          <button id="buy-starter" class="btn btn-gold">
            ⚡ Starter Boost: +15🔑 +500🪙 (Free Welcome Gift)
          </button>
          <button id="buy-hints-coins" class="btn btn-blue">
            🪙 Trade 100 Coins → +3 Hints
          </button>
        </div>

        <div style="margin-top:16px; text-align:left;">
          <div style="font-weight:900; font-size:0.86rem; margin-bottom:8px;">🎨 Puzzle Board Themes</div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
            ${Jt.map(i=>{const o=e.ownedThemes.includes(i.id),n=e.activeTheme===i.id;return`
                <button class="btn btn-sm theme-buy-btn" data-th="${i.id}" style="flex-direction:column; padding:10px; color:#1e293b; background:${n?"#dcfce7":"#ffffff"};">
                  <span style="display:inline-block; width:28px; height:14px; border-radius:6px; border:2px solid #1e293b; background:${i.preview};"></span>
                  <span>${i.name}</span>
                  <span style="font-size:0.74rem; color:#0284c7;">
                    ${n?"✓ Equipped":o?"Tap to Equip":`${i.cost} 🪙`}
                  </span>
                </button>
              `}).join("")}
          </div>
        </div>

        <div class="modal-actions">
          <button id="close-modal" class="btn">Close</button>
        </div>
      </div>
    </div>
  `}function Qs(e="1.0.0"){return`
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:450px;">
        <div class="badge">ℹ️ About ClueGleam</div>
        <div style="display:flex; justify-content:center; margin:12px 0 6px;">
          <img
            src="./cluegleam-logo.png"
            alt="ClueGleam Logo"
            style="width:74px; height:74px; border-radius:20px; border:3px solid var(--border-ink); box-shadow:0 4px 0 var(--border-ink);"
          />
        </div>
        <h2 style="margin:4px 0 2px;">ClueGleam</h2>
        <div style="font-size:0.82rem; font-weight:800; color:var(--muted); margin-bottom:12px;">
          Brain &amp; Clue Lab • Version v${e}
        </div>

        <div style="background:var(--surface-alt); border:2.5px solid var(--border-ink); border-radius:16px; padding:12px 14px; text-align:left; margin-bottom:12px;">
          <div style="font-size:0.74rem; font-weight:900; text-transform:uppercase; color:var(--muted); letter-spacing:0.04em;">
            👨‍💻 Created &amp; Developed By
          </div>
          <div style="font-size:1.12rem; font-weight:900; margin-top:3px;">
            Santosh Kumar Gupta
          </div>
          <div style="font-size:0.82rem; font-weight:700; color:var(--muted); margin-top:2px;">
            Game Designer, Creator &amp; Publisher • ClueGleam Official
          </div>
        </div>

        <div style="font-size:0.84rem; color:var(--muted); font-weight:700; line-height:1.5; text-align:left;">
          • <b>2,000+ Progressive Puzzles</b> across 4 unlockable Chapters + Endless Infinity Run.<br/>
          • Playable seamlessly across <b>Android, Mobile Browser, Laptop &amp; PC</b>.<br/>
          • <b>Local Auto-Save</b> with backup recovery &amp; live OTA puzzle updates.
        </div>

        <div style="margin-top:10px; font-size:0.78rem; font-weight:800; color:var(--muted);">
          © 2026 Santosh Kumar Gupta • All Rights Reserved
        </div>

        <div class="modal-actions">
          <a
            href="https://youtube.com/@cluegleam?si=0_k17M3IuhB2tfqK"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-sm"
            style="text-decoration:none; background:#fee2e2; color:#991b1b; display:inline-flex; align-items:center; justify-content:center; gap:8px;"
          >
            ${ji}
            <span>For more visit YouTube (@cluegleam)</span>
          </a>
          <button id="about-privacy" class="btn btn-sm">📄 Privacy &amp; Security Policy</button>
          <button id="close-modal" class="btn btn-primary">Close</button>
        </div>
      </div>
    </div>
  `}function Js(e,t){const i=Ye(e,t);return`
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:460px;">
        <div class="badge">🎯 Daily Quests &amp; Streak</div>
        <h2 style="margin:10px 0 4px;">Today's Missions</h2>
        <p style="color:var(--muted); font-weight:700; font-size:0.84rem; margin:0 0 12px;">
          Complete quests every day for bonus 🪙 Coins &amp; 🔑 Hints! Current Fever Streak: <b>🔥 ${e.winStreak||0}x</b>
        </p>

        <div style="display:flex; flex-direction:column; gap:10px; text-align:left;">
          ${Zt.map(o=>{const n=Math.min(o.target,i[o.key]||0),a=Math.round(n/o.target*100),s=n>=o.target&&!i.claimed[o.id],r=!!i.claimed[o.id];return`
              <div style="background:${r?"#dcfce7":"var(--surface-alt)"}; border:2.5px solid var(--border-ink); border-radius:16px; padding:10px 12px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <div>
                    <div style="font-weight:900; font-size:0.9rem;">${r?"✅":"🎯"} ${o.title}</div>
                    <div style="font-size:0.76rem; color:var(--muted); font-weight:700;">${o.desc} (${n}/${o.target})</div>
                  </div>
                  ${r?'<span class="badge" style="background:#bbf7d0;">CLAIMED</span>':s?`<button class="btn btn-primary btn-sm claim-mission-btn" data-mid="${o.id}">Claim +${o.coins}🪙 +${o.hints}🔑</button>`:`<span class="badge">+${o.coins}🪙 +${o.hints}🔑</span>`}
                </div>
                <div class="progress-wrap" style="margin-top:6px; height:7px;">
                  <div class="progress-fill" style="width:${a}%"></div>
                </div>
              </div>
            `}).join("")}
        </div>

        <div class="modal-actions">
          <button id="close-modal" class="btn btn-primary">Back</button>
        </div>
      </div>
    </div>
  `}const Tn=[{id:"preset:sleuth",label:"Detective",bg:"linear-gradient(135deg, #38bdf8, #1d4ed8)",svg:`<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#2563eb"/>
      <circle cx="40" cy="43" r="20" fill="#fde68a" stroke="#1e293b" stroke-width="3"/>
      <path d="M22 30 Q40 16 58 30 Z" fill="#92400e" stroke="#1e293b" stroke-width="3"/>
      <rect x="18" y="28" width="44" height="6" rx="3" fill="#78350f" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="33" cy="43" r="3" fill="#1e293b"/>
      <circle cx="47" cy="43" r="3" fill="#1e293b"/>
      <path d="M35 52 Q40 56 45 52" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="58" cy="54" r="9" fill="#e0f2fe" stroke="#1e293b" stroke-width="3"/>
      <line x1="65" y1="61" x2="72" y2="68" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
    </svg>`},{id:"preset:spark",label:"Brainiac",bg:"linear-gradient(135deg, #fde047, #f59e0b)",svg:`<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#f59e0b"/>
      <path d="M40 14 C26 14 19 25 19 36 C19 45 26 51 29 57 L51 57 C54 51 61 45 61 36 C61 25 54 14 40 14Z" fill="#fef08a" stroke="#1e293b" stroke-width="3"/>
      <rect x="31" y="57" width="18" height="9" rx="3" fill="#94a3b8" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="33" cy="36" r="3.2" fill="#1e293b"/>
      <circle cx="47" cy="36" r="3.2" fill="#1e293b"/>
      <path d="M34 45 Q40 50 46 45" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      <line x1="40" y1="5" x2="40" y2="10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <line x1="14" y1="22" x2="19" y2="25" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <line x1="66" y1="22" x2="61" y2="25" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    </svg>`},{id:"preset:fox",label:"Clever Fox",bg:"linear-gradient(135deg, #fb923c, #ea580c)",svg:`<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#ea580c"/>
      <polygon points="18,16 32,28 20,40" fill="#fb923c" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="62,16 48,28 60,40" fill="#fb923c" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
      <path d="M18 36 Q40 22 62 36 Q60 62 40 65 Q20 62 18 36Z" fill="#fdba74" stroke="#1e293b" stroke-width="3"/>
      <path d="M21 44 Q32 60 40 64 Q48 60 59 44 Q40 52 21 44Z" fill="#fff7ed"/>
      <circle cx="32" cy="41" r="3.2" fill="#1e293b"/>
      <circle cx="48" cy="41" r="3.2" fill="#1e293b"/>
      <polygon points="36,52 44,52 40,57" fill="#1e293b"/>
    </svg>`},{id:"preset:owl",label:"Night Owl",bg:"linear-gradient(135deg, #6366f1, #312e81)",svg:`<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#4338ca"/>
      <ellipse cx="40" cy="45" rx="22" ry="21" fill="#a78bfa" stroke="#1e293b" stroke-width="3"/>
      <circle cx="31" cy="39" r="9.5" fill="#fff" stroke="#1e293b" stroke-width="3"/>
      <circle cx="49" cy="39" r="9.5" fill="#fff" stroke="#1e293b" stroke-width="3"/>
      <circle cx="31" cy="39" r="4" fill="#1e293b"/>
      <circle cx="49" cy="39" r="4" fill="#1e293b"/>
      <polygon points="36,47 44,47 40,54" fill="#facc15" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <path d="M20 26 L29 30" stroke="#c4b5fd" stroke-width="4" stroke-linecap="round"/>
      <path d="M60 26 L51 30" stroke="#c4b5fd" stroke-width="4" stroke-linecap="round"/>
    </svg>`},{id:"preset:bot",label:"Logic Bot",bg:"linear-gradient(135deg, #34d399, #059669)",svg:`<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#059669"/>
      <line x1="40" y1="12" x2="40" y2="23" stroke="#1e293b" stroke-width="4"/>
      <circle cx="40" cy="11" r="4.5" fill="#facc15" stroke="#1e293b" stroke-width="2.5"/>
      <rect x="20" y="23" width="40" height="36" rx="11" fill="#e2e8f0" stroke="#1e293b" stroke-width="3"/>
      <rect x="26" y="31" width="28" height="14" rx="6" fill="#0f172a"/>
      <circle cx="34" cy="38" r="3.2" fill="#38bdf8"/>
      <circle cx="46" cy="38" r="3.2" fill="#38bdf8"/>
      <line x1="32" y1="51" x2="48" y2="51" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
    </svg>`},{id:"preset:crown",label:"Mastermind",bg:"linear-gradient(135deg, #facc15, #ca8a04)",svg:`<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#ca8a04"/>
      <polygon points="16,54 20,25 32,39 40,21 48,39 60,25 64,54" fill="#fef08a" stroke="#1e293b" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="16" y="54" width="48" height="9" rx="4" fill="#f59e0b" stroke="#1e293b" stroke-width="3"/>
      <circle cx="40" cy="43" r="4" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
      <circle cx="27" cy="47" r="3" fill="#38bdf8" stroke="#1e293b" stroke-width="2"/>
      <circle cx="53" cy="47" r="3" fill="#38bdf8" stroke="#1e293b" stroke-width="2"/>
    </svg>`},{id:"preset:ninja",label:"Shadow",bg:"linear-gradient(135deg, #a855f7, #581c87)",svg:`<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#6b21a8"/>
      <circle cx="40" cy="43" r="22" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
      <rect x="21" y="33" width="38" height="14" rx="7" fill="#fde68a" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="33" cy="40" r="3.2" fill="#1e293b"/>
      <circle cx="47" cy="40" r="3.2" fill="#1e293b"/>
      <rect x="18" y="25" width="44" height="7" rx="3.5" fill="#ec4899" stroke="#0f172a" stroke-width="2.5"/>
    </svg>`},{id:"preset:star",label:"Superstar",bg:"linear-gradient(135deg, #ec4899, #be185d)",svg:`<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#db2777"/>
      <polygon points="40,12 48,30 67,32 52,45 56,64 40,54 24,64 28,45 13,32 32,30" fill="#fde047" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="34" cy="39" r="2.8" fill="#1e293b"/>
      <path d="M43 39 Q46 36 49 39" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M35 46 Q40 50 45 46" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`}];function j(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function me(e,t=36,i=""){const o=st(e),n=Tn.find(s=>s.id===o),a=`width:${t}px; height:${t}px;`;return n?`<span class="cg-avatar ${i}" style="${a}">${n.svg}</span>`:`<span class="cg-avatar ${i}" style="${a}"><img src="${o}" alt="Player Avatar" /></span>`}function Xs(e,t=160){return new Promise((i,o)=>{if(!e||!e.type||!e.type.startsWith("image/")){o(new Error("Please select a valid image file."));return}const n=new FileReader;n.onerror=()=>o(new Error("Could not read the selected photo.")),n.onload=()=>{const a=new Image;a.onerror=()=>o(new Error("Selected file could not be decoded as an image.")),a.onload=()=>{const s=a.naturalWidth||a.width,r=a.naturalHeight||a.height,l=Math.min(s,r),c=Math.max(0,Math.floor((s-l)/2)),u=Math.max(0,Math.floor((r-l)/2)),p=document.createElement("canvas");p.width=t,p.height=t,p.getContext("2d").drawImage(a,c,u,l,l,0,0,t,t);let h=p.toDataURL("image/jpeg",.82);h.length>12e4&&(h=p.toDataURL("image/jpeg",.65)),i(h)},a.src=String(n.result)},n.readAsDataURL(e)})}const de="1.3.1";Yt();const K=document.getElementById("app");let y=ks();$.setMuted(y.muted);$.setMusicEnabled(y.musicEnabled);$.setHapticsEnabled(y.hapticsEnabled);const ge=()=>{$.unlockFromGesture()&&(window.removeEventListener("pointerdown",ge),window.removeEventListener("touchstart",ge),window.removeEventListener("click",ge),window.removeEventListener("keydown",ge))};window.addEventListener("pointerdown",ge,{passive:!0});window.addEventListener("touchstart",ge,{passive:!0});window.addEventListener("click",ge,{passive:!0});window.addEventListener("keydown",ge,{passive:!0});function $e(e){const t=J.find(o=>o.id===e)||J[0];document.documentElement.setAttribute("data-ui-mode",t.id);const i=document.querySelector('meta[name="theme-color"]');return i&&i.setAttribute("content",t.themeColor),t}function lt(e){const t=$e(e);y.uiMode=t.id,D(y)}$e(y.uiMode);const Ln=new URLSearchParams(window.location.search),Zs=Ln.get("screen"),At=Ln.get("duel"),Ze=At?Cn(At):null,x={screen:Zs==="home"?"home":"splash",returnScreen:"home",splashTimer:null,browseChapterId:1,browsePage:0,activeLevel:Vt(1,1),duelMatch:null,solvedShown:!1,hintShown:!1,levelMistakes:0,modal:Ze!=null&&Ze.ok?{type:"duelHub",tab:"link",incoming:Ze.challenge,codeInput:At,codeError:""}:null,cleanupLevel:null,stageScale:1,manifest:null,manifestSource:"bundled",spinState:{angle:0,spinning:!1,lastMsg:""}};window.addEventListener("error",e=>{e.preventDefault()});window.addEventListener("unhandledrejection",e=>{e.preventDefault()});vs().then(e=>{e&&(y=e,x.homeSagaManual=!1,$.setMuted(y.muted),$.setMusicEnabled(y.musicEnabled),$.setHapticsEnabled(y.hapticsEnabled),$e(y.uiMode),["home","chapters","chapter","settings"].includes(x.screen)&&R())});const oi=()=>D(y);window.addEventListener("pagehide",oi);window.addEventListener("beforeunload",oi);document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&oi()});gn().then(({manifest:e,source:t})=>{e&&(x.manifest=e,x.manifestSource=t,mn(e.apkVersion,de)&&(!x.modal&&x.screen==="home"?(x.modal={type:"updates"},M()):x.pendingUpdateNotice=!0),x.screen==="home"&&In())});function it(e){const t=document.createElement("div");t.className="ach-toast",t.textContent=`🏆 Trophy Unlocked: ${e.title} (+${e.rewardCoins} 🪙)`,document.body.appendChild(t),setTimeout(()=>t.remove(),3200)}function Mn(){return be.reduce((e,t)=>e+(ue(y,t.id)?_e(t.id):0),0)}function _e(e){const t=`ch${e}-`;return Object.keys(y.completed).filter(i=>i.startsWith(t)).length}function ea(){x.splashTimer&&clearTimeout(x.splashTimer),K.innerHTML=`
    <div class="cinematic-splash" id="cinematic-splash" title="Tap anywhere to start">
      <div class="splash-center">
        <div class="splash-logo-halo">
          <img src="./cluegleam-logo.png" alt="ClueGleam Logo" />
        </div>
        <h1 class="splash-title" style="margin-top:16px;">ClueGleam</h1>
        <p style="margin:0; font-size:0.96rem; font-weight:800; color:var(--muted);">
          Brain &amp; Clue Lab • Outsmart Every Trap
        </p>

        <div class="boot-dots" aria-hidden="true">
          <span class="boot-dot"></span>
          <span class="boot-dot"></span>
          <span class="boot-dot"></span>
        </div>
        <div class="boot-pct" id="boot-pct-label">0%</div>

        <div style="margin-top:26px; font-size:0.78rem; font-weight:800; color:var(--muted);">
          by <b>Santosh Kumar Gupta</b> • Tap anywhere
        </div>
      </div>
    </div>
  `;let e=12;const t=document.getElementById("boot-pct-label");t&&(t.textContent=`${e}%`);const i=setInterval(()=>{e=Math.min(100,e+14),t&&(t.textContent=`${e}%`)},160);let o=!1;const n=()=>{if(o||x.screen!=="splash")return;o=!0,clearInterval(i),t&&(t.textContent="100%"),x.splashTimer&&(clearTimeout(x.splashTimer),x.splashTimer=null);const s=()=>{x.screen==="splash"&&(x.screen="home",x.pendingUpdateNotice&&!x.modal&&(x.modal={type:"updates"},x.pendingUpdateNotice=!1),R())},r=document.getElementById("cinematic-splash");r?(r.classList.add("fade-out"),setTimeout(s,260)):s()};x.splashTimer=setTimeout(n,1450);const a=document.getElementById("cinematic-splash");a&&(a.onclick=()=>{$.playTap(),n()})}function ta(){const e=Lt(y.iq);return`
    <div class="top-controls">
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
        <span class="iq-pill">🧠 IQ ${y.iq} • ${e}</span>
        <span class="coin-pill">🪙 ${y.coins}</span>
        <button id="btn-hint-vault" class="btn btn-gold btn-sm">🔑 ${y.hintsBalance} Hints</button>
        ${y.adsRemoved?'<span class="badge" style="background:#bbf7d0;">VIP • No Ads</span>':""}
      </div>
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
        <div class="mode-switch" role="group" aria-label="Display Mode">
          ${J.map(t=>`<button class="mode-pill-btn ${y.uiMode===t.id?"active":""}" data-ui-mode="${t.id}" title="${t.label} Mode">${t.icon} ${t.label}</button>`).join("")}
        </div>
        <button id="btn-shop" class="btn btn-sm">🛒 Store</button>
        <button id="btn-settings" class="btn btn-sm">⚙️</button>
      </div>
    </div>
  `}function ia(){const e=document.getElementById("btn-hint-vault");e&&(e.onclick=()=>{$.playTap(),x.modal={type:"hintVault"},M()}),K.querySelectorAll(".mode-pill-btn").forEach(o=>{o.onclick=()=>{$.playTap(),lt(o.dataset.uiMode),R()}});const t=document.getElementById("btn-shop");t&&(t.onclick=()=>{$.playTap(),x.modal={type:"shop"},M()});const i=document.getElementById("btn-settings");i&&(i.onclick=()=>{$.playTap(),x.confirmResetInline=!1,x.screen="settings",R()})}function Ae(e){return`
    <nav class="game-dock" id="game-dock" aria-label="Main Navigation">
      ${[{id:"home",icon:"🏠",label:"Home"},{id:"chapters",icon:"🗺️",label:"Chapters"},{id:"demo",icon:"🧪",label:"Demo"},{id:"howtoplay",icon:"📖",label:"Guide"},{id:"settings",icon:"⚙️",label:"Settings"}].map(i=>`<button class="dock-tab ${e===i.id?"active":""}" data-tab="${i.id}">
            <span class="dock-tab-ico">${i.icon}</span>
            <span>${i.label}</span>
          </button>`).join("")}
    </nav>
  `}function Ie(){K.querySelectorAll(".dock-tab").forEach(e=>{e.onclick=()=>{$.playTap(),e.dataset.tab==="settings"&&(x.confirmResetInline=!1),x.screen=e.dataset.tab,R()}})}function R(){var t,i,o;x.cleanupLevel&&(x.cleanupLevel(),x.cleanupLevel=null);const e=x.screen==="play"?(t=x.activeLevel)!=null&&t.isDuel?"duel":"play":"lobby";$.setMusicMood(e),x.screen==="splash"?ea():x.screen==="home"?In():x.screen==="chapters"?sa():x.screen==="chapter"?si():x.screen==="settings"?xe():x.screen==="about"?aa():x.screen==="demo"?(Fs(K,{onBack:()=>{x.screen="home",R()},onPlayShowcase:(n,a)=>oe(n,a,{isDemo:!0}),onSoundTap:()=>$.playTap(),onSoundPop:()=>$.playPop(),onOpenLines:()=>{x.modal={type:"menuLines"},M()},onOpenDots:()=>{x.modal={type:"menuDots"},M()}}),(i=K.firstElementChild)==null||i.classList.add("app-shell-pad"),K.insertAdjacentHTML("beforeend",Ae("demo")),Ie()):x.screen==="howtoplay"?(_s(K,{onBack:()=>{x.screen="home",R()},onStartFirstLevel:()=>{const n=Fe(y);oe(n.chapterId,n.levelInChapter)},onOpenDemo:()=>{x.screen="demo",R()},onSoundTap:()=>$.playTap(),onOpenLines:()=>{x.modal={type:"menuLines"},M()},onOpenDots:()=>{x.modal={type:"menuDots"},M()}}),(o=K.firstElementChild)==null||o.classList.add("app-shell-pad"),K.insertAdjacentHTML("beforeend",Ae("howtoplay")),Ie()):Ue(),M()}function oe(e,t,i={}){const o=!!i.isDemo;if(!o&&!Oe(y,e,t)){$.playBuzz(),x.modal=ue(y,e)?{type:"locked",chapterId:e,levelNum:t}:{type:"lockedChapter",chapterId:e},M();return}const n=Vt(e,t);n&&(x.activeLevel=o?{...n,isDemo:!0}:n,x.screen="play",R())}function It(){x.duelMatch=null,x.activeLevel=He(y.infinityStage||1),x.screen="play",R()}function rt(e){const t=x.duelMatch;t&&(t.roundIdx=e,e===0&&(t.turnStartAt=Date.now()),x.activeLevel=t.deck[e],x.modal=null,x.screen="play",R())}function et({mode:e,seed:t,diff:i,p1Name:o,p2Name:n,targetChallenge:a=null}){const s=t||Rs(),r=Ds(s,i||"mixed");x.duelMatch={mode:e,seed:s,diff:i||"mixed",deck:r,turn:1,roundIdx:0,turnStartAt:Date.now(),p1:{name:String(o||y.playerName||"Player 1").trim().slice(0,16)||"Player 1",avatar:y.playerAvatar||"preset:sleuth",rawMs:0,mistakes:0,skips:0,scoreMs:0},p2:{name:String(n||"Challenger").trim().slice(0,16)||"Challenger",avatar:"preset:owl",rawMs:0,mistakes:0,skips:0,scoreMs:0},targetChallenge:a},rt(0)}const Se={1:{icon:"🔍",name:"Lantern Meadow",sub:"🟢 Warmup Trails • Ancient Grandma Cottage",cls:"saga-world-1"},2:{icon:"🕵️",name:"Clockwork Harbor",sub:"🟡 Brass Piers • Cipher & Logic Docks",cls:"saga-world-2"},3:{icon:"⚖️",name:"Crystal Observatory",sub:"🟠 Arcane Star-Vaults • Deep Deduction",cls:"saga-world-3"},4:{icon:"👑",name:"Grandmaster Citadel",sub:"🟣 Royal Detective Trials • Summit 2000",cls:"saga-world-4"}},ae=25,zt=1750;function kt(e){return Number((50+Math.sin((e-1)*.85-.5)*28).toFixed(2))}function na(e,t){return Number(((e+.5)*(100/t)).toFixed(2))}function oa({ch:e,segIdx:t,totalLevels:i,currentOpenLvl:o}){const n=t*ae+1,a=Math.min(i,n+ae-1),s=Math.max(1,a-n+1),r=[];for(let m=0;m<s;m++){const b=n+m;r.push({num:b,xPct:kt(b),yPct:na(m,s)})}const l=[];t>0&&l.push({x:kt(n-1),y:-20}),r.forEach(m=>l.push({x:m.xPct,y:m.yPct*10})),a<i&&l.push({x:kt(a+1),y:1e3+.5*100/ae*10});const c=m=>{if(!m.length)return"";let b=`M ${m[0].x} ${m[0].y}`;for(let f=1;f<m.length;f++){const g=m[f-1],v=m[f],k=((g.y+v.y)/2).toFixed(2);b+=` C ${g.x} ${k}, ${v.x} ${k}, ${v.x} ${v.y}`}return b},u=c(l),p=l.reduce((m,b,f)=>{const g=t>0?n-1+f:n+f;return g<=i&&Oe(y,e.id,g)?f:m},-1),d=p>=1?c(l.slice(0,p+1)):"",h=["saga-gem-emerald","saga-gem-sapphire","saga-gem-amber","saga-gem-berry"];return`
    ${co(e.id)}
    <div class="saga-scenery-prop saga-prop-left-top">${bt(e.id,t%3===0?"top":"mid")}</div>
    <div class="saga-scenery-prop saga-prop-right-mid">${bt(e.id,t%2===0?"mid":"bot")}</div>
    <div class="saga-scenery-prop saga-prop-left-bot">${bt(e.id,"bot")}</div>

    <div class="saga-zone-milestone" style="${r[0].xPct>50?"left:10px; right:auto;":"right:10px; left:auto;"}">Zone ${t+1} • Levels ${n}–${a}</div>

    <svg class="saga-road-svg" viewBox="0 0 100 1000" preserveAspectRatio="none" style="overflow:visible;" aria-hidden="true">
      <path d="${u}" class="saga-road-outline" />
      <path d="${u}" class="saga-road-base" />
      <path d="${u}" class="saga-road-stitches" />
      ${d?`<path d="${d}" class="saga-road-active" />`:""}
    </svg>

    ${r.map(m=>{const b=m.num,f=String(b).padStart(2,"0"),g=fn(e.id,b),v=y.completed[g],k=!!v,w=typeof v=="number"?v:k?3:0,L=b%50===0,T=!L&&b%10===0,E=Vt(e.id,b),S=!!(E!=null&&E.isGrandma),C=Oe(y,e.id,b),B=C&&!k&&b===o,I=L?"saga-gem-boss":S?"saga-gem-grandma":h[(b-1)%h.length],F=B?`<div class="saga-avatar-pin" title="You are here">
               <div class="saga-avatar-pin-ring">${me(y.playerAvatar,30)}</div>
             </div>`:"",P=L?`<span class="saga-node-crest boss" title="Boss Stage (+35 Coins)">${Ne(16)}</span>`:S?'<span class="saga-node-crest grandma" title="Ancient Grandma Puzzle">👵</span>':T?'<span class="saga-node-crest chest" title="Milestone Bonus (+25 Coins)">🎁</span>':"",O=k?`<div class="saga-stars" aria-label="${w} stars">${[1,2,3].map(G=>`<span class="saga-star ${G<=w?"on":"dim"}">★</span>`).join("")}</div>`:B?'<div class="saga-play-flag">▶ PLAY</div>':C?'<div class="saga-stars"><span class="saga-star dim">★</span><span class="saga-star dim">★</span><span class="saga-star dim">★</span></div>':'<div class="saga-lock-tag">🔒</div>';return`
          <div class="saga-node-wrap ${B?"is-current":""}" ${B?'id="saga-current-node"':""} style="left:${m.xPct}%; top:${m.yPct}%;">
            ${F}
            <button
              class="saga-node ${I} ${k?"done":""} ${C?"":"locked"} ${L?"boss-tile":""} ${S?"grandma-tile":""} ${B?"current-tile-pulse":""}"
              data-n="${b}"
              title="Level ${f}${S?" • Ancient Grandma":""}${L?" • Boss (+35 Coins)":T?" • Milestone Chest (+25 Coins)":""}"
            >
              ${P}
              <span class="saga-node-num">${f}</span>
            </button>
            ${O}
          </div>
        `}).join("")}
  `}function Bn({ch:e,currentOpenLvl:t,dailyDone:i,isHomeView:o=!1,rankLabel:n=""}){const a=Se[e.id]||Se[1],s=Math.ceil(e.totalLevels/ae),r=_e(e.id);return`
    <div class="saga-world-board ${a.cls} ${o?"home-saga-board":"chapter-saga-board"}">
      <div class="saga-world-header">
        ${o?`<div class="home-world-title-group">
                 <img src="./cluegleam-logo.png" alt="ClueGleam" class="home-mini-logo" />
                 <div style="min-width:0;">
                   <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                     <h1 class="home-brand-title home-brand-compact">ClueGleam</h1>
                     <span class="home-tagline home-tagline-compact">${j(n||"Sleuth")} • Ch${e.id} (${r}/500)</span>
                   </div>
                   <div class="saga-sub-zone-text" id="saga-live-range">${a.icon} ${a.name} • 1–500 Continuous</div>
                 </div>
               </div>
               <button id="home-jump-active" class="btn btn-gold btn-sm home-target-pill" title="Jump to current level">🎯 #${t}</button>`:`<div class="saga-zone-ribbon" id="saga-live-range">${a.icon} ${a.name} • Levels 1–500</div>
               <div style="display:flex; align-items:center; gap:6px;">
                 <button id="browser-jump-current" class="btn btn-gold btn-sm" style="padding:4px 9px;">🎯 #${t}</button>
                 <button id="browser-go-daily" class="saga-daily-float" title="Play Daily IQ Challenge">
                   <span>📅 Daily</span>
                   <span class="saga-daily-tag">${i?"✓":"+25 IQ"}</span>
                 </button>
               </div>`}
      </div>

      <div class="saga-world-scroll" id="active-saga-scroll">
        <div class="saga-continuous-stack">
          ${Array.from({length:s},(l,c)=>{const u=c*ae+1,p=Math.min(e.totalLevels,u+ae-1),d=Math.round((p-u+1)/ae*zt);return`<div class="saga-segment" data-seg="${c}" style="height:${d}px;"></div>`}).join("")}
        </div>
      </div>
    </div>
  `}function An({ch:e,currentOpenLvl:t,isHomeView:i}){const o=document.getElementById("active-saga-scroll");if(!o)return;const n=[...o.querySelectorAll(".saga-segment")],a=new Set,s=document.getElementById("saga-live-range"),r=Se[e.id]||Se[1],l=d=>{const h=d.target.closest(".saga-node");if(!h)return;const m=Number(h.dataset.n);if(!Oe(y,e.id,m)){$.playBuzz(),x.modal={type:"locked",chapterId:e.id,levelNum:m},M();return}$.playTap(),oe(e.id,m)};o.addEventListener("click",l);const c=()=>{const d=o.scrollTop,h=o.clientHeight||600,m=Math.max(0,Math.min(n.length-1,Math.floor((d+h*.45)/zt))),b=Math.max(0,m-1),f=Math.min(n.length-1,m+1);for(let g=0;g<n.length;g++){const v=n[g];g>=b&&g<=f?a.has(g)||(v.innerHTML=oa({ch:e,segIdx:g,totalLevels:e.totalLevels,currentOpenLvl:t}),a.add(g)):a.has(g)&&(v.innerHTML="",a.delete(g))}if(s){const g=m*ae+1,v=Math.min(e.totalLevels,g+ae-1);s.textContent=i?`${r.icon} ${r.name} • #${g}–${v} of 500`:`${r.icon} ${r.name} • Levels ${g}–${v} (1–500)`}};let u=!1;o.addEventListener("scroll",()=>{u||(u=!0,requestAnimationFrame(()=>{u=!1,c()}))},{passive:!0});const p=(d,h=!1)=>{const m=zt/ae,b=o.clientHeight||480,f=Math.max(0,Math.round((d-.5)*m-b*.46));o.scrollTo({top:f,behavior:h?"smooth":"auto"}),c()};return p(t,!1),{scrollToLevel:p}}function In(){var h;const e=Z();Ye(y,e);const t=Mn(),i=!!y.dailyCompleted[e],o=Ke(y,e),n=y.lastSpinDate!==e,a=Tt(y,e),s=o||n||a>0,r=Fe(y),l=ii(y.iq),c=be.find(m=>m.id===r.chapterId)||be[0],u=Math.max(1,y.chapterUnlocked[c.id]||r.levelInChapter||1),p=!!((h=y.googleAccount)!=null&&h.linked);K.innerHTML=`
    <div class="container app-shell-pad home-saga-shell">
      <div class="home-top-strip">
        <div style="display:flex; align-items:center; gap:7px; min-width:0;">
          <button id="btn-menu-lines" class="menu-trigger-btn" title="All Menus & Options (☰)" aria-label="Menu">
            <span class="menu-lines-ico">☰</span>
            ${s?'<span class="notify-dot"></span>':""}
          </button>
          <button id="home-profile-btn" class="home-hud-profile" title="Edit Name & Avatar">
            ${me(y.playerAvatar,30)}
            <div class="home-hud-profile-txt">
              <span class="home-profile-name">${j(y.playerName||"Player")}</span>
              <span class="home-hud-sub">🧠 ${y.iq} • 🏆 ${t}${y.winStreak>=2?` • 🔥${y.winStreak}x`:""}</span>
            </div>
          </button>
        </div>

        <div class="home-currency-row">
          <span class="coin-pill">🪙 ${y.coins}</span>
          <button
            id="btn-home-google"
            class="home-google-chip ${p?"linked":""}"
            title="${p?`Google Connected (${j(y.googleAccount.email||"Synced")})`:"Continue with Google (Cloud Sync)"}"
            aria-label="Continue with Google"
          >
            ${p?"☁️✓":`<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                    <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.25-.96 2.31-2.04 3.02l3.3 2.56c1.92-1.77 3.04-4.38 3.04-7.48 0-.72-.06-1.41-.2-2.08H12z"/>
                    <path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.62-2.42l-3.3-2.56c-.9.61-2.06.98-3.32.98-2.55 0-4.72-1.72-5.49-4.04H3.1v2.64A10 10 0 0 0 12 22z"/>
                    <path fill="#FBBC05" d="M6.51 13.96A5.97 5.97 0 0 1 6.2 12c0-.68.12-1.35.31-1.96V7.4H3.1A10 10 0 0 0 2 12c0 1.61.39 3.13 1.1 4.6l3.41-2.64z"/>
                    <path fill="#4285F4" d="M12 6c1.47 0 2.79.51 3.83 1.5l2.87-2.87C16.95 2.99 14.7 2 12 2a10 10 0 0 0-8.9 5.4l3.41 2.64C7.28 7.72 9.45 6 12 6z"/>
                  </svg>`}
          </button>
          <button id="btn-menu-dots" class="menu-trigger-btn" title="Quick Options, Daily IQ, Duel & Infinity (⋮)" aria-label="More Options">
            <span class="menu-dots-ico">⋮</span>
          </button>
        </div>
      </div>

      ${Bn({ch:c,currentOpenLvl:u,dailyDone:i,isHomeView:!0,rankLabel:l.rank})}

      <div class="home-floating-controls">
        <button id="btn-continue" class="btn btn-primary home-play-cta home-play-cta-compact">
          <span class="play-cta-main">▶ PLAY</span>
          <span class="play-cta-level">Ch${r.chapterId} • No.${r.levelInChapter}</span>
        </button>
      </div>
    </div>
    ${Ae("home")}
  `,Ie();const d=An({ch:c,currentOpenLvl:u,isHomeView:!0});document.getElementById("btn-menu-lines").onclick=()=>{$.playTap(),x.modal={type:"menuLines"},M()},document.getElementById("btn-menu-dots").onclick=()=>{$.playTap(),x.modal={type:"menuDots"},M()},document.getElementById("home-profile-btn").onclick=()=>{$.playTap(),x.modal={type:"profile",draftName:y.playerName||"Player",draftAvatar:y.playerAvatar||"preset:sleuth",uploadError:""},M()},document.getElementById("btn-home-google").onclick=()=>{$.playTap(),x.modal={type:"googleSync",statusMsg:"",errorMsg:"",busy:!1,showSetup:!1},M()},document.getElementById("home-jump-active").onclick=()=>{$.playTap(),d==null||d.scrollToLevel(u,!0)},document.getElementById("btn-continue").onclick=()=>{$.playPop(),oe(r.chapterId,r.levelInChapter)}}function sa(){const e=Fe(y);if(!x.browseChapterId||!ue(y,x.browseChapterId)){x.browseChapterId=e.chapterId;const t=y.chapterUnlocked[x.browseChapterId]||1;x.browsePage=Math.floor((t-1)/20)}si()}function xe(){var s,r;const e=J.find(l=>l.id===y.uiMode)||J[0],t=((s=x.manifest)==null?void 0:s.version)||"1.0.0",i=!!x.confirmResetInline;K.innerHTML=`
    <div class="settings-screen-wrap">
      <div class="play-topbar">
        <div style="display:flex; align-items:center; gap:6px;">
          <button id="set-tab-lines" class="menu-trigger-btn" title="All Menus (☰)" aria-label="Menu">☰</button>
          <button id="set-tab-back" class="play-icon-btn" title="Home">←</button>
        </div>
        <div class="play-level-heading" style="font-size:1.3rem;">Settings</div>
        <div style="display:flex; align-items:center; gap:6px;">
          <span class="badge">v${t}</span>
          <button id="set-tab-dots" class="menu-trigger-btn" title="Quick Options (⋮)" aria-label="Quick Options">⋮</button>
        </div>
      </div>

      <button id="set-tab-profile" class="settings-profile-card">
        <div style="display:flex; align-items:center; gap:12px; min-width:0;">
          ${me(y.playerAvatar,46)}
          <div style="min-width:0;">
            <div style="font-weight:900; font-size:1.05rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              ${j(y.playerName||"Player")}
            </div>
            <div style="font-size:0.78rem; color:var(--muted); font-weight:800;">
              IQ ${y.iq} • Tap to change name &amp; photo
            </div>
          </div>
        </div>
        <span style="font-weight:900; font-size:1.1rem;">›</span>
      </button>

      <div class="settings-quick-grid-4">
        <button id="set-tab-sound" class="settings-quick-btn">
          <span style="font-size:1.35rem;">${y.muted?"🔇":"🔊"}</span>
          <span>SFX: ${y.muted?"Off":"On"}</span>
        </button>
        <button id="set-tab-music" class="settings-quick-btn">
          <span style="font-size:1.35rem;">${y.musicEnabled?"🎵":"🔕"}</span>
          <span>Music: ${y.musicEnabled?"On":"Off"}</span>
        </button>
        <button id="set-tab-haptics" class="settings-quick-btn">
          <span style="font-size:1.35rem;">${y.hapticsEnabled?"📳":"📴"}</span>
          <span>Haptics: ${y.hapticsEnabled?"On":"Off"}</span>
        </button>
        <button id="set-tab-mode" class="settings-quick-btn">
          <span style="font-size:1.35rem;">${e.icon}</span>
          <span>Mode: ${e.label}</span>
        </button>
      </div>

      <div class="settings-menu-list">
        <button id="set-tab-google" class="settings-row-btn">
          <span class="settings-row-left">
            <span class="settings-row-ico">☁️</span>
            ${(r=y.googleAccount)!=null&&r.linked?`Google Cloud Linked (${j(y.googleAccount.email||"Active")})`:"Continue with Google (Optional Cloud Save)"}
          </span>
          <span>›</span>
        </button>
        <button id="set-tab-missions" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">🎯</span> Daily Missions &amp; Combo Rewards</span>
          <span>›</span>
        </button>
        <a
          id="set-tab-youtube"
          href="https://youtube.com/@cluegleam?si=0_k17M3IuhB2tfqK"
          target="_blank"
          rel="noopener noreferrer"
          class="settings-row-btn"
          style="text-decoration:none; background:#fef2f2; color:#991b1b; border-color:#dc2626;"
        >
          <span class="settings-row-left"><span class="settings-row-ico" style="display:inline-flex; align-items:center;">${ji}</span> For more visit YouTube (@cluegleam)</span>
          <span>↗</span>
        </a>
        <button id="set-tab-backup" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">☁️</span> Backup &amp; Transfer Save Code</span>
          <span>›</span>
        </button>
        <button id="set-tab-rewards" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">📅</span> Daily Bonus &amp; Rewards</span>
          <span>›</span>
        </button>
        <button id="set-tab-wheel" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">🎡</span> Lucky Spin Wheel</span>
          <span>›</span>
        </button>
        <button id="set-tab-store" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">🛒</span> Store &amp; Board Themes</span>
          <span>›</span>
        </button>
        <button id="set-tab-trophies" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">🏆</span> Trophies &amp; Ranks</span>
          <span>›</span>
        </button>
        <button id="set-tab-guide" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">📖</span> How to Play Video Guide</span>
          <span>›</span>
        </button>
        <button id="set-tab-updates" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">🚀</span> Live OTA Updates</span>
          <span>›</span>
        </button>
        <button id="set-tab-download" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">📲</span> Get Android APK / Share Link</span>
          <span>›</span>
        </button>
        <button id="set-tab-about" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">ℹ️</span> About Creator (Santosh Kumar Gupta)</span>
          <span>›</span>
        </button>
        <button id="set-tab-privacy" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">🛡️</span> Privacy &amp; Security Policy</span>
          <span>›</span>
        </button>
        ${i?`<div style="background:#fef2f2; border:3px solid #dc2626; border-radius:18px; padding:12px;">
                <div style="font-weight:900; color:#991b1b; font-size:0.88rem; margin-bottom:8px;">
                  ⚠️ Erase all solved chapters, coins, hints &amp; IQ?
                </div>
                <div style="display:flex; gap:8px;">
                  <button id="set-tab-reset-ok" class="btn btn-sm" style="flex:1; background:#dc2626; color:#fff;">Yes, Reset</button>
                  <button id="set-tab-reset-no" class="btn btn-sm" style="flex:1;">Cancel</button>
                </div>
              </div>`:`<button id="set-tab-reset-ask" class="settings-row-btn" style="background:#fee2e2; color:#991b1b;">
                <span class="settings-row-left"><span class="settings-row-ico">🗑️</span> Reset Save Progress</span>
                <span>›</span>
              </button>`}
      </div>
    </div>
    ${Ae("settings")}
  `,Ie(),document.getElementById("set-tab-lines").onclick=()=>{$.playTap(),x.modal={type:"menuLines"},M()},document.getElementById("set-tab-dots").onclick=()=>{$.playTap(),x.modal={type:"menuDots"},M()},document.getElementById("set-tab-google").onclick=()=>{$.playTap(),x.modal={type:"googleSync",statusMsg:"",errorMsg:"",busy:!1},M()},document.getElementById("set-tab-missions").onclick=()=>{$.playTap(),x.modal={type:"missions"},M()},document.getElementById("set-tab-back").onclick=()=>{$.playTap(),x.screen="home",R()},document.getElementById("set-tab-profile").onclick=()=>{$.playTap(),x.modal={type:"profile",draftName:y.playerName||"Player",draftAvatar:y.playerAvatar||"preset:sleuth",uploadError:""},M()},document.getElementById("set-tab-sound").onclick=()=>{y.muted=!y.muted,$.setMuted(y.muted),D(y),xe()},document.getElementById("set-tab-music").onclick=()=>{y.musicEnabled=!y.musicEnabled,$.setMusicEnabled(y.musicEnabled),$.playTap(),D(y),xe()},document.getElementById("set-tab-haptics").onclick=()=>{y.hapticsEnabled=!y.hapticsEnabled,$.setHapticsEnabled(y.hapticsEnabled),$.playTap(),D(y),xe()},document.getElementById("set-tab-backup").onclick=()=>{$.playTap(),x.modal={type:"backup",importError:"",importSuccess:""},M()},document.getElementById("set-tab-mode").onclick=()=>{const l=J.findIndex(u=>u.id===y.uiMode),c=J[(l+1)%J.length];$.playTap(),lt(c.id),xe()},document.getElementById("set-tab-rewards").onclick=()=>{$.playTap(),x.modal={type:"dailyRewards"},M()},document.getElementById("set-tab-wheel").onclick=()=>{$.playTap(),x.modal={type:"luckyWheel"},M()},document.getElementById("set-tab-store").onclick=()=>{$.playTap(),x.modal={type:"shop"},M()},document.getElementById("set-tab-trophies").onclick=()=>{$.playTap(),x.modal={type:"trophies"},M()},document.getElementById("set-tab-guide").onclick=()=>{$.playTap(),x.screen="howtoplay",R()},document.getElementById("set-tab-updates").onclick=()=>{$.playTap(),x.modal={type:"updates"},M()},document.getElementById("set-tab-download").onclick=()=>{$.playTap(),x.modal={type:"shareApk",copied:!1},M()},document.getElementById("set-tab-about").onclick=()=>{$.playTap(),x.modal={type:"about"},M()},document.getElementById("set-tab-privacy").onclick=()=>{$.playTap(),x.modal={type:"privacy",returnTo:null},M()};const o=document.getElementById("set-tab-reset-ask");o&&(o.onclick=()=>{x.confirmResetInline=!0,xe()});const n=document.getElementById("set-tab-reset-ok");n&&(n.onclick=()=>{y=$n(),$.setMuted(y.muted),$e(y.uiMode),x.confirmResetInline=!1,x.screen="home",R()});const a=document.getElementById("set-tab-reset-no");a&&(a.onclick=()=>{x.confirmResetInline=!1,xe()})}function aa(){var t;const e=((t=x.manifest)==null?void 0:t.version)||"1.0.0";K.innerHTML=`
    <div class="container app-shell-pad">
      ${ta()}

      <div class="home-hero-card">
        <div class="badge">ℹ️ About ClueGleam</div>
        <div style="margin-top:12px;">
          <div class="splash-logo-halo" style="padding:8px;">
            <img src="./cluegleam-logo.png" alt="ClueGleam Logo" style="width:84px; height:84px; border-radius:22px;" />
          </div>
        </div>
        <h2 style="margin:10px 0 4px;">ClueGleam — Brain &amp; Clue Lab</h2>
        <div style="font-size:0.84rem; font-weight:800; color:var(--muted);">
          Version v${e} • Sync: ${x.manifestSource==="live-ota"?"🟢 Live OTA":"📦 Ready"}
        </div>

        <div style="margin:16px auto 0; max-width:520px; background:var(--surface-alt); border:2.5px solid var(--border-ink); border-radius:18px; padding:16px; text-align:left;">
          <div style="font-size:0.75rem; font-weight:900; text-transform:uppercase; color:var(--muted);">
            👨‍💻 Created &amp; Published By
          </div>
          <div style="font-size:1.25rem; font-weight:900; margin-top:4px;">Santosh Kumar Gupta</div>
          <div style="font-size:0.86rem; font-weight:700; color:var(--muted); margin-top:4px; line-height:1.45;">
            Game Designer, Creator &amp; Publisher of ClueGleam. Crafted to deliver endless logic twists, clean multi-device play, and step-by-step mastery.
          </div>
        </div>

        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:16px;">
          <button id="about-tab-demo" class="btn btn-blue btn-sm">🧪 Try Demo Lab</button>
          <button id="about-tab-updates" class="btn btn-gold btn-sm">🚀 Check Updates</button>
          <button id="about-tab-privacy" class="btn btn-sm">📄 Privacy Policy</button>
        </div>

        <div style="margin-top:14px; font-size:0.78rem; font-weight:800; color:var(--muted);">
          © 2026 Santosh Kumar Gupta • All Rights Reserved
        </div>
      </div>
    </div>
    ${Ae("about")}
  `,ia(),Ie(),document.getElementById("about-tab-demo").onclick=()=>{$.playTap(),x.screen="demo",R()},document.getElementById("about-tab-updates").onclick=()=>{$.playTap(),x.modal={type:"updates"},M()},document.getElementById("about-tab-privacy").onclick=()=>{$.playTap(),x.modal={type:"privacy",returnTo:null},M()}}function si(){const e=be.find(c=>c.id===x.browseChapterId)||be[0];if(!ue(y,e.id)){x.screen="home",x.modal={type:"lockedChapter",chapterId:e.id},R();return}const t=_e(e.id),i=Z(),o=!!y.dailyCompleted[i],n=Math.max(1,y.chapterUnlocked[e.id]||1),a=Se[e.id]||Se[1],s=Math.round(t/e.totalLevels*100);K.innerHTML=`
    <div class="container app-shell-pad chapter-saga-shell">
      <div class="play-topbar">
        <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
          <button id="btn-chapter-lines" class="menu-trigger-btn" title="All Menus (☰)" aria-label="Menu">☰</button>
          <button id="btn-back-home" class="play-icon-btn" title="Home">←</button>
        </div>
        <div class="play-level-heading">Ch${e.id} • ${a.name}</div>
        <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
          <span class="badge">${t}/500</span>
          <button id="btn-chapter-dots" class="menu-trigger-btn" title="Quick Options (⋮)" aria-label="Quick Options">⋮</button>
        </div>
      </div>

      <div class="chapter-pill-bar">
        ${be.map(c=>{var h;const u=ue(y,c.id),p=ei(y,c.id);return`
            <button class="chapter-pill-btn ${c.id===e.id?"active":""} ${u?"":"locked"}" data-ch="${c.id}">
              <span>${u?p?"✅":((h=Se[c.id])==null?void 0:h.icon)||"📘":"🔒"} Ch${c.id}</span>
              <span style="font-size:0.65rem; opacity:0.85;">${u?`${_e(c.id)}/500`:"Locked"}</span>
            </button>
          `}).join("")}
      </div>

      <div class="chapter-mastery-strip">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:0.74rem; font-weight:900;">
          <span>${a.sub}</span>
          <span>🎁 Gift / 10 • 👑 Boss / 50 • ${s}%</span>
        </div>
        <div class="progress-wrap" style="height:7px; margin-top:4px;">
          <div class="progress-fill" style="width:${s}%"></div>
        </div>
      </div>

      ${Bn({ch:e,currentOpenLvl:n,dailyDone:o,isHomeView:!1})}
    </div>
    ${Ae("chapters")}
  `,Ie();const r=An({ch:e,currentOpenLvl:n,isHomeView:!1});document.getElementById("btn-chapter-lines").onclick=()=>{$.playTap(),x.modal={type:"menuLines"},M()},document.getElementById("btn-chapter-dots").onclick=()=>{$.playTap(),x.modal={type:"menuDots"},M()},document.getElementById("browser-go-daily").onclick=()=>{var c;$.playTap(),x.activeLevel=St(i,((c=x.manifest)==null?void 0:c.bonusDailyBank)||[]),x.screen="play",R()},document.getElementById("btn-back-home").onclick=()=>{$.playTap(),x.screen="home",R()};const l=document.getElementById("browser-jump-current");l&&(l.onclick=()=>{$.playTap(),r==null||r.scrollToLevel(n,!0)}),K.querySelectorAll(".chapter-pill-btn").forEach(c=>{c.onclick=()=>{const u=Number(c.dataset.ch);if(!ue(y,u)){$.playBuzz(),x.modal={type:"lockedChapter",chapterId:u},M();return}$.playTap(),x.browseChapterId=u,si()}})}function la(){return`${me(y.playerAvatar,26)}<span class="play-profile-name">${j(y.playerName||"Player")}</span><span class="play-online-dot"></span>`}function zn(e){const t=String(e.difficultyLabel||e.difficulty||(e.isInfinity?"Master":e.chapterId===1?"Easy":e.chapterId===2?"Medium":e.chapterId===3?"Hard":"Master")).toLowerCase();return t.includes("master")?{label:"MASTER",cls:"diff-master",ico:"🟣"}:t.includes("hard")?{label:"HARD",cls:"diff-hard",ico:"🟠"}:t.includes("med")?{label:"MEDIUM",cls:"diff-medium",ico:"🟡"}:{label:"EASY",cls:"diff-easy",ico:"🟢"}}function Ue(){var Re,De;const e=x.activeLevel,t=zn(e),i=Date.now();x.solvedShown=!1,x.hintShown=!1,x.levelMistakes=0;const o=e.isDuel?x.duelMatch:null,n=o?o.turn===1?o.p1:o.p2:null,a=e.isDuel?`⚔️ ${n.name} • ${e.duelRound}/${e.duelTotal}`:e.isDaily?"Daily IQ":e.isInfinity?`Stage ${e.stageNum}`:e.isDemo?`Demo • No.${e.levelInChapter}`:`Ch${e.chapterId} • No.${e.levelInChapter}`,s=!e.isDaily&&!e.isDemo&&!e.isDuel,r=s&&!e.isInfinity,l=r&&e.levelInChapter%50===0,c=()=>x.levelMistakes===0&&!x.hintShown?3:x.levelMistakes<=2?2:1,u=A=>[1,2,3].map(q=>`<span class="pace-star ${q<=A?"on":"dim"}">★</span>`).join(""),p=()=>{const A=document.getElementById("live-pace-stars");A&&(A.innerHTML=u(c()))},d=r?jo(e.chapterId,e.levelInChapter):null,h=r?$t(e.chapterId,e.levelInChapter):null,m=!!(e.isInfinity&&e.stageNum>1),b=!!d||m,f=e.isInfinity?e.stageNum<(y.infinityStage||1):!!(h&&Oe(y,h.chapterId,h.levelInChapter));K.innerHTML=`
    <div class="play-shell">
      <div>
        <div class="play-topbar">
          <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
            <button id="btn-play-lines" class="menu-trigger-btn" title="Game Menu (☰)" aria-label="Menu">☰</button>
            <button id="btn-back" class="play-icon-btn" title="Back">←</button>
          </div>

          ${r?`<button id="btn-play-jump" class="play-level-heading play-level-heading-btn" title="Open Saga Map for Chapter ${e.chapterId}">${a}</button>`:`<div class="play-level-heading">${a}</div>`}

          <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
            <span class="coin-pill">🪙 ${y.coins}</span>
            <button id="btn-play-dots" class="menu-trigger-btn" title="Quick Options (⋮)" aria-label="Quick Options">⋮</button>
          </div>
        </div>

        <div class="play-prompt-open">
          ${o?`<div class="duel-hud-strip">
                  <span>⏱ <span id="duel-clock">${ie(Date.now()-o.turnStartAt)}</span></span>
                  <span>•</span>
                  <span>❌ <span id="duel-miss">${n.mistakes}</span></span>
                  ${o.targetChallenge?`<span>•</span><span style="color:#dc2626;">🎯 Beat ${ie(o.targetChallenge.scoreMs)}</span>`:""}
                </div>`:""}
          <div class="play-prompt-tag">
            <span class="diff-pill ${t.cls}">${t.ico} ${t.label}</span>
            ${l?`<span class="boss-stage-pill">${Ne(15)} BOSS STAGE</span>`:""}
            ${e.isGrandma?'<span class="grandma-stage-pill">👵 ANCIENT GRANDMA</span>':""}
            ${!e.isDuel&&!e.isDemo?`<span id="live-pace-stars" class="pace-stars-pill" title="0 mistakes & no hint = 3 Stars">${u(3)}</span>`:""}
            <span>${e.tag} • ${e.title}${!o&&y.winStreak>=1?` • 🔥 ${y.winStreak}x`:""}</span>
          </div>
          <div class="play-prompt-question">${e.prompt}</div>
        </div>
      </div>

      <div class="play-center-wrap">
        <div class="stage-viewport" id="stage-viewport">
          <div class="stage-scale-box" id="stage-scale-box">
            <div class="stage-frame ${l?"boss-stage-frame":""} theme-${y.activeTheme||"sketch"}" id="stage-frame"></div>
          </div>
        </div>

        <div id="toast-bar" class="toast-whisper">
          👆 Tap, drag, or inspect objects inside the scene!
        </div>
        <div id="hint-slot" style="width:100%; max-width:540px;"></div>
      </div>

      <div class="play-bottom-dock">
        ${s?`<button id="btn-prev-lvl" class="play-dock-btn nav-step-btn" title="${b?"Previous Level":"First Level"}" ${b?"":"disabled"}>◀</button>`:""}
        <button id="btn-reset" class="play-dock-btn" title="Restart Level">↺</button>
        <button id="btn-hint" class="play-dock-btn hint-glow" title="Get Hint">
          <span id="header-key-icon">💡</span>
          <span id="hint-btn-text">Hint (${y.hintsBalance})</span>
        </button>
        ${e.isDuel?'<button id="btn-duel-skip" class="play-dock-btn skip-btn" title="Skip puzzle (+15s penalty)">⏭ +15s</button>':f?'<button id="btn-next-lvl" class="play-dock-btn nav-next-btn" title="Next Unlocked Level">Next ▶</button>':s&&(e.isInfinity||e.levelInChapter<ce)?'<button id="btn-skip" class="play-dock-btn skip-btn" title="Unlocks after 10s or Hint">⏭ 10s</button>':""}
      </div>
    </div>
    <div id="modal-root"></div>
  `;const g=document.getElementById("stage-viewport"),v=document.getElementById("stage-scale-box"),k=document.getElementById("stage-frame"),w=document.getElementById("toast-bar"),L=document.getElementById("header-key-icon"),T=()=>{const A=Math.max(240,g.clientWidth-2),q=Math.min(1,A/540);x.stageScale=q,v.style.width=`${Math.round(540*q)}px`,v.style.height=`${Math.round(400*q)+10}px`,k.style.transform=`scale(${q})`};T(),window.onresize=T;const E=A=>{w.textContent=A;const q=/^[❌🔐🧪🎨⚖️🐾😜🪨⚡🔥🚫]/u.test(A)||/trap|wrong|oops|fail|reset/i.test(A),Y=/^[✓✔✨🎉🌟]/u.test(A);w.classList.toggle("toast-warn",q&&!Y),w.classList.toggle("toast-ok",Y)},S={playTap:()=>$.playTap(),playPop:()=>$.playPop(),playClink:()=>$.playClink(),playSpark:()=>$.playSpark(),playHint:()=>$.playHint(),playTone:(...A)=>$.playTone(...A),playVictory:()=>$.playVictory(),playBuzz:()=>{if(x.levelMistakes++,p(),n){n.mistakes++;const q=document.getElementById("duel-miss");q&&(q.textContent=String(n.mistakes))}$.playBuzz();const A=document.getElementById("stage-frame");A&&(A.classList.remove("stage-shake"),A.offsetWidth,A.classList.add("stage-shake"))}};let C=null,B=null;o&&(C=setInterval(()=>{const A=document.getElementById("duel-clock");A&&x.duelMatch&&(A.textContent=ie(Date.now()-x.duelMatch.turnStartAt))},100));let I=null;e.chapterId===1&&e.levelInChapter===1&&!e.isDuel&&(I=setTimeout(()=>{x.solvedShown||E('💡 Tip: Drag the yellow "DARK" word box into the Trash bin!')},6e3));const F=()=>{const A=x.duelMatch;if(!A)return;const q=A.turn===1?A.p1:A.p2,Y=Math.max(400,Date.now()-A.turnStartAt)+q.skips*As;if(q.rawMs=Y,q.scoreMs=Y+q.mistakes*ni,A.mode==="passplay"&&A.turn===1){x.modal={type:"duelHandoff"},M();return}y.duelPlayed=(y.duelPlayed||0)+1;let te=!1,he=10;A.mode==="passplay"?(te=A.p1.scoreMs<=A.p2.scoreMs,he=30,y.duelWins=(y.duelWins||0)+1):A.mode==="link-versus"&&A.targetChallenge?(te=A.p1.scoreMs<=A.targetChallenge.scoreMs,te&&(he=35,y.duelWins=(y.duelWins||0)+1)):(te=!0,he=20),y.coins+=he,D(y);const Pe=Hs({seed:A.seed,diff:A.diff,hostName:A.p1.name,hostAvatar:A.p1.avatar,rawMs:A.p1.rawMs,mistakes:A.p1.mistakes});x.modal={type:"duelResult",rewardCoins:he,won:te,challengeInfo:Pe,copied:!1},M()},P=()=>{if(x.solvedShown)return;if(x.solvedShown=!0,I&&clearTimeout(I),C&&clearInterval(C),$.playVictory(),re(),e.isDuel&&x.duelMatch){const W=x.duelMatch;W.roundIdx+1<W.deck.length?(E(`✓ Round ${W.roundIdx+1}/${W.deck.length} cleared! Next puzzle...`),B=setTimeout(()=>{rt(W.roundIdx+1)},550)):B=setTimeout(()=>F(),450);return}const A=x.levelMistakes===0&&!x.hintShown?3:x.levelMistakes<=2?2:1;let q=0,Y=15,te=0,he=null;if(e.isDemo){Y=0,setTimeout(()=>{x.modal={type:"demoVictory",lvl:e,stars:A},M()},450);return}if(e.isDaily){const W=e.dateKey;if(Y=40,!y.dailyCompleted[W]){y.dailyCompleted[W]=!0,q=25,y.iq+=q;const ye=new Date;ye.setDate(ye.getDate()-1);const Dn=`${ye.getFullYear()}-${String(ye.getMonth()+1).padStart(2,"0")}-${String(ye.getDate()).padStart(2,"0")}`;y.dailyStreak=y.lastDailyDate===Dn?y.dailyStreak+1:1,y.lastDailyDate=W}}else if(e.isInfinity)q=10,Y=25,y.iq+=q,y.infinityStage=Math.max(y.infinityStage||1,e.stageNum+1);else{const W=Ii(y,e.chapterId,e.levelInChapter,A,!1);q=W.iqGain,Y=W.coinsGain,l?te=35:e.levelInChapter%10===0&&(te=25),he=W.unlockedNextChapter}let Pe=0;e.isDemo||(x.levelMistakes===0&&!x.hintShown?(y.winStreak=(y.winStreak||0)+1,y.bestStreak=Math.max(y.bestStreak||0,y.winStreak),y.winStreak>=2&&(Pe=Math.min(30,y.winStreak*5))):y.winStreak=0);const ft=Y+Pe+te;y.coins+=ft,e.isDemo||(ms(y,Z(),{isCampaign:!e.isDaily&&!e.isInfinity&&!e.isDuel,stars:A,isSpecial:!!(e.isDaily||e.isInfinity||e.isDuel)}),y.winStreak>=2&&setTimeout(()=>$.playCombo(y.winStreak),220)),D(y);const ht=document.getElementById("stage-frame");if(ht){ht.classList.add("stage-win-flash");const W=document.createElement("div");W.className="float-reward-pop",W.innerHTML=`${l?"👑 BOSS CLEAR! ":""}+${ft} 🪙${q>0?` • +${q} IQ`:""}`,ht.appendChild(W)}tt(y).forEach((W,ye)=>{setTimeout(()=>it(W),600+ye*900)});const Rn=Number(Math.max(.4,(Date.now()-i)/1e3).toFixed(1));setTimeout(()=>{x.modal={type:"victory",lvl:e,iqGain:q,coinsGain:ft,streakBonus:Pe,bossBonus:te,isBossStage:l,winStreak:y.winStreak||0,stars:A,solveSeconds:Rn,doubled:!1,unlockedNextChapter:he},M()},450)};let O=null;try{if(O=e.mount({level:e,stage:k,headerKeyEl:L,getScale:()=>x.stageScale,sound:S,toast:E,win:P}),l){const A=document.createElement("div");A.className="stage-boss-watermark",A.innerHTML=`${Ne(14)} BOSS`,k.appendChild(A)}}catch{k.innerHTML=`
      <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; padding:24px; text-align:center;">
        <div style="font-size:2.4rem;">🛠️</div>
        <h3 style="margin:0;">Scene Needed a Quick Reset</h3>
        <button id="err-reload-lvl" class="btn btn-primary btn-sm">Reload Level</button>
      </div>
    `;const A=k.querySelector("#err-reload-lvl");A&&(A.onclick=()=>Ue())}let G=((De=(Re=x.manifest)==null?void 0:Re.liveConfig)==null?void 0:De.skipWaitSeconds)??10,X=null;const U=document.getElementById("btn-skip"),le=()=>{G=0,X&&(clearInterval(X),X=null),U&&(U.textContent="⏭ Skip",U.style.opacity="1",U.title="Watch Ad to Skip Level (0 IQ / 0 Coins)")};U&&(G<=0?le():(U.textContent=`⏭ ${G}s`,U.style.opacity="0.72",X=setInterval(()=>{G=Math.max(0,G-1),G<=0?le():U&&(U.textContent=`⏭ ${G}s`)},1e3))),x.cleanupLevel=()=>{I&&clearTimeout(I),X&&clearInterval(X),C&&clearInterval(C),B&&clearTimeout(B),typeof O=="function"&&O()},document.getElementById("btn-back").onclick=()=>{e.isDuel?(x.duelMatch=null,x.screen="home"):e.isDemo?x.screen="demo":(x.screen=e.isDaily||e.isInfinity?"home":"chapter",x.browseChapterId=e.chapterId||1),R()};const Qe=document.getElementById("btn-duel-skip");Qe&&o&&(Qe.onclick=()=>{x.solvedShown||($.playTap(),n.skips++,o.roundIdx+1<o.deck.length?rt(o.roundIdx+1):F())}),document.getElementById("btn-play-lines").onclick=()=>{$.playTap(),x.modal={type:"menuLines"},M()},document.getElementById("btn-play-dots").onclick=()=>{$.playTap(),x.modal={type:"menuDots"},M()},document.getElementById("btn-reset").onclick=()=>{$.playTap(),Ue()};const ze=document.getElementById("btn-prev-lvl");ze&&(ze.onclick=()=>{b&&($.playTap(),m?(x.activeLevel=He(e.stageNum-1),R()):d&&oe(d.chapterId,d.levelInChapter))});const Ce=document.getElementById("btn-next-lvl");Ce&&(Ce.onclick=()=>{f&&($.playTap(),e.isInfinity?(x.activeLevel=He(e.stageNum+1),R()):h&&oe(h.chapterId,h.levelInChapter))});const Te=document.getElementById("btn-play-jump");Te&&(Te.onclick=()=>{$.playTap(),x.browseChapterId=e.chapterId||1,x.browsePage=Math.floor(((e.levelInChapter||1)-1)/20),x.screen="chapter",R()}),U&&(U.onclick=()=>{if(G>0){$.playTap(),E(`💡 Try solving for ${G}s first, or tap Hint!`);return}Ge(()=>{if(y.winStreak=0,e.isInfinity){y.infinityStage=Math.max(y.infinityStage||1,e.stageNum+1),D(y),x.activeLevel=He(e.stageNum+1),R();return}Ii(y,e.chapterId,e.levelInChapter,1,!0),D(y);const A=$t(e.chapterId,e.levelInChapter);A?oe(A.chapterId,A.levelInChapter):It()},(A,q)=>{var Y,te;x.modal={type:"ad",onReward:A,label:q,waitSeconds:((te=(Y=x.manifest)==null?void 0:Y.liveConfig)==null?void 0:te.skipWaitAdSeconds)??4},M()},"Skip to Next Level")}),document.getElementById("btn-hint").onclick=()=>{if(x.hintShown)return;const A=()=>{x.hintShown=!0,p(),le(),$.playHint(),document.getElementById("hint-slot").innerHTML=`<div class="hint-banner">💡 ${e.hint}</div>`,document.getElementById("hint-btn-text").textContent=`Hint (${y.hintsBalance})`};if(y.hintsBalance>0){y.hintsBalance--,D(y),A();return}Ge(()=>{y.hintsBalance+=3,y.hintsBalance--,D(y),A()},(q,Y)=>{x.modal={type:"ad",onReward:q,label:Y},M()},"Unlock +3 Hints")}}function Q(){if(x.screen==="play"){const e=K.querySelector(".play-topbar .coin-pill");e&&(e.textContent=`🪙 ${y.coins}`);const t=document.getElementById("hint-btn-text");t&&(t.textContent=`Hint (${y.hintsBalance})`);const i=document.getElementById("play-profile-btn");i&&(i.innerHTML=la(),i.title=`Account Profile (${y.playerName||"Player"})`);const o=document.getElementById("stage-frame");o&&(o.classList.remove("theme-sketch","theme-cyber","theme-royal","theme-midnight"),o.classList.add(`theme-${y.activeTheme||"sketch"}`)),M()}else R()}function wt(e,t,i){var o;navigator.share?navigator.share({title:"ClueGleam",text:e}).catch(()=>{var n;(n=navigator.clipboard)==null||n.writeText(e).catch(()=>{})}):(o=navigator.clipboard)==null||o.writeText(e).catch(()=>{}),t.textContent=i}function qi(e){const t=x.activeLevel;if($s(y,t==null?void 0:t.levelInChapter)){Ss().then(i=>{if(i){e();return}x.modal={type:"interstitial",nextAction:e},M()});return}e()}function M(){var i,o,n,a,s,r,l,c,u,p,d,h,m,b;let e=document.getElementById("modal-root");if(e||(e=document.createElement("div"),e.id="modal-root",K.appendChild(e)),!x.modal){e.innerHTML="";return}const t=x.modal;if(t.type==="victory"){const{lvl:f,iqGain:g,coinsGain:v,streakBonus:k=0,bossBonus:w=0,isBossStage:L=!1,winStreak:T=0,stars:E,solveSeconds:S=null,doubled:C,unlockedNextChapter:B}=t,I=zn(f),F=typeof S=="number"&&S<=8&&E===3,P="★".repeat(E)+"☆".repeat(3-E),O=[1,2,3].map(q=>`<span class="victory-star-pop delay-${q}" style="color:${q<=E?"#f59e0b":"#cbd5e1"};">${q<=E?"★":"☆"}</span>`).join(""),G=ii(y.iq),X=!f.isDaily&&!f.isInfinity?$t(f.chapterId,f.levelInChapter):null,U=!f.isDaily&&!f.isInfinity&&!f.isDemo?Math.min(ce,Math.ceil((f.levelInChapter+1)/50)*50):null,le=U?U-f.levelInChapter:0,Qe=U&&le>0&&!L?`<div class="next-boss-teaser">${le===1?`🔥 NEXT STAGE: <b>👑 Ch${f.chapterId} Boss #${U}</b>!`:`👑 Next Boss Stage: Ch${f.chapterId} • #${U} (${le} away)`}</div>`:"";e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div style="display:flex; justify-content:center; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
            <span class="badge">${L?"👑 BOSS DEFEATED!":"🎉 CLUE SOLVED!"}</span>
            <span class="diff-pill ${I.cls}">${I.ico} ${I.label}</span>
          </div>
          ${w>0?`<div class="boss-stage-pill" style="margin:0 auto 6px;">${Ne(15)} BOSS CLEAR BONUS +${w} 🪙</div>`:""}
          <div class="home-stage-pill" style="padding:3px 12px 3px 4px; margin-bottom:6px; font-size:0.78rem;">
            ${me(y.playerAvatar,22)}
            <span>Great job, ${j(y.playerName||"Player")}!</span>
          </div>
          ${B?`<div class="badge" style="background:#bbf7d0; margin-bottom:8px;">🎊 CHAPTER ${f.chapterId} COMPLETE! Chapter ${B} Unlocked!</div>`:""}
          <h2 style="margin:4px 0;">${f.title}</h2>
          <div class="victory-star-halo">
            <div class="victory-sunburst"></div>
            <div class="star-row" style="position:relative; z-index:2;">${O}</div>
          </div>
          ${E===3?'<div class="perfect-clear-pill">✨ PERFECT 3★ CLEAR!</div>':""}
          <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:6px 0;">
            <span class="coin-pill">+${v} 🪙</span>
            ${g>0?`<span class="iq-pill">+${g} IQ • ${y.iq}</span>`:""}
            ${typeof S=="number"?`<span class="badge" style="background:#e0f2fe; color:#075985;">⏱ ${S}s</span>`:""}
            ${F?'<span class="badge" style="background:#dcfce7; color:#166534;">⚡ SPEED CLEAR!</span>':""}
            ${k>0?`<span class="streak-pill">🔥 ${T}x Streak +${k} 🪙</span>`:""}
          </div>
          <div class="rank-progress-box" style="margin:6px 0;">
            <div style="display:flex; justify-content:space-between; font-size:0.74rem; font-weight:900;">
              <span>🧠 ${G.rank}</span>
              <span>${G.nextRank?`${y.iq} / ${G.nextIq} → ${G.nextRank}`:"MAX RANK ✓"}</span>
            </div>
            <div class="progress-wrap" style="margin-top:4px; height:8px;">
              <div class="progress-fill" style="width:${G.pct}%"></div>
            </div>
          </div>
          ${Qe}
          <p style="color:var(--muted); font-weight:700; line-height:1.45; margin:6px 0;">${f.winLine}</p>
          <div class="modal-actions">
            ${C?'<button class="btn" disabled>✓ 2x Coins Claimed!</button>':`<button id="btn-double-coins" class="btn btn-gold">🎬 Watch Ad for 2x Coins (+${v} 🪙)</button>`}
            ${f.isDaily?'<button id="btn-share-daily" class="btn btn-blue">📤 Share Daily IQ Card</button>':f.isInfinity?`<button id="btn-next-inf" class="btn btn-primary">Next: Stage ${f.stageNum+1} →</button>`:X?`<button id="btn-next" class="btn btn-primary">Next: Ch${X.chapterId} • Lvl ${X.levelInChapter} →</button>`:'<button id="btn-go-inf" class="btn btn-gold">♾️ Enter Infinity Mode!</button>'}
            <button id="btn-challenge-friend" class="btn btn-sm">📤 Challenge a Friend</button>
            <div style="display:flex; gap:8px;">
              <button id="btn-replay" class="btn btn-sm" style="flex:1;">Replay</button>
              <button id="btn-menu" class="btn btn-sm" style="flex:1;">Home</button>
            </div>
          </div>
        </div>
      </div>
    `;const ze=document.getElementById("btn-double-coins");ze&&(ze.onclick=()=>{Ge(()=>{y.coins+=v,D(y),$.playCoin(),t.coinsGain*=2,t.doubled=!0,x.modal=t,M()},(q,Y)=>{x.modal={type:"ad",onReward:q,label:Y,returnTo:t},M()},`Double Your Coins (+${v} 🪙)`)});const Ce=document.getElementById("btn-challenge-friend");Ce&&(Ce.onclick=()=>{const q=`🔍 I just cracked "${f.title}" (${P}) on ClueGleam!
🧠 My IQ: ${y.iq} (${Lt(y.iq)}) — Can you beat this twist?`;wt(q,Ce,"Challenge Shared / Copied ✓")});const Te=document.getElementById("btn-share-daily");Te&&(Te.onclick=()=>{const q=`🔍 ClueGleam Daily IQ (${f.dateKey})
${P} • 🧠 IQ: ${y.iq} (${Lt(y.iq)})
Streak: ${y.dailyStreak}🔥`;wt(q,Te,"Shared / Copied ✓")});const Re=document.getElementById("btn-next");Re&&X&&(Re.onclick=()=>qi(()=>{x.modal=null,oe(X.chapterId,X.levelInChapter)}));const De=document.getElementById("btn-next-inf");De&&(De.onclick=()=>qi(()=>{x.modal=null,x.activeLevel=He(f.stageNum+1),R()}));const A=document.getElementById("btn-go-inf");A&&(A.onclick=()=>{x.modal=null,It()}),document.getElementById("btn-replay").onclick=()=>{x.modal=null,R()},document.getElementById("btn-menu").onclick=()=>{x.modal=null,x.screen="home",R()}}else if(t.type==="interstitial")e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">✨ ClueGleam Sponsor Break</div>
          <h2 style="margin:10px 0 6px;">Quick Sponsored Intermission</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.9rem;">
            Grabbing your next puzzle! Activate <b>VIP No-Ads</b> in the Store anytime for nonstop uninterrupted play.
          </p>
          <div class="modal-actions">
            <button id="int-continue" class="btn btn-primary">Continue to Next Level →</button>
          </div>
        </div>
      </div>
    `,document.getElementById("int-continue").onclick=()=>{x.modal=null,t.nextAction()};else if(t.type==="luckyWheel"){e.innerHTML=Ws(y,x.spinState);const f=L=>{if(x.spinState.spinning)return;const T=Math.floor(Math.random()*Bt.length),E=Bt[T],C=1440+(360-(T*60+30))-x.spinState.angle%360;x.spinState.spinning=!0,x.spinState.angle+=C,x.spinState.lastMsg="Spinning... Good luck!";const B=document.getElementById("lucky-disc"),I=document.getElementById("wheel-result"),F=document.getElementById("wheel-center-spin"),P=document.getElementById("btn-spin-free"),O=document.getElementById("btn-spin-ad"),G=document.getElementById("close-modal");I&&(I.textContent=x.spinState.lastMsg),F&&(F.disabled=!0),P&&(P.disabled=!0),O&&(O.disabled=!0),G&&(G.disabled=!0),B&&requestAnimationFrame(()=>{B.style.transform=`rotate(${x.spinState.angle}deg)`}),setTimeout(()=>{var U;L&&(y.lastSpinDate=Z()),y.coins+=E.coins,y.hintsBalance+=E.hints,y.totalSpins=(y.totalSpins||0)+1,D(y),tt(y).forEach(le=>it(le)),$.playVictory(),re(),x.spinState.spinning=!1,x.spinState.lastMsg=`🎉 You won ${E.label}!`,((U=x.modal)==null?void 0:U.type)==="luckyWheel"&&M()},2650)},g=()=>{Ge(()=>{x.modal={type:"luckyWheel"},f(!1)},(L,T)=>{x.modal={type:"ad",onReward:L,label:T,returnTo:{type:"luckyWheel"}},M()},"Bonus Lucky Spin")},v=document.getElementById("wheel-center-spin");v&&(v.onclick=()=>{y.lastSpinDate!==Z()?f(!0):g()});const k=document.getElementById("btn-spin-free");k&&(k.onclick=()=>f(!0));const w=document.getElementById("btn-spin-ad");w&&(w.onclick=g),document.getElementById("close-modal").onclick=()=>{x.spinState.spinning||(x.modal=null,Q())}}else if(t.type==="trophies"){const f=tt(y);f.length>0&&(D(y),f.forEach(g=>it(g))),e.innerHTML=Ys(y),document.getElementById("close-modal").onclick=()=>{x.modal=null,Q()}}else if(t.type==="dailyRewards"){e.innerHTML=Us(y);const f=document.getElementById("claim-daily-btn");f&&(f.onclick=()=>{ws(y,Z())&&(tt(y).forEach(v=>it(v)),$.playVictory(),re(),M())}),document.getElementById("open-daily-iq-from-rew").onclick=()=>{var g;x.modal=null,x.activeLevel=St(Z(),((g=x.manifest)==null?void 0:g.bonusDailyBank)||[]),x.screen="play",R()},document.getElementById("close-modal").onclick=()=>{x.modal=null,Q()}}else if(t.type==="hintVault"){e.innerHTML=Vs(y),document.getElementById("hv-watch-ad").onclick=()=>{Ge(()=>{y.hintsBalance+=3,D(y),$.playPop(),x.modal={type:"hintVault"},Q()},(g,v)=>{x.modal={type:"ad",onReward:g,label:v,returnTo:{type:"hintVault"}},M()},"Unlock +3 Free Hints")};const f=document.getElementById("hv-buy-coins");f&&(f.onclick=()=>{if(y.coins<100){$.playBuzz();return}y.coins-=100,y.hintsBalance+=3,D(y),$.playPop(),Q()}),document.getElementById("hv-daily-reward").onclick=()=>{x.modal={type:"dailyRewards"},M()},document.getElementById("hv-open-store").onclick=()=>{x.modal={type:"shop",feedbackMsg:""},M()},document.getElementById("close-modal").onclick=()=>{x.modal=null,Q()}}else if(t.type==="quickHelp")e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">❓ Quick Tips</div>
          <h2 style="margin:10px 0 6px;">How to Solve Puzzles</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.9rem; line-height:1.5; text-align:left;">
            • <b>Tap everything:</b> Buttons, doors, suspects, switches.<br/>
            • <b>Drag &amp; move:</b> Hats, paintings, flags, tools, even words!<br/>
            • <b>Wipe &amp; scan:</b> Rub cloths over dust or drag UV torches.<br/>
            • <b>Earn ★★★:</b> Solve without mistakes or Hints!
          </p>
          <div class="modal-actions">
            <button id="open-video-guide" class="btn btn-gold">🎬 Watch Video Tutorial</button>
            <button id="close-modal" class="btn btn-primary">Got It!</button>
          </div>
        </div>
      </div>
    `,document.getElementById("open-video-guide").onclick=()=>{x.modal=null,x.screen="howtoplay",R()},document.getElementById("close-modal").onclick=()=>{x.modal=null,M()};else if(t.type==="updates"){const f=((i=x.manifest)==null?void 0:i.releaseNotes)||["2,000 Progressive Campaign Levels (4 × 500)","Endless Infinity Mode, Lucky Spin & Daily IQ","7-Day Daily Rewards, Hint Vault, Trophies & Themes"],g=((n=(o=x.manifest)==null?void 0:o.bonusDailyBank)==null?void 0:n.length)||0,v=((a=x.manifest)==null?void 0:a.apkVersion)||de,k=mn(v,de),w=((s=x.manifest)==null?void 0:s.apkDownloadUrl)||"./download.html",L=((r=x.manifest)==null?void 0:r.directApkUrl)||`https://santosh823358.github.io/ClueGleam/downloads/ClueGleam-v1.0.apk?v=${encodeURIComponent(v)}`;e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">${k?"🎉 New Version Ready!":"🚀 Live OTA Updates"}</div>
          <h2 style="margin:10px 0 4px;">ClueGleam v${v}</h2>
          <div style="font-size:0.78rem; font-weight:800; color:#16a34a; margin-bottom:8px;">
            ${k?`Installed: v${de} → Update Available: v${v}`:`${x.manifestSource==="live-ota"?"🟢 Live OTA Connected":"📦 Offline Bundle"} • Up to Date (v${de})`} • ${g} Live Riddles
          </div>
          <ul style="text-align:left; color:var(--muted); font-weight:700; font-size:0.86rem; padding-left:20px; line-height:1.5;">
            ${f.map(T=>`<li>${T}</li>`).join("")}
          </ul>
          <p style="font-size:0.82rem; color:#0284c7; font-weight:800;">
            ${k?"Tap Direct Download APK below &amp; install — your unlocked levels, IQ, coins &amp; profile stay 100% saved!":"New daily riddles sync automatically over-the-air, and APK updates keep all your saved progress safe!"}
          </p>
          <div class="modal-actions">
            ${k?`<a href="${j(L)}" download="ClueGleam-v${j(v)}.apk" target="_blank" rel="noopener" class="btn btn-primary" style="text-decoration:none;">⬇ Direct Download APK v${v}</a>
                   <a href="${j(w)}" target="_blank" rel="noopener" class="btn" style="text-decoration:none;">🌐 Open Download Page</a>`:""}
            <button id="btn-check-ota" class="btn btn-blue">🔄 Check for Live Updates</button>
            <button id="close-modal" class="btn ${k?"":"btn-primary"}">Close</button>
          </div>
        </div>
      </div>
    `,document.getElementById("btn-check-ota").onclick=async()=>{const T=document.getElementById("btn-check-ota");T.textContent="Checking...",T.disabled=!0;const E=await gn(!0);E.manifest&&(x.manifest=E.manifest,x.manifestSource=E.source),$.playPop(),M()},document.getElementById("close-modal").onclick=()=>{x.modal=null,M()}}else if(t.type==="shareApk"){const f=((l=x.manifest)==null?void 0:l.apkDownloadUrl)||"https://santosh823358.github.io/ClueGleam/download.html",g=((c=x.manifest)==null?void 0:c.directApkUrl)||"https://santosh823358.github.io/ClueGleam/downloads/ClueGleam-v1.0.apk";e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">📲 Android APK &amp; Share Link</div>
          <h2 style="margin:10px 0 4px;">ClueGleam v${de}</h2>
          <p style="font-size:0.84rem; color:var(--muted); font-weight:700; line-height:1.45; margin:4px 0 10px;">
            Share this game with friends or download the latest signed Android APK!
          </p>
          <div style="background:var(--surface-alt); border:2.5px solid var(--border-ink); border-radius:14px; padding:8px 10px; font-size:0.74rem; font-weight:800; color:#0284c7; word-break:break-all; margin-bottom:10px;">
            ${j(f)}
          </div>
          <div class="modal-actions">
            <button id="btn-share-apk-link" class="btn btn-blue">📤 Share Link with Friends</button>
            <button id="btn-copy-apk-link" class="btn">${t.copied?"✓ Link Copied!":"📋 Copy Download Link"}</button>
            <a href="${j(g)}" target="_blank" rel="noopener" class="btn btn-primary" style="text-decoration:none;">⬇ Download Latest APK</a>
            <button id="close-modal" class="btn">← Back to Settings</button>
          </div>
        </div>
      </div>
    `,document.getElementById("btn-share-apk-link").onclick=()=>{$.playPop(),wt(`Play ClueGleam — 2,000+ Tricky Brain Puzzles & 1v1 Duel! Download Android APK or Play Online: ${f}`,document.getElementById("btn-share-apk-link"),"✓ Ready to Share!")},document.getElementById("btn-copy-apk-link").onclick=()=>{var v;$.playPop(),(v=navigator.clipboard)==null||v.writeText(f).catch(()=>{}),x.modal.copied=!0,M()},document.getElementById("close-modal").onclick=()=>{$.playTap(),x.modal=null,M()}}else if(t.type==="privacy")e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:460px; text-align:left;">
          <div class="badge">📄 Privacy &amp; Security</div>
          <h2 style="margin:10px 0 6px;">ClueGleam Privacy Policy</h2>
          <div style="font-size:0.85rem; color:var(--muted); font-weight:700; line-height:1.5; max-height:260px; overflow-y:auto;">
            <p><b>1. Local Save Integrity:</b> Game progress, IQ, coins, and unlocked themes are stored locally on your device with integrity checks. No personal accounts or private data are collected.</p>
            <p><b>2. Advertising (Google AdMob):</b> Free tiers display optional Rewarded Video Ads and periodic Interstitial Ads via Google AdMob.</p>
            <p><b>3. In-App Purchases:</b> Store bundles are processed securely via Google Play Billing. ClueGleam never sees or stores payment details.</p>
            <p><b>4. Developer &amp; Publisher:</b> Created by <b>Santosh Kumar Gupta</b>.</p>
          </div>
          <div class="modal-actions">
            <button id="close-modal" class="btn btn-primary">Back</button>
          </div>
        </div>
      </div>
    `,document.getElementById("close-modal").onclick=()=>{x.modal=t.returnTo?{type:t.returnTo}:null,M()};else if(t.type==="ad"){const f=Math.max(2,Number(t.waitSeconds)||2);e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">🎁 Sponsored Bonus</div>
          <h2 style="margin:10px 0 6px;">${t.label||"Unlock Reward"}</h2>
          <p id="ad-status-txt" style="color:var(--muted); font-weight:800; font-size:0.88rem; margin:4px 0 10px;">
            Unlocking reward in ${f}s...
          </p>
          <div class="progress-wrap" style="height:12px; margin-bottom:12px;">
            <div id="ad-bar-fill" class="progress-fill" style="width:12%; transition:width ${f}s linear;"></div>
          </div>
          <div class="modal-actions">
            <button id="btn-sim-ad" class="btn btn-gold" disabled>⏳ Preparing Reward...</button>
            <button id="btn-cancel-ad" class="btn">Cancel</button>
          </div>
        </div>
      </div>
    `,requestAnimationFrame(()=>{const v=document.getElementById("ad-bar-fill");v&&(v.style.width="100%")});const g=setTimeout(()=>{const v=document.getElementById("btn-sim-ad"),k=document.getElementById("ad-status-txt");k&&(k.textContent="Bonus unlocked! Tap below to claim."),v&&(v.disabled=!1,v.textContent="🎁 Claim Reward Now!")},f*1e3);document.getElementById("btn-sim-ad").onclick=()=>{clearTimeout(g),x.modal=null,t.onReward()},document.getElementById("btn-cancel-ad").onclick=()=>{clearTimeout(g),x.modal=t.returnTo||null,M()}}else if(t.type==="shop")e.innerHTML=Ks(y,t.feedbackMsg||""),document.getElementById("buy-noads").onclick=()=>{y.adsRemoved=!0,D(y),$.playVictory(),re(),t.feedbackMsg="✓ VIP No-Ads Activated! Forced breaks removed.",Q()},document.getElementById("buy-starter").onclick=()=>{y.hintsBalance+=15,y.coins+=500,D(y),$.playVictory(),re(),t.feedbackMsg="⚡ Added +15 🔑 Hints & +500 🪙 Coins!",Q()},document.getElementById("buy-hints-coins").onclick=()=>{if(y.coins<100){$.playBuzz(),t.feedbackMsg=`Need ${100-y.coins} more 🪙 Coins for +3 Hints!`,M();return}y.coins-=100,y.hintsBalance+=3,D(y),$.playPop(),t.feedbackMsg="✓ Traded 100 🪙 Coins for +3 🔑 Hints!",Q()},e.querySelectorAll(".theme-buy-btn").forEach(f=>{f.onclick=()=>{const g=Jt.find(v=>v.id===f.dataset.th);g&&(y.ownedThemes.includes(g.id)?(y.activeTheme=g.id,D(y),$.playTap(),t.feedbackMsg=`🎨 Equipped "${g.name}" board theme!`,Q()):y.coins>=g.cost?(y.coins-=g.cost,y.ownedThemes.push(g.id),y.activeTheme=g.id,D(y),$.playPop(),t.feedbackMsg=`🎨 Unlocked & Equipped "${g.name}"!`,Q()):($.playBuzz(),t.feedbackMsg=`Need ${g.cost-y.coins} more 🪙 Coins to unlock "${g.name}"!`,M()))}}),document.getElementById("close-modal").onclick=()=>{x.modal=null,Q()};else if(t.type==="demoVictory"){const{lvl:f,stars:g}=t,v="★".repeat(g)+"☆".repeat(3-g),k=Fe(y);e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge" style="margin-bottom:6px;">🧪 DEMO SHOWCASE SOLVED!</div>
          <h2 style="margin:4px 0;">${f.title}</h2>
          <div class="victory-star-halo">
            <div class="victory-sunburst"></div>
            <div class="star-row" style="position:relative; z-index:2;">${v}</div>
          </div>
          <p style="color:var(--muted); font-weight:700; line-height:1.45; margin:8px 0;">
            ${f.winLine}<br/><br/>
            <b>Note:</b> Demo Showcase is practice mode. Play Campaign step-by-step to earn IQ, Coins &amp; unlock Chapters!
          </p>
          <div class="modal-actions">
            <button id="demo-play-campaign" class="btn btn-primary">▶ Continue Campaign (Ch${k.chapterId} • Lvl ${k.levelInChapter})</button>
            <button id="demo-back-lab" class="btn btn-gold">← Back to Demo Lab</button>
            <button id="demo-replay" class="btn btn-sm">Replay Demo</button>
          </div>
        </div>
      </div>
    `,document.getElementById("demo-play-campaign").onclick=()=>{x.modal=null,oe(k.chapterId,k.levelInChapter)},document.getElementById("demo-back-lab").onclick=()=>{x.modal=null,x.screen="demo",R()},document.getElementById("demo-replay").onclick=()=>{x.modal=null,R()}}else if(t.type==="settings"){const f=!!t.confirmReset;e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">Settings</div>
          <h2 style="margin:10px 0 6px;">Game Preferences</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.82rem; margin:0 0 8px;">
            💾 Auto-Save Active (Dual Local + Backup Protection)
          </p>
          <div style="margin:8px 0 4px;">
            <div style="font-weight:900; font-size:0.84rem; margin-bottom:6px;">🎨 Display Mode</div>
            <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
              ${J.map(w=>`
                <button class="btn btn-sm set-mode-btn ${y.uiMode===w.id?"btn-gold":""}" data-ui-mode="${w.id}">
                  ${w.icon} ${w.label}${y.uiMode===w.id?" ✓":""}
                </button>`).join("")}
            </div>
          </div>
          <div class="modal-actions">
            <button id="set-mute" class="btn">
              ${y.muted?"🔇 Sound: Muted":"🔊 Sound: On"}
            </button>
            ${f?`<div style="background:#fef2f2; border:2.5px solid #dc2626; border-radius:14px; padding:10px;">
                    <div style="font-weight:900; color:#991b1b; font-size:0.86rem; margin-bottom:8px;">
                      ⚠️ Erase all solved chapters, coins, hints &amp; IQ?
                    </div>
                    <div style="display:flex; gap:8px;">
                      <button id="set-reset-confirm" class="btn btn-sm" style="flex:1; background:#dc2626; color:#fff;">Yes, Reset</button>
                      <button id="set-reset-cancel" class="btn btn-sm" style="flex:1;">Cancel</button>
                    </div>
                  </div>`:`<button id="set-reset-ask" class="btn" style="background:#fee2e2; color:#991b1b;">
                    🗑️ Reset Save Progress
                  </button>`}
            <button id="set-about" class="btn">
              ℹ️ About &amp; Creator Credits
            </button>
            <button id="set-privacy" class="btn">
              📄 Privacy &amp; Security Policy
            </button>
            <button id="close-modal" class="btn">Close</button>
          </div>
        </div>
      </div>
    `,e.querySelectorAll(".set-mode-btn").forEach(w=>{w.onclick=()=>{$.playTap(),lt(w.dataset.uiMode),M()}}),document.getElementById("set-mute").onclick=()=>{y.muted=!y.muted,$.setMuted(y.muted),D(y),M()};const g=document.getElementById("set-reset-ask");g&&(g.onclick=()=>{x.modal={type:"settings",confirmReset:!0},M()});const v=document.getElementById("set-reset-confirm");v&&(v.onclick=()=>{y=$n(),$.setMuted(y.muted),$e(y.uiMode),x.modal=null,x.screen="home",R()});const k=document.getElementById("set-reset-cancel");k&&(k.onclick=()=>{x.modal={type:"settings",confirmReset:!1},M()}),document.getElementById("set-about").onclick=()=>{x.modal={type:"about",returnTo:"settings"},M()},document.getElementById("set-privacy").onclick=()=>{x.modal={type:"privacy"},M()},document.getElementById("close-modal").onclick=()=>{x.modal=null,R()}}else if(t.type==="about")e.innerHTML=Qs(((u=x.manifest)==null?void 0:u.version)||"1.0.0"),document.getElementById("about-privacy").onclick=()=>{x.modal={type:"privacy",returnTo:"about"},M()},document.getElementById("close-modal").onclick=()=>{x.modal=t.returnTo==="settings"?{type:"settings"}:null,M()};else if(t.type==="locked"){const f=Math.max(1,y.chapterUnlocked[t.chapterId]||1);e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">🔒 Locked Level</div>
          <h2 style="margin:10px 0 6px;">Ch${t.chapterId} • Level ${t.levelNum} is Locked</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.9rem;">
            Solve Level ${t.levelNum-1} first! ClueGleam levels unlock step by step as you progress.
          </p>
          <div class="modal-actions">
            <button id="jump-unlocked-lvl" class="btn btn-primary">▶ Play Ch${t.chapterId} • Level ${f}</button>
            <button id="close-modal" class="btn">OK</button>
          </div>
        </div>
      </div>
    `,document.getElementById("jump-unlocked-lvl").onclick=()=>{x.modal=null,oe(t.chapterId,f)},document.getElementById("close-modal").onclick=()=>{x.modal=null,M()}}else if(t.type==="lockedChapter"){const f=Fe(y),g=Math.max(1,t.chapterId-1),v=_e(g);e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">🔒 Chapter Locked</div>
          <h2 style="margin:10px 0 6px;">Chapter ${t.chapterId} is Locked</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.9rem;">
            Complete all 500 levels of <b>Chapter ${g}</b> first (${v}/500 solved) to unlock Chapter ${t.chapterId}!
          </p>
          <div class="modal-actions">
            <button id="jump-active-ch" class="btn btn-primary">▶ Continue Ch${f.chapterId} • Lvl ${f.levelInChapter}</button>
            <button id="close-modal" class="btn">OK</button>
          </div>
        </div>
      </div>
    `,document.getElementById("jump-active-ch").onclick=()=>{x.modal=null,oe(f.chapterId,f.levelInChapter)},document.getElementById("close-modal").onclick=()=>{x.modal=null,M()}}else if(t.type==="profile"){const f=t.draftName??y.playerName??"Player",g=st(t.draftAvatar??y.playerAvatar),v=!g.startsWith("preset:");e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">👤 Player Profile</div>
          <h2 style="margin:8px 0 4px;">Customize Your Profile</h2>

          <div class="profile-preview-row">
            ${me(g,68)}
            <div style="display:flex; flex-direction:column; gap:6px; flex:1; align-items:flex-start;">
              <label for="profile-file-input" class="btn btn-blue btn-sm" style="cursor:pointer;">
                📷 Upload Your Photo
              </label>
              <input id="profile-file-input" type="file" accept="image/*" hidden />
              <span style="font-size:0.74rem; color:var(--muted); font-weight:800;">
                ${v?"Custom photo selected ✓":"Pick a photo from device or choose an avatar below"}
              </span>
            </div>
          </div>

          ${t.uploadError?`<div style="font-size:0.78rem; color:#dc2626; font-weight:800; margin-bottom:6px;">${j(t.uploadError)}</div>`:""}

          <label for="profile-name-field" style="display:block; text-align:left; font-size:0.8rem; font-weight:900; margin:6px 0 4px;">
            Your Name
          </label>
          <input
            id="profile-name-field"
            class="profile-name-input"
            type="text"
            maxlength="22"
            placeholder="Enter your name"
            value="${j(f)}"
          />

          <div style="text-align:left; font-size:0.8rem; font-weight:900; margin:12px 0 2px;">
            Ready-Made ClueGleam Avatars
          </div>
          <div class="avatar-picker-grid">
            ${Tn.map(L=>`
              <button
                type="button"
                class="avatar-pick-btn ${g===L.id?"selected":""}"
                data-av="${L.id}"
              >
                ${me(L.id,46)}
                <span>${L.label}</span>
              </button>`).join("")}
          </div>

          <div class="modal-actions" style="margin-top:14px;">
            <button id="profile-save-btn" class="btn btn-primary">✓ Save Profile</button>
            <button id="close-modal" class="btn">Cancel</button>
          </div>
        </div>
      </div>
    `;const k=document.getElementById("profile-name-field");k.oninput=()=>{t.draftName=k.value},document.getElementById("profile-file-input").onchange=async L=>{var E;const T=(E=L.target.files)==null?void 0:E[0];if(T){t.draftName=k.value;try{const S=await Xs(T);$.playPop(),t.draftAvatar=S,t.uploadError="",M()}catch(S){$.playBuzz(),t.uploadError=(S==null?void 0:S.message)||"Could not load image.",M()}}},e.querySelectorAll(".avatar-pick-btn").forEach(L=>{L.onclick=()=>{$.playTap(),t.draftName=k.value,t.draftAvatar=L.dataset.av,t.uploadError="",M()}});const w=()=>{y.playerName=Xt(k.value),y.playerAvatar=st(t.draftAvatar),D(y),$.playPop(),x.modal=null,x.screen==="play"?Q():R()};document.getElementById("profile-save-btn").onclick=w,k.onkeydown=L=>{L.key==="Enter"&&w()},document.getElementById("close-modal").onclick=()=>{$.playTap(),x.modal=null,M()}}else if(t.type==="backup"){const f=vt(y);e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:460px; text-align:left;">
          <div class="badge">☁️ Signed Save Backup</div>
          <h2 style="margin:10px 0 4px;">Export or Restore Progress</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.82rem; margin:0 0 10px;">
            Save your IQ, Chapters, Coins, Hints &amp; Avatar safely using your verified ClueGleam backup code.
          </p>

          <div style="font-size:0.78rem; font-weight:900; margin-bottom:4px;">Your Current Save Code:</div>
          <textarea id="backup-export-area" class="backup-code-box" readonly>${j(f)}</textarea>
          <button id="backup-copy-btn" class="btn btn-blue btn-sm" style="margin-top:6px; width:100%;">
            📋 Copy My Backup Code
          </button>

          <div style="font-size:0.78rem; font-weight:900; margin:14px 0 4px;">Restore from Backup Code:</div>
          <textarea
            id="backup-import-area"
            class="backup-code-box"
            placeholder="Paste a saved ClueGleam backup code here..."
          ></textarea>
          ${t.importError?`<div style="font-size:0.78rem; color:#dc2626; font-weight:900; margin-top:4px;">${j(t.importError)}</div>`:""}
          ${t.importSuccess?`<div style="font-size:0.78rem; color:#16a34a; font-weight:900; margin-top:4px;">${j(t.importSuccess)}</div>`:""}
          <div class="modal-actions" style="margin-top:10px;">
            <button id="backup-restore-btn" class="btn btn-primary">📥 Verify &amp; Restore Save</button>
            <button id="close-modal" class="btn">Close</button>
          </div>
        </div>
      </div>
    `,document.getElementById("backup-copy-btn").onclick=()=>{var g;(g=navigator.clipboard)==null||g.writeText(f).catch(()=>{}),$.playPop(),document.getElementById("backup-copy-btn").textContent="✓ Backup Code Copied!"},document.getElementById("backup-restore-btn").onclick=()=>{var k;const g=((k=document.getElementById("backup-import-area"))==null?void 0:k.value)||"",v=Ri(g);if(!v.ok){$.playBuzz(),t.importError=v.error,t.importSuccess="",M();return}y=v.state,D(y),$.setMuted(y.muted),$.setMusicEnabled(y.musicEnabled),$.setHapticsEnabled(y.hapticsEnabled),$e(y.uiMode),$.playVictory(),re(),x.modal=null,R()},document.getElementById("close-modal").onclick=()=>{$.playTap(),x.modal=null,M()}}else if(t.type==="duelHub"){const f=t.tab||(t.incoming?"link":"passplay"),g=t.diff||"mixed",v=t.incoming||null;e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:460px; text-align:left;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span class="badge">⚔️ 1v1 Brain Duel</span>
            <span class="badge" style="background:#dcfce7; color:#166534;">🏆 ${y.duelWins||0} Wins • ${y.duelPlayed||0} Duels</span>
          </div>
          <h2 style="margin:10px 0 6px; text-align:center;">Multiplayer Arena</h2>

          ${v?`
            <div style="background:#fef3c7; border:3px solid #1e293b; border-radius:18px; padding:12px 14px; margin-bottom:10px;">
              <div style="font-size:0.78rem; font-weight:900; color:#92400e;">📩 INCOMING FRIEND CHALLENGE!</div>
              <div style="font-size:1rem; font-weight:900; color:#1e293b; margin:4px 0;">
                ${j(v.hostName)} scored <b>${ie(v.scoreMs)}</b> (${v.mistakes} mistakes)
              </div>
              <button id="duel-accept-incoming" class="btn btn-primary" style="width:100%; margin-top:6px;">
                ⚔️ Accept &amp; Beat ${ie(v.scoreMs)}!
              </button>
            </div>
          `:""}

          <div class="mode-switch" style="width:100%; margin:8px 0 12px;">
            <button id="duel-tab-pp" class="mode-pill ${f==="passplay"?"active":""}" style="flex:1;">🤝 Pass &amp; Play</button>
            <button id="duel-tab-link" class="mode-pill ${f==="link"?"active":""}" style="flex:1;">📲 Challenge Link</button>
          </div>

          ${f==="passplay"?`
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px;">
              <div>
                <div style="font-size:0.74rem; font-weight:900; color:var(--muted); margin-bottom:3px;">PLAYER 1</div>
                <input id="duel-p1-name" maxlength="16" value="${j(t.p1Name||y.playerName||"Player 1")}" style="width:100%; padding:9px 10px; border-radius:12px; border:2.5px solid #1e293b; font-weight:800;" />
              </div>
              <div>
                <div style="font-size:0.74rem; font-weight:900; color:var(--muted); margin-bottom:3px;">PLAYER 2</div>
                <input id="duel-p2-name" maxlength="16" value="${j(t.p2Name||"Player 2")}" style="width:100%; padding:9px 10px; border-radius:12px; border:2.5px solid #1e293b; font-weight:800;" />
              </div>
            </div>
            <div style="font-size:0.74rem; font-weight:900; color:var(--muted); margin-bottom:4px;">DIFFICULTY (3 IDENTICAL PUZZLES)</div>
            <div style="display:flex; gap:6px; margin-bottom:12px;">
              ${[["easy","Easy"],["mixed","Mixed"],["hard","Hard"]].map(([E,S])=>`<button class="btn btn-sm duel-diff-btn ${g===E?"btn-gold":""}" data-d="${E}" style="flex:1;">${S}</button>`).join("")}
            </div>
            <button id="duel-start-pp" class="btn btn-primary" style="width:100%;">⚔️ Start 1v1 Pass &amp; Play</button>
          `:`
            <button id="duel-create-link" class="btn btn-primary" style="width:100%; margin-bottom:12px;">
              🚀 Play 3 Puzzles &amp; Create Share Link
            </button>
            <div style="font-size:0.76rem; font-weight:900; color:var(--muted); margin-bottom:4px;">OR PASTE A FRIEND'S DUEL CODE / LINK</div>
            <input id="duel-code-in" placeholder="Paste CGD1-... code or link" value="${j(t.codeInput||"")}" style="width:100%; padding:9px 10px; border-radius:12px; border:2.5px solid #1e293b; font-weight:800; margin-bottom:6px;" />
            ${t.codeError?`<div style="font-size:0.76rem; font-weight:900; color:#dc2626; margin-bottom:6px;">${j(t.codeError)}</div>`:""}
            <button id="duel-verify-code" class="btn btn-blue" style="width:100%;">⚔️ Load Friend Challenge</button>
          `}

          <div class="modal-actions" style="margin-top:12px;">
            <button id="close-modal" class="btn">Close</button>
          </div>
        </div>
      </div>
    `;const k=document.getElementById("duel-accept-incoming");k&&v&&(k.onclick=()=>{$.playPop(),et({mode:"link-versus",seed:v.seed,diff:v.diff,p1Name:y.playerName||"You",p2Name:v.hostName,targetChallenge:v})}),document.getElementById("duel-tab-pp").onclick=()=>{$.playTap(),t.tab="passplay",M()},document.getElementById("duel-tab-link").onclick=()=>{$.playTap(),t.tab="link",M()};const w=document.getElementById("duel-start-pp");w&&(e.querySelectorAll(".duel-diff-btn").forEach(E=>{E.onclick=()=>{var S,C;t.p1Name=((S=document.getElementById("duel-p1-name"))==null?void 0:S.value)||t.p1Name,t.p2Name=((C=document.getElementById("duel-p2-name"))==null?void 0:C.value)||t.p2Name,t.diff=E.dataset.d,$.playTap(),M()}}),w.onclick=()=>{var C,B;const E=((C=document.getElementById("duel-p1-name"))==null?void 0:C.value)||"Player 1",S=((B=document.getElementById("duel-p2-name"))==null?void 0:B.value)||"Player 2";$.playPop(),et({mode:"passplay",diff:g,p1Name:E,p2Name:S})});const L=document.getElementById("duel-create-link");L&&(L.onclick=()=>{$.playPop(),et({mode:"solo-create",diff:g,p1Name:y.playerName||"Player",p2Name:"Friend"})});const T=document.getElementById("duel-verify-code");T&&(T.onclick=()=>{var C;const E=((C=document.getElementById("duel-code-in"))==null?void 0:C.value)||"",S=Cn(E);if(!S.ok){$.playBuzz(),t.codeInput=E,t.codeError=S.error,M();return}$.playPop(),t.incoming=S.challenge,t.codeInput=E,t.codeError="",M()}),document.getElementById("close-modal").onclick=()=>{$.playTap(),x.modal=null,M()}}else if(t.type==="duelHandoff"){const f=x.duelMatch;e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">⚔️ TURN 1 COMPLETE!</div>
          <h2 style="margin:10px 0 6px;">Pass Phone to ${j(f.p2.name)}!</h2>
          <p style="font-size:0.95rem; font-weight:800; color:#1e293b; margin:6px 0;">
            ${j(f.p1.name)} finished 3 puzzles in <b>${ie(f.p1.scoreMs)}</b>
            <br/><span style="font-size:0.8rem; color:var(--muted);">(${ie(f.p1.rawMs)} + ${f.p1.mistakes} mistakes)</span>
          </p>
          <p style="font-size:0.84rem; color:#0284c7; font-weight:800;">
            Don’t peek! Hand the device to ${j(f.p2.name)} to play the exact same 3 puzzles.
          </p>
          <div class="modal-actions">
            <button id="duel-start-p2" class="btn btn-primary">▶ Start ${j(f.p2.name)}'s Turn</button>
            <button id="duel-quit-ho" class="btn">Cancel Duel</button>
          </div>
        </div>
      </div>
    `,document.getElementById("duel-start-p2").onclick=()=>{$.playPop(),f.turn=2,rt(0)},document.getElementById("duel-quit-ho").onclick=()=>{$.playTap(),x.duelMatch=null,x.modal=null,x.screen="home",R()}}else if(t.type==="duelResult"){const f=x.duelMatch,g=f.mode==="link-versus"&&f.targetChallenge,v=f.mode==="solo-create",k=g?f.targetChallenge.hostName:f.p2.name,w=g?f.targetChallenge.rawMs:f.p2.rawMs,L=g?f.targetChallenge.mistakes:f.p2.mistakes,T=g?f.targetChallenge.scoreMs:f.p2.scoreMs,E=v?!0:f.p1.scoreMs<=T,S=v?`Challenge Ready! (${ie(f.p1.scoreMs)})`:E?`🏆 ${f.p1.name} Wins!`:`🏆 ${k} Wins!`;e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:450px;">
          <div class="badge">${v?"📲 SHARE YOUR CHALLENGE":"⚔️ 1v1 DUEL RESULT"}</div>
          <h2 style="margin:10px 0 4px;">${j(S)}</h2>
          <div class="duel-score-grid" style="${v?"grid-template-columns:1fr;":""}">
            <div class="duel-score-card ${E?"winner":""}">
              <div style="font-weight:900; font-size:0.88rem;">${j(f.p1.name)}</div>
              <div style="font-size:1.45rem; font-weight:900; color:#15803d; margin:4px 0;">${ie(f.p1.scoreMs)}</div>
              <div style="font-size:0.74rem; color:var(--muted); font-weight:800;">${ie(f.p1.rawMs)} • ${f.p1.mistakes} ❌</div>
            </div>
            ${v?"":`
              <div class="duel-score-card ${E?"":"winner"}">
                <div style="font-weight:900; font-size:0.88rem;">${j(k)}</div>
                <div style="font-size:1.45rem; font-weight:900; color:#0284c7; margin:4px 0;">${ie(T)}</div>
                <div style="font-size:0.74rem; color:var(--muted); font-weight:800;">${ie(w)} • ${L} ❌</div>
              </div>
            `}
          </div>

          <div class="badge" style="background:#fef08a; margin-bottom:10px;">Reward: +${t.rewardCoins} 🪙 Added!</div>

          <div class="modal-actions">
            <button id="duel-share-btn" class="btn btn-blue">
              ${t.copied?"✓ Challenge Copied! Paste on WhatsApp":"📤 Copy WhatsApp Challenge Link"}
            </button>
            <button id="duel-rematch-btn" class="btn btn-primary">🔁 Rematch (New Puzzles)</button>
            <button id="duel-home-btn" class="btn">🏠 Back to Home</button>
          </div>
        </div>
      </div>
    `,document.getElementById("duel-share-btn").onclick=()=>{var B;const C=`⚔️ ${f.p1.name} challenged you to a 1v1 ClueGleam Brain Duel!
Can you beat ${ie(f.p1.scoreMs)} across 3 puzzles?
👉 ${t.challengeInfo.url}
(Code: ${t.challengeInfo.code})`;(B=navigator.clipboard)==null||B.writeText(C).catch(()=>{}),navigator.share&&navigator.share({title:"ClueGleam 1v1 Challenge",text:C,url:t.challengeInfo.url}).catch(()=>{}),$.playPop(),t.copied=!0,M()},document.getElementById("duel-rematch-btn").onclick=()=>{$.playPop(),et({mode:v?"solo-create":"passplay",diff:f.diff,p1Name:f.p1.name,p2Name:k})},document.getElementById("duel-home-btn").onclick=()=>{$.playTap(),x.duelMatch=null,x.modal=null,x.screen="home",R()}}else if(t.type==="menuLines"){const f=Z(),g=Ke(y,f),v=y.lastSpinDate!==f,k=Tt(y,f),w=!!((p=y.googleAccount)!=null&&p.linked),L=[{id:"missions",ico:"🎯",label:"Daily Missions",badge:k>0?`${k}`:""},{id:"dailyRewards",ico:"🎁",label:"Daily Gift",dot:g},{id:"luckyWheel",ico:"🎡",label:"Lucky Spin",dot:v},{id:"hintVault",ico:"🔑",label:`Hint Vault (${y.hintsBalance})`},{id:"shop",ico:"🛒",label:"Store & Themes"},{id:"trophies",ico:"🏆",label:"Trophies & Ranks"},{id:"chapter",ico:"🗺️",label:"Saga Map"},{id:"demo",ico:"🧪",label:"Demo Lab"},{id:"howtoplay",ico:"📖",label:"Video Guide"},{id:"googleSync",ico:"☁️",label:w?"Google Synced":"Google Backup"},{id:"updates",ico:"🚀",label:`Updates v${de}`},{id:"shareApk",ico:"📲",label:"Get APK / Share"}];e.innerHTML=`
      <div class="modal-backdrop menu-sheet-backdrop">
        <div class="modal-card menu-drawer-card">
          <div class="menu-drawer-head">
            <div style="display:flex; align-items:center; gap:10px; min-width:0;">
              ${me(y.playerAvatar,42)}
              <div style="text-align:left; min-width:0;">
                <div style="font-weight:900; font-size:0.98rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                  ${j(y.playerName||"Player")}
                </div>
                <div style="font-size:0.75rem; font-weight:800; color:var(--muted);">
                  🧠 IQ ${y.iq} • 🪙 ${y.coins} • 🔥 ${y.winStreak||0}x
                </div>
              </div>
            </div>
            <button id="menu-lines-x" class="play-icon-btn" title="Close">✕</button>
          </div>

          <div class="menu-grid">
            ${L.map(C=>`
              <button class="menu-grid-tile" data-mact="${C.id}">
                <span class="menu-grid-ico">${C.ico}</span>
                <span class="menu-grid-lbl">${C.label}</span>
                ${C.badge?`<span class="menu-grid-badge">${C.badge}</span>`:""}
                ${C.dot?'<span class="notify-dot"></span>':""}
              </button>
            `).join("")}
          </div>

          <div class="modal-actions" style="margin-top:12px;">
            ${x.screen==="play"?`<button id="ml-restart" class="btn btn-gold btn-sm">🔄 Restart Level</button>
                   <button id="ml-home" class="btn btn-blue btn-sm">🏠 Home</button>`:""}
            <button id="ml-settings" class="btn btn-sm">⚙️ Settings</button>
            <button id="close-modal" class="btn btn-primary btn-sm">Close</button>
          </div>
        </div>
      </div>
    `,e.querySelectorAll("[data-mact]").forEach(C=>{C.onclick=()=>{$.playTap();const B=C.dataset.mact;B==="chapter"||B==="demo"||B==="howtoplay"?(x.modal=null,x.screen=B,R()):B==="googleSync"?(x.modal={type:"googleSync",statusMsg:"",errorMsg:"",busy:!1},M()):(x.modal={type:B},M())}});const T=document.getElementById("ml-restart");T&&(T.onclick=()=>{$.playTap(),x.modal=null,Ue()});const E=document.getElementById("ml-home");E&&(E.onclick=()=>{$.playTap(),x.duelMatch=null,x.modal=null,x.screen="home",R()}),document.getElementById("ml-settings").onclick=()=>{$.playTap(),x.confirmResetInline=!1,x.modal=null,x.screen="settings",R()};const S=()=>{$.playTap(),x.modal=null,M()};document.getElementById("menu-lines-x").onclick=S,document.getElementById("close-modal").onclick=S}else if(t.type==="menuDots"){const f=Math.max(0,J.findIndex(C=>C.id===y.uiMode)),g=J[f]||J[0],v=J[(f+1)%J.length],k=Z(),w=!!y.dailyCompleted[k],L=Tt(y,k);e.innerHTML=`
      <div class="modal-backdrop menu-sheet-backdrop">
        <div class="modal-card menu-dots-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span class="badge">⋮ Game Modes &amp; Quick Options</span>
            <button id="menu-dots-x" class="play-icon-btn" title="Close">✕</button>
          </div>
          <div class="dots-list">
            <div class="dots-modes-strip">
              <button id="md-daily" class="dots-mode-btn dots-mode-blue">
                <span style="font-size:1.25rem;">📅</span>
                <span style="font-weight:900; font-size:0.78rem;">Daily IQ</span>
                <span style="font-size:0.64rem; opacity:0.85;">${w?"Solved ✓":"+25 IQ"}</span>
              </button>
              <button id="md-duel" class="dots-mode-btn dots-mode-duel">
                <span style="font-size:1.25rem;">⚔️</span>
                <span style="font-weight:900; font-size:0.78rem;">1v1 Duel</span>
                <span style="font-size:0.64rem; opacity:0.85;">VS Friend</span>
              </button>
              <button id="md-infinity" class="dots-mode-btn dots-mode-gold">
                <span style="font-size:1.25rem;">♾️</span>
                <span style="font-weight:900; font-size:0.78rem;">Infinity #${y.infinityStage||1}</span>
                <span style="font-size:0.64rem; opacity:0.85;">Endless</span>
              </button>
            </div>
            <button id="md-sound" class="dots-row-btn">
              <span>${y.muted?"🔇":"🔊"} Sound Effects</span>
              <span class="dots-pill">${y.muted?"OFF":"ON"}</span>
            </button>
            <button id="md-music" class="dots-row-btn">
              <span>${y.musicEnabled?"🎵":"🔕"} Background Music</span>
              <span class="dots-pill">${y.musicEnabled?"ON":"OFF"}</span>
            </button>
            <button id="md-haptics" class="dots-row-btn">
              <span>${y.hapticsEnabled?"📳":"📴"} Vibration / Haptics</span>
              <span class="dots-pill">${y.hapticsEnabled?"ON":"OFF"}</span>
            </button>
            <button id="md-mode" class="dots-row-btn">
              <span>${g.icon} Display Theme (${g.label})</span>
              <span class="dots-pill">→ ${v.label}</span>
            </button>
            <button id="md-profile" class="dots-row-btn">
              <span>👤 Edit Player &amp; Avatar</span>
              <span>›</span>
            </button>
            <button id="md-missions" class="dots-row-btn">
              <span>🎯 Daily Quests &amp; Fever Streak</span>
              <span class="dots-pill">${L>0?`${L} Ready!`:`🔥 ${y.winStreak||0}x`}</span>
            </button>
            <button id="md-google" class="dots-row-btn">
              <span>☁️ Continue with Google / Backup</span>
              <span class="dots-pill">${(d=y.googleAccount)!=null&&d.linked?"Linked":"Optional"}</span>
            </button>
            ${x.screen==="play"?`<button id="md-quickhelp" class="dots-row-btn"><span>❓ How to Solve (Video Tips)</span><span>›</span></button>
                   <button id="md-restart" class="dots-row-btn"><span>🔄 Restart Current Puzzle</span><span>›</span></button>`:""}
            <button id="md-about" class="dots-row-btn">
              <span>ℹ️ About Santosh Kumar Gupta • v${de}</span>
              <span>›</span>
            </button>
          </div>
          <div class="modal-actions" style="margin-top:12px;">
            <button id="close-modal" class="btn btn-primary" style="width:100%;">Done</button>
          </div>
        </div>
      </div>
    `,document.getElementById("md-daily").onclick=()=>{var C;$.playTap(),x.modal=null,x.activeLevel=St(k,((C=x.manifest)==null?void 0:C.bonusDailyBank)||[]),x.screen="play",R()},document.getElementById("md-duel").onclick=()=>{$.playTap(),x.modal={type:"duelHub",tab:"passplay",diff:"mixed",p1Name:y.playerName||"Player 1",p2Name:"Player 2",codeInput:"",codeError:"",incoming:null},M()},document.getElementById("md-infinity").onclick=()=>{$.playTap(),x.modal=null,It()},document.getElementById("md-sound").onclick=()=>{y.muted=!y.muted,$.setMuted(y.muted),$.playTap(),D(y),M()},document.getElementById("md-music").onclick=()=>{y.musicEnabled=!y.musicEnabled,$.setMusicEnabled(y.musicEnabled),$.playTap(),D(y),M()},document.getElementById("md-haptics").onclick=()=>{y.hapticsEnabled=!y.hapticsEnabled,$.setHapticsEnabled(y.hapticsEnabled),$.playTap(),D(y),M()},document.getElementById("md-mode").onclick=()=>{$.playTap(),lt(v.id),M()},document.getElementById("md-profile").onclick=()=>{$.playTap(),x.modal={type:"profile",draftName:y.playerName||"Player",draftAvatar:y.playerAvatar||"preset:sleuth",uploadError:""},M()},document.getElementById("md-missions").onclick=()=>{$.playTap(),x.modal={type:"missions"},M()},document.getElementById("md-google").onclick=()=>{$.playTap(),x.modal={type:"googleSync",statusMsg:"",errorMsg:"",busy:!1},M()};const T=document.getElementById("md-quickhelp");T&&(T.onclick=()=>{$.playTap(),x.modal={type:"quickHelp"},M()});const E=document.getElementById("md-restart");E&&(E.onclick=()=>{$.playTap(),x.modal=null,Ue()}),document.getElementById("md-about").onclick=()=>{$.playTap(),x.modal={type:"about"},M()};const S=()=>{$.playTap(),x.modal=null,x.screen==="play"?M():R()};document.getElementById("menu-dots-x").onclick=S,document.getElementById("close-modal").onclick=S}else if(t.type==="missions"){const f=Z();e.innerHTML=Js(y,f),e.querySelectorAll(".claim-mission-btn").forEach(g=>{g.onclick=()=>{const v=g.dataset.mid;gs(y,f,v)&&(D(y),$.playVictory(),re(),Q(),M())}}),document.getElementById("close-modal").onclick=()=>{$.playTap(),x.modal=null,Q()}}else if(t.type==="googleSync"){const f=Es(((m=(h=x.manifest)==null?void 0:h.liveConfig)==null?void 0:m.googleClientId)||""),g=!!f,v=!!((b=y.googleAccount)!=null&&b.linked),k=Mn(),w=vt(y);e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:460px; text-align:left; max-height:90dvh; overflow-y:auto;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span class="badge">☁️ Google Account &amp; Cloud Sync</span>
            <button id="gs-close-x" class="play-icon-btn" title="Close">✕</button>
          </div>

          <h2 style="margin:10px 0 4px;">Keep Progress Across Devices</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.83rem; margin:0 0 12px; line-height:1.45;">
            <b>Optional Cloud Sync:</b> Always play offline as Guest! Sign in with Google (or export a backup file) to protect all <b>${k} solved levels, IQ ${y.iq} &amp; ${y.coins} coins</b>.
          </p>

          ${v?`<div style="background:#dcfce7; border:1.5px solid #16a34a; border-radius:14px; padding:10px 12px; margin-bottom:10px; color:#14532d;">
                  <div style="font-weight:900; font-size:0.9rem;">✅ Google Account Synced</div>
                  <div style="font-size:0.78rem; font-weight:800; margin-top:2px;">
                    ${j(y.googleAccount.email||y.googleAccount.displayName||"Connected")}
                    ${y.googleAccount.driveSynced?" • Google Drive AppData Sync":" • Backup Vault"}
                  </div>
                </div>`:""}

          <button id="gs-connect-btn" class="btn-google" style="width:100%; justify-content:center; padding:11px 14px;" ${t.busy?"disabled":""}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.25-.96 2.31-2.04 3.02l3.3 2.56c1.92-1.77 3.04-4.38 3.04-7.48 0-.72-.06-1.41-.2-2.08H12z"/>
              <path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.62-2.42l-3.3-2.56c-.9.61-2.06.98-3.32.98-2.55 0-4.72-1.72-5.49-4.04H3.1v2.64A10 10 0 0 0 12 22z"/>
              <path fill="#FBBC05" d="M6.51 13.96A5.97 5.97 0 0 1 6.2 12c0-.68.12-1.35.31-1.96V7.4H3.1A10 10 0 0 0 2 12c0 1.61.39 3.13 1.1 4.6l3.41-2.64z"/>
              <path fill="#4285F4" d="M12 6c1.47 0 2.79.51 3.83 1.5l2.87-2.87C16.95 2.99 14.7 2 12 2a10 10 0 0 0-8.9 5.4l3.41 2.64C7.28 7.72 9.45 6 12 6z"/>
            </svg>
            <span>${t.busy?"Opening Google Account Picker...":v?"Switch / Sync Google Account":"Continue with Google"}</span>
          </button>

          ${g?"":`<div style="margin-top:9px; background:#fef3c7; border:1.5px solid #f59e0b; border-radius:14px; padding:9px 11px; color:#78350f; font-size:0.76rem; font-weight:800; line-height:1.4;">
                  🔐 <b>Why didn't an email popup open?</b> Google only allows native "Choose Gmail Account" popups after an OAuth Client ID is added by the developer in Google Cloud Console.
                  <button id="gs-toggle-setup" class="btn btn-gold btn-sm" style="margin-top:7px; width:100%;">
                    ${t.showSetup?"Hide Developer Setup ▲":"⚙️ Enable Real Google Email Picker (3 Steps) ▼"}
                  </button>
                  ${t.showSetup?`<div style="margin-top:8px; padding-top:8px; border-top:1px dashed rgba(120,53,15,0.3);">
                          1. Open <b>console.cloud.google.com</b> → Create OAuth 2.0 Web Client ID.<br/>
                          2. Add Origin: <code>https://santosh823358.github.io</code><br/>
                          3. Paste Client ID below (or in <code>content-manifest.json</code>):
                          <div style="display:flex; gap:6px; margin-top:6px;">
                            <input id="gs-clientid-in" type="text" placeholder="12345-abc.apps.googleusercontent.com" style="flex:1; padding:6px 8px; border-radius:10px; border:1.5px solid #b45309; font-size:0.74rem;" />
                            <button id="gs-clientid-save" class="btn btn-primary btn-sm">Activate</button>
                          </div>
                        </div>`:""}
                </div>`}

          ${t.statusMsg?`<div style="margin-top:8px; font-size:0.8rem; font-weight:900; color:#15803d; background:#dcfce7; padding:7px 10px; border-radius:10px;">${j(t.statusMsg)}</div>`:""}
          ${t.errorMsg?`<div style="margin-top:8px; font-size:0.8rem; font-weight:900; color:#dc2626;">${j(t.errorMsg)}</div>`:""}

          <div style="margin-top:11px; background:var(--surface-alt); border:1.5px solid var(--chrome-border); border-radius:16px; padding:10px 12px;">
            <div style="font-size:0.76rem; font-weight:900; margin-bottom:7px;">💾 Instant Reinstall Backup (Works Without OAuth)</div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:7px;">
              <button id="gs-export-file" class="btn btn-blue btn-sm">📥 Save Backup File</button>
              <label for="gs-file-input" class="btn btn-sm" style="cursor:pointer; margin:0;">📂 Restore Save File</label>
              <button id="gs-copy-code" class="btn btn-sm">📋 Copy Code</button>
              <button id="gs-open-backup" class="btn btn-sm">🔑 Paste Code</button>
            </div>
            <input id="gs-file-input" type="file" accept=".cluegleam,.json,.txt" style="display:none;" />
          </div>

          <div class="modal-actions" style="margin-top:12px;">
            ${v?'<button id="gs-unlink-btn" class="btn btn-sm" style="background:#fee2e2; color:#991b1b;">Unlink Google Account</button>':""}
            <button id="close-modal" class="btn btn-primary">Play as Guest / Continue</button>
          </div>
        </div>
      </div>
    `;const L=document.getElementById("gs-toggle-setup");L&&(L.onclick=()=>{$.playTap(),t.showSetup=!t.showSetup,M()});const T=document.getElementById("gs-clientid-save");T&&(T.onclick=()=>{var B;const C=(((B=document.getElementById("gs-clientid-in"))==null?void 0:B.value)||"").trim();if(!C.includes(".apps.googleusercontent.com")){$.playBuzz(),t.errorMsg="Invalid Client ID — must end with .apps.googleusercontent.com",M();return}Cs(C),$.playPop(),t.showSetup=!1,t.errorMsg="",t.statusMsg='✓ Google Client ID activated! Now tap "Continue with Google" above.',M()}),document.getElementById("gs-connect-btn").onclick=async()=>{if($.playTap(),!g){t.showSetup=!0,t.errorMsg='Google Account Chooser needs a free Google Cloud Client ID (tap Activate in box below) — or use "Save Backup File" right now!',t.statusMsg="",M();return}t.busy=!0,t.errorMsg="",t.statusMsg="",M();const C=await Bs({clientId:f,currentProgress:y});if(t.busy=!1,!C.ok){$.playBuzz(),t.errorMsg=C.error||"Could not sign in with Google.",M();return}C.mergedState?y=C.mergedState:y.googleAccount={linked:!0,email:C.email||"",displayName:C.displayName||y.playerName,lastSyncedAt:Date.now(),driveSynced:!0},D(y),$.playVictory(),re(),t.statusMsg=C.restoredFromCloud?`Restored & synced progress with ${C.email||"Google Account"}!`:`Cloud backup synced to Google Drive (${C.email||"Connected"})!`,M()},document.getElementById("gs-export-file").onclick=async()=>{var F;$.playPop();const C=vt(y);(F=navigator.clipboard)==null||F.writeText(C).catch(()=>{});const B=`ClueGleam-Backup-${y.playerName||"Player"}.cluegleam`;let I=!1;try{const P=new File([C],B,{type:"text/plain"});navigator.canShare&&navigator.canShare({files:[P]})&&(await navigator.share({title:"ClueGleam Save Backup",text:`ClueGleam Save (${k} levels, IQ ${y.iq})`,files:[P]}),I=!0)}catch{}if(!I)try{const P=new Blob([C],{type:"text/plain"}),O=URL.createObjectURL(P),G=document.createElement("a");G.href=O,G.download=B,document.body.appendChild(G),G.click(),G.remove(),setTimeout(()=>URL.revokeObjectURL(O),1e3)}catch{}t.errorMsg="",t.statusMsg=I?"✓ Shared! Save the file to Google Drive or Gmail.":"✓ Downloaded ClueGleam-Backup.cluegleam & copied Recovery Code!",M()},document.getElementById("gs-file-input").onchange=async C=>{var I;const B=(I=C.target.files)==null?void 0:I[0];if(B)try{const F=await B.text(),P=Ri(F.trim());if(!P.ok){$.playBuzz(),t.errorMsg=P.error||"Invalid ClueGleam backup file.",M();return}y=P.state,D(y),$.setMuted(y.muted),$.setMusicEnabled(y.musicEnabled),$.setHapticsEnabled(y.hapticsEnabled),$e(y.uiMode),$.playVictory(),re(),t.errorMsg="",t.statusMsg=`✓ Restored ${Object.keys(y.completed||{}).length} solved levels!`,M()}catch{$.playBuzz(),t.errorMsg="Could not read that backup file.",M()}},document.getElementById("gs-copy-code").onclick=()=>{var C;(C=navigator.clipboard)==null||C.writeText(w).catch(()=>{}),$.playPop(),t.statusMsg="✓ Signed Recovery Code copied! Keep it in Notes or WhatsApp.",t.errorMsg="",M()},document.getElementById("gs-open-backup").onclick=()=>{$.playTap(),x.modal={type:"backup",importError:"",importSuccess:""},M()};const E=document.getElementById("gs-unlink-btn");E&&(E.onclick=()=>{$.playTap(),y.googleAccount={linked:!1,email:"",displayName:"",lastSyncedAt:0,driveSynced:!1},D(y),t.statusMsg="Google account unlinked. Local progress stays safe.",M()});const S=()=>{$.playTap(),x.modal=null,Q()};document.getElementById("gs-close-x").onclick=S,document.getElementById("close-modal").onclick=S}}R();if("serviceWorker"in navigator){let e=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{e||(e=!0,window.location.reload())}),window.addEventListener("load",()=>{navigator.serviceWorker.register(`./sw.js?v=${encodeURIComponent(de)}`).then(t=>{t.update().catch(()=>{})}).catch(()=>{})})}export{Ti as A,Wt as W};
