import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const P2Week1 = () => {
    const structToClassCode = `// C-style Struct (Phase 1)
struct SensorC {
    float temperature;
    int id;
};

void init_sensor(struct SensorC* s, int id) {
    s->id = id;
    s->temperature = 0.0f;
}

// C++ Class (Phase 2)
class SensorCPP {
private:
    // Encapsulation: These are hidden from the outside world!
    // No one can accidentally do: sensor.temperature = 999;
    float temperature;
    int id;

public:
    // Function inside the class!
    void init(int sensorId) {
        id = sensorId;
        temperature = 0.0f;
    }

    // Getter (Read-only access)
    float getTemperature() {
        return temperature;
    }
    
    // Setter (Controlled access)
    void setTemperature(float t) {
        if (t > -50.0f && t < 150.0f) { // Sanity check
            temperature = t;
        }
    }
};

int main() {
    // Usage
    SensorCPP mySensor;
    mySensor.init(1);
    
    // mySensor.temperature = 50; // ERROR! Private
    mySensor.setTemperature(25.5f);
    
    return 0;
}`

    const constructorCode = `class Led {
private:
    int pin;

public:
    // CONSTRUCTOR
    // Runs automatically when you create object: Led statusLed(2);
    // Uses "Initializer List" syntax : pin(p) for efficiency
    Led(int p) : pin(p) {
        // Hardware setup happens HERE
        pinMode(pin, OUTPUT);
        digitalWrite(pin, LOW);
        printf("LED on pin %d initialized!\\n", pin);
    }
    
    void on() {
        digitalWrite(pin, HIGH);
    }
    
    void off() {
        digitalWrite(pin, LOW);
    }
};

int main() {
    // No more forgeting setup() code!
    // The moment this line runs, the pin is OUTPUT and LOW.
    Led powerLed(5); 
    Led statusLed(13);
    
    powerLed.on();
    statusLed.on();
    
    return 0;
}`

    const destructorCode = `class ScopeTimer {
private:
    unsigned long startTime;
    const char* name;

public:
    // Constructor: Start timer
    ScopeTimer(const char* n) : name(n) {
        startTime = millis();
        printf("[START] %s\\n", name);
    }

    // DESTRUCTOR (~Class)
    // Runs automatically when object goes out of scope (function ends)
    ~ScopeTimer() {
        unsigned long duration = millis() - startTime;
        printf("[END]   %s took %lu ms\\n", name, duration);
    }
};

void complexCalculation() {
    // Create object on stack
    ScopeTimer t("AI Inference"); 
    
    // Simulate long work
    delay(50);
    
    // --> Function ends here
    // Destructor runs AUTOMATICALLY here!
    // You don't need to manually verify cleanup.
}

int main() {
    complexCalculation();
    return 0;
}`

    const staticCode = `class Sensor {
private:
    int id;
    
    // Static member: One variable SHARED by ALL Sensor objects
    static int totalSensors;

public:
    Sensor() {
        totalSensors++; // Increment global count
        id = totalSensors;
        printf("Sensor #%d created. Total: %d\\n", id, totalSensors);
    }
    
    ~Sensor() {
        totalSensors--;
        printf("Sensor #%d destroyed. Total: %d\\n", id, totalSensors);
    }
    
    // Static method: Can be called without an object
    static int getCount() {
        return totalSensors;
    }
};

// Initialize static member (required in .cpp file usually)
int Sensor::totalSensors = 0;

int main() {
    printf("Start count: %d\\n", Sensor::getCount());
    
    Sensor s1;
    Sensor s2;
    
    {
        Sensor s3; // Created in local scope
    } // s3 destroyed here
    
    printf("End count: %d\\n", Sensor::getCount());
    
    return 0;
}`

    const namespaceCode = `// Without namespaces, "Led" might conflict with another library's "Led"
namespace NepAI {

    class Led {
    public:
        void on() { printf("NepAI LED ON\\n"); }
    };

}

namespace VendorLib {

    class Led { // Same name, no conflict!
    public:
        void on() { printf("Vendor LED ON\\n"); }
    };

}

int main() {
    NepAI::Led myLed;
    myLed.on();
    
    VendorLib::Led otherLed;
    otherLed.on();
    
    // "using namespace" lets you skip the prefix (use carefully!)
    using namespace NepAI;
    Led shortcutLed; // Refers to NepAI::Led
    
    return 0;
}`

    const projectCode = `/*
 * Week 1 Project: OOP Traffic Light Controller
 * Platform: ESP32 (Wokwi)
 * 
 * Goal: Clean "English-like" main loop using Classes.
 * NO digitalWrite() in main()!
 */

#include <Arduino.h>

// === THE ABSTRACTION (Class) ===
class TrafficLight {
private:
    int redPin;
    int yellowPin;
    int greenPin;

public:
    // Constructor: Setup hardware
    TrafficLight(int r, int y, int g) 
        : redPin(r), yellowPin(y), greenPin(g) {
        
        pinMode(redPin, OUTPUT);
        pinMode(yellowPin, OUTPUT);
        pinMode(greenPin, OUTPUT);
        
        // Start in safe state (Red)
        stop();
    }
    
    void stop() {
        digitalWrite(redPin, HIGH);
        digitalWrite(yellowPin, LOW);
        digitalWrite(greenPin, LOW);
        Serial.println("[Traffic] STOP (Red)");
    }
    
    void slow() {
        digitalWrite(redPin, LOW);
        digitalWrite(yellowPin, HIGH);
        digitalWrite(greenPin, LOW);
        Serial.println("[Traffic] SLOW (Yellow)");
    }
    
    void go() {
        digitalWrite(redPin, LOW);
        digitalWrite(yellowPin, LOW);
        digitalWrite(greenPin, HIGH);
        Serial.println("[Traffic] GO (Green)");
    }
    
    // Method to turn all off (for blinking/night mode)
    void off() {
        digitalWrite(redPin, LOW);
        digitalWrite(yellowPin, LOW);
        digitalWrite(greenPin, LOW);
    }
};

// === THE HARDWARE ===
// Create the global object
// (In simulation: Red=25, Yellow=26, Green=27)
TrafficLight intersection(25, 26, 27);

void setup() {
    Serial.begin(115200);
    // No pinMode here! The constructor handled it.
    Serial.println("System Initialized.");
}

void loop() {
    // Look how readable this is!
    // An AI engineer doesn't need to know GPIO numbers.
    
    intersection.stop();
    delay(3000);
    
    intersection.go();
    delay(3000);
    
    intersection.slow();
    delay(1000);
}`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-2">Phase 2 • Week 1</div>
                <h1>Object-Oriented Hardware</h1>
                <p className="week-subtitle">
                    From "C Hacker" to "C++ Architect" — Encapsulating Hardware in Classes
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">🎯 Modern C++</span>
                    <span className="meta-item">🏆 Traffic Project</span>
                </div>
                <Link to="/phase1/week4" className="back-link">← Back to Phase 1</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🚀 Phase 2 Logic Update</h3>
                <p>
                    Welcome to Phase 2! We are transitioning from raw C to <strong>Modern C++</strong>.
                    In C, variables are scattered. In AI/Robotics, we bundle data into <strong>Objects</strong>.
                    The goal is to write "Abstraction" code—hiding the messy hardware registers behind clean interfaces.
                </p>
                <div className="highlight-box">
                    <span className="highlight-icon">⚠️</span>
                    <span>
                        <strong>The Golden Rule of Embedded C++:</strong> We use C++ for Abstraction (Classes, Templates),
                        not Bloat (Rtti, Exceptions). This is "C with Classes".
                    </span>
                </div>
            </section>

            {/* Tools Setup */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">0</div>
                    <div className="day-title">
                        <h3>Tools Update</h3>
                        <p>Phase 1 was Vim/Nano style. Phase 2 needs real power.</p>
                    </div>
                </div>

                <div className="content-block">
                    <ul className="tools-list">
                        <li>
                            <strong>Compiler Explorer (godbolt.org):</strong>
                            Essential to verify if your C++ "abstraction" compiles down to efficient Assembly or bloat.
                        </li>
                        <li>
                            <strong>PlatformIO (VS Code):</strong>
                            The professional alternative to Arduino IDE. Proper dependency management and C++ support.
                        </li>
                        <li>
                            <strong>Wokwi (Simulator):</strong>
                            Allows testing C++ classes on virtual ESP32 hardware efficiently.
                        </li>
                    </ul>
                </div>
            </section>

            {/* Day 1 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1</div>
                    <div className="day-title">
                        <h3>From Struct to Class</h3>
                        <p>Monday — Data + Functions = Object</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Encapsulation: Protecting the Hardware</h4>
                    <p>
                        In C, anyone can overwrite your struct data. In C++, we use <code>private</code> to protect
                        sensitive state (like hardware register values) and <code>public</code> methods to access them safely.
                    </p>
                </div>

                <CodeBlock code={structToClassCode} language="cpp" title="struct_vs_class.cpp" />

                <div className="content-block">
                    <h4>📚 Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard type="video" title="Classes in C++" author="The Cherno"
                            description="The absolute best C++ series. Watch this specific episode."
                            url="https://www.youtube.com/watch?v=2eD1c-525CSa" />
                    </div>
                </div>
            </section>

            {/* Day 2 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">2</div>
                    <div className="day-title">
                        <h3>Constructors</h3>
                        <p>Tuesday — Automatic Setup</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>No More `init()` Functions</h4>
                    <p>
                        A <strong>Constructor</strong> is a special function that runs <em>instantly</em> when you create an object.
                        We use it to setup hardware (pinMode) so you can never forget to initialize your device.
                    </p>

                    <div className="callout callout-info">
                        <div className="callout-title">💡 Initializer Lists</div>
                        <p>
                            Note the syntax: <code>Led(int p) : pin(p) {'{}'}</code>. <br />
                            This initializes the variable <code>pin</code> <em>before</em> the constructor body runs.
                            Always use this—it's more efficient than assignment!
                        </p>
                    </div>
                </div>

                <CodeBlock code={constructorCode} language="cpp" title="constructor_demo.cpp" />
            </section>

            {/* Day 3 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3</div>
                    <div className="day-title">
                        <h3>Destructors & RAII</h3>
                        <p>Wednesday — Automatic Cleanup</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Resource Acquisition Is Initialization (RAII)</h4>
                    <p>
                        This scary acronym just means:
                        "Acquire resource in Constructor, Release in Destructor".
                        When an object goes out of scope (function ends), the destructor <code>~Class()</code>
                        runs automatically.
                    </p>
                    <p>
                        Great for: Turning off motors on error, closing files, or measuring execution time (scoping).
                    </p>
                </div>

                <CodeBlock code={destructorCode} language="cpp" title="destructor_raii.cpp" />
            </section>

            {/* Day 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">4</div>
                    <div className="day-title">
                        <h3>Static Members</h3>
                        <p>Thursday — Shared Memory</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>One Variable to Rule Them All</h4>
                    <p>
                        A <code>static</code> member variable is shared by ALL instances of a class.
                        Useful for:
                    </p>
                    <ul>
                        <li>Counting active objects (e.g., active network connections)</li>
                        <li>Shared configuration</li>
                        <li>Singleton patterns (one hardware manager)</li>
                    </ul>
                </div>

                <CodeBlock code={staticCode} language="cpp" title="static_members.cpp" />
            </section>

            {/* Day 5 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">5</div>
                    <div className="day-title">
                        <h3>Namespaces</h3>
                        <p>Friday — Avoiding Name Collisions</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Who owns `Serial`?</h4>
                    <p>
                        As your project grows, names usually clash (e.g., `Buffer` or `Screen`).
                        Namespaces create a container for your code.
                    </p>
                </div>

                <CodeBlock code={namespaceCode} language="cpp" title="namespaces.cpp" />
            </section>

            {/* Day 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">6</div>
                    <div className="day-title">
                        <h3>Weekly Project: OOP Traffic Light</h3>
                        <p>Saturday — Clean Hardware Interfaces</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🚦 The Goal</h4>
                    <p>
                        Control a complex system (3 LEDs state machine) using a clean, readable Class interface.
                        Your <code>loop()</code> should look like English, not register bits.
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Requirements</h5>
                            <ul>
                                <li>Create class <code>TrafficLight</code></li>
                                <li>Constructor sets pinMode</li>
                                <li>Methods: <code>stop()</code>, <code>slow()</code>, <code>go()</code></li>
                                <li>Encapsulate all pin numbers</li>
                            </ul>
                        </div>
                        <div className="spec-card">
                            <h5>Wokwi Setup</h5>
                            <ul>
                                <li><strong>ESP32</strong></li>
                                <li><strong>Red LED</strong> (GPIO 25)</li>
                                <li><strong>Yellow LED</strong> (GPIO 26)</li>
                                <li><strong>Green LED</strong> (GPIO 27)</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={projectCode} language="cpp" title="TrafficLight.ino" />
            </section>

            {/* Day 7 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number rest">7</div>
                    <div className="day-title">
                        <h3>Review & Refactor</h3>
                        <p>Sunday — The C++ Mindset</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>📝 Checklist</h4>
                    <ul className="review-list">
                        <li>☐ I use <code>private</code> variables and <code>public</code> functions</li>
                        <li>☐ I use Constructors with Initializer Lists <code>: x(10)</code></li>
                        <li>☐ I understand RAII and Destructors</li>
                        <li>☐ I avoid extensive use of getters/setters (use logic methods instead)</li>
                    </ul>
                </div>
            </section>

            {/* Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Week 1 Summary</h3>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">5</span><span>OOP Concepts</span></div>
                    <div className="summary-item"><span className="summary-number">1</span><span>Class Logic</span></div>
                    <div className="summary-item"><span className="summary-number">C++</span><span>Language</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase1/week4" className="btn btn-secondary">← Back to Phase 1</Link>
                    <button className="btn btn-primary" disabled style={{ opacity: 0.5 }}>Week 2 (Inheirtance) →</button>
                </div>
            </section>
        </main>
    )
}

export default P2Week1
