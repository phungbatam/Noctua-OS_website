export default function Architecture() {
  return (
    <>
      <p>
        Noctua OS uses a <strong>monolithic architecture</strong>: the kernel runs entirely in ring 0
        and handles process management, memory, filesystems, networking, IPC, and drivers.
        Userspace programs run in ring 3 and communicate with the kernel via <code>int 0x80</code> syscalls.
      </p>

      <h2>Architecture Diagram</h2>
      <div className="diagram-container">

        {/* USERSAPCE */}
        <div className="arch-layer arch-layer-userspace">
          <div className="arch-layer-title">USERSPACE — Ring 3</div>
          <div className="arch-subsystems">
            <span className="arch-subsystem">/bin/init (PID 1)</span>
            <span className="arch-subsystem">/bin/sh (Shell)</span>
            <span className="arch-subsystem">/bin/login</span>
            <span className="arch-subsystem">/bin/ls</span>
            <span className="arch-subsystem">/bin/cat</span>
            <span className="arch-subsystem">/bin/ps</span>
            <span className="arch-subsystem">/bin/top</span>
            <span className="arch-subsystem">24 programs</span>
            <span className="arch-subsystem" style={{background:'rgba(127,84,179,0.3)', color:'#cc99ff'}}>
              libc (crt0 + syscall.S)
            </span>
          </div>
        </div>

        {/* Syscall arrow area */}
        <div style={{ textAlign: 'center', padding: '4px 0' }}>
          <span className="syscall-gateway">int 0x80 — eax=syscall, ebx=arg1, ecx=arg2, edx=arg3</span>
        </div>

        {/* KERNEL */}
        <div className="arch-layer arch-layer-kernel">
          <div className="arch-layer-title">KERNEL — Ring 0 • kernel/core/syscall.c (51 syscalls)</div>
          <div style={{display:'flex', flexDirection:'column', gap:'12px'}}>

            <div>
              <div className="arch-subsystems">
                <span className="arch-subsystem">Scheduler (CFS)</span>
                <span className="arch-subsystem">Task/Process</span>
                <span className="arch-subsystem">Signal</span>
                <span className="arch-subsystem">ELF Loader</span>
                <span className="arch-subsystem">PID allocator</span>
              </div>
              <div style={{fontSize:'0.7em', color:'var(--text-muted)', marginTop:2}}>kernel/proc/</div>
            </div>

            <div>
              <div className="arch-subsystems">
                <span className="arch-subsystem">VFS (vfs_node_t)</span>
                <span className="arch-subsystem">FAT32</span>
                <span className="arch-subsystem">EXT2</span>
                <span className="arch-subsystem">NTFS</span>
                <span className="arch-subsystem">Btrfs</span>
                <span className="arch-subsystem">ZFS</span>
                <span className="arch-subsystem">Block Cache</span>
              </div>
              <div style={{fontSize:'0.7em', color:'var(--text-muted)', marginTop:2}}>kernel/fs/ + kernel/core/procfs.c + kernel/core/devices.c</div>
            </div>

            <div>
              <div className="arch-subsystems">
                <span className="arch-subsystem">Socket API</span>
                <span className="arch-subsystem">TCP</span>
                <span className="arch-subsystem">UDP</span>
                <span className="arch-subsystem">IP</span>
                <span className="arch-subsystem">ICMP</span>
                <span className="arch-subsystem">ARP</span>
              </div>
              <div style={{fontSize:'0.7em', color:'var(--text-muted)', marginTop:2}}>kernel/net/</div>
            </div>

            <div>
              <div className="arch-subsystems">
                <span className="arch-subsystem">Shared Memory</span>
                <span className="arch-subsystem">Msg Queues</span>
                <span className="arch-subsystem">Pipes</span>
                <span className="arch-subsystem">Authentication</span>
                <span className="arch-subsystem">TTY</span>
                <span className="arch-subsystem">Init Daemon</span>
              </div>
              <div style={{fontSize:'0.7em', color:'var(--text-muted)', marginTop:2}}>kernel/ipc/ + kernel/core/{auth,tty,initd}.c</div>
            </div>

            <div>
              <div className="arch-subsystems">
                <span className="arch-subsystem">Buddy Allocator</span>
                <span className="arch-subsystem">x86 Paging</span>
                <span className="arch-subsystem">Heap (kmalloc)</span>
                <span className="arch-subsystem">Slab</span>
                <span className="arch-subsystem">VM per-process</span>
              </div>
              <div style={{fontSize:'0.7em', color:'var(--text-muted)', marginTop:2}}>kernel/mm/</div>
            </div>

            <div>
              <div className="arch-subsystems">
                <span className="arch-subsystem">Framebuffer (640x400)</span>
                <span className="arch-subsystem">Terminal (scrollback)</span>
                <span className="arch-subsystem">Boot Menu</span>
                <span className="arch-subsystem">printk/klog</span>
                <span className="arch-subsystem">Command Framework</span>
                <span className="arch-subsystem">Initcalls (8 levels)</span>
              </div>
              <div style={{fontSize:'0.7em', color:'var(--text-muted)', marginTop:2}}>kernel/ui/ + kernel/lib/ + kernel/core/{cmd,initcall}.c</div>
            </div>

          </div>
        </div>

        {/* DRIVERS */}
        <div className="arch-layer arch-layer-drivers">
          <div className="arch-layer-title">DRIVERS — Ring 0</div>
          <div className="arch-subsystems">
            <span className="arch-subsystem">ATA PIO</span>
            <span className="arch-subsystem">AHCI</span>
            <span className="arch-subsystem">Partition (MBR/GPT)</span>
            <span className="arch-subsystem">PCI Bus</span>
            <span className="arch-subsystem">RTL8139 NIC</span>
            <span className="arch-subsystem">PS/2 Keyboard</span>
            <span className="arch-subsystem">PS/2 Mouse</span>
            <span className="arch-subsystem">Serial (COM1)</span>
            <span className="arch-subsystem">PIT Timer</span>
            <span className="arch-subsystem">RTC/CMOS</span>
          </div>
        </div>

        {/* ARCH */}
        <div className="arch-layer arch-layer-arch">
          <div className="arch-layer-title">ARCHITECTURE (x86) — Ring 0</div>
          <div className="arch-subsystems">
            <span className="arch-subsystem">GDT (segments)</span>
            <span className="arch-subsystem">IDT (interrupts)</span>
            <span className="arch-subsystem">ISR/IRQ (PIC 8259)</span>
            <span className="arch-subsystem">Port I/O (in/out)</span>
            <span className="arch-subsystem">CPUID</span>
            <span className="arch-subsystem">User mode switch</span>
            <span className="arch-subsystem">Fast memcpy/memset</span>
          </div>
        </div>

        {/* HARDWARE */}
        <div className="arch-layer arch-layer-hardware">
          <div className="arch-layer-title">HARDWARE</div>
          <div className="arch-subsystems">
            <span className="arch-subsystem" style={{background:'rgba(108,108,138,0.2)', color:'#aaaacc'}}>CPU i386</span>
            <span className="arch-subsystem" style={{background:'rgba(108,108,138,0.2)', color:'#aaaacc'}}>RAM</span>
            <span className="arch-subsystem" style={{background:'rgba(108,108,138,0.2)', color:'#aaaacc'}}>ATA Disk</span>
            <span className="arch-subsystem" style={{background:'rgba(108,108,138,0.2)', color:'#aaaacc'}}>PIC 8259</span>
            <span className="arch-subsystem" style={{background:'rgba(108,108,138,0.2)', color:'#aaaacc'}}>PIT 8253</span>
            <span className="arch-subsystem" style={{background:'rgba(108,108,138,0.2)', color:'#aaaacc'}}>PCI</span>
            <span className="arch-subsystem" style={{background:'rgba(108,108,138,0.2)', color:'#aaaacc'}}>RTL8139</span>
            <span className="arch-subsystem" style={{background:'rgba(108,108,138,0.2)', color:'#aaaacc'}}>PS/2</span>
            <span className="arch-subsystem" style={{background:'rgba(108,108,138,0.2)', color:'#aaaacc'}}>COM1</span>
          </div>
        </div>

      </div>

      <h2>Ring Layout</h2>
      <div className="table-wrapper"><table>
        <thead><tr><th>Ring</th><th>Description</th><th>Components</th></tr></thead>
        <tbody>
          <tr><td><span className="badge badge-user">Ring 3</span></td><td>Userspace</td><td>init, shell, login, ls, libc, all 24 programs</td></tr>
          <tr><td><span className="badge badge-kernel">Ring 0</span></td><td>Kernel</td><td>scheduler, VFS, network, IPC, auth, TTY, MM, UI, commands</td></tr>
          <tr><td><span className="badge badge-driver">Ring 0</span></td><td>Drivers</td><td>ATA, AHCI, partition, PCI, keyboard, serial, RTL8139, PIT, RTC</td></tr>
          <tr><td><span className="badge badge-arch">Ring 0</span></td><td>Architecture</td><td>GDT, IDT, ISR/IRQ, port I/O, CPUID, user mode switch</td></tr>
          <tr><td style={{color:'var(--text-muted)'}}>—</td><td>Hardware</td><td>CPU i386, RAM, ATA disk, PIC 8259, PIT 8253, PCI, NIC, PS/2, COM1</td></tr>
        </tbody>
      </table></div>

      <h2>Kernel-to-Userspace Interface</h2>
      <p>
        Userspace programs use <code>int 0x80</code> with arguments in registers:
        <code>eax</code> = syscall number, <code>ebx</code> = arg1, <code>ecx</code> = arg2, <code>edx</code> = arg3.
        The <code>syscall_handler()</code> in <code>kernel/core/syscall.c</code> dispatches to the appropriate handler.
      </p>
    </>
  );
}
