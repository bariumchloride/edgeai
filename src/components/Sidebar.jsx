import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const Sidebar = ({ isVisible }) => {
    const phases = [
        {
            id: 1,
            title: 'Embedded C',
            duration: '1 Month',
            weeks: [
                { id: 1, title: 'Data Types & Bitwise', path: '/phase1/week1', days: '1-7' },
                { id: 2, title: 'Pointers & Memory', path: '/phase1/week2', days: '8-14' },
                { id: 3, title: 'Structs & Unions', path: '/phase1/week3', days: '15-21' },
                { id: 4, title: 'Final Project', path: '/phase1/week4', days: '22-28' },
            ]
        },
        {
            id: 2,
            title: 'Modern C++',
            duration: '1 Month',
            weeks: [
                { id: 1, title: 'Classes & Objects', path: '/phase2/week1', days: '29-35' },
                { id: 2, title: 'Memory & References', path: '/phase2/week2', days: '36-42' },
                { id: 3, title: 'Templates', path: '/phase2/week3', days: '43-49' },
                { id: 4, title: 'STL & Modern C++', path: '/phase2/week4', days: '50-56' },
            ]
        },
        {
            id: 3,
            title: 'Hardware Integration',
            duration: '1 Month',
            weeks: [
                { id: 1, title: 'Sensors & DSP', path: '/phase3/week1', days: '57-63' },
                { id: 2, title: 'Data Collection & Models', path: '/phase3/week2', days: '64-70' },
                { id: 3, title: 'Inference Engine', path: '/phase3/week3', days: '71-77' },
                { id: 4, title: 'Final Product', path: '/phase3/week4', days: '78-84' },
            ]
        },
        {
            id: 4,
            title: 'Safe Edge AI (Rust)',
            duration: '1 Month',
            weeks: [
                { id: 1, title: 'Rewiring: Ownership', path: '/phase4/week1', days: '85-91' },
                { id: 2, title: 'Embedded Rust', path: '/phase4/week2', days: '92-98' },
                { id: 3, title: 'FFI: Talking to C++', path: '/phase4/week3', days: '99-105' },
                { id: 4, title: 'Native Rust AI', path: '/phase4/week4', days: '106-112' },
            ]
        }
    ]

    // Initialize state from localStorage
    const [completedWeeks, setCompletedWeeks] = useState(() => {
        const saved = localStorage.getItem('edgeai_progress')
        return saved ? JSON.parse(saved) : {}
    })

    // Save to localStorage when state changes
    useEffect(() => {
        localStorage.setItem('edgeai_progress', JSON.stringify(completedWeeks))
    }, [completedWeeks])

    const toggleWeek = (phaseId, weekId) => {
        const key = `${phaseId}-${weekId}`
        setCompletedWeeks(prev => ({
            ...prev,
            [key]: !prev[key]
        }))
    }

    const togglePhase = (phaseId) => {
        const phase = phases.find(p => p.id === phaseId)
        if (!phase) return

        const allCompleted = phase.weeks.every(w => completedWeeks[`${phase.id}-${w.id}`])
        const newState = { ...completedWeeks }

        // Logical Toggle: If not all are completed, check all. If all are completed, uncheck all.
        const targetState = !allCompleted

        phase.weeks.forEach(w => {
            newState[`${phase.id}-${w.id}`] = targetState
        })

        setCompletedWeeks(newState)
    }

    // Calculate progress
    const totalWeeksCount = phases.reduce((acc, p) => acc + p.weeks.length, 0)
    const completedCount = Object.values(completedWeeks).filter(Boolean).length
    const progress = Math.round((completedCount / totalWeeksCount) * 100)

    return (
        <aside className={`sidebar ${isVisible ? '' : 'hidden'}`}>
            <div className="sidebar-header">
                <NavLink to="/" className="logo">
                    <span className="logo-icon">⚡</span>
                    <div className="logo-text">
                        <h1>EdgeAI</h1>
                        <span>Learning Path</span>
                    </div>
                </NavLink>
            </div>

            <nav className="sidebar-nav">
                <NavLink to="/" className={({ isActive }) => `nav-item home-link ${isActive ? 'active' : ''}`}>
                    <span className="nav-icon">🏠</span>
                    <span>Overview</span>
                </NavLink>

                {phases.map((phase) => {
                    const isPhaseComplete = phase.weeks.every(w => completedWeeks[`${phase.id}-${w.id}`])

                    return (
                        <div key={phase.id} className="nav-section">
                            <div className="nav-section-title-container">
                                <label className="phase-checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={isPhaseComplete}
                                        onChange={() => togglePhase(phase.id)}
                                    />
                                    <span className="checkmark"></span>
                                </label>
                                <NavLink to={`/phase${phase.id}`} className="nav-section-title-link">
                                    <h3 className="nav-section-title">
                                        <span className={`phase-badge phase-${phase.id}`}>Phase {phase.id}</span>
                                        {phase.title}
                                    </h3>
                                </NavLink>
                            </div>
                            <p className="nav-section-subtitle">{phase.duration}</p>

                            <div className="weeks-list">
                                {phase.weeks.map((week) => (
                                    <div key={`${phase.id}-${week.id}`} className="week-item-container">
                                        <label className="week-checkbox-label" onClick={(e) => e.stopPropagation()}>
                                            <input
                                                type="checkbox"
                                                checked={!!completedWeeks[`${phase.id}-${week.id}`]}
                                                onChange={() => toggleWeek(phase.id, week.id)}
                                            />
                                            <span className="checkmark"></span>
                                        </label>
                                        <NavLink
                                            to={week.path}
                                            className={({ isActive }) =>
                                                `week-item ${isActive ? 'active' : ''}`
                                            }
                                        >
                                            <div className="week-number">W{week.id}</div>
                                            <div className="week-info">
                                                <span className="week-title">{week.title}</span>
                                                <span className="week-days">Days {week.days}</span>
                                            </div>
                                            {completedWeeks[`${phase.id}-${week.id}`] && <span className="check-icon">✓</span>}
                                        </NavLink>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )
                })}
            </nav>

            <div className="sidebar-footer">
                <div className="progress-section">
                    <div className="progress-header">
                        <span>Overall Progress </span>
                        <span className="progress-percent">{progress}%</span>
                    </div>
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar
