# DESIGN.md — Arjun Chawla | AI/ML Engineer (Edition 2026)

## 1. Aesthetic Direction
**Swiss Editorial × Darkroom Studio**
A high-craft, architectural AI/ML Engineering portfolio built around hairline structural grids, expressive display typography, deliberate asymmetry, and tactile micro-interactions. Rejects generic glassmorphism blobs, neon purple-cyan gradients, and default system fonts in favor of editorial precision and warm materiality.

Two curated themes:
- **Obsidian Studio (Default Dark)**: Deep charcoal-obsidian (`#0B0B0D`), warm alabaster ink (`#F4F2ED`), and electric vermilion (`#E85D3F`) accents.
- **Archival Paper (Light)**: Warm newsprint (`#F4F1EA`), deep carbon ink (`#111113`), and vermilion ink (`#D94627`).

## 2. Typography
- **Display (`--font-display`)**: `Syne` (700, 800) — bold geometric character for hero name and section headings, tight tracking (`-0.035em`).
- **Body (`--font-sans`)**: `Plus Jakarta Sans` (400, 500, 600, 700) — crisp, humanist legibility for manifesto copy and UI labels.
- **Metadata (`--font-mono`)**: `JetBrains Mono` (400, 500) — technical indices (`01`, `02`, `03`), coordinates, role stamps, and status pills.

## 3. Color Tokens
| Token | Obsidian (Dark) | Paper (Light) | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#0B0B0D` | `#F4F1EA` | Page canvas |
| `--bg-surface` | `#121216` | `#ECE8DF` | Cards & panels |
| `--bg-elevated` | `#19191F` | `#FFFFFF` | Interactive hover surfaces |
| `--ink-primary` | `#F4F2ED` | `#111113` | Headings & primary copy |
| `--ink-secondary` | `#9B9994` | `#5C5A55` | Supporting copy & captions |
| `--border-hairline` | `rgba(244,242,237,0.11)` | `rgba(17,17,19,0.12)` | Structural 1px grid lines |
| `--accent` | `#E85D3F` | `#D94627` | Primary CTAs & active indicators |
| `--accent-live` | `#D4F35A` | `#15803D` | Live availability dot |

## 4. Spatial & Layout Rules
- 12-column asymmetric editorial grid (`max-w-7xl`), with 1px hairline dividers (`border-hairline`) separating major sections.
- Generous breathing room on desktop (`py-20` to `py-28`) and crisp single-column stacking on mobile.
- Corner registration marks (`+`) on the portrait frame and key editorial modules.
- Subtle SVG film-grain overlay (`opacity: 0.03`) for tactile print depth.

## 5. Motion & Interaction
- **Kinetic Role Stamp**: Smooth vertical slide-and-fade cycle (`Web Developer` → `UI/UX Designer` → `Creative Coder`) with pause-on-hover.
- **Marquee Ticker**: Continuous, hardware-accelerated horizontal strip with subtle hover pause.
- **Tactile Buttons**: Magnetic-feel arrow translation (`translate-x-1 -translate-y-1`) and crisp border contrast shifts.
- **Reduced Motion**: Respects `prefers-reduced-motion: reduce`.
