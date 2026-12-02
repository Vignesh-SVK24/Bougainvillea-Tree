import React, { useId } from 'react';
import {
  BougainvilleaBloom,
  BougainvilleaBud,
  BougainvilleaCluster,
  BougainvilleaLeaf,
} from './plants';

interface VideoNatureFrameProps {
  reducedMotion: boolean;
}

const FrameBougainvilleaSide: React.FC<{
  variant?: 0 | 1;
  className?: string;
}> = ({ variant = 0, className = '' }) => {
  const uid = useId();
  const isRight = variant === 1;
  const gradId = `fb-side-${uid}`;

  const blooms = isRight
    ? [
        { x: 112, y: 84, rot: 20, scale: 0.96, tone: 'magenta' as const, skew: -6, tubes: 3 as const },
        { x: 86, y: 110, rot: -26, scale: 0.92, tone: 'pink' as const, skew: 7, tubes: 2 as const },
        { x: 122, y: 128, rot: 34, scale: 0.88, tone: 'softPink' as const, skew: -5, tubes: 2 as const },
        { x: 74, y: 148, rot: -14, scale: 0.86, tone: 'purple' as const, skew: 6, tubes: 2 as const },
        { x: 96, y: 184, rot: 18, scale: 0.9, tone: 'magenta' as const, skew: -4, tubes: 2 as const },
        { x: 56, y: 196, rot: -32, scale: 0.8, tone: 'coral' as const, skew: 5, tubes: 1 as const },
      ]
    : [
        { x: 64, y: 82, rot: -18, scale: 0.98, tone: 'magenta' as const, skew: 6, tubes: 3 as const },
        { x: 92, y: 108, rot: 26, scale: 0.92, tone: 'pink' as const, skew: -7, tubes: 2 as const },
        { x: 52, y: 126, rot: -32, scale: 0.88, tone: 'softPink' as const, skew: 5, tubes: 2 as const },
        { x: 104, y: 146, rot: 16, scale: 0.86, tone: 'coral' as const, skew: -6, tubes: 1 as const },
        { x: 82, y: 182, rot: -14, scale: 0.9, tone: 'purple' as const, skew: 4, tubes: 2 as const },
        { x: 120, y: 198, rot: 28, scale: 0.82, tone: 'pink' as const, skew: -5, tubes: 2 as const },
      ];

  const leaves = isRight
    ? [
        { x: 96, y: 122, rot: -48, scale: 1.02, heart: true },
        { x: 112, y: 94, rot: 22, scale: 0.94 },
        { x: 64, y: 174, rot: -108, scale: 0.92, heart: true },
        { x: 86, y: 204, rot: 112, scale: 0.88 },
        { x: 46, y: 204, rot: -150, scale: 0.84, heart: true },
      ]
    : [
        { x: 80, y: 122, rot: 46, scale: 1.02, heart: true },
        { x: 64, y: 94, rot: -24, scale: 0.94 },
        { x: 112, y: 174, rot: 110, scale: 0.92, heart: true },
        { x: 90, y: 204, rot: -112, scale: 0.88 },
        { x: 130, y: 204, rot: 150, scale: 0.84, heart: true },
      ];

  return (
    <svg viewBox="0 0 176 260" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="10%" y1="5%" x2="90%" y2="95%">
          <stop offset="0%" stopColor="#5C9A45" />
          <stop offset="55%" stopColor="#2E6835" />
          <stop offset="100%" stopColor="#173F2A" />
        </linearGradient>
      </defs>

      {isRight ? (
        <>
          <path d="M14 238 C46 196, 84 148, 134 62" stroke="#6B4A35" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M62 178 C78 140, 100 120, 138 112" stroke="#6B4A35" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M44 202 C68 198, 92 204, 118 218" stroke="#6B4A35" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M84 150 L92 146 L86 154 M52 192 L44 189 L49 197" fill="#6B4A35" />
        </>
      ) : (
        <>
          <path d="M162 238 C130 196, 92 148, 42 62" stroke="#6B4A35" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M114 178 C98 140, 76 120, 38 112" stroke="#6B4A35" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M132 202 C108 198, 84 204, 58 218" stroke="#6B4A35" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M92 150 L84 146 L90 154 M124 192 L132 189 L127 197" fill="#6B4A35" />
        </>
      )}

      {leaves.map((lf, i) => (
        <BougainvilleaLeaf key={i} {...lf} depth="front" gradId={gradId} />
      ))}
      {blooms.map((bl, i) => (
        <BougainvilleaBloom key={i} {...bl} opacity={0.95} />
      ))}
      <BougainvilleaBud x={isRight ? 138 : 38} y={62} rot={isRight ? 28 : -28} scale={0.92} tone="pink" />
      <BougainvilleaBud x={isRight ? 120 : 56} y={216} rot={isRight ? 116 : -116} scale={0.86} tone="magenta" />
    </svg>
  );
};

