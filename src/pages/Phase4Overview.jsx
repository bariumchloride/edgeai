import { Link } from 'react-router-dom'
import './Week1.css'

const Phase4Overview = () => {
    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-4">Phase 4</div>
                <h1>Safe Edge AI with Rust</h1>
                <p className="week-subtitle">
                    The Modern Standard for Mission-Critical AI. Mathematical Safety Meets High-Performance.
                </p>
                <div className="week-meta">
                    <span className="meta-item">⏱️ 4 Weeks</span>
                    <span className="meta-item">🦀 Memory Safety</span>
                    <span className="meta-item">⚡ Zero-Cost Abstractions</span>
                </div>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🦀 Why Rust for Edge AI?</h3>
                <p>
                    You've mastered C and C++. You've seen the power (and the danger).
                    95% of today's Edge AI is C++, but the future belongs to Rust.
                    In industries like <strong>Automotive</strong> and <strong>Aerospace</strong>, memory corruption is not just a bug—it's a safety hazard.
                    Rust makes segfaults and data races mathematically impossible.
                </p>
                <div className="hardware-list" style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                    <strong>Hardware Recommendation:</strong>
                    <ul>
                        <li><strong>ESP32-C3 (RISC-V)</strong>: The Golden Standard for Rust on ESP.</li>
                        <li>Classic ESP32: Works, but setup is slightly more complex.</li>
                    </ul>
                </div>
            </section>

            <section className="overview-grid animate-fade-in animate-delay-2" style={{ marginTop: '2rem' }}>

                {/* Week 1 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 1: Rewiring Your Brain</h3>
                        <span className="status-badge active_status">Current</span>
                    </div>
                    <p>
                        Forget pointers. Learn Ownership, Borrowing, and the Lifetimes that keep your code safe.
                    </p>
                    <ul className="concepts-list">
                        <li>Ownership & Borrowing</li>
                        <li>Option & Result (No Nulls)</li>
                        <li>Functional Iterators</li>
                    </ul>
                    <Link to="/phase4/week1" className="btn btn-primary full-width">Start Week 1 →</Link>
                </div>

                {/* Week 2 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 2: Embedded Rust</h3>
                        <span className="status-badge available">Available</span>
                    </div>
                    <p>
                        Living without an OS. Mastering <code>no_std</code>, HALs, and Async with Embassy.
                    </p>
                    <ul className="concepts-list">
                        <li>no_std Environment</li>
                        <li>Hardware Abstraction Layers</li>
                        <li>Async/Await on Chips</li>
                    </ul>
                    <Link to="/phase4/week2" className="btn btn-secondary full-width">Start Week 2 →</Link>
                </div>

                {/* Week 3 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 3: FFI (Talking to C++)</h3>
                        <span className="status-badge available">Available</span>
                    </div>
                    <p>
                        The Bridge. Wrapping legacy C++ TFLite libraries in safe Rust interfaces.
                    </p>
                    <ul className="concepts-list">
                        <li>Unsafe Rust</li>
                        <li>Bindgen & cc Crate</li>
                        <li>C-ABI Interface</li>
                    </ul>
                    <Link to="/phase4/week3" className="btn btn-secondary full-width">Start Week 3 →</Link>
                </div>

                {/* Week 4 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 4: Native Rust AI</h3>
                        <span className="status-badge available">Available</span>
                    </div>
                    <p>
                        The Pure Rust Future. Running ONNX models directly using Tract and Burn.
                    </p>
                    <ul className="concepts-list">
                        <li>ONNX Format</li>
                        <li>Tract Inference Engine</li>
                        <li>Size Optimization</li>
                    </ul>
                    <Link to="/phase4/week4" className="btn btn-secondary full-width">Start Week 4 →</Link>
                </div>

            </section>

        </main>
    )
}

export default Phase4Overview
