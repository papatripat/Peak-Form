import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

// Demo user for portfolio — no real Firebase needed
const DEMO_USERS = {
    'demo@peakform.app': {
        uid: 'demo-user-001',
        email: 'demo@peakform.app',
        displayName: 'Alex Rivera',
        photoURL: null,
        joinDate: '2025-11-15',
        streak: 12,
        totalWorkouts: 87
    }
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('peakform_user')
        return saved ? JSON.parse(saved) : null
    })
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (user) {
            localStorage.setItem('peakform_user', JSON.stringify(user))
        } else {
            localStorage.removeItem('peakform_user')
        }
    }, [user])

    const signIn = async (email, password) => {
        setLoading(true)
        // Simulate network delay
        await new Promise(r => setTimeout(r, 800))
        const demoUser = DEMO_USERS[email] || {
            uid: 'user-' + Date.now(),
            email,
            displayName: email.split('@')[0].replace(/[^a-zA-Z]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
            photoURL: null,
            joinDate: new Date().toISOString().split('T')[0],
            streak: 0,
            totalWorkouts: 0
        }
        setUser(demoUser)
        setLoading(false)
        return demoUser
    }

    const signUp = async (email, password, displayName) => {
        setLoading(true)
        await new Promise(r => setTimeout(r, 800))
        const newUser = {
            uid: 'user-' + Date.now(),
            email,
            displayName,
            photoURL: null,
            joinDate: new Date().toISOString().split('T')[0],
            streak: 0,
            totalWorkouts: 0
        }
        setUser(newUser)
        setLoading(false)
        return newUser
    }

    const signInWithGoogle = async () => {
        setLoading(true)
        await new Promise(r => setTimeout(r, 600))
        const googleUser = {
            uid: 'google-user-001',
            email: 'alex.rivera@gmail.com',
            displayName: 'Alex Rivera',
            photoURL: null,
            joinDate: '2025-11-15',
            streak: 12,
            totalWorkouts: 87
        }
        setUser(googleUser)
        setLoading(false)
        return googleUser
    }

    const signOut = () => {
        setUser(null)
        localStorage.removeItem('peakform_user')
        localStorage.removeItem('peakform_workouts')
    }

    const updateProfile = (updates) => {
        setUser(prev => ({ ...prev, ...updates }))
    }

    return (
        <AuthContext.Provider value={{ user, loading, signIn, signUp, signInWithGoogle, signOut, updateProfile }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}