const BottomCornerBougainvillea: React.FC<{
  variant?: 0 | 1;
  className?: string;
}> = ({ variant = 0, className = '' }) => {
  const uid = useId();
  const flip = variant === 1;
  const gradId = `bc-boug-${uid}`;

  return (
    <svg
      viewBox="0 0 154 98"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5C9A45" />
          <stop offset="55%" stopColor="#2E6835" />
          <stop offset="100%" stopColor="#173F2A" />
        </linearGradient>
      </defs>

      <path d="M18 92 C38 66, 68 46, 114 34" stroke="#6B4A35" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M54 64 C76 66, 102 74, 128 84" stroke="#6B4A35" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M44 70 L39 64 L47 67" fill="#6B4A35" />

      <BougainvilleaLeaf x={24} y={84} rot={-36} scale={0.96} heart depth="front" gradId={gradId} />
      <BougainvilleaLeaf x={48} y={66} rot={-18} scale={0.9} depth="front" gradId={gradId} />
      <BougainvilleaLeaf x={78} y={52} rot={54} scale={0.88} heart depth="front" gradId={gradId} />
      <BougainvilleaLeaf x={92} y={76} rot={112} scale={0.82} depth="front" gradId={gradId} />

      <BougainvilleaBloom
        x={68}
        y={46}
        rot={flip ? 18 : -16}
        scale={0.88}
        tone={flip ? 'pink' : 'magenta'}
        skew={6}
        tubes={2}
      />
      <BougainvilleaBloom
        x={104}
        y={42}
        rot={flip ? -24 : 28}
        scale={0.82}
        tone={flip ? 'coral' : 'softPink'}
        skew={-5}
        tubes={2}
      />
      <BougainvilleaBud x={128} y={82} rot={104} scale={0.85} tone="magenta" />
    </svg>
  );
};

/**
 * Original SVG bougainvillea frame positioned STRICTLY OUTSIDE the centered 9:16 video window
 * using bottom-[calc(100%+4px)], top-[calc(100%+4px)], right-[calc(100%+8px)], left-[calc(100%+8px)]
 * so zero leaves, flowers, or stems can enter the video at any sway phase.
 */
