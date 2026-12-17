const canvas= document.getElementById('screen');
const ctx = canvas.getContext('2d');
const chip8 = new Chip8();

    function renderDisplay() {
        ctx.fillStyle = '#050807';
        ctx.fillRect(0, 0, 64, 32);
        
        ctx.fillStyle = '#39ff14';
        for (let y = 0; y< 32; y++){
            for (let x = 0; x < 64; x++) {
                const index = y * 64 + x;
                if (chip8.display[index] === 1) {
                    ctx.fillRect(x, y, 1, 1);
                }
            }
        }
    }
  const pcEl = document.getElementById('reg-pc');
  const iEl = document.getElementById('reg-i');
  let currentRom = null;

  function updateUI() {
    renderDisplay();
    pcEl.textContent = '0x' + chip8.pc.toString(16).toUpperCase().padStart(3, '0');
    iEl.textContent = '0x' + chip8.I.toString(16).toUpperCase().padStart(3, '0');
  }

  function resetEmulator() {
    chip8.memory.fill(0);
    chip8.V.fill(0);
    chip8.I = 0;
    chip8.pc = 0x200;
    chip8.stack.fill(0);
    chip8.sp = 0;
    chip8.delayTimer = 0;
    chip8.soundTimer = 0;
    chip8.display.fill(0);
    if(currentRom) chip8.loadRom(currentRom);
    updateUI();
  }
document.getElementById('rom-input').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if(!file) return;
    currentRom = new Uint8Array(await file.arrayBuffer());
    resetEmulator();
});

document.getElementById('btn-step').addEventListener('click', () => {
    chip8.cycle();
    updateUI();
});

document.getElementById('btn-reset').addEventListener('click', resetEmulator);

resetEmulator();

let isRunning = false;
const playBtn = document.getElementById('btn-play');

playBtn.addEventListener('click', () => {
    isRunning = !isRunning;
    playBtn.textContent = isRunning ? 'pause' : 'play';
});

const KEYMAP = {
    Digit1: 0x1, Digit2: 0x2, Digit3: 0x3, Digit4: 0xC,
    KeyQ:   0x4, KeyW:   0x5, KeyE:   0x6, KeyR:   0xD,
    KeyA:   0x7, KeyS:   0x8, KeyD:   0x9, KeyF:   0xE,
    KeyZ:   0xA, KeyX:   0x0, KeyC:   0xB, KeyV:   0xF
};

window.addEventListener('keydown', (e) => {
    if (e.code in KEYMAP) chip8.keys[KEYMAP[e.code]] = 1;
});

window.addEventListener('keyup', (e) => {
    if (e.code in KEYMAP) chip8.keys[KEYMAP[e.code]] = 0;
});

function gameLoop() {
    if (isRunning) {
        for (let i = 0; i < 10; i++) {
            chip8.cycle();
        }
        if (chip8.delayTimer > 0) chip8.delayTimer--;
        if (chip8.soundTimer > 0) chip8.soundTimer--;
        updateUI();
    }
    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
