// All artwork is drawn here from plain SVG shapes. No images, fonts or network calls.
// Functions receive { uid, bites, face } so food can lose pieces and dice can change face.

const safeId = (value) => String(value ?? 'x').replace(/[^a-zA-Z0-9_-]/g, '');

function biteMask(s, w, h, circles, content, pizza = false) {
  const count = Math.max(0, Math.min(circles.length, s.bites || 0));
  if (!count) return content;
  const id = `bite-${safeId(s.uid)}`;
  let black = '';
  if (pizza) {
    const cx = 52;
    const cy = 52;
    const r = 64;
    const step = (Math.PI * 2) / 6;
    for (let i = 0; i < count; i++) {
      const a0 = -Math.PI / 2 + i * step + 0.055;
      const a1 = -Math.PI / 2 + (i + 1) * step - 0.055;
      const x0 = (cx + Math.cos(a0) * r).toFixed(2);
      const y0 = (cy + Math.sin(a0) * r).toFixed(2);
      const x1 = (cx + Math.cos(a1) * r).toFixed(2);
      const y1 = (cy + Math.sin(a1) * r).toFixed(2);
      black += `<path d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z" fill="#000"/>`;
    }
  } else {
    for (let i = 0; i < count; i++) {
      const [cx, cy, r] = circles[i];
      black += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#000"/>`;
      black += `<circle cx="${(cx + r * 0.46).toFixed(1)}" cy="${(cy - r * 0.3).toFixed(1)}" r="${(r * 0.56).toFixed(1)}" fill="#000"/>`;
      black += `<circle cx="${(cx - r * 0.3).toFixed(1)}" cy="${(cy + r * 0.34).toFixed(1)}" r="${(r * 0.5).toFixed(1)}" fill="#000"/>`;
    }
  }
  return `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#fff"/>${black}</mask></defs><g mask="url(#${id})">${content}</g>`;
}

function wedge(cx, cy, inner, outer, a0, a1) {
  const p = (r, a) => `${(cx + Math.cos(a) * r).toFixed(2)} ${(cy + Math.sin(a) * r).toFixed(2)}`;
  return `M${cx} ${cy} L${p(outer, a0)} A${outer} ${outer} 0 0 1 ${p(outer, a1)} L${p(inner, a1)} A${inner} ${inner} 0 0 0 ${p(inner, a0)} Z`;
}

