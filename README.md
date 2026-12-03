# PlateView — Offline WebGL2 PBR & Table-AR Menu Prototype

**Live Demo:** [aaditya0815.github.io/plateview-ar-menu-demo](https://aaditya0815.github.io/plateview-ar-menu-demo/)

A zero-dependency, offline-capable **Three.js WebGL2 PBR** prototype built for interactive 3D culinary visualization, kitchen plating SOP walkthroughs, and browser-based Table AR. All rendering dependencies (`three.min.js`, `OrbitControls.js`, `RoomEnvironment.js`) are bundled locally so the demo works with zero external network calls.

---

## Technical Highlights

* **Procedural WebGL2 PBR Dish Engine (`dish3d.js` — 900 LOC):** Five multi-component procedural 3D dish models featuring hammered-copper normal/bump maps, ACES Filmic studio reflections (`RoomEnvironment`), clearcoat mirror glaze, reflective gold-leaf shaders, and animated rising steam particles.
* **Dynamic Dining Lighting:** Live environment switching across *Kitchen Pass (CRI 97+)*, *Candlelight (2700K)*, and *Daylight Terrace*.
* **3D Callout Pins & Plating SOP Explode Mode:** Smooth camera interpolation to interactive 3D world-space pins (ingredients, allergens, scale anchors) plus an animated layer-explode mode for kitchen plating training.
* **1:1 Scale Caliper & Browser Table AR (`app.js` — 602 LOC):** Fixed `26 cm` true-scale reference ring paired with live webcam Table AR overlay (when served over HTTPS or `localhost`).

---

## Run Locally

Open `index.html` directly in any modern browser, or serve locally for webcam Table AR access:

```bash
python -m http.server 8080
# Open http://localhost:8080
```

---

## License

Released under the [MIT License](LICENSE).
