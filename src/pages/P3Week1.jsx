import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const P3Week1 = () => {
    const i2cCode = `// ⚡ Reading MPU6050 WHO_AM_I Register (Raw I2C)
// No libraries. Just pure Wire.h logic.

#include <Wire.h>

#define MPU_ADDR 0x68
#define WHO_AM_I 0x75

void setup() {
  Serial.begin(115200);
  Wire.begin(); // Join I2C bus as Master

  // 1. Begin Transmission to Device
  Wire.beginTransmission(MPU_ADDR);
  
  // 2. Queue the Register Address we want to read
  Wire.write(WHO_AM_I);
  
  // 3. Send the queued commands
  Wire.endTransmission(false); // Restart condition (Keep connection alive)

  // 4. Request 1 Byte from Device
  Wire.requestFrom(MPU_ADDR, 1);

  if (Wire.available()) {
    byte id = Wire.read();
    Serial.print("Sensor ID: 0x");
    Serial.println(id, HEX); // Should be 0x68
  }
}`

    const timerCode = `// 🕒 Hardware Timer Interrupt (ESP32)
// Why? Ensures sensor is read EXACTLY every 10ms.

hw_timer_t * timer = NULL;
volatile bool dataReady = false;

// Interrupt Service Routine (Keep it SHORT!)
void IRAM_ATTR onTimer() {
  dataReady = true; // Just set a flag
}

void setup() {
  Serial.begin(115200);

  // Set timer frequency to 1Mhz
  timer = timerBegin(0, 80, true); 

  // Attach onTimer function to our timer
  timerAttachInterrupt(timer, &onTimer, true);

  // Trigger every 10,000 ticks (10ms)
  timerAlarmWrite(timer, 10000, true); 

  // Enable the alarm
  timerAlarmEnable(timer);
}

void loop() {
  if (dataReady) {
    dataReady = false; // Reset flag
    readSensor(); // Read I2C sensor safely here
  }
}`

    const bufferingCode = `// 🔄 Ring Buffer Implementation
// Essential for storing streaming data (Audio/Vibration)

template <typename T, int Size>
class RingBuffer {
private:
    T buffer[Size];
    int head = 0;
    int count = 0; // Items currently in buffer

public:
    void push(T value) {
        buffer[head] = value;
        head = (head + 1) % Size; // Wrap around
        if (count < Size) count++;
    }

    T get(int index) {
        // Compute "Virtual" index
        // index 0 = Oldest, index Size-1 = Newest
        int actualIndex = (head - count + index + Size) % Size;
        return buffer[actualIndex];
    }
    
    bool isFull() { return count == Size; }
};

RingBuffer<float, 50> sensorHistory;`

    const filterCode = `// 🧹 Simple Moving Average Filter
// Removes high-frequency noise

float buffer[5] = {0}; // Small window
int bufferIndex = 0;

float smooth(float rawVal) {
    // Overwrite oldest value
    buffer[bufferIndex] = rawVal;
    bufferIndex = (bufferIndex + 1) % 5;

    // Calculate Average
    float sum = 0;
    for (int i=0; i<5; i++) sum += buffer[i];
    
    return sum / 5.0; // Smoothed Value
}

// Result:
// Raw:   10, 12, 100 (Noise), 11, 10
// Out:   10, 11, 29 (Dampened), 26, 20
`

    const projectCode = `/*
 * Week 1 Project: The Smart Data Logger
 * Captures "Gestures" using RingBuffer and Thresholding
 */
#include <Wire.h>

// Settings
#define MPU_ADDR 0x68
#define THRESHOLD 15.0 // Shake Threshold (m/s^2)
const int BUFFER_SIZE = 100; // 2 seconds @ 50Hz

// Ring Buffer (Mock implementation for simplicity)
struct Vector3 { float x, y, z; };
Vector3 history[BUFFER_SIZE];
int head = 0;

void setup() {
  Serial.begin(115200);
  Wire.begin();
  
  // MPU Init (Wake up)
  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x6B); // Power Management
  Wire.write(0);
  Wire.endTransmission();
}

void loop() {
  // 1. Read Raw Accelerometer
  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x3B); // Starting register for Accel Data
  Wire.endTransmission(false);
  Wire.requestFrom(MPU_ADDR, 6, true);

  int16_t ax = (Wire.read() << 8 | Wire.read());
  int16_t ay = (Wire.read() << 8 | Wire.read());
  int16_t az = (Wire.read() << 8 | Wire.read());

  // 2. Convert to G-Force (approx)
  float x = ax / 16384.0 * 9.8;
  float y = ay / 16384.0 * 9.8;
  float z = az / 16384.0 * 9.8;

  // 3. Store in Buffer
  history[head] = {x, y, z};
  head = (head + 1) % BUFFER_SIZE;

  // 4. Detect Shake (Magnitude > Threshold)
  float magnitude = sqrt(x*x + y*y + z*z);
  
  if (magnitude > THRESHOLD) {
    Serial.println("--- GESTURE DETECTED (DUMPING DATA) ---");
    Serial.println("timestamp,x,y,z");
    
    // Dump entire buffer for analysis
    for (int i=0; i<BUFFER_SIZE; i++) {
       int idx = (head + i) % BUFFER_SIZE; // Start from oldest
       Serial.printf("%d,%.2f,%.2f,%.2f\\n", i*20, history[idx].x, history[idx].y, history[idx].z);
    }
    Serial.println("---------------------------------------");
    delay(2000); // Debounce
  }
  
  delay(20); // ~50Hz Loop
}`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge phase-3">Phase 3 • Week 1</div>
                <h1>Sensors & Signal Processing</h1>
                <p className="week-subtitle">
                    The "Ears" of AI. Extracting clean, meaningful data from the noisy physical world.
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">🔌 I2C / SPI</span>
                    <span className="meta-item">📡 The Sensor Pipeline</span>
                </div>
                <Link to="/phase3" className="back-link">← Back to Overview</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>👂 Why this matters?</h3>
                <p>
                    In Python, you just load a clean CSV file. <br />
                    In Embedded AI, <strong>YOU</strong> are responsible for creating that CSV file.
                    If your I2C driver is slow, your AI lags. If your data is noisy, your AI hallucinates.
                    <br />
                    <strong>Garbage In, Garbage Out.</strong>
                </p>
            </section>

            {/* Day 1 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1</div>
                    <div className="day-title">
                        <h3>I2C & SPI Deep Dive</h3>
                        <p>Monday — Talking to Chips</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Understanding the Wire</h4>
                    <p>
                        Don't just copy-paste libraries. Understand the protocol.
                        <strong>I2C</strong> is a 2-wire bus (SDA, SCL). Requires addresses.
                        <strong>SPI</strong> is a 4-wire bus (MISO, MOSI, SCK, CS). Fastest option.
                    </p>
                </div>

                <CodeBlock code={i2cCode} language="cpp" title="Raw_I2C_Read.cpp" />

                <div className="content-block">
                    <h4>📚 Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard type="video" title="I2C and SPI Explained" author="DroneBot Workshop"
                            description="Visualizing the bits on an oscilloscope."
                            url="https://www.youtube.com/watch?v=IyGnarGNZCE" />
                    </div>
                </div>
            </section>

            {/* Day 2 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">2</div>
                    <div className="day-title">
                        <h3>Sampling Freq & Interrupts</h3>
                        <p>Tuesday — Consistency is Key</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>The Nyquist Theorem</h4>
                    <p>
                        If you read sensors inside `loop()` with `delay(10)`, your timing will jitter (10ms, 12ms, 9ms).
                        FFT and Frequency features <strong>REQUIRE</strong> perfect timing.
                        Use Hardware Timer Interrupts.
                    </p>
                </div>

                <CodeBlock code={timerCode} language="cpp" title="Timer_Interrupt.cpp" />
            </section>

            {/* Day 3 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3</div>
                    <div className="day-title">
                        <h3>Circular Buffers</h3>
                        <p>Wednesday — Efficient History</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>The "Window"</h4>
                    <p>
                        To detect a "Wait Word" or "Gesture", you need to see the history (e.g., last 1 second).
                        Moving data in arrays (`arr[i] = arr[i+1]`) is slow (O(N)).
                        Ring Buffers are O(1).
                    </p>
                </div>

                <CodeBlock code={bufferingCode} language="cpp" title="RingBuffer.hpp" />
            </section>

            {/* Day 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">4</div>
                    <div className="day-title">
                        <h3>Digital Signal Processing</h3>
                        <p>Thursday — Cleaning the Data</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Filtering & Normalization</h4>
                    <p>
                        Sensors are noisy. A Simple Moving Average (SMA) filter can clean up the signal before your AI sees it.
                    </p>
                </div>

                <CodeBlock code={filterCode} language="cpp" title="Filter.cpp" />
            </section>

            {/* Day 5 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">5</div>
                    <div className="day-title">
                        <h3>Intro to FFT</h3>
                        <p>Friday — Time vs Frequency</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Seeing Hidden Patterns</h4>
                    <p>
                        Vibration motors and voices look messy in Time Domain.
                        In Frequency Domain (FFT), they are clean peaks.
                        We will use `arduinoFFT` library (available in PlatformIO) to extract these features.
                    </p>
                </div>
            </section>


            {/* Day 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">6</div>
                    <div className="day-title">
                        <h3>Weekly Project: Smart Data Logger</h3>
                        <p>Saturday — Capturing Datasets</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🧠 The Goal</h4>
                    <p>
                        Build a device that sits quietly, checks sensor data 50 times a second,
                        and <strong>automatically saves</strong> a 2-second "clip" when it detects something interesting (like a shake).
                        This is how you build a training dataset!
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Specs</h5>
                            <ul>
                                <li>Sampling Rate: 50Hz (20ms interval)</li>
                                <li>Buffer: 100 samples (2 seconds)</li>
                                <li>Trigger: Acceleration &gt; 15 m/s²</li>
                                <li>Output: CSV over Serial</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={projectCode} language="cpp" title="DataLogger.cpp" />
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
                    <h4>Next Week: Data Collection</h4>
                    <p>
                        Now that we can capture data, next week we will write a Python script
                        to automatically read your Serial port and save thousands of CSV files
                        to train a real Neural Network.
                    </p>
                </div>
            </section>

            {/* Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Week 1 Summary</h3>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">I2C</span><span>Mastered</span></div>
                    <div className="summary-item"><span className="summary-number">DSP</span><span>Basics</span></div>
                    <div className="summary-item"><span className="summary-number">Data</span><span>Ready</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase3" className="btn btn-secondary">← Overview</Link>
                    <button className="btn btn-secondary" disabled style={{ opacity: 0.5 }}>Week 2 (Locked) →</button>
                </div>
            </section>
        </main>
    )
}

export default P3Week1
