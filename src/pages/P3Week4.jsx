import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const P3Week4 = () => {
    const dataCollectionCode = `# 📊 Mon: Data Collection Strategy
# Collect 50 samples each: "Circle", "Z", "Idle"
# Use your Week 1 Data Logger!

gesture_name = "circle" # Change to "z_shape", "idle" as needed
sample_count = 50

# Logic:
# 1. Start Serial Data Logger
# 2. Perform gesture
# 3. Save to gesture_name_X.csv
`

    const postProcessingCode = `// 🧹 Thu: Post-Processing & Debouncing
// Prevent "flickering" between predictions

float thresholds[] = {0.85, 0.85, 0.85}; // [Idle, Circle, Z]
int consecutive_counts[] = {0, 0, 0};
const int TRIGGER_STREAK = 3;

void process_prediction(int gesture_index, float probability) {
    if (probability > thresholds[gesture_index]) {
        consecutive_counts[gesture_index]++;
        
        if (consecutive_counts[gesture_index] >= TRIGGER_STREAK) {
            trigger_gesture(gesture_index);
            reset_counts();
        }
    } else {
        consecutive_counts[gesture_index] = 0;
    }
}
`

    const latencyCode = `// ⏱️ Fri: Latency Measurement
void loop() {
    long start_time = millis();
    
    // RUN INFERENCE
    interpreter->Invoke();
    
    long end_time = millis();
    long latency = end_time - start_time;
    
    Serial.print("Inference Time: ");
    Serial.print(latency);
    Serial.println(" ms");
}
`

    const magicWandCode = `/*
 * 🪄 Week 4 Grand Project: The Magic Wand
 * Hardware: ESP32 + MPU6050 + RGB LED
 */

#include <Wire.h>
#include <TensorFlowLite_ESP32.h>
#include "model_data.h"

// PIN DEFS
#define LED_RED 25
#define LED_BLUE 26

void setup() {
  pinMode(LED_RED, OUTPUT);
  pinMode(LED_BLUE, OUTPUT);
  // ... TFLM Init code from Week 3 ...
}

void loop() {
  // 1. Read Sensor
  // 2. Buffer 2 Seconds of data
  // 3. Normalize
  // 4. Invoke()
  
  float* results = interpreter->output(0)->data.f;
  
  // Results: [Idle, Circle, Z]
  if (results[1] > 0.85) { 
    // CIRCLE -> BLUE
    digitalWrite(LED_BLUE, HIGH);
    digitalWrite(LED_RED, LOW);
  } else if (results[2] > 0.85) {
    // Z-SHAPE -> RED
    digitalWrite(LED_BLUE, LOW);
    digitalWrite(LED_RED, HIGH);
  } else {
    // IDLE -> OFF
    digitalWrite(LED_BLUE, LOW);
    digitalWrite(LED_RED, LOW);
  }
}
`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-3">Phase 3 • Week 4</div>
                <h1>Capstone: The Magic Wand</h1>
                <p className="week-subtitle">
                    The Grand Finale. Combining hardware, signal processing, and AI into a physical product.
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">🪄 Gesture recognition</span>
                    <span className="meta-item">🏁 Graduation</span>
                </div>
                <Link to="/phase3/week3" className="back-link">← Back to Week 3</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🏆 The Final Challenge</h3>
                <p>
                    It's time to build a real project from scratch. No more boilerplate.
                    You will tape your ESP32 to a stick, wave it in the air like a sorcerer,
                    and have an AI model classify your movements in real-time.
                    <br />
                    <strong>This is what TinyML is all about.</strong>
                </p>
            </section>

            {/* Day 1 & 2 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1-2</div>
                    <div className="day-title">
                        <h3>Data & Training</h3>
                        <p>Monday/Tuesday — Gathering Spells</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Building the Dataset</h4>
                    <p>
                        High accuracy comes from high-quality data. Perform your "Circle" and "Z" gestures
                        at different speeds and angles. Record the raw accelerometer/gyro data
                        using the logger you built in Week 1.
                    </p>
                </div>

                <CodeBlock code={dataCollectionCode} language="python" title="data_prep.py" />
            </section>

            {/* Day 3 & 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3-4</div>
                    <div className="day-title">
                        <h3>Firmware & Tuning</h3>
                        <p>Wednesday/Thursday — Refining the Magic</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>The Debounce Logic</h4>
                    <p>
                        Real-world sensors are noisy. If the model is 84% sure it's a circle,
                        then 86% sure it's Z, your LED will flicker.
                        We use <strong>Thresholding</strong> and <strong>Consecutive Streaks</strong>
                        to ensure a stable user experience.
                    </p>
                </div>

                <CodeBlock code={postProcessingCode} language="cpp" title="post_processing.cpp" />
            </section>

            {/* Day 5 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">5</div>
                    <div className="day-title">
                        <h3>Latency Analysis</h3>
                        <p>Friday — Speed Matters</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Optimizing the Loop</h4>
                    <p>
                        If your inference takes 500ms, your wand will feel laggy.
                        Ideally, we want &lt;100ms. If it's slow, consider:
                        - Reducing the model size.
                        - Increasing I2C clock speed (400kHz).
                        - Optimizing the buffer copy logic.
                    </p>
                </div>

                <CodeBlock code={latencyCode} language="cpp" title="benchmark.cpp" />
            </section>


            {/* Day 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">6</div>
                    <div className="day-title">
                        <h3>Grand Project: The Magic Wand</h3>
                        <p>Saturday — Graduation</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🧠 Hardware Setup</h4>
                    <p>
                        ESP32 + MPU6050 + 2 LEDs (Red & Blue).
                        Tape the sensor to a 1-foot stick/wand.
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Functionality</h5>
                            <ul>
                                <li>✨ <strong>Circle</strong> &rarr; Blue LED</li>
                                <li>✨ <strong>'Z' Shape</strong> &rarr; Red LED</li>
                                <li>✨ <strong>Idle</strong> &rarr; Both OFF</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={magicWandCode} language="cpp" title="magic_wand.cpp" />
            </section>

            {/* Week 4 Graduation / Resources */}
            <section className="resources-section animate-fade-in">
                <h2>🎓 Essential TinyML Resources</h2>
                <div className="resources-grid">
                    <ResourceCard
                        type="book"
                        title="TinyML (O'Reilly)"
                        author="Pete Warden & Daniel Situnayake"
                        description="The core text for this entire phase. Must-read for career professionals."
                        url="https://tinymlbook.com/"
                    />
                    <ResourceCard
                        type="video"
                        title="Shawn Hymel TinyML Series"
                        author="DigiKey"
                        description="The gold standard video series. Covers everything from data to deployment."
                        url="https://youtube.com/playlist?list=PL_m_yS06YfVfNqYhNo3_x5R7zM1n_kP7Y"
                    />
                    <ResourceCard
                        type="link"
                        title="Edge Impulse"
                        description="Professional TinyML platform. Automates the pipeline. Keyword for recruiters."
                        url="https://edgeimpulse.com/"
                    />
                </div>
            </section>

            {/* Final Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>🏁 Phase 3 Graduation</h3>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">End-to-End</span><span>Workflow</span></div>
                    <div className="summary-item"><span className="summary-number">Real-Time</span><span>Inference</span></div>
                    <div className="summary-item"><span className="summary-number">Hired!</span><span>Ready</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase3/week3" className="btn btn-secondary">← Week 3 Review</Link>
                    <Link to="/phase3" className="btn btn-primary">Course Completed! 🎉</Link>
                </div>
            </section>
        </main>
    )
}

export default P3Week4
