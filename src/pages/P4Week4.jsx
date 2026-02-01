import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const P4Week4 = () => {
    const onnxCode = `# 🐍 Day 1: Exporting to ONNX (Python)
import torch

class SimpleModel(torch.nn.Module):
    def __init__(self):
        super().__init__()
        self.fc = torch.nn.Linear(1, 1)
    def forward(self, x):
        return self.fc(x)

model = SimpleModel()
dummy_input = torch.randn(1, 1)

# Export to ONNX
torch.onnx.export(model, dummy_input, "sine_model.onnx")
print("Model saved as sine_model.onnx")
`

    const tractCode = `// 🦀 Day 2: Inference with Tract (Pure Rust)
use tract_onnx::prelude::*;

fn main() -> TractResult<()> {
    // 1. Load Model
    let model = tract_onnx::onnx()
        .model_for_path("model.onnx")?
        .into_runnable()?;

    // 2. Prepare Input
    let input = tensor1(&[1.57f32]); // Pi/2

    // 3. Run Inference
    let result = model.run(tvec!(input))?;
    
    // 4. Read Output
    let prediction: f32 = result[0].to_scalar()?;
    println!("Res: {}", prediction);
    
    Ok(())
}
`

    const optimizeCode = `# 🦀 Day 5: Optimizing for Size (Cargo.toml)
[profile.release]
opt-level = "z"     # Optimize for size
lto = true          # Link Time Optimization
codegen-units = 1   # Slow but small
panic = "abort"     # Remove unwinding code
strip = true        # Remove symbols
`

    const projectCode = `// 🦀 Week 4 Grand Project: The Rust AI Sentinel
#[embassy_executor::main]
async fn main(spawner: Spawner) {
    let p = embassy_esp32::init(Default::default());
    
    // 1. Static Model
    let model_bytes = include_bytes!("model.onnx");
    
    loop {
        // 2. Async GPIO Wait
        button.wait_for_low().await;
        
        // 3. Read Sensor
        let data = sensor.read().await;
        
        // 4. Safe Inference
        match model.run(data) {
            Ok(prediction) if prediction > 0.5 => {
                led.set_high(); // Sentinel Alert!
            }
            Ok(_) => led.set_low(),
            Err(e) => println!("AI Error: {:?}", e),
        }
    }
}
`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-4">Phase 4 • Week 4</div>
                <h1>Native Rust AI</h1>
                <p className="week-subtitle">
                    The Holy Grail. Zero-dependency, crash-proof, pure Rust inference.
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">ONNX</span>
                    <span className="meta-item">Tract / Burn</span>
                </div>
                <Link to="/phase4" className="back-link">← Back to Phase 4 Overview</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>💎 The Pure Rust Vision</h3>
                <p>
                    Wrapping C++ is a temporary bridge. The "Final Boss" of this course is running AI directly in Rust.
                    Using the <strong>ONNX</strong> format, we can train in Python and deployment in Rust using <code>Tract</code> (for CPU) or <code>Burn</code> (for GPU/NPU).
                    No C compiler required. No linking errors. Just pure, safe binary.
                </p>
            </section>

            {/* Day 1 & 2 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1-2</div>
                    <div className="day-title">
                        <h3>ONNX & Tract</h3>
                        <p>Mon/Tue — The Universal Format</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Why ONNX?</h4>
                    <p>
                        Open Neural Network Exchange (ONNX) is supported by every major AI framework.
                        In Rust, <strong>Tract</strong> is the most mature engine for running these models on CPUs (including ARM/RISC-V).
                    </p>
                </div>

                <CodeBlock code={onnxCode} language="python" title="export.py" />
                <CodeBlock code={tractCode} language="rust" title="inference.rs" />
            </section>

            {/* Day 3 & 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3-4</div>
                    <div className="day-title">
                        <h3>Burn & Embeddings</h3>
                        <p>Wed/Thu — Deep Learning native</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Embedding the Model</h4>
                    <p>
                        Since there is no hard drive on the ESP32, we use the <code>include_bytes!()</code> macro
                        to bake the entire AI model directly into the binary's <code>.rodata</code> section.
                    </p>
                </div>

                <div className="content-block">
                    <h4>📚 Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard type="link" title="Burn - no_std guide"
                            description="Deep learning in Rust that can run on any device."
                            url="https://burn.dev/docs/burn/" />
                    </div>
                </div>
            </section>

            {/* Day 5 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">5</div>
                    <div className="day-title">
                        <h3>Optimization</h3>
                        <p>Friday — Trimming the Fat</p>
                    </div>
                </div>

                <div className="content-block">
                    <p>
                        Rust binaries can be large by default. For a 400KB ESP32, we must strip symbols and use
                        LTO (Link Time Optimization) to keep our AI small and fast.
                    </p>
                </div>

                <CodeBlock code={optimizeCode} language="toml" title="Cargo.toml" />
            </section>

            {/* Day 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">6</div>
                    <div className="day-title">
                        <h3>Grand Project: The Rust AI Sentinel</h3>
                        <p>Saturday — The Graduation Project</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🛡️ The Goal</h4>
                    <p>
                        Build a crash-proof monitoring device. Use <strong>Embassy</strong> for an async loop that waits
                        for a button press, reads a sensor, and runs a pure-Rust/Hybrid AI model to detect anomalies.
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Requirements</h5>
                            <ul>
                                <li>✨ Native Rust <code>#[entry]</code></li>
                                <li>✨ Async Button/Sensor Loop</li>
                                <li>✨ Model Inference with <code>match</code></li>
                                <li>✨ Release Profile Optimization</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={projectCode} language="rust" title="sentinel.rs" />
            </section>


            {/* Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>🏁 Final Course Summary</h3>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">12</span><span>Weeks</span></div>
                    <div className="summary-item"><span className="summary-number">3</span><span>Languages</span></div>
                    <div className="summary-item"><span className="summary-number">Pure</span><span>Safety</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase4/week3" className="btn btn-secondary">← Week 3</Link>
                    <Link to="/" className="btn btn-primary">Go to Home 🎉</Link>
                </div>
            </section>
        </main>
    )
}

export default P4Week4
