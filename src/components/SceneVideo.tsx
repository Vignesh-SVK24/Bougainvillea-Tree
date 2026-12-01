import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, type MotionValue } from 'motion/react';
import { AUDIO_MODE, MEDIA_PATHS } from '../config/media';
import { handleGlassPointerMove } from '../utils/glassPointer';
import { FadingVideo } from './FadingVideo';
import { MuteIcon, PauseIcon, PlayIcon, ReplayIcon, VolumeIcon } from './Icons';
import { BougainvilleaButtonSprig } from './plants';
import { VideoNatureFrame } from './VideoNatureFrame';

interface SceneVideoProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  windowScale: MotionValue<number>;
  windowRadius: MotionValue<string>;
  windowOpacity: MotionValue<number>;
  windowFilter: MotionValue<string>;
  isPlaying: boolean;
  isMuted: boolean;
  preloadMode: 'metadata' | 'auto';
  soundBlocked: boolean;
  needsResume: boolean;
  videoFailed: boolean;
  audioFailed: boolean;
  audioProgress: number;
  onVideoError: () => void;
  onAudioError: () => void;
  onVideoTimeUpdate: (progress: number) => void;
  onPlaySound: () => void;
  onTogglePlayPause: () => void;
  onToggleMute: () => void;
  onReplay: () => void;
}

