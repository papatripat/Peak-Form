import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useWorkout } from '../../context/WorkoutContext'
import { workoutPlans } from '../../data/workoutPlans'
import { HiOutlineFire, HiOutlineClock, HiOutlineBolt, HiOutlineChartBar, HiOutlineArrowRight } from 'react-icons/hi2'
import './Home.css'

export default function Home() {
    const { user } = useAuth()
    const { getWeeklyStats, getStreak, workoutLogs } = useWorkout()
    const weeklyStats = getWeeklyStats()
    const streak = getStreak()
    const recentLogs = workoutLogs.slice(0, 3)

    const quickStats = [
        { label: 'Streak', value: streak, unit: 'days', icon: HiOutlineFire, color: '#C4A35A', bg: 'rgba(196,163,90,0.1)' },
        { label: 'This Week', value: weeklyStats.workouts, unit: 'workouts', icon: HiOutlineBolt, color: '#1B365D', bg: 'rgba(27,54,93,0.08)' },
        { label: 'Minutes', value: weeklyStats.totalMinutes, unit: 'min', icon: HiOutlineClock, color: '#2A7FB5', bg: 'rgba(42,127,181,0.08)' },
        { label: 'Calories', value: weeklyStats.totalCalories, unit: 'kcal', icon: HiOutlineChartBar, color: '#2D9F6F', bg: 'rgba(45,159,111,0.08)' },
    ]

    const featuredPlans = workoutPlans.slice(0, 4)

    return (
        <div className="home-page container">
            {/* Hero Stats */}
            <section className="home-hero animate-fade-in">
                <div className="hero-stats-grid">
                    {quickStats.map((stat, i) => {
                        const Icon = stat.icon
                        return (
                            <div key={stat.label} className={`stat-card animate-slide-up stagger-${i + 1}`}>
                                <div className="stat-icon-wrap" style={{ background: stat.bg }}>
                                    <Icon size={20} style={{ color: stat.color }} />
                                </div>
                                <div className="stat-value">{stat.value}</div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                        )
                    })}
                </div>
            </section>

            {/* Today's Goal */}
            <section className="home-section animate-slide-up stagger-3">
                <div className="today-card">
                    <div className="today-content">
                        <p className="today-label">Today's Goal</p>
                        <h3 className="today-title">Complete 1 Workout</h3>
                        <div className="today-progress-bar">
                            <div
                                className="today-progress-fill"
                                style={{
                                    width: workoutLogs.some(l => l.date === new Date().toISOString().split('T')[0]) ? '100%' : '0%'
                                }}
                            ></div>
                        </div>
                    </div>
                    <div className="today-emoji">
                        {workoutLogs.some(l => l.date === new Date().toISOString().split('T')[0]) ? '🎉' : '💪'}
                    </div>
                </div>
            </section>

            {/* Quick Start */}
            <section className="home-section animate-slide-up stagger-4">
                <div className="section-header">
                    <h3 className="section-title">Quick Start</h3>
                    <Link to="/workouts" className="section-link">
                        See All <HiOutlineArrowRight size={14} />
                    </Link>
                </div>
                <div className="quick-plans-scroll">
                    {featuredPlans.map(plan => (
                        <Link to={`/workouts/${plan.id}`} key={plan.id} className="quick-plan-card">
                            <div className="quick-plan-emoji">{plan.image}</div>
                            <div className="quick-plan-bg" style={{ background: plan.color }}></div>
                            <div className="quick-plan-info">
                                <h4>{plan.name}</h4>
                                <p>{plan.duration} min · {plan.difficulty}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Recent Activity */}
            <section className="home-section animate-slide-up stagger-5">
                <div className="section-header">
                    <h3 className="section-title">Recent Activity</h3>
                    <Link to="/progress" className="section-link">
                        View All <HiOutlineArrowRight size={14} />
                    </Link>
                </div>
                <div className="recent-list">
                    {recentLogs.length > 0 ? recentLogs.map(log => (
                        <div key={log.id} className="recent-item">
                            <div className="recent-icon">
                                {workoutPlans.find(p => p.id === log.planId)?.image || '🏋️'}
                            </div>
                            <div className="recent-info">
                                <h4>{log.planName}</h4>
                                <p>{log.duration} min · {log.calories} kcal</p>
                            </div>
                            <div className="recent-date">
                                {new Date(log.date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                            </div>
                        </div>
                    )) : (
                        <div className="empty-state">
                            <p>No workouts yet. Start your first one! 🚀</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}
