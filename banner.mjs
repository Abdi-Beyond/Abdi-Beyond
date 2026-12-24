// One script-free animation for both the profile README and the portfolio.
export function banner(art) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1600 572" width="1600" height="572" role="img" aria-labelledby="title">
<title id="title">Abdi and AI pair programming in Go. Abdi requests a timeout, AI suggests context.WithTimeout and they test the change together.</title>
<defs>
  <image id="art" width="1600" height="500" xlink:href="data:image/webp;base64,${art}"/>
  <clipPath id="left"><rect width="782" height="500"/></clipPath>
  <clipPath id="right"><rect x="822" width="778" height="500"/></clipPath>
  <radialGradient id="light"><stop stop-color="#2abaff" stop-opacity=".55"/><stop offset="1" stop-color="#148aff" stop-opacity="0"/></radialGradient>
</defs>
<style>
text {font: 51px monospace; fill:#dce9f6; text-anchor:middle}
tspan, #code {fill:#65d5ff;font-weight:bold}
#code {font-size:54px}
#human {animation:reach 10s ease-in-out infinite}
#robot {animation:reach 10s ease-in-out infinite;--out:210px;--near:180px}
#spark {animation:merge 10s ease-in-out infinite;transform-origin:800px 248px}
#packet {animation:send 10s ease-in-out infinite;transform-origin:800px 248px;opacity:0}
#prompt,#suggestion,#test {opacity:0;animation:caption 10s linear infinite}
#suggestion {animation-delay:3.3s}
#test {animation-delay:6.6s}
#still {opacity:0}
@keyframes reach {
  0%,100% {transform:translate(0,0)}
  15%,54% {transform:translate(var(--out,-210px),-9px)}
  32%,68% {transform:translate(var(--near,-180px),5px)}
  80%,92% {transform:translate(0,0)}
}
@keyframes merge {
  0%,100%,94% {opacity:1;transform:scale(1)}
  6%,73% {opacity:0;transform:scale(.35)}
  82% {opacity:1;transform:scale(1.6)}
}
@keyframes send {
  0%,9% {opacity:0;transform:translateX(-170px) scale(.2)}
  14% {opacity:1;transform:translateX(-135px) scale(.85)}
  23% {transform:translateX(0) scale(1.1)}
  32%,39% {opacity:1;transform:translateX(138px) scale(.8)}
  49% {transform:translateX(0) scale(1.1)}
  61% {opacity:1;transform:translateX(-138px) scale(.8)}
  70% {opacity:1;transform:translateX(0) scale(.85)}
  77%,100% {opacity:0;transform:translateX(0) scale(.2)}
}
@keyframes caption {0%,33%,100% {opacity:0} 3%,30% {opacity:1}}
#still:target {opacity:1}
#still:target ~ g * {animation:none}
@media (prefers-reduced-motion:reduce) {
  g * {animation:none!important}
  #still {opacity:1}
}
</style>
<rect width="1600" height="572" fill="black"/>
<text id="still" x="800" y="546"><tspan>Abdi + AI</tspan>  ·  Pairing in Go</text>
<g>
  <g id="human"><use clip-path="url(#left)" xlink:href="#art"/></g>
  <g id="robot"><use clip-path="url(#right)" xlink:href="#art"/></g>
  <g id="spark">
    <circle cx="800" cy="248" r="92" fill="url(#light)"/>
    <path fill="#a4eeff" d="M800 213Q802 246 834 248Q802 250 800 283Q798 250 766 248Q798 246 800 213"/>
  </g>
  <g id="packet">
    <circle cx="800" cy="248" r="104" fill="url(#light)"/>
    <text id="code" x="800" y="264">&lt;/&gt;</text>
  </g>
  <text id="prompt" x="800" y="546"><tspan>Abdi → AI</tspan>  ·  Add a timeout</text>
  <text id="suggestion" x="800" y="546"><tspan>AI → Abdi</tspan>  ·  context.WithTimeout(…)</text>
  <text id="test" x="800" y="546"><tspan>Abdi + AI</tspan>  ·  go test ./...</text>
</g>
</svg>\n`;
}
