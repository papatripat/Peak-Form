import { useState } from 'react'
import { Link } from 'react-router-dom'
import { workoutPlans, categories } from '../../data/workoutPlans'
import { HiOutlineClock, HiOutlineFire } from 'react-icons/hi2'
import './Workouts.css'

export default function WorkoutPlans() {
    const [activeCategory, setActiveCategory] = useState('all')

    const filtered = activeCategory === 'all'
        ? workoutPlans
        : workoutPlans.filter(p => p.category === activeCategory)

    const getDifficultyClass = (d) => {
        if (d === 'Beginner') return 'badge-success'
        if (d === 'Intermediate') return 'badge-warning'
        return 'badge-error'
    }

    return (
        <div className="workouts-page container">
            <div className="page-title-section animate-fade-in">
                <h1 className="page-title">Workout Plans</h1>
                <p className="page-subtitle">Choose your challenge</p>
            </div>

            {/* Category Filter */}
            <div className="category-scroll animate-slide-up stagger-1">
                {categories.map(cat => (
                    <button
                        key={cat.id}
                        className={`category-chip ${activeCategory === cat.id ? 'category-active' : ''}`}
                        onClick={() => setActiveCategory(cat.id)}
                    >
                        <span>{cat.icon}</span>
                        <span>{cat.name}</span>
                    </button>
                ))}
            </div>

            {/* Plans Grid */}
            <div className="plans-grid">
                {filtered.map((plan, i) => (
                    <Link
                        to={`/workouts/${plan.id}`}
                        key={plan.id}
                        className={`plan-card animate-slide-up stagger-${Math.min(i + 1, 6)}`}
                    >
                        <div className="plan-card-header" style={{ borderLeftColor: plan.color }}>
                            <div className="plan-emoji">{plan.image}</div>
                            <div className="plan-card-meta">
                                <span className={`badge ${getDifficultyClass(plan.difficulty)}`}>
                                    {plan.difficulty}
                                </span>
                            </div>
                        </div>
                        <h3 className="plan-card-title">{plan.name}</h3>
                        <p className="plan-card-desc">{plan.description}</p>
                        <div className="plan-card-stats">
                            <div className="plan-stat">
                                <HiOutlineClock size={14} />
                                <span>{plan.duration} min</span>
                            </div>
                            <div className="plan-stat">
                                <HiOutlineFire size={14} />
                                <span>{plan.calories} kcal</span>
                            </div>
                            <div className="plan-stat">
                                <span>💪</span>
                                <span>{plan.exercises.length} exercises</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}
