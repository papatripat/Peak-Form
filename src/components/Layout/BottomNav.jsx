import { NavLink, useLocation } from 'react-router-dom'
import { HiOutlineHome, HiOutlineTrophy, HiOutlineChartBar, HiOutlineUserGroup, HiOutlineUser } from 'react-icons/hi2'
import './BottomNav.css'

const navItems = [
    { path: '/', icon: HiOutlineHome, label: 'Home' },
    { path: '/workouts', icon: HiOutlineTrophy, label: 'Workouts' },
    { path: '/progress', icon: HiOutlineChartBar, label: 'Progress' },
    { path: '/social', icon: HiOutlineUserGroup, label: 'Social' },
    { path: '/profile', icon: HiOutlineUser, label: 'Profile' },
]

export default function BottomNav() {
    const location = useLocation()

    // Hide nav during active workout
    if (location.pathname.includes('/active')) return null

    return (
        <nav className="bottom-nav glass">
            {navItems.map(item => {
                const Icon = item.icon
                const isActive = item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path)

                return (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${isActive ? 'nav-active' : ''}`}
                    >
                        <div className="nav-icon-wrap">
                            <Icon size={22} />
                            {isActive && <div className="nav-glow"></div>}
                        </div>
                        <span className="nav-label">{item.label}</span>
                    </NavLink>
                )
            })}
        </nav>
    )
}
