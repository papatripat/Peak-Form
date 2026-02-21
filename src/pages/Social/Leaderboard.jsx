import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useWorkout } from '../../context/WorkoutContext'
import { HiOutlineFire, HiOutlineTrophy } from 'react-icons/hi2'
import './Social.css'

const LEADERBOARD = [
    { rank: 1, name: 'Sarah Chen', avatar: '👩‍🦰', workouts: 124, streak: 21, score: 2480 },
    { rank: 2, name: 'Marcus Lee', avatar: '👨‍🦱', workouts: 108, streak: 15, score: 2160 },
    { rank: 3, name: 'Emma Wilson', avatar: '👩', workouts: 95, streak: 12, score: 1900 },
    { rank: 4, name: 'James Park', avatar: '👨', workouts: 89, streak: 9, score: 1780 },
    { rank: 5, name: 'Aisha Mohamed', avatar: '🧕', workouts: 82, streak: 14, score: 1640 },
    { rank: 6, name: 'Alex Rivera', avatar: '🧑', workouts: 87, streak: 12, score: 1740 },
    { rank: 7, name: 'Priya Sharma', avatar: '👩‍🦱', workouts: 76, streak: 7, score: 1520 },
    { rank: 8, name: 'David Kim', avatar: '👨‍🦲', workouts: 71, streak: 5, score: 1420 },
    { rank: 9, name: 'Luna Torres', avatar: '👩‍🦳', workouts: 65, streak: 8, score: 1300 },
    { rank: 10, name: 'Ryan O\'Brien', avatar: '👨‍🦰', workouts: 58, streak: 4, score: 1160 },
]

export default function Leaderboard() {
    const { user } = useAuth()
    const { workoutLogs, getStreak } = useWorkout()

    const userRank = LEADERBOARD.find(l => l.name === user?.displayName)?.rank || 6
    const top3 = LEADERBOARD.slice(0, 3)
    const rest = LEADERBOARD.slice(3)

    return (
        <div className="social-page container">
            <div className="page-title-section animate-fade-in">
                <h1 className="page-title">Leaderboard</h1>
                <p className="page-subtitle">Weekly rankings</p>
            </div>

            <div className="social-tabs animate-slide-up stagger-1">
                <Link to="/social" className="social-tab">Feed</Link>
                <Link to="/social/leaderboard" className="social-tab social-tab-active">Leaderboard</Link>
            </div>

            {/* Top 3 Podium */}
            <div className="podium animate-slide-up stagger-2">
                {[top3[1], top3[0], top3[2]].map((p, i) => {
                    const posClass = i === 1 ? 'podium-first' : i === 0 ? 'podium-second' : 'podium-third'
                    const medal = i === 1 ? '🥇' : i === 0 ? '🥈' : '🥉'
                    return (
                        <div key={p.rank} className={`podium-item ${posClass}`}>
                            <div className="podium-avatar">{p.avatar}</div>
                            <div className="podium-medal">{medal}</div>
                            <h4 className="podium-name">{p.name.split(' ')[0]}</h4>
                            <div className="podium-score">{p.score}</div>
                            <div className="podium-bar"></div>
                        </div>
                    )
                })}
            </div>

            {/* Rest of Leaderboard */}
            <div className="leaderboard-list animate-slide-up stagger-3">
                {rest.map(entry => {
                    const isCurrentUser = entry.name === user?.displayName
                    return (
                        <div key={entry.rank} className={`leaderboard-item ${isCurrentUser ? 'leaderboard-you' : ''}`}>
                            <div className="lb-rank">#{entry.rank}</div>
                            <div className="lb-avatar">{entry.avatar}</div>
                            <div className="lb-info">
                                <h4>{entry.name} {isCurrentUser && <span className="lb-you-badge">You</span>}</h4>
                                <div className="lb-meta">
                                    <span><HiOutlineTrophy size={12} /> {entry.workouts}</span>
                                    <span><HiOutlineFire size={12} /> {entry.streak}d</span>
                                </div>
                            </div>
                            <div className="lb-score">{entry.score}</div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
