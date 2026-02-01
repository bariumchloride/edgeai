import { Link } from 'react-router-dom'
import './Week1.css'

const Phase2Overview = () => {
    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-2">Phase 2</div>
                <h1>Modern C++ for Embedded</h1>
                <p className="week-subtitle">
                    Write cleaner, safer, and more abstraction-friendly code without sacrificing performance.
                </p>
                <div className="week-meta">
                    <span className="meta-item">⏱️ 4 Weeks</span>
                    <span className="meta-item">🛠️ 4 Projects</span>
                    <span className="meta-item">🚧 In Progress</span>
                </div>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🧠 Why Modern C++?</h3>
                <p>
                    As embedded systems grow complex (AI, WiFi, Displays), pure C becomes unmanageable.
                    <strong>"Embedded C++"</strong> (or C+Classes) gives us zero-cost abstractions:
                    encapsulating hardware registers in classes and managing resources automatically with RAII.
                </p>
            </section>

            <section className="overview-grid animate-fade-in animate-delay-2" style={{ marginTop: '2rem' }}>

                {/* Week 1 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 1: Classes & Objects</h3>
                        <span className="status-badge completed">Completed</span>
                    </div>
                    <p>
                        Move from Structs to Classes. Encapsulate hardware (GPIOs, LEDs) into reusable objects.
                    </p>
                    <ul className="concepts-list">
                        <li>Encapsulation (private/public)</li>
                        <li>Constructors & Init Lists</li>
                        <li>Destructors (RAII)</li>
                    </ul>
                    <Link to="/phase2/week1" className="btn btn-secondary full-width">View Week 1 →</Link>
                </div>

                {/* Week 2 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 2: Memory & References</h3>
                        <span className="status-badge completed">Completed</span>
                    </div>
                    <p>
                        Stop using raw pointers. Use References and Const References for safe, zero-copy data passing.
                    </p>
                    <ul className="concepts-list">
                        <li>References vs Pointers</li>
                        <li>Const Correctness</li>
                        <li>Stack vs Heap</li>
                    </ul>
                    <Link to="/phase2/week2" className="btn btn-secondary full-width">View Week 2 →</Link>
                </div>

                {/* Week 3 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 3: Templates</h3>
                        <span className="status-badge completed">Completed</span>
                    </div>
                    <p>
                        Write generic code that works for any data type (int, float) or hardware pin.
                    </p>
                    <ul className="concepts-list">
                        <li>Function Templates</li>
                        <li>Class Templates</li>
                        <li>Hardware Abstraction</li>
                    </ul>
                    <Link to="/phase2/week3" className="btn btn-secondary full-width">View Week 3 →</Link>
                </div>

                {/* Week 4 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 4: STL & Modern C++</h3>
                        <span className="status-badge active_status">Current</span>
                    </div>
                    <p>
                        Build a complete "Neural Network Inference Engine" using all C++ concepts.
                    </p>
                    <ul className="concepts-list">
                        <li>std::array, std::algorithm</li>
                        <li>Lambdas & Auto</li>
                        <li>Final Project</li>
                    </ul>
                    <Link to="/phase2/week4" className="btn btn-primary full-width">Continue Week 4 →</Link>
                </div>

            </section>

        </main>
    )
}

export default Phase2Overview
