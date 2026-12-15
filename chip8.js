class Chip8{
    constructor(){
    this.memory = new Uint8Array(4096);
    this.V = new Uint8Array(16);
    this.I = 0;
    this.pc = 0x200;
    this.stack = new Uint16Array(16);
    this.sp = 0;
    this.delayTimer = 0;
    this.soundTimer = 0;
    this.display = new Uint8Array(64 * 32);
    this.keys = new Uint8Array(16);
    }

    loadRom(rombytes) {
        for (let i = 0; i < rombytes.length; i++) {
            this.memory[0x200 + i] = rombytes[i];
        }
    }

cycle() {
    
    const opcode = (this.memory[this.pc] << 8) | this.memory[this.pc + 1];
    this.pc += 2;

    const x = (opcode & 0x0f00) >>8;
    const y = (opcode & 0x00f0) >>4
    const n = opcode & 0x00F;
    const nn = opcode & 0x00FF
    const nnn = opcode & 0x0FFF;

switch(opcode&0xF000) {
    case 0x0000:
    if (opcode === 0x00E0) {
        this.display.fill(0);
    }
    break;

    case 0x1000:
        this.pc =nnn;
        break;

    case 0x6000:
        this.V[x] = nn;
        break;

    case 0xD000: {
        const startX = this.V[x] % 64;
        const startY = this.V[y] % 32;
        this.V[0xF] = 0;

        for(let row = 0; row <n; row++){
            const spriteByte = this.memory[this.I + row];
            for (let col = 0; col < 8; col++){
                if ((spriteByte & (0x80 >>col)) !== 0) {
                    const px = (startX + col) % 64;
                    const py = (startY + row) % 32;
                    const index = py * 64 +px;

                    if(this.display[index] ===1) {
                        this.V[0xF] = 1;
                    }
                    this.display[index]^=1;

                  }
                    }
                }
                break;
            }
        }
    }
}