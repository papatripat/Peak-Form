import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import AppShell from './components/Layout/AppShell'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Home from './pages/Home/Home'
import WorkoutPlans from './pages/Workouts/WorkoutPlans'
import WorkoutDetail from './pages/Workouts/WorkoutDetail'
import ActiveWorkout from './pages/Workouts/ActiveWorkout'
import Progress from './pages/Progress/ProgressDashboard'
import SocialFeed from './pages/Social/SocialFeed'
import Leaderboard from './pages/Social/Leaderboard'
import Profile from './pages/Profile/Profile'

function ProtectedRoute({ children }) {
    const { user } = useAuth()
    return user ? children : <Navigate to="/login" replace />
}

function AuthRoute({ children }) {
    const { user } = useAuth()
    return user ? <Navigate to="/" replace /> : children
}

export default function App() {
    const { user } = useAuth()

    return (
        <Routes>
            <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
            <Route path="/register" element={<AuthRoute><Register /></AuthRoute>} />
            <Route element={<ProtectedRoute><AppShell /></ProtectedRoute>}>
                <Route index element={<Home />} />
                <Route path="workouts" element={<WorkoutPlans />} />
                <Route path="workouts/:id" element={<WorkoutDetail />} />
                <Route path="workouts/:id/active" element={<ActiveWorkout />} />
                <Route path="progress" element={<Progress />} />
                <Route path="social" element={<SocialFeed />} />
                <Route path="social/leaderboard" element={<Leaderboard />} />
                <Route path="profile" element={<Profile />} />
            </Route>
            <Route path="*" element={<Navigate to={user ? "/" : "/login"} replace />} />
        </Routes>
    )
}
