# RegattaFlow

**RegattaFlow** is a web application for managing boat race schedules, finals, skippers, crews, club memberships, and live rankings. Enhanced with a lightweight machine learning pipeline for race outcome predictions.

---

## Application Modules

### 1. Event & Schedule Management
Organizes the full competition calendar from preliminary races to the championship stage.
- **Race Timeline:** Create, update, and browse scheduled boat race events with dates, venues, and race categories.
- **Stage Structuring:** Separate qualifying heats from final championship events.
- **Entry Lists:** Assign registered skippers and crews to specific scheduled races.

### 2. Skipper, Crew & Membership Management
Centralizes participant records and organizational affiliations.
- **Skipper Profiles:** Store skipper identities, registration details, and historical race records.
- **Crew Rosters:** Link assigned crew members to each skipper and boat entry per event.
- **Club Memberships:** Track club or federation affiliations and filter standings by club.

### 3. Scoring & Live Rankings
Automates point calculation and competition leaderboards.
- **Result Entry:** Record finish positions, race times, and penalties for each completed race.
- **Automated Point Calculation:** Compute points per skipper using configurable scoring rules.
- **Live Standings:** Display real-time individual and club leaderboards updated immediately after race results are saved.

### 4. Finals & Season Progression
Tracks qualification paths across multi-stage tournaments or full seasons.
- **Cumulative Season Points:** Aggregate scores across all scheduled qualifying events.
- **Final Qualification:** Automatically determine which skippers advance to the final championship lineup based on cumulative standings or heat placements.
- **Championship View:** Highlight final matchups, qualified crews, and final podium outcomes.

### 5. Race Prediction & Analytics (ML Module)
Provides lightweight, pre-race predictive insights without heavy runtime overhead.
- **Offline Model Training (Python):** Train a tabular model (`scikit-learn`) on historical race data (past placements, average points, crew continuity, and club form) and export it to `.onnx` format.
- **In-App Inference (Node.js):** Load the pre-trained `.onnx` model in Express via `onnxruntime-node` to serve win and podium probabilities before races start.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, React Router, Axios |
| **Backend API** | Node.js, Express, `onnxruntime-node` |
| **Database** | MySQL |
| **ML Pipeline (Offline)** | Python, `scikit-learn`, `pandas`, `skl2onnx` / `onnx` |
| **Deployment** | Netlify (Frontend), Render (Express API + ONNX inference), Free MySQL Host |

---

## Runtime & Environment Requirements

- **Node.js:** `>= 22.x`
- **Package Manager:** `npm >= 10.x`
- **Database:** MySQL `8.4`
- **Python (Not required on production server):** Python `>= 3.11` with a virtual environment (`.venv`)
