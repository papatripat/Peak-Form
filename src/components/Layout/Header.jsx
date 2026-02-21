import { useAuth } from '../../context/AuthContext'
import { useWorkout } from '../../context/WorkoutContext'
import { HiOutlineBell, HiOutlineFire } from 'react-icons/hi2'
import './Header.css'

export default function Header() {
    const { user } = useAuth()
    const { getStreak } = useWorkout()
    const streak = getStreak()

    const getGreeting = () => {
        const hour = new Date().getHours()
        if (hour < 12) return 'Good Morning'
        if (hour < 17) return 'Good Afternoon'
        return 'Good Evening'
    }

    const firstName = user?.displayName?.split(' ')[0] || 'Athlete'

    return (
        <header className="app-header glass">
            <div className="header-content">
                <div className="header-left">
                    <p className="header-greeting">{getGreeting()}</p>
                    <h2 className="header-name">{firstName} 👋</h2>
                </div>
                <div className="header-right">
                    {streak > 0 && (
                        <div className="streak-badge">
                            <HiOutlineFire className="streak-icon" />
                            <span>{streak}</span>
                        </div>
                    )}
                    <button className="btn-icon header-bell">
                        <HiOutlineBell size={22} />
                        <span className="bell-dot"></span>
                    </button>
                </div>
            </div>
        </header>
    )
}
