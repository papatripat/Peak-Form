import { useAuth } from '../../context/AuthContext'
import { useWorkout } from '../../context/WorkoutContext'
import { useTheme } from '../../context/ThemeContext'
import { useNavigate } from 'react-router-dom'
import {
    HiOutlineArrowRightOnRectangle, HiOutlineCog6Tooth, HiOutlineTrophy,
    HiOutlineFire, HiOutlineClock, HiOutlineChartBar, HiOutlineMoon,
    HiOutlineSun, HiOutlineBell, HiOutlineShieldCheck
} from 'react-icons/hi2'
import './Profile.css'

export default function Profile() {
    const { user, signOut, updateProfile } = useAuth()
    const { workoutLogs, getStreak } = useWorkout()
    const { isDark, toggleTheme } = useTheme()
    const navigate = useNavigate()
    const streak = getStreak()

    const totalMinutes = workoutLogs.reduce((s, l) => s + l.duration, 0)
    const totalCalories = workoutLogs.reduce((s, l) => s + l.calories, 0)

    const handleSignOut = () => {
        signOut()
        navigate('/login')
    }

    const achievements = [
        { icon: '🔥', label: 'First Streak', unlocked: streak >= 3 },
        { icon: '💪', label: '10 Workouts', unlocked: workoutLogs.length >= 10 },
        { icon: '🏆', label: '50 Workouts', unlocked: workoutLogs.length >= 50 },
        { icon: '⚡', label: 'Speed Demon', unlocked: workoutLogs.some(l => l.category === 'hiit') },
        { icon: '🧘', label: 'Zen Master', unlocked: workoutLogs.some(l => l.category === 'yoga') },
        { icon: '🎯', label: 'Core King', unlocked: workoutLogs.some(l => l.category === 'core') },
    ]

    const profileStats = [
        { label: 'Workouts', value: workoutLogs.length, icon: HiOutlineTrophy, color: '#1B365D' },
        { label: 'Streak', value: streak, icon: HiOutlineFire, color: '#C4A35A' },
        { label: 'Hours', value: Math.round(totalMinutes / 60), icon: HiOutlineClock, color: '#2A7FB5' },
        { label: 'Calories', value: totalCalories.toLocaleString(), icon: HiOutlineChartBar, color: '#2D9F6F' },
    ]

    return (
        <div className="profile-page container">
            {/* Profile Header */}
            <div className="profile-header animate-fade-in">
                <div className="profile-avatar-large">
                    {user?.displayName?.charAt(0) || '?'}
                </div>
                <h2 className="profile-name">{user?.displayName}</h2>
                <p className="profile-email">{user?.email}</p>
                <p className="profile-joined">Member since {new Date(user?.joinDate || Date.now()).toLocaleDateString('en', { month: 'long', year: 'numeric' })}</p>
            </div>

            {/* Stats */}
            <div className="profile-stats animate-slide-up stagger-1">
                {profileStats.map(stat => {
                    const Icon = stat.icon
                    return (
                        <div key={stat.label} className="profile-stat-item">
                            <Icon size={16} style={{ color: stat.color }} />
                            <div className="profile-stat-value">{stat.value}</div>
                            <div className="profile-stat-label">{stat.label}</div>
                        </div>
                    )
                })}
            </div>

            {/* Achievements */}
            <section className="profile-section animate-slide-up stagger-2">
                <h3 className="section-title">Achievements</h3>
                <div className="achievements-grid">
                    {achievements.map(ach => (
                        <div key={ach.label} className={`achievement-item ${ach.unlocked ? 'unlocked' : 'locked'}`}>
                            <span className="achievement-icon">{ach.icon}</span>
                            <span className="achievement-label">{ach.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Settings */}
            <section className="profile-section animate-slide-up stagger-3">
                <h3 className="section-title">Settings</h3>
                <div className="settings-list">
                    <div className="settings-item">
                        <div className="settings-item-left">
                            {isDark ? <HiOutlineMoon size={20} /> : <HiOutlineSun size={20} />}
                            <span>Dark Mode</span>
                        </div>
                        <button
                            className={`toggle-switch ${isDark ? 'toggle-on' : ''}`}
                            onClick={toggleTheme}
                        >
                            <div className="toggle-thumb"></div>
                        </button>
                    </div>
                    <div className="settings-item">
                        <div className="settings-item-left">
                            <HiOutlineBell size={20} />
                            <span>Notifications</span>
                        </div>
                        <button className="toggle-switch toggle-on">
                            <div className="toggle-thumb"></div>
                        </button>
                    </div>
                    <div className="settings-item">
                        <div className="settings-item-left">
                            <HiOutlineShieldCheck size={20} />
                            <span>Privacy</span>
                        </div>
                        <span style={{ color: 'var(--text-muted)', fontSize: 'var(--font-sm)' }}>Public</span>
                    </div>
                </div>
            </section>

            {/* Sign Out */}
            <button className="btn btn-secondary sign-out-btn animate-slide-up stagger-4" onClick={handleSignOut}>
                <HiOutlineArrowRightOnRectangle size={20} />
                Sign Out
            </button>
        </div>
    )
}
