/**
 * SVG Bonding Schematic & Activation-Energy Mini-Curve Renderer.
 * Uses CSS variables so both Archival Lab Paper and Darkroom Bench themes
 * stay cohesive and high-contrast.
 */

import { escapeHtml } from '../utils/format.js';

export function renderBondDiagram(prediction) {
  const mode = prediction.bondDiagram || 'unknown';
  const aSym = escapeHtml(prediction.specA?.formula || 'A');
  const bSym = escapeHtml(prediction.specB?.formula || 'B');
  const dEN = typeof prediction.deltaEN === 'number' ? prediction.deltaEN : null;

  switch (mode) {
    case 'ionic':
      return `
        <svg viewBox="0 0 420 190" role="img" aria-label="Ionic bond diagram showing electron transfer from ${aSym} to ${bSym}">
          <defs>
            <marker id="arr-bond" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L10 5 L0 9 z" fill="var(--accent-bond)" />
            </marker>
          </defs>
          <text x="210" y="24" text-anchor="middle" fill="var(--ink-etched)" font-family="var(--font-mono)" font-size="10.5" letter-spacing="1.2">ELECTRON TRANSFER · ELECTROSTATIC LATTICE</text>

          <!-- Electron transfer arc -->
          <path d="M 145 78 Q 210 34 272 78" fill="none" stroke="var(--accent-bond)" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-bond)" />
          <circle cx="210" cy="56" r="6" fill="var(--accent-bond)" />
          <text x="210" y="59.5" text-anchor="middle" fill="var(--bg-page)" font-family="var(--font-mono)" font-size="8.5" font-weight="700">e⁻</text>

          <!-- Left Cation -->
          <circle cx="122" cy="108" r="34" fill="var(--accent-ionic-soft)" stroke="var(--accent-ionic)" stroke-width="1.8" />
          <text x="122" y="114" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-mono)" font-size="18" font-weight="600">${aSym}</text>
          <rect x="140" y="70" width="22" height="19" rx="9.5" fill="var(--bg-elevated)" stroke="var(--accent-ionic)" stroke-width="1.3" />
          <text x="151" y="83" text-anchor="middle" fill="var(--accent-ionic)" font-family="var(--font-mono)" font-size="11" font-weight="600">+</text>

          <!-- Attraction dashed link -->
          <line x1="164" y1="108" x2="256" y2="108" stroke="var(--border-strong)" stroke-width="1.4" stroke-dasharray="4 4" />
          <text x="210" y="126" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="9.5">Coulombic pull</text>

          <!-- Right Anion -->
          <circle cx="298" cy="108" r="42" fill="var(--accent-bond-soft)" stroke="var(--accent-bond)" stroke-width="1.8" />
          <text x="298" y="114" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-mono)" font-size="18" font-weight="600">${bSym}</text>
          <rect x="322" y="64" width="22" height="19" rx="9.5" fill="var(--bg-elevated)" stroke="var(--accent-bond)" stroke-width="1.3" />
          <text x="333" y="77" text-anchor="middle" fill="var(--accent-bond)" font-family="var(--font-mono)" font-size="12" font-weight="600">−</text>

          <!-- Outer valence octet dots on anion -->
          <circle cx="298" cy="66" r="2.8" fill="var(--accent-bond)" />
          <circle cx="298" cy="150" r="2.8" fill="var(--accent-bond)" />
          <circle cx="256" cy="108" r="2.8" fill="var(--accent-bond)" />
          <circle cx="340" cy="108" r="2.8" fill="var(--accent-bond)" />

          <text x="210" y="176" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">Cation loses valence e⁻ · Anion completes octet${dEN !== null ? ` · ΔEN = ${dEN.toFixed(2)}` : ''}</text>
        </svg>
      `;

    case 'covalent': {
      const isPolar = dEN !== null && dEN >= 0.4;
      return `
        <svg viewBox="0 0 420 190" role="img" aria-label="Covalent bond diagram showing shared electron pair between ${aSym} and ${bSym}">
          <text x="210" y="24" text-anchor="middle" fill="var(--ink-etched)" font-family="var(--font-mono)" font-size="10.5" letter-spacing="1.2">${isPolar ? 'POLAR COVALENT · UNEQUAL SHARING' : 'COVALENT · SHARED ELECTRON PAIR'}</text>

          <!-- Overlapping valence clouds -->
          <circle cx="166" cy="106" r="52" fill="var(--accent-covalent-soft)" stroke="var(--accent-covalent)" stroke-width="1.6" />
          <circle cx="254" cy="106" r="52" fill="var(--accent-ionic-soft)" stroke="var(--accent-bond)" stroke-width="1.6" />

          <!-- Shared pair electrons (shifted slightly if polar) -->
          <circle cx="${isPolar ? 218 : 210}" cy="96" r="4.8" fill="var(--accent-bond)" />
          <circle cx="${isPolar ? 218 : 210}" cy="116" r="4.8" fill="var(--accent-bond)" />
          <line x1="${isPolar ? 218 : 210}" y1="86" x2="${isPolar ? 218 : 210}" y2="126" stroke="var(--accent-bond)" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="2 2" />

          <!-- Atom labels -->
          <text x="148" y="112" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-mono)" font-size="18" font-weight="600">${aSym}</text>
          <text x="272" y="112" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-mono)" font-size="18" font-weight="600">${bSym}</text>

          ${isPolar ? `
            <text x="148" y="72" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="11.5">δ+</text>
            <text x="272" y="72" text-anchor="middle" fill="var(--accent-bond)" font-family="var(--font-mono)" font-size="11.5">δ−</text>
          ` : ''}

          <text x="210" y="176" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">${isPolar ? 'Electron density pulls toward higher χ atom' : 'Bonding electron pair shared in overlapping region'}${dEN !== null ? ` · ΔEN = ${dEN.toFixed(2)}` : ''}</text>
        </svg>
      `;
    }

    case 'metallic':
      return `
        <svg viewBox="0 0 420 190" role="img" aria-label="Metallic bonding electron-sea lattice diagram">
          <text x="210" y="24" text-anchor="middle" fill="var(--ink-etched)" font-family="var(--font-mono)" font-size="10.5" letter-spacing="1.2">METALLIC LATTICE · DELOCALIZED ELECTRON SEA</text>
          <rect x="64" y="46" width="292" height="110" rx="12" fill="var(--accent-metallic-soft)" stroke="var(--accent-metallic)" stroke-width="1.5" stroke-dasharray="6 4" />
          ${[112, 178, 244, 310].map((cx) =>
            [79, 125].map((cy) => `
              <circle cx="${cx}" cy="${cy}" r="14" fill="var(--bg-elevated)" stroke="var(--accent-metallic)" stroke-width="1.5" />
              <text x="${cx}" y="${cy + 4.5}" text-anchor="middle" fill="var(--accent-metallic)" font-family="var(--font-mono)" font-size="11" font-weight="600">+</text>
            `).join('')
          ).join('')}
          ${[[86,62],[145,58],[211,64],[277,58],[336,62],[145,102],[211,102],[277,102],[92,142],[211,146],[330,142]].map(([x, y]) =>
            `<circle cx="${x}" cy="${y}" r="3" fill="var(--accent-bond)" />`
          ).join('')}
          <text x="210" y="176" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">Positive metal cores immersed in mobile valence electrons (e⁻)</text>
        </svg>
      `;

    case 'acid-base':
      return `
        <svg viewBox="0 0 420 190" role="img" aria-label="Acid-base proton transfer diagram">
          <defs>
            <marker id="arr-h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L10 5 L0 9 z" fill="var(--accent-acidbase)" />
            </marker>
          </defs>
          <text x="210" y="24" text-anchor="middle" fill="var(--ink-etched)" font-family="var(--font-mono)" font-size="10.5" letter-spacing="1.2">BRØNSTED–LOWRY PROTON TRANSFER</text>
          <path d="M 150 76 Q 210 38 270 76" fill="none" stroke="var(--accent-acidbase)" stroke-width="2" marker-end="url(#arr-h)" />
          <rect x="195" y="42" width="30" height="19" rx="9.5" fill="var(--bg-elevated)" stroke="var(--accent-acidbase)" stroke-width="1.3" />
          <text x="210" y="55" text-anchor="middle" fill="var(--accent-acidbase)" font-family="var(--font-mono)" font-size="10.5" font-weight="600">H+</text>
          <rect x="78" y="84" width="102" height="54" rx="10" fill="var(--accent-acidbase-soft)" stroke="var(--accent-acidbase)" stroke-width="1.6" />
          <text x="129" y="109" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-mono)" font-size="14" font-weight="600">${aSym}</text>
          <text x="129" y="126" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="9">PROTON DONOR</text>
          <rect x="240" y="84" width="102" height="54" rx="10" fill="var(--accent-bond-soft)" stroke="var(--accent-bond)" stroke-width="1.6" />
          <text x="291" y="109" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-mono)" font-size="14" font-weight="600">${bSym}</text>
          <text x="291" y="126" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="9">PROTON ACCEPTOR</text>
          <text x="210" y="176" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">Acid transfers H⁺ to base forming conjugate pair / water</text>
        </svg>
      `;

    case 'precipitation':
      return `
        <svg viewBox="0 0 420 190" role="img" aria-label="Precipitation diagram showing insoluble solid settling out of aqueous solution">
          <text x="210" y="24" text-anchor="middle" fill="var(--ink-etched)" font-family="var(--font-mono)" font-size="10.5" letter-spacing="1.2">AQUEOUS DOUBLE DISPLACEMENT · PRECIPITATION</text>
          <!-- Glass beaker outline -->
          <path d="M 140 46 L 140 144 Q 140 156 152 156 L 268 156 Q 280 156 280 144 L 280 46" fill="none" stroke="var(--border-strong)" stroke-width="2" />
          <!-- Aqueous fluid -->
          <rect x="142" y="72" width="136" height="82" rx="6" fill="var(--accent-ionic-soft)" />
          <!-- Stippled insoluble precipitate layer -->
          <path d="M 142 126 Q 178 121 210 127 Q 242 132 278 125 L 278 144 Q 278 154 268 154 L 152 154 Q 142 154 142 144 Z" fill="url(#stipple-ppt)" stroke="var(--accent-ppt)" stroke-width="1.2" />
          <text x="210" y="144" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-mono)" font-size="11.5" font-weight="600">${escapeHtml(prediction.precipitate || 'Solid')}↓ (s)</text>
          <!-- Floating spectator ions -->
          <text x="172" y="96" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">ion+(aq)</text>
          <text x="246" y="106" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">ion−(aq)</text>
          <text x="210" y="176" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">Insoluble lattice settles as solid; spectators stay dissolved</text>
        </svg>
      `;

    case 'redox':
      return `
        <svg viewBox="0 0 420 190" role="img" aria-label="Redox electron flow diagram">
          <defs>
            <marker id="arr-rx" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L10 5 L0 9 z" fill="var(--accent-redox)" />
            </marker>
          </defs>
          <text x="210" y="24" text-anchor="middle" fill="var(--ink-etched)" font-family="var(--font-mono)" font-size="10.5" letter-spacing="1.2">OXIDATION–REDUCTION (ELECTRON FLOW)</text>
          <path d="M 148 76 Q 210 38 272 76" fill="none" stroke="var(--accent-redox)" stroke-width="2" marker-end="url(#arr-rx)" />
          <text x="210" y="52" text-anchor="middle" fill="var(--accent-redox)" font-family="var(--font-mono)" font-size="10.5" font-weight="600">e⁻ transfer</text>
          <circle cx="126" cy="108" r="36" fill="var(--accent-redox-soft)" stroke="var(--accent-redox)" stroke-width="1.6" />
          <text x="126" y="106" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-mono)" font-size="14" font-weight="600">${aSym}</text>
          <text x="126" y="122" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="8.5">OXIDIZED</text>
          <circle cx="294" cy="108" r="36" fill="var(--accent-bond-soft)" stroke="var(--accent-bond)" stroke-width="1.6" />
          <text x="294" y="106" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-mono)" font-size="14" font-weight="600">${bSym}</text>
          <text x="294" y="122" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="8.5">REDUCED</text>
          <text x="210" y="176" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">Reducing agent loses e⁻ · Oxidizing agent gains e⁻</text>
        </svg>
      `;

    case 'hazard':
      return `
        <svg viewBox="0 0 420 190" role="img" aria-label="Hazard warning diagram for unsafe mixture">
          <text x="210" y="24" text-anchor="middle" fill="var(--accent-hazard)" font-family="var(--font-mono)" font-size="10.5" letter-spacing="1.2" font-weight="600">HAZARDOUS REACTION · DO NOT MIX</text>
          <rect x="78" y="46" width="264" height="110" rx="12" fill="url(#hatch-hazard)" stroke="var(--accent-hazard-border)" stroke-width="1.8" />
          <polygon points="210,60 238,108 182,108" fill="var(--bg-elevated)" stroke="var(--accent-hazard)" stroke-width="2" />
          <text x="210" y="101" text-anchor="middle" fill="var(--accent-hazard)" font-family="var(--font-mono)" font-size="22" font-weight="700">!</text>
          <rect x="108" y="118" width="204" height="24" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-hazard-border)" stroke-width="1" />
          <text x="210" y="134" text-anchor="middle" fill="var(--accent-hazard)" font-family="var(--font-mono)" font-size="10.5" font-weight="600">${escapeHtml(prediction.hazard?.gasReleased || 'Toxic / Hazardous Byproduct')}</text>
          <text x="210" y="176" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">Keep separate · Consult official SDS before handling</text>
        </svg>
      `;

    case 'inert':
      return `
        <svg viewBox="0 0 420 190" role="img" aria-label="No reaction or phase separation diagram">
          <text x="210" y="24" text-anchor="middle" fill="var(--ink-etched)" font-family="var(--font-mono)" font-size="10.5" letter-spacing="1.2">NO CHEMICAL BONDING AT STP</text>
          <circle cx="132" cy="104" r="34" fill="var(--accent-inert-soft)" stroke="var(--accent-inert)" stroke-width="1.6" stroke-dasharray="5 3" />
          <text x="132" y="109" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-mono)" font-size="13.5" font-weight="600">${aSym}</text>
          <line x1="202" y1="68" x2="202" y2="140" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="3 4" />
          <line x1="218" y1="68" x2="218" y2="140" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="3 4" />
          <circle cx="288" cy="104" r="34" fill="var(--accent-inert-soft)" stroke="var(--accent-inert)" stroke-width="1.6" stroke-dasharray="5 3" />
          <text x="288" y="109" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-mono)" font-size="13.5" font-weight="600">${bSym}</text>
          <text x="210" y="176" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">Kinetic barrier, closed shell, or polarity mismatch prevents reaction</text>
        </svg>
      `;

    default:
      return `
        <svg viewBox="0 0 420 190" role="img" aria-label="Unverified pair schematic">
          <text x="210" y="24" text-anchor="middle" fill="var(--ink-etched)" font-family="var(--font-mono)" font-size="10.5" letter-spacing="1.2">UNVERIFIED PAIR · NO RELIABLE MODEL</text>
          <rect x="96" y="54" width="228" height="94" rx="12" fill="var(--bg-surface-alt)" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="6 5" />
          <text x="210" y="98" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="22" font-weight="600">?</text>
          <text x="210" y="124" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10.5">${aSym} + ${bSym}</text>
          <text x="210" y="176" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">Requires experimental data or literature verification</text>
        </svg>
      `;
  }
}

