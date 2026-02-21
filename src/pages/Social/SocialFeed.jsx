import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { HiOutlineHeart, HiHeart, HiOutlineChatBubbleLeft, HiOutlineShare, HiOutlineTrophy } from 'react-icons/hi2'
import './Social.css'

const SAMPLE_FEED = [
    {
        id: 1,
        user: { name: 'Sarah Chen', avatar: '👩‍🦰' },
        type: 'achievement',
        title: '🔥 7-Day Streak!',
        description: 'Just hit a 7-day workout streak! Feeling stronger every day.',
        likes: 24,
        comments: 5,
        time: '2h ago',
        achievement: { icon: '🔥', label: '7-Day Streak', color: '#F59E0B' }
    },
    {
        id: 2,
        user: { name: 'Marcus Lee', avatar: '👨‍🦱' },
        type: 'workout',
        title: 'Crushed Leg Day Destroyer! 🦵',
        description: 'New personal best on squats today. 50 min, 420 kcal burned.',
        likes: 18,
        comments: 3,
        time: '4h ago',
        stats: { duration: '50min', calories: '420 kcal' }
    },
    {
        id: 3,
        user: { name: 'Emma Wilson', avatar: '👩' },
        type: 'achievement',
        title: '🏆 50 Workouts Completed',
        description: 'Half a century of workouts! This fitness journey has been incredible.',
        likes: 42,
        comments: 12,
        time: '6h ago',
        achievement: { icon: '🏆', label: '50 Workouts', color: '#6C3CE1' }
    },
    {
        id: 4,
        user: { name: 'James Park', avatar: '👨' },
        type: 'workout',
        title: 'Morning HIIT Inferno 🔥',
        description: 'Started the day with a 30-min HIIT session. Best way to wake up!',
        likes: 15,
        comments: 2,
        time: '8h ago',
        stats: { duration: '30min', calories: '380 kcal' }
    },
    {
        id: 5,
        user: { name: 'Aisha Mohamed', avatar: '🧕' },
        type: 'achievement',
        title: '🧘 Yoga Master',
        description: 'Completed all yoga challenges this month. Namaste! 🙏',
        likes: 31,
        comments: 8,
        time: '1d ago',
        achievement: { icon: '🧘', label: 'Yoga Master', color: '#10B981' }
    }
]

export default function SocialFeed() {
    const { user } = useAuth()
    const [likedPosts, setLikedPosts] = useState({})

    const toggleLike = (id) => {
        setLikedPosts(prev => ({ ...prev, [id]: !prev[id] }))
    }

    const handleShare = async (post) => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `Peak Form: ${post.title}`,
                    text: post.description,
                    url: window.location.href
                })
            } catch (e) { /* cancelled */ }
        }
    }

    return (
        <div className="social-page container">
            <div className="page-title-section animate-fade-in">
                <h1 className="page-title">Community</h1>
                <p className="page-subtitle">Celebrate wins together</p>
            </div>

            <div className="social-tabs animate-slide-up stagger-1">
                <Link to="/social" className="social-tab social-tab-active">Feed</Link>
                <Link to="/social/leaderboard" className="social-tab">Leaderboard</Link>
            </div>

            <div className="feed-list">
                {SAMPLE_FEED.map((post, i) => (
                    <article key={post.id} className={`feed-card animate-slide-up stagger-${Math.min(i + 2, 6)}`}>
                        <div className="feed-header">
                            <div className="feed-avatar">{post.user.avatar}</div>
                            <div className="feed-user-info">
                                <h4>{post.user.name}</h4>
                                <span>{post.time}</span>
                            </div>
                        </div>

                        {post.achievement && (
                            <div className="feed-achievement" style={{ borderColor: post.achievement.color + '40' }}>
                                <span className="feed-achievement-icon">{post.achievement.icon}</span>
                                <span className="feed-achievement-label" style={{ color: post.achievement.color }}>
                                    {post.achievement.label}
                                </span>
                            </div>
                        )}

                        <h3 className="feed-title">{post.title}</h3>
                        <p className="feed-desc">{post.description}</p>

                        {post.stats && (
                            <div className="feed-workout-stats">
                                <span>⏱️ {post.stats.duration}</span>
                                <span>🔥 {post.stats.calories}</span>
                            </div>
                        )}

                        <div className="feed-actions">
                            <button
                                className={`feed-action ${likedPosts[post.id] ? 'liked' : ''}`}
                                onClick={() => toggleLike(post.id)}
                            >
                                {likedPosts[post.id] ? <HiHeart size={18} /> : <HiOutlineHeart size={18} />}
                                <span>{post.likes + (likedPosts[post.id] ? 1 : 0)}</span>
                            </button>
                            <button className="feed-action">
                                <HiOutlineChatBubbleLeft size={18} />
                                <span>{post.comments}</span>
                            </button>
                            <button className="feed-action" onClick={() => handleShare(post)}>
                                <HiOutlineShare size={18} />
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    )
}
