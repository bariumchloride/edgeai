import { Link } from 'react-router-dom'
import './Week1.css'

const Phase3Overview = () => {
    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-3">Phase 3</div>
                <h1>The TinyML Integration</h1>
                <p className="week-subtitle">
                    Where Software Meets Hardware. Build the "End-to-End" Pipeline.
                </p>
                <div className="week-meta">
                    <span className="meta-item">⏱️ 4 Weeks</span>
                    <span className="meta-item">🔌 ESP32 / Wokwi</span>
                    <span className="meta-item">🤖 Real AI</span>
                </div>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🔌 Software Meets Hardware</h3>
                <p>
                    You know C. You know C++. Now we connect it to the real world.
                    In this phase, we will collect data from sensors, clean it with DSP,
                    and eventually run the same Neural Networks you use in Python, but on a $5 chip.
                </p>
                <div className="hardware-list" style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                    <strong>Hardware Required:</strong>
                    <ul>
                        <li>ESP32 Development Board</li>
                        <li>MPU6050 (Accelerometer) or INMP441 (Microphone)</li>
                        <li>(Optional) Wokwi Simulator if hardware unavailable</li>
                    </ul>
                </div>
            </section>

            <section className="overview-grid animate-fade-in animate-delay-2" style={{ marginTop: '2rem' }}>

                {/* Week 1 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 1: Sensors & DSP</h3>
                        <span className="status-badge completed">Completed</span>
                    </div>
                    <p>
                        The "Ears" of AI. Extract clean data using I2C/SPI and Signal Processing.
                    </p>
                    <ul className="concepts-list">
                        <li>I2C & SPI Drivers</li>
                        <li>Circular Buffers</li>
                        <li>FFT & Filtering</li>
                    </ul>
                    <Link to="/phase3/week1" className="btn btn-secondary full-width">View Week 1 →</Link>
                </div>

                {/* Week 2 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 2: Data & Models</h3>
                        <span className="status-badge completed">Completed</span>
                    </div>
                    <p>
                        Building the "Dataset". Automate data capturing for training.
                    </p>
                    <ul className="concepts-list">
                        <li>TFLite Converter</li>
                        <li>Quantization (Int8)</li>
                        <li>Netron & xxd</li>
                    </ul>
                    <Link to="/phase3/week2" className="btn btn-secondary full-width">View Week 2 →</Link>
                </div>

                {/* Week 3 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 3: Inference Engine</h3>
                        <span className="status-badge completed">Completed</span>
                    </div>
                    <p>
                        Train in Python, Run in C++.
                    </p>
                    <ul className="concepts-list">
                        <li>TFLite for Microcontrollers</li>
                        <li>Tensor Arena & Ops</li>
                        <li>Interpreter Invoke</li>
                    </ul>
                    <Link to="/phase3/week3" className="btn btn-secondary full-width">View Week 3 →</Link>
                </div>

                {/* Week 4 */}
                <div className="overview-card glass-card">
                    <div className="card-header">
                        <h3>Week 4: Final Product</h3>
                        <span className="status-badge active_status">Current</span>
                    </div>
                    <p>
                        The "Magic Wand". A gesture recognition device.
                    </p>
                    <ul className="concepts-list">
                        <li>End-to-End Pipeline</li>
                        <li>Optimization</li>
                        <li>Power Management</li>
                    </ul>
                    <Link to="/phase3/week4" className="btn btn-primary full-width">Start Week 4 →</Link>
                </div>

            </section>

        </main>
    )
}

export default Phase3Overview
