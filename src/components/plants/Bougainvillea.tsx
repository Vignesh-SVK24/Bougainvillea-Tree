import React, { useId } from 'react';
import type { PlantDepth } from './PalmFrond';

export type BractTone = 'magenta' | 'pink' | 'softPink' | 'purple' | 'coral';

interface BractColors {
  fill: string;
  edge: string;
  vein: string;
}

const BRACT_TONES: Record<BractTone, BractColors> = {
  magenta: { fill: '#C2187A', edge: '#E8478F', vein: '#8E2A8B' },
  pink: { fill: '#E8478F', edge: '#F5A6C8', vein: '#C2187A' },
  softPink: { fill: '#F5A6C8', edge: '#FFF4DC', vein: '#E8478F' },
  purple: { fill: '#8E2A8B', edge: '#C2187A', vein: '#5D195E' },
  coral: { fill: '#F26B4E', edge: '#F5A6C8', vein: '#C2187A' },
};

const LEAF_DEPTH: Record<
  PlantDepth,
  { dark: string; mid: string; light: string; vein: string; wood: string; bractOpacity: number }
> = {
  back: {
    dark: '#0B2416',
    mid: '#173F2A',
    light: '#275938',
    vein: '#5C9A45',
    wood: '#4A3426',
    bractOpacity: 0.78,
  },
  middle: {
    dark: '#173F2A',
    mid: '#346E36',
    light: '#5C9A45',
    vein: '#A8C96A',
    wood: '#6B4A35',
    bractOpacity: 0.9,
  },
  front: {
    dark: '#173F2A',
    mid: '#447F3D',
    light: '#5C9A45',
    vein: '#CFEBD3',
    wood: '#6B4A35',
    bractOpacity: 0.96,
  },
};

export interface BloomSpec {
  x: number;
  y: number;
  rot: number;
  scale: number;
  tone: BractTone;
  skew?: number;
  tubes?: 1 | 2 | 3;
}

export interface BudSpec {
  x: number;
  y: number;
  rot: number;
  scale: number;
  tone: BractTone;
}

export interface LeafSpec {
  x: number;
  y: number;
  rot: number;
  scale: number;
  heart?: boolean;
}

/**
 * Single papery bougainvillea bloom: 3 thin ovate-cordate veined bracts around
 * 1-3 small cream (#FFF4DC) tube-shaped flowers.
 */
export const BougainvilleaBloom: React.FC<
  BloomSpec & { opacity?: number }
