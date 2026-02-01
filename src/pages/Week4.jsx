import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const Week4 = () => {
    const fsmCode = `#include <stdio.h>

// 1. Define device states using an enum
typedef enum {
    STATE_LOCKED,
    STATE_UNLOCKED
} TurnstileState;

// 2. Define events that trigger state changes
typedef enum {
    EVENT_PUSH,
    EVENT_COIN
} InputEvent;

// The current state variable
TurnstileState currentState = STATE_LOCKED;

// Function to handle state transitions
void handleEvent(InputEvent event) {
    switch (currentState) {
        case STATE_LOCKED:
            if (event == EVENT_COIN) {
                printf("  [Coin] -> Unlocking...\\n");
                currentState = STATE_UNLOCKED;
            } else if (event == EVENT_PUSH) {
                printf("  [Push] -> It's locked! (Alarm)\\n");
            }
            break;

        case STATE_UNLOCKED:
            if (event == EVENT_PUSH) {
                printf("  [Push] -> Person passes -> Locking...\\n");
                currentState = STATE_LOCKED;
            } else if (event == EVENT_COIN) {
                printf("  [Coin] -> Already unlocked! (Refund)\\n");
            }
            break;
    }
}

const char* getStateName(TurnstileState state) {
    return state == STATE_LOCKED ? "LOCKED" : "UNLOCKED";
}

int main() {
    printf("=== Finite State Machine (Turnstile) ===\\n");
    printf("Initial State: %s\\n\\n", getStateName(currentState));

    // Simulate a sequence of events
    InputEvent events[] = {EVENT_PUSH, EVENT_COIN, EVENT_COIN, EVENT_PUSH, EVENT_PUSH};
    const char* eventNames[] = {"PUSH", "COIN", "COIN", "PUSH", "PUSH"};

    for (int i = 0; i < 5; i++) {
        printf("Event: %s\\n", eventNames[i]);
        handleEvent(events[i]);
        printf("Current State: %s\\n\\n", getStateName(currentState));
    }

    return 0;
}`

    const interruptCode = `/*
 * Wokwi Example: ESP32 Button Interrupt
 * 
 * Hardware Setup:
 * - Button connected to GPIO 18 (one side to Pin 18, other to GND)
 *   (Use INPUT_PULLUP in software)
 * - LED connected to GPIO 2 (Built-in LED)
 * 
 * Concept:
 * The loop() does its own thing. When button is pressed,
 * the processor PAUSES loop(), runs the ISR, then resumes.
 */

#include <Arduino.h>

const int BUTTON_PIN = 18;
const int LED_PIN = 2; // Built-in LED on ESP32

// 'volatile' is CRITICAL for variables shared with ISRs!
volatile bool buttonPressed = false;
volatile int pressCount = 0;

// Interrupt Service Routine (ISR)
// Keep this SHORT and FAST! No Serial.print(), no delays!
void IRAM_ATTR handleButtonPress() {
    buttonPressed = true;
    pressCount++;
}

void setup() {
    Serial.begin(115200);
    pinMode(BUTTON_PIN, INPUT_PULLUP);
    pinMode(LED_PIN, OUTPUT);

    // Attach interrupt to the pin
    // FALLING means signal goes High -> Low (when pressed to GND)
    attachInterrupt(digitalPinToInterrupt(BUTTON_PIN), handleButtonPress, FALLING);
    
    Serial.println("System Initialized. Press the button!");
}

void loop() {
    // Main task: Blink LED slowly
    digitalWrite(LED_PIN, HIGH);
    delay(500);
    digitalWrite(LED_PIN, LOW);
    delay(500);

    // Check if interrupt happened
    if (buttonPressed) {
        // Now we can do slow things (like printing)
        // because we are back in the main loop
        Serial.printf("Interrupt Triggered! Count: %d\\n", pressCount);
        
        // Clear flag
        buttonPressed = false;
    }
}`

    const staticCode = `#include <stdio.h>

void count_events() {
    // 'static' means this variable persists between function calls
    // It is initialized ONLY ONCE.
    static int counter = 0;
    
    counter++;
    printf("Event occurred! Total count: %d\\n", counter);
}

void normal_function() {
    // Regular variable - created and destroyed every call
    int temp = 0;
    temp++;
    printf("Normal variable: %d\\n", temp);
}

int main() {
    printf("=== Static Variables ===\\n");
    
    printf("\\nCalling count_events() 3 times:\\n");
    count_events();
    count_events();
    count_events();
    
    printf("\\nCalling normal_function() 3 times:\\n");
    normal_function();
    normal_function();
    normal_function();
    
    return 0;
}`

    const modularCodeMain = `// main.c
#include <stdio.h>
#include "sensor.h"  // Include our header

int main() {
    printf("=== Modular Code Demo ===\\n");
    
    sensor_init();
    
    int temp = sensor_read_temp();
    printf("Current Temp: %d\\n", temp);
    
    return 0;
}`

    const modularCodeHeader = `// sensor.h
// Header guard prevents multiple inclusion
#ifndef SENSOR_H
#define SENSOR_H

// Function Prototypes (Public API)
void sensor_init(void);
int sensor_read_temp(void);

// Constants (Public)
#define MAX_TEMP 100

#endif`

    const modularCodeSource = `// sensor.c
#include <stdio.h>
#include "sensor.h"

// Private variable (not visible in main.c)
static int calibration_offset = 5;

void sensor_init(void) {
    printf("[Sensor] Initializing... Done.\\n");
}

int sensor_read_temp(void) {
    // Simulate hardware read
    int raw_val = 20;
    return raw_val + calibration_offset;
}`

    const finalProjectCode = `/*
 * Week 4 Final Project: Smart Security System
 * Platform: ESP32 (Wokwi Simulator)
 * 
 * Logic (State Machine):
 * 1. ARMED (Idle): LED Off. PIR Sensor active.
 * 2. TRIGGERED (Motion): LED Blinks FAST (Alarm).
 * 3. RESET (Button): LED Off, 2 sec delay, return to ARMED.
 */

#include <Arduino.h>

// === HARDWARE CONFIGURATION ===
const int PIN_PIR     = 13; // Motion Sensor
const int PIN_LED     = 2;  // Alarm LED
const int PIN_BUTTON  = 18; // Reset Button

// === STATE DEFINITIONS ===
typedef enum {
  STATE_ARMED,
  STATE_TRIGGERED,
  STATE_RESETTING
} SystemState;

// System Data Struct
struct {
  SystemState state;
  unsigned long lastBlinkTime;
  bool ledState;
} securitySys;

// === CONSTANTS ===
const unsigned long BLINK_INTERVAL = 100; // 100ms fast blink

void setup() {
  Serial.begin(115200);
  
  pinMode(PIN_PIR, INPUT);
  pinMode(PIN_LED, OUTPUT);
  pinMode(PIN_BUTTON, INPUT_PULLUP);
  
  // Initialize System
  securitySys.state = STATE_ARMED;
  securitySys.ledState = false;
  securitySys.lastBlinkTime = 0;
  
  Serial.println("System Initialized.");
  Serial.println("State: ARMED (Waiting for motion...)");
}

void loop() {
  // Read Inputs
  bool motionDetected = digitalRead(PIN_PIR);
  bool buttonPressed = (digitalRead(PIN_BUTTON) == LOW); // Active LOW
  unsigned long currentTime = millis();

  // === STATE MACHINE LOGIC ===
  switch (securitySys.state) {
    
    // CASE 1: ARMED (Waiting)
    case STATE_ARMED:
      digitalWrite(PIN_LED, LOW); // Ensure LED is off
      
      if (motionDetected) {
        securitySys.state = STATE_TRIGGERED;
        Serial.println("MOTION DETECTED! -> ALARM TRIGGERED!");
      }
      break;

    // CASE 2: TRIGGERED (Alarm Active)
    case STATE_TRIGGERED:
      // Non-blocking Blink Logic
      if (currentTime - securitySys.lastBlinkTime >= BLINK_INTERVAL) {
        securitySys.lastBlinkTime = currentTime;
        securitySys.ledState = !securitySys.ledState; // Toggle
        digitalWrite(PIN_LED, securitySys.ledState);
      }
      
      if (buttonPressed) {
        securitySys.state = STATE_RESETTING;
        Serial.println("Reset Button Pressed -> Resetting...");
        digitalWrite(PIN_LED, LOW); // Alarm off
      }
      break;

    // CASE 3: RESETTING (Delay before Arming)
    case STATE_RESETTING:
      Serial.println("System Resetting...");
      delay(2000); // Simple blocking delay is okay for reset sequence
      while(digitalRead(PIN_PIR)); // Safety: Wait for PIR to settle (low)
      
      securitySys.state = STATE_ARMED;
      Serial.println("State: ARMED");
      break;
  }
}`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge">Phase 1 • Week 4</div>
                <h1>Integration & Simulation</h1>
                <p className="week-subtitle">
                    State Machines and Wokwi — Bringing Code to Life
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">🎯 Simulation</span>
                    <span className="meta-item">🏆 Final Project</span>
                </div>
                <Link to="/phase1/week3" className="back-link">← Back to Week 3</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🧠 The "Integration" Week</h3>
                <p>
                    Embedded systems don't just run simple scripts from top to bottom. They are <strong>event-driven</strong>.
                    They run in infinite loops, responding to button presses, sensor data, and timers.
                    This week, we stop writing "C scripts" and start building "Embedded Applications" using
                    <strong>State Machines</strong> and simulated hardware on Wokwi.
                </p>
                <div className="highlight-box">
                    <span className="highlight-icon">⚡</span>
                    <span>
                        <strong>Wokwi</strong> is a free online simulator for ESP32/Arduino.
                        You will run your Final Project code there without needing physical hardware!
                    </span>
                </div>
            </section>

            {/* Day 1 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1</div>
                    <div className="day-title">
                        <h3>Intro to Wokwi</h3>
                        <p>Monday — Your Virtual Hardware Lab</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>What is Wokwi?</h4>
                    <p>
                        <a href="https://wokwi.com" target="_blank" rel="noreferrer">Wokwi.com</a> is an incredible tool that simulates
                        microcontrollers like ESP32, STM32, and Arduino right in your browser. It simulates:
                    </p>
                    <ul>
                        <li>The Processor (Dual Core ESP32)</li>
                        <li>WiFi & Bluetooth</li>
                        <li>Peripherals (LEDs, OLED screens, Motors, Sensors)</li>
                        <li>Circuit wiring</li>
                    </ul>

                    <div className="callout callout-info">
                        <div className="callout-title">📝 Task</div>
                        <p>
                            1. Go to <a href="https://wokwi.com/projects/new/esp32" target="_blank" rel="noreferrer">Wokwi ESP32 Starter</a>.<br />
                            2. You will see a <code>setup()</code> and <code>loop()</code> function.<br />
                            3. Click the Green "Play" button to run the default Blink simulation.<br />
                            4. Look at the <code>diagram.json</code> tab — this defines the hardware wiring!
                        </p>
                    </div>
                </div>
            </section>

            {/* Day 2 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">2</div>
                    <div className="day-title">
                        <h3>Finite State Machines (FSM)</h3>
                        <p>Tuesday — The Logic of Embedded Systems</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Stop Writing Spaghetti Code!</h4>
                    <p>
                        Beginners often use endless <code>if-else</code> chains and <code>delay()</code> calls.
                        This freezes the system. The professional way is to use a <strong>Finite State Machine</strong>.
                    </p>
                    <p>
                        An FSM has:
                    </p>
                    <ol>
                        <li><strong>States</strong> (e.g., IDLE, RUNNING, ERROR)</li>
                        <li><strong>Events</strong> (e.g., BUTTON_PRESSED, TIMER_EXPIRED)</li>
                        <li><strong>Transitions</strong> (Logic to switch states)</li>
                    </ol>
                </div>

                <CodeBlock code={fsmCode} language="c" title="day2_fsm_example.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard type="video" title="State Machines in C" author="CodeVault"
                            description="Excellent visual explanation of implementing FSMs with structs and function pointers."
                            url="https://www.youtube.com/watch?v=TyD-V88b6ns" />
                    </div>
                </div>
            </section>

            {/* Day 3 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3</div>
                    <div className="day-title">
                        <h3>Interrupts</h3>
                        <p>Wednesday — "Hardware, Pay Attention!"</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Polling vs Interrupts</h4>
                    <p>
                        <strong>Polling:</strong> Checking "Are we there yet?" in a loop. Wastes CPU.<br />
                        <strong>Interrupts:</strong> Hardware taps the CPU on the shoulder. "Hey! Button pressed!"
                    </p>

                    <div className="callout callout-warning">
                        <div className="callout-title">⚠️ ISR Rules</div>
                        <p>
                            An Interrupt Service Routine (ISR) must be <strong>FAST</strong>.<br />
                            - NEVER use <code>delay()</code> inside an ISR.<br />
                            - NEVER use <code>printf()</code> or <code>Serial.print()</code> (usually).<br />
                            - Use <code>volatile</code> for shared variables.
                        </p>
                    </div>
                </div>

                <CodeBlock code={interruptCode} language="c" title="day3_interrupts_wokwi.c" />

                <div className="task-box">
                    <h4>✅ Today's Task (in Wokwi)</h4>
                    <ol>
                        <li>Add a "Pushbutton" part in Wokwi.</li>
                        <li>Connect one pin to GND, the other to GPIO 18.</li>
                        <li>Paste the code above.</li>
                        <li>Run it and see the "Interrupt Triggered" message appear instantly when pressed.</li>
                    </ol>
                </div>
            </section>

            {/* Day 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">4</div>
                    <div className="day-title">
                        <h3>Static Variables</h3>
                        <p>Thursday — Memory That Remembers</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>State Retention</h4>
                    <p>
                        Inside a function, normal variables are forgotten when the function ends.
                        <code>static</code> variables are stored in global memory but scope-limited to the function.
                        They "remember" their value next time you call the function.
                    </p>
                </div>

                <CodeBlock code={staticCode} language="c" title="day4_static.c" />
            </section>

            {/* Day 5 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">5</div>
                    <div className="day-title">
                        <h3>Modular Code (.h and .c)</h3>
                        <p>Friday — Organizing Large Projects</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Breaking Up main.c</h4>
                    <p>
                        Real projects possess thousands of lines of code. You can't put everything in <code>main.c</code>.
                    </p>
                    <ul>
                        <li><strong>Header (.h):</strong> The "Menu". Lists available functions (declarations).</li>
                        <li><strong>Source (.c):</strong> The "Kitchen". Contains the actual code (definitions).</li>
                    </ul>
                </div>

                <div className="carousel-container" style={{ display: 'flex', gap: '20px', overflowX: 'auto' }}>
                    <div style={{ minWidth: '300px', flex: 1 }}>
                        <h5>sensor.h (Interface)</h5>
                        <CodeBlock code={modularCodeHeader} language="c" title="sensor.h" />
                    </div>
                    <div style={{ minWidth: '300px', flex: 1 }}>
                        <h5>sensor.c (Implementation)</h5>
                        <CodeBlock code={modularCodeSource} language="c" title="sensor.c" />
                    </div>
                </div>
                <div style={{ marginTop: '20px' }}>
                    <h5>main.c (Usage)</h5>
                    <CodeBlock code={modularCodeMain} language="c" title="main.c" />
                </div>
            </section>

            {/* Day 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">6</div>
                    <div className="day-title">
                        <h3>Final Project: Smart Security System</h3>
                        <p>Saturday — Build a Real Logic System on Wokwi</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🚨 The Scenario</h4>
                    <p>
                        You are building a motion-activated security alarm.
                        It needs to handle specific states without blocking the CPU.
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Hardware (Wokwi)</h5>
                            <ul>
                                <li><strong>ESP32 DevKit v1</strong></li>
                                <li><strong>PIR Motion Sensor</strong> (Connect to GPIO 13)</li>
                                <li><strong>LED</strong> (GPIO 2 or External)</li>
                                <li><strong>Button</strong> (Reset, GPIO 18)</li>
                            </ul>
                        </div>
                        <div className="spec-card">
                            <h5>State Machine Logic</h5>
                            <ul>
                                <li><strong>ARMED:</strong> System ready. LED Off. Waiting for PIR High.</li>
                                <li><strong>TRIGGERED:</strong> Motion detected! LED Blinks (10Hz). Wait for Button.</li>
                                <li><strong>RESETTING:</strong> Button pressed. Pause 2s. Check PIR is Low. Return to ARMED.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={finalProjectCode} language="cpp" title="final_project.ino" />

                <div className="task-box">
                    <h4>✅ How to Run This</h4>
                    <ol>
                        <li>Open <a href="https://wokwi.com/projects/new/esp32" target="_blank" rel="noreferrer">Wokwi ESP32</a>.</li>
                        <li>Click "+" to add parts: <strong>PIR Motion Sensor</strong>, <strong>LED</strong>, <strong>Pushbutton</strong>.</li>
                        <li>Connect Wires: PIR Signal -&gt; GPIO 13, Button -&gt; GPIO 18 (one side) & GND (other side), LED Anode -&gt; GPIO 2.</li>
                        <li>Paste the code above into <code>sketch.ino</code>.</li>
                        <li>Start Simulation. Click the PIR to simulate motion. Click Button to reset.</li>
                    </ol>
                </div>
            </section>

            {/* Day 7 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number rest">7</div>
                    <div className="day-title">
                        <h3>Phase 1 Retrospective</h3>
                        <p>Sunday — You Are Now an Embedded Developer</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>🎉 Congratulations!</h4>
                    <p>
                        You have completed Phase 1: <strong>Embedded C Foundations</strong>.
                    </p>
                    <p>
                        You started with simple variables and moved to:
                    </p>
                    <ul>
                        <li>Manipulating individual <strong>Bits</strong> to control hardware.</li>
                        <li>Using <strong>Pointers</strong> to manage memory efficiently.</li>
                        <li>Mapping <strong>Structs</strong> to hardware registers.</li>
                        <li>Building <strong>State Machines</strong> to handle logic flow.</li>
                    </ul>

                    <h4>What's Next? Phase 2: Modern C++</h4>
                    <p>
                        In Phase 2, we will take these concepts and wrap them in <strong>Classes</strong> and <strong>Objects</strong>.
                        We will learn how to write safer, cleaner code for complex AI applications.
                    </p>
                </div>
            </section>

            {/* Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Phase 1 Completion</h3>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">4</span><span>Weeks</span></div>
                    <div className="summary-item"><span className="summary-number">4</span><span>Projects</span></div>
                    <div className="summary-item"><span className="summary-number">100%</span><span>C Mastery</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase1/week3" className="btn btn-secondary">← Week 3: Structs</Link>
                    <button className="btn btn-primary" disabled style={{ opacity: 0.7, cursor: 'not-allowed' }}>Phase 2: Modern C++ (Coming Soon)</button>
                </div>
            </section>
        </main>
    )
}

export default Week4
