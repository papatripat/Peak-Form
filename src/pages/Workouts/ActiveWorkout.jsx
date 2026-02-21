import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { workoutPlans } from '../../data/workoutPlans'
import { useWorkout } from '../../context/WorkoutContext'
import { HiOutlineXMark, HiOutlineForward, HiOutlineCheck } from 'react-icons/hi2'
import './Workouts.css'

export default function ActiveWorkout() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { logWorkout } = useWorkout()
    const plan = workoutPlans.find(p => p.id === id)

    const [exerciseIndex, setExerciseIndex] = useState(0)
    const [currentSet, setCurrentSet] = useState(1)
    const [timer, setTimer] = useState(0)
    const [isResting, setIsResting] = useState(false)
    const [restTime, setRestTime] = useState(0)
    const [completed, setCompleted] = useState(false)
    const [startTime] = useState(Date.now())
    const intervalRef = useRef(null)

    const exercise = plan?.exercises[exerciseIndex]

    // Main timer
    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setTimer(t => t + 1)
        }, 1000)
        return () => clearInterval(intervalRef.current)
    }, [])

    // Rest timer
    useEffect(() => {
        if (!isResting) return
        if (restTime <= 0) {
            setIsResting(false)
            return
        }
        const t = setTimeout(() => setRestTime(r => r - 1), 1000)
        return () => clearTimeout(t)
    }, [isResting, restTime])

    if (!plan) {
        navigate('/workouts')
        return null
    }

    const formatTime = (s) => {
        const m = Math.floor(s / 60)
        const sec = s % 60
        return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`
    }

    const handleCompleteSet = () => {
        if (currentSet < exercise.sets) {
            setCurrentSet(s => s + 1)
            setIsResting(true)
            setRestTime(exercise.rest)
        } else {
            // Move to next exercise
            if (exerciseIndex < plan.exercises.length - 1) {
                setExerciseIndex(i => i + 1)
                setCurrentSet(1)
                setIsResting(true)
                setRestTime(exercise.rest)
            } else {
                // Workout complete!
                clearInterval(intervalRef.current)
                const duration = Math.round((Date.now() - startTime) / 60000)
                logWorkout({
                    planId: plan.id,
                    planName: plan.name,
                    category: plan.category,
                    duration: duration || plan.duration,
                    calories: plan.calories,
                    exercises: plan.exercises.length,
                    rating: 5
                })
                setCompleted(true)
            }
        }
    }

    const handleSkip = () => {
        if (exerciseIndex < plan.exercises.length - 1) {
            setExerciseIndex(i => i + 1)
            setCurrentSet(1)
            setIsResting(false)
        } else {
            handleCompleteSet()
        }
    }

    const progress = ((exerciseIndex * exercise?.sets + currentSet - 1) /
        plan.exercises.reduce((s, e) => s + e.sets, 0)) * 100

    if (completed) {
        const duration = Math.round((Date.now() - startTime) / 60000) || plan.duration
        return (
            <div className="workout-complete animate-fade-in">
                <div className="complete-emoji">🏆</div>
                <h1 className="complete-title">Workout Complete!</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Great job finishing {plan.name}!</p>
                <div className="complete-stats">
                    <div className="complete-stat">
                        <div className="complete-stat-value">{duration}</div>
                        <div className="complete-stat-label">Minutes</div>
                    </div>
                    <div className="complete-stat">
                        <div className="complete-stat-value">{plan.calories}</div>
                        <div className="complete-stat-label">Calories</div>
                    </div>
                    <div className="complete-stat">
                        <div className="complete-stat-value">{plan.exercises.length}</div>
                        <div className="complete-stat-label">Exercises</div>
                    </div>
                </div>
                <div className="complete-actions">
                    <button className="btn btn-primary" onClick={() => navigate('/')}>Back to Home</button>
                    <button className="btn btn-secondary" onClick={() => navigate('/progress')}>View Progress</button>
                </div>
            </div>
        )
    }

    return (
        <div className="active-workout">
            <div className="active-header">
                <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}>
                    <HiOutlineXMark size={20} />
                </button>
                <span className="active-progress-text">
                    Exercise {exerciseIndex + 1}/{plan.exercises.length}
                </span>
                <span className="active-timer" style={{ fontSize: 'var(--font-lg)' }}>
                    {formatTime(timer)}
                </span>
            </div>

            <div className="active-progress-bar">
                <div className="active-progress-fill" style={{ width: `${progress}%` }}></div>
            </div>

            <div className="active-exercise-card">
                {isResting ? (
                    <>
                        <div style={{ fontSize: 48 }}>😮‍💨</div>
                        <h2 className="active-exercise-name">Rest</h2>
                        <div className="active-timer">{formatTime(restTime)}</div>
                        <button className="btn btn-outline" onClick={() => { setIsResting(false); setRestTime(0) }}>
                            Skip Rest
                        </button>
                    </>
                ) : (
                    <>
                        <div style={{ fontSize: 48 }}>{plan.image}</div>
                        <h2 className="active-exercise-name">{exercise.name}</h2>
                        <p className="active-exercise-detail">
                            {exercise.reps} · {exercise.muscle}
                        </p>
                        <div className="active-set-tracker">
                            {Array.from({ length: exercise.sets }).map((_, i) => (
                                <div
                                    key={i}
                                    className={`set-dot ${i < currentSet - 1 ? 'set-done' : ''} ${i === currentSet - 1 ? 'set-current' : ''}`}
                                ></div>
                            ))}
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-sm)' }}>
                            Set {currentSet} of {exercise.sets}
                        </p>
                    </>
                )}
            </div>

            <div className="active-actions">
                <button className="btn btn-secondary" onClick={handleSkip}>
                    <HiOutlineForward size={18} />
                    Skip
                </button>
                <button className="btn btn-primary" onClick={handleCompleteSet}>
                    <HiOutlineCheck size={18} />
                    {currentSet >= exercise.sets && exerciseIndex >= plan.exercises.length - 1
                        ? 'Finish'
                        : 'Complete Set'}
                </button>
            </div>
        </div>
    )
}
