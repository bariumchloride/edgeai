import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const P3Week3 = () => {
    const arenaCode = `// 🏗️ The Tensor Arena
// This is the "RAM Scratchpad" for your AI.
// If it's too small, the model crashes. If too big, you waste precious RAM.

#include <TensorFlowLite_ESP32.h>

// Define Arena Size (Trial & Error)
const int kArenaSize = 2 * 1024; // 2KB for a small sine model

// Allocate memory (Aligned)
uint8_t tensor_arena[kArenaSize];

// NOTE: For bigger models (Vision), you might need 60KB+!
// On ESP32, you have ~300KB usable RAM. Use it wisely.`

    const resolverCode = `// 🧩 The Ops Resolver
// Tells the Linker which math functions to include.

// Option 1: AllOpsResolver (EASY but HUGE)
// Includes every single math operation TFLite knows.
// tflite::AllOpsResolver resolver; // Blob size: +200-300KB!

// Option 2: MicroMutableOpResolver (HARD but TINY)
// Manually add ONLY what you use. Saves Flash.
static tflite::MicroMutableOpResolver<3> resolver;

void setup_resolver() {
    resolver.AddFullyConnected();
    resolver.AddRelu();
    resolver.AddSoftmax();
}
`

    const inferenceCode = `// 🔮 Invoking Inference
// The Moment of Truth

// 1. Get Input Pointer
TfLiteTensor* input = interpreter->input(0);

// 2. Fill Data (e.g., from Sensor)
input->data.f[0] = 1.57; // PI/2

// 3. Run Model
TfLiteStatus invoke_status = interpreter->Invoke();

if (invoke_status != kTfLiteOk) {
    Serial.println("Invoke failed!");
    return;
}

// 4. Read Output
TfLiteTensor* output = interpreter->output(0);
float prediction = output->data.f[0];

Serial.print("Input: 1.57, Prediction: ");
Serial.println(prediction); // Should be close to 1.0 (Sin(PI/2))`

    const projectCode = `/*
 * Week 3 Project: The Artificial Sine Wave
 * Running a Neural Network on ESP32 to predict sin(x)
 */
#include "model_data.h" // Created in Week 2
#include <TensorFlowLite_ESP32.h>
#include "tensorflow/lite/micro/all_ops_resolver.h"
#include "tensorflow/lite/micro/micro_interpreter.h"
#include "tensorflow/lite/schema/schema_generated.h"

// Globals
const int kArenaSize = 2048;
uint8_t tensor_arena[kArenaSize];
tflite::MicroInterpreter* interpreter = nullptr;
TfLiteTensor* input = nullptr;
TfLiteTensor* output = nullptr;

void setup() {
  Serial.begin(115200);

  // 1. Load Model
  const tflite::Model* model = tflite::GetModel(model_data);
  if (model->version() != TFLITE_SCHEMA_VERSION) {
    Serial.println("Model Schema Mismatch!");
    return;
  }

  // 2. Resolver (Math Ops)
  static tflite::AllOpsResolver resolver;

  // 3. Interpreter
  static tflite::MicroInterpreter static_interpreter(
      model, resolver, tensor_arena, kArenaSize, nullptr, nullptr);
  interpreter = &static_interpreter;

  // 4. Allocate Tensors
  if (interpreter->AllocateTensors() != kTfLiteOk) {
    Serial.println("AllocateTensors Failed!");
    return;
  }

  // 5. Shortcuts
  input = interpreter->input(0);
  output = interpreter->output(0);
}

void loop() {
  // Generate x from 0 to 2*PI
  for (float x = 0; x <= 6.28; x += 0.1) {
      
      // Feed Input
      input->data.f[0] = x;

      // Run
      interpreter->Invoke();

      // Read Output
      float y_pred = output->data.f[0];

      // Format for Serial Plotter
      Serial.print("ref:"); Serial.print(sin(x));
      Serial.print(",pred:"); Serial.println(y_pred);
      
      delay(50);
  }
}`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-3">Phase 3 • Week 3</div>
                <h1>The Inference Engine</h1>
                <p className="week-subtitle">
                    Running Neural Networks on bare metal using TensorFlow Lite for Microcontrollers (TFLM).
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">🧠 TFLite Micro</span>
                    <span className="meta-item">⚡ Manual Memory</span>
                </div>
                <Link to="/phase3/week2" className="back-link">← Back to Week 2</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🧠 "The Engine"</h3>
                <p>
                    You have the map (Model Array). Now you need the driver (Interpreter).
                    <br />
                    <strong>TFLite Micro (TFLM)</strong> is a stripped-down version of TensorFlow designed for devices with KB of RAM.
                    There is no `malloc()`. You must manually allocate a "Tensor Arena" memory block.
                </p>
            </section>

            {/* Day 1 & 2 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1-2</div>
                    <div className="day-title">
                        <h3>Tensor Arena & Setup</h3>
                        <p>Mon/Tue — The Scratchpad</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Memory Management</h4>
                    <p>
                        The hardest part of TinyML is guessing the <code>kArenaSize</code>.
                        This block holds Input/Output tensors AND intermediate calculation buffers.
                    </p>
                </div>

                <CodeBlock code={arenaCode} language="cpp" title="arena.cpp" />

                <div className="content-block">
                    <h4>📚 Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard type="link" title="PlatformIO TFLite Lib" author="Tanaka"
                            description="The easiest way to install TFLM on ESP32."
                            url="https://github.com/tanakamasayuki/Arduino_TensorFlowLite_ESP32" />
                    </div>
                </div>
            </section>

            {/* Day 3 & 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3-4</div>
                    <div className="day-title">
                        <h3>Ops Resolver</h3>
                        <p>Wed/Thu — The Linker</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Don't Include Everything</h4>
                    <p>
                        Your ESP32 has 1MB Flash. If you include <code>AllOpsResolver</code>, you waste 300KB on math ops you don't use (like Conv2D for a Dense model).
                        Use <code>MicroMutableOpResolver</code> to pick only what you need.
                    </p>
                </div>

                <CodeBlock code={resolverCode} language="cpp" title="resolver.cpp" />
            </section>

            {/* Day 5 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">5</div>
                    <div className="day-title">
                        <h3>Invoking Inference</h3>
                        <p>Friday — The Magic Moment</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Input &rarr; Invoke &rarr; Output</h4>
                    <p>
                        Unlike Python where `model(x)` does everything, here you:
                        1. Find the Input Tensor Pointer.
                        2. Write specific bytes to that address.
                        3. Call `Invoke()`.
                        4. Read bytes from the Output Tensor Pointer.
                    </p>
                </div>

                <CodeBlock code={inferenceCode} language="cpp" title="inference.cpp" />
            </section>


            {/* Day 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">6</div>
                    <div className="day-title">
                        <h3>Weekly Project: Artificial Sine Wave</h3>
                        <p>Saturday — First Run</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🧠 The Goal</h4>
                    <p>
                        Run a Neural Network on the ESP32 that mimics the <code>sin(x)</code> function.
                        We will feed it numbers 0 to 6.28, and verify via Serial Plotter that the network "draws" a sine wave.
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Checklist</h5>
                            <ul>
                                <li>✅ Load `model_data.h`</li>
                                <li>✅ Allocate 2KB Tensor Arena</li>
                                <li>✅ Run Loop 0..2PI</li>
                                <li>✅ Plot `pred` vs `actual`</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={projectCode} language="cpp" title="main.cpp" />
            </section>

            {/* Day 7 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number rest">7</div>
                    <div className="day-title">
                        <h3>Review</h3>
                        <p>Sunday — Preparation</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Next Week: The Final Product</h4>
                    <p>
                        You have the Sensor (Week 1), the Model (Week 2), and the Engine (Week 3).
                        Next week, we combine them all to build the <strong>Magic Wand</strong> gesture controller.
                    </p>
                </div>
            </section>

            {/* Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Week 3 Summary</h3>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">TFLM</span><span>Library</span></div>
                    <div className="summary-item"><span className="summary-number">Arena</span><span>Allocated</span></div>
                    <div className="summary-item"><span className="summary-number">Sine</span><span>Predicted</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase3/week2" className="btn btn-secondary">← Week 2</Link>
                    <button className="btn btn-secondary" disabled style={{ opacity: 0.5 }}>Week 4 (Locked) →</button>
                </div>
            </section>
        </main>
    )
}

export default P3Week3
