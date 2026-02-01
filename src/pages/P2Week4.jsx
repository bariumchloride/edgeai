import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const P2Week4 = () => {
    const stdArrayCode = `// ❌ OLD C-STYLE ARRAY
// Problems: Decays to pointer, don't know its size, unsafe access
int oldArr[5] = {1, 2, 3, 4, 5};
// int n = sizeof(oldArr) / sizeof(oldArr[0]); // Ugly hack

// ✅ STD::ARRAY (Modern C++)
// Zero overhead wrapper. Knows size. Safe access.
#include <array>

std::array<int, 5> arr = {1, 2, 3, 4, 5};

void demo() {
    // 1. Knows its size
    for(size_t i = 0; i < arr.size(); i++) {
        // ...
    }

    // 2. Safe Bounds Checking (Optional)
    try {
        arr.at(10) = 99; // Throws exception (on PC) or crashes cleanly
    } catch (...) {
        printf("Out of bounds!\\n");
    }

    // 3. Doesn't decay to pointer automatically
    // func(arr); // Passes by Value (Copy) - Consistent!
    // func(&arr); // Pass by Pointer
}`

    const autoCode = `// ❌ VERBOSE
std::vector<int>::iterator it = myVector.begin();

// ✅ AUTO (Type Inference)
// The compiler knows what 'it' is.
auto it = myVector.begin();

// ✅ RANGE-BASED FOR LOOPS
// Read: "For each item in container"
std::array<int, 5> data = {10, 20, 30, 40, 50};

// By Reference (Modify)
for(auto& item : data) {
    item *= 2; // Doubles every element
}

// By Const Reference (Read-Only)
for(const auto& item : data) {
    printf("%d\\n", item);
}
`

    const lambdaCode = `// ❌ OLD WAY: Function Pointers
void printDouble(int n) { printf("%d ", n*2); }

void process(std::array<int, 3>& arr, void (*func)(int)) {
    for(auto n : arr) func(n);
}

// ✅ NEW WAY: Lambdas
// [] Capture list (variables from outside)
// () Parameters
// {} Body
void demo() {
    std::array<int, 3> arr = {1, 2, 3};
    int multiplier = 5;
    
    // Pass logic INLINE. Capture 'multiplier' by value [=]
    std::for_each(arr.begin(), arr.end(), [=](int n) {
        printf("%d ", n * multiplier);
    });
}`

    const algoCode = `#include <algorithm> // The Swiss Army Knife
#include <array>

void algoDemo() {
    std::array<int, 8> readings = {45, 23, 10, 89, 44, 100, 5, 23};
    
    // 1. Sort (O(N log N) - Efficient QuickSort/IntroSort)
    std::sort(readings.begin(), readings.end());
    
    // 2. Find Min/Max
    // Returns an ITERATOR (pointer) to the element
    auto minIt = std::min_element(readings.begin(), readings.end());
    auto maxIt = std::max_element(readings.begin(), readings.end());
    
    printf("Min: %d, Max: %d\\n", *minIt, *maxIt); // Dereference to get value
    
    // 3. Count occurrences
    int errorCount = std::count(readings.begin(), readings.end(), 0);
}`

    const smartPtrCode = `#include <memory>

struct SensorHelper {
    SensorHelper() { printf("Sensor Init\\n"); }
    ~SensorHelper() { printf("Sensor Shutdown\\n"); } // Auto-cleanup
};

void safeFunction() {
    // ❌ OLD:
    // SensorHelper* s = new SensorHelper();
    // ... if we return here, we LEAK memory! ...
    // delete s;
    
    // ✅ UNIQUE_PTR
    // "I own this memory. If I die, it dies."
    std::unique_ptr<SensorHelper> ptr = std::make_unique<SensorHelper>();
    
    // Use it like a pointer
    // ptr->doSomething();
    
} // <--- End of scope. ptr is destroyed. ~SensorHelper() is called. NO LEAK.
`

    const projectCode = `/*
 * Week 4 Final Project: The TinyML Pre-processor
 * Real-world sensor pipeline using Modern C++ features.
 */
#include <iostream>
#include <array>
#include <algorithm>
#include <cmath>
#include <vector>

// 3D Vector for Accelerometer
struct Vector3 {
    float x, y, z;
};

// Template Function for Normalization (0.0 to 1.0)
template <typename T>
void normalize(T& val, T minVal, T maxVal) {
    val = (val - minVal) / (maxVal - minVal);
}

int main() {
    std::cout << "=== TinyML Pre-processor ===\\n";

    // 1. The Data Window (std::array - Fixed size on stack)
    // Simulating 5 samples of movement
    std::array<Vector3, 5> window = {{
        {0.1f, 0.2f, 9.8f}, // Standing still
        {0.5f, 0.1f, 10.2f}, 
        {2.5f, 0.5f, 15.0f}, // Shake
        {0.0f, 0.0f, 9.8f},       
        {-0.1f, 0.2f, 9.7f}
    }};

    std::cout << "Raw Z-Axis Data: ";
    for(const auto& sample : window) std::cout << sample.z << " ";
    std::cout << "\\n";

    // 2. Filter Noise using Lambda + std::transform
    // If movement < 0.2g deviation from gravity (9.8), set to 9.8 (Gravity)
    float baseGravity = 9.8f;
    float noiseThresh = 0.5f;

    std::for_each(window.begin(), window.end(), [=](Vector3& v) {
        if (std::abs(v.z - baseGravity) < noiseThresh) {
             v.z = baseGravity; // Snap to gravity (ignore noise)
        }
    });

    std::cout << "Filtered Data:   ";
    for(const auto& sample : window) std::cout << sample.z << " ";
    std::cout << "\\n";

    // 3. Find Peak Acceleration using std::max_element
    // Comparator lambda: Compare two Vector3s based on Z axis
    auto peakIt = std::max_element(window.begin(), window.end(), 
        [](const Vector3& a, const Vector3& b) {
            return a.z < b.z;
        }
    );

    std::cout << "Peak Z-Accel:    " << peakIt->z << " m/s^2\\n";

    // 4. Normalize for Neural Network (0.0 - 20.0 range)
    std::cout << "Normalized Input: ";
    for(auto& sample : window) {
        normalize(sample.z, 0.0f, 20.0f);
        std::cout << sample.z << " ";
    }
    std::cout << "\\n\\n[System] Ready for Inference.\\n";

    return 0;
}`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-2">Phase 2 • Week 4</div>
                <h1>STL & Modern Features</h1>
                <p className="week-subtitle">
                    Don't reinvent the wheel. Use the Standard Library (wisely) to build robust pipelines.
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">🧰 STL Tools</span>
                    <span className="meta-item">🎓 Phase 2 Final</span>
                </div>
                <Link to="/phase2/week3" className="back-link">← Back to Week 3</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>⚡ The Modern C++ Toolbox</h3>
                <p>
                    You don't need to write sorting algorithms or dynamic arrays from scratch anymore.
                    The <strong>Standard Template Library (STL)</strong> provides battle-tested tools.
                    However, for Embedded, we must choose "Zero-Overhead" tools like <code>std::array</code>
                    and avoid "Heavy" tools like <code>std::map</code> or <code>std::vector</code> (unless necessary).
                </p>
            </section>

            {/* Day 1 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1</div>
                    <div className="day-title">
                        <h3>std::array</h3>
                        <p>Monday — The Safer C-Array</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Zero Overhead, Maximum Safety</h4>
                    <p>
                        <code>std::array&lt;T, Size&gt;</code> is just a thin wrapper around a raw array.
                        It takes up the <strong>exact same RAM</strong>, but it knows its own size (`.size()`)
                        and has iterator support. Use this everywhere you used `int arr[5]`.
                    </p>
                </div>

                <CodeBlock code={stdArrayCode} language="cpp" title="std_array_demo.cpp" />
            </section>

            {/* Day 2 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">2</div>
                    <div className="day-title">
                        <h3>Auto & Range Loops</h3>
                        <p>Tuesday — Syntactic Sugar</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Cleaner Code</h4>
                    <p>
                        <code>auto</code> asks the compiler: "You know the type, so fill it in for me."
                        Combined with range-based for loops, we can iterate through arrays without index errors.
                    </p>
                </div>

                <CodeBlock code={autoCode} language="cpp" title="auto_loops.cpp" />
            </section>

            {/* Day 3 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3</div>
                    <div className="day-title">
                        <h3>Lambdas</h3>
                        <p>Wednesday — Anonymous Functions</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Code as Data</h4>
                    <p>
                        Lambdas <code>[](){ }</code> let you define small snippets of code <em>inside</em> another function.
                        This is critical for <strong>Callbacks</strong> (e.g., "When button is pressed, run this")
                        and <strong>Filtering</strong> algorithms.
                    </p>
                </div>

                <CodeBlock code={lambdaCode} language="cpp" title="lambdas.cpp" />
            </section>

            {/* Day 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">4</div>
                    <div className="day-title">
                        <h3>std::algorithm</h3>
                        <p>Thursday — The Swiss Army Knife</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Don't Sort It Yourself</h4>
                    <p>
                        The STL includes highly optimized algorithms for sorting, searching, counting, and transforming data.
                        These work on ANY container that has iterators (Arrays, Vectors, etc.).
                    </p>
                </div>

                <CodeBlock code={algoCode} language="cpp" title="algo_demo.cpp" />
            </section>

            {/* Day 5 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">5</div>
                    <div className="day-title">
                        <h3>Smart Pointers</h3>
                        <p>Friday — Auto-Deleting Pointers</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Intro to std::unique_ptr</h4>
                    <p>
                        If you MUST use the cloud or dynamic memory, use Smart Pointers.
                        They own the memory and automatically define <code>delete</code> when they go out of scope.
                        This prevents memory leaks forever.
                    </p>
                </div>

                <CodeBlock code={smartPtrCode} language="cpp" title="smart_pointers.cpp" />
            </section>

            {/* Day 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">6</div>
                    <div className="day-title">
                        <h3>Weekly Project: TinyML Pre-processor</h3>
                        <p>Saturday — Sensor Data Pipeline</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🧠 The Goal</h4>
                    <p>
                        Create a data pipeline that simulates an Edge AI device.
                        Take raw accelerometer data, store it in a generic `std::array`,
                        filter out noise using `std::transform` + lambdas, and normalize it for a Neural Network.
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Requirements</h5>
                            <ul>
                                <li>Simulate "Window" of 10 samples (Sliding Window)</li>
                                <li>Use <code>std::algorithm</code> (sort, max_element)</li>
                                <li>Use Lambda functions for filtering logic</li>
                                <li>Use templates for normalization logic</li>
                            </ul>
                        </div>
                        <div className="spec-card">
                            <h5>Project Files</h5>
                            <ul>
                                <li><code>main.cpp</code> - The Pipeline</li>
                                <li><code>Vector3</code> - Struct for X,Y,Z</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={projectCode} language="cpp" title="TinyML_Pipeline.cpp" />
            </section>

            {/* Day 7 & ROADMAP */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number rest">7</div>
                    <div className="day-title">
                        <h3>Graduation & Roadmap</h3>
                        <p>Sunday — What comes next?</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>🎓 Phase 2 Complete!</h4>
                    <p>
                        You have graduated from writing "C with Classes" to writing <strong>Modern Embedded C++</strong>.
                        You now possess the toolkit to read and write professional embedded libraries like TensorFlow Lite Micro.
                    </p>
                </div>

                <div className="roadmap-card glass-card" style={{ marginTop: '2rem', borderLeft: '4px solid var(--accent-primary)' }}>
                    <h3 style={{ color: 'var(--accent-primary)' }}>🚀 Extended Roadmap: Beyond Phase 2</h3>
                    <p>Now that you know the language, it's time to build the systems.</p>

                    <div className="roadmap-steps">
                        <div className="roadmap-step">
                            <div className="step-marker">Month 2</div>
                            <div className="step-content">
                                <h4>TensorFlow Lite for Microcontrollers</h4>
                                <p>Read the actual C++ source code. Understand how `TfLiteTensor`, `OpResolver`, and `Interpreter` are implemented using the Templates and Classes you just learned.</p>
                            </div>
                        </div>

                        <div className="roadmap-step">
                            <div className="step-marker">Month 3</div>
                            <div className="step-content">
                                <h4>Linux & Edge AI (Jetson / RPi)</h4>
                                <p>Buy a NVIDIA Jetson Nano or Raspberry Pi. Learn <strong>PyBind11</strong> to wrap your C++ High-Performance code into Python modules for PyTorch.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="content-block" style={{ marginTop: '2rem' }}>
                    <h4>📚 Resources to Keep</h4>
                    <div className="resources-grid">
                        <ResourceCard type="book" title="A Tour of C++" author="Bjarne Stroustrup" description="The creator of C++ explains the modern features quickly." />
                        <ResourceCard type="video" title="The Cherno C++" author="YouTube" description="Best visual explanations of references, pointers, and memory." />
                        <ResourceCard type="book" title="Real-Time C++" author="Christopher Kormanyos" description="Specifically for low-latency embedded systems." />
                    </div>
                </div>

            </section>

            {/* Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Phase 2 Completed</h3>
                <p style={{ marginBottom: '1rem' }}>
                    You've mastered the transition from C to Modern C++. You are ready for Phase 3 (Hardware).
                </p>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">STL</span><span>Tools</span></div>
                    <div className="summary-item"><span className="summary-number">Modern</span><span>Syntax</span></div>
                    <div className="summary-item"><span className="summary-number">Roadmap</span><span>Ready</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase2/week3" className="btn btn-secondary">← Week 3</Link>
                    <Link to="/phase3" className="btn btn-primary">Go to Phase 3 →</Link>
                </div>
            </section>
        </main>
    )
}

export default P2Week4
