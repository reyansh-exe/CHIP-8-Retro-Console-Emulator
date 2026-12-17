# CHIP-8 Retro Console Emulator

A browser-based CHIP-8 emulator I built from scratch using plain HTML, CSS, and JavaScript. No frameworks or libraries — just vanilla JS running the classic 1970s CHIP-8 architecture right in the browser.

**Live Demo:** https://reyansh-exe.github.io/CHIP-8-Retro-Console-Emulator/

---

## What it does

- **64×32 Display:** Runs on an HTML5 canvas with classic monochrome pixel rendering and XOR sprite drawing.
- **Full CHIP-8 Core:** 4KB of memory, 16 registers (`V0`–`VF`), 16-level stack, built-in fontset, and 60Hz delay/sound timers.
- **Simple Debugger:** Pause, resume, step through instructions one by one, reset, and watch the `PC` (Program Counter) and `I` (Index Register) update live.
- **Keyboard Controls:** Maps the old 16-key hex keypad to a normal QWERTY keyboard.
- **Included ROMs:** Comes with a bunch of classic `.ch8` games and demos in the [`Roms/`](./Roms) folder so you can test it right away.

---

## How to run & play

1. Open the [live demo](https://reyansh-exe.github.io/CHIP-8-Retro-Console-Emulator/) (or just clone the repo and open `index.html` in your browser).
2. Click **load .ch8 rom** at the top.
3. Pick any `.ch8` file from the `Roms/` folder (like Tetris or Pong).
4. Use your keyboard to play, and hit **Pause**, **Step**, or **Reset** whenever you want to see what's happening under the hood.

---

## Controls

The original CHIP-8 used a 16-key hexadecimal keypad (`0`–`F`). Here's how it maps to your keyboard:

| CHIP-8 Keypad | Keyboard |
| :---: | :---: |
| `1` `2` `3` `C` | `1` `2` `3` `4` |
| `4` `5` `6` `D` | `Q` `W` `E` `R` |
| `7` `8` `9` `E` | `A` `S` `D` `F` |
| `A` `0` `B` `F` | `Z` `X` `C` `V` |

---

## Files

```text
CHIP-8-Retro-Console-Emulator/
├── Roms/         # Sample .ch8 games and demos
├── chip8.js      # CPU, memory, fontset, and opcode decoder
├── index.html    # UI and canvas layout
├── main.js       # Main loop, keyboard input, and debugger controls
├── style.css     # Dark-mode styling
└── README.md

🙏 Credits
Sample .ch8 ROMs in /Roms are sourced from kripod/chip8-roms.