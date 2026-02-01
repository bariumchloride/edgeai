import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const P2Week3 = () => {
    const functionTemplateCode = `// ❌ THE OLD WAY (Code Duplication)
int add(int a, int b) { return a + b; }
float add(float a, float b) { return a + b; }

// ✅ THE TEMPLATE WAY (Write Once, Use Anywhere)
// 'typename T' tells the compiler: "T is a placeholder type"
template <typename T>
T add(T a, T b) {
    return a + b;
}

// Example: Max Value
template <typename T>
T max_value(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    int i = max_value(10, 20);       // T becomes int
    float f = max_value(3.14f, 2.5f); // T becomes float
    // max_value("apple", "banana"); // Error! > operator needed
    return 0;
}`

    const classTemplateCode = `// A Generic Buffer that works for Ints, Floats, or Structs
template <typename T>
class Storage {
private:
    T data;
public:
    Storage(T d) : data(d) {}
    
    T getValue() const { return data; }
    void setValue(T d) { data = d; }
};

int main() {
    // Storage for an LED pin number (int)
    Storage<int> ledPin(25);
    
    // Storage for a sensor reading (float)
    Storage<float> temperature(23.5f);
    
    // Storage for a complex object
    // Storage<TrafficLight> light(trafficInstance); 
    
    return 0;
}`

    const specializationCode = `template <typename T>
void printData(T data) {
    // Default implementation
    std::cout << "Data: " << data << std::endl;
}

// SPECIALIZATION for bool
// "If T is bool, run THIS code instead"
template <>
void printData(bool data) {
    if (data) {
        std::cout << "Data: True" << std::endl;
    } else {
        std::cout << "Data: False" << std::endl;
    }
}

int main() {
    printData(100);  // Prints "Data: 100"
    printData(true); // Prints "Data: True" (Not 1)
}`

    const nonTypeCode = `// Non-Type Parameters
// We pass an INT (Size) instead of a TYPE
// Essential for creating fixed-size arrays without new/malloc!

template <typename T, int Size>
class FixedArray {
private:
    T arr[Size]; // Stack allocation! Fast.
public:
    int getSize() const { return Size; }
    
    T& operator[](int index) {
        if (index >= Size) {
            // Panic / Error
        }
        return arr[index];
    }
};

int main() {
    // Creates a class FixedArray_int_5
    FixedArray<int, 5> buffer; 
    
    // Creates a TOTALLY DIFFERENT class FixedArray_float_10
    FixedArray<float, 10> history;
    
    // buffer = history; // Error! Different types.
}`

    const castCode = `// ❌ C-Style Cast (The Hammer)
// Tries to force it, usually unsafe
float f = 3.14;
int i = (int)f; 

// ✅ static_cast (The Scalpel)
// Checks if conversion is logical at compile time
int safe_i = static_cast<int>(f);

// ⚠️ reinterpret_cast (The Chainsaw)
// "Treat these bytes as something else"
// Dangerous, but needed for hardware drivers
long address = 0x40001000;
// Reg* ptr = address; // Error
Reg* ptr = reinterpret_cast<Reg*>(address); // OK (I know what I'm doing)
`

    const projectCode = `/*
 * Week 3 Project: The Generic Tensor Library
 * Core Logic for AI Frameworks like TFLite Micro
 */
#include <iostream>
#include <vector>
#include <numeric>

// T = Data Type (float, int8_t, double)
// Size = Number of elements (Fixed at compile time)
template <typename T, int Size>
class Tensor {
private:
    T data[Size]; // No malloc!

public:
    // Constructor (Variadic args would be better, but keeping simple)
    Tensor() {
        for(int i=0; i<Size; i++) data[i] = 0;
    }
    
    // Set data
    void set(int index, T value) {
        if(index < Size) data[index] = value;
    }
    
    T get(int index) const {
        return (index < Size) ? data[index] : 0;
    }
    
    // Generic Dot Product
    // Works for <float, 3> and <int, 3>
    T dotProduct(const Tensor<T, Size>& other) const {
        T result = 0;
        for(int i=0; i<Size; i++) {
            result += data[i] * other.data[i];
        }
        return result;
    }
    
    void print() const {
        std::cout << "[ ";
        for(int i=0; i<Size; i++) std::cout << data[i] << " ";
        std::cout << "]" << std::endl;
    }
};

int main() {
    // 1. Float Tensor (Neural Network Weights)
    Tensor<float, 3> weights;
    weights.set(0, 0.5f); weights.set(1, 0.2f); weights.set(2, 0.1f);
    
    Tensor<float, 3> input;
    input.set(0, 1.0f); input.set(1, 2.0f); input.set(2, 5.0f);
    
    std::cout << "Float Dot: " << weights.dotProduct(input) << std::endl;
    
    // 2. Int Tensor (Quantized Model)
    // EXACT same logic, handled by compiler!
    Tensor<int, 3> qWeights;
    qWeights.set(0, 10); qWeights.set(1, 20); qWeights.set(2, 5);
    
    Tensor<int, 3> qInput;
    qInput.set(0, 1); qInput.set(1, 1); qInput.set(2, 1);
    
    std::cout << "Int Dot:   " << qWeights.dotProduct(qInput) << std::endl;
    
    return 0;
}`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-2">Phase 2 • Week 3</div>
                <h1>Templates & Generics</h1>
                <p className="week-subtitle">
                    The engine behind AI: Write logic once, run on any data type.
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">🧬 Code Reuse</span>
                    <span className="meta-item">🧠 AI Core Logic</span>
                </div>
                <Link to="/phase2/week2" className="back-link">← Back to Week 2</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>⚡ The AI Powerhouse</h3>
                <p>
                    Why do we need Templates? <strong>Neural Networks.</strong> <br />
                    The math for a convolution is the same whether you use <code>float</code> (high precision),
                    <code>double</code> (scientific), or <code>int8_t</code> (quantized for edge).
                    Templates allow us to write the algorithm <strong>once</strong> and let the compiler generate the optimized code for each type.
                </p>
            </section>

            {/* Day 1 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1</div>
                    <div className="day-title">
                        <h3>Intro to Templates</h3>
                        <p>Monday — "I'll tell you the type later"</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Don't Repeat Yourself (DRY)</h4>
                    <p>
                        Instead of writing <code>add_int</code>, <code>add_float</code>, etc., we describe the <strong>logic</strong> pattern.
                        The compiler generates the actual functions when you call them. This is called <strong>Instantiation</strong>.
                    </p>
                </div>

                <CodeBlock code={functionTemplateCode} language="cpp" title="max_value.cpp" />

                <div className="content-block">
                    <h4>📚 Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard type="video" title="Templates in C++" author="The Cherno"
                            description="How generated code works at the assembly level."
                            url="https://www.youtube.com/watch?v=IzoFn3dfsPA" />
                    </div>
                </div>
            </section>

            {/* Day 2 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">2</div>
                    <div className="day-title">
                        <h3>Class Templates</h3>
                        <p>Tuesday — Generic Wrappers</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Containers for Anything</h4>
                    <p>
                        Just like <code>std::vector&lt;int&gt;</code>, we can create our own classes that hold any type.
                        This is perfect for creating hardware buffers (e.g., a RingBuffer that holds `char` for UART or `int` for ADC).
                    </p>
                </div>

                <CodeBlock code={classTemplateCode} language="cpp" title="Storage.cpp" />
            </section>

            {/* Day 3 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3</div>
                    <div className="day-title">
                        <h3>Template Specialization</h3>
                        <p>Wednesday — Handling Edge Cases</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>"Except for..."</h4>
                    <p>
                        Sometimes generic code works for 99% of types, but fails for one (like `bool` or `char*`).
                        Specialization lets you provide custom logic for specific types while keeping the same interface.
                    </p>
                </div>

                <CodeBlock code={specializationCode} language="cpp" title="specialization.cpp" />
            </section>

            {/* Day 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">4</div>
                    <div className="day-title">
                        <h3>Non-Type Parameters</h3>
                        <p>Thursday — Removing Malloc</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Compile-Time Configuration</h4>
                    <p>
                        Templates aren't just for Types! You can pass Integers too.
                        This allows us to create <strong>Fixed-Size Data Structures</strong> allocated on the stack.
                        No `malloc`, no fragmentation, just blazing speed.
                    </p>
                </div>

                <CodeBlock code={nonTypeCode} language="cpp" title="FixedArray.cpp" />
            </section>

            {/* Day 5 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">5</div>
                    <div className="day-title">
                        <h3>Modern Casting</h3>
                        <p>Friday — Safety First</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Stop using (int)x</h4>
                    <p>
                        C-style casts are dangerous "hammers". Modern C++ provides specific tools:
                    </p>
                    <ul>
                        <li><code>static_cast</code>: Safe, compile-time checked conversions.</li>
                        <li><code>reinterpret_cast</code>: Unsafe, memory re-interpretation (for hardware registers).</li>
                        <li><code>const_cast</code>: Removing const (rarely needed).</li>
                    </ul>
                </div>

                <CodeBlock code={castCode} language="cpp" title="casts.cpp" />
            </section>


            {/* Day 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">6</div>
                    <div className="day-title">
                        <h3>Weekly Project: Generic Tensor Lib</h3>
                        <p>Saturday — The Foundation of TinyML</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🧠 The Goal</h4>
                    <p>
                        Build a mini-library that performs linear algebra (Dot Product) on vectors of ANY type.
                        This demonstrates how frameworks like TensorFlow Lite Micro handle reduced precision (Quantization)
                        using the exact same source code as float models.
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Requirements</h5>
                            <ul>
                                <li><code>class Tensor&lt;T, Size&gt;</code></li>
                                <li>Method <code>dotProduct()</code></li>
                                <li>Support <code>float</code> (Weights) and <code>int</code> (Quantized)</li>
                                <li>Zero dynamic memory allocation</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={projectCode} language="cpp" title="TensorLib.cpp" />
            </section>

            {/* Day 7 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number rest">7</div>
                    <div className="day-title">
                        <h3>Review</h3>
                        <p>Sunday — Real World Code</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>🔎 Look at TensorFlow Lite</h4>
                    <p>
                        Go to the TFLite Micro GitHub repository. Search for <code>template</code>.
                        You will see thousands of lines using exactly these concepts to run AI on microcontrollers efficiently.
                    </p>
                </div>
            </section>

            {/* Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Week 3 Summary</h3>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">DRY</span><span>Code</span></div>
                    <div className="summary-item"><span className="summary-number">No</span><span>Malloc</span></div>
                    <div className="summary-item"><span className="summary-number">AI</span><span>Ready</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase2/week2" className="btn btn-secondary">← Week 2</Link>
                    <button className="btn btn-secondary" disabled style={{ opacity: 0.5 }}>Week 4 (Application) →</button>
                </div>
            </section>
        </main>
    )
}

export default P2Week3
