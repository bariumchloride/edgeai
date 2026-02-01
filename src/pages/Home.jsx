import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
    const roadmapPhases = [
        {
            phase: 1,
            title: 'Solidify Embedded C',
            duration: '1 Month',
            status: 'current',
            description: 'Master the foundation of embedded systems programming. Learn pointers, memory management, bitwise operations, and hardware interaction.',
            weeks: [
                { num: 1, title: 'Introduction & Setup', focus: 'Environment, basics, first programs' },
                { num: 2, title: 'Pointers Deep Dive', focus: 'Pointer arithmetic, arrays, strings' },
                { num: 3, title: 'Structs & Memory', focus: 'Custom types, stack vs heap' },
                { num: 4, title: 'Final Project', focus: 'Apply all concepts in a project' },
            ]
        },
        {
            phase: 2,
            title: 'Master Modern C++',
            duration: '3 Months',
            status: 'locked',
            description: 'Transition to C++ with object-oriented programming, templates, and modern C++ features essential for AI frameworks.',
        },
        {
            phase: 3,
            title: 'Apply to Hardware',
            duration: '1 Month',
            status: 'locked',
            description: 'Combine ML knowledge with embedded systems. Run TensorFlow Lite models on ESP32 and build real Edge AI projects.',
        },
        {
            phase: 4,
            title: 'Safe Edge AI (Rust)',
            duration: '1 Month',
            status: 'locked',
            description: 'Learn the future of safety with Rust. Master memory safety, no_std environments, and native Rust AI inference.',
        }
    ]

    return (
        <main className="main-content home-page">
            {/* Hero Section */}
            <section className="hero animate-fade-in">
                <div className="hero-badge">🚀 Edge/Embedded AI Path</div>
                <h1>Master Embedded Systems for AI</h1>
                <p className="hero-subtitle">
                    A structured learning path from Python ML to running AI models on microcontrollers.
                    Build the skills to deploy machine learning at the edge.
                </p>
                <div className="hero-cta">
                    <Link to="/phase1/week1" className="btn btn-primary">
                        Start Learning →
                    </Link>
                    <a href="#roadmap" className="btn btn-secondary">
                        View Roadmap
                    </a>
                </div>
            </section>

            {/* Prerequisites */}
            <section className="prerequisites glass-card animate-fade-in animate-delay-1">
                <h3>✅ Your Prerequisites</h3>
                <div className="prereq-grid">
                    <div className="prereq-item completed">
                        <span className="check">✓</span>
                        <span>Python Programming</span>
                    </div>
                    <div className="prereq-item completed">
                        <span className="check">✓</span>
                        <span>ML Basics & Model Training</span>
                    </div>
                    <div className="prereq-item completed">
                        <span className="check">✓</span>
                        <span>PyTorch Fundamentals</span>
                    </div>
                    <div className="prereq-item in-progress">
                        <span className="current">→</span>
                        <span>Embedded C (Starting Now)</span>
                    </div>
                </div>
            </section>

            {/* Roadmap */}
            <section id="roadmap" className="roadmap-section animate-fade-in animate-delay-2">
                <div className="section-header">
                    <h2>Learning Roadmap</h2>
                    <p>Your 4.5+ month journey from Python to Edge AI Developer</p>
                </div>

                <div className="phases-container">
                    {roadmapPhases.map((phase) => (
                        <div
                            key={phase.phase}
                            className={`phase-card glass-card ${phase.status}`}
                        >
                            <div className="phase-header">
                                <span className={`phase-number phase-${phase.phase}`}>
                                    Phase {phase.phase}
                                </span>
                                <span className="phase-duration">{phase.duration}</span>
                            </div>
                            <h3>{phase.title}</h3>
                            <p>{phase.description}</p>

                            {phase.weeks && (
                                <div className="phase-weeks">
                                    {phase.weeks.map((week) => (
                                        <div key={week.num} className="week-preview">
                                            <span className="week-num">W{week.num}</span>
                                            <div className="week-detail">
                                                <strong>{week.title}</strong>
                                                <span>{week.focus}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {phase.status === 'current' && (
                                <Link to="/phase1/week1" className="btn btn-primary" style={{ marginTop: 'var(--space-lg)' }}>
                                    Start Phase 1 →
                                </Link>
                            )}
                            {phase.status === 'locked' && (
                                <span className="locked-badge">🔒 Locked</span>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* Tools */}
            <section className="tools-section glass-card animate-fade-in animate-delay-3">
                <h3>🛠️ Tools You'll Use</h3>
                <div className="tools-grid">
                    <div className="tool-item">
                        <span className="tool-icon">📝</span>
                        <strong>VS Code</strong>
                        <span>With C/C++ Extension</span>
                    </div>
                    <div className="tool-item">
                        <span className="tool-icon">⚙️</span>
                        <strong>GCC Compiler</strong>
                        <span>MinGW or Linux GCC</span>
                    </div>
                    <div className="tool-item">
                        <span className="tool-icon">🌐</span>
                        <strong>Wokwi.com</strong>
                        <span>Free ESP32 Simulator</span>
                    </div>
                    <div className="tool-item">
                        <span className="tool-icon">🔌</span>
                        <strong>ESP32 (Optional)</strong>
                        <span>Real hardware later</span>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Home
