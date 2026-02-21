import { useWorkout } from '../../context/WorkoutContext'
import { Bar, Line, Doughnut } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale, LinearScale, BarElement, PointElement,
    LineElement, ArcElement, Tooltip, Legend, Filler
} from 'chart.js'
import { HiOutlineFire, HiOutlineClock, HiOutlineBolt, HiOutlineTrophy } from 'react-icons/hi2'
import './Progress.css'

ChartJS.register(
    CategoryScale, LinearScale, BarElement, PointElement,
    LineElement, ArcElement, Tooltip, Legend, Filler
)

const chartDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: false },
        tooltip: {
            backgroundColor: 'rgba(27, 54, 93, 0.92)',
            titleColor: '#FFFFFF',
            bodyColor: '#D0D8E4',
            borderColor: 'rgba(27, 54, 93, 0.2)',
            borderWidth: 1,
            cornerRadius: 8,
            padding: 10,
            displayColors: false
        }
    },
    scales: {
        x: {
            grid: { display: false },
            ticks: { color: '#8E8EA0', font: { size: 11, family: 'Inter' } }
        },
        y: {
            grid: { color: 'rgba(0,0,0,0.05)' },
            ticks: { color: '#8E8EA0', font: { size: 11, family: 'Inter' } }
        }
    }
}

export default function ProgressDashboard() {
    const { getWeeklyStats, getStreak, getDailyData, getMonthlyData, getCategoryBreakdown, workoutLogs } = useWorkout()
    const weeklyStats = getWeeklyStats()
    const streak = getStreak()
    const dailyData = getDailyData()
    const monthlyData = getMonthlyData()
    const categoryBreakdown = getCategoryBreakdown()

    const stats = [
        { label: 'Current Streak', value: streak, unit: 'days', icon: HiOutlineFire, color: '#C4A35A' },
        { label: 'Total Workouts', value: workoutLogs.length, unit: '', icon: HiOutlineTrophy, color: '#1B365D' },
        { label: 'This Week', value: weeklyStats.workouts, unit: 'sessions', icon: HiOutlineBolt, color: '#2A7FB5' },
        { label: 'Total Time', value: workoutLogs.reduce((s, l) => s + l.duration, 0), unit: 'min', icon: HiOutlineClock, color: '#2D9F6F' },
    ]

    const weeklyChartData = {
        labels: dailyData.map(d => d.day),
        datasets: [{
            data: dailyData.map(d => d.minutes),
            backgroundColor: dailyData.map((d, i) =>
                i === dailyData.length - 1 ? '#1B365D' : 'rgba(27, 54, 93, 0.25)'
            ),
            borderRadius: 6,
            borderSkipped: false,
            barThickness: 28
        }]
    }

    const monthlyChartData = {
        labels: monthlyData.map(d => d.month),
        datasets: [{
            data: monthlyData.map(d => d.workouts),
            borderColor: '#C4A35A',
            backgroundColor: 'rgba(196, 163, 90, 0.1)',
            tension: 0.4,
            fill: true,
            pointBackgroundColor: '#C4A35A',
            pointBorderColor: '#F5F5F0',
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6
        }]
    }

    const categoryColors = {
        strength: '#1B365D',
        hiit: '#C4533A',
        cardio: '#2A7FB5',
        yoga: '#2D9F6F',
        core: '#C4A35A',
        fullbody: '#4A6FA5'
    }

    const categoryChartData = {
        labels: Object.keys(categoryBreakdown).map(k => k.charAt(0).toUpperCase() + k.slice(1)),
        datasets: [{
            data: Object.values(categoryBreakdown),
            backgroundColor: Object.keys(categoryBreakdown).map(k => categoryColors[k] || '#1B365D'),
            borderColor: '#F5F5F0',
            borderWidth: 3,
            hoverBorderWidth: 0
        }]
    }

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    color: '#555568',
                    padding: 12,
                    font: { size: 11, family: 'Inter' },
                    usePointStyle: true,
                    pointStyleWidth: 8
                }
            },
            tooltip: chartDefaults.plugins.tooltip
        }
    }

    return (
        <div className="progress-page container">
            <div className="page-title-section animate-fade-in">
                <h1 className="page-title">Progress</h1>
                <p className="page-subtitle">Your fitness analytics</p>
            </div>

            {/* Stats Row */}
            <div className="progress-stats-grid animate-slide-up stagger-1">
                {stats.map(stat => {
                    const Icon = stat.icon
                    return (
                        <div key={stat.label} className="progress-stat-card">
                            <Icon size={18} style={{ color: stat.color }} />
                            <div className="progress-stat-value">{stat.value}</div>
                            <div className="progress-stat-label">{stat.label}</div>
                        </div>
                    )
                })}
            </div>

            {/* Weekly Activity */}
            <section className="chart-section animate-slide-up stagger-2">
                <h3 className="chart-title">Weekly Activity <span className="chart-unit">(minutes)</span></h3>
                <div className="chart-container">
                    <Bar data={weeklyChartData} options={chartDefaults} />
                </div>
            </section>

            {/* Monthly Trend */}
            <section className="chart-section animate-slide-up stagger-3">
                <h3 className="chart-title">Monthly Trend <span className="chart-unit">(workouts)</span></h3>
                <div className="chart-container">
                    <Line data={monthlyChartData} options={chartDefaults} />
                </div>
            </section>

            {/* Category Breakdown */}
            <section className="chart-section animate-slide-up stagger-4">
                <h3 className="chart-title">Workout Categories</h3>
                <div className="chart-container chart-doughnut">
                    <Doughnut data={categoryChartData} options={doughnutOptions} />
                </div>
            </section>

            {/* Recent Workouts Log */}
            <section className="chart-section animate-slide-up stagger-5">
                <h3 className="chart-title">Workout History</h3>
                <div className="history-list">
                    {workoutLogs.slice(0, 10).map(log => (
                        <div key={log.id} className="history-item">
                            <div className="history-date">
                                {new Date(log.date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                            </div>
                            <div className="history-info">
                                <span className="history-name">{log.planName}</span>
                                <span className="history-meta">{log.duration}min · {log.calories}kcal</span>
                            </div>
                            {log.rating && (
                                <div className="history-rating">
                                    {'⭐'.repeat(Math.min(log.rating, 5))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
