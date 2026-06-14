# 🎬 Cinematic Scroll-Sequence Portfolio

A high-end, award-standard scrollytelling portfolio centering a scroll-linked high-performance image sequence scrubbing mechanism drawn onto an HTML5 Canvas.

## 🛠️ Configuration & Customization Guide

### 1. Dropping Sequence Frames

* Place your ordered JPEGs inside the public folder. The default folder path template is:
  `/public/sequence/frame_0001.jpg` up to `/public/sequence/frame_0150.jpg`.
* Files must be zero-padded to 4 digits (e.g. `frame_0001.jpg` to `frame_0150.jpg`).

### 2. Changing the Frame Count

Open `/src/types.ts` and modify the config constants:

```typescript
export const FRAME_COUNT = 150; // Set to your exact number of images
```

If your file naming structure differs, adjust the `getFramePath` helper inside `/src/types.ts`:

```typescript
export function getFramePath(index: number): string {
  const paddedIndex = String(index).padStart(4, "0");
  return `/sequence/frame_${paddedIndex}.jpg`;
}
```

### 3. Tuning Scroll Spring Physics (Damping, Stiffness)

Open `/src/components/CanvasStage.tsx` where the Framer Motion `useSpring` is declared:

```typescript
const smoothProgress = useSpring(scrollYProgress, {
  stiffness: 120, // Increase for instantaneous reaction, decrease for slower, cinematic slides
  damping: 32,    // Increase to suppress spring oscillations and strobe effects
  restDelta: 0.0005,
});
```

* **Stiffness (~120)** controls the strength of attraction towards target frames. Higher values result in snappier scrubbing, lower values feel floatsy.
* **Damping (~32)** prevents kinetic overshoots when users do rapid sweeps or trackball flicks.

### 4. Swapping Project Collections

Open `/src/components/SelectedWork.tsx` to alter titles, categories, years, roles, and image coverage references:

```typescript
const projects: Project[] = [
  {
    id: "pro_1",
    title: "AETHER GRID",
    category: "Generative Art & Web3D",
    role: "Lead Interactive Engineer",
    year: "2026",
    imageUrl: myImgRef, // Local import or static link
    color: "rgba(197, 168, 128, 0.15)", // Custom bounding glow color
  },
  // ... Add as many cards as desired
];
```

---

## 💎 Custom Architectural Highlights

* **Automatic Generative Fallback**: If frames fail to load (e.g. when initiating the project prior to asset delivery), the canvas automatically triggers a state-of-the-art vector renderer, translating rotating orbits, vortex knots, and wavy cords dynamically aligned with scrolling.
* **Retina High-DPI Canvas Rendering**: Dynamically checks backings and locks to `devicePixelRatio` (capped at 2 for premium frame rate preservation).
* **Parallax Sliding Layouts**: The Selected Work card components calculate mouse position vectors to offset cover frames in harmony with cursor moves.
* **Kinetic Typography Masking**: Main headers perform slow, executive vertical entry clips, eliminating load layout shifts.
