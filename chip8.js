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
        if (opcode=== 0x00e0){
            this.display.fill(0);
        } else if (opcode === 0x00ee) {
            this.sp--;
            this.pc = this.stack[this.sp];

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
            case 0x3000:
                if (this.V[x] === nn) this.pc += 2;
                break;
            case 0x7000:
                    this.V[x] = (this.V[x] + nn) & 0xff;
                    break;
            case 0x4000:
                if(this.V[x] !== nn) this.pc += 2;
                break;
            case 0x5000:
                    if (this.V[x] === this.V[y]) this.pc += 2;
                    break;
            case 0x9000:
                if (this.V[x] !== this.V[y]) this.pc += 2;
                break;
            case 0x2000:
                this.stack[this.sp] = this.pc;
                this.sp++;
                this.pc = nnn;
                break;
            case 0x8000:
                switch (n) {
                    case 0x0: this.V[x] = this.V[y]; break;
                    case 0x1: this.V[x] |= this.V[y]; break;
                    case 0x2: this.V[x] &= this.V[y]; break;
                    case 0x3: this.V[x] ^= this.V[y]; break;
                    case 0x4: {
                        const sum = this.V[x] + this.V[y];
                        this.V[0xf] = sum > oxFF ? 1 : 0;
                        this.V[x] = sum & oxFF;
                        break;
                    }
                    case 0x5:
                        this.V[0xF] = this.V[x] >= this.V[y] ? 1 : 0;
                        this.V[x] = (this.V[x] - this.V[y]) & 0xFF;
                        break;
                    case 0x6:
                        this.V[0xF] = this.V[x] & 0x1;
                        this.V[x] >>= 1;
                        break;
                    case 0x7:
                        this.V[0xF] = this.V[y] >= this.V[x] ? 1 : 0;
                        this.V[x] = (this.V[y] - this.V[x]) & 0xFF;
                        break;
                    case 0x8:
                        this.V[0xF] = (this.V[x] & 0x80) >> 7;
                        this.V[x] = (this.V[x] << 1) & 0xFF;
                        break;

                }
                break;
            case 0xA000:
                this.I = nnn;
                break;

            case 0xB000:
                this.pc = nnn + this.V[0];
                break;

            case 0xC000:
                this.V[x] = Math.floor(Math.random() * 256) & nn;
                break;
                
            case 0xE000:
                if(nn === 0x9E && this.keys[this.V[x]]) this.pc += 2;
                if(nn === 0xA1 && !this.keys[this.V[x]]) this.pc += 2;
                break;

            case 0xF000:
                switch (nn) {
                    case 0x07: this.V[x] = this.delayTimer; break;
                        case 0x0A: {
                            const keyIndex = this.keys.indexOf(1);
                            if (keyIndex === -1) {
                                this.pc -= 2;
                            } else {
                                this.V[x] = keyIndex;
                            }
                            break;
                        }
                        case 0x15: this.delayTimer = this.V[x]; break;
                        case 0x18: this.soundTimer = this.V[x]; break;
                        case 0x1E: this.I = (this.I + this.V[x]) & 0xFFFF; break;
                        case 0x29: this.I = (this.V[x] & 0x0F) * 5; break;
                        case 0x33:
                            this.memory[this.I] = Math.floor(this.V[x] / 100);
                            this.memory[this.I + 1] = Math.floor((this.V[x] % 100) / 10);
                            this.memory[this.I + 2] = this.V[x] % 10;
                            break;
                        case 0x55:
                            for (let r = 0; r <= x; r++) this.memory[this.I + r] = this.V[r];
                            break;
                        case 0x65:
                            for (let r = 0; r <= x; r++) this.V[r] = this.memory[this.I + r];
                            break;
                }
                break;
        }
    }
}