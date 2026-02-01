import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const P2Week2 = () => {
    const referencesCode = `// Pointers (Old Way)
void swap_ptr(int *a, int *b) {
    if (a != NULL && b != NULL) { // Must check NULL!
        int temp = *a;
        *a = *b;
        *b = temp;
    }
}

// References (New Way)
// 'int &a' means 'a' is an ALIAS for the variable passed in.
// No NULL check needed. No dereferencing (*) needed.
void swap_ref(int &a, int &b) {
    int temp = a;
    a = b; 
    b = temp;
}

int main() {
    int x = 10, y = 20;
    
    printf("Before: x=%d, y=%d\\n", x, y);
    
    // Call: Clean syntax, looks like normal pass-by-value
    swap_ref(x, y);
    
    printf("After:  x=%d, y=%d\\n", x, y);
    
    // Pointers require address-of &
    // swap_ptr(&x, &y); 
    
    return 0;
}`

    const constRefCode = `#include <vector>

struct Image {
    int width;
    int height;
    std::vector<int> pixels; // Heavy data!
};

// ❌ BAD: Pass by Value
// This copies the ENTIRE image (slow, wastes RAM)
void processBad(Image img) { 
    // ...
}

// ✅ GOOD: Pass by Const Reference
// 'const': We promise not to change it
// '&': We look at the original memory (no copy)
// This is as fast as a pointer, but safer!
void processGood(const Image &img) {
   // img.width = 0; // Error! Read-only.
   printf("Processing %dx%d image...\\n", img.width, img.height);
}

// ✅ GOOD: Pass by Reference (Mutable)
// If we WANT to modify the original
void invertColors(Image &img) {
    for(int &p : img.pixels) {
        p = 255 - p;
    }
}
`

    const heapCode = `// The Dangers of Dynamic Memory on Embedded

void dangerousFunction() {
    // 'new' allocates on the HEAP
    int *largeArray = new int[1000];
    
    // ... logic ...
    
    // FORGOT TO DELETE! -> Memory Leak
    // On a PC with 16GB RAM: No big deal.
    // On ESP32 with 320KB RAM: Crash in minutes.
}

void fragmentationDemo() {
    // Allocating random sizes creates "holes" in heap
    // Eventally, you have free RAM, but no contiguous block big enough!
    // Result: The dreaded OOM (Out of Memory) crash.
    
    // SOLUTION:
    // Prefer Stack allocation (local variables) 
    // or Static allocation (global/static objects)
    
    int safeArray[100]; // Stack: Fast, Auto-cleanup
}
`

    const raiiCode = `class ScopeLock {
private:
    const char* resourceID;
    
public:
    // Constructor: Acquires resource
    ScopeLock(const char* id) : resourceID(id) {
        printf("[LOCK] Acquired resource: %s\\n", resourceID);
        // In real driver: mutex.take() or spi.beginTransaction()
    }
    
    // Destructor: Releases resource
    ~ScopeLock() {
        printf("[FREE] Released resource: %s\\n", resourceID);
        // In real driver: mutex.give() or spi.endTransaction()
    }
};

void criticalTask() {
    printf("Starting critical task...\\n");
    
    // Create scope for the lock
    {
        ScopeLock spiLock("SPI_BUS"); // <--- LOCK START
        
        printf("  >>> sending data to visual sensor...\\n");
        // ... sending data ...
        
    } // <--- LOCK END (Destructor runs automatically!)
    
    printf("Task finished. Bus is free.\\n");
}
`

    const copyCode = `class LedDriver {
private:
    int pin;

public:
    LedDriver(int p) : pin(p) {
        pinMode(pin, OUTPUT);
    }
    
    // DELETE COPY CONSTRUCTOR
    // Why? It doesn't make sense to copy a hardware driver.
    // If we copy it, we might have two objects controlling the same pin!
    LedDriver(const LedDriver&) = delete;
    
    // DELETE ASSIGNMENT OPERATOR
    LedDriver& operator=(const LedDriver&) = delete;
    
    void on() { digitalWrite(pin, HIGH); }
};

int main() {
    LedDriver led1(2);
    
    // LedDriver led2 = led1; // COMPILER ERROR! Good.
    // led2 = led1;           // COMPILER ERROR! Good.
    
    // We want this error. 
    // Hardware resources should usually be Unique.
    
    return 0;
}`

    const projectCode = `/*
 * Week 2 Project: The Safe Image Processor
 * Concept: Zero-Copy Processing using References
 */

#include <vector>
#include <cstdio>
#include <numeric> // for std::iota

// 1. The Heavy Object
class ImageBuffer {
private:
    std::vector<int> pixels;
    int width, height;

public:
    ImageBuffer(int w, int h) : width(w), height(h) {
        // Reserve memory to prevent re-allocations
        pixels.resize(width * height);
        
        // Fill with dummy data (0, 1, 2...)
        std::iota(pixels.begin(), pixels.end(), 0);
        
        printf("[Image] Created buffer %dx%d at address %p\\n", 
               width, height, (void*)this);
    }
    
    // Const Accessor (Read Only)
    // Note: returning const int& is safer than int
    const int& at(int x, int y) const {
        return pixels[y * width + x];
    }
    
    // Mutable Accessor (Read/Write)
    int& at(int x, int y) {
        return pixels[y * width + x];
    }
    
    int getSize() const { return pixels.size(); }
};

// 2. Read-Only Function (Const Reference)
void printStats(const ImageBuffer &img) {
    printf("\\n[Stats] Analyzing Image at address %p...\\n", (void*)&img);
    // img.at(0,0) = 999; // ERROR! Can't modify const object
    
    long sum = 0;
    for(int i = 0; i < img.getSize(); i++) {
        // access raw data logic here...
    }
    printf(" - Size: %d pixels\\n", img.getSize());
    printf(" - Read-only access successful.\\n");
}

// 3. Modifier Function (Reference)
void applyFilter(ImageBuffer &img) {
    printf("\\n[Filter] Modifying Image at address %p...\\n", (void*)&img);
    
    // We CAN modify 'img' because it's non-const reference
    int oldVal = img.at(5, 5);
    img.at(5, 5) = 999; // Set a pixel
    
    printf(" - Changed pixel(5,5) from %d to %d\\n", oldVal, img.at(5,5));
}

int main() {
    printf("=== Safe Image Processor ===\\n");
    
    // Create on stack (no 'new')
    ImageBuffer myCamera(10, 10);
    
    // 1. Analyze (No copy made)
    printStats(myCamera);
    
    // 2. Modify (No copy made)
    applyFilter(myCamera);
    
    // Verify addresses in output!
    // They should all be IDENTICAL. 
    // If they differ, you accidentally copied the object!
    
    printf("\\n[Main] Done.\\n");
    return 0;
}`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-2">Phase 2 • Week 2</div>
                <h1>Memory & References</h1>
                <p className="week-subtitle">
                    Safer than Pointers, Faster than Copies — Mastering C++ Memory
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">🎯 RAII Pattern</span>
                    <span className="meta-item">🛡️ Safe References</span>
                </div>
                <Link to="/phase2/week1" className="back-link">← Back to Week 1</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>⚡ Why No More Pointers?</h3>
                <p>
                    Pointers (<code>int*</code>) are powerful but dangerous (uninitialized, NULL, dangling).
                    C++ introduces <strong>References (<code>int&</code>)</strong> — aliases that are guaranteed to exist.
                    Combined with <strong>RAII</strong>, we can manage memory and hardware resources without ever leaking them.
                </p>
            </section>

            {/* Day 1 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1</div>
                    <div className="day-title">
                        <h3>References vs Pointers</h3>
                        <p>Monday — The Safer Alias</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>What is a Reference?</h4>
                    <p>
                        A reference is an <strong>alias</strong> for an existing variable. It's like giving a nickname.
                        Once created, it <em>must</em> point to something. It cannot be NULL (easily).
                    </p>
                    <ul>
                        <li><strong>Pointer:</strong> holds memory address (can be NULL).</li>
                        <li><strong>Reference:</strong> acts like the object itself (no dereferencing `*` needed).</li>
                    </ul>
                </div>

                <CodeBlock code={referencesCode} language="cpp" title="swap_ref.cpp" />

                <div className="content-block">
                    <h4>📚 Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard type="video" title="References in C++" author="The Cherno"
                            description="Understand how references work under the hood (syntax sugar for pointers)."
                            url="https://www.youtube.com/watch?v=IzoFn3dfsPA" />
                    </div>
                </div>
            </section>

            {/* Day 2 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">2</div>
                    <div className="day-title">
                        <h3>Const References</h3>
                        <p>Tuesday — Zero-Copy Read Access</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>The Golden Rule of Performance</h4>
                    <p>
                        If you pass an object (like an Image or Matrix) to a function,
                        <strong>ALWAYS</strong> use <code>const Type&</code>.
                    </p>
                    <p>
                        <code>void func(Image img)</code> &rarr; COPIES the data (Slow!)<br />
                        <code>void func(const Image& img)</code> &rarr; POINTS to data (Fast & Safe!)
                    </p>
                </div>

                <CodeBlock code={constRefCode} language="cpp" title="pass_by_ref.cpp" />
            </section>

            {/* Day 3 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3</div>
                    <div className="day-title">
                        <h3>Stack vs Heap</h3>
                        <p>Wednesday — Avoiding `new` in Embedded</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>The Heap is Lava</h4>
                    <p>
                        On desktop (16GB RAM), we use <code>new</code>/<code>malloc</code> freely.
                        On microcontroller (320KB RAM), <strong>Heap Fragmentation</strong> will kill your device after days of running.
                    </p>
                    <p>
                        <strong>Rule:</strong> In embedded AI, prefer <strong>Static</strong> (global) or <strong>Stack</strong> (local) allocation.
                        If you need dynamic size, allocate a fixed "worst-case" pool at startup.
                    </p>
                </div>

                <CodeBlock code={heapCode} language="cpp" title="heap_danger.cpp" />
            </section>

            {/* Day 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">4</div>
                    <div className="day-title">
                        <h3>RAII Pattern</h3>
                        <p>Thursday — The Most Important Pattern</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Resource Acquisition Is Initialization</h4>
                    <p>
                        It sounds academic, but it's simple: <br />
                        <strong>Constructor</strong> = Lock Mutex / Open File.<br />
                        <strong>Destructor</strong> = Unlock Mutex / Close File.
                    </p>
                    <p>
                        Since the Destructor runs <strong>automatically</strong> when the block <code>{`{ }`}</code> ends,
                        you can NEVER forget to unlock/close resources. This prevents deadlocks and leaks.
                    </p>
                </div>

                <CodeBlock code={raiiCode} language="cpp" title="scope_lock.cpp" />
            </section>

            {/* Day 5 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">5</div>
                    <div className="day-title">
                        <h3>Copy Constructors</h3>
                        <p>Friday — Prevention of Hardware Copying</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Deep vs Shallow Copy</h4>
                    <p>
                        If you copy a `LedDriver` class, do you want TWO software objects controlling the SAME pin?
                        Usually <strong>NO</strong>.
                    </p>
                    <p>
                        We can explicitly <strong>delete</strong> the copy constructor to prevent the compiler
                        from making copies. This forces you to pass by reference!
                    </p>
                </div>

                <CodeBlock code={copyCode} language="cpp" title="no_copy.cpp" />
            </section>

            {/* Day 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">6</div>
                    <div className="day-title">
                        <h3>Weekly Project: Safe Image Processor</h3>
                        <p>Saturday — Zero-Copy Processing Pipeline</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🖼️ The Goal</h4>
                    <p>
                        Simulate an Image Processing pipeline where large data buffers are passed between functions
                        <strong>without a single byte being copied</strong>.
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Requirements</h5>
                            <ul>
                                <li>Class <code>ImageBuffer</code> (holds array of ints)</li>
                                <li><code>printStats(const ImageBuffer& img)</code> (Read Only)</li>
                                <li><code>applyFilter(ImageBuffer& img)</code> (Mutable)</li>
                                <li>Verify memory addresses match in all functions</li>
                            </ul>
                        </div>
                        <div className="spec-card">
                            <h5>Success Check</h5>
                            <ul>
                                <li>Output addresses must be identical.</li>
                                <li><code>printStats</code> shouldn't allow modification.</li>
                                <li>No <code>new</code> or <code>malloc</code> used (using std::vector internally handles heap, but we treat it as stack object).</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={projectCode} language="cpp" title="SafeImageProcessor.cpp" />
            </section>

            {/* Day 7 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number rest">7</div>
                    <div className="day-title">
                        <h3>Review</h3>
                        <p>Sunday — Syntax Drills</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>📝 Can you read this?</h4>
                    <ul className="review-list">
                        <li><code>void func(int x)</code> : Pass by value (Copy)</li>
                        <li><code>void func(int* x)</code> : Pass by pointer (Address)</li>
                        <li><code>void func(int& x)</code> : Pass by reference (Alias)</li>
                        <li><code>void func(const int& x)</code> : Read-only reference (Efficient)</li>
                    </ul>
                </div>
            </section>

            {/* Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Week 2 Summary</h3>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">Safe</span><span>Memory</span></div>
                    <div className="summary-item"><span className="summary-number">0</span><span>Copies</span></div>
                    <div className="summary-item"><span className="summary-number">RAII</span><span>Pattern</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase2/week1" className="btn btn-secondary">← Week 1</Link>
                    <button className="btn btn-primary" disabled style={{ opacity: 0.5 }}>Week 3 (Templates) →</button>
                </div>
            </section>
        </main>
    )
}

export default P2Week2
