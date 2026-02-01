import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const Week1 = () => {
    // Code Examples
    const sizeofCode = `#include <stdio.h>
#include <stdint.h>  // For fixed-width integers

int main() {
    // Standard C types - SIZE VARIES BY PLATFORM!
    printf("=== Standard C Types (Platform Dependent) ===\\n");
    printf("sizeof(char)   = %zu bytes\\n", sizeof(char));
    printf("sizeof(short)  = %zu bytes\\n", sizeof(short));
    printf("sizeof(int)    = %zu bytes\\n", sizeof(int));
    printf("sizeof(long)   = %zu bytes\\n", sizeof(long));
    
    printf("\\n=== Fixed-Width Types (ALWAYS Same Size) ===\\n");
    printf("sizeof(int8_t)   = %zu byte  (Range: -128 to 127)\\n", sizeof(int8_t));
    printf("sizeof(uint8_t)  = %zu byte  (Range: 0 to 255)\\n", sizeof(uint8_t));
    printf("sizeof(int16_t)  = %zu bytes (Range: -32768 to 32767)\\n", sizeof(int16_t));
    printf("sizeof(uint16_t) = %zu bytes (Range: 0 to 65535)\\n", sizeof(uint16_t));
    printf("sizeof(int32_t)  = %zu bytes\\n", sizeof(int32_t));
    printf("sizeof(uint32_t) = %zu bytes\\n", sizeof(uint32_t));
    
    // Why this matters for Edge AI:
    // Quantized models use int8_t instead of float32 (4 bytes)
    // That's 4x memory savings!
    printf("\\n=== Memory Comparison ===\\n");
    printf("float:   %zu bytes\\n", sizeof(float));
    printf("int8_t:  %zu byte\\n", sizeof(int8_t));
    printf("Memory saved: %.0f%% per value!\\n", 
           (1.0 - (float)sizeof(int8_t)/sizeof(float)) * 100);
    
    return 0;
}`

    const hexBinaryCode = `#include <stdio.h>
#include <stdint.h>

int main() {
    // Understanding number representations
    uint8_t decimal_val = 255;      // Decimal notation
    uint8_t hex_val = 0xFF;          // Hexadecimal (base 16)
    uint8_t binary_val = 0b11111111; // Binary (C99 extension)
    
    // All three are the SAME number!
    printf("Decimal: %d, Hex: 0x%X, Binary: 11111111\\n", 
           decimal_val, hex_val);
    
    // Common hex values you'll see everywhere:
    printf("\\n=== Common Hex Values ===\\n");
    printf("0x00 = %3d (all bits OFF)\\n", 0x00);
    printf("0x01 = %3d (bit 0 ON)\\n", 0x01);
    printf("0x0F = %3d (lower 4 bits ON)\\n", 0x0F);
    printf("0xF0 = %3d (upper 4 bits ON)\\n", 0xF0);
    printf("0xFF = %3d (all 8 bits ON)\\n", 0xFF);
    
    // Print any number as hex
    int my_number = 2559;
    printf("\\nNumber %d in hex: 0x%X\\n", my_number, my_number);
    
    // Your birthdate example: Jan 31 = 31
    int birthdate = 31;
    printf("Birthdate %d in hex: 0x%X\\n", birthdate, birthdate);
    // 31 = 16 + 15 = 0x1F
    
    return 0;
}`

    const bitwiseAndOrCode = `#include <stdio.h>
#include <stdint.h>

// Helper function to print binary representation
void printBinary(uint8_t num) {
    for (int i = 7; i >= 0; i--) {
        printf("%d", (num >> i) & 1);
        if (i == 4) printf(" "); // Space for readability
    }
}

int main() {
    uint8_t a = 0b11001010;  // 202 in decimal
    uint8_t b = 0b10101100;  // 172 in decimal
    
    printf("=== Bitwise AND (&) - Both bits must be 1 ===\\n");
    printf("a     = "); printBinary(a); printf(" (0x%02X)\\n", a);
    printf("b     = "); printBinary(b); printf(" (0x%02X)\\n", b);
    printf("a & b = "); printBinary(a & b); printf(" (0x%02X)\\n\\n", a & b);
    
    printf("=== Bitwise OR (|) - Either bit can be 1 ===\\n");
    printf("a     = "); printBinary(a); printf(" (0x%02X)\\n", a);
    printf("b     = "); printBinary(b); printf(" (0x%02X)\\n", b);
    printf("a | b = "); printBinary(a | b); printf(" (0x%02X)\\n\\n", a | b);
    
    // PRACTICAL: Extracting data with AND (masking)
    uint8_t sensor_data = 0b10110101;  // Imagine this comes from hardware
    uint8_t lower_mask  = 0x0F;         // 0000 1111 - extract lower 4 bits
    uint8_t upper_mask  = 0xF0;         // 1111 0000 - extract upper 4 bits
    
    printf("=== Practical: Data Extraction ===\\n");
    printf("Sensor Data:  "); printBinary(sensor_data); printf("\\n");
    printf("Lower 4 bits: "); printBinary(sensor_data & lower_mask); 
    printf(" (value: %d)\\n", sensor_data & lower_mask);
    printf("Upper 4 bits: "); printBinary((sensor_data & upper_mask) >> 4); 
    printf(" (value: %d)\\n", (sensor_data & upper_mask) >> 4);
    
    return 0;
}`

    const shiftingCode = `#include <stdio.h>
#include <stdint.h>

// THE most important macro in embedded C!
#define BIT(x) (1 << (x))

void printBinary(uint8_t num) {
    for (int i = 7; i >= 0; i--) {
        printf("%d", (num >> i) & 1);
        if (i == 4) printf(" ");
    }
}

int main() {
    printf("=== Left Shift (<<) - Multiply by powers of 2 ===\\n");
    printf("1 << 0 = "); printBinary(1 << 0); printf(" = %3d (Bit 0)\\n", 1 << 0);
    printf("1 << 1 = "); printBinary(1 << 1); printf(" = %3d (Bit 1)\\n", 1 << 1);
    printf("1 << 2 = "); printBinary(1 << 2); printf(" = %3d (Bit 2)\\n", 1 << 2);
    printf("1 << 3 = "); printBinary(1 << 3); printf(" = %3d (Bit 3)\\n", 1 << 3);
    printf("1 << 7 = "); printBinary(1 << 7); printf(" = %3d (Bit 7)\\n", 1 << 7);
    
    printf("\\n=== Using BIT(x) Macro ===\\n");
    printf("BIT(0) = %d\\n", BIT(0));
    printf("BIT(3) = %d\\n", BIT(3));
    printf("BIT(5) = %d\\n", BIT(5));  // This is your task answer: 32
    printf("BIT(7) = %d\\n", BIT(7));
    
    printf("\\n=== Right Shift (>>) - Divide by powers of 2 ===\\n");
    uint8_t value = 240;  // 1111 0000
    printf("Original: "); printBinary(value); printf(" = %d\\n", value);
    printf(">> 1:     "); printBinary(value >> 1); printf(" = %d\\n", value >> 1);
    printf(">> 4:     "); printBinary(value >> 4); printf(" = %d\\n", value >> 4);
    
    printf("\\n=== Combining Multiple Bits ===\\n");
    uint8_t combined = BIT(0) | BIT(2) | BIT(4);  // Bits 0, 2, 4
    printf("BIT(0) | BIT(2) | BIT(4) = "); 
    printBinary(combined); 
    printf(" = %d\\n", combined);
    
    return 0;
}`

    const setClearToggleCode = `#include <stdio.h>
#include <stdint.h>

#define BIT(x) (1 << (x))

void printBinary(uint8_t num) {
    for (int i = 7; i >= 0; i--) {
        printf("%d", (num >> i) & 1);
        if (i == 4) printf(" ");
    }
}

int main() {
    uint8_t reg = 0x00;  // Start with all bits OFF (00000000)
    
    printf("=== BIT MANIPULATION FORMULAS ===\\n\\n");
    
    // 1. SET a bit (turn ON)
    // Formula: reg |= (1 << n)  or  reg |= BIT(n)
    printf("SET bit 3:\\n");
    printf("Before: "); printBinary(reg); printf("\\n");
    reg |= BIT(3);  // Set bit 3
    printf("After:  "); printBinary(reg); printf("\\n\\n");
    
    // Set more bits
    reg |= BIT(0);  // Set bit 0
    reg |= BIT(7);  // Set bit 7
    printf("After setting bits 0, 3, 7: "); printBinary(reg); printf("\\n\\n");
    
    // 2. CLEAR a bit (turn OFF)
    // Formula: reg &= ~(1 << n)  or  reg &= ~BIT(n)
    printf("CLEAR bit 3:\\n");
    printf("Before: "); printBinary(reg); printf("\\n");
    reg &= ~BIT(3);  // Clear bit 3
    printf("After:  "); printBinary(reg); printf("\\n\\n");
    
    // 3. TOGGLE a bit (flip: ON->OFF or OFF->ON)
    // Formula: reg ^= (1 << n)  or  reg ^= BIT(n)
    printf("TOGGLE bit 0 (currently ON, will turn OFF):\\n");
    printf("Before: "); printBinary(reg); printf("\\n");
    reg ^= BIT(0);
    printf("After:  "); printBinary(reg); printf("\\n\\n");
    
    printf("TOGGLE bit 0 again (currently OFF, will turn ON):\\n");
    printf("Before: "); printBinary(reg); printf("\\n");
    reg ^= BIT(0);
    printf("After:  "); printBinary(reg); printf("\\n\\n");
    
    // 4. CHECK if a bit is set
    // Formula: (reg & BIT(n)) != 0  or  (reg >> n) & 1
    printf("CHECK bits:\\n");
    printf("Bit 0 is %s\\n", (reg & BIT(0)) ? "ON" : "OFF");
    printf("Bit 3 is %s\\n", (reg & BIT(3)) ? "ON" : "OFF");
    printf("Bit 7 is %s\\n", (reg & BIT(7)) ? "ON" : "OFF");
    
    return 0;
}`

    const projectCode = `/*
 * Week 1 Project: Virtual Home Automation System
 * ================================================
 * Manage 8 appliances using ONLY 1 byte (8 bits)!
 * 
 * This demonstrates why bit manipulation is crucial in embedded systems:
 * - Memory efficiency: 8 states in just 1 byte
 * - Speed: Bit operations are the fastest CPU operations
 * - Hardware register control: This is EXACTLY how you control GPIO pins
 * 
 * Appliance Mapping:
 * ------------------
 * Bit 0: Kitchen Light
 * Bit 1: Living Room Fan
 * Bit 2: Air Conditioner (AC)
 * Bit 3: Bedroom Light
 * Bit 4: TV
 * Bit 5: Water Heater
 * Bit 6: Security Alarm
 * Bit 7: Garage Door
 */

#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>

// Our "hardware register" - simulates a real GPIO register
uint8_t appliances = 0x00;

// Appliance definitions using an enum makes code readable
typedef enum {
    KITCHEN_LIGHT  = 0,
    LIVING_FAN     = 1,
    AC             = 2,
    BEDROOM_LIGHT  = 3,
    TV             = 4,
    WATER_HEATER   = 5,
    SECURITY_ALARM = 6,
    GARAGE_DOOR    = 7
} Appliance;

// Names for printing
const char* applianceNames[] = {
    "Kitchen Light",
    "Living Room Fan",
    "Air Conditioner",
    "Bedroom Light",
    "TV",
    "Water Heater",
    "Security Alarm",
    "Garage Door"
};

// ============================================
// CORE FUNCTIONS - The heart of bit manipulation
// ============================================

/**
 * Turn ON an appliance
 * Uses OR operation to SET a specific bit
 * Formula: register |= (1 << bit_position)
 */
void turnOn(Appliance id) {
    appliances |= (1 << id);
    printf("[ON]  %s activated\\n", applianceNames[id]);
}

/**
 * Turn OFF an appliance  
 * Uses AND with NOT to CLEAR a specific bit
 * Formula: register &= ~(1 << bit_position)
 */
void turnOff(Appliance id) {
    appliances &= ~(1 << id);
    printf("[OFF] %s deactivated\\n", applianceNames[id]);
}

/**
 * Toggle an appliance (flip its state)
 * Uses XOR to TOGGLE a specific bit
 * Formula: register ^= (1 << bit_position)
 */
void toggle(Appliance id) {
    appliances ^= (1 << id);
    printf("[TOG] %s toggled to %s\\n", 
           applianceNames[id],
           isOn(id) ? "ON" : "OFF");
}

/**
 * Check if an appliance is ON
 * Uses AND to check if a specific bit is set
 * Returns true if bit is 1, false if 0
 */
bool isOn(Appliance id) {
    return (appliances & (1 << id)) != 0;
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Display binary representation of the register
 * Shows the "raw" hardware state
 */
void printBinary(void) {
    printf("Register: ");
    for (int i = 7; i >= 0; i--) {
        printf("%d", (appliances >> i) & 1);
        if (i == 4) printf(" ");
    }
    printf(" (0x%02X)\\n", appliances);
}

/**
 * Display status of all appliances
 * Human-readable state display
 */
void showStatus(void) {
    printf("\\n╔══════════════════════════════════════╗\\n");
    printf("║       HOME AUTOMATION STATUS           ║\\n");
    printf("╠══════════════════════════════════════╣\\n");
    
    for (int i = 0; i < 8; i++) {
        printf("║ Bit %d: %-18s [%s]    ║\\n", 
               i, 
               applianceNames[i],
               isOn(i) ? "●" : "○");
    }
    
    printf("╠══════════════════════════════════════╣\\n");
    printf("║ Memory used: 1 byte | Value: 0x%02X    ║\\n", appliances);
    printf("╚══════════════════════════════════════╝\\n");
    printBinary();
}

/**
 * BONUS: Control multiple appliances at once
 * This is powerful - you can set patterns directly!
 */
void setScene(const char* name, uint8_t pattern) {
    printf("\\n=== Scene: %s ===\\n", name);
    appliances = pattern;
    showStatus();
}

// ============================================
// MAIN PROGRAM
// ============================================

int main() {
    printf("╔══════════════════════════════════════════════╗\\n");
    printf("║     WEEK 1 PROJECT: VIRTUAL HOME AUTOMATION  ║\\n");
    printf("║     Managing 8 devices with just 1 BYTE!     ║\\n");
    printf("╚══════════════════════════════════════════════╝\\n\\n");
    
    // Initial state - everything OFF
    printf("Initial state: All appliances OFF\\n");
    showStatus();
    
    // Morning routine
    printf("\\n--- MORNING ROUTINE ---\\n");
    turnOn(KITCHEN_LIGHT);
    turnOn(WATER_HEATER);
    showStatus();
    
    // Afternoon - getting hot
    printf("\\n--- AFTERNOON ---\\n");
    turnOff(WATER_HEATER);
    turnOn(AC);
    turnOn(LIVING_FAN);
    showStatus();
    
    // Evening entertainment
    printf("\\n--- EVENING ---\\n");
    turnOn(TV);
    turnOn(BEDROOM_LIGHT);
    toggle(KITCHEN_LIGHT);  // Turn off kitchen
    showStatus();
    
    // Night mode - using scene (direct pattern)
    setScene("NIGHT MODE", 0b01001000);  // Only security + bedroom
    
    // Leaving home - all off except security
    setScene("AWAY MODE", 0b01000000);  // Only security alarm
    
    // Show final memory usage
    printf("\\n=== MEMORY EFFICIENCY ===\\n");
    printf("States managed: 8\\n");
    printf("Memory used:    1 byte\\n");
    printf("Without bit ops: 8 bytes (one bool per device)\\n");
    printf("Memory saved:   87.5%%!\\n");
    
    return 0;
}`

    return (
        <main className="main-content week-page">
            {/* Week Header */}
            <header className="week-header animate-fade-in">
                <div className="week-badge">Phase 1 • Week 1</div>
                <h1>The "Bit" Level</h1>
                <p className="week-subtitle">
                    Data Types & Bitwise Operations — The Foundation of Edge AI Memory Efficiency
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">🎯 6 Lessons</span>
                    <span className="meta-item">🚀 1 Project</span>
                </div>
            </header>

            {/* Why This Matters */}
            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🧠 Why This Matters for Edge AI</h3>
                <p>
                    In Edge AI, you often work with <strong>Quantized models</strong> that use <code>int8</code>
                    instead of <code>float32</code>. Understanding how to pack data into tiny spaces is crucial.
                    A single byte can represent 8 different states — that's how microcontrollers control hardware
                    and how quantized neural networks achieve 4x memory savings!
                </p>
                <div className="highlight-box">
                    <span className="highlight-icon">💡</span>
                    <span>
                        Memory is precious on microcontrollers. An ESP32 has only <strong>520KB of RAM</strong> —
                        your laptop has 16GB+. Every byte counts!
                    </span>
                </div>
            </section>

            {/* Day 1: Monday */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1</div>
                    <div className="day-title">
                        <h3>The Truth About Types</h3>
                        <p>Monday — Stop Using <code>int</code>!</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Why Standard Types Are Dangerous</h4>
                    <p>
                        When you write <code>int x = 5;</code> in C, the actual size of <code>x</code> depends on your
                        computer! On a 32-bit microcontroller, <code>int</code> might be 2 bytes. On your laptop,
                        it's 4 bytes. This inconsistency causes bugs when code written on a PC runs on an embedded device.
                    </p>

                    <div className="callout callout-warning">
                        <div className="callout-title">⚠️ The Problem</div>
                        <p>
                            The C standard only guarantees <strong>minimum</strong> sizes: <code>int</code> is at least
                            16 bits, <code>long</code> is at least 32 bits. But "at least" isn't good enough when you're
                            mapping data to hardware registers that expect exact sizes!
                        </p>
                    </div>

                    <h4>The Solution: Fixed-Width Integers</h4>
                    <p>
                        The <code>&lt;stdint.h&gt;</code> header provides types with <strong>guaranteed sizes</strong>:
                    </p>
                    <ul>
                        <li><code>int8_t</code> / <code>uint8_t</code> — Exactly 8 bits (1 byte)</li>
                        <li><code>int16_t</code> / <code>uint16_t</code> — Exactly 16 bits (2 bytes)</li>
                        <li><code>int32_t</code> / <code>uint32_t</code> — Exactly 32 bits (4 bytes)</li>
                        <li><code>int64_t</code> / <code>uint64_t</code> — Exactly 64 bits (8 bytes)</li>
                    </ul>
                    <p>
                        The <code>u</code> prefix means "unsigned" (only positive numbers, but double the range).
                        For example, <code>int8_t</code> ranges from -128 to 127, while <code>uint8_t</code> ranges
                        from 0 to 255.
                    </p>
                </div>

                <CodeBlock code={sizeofCode} language="c" title="day1_sizeof.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard
                            type="article"
                            title="Fixed-Width Integer Types"
                            author="Barr Group"
                            description="The definitive guide to using stdint.h types in embedded C. Essential reading!"
                            url="https://barrgroup.com/embedded-systems/how-to/c-fixed-width-integers-c99"
                        />
                        <ResourceCard
                            type="video"
                            title="Stop Using int in Embedded C!"
                            author="Low Level Learning"
                            description="Visual explanation of why int is dangerous and how fixed-width types save your code."
                            url="https://www.youtube.com/watch?v=ITqmMw6Oh9M"
                        />
                    </div>
                </div>

                <div className="task-box">
                    <h4>✅ Today's Task</h4>
                    <p>
                        Write a C program that prints the size of standard types vs fixed-width types.
                        See the difference between <code>sizeof(int)</code> and <code>sizeof(int32_t)</code>.
                        Run it on your computer, then try <a href="https://wokwi.com" target="_blank" rel="noopener noreferrer">Wokwi.com</a>
                        (ESP32 simulator) to see how sizes might differ!
                    </p>
                </div>
            </section>

            {/* Day 2: Tuesday */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">2</div>
                    <div className="day-title">
                        <h3>Binary & Hexadecimal</h3>
                        <p>Tuesday — The Languages Computers Actually Speak</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Why You Need to Think in Binary</h4>
                    <p>
                        Computers don't understand decimal. They work in <strong>binary</strong> (base 2: 0s and 1s).
                        Each digit is called a <strong>bit</strong>. Eight bits make a <strong>byte</strong>.
                        When you write <code>255</code>, the computer sees <code>11111111</code>.
                    </p>

                    <h4>Hexadecimal: Binary Made Readable</h4>
                    <p>
                        Writing <code>11111111</code> is tedious. Hexadecimal (base 16) groups 4 bits into one
                        character: <code>0-9</code> and <code>A-F</code>. So <code>11111111</code> becomes
                        <code>FF</code> (written as <code>0xFF</code> in C).
                    </p>

                    <div className="table-wrapper">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Decimal</th>
                                    <th>Binary</th>
                                    <th>Hex</th>
                                    <th>Meaning</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr><td>0</td><td>0000 0000</td><td>0x00</td><td>All bits OFF</td></tr>
                                <tr><td>1</td><td>0000 0001</td><td>0x01</td><td>Bit 0 ON</td></tr>
                                <tr><td>15</td><td>0000 1111</td><td>0x0F</td><td>Lower nibble ON</td></tr>
                                <tr><td>16</td><td>0001 0000</td><td>0x10</td><td>Bit 4 ON</td></tr>
                                <tr><td>240</td><td>1111 0000</td><td>0xF0</td><td>Upper nibble ON</td></tr>
                                <tr><td>255</td><td>1111 1111</td><td>0xFF</td><td>All bits ON</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="callout callout-info">
                        <div className="callout-title">💡 Quick Tip</div>
                        <p>
                            A <strong>nibble</strong> is 4 bits (half a byte). Each hex digit represents one nibble.
                            So <code>0xA5</code> = <code>1010 0101</code> in binary.
                        </p>
                    </div>
                </div>

                <CodeBlock code={hexBinaryCode} language="c" title="day2_hex_binary.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard
                            type="video"
                            title="Representing Numbers in Binary"
                            author="Ben Eater"
                            description="The legendary hardware educator explains binary from first principles with visual demonstrations."
                            url="https://www.youtube.com/watch?v=1GSjbWt0c9M"
                        />
                        <ResourceCard
                            type="interactive"
                            title="Binary to Decimal Converter"
                            author="RapidTables"
                            description="Practice converting between number systems interactively."
                            url="https://www.rapidtables.com/convert/number/binary-to-decimal.html"
                        />
                    </div>
                </div>

                <div className="task-box">
                    <h4>✅ Today's Tasks</h4>
                    <ol>
                        <li>Convert your birthdate (the day number) into hex and binary <strong>on paper first</strong></li>
                        <li>Write a C program to print any decimal number in hex format using <code>%x</code></li>
                        <li>Memorize these: <code>0x0F = 15</code>, <code>0xF0 = 240</code>, <code>0xFF = 255</code></li>
                    </ol>
                </div>
            </section>

            {/* Day 3: Wednesday */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3</div>
                    <div className="day-title">
                        <h3>Bitwise Logic (AND / OR / XOR)</h3>
                        <p>Wednesday — The Foundation of All Bit Manipulation</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Understanding Bitwise Operators</h4>
                    <p>
                        Unlike regular operators that work on whole numbers, <strong>bitwise operators</strong> work
                        on individual bits. Each bit in the first number is compared with the corresponding bit in
                        the second number.
                    </p>

                    <div className="operator-grid">
                        <div className="operator-card">
                            <code>&amp;</code>
                            <span className="op-name">AND</span>
                            <p>Result is 1 only if <strong>both</strong> bits are 1</p>
                            <span className="op-use">Use: Extract/mask bits</span>
                        </div>
                        <div className="operator-card">
                            <code>|</code>
                            <span className="op-name">OR</span>
                            <p>Result is 1 if <strong>either</strong> bit is 1</p>
                            <span className="op-use">Use: Set/combine bits</span>
                        </div>
                        <div className="operator-card">
                            <code>^</code>
                            <span className="op-name">XOR</span>
                            <p>Result is 1 if bits are <strong>different</strong></p>
                            <span className="op-use">Use: Toggle bits</span>
                        </div>
                        <div className="operator-card">
                            <code>~</code>
                            <span className="op-name">NOT</span>
                            <p>Flips all bits (0→1, 1→0)</p>
                            <span className="op-use">Use: Create inverse masks</span>
                        </div>
                    </div>

                    <h4>Masking: The Key Concept</h4>
                    <p>
                        A <strong>mask</strong> is a pattern of bits used to extract or modify specific parts
                        of a value. By ANDing with a mask, you can isolate bits. By ORing with a mask, you can
                        set bits.
                    </p>
                </div>

                <CodeBlock code={bitwiseAndOrCode} language="c" title="day3_bitwise_and_or.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard
                            type="article"
                            title="Bitwise Operators in C"
                            author="GeeksforGeeks"
                            description="Comprehensive guide with visual truth tables and examples for all bitwise operators."
                            url="https://www.geeksforgeeks.org/bitwise-operators-in-c-cpp/"
                        />
                        <ResourceCard
                            type="video"
                            title="Bitwise AND, OR, XOR Explained"
                            author="Core Dumped"
                            description="Deep dive into practical uses of bitwise operations in real programs."
                            url="https://www.youtube.com/watch?v=jlQmeyce65Q"
                        />
                    </div>
                </div>

                <div className="task-box">
                    <h4>✅ Today's Tasks</h4>
                    <ol>
                        <li>Given <code>data = 0b11010110</code>, use AND to extract only the lower 4 bits</li>
                        <li>Use OR to combine <code>0x0F</code> and <code>0xF0</code> — what do you get?</li>
                        <li>Write a program that uses XOR to swap two variables without a temp variable</li>
                    </ol>
                </div>
            </section>

            {/* Day 4: Thursday */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">4</div>
                    <div className="day-title">
                        <h3>Shifting & Bit Masks</h3>
                        <p>Thursday — The Power of <code>1 &lt;&lt; n</code></p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Shift Operators</h4>
                    <p>
                        Shift operators move all bits left or right by a specified number of positions. This is
                        incredibly powerful because shifting left is the same as multiplying by powers of 2, and
                        shifting right is the same as dividing.
                    </p>

                    <ul>
                        <li><code>&lt;&lt;</code> <strong>Left Shift</strong>: Each shift left multiplies by 2</li>
                        <li><code>&gt;&gt;</code> <strong>Right Shift</strong>: Each shift right divides by 2</li>
                    </ul>

                    <h4>The Magic Formula: <code>1 &lt;&lt; n</code></h4>
                    <p>
                        This creates a number with ONLY bit <code>n</code> set to 1. This is so common in embedded
                        programming that you'll see it everywhere:
                    </p>
                    <ul>
                        <li><code>1 &lt;&lt; 0</code> = <code>0b00000001</code> = 1</li>
                        <li><code>1 &lt;&lt; 3</code> = <code>0b00001000</code> = 8</li>
                        <li><code>1 &lt;&lt; 7</code> = <code>0b10000000</code> = 128</li>
                    </ul>

                    <div className="callout callout-success">
                        <div className="callout-title">🔥 Pro Pattern</div>
                        <p>
                            Define a macro: <code>#define BIT(x) (1 &lt;&lt; (x))</code><br />
                            Now <code>BIT(3)</code> gives you a mask for bit 3. This is standard practice in all
                            embedded codebases.
                        </p>
                    </div>
                </div>

                <CodeBlock code={shiftingCode} language="c" title="day4_shifting.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard
                            type="video"
                            title="Bit Shifting in C"
                            author="Jacob Sorber"
                            description="Excellent tutorial on shift operators with practical embedded examples."
                            url="https://www.youtube.com/watch?v=BGeVjwM7PaI"
                        />
                        <ResourceCard
                            type="article"
                            title="Left Shift and Right Shift Operators"
                            author="Programiz"
                            description="Clear explanation with visualizations of how bits move during shifts."
                            url="https://www.programiz.com/c-programming/bitwise-operators#left-shift"
                        />
                    </div>
                </div>

                <div className="task-box">
                    <h4>✅ Today's Task</h4>
                    <p>
                        Write a macro <code>#define BIT(x) (1 &lt;&lt; x)</code>. Use it to print the integer
                        value of just the 5th bit set to 1. Answer: <code>BIT(5) = 32</code>
                    </p>
                </div>
            </section>

            {/* Day 5: Friday */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">5</div>
                    <div className="day-title">
                        <h3>Setting, Clearing, and Toggling Bits</h3>
                        <p>Friday — The Three Operations You'll Use Forever</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>The Three Essential Formulas</h4>
                    <p>
                        These three patterns are the core of all embedded programming. Memorize them — you'll use
                        them every single day when working with hardware registers.
                    </p>

                    <div className="formula-grid">
                        <div className="formula-card set">
                            <h5>SET a bit (Turn ON)</h5>
                            <code>reg |= (1 &lt;&lt; n)</code>
                            <p>OR with a mask sets the bit</p>
                        </div>
                        <div className="formula-card clear">
                            <h5>CLEAR a bit (Turn OFF)</h5>
                            <code>reg &amp;= ~(1 &lt;&lt; n)</code>
                            <p>AND with inverted mask clears the bit</p>
                        </div>
                        <div className="formula-card toggle">
                            <h5>TOGGLE a bit (Flip)</h5>
                            <code>reg ^= (1 &lt;&lt; n)</code>
                            <p>XOR flips the bit state</p>
                        </div>
                    </div>

                    <h4>Checking if a Bit is Set</h4>
                    <p>
                        To read a bit's state: <code>(reg &amp; (1 &lt;&lt; n)) != 0</code><br />
                        This returns true if bit <code>n</code> is 1, false otherwise.
                    </p>
                </div>

                <CodeBlock code={setClearToggleCode} language="c" title="day5_set_clear_toggle.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard
                            type="article"
                            title="Bit Manipulation in Embedded C"
                            author="Embedded Artistry"
                            description="Industry-standard patterns for bit manipulation with practical hardware examples."
                            url="https://embeddedartistry.com/fieldmanual/bit-manipulation/"
                        />
                        <ResourceCard
                            type="video"
                            title="Working with Hardware Registers"
                            author="Fastbit Embedded Brain Academy"
                            description="How bit manipulation applies to real microcontroller programming."
                            url="https://www.youtube.com/watch?v=aYps7bgqwW4"
                        />
                    </div>
                </div>

                <div className="task-box">
                    <h4>✅ Today's Tasks</h4>
                    <ol>
                        <li>Start with <code>reg = 0x00</code>. Set bits 0, 2, and 4. What's the final hex value?</li>
                        <li>Now clear bit 2. What's the value?</li>
                        <li>Toggle bit 7 twice. Verify it returns to the original state.</li>
                    </ol>
                </div>
            </section>

            {/* Day 6: Saturday — Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">6</div>
                    <div className="day-title">
                        <h3>Weekly Project: Virtual Home Automation</h3>
                        <p>Saturday — Put It All Together</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🏠 The Challenge</h4>
                    <p>
                        Build a smart home controller that manages <strong>8 different appliances</strong> using
                        ONLY <strong>1 byte</strong> of memory. No arrays, no booleans — just bitwise math!
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Appliance Mapping</h5>
                            <ul>
                                <li>Bit 0: Kitchen Light</li>
                                <li>Bit 1: Living Room Fan</li>
                                <li>Bit 2: Air Conditioner</li>
                                <li>Bit 3: Bedroom Light</li>
                                <li>Bit 4: TV</li>
                                <li>Bit 5: Water Heater</li>
                                <li>Bit 6: Security Alarm</li>
                                <li>Bit 7: Garage Door</li>
                            </ul>
                        </div>

                        <div className="spec-card">
                            <h5>Required Functions</h5>
                            <ul>
                                <li><code>turnOn(id)</code> — Set the bit</li>
                                <li><code>turnOff(id)</code> — Clear the bit</li>
                                <li><code>toggle(id)</code> — Toggle the bit</li>
                                <li><code>isOn(id)</code> — Check the bit</li>
                                <li><code>showStatus()</code> — Display all states</li>
                            </ul>
                        </div>

                        <div className="spec-card">
                            <h5>Bonus Challenges</h5>
                            <ul>
                                <li>Create "scenes" (e.g., Night Mode = specific pattern)</li>
                                <li>Add a <code>printBinary()</code> helper</li>
                                <li>Count how many devices are ON</li>
                                <li>Store previous state for "undo"</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={projectCode} language="c" title="home_automation.c" />
            </section>

            {/* Day 7: Sunday */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number rest">7</div>
                    <div className="day-title">
                        <h3>Review & Rest</h3>
                        <p>Sunday — Consolidate Your Knowledge</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>📝 Week 1 Review Checklist</h4>
                    <ul className="review-list">
                        <li>☐ I understand why <code>int</code> is dangerous in embedded systems</li>
                        <li>☐ I can use <code>int8_t</code>, <code>uint16_t</code>, <code>uint32_t</code> confidently</li>
                        <li>☐ I can convert between decimal, binary, and hexadecimal</li>
                        <li>☐ I know what AND, OR, XOR, and NOT do to bits</li>
                        <li>☐ I can create a bit mask with <code>1 &lt;&lt; n</code></li>
                        <li>☐ I can SET, CLEAR, TOGGLE, and CHECK individual bits</li>
                        <li>☐ I completed the Home Automation project</li>
                    </ul>

                    <h4>🔧 Optimization Ideas for Your Project</h4>
                    <ul>
                        <li>Use <code>enum</code> for appliance IDs instead of magic numbers</li>
                        <li>Add a "turn all on" or "turn all off" function using <code>0xFF</code> or <code>0x00</code></li>
                        <li>Implement a simple menu for user input</li>
                        <li>Add functions that operate on multiple bits at once</li>
                    </ul>

                    <div className="callout callout-success">
                        <div className="callout-title">🎉 Congratulations!</div>
                        <p>
                            You've completed Week 1! You now understand the foundation of embedded systems
                            programming. These bit manipulation skills will be used every time you work with
                            hardware registers, GPIO pins, or quantized AI models.
                        </p>
                    </div>
                </div>
            </section>

            {/* Week Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Week 1 Summary</h3>
                <div className="summary-grid">
                    <div className="summary-item">
                        <span className="summary-number">6</span>
                        <span>Lessons</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-number">1</span>
                        <span>Project</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-number">12+</span>
                        <span>Resources</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-number">4</span>
                        <span>Key Formulas</span>
                    </div>
                </div>

                <h4 style={{ marginTop: 'var(--space-xl)' }}>📚 Recommended Books for Deeper Learning</h4>
                <div className="resources-grid">
                    <ResourceCard
                        type="book"
                        title="Programming Embedded Systems in C and C++"
                        author="Michael Barr"
                        description="The bible of embedded C programming. Covers bit manipulation, memory management, and hardware interfacing in depth."
                        url="https://www.amazon.com/Programming-Embedded-Systems-C/dp/1565923545"
                    />
                    <ResourceCard
                        type="book"
                        title="Embedded C Coding Standard"
                        author="Barr Group"
                        description="Industry coding standards for safe, reliable embedded C code. Free PDF available."
                        url="https://barrgroup.com/embedded-systems/books/embedded-c-coding-standard"
                    />
                </div>
            </section>
        </main>
    )
}

export default Week1
