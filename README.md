# Bougainvillea Talking Tree

Single-page four-scene scroll experience built with Vite, React, TypeScript, Tailwind CSS v4, Motion (`motion/react`), and Three.js (`@react-three/fiber` v9).

## Development, Preview & Build
```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Customizing Media, Stone & Animations

1. **Logo (`public/media/logo.jpg`)**:
   - Place the updated logo image in `public/media/` and update `MEDIA_PATHS.logo` in `src/config/media.ts`.
   - To replace the logo reveal animation, edit `src/components/LogoReveal.tsx`.

2. **Background Tree Video (`public/media/bougainvillea.mp4`)**:
   - Place your `.mp4` video in `public/media/` and update `MEDIA_PATHS.video`, `MEDIA_PATHS.poster`, and `MEDIA_PATHS.fallback` in `src/config/media.ts`.
   - The video stage in `src/components/SceneVideo.tsx` and `src/components/FadingVideo.tsx` renders at full `9:16` (`aspect-[9/16]`) using `object-contain` with zero cropping, zero overlays, and square corners at rest.
   - `vite.config.ts` keeps any unbundled original video (`public/bougainvilla video.mp4`) out of the production `dist/` bundle without moving or deleting it.

3. **Audio**:
   - Sound is embedded inside `public/media/bougainvillea.mp4`, with `AUDIO_MODE = 'video'` in `src/config/media.ts`.
   - If using a separate audio file, place it in `public/media/`, update `MEDIA_PATHS.audio`, and set `AUDIO_MODE = 'separate'`.

4. **3D Stone**:
   - Adjust rotation speed (`rotationSpeed`) and float amplitude (`floatAmplitude`) in `STONE_CONFIG` inside `src/config/media.ts`.
   - Procedural boulder shape, moss distribution, lighting, ferns, and pebbles live in `src/components/NaturalStoneScene.tsx`.

5. **Bougainvillea Theme, Plant Depth Layers & Motion Tokens**:
   - Adjust static blur, opacity, scroll multiplier, and pointer parallax range in `PLANT_LAYER_CONFIG` inside `src/config/media.ts`.
   - Edit shared green base colors, bougainvillea palette tokens, `.liquid-glass` / `.liquid-glass-strong`, and sway/nature animation tokens in `src/styles/index.css`.
   - Original SVG bougainvillea artwork lives in `src/components/plants/Bougainvillea.tsx`, `src/components/VideoNatureFrame.tsx`, and `src/components/PlantFrame.tsx`.