export function renderEnergyCurve(profile) {
  if (!profile) {
    return `
      <svg viewBox="0 0 420 190" role="img" aria-label="No energy profile available">
        <text x="210" y="96" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="12">Energy curve unavailable for unverified pair</text>
      </svg>
    `;
  }

  const rY = 104;
  const eaHeight = Math.max(18, (profile.ea || 0.35) * 64);
  const peakY = Math.max(36, rY - eaHeight);
  const pY = Math.min(150, Math.max(54, rY - (profile.dh || 0) * 58));

  const path = `M 56 ${rY} L 122 ${rY} C 165 ${rY}, 182 ${peakY}, 214 ${peakY} C 248 ${peakY}, 266 ${pY}, 310 ${pY} L 368 ${pY}`;
  const curveColor = profile.type === 'inert' ? 'var(--accent-inert)' : profile.type === 'endothermic' ? 'var(--accent-ionic)' : 'var(--accent-bond)';

  return `
    <svg viewBox="0 0 420 190" role="img" aria-label="Qualitative reaction energy diagram showing activation energy and enthalpy change">
      <!-- Axes -->
      <line x1="48" y1="30" x2="48" y2="160" stroke="var(--border-strong)" stroke-width="1.4" />
      <line x1="48" y1="160" x2="386" y2="160" stroke="var(--border-strong)" stroke-width="1.4" />
      <text x="38" y="98" text-anchor="end" fill="var(--ink-etched)" font-family="var(--font-mono)" font-size="9.5" transform="rotate(-90 38 98)">E</text>
      <text x="217" y="178" text-anchor="middle" fill="var(--ink-etched)" font-family="var(--font-mono)" font-size="9.5" letter-spacing="0.8">REACTION COORDINATE →</text>

      <!-- Reference dashed line -->
      <line x1="122" y1="${rY}" x2="320" y2="${rY}" stroke="var(--border-rule)" stroke-width="1" stroke-dasharray="4 4" />

      <!-- Energy curve -->
      <path d="${path}" fill="none" stroke="${curveColor}" stroke-width="2.5" stroke-linecap="round" />

      <!-- Ea marker -->
      <line x1="214" y1="${rY}" x2="214" y2="${peakY + 3}" stroke="var(--accent-warn)" stroke-width="1.3" stroke-dasharray="3 2" />
      <text x="220" y="${(rY + peakY) / 2 + 3}" fill="var(--accent-warn)" font-family="var(--font-mono)" font-size="9.5">Ea</text>

      <!-- Labels -->
      <text x="89" y="${rY - 8}" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="9.5">Reactants</text>
      <text x="339" y="${pY - 8}" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="9.5">Products</text>

      <!-- ΔH label -->
      <text x="372" y="${(rY + pY) / 2 + 3}" text-anchor="end" fill="${curveColor}" font-family="var(--font-mono)" font-size="9.5" font-weight="600">
        ${profile.type === 'exothermic' ? 'ΔH < 0' : profile.type === 'endothermic' ? 'ΔH > 0' : 'ΔH ≈ 0'}
      </text>
    </svg>
  `;
}
