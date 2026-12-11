
export default {

  eyebrow: 'M3M Noida · The Cullinan 94',
  title: '4D BIM Progress',
  stageHeading: false,
  loadingText: 'Loading the structural model…',
  loadingSub: 'Towers A1–D2, podium and substructure (Revit exports of 26 Nov 2026)',

  logos: [
    { light: '/brand/visilean-light.png', dark: '/brand/visilean-dark.png', alt: 'VisiLean — Construction, simplified', height: 36 },
    { light: '/brand/m3m-light.png', dark: '/brand/m3m-dark.png', alt: 'M3M', height: 32 },
  ],

  favicon: '/brand/visilean-icon.png',

  refreshUrl: '/api/refresh',

  themeKey: 'm3m-theme',
  defaultTheme: 'light',
  speedKey: 'm3m-play-speed',
  sidebarKey: 'm3m-sidebar',
  timeline: 'dock',

  modelUrl: '/api/model',
  packsBase: '/models',

  towers: [
    { id: 'TA1', name: 'Tower A1', short: 'A1', pack: 'm3m-site-ta1', wing: 'TA1' },
    { id: 'TA2', name: 'Tower A2', short: 'A2', pack: 'm3m-site-ta2', wing: 'TA2' },
    { id: 'TB', name: 'Tower B', short: 'B', pack: 'm3m-site-tb', wing: 'TB' },
    { id: 'TC1', name: 'Tower C1', short: 'C1', pack: 'm3m-site-tc1', wing: 'TC1' },
    { id: 'TC2', name: 'Tower C2', short: 'C2', pack: 'm3m-site-tc2', wing: 'TC2' },
    { id: 'TD1', name: 'Tower D1', short: 'D1', pack: 'm3m-site-td1', wing: 'TD1' },
    { id: 'TD2', name: 'Tower D2', short: 'D2', pack: 'm3m-site-td2', wing: 'TD2' },
    { id: 'NTA_RETAIL', name: 'NTA Retail', short: 'NTA Retail', pack: 'm3m-site-nta-retail', wing: 'NTA_RETAIL' },
    { id: 'NTA_MALL', name: 'NTA Mall', short: 'NTA Mall', pack: 'm3m-site-nta-mall', wing: 'NTA_MALL' },
    { id: 'NTA_MLCP', name: 'NTA Multi-Level Car Park', short: 'MLCP', pack: 'm3m-site-nta-mlcp', wing: 'NTA_MLCP' },
    { id: 'NTA_NONRETAIL', name: 'NTA Non-Retail', short: 'Non-Retail', pack: 'm3m-site-nta-nonretail', wing: 'NTA_NONRETAIL' },
    { id: 'OTHER', name: 'Perimeter walls', short: 'Perimeter', pack: 'm3m-site-perimeter', wing: 'PERIMETER' },
  ],

  storeyOffset: 1,

  tradeCategories: [
    [/column\s+(reinforcement|shuttering|rcc)/i, ['WALL', 'COLUMN']],
    [/slab\s+(reinforcement|panelling|shuttering|rcc)/i, ['SLAB', 'BEAM', 'STAIR']],
    [/^staircase$|stair/i, ['STAIR']],
    [/masonry|blockwork/i, ['WALL']],
    [/retaining wall|skin wall|d-?wall/i, ['WALL']],
    [/raft|footing|pile/i, ['FOUNDATION', 'SLAB', 'WALL', 'COLUMN']],
    [/pcc|grade slab|earthwork/i, ['FOUNDATION', 'SLAB']],
    [/^(4[24]\. )?external (painting|rendering)|external metal facade/i, ['WALL', 'COLUMN']],
    [/aluminium door|glass fixing|glass railing frame|glazing internal/i, ['WALL', 'COLUMN']],
    [/glazing|fa[cç]ade|bridge works/i, ['WALL', 'COLUMN', 'SLAB', 'BEAM', 'STAIR', 'OTHER']],
    [/plaster|putty|whitewash|wall tile|wall finishes|wall panelling|wall cladding|stone cladding|lift facia|final painting/i, ['WALL', 'COLUMN']],
    [/flooring|tiling|\bips\b|waterproofing|false ceiling/i, ['SLAB']],
    [/^(\d+\. )?finishes$/i, ['WALL', 'COLUMN', 'SLAB']],
  ],

  faces: {
    enabled: true,
    sides: { '-Z': 'North', '+X': 'East', '+Z': 'South', '-X': 'West' },
    skinTrades: /aluminium door|glass fixing/i,
    notSkinTrades: /glass railing frame|glazing internal/i,
    ofTask: (loc) => {
      const m = String(loc || '').match(/\b(north|east|south|west) face\b/i);
      return m ? m[1][0].toUpperCase() + m[1].slice(1).toLowerCase() : null;
    },
  },

  parts: {
    enabled: true,
    ofTask: (loc, structureId) => {
      const s = String(loc || '');
      const f = structureId === 'NTA_RETAIL' && s.match(/\bFingers?\s*(\d)\b/i);
      if (f) return [`F${f[1]}`];
      const POURS = false;
      if (!POURS || /^\s*GC\d/i.test(s)) return [];
      const m = s.match(/\(\s*Pour\s*([^)]*)\)/i);
      if (!m) return [];
      const keys = [];
      let lastNum = false;
      for (const raw of m[1].split('&')) {
        const tok = raw.trim();
        const num = tok.match(/^(\d+)\s*[a-z]?\b/i);
        if (num) { keys.push(String(Number(num[1]))); lastNum = true; continue; }
        if (/^[ab]$/i.test(tok) && lastNum) continue;
        lastNum = false;
        if (/^[A-Z]$/i.test(tok)) keys.push(structureId === 'NTA_NONRETAIL' ? `NR ${tok.toUpperCase()}` : tok.toUpperCase());
      }
      return keys;
    },
    label: (k) => (/^F\d$/.test(k) ? `Finger ${k.slice(1)}` : `Pour ${k.replace(/^NR /, '')}`),
  },

  completeOnlyWhenAll: true,

  view: { bearing: 90, elevation: 25, sweep: 0 },

  initialTowers: ['TA1', 'TA2', 'TB', 'TC1', 'TC2', 'TD1', 'TD2', 'NTA_RETAIL', 'NTA_MALL', 'NTA_MLCP', 'NTA_NONRETAIL', 'OTHER'],
  initialView: 'baseline',
  viewLabels: { baseline: 'vs Baseline (AOP)' },

  towerSelect: 'single',
  captions: { chips: ['TA1', 'TA2', 'TB', 'TC1', 'TC2', 'TD1', 'TD2'], compactAbove: 5,
    gap: 26, strongLeaders: true, hideHidden: false,
    blocks: [['TC1', 'TC2']] },
  ladderTicks: 7,
  ladderFrom: 'TA1',
  levelSelect: 'single',
  tradeSelect: 'single',
  levelGroups: [
    { name: 'Sub-structure', match: /^(Foundation|Raft|Basement|Lower Ground|LGF)\b/i },
    { name: 'Podium', match: /^Ground Floor|Podium/i },
    { name: 'Club & Service', match: /^(Club|Service Floor)\b/i },
    { name: 'Residential floors', match: /^\d+(st|nd|rd|th)\s+Floor/i },
    { name: 'Terrace', match: /Terrace|Roof|Mumty|Machine/i },
  ],
  actsModelOnly: true,
  initialGroup: 'STRUCTURE',
  hiddenGroups: ['EXTDEV', 'NONCON', 'POSTCON', 'OTHERS', 'CONTINGENCY', 'ESCALATION'],
  compareLayer: { styles: ['lines'], style: 'lines', beltMinFloors: 15, panel: true },
};
