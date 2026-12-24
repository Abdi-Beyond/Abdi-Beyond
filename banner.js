// Shared SVG timeline. GitHub gets a self-contained image, the page also gets controls.
globalThis.mission = {
  seconds: 16,
  steps: [
    ['Review', 'Abdi + AI review the Go changes'],
    ['Test', 'go test -race ./...'],
    ['Deploy', 'Roll out the new Go service'],
    ['Scale', 'Kubernetes scales from 1 to 3 pods']
  ],
  render(background, standalone = false) {
    const animate = (name, times, values, type) =>
      `<${type ? 'animateTransform type="'+type+'"' : 'animate'} attributeName="${name}" dur="${this.seconds}s" repeatCount="indefinite" keyTimes="${times}" values="${values}"/>`;
    const move = (times, values) => animate('transform',times,values,'translate');
    const fade = (times, values) => animate('opacity',times,values);
    const satellite = (x,y,delay) => `<g opacity="0">
      ${fade(`0;${delay};${delay+.035};0.96;1`,'0;0;1;1;0')}
      ${move(`0;${delay};${delay+.055};0.96;1`,`800 50;800 50;${x} ${y};${x+32} ${y-10};${x+36} ${y-12}`)}
      <use href="#relay"/>
    </g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 ${standalone ? 610 : 534}" role="img" aria-label="A Go release launches from a lunar base, then three satellites come online.">
    <defs>
      <radialGradient id="jetLight"><stop stop-color="#fffcdd"/><stop offset=".4" stop-color="#ffad33" stop-opacity=".7"/><stop offset="1" stop-color="#ff641c" stop-opacity="0"/></radialGradient>
      <g id="vehicle" stroke="#071330" stroke-width="5" stroke-linejoin="round">
        <path fill="#364675" d="M-23-44H23L31-13H-31Z"/>
        <path fill="#19bafa" d="M-33-128L-73-67V0H-58L-22-50H22L58 0H73V-67L33-128Z"/>
        <path fill="#1470bc" stroke="none" d="M-37-113L-69-62V-7L-37-55ZM37-113L69-62V-7L37-55Z"/>
        <path fill="#b0c6e3" d="M0-298Q-68-228-39-44H39Q68-228 0-298Z"/>
        <path fill="#f4fcff" stroke="none" d="M0-294Q-57-229-36-52H12Q35-230 0-294Z"/>
        <path fill="#1fc7ff" d="M0-298Q-22-276-34-232H34Q22-276 0-298Z"/>
        <circle cy="-182" r="28" fill="#7689ac"/>
        <circle cy="-182" r="20" fill="#124675"/>
        <path d="M-16-182L0-198M-8-170L10-190" stroke="#74eeff" stroke-width="6"/>
        <path d="M-42-70H42" stroke="#1261ab" stroke-width="12"/>
        <text y="-99" fill="#0a4169" stroke="none" font-family="monospace" font-weight="bold" font-style="italic" font-size="37" text-anchor="middle">GO</text>
      </g>
      <g id="relay" stroke="#b6ebff" stroke-width="3">
        <path d="M-80 0H80M0-30V-16"/>
        <path fill="#1558a8" d="M-75-16H-27V16H-75ZM27-16H75V16H27Z"/>
        <path stroke="#61aeff" d="M-59-15V15M-43-15V15M43-15V15M59-15V15M-74 0H-28M28 0H74"/>
        <rect x="-17" y="-22" width="34" height="44" fill="#ffc354"/>
        <circle cy="-30" r="5" fill="#6effcf"/>
      </g>
    </defs>
    <image href="${background}" width="1600" height="534" preserveAspectRatio="none"/>
    <g class="flight">
      ${[[546,131],[1130,140],[906,51],[1478,52],[379,309],[120,61],[680,253],[1232,242]].map(([x,y],i)=>`<path transform="translate(${x} ${y})" fill="#cffaff" d="M0-9L2-2 9 0 2 2 0 9-2 2-9 0-2-2Z"><animate attributeName="opacity" dur="${2+i*.3}s" values=".15;1;.15" repeatCount="indefinite"/></path>`).join('')}
      <g transform="translate(800 462)">
        ${move('0;.50;.55;.60;.66;.71;.96;.97;1','800 462;800 462;800 450;800 399;800 210;800 -145;800 -145;800 462;800 462')}
        ${fade('0;.71;.72;.97;1','1;1;0;0;1')}
        <g opacity="0">${fade('0;.49;.51;.71;.72;1','0;0;1;1;0;0')}
          <circle cy="12" r="112" fill="url(#jetLight)"/>
          <path fill="#ff902d" d="M-26-10H26L0 105Z"/>
          <path fill="#fffeaf" d="M-18-10H18L0 74Z"><animateTransform attributeName="transform" type="scale" values="1 1;1 1.45;1 1" dur=".19s" repeatCount="indefinite"/></path>
        </g>
        <use href="#vehicle"/>
        <path stroke="#5effea" stroke-width="6" d="M-64 0H64" opacity="0">
          ${fade('0;.245;.26;.48;.50;1','0;0;1;1;0;0')}
          ${move('0;.25;.37;.49;1','0 -290;0 -290;0 -30;0 -290;0 -290')}
        </path>
      </g>
      ${[-1,1].map(side=>[0,1,2,3].map(i=>`<g opacity="0">
        ${move('0;.51;.67;1',`800 458;800 458;${800+side*(85+i*62)} ${462-i*8};800 458`)}
        ${fade('0;.51;.56;.67;1','0;0;.8;0;0')}
        <circle r="${18+i*5}" fill="#ffe1bd"/>
      </g>`).join('')).join('')}
      <g opacity="0" stroke="#6cfff1" stroke-width="3" stroke-dasharray="9 10" fill="none">
        ${fade('0;.85;.89;.95;1','0;0;1;1;0')}
        <path d="M610 207L825 86 1060 209 800 457Z M825 86L800 457">
          <animate attributeName="stroke-dashoffset" from="38" to="0" dur="1s" repeatCount="indefinite"/>
        </path>
      </g>
      ${satellite(800,91,.70)}${satellite(565,214,.76)}${satellite(1040,214,.815)}
    </g>
    ${standalone ? `<rect y="534" width="1600" height="76" fill="#0d1017"/>
      <g class="flight">${this.steps.map(([label,caption],i)=>`<text x="800" y="586" fill="#edf5ff" font-size="38" font-family="monospace" text-anchor="middle" opacity="0">
        <tspan fill="#63cdff">${label}</tspan> · ${caption}
        ${fade(i===0?'0;.235;.25;1':`0;${i/4};${i/4+.01};${i/4+.235};${i/4+.25}${i===3?'':';1'}`,i===0?'1;1;0;0':i===3?'0;0;1;1;0':'0;0;1;1;0;0')}
      </text>`).join('')}</g>
      <g class="stationary"><use href="#vehicle" x="800" y="462"/><text x="800" y="586" text-anchor="middle" fill="#63cdff" font-size="38" font-family="monospace">Go · Review → Test → Deploy → Scale</text></g>
      <style>.stationary{display:none}@media(prefers-reduced-motion:reduce){.stationary{display:inline}.flight{display:none}}</style>` : ''}
    </svg>`;
  }
};