> = ({ x, y, rot, scale, tone, skew = 0, tubes = 2, opacity = 0.95 }) => {
  const c = BRACT_TONES[tone];
  const bractAngles = [-116 + skew, 4 - skew * 0.5, 124 + skew * 0.6];

  return (
    <g
      transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${scale.toFixed(2)})`}
      opacity={opacity}
    >
      {/* Three thin papery veined bracts */}
      {bractAngles.map((ang, idx) => {
        const w = idx === 1 ? 14.2 : 12.8;
        const h = idx === 0 ? 20.5 : 19.2;
        return (
          <g key={idx} transform={`rotate(${ang.toFixed(1)})`}>
            <path
              d={`M0 2 C${(-w * 0.72).toFixed(1)} ${(-h * 0.14).toFixed(1)}, ${(-w * 0.88).toFixed(1)} ${(-h * 0.64).toFixed(1)}, 0 ${(-h).toFixed(1)} C${(w * 0.88).toFixed(1)} ${(-h * 0.64).toFixed(1)}, ${(w * 0.72).toFixed(1)} ${(-h * 0.14).toFixed(1)}, 0 2 Z`}
              fill={c.fill}
              fillOpacity="0.9"
              stroke={c.edge}
              strokeOpacity="0.48"
              strokeWidth="0.65"
            />
            {/* Delicate midvein and branching papery veins */}
            <path
              d={`M0 0 C0.6 ${(-h * 0.35).toFixed(1)}, -0.4 ${(-h * 0.72).toFixed(1)}, 0 ${(-h * 0.9).toFixed(1)}`}
              stroke={c.vein}
              strokeOpacity="0.62"
              strokeWidth="0.7"
              strokeLinecap="round"
            />
            <path
              d={`M0 ${(-h * 0.34).toFixed(1)} Q${(-w * 0.38).toFixed(1)} ${(-h * 0.48).toFixed(1)} ${(-w * 0.48).toFixed(1)} ${(-h * 0.64).toFixed(1)} M0 ${(-h * 0.42).toFixed(1)} Q${(w * 0.38).toFixed(1)} ${(-h * 0.54).toFixed(1)} ${(w * 0.46).toFixed(1)} ${(-h * 0.7).toFixed(1)}`}
              stroke={c.edge}
              strokeOpacity="0.45"
              strokeWidth="0.55"
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Small cream (#FFF4DC) tube-shaped true flowers at the center */}
      <g>
        <path
          d="M-1.2 1.5 L-1.6 -5.2 L1.6 -5.2 L1.2 1.5 Z"
          fill="#FFF4DC"
          stroke="#E8478F"
          strokeOpacity="0.3"
          strokeWidth="0.35"
        />
        <circle cx="0" cy="-5.6" r="2.1" fill="#FFF4DC" />
        <circle cx="0" cy="-5.6" r="0.85" fill="#F26B4E" fillOpacity="0.65" />
        {tubes >= 2 && (
          <g transform="rotate(34) translate(2.1 0.8) scale(0.84)">
            <path d="M-1.1 1.5 L-1.4 -4.8 L1.4 -4.8 L1.1 1.5 Z" fill="#FFF4DC" />
            <circle cx="0" cy="-5.1" r="1.9" fill="#FFF4DC" />
            <circle cx="0" cy="-5.1" r="0.75" fill="#e3b866" fillOpacity="0.7" />
          </g>
        )}
        {tubes >= 3 && (
          <g transform="rotate(-38) translate(-2.1 0.8) scale(0.78)">
            <path d="M-1 1.5 L-1.3 -4.6 L1.3 -4.6 L1 1.5 Z" fill="#FFF4DC" />
            <circle cx="0" cy="-4.9" r="1.8" fill="#FFF4DC" />
          </g>
        )}
      </g>
    </g>
  );
};

/**
 * Slender pointed papery bougainvillea bud.
 */
export const BougainvilleaBud: React.FC<BudSpec & { opacity?: number }> = ({
  x,
  y,
  rot,
  scale,
  tone,
  opacity = 0.94,
}) => {
  const c = BRACT_TONES[tone];
  return (
    <g
      transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${scale.toFixed(2)})`}
      opacity={opacity}
    >
      <path d="M0 4 L0 0" stroke="#5C9A45" strokeWidth="1.3" strokeLinecap="round" />
      <path
        d="M0 1 C-4.2 -3, -3.6 -10.5, 0 -15 C3.6 -10.5, 4.2 -3, 0 1 Z"
        fill={c.fill}
        stroke={c.edge}
        strokeOpacity="0.5"
        strokeWidth="0.6"
      />
      <path
        d="M0 -1 C0.8 -5, 0.4 -10, 0 -13.5"
        stroke={c.vein}
        strokeOpacity="0.65"
        strokeWidth="0.6"
      />
    </g>
  );
};

/**
 * Pointed oval to heart-shaped bougainvillea leaf with smooth edges and visible veins.
 */
export const BougainvilleaLeaf: React.FC<
  LeafSpec & { depth?: PlantDepth; gradId: string }
