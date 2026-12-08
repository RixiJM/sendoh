# SENDOH — Interactive Basketball Tactical Board

**Sendoh** is an interactive basketball play-diagramming and animation web application inspired by *The Hoops Geek*.

Unlike rigid, strictly step-based playbooks, Sendoh aims to offer flexible animation flows and a continuous, "as played in real time" visualization of basketball actions, while remaining fast and intuitive for coaches on the sideline or during film sessions.

---

## Current Features (v0.1 — Core Canvas & State)

- **FIBA Half-Court Coordinate Engine:** Decouples logical court dimensions (in centimeters, `1500 × 1400 cm`) from screen pixels via dynamic viewport scaling and boundary clamping.
- **Interactive Player Tokens:** Draggable player markers styled dynamically by team (`offense` / `defense`) with court boundary enforcement.
- **Dual Ball-Carrier Visualization:** Toggleable view mode (`Intuitive Mode`) that switches seamlessly between:
  - **Intuitive Mode (ON):** Renders a physical basketball tracking the ball carrier in real time.
  - **Tactical Notation Mode (OFF):** Renders a classic concentric ring around the ball handler.

---

## Tech Stack & Architecture

- **UI & Framework:** React + TypeScript + Vite
- **2D Canvas Rendering:** Konva (`react-konva`)
- **State Management:** Zustand (single source of truth for play state, player coordinates, ball possession, and view settings)

### Project Structure
```text
src/
├── canvas/          # Konva rendering layer (Board, CourtBackground, PlayerToken)
├── core/            # Domain types, FIBA court constants, and cm-to-px coordinate math
├── store/           # Zustand store (usePlayStore) and state mutations
└── App.tsx          # DOM toolbar controls and canvas layout