export const SceneVideo: React.FC<SceneVideoProps> = ({
  sectionRef,
  videoRef,
  audioRef,
  windowScale,
  windowRadius,
  windowOpacity,
  windowFilter,
  isPlaying,
  isMuted,
  preloadMode,
  soundBlocked,
  needsResume,
  videoFailed,
  audioFailed,
  audioProgress,
  onVideoError,
  onAudioError,
  onVideoTimeUpdate,
  onPlaySound,
  onTogglePlayPause,
  onToggleMute,
  onReplay,
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [inactive, setInactive] = useState(false);
  const [focusInside, setFocusInside] = useState(false);

  useEffect(() => {
    if (
      !isPlaying ||
      soundBlocked ||
      needsResume ||
      videoFailed ||
      audioFailed ||
      focusInside
    ) {
      setInactive(false);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setInactive(true);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [isPlaying, soundBlocked, needsResume, videoFailed, audioFailed, focusInside]);

  const wakeControls = () => {
    setInactive(false);
  };

  return (
    <section
      id="scene-4"
      ref={sectionRef}
      aria-label="Bougainvillea Talking Tree video"
      onPointerMove={wakeControls}
      onTouchStart={wakeControls}
      className="relative h-[100svh] snap-start flex flex-col items-center justify-between gap-4 md:gap-2 px-3 pt-20 pb-4 sm:px-8 sm:pt-24 sm:pb-6 md:pt-20 md:pb-3 [@media(max-height:500px)]:gap-2 [@media(max-height:500px)]:pt-11 [@media(max-height:500px)]:pb-2 overflow-hidden z-20"
    >
      {/* Top spacer reserved for upper botanical frame */}
      <div className="h-2 sm:h-4 md:h-2 [@media(max-height:500px)]:h-1 shrink-0" aria-hidden="true" />

      {/* Centered 9:16 portrait video window with original SVG Bougainvillea Frame strictly OUTSIDE */}
      <motion.div
        className="relative my-auto h-[min(calc(100svh-18.5rem),calc((100vw-2.5rem)*16/9),560px)] md:h-[min(calc(100svh-15.5rem),calc((100vw-16rem)*16/9),610px)] max-md:h-[min(calc(100svh-16.5rem),calc((100vw-2.5rem)*16/9))] [@media(max-height:500px)]:h-[min(52svh,calc((100vw-8rem)*16/9))] aspect-[9/16] flex items-center justify-center"
        style={
          prefersReducedMotion
            ? { opacity: windowOpacity }
            : {
                scale: windowScale,
                opacity: windowOpacity,
                filter: windowFilter,
              }
        }
      >
        <VideoNatureFrame reducedMotion={prefersReducedMotion} />

        {/* Video window itself: square corners at final position, zero overlay */}
        <motion.div
          className="relative z-10 w-full h-full overflow-hidden bg-[#06150d]"
          style={prefersReducedMotion ? undefined : { borderRadius: windowRadius }}
        >
          {!videoFailed ? (
            <FadingVideo
              videoRef={videoRef}
              isMuted={isMuted || soundBlocked}
              preloadMode={preloadMode}
              onError={onVideoError}
              onTimeUpdate={onVideoTimeUpdate}
              onTogglePlayPause={onTogglePlayPause}
            />
          ) : (
            <div
              className="relative w-full h-full flex items-center justify-center px-4"
              style={{
                background:
                  'radial-gradient(circle at 50% 35%, #173F2A 0%, #06150d 80%)',
              }}
            >
              <img
                src={MEDIA_PATHS.fallback}
                alt=""
                className="absolute inset-0 w-full h-full object-contain opacity-85"
              />
              <div
                role="status"
                className="relative z-10 liquid-glass-strong rounded-full px-5 py-2.5 text-xs sm:text-sm text-[#f5f0df] text-center"
              >
                Video could not be loaded.
              </div>
            </div>
          )}

          {AUDIO_MODE === 'separate' && (
            <audio
              ref={audioRef}
              src={MEDIA_PATHS.audio}
              preload="metadata"
              onError={onAudioError}
            />
          )}
        </motion.div>
      </motion.div>

      {/* Bottom area strictly OUTSIDE and BELOW the video frame */}
      <div
        onFocus={() => setFocusInside(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setFocusInside(false);
          }
        }}
        className={`relative z-30 flex flex-col [@media(max-height:500px)]:flex-row items-center justify-center gap-2 w-max max-w-[calc(100vw-1.5rem)] pb-[env(safe-area-inset-bottom)] transition-opacity duration-300 ${
          inactive ? 'opacity-35 hover:opacity-100' : 'opacity-100'
        }`}
      >
        {audioFailed && (
          <div
            role="status"
            className="liquid-glass rounded-full px-5 py-2 text-sm text-[#f5f0df]"
          >
            Audio could not be loaded.
          </div>
        )}

        {(soundBlocked || needsResume) && (
          <button
            type="button"
            onClick={onPlaySound}
            onPointerMove={handleGlassPointerMove}
            className="liquid-glass-strong btn-bougainvillea glass-interactive focus-ring-gold rounded-full min-h-[48px] px-5 py-2 text-sm sm:text-base font-medium flex items-center gap-2 cursor-pointer"
          >
            <VolumeIcon className="w-4 h-4 text-[#e3b866]" />
            <span>{needsResume ? 'Resume sound' : 'Play sound'}</span>
            <BougainvilleaButtonSprig flipX className="w-6 h-4 shrink-0" />
          </button>
        )}

        <nav
          aria-label="Video and audio controls"
          onPointerMove={handleGlassPointerMove}
          className="liquid-glass btn-bougainvillea rounded-full px-2.5 sm:px-3.5 pt-1 pb-1.5 flex flex-col items-center gap-1"
        >
          <div className="flex items-center justify-center gap-0.5 sm:gap-1.5">
            <BougainvilleaButtonSprig className="w-5 h-3.5 sm:w-6 sm:h-4 shrink-0 ml-0.5 opacity-95" />
            <button
              type="button"
              onClick={onTogglePlayPause}
              aria-pressed={!isPlaying}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="glass-interactive focus-ring-gold rounded-full min-h-[48px] min-w-[44px] px-2.5 sm:px-3.5 py-2 text-sm font-medium text-[#f5f0df] flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer hover:bg-[#E8478F]/16"
            >
              {isPlaying ? (
                <>
                  <PauseIcon className="w-4 h-4" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <PlayIcon className="w-4 h-4" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              aria-pressed={isMuted}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
              className="glass-interactive focus-ring-gold rounded-full min-h-[48px] min-w-[44px] px-2.5 sm:px-3.5 py-2 text-sm font-medium text-[#f5f0df] flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer hover:bg-[#E8478F]/16"
            >
              {isMuted ? (
                <>
                  <MuteIcon className="w-4 h-4 text-[#e3b866]" />
                  <span>Unmute</span>
                </>
              ) : (
                <>
                  <VolumeIcon className="w-4 h-4" />
                  <span>Mute</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onReplay}
              aria-label="Replay"
              className="glass-interactive focus-ring-gold rounded-full min-h-[48px] min-w-[44px] px-2.5 sm:px-3.5 py-2 text-sm font-medium text-[#f5f0df] flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer hover:bg-[#E8478F]/16"
            >
              <ReplayIcon className="w-4 h-4" />
              <span>Replay</span>
            </button>
            <BougainvilleaButtonSprig flipX className="w-5 h-3.5 sm:w-6 sm:h-4 shrink-0 mr-0.5 opacity-95" />
          </div>

          <div
            aria-hidden="true"
            className="w-[82%] h-[3px] rounded-full bg-[#cfebd3]/25 overflow-hidden"
          >
            <div
              className="h-full bg-gradient-to-r from-[#E8478F] via-[#F5A6C8] to-[#e3b866] transition-[width] duration-150 ease-linear"
              style={{ width: `${Math.round(audioProgress * 100)}%` }}
            />
          </div>
        </nav>
      </div>
    </section>
  );
};
