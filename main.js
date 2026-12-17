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
    for (let x = 20; x < 44; x++) {
    chip8.display[16 * 64 + x] = 1;
}

renderDisplay();