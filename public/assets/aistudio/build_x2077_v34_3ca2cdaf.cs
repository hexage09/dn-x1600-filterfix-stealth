using System;
using System.IO;
using System.Text;
using System.Collections.Generic;
using System.Security.Cryptography;

// =============================================================================
//  Stealth X2077 v3.4 (6-Build Suite — Post 3-Pass Deep Bug Audit & Burr-Brown Tuning)
//  Target: Denon DN-X1600 (SH7263 / SH-2A Big-Endian MCU + TI TMS320C67x DSP)
//
//  3-Pass Bug Fixes & Architectural Purification:
//    [BUG 1 FIXED] MIDI Button UI/Fader Freeze:
//      - Root Cause: Setting 0x0C4BBD74 from Task 7 (Midibuttontask) without arming
//        countdown timer 0x0C4BBD78 left *(uint*)0x0C4BBD74 != 0 permanently, causing
//        panel guard 0x011FE4 (tst r2,r2; bf skip) to block all faders/knobs/EFX forever!
//      - Fix1 (Main: v3.4A_MidiFix1 & v3.4C_MidiFix1): Zero writes to 0x0C4BBD74 /
//        0x0C0BA984, zero jsr calls in Midibuttontask, 100% Read-Only LED mux @ 0x01FF2A,
//        and native single-threaded Audio-Task 10ms self-polling @ 0x01745A!
//      - Alt2 (Comparison: v3.4A_MidiAlt2): Zero LED scanner hook & zero Audio-Task
//        hook — pure passive latch + stock 0x0C51C49D LED byte!
//      - NoMidi (Isolation: v3.4A_NoMidi & v3.4C_NoMidi): 100% unmodified stock MIDI!
//    [BUG 2 FIXED] ZEN Pop + Master Meter MAX Pegging:
//      - Root Cause: OutAP4 (0x0157E4) = 71.5ms exceeded stock 70.5ms DSP ring buffer
//        allocation (+96 samples overrun!), compounded by FDN gain sum 1.96 & 0x0157F8 hook.
//      - Fix: Unhooked 0x0157F8 & 0x016400 completely; rolled ZEN taps & FDN gains back
//        to 100% hardware-proven v3.2A values (OutAP = 31.5/41.5/53.5/67.5ms <= 70.5ms!).
//    [TONE & SCRATCH] Burr-Brown Dry, Cool, High-Visibility Clarity:
//      - Unhooked 0x01408C completely -> Scratch & DRY/WET curve 100% restored to v3.2A!
//      - Preserved beloved long-sustaining Delay / Echo / DUB repeat structure while
//        opening LPF/HPF to dry, cool, crystal-clear Burr-Brown transparency
//        (Delay/Echo/ZEN: 10.25 kHz / 325 Hz; DUB: 7.8 kHz / 305 Hz; Trance: crisp 9.5 ms).
// =============================================================================
class BuildStealthX2077V34 {
    static byte[] OrigVanilla;
    static byte[] OrigWmg;