export const VideoNatureFrame: React.FC<VideoNatureFrameProps> = ({
  reducedMotion,
}) => {
  const uid = useId();
  const swagGradId = `swag-leaf-${uid}`;
  const swayClass = reducedMotion ? '' : 'vframe-sway';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-0"
    >
      {/* Thin woody & botanical border running cleanly outside the 9:16 video window */}
      <div className="absolute -inset-[6px] sm:-inset-[8px] md:-inset-[7px] [@media(max-height:500px)]:-inset-[5px]">
        <svg
          viewBox="0 0 562 1000"
          preserveAspectRatio="none"
          className="w-full h-full"
          fill="none"
        >
          <rect
            x="3"
            y="3"
            width="556"
            height="994"
            stroke="#5C9A45"
            strokeOpacity="0.68"
            strokeWidth="2.4"
          />
          <rect
            x="9"
            y="9"
            width="544"
            height="982"
            stroke="#E8478F"
            strokeOpacity="0.34"
            strokeWidth="1.2"
            strokeDasharray="16 12 6 12"
          />
        </svg>
      </div>

      {/* TOP-LEFT BOUGAINVILLEA CLUSTER (strictly above video window) */}
      <div className="absolute bottom-[calc(100%+8px)] md:bottom-[calc(100%+6px)] -left-5 sm:-left-12 md:-left-12 lg:-left-14 [@media(max-height:500px)]:-left-4 w-[108px] sm:w-[152px] md:w-[116px] lg:w-[126px] [@media(max-height:500px)]:w-[64px]">
        <div
          className={swayClass}
          style={
            {
              transformOrigin: '18% 90%',
              '--vf-deg': '1.9deg',
              animationDuration: '7.0s',
              animationDelay: '-1.2s',
            } as React.CSSProperties
          }
        >
          <BougainvilleaCluster variant={0} depth="front" className="w-full h-auto" />
        </div>
      </div>

      {/* TOP-RIGHT BOUGAINVILLEA CLUSTER (strictly above video window, distinct arrangement) */}
      <div className="absolute bottom-[calc(100%+8px)] md:bottom-[calc(100%+6px)] -right-5 sm:-right-12 md:-right-12 lg:-right-14 [@media(max-height:500px)]:-right-4 w-[108px] sm:w-[152px] md:w-[116px] lg:w-[126px] [@media(max-height:500px)]:w-[64px]">
        <div
          className={swayClass}
          style={
            {
              transformOrigin: '82% 90%',
              '--vf-deg': '1.9deg',
              animationDuration: '7.8s',
              animationDelay: '-3.4s',
            } as React.CSSProperties
          }
        >
          <BougainvilleaCluster variant={1} depth="front" flipX className="w-full h-auto" />
        </div>
      </div>

      {/* TOP-CENTER BOUGAINVILLEA VINE SWAG (strictly above video window) */}
      <div
        className={`absolute bottom-[calc(100%+10px)] md:bottom-[calc(100%+7px)] left-1/2 -translate-x-1/2 w-[150px] sm:w-[210px] md:w-[196px] lg:w-[214px] [@media(max-height:500px)]:hidden ${swayClass}`}
        style={
          {
            transformOrigin: '50% 0%',
            '--vf-deg': '1.5deg',
            animationDuration: '6.6s',
            animationDelay: '-2.1s',
          } as React.CSSProperties
        }
      >
        <svg viewBox="0 0 260 58" className="w-full h-auto" fill="none">
          <defs>
            <linearGradient id={swagGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5C9A45" />
              <stop offset="100%" stopColor="#173F2A" />
            </linearGradient>
          </defs>
          <path d="M10 12 C82 36, 178 36, 250 12" stroke="#6B4A35" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M88 26 L82 32 L90 29 M176 26 L182 32 L174 29" fill="#6B4A35" />
          <BougainvilleaLeaf x={36} y={20} rot={-36} scale={0.78} heart depth="front" gradId={swagGradId} />
          <BougainvilleaLeaf x={72} y={26} rot={-18} scale={0.74} depth="front" gradId={swagGradId} />
          <BougainvilleaLeaf x={190} y={26} rot={20} scale={0.74} depth="front" gradId={swagGradId} />
          <BougainvilleaLeaf x={224} y={20} rot={38} scale={0.78} heart depth="front" gradId={swagGradId} />
          <BougainvilleaBloom x={106} y={30} rot={-14} scale={0.8} tone="magenta" skew={5} tubes={2} />
          <BougainvilleaBloom x={136} y={32} rot={18} scale={0.86} tone="pink" skew={-6} tubes={3} />
          <BougainvilleaBloom x={162} y={28} rot={34} scale={0.76} tone="softPink" skew={4} tubes={2} />
          <BougainvilleaBud x={58} y={22} rot={-66} scale={0.78} tone="coral" />
          <BougainvilleaBud x={204} y={22} rot={68} scale={0.78} tone="purple" />
        </svg>
      </div>

      {/* WIDE-SCREEN LEFT & RIGHT BOUGAINVILLEA SPRAYS (strictly outside left/right video edges) */}
      <div
        className={`hidden md:block [@media(max-height:500px)]:hidden absolute top-1/2 -translate-y-1/2 right-[calc(100%+10px)] w-[110px] lg:w-[132px] ${swayClass}`}
        style={
          {
            transformOrigin: '94% 78%',
            '--vf-deg': '1.8deg',
            animationDuration: '7.1s',
            animationDelay: '-1.9s',
          } as React.CSSProperties
        }
      >
        <FrameBougainvilleaSide variant={0} className="w-full h-auto" />
      </div>

      <div
        className={`hidden md:block [@media(max-height:500px)]:hidden absolute top-1/2 -translate-y-1/2 left-[calc(100%+10px)] w-[110px] lg:w-[132px] ${swayClass}`}
        style={
          {
            transformOrigin: '6% 78%',
            '--vf-deg': '1.8deg',
            animationDuration: '7.9s',
            animationDelay: '-4.2s',
          } as React.CSSProperties
        }
      >
        <FrameBougainvilleaSide variant={1} className="w-full h-auto" />
      </div>

      {/* BOTTOM-LEFT & BOTTOM-RIGHT BOUGAINVILLEA DETAILS (strictly below video window) */}
      <div
        className={`absolute top-[calc(100%+8px)] md:top-[calc(100%+6px)] -left-2 sm:-left-6 md:-left-16 lg:-left-20 [@media(max-height:500px)]:top-[calc(100%+5px)] [@media(max-height:500px)]:-left-5 w-[92px] sm:w-[118px] md:w-[96px] lg:w-[106px] [@media(max-height:500px)]:w-[54px] ${swayClass}`}
        style={
          {
            transformOrigin: '25% 95%',
            '--vf-deg': '2.1deg',
            animationDuration: '5.6s',
            animationDelay: '-1.4s',
          } as React.CSSProperties
        }
      >
        <BottomCornerBougainvillea variant={0} className="w-full h-auto" />
      </div>

      <div
        className={`absolute top-[calc(100%+8px)] md:top-[calc(100%+6px)] -right-2 sm:-right-6 md:-right-16 lg:-right-20 [@media(max-height:500px)]:top-[calc(100%+5px)] [@media(max-height:500px)]:-right-5 w-[92px] sm:w-[118px] md:w-[96px] lg:w-[106px] [@media(max-height:500px)]:w-[54px] ${swayClass}`}
        style={
          {
            transformOrigin: '75% 95%',
            '--vf-deg': '2.1deg',
            animationDuration: '6.2s',
            animationDelay: '-3.1s',
          } as React.CSSProperties
        }
      >
        <BottomCornerBougainvillea variant={1} className="w-full h-auto" />
      </div>
    </div>
  );
};
