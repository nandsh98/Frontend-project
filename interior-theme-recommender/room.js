// ROOM PREVIEW: draws a simple room as SVG using the theme's palette colors.
// p = array of 6 colors  [wall, trim/rug, main furniture, 2nd furniture, floor, accent]

function drawRoom(room, p) {
  // Same for every room: wall, floor, window, rug and a plant
  const base = `
    <rect width="600" height="380" fill="${p[0]}"/>
    <rect y="285" width="600" height="95" fill="${p[4]}"/>
    <rect y="279" width="600" height="8" fill="${p[1]}"/>
    <rect x="50" y="50" width="110" height="120" fill="#DCEBF3" stroke="${p[1]}" stroke-width="6"/>
    <path d="M105 50V170M50 110H160" stroke="${p[1]}" stroke-width="4"/>
    <ellipse cx="320" cy="335" rx="200" ry="26" fill="${p[1]}"/>
    <path d="M55 250h30l-5 35H60z" fill="${p[5]}"/>
    <ellipse cx="70" cy="225" rx="10" ry="30" fill="#6E8B5B"/>
    <ellipse cx="86" cy="232" rx="8" ry="24" fill="#6E8B5B" transform="rotate(25 86 232)"/>`;

  // Different furniture for each room
  const shapes = {
    "Bedroom": `
      <rect x="270" y="55" width="100" height="55" fill="${p[1]}" stroke="${p[3]}" stroke-width="5"/>
      <rect x="200" y="130" width="240" height="90" rx="8" fill="${p[3]}"/>
      <rect x="190" y="210" width="260" height="80" rx="8" fill="${p[2]}"/>
      <rect x="190" y="245" width="260" height="45" rx="6" fill="${p[5]}"/>
      <rect x="215" y="198" width="80" height="34" rx="14" fill="${p[1]}"/>
      <rect x="345" y="198" width="80" height="34" rx="14" fill="${p[1]}"/>
      <rect x="120" y="225" width="55" height="60" fill="${p[3]}"/>
      <rect x="465" y="225" width="55" height="60" fill="${p[3]}"/>`,
    "Living Room": `
      <rect x="285" y="60" width="90" height="70" fill="${p[1]}" stroke="${p[3]}" stroke-width="5"/>
      <rect x="170" y="190" width="280" height="90" rx="12" fill="${p[2]}"/>
      <rect x="150" y="225" width="320" height="65" rx="12" fill="${p[2]}"/>
      <rect x="195" y="212" width="70" height="40" rx="8" fill="${p[5]}"/>
      <rect x="355" y="212" width="70" height="40" rx="8" fill="${p[3]}"/>
      <rect x="230" y="312" width="180" height="22" rx="4" fill="${p[3]}"/>`,
    "Kitchen": `
      <rect x="190" y="50" width="340" height="85" fill="${p[2]}"/>
      <rect x="190" y="135" width="340" height="57" fill="${p[1]}"/>
      <rect x="190" y="205" width="340" height="85" fill="${p[2]}"/>
      <rect x="182" y="192" width="356" height="14" fill="${p[3]}"/>
      <path d="M303 50v85M416 50v85M303 205v85M416 205v85" stroke="${p[0]}" stroke-width="3"/>`,
    "Bathroom": `
      <rect x="300" y="110" width="40" height="70" fill="${p[5]}"/>
      <ellipse cx="460" cy="120" rx="40" ry="55" fill="#DCEBF3" stroke="${p[3]}" stroke-width="6"/>
      <rect x="120" y="215" width="250" height="75" rx="30" fill="#FFFFFF" stroke="${p[1]}" stroke-width="4"/>
      <rect x="140" y="228" width="210" height="22" rx="11" fill="${p[1]}"/>
      <rect x="400" y="215" width="120" height="75" fill="${p[2]}"/>
      <rect x="390" y="203" width="140" height="13" fill="${p[3]}"/>`,
    "Office/Study": `
      <rect x="460" y="70" width="100" height="215" fill="${p[2]}"/>
      <path d="M460 125h100M460 180h100M460 235h100" stroke="${p[0]}" stroke-width="4"/>
      <rect x="472" y="85" width="14" height="40" fill="${p[5]}"/>
      <rect x="492" y="95" width="14" height="30" fill="${p[1]}"/>
      <rect x="520" y="190" width="14" height="45" fill="${p[3]}"/>
      <rect x="215" y="150" width="110" height="65" rx="4" fill="#2E2622"/>
      <rect x="223" y="158" width="94" height="49" fill="${p[1]}"/>
      <rect x="160" y="215" width="270" height="14" rx="3" fill="${p[3]}"/>
      <rect x="170" y="229" width="12" height="56" fill="${p[3]}"/>
      <rect x="340" y="229" width="90" height="56" fill="${p[2]}"/>
      <path d="M385 215l15-40" stroke="#2E2622" stroke-width="4"/>
      <path d="M390 170h30l-6 14h-18z" fill="${p[5]}"/>`,
    "Dining Room": `
      <rect x="440" y="60" width="90" height="60" fill="${p[1]}" stroke="${p[3]}" stroke-width="5"/>
      <path d="M300 0V110" stroke="#2E2622" stroke-width="2"/>
      <path d="M262 135q38-50 76 0z" fill="${p[5]}"/>
      <rect x="120" y="195" width="12" height="90" fill="${p[2]}"/>
      <rect x="120" y="245" width="55" height="12" fill="${p[2]}"/>
      <rect x="468" y="195" width="12" height="90" fill="${p[2]}"/>
      <rect x="425" y="245" width="55" height="12" fill="${p[2]}"/>
      <rect x="170" y="225" width="260" height="14" rx="4" fill="${p[3]}"/>
      <rect x="190" y="239" width="12" height="46" fill="${p[3]}"/>
      <rect x="398" y="239" width="12" height="46" fill="${p[3]}"/>`
  };

  return `<svg viewBox="0 0 600 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Preview of a ${room}">${base}${shapes[room]}</svg>`;
}
