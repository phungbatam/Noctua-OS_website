import CodeBlock from '../components/CodeBlock';

export default function BuildGuide() {
  return (
    <>
      <h2>Prerequisites</h2>
      <div className="table-wrapper"><table>
        <thead><tr><th>Tool</th><th>Purpose</th></tr></thead>
        <tbody>
          <tr><td><code>gcc</code> (i386)</td><td>C compiler, freestanding, -m32</td></tr>
          <tr><td><code>nasm</code></td><td>Assembly (boot.asm, ISR stubs, syscall gateway)</td></tr>
          <tr><td><code>ld</code> (i386)</td><td>Linker, -m elf_i386</td></tr>
          <tr><td><code>grub-mkrescue</code></td><td>Create bootable ISO</td></tr>
          <tr><td><code>xorriso</code></td><td>ISO creation backend (dependency of grub-mkrescue)</td></tr>
          <tr><td><code>qemu-system-i386</code></td><td>Emulator for testing</td></tr>
          <tr><td><code>parted</code>, <code>mkfs.fat</code></td><td>Create HDD image with FAT32</td></tr>
        </tbody>
      </table></div>

      <h2>Build Kernel</h2>
      <div className="card">
        <h3 style={{marginTop:0}}>Quick Build</h3>
        <CodeBlock>{`cd kernel
make              # build kernel (noctua.bin)
make iso          # build bootable ISO (noctua.iso)
make hdd.img      # build 64MB FAT32 HDD image`}</CodeBlock>
      </div>

      <h2>Build Userspace</h2>
      <div className="card">
        <CodeBlock>{`cd userspace
make              # compile libc + 24 programs
make install-fs   # copy ELFs to fs/bin/`}</CodeBlock>
        <p style={{marginTop:8, color:'var(--text-secondary)'}}>
          Userspace must be built <strong>before</strong> <code>make hdd.img</code> in the kernel directory,
          as the HDD image copies binaries from <code>userspace/fs/bin/</code>.
        </p>
      </div>

      <h2>Run in QEMU</h2>
      <div className="table-wrapper"><table>
        <thead><tr><th>Command</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>make run</code></td><td>Boot from ISO with GUI (USB tablet for mouse)</td></tr>
          <tr><td><code>make run-hdd</code></td><td>Boot from ISO + HDD (with userspace programs)</td></tr>
          <tr><td><code>make run-serial</code></td><td>Boot from ISO with serial console</td></tr>
          <tr><td><code>make run-serial-hdd</code></td><td>HDD + serial + isa-debug-exit</td></tr>
          <tr><td><code>make run-nographic</code></td><td>Headless — all output via serial console</td></tr>
          <tr><td><code>make run-vnc</code></td><td>VNC display at :0 (connect to port 5900)</td></tr>
        </tbody>
      </table></div>

      <h2>Build Process Details</h2>
      <div className="feature-grid">
        <div className="feature-card">
          <h4>Kernel Compilation</h4>
          <p><code>gcc -std=gnu99 -ffreestanding -m32 -O2 -Wall -Wextra -nostdlib</code></p>
        </div>
        <div className="feature-card">
          <h4>Linking</h4>
          <p><code>ld -m elf_i386 -T link.ld -nostdlib</code></p>
          <p>Load address: <code>0x100000</code> (1MB)<br/>Initcall sections: 8 levels</p>
        </div>
        <div className="feature-card">
          <h4>Userspace Linking</h4>
          <p>Each program links: <code>crt0.o + program.o + libc.a</code><br/>Static ELF32 binary</p>
        </div>
        <div className="feature-card">
          <h4>HDD Image</h4>
          <p><code>dd</code> 64MB → <code>parted</code> MBR + FAT32 → <code>mkfs.fat</code> → copy <code>fs/bin/</code> to <code>/mnt/bin/</code></p>
        </div>
      </div>

      <h2>Complete Build Sequence</h2>
      <ol className="step-list">
        <li><span className="step-num">1</span> Build kernel: <code>cd kernel && make</code></li>
        <li><span className="step-num">2</span> Build userspace: <code>cd userspace && make</code></li>
        <li><span className="step-num">3</span> Create ISO: <code>cd kernel && make iso</code></li>
        <li><span className="step-num">4</span> Create HDD: <code>cd kernel && make hdd.img</code></li>
        <li><span className="step-num">5</span> Run: <code>make run-hdd</code> or <code>make run-nographic</code></li>
      </ol>
    </>
  );
}