> = ({ x, y, rot, scale, heart = false, depth = 'front', gradId }) => {
  const c = LEAF_DEPTH[depth];
  const blade = heart
    ? 'M0 0 C-11 -2, -16 -14, -10 -24 C-5 -31, -1 -35, 0 -38 C1 -35, 5 -31, 10 -24 C16 -14, 11 -2, 0 0 Z'
    : 'M0 0 C-10 -5, -13 -17, -7 -27 C-3 -33, -1 -36, 0 -39 C1 -36, 3 -33, 7 -27 C13 -17, 10 -5, 0 0 Z';

  return (
    <g
      transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${scale.toFixed(2)})`}
    >
      <path d="M0 4 L0 0" stroke={c.wood} strokeWidth="1.5" strokeLinecap="round" />
      <path d={blade} fill={`url(#${gradId})`} />
      {/* Smooth sunlit edge */}
      <path
        d={
          heart
            ? 'M-9 -4 C-14 -13, -9 -25, 0 -37'
            : 'M-8 -7 C-11 -16, -6 -27, 0 -38'
        }
        stroke={c.light}
        strokeOpacity={depth === 'back' ? 0.25 : 0.55}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      {/* Midrib and curved lateral veins */}
      <path
        d="M0 -1 C0.4 -13, -0.3 -25, 0 -36"
        stroke={c.vein}
        strokeOpacity={depth === 'back' ? 0.28 : 0.62}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M0 -10 Q-5 -14 -7 -19 M0 -18 Q-4 -22 -6 -27 M0 -12 Q5 -16 7 -21 M0 -20 Q4 -24 5.5 -28"
        stroke={c.vein}
        strokeOpacity={depth === 'back' ? 0.2 : 0.45}
        strokeWidth="0.65"
        strokeLinecap="round"
      />
    </g>
  );
};

interface BougainvilleaClusterProps {
  variant?: 0 | 1 | 2;
  depth?: PlantDepth;
  flipX?: boolean;
  className?: string;
  compact?: boolean;
}

/**
 * Dense, uneven bougainvillea flower cluster on slender thorny woody stems
 * with pointed oval-to-heart-shaped veined leaves and buds.
 */
