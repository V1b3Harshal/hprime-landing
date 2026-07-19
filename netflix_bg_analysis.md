# Netflix Title Page Background Design Analysis

This document provides a technical breakdown of how Netflix implements its signature background artwork and blended-blur layouts on public title pages like [Stranger Things](https://www.netflix.com/in/title/80057281).

---

## 1. Core Visual Architecture (The 3-Layer Stack)
Netflix overlays multiple elements on top of each other using absolute positioning (`position: absolute`) and coordinate control to achieve a unified, cinematic visual design.

```mermaid
graph TD
    A["Layer 3: Gradient Vignette Overlays<br>(Fade-to-Black & Left Text Readability Overlay)"] --> B["Layer 2: Hero Container<br>(Sharp, clear image/video backdrop with rounded corners)"]
    B --> C["Layer 1: Ambient Background Container<br>(Highly blurred, letterbox filler backdrop)"]
```

---

## 2. Technical Implementation Details

### Layer 1: Ambient Blur Container (The Background Canvas)
To prevent hard edges or awkward letterboxing on wider displays, a duplicate of the key art is set as a full-viewport ambient backdrop.
* **Mechanism:** A container occupying `100vw` / `100vh` contains a duplicate background image.
* **Key CSS:**
  ```css
  .ambient-background {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: url('stranger-things-poster-blurred.jpg');
    background-size: cover;
    background-position: center;
    filter: blur(20px); /* Heavy CSS blur */
    opacity: 0.35;      /* Low opacity so it acts as a subtle glow */
    z-index: 1;
  }
  ```

---

### Layer 2: Main Hero Card (The Clear Focal Area)
The primary artwork or trailer video is displayed in a centered, rounded-corner card layout.
* **Mechanism:** A wrapper with rounded corners and clipped boundaries hides overflowing media.
* **Key CSS:**
  ```css
  .hero-card {
    position: relative;
    z-index: 2;
    border-radius: 8px; /* Rounded corners */
    overflow: hidden;   /* Clips child images/videos to the rounded border */
  }
  
  .hero-card-media {
    width: 100%;
    height: 100%;
    object-fit: cover;  /* Keeps artwork aspect-ratio scaled correctly */
  }
  ```

---

### Layer 3: Linear & Radial Gradient Overlays (Vignette)
Two distinct transparent gradients sit on top of the clear artwork to darken portions of the image, keeping UI text readable.
* **Mechanism:** Absolute overlays positioned on top of the hero artwork.
* **Key CSS:**
  ```css
  /* Vertical Fade: Blends the bottom edge into the dark page body background */
  .vignette-bottom {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 30%; /* Only fades the lower section */
    background-image: linear-gradient(to top, #121212 0%, rgba(18, 18, 18, 0) 100%);
    z-index: 3;
  }

  /* Horizontal Fade: darkens the left side behind the title text */
  .vignette-left {
    position: absolute;
    top: 0;
    left: 0;
    width: 50%;
    height: 100%;
    background-image: linear-gradient(to right, rgba(18, 18, 18, 0.9) 0%, rgba(18, 18, 18, 0) 100%);
    z-index: 3;
  }
  ```

---

## 3. Summary of Key Techniques
1. **CSS Filter Blur (`filter: blur(Npx)`):** Used only on the ambient background wrapper to create the atmospheric color spill.
2. **Layer Separation:** Content and sharp images are given a higher `z-index` so they are not affected by the background blur.
3. **Linear Gradients:** Double-overlay system (`to top` and `to right`) using the base dark background color (`rgba(18, 18, 18, ...)`) to integrate artwork with the UI page flow.