const ART = {
  /* ---------------- Weapons ---------------- */

  sniper: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- bipod, folded back under the barrel -->
      <path d="M198 56 L220 72 M198 56 L184 73" fill="none" stroke="#69727b" stroke-width="3.5"/>
      <circle cx="198" cy="56" r="4" fill="#8e98a2"/>
      <!-- stock -->
      <path d="M14 42 L36 34 L64 37 L84 43 H112 V62 H78 L58 74 L28 75 L16 58 Z" fill="#56634a"/>
      <path d="M18 46 L38 39 L62 41 L82 46" fill="none" stroke="#93a580" stroke-width="3" opacity=".8"/>
      <path d="M58 74 L61 62 H78 L74 74 Z" fill="#3e4a36"/>
      <path d="M44 48 H62" fill="none" stroke="#3e4a36" stroke-width="2"/>
      <!-- cheek rest -->
      <path d="M42 34 Q54 27 68 34 L64 40 H44 Z" fill="#6c7b5c"/>
      <!-- receiver -->
      <path d="M105 42 L122 36 H184 V58 H124 L108 63 Z" fill="#343c30"/>
      <path d="M120 40 H178" fill="none" stroke="#5d6a52" stroke-width="3"/>
      <!-- barrel -->
      <rect x="176" y="42" width="68" height="8" rx="4" fill="#a1aab3"/>
      <rect x="178" y="50" width="40" height="4" rx="2" fill="#59626b"/>
      <rect x="238" y="37" width="18" height="17" rx="4" fill="#c9d0d7"/>
      <rect x="243" y="40" width="3.5" height="11" rx="1.75" fill="#2b3035"/>
      <rect x="249" y="40" width="3.5" height="11" rx="1.75" fill="#2b3035"/>
      <!-- scope -->
      <rect x="108" y="13" width="90" height="19" rx="9.5" fill="#1b1e21" stroke="#4e565e" stroke-width="2"/>
      <rect x="126" y="30" width="10" height="15" rx="2" fill="#2c3238"/>
      <rect x="168" y="30" width="10" height="15" rx="2" fill="#2c3238"/>
      <rect x="143" y="5" width="16" height="11" rx="3" fill="#2e343a"/>
      <rect x="147" y="11" width="8" height="5" fill="#2a3036"/>
      <circle cx="111" cy="22.5" r="11" fill="#234c60" stroke="#b9c1c9" stroke-width="3"/>
      <circle cx="111" cy="22.5" r="5.5" fill="#3f88a8"/>
      <circle cx="109" cy="20.5" r="1.8" fill="#bfe3f2"/>
      <circle cx="195" cy="22.5" r="12.5" fill="#234c60" stroke="#b9c1c9" stroke-width="3"/>
      <circle cx="195" cy="22.5" r="6" fill="#3f88a8"/>
      <circle cx="193" cy="20.5" r="2" fill="#bfe3f2"/>
      <!-- bolt and magazine -->
      <rect x="158" y="47" width="24" height="5" rx="2.5" fill="#c9d0d7"/>
      <circle cx="185" cy="49.5" r="5.5" fill="#c9d0d7"/>
      <circle cx="185" cy="49.5" r="2" fill="#5d666f"/>
      <path d="M132 61 H158 L154 83 H128 Z" fill="#272c30"/>
      <path d="M134 64 H154" fill="none" stroke="#4b545d" stroke-width="2"/>
      <!-- trigger guard and grip -->
      <path d="M111 63 Q118 79 134 67" fill="none" stroke="#2a2e31" stroke-width="3"/>
      <path d="M116 65 L119 73" fill="none" stroke="#c9d0d7" stroke-width="2.5"/>
      <path d="M106 60 L119 62 L109 87 Q103 91 98 85 Z" fill="#2c3135"/>
      <path d="M105 66 L110 79" fill="none" stroke="#4c545c" stroke-width="2"/>
    </g>`,

  rifle: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- wooden stock -->
      <path d="M6 38 L34 30 L62 34 V56 L38 62 L25 71 L8 62 Z" fill="#9c5a34"/>
      <path d="M12 42 L35 36 L55 38" fill="none" stroke="#c27b4c" stroke-width="3"/>
      <path d="M22 58 L36 54 L36 62 L25 68 Z" fill="#7c4426"/>
      <!-- receiver -->
      <path d="M58 33 H130 V53 H100 L92 59 H58 Z" fill="#343a40"/>
      <path d="M64 37 H128" fill="none" stroke="#68737e" stroke-width="3"/>
      <rect x="86" y="44" width="16" height="5" rx="2.5" fill="#8c97a2"/>
      <!-- gas tube and handguard -->
      <rect x="120" y="27" width="70" height="7" rx="3.5" fill="#89939d"/>
      <rect x="128" y="35" width="60" height="19" rx="5" fill="#a8623a"/>
      <path d="M139 36 V53 M150 36 V53 M161 36 V53 M172 36 V53" fill="none" stroke="#7d4527" stroke-width="2" opacity=".85"/>
      <!-- barrel and front sight -->
      <rect x="180" y="40" width="40" height="6" rx="3" fill="#a1aab3"/>
      <rect x="212" y="25" width="5" height="18" rx="2" fill="#3a4148"/>
      <rect x="205" y="24" width="19" height="5" rx="2.5" fill="#4c555e"/>
      <rect x="218" y="37" width="13" height="12" rx="3" fill="#c9d0d7"/>
      <!-- curved magazine -->
      <path d="M124 52 H146 L140 68 Q131 80 114 75 L110 63 L124 61 Z" fill="#4a3325"/>
      <path d="M128 56 H141 M124 63 L135 72" fill="none" stroke="#7b5339" stroke-width="2"/>
      <!-- grip and trigger -->
      <path d="M94 54 L106 53 L99 78 Q94 82 87 77 Z" fill="#3a2b22"/>
      <path d="M104 56 Q105 70 120 67" fill="none" stroke="#252a2e" stroke-width="3"/>
      <path d="M108 58 L110 65" fill="none" stroke="#c9d0d7" stroke-width="2.5"/>
    </g>`,

  pistol: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- slide -->
      <path d="M30 23 H104 Q113 23 113 32 V40 H40 Q30 40 30 31 Z" fill="#b4bdc6"/>
      <path d="M36 27 H102" fill="none" stroke="#e3e8ed" stroke-width="3"/>
      <rect x="100" y="28" width="17" height="8" rx="2" fill="#20252a"/>
      <path d="M98 25 V31 M93 25 V31 M88 25 V31" fill="none" stroke="#5e6872" stroke-width="2.5"/>
      <rect x="36" y="20" width="8" height="5" rx="1.5" fill="#3b434b"/>
      <rect x="100" y="20" width="5" height="5" rx="1.5" fill="#3b434b"/>
      <!-- frame -->
      <path d="M42 40 H104 V51 H68 L60 59 H42 Z" fill="#343b43"/>
      <path d="M46 44 H96" fill="none" stroke="#5d6873" stroke-width="2"/>
      <!-- grip -->
      <path d="M46 48 L68 50 L60 86 Q57 91 50 91 H40 Q35 87 37 81 Z" fill="#3d434a"/>
      <path d="M48 55 L62 56 M46 62 L60 63 M44 69 L58 70 M42 76 L56 77" fill="none" stroke="#606a74" stroke-width="2"/>
      <circle cx="53" cy="83" r="2.4" fill="#a5afb8"/>
      <!-- trigger guard -->
      <path d="M64 51 Q62 69 82 69 H90" fill="none" stroke="#282e34" stroke-width="3.5"/>
      <path d="M72 52 Q73 61 79 63" fill="none" stroke="#aab3bc" stroke-width="3"/>
    </g>`,

  knife: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- handle -->
      <path d="M12 29 Q10 23 18 23 L72 28 L78 35 L78 43 L72 48 L18 47 Q10 47 12 41 Z" fill="#343a40"/>
      <path d="M20 30 L68 33" fill="none" stroke="#67717b" stroke-width="3"/>
      <circle cx="24" cy="38" r="3.2" fill="#b9c1c9"/>
      <circle cx="38" cy="38.5" r="3.2" fill="#b9c1c9"/>
      <circle cx="52" cy="39" r="3.2" fill="#b9c1c9"/>
      <circle cx="66" cy="39.5" r="3.2" fill="#b9c1c9"/>
      <!-- guard -->
      <rect x="76" y="22" width="9" height="38" rx="4" fill="#a1abb5"/>
      <!-- blade -->
      <path d="M85 29 L166 20 Q178 20 184 35 Q176 50 164 50 L85 43 Z" fill="#c9d1d9"/>
      <path d="M88 33 L164 25 Q174 25 179 34 L88 35 Z" fill="#eef2f5"/>
      <path d="M88 43 L163 49 Q172 49 180 38 L174 49 L164 53 L88 46 Z" fill="#8e99a4" opacity=".75"/>
      <path d="M98 30 L154 25" fill="none" stroke="#ffffff" stroke-width="2" opacity=".8"/>
    </g>`,

  sword: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- grip -->
      <rect x="18" y="35" width="44" height="14" rx="5" fill="#5b3a29"/>
      <path d="M26 35 L22 49 M36 35 L32 49 M46 35 L42 49" fill="none" stroke="#8a5c42" stroke-width="2.5"/>
      <circle cx="15" cy="42" r="9" fill="#d3a13d"/>
      <circle cx="15" cy="42" r="4" fill="#f0ca6e"/>
      <!-- guard -->
      <path d="M58 20 Q64 18 67 24 L70 34 L70 50 L67 60 Q64 66 58 64 Q62 53 62 42 Q62 31 58 20 Z" fill="#d3a13d"/>
      <circle cx="64" cy="42" r="4" fill="#9a2f2f"/>
      <!-- blade -->
      <path d="M70 35 L198 24 L216 41 L198 56 L70 49 Z" fill="#cbd3db"/>
      <path d="M73 39 L197 28 L208 40 L74 42 Z" fill="#eef2f6"/>
      <path d="M74 46 L198 54 L207 43 L198 59 L70 51 Z" fill="#8e9aa6" opacity=".7"/>
      <path d="M84 39 L188 30" fill="none" stroke="#ffffff" stroke-width="2" opacity=".85"/>
      <!-- tiny glints -->
      <path d="M177 11 V21 M172 16 H182" fill="none" stroke="#f4f6f8" stroke-width="2"/>
    </g>`,

  bazooka: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- rear and front bells -->
      <path d="M10 20 L38 27 V55 L10 64 Q6 64 6 58 V26 Q6 20 10 20 Z" fill="#3d4836"/>
      <path d="M222 25 L246 15 Q258 13 260 24 V58 Q258 69 246 67 L222 57 Z" fill="#3d4836"/>
      <path d="M248 21 Q254 19 255 26 V56 Q254 63 248 61 Z" fill="#1d221b"/>
      <!-- tube -->
      <rect x="34" y="27" width="194" height="28" rx="7" fill="#5b6a4e"/>
      <rect x="44" y="32" width="174" height="6" rx="3" fill="#839575"/>
      <rect x="34" y="46" width="194" height="7" fill="#47543e"/>
      <!-- hazard bands -->
      <path d="M190 28 L198 28 L194 54 L186 54 Z" fill="#d9a936"/>
      <path d="M202 28 L208 28 L204 54 L198 54 Z" fill="#252b22"/>
      <path d="M58 28 L65 28 L61 54 L54 54 Z" fill="#252b22"/>
      <!-- sight -->
      <rect x="112" y="9" width="42" height="16" rx="4" fill="#2b3228"/>
      <rect x="118" y="12" width="28" height="6" rx="2" fill="#7b8e6b"/>
      <rect x="126" y="25" width="14" height="5" fill="#2b3228"/>
      <!-- grips -->
      <path d="M84 55 L98 55 L92 82 Q88 87 80 83 Z" fill="#262c24"/>
      <path d="M148 55 L162 55 L156 82 Q152 87 144 83 Z" fill="#262c24"/>
      <path d="M98 58 Q100 74 118 72 H128" fill="none" stroke="#262c24" stroke-width="4"/>
      <path d="M112 58 L114 67" fill="none" stroke="#8e98a2" stroke-width="3"/>
      <!-- rivets -->
      <circle cx="45" cy="42" r="2.5" fill="#c1c9b5"/>
      <circle cx="174" cy="42" r="2.5" fill="#c1c9b5"/>
    </g>`,

  rocket: ({ }) => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- fins -->
      <path d="M27 92 Q6 110 10 130 Q26 122 36 114 Z" fill="#d8483c"/>
      <path d="M73 92 Q94 110 90 130 Q74 122 64 114 Z" fill="#d8483c"/>
      <path d="M27 116 Q16 127 13 137 L34 131 Z" fill="#a9322a"/>
      <path d="M73 116 Q84 127 87 137 L66 131 Z" fill="#a9322a"/>
      <!-- body -->
      <path d="M50 6 Q32 26 26 54 L26 122 Q26 132 36 132 H64 Q74 132 74 122 V54 Q68 26 50 6 Z" fill="#ece8de"/>
      <path d="M26 80 H74 V98 H26 Z" fill="#d8483c"/>
      <path d="M26 108 H74 V122 Q74 132 64 132 H36 Q26 132 26 122 Z" fill="#343a40"/>
      <!-- nose -->
      <path d="M50 6 Q32 26 26 54 H74 Q68 26 50 6 Z" fill="#e05043"/>
      <path d="M50 10 Q42 24 38 38" fill="none" stroke="#f48a7e" stroke-width="3" opacity=".8"/>
      <path d="M26 54 H74" fill="none" stroke="#b8b2a6" stroke-width="2"/>
      <!-- window -->
      <circle cx="50" cy="68" r="12" fill="#2c4c5e" stroke="#b9c1c9" stroke-width="4"/>
      <circle cx="50" cy="68" r="6" fill="#63accb"/>
      <circle cx="47" cy="65" r="2" fill="#d4edf7"/>
      <!-- details -->
      <path d="M34 46 V120" fill="none" stroke="#cbc5b8" stroke-width="3" opacity=".8"/>
      <circle cx="34" cy="88" r="2.5" fill="#f7e5d6"/>
      <circle cx="66" cy="88" r="2.5" fill="#f7e5d6"/>
      <path d="M38 124 H62" fill="none" stroke="#5b646d" stroke-width="3"/>
    </g>`,

  bomb: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- fuse -->
      <path d="M64 30 Q72 14 86 23 Q98 31 106 14" fill="none" stroke="#b58a5b" stroke-width="6"/>
      <path d="M64 30 Q72 14 86 23 Q98 31 106 14" fill="none" stroke="#dfb27d" stroke-width="2" opacity=".7"/>
      <!-- spark -->
      <g fill="#f3b33b">
        <path d="M106 4 L110 12 L118 8 L113 16 L122 18 L113 21 L117 30 L109 24 L104 32 L104 23 L95 23 L102 18 L96 11 L104 13 Z"/>
        <circle cx="109" cy="18" r="4" fill="#ffe6a0"/>
      </g>
      <!-- cap -->
      <rect x="48" y="25" width="32" height="18" rx="5" fill="#3b4148"/>
      <path d="M54 30 H74" fill="none" stroke="#6d7883" stroke-width="3"/>
      <!-- ball -->
      <circle cx="64" cy="76" r="42" fill="#1e2125" stroke="#505a64" stroke-width="2.5"/>
      <path d="M32 62 Q38 43 58 39" fill="none" stroke="#5e6a75" stroke-width="6" opacity=".8"/>
      <circle cx="47" cy="52" r="5" fill="#7d8a96" opacity=".65"/>
      <path d="M25 86 Q64 106 103 86" fill="none" stroke="#101214" stroke-width="5" opacity=".55"/>
      <path d="M58 35 H70" fill="none" stroke="#0f1113" stroke-width="3"/>
    </g>`,

  tank: () => {
    const wheels = [32, 57, 82, 107, 132, 155].map((cx) => `
      <g class="wheel" style="transform-origin:${cx}px 91px">
        <circle cx="${cx}" cy="91" r="9" fill="#56606a"/>
        <circle cx="${cx}" cy="91" r="3.4" fill="#aab4be"/>
        <path d="M${cx - 6} 91 H${cx + 6} M${cx} 85 V97" fill="none" stroke="#c3ccd5" stroke-width="2"/>
      </g>`).join('');
    return `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- antenna -->
      <path d="M72 30 Q68 16 75 7" fill="none" stroke="#b9c1c9" stroke-width="2"/>
      <circle cx="75" cy="7" r="2.5" fill="#e8c35a"/>
      <!-- barrel -->
      <rect x="108" y="27" width="64" height="9" rx="4" fill="#8b987c"/>
      <path d="M112 30 H164" fill="none" stroke="#b5c2a4" stroke-width="2.5"/>
      <rect x="168" y="21" width="14" height="21" rx="4" fill="#3c4635"/>
      <rect x="172" y="25" width="5" height="13" rx="2" fill="#151914"/>
      <!-- turret -->
      <path d="M50 52 Q55 31 82 29 H112 Q129 31 140 52 Z" fill="#697750"/>
      <path d="M60 46 Q65 35 84 33" fill="none" stroke="#93a37b" stroke-width="3.5" opacity=".85"/>
      <circle cx="86" cy="32" r="7" fill="#4e5a3d" stroke="#7e8c66" stroke-width="2"/>
      <path d="M100 35 l2.2 4.5 5 .7 -3.6 3.5 .8 5 -4.4 -2.3 -4.4 2.3 .8 -5 -3.6 -3.5 5 -.7 z" fill="#e8c35a"/>
      <!-- hull -->
      <path d="M8 67 L26 53 H154 L172 63 V78 H8 Z" fill="#5c6a48"/>
      <path d="M20 57 H150 L160 63" fill="none" stroke="#8b9a74" stroke-width="3" opacity=".8"/>
      <rect x="10" y="64" width="160" height="8" fill="#4a573a"/>
      <!-- mudguard -->
      <path d="M8 76 H174 V82 H8 Z" fill="#3c4731"/>
      <!-- treads -->
      <rect x="6" y="76" width="170" height="28" rx="14" fill="#202428"/>
      <rect x="17" y="82" width="148" height="16" rx="8" fill="#2e343a"/>
      <path d="M22 80 V100 M168 80 V100" fill="none" stroke="#4f5963" stroke-width="3"/>
      ${wheels}
      <!-- lights -->
      <rect x="10" y="59" width="8" height="6" rx="2" fill="#d8a84a"/>
      <rect x="170" y="65" width="8" height="7" rx="2" fill="#e8e1c4"/>
    </g>`;
  },

  /* ---------------- Vehicles ---------------- */

  car: () => {
    const wheel = (cx, cy) => `
      <g class="wheel" style="transform-origin:${cx}px ${cy}px">
        <circle cx="${cx}" cy="${cy}" r="16" fill="#111316"/>
        <circle cx="${cx}" cy="${cy}" r="12" fill="#3a4148"/>
        <circle cx="${cx}" cy="${cy}" r="6.5" fill="#b7c0c8"/>
        <circle cx="${cx}" cy="${cy}" r="2.8" fill="#4c5660"/>
        <path d="M${cx - 9} ${cy} H${cx + 9} M${cx} ${cy - 9} V${cy + 9}" fill="none" stroke="#7d8a96" stroke-width="2.2"/>
      </g>`;
    return `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- body -->
      <path d="M12 60 Q14 46 38 43 L58 24 Q64 18 82 18 H108 Q123 18 136 35 L158 41 Q173 45 174 57 V70 H10 Z" fill="#dfa735"/>
      <path d="M12 60 Q14 48 36 45 L50 42 L56 44 L40 48 Q20 52 18 62 V68 H10 Z" fill="#f0c45d" opacity=".75"/>
      <path d="M12 66 H174 V71 H10 Z" fill="#b88322" opacity=".6"/>
      <!-- windows -->
      <path d="M64 28 H86 V43 H52 Z" fill="#203542"/>
      <path d="M57 29 H71 L63 43 H52 Z" fill="#4d7f99" opacity=".55"/>
      <path d="M92 27 H108 Q119 27 128 40 H92 Z" fill="#203542"/>
      <path d="M96 28 H104 L101 40 H92 Z" fill="#4d7f99" opacity=".5"/>
      <!-- door lines and handle -->
      <path d="M88 44 V68 M124 42 L129 68" fill="none" stroke="#a97720" stroke-width="2.5"/>
      <rect x="104" y="49" width="12" height="4" rx="2" fill="#f5dfaa"/>
      <path d="M86 58 H130" fill="none" stroke="#f0c45d" stroke-width="2" opacity=".6"/>
      <!-- lights -->
      <rect x="164" y="51" width="9" height="7" rx="3" fill="#fff0b5"/>
      <rect x="11" y="54" width="6" height="7" rx="2" fill="#d9433d"/>
      <path d="M8 68 H28 M158 68 H176" fill="none" stroke="#2a2d31" stroke-width="4"/>
      <!-- wheel wells -->
      <circle cx="46" cy="71" r="20" fill="#121417"/>
      <circle cx="138" cy="71" r="20" fill="#121417"/>
      ${wheel(46, 71)}
      ${wheel(138, 71)}
    </g>`;
  },

  plane: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- tail -->
      <path d="M10 57 L28 14 Q31 8 37 12 L52 18 L57 50 Z" fill="#d94a3f"/>
      <path d="M33 14 L41 17 L49 44" fill="none" stroke="#f28b80" stroke-width="3" opacity=".8"/>
      <path d="M14 56 H56 L66 63 H21 Z" fill="#b53a32"/>
      <!-- fuselage -->
      <path d="M24 57 L53 43 H150 Q190 45 212 58 Q192 69 154 69 H50 Z" fill="#e7ebef"/>
      <path d="M50 64 H178 Q197 63 208 60 Q190 69 154 69 H50 Z" fill="#b6c0ca"/>
      <path d="M60 55 H172 Q188 55 199 59 H60 Z" fill="#2f6f9e"/>
      <!-- windows -->
      <g fill="#253a4a">
        <circle cx="79" cy="50" r="3.2"/><circle cx="90" cy="50" r="3.2"/><circle cx="101" cy="50" r="3.2"/>
        <circle cx="112" cy="50" r="3.2"/><circle cx="123" cy="50" r="3.2"/><circle cx="134" cy="50" r="3.2"/>
        <circle cx="145" cy="50" r="3.2"/><circle cx="156" cy="50" r="3.2"/>
      </g>
      <!-- cockpit -->
      <path d="M169 51 Q184 51 197 57 L197 59 H169 Z" fill="#243d50"/>
      <path d="M174 52 Q183 53 190 56" fill="none" stroke="#6d9ab5" stroke-width="2" opacity=".8"/>
      <!-- wing -->
      <path d="M86 60 L132 61 L101 89 L58 85 Z" fill="#b5bfc9"/>
      <path d="M84 62 L128 63 L122 68 L80 67 Z" fill="#dce2e8" opacity=".8"/>
      <path d="M58 85 L101 89 L104 92 L60 88 Z" fill="#8e9ba8"/>
      <!-- engine -->
      <rect x="88" y="73" width="36" height="18" rx="9" fill="#3d4853"/>
      <path d="M92 77 H116" fill="none" stroke="#788692" stroke-width="2.5"/>
      <ellipse cx="123" cy="82" rx="4" ry="7" fill="#151a1f"/>
      <!-- propeller -->
      <g class="prop" style="transform-origin:207px 58px">
        <line x1="207" y1="34" x2="207" y2="82" stroke="#9fa8b1" stroke-width="4"/>
        <circle cx="207" cy="58" r="5" fill="#30383f"/>
      </g>
    </g>`,

  helicopter: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- skids -->
      <path d="M86 80 L80 95 H142 Q150 95 150 90" fill="none" stroke="#aab3bc" stroke-width="5"/>
      <path d="M96 70 L94 86 M132 72 L132 86" fill="none" stroke="#7e8994" stroke-width="4"/>
      <!-- tail -->
      <path d="M68 51 L22 45 L18 55 L64 66 Z" fill="#c7992f"/>
      <path d="M22 46 L32 25 L42 28 L34 51 Z" fill="#dfb340"/>
      <path d="M26 55 L34 62" fill="none" stroke="#8e6c21" stroke-width="3"/>
      <g class="tail-rotor" style="transform-origin:30px 45px">
        <line x1="30" y1="33" x2="30" y2="57" stroke="#d7dde3" stroke-width="4"/>
        <circle cx="30" cy="45" r="4" fill="#3b434b"/>
      </g>
      <!-- body -->
      <path d="M64 48 Q70 28 100 28 H128 Q148 32 159 50 Q163 63 148 69 Q122 79 88 73 Q64 69 62 57 Z" fill="#d6a435"/>
      <path d="M70 46 Q78 34 100 33" fill="none" stroke="#f0c967" stroke-width="3.5" opacity=".85"/>
      <path d="M64 60 Q92 74 148 68 Q160 64 161 55 Q164 66 148 70 Q120 79 88 73 Q68 70 62 63 Z" fill="#b38627" opacity=".7"/>
      <!-- cockpit glass -->
      <path d="M120 36 Q142 38 155 52 Q150 59 131 61 Q119 59 114 53 Q113 42 120 36 Z" fill="#224052"/>
      <path d="M126 39 Q139 41 148 50" fill="none" stroke="#6ea2bf" stroke-width="3" opacity=".7"/>
      <path d="M108 40 V62" fill="none" stroke="#8f6c24" stroke-width="3"/>
      <!-- side window -->
      <rect x="82" y="42" width="18" height="16" rx="5" fill="#224052"/>
      <path d="M85 45 H92" fill="none" stroke="#6ea2bf" stroke-width="2.5" opacity=".7"/>
      <!-- mast and main rotor -->
      <rect x="101" y="20" width="8" height="11" rx="2" fill="#3b434b"/>
      <g class="rotor-blades" style="transform-origin:105px 15px">
        <line x1="18" y1="15" x2="192" y2="15" stroke="#aab3bc" stroke-width="5"/>
        <line x1="70" y1="13" x2="140" y2="13" stroke="#c9d0d7" stroke-width="2" opacity=".65"/>
        <circle cx="105" cy="15" r="6" fill="#31383f"/>
      </g>
      <!-- skid struts again on top of body -->
      <path d="M96 70 L94 86 M132 72 L132 86" fill="none" stroke="#7e8994" stroke-width="4"/>
      <!-- light -->
      <circle cx="158" cy="61" r="3.5" fill="#fff0b5"/>
    </g>`,

  boat: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- mast -->
      <rect x="86" y="8" width="5" height="62" rx="2" fill="#7a5736"/>
      <!-- jib -->
      <path d="M82 20 L34 63 H82 Z" fill="#d9d3c5"/>
      <path d="M82 25 L44 61" fill="none" stroke="#f2eee4" stroke-width="2" opacity=".8"/>
      <!-- main sail -->
      <path d="M94 11 Q126 40 150 63 H94 Z" fill="#f0f0e9"/>
      <path d="M96 28 Q114 46 130 62 H96 Z" fill="#dfe2dc"/>
      <path d="M94 11 V63" fill="none" stroke="#c8c4b8" stroke-width="3"/>
      <!-- little flag -->
      <path d="M88 8 L102 12 L88 17 Z" fill="#d9483e"/>
      <!-- boom -->
      <path d="M90 66 H150" fill="none" stroke="#7a5736" stroke-width="4"/>
      <!-- hull -->
      <path d="M14 68 H164 L146 92 Q140 97 130 97 H48 Q36 97 28 87 Z" fill="#b33a2f"/>
      <path d="M20 72 H159 L150 82 H28 Z" fill="#f0e9dc"/>
      <path d="M40 82 H142" fill="none" stroke="#d6a23d" stroke-width="4"/>
      <path d="M32 72 H158" fill="none" stroke="#d5c5a6" stroke-width="5"/>
      <path d="M48 90 Q88 98 132 90" fill="none" stroke="#8e2b23" stroke-width="3" opacity=".7"/>
      <!-- portholes -->
      <circle cx="58" cy="77" r="3" fill="#203542"/>
      <circle cx="98" cy="77" r="3" fill="#203542"/>
      <circle cx="124" cy="77" r="3" fill="#203542"/>
    </g>`,

  bike: () => {
    const wheel = (cx) => `
      <g class="wheel" style="transform-origin:${cx}px 70px">
        <circle cx="${cx}" cy="70" r="28" fill="none" stroke="#1f2327" stroke-width="6"/>
        <circle cx="${cx}" cy="70" r="21" fill="none" stroke="#7f8b96" stroke-width="2.5"/>
        <path d="M${cx - 21} 70 H${cx + 21} M${cx} 49 V91 M${cx - 15} 55 L${cx + 15} 85 M${cx + 15} 55 L${cx - 15} 85" fill="none" stroke="#59636d" stroke-width="2"/>
        <circle cx="${cx}" cy="70" r="5" fill="#bcc4cc"/>
      </g>`;
    return `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- frame -->
      <path d="M42 70 L82 70 L66 38 Z" fill="none" stroke="#de5039" stroke-width="6"/>
      <path d="M66 38 L124 36 L82 70 M124 36 L138 70" fill="none" stroke="#de5039" stroke-width="6"/>
      <path d="M82 70 L128 36" fill="none" stroke="#de5039" stroke-width="6"/>
      <!-- fork -->
      <path d="M124 36 L138 70" fill="none" stroke="#b9c2ca" stroke-width="4"/>
      <!-- handlebars -->
      <path d="M118 34 L124 20 H142 Q148 20 148 26" fill="none" stroke="#30363c" stroke-width="4.5"/>
      <rect x="140" y="22" width="14" height="7" rx="3.5" fill="#202428"/>
      <!-- saddle -->
      <path d="M52 36 Q58 30 76 32 Q86 33 86 38 H56 Q51 40 52 36 Z" fill="#282c31"/>
      <!-- chainring and pedals -->
      <circle cx="82" cy="70" r="10" fill="#a6b0b9" stroke="#4b555f" stroke-width="3"/>
      <path d="M82 70 L98 58 M82 70 L66 82" fill="none" stroke="#30363c" stroke-width="4"/>
      <rect x="94" y="54" width="14" height="5" rx="2" fill="#202428"/>
      <rect x="52" y="80" width="14" height="5" rx="2" fill="#202428"/>
      <!-- chain -->
      <path d="M42 66 L82 60" fill="none" stroke="#6e7882" stroke-width="2" stroke-dasharray="3 3"/>
      <!-- bell -->
      <circle cx="132" cy="32" r="5" fill="#e8c35a"/>
      ${wheel(42)}
      ${wheel(138)}
    </g>`;
  },

  /* ---------------- Toys and figures ---------------- */

  lego: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- legs -->
      <g class="leg leg-l">
        <rect x="15" y="81" width="22" height="31" rx="4" fill="#2b5fa8"/>
        <rect x="12" y="102" width="25" height="10" rx="3.5" fill="#214b88"/>
        <path d="M21 86 V95" fill="none" stroke="#4e85cf" stroke-width="3"/>
      </g>
      <g class="leg leg-r">
        <rect x="41" y="81" width="22" height="31" rx="4" fill="#2b5fa8"/>
        <rect x="41" y="102" width="25" height="10" rx="3.5" fill="#214b88"/>
        <path d="M47 86 V95" fill="none" stroke="#4e85cf" stroke-width="3"/>
      </g>
      <!-- hips -->
      <rect x="17" y="74" width="44" height="11" rx="3" fill="#2b5fa8"/>
      <path d="M21 77 H57" fill="none" stroke="#4e85cf" stroke-width="2.5" opacity=".8"/>
      <!-- torso -->
      <path d="M22 43 Q39 37 56 43 L62 76 H16 Z" fill="#d63c32"/>
      <path d="M25 47 L21 70" fill="none" stroke="#f17266" stroke-width="3.5" opacity=".85"/>
      <rect x="32" y="51" width="14" height="16" rx="2.5" fill="#f4f0e6"/>
      <path d="M36 56 H42 M36 60 H42" fill="none" stroke="#9c2a24" stroke-width="2.5"/>
      <!-- arms -->
      <g class="arm arm-l">
        <path d="M24 45 L12 57 L8 65" fill="none" stroke="#d63c32" stroke-width="11"/>
        <circle cx="7" cy="68" r="6.5" fill="#f2c230"/>
        <path d="M4 66 Q7 71 11 68" fill="none" stroke="#c8981e" stroke-width="2" opacity=".7"/>
      </g>
      <g class="arm arm-r">
        <path d="M54 45 L66 55 L70 62" fill="none" stroke="#d63c32" stroke-width="11"/>
        <circle cx="71" cy="65" r="6.5" fill="#f2c230"/>
        <path d="M68 63 Q71 68 75 65" fill="none" stroke="#c8981e" stroke-width="2" opacity=".7"/>
      </g>
      <!-- head -->
      <rect x="20" y="8" width="38" height="33" rx="12" fill="#f2c230"/>
      <path d="M27 14 Q31 11 37 11" fill="none" stroke="#ffe08a" stroke-width="3.5" opacity=".85"/>
      <path d="M20 15 Q26 9 36 9" fill="none" stroke="#f7cd4d" stroke-width="3" opacity=".7"/>
      <!-- face -->
      <circle cx="31" cy="22" r="2.8" fill="#18140d"/>
      <circle cx="47" cy="22" r="2.8" fill="#18140d"/>
      <path d="M31 28 Q39 35 47 28" fill="none" stroke="#18140d" stroke-width="2.8"/>
      <circle cx="27" cy="28" r="2.2" fill="#e39e23" opacity=".55"/>
      <circle cx="51" cy="28" r="2.2" fill="#e39e23" opacity=".55"/>
    </g>`,

  doll: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- legs -->
      <rect x="28" y="89" width="9" height="17" rx="4" fill="#f0c3a2"/>
      <rect x="45" y="89" width="9" height="17" rx="4" fill="#f0c3a2"/>
      <path d="M26 104 H38 Q40 109 35 109 H27 Q23 109 24 105 Z" fill="#7b2f38"/>
      <path d="M44 104 H56 Q58 109 53 109 H45 Q41 109 42 105 Z" fill="#7b2f38"/>
      <!-- arms -->
      <path d="M29 57 L14 74 L10 82" fill="none" stroke="#f0c3a2" stroke-width="7"/>
      <path d="M55 57 L70 74 L74 82" fill="none" stroke="#f0c3a2" stroke-width="7"/>
      <!-- dress -->
      <path d="M29 54 Q42 49 55 54 L68 92 Q42 99 16 92 Z" fill="#3f918c"/>
      <path d="M29 56 L22 88" fill="none" stroke="#68b6b1" stroke-width="3.5" opacity=".8"/>
      <path d="M42 58 V94" fill="none" stroke="#2d7773" stroke-width="3"/>
      <path d="M28 54 Q42 64 56 54 L52 50 Q42 56 32 50 Z" fill="#f7f3e9"/>
      <circle cx="42" cy="68" r="3" fill="#f2d27a"/>
      <circle cx="42" cy="79" r="3" fill="#f2d27a"/>
      <!-- head -->
      <circle cx="42" cy="31" r="20" fill="#f0c3a2"/>
      <!-- hair -->
      <path d="M22 30 Q20 9 42 8 Q64 9 62 30 Q54 20 42 20 Q30 20 22 30 Z" fill="#6b402b"/>
      <circle cx="20" cy="25" r="9" fill="#6b402b"/>
      <circle cx="64" cy="25" r="9" fill="#6b402b"/>
      <path d="M27 14 Q36 9 48 11" fill="none" stroke="#99613f" stroke-width="3" opacity=".8"/>
      <!-- face -->
      <circle cx="34.5" cy="32" r="2.6" fill="#2a1d18"/>
      <circle cx="49.5" cy="32" r="2.6" fill="#2a1d18"/>
      <circle cx="31" cy="37" r="3" fill="#e69d9c" opacity=".65"/>
      <circle cx="53" cy="37" r="3" fill="#e69d9c" opacity=".65"/>
      <path d="M37 39 Q42 44 47 39" fill="none" stroke="#9a3d3d" stroke-width="2.4"/>
    </g>`,

  robot: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- antenna -->
      <path d="M53 13 V4" fill="none" stroke="#8995a1" stroke-width="3"/>
      <circle cx="53" cy="4" r="4.5" fill="#ef6b4a"/>
      <!-- legs -->
      <rect x="31" y="88" width="15" height="20" rx="4" fill="#7c8996"/>
      <rect x="60" y="88" width="15" height="20" rx="4" fill="#7c8996"/>
      <rect x="25" y="101" width="25" height="10" rx="4" fill="#3e4750"/>
      <rect x="56" y="101" width="25" height="10" rx="4" fill="#3e4750"/>
      <!-- arms -->
      <path d="M26 58 L12 62 L10 84" fill="none" stroke="#9ca8b4" stroke-width="10"/>
      <path d="M80 58 L94 62 L96 84" fill="none" stroke="#9ca8b4" stroke-width="10"/>
      <circle cx="10" cy="88" r="7" fill="#b7c1cb"/>
      <circle cx="96" cy="88" r="7" fill="#b7c1cb"/>
      <path d="M6 88 H14 M92 88 H100" fill="none" stroke="#4b5661" stroke-width="2.5"/>
      <!-- body -->
      <rect x="23" y="49" width="60" height="42" rx="8" fill="#7f8c99"/>
      <path d="M30 54 H43" fill="none" stroke="#b8c2cc" stroke-width="3.5" opacity=".8"/>
      <rect x="33" y="57" width="40" height="22" rx="4" fill="#1e252c"/>
      <circle cx="42" cy="64" r="3.5" fill="#ef6b4a"/>
      <circle cx="52" cy="64" r="3.5" fill="#69d3e3"/>
      <circle cx="62" cy="64" r="3.5" fill="#f2c230"/>
      <path d="M39 72 H67" fill="none" stroke="#63717e" stroke-width="3"/>
      <path d="M44 72 H52" fill="none" stroke="#69d3e3" stroke-width="3"/>
      <!-- head -->
      <rect x="27" y="12" width="52" height="35" rx="9" fill="#a1adb9"/>
      <path d="M33 18 H44" fill="none" stroke="#d3dbe3" stroke-width="3.5" opacity=".85"/>
      <circle cx="40" cy="27" r="6" fill="#1c2329"/>
      <circle cx="66" cy="27" r="6" fill="#1c2329"/>
      <circle cx="40" cy="27" r="3.4" fill="#69d3e3"/>
      <circle cx="66" cy="27" r="3.4" fill="#69d3e3"/>
      <circle cx="41.5" cy="25.5" r="1.2" fill="#e8fcff"/>
      <circle cx="67.5" cy="25.5" r="1.2" fill="#e8fcff"/>
      <rect x="42" y="37" width="22" height="4.5" rx="2.25" fill="#2b333b"/>
      <path d="M49 37 V41.5 M55 37 V41.5" fill="none" stroke="#a1adb9" stroke-width="2"/>
      <!-- side bolts -->
      <circle cx="23" cy="66" r="3" fill="#4e5a66"/>
      <circle cx="83" cy="66" r="3" fill="#4e5a66"/>
    </g>`,

  bear: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- ears -->
      <circle cx="27" cy="24" r="12" fill="#7b4b2c"/>
      <circle cx="77" cy="24" r="12" fill="#7b4b2c"/>
      <circle cx="27" cy="24" r="6" fill="#c58c5f"/>
      <circle cx="77" cy="24" r="6" fill="#c58c5f"/>
      <!-- body -->
      <path d="M22 82 Q20 60 41 59 H63 Q84 60 82 82 Q82 98 52 98 Q22 98 22 82 Z" fill="#8a5632"/>
      <ellipse cx="52" cy="82" rx="19" ry="13" fill="#b68054"/>
      <!-- paws -->
      <ellipse cx="27" cy="88" rx="10" ry="9" fill="#704426"/>
      <ellipse cx="77" cy="88" rx="10" ry="9" fill="#704426"/>
      <path d="M25 88 V92 M30 88 V92 M74 88 V92 M79 88 V92" fill="none" stroke="#c69974" stroke-width="2" opacity=".6"/>
      <!-- head -->
      <circle cx="52" cy="40" r="28" fill="#8a5632"/>
      <path d="M30 30 Q36 18 48 16" fill="none" stroke="#b27a4c" stroke-width="4" opacity=".8"/>
      <ellipse cx="52" cy="50" rx="15" ry="12" fill="#d7a575"/>
      <ellipse cx="52" cy="43" rx="7" ry="5" fill="#23160e"/>
      <path d="M52 48 V53 M45 55 Q52 60 59 55" fill="none" stroke="#4a2c18" stroke-width="2.5"/>
      <!-- eyes -->
      <circle cx="41" cy="34" r="3.4" fill="#1a110b"/>
      <circle cx="63" cy="34" r="3.4" fill="#1a110b"/>
      <circle cx="42" cy="33" r="1" fill="#f7e4cf"/>
      <circle cx="64" cy="33" r="1" fill="#f7e4cf"/>
      <!-- tummy tuft -->
      <path d="M44 82 Q52 88 60 82" fill="none" stroke="#d3a276" stroke-width="2.5" opacity=".8"/>
    </g>`,

  dog: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- tail -->
      <path class="tail" d="M26 58 Q7 46 12 27" fill="none" stroke="#c28a4a" stroke-width="10"/>
      <path class="tail" d="M11 29 Q10 24 14 22" fill="none" stroke="#f0d2a8" stroke-width="5"/>
      <!-- legs -->
      <rect x="28" y="70" width="11" height="25" rx="5" fill="#b47c40"/>
      <rect x="61" y="70" width="11" height="25" rx="5" fill="#b47c40"/>
      <rect x="25" y="89" width="17" height="8" rx="4" fill="#8b5a30"/>
      <rect x="58" y="89" width="17" height="8" rx="4" fill="#8b5a30"/>
      <!-- body -->
      <rect x="20" y="46" width="64" height="34" rx="17" fill="#c28a4a"/>
      <path d="M28 52 Q42 47 58 50" fill="none" stroke="#e0ac6c" stroke-width="4" opacity=".8"/>
      <ellipse cx="48" cy="68" rx="20" ry="9" fill="#d9a463" opacity=".7"/>
      <!-- collar -->
      <path d="M76 50 Q81 58 76 67" fill="none" stroke="#c53c33" stroke-width="5"/>
      <circle cx="80" cy="65" r="3.5" fill="#f2c230"/>
      <!-- head -->
      <circle cx="88" cy="40" r="24" fill="#cf9858"/>
      <path d="M82 22 Q68 28 72 53 Q82 49 86 30 Z" fill="#7a4c27"/>
      <path d="M76 31 Q75 42 76 48" fill="none" stroke="#9d693c" stroke-width="2.5" opacity=".7"/>
      <ellipse cx="103" cy="48" rx="14" ry="10" fill="#eac18d"/>
      <ellipse cx="113" cy="45" rx="6" ry="4.5" fill="#20140d"/>
      <path d="M111 50 Q107 55 101 52" fill="none" stroke="#5e3b22" stroke-width="2.4"/>
      <circle cx="92" cy="35" r="3.4" fill="#1b120c"/>
      <circle cx="93" cy="34" r="1" fill="#fff3e2"/>
      <path d="M86 27 Q92 24 97 28" fill="none" stroke="#8c5c34" stroke-width="2.5"/>
      <!-- spot -->
      <ellipse cx="40" cy="60" rx="9" ry="7" fill="#a36e38" opacity=".75"/>
    </g>`,

  cat: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- tail -->
      <path d="M73 88 Q100 86 95 58 Q94 52 89 53" fill="none" stroke="#3c424b" stroke-width="9"/>
      <path d="M89 54 Q93 66 86 79" fill="none" stroke="#59616c" stroke-width="3" opacity=".7"/>
      <!-- body -->
      <path d="M33 58 Q19 86 27 96 Q31 99 39 96 H65 Q73 99 77 96 Q85 86 71 58 Z" fill="#3c424b"/>
      <path d="M36 66 Q28 83 33 93" fill="none" stroke="#5c6571" stroke-width="3.5" opacity=".75"/>
      <ellipse cx="52" cy="74" rx="11" ry="16" fill="#646d79" opacity=".8"/>
      <!-- ears -->
      <path d="M31 24 L24 4 Q23 0 28 2 L46 13 Z" fill="#3c424b"/>
      <path d="M73 24 L80 4 Q81 0 76 2 L58 13 Z" fill="#3c424b"/>
      <path d="M31 18 L27 8 L38 14 Z" fill="#d88f8e"/>
      <path d="M73 18 L77 8 L66 14 Z" fill="#d88f8e"/>
      <!-- head -->
      <circle cx="52" cy="37" r="27" fill="#3c424b"/>
      <path d="M32 22 Q39 13 51 12" fill="none" stroke="#6c7581" stroke-width="4" opacity=".75"/>
      <!-- eyes -->
      <ellipse cx="41" cy="36" rx="6.5" ry="8.5" fill="#ecd35c"/>
      <ellipse cx="63" cy="36" rx="6.5" ry="8.5" fill="#ecd35c"/>
      <ellipse cx="41" cy="36" rx="2.2" ry="7" fill="#14171b"/>
      <ellipse cx="63" cy="36" rx="2.2" ry="7" fill="#14171b"/>
      <circle cx="39.5" cy="33" r="1.5" fill="#fff8da"/>
      <circle cx="61.5" cy="33" r="1.5" fill="#fff8da"/>
      <!-- nose and mouth -->
      <path d="M48 47 H56 L52 51 Z" fill="#d98c8b"/>
      <path d="M52 51 Q48 56 44 53 M52 51 Q56 56 60 53" fill="none" stroke="#d0d5db" stroke-width="2.2"/>
      <!-- whiskers -->
      <path d="M35 49 L17 46 M35 53 L17 56 M69 49 L87 46 M69 53 L87 56" fill="none" stroke="#c7cdd4" stroke-width="2" opacity=".85"/>
      <!-- paws -->
      <ellipse cx="39" cy="94" rx="9" ry="5.5" fill="#2b3037"/>
      <ellipse cx="65" cy="94" rx="9" ry="5.5" fill="#2b3037"/>
      <path d="M36 94 V96 M42 94 V96 M62 94 V96 M68 94 V96" fill="none" stroke="#7c8591" stroke-width="1.8" opacity=".8"/>
    </g>`,

  bird: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- tail -->
      <path d="M31 61 L7 75 L23 78 L12 91 L39 73 Z" fill="#2a7d8f"/>
      <path d="M30 63 L16 75" fill="none" stroke="#55aebf" stroke-width="2.5" opacity=".8"/>
      <!-- legs -->
      <path d="M46 75 V88 M56 75 V88 M39 89 H49 M50 89 H60" fill="none" stroke="#e7a03a" stroke-width="3.2"/>
      <!-- body -->
      <path d="M27 52 Q28 29 55 29 Q80 29 85 45 L98 50 L85 56 Q79 77 53 77 Q28 75 27 52 Z" fill="#3fa7b8"/>
      <path d="M42 47 Q50 62 67 68 Q55 77 42 72 Q33 65 34 54 Z" fill="#86d6da" opacity=".9"/>
      <path d="M36 36 Q46 31 58 31" fill="none" stroke="#84d5dc" stroke-width="4" opacity=".8"/>
      <!-- wing -->
      <g class="wing">
        <path d="M35 44 Q56 35 68 50 Q57 64 36 61 Q27 54 35 44 Z" fill="#2b7f92"/>
        <path d="M39 47 Q52 43 62 51" fill="none" stroke="#65b8c8" stroke-width="3" opacity=".85"/>
        <path d="M36 56 Q48 59 58 55" fill="none" stroke="#1f6676" stroke-width="2.5" opacity=".8"/>
      </g>
      <!-- beak -->
      <path d="M84 44 L101 50 L84 55 Z" fill="#f0a22e"/>
      <path d="M85 49 L97 50 L85 53 Z" fill="#c77b18" opacity=".8"/>
      <!-- eye -->
      <circle cx="73" cy="43" r="6" fill="#f5f1e7"/>
      <circle cx="74.5" cy="43" r="3.2" fill="#14181c"/>
      <circle cx="75.5" cy="42" r="1.1" fill="#ffffff"/>
      <!-- chest feathers -->
      <path d="M59 62 Q64 66 68 62 M65 68 Q70 71 74 67" fill="none" stroke="#2a7d8f" stroke-width="2.2" opacity=".7"/>
    </g>`,

  monkey: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- tail -->
      <path d="M72 96 Q98 103 96 78 Q95 68 89 68" fill="none" stroke="#85552f" stroke-width="8"/>
      <!-- legs -->
      <path d="M34 92 L26 105 Q32 109 40 100 M66 92 L74 105 Q68 109 60 100" fill="none" stroke="#85552f" stroke-width="11"/>
      <!-- feet -->
      <ellipse cx="27" cy="106" rx="10" ry="6" fill="#d2a074"/>
      <ellipse cx="73" cy="106" rx="10" ry="6" fill="#d2a074"/>
      <!-- body -->
      <path d="M31 66 Q17 100 28 102 H72 Q83 100 69 66 Z" fill="#85552f"/>
      <ellipse cx="50" cy="85" rx="17" ry="18" fill="#c89666"/>
      <path d="M43 94 Q50 99 57 94" fill="none" stroke="#a5764b" stroke-width="2.5" opacity=".7"/>
      <!-- arms -->
      <path d="M28 70 Q14 78 12 92" fill="none" stroke="#85552f" stroke-width="11"/>
      <path d="M72 70 Q86 78 88 92" fill="none" stroke="#85552f" stroke-width="11"/>
      <circle cx="11" cy="94" r="7" fill="#d2a074"/>
      <circle cx="89" cy="94" r="7" fill="#d2a074"/>
      <!-- ears -->
      <circle cx="21" cy="39" r="12" fill="#85552f"/>
      <circle cx="79" cy="39" r="12" fill="#85552f"/>
      <circle cx="21" cy="39" r="6.5" fill="#c89666"/>
      <circle cx="79" cy="39" r="6.5" fill="#c89666"/>
      <!-- head -->
      <circle cx="50" cy="40" r="27" fill="#85552f"/>
      <path d="M37 19 Q48 14 58 17" fill="none" stroke="#b27a4c" stroke-width="4" opacity=".8"/>
      <!-- face -->
      <path d="M30 42 Q29 28 40 25 Q50 20 60 25 Q71 28 70 42 Q72 59 58 62 H42 Q28 59 30 42 Z" fill="#dfb58e"/>
      <path d="M50 23 Q44 34 44 43 Q44 50 50 50 Q56 50 56 43 Q56 34 50 23 Z" fill="#f0d3b5" opacity=".8"/>
      <circle cx="41" cy="37" r="3.2" fill="#20140d"/>
      <circle cx="59" cy="37" r="3.2" fill="#20140d"/>
      <circle cx="42" cy="36" r="1" fill="#fff4e6"/>
      <circle cx="60" cy="36" r="1" fill="#fff4e6"/>
      <ellipse cx="46" cy="48" rx="2.2" ry="1.6" fill="#70492d"/>
      <ellipse cx="54" cy="48" rx="2.2" ry="1.6" fill="#70492d"/>
      <path d="M42 54 Q50 61 58 54" fill="none" stroke="#70492d" stroke-width="2.6"/>
    </g>`,

  /* ---------------- Food ---------------- */

  pizza: (s) => {
    const content = `
      <circle cx="52" cy="52" r="48" fill="#bd7b37"/>
      <circle cx="52" cy="52" r="43" fill="#d1944c"/>
      <circle cx="52" cy="52" r="40" fill="#edb44c"/>
      <circle cx="52" cy="52" r="37" fill="#f3c257"/>
      <path d="M52 14 Q74 18 84 36" fill="none" stroke="#f9d47e" stroke-width="4" opacity=".7"/>
      <!-- slice cuts -->
      <g fill="none" stroke="#9e6129" stroke-width="3" stroke-linecap="round">
        <path d="M52 52 L52 10"/><path d="M52 52 L88 73"/><path d="M52 52 L88 31"/>
        <path d="M52 52 L52 94"/><path d="M52 52 L16 73"/><path d="M52 52 L16 31"/>
      </g>
      <!-- pepperoni -->
      <g fill="#bf3a2c">
        <circle cx="47" cy="31" r="5.5"/><circle cx="68" cy="42" r="5"/><circle cx="72" cy="62" r="5.5"/>
        <circle cx="48" cy="72" r="5"/><circle cx="31" cy="58" r="5.5"/><circle cx="33" cy="38" r="5"/>
        <circle cx="52" cy="52" r="5"/>
      </g>
      <g fill="#e0634d" opacity=".8">
        <circle cx="45" cy="29" r="1.8"/><circle cx="66" cy="40" r="1.6"/><circle cx="70" cy="60" r="1.8"/>
        <circle cx="46" cy="70" r="1.6"/><circle cx="29" cy="56" r="1.8"/><circle cx="31" cy="36" r="1.6"/>
      </g>
      <!-- basil -->
      <g fill="#4d8d4b">
        <ellipse cx="59" cy="28" rx="5" ry="3" transform="rotate(-25 59 28)"/>
        <ellipse cx="78" cy="52" rx="5" ry="3" transform="rotate(55 78 52)"/>
        <ellipse cx="60" cy="82" rx="5" ry="3" transform="rotate(12 60 82)"/>
        <ellipse cx="23" cy="46" rx="5" ry="3" transform="rotate(-65 23 46)"/>
        <ellipse cx="41" cy="63" rx="5" ry="3" transform="rotate(35 41 63)"/>
      </g>
      <path d="M28 27 Q38 15 52 12" fill="none" stroke="#b46f2e" stroke-width="3" opacity=".8"/>`;
    return biteMask(s, 104, 104, [0, 1, 2, 3, 4, 5, 6], content, true);
  },

  banana: (s) => {
    const content = `
      <!-- shadow -->
      <path d="M18 29 Q37 64 82 64 Q111 63 117 38" fill="none" stroke="#0a0a0a" stroke-width="5" opacity=".25"/>
      <!-- banana body -->
      <path d="M12 24 Q26 12 37 21 Q45 42 73 46 Q98 48 111 32 Q118 41 111 53 Q99 67 74 67 Q37 66 18 39 Q10 32 12 24 Z" fill="#f2c63a"/>
      <path d="M19 25 Q35 52 73 55 Q99 56 112 43" fill="none" stroke="#ffe07a" stroke-width="4" opacity=".85"/>
      <path d="M22 39 Q42 62 78 63" fill="none" stroke="#c99925" stroke-width="3" opacity=".7"/>
      <path d="M14 23 Q12 17 18 14 Q22 18 21 23 Z" fill="#6b4a28"/>
      <path d="M111 32 Q116 29 116 36 Q115 40 112 42 Z" fill="#6b4a28"/>
      <!-- ridge -->
      <path d="M36 28 Q50 46 78 50 Q99 51 108 40" fill="none" stroke="#d6a72c" stroke-width="2.5" opacity=".8"/>
      <!-- sticker -->
      <ellipse cx="62" cy="53" rx="7" ry="4.5" fill="#3e8b7a" transform="rotate(8 62 53)" opacity=".85"/>`;
    return biteMask(s, 124, 74, [[104, 34, 18], [84, 38, 19], [63, 38, 19], [41, 35, 18]], content);
  },

  cake: (s) => {
    const content = `
      <!-- plate -->
      <ellipse cx="58" cy="90" rx="52" ry="10" fill="#9aa3ac"/>
      <ellipse cx="58" cy="87" rx="50" ry="9" fill="#dfe4e8"/>
      <ellipse cx="58" cy="85" rx="41" ry="6" fill="#c0c8cf"/>
      <!-- cake layers -->
      <rect x="19" y="51" width="78" height="33" rx="7" fill="#e8b56d"/>
      <rect x="19" y="63" width="78" height="9" fill="#fff0d4"/>
      <rect x="19" y="74" width="78" height="10" rx="5" fill="#e8b56d"/>
      <path d="M21 56 H95" fill="none" stroke="#f5cd90" stroke-width="3" opacity=".8"/>
      <!-- frosting -->
      <path d="M19 53 V45 Q19 38 27 38 H89 Q98 38 98 46 V53 Q92 61 86 53 Q80 61 73 53 Q67 61 60 53 Q53 61 46 53 Q39 61 32 53 Q26 61 19 53 Z" fill="#ef8fa2"/>
      <path d="M25 43 H56" fill="none" stroke="#ffc2cc" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>
      <!-- strawberries -->
      <g>
        <path d="M36 39 Q28 30 38 24 Q47 30 41 39 Z" fill="#d83f3a"/>
        <path d="M37 26 L34 21 M37 26 L41 20 M37 26 L37 19" fill="none" stroke="#4f8a4a" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <g>
        <path d="M76 39 Q68 30 78 24 Q87 30 81 39 Z" fill="#d83f3a"/>
        <path d="M77 26 L74 21 M77 26 L81 20 M77 26 L77 19" fill="none" stroke="#4f8a4a" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <!-- middle cherry -->
      <circle cx="58" cy="32" r="9" fill="#d83f3a"/>
      <circle cx="55" cy="29" r="2.5" fill="#ff9b90" opacity=".8"/>
      <!-- sprinkles -->
      <g stroke-linecap="round" stroke-width="2.5">
        <path d="M30 68 H36" stroke="#d83f3a"/><path d="M44 69 H50" stroke="#4f8a4a"/>
        <path d="M60 68 H66" stroke="#d9a13a"/><path d="M76 69 H82" stroke="#3f8fa3"/>
        <path d="M36 62 H41" stroke="#4f8a4a"/><path d="M68 62 H73" stroke="#d83f3a"/>
      </g>`;
    return biteMask(s, 116, 104, [[94, 58, 20], [76, 61, 20], [58, 61, 20], [40, 61, 20]], content);
  },

  apple: (s) => {
    const content = `
      <!-- stem -->
      <path d="M46 27 Q46 17 50 10" fill="none" stroke="#6b4526" stroke-width="4.5" stroke-linecap="round"/>
      <!-- leaf -->
      <path d="M49 17 Q58 6 72 9 Q68 21 49 17 Z" fill="#4f924f"/>
      <path d="M51 16 Q60 12 67 11" fill="none" stroke="#7fbd7d" stroke-width="2" stroke-linecap="round" opacity=".8"/>
      <!-- apple body -->
      <path d="M46 27 C37 17 22 15 15 29 C6 43 13 68 28 81 C36 88 42 86 46 83 C50 86 56 88 64 81 C79 68 86 43 77 29 C70 15 55 17 46 27 Z" fill="#d8433f"/>
      <path d="M17 33 Q12 48 21 65" fill="none" stroke="#f27e77" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <path d="M60 78 Q75 65 78 46" fill="none" stroke="#a62c2a" stroke-width="4" stroke-linecap="round" opacity=".65"/>
      <ellipse cx="34" cy="39" rx="6" ry="10" fill="#f58d84" opacity=".55" transform="rotate(22 34 39)"/>
      <!-- bottom dimple -->
      <path d="M39 81 Q46 86 53 81" fill="none" stroke="#a62c2a" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
    return biteMask(s, 92, 98, [[68, 42, 18], [65, 61, 17], [49, 51, 25]], content);
  },

  burger: (s) => {
    const content = `
      <!-- bottom bun -->
      <path d="M11 69 H105 Q101 88 58 88 Q15 88 11 69 Z" fill="#c98b43"/>
      <path d="M20 78 Q58 88 96 78" fill="none" stroke="#a56a2d" stroke-width="3" opacity=".7"/>
      <!-- patty -->
      <rect x="9" y="52" width="98" height="19" rx="9" fill="#6b3f2a"/>
      <path d="M22 57 H46 M60 57 H88 M30 65 H58 M72 65 H92" fill="none" stroke="#3f2215" stroke-width="3" stroke-linecap="round" opacity=".75"/>
      <!-- cheese -->
      <path d="M9 46 H107 L96 58 H22 Z" fill="#f2c230"/>
      <path d="M34 51 L38 57 M62 50 L66 58 M84 50 L88 56" fill="none" stroke="#d9a21c" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
      <!-- lettuce -->
      <path d="M8 40 Q16 33 24 40 Q32 33 40 40 Q48 33 56 40 Q64 33 72 40 Q80 33 88 40 Q96 33 104 40 L102 50 Q92 45 82 50 Q72 45 62 50 Q52 45 42 50 Q32 45 22 50 Q14 46 8 48 Z" fill="#62a548"/>
      <path d="M20 43 Q26 40 32 43 M56 43 Q62 40 68 43 M88 43 Q94 40 98 43" fill="none" stroke="#8ccb72" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
      <!-- top bun -->
      <path d="M10 38 Q12 11 58 11 Q104 11 106 38 Q84 44 58 44 Q32 44 10 38 Z" fill="#d99a4f"/>
      <path d="M18 33 Q25 15 49 13" fill="none" stroke="#f0bd76" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <path d="M22 38 Q58 44 94 38" fill="none" stroke="#b77933" stroke-width="2.5" opacity=".65"/>
      <!-- sesame -->
      <g fill="#f6e2b8">
        <ellipse cx="32" cy="27" rx="4" ry="2.2" transform="rotate(-25 32 27)"/>
        <ellipse cx="50" cy="20" rx="4" ry="2.2" transform="rotate(10 50 20)"/>
        <ellipse cx="70" cy="23" rx="4" ry="2.2" transform="rotate(-8 70 23)"/>
        <ellipse cx="86" cy="31" rx="4" ry="2.2" transform="rotate(28 86 31)"/>
        <ellipse cx="58" cy="33" rx="4" ry="2.2" transform="rotate(-18 58 33)"/>
      </g>`;
    return biteMask(s, 116, 96, [[96, 45, 23], [75, 50, 24], [52, 49, 25]], content);
  },

  icecream: (s) => {
    const content = `
      <!-- cone -->
      <path d="M24 58 H60 L45 108 Q43 113 41 108 Z" fill="#d9a05b"/>
      <path d="M31 67 L55 83 M49 60 L30 86 M43 82 L39 101 M55 61 L51 72" fill="none" stroke="#aa7538" stroke-width="2.5" stroke-linecap="round" opacity=".85"/>
      <path d="M28 62 H57" fill="none" stroke="#f0c182" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <!-- bottom scoop -->
      <path d="M20 52 Q17 36 34 33 Q44 26 58 34 Q68 46 62 58 Q54 64 46 59 Q38 65 30 59 Q23 59 20 52 Z" fill="#ef9aa8"/>
      <path d="M25 43 Q30 36 39 36" fill="none" stroke="#ffc4cf" stroke-width="4" stroke-linecap="round" opacity=".85"/>
      <path d="M28 58 Q31 66 34 60 Q37 67 41 61 Q45 67 48 60" fill="none" stroke="#ef9aa8" stroke-width="6" stroke-linecap="round"/>
      <!-- top scoop -->
      <path d="M29 35 Q26 18 42 13 Q59 11 65 27 Q68 36 59 39 Q52 43 46 39 Q38 42 34 38 Q30 38 29 35 Z" fill="#8ed0b4"/>
      <path d="M35 26 Q39 19 47 17" fill="none" stroke="#c1ead9" stroke-width="4" stroke-linecap="round" opacity=".85"/>
      <!-- cherry -->
      <path d="M47 14 Q48 6 53 5" fill="none" stroke="#6b4526" stroke-width="3" stroke-linecap="round"/>
      <circle cx="45" cy="12" r="7" fill="#d8403c"/>
      <circle cx="43" cy="10" r="2.2" fill="#ff9e97" opacity=".85"/>
      <!-- sprinkles -->
      <g stroke-linecap="round" stroke-width="2.5">
        <path d="M38 32 L42 31" stroke="#f2c230"/><path d="M52 30 L56 33" stroke="#d8403c"/>
        <path d="M46 24 L50 23" stroke="#ffffff" opacity=".8"/><path d="M33 50 L38 51" stroke="#f2c230"/>
      </g>`;
    return biteMask(s, 84, 114, [[52, 27, 16], [50, 49, 18], [45, 70, 15]], content);
  },

  /* ---------------- Nature ---------------- */

  tree: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- trunk -->
      <path d="M59 82 Q61 112 55 140 L48 149 H85 L79 140 Q72 112 75 82 Z" fill="#8a5a36"/>
      <path d="M62 88 Q63 114 59 141" fill="none" stroke="#ae784f" stroke-width="4" opacity=".85"/>
      <path d="M69 104 Q72 121 75 134" fill="none" stroke="#6d4528" stroke-width="3" opacity=".65"/>
      <!-- branches -->
      <path d="M61 96 Q48 86 41 78 M72 100 Q85 88 92 80" fill="none" stroke="#7b4e2e" stroke-width="6"/>
      <!-- canopy shadow layer -->
      <g fill="#336b40">
        <circle cx="41" cy="69" r="27"/><circle cx="93" cy="65" r="29"/><circle cx="66" cy="42" r="31"/><circle cx="99" cy="39" r="20"/><circle cx="35" cy="43" r="21"/>
      </g>
      <!-- canopy main layer -->
      <g fill="#43854f">
        <circle cx="40" cy="64" r="27"/><circle cx="92" cy="60" r="29"/><circle cx="65" cy="37" r="30"/><circle cx="98" cy="34" r="20"/><circle cx="34" cy="38" r="20"/>
      </g>
      <!-- highlights -->
      <g fill="none" stroke="#63a36d" stroke-width="4" opacity=".8">
        <path d="M44 27 Q56 16 72 18"/><path d="M28 46 Q34 37 44 35"/><path d="M86 38 Q97 36 106 43"/>
      </g>
      <!-- leafy bumps -->
      <g fill="#4b9057">
        <circle cx="57" cy="68" r="14"/><circle cx="79" cy="78" r="13"/><circle cx="75" cy="56" r="12"/>
      </g>
      <!-- apples on the tree -->
      <g fill="#d9483e">
        <circle cx="42" cy="56" r="5.5"/><circle cx="79" cy="40" r="5.5"/><circle cx="99" cy="68" r="5.5"/><circle cx="63" cy="80" r="5.5"/><circle cx="25" cy="72" r="5"/>
      </g>
      <g fill="#ff9b90">
        <circle cx="40.5" cy="54.5" r="1.6"/><circle cx="77.5" cy="38.5" r="1.6"/><circle cx="97.5" cy="66.5" r="1.6"/>
      </g>
    </g>`,

  rock: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- main boulder -->
      <path d="M10 76 L22 37 L43 15 L77 18 L100 43 L102 76 Z" fill="#68707a"/>
      <path d="M22 37 L43 15 L54 36 L38 58 Z" fill="#89929d"/>
      <path d="M54 36 L77 18 L100 43 L82 57 Z" fill="#78828d"/>
      <path d="M10 76 L22 37 L38 58 L24 76 Z" fill="#535b65"/>
      <path d="M38 58 L54 36 L82 57 L70 76 H24 Z" fill="#5e6772"/>
      <path d="M82 57 L100 43 L102 76 H70 Z" fill="#4b535d"/>
      <!-- cracks -->
      <path d="M54 36 L50 50 L58 58 M82 57 L76 64 L80 70" fill="none" stroke="#353b42" stroke-width="2.5"/>
      <!-- highlight -->
      <path d="M28 36 L43 21 L49 31" fill="none" stroke="#b0b9c3" stroke-width="3" opacity=".65"/>
      <!-- small stones -->
      <path d="M88 77 Q92 68 100 72 L104 80 H88 Z" fill="#7c8590"/>
      <path d="M4 80 Q8 73 15 76 L18 82 H4 Z" fill="#555e68"/>
    </g>`,

  star: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <polygon points="46,6 57,34 87,35 63,54 72,83 46,66 20,83 29,54 5,35 35,34" fill="#e0a92e"/>
      <polygon points="46,12 55,36 80,37 60,52 67,75 46,61 25,75 32,52 12,37 37,36" fill="#f2c33e"/>
      <polygon points="46,21 52,39 68,40 56,50 60,65 46,56 32,65 36,50 24,40 40,39" fill="#ffd766"/>
      <path d="M39 29 Q44 25 50 27" fill="none" stroke="#ffe9a8" stroke-width="3" opacity=".85"/>
      <path d="M21 14 V24 M16 19 H26" fill="none" stroke="#f2d98c" stroke-width="2" opacity=".85"/>
      <path d="M78 72 V80 M74 76 H82" fill="none" stroke="#f2d98c" stroke-width="2" opacity=".7"/>
    </g>`,

  moon: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- crescent -->
      <path d="M60 9 A39 39 0 1 0 89 69 A32 32 0 1 1 60 9 Z" fill="#ecd68d"/>
      <path d="M32 86 Q18 72 19 51" fill="none" stroke="#f8e9b5" stroke-width="4" opacity=".8"/>
      <path d="M60 9 A39 39 0 1 0 89 69 A32 32 0 1 1 60 9 Z" fill="#d4bb72" opacity=".25" transform="translate(2 2)"/>
      <!-- craters -->
      <circle cx="33" cy="34" r="5.5" fill="#cdb46a"/>
      <circle cx="42" cy="59" r="7.5" fill="#c8ae64"/>
      <circle cx="25" cy="53" r="3" fill="#d8bf75"/>
      <circle cx="47" cy="45" r="2.5" fill="#d8bf75"/>
      <circle cx="40" cy="57" r="2.2" fill="#bca25a" opacity=".7"/>
      <!-- stars -->
      <path d="M76 14 V24 M71 19 H81" fill="none" stroke="#e7eadf" stroke-width="2.5"/>
      <path d="M87 35 V41 M84 38 H90" fill="none" stroke="#e7eadf" stroke-width="2"/>
      <circle cx="79" cy="64" r="2" fill="#e7eadf"/>
    </g>`,

  sun: () => {
    let rays = '';
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const inner = i % 2 === 0 ? 31 : 33;
      const outer = i % 2 === 0 ? 48 : 43;
      rays += `<line x1="${(54 + Math.cos(a) * inner).toFixed(1)}" y1="${(54 + Math.sin(a) * inner).toFixed(1)}" x2="${(54 + Math.cos(a) * outer).toFixed(1)}" y2="${(54 + Math.sin(a) * outer).toFixed(1)}"/>`;
    }
    return `
    <g stroke-linejoin="round" stroke-linecap="round">
      <g stroke="#eeae2c" stroke-width="6.5">${rays}</g>
      <circle cx="54" cy="54" r="25" fill="#e8a52a"/>
      <circle cx="54" cy="54" r="22" fill="#f4bd3c"/>
      <circle cx="54" cy="54" r="15" fill="#ffd35f"/>
      <path d="M40 43 Q46 34 57 34" fill="none" stroke="#ffe6a0" stroke-width="4" opacity=".9"/>
      <path d="M44 60 Q54 68 66 58" fill="none" stroke="#e8a52a" stroke-width="3" opacity=".6"/>
    </g>`;
  },

  cloud: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- shadow body -->
      <g fill="#aab6c2">
        <circle cx="42" cy="52" r="25"/><circle cx="70" cy="38" r="29"/><circle cx="101" cy="51" r="25"/>
        <rect x="27" y="48" width="97" height="29" rx="14.5"/>
      </g>
      <!-- light body -->
      <g fill="#dfe5eb">
        <circle cx="42" cy="47" r="25"/><circle cx="70" cy="33" r="29"/><circle cx="101" cy="46" r="25"/>
        <rect x="27" y="43" width="97" height="28" rx="14"/>
      </g>
      <!-- highlights -->
      <path d="M40 34 Q48 25 59 23" fill="none" stroke="#ffffff" stroke-width="4" opacity=".85"/>
      <path d="M69 16 Q82 15 90 24" fill="none" stroke="#ffffff" stroke-width="4" opacity=".65"/>
      <path d="M104 34 Q110 37 114 43" fill="none" stroke="#ffffff" stroke-width="3.5" opacity=".55"/>
      <!-- underside -->
      <path d="M35 61 Q68 69 105 60" fill="none" stroke="#8f9cab" stroke-width="4" opacity=".55"/>
    </g>`,

  fire: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- outer flame -->
      <path d="M42 6 Q48 24 66 35 Q70 50 64 62 Q72 76 62 91 Q52 102 39 100 Q21 99 14 82 Q9 65 23 50 Q29 43 28 30 Q36 37 38 24 Q39 14 42 6 Z" fill="#e95e2c"/>
      <!-- glow on the left -->
      <path d="M23 51 Q12 66 18 82 Q23 95 34 97" fill="none" stroke="#ff8c42" stroke-width="4" opacity=".75"/>
      <!-- middle flame -->
      <path d="M42 37 Q48 48 57 57 Q61 68 55 82 Q50 93 39 93 Q27 92 24 80 Q21 66 34 55 Q35 46 42 37 Z" fill="#f5a92f"/>
      <!-- inner flame -->
      <path d="M42 58 Q48 66 49 77 Q49 89 39 90 Q31 89 30 79 Q30 69 42 58 Z" fill="#ffe08a"/>
      <path d="M40 72 Q44 78 42 85 Q38 87 36 82 Q35 77 40 72 Z" fill="#fff6d2"/>
      <!-- embers -->
      <circle cx="24" cy="24" r="3" fill="#f5a92f"/>
      <circle cx="67" cy="19" r="2.5" fill="#e95e2c"/>
      <circle cx="72" cy="36" r="2" fill="#f5a92f"/>
      <circle cx="10" cy="43" r="2" fill="#ffb347"/>
    </g>`,

  /* ---------------- Things ---------------- */

  chair: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- back legs and backrest posts -->
      <path d="M31 52 L22 10 M25 61 L15 107" fill="none" stroke="#7e4d2a" stroke-width="8"/>
      <path d="M61 52 L54 10" fill="none" stroke="#9a6036" stroke-width="8"/>
      <path d="M26 10 H58" fill="none" stroke="#b47442" stroke-width="9"/>
      <path d="M29 27 H57" fill="none" stroke="#9a6036" stroke-width="7"/>
      <path d="M32 44 H59" fill="none" stroke="#9a6036" stroke-width="7"/>
      <!-- front legs -->
      <path d="M67 61 L71 108 M63 55 L68 68" fill="none" stroke="#b47442" stroke-width="8"/>
      <!-- seat -->
      <path d="M18 51 Q18 47 23 47 H72 Q77 47 77 52 L75 61 H20 Q16 61 17 56 Z" fill="#c08049"/>
      <path d="M23 51 H71" fill="none" stroke="#e0a36a" stroke-width="3" opacity=".85"/>
      <path d="M20 58 H74" fill="none" stroke="#8a552f" stroke-width="3" opacity=".7"/>
      <!-- stretcher -->
      <path d="M21 86 H68" fill="none" stroke="#8a552f" stroke-width="4"/>
      <!-- highlight -->
      <path d="M28 13 H48" fill="none" stroke="#d99b64" stroke-width="3" opacity=".85"/>
    </g>`,

  table: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- back legs -->
      <path d="M34 44 L30 82 M102 44 L106 82" fill="none" stroke="#6b3e22" stroke-width="9"/>
      <!-- stretcher -->
      <path d="M31 68 H105" fill="none" stroke="#7d4a29" stroke-width="5"/>
      <!-- apron -->
      <rect x="24" y="38" width="90" height="11" rx="2" fill="#8c562f"/>
      <!-- table top -->
      <rect x="8" y="27" width="122" height="14" rx="4" fill="#bd7c47"/>
      <path d="M16 31 H121" fill="none" stroke="#e0a66d" stroke-width="3" opacity=".85"/>
      <path d="M13 38 H126" fill="none" stroke="#8e592f" stroke-width="3" opacity=".7"/>
      <!-- front legs -->
      <path d="M27 48 L20 86 M111 48 L118 86" fill="none" stroke="#a4683b" stroke-width="9"/>
    </g>`,

  door: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- frame -->
      <rect x="8" y="5" width="74" height="124" rx="5" fill="#76502e"/>
      <rect x="15" y="12" width="60" height="117" rx="3" fill="#17120d"/>
      <!-- warm light behind the door -->
      <path d="M21 24 H69 V119 H21 Z" fill="#3b2c1b" opacity=".7"/>
      <!-- panel swings away from the opening -->
      <g class="door-panel">
        <rect x="17" y="14" width="56" height="114" rx="3" fill="#b27c47"/>
        <rect x="17" y="14" width="11" height="114" fill="#c99259" opacity=".75"/>
        <rect x="33" y="25" width="31" height="40" rx="3" fill="#996638"/>
        <rect x="33" y="76" width="31" height="40" rx="3" fill="#996638"/>
        <path d="M38 30 H59 M38 81 H59" fill="none" stroke="#d19c65" stroke-width="2.5" opacity=".65"/>
        <circle cx="64" cy="72" r="4.5" fill="#e8c15a"/>
        <circle cx="64" cy="72" r="1.7" fill="#8e6c22"/>
        <path d="M22 23 V36 M22 108 V119" fill="none" stroke="#6f4727" stroke-width="3"/>
      </g>
      <!-- threshold -->
      <path d="M8 125 H84 V131 H8 Z" fill="#8d623b"/>
      <path d="M12 127 H80" fill="none" stroke="#c2915f" stroke-width="2" opacity=".7"/>
    </g>`,

  ball: (s) => {
    const clip = `ball-clip-${safeId(s.uid)}`;
    return `
    <defs><clipPath id="${clip}"><circle cx="49" cy="49" r="42"/></clipPath></defs>
    <g stroke-linejoin="round" stroke-linecap="round">
      <circle cx="49" cy="49" r="42" fill="#ece7db"/>
      <g clip-path="url(#${clip})">
        <!-- stripes -->
        <path d="M49 4 Q20 28 22 52 Q24 77 49 94 L49 82 Q36 68 35 52 Q34 32 49 17 Z" fill="#2e9a99"/>
        <path d="M49 3 Q76 28 75 52 Q74 76 49 95 L49 82 Q63 68 64 52 Q64 32 49 16 Z" fill="#d94c43"/>
        <path d="M15 4 Q4 30 6 48 Q8 72 29 92 L22 93 Q-2 70 2 40 Q4 15 15 4 Z" fill="#e3ad3d"/>
        <path d="M49 4 Q48 26 49 50 Q49 72 49 94 L49 82 Q57 67 57 50 Q57 29 49 16 Z" fill="#f5f1e6"/>
        <!-- subtle seams -->
        <path d="M33 40 Q49 46 65 40 M33 60 Q49 54 65 60" fill="none" stroke="#c9c2b2" stroke-width="2" opacity=".6"/>
      </g>
      <!-- highlight and rim -->
      <ellipse cx="34" cy="28" rx="13" ry="7" fill="#ffffff" opacity=".33" transform="rotate(-32 34 28)"/>
      <circle cx="49" cy="49" r="42" fill="none" stroke="#1a1c1f" stroke-width="3"/>
      <path d="M21 70 Q34 86 55 89" fill="none" stroke="#1a1c1f" stroke-width="4" opacity=".25"/>
      <circle cx="49" cy="49" r="4" fill="#d9d2c4" opacity=".9"/>
    </g>`;
  },

  dice: (s) => {
    const face = Math.min(6, Math.max(1, s.face || 5));
    const spots = {
      1: ['c'],
      2: ['tl', 'br'],
      3: ['tl', 'c', 'br'],
      4: ['tl', 'tr', 'bl', 'br'],
      5: ['tl', 'tr', 'c', 'bl', 'br'],
      6: ['tl', 'ml', 'bl', 'tr', 'mr', 'br'],
    }[face];
    const pos = { tl: [28, 28], tr: [64, 28], c: [46, 46], bl: [28, 64], br: [64, 64], ml: [28, 46], mr: [64, 46] };
    const pips = spots.map((k) => `<circle cx="${pos[k][0]}" cy="${pos[k][1]}" r="6.4" fill="${face === 1 ? '#c53c33' : '#1c2025'}"/>`).join('');
    return `
    <g stroke-linejoin="round" stroke-linecap="round">
      <rect x="10" y="12" width="72" height="72" rx="15" fill="#b9b4a8"/>
      <rect x="9" y="8" width="72" height="72" rx="15" fill="#efede6"/>
      <path d="M18 15 H36" fill="none" stroke="#ffffff" stroke-width="3.5" opacity=".9"/>
      <path d="M15 73 Q46 81 76 72" fill="none" stroke="#cfcabd" stroke-width="3" opacity=".8"/>
      ${pips}
    </g>`;
  },

  chest: () => `
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- lid (animated) -->
      <g class="chest-lid">
        <path d="M11 49 Q13 18 57 15 Q101 18 103 49 Z" fill="#b47b44"/>
        <path d="M20 40 Q25 24 44 19" fill="none" stroke="#dca468" stroke-width="3.5" opacity=".85"/>
        <path d="M27 49 Q28 27 42 17 L49 16 Q36 27 35 49 Z" fill="#d3a43f"/>
        <path d="M68 49 Q73 26 87 18 L80 17 Q66 26 62 49 Z" fill="#d3a43f"/>
        <path d="M54 49 Q54 30 58 15 Q61 30 60 49 Z" fill="#8f5d33" opacity=".5"/>
      </g>
      <!-- base -->
      <rect x="12" y="47" width="88" height="43" rx="6" fill="#9a6637"/>
      <path d="M22 49 H94" fill="none" stroke="#bf8854" stroke-width="3" opacity=".8"/>
      <path d="M16 68 H98" fill="none" stroke="#7a4d29" stroke-width="2.5" opacity=".85"/>
      <path d="M16 84 H98" fill="none" stroke="#7a4d29" stroke-width="2.5" opacity=".6"/>
      <path d="M40 50 Q38 69 42 88 M72 50 Q74 69 70 88" fill="none" stroke="#815128" stroke-width="2.5" opacity=".7"/>
      <!-- metal bands -->
      <path d="M25 48 H35 V89 H25 Z" fill="#d3a43f"/>
      <path d="M77 48 H87 V89 H77 Z" fill="#d3a43f"/>
      <path d="M27 51 V86 M79 51 V86" fill="none" stroke="#f0ca6e" stroke-width="2.2" opacity=".8"/>
      <!-- corner caps -->
      <path d="M12 48 H22 V57 Q15 57 12 55 Z" fill="#d3a43f"/>
      <path d="M100 48 H90 V57 Q97 57 100 55 Z" fill="#d3a43f"/>
      <path d="M12 89 V81 Q15 81 20 83 V89 Z" fill="#d3a43f"/>
      <path d="M100 89 V81 Q97 81 92 83 V89 Z" fill="#d3a43f"/>
      <!-- lock -->
      <rect x="50" y="42" width="14" height="19" rx="3.5" fill="#e2b650"/>
      <circle cx="57" cy="50" r="2.8" fill="#3a2817"/>
      <path d="M57 52 V56" fill="none" stroke="#3a2817" stroke-width="2.8"/>
    </g>`,
};

export function renderArt(type, state = {}) {
  const draw = ART[type];
  return draw ? draw(state) : '';
}

export { ART };
