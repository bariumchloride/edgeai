import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const P3Week2 = () => {
    const pythonTrainCode = `# 🧠 Python Training Script (Colab)
import tensorflow as tf
import numpy as np

# 1. Generate Fake "Gestures"
# 0 = Idle (Noise), 1 = Shake (Sine Wave)
X_data = []
y_label = []

for i in range(1000):
    if i % 2 == 0:
        # Idle: Random Noise
        X_data.append(np.random.normal(0, 0.1, 100))
        y_label.append(0)
    else:
        # Shake: Sine Wave
        x = np.linspace(0, 4*np.pi, 100)
        X_data.append(np.sin(x) + np.random.normal(0, 0.1, 100))
        y_label.append(1)

X_data = np.array(X_data).reshape(-1, 100)
y_label = np.array(y_label)

# 2. Build Tiny Model
model = tf.keras.Sequential([
    tf.keras.layers.Dense(16, activation='relu', input_shape=(100,)),
    tf.keras.layers.Dense(8, activation='relu'),
    tf.keras.layers.Dense(2, activation='softmax') # [Prob_Idle, Prob_Shake]
])

model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
model.fit(X_data, y_label, epochs=20)

# 3. Save Keras Model
model.save("gesture_model.h5")`

    const converterCode = `# 🛠️ Convert to TFLite (Python)
import tensorflow as tf

# Load the trained model
model = tf.keras.models.load_model("gesture_model.h5")

# Initialize Converter
converter = tf.lite.TFLiteConverter.from_keras_model(model)

# ✅ OPTIMIZATION: QUANTIZATION
# Reduce size by 4x (Float32 -> Int8)
converter.optimizations = [tf.lite.Optimize.DEFAULT]

# Generates 'model.tflite' (Binary file)
tflite_model = converter.convert()

with open("model.tflite", "wb") as f:
    f.write(tflite_model)

print("Model Converted & Quantized!")`

    const xxdCode = `# 🖥️ Convert Binary to C Array (Terminal)

# Mac/Linux:
xxd -i model.tflite > model_data.cc

# Output (model_data.cc):
# unsigned char model_tflite[] = {
#   0x1c, 0x00, 0x00, 0x00, 0x54, 0x46, 0x4c, 0x33, ...
# };
# unsigned int model_tflite_len = 2640;
`

    const projectCode = `// 📂 Week 2 Project: The C++ Pipeline
// Integrate the converted model array into your PlatformIO project

// 1. Include the generated model
#include "model_data.cc"

// 2. Wrap it for TFLite Micro
// In Week 3, we will pass this 'model_tflite' array
// to the Interpreter.

void setup() {
    Serial.begin(115200);

    Serial.println("AI Model Loaded!");
    Serial.print("Model Size: ");
    Serial.print(model_tflite_len);
    Serial.println(" bytes");

    // Check basic integrity
    if (model_tflite[0] == 0x1C) { 
        // 0x1C is a common start byte for FlatBuffers
        Serial.println("Integrity Check: PASSED");
    } else {
        Serial.println("Integrity Check: FAILED");
    }
}

void loop() {
    // Week 3 Preview: Run Inference here...
    delay(1000);
}`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-3">Phase 3 • Week 2</div>
                <h1>The Bridge: Training & Quantization</h1>
                <p className="week-subtitle">
                    Python → TFLite → C++. How to shrink massive AI models to fit on a $5 chip.
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">🐍 Python & TensorFlow</span>
                    <span className="meta-item">⚖️ Quantization (Int8)</span>
                </div>
                <Link to="/phase3/week1" className="back-link">← Back to Week 1</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🌉 Why "The Bridge"?</h3>
                <p>
                    You cannot run a <code>.h5</code> or PyTorch model directly on a microcontroller.
                    It's too big and uses the wrong format.
                    We must <strong>Convert</strong> it to TensorFlow Lite and <strong>Quantize</strong> it
                    (shrink 32-bit floats to 8-bit integers) to save RAM and Flash.
                </p>
            </section>

            {/* Day 1 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1</div>
                    <div className="day-title">
                        <h3>Training for Edge</h3>
                        <p>Monday — Small Models Only</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Keep it Tiny</h4>
                    <p>
                        On a Desktop, you use ResNet50 (25 Million Params).
                        On ESP32, you have ~300KB RAM. You must design small architectures (MobileNet, Dense Layers).
                    </p>
                </div>

                <CodeBlock code={pythonTrainCode} language="python" title="train.py" />

                <div className="content-block">
                    <h4>📚 Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard type="link" title="Google Colab" author="Google"
                            description="Free GPU for training models in the cloud."
                            url="https://colab.research.google.com/" />
                    </div>
                </div>
            </section>

            {/* Day 2 & 3 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">2-3</div>
                    <div className="day-title">
                        <h3>TFLite Converter & Quantization</h3>
                        <p>Tue/Wed — Shrink Ray</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>What is Quantization?</h4>
                    <p>
                        Neural Networks work surprisingly well with low precision.
                        By converting <code>float32</code> (4 bytes) to <code>int8</code> (1 byte),
                        we reduce the model size by <strong>4x</strong> and speed up inference, with &lt;1% accuracy loss.
                    </p>
                </div>

                <CodeBlock code={converterCode} language="python" title="convert.py" />
            </section>

            {/* Day 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">4</div>
                    <div className="day-title">
                        <h3>Looking Inside: Netron</h3>
                        <p>Thursday — Visualizing the Graph</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Know your Shapes</h4>
                    <p>
                        Drag your <code>.tflite</code> file into <a href="https://netron.app" target="_blank" style={{ color: 'var(--accent-primary)' }}>Netron.app</a>.
                        Check the <strong>Input Shape</strong> (e.g., `[1, 100]`) and <strong>Data Type</strong> (`int8`).
                        If your C++ input buffer doesn't match this exactly, the model will crash.
                    </p>
                </div>
            </section>

            {/* Day 5 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">5</div>
                    <div className="day-title">
                        <h3>Converting to C Array</h3>
                        <p>Friday — xxd</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Everything is Bytes</h4>
                    <p>
                        The ESP32 compiler understands C++ files, not binary `.tflite` files.
                        We convert the binary into a giant C array (byte array) so it gets compiled into the flash memory.
                    </p>
                </div>

                <CodeBlock code={xxdCode} language="bash" title="Terminal" />
            </section>


            {/* Day 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">6</div>
                    <div className="day-title">
                        <h3>Weekly Project: The Pipeline</h3>
                        <p>Saturday — Python to C++</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🧠 The Goal</h4>
                    <p>
                        Automate the full loop: Train a model in Python, convert it, quantization it,
                        and generate a C++ header file that compiles in your PlatformIO project.
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Checklist</h5>
                            <ul>
                                <li>✅ Train `gesture_model.h5`</li>
                                <li>✅ Convert to `model.tflite` (Quantized)</li>
                                <li>✅ Generate `model_data.cc` using `xxd`</li>
                                <li>✅ Include in C++ Project</li>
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
                    <h4>Next Week: Deployment</h4>
                    <p>
                        We have the data (Week 1) and the model (Week 2).
                        Next week, we will write the <strong>TFLite Micro Inference Engine</strong> in C++
                        to actually run this model on the live sensor data.
                    </p>
                </div>
            </section>

            {/* Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Week 2 Summary</h3>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">Tiny</span><span>Model</span></div>
                    <div className="summary-item"><span className="summary-number">Int8</span><span>Quantized</span></div>
                    <div className="summary-item"><span className="summary-number">C++</span><span>Ready</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase3/week1" className="btn btn-secondary">← Week 1</Link>
                    <button className="btn btn-secondary" disabled style={{ opacity: 0.5 }}>Week 3 (Locked) →</button>
                </div>
            </section>
        </main>
    )
}

export default P3Week2
