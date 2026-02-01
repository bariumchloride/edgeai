import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const P4Week1 = () => {
    const ownershipCode = `// 🦀 Day 2: The Borrow Checker
fn main() {
    let s1 = String::from("hello");
    
    // Ownership is MOVED to s2. s1 is now invalid!
    let s2 = s1; 
    
    // println!("{}", s1); // ❌ ERROR: borrow of moved value: \`s1\`

    let s3 = s2.clone(); // Deep copy
    println!("s2: {}, s3: {}", s2, s3); // ✅ Works
    
    // BORROWING (References)
    let len = calculate_length(&s2); // Pass by reference
    println!("The length of '{}' is {}.", s2, len); // ✅ s2 still valid
}

fn calculate_length(s: &String) -> usize {
    s.len()
}
`

    const enumCode = `// 🦀 Day 3: Enums with Data
enum SensorOutput {
    Temperature(f32),
    Humidity(f32),
    Status(bool),
}

fn process_sensor(output: SensorOutput) {
    match output {
        SensorOutput::Temperature(t) => println!("Temp: {}°C", t),
        SensorOutput::Humidity(h) => println!("Humidity: {}%", h),
        SensorOutput::Status(s) => println!("System OK: {}", s),
    }
}
`

    const resultOptionCode = `// 🦀 Day 4: Error Handling
fn read_sensor_data(id: u32) -> Option<f32> {
    if id > 10 {
        None // "Null" equivalent
    } else {
        Some(25.5)
    }
}

fn main() {
    let data = read_sensor_data(5);
    
    match data {
        Some(val) => println!("Sensor read: {}", val),
        None => println!("Sensor error: No value found"),
    }
    
    // Or use the "safe" unwrap
    let safe_val = data.unwrap_or(0.0);
}
`

    const projectCode = `// 🦀 Week 1 Project: Functional Data Processor
struct SensorReading {
    id: u32,
    value: f32,
}

fn main() {
    let readings = vec![
        SensorReading { id: 1, value: 10.5 },
        SensorReading { id: 2, value: -1.0 },
        SensorReading { id: 3, value: 22.3 },
    ];

    // Functional style: No for loops!
    let processed: Vec<f32> = readings.iter()
        .filter(|r| r.value >= 0.0)    // Remove negatives
        .map(|r| r.value * 2.0)        // Double values
        .collect();

    println!("Processed readings: {:?}", processed);
}
`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-4">Phase 4 • Week 1</div>
                <h1>Rewiring Your Brain</h1>
                <p className="week-subtitle">
                    Learning to collaborate with the Borrow Checker. Safety by Design.
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">Ownership</span>
                    <span className="meta-item">Functional Style</span>
                </div>
                <Link to="/phase4" className="back-link">← Back to Phase 4 Overview</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🧠 The Rust Mindset</h3>
                <p>
                    In C++, memory is a wild west. In Rust, memory has a <strong>Sheriff</strong>: The Borrow Checker.
                    You cannot write Rust like C++. If you try to share pointers and mutate data without explicit rules, the compiler will stop you before you even flash the chip.
                    <br />
                    <strong>This is frustrating at first, but it is the secret to zero-crash firmware.</strong>
                </p>
            </section>

            {/* Day 1 & 2 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1-2</div>
                    <div className="day-title">
                        <h3>Ownership & Syntax</h3>
                        <p>Mon/Tue — The Rules of the Game</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Ownership Rules</h4>
                    <ol>
                        <li>Each value in Rust has a variable that’s called its <strong>owner</strong>.</li>
                        <li>There can only be <strong>one owner</strong> at a time.</li>
                        <li>When the owner goes out of scope, the value will be dropped.</li>
                    </ol>
                </div>

                <CodeBlock code={ownershipCode} language="rust" title="ownership.rs" />

                <div className="content-block">
                    <h4>📚 Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard type="book" title="The Rust Book - Ch 4" author="Rust Team"
                            description="The definitive guide to Ownership and Borrowing."
                            url="https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html" />
                    </div>
                </div>
            </section>

            {/* Day 3 & 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3-4</div>
                    <div className="day-title">
                        <h3>Enums & Error Handling</h3>
                        <p>Wed/Thu — No More Segfaults</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>The Power of Enums</h4>
                    <p>
                        In C++, Enums are just numbers. In Rust, they are <strong>Algebraic Data Types</strong>—they can hold data.
                        Combine this with <code>match</code>, and you have a type-safe way to handle sensor states.
                    </p>
                </div>

                <CodeBlock code={enumCode} language="rust" title="enums.rs" />

                <div className="content-block">
                    <h4>No NULLs allowed</h4>
                    <p>
                        Rust completely removes <code>NULL</code>. Instead, it uses <code>Option&lt;T&gt;</code>.
                        If a sensor might fail, it returns <code>None</code>. You are <strong>forced</strong> to handle the error.
                    </p>
                </div>

                <CodeBlock code={resultOptionCode} language="rust" title="error_handling.rs" />
            </section>

            {/* Day 5 & 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">5-6</div>
                    <div className="day-title">
                        <h3>Weekly Project: CLI Data Processor</h3>
                        <p>Fri/Sat — Functional Mastery</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>📊 The Goal</h4>
                    <p>
                        Process sensor data without using a single <code>for</code> loop.
                        Master Rust's functional approach using Iterators, Closures, and Filters.
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Requirements</h5>
                            <ul>
                                <li>✨ Use <code>struct SensorReading</code></li>
                                <li>✨ Filter out invalid data (&lt; 0.0)</li>
                                <li>✨ Transform values using <code>.map()</code></li>
                                <li>✨ Collect results into a new Vector</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={projectCode} language="rust" title="processor.rs" />
            </section>

            {/* Day 7 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number rest">7</div>
                    <div className="day-title">
                        <h3>Review & Rustlings</h3>
                        <p>Sunday — Practice makes Permanent</p>
                    </div>
                </div>

                <div className="content-block">
                    <p>Concepts to review:</p>
                    <ul>
                        <li>Mutable vs Immutable Borrows</li>
                        <li>The <code>derive</code> macro</li>
                        <li>Iterators and Lazy Evaluation</li>
                    </ul>
                </div>
            </section>

            {/* Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Week 1 Summary</h3>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">Safe</span><span>Memory</span></div>
                    <div className="summary-item"><span className="summary-number">0</span><span>NullPtrs</span></div>
                    <div className="summary-item"><span className="summary-number">Match</span><span>Logic</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase4" className="btn btn-secondary">← Overview</Link>
                    <Link to="/phase4/week2" className="btn btn-primary">Week 2: Embedded Rust →</Link>
                </div>
            </section>
        </main>
    )
}

export default P4Week1
