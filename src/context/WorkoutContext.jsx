import { createContext, useContext, useState, useEffect } from 'react'
import { workoutPlans } from '../data/workoutPlans'

const WorkoutContext = createContext(null)

function generateSampleLogs() {
    const logs = []
    const now = new Date()
    const categories = ['strength', 'hiit', 'cardio', 'yoga', 'core', 'fullbody']

    for (let i = 30; i >= 0; i--) {
        // ~4-5 workouts per week
        if (Math.random() > 0.6) {
            const date = new Date(now)
            date.setDate(date.getDate() - i)
            const plan = workoutPlans[Math.floor(Math.random() * workoutPlans.length)]
            logs.push({
                id: `log-${i}-${Date.now()}`,
                planId: plan.id,
                planName: plan.name,
                category: plan.category,
                date: date.toISOString().split('T')[0],
                duration: plan.duration + Math.floor(Math.random() * 10 - 5),
                calories: plan.calories + Math.floor(Math.random() * 50 - 25),
                exercises: plan.exercises.length,
                completedAt: date.toISOString(),
                rating: Math.floor(Math.random() * 2) + 4 // 4 or 5
            })
        }
    }
    return logs
}

export function WorkoutProvider({ children }) {
    const [workoutLogs, setWorkoutLogs] = useState(() => {
        const saved = localStorage.getItem('peakform_workouts')
        if (saved) return JSON.parse(saved)
        return generateSampleLogs()
    })

    const [activeWorkout, setActiveWorkout] = useState(null)

    useEffect(() => {
        localStorage.setItem('peakform_workouts', JSON.stringify(workoutLogs))
    }, [workoutLogs])

    const logWorkout = (log) => {
        const newLog = {
            ...log,
            id: `log-${Date.now()}`,
            completedAt: new Date().toISOString(),
            date: new Date().toISOString().split('T')[0]
        }
        setWorkoutLogs(prev => [newLog, ...prev])
        return newLog
    }

    const getWorkoutsByDateRange = (startDate, endDate) => {
        return workoutLogs.filter(log => {
            const logDate = new Date(log.date)
            return logDate >= startDate && logDate <= endDate
        })
    }

    const getWeeklyStats = () => {
        const now = new Date()
        const weekAgo = new Date(now)
        weekAgo.setDate(weekAgo.getDate() - 7)

        const weekLogs = getWorkoutsByDateRange(weekAgo, now)
        return {
            workouts: weekLogs.length,
            totalMinutes: weekLogs.reduce((s, l) => s + l.duration, 0),
            totalCalories: weekLogs.reduce((s, l) => s + l.calories, 0),
            avgRating: weekLogs.length > 0
                ? (weekLogs.reduce((s, l) => s + (l.rating || 4), 0) / weekLogs.length).toFixed(1)
                : 0
        }
    }

    const getStreak = () => {
        if (workoutLogs.length === 0) return 0
        let streak = 0
        const today = new Date()
        today.setHours(0, 0, 0, 0)

        for (let i = 0; i < 60; i++) {
            const checkDate = new Date(today)
            checkDate.setDate(checkDate.getDate() - i)
            const dateStr = checkDate.toISOString().split('T')[0]
            const hasWorkout = workoutLogs.some(l => l.date === dateStr)

            if (hasWorkout) {
                streak++
            } else if (i > 0) {
                break
            }
        }
        return streak
    }

    const getCategoryBreakdown = () => {
        const breakdown = {}
        workoutLogs.forEach(log => {
            breakdown[log.category] = (breakdown[log.category] || 0) + 1
        })
        return breakdown
    }

    const getMonthlyData = () => {
        const now = new Date()
        const data = []

        for (let i = 6; i >= 0; i--) {
            const month = new Date(now.getFullYear(), now.getMonth() - i, 1)
            const nextMonth = new Date(now.getFullYear(), now.getMonth() - i + 1, 0)
            const monthLogs = getWorkoutsByDateRange(month, nextMonth)

            data.push({
                month: month.toLocaleString('default', { month: 'short' }),
                workouts: monthLogs.length,
                minutes: monthLogs.reduce((s, l) => s + l.duration, 0),
                calories: monthLogs.reduce((s, l) => s + l.calories, 0)
            })
        }
        return data
    }

    const getDailyData = () => {
        const now = new Date()
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
        const data = []

        for (let i = 6; i >= 0; i--) {
            const date = new Date(now)
            date.setDate(date.getDate() - i)
            const dateStr = date.toISOString().split('T')[0]
            const dayLogs = workoutLogs.filter(l => l.date === dateStr)

            data.push({
                day: days[date.getDay()],
                date: dateStr,
                workouts: dayLogs.length,
                minutes: dayLogs.reduce((s, l) => s + l.duration, 0)
            })
        }
        return data
    }

    return (
        <WorkoutContext.Provider value={{
            workoutLogs,
            activeWorkout,
            setActiveWorkout,
            logWorkout,
            getWeeklyStats,
            getStreak,
            getCategoryBreakdown,
            getMonthlyData,
            getDailyData,
            getWorkoutsByDateRange
        }}>
            {children}
        </WorkoutContext.Provider>
    )
}

export function useWorkout() {
    const ctx = useContext(WorkoutContext)
    if (!ctx) throw new Error('useWorkout must be used within WorkoutProvider')
    return ctx
}
