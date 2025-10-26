# 🎵 Karaoke Python Playground

An interactive, browser-based "Karaoke Python Playground" where users can upload lyrics, assign custom colors, record timing, and generate Python scripts that animate lyrics in a terminal-style display.

## ✨ Features

- **📝 Upload or Paste Lyrics**: Simple textarea for lyrics input with sample lyrics included
- **🎨 Custom Color Assignment**: Per-line color pickers with randomization and reset options
- **⏱️ Timing Recording**: Click "Next Line" as you listen to music to record precise timing
- **🖥️ Live Preview**: See your karaoke animation in a terminal-style preview using Pyodide
- **💾 Python File Download**: Download a complete Python script with your timing and colors
- **🌐 100% Browser-Based**: No installs, no setup, no accounts needed

## 🚀 How to Use

1. **Load the App**: Open `index.html` in your browser
2. **Add Lyrics**: Paste your lyrics or click "Load Sample" for demo content
3. **Split Lyrics**: Click "Split Lyrics" to process your text into lines
4. **Customize Colors**: Use the color pickers to assign colors to each line
5. **Record Timing**: Click "Start Timing" then "Next Line" as you listen to your music
6. **Preview**: Click "Preview Animation" to see your karaoke in action
7. **Download**: Get your Python file to run locally

## 🧠 Technical Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend | HTML + CSS + Vanilla JS | Clean, Notion-inspired UI |
| Python Runtime | Pyodide (WebAssembly) | Run Python directly in browser |
| Styling | Inter + JetBrains Mono fonts | Modern, readable typography |
| Storage | LocalStorage (optional) | Save/load songs without accounts |
| Hosting | Static files | Deploy anywhere (GitHub Pages, Netlify, etc.) |

## 🎯 Workflow

1. **Load Page**: App initializes Pyodide Python runtime
2. **Upload/Paste Lyrics**: Users input their song lyrics
3. **Split & Color**: App splits lyrics into lines, assigns random colors
4. **Timing**: Users click "Next Line" in sync with music to record delays
5. **Preview**: Python script runs in browser showing animated lyrics
6. **Download**: Generated Python file includes all timing and color data

## 📁 File Structure

```
karaoke/
├── index.html          # Main HTML structure
├── style.css           # Notion-style CSS with terminal fonts
├── script.js           # Complete JavaScript with Pyodide integration
└── Readme.md           # This file
```

## 🎨 Generated Python Example

The app generates Python files like this:

```python
import time
import sys
from colorama import init, Fore, Style

# Initialize colorama
init(autoreset=True)

def print_lyrics():
    lyrics = [
        "Maybe it's 6:45",
        "Maybe I'm barely alive",
        "Maybe you've taken my stuff for the last time, yeah"
    ]
    
    delays = [0.7, 0.2, 0.5]
    colors = [Fore.RED, Fore.GREEN, Fore.YELLOW]
    
    print(Fore.MAGENTA + "\n🎵 Karaoke Python Playground 🎵\n" + Style.RESET_ALL)
    time.sleep(1.2)
    
    for i, line in enumerate(lyrics):
        color = colors[i % len(colors)]
        for char in line:
            sys.stdout.write(color + char + Style.RESET_ALL)
            sys.stdout.flush()
            time.sleep(0.06)
        print()
        if i < len(delays):
            time.sleep(delays[i])

print_lyrics()
```

## 🫶 Contributing

This project is open source and beginner-friendly! Perfect for:
- Learning Python in the browser
- Understanding WebAssembly (Pyodide)
- Building interactive web applications
- Creating music-synchronized visualizations

## 🌐 Deployment

Deploy anywhere that serves static files:
- GitHub Pages
- Netlify
- Vercel
- Any web server

No backend required - everything runs in the browser!