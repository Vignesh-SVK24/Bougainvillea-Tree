import React from 'react';
import { handleGlassPointerMove } from '../utils/glassPointer';
import { BougainvilleaButtonSprig } from './plants';

interface SkipIntroButtonProps {
  onClick: () => void;
}

export const SkipIntroButton: React.FC<SkipIntroButtonProps> = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    onPointerMove={handleGlassPointerMove}
    className="liquid-glass btn-bougainvillea glass-interactive focus-ring-gold rounded-full min-h-[48px] px-4 py-2.5 text-sm font-medium flex items-center gap-2 cursor-pointer"
  >
    <BougainvilleaButtonSprig className="w-6 h-4 shrink-0" />
    <span>Skip intro</span>
    <BougainvilleaButtonSprig flipX className="w-5 h-3.5 shrink-0 opacity-90" />
  </button>
);