export const BougainvilleaCluster: React.FC<BougainvilleaClusterProps> = ({
  variant = 0,
  depth = 'front',
  flipX = false,
  className = '',
  compact = false,
}) => {
  const uid = useId();
  const c = LEAF_DEPTH[depth];
  const gradId = `boug-leaf-${uid}`;

  const presets: Array<{
    viewBox: string;
    stems: string[];
    thorns: string[];
    leaves: LeafSpec[];
    blooms: BloomSpec[];
    buds: BudSpec[];
  }> = [
    {
      viewBox: '0 0 180 155',
      stems: [
        'M32 10 C56 38, 84 64, 122 98',
        'M54 34 C46 64, 42 94, 50 124',
        'M84 62 C110 56, 138 62, 162 76',
        'M76 58 C78 88, 92 114, 114 134',
      ],
      thorns: [
        'M44 24 L37 28 L42 29',
        'M68 48 L74 42 L70 50',
        'M100 76 L93 80 L98 82',
      ],
      leaves: [
        { x: 34, y: 26, rot: -68, scale: 1.05, heart: true },
        { x: 64, y: 40, rot: 28, scale: 0.96 },
        { x: 46, y: 84, rot: -116, scale: 0.92, heart: true },
        { x: 118, y: 58, rot: 54, scale: 0.9 },
        { x: 142, y: 80, rot: 108, scale: 0.84, heart: true },
        { x: 84, y: 106, rot: -152, scale: 0.88 },
      ],
      blooms: [
        { x: 62, y: 52, rot: -18, scale: 1.08, tone: 'magenta', skew: 8, tubes: 3 },
        { x: 84, y: 46, rot: 22, scale: 0.95, tone: 'pink', skew: -6, tubes: 2 },
        { x: 48, y: 74, rot: -42, scale: 0.9, tone: 'purple', skew: 10, tubes: 2 },
        { x: 92, y: 76, rot: 12, scale: 1.12, tone: 'pink', skew: -8, tubes: 3 },
        { x: 70, y: 94, rot: 36, scale: 0.98, tone: 'magenta', skew: 5, tubes: 2 },
        { x: 118, y: 82, rot: -26, scale: 1.02, tone: 'softPink', skew: -5, tubes: 2 },
        { x: 138, y: 68, rot: 44, scale: 0.84, tone: 'coral', skew: 7, tubes: 1 },
        { x: 106, y: 108, rot: 16, scale: 0.92, tone: 'magenta', skew: -7, tubes: 2 },
        { x: 54, y: 112, rot: -14, scale: 0.82, tone: 'softPink', skew: 4, tubes: 1 },
      ],
      buds: [
        { x: 156, y: 74, rot: 82, scale: 0.95, tone: 'magenta' },
        { x: 48, y: 126, rot: 172, scale: 0.88, tone: 'pink' },
        { x: 124, y: 126, rot: 142, scale: 0.9, tone: 'coral' },
      ],
    },
    {
      viewBox: '0 0 180 155',
      stems: [
        'M18 20 C52 30, 88 54, 128 84',
        'M68 42 C72 74, 62 104, 46 130',
        'M96 60 C124 46, 148 44, 168 54',
      ],
      thorns: [
        'M38 26 L34 33 L41 29',
        'M82 50 L87 43 L85 52',
      ],
      leaves: [
        { x: 30, y: 24, rot: -48, scale: 0.98 },
        { x: 60, y: 36, rot: 18, scale: 1.04, heart: true },
        { x: 66, y: 92, rot: -138, scale: 0.92 },
        { x: 124, y: 52, rot: 68, scale: 0.88, heart: true },
        { x: 118, y: 86, rot: 128, scale: 0.84 },
      ],
      blooms: [
        { x: 54, y: 48, rot: 14, scale: 1.04, tone: 'pink', skew: -7, tubes: 2 },
        { x: 80, y: 40, rot: -24, scale: 0.92, tone: 'softPink', skew: 6, tubes: 2 },
        { x: 76, y: 68, rot: 28, scale: 1.1, tone: 'magenta', skew: -4, tubes: 3 },
        { x: 52, y: 88, rot: -34, scale: 0.9, tone: 'magenta', skew: 9, tubes: 2 },
        { x: 108, y: 64, rot: 10, scale: 0.96, tone: 'purple', skew: -6, tubes: 2 },
        { x: 138, y: 56, rot: 46, scale: 0.86, tone: 'pink', skew: 5, tubes: 2 },
        { x: 98, y: 94, rot: -16, scale: 0.88, tone: 'coral', skew: -8, tubes: 1 },
      ],
      buds: [
        { x: 162, y: 52, rot: 74, scale: 0.92, tone: 'pink' },
        { x: 46, y: 130, rot: -158, scale: 0.86, tone: 'magenta' },
        { x: 132, y: 92, rot: 120, scale: 0.82, tone: 'purple' },
      ],
    },
    {
      viewBox: '0 0 180 155',
      stems: [
        'M26 140 C48 104, 78 72, 118 44',
        'M68 82 C98 88, 130 98, 158 112',
        'M92 64 C96 38, 108 22, 126 12',
      ],
      thorns: [
        'M50 104 L42 100 L48 108',
        'M108 88 L114 82 L111 91',
      ],
      leaves: [
        { x: 40, y: 118, rot: -52, scale: 0.96, heart: true },
        { x: 64, y: 84, rot: -26, scale: 1.02 },
        { x: 102, y: 48, rot: 36, scale: 0.9, heart: true },
        { x: 126, y: 94, rot: 102, scale: 0.88 },
      ],
      blooms: [
        { x: 66, y: 78, rot: -12, scale: 1.06, tone: 'magenta', skew: 6, tubes: 3 },
        { x: 92, y: 66, rot: 24, scale: 1.0, tone: 'pink', skew: -8, tubes: 2 },
        { x: 84, y: 96, rot: 48, scale: 0.92, tone: 'softPink', skew: 5, tubes: 2 },
        { x: 116, y: 52, rot: -28, scale: 0.94, tone: 'purple', skew: -5, tubes: 2 },
        { x: 128, y: 86, rot: 18, scale: 0.96, tone: 'magenta', skew: 7, tubes: 2 },
        { x: 108, y: 34, rot: -8, scale: 0.82, tone: 'coral', skew: -4, tubes: 1 },
      ],
      buds: [
        { x: 128, y: 14, rot: 34, scale: 0.9, tone: 'pink' },
        { x: 156, y: 112, rot: 106, scale: 0.88, tone: 'magenta' },
      ],
    },
  ];

  const cfg = presets[variant % presets.length];
  const blooms = compact ? cfg.blooms.slice(0, 5) : cfg.blooms;
  const buds = compact ? cfg.buds.slice(0, 2) : cfg.buds;

  return (
    <svg
      viewBox={cfg.viewBox}
      className={className}
      style={flipX ? { transform: 'scaleX(-1)' } : undefined}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="10%" y1="5%" x2="90%" y2="95%">
          <stop offset="0%" stopColor={c.light} />
          <stop offset="55%" stopColor={c.mid} />
          <stop offset="100%" stopColor={c.dark} />
        </linearGradient>
      </defs>

      {/* Slender woody climbing stems + small thorns */}
      {cfg.stems.map((d, i) => (
        <path
          key={i}
          d={d}
          stroke={c.wood}
          strokeWidth={i === 0 ? '2.5' : '1.8'}
          strokeLinecap="round"
        />
      ))}
      {cfg.thorns.map((d, i) => (
        <path key={i} d={d} fill={c.wood} />
      ))}

      {/* Pointed oval-to-heart-shaped smooth-edged leaves */}
      {cfg.leaves.map((lf, i) => (
        <BougainvilleaLeaf key={i} {...lf} depth={depth} gradId={gradId} />
      ))}

      {/* Uneven papery bougainvillea blooms + cream tube flowers */}
      {blooms.map((bl, i) => (
        <BougainvilleaBloom key={i} {...bl} opacity={c.bractOpacity} />
      ))}

      {/* Buds */}
      {buds.map((bd, i) => (
        <BougainvilleaBud key={i} {...bd} opacity={c.bractOpacity} />
      ))}
    </svg>
  );
};