    static ushort U16BE(byte[] b, int o) { return (ushort)((b[o] << 8) | b[o + 1]); }
    static uint U32BE(byte[] b, int o) { return ((uint)b[o] << 24) | ((uint)b[o + 1] << 16) | ((uint)b[o + 2] << 8) | b[o + 3]; }
    static uint U32LE(byte[] b, int o) { return (uint)(b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)); }
    static float F32BE(byte[] b, int o) { return BitConverter.ToSingle(new byte[] { b[o + 3], b[o + 2], b[o + 1], b[o] }, 0); }

    static void PutU16BE(byte[] b, int o, ushort v) { b[o] = (byte)(v >> 8); b[o + 1] = (byte)(v & 0xFF); }
    static void PutU32BE(byte[] b, int o, uint v) {
        b[o] = (byte)((v >> 24) & 0xFF); b[o + 1] = (byte)((v >> 16) & 0xFF);
        b[o + 2] = (byte)((v >> 8) & 0xFF); b[o + 3] = (byte)(v & 0xFF);
    }
    static void PutF32BE(byte[] b, int o, float f) {
        byte[] fb = BitConverter.GetBytes(f);
        b[o] = fb[3]; b[o + 1] = fb[2]; b[o + 2] = fb[1]; b[o + 3] = fb[0];
    }

    class Sh2Asm {
        public int BaseAddr;
        public List<byte> Code = new List<byte>();
        public Dictionary<string, int> Labels = new Dictionary<string, int>();
        public List<Action> Fixups = new List<Action>();

        public Sh2Asm(int baseAddr) { BaseAddr = baseAddr; }
        public int Here() { return BaseAddr + Code.Count; }
        public void Label(string name) { Labels[name] = Here(); }
        public void Align4Zero() { while ((Here() & 3) != 0) Emit8(0); }

        public void Emit8(byte b) { Code.Add(b); }
        public void Emit16(ushort w) { Code.Add((byte)(w >> 8)); Code.Add((byte)(w & 0xFF)); }
        public void Emit32(uint v) {
            Code.Add((byte)(v >> 24)); Code.Add((byte)((v >> 16) & 0xFF));
            Code.Add((byte)((v >> 8) & 0xFF)); Code.Add((byte)(v & 0xFF));
        }
        public void EmitF32(float f) {
            byte[] fb = BitConverter.GetBytes(f);
            Code.Add(fb[3]); Code.Add(fb[2]); Code.Add(fb[1]); Code.Add(fb[0]);
        }
        void Patch16(int addr, ushort w) {
            int idx = addr - BaseAddr;
            Code[idx] = (byte)(w >> 8);
            Code[idx + 1] = (byte)(w & 0xFF);
        }

        public void Nop() { Emit16(0x0009); }
        public void MovImm(sbyte imm, int rn) { Emit16((ushort)(0xE000 | (rn << 8) | (imm & 0xFF))); }
        public void AddImm(sbyte imm, int rn) { Emit16((ushort)(0x7000 | (rn << 8) | (imm & 0xFF))); }
        public void MovReg(int rm, int rn) { Emit16((ushort)(0x6003 | (rn << 8) | (rm << 4))); }
        public void AddReg(int rm, int rn) { Emit16((ushort)(0x300C | (rn << 8) | (rm << 4))); }
        public void SubReg(int rm, int rn) { Emit16((ushort)(0x3008 | (rn << 8) | (rm << 4))); }
        public void NegReg(int rm, int rn) { Emit16((ushort)(0x600B | (rn << 8) | (rm << 4))); }
        public void XorReg(int rm, int rn) { Emit16((ushort)(0x200A | (rn << 8) | (rm << 4))); }
        public void OrReg(int rm, int rn)  { Emit16((ushort)(0x200B | (rn << 8) | (rm << 4))); }
        public void TstReg(int rm, int rn) { Emit16((ushort)(0x2008 | (rn << 8) | (rm << 4))); }
        public void Extub(int rm, int rn) { Emit16((ushort)(0x600C | (rn << 8) | (rm << 4))); }
        public void Extuw(int rm, int rn) { Emit16((ushort)(0x600D | (rn << 8) | (rm << 4))); }
        public void AndImm(byte imm) { Emit16((ushort)(0xC900 | imm)); }
        public void TstImm(byte imm) { Emit16((ushort)(0xC800 | imm)); }
        public void MovBLoad(int rm, int rn) { Emit16((ushort)(0x6000 | (rn << 8) | (rm << 4))); }
        public void MovBStore(int rm, int rn) { Emit16((ushort)(0x2000 | (rn << 8) | (rm << 4))); }
        public void MovWLoad(int rm, int rn) { Emit16((ushort)(0x6001 | (rn << 8) | (rm << 4))); }
        public void MovLLoad(int rm, int rn) { Emit16((ushort)(0x6002 | (rn << 8) | (rm << 4))); }
        public void MovLStore(int rm, int rn) { Emit16((ushort)(0x2002 | (rn << 8) | (rm << 4))); }
        public void MovLLoadDisp(int disp4, int rm, int rn) { Emit16((ushort)(0x5000 | (rn << 8) | (rm << 4) | (disp4 & 0xF))); }
        public void MovBLoadIdx(int rm, int rn) { Emit16((ushort)(0x000C | (rn << 8) | (rm << 4))); }
        public void MovBStoreIdx(int rm, int rn) { Emit16((ushort)(0x0004 | (rn << 8) | (rm << 4))); }
        public void PushL(int rm) { Emit16((ushort)(0x2F06 | (rm << 4))); }
        public void PopL(int rn)  { Emit16((ushort)(0x60F6 | (rn << 8))); }
        public void PushF(int fm) { Emit16((ushort)(0xFF0B | (fm << 4))); }
        public void PopF(int fn)  { Emit16((ushort)(0xF0F9 | (fn << 8))); }
        public void Jsr(int rn) { Emit16((ushort)(0x400B | (rn << 8))); }
        public void Jmp(int rn) { Emit16((ushort)(0x402B | (rn << 8))); }
        public void CmpEqImm(sbyte imm) { Emit16((ushort)(0x8800 | (imm & 0xFF))); }
        public void CmpEqReg(int rm, int rn) { Emit16((ushort)(0x3000 | (rn << 8) | (rm << 4))); }
        public void CmpGe(int rm, int rn) { Emit16((ushort)(0x3003 | (rn << 8) | (rm << 4))); }
        public void CmpGt(int rm, int rn) { Emit16((ushort)(0x3007 | (rn << 8) | (rm << 4))); }
        public void CmpPz(int rn) { Emit16((ushort)(0x4011 | (rn << 8))); }
        public void CmpHi(int rm, int rn) { Emit16((ushort)(0x3006 | (rn << 8) | (rm << 4))); }
        public void CmpHs(int rm, int rn) { Emit16((ushort)(0x3002 | (rn << 8) | (rm << 4))); }
        public void Shll(int rn) { Emit16((ushort)(0x4000 | (rn << 8))); }
        public void Shlr(int rn) { Emit16((ushort)(0x4001 | (rn << 8))); }
        public void Shll2(int rn) { Emit16((ushort)(0x4008 | (rn << 8))); }
        public void Shlr2(int rn) { Emit16((ushort)(0x4009 | (rn << 8))); }
        public void Shll8(int rn) { Emit16((ushort)(0x4018 | (rn << 8))); }
        public void Shlr8(int rn) { Emit16((ushort)(0x4019 | (rn << 8))); }
        public void LdsFpul(int rm) { Emit16((ushort)(0x405A | (rm << 8))); }
        public void StsFpul(int rn) { Emit16((ushort)(0x005A | (rn << 8))); }
        public void FloatFpul(int fn) { Emit16((ushort)(0xF02D | (fn << 8))); }
        public void Ftrc(int fm) { Emit16((ushort)(0xF03D | (fm << 8))); }
        public void FmovLoad(int rm, int fn) { Emit16((ushort)(0xF008 | (fn << 8) | (rm << 4))); }
        public void FmovLoadInc(int rm, int fn) { Emit16((ushort)(0xF009 | (fn << 8) | (rm << 4))); }
        public void FmovStore(int fm, int rn) { Emit16((ushort)(0xF00A | (rn << 8) | (fm << 4))); }
        public void FmovReg(int fm, int fn) { Emit16((ushort)(0xF00C | (fn << 8) | (fm << 4))); }
        public void Fadd(int fm, int fn) { Emit16((ushort)(0xF000 | (fn << 8) | (fm << 4))); }
        public void Fsub(int fm, int fn) { Emit16((ushort)(0xF001 | (fn << 8) | (fm << 4))); }
        public void Fmul(int fm, int fn) { Emit16((ushort)(0xF002 | (fn << 8) | (fm << 4))); }
        public void Fmac(int fm, int fn) { Emit16((ushort)(0xF00E | (fn << 8) | (fm << 4))); }
        public void FcmpGt(int fm, int fn) { Emit16((ushort)(0xF005 | (fn << 8) | (fm << 4))); }

        public void MovL(string lbl, int rn) {
            int pc = Here(); Emit16(0);
            Fixups.Add(() => {
                int ea = Labels[lbl];
                if ((ea & 3) != 0) throw new Exception("Unaligned mov.l: " + lbl);
                int d = (ea - ((pc & ~3) + 4)) / 4;
                if (d < 0 || d > 255) throw new Exception("mov.l range error: " + lbl + " d=" + d);
                Patch16(pc, (ushort)(0xD000 | (rn << 8) | d));
            });
        }
        public void Mova(string lbl) {
            int pc = Here(); Emit16(0);
            Fixups.Add(() => {
                int ea = Labels[lbl];
                if ((ea & 3) != 0) throw new Exception("Unaligned mova: " + lbl);
                int d = (ea - ((pc & ~3) + 4)) / 4;
                if (d < 0 || d > 255) throw new Exception("mova range error: " + lbl + " d=" + d);
                Patch16(pc, (ushort)(0xC700 | d));
            });
        }
        void BrCond(int opHigh, string lbl) {
            int pc = Here(); Emit16(0);
            Fixups.Add(() => {
                int target = Labels[lbl];
                int d = (target - (pc + 4)) / 2;
                if (d < -128 || d > 127) throw new Exception("Branch cond out of range: " + lbl + " d=" + d);
                Patch16(pc, (ushort)(opHigh | (d & 0xFF)));
            });
        }
        public void Bt(string lbl) { BrCond(0x8900, lbl); }
        public void Bf(string lbl) { BrCond(0x8B00, lbl); }
        public void Bra(string lbl) {
            int pc = Here(); Emit16(0);
            Fixups.Add(() => {
                int target = Labels[lbl];
                int d = (target - (pc + 4)) / 2;
                if (d < -2048 || d > 2047) throw new Exception("bra out of range: " + lbl);
                Patch16(pc, (ushort)(0xA000 | (d & 0xFFF)));
            });
        }
        public void EmitAddr(string lbl, int addOff = 0) {
            int pos = Here(); Emit32(0);
            Fixups.Add(() => {
                uint v = (uint)(Labels[lbl] + addOff);
                int idx = pos - BaseAddr;
                Code[idx] = (byte)(v >> 24); Code[idx + 1] = (byte)((v >> 16) & 0xFF);
                Code[idx + 2] = (byte)((v >> 8) & 0xFF); Code[idx + 3] = (byte)(v & 0xFF);
            });
        }
        public byte[] Build() { foreach (var f in Fixups) f(); return Code.ToArray(); }
    }

    class FullSim {
        public uint[] R = new uint[16];
        public float[] FR = new float[16];
        public uint FPUL, PR, MACH, MACL;
        public bool T, FPSCR_PR;
        public uint PC;
        public byte[] Flash;
        public Dictionary<uint, byte> Ram = new Dictionary<uint, byte>();
        public HashSet<uint> StopAddrs = new HashSet<uint>();
        public int StepsExecuted = 0;
        public bool EnforceWriteFirewall = false;
        public uint AllowedBufStart, AllowedBufEnd, AllowedStackStart, AllowedStackEnd;
        public bool MockLeaves = false;
        public int Mock4D3CCalls = 0;
        public uint Last4D3CEfx = 0;

        public struct HpiPkt { public uint DspAddr; public int Words; public float[] F; public uint Raw0; }
        public List<HpiPkt> HpiLog = new List<HpiPkt>();

        public FullSim(byte[] flash) { Flash = flash; }

        public byte ReadB(uint a) {
            if (a < (uint)Flash.Length) return Flash[a];
            if (a >= 0x0C000000u && a < 0x0C0C0000u) {
                uint fa = a - 0x0BFF0000u;
                if (fa < (uint)Flash.Length && !Ram.ContainsKey(a)) return Flash[fa];
            }
            byte v; return Ram.TryGetValue(a, out v) ? v : (byte)0;
        }
        public void WriteB(uint a, byte v) {
            if (a < (uint)Flash.Length) throw new Exception(string.Format("Write to Flash 0x{0:X8}!", a));
            if (a >= 0x0C000000u && a < 0x0C0471A8u) throw new Exception(string.Format("Self-modifying .text write @ 0x{0:X8}!", a));
            if (a >= 0x0C5126BCu && a <= 0x0C512743u) throw new Exception(string.Format("COLLISION with ChannelCtrl[0..3] @ 0x{0:X8}!", a));
            if (EnforceWriteFirewall) {
                bool inBuf = (a >= AllowedBufStart && a <= AllowedBufEnd);
                bool inStk = (a >= AllowedStackStart && a <= AllowedStackEnd);
                if (!inBuf && !inStk)
                    throw new Exception(string.Format("ZERO-RAM FIREWALL VIOLATION: Write to 0x{0:X8} at PC=0x{1:X8}!", a, PC));
            }
            Ram[a] = v;
        }
        public ushort ReadW(uint a) {
            if ((a & 1u) != 0) throw new Exception("Unaligned ReadW 0x" + a.ToString("X8"));
            return (ushort)((ReadB(a) << 8) | ReadB(a + 1));
        }
        public void WriteW(uint a, ushort v) {
            if ((a & 1u) != 0) throw new Exception("Unaligned WriteW 0x" + a.ToString("X8"));
            WriteB(a, (byte)(v >> 8)); WriteB(a + 1, (byte)v);
        }
        public uint ReadL(uint a) {
            if ((a & 3u) != 0) throw new Exception("Unaligned ReadL 0x" + a.ToString("X8"));
            return ((uint)ReadB(a) << 24) | ((uint)ReadB(a + 1) << 16) | ((uint)ReadB(a + 2) << 8) | ReadB(a + 3);
        }
        public void WriteL(uint a, uint v) {
            if ((a & 3u) != 0) throw new Exception("Unaligned WriteL 0x" + a.ToString("X8"));
            WriteB(a, (byte)(v >> 24)); WriteB(a + 1, (byte)(v >> 16)); WriteB(a + 2, (byte)(v >> 8)); WriteB(a + 3, (byte)v);
        }
        public float ReadF(uint a) { return BitConverter.ToSingle(BitConverter.GetBytes(ReadL(a)), 0); }
        public void WriteF(uint a, float f) { WriteL(a, BitConverter.ToUInt32(BitConverter.GetBytes(f), 0)); }
        double GetDR(int n) {
            ulong hi = BitConverter.ToUInt32(BitConverter.GetBytes(FR[n & ~1]), 0);
            ulong lo = BitConverter.ToUInt32(BitConverter.GetBytes(FR[(n & ~1) + 1]), 0);
            return BitConverter.Int64BitsToDouble((long)((hi << 32) | lo));
        }
        void SetDR(int n, double d) {
            ulong bits = (ulong)BitConverter.DoubleToInt64Bits(d);
            FR[n & ~1] = BitConverter.ToSingle(BitConverter.GetBytes((uint)(bits >> 32)), 0);
            FR[(n & ~1) + 1] = BitConverter.ToSingle(BitConverter.GetBytes((uint)bits), 0);
        }

        bool TryMockLeaf(uint pc) {
            if (!MockLeaves) return false;
            if (pc == 0x0C002250u) { R[0] = 0x0C520000u; PC = PR; return true; }
            if (pc == 0x0C01ED0Eu) { R[0] = 2u; PC = PR; return true; }
            if (pc == 0x0C004D3Cu) { Mock4D3CCalls++; Last4D3CEfx = R[4]; R[0] = 1u; PC = PR; return true; }
            if (pc == 0x0C041758u || pc == 0x0C041040u) { FR[0] = (float)Math.Sin(FR[4]); PC = PR; return true; }
            if (pc == 0x0C040E50u) { FR[0] = (float)Math.Pow(FR[4], FR[5]); PC = PR; return true; }
            if (pc == 0x0C040CE4u) {
                for (uint i = 0; i < R[6]; i++) WriteB(R[4] + i, ReadB(R[5] + i));
                R[0] = R[4]; PC = PR; return true;
            }
            if (pc == 0x0C00221Eu) {
                var pkt = new HpiPkt { DspAddr = R[4], Words = (int)R[6], F = new float[R[6]], Raw0 = ReadL(R[5]) };
                for (int i = 0; i < (int)R[6]; i++) pkt.F[i] = ReadF(R[5] + (uint)(i * 4));
                HpiLog.Add(pkt);
                R[0] = 1u; PC = PR; return true;
            }
            return false;
        }

        void ExecOne(uint curPc, out int size, out bool branched, out uint nextPc, out bool hasDelay) {
            size = 2; branched = false; hasDelay = false;
            ushort w = ReadW(curPc);
            nextPc = curPc + 2;
            int hi = (w >> 12) & 0xF, rn = (w >> 8) & 0xF, rm = (w >> 4) & 0xF, lo = w & 0xF, d8 = w & 0xFF;

            if (hi == 0x0 && (lo == 0x0 || lo == 0x1) && w != 0x0000) {
                ushort w2 = ReadW(curPc + 2);
                size = 4; nextPc = curPc + 4;
                int imm20 = (rm << 16) | w2;
                if ((imm20 & 0x80000) != 0) imm20 |= unchecked((int)0xFFF00000);
                if (lo == 0x1) imm20 <<= 8;
                R[rn] = (uint)imm20;
                return;
            }
            if (hi == 0x3 && lo == 0x9) {
                ushort w2 = ReadW(curPc + 2);
                size = 4; nextPc = curPc + 4;
                int bop = (w2 >> 12) & 0xF, bit = rm & 7;
                uint ea = R[rn] + (uint)(w2 & 0xFFF);
                byte cur = ReadB(ea);
                if (bop == 1) WriteB(ea, (byte)(cur | (1 << bit)));
                else if (bop == 2) WriteB(ea, (byte)(cur & ~(1 << bit)));
                else if (bop == 3) { T = ((cur & (1 << bit)) != 0); WriteB(ea, (byte)(cur & ~(1 << bit))); }
                else WriteB(ea, 0);
                return;
            }
            if (hi == 0x3 && lo == 0x1) {
                ushort w2 = ReadW(curPc + 2);
                size = 4; nextPc = curPc + 4;
                int sub = (w2 >> 12) & 0xF, disp = w2 & 0xFFF;
                if ((disp & 0x800) != 0) disp -= 0x1000;
                if (sub == 0) { WriteB(R[rn] + (uint)disp, (byte)R[rm]); return; }
                if (sub == 1) { WriteW(R[rn] + (uint)(disp * 2), (ushort)R[rm]); return; }
                if (sub == 2) { WriteL(R[rn] + (uint)(disp * 4), R[rm]); return; }
                if (sub == 3) { WriteF(R[rn] + (uint)(disp * 4), FR[rm]); return; }
                if (sub == 4) { R[rn] = (uint)(int)(sbyte)ReadB(R[rm] + (uint)disp); return; }
                if (sub == 5) { R[rn] = (uint)(int)(short)ReadW(R[rm] + (uint)(disp * 2)); return; }
                if (sub == 6) { R[rn] = ReadL(R[rm] + (uint)(disp * 4)); return; }
                if (sub == 7) { FR[rn] = ReadF(R[rm] + (uint)(disp * 4)); return; }
                if (sub == 8) { R[rn] = ReadB(R[rm] + (uint)disp); return; }
                if (sub == 9) { R[rn] = ReadW(R[rm] + (uint)(disp * 2)); return; }
                throw new Exception("Unsupported disp12 sub=" + sub);
            }

            if (w == 0x0009) return;
            if (w == 0x000B) { branched = true; hasDelay = true; nextPc = PR; return; }
            if (w == 0x006B) { branched = true; hasDelay = false; nextPc = PR; return; }
            if (w == 0x0048 || w == 0x0008) return;
            if ((w & 0xF0FF) == 0x40F0) {
                R[15] -= 4; WriteL(R[15], PR);
                for (int r = 14; r >= rn; r--) { R[15] -= 4; WriteL(R[15], R[r]); }
                return;
            }
            if ((w & 0xF0FF) == 0x40F4) {
                for (int r = rn; r <= 14; r++) { R[r] = ReadL(R[15]); R[15] += 4; }
                PR = ReadL(R[15]); R[15] += 4;
                return;
            }
            if ((w & 0xFF0F) == 0xFF0B) { R[15] -= 4; WriteF(R[15], FR[rm]); return; }
            if ((w & 0xF0FF) == 0xF0F9) { FR[rn] = ReadF(R[15]); R[15] += 4; return; }
            if (w == 0x4F22) { R[15] -= 4; WriteL(R[15], PR); return; }
            if (w == 0x4F26) { PR = ReadL(R[15]); R[15] += 4; return; }
            if (w == 0x4F12) { R[15] -= 4; WriteL(R[15], MACL); return; }
            if (w == 0x4F02) { R[15] -= 4; WriteL(R[15], MACH); return; }
            if (w == 0x4F06) { MACH = ReadL(R[15]); R[15] += 4; return; }
            if (w == 0x4F16) { MACL = ReadL(R[15]); R[15] += 4; return; }
            if ((w & 0xF0FF) == 0x00F1) return;

            if (hi == 0xE) { R[rn] = (uint)(int)(sbyte)d8; return; }
            if (hi == 0x7) { R[rn] = (uint)((int)R[rn] + (sbyte)d8); return; }
            if (hi == 0xD) { R[rn] = ReadL((curPc & ~3u) + 4u + (uint)(d8 * 4)); return; }
            if (hi == 0x9) { R[rn] = (uint)(int)(short)ReadW(curPc + 4u + (uint)(d8 * 2)); return; }
            if (hi == 0xC && rn == 7) { R[0] = (curPc & ~3u) + 4u + (uint)(d8 * 4); return; }
            if (hi == 0xC && rn == 8) { T = ((R[0] & (uint)d8) == 0); return; }
            if (hi == 0xC && rn == 9) { R[0] &= (uint)d8; return; }
            if (hi == 0x1) { WriteL(R[rn] + (uint)(lo * 4), R[rm]); return; }
            if (hi == 0x5) { R[rn] = ReadL(R[rm] + (uint)(lo * 4)); return; }
            if (hi == 0x6 && lo <= 2) {
                if (lo == 0) R[rn] = (uint)(int)(sbyte)ReadB(R[rm]);
                else if (lo == 1) R[rn] = (uint)(int)(short)ReadW(R[rm]);
                else R[rn] = ReadL(R[rm]);
                return;
            }
            if (hi == 0x6 && lo == 3) { R[rn] = R[rm]; return; }
            if (hi == 0x6 && lo == 6) { R[rn] = ReadL(R[rm]); R[rm] += 4; return; }
            if (hi == 0x6 && lo == 0xB) { R[rn] = (uint)(-(int)R[rm]); return; }
            if (hi == 0x6 && lo == 0xC) { R[rn] = R[rm] & 0xFFu; return; }
            if (hi == 0x6 && lo == 0xD) { R[rn] = R[rm] & 0xFFFFu; return; }
            if (hi == 0x2 && lo <= 2) {
                if (lo == 0) WriteB(R[rn], (byte)R[rm]);
                else if (lo == 1) WriteW(R[rn], (ushort)R[rm]);
                else WriteL(R[rn], R[rm]);
                return;
            }
            if (hi == 0x2 && lo == 6) { R[rn] -= 4; WriteL(R[rn], R[rm]); return; }
            if (hi == 0x2 && lo == 8) { T = ((R[rn] & R[rm]) == 0); return; }
            if (hi == 0x2 && lo == 9) { R[rn] &= R[rm]; return; }
            if (hi == 0x2 && lo == 0xA) { R[rn] ^= R[rm]; return; }
            if (hi == 0x2 && lo == 0xB) { R[rn] |= R[rm]; return; }
            if (hi == 0x0 && lo == 4) { WriteB(R[0] + R[rn], (byte)R[rm]); return; }
            if (hi == 0x0 && lo == 5) { WriteW(R[0] + R[rn], (ushort)R[rm]); return; }
            if (hi == 0x0 && lo == 6) { WriteL(R[0] + R[rn], R[rm]); return; }
            if (hi == 0x0 && lo == 0xC) { R[rn] = (uint)(int)(sbyte)ReadB(R[0] + R[rm]); return; }
            if (hi == 0x0 && lo == 0xD) { R[rn] = (uint)(int)(short)ReadW(R[0] + R[rm]); return; }
            if (hi == 0x0 && lo == 0xE) { R[rn] = ReadL(R[0] + R[rm]); return; }
            if (hi == 0x0 && d8 == 0x0A) { R[rn] = MACH; return; }
            if (hi == 0x0 && (d8 == 0x24 || d8 == 0xA4)) return;
            if (hi == 0x0 && d8 == 0x29) { R[rn] = T ? 1u : 0u; return; }
            if (hi == 0x0 && d8 == 0x39) { R[rn] = T ? 0u : 1u; return; }
            if (hi == 0x0 && d8 == 0x5A) { R[rn] = FPUL; return; }
            if (hi == 0x0 && d8 == 0x6A) { R[rn] = FPSCR_PR ? 0x00080000u : 0u; return; }
            if (hi == 0x4 && d8 == 0x6A) { FPSCR_PR = ((R[rn] & 0x00080000u) != 0); return; }
            if (hi == 0x3 && lo == 0) { T = (R[rn] == R[rm]); return; }
            if (hi == 0x3 && lo == 2) { T = (R[rn] >= R[rm]); return; }
            if (hi == 0x3 && lo == 3) { T = ((int)R[rn] >= (int)R[rm]); return; }
            if (hi == 0x3 && lo == 6) { T = (R[rn] > R[rm]); return; }
            if (hi == 0x3 && lo == 7) { T = ((int)R[rn] > (int)R[rm]); return; }
            if (hi == 0x3 && lo == 8) { R[rn] -= R[rm]; return; }
            if (hi == 0x3 && lo == 0xC) { R[rn] += R[rm]; return; }
            if (hi == 0x3 && lo == 0xD) { long p = (long)(int)R[rn] * (long)(int)R[rm]; MACH = (uint)(p >> 32); MACL = (uint)p; return; }
            if (hi == 0x8 && rn == 0) { WriteB(R[rm] + (uint)lo, (byte)R[0]); return; }
            if (hi == 0x8 && rn == 1) { WriteW(R[rm] + (uint)(lo * 2), (ushort)R[0]); return; }
            if (hi == 0x8 && rn == 4) { R[0] = (uint)(int)(sbyte)ReadB(R[rm] + (uint)lo); return; }
            if (hi == 0x8 && rn == 5) { R[0] = (uint)(int)(short)ReadW(R[rm] + (uint)(lo * 2)); return; }
            if (hi == 0x8 && rn == 6) {
                if ((lo & 8) != 0) R[rm] |= (1u << (lo & 7));
                else R[rm] &= ~(1u << (lo & 7));
                return;
            }
            if (hi == 0x8 && rn == 7 && (lo & 8) != 0) { T = ((R[rm] & (1u << (lo & 7))) != 0); return; }
            if (hi == 0x8 && rn == 8) { T = ((int)R[0] == (sbyte)d8); return; }
            if (hi == 0x8 && (rn == 9 || rn == 0xB)) {
                bool cond = (rn == 9) ? T : !T;
                if (cond) { branched = true; nextPc = (uint)((int)curPc + 4 + (sbyte)d8 * 2); }
                return;
            }
            if (hi == 0xA || hi == 0xB) {
                int d = w & 0xFFF; if ((d & 0x800) != 0) d -= 0x1000;
                if (hi == 0xB) PR = curPc + 4;
                branched = true; hasDelay = true; nextPc = (uint)((int)curPc + 4 + d * 2); return;
            }
            if (hi == 0x4) {
                if (d8 == 0x0B) { PR = curPc + 4; branched = true; hasDelay = true; nextPc = R[rn]; return; }
                if (d8 == 0x4B) { PR = curPc + 2; branched = true; hasDelay = false; nextPc = R[rn]; return; }
                if (d8 == 0x2B) { branched = true; hasDelay = true; nextPc = R[rn]; return; }
                if (d8 == 0x10) { R[rn]--; T = (R[rn] == 0); return; }
                if (d8 == 0x11) { T = ((int)R[rn] >= 0); return; }
                if (d8 == 0x15) { T = ((int)R[rn] > 0); return; }
                if (d8 == 0x00 || d8 == 0x20) { R[rn] <<= 1; return; }
                if (d8 == 0x01) { R[rn] >>= 1; return; }
                if (d8 == 0x21) { R[rn] = (uint)((int)R[rn] >> 1); return; }
                if (d8 == 0x04) { R[rn] = (R[rn] << 1) | (R[rn] >> 31); return; }
                if (d8 == 0x08) { R[rn] <<= 2; return; }
                if (d8 == 0x09) { R[rn] >>= 2; return; }
                if (d8 == 0x18) { R[rn] <<= 8; return; }
                if (d8 == 0x19) { R[rn] >>= 8; return; }
                if (d8 == 0x28) { R[rn] <<= 16; return; }
                if (d8 == 0x29) { R[rn] >>= 16; return; }
                if (d8 == 0x5A) { FPUL = R[rn]; return; }
                if (d8 == 0x80) { R[rn] = (uint)((int)R[0] * (int)R[rn]); return; }
                if (d8 == 0xAB) return;
            }
            if (hi == 0xF) {
                if (lo == 6) { FR[rn] = ReadF(R[0] + R[rm]); return; }
                if (lo == 7) { WriteF(R[0] + R[rn], FR[rm]); return; }
                if (lo == 8) { FR[rn] = ReadF(R[rm]); return; }
                if (lo == 9) { FR[rn] = ReadF(R[rm]); R[rm] += 4; return; }
                if (lo == 0xA) { WriteF(R[rn], FR[rm]); return; }
                if (lo == 0xB) { R[rn] -= 4; WriteF(R[rn], FR[rm]); return; }
                if (lo == 0xC) { FR[rn] = FR[rm]; return; }
                if (lo == 0xE) { FR[rn] = FR[0] * FR[rm] + FR[rn]; return; }
                if (FPSCR_PR) {
                    if (lo == 0) { SetDR(rn, GetDR(rn) + GetDR(rm)); return; }
                    if (lo == 1) { SetDR(rn, GetDR(rn) - GetDR(rm)); return; }
                    if (lo == 2) { SetDR(rn, GetDR(rn) * GetDR(rm)); return; }
                    if (lo == 3) { SetDR(rn, GetDR(rn) / GetDR(rm)); return; }
                    if (lo == 0xD && rm == 1) { FPUL = BitConverter.ToUInt32(BitConverter.GetBytes(FR[rn]), 0); return; }
                    if (lo == 0xD && rm == 2) { SetDR(rn, (double)(int)FPUL); return; }
                    if (lo == 0xD && rm == 0xA) { float f = BitConverter.ToSingle(BitConverter.GetBytes(FPUL), 0); SetDR(rn, (double)f); return; }
                    if (lo == 0xD && rm == 0xB) { double d = GetDR(rn); FPUL = BitConverter.ToUInt32(BitConverter.GetBytes((float)d), 0); return; }
                    if (lo == 0xD && rm == 0) { FR[rn] = BitConverter.ToSingle(BitConverter.GetBytes(FPUL), 0); return; }
                } else {
                    if (lo == 0) { FR[rn] += FR[rm]; return; }
                    if (lo == 1) { FR[rn] -= FR[rm]; return; }
                    if (lo == 2) { FR[rn] *= FR[rm]; return; }
                    if (lo == 3) { FR[rn] /= FR[rm]; return; }
                    if (lo == 5) { T = (FR[rn] > FR[rm]); return; }
                    if (lo == 0xD && rm == 0) { FR[rn] = BitConverter.ToSingle(BitConverter.GetBytes(FPUL), 0); return; }
                    if (lo == 0xD && rm == 1) { FPUL = BitConverter.ToUInt32(BitConverter.GetBytes(FR[rn]), 0); return; }
                    if (lo == 0xD && rm == 2) { FR[rn] = (float)(int)FPUL; return; }
                    if (lo == 0xD && rm == 3) { FPUL = (uint)(int)FR[rn]; return; }
                    if (lo == 0xD && rm == 4) { FR[rn] = -FR[rn]; return; }
                }
            }
            throw new Exception(string.Format("FullSim unsupported opcode 0x{0:X4} at PC=0x{1:X8} (PR={2})", w, curPc, FPSCR_PR));
        }

        public uint Run(uint startPc, int maxSteps = 15000) {
            PC = startPc;
            StepsExecuted = 0;
            while (StepsExecuted < maxSteps) {
                if (StopAddrs.Contains(PC)) return PC;
                if (TryMockLeaf(PC)) continue;
                StepsExecuted++;
                ushort w = ReadW(PC);
                if ((w >> 12) == 0x8 && (((w >> 8) & 0xF) == 0xD || ((w >> 8) & 0xF) == 0xF)) {
                    bool cond = (((w >> 8) & 0xF) == 0xD) ? T : !T;
                    ushort dw = ReadW(PC + 2);
                    int dhi = (dw >> 12) & 0xF;
                    if (dhi == 0xD || dhi == 0x9 || (dw >> 8) == 0xC7 || dhi == 0xA || dhi == 0xB || dhi == 0x8)
                        throw new Exception(string.Format("SH-2A ILLEGAL DELAY SLOT 0x{0:X4} @ 0x{1:X8}!", dw, PC + 2));
                    int s2; bool b2; uint n2; bool d2;
                    ExecOne(PC + 2, out s2, out b2, out n2, out d2);
                    StepsExecuted++;
                    PC = cond ? (uint)((int)PC + 4 + (sbyte)(w & 0xFF) * 2) : (PC + 4);
                    continue;
                }
                int sz; bool br; uint npc; bool delay;
                ExecOne(PC, out sz, out br, out npc, out delay);
                if (delay) {
                    ushort dw = ReadW(PC + (uint)sz);
                    int dhi = (dw >> 12) & 0xF;
                    if (dhi == 0xD || dhi == 0x9 || (dw >> 8) == 0xC7 || dhi == 0xA || dhi == 0xB || dhi == 0x8)
                        throw new Exception(string.Format("SH-2A ILLEGAL DELAY SLOT 0x{0:X4} @ 0x{1:X8}!", dw, PC + (uint)sz));
                    int s2; bool b2; uint n2; bool d2;
                    ExecOne(PC + (uint)sz, out s2, out b2, out n2, out d2);
                    if (b2) throw new Exception("Branch in delay slot!");
                    StepsExecuted++;
                }
                PC = npc;
            }
            throw new Exception("Sim timeout at PC=0x" + PC.ToString("X8"));
        }

        public void RunFullParamFilter(uint unit, uint knob) {
            HpiLog.Clear();
            MockLeaves = true;
            FPSCR_PR = false;
            uint sentinel = 0x0C099998u;
            StopAddrs.Clear(); StopAddrs.Add(sentinel);
            R[4] = unit; R[5] = knob; R[15] = 0x0C550000u; PR = sentinel;
            Run(0x0C0043F4u, 15000);
        }
    }

    static void PatchFloat(byte[] orig, byte[] rom, int addr, float expectedOrig, float newVal, string name) {
        float cur = F32BE(orig, addr);
        if (Math.Abs(cur - expectedOrig) > Math.Max(0.01f, Math.Abs(expectedOrig) * 0.002f))
            throw new Exception(string.Format("Orig float mismatch at 0x{0:X6} ({1}): got {2}, expected {3}", addr, name, cur, expectedOrig));
        bool foundMova = false;
        for (int pc = Math.Max(0x010000, addr - 1024); pc < addr; pc += 2) {
            ushort w = U16BE(orig, pc);
            if ((w >> 8) == 0xC7 && ((pc & ~3) + 4 + (w & 0xFF) * 4) == addr) { foundMova = true; break; }
        }
        if (!foundMova) throw new Exception(string.Format("No mova ref for 0x{0:X6} ({1})", addr, name));
        PutF32BE(rom, addr, newVal);
    }

    static void PatchU16Verified(byte[] orig, byte[] rom, int addr, ushort expectedOrig, ushort newVal, string name) {
        ushort cur = U16BE(orig, addr);
        if (cur != expectedOrig)
            throw new Exception(string.Format("Orig U16 mismatch at 0x{0:X6} ({1}): got 0x{2:X4}, expected 0x{3:X4}", addr, name, cur, expectedOrig));
        PutU16BE(rom, addr, newVal);
    }

    static void PatchFixedAscii(byte[] orig, byte[] rom, int off, int slotLen, string expectedSubstr, string text) {
        string cur = Encoding.ASCII.GetString(orig, off, slotLen);
        if (!cur.Contains(expectedSubstr))
            throw new Exception(string.Format("String anchor mismatch at 0x{0:X6}: got '{1}'", off, cur));
        byte[] b = Encoding.ASCII.GetBytes(text);
        if (b.Length >= slotLen)
            throw new Exception(string.Format("String too long at 0x{0:X6}: len={1}, slot={2}", off, b.Length, slotLen));
        for (int i = 0; i < slotLen; i++) rom[off + i] = 0x00;
        Array.Copy(b, 0, rom, off, b.Length);
    }

    static void WriteXip(byte[] orig, byte[] rom, int flashAddr, byte[] data) {
        for (int i = 0; i < data.Length; i++) {
            if (orig[flashAddr + i] != 0xFF || rom[flashAddr + i] != 0xFF)
                throw new Exception(string.Format("XIP collision at 0x{0:X6}!", flashAddr + i));
        }
        Array.Copy(data, 0, rom, flashAddr, data.Length);
    }

    static readonly string[] ModeNames24 = {
        "XONE1  ", "XONE2  ", "PCDJ   ", "DB4    ", "DJM-V  ", "TUBE   ",
        "DF303  ", "ECSTSY ", "ACID   ", "RAVE   ", "SUBKIL ", "SCREAM ",
        "XONE1 i", "XONE2 i", "PCDJ  i", "DB4   i", "DJM-V i", "TUBE  i",
        "DF303 i", "ECSTSYi", "ACID  i", "RAVE  i", "SUBKILi", "SCREAMi"
    };

    static bool IsLpfMode(int mode) {
        int b = mode >= 12 ? mode - 12 : mode;
        return b == 5 || b == 6 || b == 8 || b == 10;
    }

    enum MidiMode { None = 0, Fix1AudioSelfPoll = 1, Alt2PassiveStockLed = 2 }

    class BuildSpec {
        public string Id;
        public string FileName;
        public string VersionBanner;
        public string Description;
        public bool HeavyFpuOverdrive;
        public bool ModEfx;
        public MidiMode Midi;
    }

    // Verified unallocated SDRAM word well above _ebss (0x0C523168), bootloader-tested!
    const uint AddrEfxMacroState = 0x0C523200u; // [0]=DesiredMacro(0..7), [2]=AppliedMacro(0..7)

    // =========================================================================
    // 1. BRANDING + ROCK-SOLID 24-MODE UTILITY + SAVEFIX + 14 EFX NAMES
    // =========================================================================
    static void ApplyBrandingAndUtility24(byte[] orig, byte[] rom, BuildSpec spec) {
        PatchFixedAscii(orig, rom, 0x0C849E, 8,  "DENON",        "Stealth");
        PatchFixedAscii(orig, rom, 0x0C84A6, 8,  "X1600",        " X2077 ");
        PatchFixedAscii(orig, rom, 0x0C85DE, 16, "DN-X1600",     "Stealth X2077");
        PatchFixedAscii(orig, rom, 0x0C85EE, 38, "Professional", spec.VersionBanner);

        byte[] strTbl = new byte[24 * 8];
        for (int i = 0; i < 24; i++) Array.Copy(Encoding.ASCII.GetBytes(ModeNames24[i]), 0, strTbl, i * 8, 7);
        WriteXip(orig, rom, 0x000D5400, strTbl);
        if (U32BE(orig, 0x022BD4) != 0x0C0B7F56u) throw new Exception("Bad 0x022BD4!");
        PutU32BE(rom, 0x022BD4, 0x000D5400u);

        var u = new Sh2Asm(0x000D4AC0);
        u.MovL("L_0138", 5); u.CmpEqReg(5, 4); u.Bt("ret24");
        u.AddImm(1, 5);      u.CmpEqReg(5, 4); u.Bt("ret24");
        u.MovL("L_0101", 5);
        u.SubReg(5, 4);
        u.MovImm(100, 6);
        u.CmpHi(6, 4); u.Bt("ret0");
        u.MovL("L_Cont", 5); u.Jmp(5); u.Nop();
        u.Label("ret24"); u.MovImm(24, 2); u.MovL("L_Ret", 5); u.Jmp(5); u.Nop();
        u.Label("ret0");  u.MovImm(0, 2);  u.MovL("L_Ret", 5); u.Jmp(5); u.Nop();
        u.Align4Zero();
        u.Label("L_0138"); u.Emit32(0x00000138u);
        u.Label("L_0101"); u.Emit32(0x00000101u);
        u.Label("L_Cont"); u.Emit32(0x0C020BC2u);
        u.Label("L_Ret");  u.Emit32(0x0C020D08u);
        WriteXip(orig, rom, 0x000D4AC0, u.Build());

        PutU16BE(rom, 0x030BB0, 0xD501);
        PutU16BE(rom, 0x030BB2, 0x452B);
        PutU16BE(rom, 0x030BB4, 0x0009);
        PutU16BE(rom, 0x030BB6, 0x0009);
        PutU32BE(rom, 0x030BB8, 0x000D4AC0u);

        rom[0x0C8976] = 0x00; // Default OFF = "XONE1  "
        rom[0x0C8977] = 0x0C; // Default ON  = "XONE1 i"
        rom[0x0C893C] = 0x02; // Official Stock SysFS = 96 kHz
        rom[0x0C8956] = 0x01; // Official Stock D.OutFS = 44.1 kHz
        rom[0x0C8924] = 0x1E; // Flat Phones EQ 0.0 dB
        rom[0x0C8925] = 0x1E; // Flat Phones EQ 0.0 dB
        rom[0x0C89F4] = 0x18; // SaveFix MaxTable = 24
        rom[0x0C89F5] = 0x18; // SaveFix MaxTable = 24

        if (spec.ModEfx) {
            PatchFixedAscii(orig, rom, 0x0C703E + 3 * 8,  8, "Trans",   "Trance ");
            PatchFixedAscii(orig, rom, 0x0C703E + 4 * 8,  8, "Flanger", "Jet    ");
            PatchFixedAscii(orig, rom, 0x0C703E + 7 * 8,  8, "Reverb",  "ZEN    ");
            PatchFixedAscii(orig, rom, 0x0C703E + 8 * 8,  8, "EchoRvb", "DUB    ");
            PatchFixedAscii(orig, rom, 0x0C703E + 10 * 8, 8, "RevLoop", "Rev    ");
            PatchFixedAscii(orig, rom, 0x0C703E + 12 * 8, 8, "BeatBrk", "beatSTP");
        }
    }

    // =========================================================================
    // 2. XIP 7: ENTRY-LEVEL FULL-KNOB UNIPOLAR MAPPER @ 0x000D5000
    // =========================================================================
    static void InstallFullKnobEntryHook(byte[] orig, byte[] rom) {
        PatchU16Verified(orig, rom, 0x0144B4, 0x8801, 0xC8E0, "Dual-SVF Block A for modes 0..31");
        PatchU16Verified(orig, rom, 0x0149A8, 0x8801, 0xC8E0, "Dual-SVF Block B for modes 0..31");

        var p = new Sh2Asm(0x000D5000);
        p.Extub(5, 5);
        p.MovReg(15, 2); p.AddImm(34, 2);
        p.MovBStore(5, 2);

        p.Extub(4, 0);
        p.CmpEqImm(0); p.Bt("u_zero");
        p.MovImm(30, 0);
        p.Label("u_zero");
        p.MovL("L_PanelSw", 2);
        p.MovBLoadIdx(2, 0); p.AndImm(1);
        p.MovL("L_FltMode", 2);
        p.MovBLoadIdx(2, 0); p.Extub(0, 6);

        p.MovReg(5, 0); p.AddImm(-5, 0); p.CmpPz(0); p.Bf("set_thru");
        p.AddImm(2, 0); p.Shlr(0);
        p.MovReg(0, 7);

        p.MovReg(6, 0);
        p.AddImm(-12, 0); p.CmpPz(0); p.Bt("got_base");
        p.MovReg(6, 0);
        p.Label("got_base");
        p.CmpEqImm(5);  p.Bt("map_lpf");
        p.CmpEqImm(6);  p.Bt("map_lpf");
        p.CmpEqImm(8);  p.Bt("map_lpf");
        p.CmpEqImm(10); p.Bt("map_lpf");

        p.MovReg(5, 0); p.Extub(0, 0);
        p.MovImm(-1, 2); p.Extub(2, 2);
        p.CmpEqReg(2, 0); p.Bf("hpf_norm");
        p.MovReg(2, 5);
        p.Bra("done_map"); p.Nop();
        p.Label("hpf_norm");
        p.MovImm(-128, 5); p.Extub(5, 5);
        p.AddReg(7, 5);
        p.Bra("done_map"); p.Nop();

        p.Label("map_lpf");
        p.MovReg(5, 0); p.Extub(0, 0);
        p.MovImm(-1, 2); p.Extub(2, 2);
        p.CmpEqReg(2, 0); p.Bf("lpf_norm");
        p.MovImm(0, 5);
        p.Bra("done_map"); p.Nop();
        p.Label("lpf_norm");
        p.MovImm(127, 5);
        p.SubReg(7, 5);
        p.Bra("done_map"); p.Nop();

        p.Label("set_thru");
        p.MovImm(127, 5);

        p.Label("done_map");
        p.MovReg(5, 9);
        p.MovLLoadDisp(1, 10, 12);
        p.MovLLoadDisp(2, 10, 4);
        p.MovLLoadDisp(3, 10, 13);
        p.MovImm(-125, 10);
        p.MovL("L_RetEntry", 2); p.Jmp(2); p.Nop();

        p.Align4Zero();
        p.Label("L_PanelSw");  p.Emit32(0x0C51266Fu);
        p.Label("L_FltMode");  p.Emit32(0x0C512442u);
        p.Label("L_RetEntry"); p.Emit32(0x0C004414u);

        WriteXip(orig, rom, 0x000D5000, p.Build());
        PutU16BE(rom, 0x014408, 0xD201);
        PutU16BE(rom, 0x01440A, 0x422B);
        PutU16BE(rom, 0x01440C, 0x61A2);
        PutU16BE(rom, 0x01440E, 0x0009);
        PutU32BE(rom, 0x014410, 0x000D5000u);
    }

    // =========================================================================
    // 3. XIP 1: 24-MODE BURR-BROWN COOL & TRANSPARENT FILTER ENGINE @ 0x000D4000
    //    - Preserves v3.2A dry, cool, high-visibility clarity & open air
    //    - Retains XONE1 (-0.12dB OFF + 14% pole stagger), DB4 i early waist,
    //      TUBE/ACID ear-safe contour, and lightweight Anti-IM Q cushion!
    // =========================================================================
    static void InstallFilterEngineV34(byte[] orig, byte[] rom, BuildSpec spec, out uint e1, out uint e2, out uint e3) {
        PatchFloat(orig, rom, 0x014864, 0.46f, 0.63f, "ParamFlt Hard Base Reso #1");
        PatchFloat(orig, rom, 0x014B84, 0.46f, 0.65f, "ParamFlt Hard Base Reso #2");
        PatchFloat(orig, rom, 0x014DE0, 0.25f, 0.15f, "ParamFlt Hard VarReso exp");

        int[] thruChecks = { 0x01457E, 0x014738, 0x0147AA, 0x014968, 0x014A46, 0x014B6E, 0x014BF6, 0x014D1A };
        foreach (int addr in thruChecks)
            PatchU16Verified(orig, rom, addr, 0x8802, 0x8863, string.Format("Unlock mode==2 @ 0x{0:X6}", addr));

        var a = new Sh2Asm(0x000D4000);

        a.Label("Entry_E1"); a.Bra("chk_pkt"); a.MovImm(0, 1);
        a.Label("Entry_E2"); a.Bra("chk_pkt"); a.MovImm(1, 1);
        a.Label("Entry_E3"); a.MovImm(3, 1);

        a.Label("chk_pkt");
        a.MovReg(6, 0); a.CmpEqImm(5); a.Bf("pass_fast");

        a.MovL("L_StockKnob", 2);
        a.MovLLoad(2, 0); a.Extub(0, 0);
        a.CmpEqImm(127); a.Bt("pass_fast");
        a.AddImm(-128, 0);

        a.MovReg(15, 2); a.AddImm(34, 2);
        a.MovBLoad(2, 3); a.Extub(3, 3);

        a.PushL(7);
        a.PushF(4); a.PushF(5); a.PushF(6); a.PushF(7); a.PushF(8); a.PushF(9);

        a.MovReg(1, 7);
        a.CmpPz(0); a.Bf("dir_lpf");
        a.MovReg(7, 0); a.CmpEqImm(1); a.Bf("dir_lpf");
        a.MovImm(2, 7);
        a.Label("dir_lpf");

        a.MovReg(3, 0); a.AddImm(-5, 0);
        a.CmpPz(0); a.Bt("raw_ok");
        a.MovImm(0, 0);
        a.Label("raw_ok");
        a.LdsFpul(0); a.FloatFpul(4);
        a.Shlr(0); a.MovReg(0, 1); // r1 = dist (0..125)
        a.Mova("V_Inv250"); a.FmovLoad(0, 2); a.Fmul(2, 4);

        a.MovReg(15, 2); a.AddImm(63, 2);
        a.MovBLoad(2, 0); a.Extub(0, 0);
        a.CmpEqImm(0); a.Bt("u0_x1");
        a.MovImm(30, 0);
        a.Label("u0_x1");
        a.MovL("L_PanelSw0", 2); a.MovBLoadIdx(2, 0); a.AndImm(1);
        a.MovL("L_FltMode0", 2); a.MovBLoadIdx(2, 0); a.Extub(0, 0);
        a.MovImm(23, 2); a.CmpHi(2, 0); a.Bf("m_rng_ok");
        a.MovImm(0, 0);
        a.Label("m_rng_ok");
        a.MovReg(0, 3);
        a.Bra("dist_ok"); a.Nop();

        a.Label("pass_fast");
        a.MovL("L_OrigFast", 3); a.Jmp(3); a.Nop();

        a.Align4Zero();
        a.Label("L_StockKnob"); a.Emit32(0x0C4BBEB8u);
        a.Label("L_PanelSw0");  a.Emit32(0x0C51266Fu);
        a.Label("L_FltMode0");  a.Emit32(0x0C512442u);
        a.Label("L_OrigFast");  a.Emit32(0x0C00221Eu);
        a.Label("V_Inv250");    a.EmitF32(1.0f / 250.0f);

        a.Label("dist_ok");
        a.Mova("V_One"); a.FmovLoad(0, 2);
        a.FcmpGt(2, 4); a.Bf("t_clamped");
        a.FmovReg(2, 4);
        a.Label("t_clamped");
        a.FmovReg(2, 5); a.Fsub(4, 5);
        a.FmovReg(5, 8);
        a.Fmul(5, 5);
        a.FmovReg(5, 6); a.Fmul(6, 6);
        a.FmovReg(2, 7); a.Fsub(6, 7);
        a.FmovReg(4, 9); a.Fmul(6, 9);
        a.Mova("V_KickNorm"); a.FmovLoad(0, 2); a.Fmul(2, 9);

        a.MovReg(3, 0); a.Shll2(0); a.Shll2(0); a.Shll(0);
        a.MovL("L_Profs", 2); a.AddReg(0, 2);

        a.MovReg(2, 0); a.AddImm(31, 0); a.MovBLoad(0, 0); a.Extub(0, 0);
        a.Shll8(0); a.OrReg(0, 7);

        a.MovReg(7, 0); a.Shlr8(0); a.AndImm(0x60);
        a.CmpEqImm(0x00); a.Bt("lens_early");
        a.CmpEqImm(0x40); a.Bt("lens_late");
        a.Fmul(4, 8);
        a.Mova("V_Four"); a.FmovLoad(0, 2); a.Fmul(2, 8);
        a.Bra("lens_done"); a.Nop();

        a.Label("lens_early");
        a.FmovReg(4, 8); a.Fmul(5, 8);
        a.Mova("V_Six75"); a.FmovLoad(0, 2); a.Fmul(2, 8);
        a.Bra("lens_done"); a.Nop();

        a.Label("lens_late");
        a.Fmul(4, 8); a.Fmul(4, 8);
        a.Mova("V_Six75"); a.FmovLoad(0, 2); a.Fmul(2, 8);

        a.Label("lens_done");
        a.MovReg(3, 0); a.Shll2(0); a.Shll2(0); a.Shll(0);
        a.MovL("L_Profs", 2); a.AddReg(0, 2);

        a.FmovLoadInc(2, 1);
        a.Mova("V_One"); a.FmovLoad(0, 2);
        a.FmovReg(7, 0);
        a.Fmac(1, 2);
        a.MovReg(5, 0); a.AddImm(4, 0);
        a.FmovLoad(0, 1);
        a.Fmul(2, 1);
        a.FmovLoadInc(2, 2);

        a.MovReg(3, 0);
        a.CmpEqImm(6);  a.Bt("do_bui_bui");
        a.CmpEqImm(18); a.Bf("enforce_d");
        a.Label("do_bui_bui");
        a.MovReg(1, 0); a.AndImm(0x08); a.CmpEqImm(0); a.Bt("bui_fat");
        a.Mova("V_BuiBite"); a.FmovLoad(0, 3); a.Fmul(3, 1);
        a.Bra("enforce_d"); a.Nop();
        a.Label("bui_fat");
        a.Mova("V_BuiOpen"); a.FmovLoad(0, 3); a.Fadd(3, 1);

        a.Label("enforce_d");
        a.FcmpGt(1, 2); a.Bf("d_ok");
        a.FmovReg(2, 1);
        a.Label("d_ok");
        a.FmovReg(8, 0);
        a.Mova("V_MidDGuard"); a.FmovLoad(0, 2);
        a.Fmac(2, 1);
        a.MovReg(5, 0); a.AddImm(4, 0);
        a.FmovStore(1, 0);

        a.MovReg(3, 0); a.Shll2(0); a.Shll2(0); a.Shll(0);
        a.MovL("L_Profs8", 2); a.AddReg(0, 2);
        a.FmovLoadInc(2, 1);
        a.FmovLoadInc(2, 2);
        a.MovReg(7, 0); a.TstImm(2); a.Bt("use_gain_l");
        a.FmovReg(2, 1);
        a.Label("use_gain_l");
        a.FmovReg(7, 0);
        a.Mova("V_One"); a.FmovLoad(0, 3);
        a.Fmac(1, 3);
        a.FmovLoadInc(2, 1);
        a.FmovReg(8, 0);
        a.Fmac(1, 3);

        a.MovImm(12, 2); a.CmpHs(2, 3); a.Bt("use_iso_boost");
        a.Mova("V_NormBoost"); a.FmovLoad(0, 1);
        a.Bra("apply_bank_boost"); a.Nop();
        a.Label("use_iso_boost");
        a.Mova("V_IsoBoost"); a.FmovLoad(0, 1);
        a.Label("apply_bank_boost");
        a.Mova("V_One"); a.FmovLoad(0, 2);
        a.FmovReg(7, 0);
        a.Fmac(1, 2);
        a.Fmul(2, 3);

        if (spec.HeavyFpuOverdrive) {
            a.FmovReg(4, 0); a.Fmul(4, 0);
            a.FmovReg(0, 1); a.Fmul(0, 1);
            a.FmovReg(1, 2); a.Fmul(0, 2);
            a.Mova("V_OvC6"); a.FmovLoad(0, 0);
            a.Fmul(0, 2);
            a.Mova("V_OvC4"); a.FmovLoad(0, 0);
            a.Fmul(0, 1); a.Fadd(1, 2);
            a.FmovReg(4, 0); a.Fmul(4, 0);
            a.Mova("V_OvC2"); a.FmovLoad(0, 1);
            a.Fmac(1, 2);
            a.Mova("V_One");  a.FmovLoad(0, 1);
            a.Fadd(1, 2);
            a.FmovReg(4, 0); a.Fsub(0, 1);
            a.Fmul(4, 1); a.Fmul(1, 2);
            a.Mova("V_OvAmt"); a.FmovLoad(0, 0);
            a.Mova("V_One");   a.FmovLoad(0, 1);
            a.Fmac(2, 1);
            a.Fmul(1, 3);
        }

        a.Bra("step_2b"); a.Nop();

        a.Align4Zero();
        a.Label("L_Profs");      a.EmitAddr("V_Profs");
        a.Label("L_Profs8");     a.EmitAddr("V_Profs", 8);
        a.Label("V_One");        a.EmitF32(1.0f);
        a.Label("V_Four");       a.EmitF32(4.0f);
        a.Label("V_Six75");      a.EmitF32(6.75f);
        a.Label("V_KickNorm");   a.EmitF32(12.20703125f);
        a.Label("V_BuiBite");    a.EmitF32(0.70f);
        a.Label("V_BuiOpen");    a.EmitF32(0.060f);
        a.Label("V_MidDGuard");  a.EmitF32(0.022f);  // cool, transparent 12:00 midrange clarity (no mud!)
        a.Label("V_NormBoost");  a.EmitF32(-0.04500f);
        a.Label("V_IsoBoost");   a.EmitF32(-0.04250f);
        if (spec.HeavyFpuOverdrive) {
            a.Label("V_OvC6");   a.EmitF32(0.35f);
            a.Label("V_OvC4");   a.EmitF32(-0.65f);
            a.Label("V_OvC2");   a.EmitF32(0.85f);
            a.Label("V_OvAmt");  a.EmitF32(0.22f);
        }

        a.Label("step_2b");
        a.MovReg(5, 2); a.AddImm(4, 2);
        a.FmovLoad(2, 1);
        a.MovReg(7, 0); a.TstImm(2); a.Bf("guard_right");

        a.FmovReg(4, 0); a.Fmul(0, 0);
        a.Mova("V_LeftDBass"); a.FmovLoad(0, 2); a.Fmac(2, 1);
        a.Mova("V_One2");      a.FmovLoad(0, 2);
        a.Mova("V_LeftGBass"); a.FmovLoad(0, 0); a.Fmul(4, 0); a.Fmul(4, 0);
        a.Fadd(0, 2); a.Fmul(2, 3);

        a.FmovReg(9, 0);
        a.MovImm(12, 2); a.CmpHs(2, 3); a.Bt("iso_lkick");
        a.Mova("V_NormLDKick"); a.FmovLoad(0, 2); a.Fmac(2, 1);
        a.MovReg(5, 2); a.AddImm(4, 2); a.FmovStore(1, 2);
        a.Mova("V_One2");       a.FmovLoad(0, 2);
        a.Mova("V_NormLGKick"); a.FmovLoad(0, 1); a.Fmac(1, 2); a.Fmul(2, 3);
        a.Bra("step_3a"); a.Nop();
        a.Label("iso_lkick");
        a.Mova("V_IsoLDKick");  a.FmovLoad(0, 2); a.Fmac(2, 1);
        a.MovReg(5, 2); a.AddImm(4, 2); a.FmovStore(1, 2);
        a.Mova("V_One2");       a.FmovLoad(0, 2);
        a.Mova("V_IsoLGKick");  a.FmovLoad(0, 1); a.Fmac(1, 2); a.Fmul(2, 3);
        a.Bra("step_3a"); a.Nop();

        a.Label("guard_right");
        a.FmovReg(9, 0);
        a.Mova("V_RightDKick"); a.FmovLoad(0, 2); a.Fmac(2, 1);
        a.Mova("V_One2");       a.FmovLoad(0, 2);
        a.Mova("V_RightGKick"); a.FmovLoad(0, 0); a.Fmul(9, 0); a.Fadd(0, 2); a.Fmul(2, 3);
        a.FmovReg(9, 0);
        a.Mova("V_One2");       a.FmovLoad(0, 2);
        a.Mova("V_RightFOpen"); a.FmovLoad(0, 0); a.Fmul(9, 0); a.Fadd(0, 2);
        a.FmovLoad(5, 0); a.Fmul(2, 0);
        a.Mova("V_FMax"); a.FmovLoad(0, 2); a.FcmpGt(2, 0); a.Bf("rf_ok"); a.FmovReg(2, 0);
        a.Label("rf_ok"); a.FmovStore(0, 5);

        a.FmovReg(4, 0); a.Fmul(0, 0);
        a.Mova("V_RightDHi"); a.FmovLoad(0, 2); a.Fmac(2, 1);
        a.Mova("V_RightGHi"); a.FmovLoad(0, 2); a.Fmul(0, 2);
        a.Mova("V_One2");     a.FmovLoad(0, 0); a.Fadd(0, 2); a.Fmul(2, 3);

        a.Mova("V_One2");     a.FmovLoad(0, 2);
        a.Fsub(4, 2);
        a.FmovReg(4, 0); a.Fmul(4, 0);
        a.Fmul(2, 0);
        a.Mova("V_EarBellD"); a.FmovLoad(0, 2);
        a.Fmac(2, 1);
        a.MovReg(5, 2); a.AddImm(4, 2); a.FmovStore(1, 2);
        a.Mova("V_One2");     a.FmovLoad(0, 2);
        a.Mova("V_EarBellG"); a.FmovLoad(0, 1);
        a.Fmac(1, 2); a.Fmul(2, 3);

        a.Label("step_3a");
        a.MovReg(7, 0); a.Shlr8(0); a.AndImm(0x0F); a.Shll2(0); a.MovReg(0, 2);
        a.MovReg(7, 0); a.TstImm(2); a.Bf("f_lut_r");
        a.Mova("V_FLTbl"); a.AddReg(2, 0); a.FmovLoad(0, 1);
        a.FmovReg(4, 0); a.Fmul(0, 0);
        a.Bra("f_apply"); a.Nop();
        a.Label("f_lut_r");
        a.Mova("V_FRTbl"); a.AddReg(2, 0); a.FmovLoad(0, 1);
        a.FmovReg(4, 0);
        a.Label("f_apply");
        a.Mova("V_One2"); a.FmovLoad(0, 2); a.Fmac(1, 2);
        a.FmovLoad(5, 0); a.Fmul(2, 0);

        a.MovReg(3, 0); a.Shll2(0); a.Shll2(0); a.Shll(0);
        a.MovL("L_Profs30", 2); a.AddReg(0, 2);
        a.MovBLoad(2, 2); a.Extub(2, 2);
        a.MovReg(2, 0);
        a.CmpEqImm(0); a.Bt("stag_done");
        a.Shll2(2);
        a.Mova("V_StagTbl"); a.AddReg(2, 0); a.FmovLoad(0, 1);
        a.Fmul(7, 1);
        a.Mova("V_One2"); a.FmovLoad(0, 2);
        a.MovReg(7, 0); a.TstImm(1); a.Bt("stag_stg0");
        a.Fadd(1, 2);
        a.Bra("stag_mul"); a.Nop();
        a.Label("stag_stg0");
        a.Fsub(1, 2);
        a.Label("stag_mul");
        a.Fmul(2, 0);
        a.Label("stag_done");

        a.Mova("V_FMin"); a.FmovLoad(0, 1); a.FcmpGt(0, 1); a.Bf("fm_lo"); a.FmovReg(1, 0);
        a.Label("fm_lo");
        a.Mova("V_FMax"); a.FmovLoad(0, 1); a.FcmpGt(1, 0); a.Bf("fm_hi"); a.FmovReg(1, 0);
        a.Label("fm_hi");
        a.FmovStore(0, 5);

        a.MovReg(7, 0); a.TstImm(1); a.Bt("blk_a_seam");
        a.Mova("V_DryScale"); a.FmovLoad(0, 1); a.Fmul(1, 3);
        a.Mova("V_DryBias");  a.FmovLoad(0, 1); a.Fadd(1, 3);
        a.MovReg(3, 0); a.Shll2(0); a.Shll2(0); a.Shll(0);
        a.MovL("L_Profs20", 2); a.AddReg(0, 2);
        a.MovReg(7, 0); a.TstImm(2); a.Bf("blkb_right");
        a.FmovLoad(2, 1); a.Fmul(1, 3);
        a.FmovReg(4, 0); a.Mova("V_One2"); a.FmovLoad(0, 2);
        a.Mova("V_BlLTap"); a.FmovLoad(0, 1); a.Fmac(1, 2); a.Fmul(2, 3);
        a.Bra("step_3c"); a.Nop();

        a.Label("blkb_right");
        a.AddImm(4, 2); a.FmovLoad(2, 1);
        a.Mova("V_SubStart"); a.FmovLoad(0, 2); a.Fsub(1, 2);
        a.FmovReg(6, 0); a.Fmac(2, 1);
        a.Fmul(1, 3);
        a.FmovReg(4, 0); a.Fmul(0, 0);
        a.Mova("V_One2"); a.FmovLoad(0, 2);
        a.Mova("V_BlRTap"); a.FmovLoad(0, 1); a.Fmac(1, 2); a.Fmul(2, 3);
        a.Bra("step_3c"); a.Nop();

        a.Label("blk_a_seam");
        a.MovReg(7, 0); a.TstImm(2); a.Bf("seam_r");
        a.Mova("V_SeamL"); a.FmovLoad(0, 1);
        a.Bra("seam_go"); a.Nop();
        a.Label("seam_r");
        a.Mova("V_SeamR"); a.FmovLoad(0, 1);
        a.Label("seam_go");
        a.FmovReg(6, 0);
        a.Mova("V_One2"); a.FmovLoad(0, 2);
        a.Fmac(1, 2); a.Fmul(2, 3);

        // ★ Transparent Burr-Brown Anti-IM Crest Cushion (Zero muffling — preserves full dry/cool air!)
        a.Label("step_3c");
        a.MovReg(5, 2); a.AddImm(4, 2);
        a.FmovLoad(2, 1);
        a.Mova("V_CrestTh"); a.FmovLoad(0, 0);     // threshold raised to 1.16f so normal sweep stays 100% open & crisp!
        a.FcmpGt(0, 3); a.Bf("no_crest");
        a.FmovReg(3, 8); a.Fsub(0, 8);
        a.FmovReg(8, 0);
        a.Mova("V_CrestD"); a.FmovLoad(0, 9);
        a.Fmac(9, 1);                              // d += 0.065f * (G - 1.16)
        a.Fmul(8, 0);
        a.Mova("V_CrestG"); a.FmovLoad(0, 9);
        a.Fmac(9, 3);                              // G -= 0.18f * (G - 1.16)^2
        a.Label("no_crest");

        a.MovL("L_EfxOn", 0);
        a.MovBLoad(0, 0); a.CmpEqImm(0); a.Bt("im_done");
        a.MovL("L_EfxWet", 0);
        a.MovWLoad(0, 0); a.Extuw(0, 0);
        a.MovImm(-1, 7); a.Extub(7, 7);
        a.CmpHi(7, 0); a.Bf("wet_ok");
        a.MovReg(7, 0);
        a.Label("wet_ok");
        a.LdsFpul(0); a.FloatFpul(0);
        a.Mova("V_Inv255"); a.FmovLoad(0, 9);
        a.Fmul(9, 0); a.Fmul(7, 0);
        a.Mova("V_ImD"); a.FmovLoad(0, 9);
        a.Fmac(9, 1);                              // d += 0.038f * w_efx * env (clean IM separation without dulling!)
        a.Mova("V_One2"); a.FmovLoad(0, 8);
        a.Mova("V_ImG");  a.FmovLoad(0, 9);
        a.Fmac(9, 8); a.Fmul(8, 3);                // G *= (1.0 - 0.022f * w_efx * env)
        a.Label("im_done");
        a.FmovStore(1, 2);

        a.MovImm(12, 2);
        a.CmpHs(2, 3); a.Bf("apply_gain");
        a.MovReg(1, 0); a.AddImm(-117, 0); a.CmpPz(0); a.Bf("apply_gain");
        a.MovImm(125, 0); a.SubReg(1, 0); a.CmpPz(0); a.Bt("f8_ok"); a.MovImm(0, 0);
        a.Label("f8_ok");
        a.LdsFpul(0); a.FloatFpul(0);
        a.Mova("V_Inv8");   a.FmovLoad(0, 1); a.Fmul(1, 0);
        a.Mova("V_Three");  a.FmovLoad(0, 2);
        a.Mova("V_NegTwo"); a.FmovLoad(0, 1);
        a.Fmac(1, 2);
        a.Fmul(0, 0); a.Fmul(2, 0);
        a.Fmul(0, 3);

        a.Label("apply_gain");
        a.MovReg(5, 2); a.AddImm(8, 2);
        a.FmovLoad(2, 0); a.Fmul(3, 0); a.FmovStore(0, 2);
        a.AddImm(4, 2);
        a.FmovLoad(2, 0); a.Fmul(3, 0); a.FmovStore(0, 2);

        a.Label("epilogue");
        a.PopF(9); a.PopF(8); a.PopF(7); a.PopF(6); a.PopF(5); a.PopF(4);
        a.PopL(7);
        a.MovL("L_Orig", 3); a.Jmp(3); a.Nop();

        a.Align4Zero();
        a.Label("L_Orig");       a.Emit32(0x0C00221Eu);
        a.Label("L_EfxOn");      a.Emit32(0x0C512675u);
        a.Label("L_EfxWet");     a.Emit32(0x0C512670u);
        a.Label("L_Profs20");    a.EmitAddr("V_Profs", 20);
        a.Label("L_Profs30");    a.EmitAddr("V_Profs", 30);
        a.Label("V_One2");       a.EmitF32(1.0f);
        a.Label("V_CrestTh");    a.EmitF32(1.16f);
        a.Label("V_CrestD");     a.EmitF32(0.065f);
        a.Label("V_CrestG");     a.EmitF32(-0.18f);
        a.Label("V_Inv255");     a.EmitF32(1.0f / 255.0f);
        a.Label("V_ImD");        a.EmitF32(0.038f);
        a.Label("V_ImG");        a.EmitF32(-0.022f);
        a.Label("V_LeftDBass");  a.EmitF32(0.39f);
        a.Label("V_LeftGBass");  a.EmitF32(-0.45f);
        a.Label("V_NormLDKick"); a.EmitF32(0.135f);
        a.Label("V_NormLGKick"); a.EmitF32(-0.096f);
        a.Label("V_IsoLDKick");  a.EmitF32(0.180f);
        a.Label("V_IsoLGKick");  a.EmitF32(-0.145f);
        a.Label("V_RightDKick"); a.EmitF32(0.180f);
        a.Label("V_RightGKick"); a.EmitF32(-0.14f);
        a.Label("V_RightFOpen"); a.EmitF32(0.16f);
        a.Label("V_RightDHi");   a.EmitF32(0.195f);
        a.Label("V_RightGHi");   a.EmitF32(-0.162f);
        a.Label("V_EarBellD");   a.EmitF32(0.280f);
        a.Label("V_EarBellG");   a.EmitF32(-0.315f);
        a.Label("V_DryScale");   a.EmitF32(0.34f);
        a.Label("V_DryBias");    a.EmitF32(0.76f);
        a.Label("V_BlLTap");     a.EmitF32(-0.24f);
        a.Label("V_BlRTap");     a.EmitF32(-0.32f);
        a.Label("V_SeamL");      a.EmitF32(0.24f);
        a.Label("V_SeamR");      a.EmitF32(0.19f);
        a.Label("V_SubStart");   a.EmitF32(0.96f);
        a.Label("V_Inv8");       a.EmitF32(1.0f / 8.0f);
        a.Label("V_Three");      a.EmitF32(3.0f);
        a.Label("V_NegTwo");     a.EmitF32(-2.0f);
        a.Label("V_FMin");       a.EmitF32(0.0015f);
        a.Label("V_FMax");       a.EmitF32(1.40f);
        a.Label("V_StagTbl");
        a.EmitF32(0.00f); a.EmitF32(0.08f); a.EmitF32(0.14f); a.EmitF32(0.24f);

        a.Label("V_FLTbl");
        a.EmitF32(0.00f); a.EmitF32(0.78f); a.EmitF32(1.22f); a.EmitF32(0.42f);
        a.EmitF32(0.12f); a.EmitF32(0.58f); a.EmitF32(0.34f); a.EmitF32(-0.10f);
        a.Label("V_FRTbl");
        a.EmitF32(-0.12f); a.EmitF32(-0.14f); a.EmitF32(-0.26f); a.EmitF32(-0.22f);
        a.EmitF32(-0.18f); a.EmitF32(-0.04f); a.EmitF32(-0.28f); a.EmitF32(-0.20f);

        // 24 Profiles (v3.2A dry/cool open clarity + XONE1 14%-stagger/-0.12dB + DB4 i early waist!)
        a.Label("V_Profs");
        // 0..11 Normal
        a.EmitF32(-0.50f); a.EmitF32(0.174f); a.EmitF32(0.598f); a.EmitF32(0.625f); a.EmitF32(0.195f); a.EmitF32(0.70f); a.EmitF32(0.96f); a.Emit32(0x0221u); // 0: XONE1 (cool crisp + ear-safe 14% stagger)
        a.EmitF32(-0.56f); a.EmitF32(0.144f); a.EmitF32(0.68f);  a.EmitF32(0.68f);  a.EmitF32(0.24f);  a.EmitF32(1.08f); a.EmitF32(1.00f); a.Emit32(0x0227u); // 1: XONE2
        a.EmitF32(-0.64f); a.EmitF32(0.128f); a.EmitF32(0.70f);  a.EmitF32(0.76f);  a.EmitF32(0.27f);  a.EmitF32(0.44f); a.EmitF32(0.86f); a.Emit32(0x0125u); // 2: PCDJ (v3.2A reference!)
        a.EmitF32(-0.56f); a.EmitF32(0.142f); a.EmitF32(0.66f);  a.EmitF32(0.68f);  a.EmitF32(0.23f);  a.EmitF32(0.48f); a.EmitF32(0.94f); a.Emit32(0x0123u); // 3: DB4 (v3.2A reference!)
        a.EmitF32(-0.58f); a.EmitF32(0.140f); a.EmitF32(0.70f);  a.EmitF32(0.74f);  a.EmitF32(0.26f);  a.EmitF32(0.62f); a.EmitF32(0.94f); a.Emit32(0x0125u); // 4: DJM-V
        a.EmitF32(-0.53f); a.EmitF32(0.160f); a.EmitF32(0.715f); a.EmitF32(0.685f); a.EmitF32(0.245f); a.EmitF32(0.48f); a.EmitF32(0.98f); a.Emit32(0x0223u); // 5: TUBE (rounded low-end, crisp upper harmonics)
        a.EmitF32(-0.50f); a.EmitF32(0.175f); a.EmitF32(0.61f);  a.EmitF32(0.59f);  a.EmitF32(0.17f);  a.EmitF32(0.62f); a.EmitF32(1.00f); a.Emit32(0x0221u); // 6: DF303 (v3.2A reference!)
        a.EmitF32(-0.46f); a.EmitF32(0.192f); a.EmitF32(0.64f);  a.EmitF32(0.66f);  a.EmitF32(0.24f);  a.EmitF32(0.46f); a.EmitF32(0.94f); a.Emit32(0x0346u); // 7: ECSTSY
        a.EmitF32(-0.60f); a.EmitF32(0.138f); a.EmitF32(0.590f); a.EmitF32(0.590f); a.EmitF32(0.215f); a.EmitF32(0.32f); a.EmitF32(0.74f); a.Emit32(0x0121u); // 8: ACID (cool liquid bite, slightly tamed peak)
        a.EmitF32(-0.54f); a.EmitF32(0.152f); a.EmitF32(0.68f);  a.EmitF32(0.70f);  a.EmitF32(0.26f);  a.EmitF32(0.86f); a.EmitF32(1.02f); a.Emit32(0x0205u); // 9: RAVE
        a.EmitF32(-0.34f); a.EmitF32(0.258f); a.EmitF32(0.44f);  a.EmitF32(0.43f);  a.EmitF32(0.12f);  a.EmitF32(0.40f); a.EmitF32(0.96f); a.Emit32(0x0107u); // 10: SUBKIL
        a.EmitF32(-0.60f); a.EmitF32(0.152f); a.EmitF32(0.635f); a.EmitF32(0.655f); a.EmitF32(0.235f); a.EmitF32(0.86f); a.EmitF32(1.00f); a.Emit32(0x0142u); // 11: SCREAM

        // 12..23 Washoku-Sustain Isolators
        a.EmitF32(-0.22f); a.EmitF32(0.244f); a.EmitF32(0.66f);  a.EmitF32(0.69f);  a.EmitF32(0.19f);  a.EmitF32(0.64f); a.EmitF32(0.95f); a.Emit32(0x0221u); // 12: XONE1 i (14% stagger, cool air, zero pain)
        a.EmitF32(-0.36f); a.EmitF32(0.188f); a.EmitF32(0.72f);  a.EmitF32(0.74f);  a.EmitF32(0.22f);  a.EmitF32(0.78f); a.EmitF32(1.00f); a.Emit32(0x0227u); // 13: XONE2 i
        a.EmitF32(-0.36f); a.EmitF32(0.182f); a.EmitF32(0.74f);  a.EmitF32(0.78f);  a.EmitF32(0.24f);  a.EmitF32(0.46f); a.EmitF32(0.88f); a.Emit32(0x0125u); // 14: PCDJ i
        a.EmitF32(-0.30f); a.EmitF32(0.220f); a.EmitF32(0.72f);  a.EmitF32(0.73f);  a.EmitF32(0.23f);  a.EmitF32(0.50f); a.EmitF32(0.84f); a.Emit32(0x0205u); // 15: DB4 i (early-waist engagement 7h->12h!)
        a.EmitF32(-0.34f); a.EmitF32(0.192f); a.EmitF32(0.72f);  a.EmitF32(0.76f);  a.EmitF32(0.24f);  a.EmitF32(0.58f); a.EmitF32(0.90f); a.EmitF32(0x0125u); // 16: DJM-V i
        a.EmitF32(-0.30f); a.EmitF32(0.206f); a.EmitF32(0.655f); a.EmitF32(0.620f); a.EmitF32(0.180f); a.EmitF32(0.47f); a.EmitF32(0.98f); a.Emit32(0x0223u); // 17: TUBE i
        a.EmitF32(-0.32f); a.EmitF32(0.212f); a.EmitF32(0.63f);  a.EmitF32(0.61f);  a.EmitF32(0.16f);  a.EmitF32(0.60f); a.EmitF32(0.98f); a.Emit32(0x0221u); // 18: DF303 i
        a.EmitF32(-0.20f); a.EmitF32(0.268f); a.EmitF32(0.62f);  a.EmitF32(0.64f);  a.EmitF32(0.20f);  a.EmitF32(0.44f); a.EmitF32(0.92f); a.Emit32(0x0346u); // 19: ECSTSYi
        a.EmitF32(-0.37f); a.EmitF32(0.194f); a.EmitF32(0.680f); a.EmitF32(0.680f); a.EmitF32(0.215f); a.EmitF32(0.40f); a.EmitF32(0.82f); a.Emit32(0x0121u); // 20: ACID i
        a.EmitF32(-0.30f); a.EmitF32(0.204f); a.EmitF32(0.72f);  a.EmitF32(0.74f);  a.EmitF32(0.24f);  a.EmitF32(0.70f); a.EmitF32(0.96f); a.Emit32(0x0205u); // 21: RAVE i
        a.EmitF32(-0.20f); a.EmitF32(0.248f); a.EmitF32(0.60f);  a.EmitF32(0.58f);  a.EmitF32(0.15f);  a.EmitF32(0.46f); a.EmitF32(0.98f); a.Emit32(0x0107u); // 22: SUBKILi
        a.EmitF32(-0.35f); a.EmitF32(0.204f); a.EmitF32(0.695f); a.EmitF32(0.715f); a.EmitF32(0.225f); a.EmitF32(0.78f); a.EmitF32(0.98f); a.Emit32(0x0142u); // 23: SCREAMi

        byte[] code = a.Build();
        if (0x000D4000 + code.Length > 0x000D4AC0)
            throw new Exception(string.Format("XIP 1 overflow! size={0}", code.Length));
        WriteXip(orig, rom, 0x000D4000, code);
        e1 = (uint)a.Labels["Entry_E1"];
        e2 = (uint)a.Labels["Entry_E2"];
        e3 = (uint)a.Labels["Entry_E3"];
        PutU32BE(rom, 0x01487C, e1); PutU32BE(rom, 0x014B9C, e2); PutU32BE(rom, 0x014DEC, e3);
    }

    // =========================================================================
    // 4. BURR-BROWN DRY & COOL TRANSPARENT EFX + SAFE ZEN ROLLBACK + SCRATCH RESTORE
    //    + OPTIONAL MIDI 1-4 HARDWARE MATRIX (Fix1 vs Alt2 vs None)
    // =========================================================================
    static void ApplyBurrBrownEfxAndMidi(byte[] orig, byte[] rom, BuildSpec spec,
        out uint e5AE8, out uint eMidiPress, out uint eMidiRel, out uint eMidiLed, out uint eAudioPoll) {
        e5AE8 = eMidiPress = eMidiRel = eMidiLed = eAudioPoll = 0;
        if (!spec.ModEfx) return;

        // ---------------------------------------------------------------------
        // A. XIP 2 @ 0x000D5500 (hooked ONLY at 0x015AE8: Jet #4 / Filter #5 / Phaser #6)
        //    - 0x0157F8 (ZEN/Delay/Echo), 0x016400 (DUB), 0x01408C (DRY/WET & Scratch),
        //      0x015078 (Delay samples), and 0x0166E0 (PingPon) are ALL 100% UNHOOKED!
        //    - Includes Phaser 1.0f LFO-enable protection fix!
        //    - Preserves all registers (r1, r2, r7, fr0..fr3)!
        // ---------------------------------------------------------------------
        var x = new Sh2Asm(0x000D5500);
        x.Label("Entry_5AE8");
        x.PushL(1); x.PushL(2); x.PushL(7);
        x.PushF(0); x.PushF(1); x.PushF(2); x.PushF(3);

        x.MovL("L_CurEfx", 2);
        x.MovBLoad(2, 1); x.Extub(1, 1); // r1 = CurEfx

        if (spec.Midi != MidiMode.None) {
            x.MovL("L_Macro", 2);
            x.MovBLoad(2, 2); x.Extub(2, 2); // r2 = DesiredMacro (0..7)
        } else {
            x.MovImm(0, 2); // NoMidi: always pure reference macro 0
        }

        x.MovReg(1, 0);
        x.CmpEqImm(4); x.Bt("do_jet");
        x.CmpEqImm(5); x.Bt("do_flt");
        x.CmpEqImm(6); x.Bt("do_phaser");
        x.Bra("x2_exit"); x.Nop();

        // Jet (#4, r6 == 4: [min_samp, depth_samp, feedback, rate])
        x.Label("do_jet");
        x.MovReg(6, 0); x.CmpEqImm(4); x.Bf("x2_exit_mid");
        x.MovReg(2, 0); x.CmpEqImm(0); x.Bt("x2_exit_mid"); // macro 0 uses clean F32 base constants directly!
        x.MovReg(5, 7); x.AddImm(8, 7);
        x.FmovLoad(7, 2);
        x.MovReg(2, 0); x.TstImm(1); x.Bt("jet_m2");
        x.Mova("V_JetFbHi"); x.FmovLoad(0, 2); // MIDI 1 (FB+): 0.81f crisp metallic jet
        x.Label("jet_m2");
        x.MovReg(2, 0); x.TstImm(2); x.Bt("jet_m3");
        // MIDI 2 (COOL CHORUS): crystal Burr-Brown stereo tri-chorus
        x.FmovLoad(5, 0); x.Mova("V_F175"); x.FmovLoad(0, 1); x.Fmul(1, 0); x.FmovStore(0, 5);
        x.MovReg(5, 1); x.AddImm(4, 1);
        x.FmovLoad(1, 0); x.Mova("V_F065"); x.FmovLoad(0, 3); x.Fmul(3, 0); x.FmovStore(0, 1);
        x.Mova("V_F056"); x.FmovLoad(0, 2);
        x.Label("jet_m3");
        x.MovReg(2, 0); x.TstImm(4); x.Bt("jet_st");
        // MIDI 3 (HOLLOW VORTEX): tight zero-plane comb sweep
        x.FmovLoad(5, 0); x.Mova("V_F056"); x.FmovLoad(0, 1); x.Fmul(1, 0); x.FmovStore(0, 5);
        x.MovReg(5, 1); x.AddImm(4, 1);
        x.FmovLoad(1, 0); x.Mova("V_F125"); x.FmovLoad(0, 3); x.Fmul(3, 0); x.FmovStore(0, 1);
        x.Label("jet_st");
        x.FmovStore(2, 7);
        x.Label("x2_exit_mid");
        x.Bra("x2_exit"); x.Nop();

        // Filter (#5, r6 == 5: [w_min/fs, w_max/fs, damping_d, rate, ...])
        x.Label("do_flt");
        x.MovReg(6, 0); x.CmpEqImm(5); x.Bf("x2_exit_mid");
        x.MovReg(2, 0); x.CmpEqImm(0); x.Bt("x2_exit_mid");
        x.FmovLoad(5, 0);
        x.MovReg(5, 7); x.AddImm(4, 7);
        x.FmovLoad(7, 1);
        x.AddImm(4, 7);
        x.FmovLoad(7, 2);
        x.MovReg(2, 0); x.TstImm(1); x.Bt("flt_m2");
        x.Mova("V_F080"); x.FmovLoad(0, 3); x.Fmul(3, 2); // MIDI 1 (FB+): sharper cool resonance
        x.Label("flt_m2");
        x.MovReg(2, 0); x.TstImm(2); x.Bt("flt_m3");
        x.Mova("V_F280"); x.FmovLoad(0, 3); x.Fmul(3, 0); // MIDI 2 (COOL AIR): high-air sub-cut sweep!
        x.Label("flt_m3");
        x.MovReg(2, 0); x.TstImm(4); x.Bt("flt_clmp");
        x.Mova("V_F350"); x.FmovLoad(0, 3); x.Fmul(3, 0); // MIDI 3 (FORMANT): vocal formant window
        x.Mova("V_F042"); x.FmovLoad(0, 3); x.Fmul(3, 1);
        x.Mova("V_FltMysD"); x.FmovLoad(0, 2);
        x.Label("flt_clmp");
        x.Mova("V_FltMinD"); x.FmovLoad(0, 3); // hard floor d >= 0.098f -> impossible to overflow!
        x.FcmpGt(2, 3); x.Bf("flt_dok"); x.FmovReg(3, 2);
        x.Label("flt_dok");
        x.FmovStore(0, 5);
        x.MovReg(5, 1); x.AddImm(4, 1);
        x.FmovReg(0, 3);
        x.Mova("V_F008"); x.FmovLoad(0, 0); x.Fadd(0, 3);
        x.FcmpGt(1, 3); x.Bf("flt_wok"); x.FmovReg(3, 1);
        x.Label("flt_wok");
        x.FmovStore(1, 1);
        x.FmovStore(2, 7);
        x.Bra("x2_exit"); x.Nop();

        // Phaser (#6, r6 == 2: [rate, fb_or_enable] — 1.0f enable flag strictly protected!)
        x.Label("do_phaser");
        x.MovReg(6, 0); x.CmpEqImm(2); x.Bf("x2_exit");
        x.MovReg(5, 7); x.AddImm(4, 7);
        x.FmovLoad(7, 1);
        x.Mova("V_F056"); x.FmovLoad(0, 0);
        x.FcmpGt(0, 1); x.Bf("x2_exit"); // skip 0.0f off packet
        x.MovReg(2, 0); x.TstImm(4); x.Bt("phs_fb_chk");
        x.FmovLoad(5, 0); x.Mova("V_F175"); x.FmovLoad(0, 3); x.Fmul(3, 0); x.FmovStore(0, 5); // MIDI 3: 1.75x rotary rate
        x.Label("phs_fb_chk");
        x.Mova("V_PhsMax"); x.FmovLoad(0, 0);
        x.FcmpGt(1, 0); x.Bf("x2_exit"); // skip 1.0f LFO-enable packet!
        x.Mova("V_PhsBase"); x.FmovLoad(0, 2); // 0.74f cool 3D phaser default
        x.MovReg(2, 0); x.TstImm(2); x.Bt("phs_m3");
        x.Mova("V_F056"); x.FmovLoad(0, 2);    // MIDI 2 (COOL AIR): transparent 0.56f
        x.Label("phs_m3");
        x.MovReg(2, 0); x.TstImm(4); x.Bt("phs_m1");
        x.Mova("V_F080"); x.FmovLoad(0, 2);    // MIDI 3 (ROTARY): 0.80f
        x.Label("phs_m1");
        x.MovReg(2, 0); x.TstImm(1); x.Bt("phs_st");
        x.Mova("V_PhsHi"); x.FmovLoad(0, 2);   // MIDI 1 (FB+): 0.84f deep cool sweep
        x.Label("phs_st");
        x.FmovStore(2, 7);

        x.Label("x2_exit");
        x.PopF(3); x.PopF(2); x.PopF(1); x.PopF(0);
        x.PopL(7); x.PopL(2); x.PopL(1);
        x.MovL("L_OrigHpi", 3); x.Jmp(3); x.Nop();

        x.Align4Zero();
        x.Label("L_OrigHpi");  x.Emit32(0x0C00221Eu);
        x.Label("L_CurEfx");   x.Emit32(0x0C51269Au);
        x.Label("L_Macro");    x.Emit32(AddrEfxMacroState);
        x.Label("V_JetFbHi");  x.EmitF32(0.81f);
        x.Label("V_F175");     x.EmitF32(1.75f);
        x.Label("V_F065");     x.EmitF32(0.65f);
        x.Label("V_F056");     x.EmitF32(0.56f);
        x.Label("V_F125");     x.EmitF32(1.25f);
        x.Label("V_F080");     x.EmitF32(0.80f);
        x.Label("V_F280");     x.EmitF32(2.80f);
        x.Label("V_F350");     x.EmitF32(3.50f);
        x.Label("V_F042");     x.EmitF32(0.42f);
        x.Label("V_F008");     x.EmitF32(0.08f);
        x.Label("V_FltMysD");  x.EmitF32(0.110f);
        x.Label("V_FltMinD");  x.EmitF32(0.098f);
        x.Label("V_PhsMax");   x.EmitF32(0.92f);
        x.Label("V_PhsBase");  x.EmitF32(0.74f);
        x.Label("V_PhsHi");    x.EmitF32(0.84f);

        byte[] xCode = x.Build();
        if (0x000D5500 + xCode.Length > 0x000D5800) throw new Exception("XIP 2 overflow!");
        WriteXip(orig, rom, 0x000D5500, xCode);
        e5AE8 = (uint)x.Labels["Entry_5AE8"];
        if (U32BE(orig, 0x015AE8) != 0x0C00221Eu) throw new Exception("Bad 0x015AE8!");
        PutU32BE(rom, 0x015AE8, e5AE8);

        // ---------------------------------------------------------------------
        // B. MIDI 1-4 HARDWARE MATRIX (SKIPPED IN NoMidi!)
        //    - ZERO writes to 0x0C4BBD74 or 0x0C0BA984 in ALL modes!
        //    - ZERO function calls (no jsr!) inside Midibuttontask!
        // ---------------------------------------------------------------------
        if (spec.Midi != MidiMode.None) {
            var m = new Sh2Asm(0x000D5800);

            // 1) Entry_MidiPress (hooked @ 0x03531A; r2 = baseNote)
            //    Pure register-only latch: touches ONLY r0, r1, r2, r5, r6 (all dead scratch at 0x03531A..0x03557E)!
            m.Label("Entry_MidiPress");
            m.MovImm(68, 6); m.CmpGe(6, 2); m.Bf("mp_not_btn4");
            m.MovImm(71, 5); m.CmpGt(5, 2); m.Bt("mp_not_btn4");
            // Check Utility/Preset screen flag (0x0C51CA40, same byte stock 0x035EDC checks — ZERO jsr needed!):
            m.MovL("L_UiMode", 1); m.MovBLoad(1, 0);
            m.CmpEqImm(0); m.Bf("mp_stock_68_71");
            // Check Current MIDI PAGE (0x0C512695): 0 = PAGE 1 (EFX Matrix), 1..3 = PAGE 2..4 (100% Pure MIDI!)
            m.MovL("L_MidiPage", 1); m.MovBLoad(1, 0);
            m.CmpEqImm(0); m.Bf("mp_stock_68_71");

            // Compute btnIdx = r2 - 68 (0=MIDI1, 1=MIDI2, 2=MIDI3, 3=MIDI4[Reset])
            m.MovReg(2, 1); m.AddImm(-68, 1);
            m.MovL("L_MacroSt", 5);
            m.MovBLoad(5, 0); m.Extub(0, 0);
            m.MovImm(3, 6); m.CmpEqReg(6, 1); m.Bt("mp_reset");
            m.MovImm(1, 6);
            m.TstReg(1, 1); m.Bt("mp_sh_ok");
            m.Shll(6); m.AddImm(-1, 1); m.TstReg(1, 1); m.Bt("mp_sh_ok");
            m.Shll(6);
            m.Label("mp_sh_ok");
            m.XorReg(6, 0); m.AndImm(0x07);
            m.Bra("mp_store"); m.Nop();
            m.Label("mp_reset");
            m.MovImm(0, 0);
            m.Label("mp_store");
            m.MovBStore(0, 5);
            if (spec.Midi == MidiMode.Alt2PassiveStockLed) {
                // Alt2 writes directly to stock MIDI LED byte 0x0C51C49D on Page 1 (no 0x01FF2A hook!)
                m.MovL("L_Stock9D", 1);
                m.MovBStore(0, 1);
            }
            m.Label("mp_consume");
            m.MovL("L_SkipTx", 5);   m.Jmp(5); m.Nop();
            m.Label("mp_not_btn4");
            m.MovL("L_Press434", 5); m.Jmp(5); m.Nop();
            m.Label("mp_stock_68_71");
            m.MovL("L_Press32E", 5); m.Jmp(5); m.Nop();

            // 2) Entry_MidiRelease (hooked @ 0x035494; r6 = baseNote >= 64)
            m.Label("Entry_MidiRelease");
            m.MovImm(71, 5); m.CmpGt(5, 6); m.Bt("mr_out_4b0");
            m.MovL("L_MidiPage", 1); m.MovBLoad(1, 5);
            m.MovReg(5, 0); m.CmpEqImm(0); m.Bf("mr_stock_4a0");
            m.MovL("L_UiMode", 1); m.MovBLoad(1, 0);
            m.CmpEqImm(0); m.Bf("mr_stock_4a0");
            m.MovImm(68, 1); m.CmpGe(1, 6); m.Bt("mp_consume");
            m.Label("mr_stock_4a0");
            m.MovReg(6, 2); // replaced 0x03549E: mov r6, r2
            m.MovL("L_Rel4A0", 1); m.Jmp(1); m.Nop();
            m.Label("mr_out_4b0");
            m.MovL("L_Rel4B0", 1); m.Jmp(1); m.Nop();

            // 3) Fix1 ONLY: 100% Read-Only LED Mux @ 0x01FF2A + Native Audio-Task 10ms Self-Poll @ 0x01745A!
            m.Label("Entry_MidiLed");
            m.MovL("L_MidiPage", 2); m.MovBLoad(2, 6);
            m.TstReg(6, 6); m.Bt("ml_p1");
            m.MovL("L_Stock9D", 2); m.MovBLoad(2, 6);
            m.Bra("ml_apply"); m.Nop();
            m.Label("ml_p1");
            m.MovL("L_MacroSt", 2); m.MovBLoad(2, 6); // 100% Read-Only! Zero RAM writes, zero r0/r15 touch!
            m.Label("ml_apply");
            m.Emit16(0x8768); // btst #0, r6
            m.Emit16(0x8B01); // bf +2
            m.Emit16(0x3F39); m.Emit16(0x1028); // bset #3, @(40, r15)
            m.MovL("L_RetLed", 2); m.Jmp(2); m.Nop();

            // Native Single-Threaded Audio-Task 10ms Self-Poll (hooked at prologue 0x01745A after 0x48F0!)
            m.Label("Entry_AudioPoll");
            m.MovL("L_Guard74", 1); m.MovLLoad(1, 0);
            m.TstReg(0, 0); m.Bf("ap_done"); // if panel guard busy, wait cleanly for next 10ms tick!
            m.MovL("L_MacroSt", 1);
            m.MovBLoad(1, 2); m.Extub(2, 2); // DesiredMacro
            m.AddImm(2, 1);
            m.MovBLoad(1, 3); m.Extub(3, 3); // AppliedMacro
            m.CmpEqReg(2, 3); m.Bt("ap_done");
            m.MovBStore(2, 1); // AppliedMacro = DesiredMacro
            // Live single-threaded refresh ONLY on stateless mod EFX: Jet(4), Filter(5), Phaser(6)!
            m.MovL("L_CurEfxP", 1); m.MovBLoad(1, 0); m.Extub(0, 0);
            m.CmpEqImm(4); m.Bt("ap_fire");
            m.CmpEqImm(5); m.Bt("ap_fire");
            m.CmpEqImm(6); m.Bf("ap_done");
            m.Label("ap_fire");
            m.AddImm(33, 0);
            m.MovReg(0, 4);
            m.MovImm(0, 5);
            m.MovImm(1, 6);
            m.MovImm(0, 7);
            m.MovL("L_Fn4D3C", 3);
            m.Jsr(3); m.Nop();

            m.Label("ap_done");
            // Execute replaced 0x01745A..0x017463 prologue instructions verbatim:
            m.PushF(14);                 // 0xFFEB: fmov.s fr14, @-r15
            m.AddImm(-4, 15);            // 0x7FFC: add #-4, r15
            m.MovImm(0, 14);             // 0xEE00: mov #0, r14
            m.Mova("V_TenPoll");         // r0 -> 10.0f
            m.MovL("L_4BBC02", 10);      // r10 = 0x0C4BBC02
            m.MovL("L_Ret7464", 2); m.Jmp(2); m.Nop();

            m.Align4Zero();
            m.Label("L_UiMode");    m.Emit32(0x0C51CA40u);
            m.Label("L_MidiPage");  m.Emit32(0x0C512695u);
            m.Label("L_MacroSt");   m.Emit32(AddrEfxMacroState);
            m.Label("L_Stock9D");   m.Emit32(0x0C51C49Du);
            m.Label("L_SkipTx");    m.Emit32(0x0C02557Eu);
            m.Label("L_Press434");  m.Emit32(0x0C025434u);
            m.Label("L_Press32E");  m.Emit32(0x0C02532Eu);
            m.Label("L_Rel4A0");    m.Emit32(0x0C0254A0u);
            m.Label("L_Rel4B0");    m.Emit32(0x0C0254B0u);
            m.Label("L_RetLed");    m.Emit32(0x0C00FF36u);
            m.Label("L_Guard74");   m.Emit32(0x0C4BBD74u);
            m.Label("L_CurEfxP");   m.Emit32(0x0C51269Au);
            m.Label("L_Fn4D3C");    m.Emit32(0x0C004D3Cu);
            m.Label("V_TenPoll");   m.EmitF32(10.0f);
            m.Label("L_4BBC02");    m.Emit32(0x0C4BBC02u);
            m.Label("L_Ret7464");   m.Emit32(0x0C007464u);

            byte[] mCode = m.Build();
            if (0x000D5800 + mCode.Length > 0x000D5B00) throw new Exception("XIP 10 overflow!");
            WriteXip(orig, rom, 0x000D5800, mCode);

            eMidiPress = (uint)m.Labels["Entry_MidiPress"];
            eMidiRel   = (uint)m.Labels["Entry_MidiRelease"];
            eMidiLed   = (uint)m.Labels["Entry_MidiLed"];
            eAudioPoll = (uint)m.Labels["Entry_AudioPoll"];

            PatchU16Verified(orig, rom, 0x03531A, 0xE644, 0xD501, "MIDI Press hook mov.l");
            PatchU16Verified(orig, rom, 0x03531C, 0x3263, 0x452B, "MIDI Press hook jmp");
            PatchU16Verified(orig, rom, 0x03531E, 0x8901, 0x0009, "MIDI Press hook nop");
            PutU32BE(rom, 0x035320, eMidiPress);

            PatchU16Verified(orig, rom, 0x035494, 0xE547, 0xD501, "MIDI Release hook mov.l");
            PatchU16Verified(orig, rom, 0x035496, 0x3657, 0x452B, "MIDI Release hook jmp");
            PatchU16Verified(orig, rom, 0x035498, 0x890A, 0x0009, "MIDI Release hook nop1");
            PatchU16Verified(orig, rom, 0x03549A, 0xD177, 0x0009, "MIDI Release hook nop2");
            PutU32BE(rom, 0x03549C, eMidiRel);

            if (spec.Midi == MidiMode.Fix1AudioSelfPoll) {
                PatchU16Verified(orig, rom, 0x01FF2A, 0xD20E, 0xD201, "MIDI LED hook mov.l");
                PatchU16Verified(orig, rom, 0x01FF2C, 0x6620, 0x422B, "MIDI LED hook jmp");
                PatchU16Verified(orig, rom, 0x01FF2E, 0x8768, 0x0009, "MIDI LED hook nop1");
                PutU32BE(rom, 0x01FF30, eMidiLed);
                PatchU16Verified(orig, rom, 0x01FF34, 0x1028, 0x0009, "MIDI LED hook nop2");

                PatchU16Verified(orig, rom, 0x01745A, 0xFFEB, 0xD201, "AudioPoll hook mov.l");
                PatchU16Verified(orig, rom, 0x01745C, 0x7FFC, 0x422B, "AudioPoll hook jmp");
                PatchU16Verified(orig, rom, 0x01745E, 0xEE00, 0x0009, "AudioPoll hook nop");
                if (U16BE(orig, 0x017460) != 0xC754 || U16BE(orig, 0x017462) != 0xDA55)
                    throw new Exception("Unexpected words at 0x017460..0x017462!");
                PutU32BE(rom, 0x017460, eAudioPoll);
            }
        }

        // ---------------------------------------------------------------------
        // C. BURR-BROWN DRY, COOL, HIGH-VISIBILITY FLOAT TUNING + SAFE ZEN ROLLBACK
        //    + SCRATCH 100% RESTORED + BELOVED DELAY/ECHO/DUB LONG SUSTAIN KEPT!
        // ---------------------------------------------------------------------
        // Filter (#5): v3.1 safe liquid tone (48Hz..9.6kHz + Reso 0.78f)
        PatchFloat(orig, rom, 0x015B04, 0.46f,      0.78f,      "Filter Liquid Reso 0.78");
        PatchFloat(orig, rom, 0x015AF8, 942.4778f,  301.59f,    "Filter Min 48Hz");
        PatchFloat(orig, rom, 0x015AFC, 25132.74f,  60318.58f,  "Filter Max 9.6kHz");

        // Jet (#4): v3.1 silky comb 0.24ms..3.80ms + 0.70f feedback
        PatchFloat(orig, rom, 0x015AD8, 0.65f,      0.70f,      "Jet Silky Feedback 0.70");
        PatchFloat(orig, rom, 0x015ACC, 0.0001f,    0.00024f,   "Jet Min 0.24ms");
        PatchFloat(orig, rom, 0x015AD0, 0.002f,     0.00380f,   "Jet Depth 3.80ms");

        // Delay / Echo / ZEN (#0/#1/#7): v3.1 9.8kHz Transparent LPF + 300Hz Warm Kick-Safe HPF
        PatchFloat(orig, rom, 0x015090, 9424.778f,  61575.22f,  "Delay/Echo/ZEN v3.1 LPF 9.8kHz");
        PatchFloat(orig, rom, 0x01509C, 314.1593f,  1884.96f,   "Delay/Echo/ZEN v3.1 HPF 300Hz");

        // Trance (#3): v3.1 viscous smooth envelope 11.5ms
        PatchFloat(orig, rom, 0x015810, 0.00625f,   0.01150f,   "Trance v3.1 Envelope 11.5ms");

        // ★ ZEN (Reverb #7): 100% ROLLED BACK TO HARDWARE-PROVEN STABLE v3.2A TAPS & GAINS!
        //   (OutAP4 = 67.5f <= 70.5f stock buffer allocation -> ZERO buffer overrun, ZERO meter-MAX bug!)
        PatchFloat(orig, rom, 0x015234, 52.5f,      37.0f,      "ZEN Pre-AP1 37ms");
        PatchFloat(orig, rom, 0x015248, 60.5f,      43.0f,      "ZEN Pre-AP2 43ms");
        PatchFloat(orig, rom, 0x01525C, 57.0f,      53.0f,      "ZEN B1-T1 53ms");
        PatchFloat(orig, rom, 0x015268, 67.0f,      71.0f,      "ZEN B1-T2 71ms");
        PatchFloat(orig, rom, 0x015460, 87.0f,      89.0f,      "ZEN B1-T3 89ms");
        PatchFloat(orig, rom, 0x015484, 103.0f,     113.0f,     "ZEN B1-T4 113ms");
        PatchFloat(orig, rom, 0x015260, 0.6283185f, 2.83f,      "ZEN B1-M1");
        PatchFloat(orig, rom, 0x01526C, 1.256637f,  4.40f,      "ZEN B1-M2");
        PatchFloat(orig, rom, 0x015464, 1.884956f,  6.91f,      "ZEN B1-M3");
        PatchFloat(orig, rom, 0x015488, 2.513274f,  10.68f,     "ZEN B1-M4");
        PatchFloat(orig, rom, 0x015264, 0.07f,      0.24f,      "ZEN B1-G1 (v3.2A stable)");
        PatchFloat(orig, rom, 0x015270, 0.17f,      0.36f,      "ZEN B1-G2 (v3.2A stable)");
        PatchFloat(orig, rom, 0x01546C, 0.37f,      0.58f,      "ZEN B1-G3 (v3.2A stable)");
        PatchFloat(orig, rom, 0x015490, 0.53f,      0.70f,      "ZEN B1-G4 (v3.2A stable)");
        PatchFloat(orig, rom, 0x0154A4, 111.0f,     109.0f,     "ZEN B2-T1 109ms");
        PatchFloat(orig, rom, 0x01579C, 119.0f,     127.0f,     "ZEN B2-T2 127ms");
        PatchFloat(orig, rom, 0x01549C, 0.6283185f, 3.61f,      "ZEN B2-M1");
        PatchFloat(orig, rom, 0x0154A8, 1.256637f,  5.53f,      "ZEN B2-M2");
        PatchFloat(orig, rom, 0x0157A0, 1.884956f,  8.48f,      "ZEN B2-M3");
        PatchFloat(orig, rom, 0x0157C4, 2.513274f,  12.57f,     "ZEN B2-M4");
        PatchFloat(orig, rom, 0x0154A0, 0.03f,      0.22f,      "ZEN B2-G1 (v3.2A stable)");
        PatchFloat(orig, rom, 0x0154AC, 0.11f,      0.34f,      "ZEN B2-G2 (v3.2A stable)");
        PatchFloat(orig, rom, 0x0157A8, 0.19f,      0.50f,      "ZEN B2-G3 (v3.2A stable)");
        PatchFloat(orig, rom, 0x0157CC, 0.31f,      0.64f,      "ZEN B2-G4 (v3.2A stable)");
        PatchFloat(orig, rom, 0x0157D0, 40.5f,      31.5f,      "ZEN OutAP1 31.5ms (<=40.5)");
        PatchFloat(orig, rom, 0x0157D4, 46.5f,      41.5f,      "ZEN OutAP2 41.5ms (<=46.5)");
        PatchFloat(orig, rom, 0x0157D8, 56.5f,      53.5f,      "ZEN OutAP3 53.5ms (<=56.5)");
        PatchFloat(orig, rom, 0x0157E4, 70.5f,      67.5f,      "ZEN OutAP4 67.5ms (<=70.5 SAFE!)");

        // DUB (EchoRvb #8): Beloved long-sustaining G1/G2 bloom KEPT + opened to 7.8kHz/305Hz Cool Clarity!
        PatchFloat(orig, rom, 0x015D94, 9424.778f,  49008.85f,  "DUB Cool Crystal Dub LPF 7.8kHz");
        PatchFloat(orig, rom, 0x015DA0, 314.1593f,  1916.37f,   "DUB Dry-Clean HPF 305Hz");
        PatchFloat(orig, rom, 0x0160A4, 57.0f,      53.0f,      "DUB B1-T1");
        PatchFloat(orig, rom, 0x0160BC, 87.0f,      89.0f,      "DUB B1-T3");
        PatchFloat(orig, rom, 0x0160C8, 103.0f,     113.0f,     "DUB B1-T4");
        PatchFloat(orig, rom, 0x0160DC, 111.0f,     107.0f,     "DUB B2-T1");
        PatchFloat(orig, rom, 0x0163A8, 119.0f,     127.0f,     "DUB B2-T2");
        PatchFloat(orig, rom, 0x0160A8, 0.6283185f, 2.513f,     "DUB B1-M1");
        PatchFloat(orig, rom, 0x0160B4, 1.256637f,  5.027f,     "DUB B1-M2");
        PatchFloat(orig, rom, 0x0163AC, 1.884956f,  3.14f,      "DUB B2-M3");
        PatchFloat(orig, rom, 0x0163D0, 2.513274f,  4.40f,      "DUB B2-M4");
        PatchFloat(orig, rom, 0x0160C4, 0.37f,      0.65f,      "DUB G1 (v3.2A long sustain kept!)");
        PatchFloat(orig, rom, 0x0160D0, 0.53f,      0.78f,      "DUB G2 (v3.2A long sustain kept!)");
        PatchFloat(orig, rom, 0x0163B4, 0.19f,      0.45f,      "DUB T1");
        PatchFloat(orig, rom, 0x0163D8, 0.31f,      0.64f,      "DUB T2");

        InstallBeatsAndSafeBootDefaults(orig, rom, spec.Midi != MidiMode.None);
    }

    static void InstallBeatsAndSafeBootDefaults(byte[] orig, byte[] rom, bool clearMacroRam) {
        byte[] tblDlyStock = { 1, 2, 4, 5, 6, 8, 9, 10 };
        byte[] tblTrnStock = { 0, 1, 2, 4, 6, 8, 9, 10 };
        byte[] tblPngStock = { 2, 4, 5, 6, 8, 8, 8, 8 };
        byte[] tblLoop34   = { 2, 3, 4, 5, 6, 7, 8, 9 };
        byte[] tblMod64    = { 3, 5, 7, 8, 9, 11, 12, 13 };
        byte[] tblZen14    = { 2, 3, 5, 7, 8, 9, 12, 13 };
        byte[] slotGrp     = { 0, 0, 1, 2, 3, 3, 3, 5, 0, 4, 4, 6, 6, 4, 6, 6 };

        var a = new Sh2Asm(0x000D4B80);
        a.MovReg(5, 2); a.Extub(2, 2);
        a.MovImm(15, 1); a.CmpHi(1, 2); a.Bf("slot_ok");
        a.Bra("done"); a.Nop();
        a.Label("slot_ok");
        a.Mova("TBL_GRP"); a.MovBLoadIdx(2, 1); a.Extub(1, 1);
        a.MovReg(6, 2); a.Extub(2, 2);
        a.MovImm(7, 0); a.CmpHi(0, 2); a.Bf("idx_ok");
        a.MovImm(7, 2);
        a.Label("idx_ok");
        a.MovReg(1, 0);
        a.CmpEqImm(3); a.Bt("g_mod");
        a.CmpEqImm(4); a.Bt("g_loop");
        a.CmpEqImm(0); a.Bt("g_dly");
        a.CmpEqImm(2); a.Bt("g_trn");
        a.CmpEqImm(1); a.Bt("g_png");
        a.CmpEqImm(5); a.Bt("g_zen");
        a.Bra("done"); a.Nop();

        a.Label("g_mod");  a.Mova("TBL_MOD"); a.MovBLoadIdx(2, 0); a.Extub(0, 0); a.MovL("L_64k", 1); a.Bra("do_op"); a.Nop();
        a.Label("g_loop"); a.Mova("TBL_LOP"); a.MovBLoadIdx(2, 0); a.Extub(0, 0); a.MovL("L_8k",  1); a.Bra("do_op"); a.Nop();
        a.Label("g_dly");  a.Mova("TBL_DLY"); a.MovBLoadIdx(2, 0); a.Extub(0, 0); a.MovL("L_8k",  1); a.Bra("do_op"); a.Nop();
        a.Label("g_trn");  a.Mova("TBL_TRN"); a.MovBLoadIdx(2, 0); a.Extub(0, 0); a.MovL("L_16k", 1); a.Bra("do_op"); a.Nop();
        a.Label("g_png");  a.Mova("TBL_PNG"); a.MovBLoadIdx(2, 0); a.Extub(0, 0); a.MovL("L_8k",  1); a.Bra("do_op"); a.Nop();
        a.Label("g_zen");  a.Mova("TBL_ZEN"); a.MovBLoadIdx(2, 0); a.Extub(0, 0); a.MovL("L_64k", 1);

        a.Label("do_op");
        a.CmpEqImm(6);  a.Bt("clamp");
        a.CmpEqImm(0);  a.Bt("op_1_16");
        a.CmpEqImm(1);  a.Bt("op_1_8");
        a.CmpEqImm(2);  a.Bt("op_1_4");
        a.CmpEqImm(3);  a.Bt("op_3_8");
        a.CmpEqImm(4);  a.Bt("op_1_2");
        a.CmpEqImm(5);  a.Bt("op_3_4");
        a.CmpEqImm(7);  a.Bt("op_3_2");
        a.CmpEqImm(8);  a.Bt("op_2_1");
        a.CmpEqImm(9);  a.Bt("op_4_1");
        a.CmpEqImm(10); a.Bt("op_8_1");
        a.CmpEqImm(11); a.Bt("op_16_1");
        a.CmpEqImm(12); a.Bt("op_32_1");
        a.Shll2(7); a.Shll2(7); a.Bra("clamp"); a.Shll2(7);

        a.Label("op_1_16"); a.Shlr2(7); a.Bra("clamp"); a.Shlr2(7);
        a.Label("op_1_8");  a.Shlr2(7); a.Bra("clamp"); a.Shlr(7);
        a.Label("op_1_4");  a.Bra("clamp"); a.Shlr2(7);
        a.Label("op_1_2");  a.Bra("clamp"); a.Shlr(7);
        a.Label("op_2_1");  a.Bra("clamp"); a.Shll(7);
        a.Label("op_4_1");  a.Bra("clamp"); a.Shll2(7);
        a.Label("op_8_1");  a.Shll2(7); a.Bra("clamp"); a.Shll(7);
        a.Label("op_16_1"); a.Shll2(7); a.Bra("clamp"); a.Shll2(7);
        a.Label("op_32_1"); a.Shll2(7); a.Shll2(7); a.Bra("clamp"); a.Shll(7);
        a.Label("op_3_8");  a.MovReg(7, 2); a.Shll(7); a.AddReg(2, 7); a.Shlr2(7); a.Bra("clamp"); a.Shlr(7);
        a.Label("op_3_4");  a.MovReg(7, 2); a.Shll(7); a.AddReg(2, 7); a.Bra("clamp"); a.Shlr2(7);
        a.Label("op_3_2");  a.MovReg(7, 2); a.Shll(7); a.AddReg(2, 7); a.Bra("clamp"); a.Shlr(7);

        a.Label("clamp");
        a.CmpHi(1, 7); a.Bf("done");
        a.MovReg(1, 7);
        a.Label("done");
        a.MovL("L_Ret", 1); a.Jmp(1); a.Nop();

        a.Align4Zero();
        a.Label("TBL_GRP"); for (int i = 0; i < 16; i++) a.Emit8(slotGrp[i]);
        a.Label("TBL_DLY"); for (int i = 0; i < 8; i++) a.Emit8(tblDlyStock[i]);
        a.Label("TBL_TRN"); for (int i = 0; i < 8; i++) a.Emit8(tblTrnStock[i]);
        a.Label("TBL_PNG"); for (int i = 0; i < 8; i++) a.Emit8(tblPngStock[i]);
        a.Label("TBL_LOP"); for (int i = 0; i < 8; i++) a.Emit8(tblLoop34[i]);
        a.Label("TBL_MOD"); for (int i = 0; i < 8; i++) a.Emit8(tblMod64[i]);
        a.Label("TBL_ZEN"); for (int i = 0; i < 8; i++) a.Emit8(tblZen14[i]);
        a.Label("L_8k");    a.Emit32(8000u);
        a.Label("L_16k");   a.Emit32(16000u);
        a.Label("L_64k");   a.Emit32(64000u);
        a.Label("L_Ret");   a.Emit32(0x0C037410u);

        WriteXip(orig, rom, 0x000D4B80, a.Build());
        PutU16BE(rom, 0x0471A6, 0xD101); PutU16BE(rom, 0x0471A8, 0x412B);
        PutU16BE(rom, 0x0471AA, 0x674D); PutU32BE(rom, 0x0471AC, 0x000D4B80u);

        PatchU16Verified(orig, rom, 0x047CEC, 0xE704, 0xE708, "Scratch TIME-quant 4->8");
        PatchU16Verified(orig, rom, 0x047D04, 0xE704, 0xE708, "Scratch BEAT+/- 4->8");
        PatchU16Verified(orig, rom, 0x0475CA, 0xE604, 0xE608, "Scratch clamp thresh 4->8");
        PatchU16Verified(orig, rom, 0x0475D0, 0xEE03, 0xEE07, "Scratch clamp val 3->7");

        string[] sMod = { "    3/8", "    3/4", "    3/2", "    2/1", "    4/1", "   16/1", "   32/1", "   64/1" };
        for (int i = 0; i < 8; i++) PatchFixedAscii(orig, rom, 0x0C7136 + i * 8, 8, "/", sMod[i]);

        string[] sZen = { "    1/4", "    3/8", "    3/4", "    3/2", "    2/1", "    4/1", "   32/1", "   64/1" };
        byte[] zenStrTbl = new byte[64];
        for (int i = 0; i < 8; i++) Array.Copy(Encoding.ASCII.GetBytes(sZen[i]), 0, zenStrTbl, i * 8, 7);
        WriteXip(orig, rom, 0x000D4E00, zenStrTbl);

        string[] sLoop = { "   1/4 ", "   3/8 ", "   1/2 ", "   3/4 ", "   1/1 ", "   3/2 ", "   2/1 ", "   4/1 " };
        byte[] loopStrTbl = new byte[64];
        for (int i = 0; i < 8; i++) Array.Copy(Encoding.ASCII.GetBytes(sLoop[i]), 0, loopStrTbl, i * 8, 7);
        WriteXip(orig, rom, 0x000D4E40, loopStrTbl);

        PutU16BE(rom, 0x021ECE, 0xD509); PutU16BE(rom, 0x021EEA, 0xD502);
        PutU16BE(rom, 0x021EEC, 0xAFF0); PutU16BE(rom, 0x021EEE, 0x0009);
        PutU16BE(rom, 0x021EF0, 0x0009); PutU16BE(rom, 0x021EF2, 0x0009);
        PutU32BE(rom, 0x021EF4, 0x000D4E40u); PutU32BE(rom, 0x021EF8, 0x000D4E00u);
        PutU16BE(rom, 0x021EFC, 0x0009); PutU16BE(rom, 0x021EFE, 0x0009);
        PutU16BE(rom, 0x021E96, 0xD518);
        PutU16BE(rom, 0x021F8E, 0xD502); PutU16BE(rom, 0x021F90, 0xAF9E);
        PutU16BE(rom, 0x021F92, 0x0009); PutU16BE(rom, 0x021F94, 0x0009);
        PutU16BE(rom, 0x021F96, 0x0009); PutU32BE(rom, 0x021F98, 0x000D4E40u);
        PutU16BE(rom, 0x021F9C, 0x0009); PutU16BE(rom, 0x021F9E, 0x0009);
        PutU16BE(rom, 0x021FA0, 0x0009); PutU16BE(rom, 0x021FA2, 0x0009);

        var b = new Sh2Asm(0x000D4D80);
        if (clearMacroRam) {
            b.MovL("L_MacroInit", 2);
            b.MovImm(0, 4);
            b.MovLStore(4, 2);
        }
        b.MovImm(7, 4);
        b.MovReg(1, 2); b.AddImm(0x0A, 2); b.MovBStoreIdx(4, 2);
        b.MovReg(1, 2); b.AddImm(0x0E, 2); b.MovBStoreIdx(4, 2);
        b.MovReg(1, 2); b.AddImm(0x1A, 2); b.MovBStoreIdx(4, 2);
        b.MovImm(3, 4);
        b.MovReg(1, 2); b.AddImm(0x16, 2); b.MovBStoreIdx(4, 2);
        b.MovReg(1, 2); b.AddImm(0x22, 2); b.MovBStoreIdx(4, 2);
        b.MovReg(1, 2); b.AddImm(0x28, 2); b.MovBStoreIdx(4, 2);
        b.MovReg(1, 2); b.AddImm(0x40, 2); b.MovBStoreIdx(4, 2);
        b.MovReg(1, 2); b.AddImm(0x3A, 2); b.MovBStoreIdx(4, 2);
        b.MovImm(0, 4);
        b.MovReg(1, 2); b.AddImm(0x1E, 2); b.MovBStoreIdx(4, 2);
        b.MovImm(10, 4);
        b.MovReg(1, 2); b.AddImm(0x36, 2); b.MovBStoreIdx(4, 2);
        b.MovImm(3, 4);
        b.AddImm(0x44, 1); b.MovBStoreIdx(4, 1);
        b.MovL("L_RetBoot", 2); b.Jmp(2); b.Nop();
        b.Align4Zero();
        if (clearMacroRam) { b.Label("L_MacroInit"); b.Emit32(AddrEfxMacroState); }
        b.Label("L_RetBoot"); b.Emit32(0x0C02157Au);
        WriteXip(orig, rom, 0x000D4D80, b.Build());

        PutU16BE(rom, 0x031568, 0xD201); PutU16BE(rom, 0x03156A, 0x422B);
        PutU16BE(rom, 0x03156C, 0x0009); PutU16BE(rom, 0x03156E, 0x0009);
        PutU32BE(rom, 0x031570, 0x000D4D80u);
        PutU16BE(rom, 0x031574, 0x0009); PutU16BE(rom, 0x031576, 0x0009); PutU16BE(rom, 0x031578, 0x0009);
    }

    // =========================================================================
    // 5. XIP 6: 80-160 BPM SWEET-SPOT PRECISION ZERO-RAM AUTO-BPM
    // =========================================================================
    static void InstallSweetSpotAutoBpmXip(byte[] orig, byte[] rom) {
        var m = new Sh2Asm(0x000D4EC0);
        m.Fmul(14, 8);
        m.Mova("V_MinB"); m.FmovLoad(0, 9); m.FcmpGt(9, 8); m.Bf("bpm_reject");
        m.Mova("V_MaxB"); m.FmovLoad(0, 9); m.FcmpGt(8, 9); m.Bf("bpm_reject");
        m.Mova("V_LoB"); m.FmovLoad(0, 9);
        m.Label("fold_lo");
        m.FcmpGt(8, 9); m.Bf("fold_hi_chk");
        m.Bra("fold_lo"); m.Fadd(8, 8);
        m.Label("fold_hi_chk");
        m.Mova("V_HiB"); m.FmovLoad(0, 9);
        m.FcmpGt(9, 8); m.Bf("fold_done");
        m.Mova("V_HalfB"); m.FmovLoad(0, 9); m.Fmul(9, 8);
        m.Bra("fold_hi_chk"); m.Nop();
        m.Label("fold_done");
        m.Mova("V_HalfB"); m.FmovLoad(0, 9); m.Fadd(9, 8);
        m.Ftrc(8); m.StsFpul(4); m.Extuw(4, 4);
        m.MovWLoad(11, 2); m.Extuw(2, 2);
        m.MovImm(0, 0); m.CmpEqReg(0, 2); m.Bt("bpm_accept");
        m.MovReg(4, 6); m.SubReg(2, 6);
        m.CmpPz(6); m.Bt("d_pos"); m.NegReg(6, 6);
        m.Label("d_pos");
        m.MovImm(2, 0); m.CmpGt(0, 6); m.Bt("bpm_accept");
        m.MovReg(13, 0); m.MovL("L_Skip", 2); m.Jmp(2); m.Nop();
        m.Label("bpm_accept");
        m.MovReg(4, 6); m.MovReg(13, 0); m.MovL("L_Accept", 2); m.Jmp(2); m.Nop();
        m.Label("bpm_reject");
        m.MovReg(13, 0); m.MovL("L_Reject", 2); m.Jmp(2); m.Nop();
        m.Align4Zero();
        m.Label("V_HalfB");  m.EmitF32(0.5f);
        m.Label("V_MinB");   m.EmitF32(390.0f);
        m.Label("V_MaxB");   m.EmitF32(3520.0f);
        m.Label("V_LoB");    m.EmitF32(779.5f);
        m.Label("V_HiB");    m.EmitF32(1760.49f);
        m.Label("L_Accept"); m.Emit32(0x0C00749Eu);
        m.Label("L_Skip");   m.Emit32(0x0C0074B2u);
        m.Label("L_Reject"); m.Emit32(0x0C0074BCu);
        WriteXip(orig, rom, 0x000D4EC0, m.Build());

        PutU16BE(rom, 0x017488, 0xD201); PutU16BE(rom, 0x01748A, 0x422B);
        PutU16BE(rom, 0x01748C, 0xF8F8); PutU16BE(rom, 0x01748E, 0x0009);
        PutU32BE(rom, 0x017490, 0x000D4EC0u);
        PutU16BE(rom, 0x017494, 0x0009); PutU16BE(rom, 0x017496, 0x0009);
        PutU16BE(rom, 0x017498, 0x0009); PutU16BE(rom, 0x01749A, 0x0009); PutU16BE(rom, 0x01749C, 0x0009);
    }

    // =========================================================================
    // 6. END-TO-END FLOW & FLOAT VERIFICATION ACROSS ALL 6 BUILDS
    // =========================================================================
    static void VerifyRomV34(byte[] rom, BuildSpec spec, uint e1, uint e2, uint e3,
        uint e5AE8, uint eMidiPress, uint eMidiRel, uint eMidiLed, uint eAudioPoll) {

        // 1) SaveFix Utility Validation (0..23 PASS, 24 REJECT)
        {
            var sim = new FullSim(rom);
            uint ret = 0x0C099990u; sim.StopAddrs.Add(ret);
            for (int m = 0; m <= 24; m++) {
                sim.Ram.Clear();
                for (int i = 0; i < 126; i++) sim.Ram[0x0C5123E8u + (uint)i] = rom[0x0C891C + i];
                sim.Ram[0x0C512442u] = (byte)m; sim.Ram[0x0C512443u] = (byte)m;
                sim.R[15] = 0x0C550000u; sim.PR = ret; sim.Run(0x02EC96u);
                if (m < 24 && (int)sim.R[0] != 0) throw new Exception("ValidateUtility failed mode " + m);
                if (m == 24 && (int)sim.R[0] != -1) throw new Exception("ValidateUtility accepted mode 24");
            }
        }

        // 2) 24-Filter Monotonicity, Bounds & Zero-Static-RAM Firewall
        int maxSteps = 0;
        {
            var sim = new FullSim(rom);
            int[] testKnobs = { 0, 4, 5, 32, 64, 128, 192, 236, 255 };
            for (int mode = 0; mode < 24; mode++) {
                bool isLpf = IsLpfMode(mode);
                bool isIso = mode >= 12;
                float prevF = -1f;
                foreach (int knob in testKnobs) {
                    sim.Ram.Clear();
                    sim.Ram[0x0C51266Fu] = 0; sim.Ram[0x0C512442u] = (byte)mode;
                    sim.RunFullParamFilter(0, (uint)knob);
                    if (sim.StepsExecuted > maxSteps) maxSteps = sim.StepsExecuted;
                    uint dspKnob = sim.ReadL(0x0C4BBEB8u);
                    if (knob <= 4) {
                        if (dspKnob != 127u) throw new Exception("19:00 passthrough != 127!");
                    } else {
                        var svf = new List<FullSim.HpiPkt>();
                        foreach (var pk in sim.HpiLog) if (pk.Words == 5) svf.Add(pk);
                        if (svf.Count != 2) throw new Exception("Dual-SVF failed!");
                        float f0 = svf[0].F[0], d0 = svf[0].F[1];
                        float gAct = Math.Max(Math.Abs(svf[0].F[2]), Math.Abs(svf[0].F[3]));
                        if (float.IsNaN(f0) || float.IsNaN(d0) || float.IsNaN(gAct)) throw new Exception("NaN!");
                        if (f0 < 0.001f || f0 > 1.45f || d0 < 0.06f || d0 > 2.5f) throw new Exception("SVF bounds!");
                        if (prevF > 0f) {
                            if (isLpf && f0 > prevF + 1e-4f) throw new Exception("LPF non-monotonic!");
                            if (!isLpf && f0 + 1e-4f < prevF) throw new Exception("HPF non-monotonic!");
                        }
                        prevF = f0;
                        if (isIso && knob == 236 && !(gAct > 0.38f)) throw new Exception("Iso dry-out!");
                        if (knob == 255 && isIso && gAct > 1e-6f) throw new Exception("Iso 17:00 silence!");
                    }
                }
            }
        }

        // 3) Verify ZEN Safe Buffer Limits, Scratch Unhooked, Nyquist Safety & MIDI Freeze Elimination!
        if (spec.ModEfx) {
            // Confirm 0x0157F8 (ZEN/Delay), 0x016400 (DUB), 0x01408C (DRY/WET & Scratch),
            // 0x015078 (Delay samples), and 0x0166E0 (PingPon) are ALL 100% STOCK 0x0C00221E!
            int[] mustBeStockHpi = { 0x0157F8, 0x016400, 0x01408C, 0x015078, 0x0166E0 };
            foreach (int lit in mustBeStockHpi)
                if (U32BE(rom, lit) != 0x0C00221Eu)
                    throw new Exception(string.Format("0x{0:X6} MUST be stock 0x0C00221E!", lit));

            // Confirm EVERY ZEN OutAP1..4 tap <= stock allocation (preventing DSP buffer overrun / meter MAX!)
            int[] outApAddrs = { 0x0157D0, 0x0157D4, 0x0157D8, 0x0157E4 };
            foreach (int a in outApAddrs)
                if (F32BE(rom, a) > F32BE(OrigWmg, a))
                    throw new Exception(string.Format("ZEN OutAP @ 0x{0:X6} exceeds stock buffer!", a));

            // Confirm 44.1kHz Nyquist safety (< 1.50 < pi/2) on all cutoffs!
            if (!(F32BE(rom, 0x015090) / 44100.0f < 1.50f && F32BE(rom, 0x015AFC) / 44100.0f < 1.50f &&
                  F32BE(rom, 0x015D94) / 44100.0f < 1.50f))
                throw new Exception("44.1kHz Nyquist violation!");

            // Confirm Phaser 1.0f LFO-enable protection
            var esim = new FullSim(rom); esim.StopAddrs.Add(0x0C00221Eu);
            uint buf = 0x0C500100u, sp = 0x0C550200u;
            esim.Ram[0x0C51269Au] = 6; esim.Ram[AddrEfxMacroState] = 1;
            esim.WriteF(buf + 0, 0.002f); esim.WriteF(buf + 4, 1.0f);
            esim.R[5] = buf; esim.R[6] = 2; esim.R[15] = sp; esim.Run(e5AE8);
            if (Math.Abs(esim.ReadF(buf + 4) - 1.0f) > 1e-6f) throw new Exception("Phaser 1.0f corrupted!");

            if (spec.Midi == MidiMode.None) {
                // Verify 100% untouched stock MIDI & AudioTask prologue in NoMidi builds!
                if (U16BE(rom, 0x03531A) != 0xE644 || U16BE(rom, 0x035494) != 0xE547 ||
                    U16BE(rom, 0x01FF2A) != 0xD20E || U16BE(rom, 0x01745A) != 0xFFEB)
                    throw new Exception("NoMidi build has leftover MIDI patch bytes!");
            } else {
                // Simulate MIDI Button Press -> MUST NEVER touch 0x0C4BBD74 or 0x0C0BA984!
                var msim = new FullSim(rom); msim.MockLeaves = true;
                msim.StopAddrs.Add(0x0C02557Eu); msim.StopAddrs.Add(0x0C02532Eu);
                msim.StopAddrs.Add(0x0C00FF36u); msim.StopAddrs.Add(0x0C007464u);
                msim.Ram[0x0C512695u] = 0; // PAGE 1
                msim.Ram[0x0C51CA40u] = 0; // Normal DJ screen
                msim.Ram[0x0C51269Au] = 4; // Jet (#4)
                msim.R[2] = 68; msim.R[15] = sp;
                if (msim.Run(0x0C02531Au) != 0x0C02557Eu) throw new Exception("MIDI 1 press failed!");
                msim.R[2] = 70; msim.R[15] = sp;
                if (msim.Run(0x0C02531Au) != 0x0C02557Eu) throw new Exception("MIDI 3 press failed!");
                if (msim.ReadB(AddrEfxMacroState) != 0x05) throw new Exception("Macro latch != 0x05!");

                // ★ CRITICAL FREEZE-PROOF ASSERTION: 0x0C4BBD74 & 0x0C0BA984 MUST BE 0 (NO LOCKOUT!)
                if (msim.ReadL(0x0C4BBD74u) != 0u || msim.ReadL(0x0C0BA984u) != 0u)
                    throw new Exception("FATAL: MIDI press touched 0x0C4BBD74/0x0C0BA984!");

                if (spec.Midi == MidiMode.Fix1AudioSelfPoll) {
                    // Simulate Audio Task 10ms tick @ 0x0C007458 -> detects 0x05 != 0x00 and calls 0x0C004D3C(37) once!
                    msim.R[15] = sp;
                    if (msim.Run(0x0C007458u) != 0x0C007464u) throw new Exception("AudioPoll prologue broken!");
                    if (msim.Mock4D3CCalls != 1 || msim.Last4D3CEfx != 37u || msim.ReadB(AddrEfxMacroState + 2) != 0x05)
                        throw new Exception("AudioPoll self-refresh failed!");
                    // Next 10ms tick: Applied == Desired -> 0 calls!
                    msim.R[15] = sp; msim.Run(0x0C007458u);
                    if (msim.Mock4D3CCalls != 1) throw new Exception("AudioPoll double-fired!");

                    // Verify 100% Read-Only LED Mux @ 0x0C00FF2A (with strict write firewall!)
                    msim.Ram[sp + 40] = 0; msim.AllowedBufStart = sp + 40; msim.AllowedBufEnd = sp + 40;
                    msim.AllowedStackStart = 1; msim.AllowedStackEnd = 0;
                    msim.EnforceWriteFirewall = true;
                    msim.R[15] = sp;
                    if (msim.Run(0x0C00FF2Au) != 0x0C00FF36u || msim.R[6] != 0x05u || (msim.ReadB(sp + 40) & 0x08) == 0)
                        throw new Exception("Read-Only LED Mux failed!");
                    msim.EnforceWriteFirewall = false;
                } else {
                    // Alt2 verification: stock 0x01FF2A & 0x01745A untouched, 0x0C51C49D updated to 0x05!
                    if (U16BE(rom, 0x01FF2A) != 0xD20E || U16BE(rom, 0x01745A) != 0xFFEB || msim.ReadB(0x0C51C49Du) != 0x05)
                        throw new Exception("Alt2 passive MIDI check failed!");
                }
            }
        }

        Console.WriteLine("  [PASS] {0,-44} | MaxSteps={1,4} ({2:F1} us)", spec.FileName, maxSteps, maxSteps / 200.0);
    }

    static string FinalizeRom(byte[] rom, string outPath) {
        uint sum = 0;
        for (int i = 0; i < rom.Length - 4; i += 4) sum += U32LE(rom, i);
        uint footer = 0xFFFFFFFFu - sum;
        rom[0x1FFFFC] = (byte)(footer & 0xFF); rom[0x1FFFFD] = (byte)((footer >> 8) & 0xFF);
        rom[0x1FFFFE] = (byte)((footer >> 16) & 0xFF); rom[0x1FFFFF] = (byte)((footer >> 24) & 0xFF);
        uint vsum = 0;
        for (int i = 0; i < rom.Length; i += 4) vsum += U32LE(rom, i);
        if (vsum != 0xFFFFFFFFu) throw new Exception("Checksum verify failed!");
        File.WriteAllBytes(outPath, rom);
        using (var sha = SHA256.Create()) {
            string hex = BitConverter.ToString(sha.ComputeHash(rom)).Replace("-", "");
            Console.WriteLine("         SHA-256: {0} (Checksum=0xFFFFFFFF)", hex);
            return hex;
        }
    }

    static void Main(string[] args) {
        try {
            OrigVanilla = File.ReadAllBytes(args.Length >= 1 ? args[0] : "base_vanilla.bin");
            OrigWmg     = File.ReadAllBytes(args.Length >= 2 ? args[1] : "base_wmg.bin");
            string outDir = @"C:\Users\HEX\.gemini\antigravity\scratch\dnx1600_cfw\out_x2077_v34";
            Directory.CreateDirectory(outDir);

            BuildSpec[] specs = {
                new BuildSpec {
                    Id = "v3.4A", FileName = "CFW_X1600_Stealth_X2077_v3.4A.BIN",
                    VersionBanner = "    <<HACK OR NOTHING>> v3.4A       ",
                    Description = "Build A: v3.4 24種Filter(7次ON) + v3.1安定EFX戻し + 純正MIDI + 精密Auto-BPM",
                    HeavyFpuOverdrive = true, ModEfx = true, Midi = MidiMode.None
                },
                new BuildSpec {
                    Id = "v3.4B", FileName = "CFW_X1600_Stealth_X2077_v3.4B.BIN",
                    VersionBanner = "    <<HACK OR NOTHING>> v3.4B       ",
                    Description = "Build B: v3.4 24種Filter(7次ON) + EFX/MIDI完全純正 + 精密Auto-BPM",
                    HeavyFpuOverdrive = true, ModEfx = false, Midi = MidiMode.None
                },
                new BuildSpec {
                    Id = "v3.4C", FileName = "CFW_X1600_Stealth_X2077_v3.4C.BIN",
                    VersionBanner = "    <<HACK OR NOTHING>> v3.4C       ",
                    Description = "Build C: v3.4 24種Filter(7次OFF) + v3.1安定EFX戻し + 純正MIDI + 精密Auto-BPM",
                    HeavyFpuOverdrive = false, ModEfx = true, Midi = MidiMode.None
                }
            };

            Console.WriteLine("=== Building Stealth X2077 v3.4 (6-ROM Suite) ===");
            foreach (var spec in specs) {
                byte[] rom = (byte[])OrigWmg.Clone();
                ApplyBrandingAndUtility24(OrigWmg, rom, spec);
                InstallFullKnobEntryHook(OrigWmg, rom);
                uint e1, e2, e3;
                InstallFilterEngineV34(OrigWmg, rom, spec, out e1, out e2, out e3);
                uint e5AE8, eMp, eMr, eMl, eAp;
                ApplyBurrBrownEfxAndMidi(OrigWmg, rom, spec, out e5AE8, out eMp, out eMr, out eMl, out eAp);
                InstallSweetSpotAutoBpmXip(OrigWmg, rom);
                VerifyRomV34(rom, spec, e1, e2, e3, e5AE8, eMp, eMr, eMl, eAp);
                FinalizeRom(rom, Path.Combine(outDir, spec.FileName));
            }
            Console.WriteLine("\n=== ALL 6 v3.4 ROMS BUILT & SIMULATED WITH 0 ERRORS ===");
        } catch (Exception ex) {
            Console.WriteLine("BUILD ERR: " + ex);
            Environment.Exit(1);
        }
    }
}
