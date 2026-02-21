import { useParams, Link, useNavigate } from 'react-router-dom'
import { workoutPlans } from '../../data/workoutPlans'
import { HiOutlineArrowLeft, HiOutlineClock, HiOutlineFire } from 'react-icons/hi2'
import './Workouts.css'

export default function WorkoutDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const plan = workoutPlans.find(p => p.id === id)

    if (!plan) {
        return (
            <div className="workout-detail container">
                <p className="empty-state">Workout not found</p>
                <Link to="/workouts" className="btn btn-primary">Back to Workouts</Link>
            </div>
        )
    }

    const getDifficultyClass = (d) => {
        if (d === 'Beginner') return 'badge-success'
        if (d === 'Intermediate') return 'badge-warning'
        return 'badge-error'
    }

    return (
        <div className="workout-detail container">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <HiOutlineArrowLeft size={18} />
                Back
            </button>

            <div className="detail-hero animate-fade-in">
                <div className="detail-emoji">{plan.image}</div>
                <h1 className="detail-name">{plan.name}</h1>
                <span className={`badge ${getDifficultyClass(plan.difficulty)}`} style={{ marginBottom: 8 }}>
                    {plan.difficulty}
                </span>
                <p className="detail-desc">{plan.description}</p>

                <div className="detail-stats">
                    <div className="detail-stat">
                        <div className="detail-stat-value">{plan.duration}</div>
                        <div className="detail-stat-label">Minutes</div>
                    </div>
                    <div className="detail-stat">
                        <div className="detail-stat-value">{plan.calories}</div>
                        <div className="detail-stat-label">Calories</div>
                    </div>
                    <div className="detail-stat">
                        <div className="detail-stat-value">{plan.exercises.length}</div>
                        <div className="detail-stat-label">Exercises</div>
                    </div>
                </div>
            </div>

            <div className="section-header" style={{ marginTop: 24 }}>
                <h3 className="section-title">Exercises</h3>
            </div>

            <div className="exercise-list">
                {plan.exercises.map((ex, i) => (
                    <div key={i} className={`exercise-item animate-slide-up stagger-${Math.min(i + 1, 6)}`}>
                        <div className="exercise-num">{i + 1}</div>
                        <div className="exercise-info">
                            <div className="exercise-name">{ex.name}</div>
                            <div className="exercise-meta">
                                {ex.sets} sets · {ex.reps} · {ex.rest}s rest
                            </div>
                        </div>
                        <div className="exercise-muscle">{ex.muscle}</div>
                    </div>
                ))}
            </div>

            <Link to={`/workouts/${plan.id}/active`} className="btn btn-primary start-workout-btn">
                🚀 Start Workout
            </Link>
        </div>
    )
}
