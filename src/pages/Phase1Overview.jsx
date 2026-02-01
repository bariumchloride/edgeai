import { Link } from 'react-router-dom'
import './Week1.css' // Reuse basic styles

const Phase1Overview = () => {
    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge">Phase 1</div>
                <h1>Embedded C Foundations</h1>
                <p className="week-subtitle">
                    Master the language of hardware. From bit manipulation to pointers and state machines.
                </p>
                <div className="week-meta">
                    <span className="meta-item">⏱️ 4 Weeks</span>
                    <span className="meta-item">🛠️ 4 Projects</span>
                    <span className="meta-item">✅ Complete</span>
                </div>
            </header>

            <section className="overview-grid animate-fade-in animate-delay-1">

                {/* Week 1 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 1: Data Types & Bits</h3>
                        <span className="status-badge completed">Completed</span>
                    </div>
                    <p>
                        Learn why `int` is dangerous and `uint8_t` is your friend.
                        Master bitwise logic to control individual hardware pins.
                    </p>
                    <ul className="concepts-list">
                        <li>Fixed-width Integers</li>
                        <li>Bitwise AND, OR, XOR</li>
                        <li>Bit Masks & Shifting</li>
                    </ul>
                    <Link to="/phase1/week1" className="btn btn-secondary full-width">View Week 1 →</Link>
                </div>

                {/* Week 2 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 2: Pointers & Memory</h3>
                        <span className="status-badge completed">Completed</span>
                    </div>
                    <p>
                        Demystify pointers, arrays, and memory management.
                        Learn to handle data buffers efficiently for AI.
                    </p>
                    <ul className="concepts-list">
                        <li>Pointer Arithmetic</li>
                        <li>Arrays as Pointers</li>
                        <li>Void Pointers & Callbacks</li>
                    </ul>
                    <Link to="/phase1/week2" className="btn btn-secondary full-width">View Week 2 →</Link>
                </div>

                {/* Week 3 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 3: Structs & Hardware</h3>
                        <span className="status-badge completed">Completed</span>
                    </div>
                    <p>
                        Structure your data to match hardware registers.
                        Understand `volatile` and memory padding.
                    </p>
                    <ul className="concepts-list">
                        <li>Structs & Padding</li>
                        <li>Unions & Bit Fields</li>
                        <li>Volatile & Const</li>
                    </ul>
                    <Link to="/phase1/week3" className="btn btn-secondary full-width">View Week 3 →</Link>
                </div>

                {/* Week 4 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 4: Integration</h3>
                        <span className="status-badge completed">Completed</span>
                    </div>
                    <p>
                        Bring it all together with State Machines and hardware simulation on Wokwi.
                    </p>
                    <ul className="concepts-list">
                        <li>Finite State Machines</li>
                        <li>Interrupts</li>
                        <li>Modular Code (.h/.c)</li>
                    </ul>
                    <Link to="/phase1/week4" className="btn btn-secondary full-width">View Week 4 →</Link>
                </div>

            </section>

            <section className="project-showcase glass-card animate-fade-in animate-delay-2" style={{ marginTop: '2rem' }}>
                <h3>🚀 Final Project: Smart Security System</h3>
                <p>
                    A fully simulated security system using ESP32, State Machines, and Non-blocking I/O.
                    Integrates all concepts from Phase 1.
                </p>
                <Link to="/phase1/week4" className="btn btn-primary">View Project Details</Link>
            </section>

        </main>
    )
}

export default Phase1Overview
