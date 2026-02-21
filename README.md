# ⛰️ Peak Form — Fitness Tracker PWA

A modern, mobile-first fitness tracker Progressive Web App with workout plans, progress analytics, and social sharing features.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?logo=chartdotjs&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Ready-FFCA28?logo=firebase&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-Installable-5A0FC8?logo=pwa&logoColor=white)

## ✨ Features

### 🏋️ Workout Plans
- 8 pre-built workout plans across 6 categories (Strength, HIIT, Cardio, Yoga, Core, Full Body)
- Detailed exercise breakdowns with sets, reps, and rest times
- Category filtering and difficulty badges

### ⏱️ Active Workout Tracker
- Step-by-step exercise guidance with live timer
- Set completion tracking with visual dots
- Auto rest countdown between sets
- Workout completion summary with stats

### 📊 Progress Analytics
- **Weekly Bar Chart** — Minutes per day
- **Monthly Line Chart** — Workout trend over time
- **Category Doughnut** — Breakdown by workout type
- Stats dashboard: streak, total workouts, time, calories
- Full workout history log

### 👥 Social Features
- Community achievement feed with likes & comments
- Web Share API integration for sharing achievements
- Weekly leaderboard with podium display

### 👤 Profile & Settings
- Achievement badges (locked/unlocked system)
- Dark/Light mode toggle
- Notification & privacy settings

### 📱 PWA
- Installable from browser
- Service worker with offline caching
- Mobile-optimized with bottom navigation

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/papatripat/peak-form.git
cd peak-form

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Demo Login
The app comes with pre-filled demo credentials:
- **Email:** `demo@peakform.app`
- **Password:** `demo123`

### Build for Production

```bash
npm run build
npm run preview
```

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **Vite 7** | Build tool & dev server |
| **Chart.js** + react-chartjs-2 | Analytics charts |
| **Firebase** | Auth & database (config-ready) |
| **vite-plugin-pwa** | Service worker & manifest |
| **react-router-dom** | Client-side routing |
| **react-icons** | Heroicons 2 icon set |
| **date-fns** | Date utilities |

## 📁 Project Structure

```
src/
├── components/
│   └── Layout/          # AppShell, Header, BottomNav
├── context/             # AuthContext, WorkoutContext, ThemeContext
├── data/                # Workout plans data
├── pages/
│   ├── Auth/            # Login, Register
│   ├── Home/            # Dashboard
│   ├── Workouts/        # Plans, Detail, Active Workout
│   ├── Progress/        # Analytics with Chart.js
│   ├── Social/          # Feed, Leaderboard
│   └── Profile/         # Settings & Achievements
└── index.css            # Design system (light/dark)
```

## 🎨 Design

- **Light theme** by default with navy (`#1B365D`) and gold (`#C4A35A`) palette
- **Dark mode** available via Profile → Settings toggle
- Glass-morphism, smooth animations, Inter typography
- Mobile-first responsive layout (centered on desktop)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
