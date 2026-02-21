import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { HiOutlineEnvelope, HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeSlash } from 'react-icons/hi2'
import { FcGoogle } from 'react-icons/fc'
import './Auth.css'

export default function Login() {
    const [email, setEmail] = useState('demo@peakform.app')
    const [password, setPassword] = useState('demo123')
    const [showPass, setShowPass] = useState(false)
    const [error, setError] = useState('')
    const { signIn, signInWithGoogle, loading } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        try {
            await signIn(email, password)
            navigate('/')
        } catch (err) {
            setError('Invalid email or password')
        }
    }

    const handleGoogle = async () => {
        try {
            await signInWithGoogle()
            navigate('/')
        } catch (err) {
            setError('Google sign-in failed')
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-bg-orb auth-orb-1"></div>
            <div className="auth-bg-orb auth-orb-2"></div>

            <div className="auth-container animate-fade-in">
                <div className="auth-logo">
                    <img src="/logo.png" alt="Peak Form" className="auth-logo-img" />
                    <h1 className="auth-title">Peak <span className="gradient-text">Form</span></h1>
                    <p className="auth-subtitle">Elevate your fitness journey</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {error && <div className="auth-error">{error}</div>}

                    <div className="input-group">
                        <label>Email</label>
                        <div className="input-with-icon">
                            <HiOutlineEnvelope className="input-icon" />
                            <input
                                type="email"
                                className="input-field"
                                placeholder="Enter your email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <div className="input-with-icon">
                            <HiOutlineLockClosed className="input-icon" />
                            <input
                                type={showPass ? 'text' : 'password'}
                                className="input-field"
                                placeholder="Enter your password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className="input-toggle"
                                onClick={() => setShowPass(!showPass)}
                            >
                                {showPass ? <HiOutlineEyeSlash /> : <HiOutlineEye />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary auth-btn" disabled={loading}>
                        {loading ? <span className="spinner"></span> : 'Sign In'}
                    </button>

                    <div className="auth-divider">
                        <span>or continue with</span>
                    </div>

                    <button type="button" className="btn btn-secondary auth-btn" onClick={handleGoogle}>
                        <FcGoogle size={20} />
                        Google
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/register" className="auth-link">Sign Up</Link>
                </p>
            </div>
        </div>
    )
}
