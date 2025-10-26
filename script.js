// Global state
let pyodide = null;
let lines = [];
let lineColors = [];
let delays = [];
let currentIndex = 0;
let timingStartTime = null;
let isTiming = false;

// Sample lyrics
const sampleLyrics = `Maybe it's 6:45
Maybe I'm barely alive
Maybe you've taken my stuff for the last time, yeah
Maybe I know that I'm drunk
Maybe I know you're the one
Maybe you thinking it's better if you drive

Oh, 'cause girls like you run 'round with guys like me
'Til sun down when I come through
I need a girl like you, yeah`;

// DOM elements - will be initialized after DOM is loaded
let lyricsInput, splitBtn, loadSampleBtn, colorsSection, colorPickers, randomizeBtn, resetColorsBtn;
let timingSection, startTimingBtn, nextLineBtn, resetTimingBtn, timingStatus;
let previewSection, previewBtn, downloadBtn, terminalOutput;

// Initialize DOM elements
function initDOMElements() {
    lyricsInput = document.getElementById('lyrics-input');
    splitBtn = document.getElementById('split-btn');
    loadSampleBtn = document.getElementById('load-sample');
    colorsSection = document.getElementById('colors-section');
    colorPickers = document.getElementById('color-pickers');
    randomizeBtn = document.getElementById('randomize-btn');
    resetColorsBtn = document.getElementById('reset-colors-btn');
    timingSection = document.getElementById('timing-section');
    startTimingBtn = document.getElementById('start-timing-btn');
    nextLineBtn = document.getElementById('next-line-btn');
    resetTimingBtn = document.getElementById('reset-timing-btn');
    timingStatus = document.getElementById('timing-status');
    previewSection = document.getElementById('preview-section');
    previewBtn = document.getElementById('preview-btn');
    downloadBtn = document.getElementById('download-btn');
    terminalOutput = document.getElementById('terminal-output');
    
    console.log('DOM elements initialized:');
    console.log('- lyricsInput:', lyricsInput);
    console.log('- splitBtn:', splitBtn);
    console.log('- loadSampleBtn:', loadSampleBtn);
}

// Initialize Pyodide (with fallback)
async function initPyodide() {
    try {
        console.log('Loading Pyodide...');
        pyodide = await loadPyodide();
        // Try to load colorama, but don't fail if it's not available
        try {
            await pyodide.loadPackage(['colorama']);
            console.log('Colorama loaded successfully!');
        } catch (coloramaError) {
            console.log('Colorama not available, using basic colors');
        }
        console.log('Pyodide loaded successfully!');
        return true;
    } catch (error) {
        console.error('Failed to load Pyodide:', error);
        console.log('Continuing with JavaScript-only mode...');
        return false;
    }
}

// Initialize the app
async function init() {
    console.log('Initializing app...');
    
    // Initialize DOM elements first
    initDOMElements();
    
    // Try to load Pyodide, but don't block if it fails
    const pyodideLoaded = await initPyodide();
    
    // Set up event listeners regardless of Pyodide status
    setupEventListeners();
    
    // Show initial state
    updateUI();
    
    if (pyodideLoaded) {
        printToTerminal('✅ Python runtime loaded successfully!');
    } else {
        printToTerminal('⚠️ Running in JavaScript-only mode. Preview will use JS animations.');
    }
}

// Set up all event listeners
function setupEventListeners() {
    console.log('Setting up event listeners...');
    console.log('Split button:', splitBtn);
    
    if (splitBtn) {
        splitBtn.addEventListener('click', splitLyrics);
        console.log('Split button listener added');
    } else {
        console.error('Split button not found!');
    }
    
    if (loadSampleBtn) {
        loadSampleBtn.addEventListener('click', loadSample);
        console.log('Load sample button listener added');
    }
    
    if (randomizeBtn) {
        randomizeBtn.addEventListener('click', randomizeColors);
    }
    
    if (resetColorsBtn) {
        resetColorsBtn.addEventListener('click', resetColors);
    }
    
    if (startTimingBtn) {
        startTimingBtn.addEventListener('click', startTiming);
    }
    
    if (nextLineBtn) {
        nextLineBtn.addEventListener('click', nextLine);
    }
    
    if (resetTimingBtn) {
        resetTimingBtn.addEventListener('click', resetTiming);
    }
    
    if (previewBtn) {
        previewBtn.addEventListener('click', previewAnimation);
    }
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadPythonFile);
    }
    
    console.log('Event listeners setup complete');
}

