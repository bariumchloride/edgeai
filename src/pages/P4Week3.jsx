import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const P4Week3 = () => {
    const unsafeCode = `// 🦀 Day 1: The "Unsafe" Escape Hatch
fn main() {
    let mut num = 5;

    // Create raw pointers (Safe)
    let r1 = &num as *const i32;
    let r2 = &mut num as *mut i32;

    // Accessing them is UNSAFE
    unsafe {
        println!("r1 is: {}", *r1);
        *r2 = 10;
        println!("r2 modified num to: {}", num);
    }
}
`

    const buildCode = `// 🦀 Day 2: build.rs
// Tell Cargo to compile our C/C++ code.

fn main() {
    cc::Build::new()
        .file("src/c_code/dsp.c")
        .compile("dsp_lib");
}
`

    const wrapperCode = `// 🦀 Day 4: The C Wrapper Strategy
// Rust doesn't speak C++ Classes. 
// We must expose them as C functions.

/* C++: 
class AIModel {
  public: void run();
}; 
*/

/* C Wrapper:
extern "C" {
  void* create_model() { return new AIModel(); }
  void run_model(void* ptr) { static_cast<AIModel*>(ptr)->run(); }
}
*/

// Rust:
extern "C" {
    fn create_model() -> *mut c_void;
    fn run_model(ptr: *mut c_void);
}
`

    const projectCode = `// 🦀 Week 3 Project: The Hybrid Runner
extern "C" {
    // Calling our C Moving Average kernel
    fn dsp_process(input: *const f32, output: *mut f32, len: i32);
}

fn main() {
    let sensor_data = vec![1.0, 2.0, 3.0, 4.0, 5.0];
    let mut result = vec![0.0; 5];

    unsafe {
        dsp_process(
            sensor_data.as_ptr(),
            result.as_mut_ptr(),
            5
        );
    }

    println!("C-processed data: {:?}", result);
}
`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-4">Phase 4 • Week 3</div>
                <h1>FFI (Talking to C++)</h1>
                <p className="week-subtitle">
                    The Bridge. Integrating 30 years of C++ AI libraries into modern Rust.
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">unsafe { }</span>
                    <span className="meta-item">Bindgen</span>
                </div>
                <Link to="/phase4" className="back-link">← Back to Phase 4 Overview</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🌉 Why Bridge?</h3>
                <p>
                    Rust is the future, but C++ is the present. TensorFlow Lite Micro is written in C++.
                    Most hardware vendors provide C drivers.
                    Mastering <strong>Foreign Function Interface (FFI)</strong> is how you use the best of both worlds.
                    You write your logic in safe Rust, and call optimized C/C++ math kernels when needed.
                </p>
            </section>

            {/* Day 1 & 2 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1-2</div>
                    <div className="day-title">
                        <h3>Unsafe & Linking</h3>
                        <p>Mon/Tue — Removing the Training Wheels</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>The unsafe { } Block</h4>
                    <p>
                        In C, every line is "unsafe". In Rust, unsafe code is isolated.
                        Inside an <code>unsafe</code> block, you can dereference raw pointers and call external functions.
                        Cargo uses a <code>build.rs</code> script to compile C files and link them automatically.
                    </p>
                </div>

                <CodeBlock code={unsafeCode} language="rust" title="pointers.rs" />
                <CodeBlock code={buildCode} language="rust" title="build.rs" />
            </section>

            {/* Day 3 & 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3-4</div>
                    <div className="day-title">
                        <h3>Bindgen & Wrappers</h3>
                        <p>Wed/Thu — Automatic Automation</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>No Manual Bindings</h4>
                    <p>
                        Don't write <code>extern "C"</code> for 1000 functions. Use <strong>Bindgen</strong>.
                        It reads your C header file (<code>.h</code>) and generates the Rust equivalent automatically.
                    </p>
                </div>

                <div className="content-block">
                    <h4>📚 Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard type="link" title="Rust Bindgen User Guide"
                            description="Automatically generate Rust FFI bindings to C and C++ libraries."
                            url="https://rust-lang.github.io/rust-bindgen/" />
                    </div>
                </div>

                <CodeBlock code={wrapperCode} language="rust" title="wrapper.rs" />
            </section>

            {/* Day 5 & 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">5-6</div>
                    <div className="day-title">
                        <h3>Weekly Project: The Hybrid Runner</h3>
                        <p>Fri/Sat — Crossing the Border</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>⚙️ The Goal</h4>
                    <p>
                        Write a high-performance Moving Average filter in C.
                        Compile it within your Cargo project and call it from Rust.
                        This simulates the workflow of passing sensor data to a TFLite C++ engine.
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Requirements</h5>
                            <ul>
                                <li>✨ Write <code>dsp.c</code> math kernel</li>
                                <li>✨ Configure <code>build.rs</code> with <code>cc</code> crate</li>
                                <li>✨ Use <code>unsafe</code> to pass pointers</li>
                                <li>✨ Verify results in Rust console</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={projectCode} language="rust" title="main.rs" />
            </section>

            {/* Day 7 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number rest">7</div>
                    <div className="day-title">
                        <h3>Review</h3>
                        <p>Sunday — C ABI & Pointers</p>
                    </div>
                </div>

                <div className="content-block">
                    <p>Key takeaways:</p>
                    <ul>
                        <li><code>extern "C"</code> for ABI compatibility.</li>
                        <li><code>*const T</code> and <code>*mut T</code> raw pointers.</li>
                        <li>The <code>libc</code> crate for C types.</li>
                    </ul>
                </div>
            </section>


            {/* Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Week 3 Summary</h3>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">Pure</span><span>Rust UI</span></div>
                    <div className="summary-item"><span className="summary-number">Fast</span><span>C Engine</span></div>
                    <div className="summary-item"><span className="summary-number">Safe</span><span>Wrapped</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase4/week2" className="btn btn-secondary">← Week 2</Link>
                    <Link to="/phase4/week4" className="btn btn-primary">Week 4: Pure AI →</Link>
                </div>
            </section>
        </main>
    )
}

export default P4Week3