/**
 * Cascading thorny bougainvillea hanging vine with heart-oval leaves and scattered blooms.
 */
export const BougainvilleaVine: React.FC<{
  variant?: 0 | 1 | 2;
  depth?: PlantDepth;
  flipX?: boolean;
  className?: string;
  compact?: boolean;
}> = ({ variant = 0, depth = 'front', flipX = false, className = '', compact = false }) => {
  const uid = useId();
  const c = LEAF_DEPTH[depth];
  const gradId = `bv-leaf-${uid}`;

  const presets: Array<{
    stem: string;
    subStem: string;
    thorns: string[];
    leaves: LeafSpec[];
    blooms: BloomSpec[];
    buds: BudSpec[];
  }> = [
    {
      stem: 'M46 0 C32 48, 62 104, 42 162 C28 202, 48 238, 36 270',
      subStem: 'M48 92 C68 112, 76 138, 66 168',
      thorns: ['M38 42 L31 46 L37 48', 'M52 126 L59 122 L54 130'],
      leaves: [
        { x: 40, y: 32, rot: -52, scale: 0.92, heart: true },
        { x: 48, y: 74, rot: 58, scale: 0.96 },
        { x: 52, y: 122, rot: -48, scale: 0.88, heart: true },
        { x: 38, y: 174, rot: 122, scale: 0.84 },
        { x: 42, y: 222, rot: -128, scale: 0.78 },
      ],
      blooms: [
        { x: 34, y: 56, rot: -24, scale: 0.92, tone: 'magenta', skew: 6, tubes: 2 },
        { x: 64, y: 112, rot: 28, scale: 0.98, tone: 'pink', skew: -6, tubes: 3 },
        { x: 68, y: 144, rot: 46, scale: 0.88, tone: 'softPink', skew: 5, tubes: 2 },
        { x: 34, y: 152, rot: -32, scale: 0.94, tone: 'purple', skew: -5, tubes: 2 },
        { x: 44, y: 198, rot: 18, scale: 0.86, tone: 'magenta', skew: 7, tubes: 2 },
        { x: 32, y: 244, rot: -18, scale: 0.78, tone: 'coral', skew: -4, tubes: 1 },
      ],
      buds: [
        { x: 66, y: 170, rot: 158, scale: 0.88, tone: 'magenta' },
        { x: 36, y: 272, rot: 176, scale: 0.84, tone: 'pink' },
      ],
    },
    {
      stem: 'M42 0 C58 44, 28 96, 48 150 C60 186, 36 222, 44 252',
      subStem: 'M40 78 C20 100, 18 128, 28 156',
      thorns: ['M50 38 L57 42 L51 45', 'M40 132 L33 136 L39 139'],
      leaves: [
        { x: 48, y: 28, rot: 48, scale: 0.9 },
        { x: 38, y: 74, rot: -62, scale: 0.94, heart: true },
        { x: 44, y: 136, rot: 64, scale: 0.86 },
        { x: 52, y: 188, rot: -124, scale: 0.8, heart: true },
      ],
      blooms: [
        { x: 54, y: 54, rot: 22, scale: 0.9, tone: 'pink', skew: -5, tubes: 2 },
        { x: 24, y: 112, rot: -34, scale: 0.94, tone: 'magenta', skew: 7, tubes: 2 },
        { x: 48, y: 164, rot: 16, scale: 0.92, tone: 'softPink', skew: -6, tubes: 2 },
        { x: 40, y: 214, rot: -20, scale: 0.82, tone: 'magenta', skew: 4, tubes: 1 },
      ],
      buds: [
        { x: 28, y: 158, rot: -154, scale: 0.85, tone: 'coral' },
        { x: 44, y: 254, rot: 170, scale: 0.82, tone: 'purple' },
      ],
    },
    {
      stem: 'M44 0 C28 38, 54 78, 38 126 C26 160, 44 190, 34 216',
      subStem: 'M42 64 C62 80, 68 102, 60 124',
      thorns: ['M36 52 L29 56 L35 58'],
      leaves: [
        { x: 38, y: 30, rot: -46, scale: 0.88, heart: true },
        { x: 46, y: 84, rot: 54, scale: 0.9 },
        { x: 36, y: 146, rot: -116, scale: 0.82 },
      ],
      blooms: [
        { x: 58, y: 92, rot: 26, scale: 0.92, tone: 'magenta', skew: 5, tubes: 2 },
        { x: 36, y: 118, rot: -28, scale: 0.88, tone: 'pink', skew: -6, tubes: 2 },
        { x: 40, y: 174, rot: 18, scale: 0.82, tone: 'purple', skew: 4, tubes: 1 },
      ],
      buds: [
        { x: 60, y: 126, rot: 152, scale: 0.82, tone: 'softPink' },
        { x: 34, y: 218, rot: 168, scale: 0.8, tone: 'pink' },
      ],
    },
  ];

  const cfg = presets[variant % presets.length];
  const blooms = compact ? cfg.blooms.slice(0, 3) : cfg.blooms;

  return (
    <svg
      viewBox="0 0 92 284"
      className={className}
      style={flipX ? { transform: 'scaleX(-1)' } : undefined}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="10%" y1="5%" x2="90%" y2="95%">
          <stop offset="0%" stopColor={c.light} />
          <stop offset="55%" stopColor={c.mid} />
          <stop offset="100%" stopColor={c.dark} />
        </linearGradient>
      </defs>

      <path d={cfg.stem} stroke={c.wood} strokeWidth="2.1" strokeLinecap="round" />
      <path d={cfg.subStem} stroke={c.wood} strokeWidth="1.5" strokeLinecap="round" />
      {cfg.thorns.map((d, i) => (
        <path key={i} d={d} fill={c.wood} />
      ))}

      {cfg.leaves.map((lf, i) => (
        <BougainvilleaLeaf key={i} {...lf} depth={depth} gradId={gradId} />
      ))}
      {blooms.map((bl, i) => (
        <BougainvilleaBloom key={i} {...bl} opacity={c.bractOpacity} />
      ))}
      {cfg.buds.map((bd, i) => (
        <BougainvilleaBud key={i} {...bd} opacity={c.bractOpacity} />
      ))}
    </svg>
  );
};

