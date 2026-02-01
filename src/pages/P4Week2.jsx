import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const P4Week2 = () => {
    const setupCode = `# 🦀 Day 1: The Rustup Toolchain
# 1. Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# 2. ESP32 Special Requirements
cargo install espup
cargo install ldproxy
espup install

# 3. Generate Template
cargo generate esp-rs/esp-template
`

    const gpioCode = `// 🦀 Day 2: GPIO Ownership
use esp_hal::{peripherals::Peripherals, gpio::Io, prelude::*};

#[entry]
fn main() -> ! {
    let peripherals = Peripherals::take();
    let io = Io::new(peripherals.GPIO, peripherals.IO_MUX);
    
    // TAKE OWNERSHIP of Pin 2
    let mut led = io.pins.gpio2.into_push_pull_output();
    
    // ❌ Error: peripherals.GPIO moved. Cannot call again!
    // let p2 = Peripherals::take(); 

    loop {
        led.toggle().unwrap();
        delay(1000);
    }
}
`

    const asyncCode = `// 🦀 Day 4: Embassy (Async Rust)
// Looks like JavaScript, performs like C.

#[embassy_executor::task]
async fn blinky(mut led: AnyPin) {
    loop {
        led.set_high();
        Timer::after(Duration::from_millis(500)).await;
        led.set_low();
        Timer::after(Duration::from_millis(500)).await;
    }
}

#[embassy_executor::main]
async fn main(spawner: Spawner) {
    // ... init HAL ...
    spawner.spawn(blinky(led)).unwrap();
}
`

    const projectCode = `// 🦀 Week 2 Project: Safe Sensor Monitor
#[entry]
fn main() -> ! {
    let peripherals = Peripherals::take();
    let i2c = I2c::new(peripherals.I2C0, ...);

    loop {
        let data = i2c.read_mpu6050();
        
        match data {
            Ok(accel) if accel > 1.0 => led.set_high(),
            Ok(_) => led.set_low(),
            Err(_) => {
                // I2C Crash? Blink SOS.
                blink_sos(&mut led);
            }
        }
    }
}
`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-4">Phase 4 • Week 2</div>
                <h1>Embedded Rust (no_std)</h1>
                <p className="week-subtitle">
                    Bare Metal Safety. No OS, No Nulls, No Data Races.
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">no_std</span>
                    <span className="meta-item">HAL & PAC</span>
                </div>
                <Link to="/phase4" className="back-link">← Back to Phase 4 Overview</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🚫 The no_std World</h3>
                <p>
                    Most Rust code uses the standard library (<code>std</code>), which requires an OS (Linux/Windows).
                    On the ESP32, we have no OS. We use <code>#![no_std]</code>.
                    This means no <code>HashMap</code>, no <code>String</code> (unless we use an allocator), and no <code>File</code>.
                    <br />
                    <strong>But we gain absolute control and safety.</strong>
                </p>
            </section>

            {/* Day 1 & 2 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1-2</div>
                    <div className="day-title">
                        <h3>Setup & GPIO</h3>
                        <p>Mon/Tue — Taking Control</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>The Peripheral Singleton</h4>
                    <p>
                        In C, anyone can write to a register. In Rust, peripherals are <strong>Singletons</strong>.
                        You must <code>take()</code> them. Once you have the GPIO pin, no other part of the code can control it accidentally.
                    </p>
                </div>

                <CodeBlock code={setupCode} language="bash" title="setup.sh" />
                <CodeBlock code={gpioCode} language="rust" title="blinky.rs" />
            </section>

            {/* Day 3 & 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3-4</div>
                    <div className="day-title">
                        <h3>I2C & Embassy</h3>
                        <p>Wed/Thu — The Fast Path</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Async on Bare Metal</h4>
                    <p>
                        <strong>Embassy</strong> is the game changer. It allows you to use <code>async/await</code> on microcontrollers.
                        Instead of complex state machines or busy-waiting, the CPU "sleeps" until the sensor is ready.
                    </p>
                </div>

                <CodeBlock code={asyncCode} language="rust" title="async_blinky.rs" />
            </section>

            {/* Day 5 & 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">5-6</div>
                    <div className="day-title">
                        <h3>Weekly Project: Safe Sensor Monitor</h3>
                        <p>Fri/Sat — Real Hardware</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🌡️ The Goal</h4>
                    <p>
                        Read the MPU6050 Accelerometer via I2C. If the I2C bus crashes (common in embedded),
                        use Rust's <code>Result</code> to catch the error and blink an SOS pattern instead of freezing.
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Requirements</h5>
                            <ul>
                                <li>✨ Init <code>esp-hal</code> I2C</li>
                                <li>✨ Read Accel data strictly</li>
                                <li>✨ Match on <code>Result&lt;T, E&gt;</code></li>
                                <li>✨ Pattern-based LED feedback</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={projectCode} language="rust" title="monitor.rs" />
            </section>

            {/* Day 7 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number rest">7</div>
                    <div className="day-title">
                        <h3>Review</h3>
                        <p>Sunday — Panic Handlers</p>
                    </div>
                </div>

                <div className="content-block">
                    <p>What happens when things go wrong?</p>
                    <ul>
                        <li><code>panic-halt</code>: Stop everything.</li>
                        <li><code>panic-probe</code>: Print error to console.</li>
                        <li>The <code>#[entry]</code> macro.</li>
                    </ul>
                </div>
            </section>

            {/* Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Week 2 Summary</h3>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">Async</span><span>Embassy</span></div>
                    <div className="summary-item"><span className="summary-number">Hardware</span><span>Safe</span></div>
                    <div className="summary-item"><span className="summary-number">0</span><span>DataRaces</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase4/week1" className="btn btn-secondary">← Week 1</Link>
                    <Link to="/phase4/week3" className="btn btn-primary">Week 3: FFI →</Link>
                </div>
            </section>
        </main>
    )
}

export default P4Week2