// Split lyrics into lines
function splitLyrics() {
    console.log('Split lyrics clicked!');
    const text = lyricsInput.value.trim();
    console.log('Text length:', text.length);
    
    if (!text) {
        alert('Please paste some lyrics first!');
        return;
    }
    
    lines = text.split(/\n+/).filter(line => line.trim());
    console.log('Lines found:', lines.length);
    
    if (lines.length === 0) {
        alert('No valid lines found. Please check your lyrics.');
        return;
    }
    
    // Initialize colors with random values
    lineColors = lines.map(() => generateRandomColor());
    delays = new Array(lines.length).fill(0);
    currentIndex = 0;
    
    // Show color section
    colorsSection.style.display = 'block';
    renderColorPickers();
    
    // Show timing section
    timingSection.style.display = 'block';
    
    updateUI();
    printToTerminal(`✅ Split into ${lines.length} lines. Customize colors and start timing!`);
}

// Load sample lyrics
function loadSample() {
    lyricsInput.value = sampleLyrics;
    splitLyrics();
}

// Generate random color
function generateRandomColor() {
    const colors = [
        '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57',
        '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#ff9f43',
        '#ee5a24', '#0984e3', '#6c5ce7', '#a29bfe', '#fd79a8'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Render color pickers
function renderColorPickers() {
    colorPickers.innerHTML = '';
    
    lines.forEach((line, index) => {
const div = document.createElement('div');
div.className = 'color-item';
        
const label = document.createElement('label');
        label.textContent = `Line ${index + 1}`;
        
const input = document.createElement('input');
input.type = 'color';
        input.value = lineColors[index];
        input.addEventListener('input', (e) => {
            lineColors[index] = e.target.value;
        });
        
        const preview = document.createElement('span');
        preview.textContent = line.substring(0, 30) + (line.length > 30 ? '...' : '');
        preview.style.fontSize = '0.8rem';
        preview.style.color = '#787774';
        preview.style.marginLeft = '0.5rem';
        
div.appendChild(label);
div.appendChild(input);
        div.appendChild(preview);
        colorPickers.appendChild(div);
    });
}

// Randomize all colors
function randomizeColors() {
    lineColors = lineColors.map(() => generateRandomColor());
    renderColorPickers();
    printToTerminal('🎨 Colors randomized!');
}

// Reset colors to default
function resetColors() {
    lineColors = lines.map(() => '#2383e2');
    renderColorPickers();
    printToTerminal('🔄 Colors reset to default');
}

// Start timing
function startTiming() {
    isTiming = true;
    timingStartTime = Date.now();
currentIndex = 0;
    delays = [];
    
    startTimingBtn.disabled = true;
    nextLineBtn.disabled = false;
    
    // Show the first line
    updateCurrentLineDisplay();
    
    updateTimingStatus(`Recording timing... Click "Next Line" for each line as you listen to your music.`);
    printToTerminal('⏱️ Timing started! Click "Next Line" as you listen to your music.');
}

// Next line during timing
function nextLine() {
    if (!isTiming) return;
    
    const currentTime = Date.now();
    const delay = currentIndex === 0 ? 0 : (currentTime - timingStartTime) / 1000;
    
    if (currentIndex > 0) {
        delays.push(delay);
    }
    
currentIndex++;
    
    if (currentIndex >= lines.length) {
        // Finished timing
        isTiming = false;
        nextLineBtn.disabled = true;
        startTimingBtn.disabled = false;
        
        // Hide current line display
        hideCurrentLineDisplay();
        
        // Show preview section
        previewSection.style.display = 'block';
        
        updateTimingStatus(`✅ Timing complete! ${lines.length} lines recorded.`);
        printToTerminal(`🎵 Timing complete! You can now preview or download your karaoke.`);
} else {
        // Update the current line display
        updateCurrentLineDisplay();
        updateTimingStatus(`Line ${currentIndex + 1} of ${lines.length} - Click "Next Line" when this line should appear.`);
    }
}

// Reset timing
function resetTiming() {
    isTiming = false;
    currentIndex = 0;
    delays = [];
    timingStartTime = null;
    
    startTimingBtn.disabled = false;
    nextLineBtn.disabled = true;
    
    // Hide current line display
    hideCurrentLineDisplay();
    
    updateTimingStatus('Ready to start timing...');
    printToTerminal('🔄 Timing reset');
}

// Update timing status
function updateTimingStatus(message) {
    timingStatus.innerHTML = `<p>${message}</p>`;
}

// Update current line display
function updateCurrentLineDisplay() {
    if (currentIndex < lines.length) {
        const currentLine = lines[currentIndex];
        const currentColor = lineColors[currentIndex];
        
        // Create or update the current line display
        let lineDisplay = document.getElementById('current-line-display');
        if (!lineDisplay) {
            lineDisplay = document.createElement('div');
            lineDisplay.id = 'current-line-display';
            lineDisplay.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: #1a1a1a;
                color: #00ff00;
                padding: 1.5rem;
                border-radius: 12px;
                border: 2px solid #333;
                font-family: 'JetBrains Mono', monospace;
                font-size: 1rem;
                text-align: left;
                z-index: 1000;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
                max-width: 400px;
                word-wrap: break-word;
                backdrop-filter: blur(10px);
            `;
            document.body.appendChild(lineDisplay);
        }
        
        lineDisplay.innerHTML = `
            <div style="color: #2383e2; font-size: 0.8rem; margin-bottom: 0.5rem; font-weight: 600;">
                📍 Line ${currentIndex + 1} of ${lines.length}
            </div>
            <div style="color: ${currentColor}; font-weight: bold; line-height: 1.3; margin-bottom: 0.5rem; font-size: 0.95rem;">
                "${currentLine}"
            </div>
            <div style="color: #787774; font-size: 0.75rem; opacity: 0.8;">
                ⏭️ Click "Next Line" when this appears
            </div>
        `;
    }
}

// Hide current line display
function hideCurrentLineDisplay() {
    const lineDisplay = document.getElementById('current-line-display');
    if (lineDisplay) {
        lineDisplay.remove();
    }
}

// Preview animation using Pyodide or JavaScript fallback
async function previewAnimation() {
    console.log('Preview animation clicked');
    console.log('Terminal element found:', terminalOutput);
    
    if (!terminalOutput) {
        console.error('Terminal element not found!');
        alert('Terminal element not found. Please refresh the page.');
        return;
    }
    
    terminalOutput.textContent = '';
    printToTerminal('🎬 Starting preview...');
    
    // Check if we have lines to preview
    if (lines.length === 0) {
        printToTerminal('❌ No lines to preview. Please split lyrics first.');
        return;
    }
    
    // Always use JavaScript fallback for better visual display
    console.log('Using JavaScript animation for better visual display');
    await previewWithJavaScript();
}

// JavaScript fallback preview
async function previewWithJavaScript() {
    console.log('Starting JavaScript preview with', lines.length, 'lines');
    console.log('Terminal element:', terminalOutput);
    const currentDelays = delays.length > 0 ? delays : new Array(lines.length).fill(0.5);
    
    // Test if terminal is visible and working
    terminalOutput.textContent = 'TEST: Terminal is working!';
    console.log('Test content added:', terminalOutput.textContent);
    await sleep(1000);
    
    // Clear terminal first
    terminalOutput.textContent = '';
    console.log('Terminal cleared');
    
    // Print header
    terminalOutput.textContent += '🎵 Karaoke Python Playground 🎵\n\n';
    console.log('Header added:', terminalOutput.textContent);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
    await sleep(1200);
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const color = lineColors[i];
        
        console.log(`Animating line ${i + 1}:`, line);
        
        // Print line character by character with color
        for (let j = 0; j < line.length; j++) {
            terminalOutput.textContent += line[j];
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
            await sleep(60); // 60ms per character
        }
        
        terminalOutput.textContent += '\n';
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
        console.log('Line completed, current content length:', terminalOutput.textContent.length);
        
        // Wait for the delay
        if (i < currentDelays.length) {
            console.log(`Waiting ${currentDelays[i]}s before next line`);
            await sleep(currentDelays[i] * 1000);
        }
    }
    
    terminalOutput.textContent += '\n✅ Preview complete!';
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
    console.log('Preview completed, final content:', terminalOutput.textContent);
}

// Convert hex color to terminal color
function hexToTerminalColor(hex) {
    // Simple mapping of hex colors to terminal colors
    const colorMap = {
        '#ff6b6b': '🔴', '#4ecdc4': '🔵', '#45b7d1': '🔵', '#96ceb4': '🟢',
        '#feca57': '🟡', '#ff9ff3': '🟣', '#54a0ff': '🔵', '#5f27cd': '🟣',
        '#00d2d3': '🔵', '#ff9f43': '🟠', '#ee5a24': '🔴', '#0984e3': '🔵',
        '#6c5ce7': '🟣', '#a29bfe': '🟣', '#fd79a8': '🩷', '#2383e2': '🔵'
    };
    return colorMap[hex] || '⚪';
}

// Sleep function for delays
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Generate Python code
function generatePythonCode() {
    const delaysStr = delays.length > 0 ? JSON.stringify(delays) : JSON.stringify(new Array(lines.length).fill(0.5));
    
    // Create ANSI color codes for terminal colors
    const ansiColors = [
        '\\033[91m',  // Red
        '\\033[92m',  // Green
        '\\033[93m',  // Yellow
        '\\033[94m',  // Blue
        '\\033[95m',  // Magenta
        '\\033[96m',  // Cyan
        '\\033[31m',  // Dark Red
        '\\033[32m',  // Dark Green
        '\\033[33m',  // Dark Yellow
        '\\033[34m',  // Dark Blue
        '\\033[35m',  // Dark Magenta
        '\\033[36m',  // Dark Cyan
        '\\033[37m'   // White
    ];
    
    const colorMapping = lineColors.map((color, index) => {
        return ansiColors[index % ansiColors.length];
    });
    
    return `
import time
import sys

def print_lyrics():
    lyrics = ${JSON.stringify(lines, null, 2)}
    delays = ${delaysStr}
    colors = [${colorMapping.map(c => `"${c}"`).join(', ')}]
    
    # ANSI color codes
    RESET = "\\033[0m"
    MAGENTA = "\\033[95m"
    
    print(MAGENTA + "\\n🎵 Karaoke Python Playground 🎵\\n" + RESET)
    time.sleep(1.2)
    
    for i, line in enumerate(lyrics):
        color = colors[i % len(colors)]
        # Print line character by character
        for char in line:
            sys.stdout.write(color + char + RESET)
            sys.stdout.flush()
            time.sleep(0.06)
        print()
        if i < len(delays):
            time.sleep(delays[i])

print_lyrics()
`;
}

// Download Python file
function downloadPythonFile() {
    const pythonCode = generatePythonCode();
    
    const blob = new Blob([pythonCode], { type: 'text/x-python' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
    a.download = 'karaoke_lyrics.py';
    document.body.appendChild(a);
a.click();
    document.body.removeChild(a);
URL.revokeObjectURL(url);
    
    printToTerminal('💾 Python file downloaded!');
}

// Print to terminal
function printToTerminal(message, color = '#00ff00') {
    const timestamp = new Date().toLocaleTimeString();
    const line = `[${timestamp}] ${message}\n`;
    terminalOutput.textContent += line;
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

// Update UI state
function updateUI() {
    // Update button states based on current state
    if (lines.length === 0) {
        splitBtn.disabled = false;
    }
}

// Start the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);