/**
 * Compact bougainvillea flower-and-leaf sprig for glass buttons and control bars.
 */
export const BougainvilleaButtonSprig: React.FC<{
  flipX?: boolean;
  className?: string;
}> = ({ flipX = false, className = 'w-6 h-4' }) => {
  const uid = useId();
  const gradId = `btn-sprig-${uid}`;
  return (
    <svg
      viewBox="0 0 36 24"
      className={className}
      style={flipX ? { transform: 'scaleX(-1)' } : undefined}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5C9A45" />
          <stop offset="100%" stopColor="#173F2A" />
        </linearGradient>
      </defs>
      {/* Slender woody stem */}
      <path d="M3 18 C11 15, 20 12, 30 9" stroke="#6B4A35" strokeWidth="1.6" strokeLinecap="round" />
      {/* Pointed oval-to-heart veined leaves */}
      <g transform="translate(11 16) rotate(-42)">
        <path d="M0 0 C-4.2 -2, -5.5 -7.5, 0 -11.5 C5.5 -7.5, 4.2 -2, 0 0 Z" fill={`url(#${gradId})`} />
        <path d="M0 -1 L0 -10" stroke="#CFEBD3" strokeOpacity="0.65" strokeWidth="0.65" strokeLinecap="round" />
      </g>
      <g transform="translate(23 12) rotate(132)">
        <path d="M0 0 C-3.8 -1.8, -4.8 -6.8, 0 -10.5 C4.8 -6.8, 3.8 -1.8, 0 0 Z" fill={`url(#${gradId})`} />
        <path d="M0 -1 L0 -9" stroke="#CFEBD3" strokeOpacity="0.6" strokeWidth="0.6" strokeLinecap="round" />
      </g>
      {/* Three-bract bougainvillea bloom + cream center */}
      <g transform="translate(21 11)">
        <path d="M0 1 C-4.2 -1.2, -5 -6, 0 -9.2 C5 -6, 4.2 -1.2, 0 1 Z" fill="#C2187A" transform="rotate(-118)" />
        <path d="M0 1 C-4.5 -1.2, -5.4 -6.4, 0 -9.8 C5.4 -6.4, 4.5 -1.2, 0 1 Z" fill="#E8478F" transform="rotate(6)" />
        <path d="M0 1 C-4 -1, -4.8 -5.8, 0 -8.8 C4.8 -5.8, 4 -1, 0 1 Z" fill="#F5A6C8" transform="rotate(126)" />
        <circle cx="0" cy="-0.8" r="1.7" fill="#FFF4DC" />
        <circle cx="-1.3" cy="1.1" r="1.2" fill="#FFF4DC" />
      </g>
      {/* Small bud */}
      <path d="M29 9 C31 6.5, 33.5 6, 35 6.8 C33.5 9, 31 10, 29 9 Z" fill="#F26B4E" />
    </svg>
  );
};
