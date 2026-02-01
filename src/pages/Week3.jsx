import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css'

const Week3 = () => {
    const structBasicsCode = `#include <stdio.h>
#include <stdint.h>

// A struct groups related data together
// Think of it like a Python class, but ONLY data (no methods)
struct NeuralNode {
    float weight;    // 4 bytes
    float bias;      // 4 bytes
    uint8_t active;  // 1 byte
};

// Memory Padding Example - WHY does this matter?
struct BadLayout {
    char a;      // 1 byte
    int b;       // 4 bytes
    char c;      // 1 byte
};  // Expected: 6 bytes, Actual: 12 bytes!

struct GoodLayout {
    int b;       // 4 bytes
    char a;      // 1 byte
    char c;      // 1 byte
};  // Actual: 8 bytes (saved 4 bytes!)

int main() {
    printf("=== Struct Basics ===\\n\\n");
    
    // Creating a struct variable
    struct NeuralNode node1;
    node1.weight = 0.75f;
    node1.bias = 0.1f;
    node1.active = 1;
    
    // Or initialize inline
    struct NeuralNode node2 = {0.5f, -0.2f, 1};
    
    printf("Node 1: weight=%.2f, bias=%.2f, active=%d\\n",
           node1.weight, node1.bias, node1.active);
    printf("Node 2: weight=%.2f, bias=%.2f, active=%d\\n\\n",
           node2.weight, node2.bias, node2.active);
    
    // Pointer to struct
    struct NeuralNode *ptr = &node1;
    printf("Access via pointer: ptr->weight = %.2f\\n\\n", ptr->weight);
    
    printf("=== Memory Padding Demo ===\\n\\n");
    printf("struct BadLayout:  sizeof = %zu bytes\\n", sizeof(struct BadLayout));
    printf("struct GoodLayout: sizeof = %zu bytes\\n", sizeof(struct GoodLayout));
    printf("Memory saved: %zu bytes (33%% reduction!)\\n\\n",
           sizeof(struct BadLayout) - sizeof(struct GoodLayout));
    
    printf("=== Why Padding Happens ===\\n");
    printf("CPUs read memory faster at aligned addresses.\\n");
    printf("4-byte int wants address divisible by 4.\\n");
    printf("Compiler adds 'padding' bytes to maintain alignment.\\n\\n");
    
    // Visualize padding
    printf("BadLayout memory:\\n");
    printf("| a (1B) | pad (3B) | b (4B) | c (1B) | pad (3B) |\\n");
    printf("Total: 12 bytes\\n\\n");
    
    printf("GoodLayout memory:\\n");
    printf("| b (4B) | a (1B) | c (1B) | pad (2B) |\\n");
    printf("Total: 8 bytes\\n");
    
    return 0;
}`

    const unionCode = `#include <stdio.h>
#include <stdint.h>

// A UNION stores different types in the SAME memory location
// Only ONE member is valid at a time!
// Size = size of largest member

union DataConverter {
    uint32_t full;      // 4 bytes
    uint16_t halves[2]; // 4 bytes (same memory!)
    uint8_t bytes[4];   // 4 bytes (same memory!)
};

// Common use: Type punning (reinterpreting bits)
union FloatBits {
    float f;
    uint32_t bits;
};

int main() {
    printf("=== Union Basics ===\\n\\n");
    
    union DataConverter data;
    data.full = 0xAABBCCDD;
    
    printf("full = 0x%08X\\n\\n", data.full);
    
    printf("Accessing as bytes (same memory!):\\n");
    for (int i = 0; i < 4; i++) {
        printf("  bytes[%d] = 0x%02X\\n", i, data.bytes[i]);
    }
    
    printf("\\nAccessing as halves:\\n");
    printf("  halves[0] = 0x%04X\\n", data.halves[0]);
    printf("  halves[1] = 0x%04X\\n\\n", data.halves[1]);
    
    // Note: Result depends on endianness!
    // Little-endian (x86, ARM): bytes[0] = 0xDD (least significant)
    // Big-endian: bytes[0] = 0xAA (most significant)
    
    printf("=== Float Bit Representation ===\\n\\n");
    
    union FloatBits fb;
    fb.f = 3.14159f;
    
    printf("float value: %f\\n", fb.f);
    printf("bit pattern: 0x%08X\\n", fb.bits);
    printf("(IEEE 754 representation)\\n\\n");
    
    printf("=== Union Size ===\\n");
    printf("sizeof(union DataConverter) = %zu bytes\\n", 
           sizeof(union DataConverter));
    printf("Size equals largest member (uint32_t = 4 bytes)\\n");
    
    return 0;
}`

    const typedefEnumCode = `#include <stdio.h>
#include <stdint.h>

// typedef creates an ALIAS for a type
typedef uint8_t byte;
typedef uint32_t u32;

// typedef with structs - very common pattern
typedef struct {
    float x;
    float y;
    float z;
} Vector3D;  // Now "Vector3D" is a type, no need for "struct"

// Enums give names to integer constants
typedef enum {
    IDLE = 0,
    PROCESSING = 1,
    COMPLETE = 2,
    ERROR = 3
} SystemState;

// Enums for hardware - common in embedded
typedef enum {
    GPIO_LOW = 0,
    GPIO_HIGH = 1
} GpioState;

typedef enum {
    LED_OFF = 0,
    LED_RED = 1,
    LED_GREEN = 2,
    LED_BLUE = 3,
    LED_WHITE = 7
} LedColor;

// State machine example
const char* stateNames[] = {"IDLE", "PROCESSING", "COMPLETE", "ERROR"};

void printState(SystemState state) {
    printf("Current state: %s (%d)\\n", stateNames[state], state);
}

int main() {
    printf("=== Typedef Benefits ===\\n\\n");
    
    byte data = 255;
    u32 bigNum = 0xDEADBEEF;
    printf("byte data = %u\\n", data);
    printf("u32 bigNum = 0x%X\\n\\n", bigNum);
    
    // Using typedef'd struct
    Vector3D position = {1.0f, 2.5f, -3.0f};
    printf("Position: (%.1f, %.1f, %.1f)\\n\\n", 
           position.x, position.y, position.z);
    
    printf("=== Enum State Machine ===\\n\\n");
    
    SystemState state = IDLE;
    printState(state);
    
    state = PROCESSING;
    printState(state);
    
    state = COMPLETE;
    printState(state);
    
    printf("\\n=== Enum in Switch ===\\n\\n");
    
    LedColor led = LED_GREEN;
    switch(led) {
        case LED_OFF:   printf("LED is OFF\\n"); break;
        case LED_RED:   printf("LED is RED\\n"); break;
        case LED_GREEN: printf("LED is GREEN\\n"); break;
        case LED_BLUE:  printf("LED is BLUE\\n"); break;
        default:        printf("LED color: %d\\n", led);
    }
    
    printf("\\n=== Why Enums Matter ===\\n");
    printf("1. Self-documenting code\\n");
    printf("2. Compiler warns on missing switch cases\\n");
    printf("3. Type safety (to some extent)\\n");
    printf("4. Easy to add new values\\n");
    
    return 0;
}`

    const volatileCode = `#include <stdio.h>
#include <stdint.h>

// VOLATILE tells compiler: "This variable can change unexpectedly!"
// The compiler must ALWAYS read from memory, never optimize away

// Simulated hardware register (in real code, this would be a memory address)
volatile uint32_t HARDWARE_STATUS = 0;
volatile uint32_t ADC_VALUE = 0;

// Without volatile, compiler might optimize this to infinite loop
// or remove it entirely!
void waitForHardware(void) {
    // In real embedded code, HARDWARE_STATUS would be mapped
    // to an actual hardware register address like:
    // volatile uint32_t *STATUS = (volatile uint32_t*)0x40020000;
    
    printf("Waiting for hardware ready signal...\\n");
    
    // Simulating: In real code, hardware would set this
    // For demo, we'll just show the concept
    int count = 0;
    while (HARDWARE_STATUS == 0) {
        count++;
        if (count > 1000000) {
            HARDWARE_STATUS = 1;  // Simulate hardware setting flag
        }
    }
    printf("Hardware ready! (checked %d times)\\n", count);
}

int main() {
    printf("=== The volatile Keyword ===\\n\\n");
    
    printf("WHY volatile is CRITICAL:\\n");
    printf("---------------------------------\\n");
    printf("1. Hardware can change values at ANY time\\n");
    printf("2. Interrupt handlers can modify variables\\n");
    printf("3. Compiler optimization would break your code!\\n\\n");
    
    printf("=== What Happens Without volatile ===\\n\\n");
    
    printf("Code you write:\\n");
    printf("  while (flag == 0) { }\\n\\n");
    
    printf("What compiler MIGHT generate (optimized):\\n");
    printf("  if (flag == 0) { infinite_loop(); }\\n");
    printf("  // Or even: delete the loop entirely!\\n\\n");
    
    printf("WHY? Compiler sees flag never changes in loop,\\n");
    printf("so it 'optimizes' by reading flag only once.\\n\\n");
    
    printf("=== With volatile ===\\n\\n");
    printf("volatile int flag;\\n");
    printf("while (flag == 0) { }\\n\\n");
    printf("Compiler MUST read 'flag' from memory EVERY iteration.\\n");
    printf("Hardware/interrupts can change it, and we'll see it!\\n\\n");
    
    // Demo the wait function
    waitForHardware();
    
    printf("\\n=== Common Uses of volatile ===\\n");
    printf("1. Memory-mapped hardware registers\\n");
    printf("2. Variables modified by interrupts\\n");
    printf("3. Variables shared between threads\\n");
    printf("4. DMA buffers\\n\\n");
    
    printf("=== volatile Pointer Examples ===\\n\\n");
    printf("volatile uint32_t *GPIO = (volatile uint32_t*)0x40020000;\\n");
    printf("// Read: value = *GPIO;\\n");
    printf("// Write: *GPIO = value;\\n");
    printf("// Compiler reads/writes memory EVERY time!\\n");
    
    return 0;
}`

    const constDefineCode = `#include <stdio.h>
#include <stdint.h>

// #define is PREPROCESSOR text replacement
// Happens BEFORE compilation - just string substitution
#define MAX_BUFFER 1024
#define PI_MACRO 3.14159f
#define SQUARE(x) ((x) * (x))

// const is a REAL variable (takes memory)
// Often placed in Flash (read-only) on embedded systems
const float PI_CONST = 3.14159f;
const uint32_t MAX_SIZE = 1024;

// const with pointers - tricky but important!
// Read right-to-left
const int *ptr1;        // Pointer to const int (value is const)
int *const ptr2 = NULL; // Const pointer to int (pointer is const)
const int *const ptr3 = NULL; // Both const

int main() {
    printf("=== #define vs const ===\\n\\n");
    
    printf("Using #define:\\n");
    printf("  MAX_BUFFER = %d\\n", MAX_BUFFER);
    printf("  PI_MACRO = %f\\n", PI_MACRO);
    printf("  SQUARE(5) = %d\\n\\n", SQUARE(5));
    
    // DANGER with macros!
    int x = 3;
    printf("DANGER: SQUARE(x++) = %d\\n", SQUARE(x++));
    printf("x is now %d (incremented TWICE!)\\n\\n", x);
    // SQUARE(x++) becomes ((x++) * (x++))
    
    printf("Using const:\\n");
    printf("  PI_CONST = %f\\n", PI_CONST);
    printf("  MAX_SIZE = %u\\n\\n", MAX_SIZE);
    
    printf("=== Key Differences ===\\n\\n");
    
    printf("| Feature        | #define        | const          |\\n");
    printf("|----------------|----------------|----------------|\\n");
    printf("| Type checking  | None           | Yes            |\\n");
    printf("| Scope          | Global         | Respects scope |\\n");
    printf("| Debuggable     | No (replaced)  | Yes            |\\n");
    printf("| Memory         | None           | Uses memory    |\\n");
    printf("| Address        | No address     | Has address    |\\n\\n");
    
    printf("=== Embedded Memory Consideration ===\\n\\n");
    printf("On microcontrollers:\\n");
    printf("- const data often goes to FLASH (read-only, plenty)\\n");
    printf("- Regular variables go to RAM (limited!)\\n\\n");
    
    printf("Example: ESP32 has 4MB Flash but only 520KB RAM\\n");
    printf("Large lookup tables should use 'const'!\\n\\n");
    
    printf("=== Best Practices ===\\n");
    printf("1. Use const for typed constants\\n");
    printf("2. Use #define for conditional compilation\\n");
    printf("3. Use enum for related integer constants\\n");
    printf("4. AVOID function-like macros (use inline)\\n");
    
    return 0;
}`

    const projectCode = `/*
 * Week 3 Project: Fake Sensor Driver with Bit Fields
 * ===================================================
 * 
 * Bit fields let you access SPECIFIC BITS within a struct!
 * This is EXACTLY how hardware register drivers work.
 * 
 * Our "sensor" returns raw 16-bit data:
 * - Bits 0-1:   Status (0=OK, 1=Warming, 2=Error, 3=Offline)
 * - Bits 2-13:  Temperature (12 bits = 0-4095, represents 0-409.5°C)
 * - Bit 14:     Alert flag
 * - Bit 15:     Valid data flag
 */

#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>

// Bit field struct - compiler handles bit extraction!
typedef struct {
    uint16_t status    : 2;   // Bits 0-1 (2 bits)
    uint16_t temp_raw  : 12;  // Bits 2-13 (12 bits)
    uint16_t alert     : 1;   // Bit 14
    uint16_t valid     : 1;   // Bit 15
} SensorData;

// Union to access same memory as raw or parsed
typedef union {
    uint16_t raw;
    SensorData parsed;
} SensorReading;

// Status names
const char* statusNames[] = {"OK", "WARMING", "ERROR", "OFFLINE"};

// Simulated "hardware register"
volatile uint16_t SENSOR_REG = 0;

// Parse temperature (raw is 0-4095, represents 0.0-409.5°C)
float getTemperature(SensorData *data) {
    return data->temp_raw * 0.1f;  // Each unit = 0.1°C
}

// Print sensor data
void printSensorData(SensorReading *reading) {
    printf("\\n╔════════════════════════════════════╗\\n");
    printf("║       SENSOR READING                ║\\n");
    printf("╠════════════════════════════════════╣\\n");
    printf("║ Raw Value:     0x%04X              ║\\n", reading->raw);
    printf("║ Valid:         %s                  ║\\n", 
           reading->parsed.valid ? "YES" : "NO");
    printf("║ Status:        %-10s           ║\\n", 
           statusNames[reading->parsed.status]);
    printf("║ Temperature:   %.1f°C              ║\\n", 
           getTemperature(&reading->parsed));
    printf("║ Alert:         %s                  ║\\n",
           reading->parsed.alert ? "YES!" : "No");
    printf("╚════════════════════════════════════╝\\n");
}

// Show bit layout
void showBitLayout(uint16_t raw) {
    printf("\\nBit Layout of 0x%04X:\\n", raw);
    printf("┌─────┬─────┬──────────────────────────┬───────┐\\n");
    printf("│ V   │ A   │ Temperature (12 bits)    │ Status│\\n");
    printf("│ Bit │ Bit │                          │ 2 bits│\\n");
    printf("│ 15  │ 14  │ 13 12 11 10  9  8  7  6  5  4  3  2 │ 1  0  │\\n");
    printf("├─────┼─────┼──────────────────────────┼───────┤\\n");
    printf("│  %d  │  %d  │ ", (raw >> 15) & 1, (raw >> 14) & 1);
    
    for (int i = 13; i >= 2; i--) {
        printf("%d  ", (raw >> i) & 1);
    }
    printf("│  %d  %d  │\\n", (raw >> 1) & 1, raw & 1);
    printf("└─────┴─────┴──────────────────────────┴───────┘\\n");
}

int main() {
    printf("╔══════════════════════════════════════════════╗\\n");
    printf("║   WEEK 3 PROJECT: FAKE SENSOR DRIVER         ║\\n");
    printf("║   Using Bit Fields for Hardware Parsing      ║\\n");
    printf("╚══════════════════════════════════════════════╝\\n");
    
    SensorReading sensor;
    
    // Test 1: Normal reading (25.5°C, Valid, OK)
    // temp_raw = 255 (25.5°C * 10)
    // status = 0 (OK), valid = 1, alert = 0
    sensor.raw = 0x83FC;  // 1000 0011 1111 1100
    showBitLayout(sensor.raw);
    printSensorData(&sensor);
    
    // Test 2: High temperature with alert
    // temp_raw = 1000 (100.0°C)
    sensor.parsed.status = 0;   // OK
    sensor.parsed.temp_raw = 1000;
    sensor.parsed.alert = 1;    // Alert!
    sensor.parsed.valid = 1;
    
    showBitLayout(sensor.raw);
    printSensorData(&sensor);
    
    // Test 3: Sensor error
    sensor.parsed.status = 2;   // ERROR
    sensor.parsed.temp_raw = 0;
    sensor.parsed.alert = 0;
    sensor.parsed.valid = 0;    // Invalid
    
    printSensorData(&sensor);
    
    // Compare bit fields vs manual bit manipulation
    printf("\\n=== Bit Fields vs Manual ===\\n\\n");
    
    uint16_t raw = 0xC7D1;  // Example raw reading
    sensor.raw = raw;
    
    printf("Using Bit Fields:\\n");
    printf("  status = %d\\n", sensor.parsed.status);
    printf("  temp   = %d\\n", sensor.parsed.temp_raw);
    printf("  alert  = %d\\n", sensor.parsed.alert);
    printf("  valid  = %d\\n\\n", sensor.parsed.valid);
    
    printf("Using Manual Bit Ops (equivalent):\\n");
    printf("  status = %d\\n", raw & 0x03);
    printf("  temp   = %d\\n", (raw >> 2) & 0x0FFF);
    printf("  alert  = %d\\n", (raw >> 14) & 0x01);
    printf("  valid  = %d\\n\\n", (raw >> 15) & 0x01);
    
    printf("=== Advantages of Bit Fields ===\\n");
    printf("1. Self-documenting code\\n");
    printf("2. No manual shift/mask calculations\\n");
    printf("3. Compiler optimizes to efficient code\\n");
    printf("4. Matches hardware documentation\\n\\n");
    
    printf("=== Caution ===\\n");
    printf("- Bit order may vary by compiler/architecture\\n");
    printf("- Use #pragma pack for guaranteed layout\\n");
    printf("- Test on target hardware!\\n");
    
    return 0;
}`

    return (
        <main className="main-content week-page">
            <header className="week-header animate-fade-in">
                <div className="week-badge">Phase 1 • Week 3</div>
                <h1>Structs, Unions & Volatile</h1>
                <p className="week-subtitle">
                    Hardware Register Mapping — The Bridge Between C and Silicon
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">🎯 6 Lessons</span>
                    <span className="meta-item">🚀 1 Project</span>
                </div>
                <Link to="/phase1/week2" className="back-link">← Back to Week 2</Link>
            </header>

            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🧠 Why This Matters for Edge AI</h3>
                <p>
                    Hardware registers on microcontrollers are accessed through <strong>memory-mapped structs</strong>.
                    The <code>volatile</code> keyword prevents the compiler from breaking your hardware code.
                    Without these concepts, your AI model can't read sensors or control outputs!
                </p>
                <div className="highlight-box">
                    <span className="highlight-icon">💡</span>
                    <span>
                        Every GPIO pin, ADC channel, I2C bus, and SPI port is controlled through structs
                        and volatile pointers. This week bridges the gap between software and hardware.
                    </span>
                </div>
            </section>

            {/* Day 1 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1</div>
                    <div className="day-title">
                        <h3>Structs & Memory Padding</h3>
                        <p>Monday — Grouping Data and Understanding Memory Layout</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>What Are Structs?</h4>
                    <p>
                        A <code>struct</code> groups related variables together into a single unit.
                        Unlike Python classes, C structs are purely data — no methods attached.
                    </p>

                    <h4>Memory Padding: The Hidden Cost</h4>
                    <p>
                        CPUs access memory most efficiently at <strong>aligned addresses</strong>. A 4-byte
                        <code>int</code> prefers addresses divisible by 4. The compiler automatically adds
                        "padding bytes" between struct members to ensure alignment.
                    </p>

                    <div className="callout callout-warning">
                        <div className="callout-title">⚠️ Critical for Embedded</div>
                        <p>
                            In memory-constrained systems, bad struct layout wastes precious RAM!
                            Always order members from largest to smallest to minimize padding.
                        </p>
                    </div>
                </div>

                <CodeBlock code={structBasicsCode} language="c" title="day1_structs.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard type="video" title="Struct Packing in C" author="Low Level Learning"
                            description="Visual explanation of memory padding and how to optimize struct layout."
                            url="https://www.youtube.com/watch?v=aROgtACPjjg" />
                        <ResourceCard type="article" title="Structure Padding in C" author="GeeksforGeeks"
                            description="Detailed explanation with diagrams of how padding works."
                            url="https://www.geeksforgeeks.org/structure-member-alignment-padding-and-data-packing/" />
                    </div>
                </div>

                <div className="task-box">
                    <h4>✅ Today's Task</h4>
                    <ol>
                        <li>Define a struct <code>NeuralNode</code> with <code>float weight</code>, <code>float bias</code>, <code>uint8_t active</code></li>
                        <li>Print <code>sizeof(struct NeuralNode)</code></li>
                        <li>Reorder the members and see if size changes</li>
                        <li>Try adding <code>#pragma pack(1)</code> to disable padding</li>
                    </ol>
                </div>
            </section>

            {/* Day 2 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">2</div>
                    <div className="day-title">
                        <h3>Unions</h3>
                        <p>Tuesday — Multiple Views of the Same Memory</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>What Are Unions?</h4>
                    <p>
                        A <code>union</code> stores different data types in the <strong>same memory location</strong>.
                        Only one member is "active" at a time, and the size equals the largest member.
                    </p>

                    <h4>Common Use Cases</h4>
                    <ul>
                        <li><strong>Type punning:</strong> View a float's bit pattern as an integer</li>
                        <li><strong>Byte splitting:</strong> Access a 32-bit value as 4 separate bytes</li>
                        <li><strong>Hardware registers:</strong> Read full register or individual fields</li>
                        <li><strong>Network protocols:</strong> Parse packet headers flexibly</li>
                    </ul>
                </div>

                <CodeBlock code={unionCode} language="c" title="day2_unions.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard type="article" title="C Unions" author="Tutorialspoint"
                            description="Clear explanation of unions with practical examples."
                            url="https://www.tutorialspoint.com/cprogramming/c_unions.htm" />
                        <ResourceCard type="video" title="Unions in C" author="Jacob Sorber"
                            description="When and why to use unions in embedded systems."
                            url="https://www.youtube.com/watch?v=b9_0bqrm2G8" />
                    </div>
                </div>

                <div className="task-box">
                    <h4>✅ Today's Task</h4>
                    <ol>
                        <li>Create a union with <code>uint32_t full</code> and <code>uint8_t bytes[4]</code></li>
                        <li>Set <code>full = 0xAABBCCDD</code></li>
                        <li>Print <code>bytes[0]</code> through <code>bytes[3]</code></li>
                        <li>Observe endianness of your system!</li>
                    </ol>
                </div>
            </section>

            {/* Day 3 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3</div>
                    <div className="day-title">
                        <h3>Typedef & Enums</h3>
                        <p>Wednesday — Writing Self-Documenting Code</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Typedef: Creating Type Aliases</h4>
                    <p>
                        <code>typedef</code> creates an alias (new name) for an existing type.
                        This makes code more readable and portable.
                    </p>

                    <h4>Enums: Named Integer Constants</h4>
                    <p>
                        <code>enum</code> defines a set of named integer constants. Perfect for state machines,
                        error codes, and configuration options.
                    </p>
                </div>

                <CodeBlock code={typedefEnumCode} language="c" title="day3_typedef_enum.c" />

                <div className="task-box">
                    <h4>✅ Today's Task</h4>
                    <p>
                        Refactor your Week 1 Home Automation code to use enums for appliances
                        instead of magic numbers!
                    </p>
                </div>
            </section>

            {/* Day 4 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">4</div>
                    <div className="day-title">
                        <h3>The volatile Keyword</h3>
                        <p>Thursday — The Most Important Keyword for Hardware</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>Why volatile Is Critical</h4>
                    <p>
                        Without <code>volatile</code>, the compiler assumes variables only change when
                        your code changes them. It will "optimize" by reading a variable once and reusing
                        that value. But hardware registers can change at ANY moment—breaking your code!
                    </p>

                    <div className="callout callout-warning">
                        <div className="callout-title">⚠️ CRITICAL</div>
                        <p>
                            If you skip this concept, your hardware code WILL fail in mysterious ways.
                            The code works in debug mode but breaks in release mode (with optimizations).
                        </p>
                    </div>
                </div>

                <CodeBlock code={volatileCode} language="c" title="day4_volatile.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard type="article" title="How to use C's volatile keyword" author="Barr Group"
                            description="The definitive guide to volatile in embedded systems. MUST READ!"
                            url="https://barrgroup.com/embedded-systems/how-to/c-volatile-keyword" />
                        <ResourceCard type="video" title="volatile keyword in C" author="Jacob Sorber"
                            description="Clear explanation with hardware examples."
                            url="https://www.youtube.com/watch?v=G-ADd10HQEE" />
                    </div>
                </div>
            </section>

            {/* Day 5 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">5</div>
                    <div className="day-title">
                        <h3>const vs #define</h3>
                        <p>Friday — Flash Memory and Compile-Time Constants</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>The Difference</h4>
                    <ul>
                        <li><code>#define</code> — Preprocessor text replacement (no type checking)</li>
                        <li><code>const</code> — Real typed variable (can go in Flash memory)</li>
                    </ul>
                </div>

                <CodeBlock code={constDefineCode} language="c" title="day5_const_define.c" />

                <div className="task-box">
                    <h4>✅ Today's Task</h4>
                    <ol>
                        <li>Convert <code>#define PI 3.14</code> to <code>const float PI = 3.14f</code></li>
                        <li>Understand why <code>const</code> enables type checking</li>
                        <li>Research where <code>const</code> data is stored on your target MCU</li>
                    </ol>
                </div>
            </section>

            {/* Day 6 - Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">6</div>
                    <div className="day-title">
                        <h3>Weekly Project: Fake Sensor Driver</h3>
                        <p>Saturday — Bit Fields for Hardware Register Parsing</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🌡️ The Challenge</h4>
                    <p>
                        Build a sensor driver that parses raw 16-bit hardware data using <strong>bit fields</strong>.
                        No manual bit shifting needed!
                    </p>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Bit Layout (16 bits)</h5>
                            <ul>
                                <li>Bits 0-1: Status (2 bits)</li>
                                <li>Bits 2-13: Temperature (12 bits)</li>
                                <li>Bit 14: Alert flag</li>
                                <li>Bit 15: Valid data flag</li>
                            </ul>
                        </div>
                        <div className="spec-card">
                            <h5>Required Functions</h5>
                            <ul>
                                <li>Parse raw hex to struct</li>
                                <li>Get temperature in °C</li>
                                <li>Print formatted reading</li>
                                <li>Show bit layout</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <CodeBlock code={projectCode} language="c" title="sensor_driver.c" />
            </section>

            {/* Day 7 */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number rest">7</div>
                    <div className="day-title">
                        <h3>Review & Rest</h3>
                        <p>Sunday — Consolidate Your Knowledge</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>📝 Week 3 Review Checklist</h4>
                    <ul className="review-list">
                        <li>☐ I understand struct memory padding and how to optimize layouts</li>
                        <li>☐ I can use unions to view the same memory as different types</li>
                        <li>☐ I use typedef and enums to write readable code</li>
                        <li>☐ I understand why volatile is critical for hardware code</li>
                        <li>☐ I know when to use const vs #define</li>
                        <li>☐ I can use bit fields to parse hardware registers</li>
                    </ul>

                    <div className="callout callout-success">
                        <div className="callout-title">🎉 Great Progress!</div>
                        <p>
                            You now understand how C interfaces with hardware! Next week brings
                            the final project combining everything you've learned.
                        </p>
                    </div>
                </div>
            </section>

            {/* Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Week 3 Summary</h3>
                <div className="summary-grid">
                    <div className="summary-item"><span className="summary-number">6</span><span>Lessons</span></div>
                    <div className="summary-item"><span className="summary-number">1</span><span>Project</span></div>
                    <div className="summary-item"><span className="summary-number">10+</span><span>Resources</span></div>
                    <div className="summary-item"><span className="summary-number">5</span><span>Key Concepts</span></div>
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)' }}>
                    <Link to="/phase1/week2" className="btn btn-secondary">← Week 2: Pointers</Link>
                    <Link to="/phase1/week4" className="btn btn-secondary" >Week 4: Final Project →</Link>
                </div>
            </section>
        </main>
    )
}

export default Week3
