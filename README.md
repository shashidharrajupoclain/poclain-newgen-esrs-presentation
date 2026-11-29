# NEW!GEN 2030 × CSR — Poclain Hydraulics
**Integrated Report Preview (FY2025, pre-CSRD, ESRS-aligned)**

Executive Presentation designed for the **Group Secretary General**, presented by **Shashidhar Raju**, CSR/sustainability reporting apprentice.

---

## 1. Quick Start & Offline Operation

1. **Double-click `index.html`** in any modern web browser (Google Chrome, Safari, Brave, Edge, Firefox).
2. **100% Offline**: No local web server, no build step, no NPM dependencies, no CDN fetches. All scripts (Three.js r160, GSAP 3.12.5, D3 v7.9) and font files (Inter woff2) are bundled locally in `/vendor` and `/assets`.
3. **Double-click verification**: Uses classic `<script>` tags without ES module imports to avoid browser `file://` CORS security blocks.

---

## 2. Navigation & Presenter Controls

| Key / Gesture | Action | Description |
|---|---|---|
| `→` / `Space` / `PageDown` / `↓` | **Next Slide** | Advance with forward entrance transitions |
| `←` / `PageUp` / `↑` | **Previous Slide** | Reversible exit transitions back to previous screen |
| `Home` / `End` | **First / Last** | Jump directly to Slide 1 (Title) or Slide 7 (Closing) |
| `N` | **Speaker Notes** | Toggle slide-over speaker notes panel (Claim → Evidence → Caveat → Next step) |
| `O` | **Overview Grid** | Toggle full 7-screen interactive slide thumbnail grid |
| `F` | **Fullscreen** | Enter / exit browser native fullscreen mode |
| `B` | **Blackout** | Blank the screen to pause and direct attention to the presenter |
| `P` | **Print / PDF** | Trigger print-friendly preview (outputs 7 clean landscape pages via `@media print`) |
| **Click Zones** | **Next / Prev** | Left 80px zone clicks back; right 80px zone clicks forward |
| **Touch Swipe** | **Swipe Left / Right** | Natural mobile/tablet touch gesture support |
| **Slide Dots** | **Direct Navigation** | Bottom center interactive indicator dots for all 7 slides |
| **URL Hash** | **Bookmarkable** | Direct deep-linking via `#1` through `#7`; remembers last viewed slide |

---

## 3. Structure & Architecture

```
poclain-newgen-esrs-presentation/
├── index.html          # Main presentation canvas (7 slides, 16:9 letterbox)
├── README.md           # Setup, run, and shortcut reference guide
├── CHEAT-SHEET.md      # 1-page presenter cheat sheet (8–10 minute script)
├── css/
│   ├── fonts.css       # @font-face declarations for local Inter woff2
│   └── main.css        # Design system, glassmorphism, 12-col grid, @media print
├── js/
│   ├── navigation.js   # Navigation engine, keyboard, touch, hash, presenter UI
│   ├── animations.js   # GSAP reversible entrance timelines & KPI count-ups
│   └── three-scenes.js # 6 Three.js scenes (Ambient icosphere + 5 slide 3D scenes)
├── vendor/
│   ├── three.min.js    # Three.js r160 (local single bundle)
│   ├── gsap.min.js     # GSAP 3.12.5 (local entrance and counter engine)
│   └── d3.min.js       # D3 v7.9 (local charting bundle)
└── assets/
    ├── inter-regular.woff2
    ├── inter-semibold.woff2
    ├── inter-bold.woff2
    └── inter-extrabold.woff2
```

---

## 4. Visualizations & Three.js Scenes

All 3D graphics are built using vector-style, low-poly procedural geometries without external 3D asset dependencies:

- **Ambient Background**: Slowly rotating wireframe icosphere network with gold/navy floating particles and subtle mouse parallax.
- **Slide 1 (Poclain Profile)**: 3D Globe made of 2,200 points with Europe, North America, and Asia continent clusters highlighted. Features pins and glowing arcs for 8 named global sites (*Verberie HQ, Marnaz, Brno, Žiri, Pondichéry, Shanghai, Yorkville, Spilamberto*) and an orbiting value-chain ring (*Upstream → Own Operations → Downstream*).
- **Slide 2 (NEW!GEN 2030)**: 3D "NEW!GEN Hub" with central gold core node, three extruded business-axis towers (**Core Growth**, **Value Upgrade**, and **New Horizons**), and transformation-axis rings beneath (*Mindset, Global Competitiveness, Anticipate Markets*). Clicking any tower highlights its card and triggers its ESRS chips!
- **Slide 3 (Activities & CSR)**: Radial 3D "ESRS Spine" with 3 orbiting CSR theme clusters (*Industrial, Innovation, People*) connecting to 8 material ESRS nodes with glowing pulses. Fully interactive with mouse drag & touch rotation.
- **Slide 4 (Dashboard KPI)**: Animated 3D bar/line mix with Scope 1+2 GHG progression (2022–2025) growing from zero, gold target line at **−42% by 2030 (13,168 tCO₂e)**, and dual 3D radial dials for Scope 1+2 and Scope 3 targets.
- **Slide 5 (ESRS Alignment)**: Stacked 3D tiles by maturity tier (Advanced green, Consolidating orange/purple, Planned blue) intertwined with a flowing 3D timeline ribbon spanning **Next 90 Days → 2026 → 2027**.
- **2D SVG Fallbacks**: Automatic fallback diagrams for all 5 scenes when WebGL is unavailable or disabled.

---

## 5. ESRS Color System & Interactivity

Hovering any ESRS chip or element with `data-esrs` dims unrelated content and highlights all matching standards on the active slide:
- **E-Standards (E1, E2, E3, E5)**: Forest Green `#2E8B57` (`#4ADE80` glow)
- **S-Standards (S1, S2, S4)**: Deep Orange `#E07B28` (`#FB923C` glow)
- **G1 Governance**: Royal Purple `#6A3D9A` (`#C084FC` glow)
- **ESRS 2 Cross-Cutting**: Navy Blue `#3A7BD5` (`#60A5FA` glow)
- **NON-ESRS / Voluntary**: Slate Grey `#8899AA`
- **Strategy & Targets**: Gold `#C99A1B`
- **Data Gaps / Alerts**: Crimson Red `#C0392B`

---

## 6. Accessibility & Performance

- **Reduced Motion**: Fully respects `prefers-reduced-motion: reduce` by disabling fast 3D rotations and heavy translateY shifts while keeping smooth, high-legibility fades.
- **Contrast**: Text elements meet and exceed WCAG AA standards (> 12:1 contrast against dark navy `#0B1830`).
- **Resource Management**: Each slide’s Three.js scene is instantiated on slide arrival and disposed on slide exit to free GPU memory.
- **Background Throttling**: Rendering loops pause automatically when the tab is hidden via the Page Visibility API.
