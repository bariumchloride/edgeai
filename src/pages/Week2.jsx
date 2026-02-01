import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import ResourceCard from '../components/ResourceCard'
import './Week1.css' // Reuse Week1 styles

const Week2 = () => {
    // Code Examples
    const pointerBasicsCode = `#include <stdio.h>
#include <stdint.h>

int main() {
    // Every variable lives at a memory ADDRESS
    int x = 10;
    
    // A POINTER is a variable that stores an address
    // The type 'int*' means "pointer to an integer"
    int *p;
    
    // The '&' operator gets the ADDRESS of a variable
    p = &x;  // p now holds the address of x
    
    printf("=== Understanding Addresses ===\\n");
    printf("Value of x:      %d\\n", x);
    printf("Address of x:    %p\\n", (void*)&x);
    printf("Value of p:      %p (same as address of x!)\\n", (void*)p);
    printf("Address of p:    %p (pointer has its own address)\\n\\n", (void*)&p);
    
    // The '*' operator DEREFERENCES a pointer
    // It reads or writes the value AT that address
    printf("=== Dereferencing ===\\n");
    printf("*p (value at p): %d (same as x!)\\n\\n", *p);
    
    // MODIFYING x through the pointer
    printf("=== Modifying Through Pointer ===\\n");
    printf("Before: x = %d\\n", x);
    *p = 20;  // This changes x!
    printf("After *p = 20: x = %d\\n\\n", x);
    
    // Why this matters: You can pass addresses to functions
    // and let them modify the original variables!
    
    // Visual representation:
    // Memory layout (simplified):
    // Address      Name    Value
    // 0x1000       x       20
    // 0x1008       p       0x1000 (points to x)
    
    printf("=== Memory Visualization ===\\n");
    printf("| Address    | Name | Value       |\\n");
    printf("|------------|------|-------------|\\n");
    printf("| %p | x    | %-11d |\\n", (void*)&x, x);
    printf("| %p | p    | %p |\\n", (void*)&p, (void*)p);
    
    return 0;
}`

    const pointerArithmeticCode = `#include <stdio.h>
#include <stdint.h>

int main() {
    // Arrays are stored in CONTIGUOUS memory
    int arr[] = {10, 20, 30, 40, 50};
    
    // A pointer to the first element
    int *p = arr;  // arr decays to &arr[0]
    
    printf("=== Array Memory Layout ===\\n");
    printf("sizeof(int) = %zu bytes\\n\\n", sizeof(int));
    
    for (int i = 0; i < 5; i++) {
        printf("arr[%d] at address %p = %d\\n", i, (void*)&arr[i], arr[i]);
    }
    
    printf("\\n=== Pointer Arithmetic ===\\n");
    printf("p points to:      %p (value: %d)\\n", (void*)p, *p);
    printf("p + 1 points to:  %p (value: %d)\\n", (void*)(p + 1), *(p + 1));
    printf("p + 2 points to:  %p (value: %d)\\n", (void*)(p + 2), *(p + 2));
    
    // KEY INSIGHT: (p + 1) doesn't add 1 byte!
    // It adds 1 * sizeof(type) bytes = 4 bytes for int
    printf("\\n=== The Magic ===\\n");
    printf("Address difference between p and (p+1):\\n");
    printf("%ld bytes = sizeof(int)!\\n", (char*)(p + 1) - (char*)p);
    
    // Different ways to access arr[2]:
    printf("\\n=== Equivalent Expressions for arr[2] ===\\n");
    printf("arr[2]      = %d\\n", arr[2]);
    printf("*(arr + 2)  = %d\\n", *(arr + 2));
    printf("*(p + 2)    = %d\\n", *(p + 2));
    printf("p[2]        = %d (yes, pointers support [] too!)\\n", p[2]);
    printf("*(2 + arr)  = %d (addition is commutative)\\n", *(2 + arr));
    printf("2[arr]      = %d (this actually works!)\\n\\n", 2[arr]);
    
    // Traversing with pointer increment
    printf("=== Traversing Array with Pointer ===\\n");
    int *end = arr + 5;  // One past the last element
    for (int *ptr = arr; ptr < end; ptr++) {
        printf("*ptr = %d (at %p)\\n", *ptr, (void*)ptr);
    }
    
    return 0;
}`

    const arraysAsPointersCode = `#include <stdio.h>
#include <stdint.h>

// This function receives a POINTER, not a copy of the array!
// 'int arr[]' and 'int *arr' are identical in function parameters
void modifyArray(int *arr, int size) {
    printf("Inside function: arr points to %p\\n", (void*)arr);
    
    // Modifying arr[0] here modifies the ORIGINAL array!
    arr[0] = 999;
    
    // We can use pointer arithmetic too
    *(arr + 1) = 888;
}

// Calculating sum using pointer notation
int sum(int *arr, int size) {
    int total = 0;
    for (int i = 0; i < size; i++) {
        total += *(arr + i);  // Same as arr[i]
    }
    return total;
}

// Proving that array size info is lost when passed
void printSize(int arr[]) {
    // This gives size of POINTER, not array!
    printf("sizeof(arr) inside function: %zu (pointer size!)\\n", sizeof(arr));
}

int main() {
    int myArray[] = {10, 20, 30, 40, 50};
    int size = sizeof(myArray) / sizeof(myArray[0]);
    
    printf("=== Array vs Pointer ===\\n");
    printf("myArray address:     %p\\n", (void*)myArray);
    printf("&myArray[0] address: %p (same!)\\n\\n", (void*)&myArray[0]);
    
    printf("sizeof(myArray) in main: %zu bytes (total array size)\\n", sizeof(myArray));
    printSize(myArray);
    
    printf("\\n=== Before Calling modifyArray ===\\n");
    printf("myArray[0] = %d, myArray[1] = %d\\n", myArray[0], myArray[1]);
    
    modifyArray(myArray, size);
    
    printf("\\n=== After Calling modifyArray ===\\n");
    printf("myArray[0] = %d (MODIFIED!)\\n", myArray[0]);
    printf("myArray[1] = %d (MODIFIED!)\\n\\n", myArray[1]);
    
    // This is WHY we can pass huge AI model buffers efficiently!
    // We pass a pointer (8 bytes) instead of copying megabytes of data
    
    printf("=== Efficiency Demonstrated ===\\n");
    printf("Array has %d elements = %zu bytes\\n", size, sizeof(myArray));
    printf("Pointer size = %zu bytes\\n", sizeof(int*));
    printf("Memory saved by passing pointer: %zu bytes!\\n",
           sizeof(myArray) - sizeof(int*));
    
    // For a 1MB AI model buffer:
    // Passing by value: Copy 1MB every function call (CRASH!)
    // Passing by pointer: Copy 8 bytes every call (FAST!)
    
    return 0;
}`

    const voidPointerCode = `#include <stdio.h>
#include <stdint.h>

// void* is a "generic" pointer - it can point to ANY type
// Used extensively in AI libraries for flexibility

// This function can print int, float, or uint8_t depending on the type flag
// Type: 0 = int, 1 = float, 2 = uint8_t
void printValue(void *ptr, int type) {
    switch (type) {
        case 0:
            printf("int value: %d\\n", *(int*)ptr);
            break;
        case 1:
            printf("float value: %.2f\\n", *(float*)ptr);
            break;
        case 2:
            printf("uint8_t value: %u\\n", *(uint8_t*)ptr);
            break;
        default:
            printf("Unknown type\\n");
    }
}

// Simulating an AI image processing function
// Takes a generic buffer - could be RGB (3 bytes/pixel) or grayscale (1 byte/pixel)
void processImageBuffer(void *buffer, int size, int bytesPerPixel) {
    if (bytesPerPixel == 1) {
        // Grayscale
        uint8_t *pixels = (uint8_t*)buffer;
        printf("Processing %d grayscale pixels:\\n", size);
        for (int i = 0; i < size && i < 5; i++) {
            printf("  Pixel %d: brightness = %u\\n", i, pixels[i]);
        }
    } else if (bytesPerPixel == 3) {
        // RGB
        uint8_t *pixels = (uint8_t*)buffer;
        printf("Processing %d RGB pixels:\\n", size / 3);
        for (int i = 0; i < size && i < 9; i += 3) {
            printf("  Pixel %d: R=%u, G=%u, B=%u\\n", 
                   i/3, pixels[i], pixels[i+1], pixels[i+2]);
        }
    }
}

// Memory copy using void pointers (like memcpy)
void myMemcpy(void *dest, const void *src, size_t n) {
    // Cast to byte pointer for byte-by-byte copy
    uint8_t *d = (uint8_t*)dest;
    const uint8_t *s = (const uint8_t*)src;
    
    for (size_t i = 0; i < n; i++) {
        d[i] = s[i];
    }
}

int main() {
    printf("=== void* Pointer Basics ===\\n\\n");
    
    int intVal = 42;
    float floatVal = 3.14f;
    uint8_t byteVal = 255;
    
    void *genericPtr;
    
    // void* can point to any type without casting
    genericPtr = &intVal;
    printf("genericPtr points to int: ");
    printValue(genericPtr, 0);
    
    genericPtr = &floatVal;
    printf("genericPtr points to float: ");
    printValue(genericPtr, 1);
    
    genericPtr = &byteVal;
    printf("genericPtr points to uint8_t: ");
    printValue(genericPtr, 2);
    
    // Cannot dereference void* directly - must cast first!
    // printf("%d", *genericPtr);  // ERROR: size of *void is unknown
    
    printf("\\n=== AI Use Case: Image Buffers ===\\n\\n");
    
    // Grayscale image (1 byte per pixel)
    uint8_t grayscale[] = {128, 200, 50, 255, 100};
    processImageBuffer(grayscale, 5, 1);
    
    printf("\\n");
    
    // RGB image (3 bytes per pixel)
    uint8_t rgb[] = {255, 0, 0,    // Red pixel
                     0, 255, 0,    // Green pixel
                     0, 0, 255};   // Blue pixel
    processImageBuffer(rgb, 9, 3);
    
    printf("\\n=== Generic Memory Copy ===\\n");
    int source[] = {1, 2, 3, 4, 5};
    int dest[5] = {0};
    
    myMemcpy(dest, source, sizeof(source));
    printf("Copied array: ");
    for (int i = 0; i < 5; i++) {
        printf("%d ", dest[i]);
    }
    printf("\\n");
    
    return 0;
}`

    const functionPointerCode = `#include <stdio.h>
#include <stdint.h>

// Function prototypes
int add(int a, int b) { return a + b; }
int subtract(int a, int b) { return a - b; }
int multiply(int a, int b) { return a * b; }

// These are "callback" functions - called when AI processing completes
void onInferenceComplete(const char* modelName, float confidence) {
    printf("✓ Model '%s' finished! Confidence: %.1f%%\\n", 
           modelName, confidence * 100);
}

void onInferenceError(const char* modelName, float confidence) {
    printf("✗ Model '%s' FAILED! Error code: %.0f\\n", 
           modelName, confidence);
}

// A function that takes a callback - simulates an AI inference engine
typedef void (*InferenceCallback)(const char*, float);

void runInference(const char* modelName, int simulateSuccess, 
                  InferenceCallback onSuccess, InferenceCallback onError) {
    printf("Running inference on '%s'...\\n", modelName);
    
    // Simulate AI processing...
    if (simulateSuccess) {
        float confidence = 0.95f;
        onSuccess(modelName, confidence);  // Call the success callback
    } else {
        onError(modelName, -1);  // Call the error callback
    }
}

// Array of function pointers - like a lookup table
typedef int (*MathOperation)(int, int);

int main() {
    printf("=== Function Pointer Basics ===\\n\\n");
    
    // Declare a pointer to a function that takes 2 ints and returns int
    int (*operation)(int, int);
    
    // Point to the 'add' function (no () means address, not call)
    operation = add;  // or: operation = &add; (both work)
    
    printf("5 + 3 using function pointer: %d\\n", operation(5, 3));
    
    operation = subtract;
    printf("5 - 3 using function pointer: %d\\n", operation(5, 3));
    
    operation = multiply;
    printf("5 * 3 using function pointer: %d\\n\\n", operation(5, 3));
    
    // Array of function pointers
    printf("=== Array of Function Pointers ===\\n");
    MathOperation operations[] = {add, subtract, multiply};
    const char* opNames[] = {"add", "subtract", "multiply"};
    
    for (int i = 0; i < 3; i++) {
        printf("%s(10, 4) = %d\\n", opNames[i], operations[i](10, 4));
    }
    
    printf("\\n=== Callback Pattern (AI Use Case) ===\\n\\n");
    
    // Simulate successful inference
    runInference("face_detection", 1, onInferenceComplete, onInferenceError);
    
    // Simulate failed inference
    runInference("speech_recognition", 0, onInferenceComplete, onInferenceError);
    
    printf("\\n=== Why Callbacks Matter ===\\n");
    printf("In embedded AI, you don't wait for model completion.\\n");
    printf("Instead, you register callbacks and continue processing.\\n");
    printf("The callback fires when the model finishes - asynchronously!\\n");
    
    return 0;
}`

    const projectCode = `/*
 * Week 2 Project: Audio Buffer Manager (Circular Buffer)
 * =======================================================
 * 
 * This is EXACTLY how audio is handled in embedded AI:
 * - Microphone continuously produces data (write_ptr)
 * - AI model continuously consumes data (read_ptr)
 * - Buffer must "wrap around" when it reaches the end
 * 
 * Why Circular Buffer?
 * - Fixed memory usage (no malloc/free)
 * - No data copying when wrapping
 * - Perfect for streaming audio/video
 * 
 * Memory Layout (1024 samples):
 * [0][1][2]...[1022][1023] -> wraps to [0]
 *     ^write_ptr   ^read_ptr
 */

#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>
#include <string.h>

#define BUFFER_SIZE 1024
#define SAMPLE_RATE 16000  // 16kHz audio (common for speech recognition)

// The audio buffer - typically int16 for audio samples
int16_t audio_buffer[BUFFER_SIZE];

// Write and read pointers
int16_t *write_ptr;
int16_t *read_ptr;

// Track buffer state
size_t samples_available = 0;  // How many unread samples

// Initialize the buffer
void buffer_init(void) {
    // Clear the buffer
    memset(audio_buffer, 0, sizeof(audio_buffer));
    
    // Both pointers start at the beginning
    write_ptr = audio_buffer;
    read_ptr = audio_buffer;
    samples_available = 0;
    
    printf("[INIT] Buffer initialized\\n");
    printf("       Buffer size: %d samples (%.2f ms at %d Hz)\\n",
           BUFFER_SIZE, 
           (float)BUFFER_SIZE / SAMPLE_RATE * 1000,
           SAMPLE_RATE);
}

// Wrap pointer to start if it goes past the end
static inline int16_t* wrap_pointer(int16_t *ptr) {
    // Using pointer arithmetic!
    // If ptr >= buffer_end, wrap to start
    if (ptr >= audio_buffer + BUFFER_SIZE) {
        return audio_buffer;
    }
    return ptr;
}

// Write a single sample (called by microphone ISR in real hardware)
bool buffer_write(int16_t sample) {
    // Check if buffer is full
    if (samples_available >= BUFFER_SIZE) {
        return false;  // Buffer overflow!
    }
    
    // Write sample at write pointer location
    *write_ptr = sample;
    
    // Advance and wrap write pointer
    write_ptr++;
    write_ptr = wrap_pointer(write_ptr);
    
    samples_available++;
    return true;
}

// Write multiple samples (simulating a DMA transfer from microphone)
size_t buffer_write_block(const int16_t *data, size_t count) {
    size_t written = 0;
    
    for (size_t i = 0; i < count; i++) {
        if (!buffer_write(data[i])) {
            break;  // Buffer full
        }
        written++;
    }
    
    return written;
}

// Read a single sample (AI processing consumes data)
bool buffer_read(int16_t *sample) {
    if (samples_available == 0) {
        return false;  // Buffer empty!
    }
    
    // Read sample from read pointer location
    *sample = *read_ptr;
    
    // Advance and wrap read pointer
    read_ptr++;
    read_ptr = wrap_pointer(read_ptr);
    
    samples_available--;
    return true;
}

// Read a block of samples (for AI frame processing)
// AI typically processes 256 or 512 samples at a time
size_t buffer_read_block(int16_t *output, size_t count) {
    size_t read_count = 0;
    
    for (size_t i = 0; i < count; i++) {
        if (!buffer_read(&output[i])) {
            break;  // Buffer empty
        }
        read_count++;
    }
    
    return read_count;
}

// Peek at data without consuming it
bool buffer_peek(size_t offset, int16_t *sample) {
    if (offset >= samples_available) {
        return false;
    }
    
    int16_t *peek_ptr = read_ptr + offset;
    
    // Handle wrap-around for peek
    if (peek_ptr >= audio_buffer + BUFFER_SIZE) {
        peek_ptr -= BUFFER_SIZE;
    }
    
    *sample = *peek_ptr;
    return true;
}

// Get buffer status
void buffer_status(void) {
    // Calculate pointer positions as indices
    size_t write_idx = write_ptr - audio_buffer;
    size_t read_idx = read_ptr - audio_buffer;
    
    printf("\\n╔══════════════════════════════════════╗\\n");
    printf("║        BUFFER STATUS                   ║\\n");
    printf("╠══════════════════════════════════════╣\\n");
    printf("║ Samples Available: %4zu / %4d        ║\\n", 
           samples_available, BUFFER_SIZE);
    printf("║ Buffer Usage:      %.1f%%              ║\\n",
           (float)samples_available / BUFFER_SIZE * 100);
    printf("║ Write Index:       %4zu               ║\\n", write_idx);
    printf("║ Read Index:        %4zu               ║\\n", read_idx);
    printf("╚══════════════════════════════════════╝\\n");
}

// Visualize the circular buffer (simplified view)
void buffer_visualize(void) {
    size_t write_idx = write_ptr - audio_buffer;
    size_t read_idx = read_ptr - audio_buffer;
    
    printf("\\nCircular Buffer Visualization (showing 32 slots):\\n");
    printf("R = Read pointer, W = Write pointer, * = Data\\n\\n");
    
    // Show first 32 positions
    printf("Index:  ");
    for (int i = 0; i < 32; i++) {
        printf("%2d ", i);
    }
    printf("\\nStatus: ");
    
    for (int i = 0; i < 32; i++) {
        if (i == read_idx && i == write_idx) {
            printf("RW ");
        } else if (i == read_idx) {
            printf(" R ");
        } else if (i == write_idx) {
            printf(" W ");
        } else if (audio_buffer[i] != 0) {
            printf(" * ");
        } else {
            printf(" . ");
        }
    }
    printf("\\n");
}

// ============================================
// Simulate AI Processing
// ============================================

// Simulated AI: Calculate RMS (Root Mean Square) for volume detection
float calculate_rms(int16_t *samples, size_t count) {
    int64_t sum_squares = 0;
    
    for (size_t i = 0; i < count; i++) {
        sum_squares += (int64_t)samples[i] * samples[i];
    }
    
    return (float)sqrt((double)sum_squares / count);
}

// ============================================
// Main Demonstration
// ============================================

#include <math.h>
#include <stdlib.h>

int main() {
    printf("╔══════════════════════════════════════════════╗\\n");
    printf("║   WEEK 2 PROJECT: AUDIO BUFFER MANAGER       ║\\n");
    printf("║   Circular Buffer for Edge AI Audio          ║\\n");
    printf("╚══════════════════════════════════════════════╝\\n\\n");
    
    buffer_init();
    buffer_visualize();
    
    // SIMULATION: Microphone produces 256 samples
    printf("\\n[MIC] Simulating microphone recording 256 samples...\\n");
    
    int16_t mic_data[256];
    for (int i = 0; i < 256; i++) {
        // Generate fake audio: sine wave with some noise
        mic_data[i] = (int16_t)(sin(i * 0.1) * 10000 + (rand() % 500 - 250));
    }
    
    size_t written = buffer_write_block(mic_data, 256);
    printf("[MIC] Wrote %zu samples to buffer\\n", written);
    
    buffer_status();
    buffer_visualize();
    
    // SIMULATION: AI processes 128 samples (one frame)
    printf("\\n[AI] Processing first frame (128 samples)...\\n");
    
    int16_t ai_frame[128];
    size_t read_samples = buffer_read_block(ai_frame, 128);
    printf("[AI] Read %zu samples for processing\\n", read_samples);
    
    float rms = calculate_rms(ai_frame, read_samples);
    printf("[AI] Frame RMS (volume): %.2f\\n", rms);
    
    buffer_status();
    
    // More mic data arrives
    printf("\\n[MIC] Recording 512 more samples...\\n");
    
    int16_t more_mic_data[512];
    for (int i = 0; i < 512; i++) {
        more_mic_data[i] = (int16_t)(cos(i * 0.2) * 8000 + (rand() % 300 - 150));
    }
    
    written = buffer_write_block(more_mic_data, 512);
    printf("[MIC] Wrote %zu samples\\n", written);
    
    buffer_status();
    
    // AI catches up by processing multiple frames
    printf("\\n[AI] Processing remaining data in 128-sample frames...\\n");
    int frame_count = 0;
    
    while (samples_available >= 128) {
        read_samples = buffer_read_block(ai_frame, 128);
        rms = calculate_rms(ai_frame, read_samples);
        printf("[AI] Frame %d: RMS = %.2f\\n", ++frame_count, rms);
    }
    
    buffer_status();
    
    // Demonstrate pointer wrap-around
    printf("\\n=== DEMONSTRATING WRAP-AROUND ===\\n");
    printf("Writing/reading until pointers wrap...\\n\\n");
    
    // Fill buffer close to capacity
    for (int round = 0; round < 10; round++) {
        // Write 100 samples
        for (int i = 0; i < 100; i++) {
            buffer_write((int16_t)(round * 100 + i));
        }
        
        // Read 80 samples
        int16_t dummy;
        for (int i = 0; i < 80; i++) {
            buffer_read(&dummy);
        }
        
        size_t w_idx = write_ptr - audio_buffer;
        size_t r_idx = read_ptr - audio_buffer;
        printf("Round %2d: Write@%4zu, Read@%4zu, Available: %zu\\n",
               round + 1, w_idx, r_idx, samples_available);
    }
    
    printf("\\n=== POINTER WRAP-AROUND COMPLETE ===\\n");
    printf("Notice how pointers cycle back through the buffer!\\n");
    
    buffer_status();
    
    printf("\\n=== KEY LESSONS ===\\n");
    printf("1. Circular buffers use fixed memory (no malloc!)\\n");
    printf("2. Pointer arithmetic handles wrap-around efficiently\\n");
    printf("3. Producer (mic) and consumer (AI) work independently\\n");
    printf("4. This pattern is used in ALL real-time audio/video AI!\\n\\n");
    
    return 0;
}`

    return (
        <main className="main-content week-page">
            {/* Week Header */}
            <header className="week-header animate-fade-in">
                <div className="week-badge">Phase 1 • Week 2</div>
                <h1>Pointers & Memory</h1>
                <p className="week-subtitle">
                    The Hardest Part — Mastering Memory to Handle AI Buffers Efficiently
                </p>
                <div className="week-meta">
                    <span className="meta-item">📅 7 Days</span>
                    <span className="meta-item">🎯 6 Lessons</span>
                    <span className="meta-item">🚀 1 Project</span>
                </div>
                <Link to="/phase1/week1" className="back-link">
                    ← Back to Week 1
                </Link>
            </header>

            {/* Why This Matters */}
            <section className="why-section glass-card animate-fade-in animate-delay-1">
                <h3>🧠 Why Pointers Are Critical for Edge AI</h3>
                <p>
                    AI models are essentially <strong>huge arrays</strong> (tensors, buffers, weight matrices).
                    If you pass these arrays by <strong>value</strong> (copying), your embedded device will crash
                    from memory exhaustion. You <strong>must</strong> use pointers to pass data efficiently.
                </p>
                <div className="highlight-box">
                    <span className="highlight-icon">💡</span>
                    <span>
                        A 1MB audio buffer passed by value = 1MB copied per function call.<br />
                        The same buffer passed by pointer = <strong>8 bytes</strong> copied. That's 125,000x more efficient!
                    </span>
                </div>
                <div className="callout callout-warning" style={{ marginTop: 'var(--space-lg)' }}>
                    <div className="callout-title">⚠️ Warning</div>
                    <p>
                        Pointers are the #1 source of bugs in C: null pointer dereferences, dangling pointers,
                        memory leaks, buffer overflows. This week will be challenging, but mastering pointers
                        separates hobbyists from professional embedded developers.
                    </p>
                </div>
            </section>

            {/* Day 1: Monday */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">1</div>
                    <div className="day-title">
                        <h3>Address & Dereferencing</h3>
                        <p>Monday — Understanding the Two Operators: <code>&</code> and <code>*</code></p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>What Is a Pointer?</h4>
                    <p>
                        Every variable in your program lives at a specific <strong>memory address</strong>.
                        Think of memory like a giant array of bytes, where each byte has a unique index (address).
                        A <strong>pointer</strong> is simply a variable that stores one of these addresses.
                    </p>

                    <div className="concept-grid">
                        <div className="concept-card">
                            <code>&</code>
                            <span className="concept-name">Address-of Operator</span>
                            <p>Gets the memory address of a variable</p>
                            <span className="concept-example"><code>&x</code> → "Where x lives"</span>
                        </div>
                        <div className="concept-card">
                            <code>*</code>
                            <span className="concept-name">Dereference Operator</span>
                            <p>Accesses the value at an address</p>
                            <span className="concept-example"><code>*p</code> → "Value at address p"</span>
                        </div>
                    </div>

                    <h4>Pointer Syntax</h4>
                    <p>
                        When declaring a pointer, the <code>*</code> indicates "pointer to":
                    </p>
                    <ul>
                        <li><code>int *p;</code> — p is a pointer to an integer</li>
                        <li><code>float *f;</code> — f is a pointer to a float</li>
                        <li><code>char *s;</code> — s is a pointer to a character (often used for strings)</li>
                        <li><code>uint8_t *buf;</code> — buf is a pointer to bytes (common for AI buffers)</li>
                    </ul>

                    <div className="callout callout-info">
                        <div className="callout-title">💡 Memory Mental Model</div>
                        <p>
                            Imagine RAM as a street of houses. Each house has an address (0x1000, 0x1004, etc.) and
                            contains a value. A pointer is a slip of paper with a house address written on it.
                            The <code>&</code> operator gives you the address of a house. The <code>*</code> operator
                            lets you look inside the house at that address.
                        </p>
                    </div>
                </div>

                <CodeBlock code={pointerBasicsCode} language="c" title="day1_pointer_basics.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard
                            type="video"
                            title="Pointers in C"
                            author="Jacob Sorber"
                            description="Clear, practical introduction to pointers with visual memory diagrams."
                            url="https://www.youtube.com/watch?v=mw1qsMieK5c"
                        />
                        <ResourceCard
                            type="article"
                            title="C Pointers"
                            author="Tutorialspoint"
                            description="Comprehensive written guide covering pointer syntax, operators, and usage."
                            url="https://www.tutorialspoint.com/cprogramming/c_pointers.htm"
                        />
                    </div>
                </div>

                <div className="task-box">
                    <h4>✅ Today's Task</h4>
                    <ol>
                        <li>Create an <code>int x = 10;</code></li>
                        <li>Create a pointer <code>int *p</code> pointing to x</li>
                        <li>Change x by using <code>*p = 20;</code></li>
                        <li>Print x to verify it changed</li>
                        <li>Print both the address of x and the value of p — they should match!</li>
                    </ol>
                </div>
            </section>

            {/* Day 2: Tuesday */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">2</div>
                    <div className="day-title">
                        <h3>Pointer Arithmetic</h3>
                        <p>Tuesday — Moving Through Memory Like a Pro</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>The Magic of Pointer Math</h4>
                    <p>
                        When you add 1 to a pointer, it doesn't add 1 byte — it adds <code>sizeof(type)</code> bytes!
                        This is incredibly powerful because you can iterate through arrays without knowing their
                        internal memory layout.
                    </p>

                    <div className="table-wrapper">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Type</th>
                                    <th>Size</th>
                                    <th>ptr + 1 adds</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr><td>char*</td><td>1 byte</td><td>1 byte</td></tr>
                                <tr><td>int16_t*</td><td>2 bytes</td><td>2 bytes</td></tr>
                                <tr><td>int* / float*</td><td>4 bytes</td><td>4 bytes</td></tr>
                                <tr><td>double*</td><td>8 bytes</td><td>8 bytes</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <h4>Array Indexing vs Pointer Arithmetic</h4>
                    <p>
                        These expressions are <strong>equivalent</strong>:
                    </p>
                    <ul>
                        <li><code>arr[i]</code> is the same as <code>*(arr + i)</code></li>
                        <li><code>&arr[i]</code> is the same as <code>arr + i</code></li>
                    </ul>
                    <p>
                        The compiler converts array notation to pointer arithmetic anyway! Understanding this
                        helps you read low-level AI library code that often uses direct pointer manipulation.
                    </p>
                </div>

                <CodeBlock code={pointerArithmeticCode} language="c" title="day2_pointer_arithmetic.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard
                            type="video"
                            title="Pointer Arithmetic"
                            author="mycodeschool"
                            description="One of the best explanations of pointer arithmetic on YouTube. Watch multiple times!"
                            url="https://www.youtube.com/watch?v=ASVB8KAFypk"
                        />
                        <ResourceCard
                            type="article"
                            title="Pointer Arithmetic in C"
                            author="GeeksforGeeks"
                            description="Detailed examples with diagrams showing how pointer math works."
                            url="https://www.geeksforgeeks.org/pointer-arithmetics-in-c-with-examples/"
                        />
                    </div>
                </div>

                <div className="task-box">
                    <h4>✅ Today's Task</h4>
                    <ol>
                        <li>Create an array <code>int arr[] = {'{'}10, 20, 30{'}'}</code></li>
                        <li>Create a pointer <code>int *p = arr;</code></li>
                        <li>Print <code>20</code> using <code>*(p + 1)</code></li>
                        <li>Print <code>30</code> using <code>*(p + 2)</code></li>
                        <li>Verify that <code>p[1]</code> gives the same result as <code>*(p + 1)</code></li>
                    </ol>
                </div>
            </section>

            {/* Day 3: Wednesday */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">3</div>
                    <div className="day-title">
                        <h3>Arrays as Pointers</h3>
                        <p>Wednesday — The Array-Pointer Duality</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>The Fundamental Truth</h4>
                    <p>
                        In C, an array name <strong>decays</strong> into a pointer to its first element in most
                        contexts. This means when you pass an array to a function, you're actually passing a pointer!
                    </p>

                    <div className="callout callout-warning">
                        <div className="callout-title">⚠️ Critical Implication</div>
                        <p>
                            When you modify an array inside a function, you're modifying the <strong>original</strong> array,
                            not a copy! This is both a feature (efficiency) and a danger (accidental modification).
                        </p>
                    </div>

                    <h4>Arrays vs Pointers: Not Completely Identical</h4>
                    <ul>
                        <li><code>sizeof(array)</code> gives total array size</li>
                        <li><code>sizeof(pointer)</code> gives pointer size (8 bytes on 64-bit)</li>
                        <li>Arrays cannot be reassigned; pointers can</li>
                        <li><code>&array</code> has different semantics than <code>&pointer</code></li>
                    </ul>

                    <p>
                        In function parameters, <code>int arr[]</code> and <code>int *arr</code> are <strong>identical</strong>.
                        The <code>[]</code> notation is just syntactic sugar — the compiler treats both as pointers.
                    </p>
                </div>

                <CodeBlock code={arraysAsPointersCode} language="c" title="day3_arrays_as_pointers.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard
                            type="article"
                            title="Array vs Pointer in C"
                            author="GeeksforGeeks"
                            description="Detailed comparison of arrays and pointers with key differences highlighted."
                            url="https://www.geeksforgeeks.org/difference-pointer-array-c/"
                        />
                        <ResourceCard
                            type="video"
                            title="Passing Arrays to Functions"
                            author="Neso Academy"
                            description="Clear demonstration of how arrays decay to pointers when passed to functions."
                            url="https://www.youtube.com/watch?v=CpjVucvAc3g"
                        />
                    </div>
                </div>

                <div className="task-box">
                    <h4>✅ Today's Task</h4>
                    <ol>
                        <li>Write a function <code>void sum(int *arr, int size)</code> that calculates the sum</li>
                        <li>Inside the function, also modify <code>arr[0] = 999;</code></li>
                        <li>Pass an array from main and print the sum</li>
                        <li>After the function returns, print <code>arr[0]</code> to prove it was modified!</li>
                    </ol>
                </div>
            </section>

            {/* Day 4: Thursday */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">4</div>
                    <div className="day-title">
                        <h3>Generic Pointers (void*)</h3>
                        <p>Thursday — The Universal Pointer Type</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>What is void*?</h4>
                    <p>
                        A <code>void*</code> is a pointer that can point to <strong>any type</strong> of data.
                        It's used when you need to write generic functions that work with different data types —
                        extremely common in AI libraries!
                    </p>

                    <h4>Use Cases in AI/Embedded</h4>
                    <ul>
                        <li><strong>Image buffers:</strong> Function receives <code>void*</code> — could be RGB or grayscale</li>
                        <li><strong>Model weights:</strong> Could be float32, float16, int8, etc.</li>
                        <li><strong>Memory operations:</strong> <code>memcpy</code>, <code>memset</code> use <code>void*</code></li>
                        <li><strong>Callbacks:</strong> Pass user data through <code>void*</code></li>
                    </ul>

                    <div className="callout callout-info">
                        <div className="callout-title">💡 Key Rule</div>
                        <p>
                            You cannot dereference a <code>void*</code> directly — you must cast it first!
                            The compiler doesn't know the size of data at that address:<br />
                            <code>*(void*)ptr</code> — ERROR! Size unknown<br />
                            <code>*(int*)ptr</code> — OK! Read 4 bytes as int
                        </p>
                    </div>
                </div>

                <CodeBlock code={voidPointerCode} language="c" title="day4_void_pointer.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard
                            type="video"
                            title="Void Pointers in C"
                            author="Jacob Sorber"
                            description="Excellent explanation of void pointers with practical use cases."
                            url="https://www.youtube.com/watch?v=1MTOOvcr-0A"
                        />
                        <ResourceCard
                            type="article"
                            title="void pointer in C"
                            author="GeeksforGeeks"
                            description="Comprehensive guide to void pointers with examples."
                            url="https://www.geeksforgeeks.org/void-pointer-c-cpp/"
                        />
                    </div>
                </div>

                <div className="task-box">
                    <h4>✅ Today's Task</h4>
                    <p>
                        Write a function <code>void printValue(void *ptr, int type)</code> that:
                    </p>
                    <ol>
                        <li>If <code>type == 0</code>, cast to <code>int*</code> and print the int</li>
                        <li>If <code>type == 1</code>, cast to <code>float*</code> and print the float</li>
                        <li>Test it with both integer and float variables</li>
                    </ol>
                </div>
            </section>

            {/* Day 5: Friday */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number">5</div>
                    <div className="day-title">
                        <h3>Function Pointers</h3>
                        <p>Friday — The Key to Callbacks and Flexible Code</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>What Are Function Pointers?</h4>
                    <p>
                        Just like data lives at memory addresses, <strong>functions</strong> also live at addresses!
                        A function pointer stores the address of a function, allowing you to call different functions
                        through the same pointer variable.
                    </p>

                    <h4>The Callback Pattern</h4>
                    <p>
                        In embedded AI, you often don't wait for operations to complete. Instead, you register
                        a <strong>callback function</strong> that gets called when the operation finishes.
                        This is how interrupt handlers, AI inference completion handlers, and event systems work.
                    </p>

                    <div className="syntax-box">
                        <h5>Function Pointer Syntax</h5>
                        <code>return_type (*pointer_name)(param_types);</code>
                        <p>Examples:</p>
                        <ul>
                            <li><code>int (*op)(int, int);</code> — pointer to function taking 2 ints, returning int</li>
                            <li><code>void (*callback)(void);</code> — pointer to function taking nothing, returning nothing</li>
                            <li><code>void (*handler)(uint8_t*, size_t);</code> — buffer processing callback</li>
                        </ul>
                    </div>
                </div>

                <CodeBlock code={functionPointerCode} language="c" title="day5_function_pointers.c" />

                <div className="content-block">
                    <h4>📚 Today's Resources</h4>
                    <div className="resources-grid">
                        <ResourceCard
                            type="video"
                            title="Function Pointers in C"
                            author="Jacob Sorber"
                            description="Clear explanation of function pointers with practical callback examples."
                            url="https://www.youtube.com/watch?v=ynxj6bDn-CE"
                        />
                        <ResourceCard
                            type="article"
                            title="Function Pointer in C"
                            author="GeeksforGeeks"
                            description="Comprehensive guide to function pointers with syntax and examples."
                            url="https://www.geeksforgeeks.org/function-pointer-in-c/"
                        />
                    </div>
                </div>

                <div className="task-box">
                    <h4>✅ Today's Task</h4>
                    <ol>
                        <li>Declare a function pointer: <code>int (*operation)(int, int);</code></li>
                        <li>Create two functions: <code>add(int a, int b)</code> and <code>multiply(int a, int b)</code></li>
                        <li>Point <code>operation</code> to <code>add</code> and call <code>operation(5, 3)</code></li>
                        <li>Point <code>operation</code> to <code>multiply</code> and call again</li>
                        <li>BONUS: Create an array of function pointers!</li>
                    </ol>
                </div>
            </section>

            {/* Day 6: Saturday — Project */}
            <section className="day-section project-day animate-fade-in">
                <div className="day-header">
                    <div className="day-number project">6</div>
                    <div className="day-title">
                        <h3>Weekly Project: Audio Buffer Manager</h3>
                        <p>Saturday — Build a Circular Buffer for Streaming AI</p>
                    </div>
                </div>

                <div className="project-card">
                    <h4>🎤 The Challenge: Real-Time Audio Processing</h4>
                    <p>
                        You're building a voice assistant. The microphone continuously produces audio samples,
                        while the AI model continuously consumes them. You need a buffer that can handle this
                        producer-consumer pattern <strong>without</strong> wasting memory or losing data.
                    </p>

                    <div className="callout callout-info">
                        <div className="callout-title">💡 Why Circular Buffers?</div>
                        <p>
                            A circular buffer (ring buffer) reuses the same memory by wrapping around when it
                            reaches the end. This is essential for embedded systems where you can't allocate
                            new memory during runtime!
                        </p>
                    </div>

                    <div className="project-specs">
                        <div className="spec-card">
                            <h5>Buffer Requirements</h5>
                            <ul>
                                <li>Create <code>int16_t audio_buffer[1024]</code></li>
                                <li>Track with <code>*write_ptr</code> and <code>*read_ptr</code></li>
                                <li>Pointers must wrap around at buffer end</li>
                                <li>Track available samples count</li>
                            </ul>
                        </div>

                        <div className="spec-card">
                            <h5>Required Functions</h5>
                            <ul>
                                <li><code>buffer_init()</code> — Initialize pointers</li>
                                <li><code>buffer_write(sample)</code> — Add sample</li>
                                <li><code>buffer_read(&sample)</code> — Consume sample</li>
                                <li><code>buffer_status()</code> — Print stats</li>
                            </ul>
                        </div>

                        <div className="spec-card">
                            <h5>Bonus Challenges</h5>
                            <ul>
                                <li>Block read/write functions</li>
                                <li>Overflow/underflow detection</li>
                                <li>Calculate audio RMS (volume)</li>
                                <li>Visualize buffer state</li>
                            </ul>
                        </div>
                    </div>

                    <div className="diagram-box">
                        <h5>Circular Buffer Visualization</h5>
                        <pre>{`
Memory: [0][1][2][3][4][5][6][7]...[1022][1023]
              ^write         ^read
                   
After wrapping:
Memory: [0][1][2][3][4][5][6][7]...[1022][1023]
         ^read     ^write
                   
New data overwrites old consumed data!
            `}</pre>
                    </div>
                </div>

                <CodeBlock code={projectCode} language="c" title="audio_buffer_manager.c" />
            </section>

            {/* Day 7: Sunday */}
            <section className="day-section animate-fade-in">
                <div className="day-header">
                    <div className="day-number rest">7</div>
                    <div className="day-title">
                        <h3>Review & Debug</h3>
                        <p>Sunday — Master the Errors You'll See Forever</p>
                    </div>
                </div>

                <div className="content-block">
                    <h4>📝 Week 2 Review Checklist</h4>
                    <ul className="review-list">
                        <li>☐ I understand the difference between <code>&</code> and <code>*</code></li>
                        <li>☐ I can declare and use pointers to different types</li>
                        <li>☐ I understand pointer arithmetic and why <code>p + 1</code> adds <code>sizeof(type)</code> bytes</li>
                        <li>☐ I know that arrays decay to pointers when passed to functions</li>
                        <li>☐ I can use <code>void*</code> for generic data handling</li>
                        <li>☐ I can declare and use function pointers for callbacks</li>
                        <li>☐ I completed the circular buffer project</li>
                    </ul>

                    <h4>🐛 Common Pointer Bugs to Recognize</h4>
                    <div className="bug-grid">
                        <div className="bug-card">
                            <h5>Segmentation Fault</h5>
                            <p>Dereferencing NULL or invalid pointer</p>
                            <code>int *p = NULL; *p = 5; // CRASH!</code>
                        </div>
                        <div className="bug-card">
                            <h5>Dangling Pointer</h5>
                            <p>Using pointer after memory is freed</p>
                            <code>free(p); *p = 5; // UNDEFINED!</code>
                        </div>
                        <div className="bug-card">
                            <h5>Buffer Overflow</h5>
                            <p>Writing past array bounds</p>
                            <code>int arr[5]; arr[10] = 1; // DANGER!</code>
                        </div>
                        <div className="bug-card">
                            <h5>Uninitialized Pointer</h5>
                            <p>Using pointer before assignment</p>
                            <code>int *p; *p = 5; // RANDOM ADDRESS!</code>
                        </div>
                    </div>

                    <div className="callout callout-success">
                        <div className="callout-title">🎉 Congratulations!</div>
                        <p>
                            You've completed the hardest week! Pointers are notoriously difficult, but you now
                            understand why they're essential. In embedded AI, you'll use pointers constantly to
                            efficiently pass buffers, model weights, and inference results. Take a well-deserved rest!
                        </p>
                    </div>
                </div>
            </section>

            {/* Week Summary */}
            <section className="week-summary glass-card animate-fade-in">
                <h3>📊 Week 2 Summary</h3>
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
                        <span className="summary-number">∞</span>
                        <span>Bugs Fixed</span>
                    </div>
                </div>

                <h4 style={{ marginTop: 'var(--space-xl)' }}>📚 Recommended Deep Dives</h4>
                <div className="resources-grid">
                    <ResourceCard
                        type="book"
                        title="Expert C Programming: Deep C Secrets"
                        author="Peter van der Linden"
                        description="The classic book on understanding C at a deep level. Chapter on pointers is legendary."
                        url="https://www.amazon.com/Expert-Programming-Deep-Secrets-ebook/dp/B00E0LASCU"
                    />
                    <ResourceCard
                        type="book"
                        title="Pointers on C"
                        author="Kenneth Reek"
                        description="Entire book dedicated to mastering pointers. If you want to go deep, this is it."
                        url="https://www.amazon.com/Pointers-C-Kenneth-Reek/dp/0673999866"
                    />
                </div>

                <div className="nav-buttons" style={{ marginTop: 'var(--space-xl)', display: 'flex', gap: 'var(--space-md)', justifyContent: 'center' }}>
                    <Link to="/phase1/week1" className="btn btn-secondary">← Week 1: Bitwise</Link>
                    <Link to="/phase1/week3" className="btn btn-secondary" >Week 3: Structs →</Link>
                </div>
            </section>
        </main>
    )
}

export default Week2
