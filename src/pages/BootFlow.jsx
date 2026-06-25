import { useTranslation } from 'react-i18next';

export default function BootFlow() {
  const { t } = useTranslation();
  const timing = t('bootFlow.timing_data', { returnObjects: true });
  return (
    <>
      <p>{t('bootFlow.intro')}</p>

      <div className="boot-timeline">

        {/* BIOS */}
        <div className="boot-step">
          <div className="boot-step-dot boot-step-dot-early"></div>
          <div className="boot-step-card">
            <h4 style={{color:'#5a9cff'}}>BIOS</h4>
            <p>Power-on self-test, boot device selection, loads GRUB from ISO/HDD MBR</p>
          </div>
        </div>

        {/* GRUB */}
        <div className="boot-step">
          <div className="boot-step-dot boot-step-dot-early"></div>
          <div className="boot-step-card">
            <h4 style={{color:'#5a9cff'}}>GRUB (multiboot)</h4>
            <p>Reads <span className="code-inline">/boot/noctua.bin</span>, passes multiboot info (memory map + framebuffer) via <span className="code-inline">ebx</span></p>
          </div>
        </div>

        {/* _start */}
        <div className="boot-step">
          <div className="boot-step-dot boot-step-dot-early"></div>
          <div className="boot-step-card">
            <h4 style={{color:'#5a9cff'}}>boot.asm — _start</h4>
            <p>Sets up 32KB stack, pushes <span className="code-inline">ebx</span> (multiboot info), calls <span className="code-inline">kmain()</span></p>
          </div>
        </div>

        {/* EARLY INIT section */}
        <div className="boot-step">
          <div className="boot-step-dot boot-step-dot-early"></div>
          <div className="boot-step-card" style={{borderLeft:'3px solid #5a9cff'}}>
            <h4 style={{color:'#5a9cff'}}>EARLY INIT — kmain()</h4>
            <p>
              <span className="code-inline">parse_mb_info()</span> →
              <span className="code-inline">screen_init()</span> (640x400 32bpp) →
              <span className="code-inline">keyboard_init()</span> →
              <span className="code-inline">serial_init()</span> (COM1 115200 8N1) →
              <span className="code-inline">gdt_init()</span> →
              <span className="code-inline">idt_init()</span> →
              <span className="code-inline">irq_install()</span> (PIC remap) →
              <span className="code-inline">syscall_init_idt()</span> (int 0x80) →
              <span className="code-inline">pmem_init()</span> (buddy allocator) →
              <span className="code-inline">paging_init()</span> →
              <span className="code-inline">heap_init()</span> (kmalloc)
            </p>
          </div>
        </div>

        {/* BOOT MENU */}
        <div className="boot-step">
          <div className="boot-step-dot boot-step-dot-early"></div>
          <div className="boot-step-card">
            <h4 style={{color:'#5a9cff'}}>Boot Menu</h4>
            <p>
              <span className="code-inline">show_boot_menu()</span> — 4 options:
              [1] Boot Noctua OS <span style={{color:'var(--text-muted)'}}>(default — or send '1'+Enter via serial)</span>,
              [2] System Info, [3] Kernel Log, [4] Reboot
            </p>
          </div>
        </div>

        {/* MID INIT */}
        <div className="boot-step">
          <div className="boot-step-dot boot-step-dot-mid"></div>
          <div className="boot-step-card" style={{borderLeft:'3px solid #44cc44'}}>
            <h4 style={{color:'#44cc44'}}>MID INIT</h4>
            <p>
              <span className="code-inline">slab_init()</span> →
              <span className="code-inline">vm_init()</span> →
              <span className="code-inline">pit_init(TICK_HZ)</span> →
              <span className="code-inline">timer_init()</span> →
              <span className="code-inline">task_init_system()</span> →
              <span className="code-inline">sched_init()</span> (CFS vruntime) →
              <span className="code-inline">do_initcalls()</span> (8 levels) →
              <span className="code-inline">cmd_*_init()</span> →
              <span className="code-inline">ata_init()</span> →
              <span className="code-inline">partition_init()</span> (MBR/GPT) →
              <span className="code-inline">fat_init()</span> (VFS ready)
            </p>
          </div>
        </div>

        {/* LATE INIT */}
        <div className="boot-step">
          <div className="boot-step-dot boot-step-dot-late"></div>
          <div className="boot-step-card" style={{borderLeft:'3px solid #ddaa00'}}>
            <h4 style={{color:'#ddaa00'}}>LATE INIT</h4>
            <p>
              <span className="code-inline">rtc_init()</span> →
              <span className="code-inline">tty_init()</span> →
              <span className="code-inline">shm_init()</span> →
              <span className="code-inline">msg_init()</span> →
              <span className="code-inline">auth_init()</span> (users/groups) →
              <span className="code-inline">devfs_init()</span> →
              <span className="code-inline">procfs_init()</span> →
              <span className="code-inline">initd_init()</span> (service manager) →
              <span className="code-inline">pci_scan()</span> →
              <span className="code-inline">rtl8139_init()</span> →
              <span className="code-inline">net_init()</span> (eth0 10.0.2.15/24)
            </p>
          </div>
        </div>

        {/* Init process */}
        <div className="boot-step">
          <div className="boot-step-dot boot-step-dot-final"></div>
          <div className="boot-step-card" style={{borderLeft:'3px solid #cc6666'}}>
            <h4 style={{color:'#cc6666'}}>init_start() — kernel task "init"</h4>
            <p>
              Creates kernel-space <span className="code-inline">init_process_entry()</span>:
              mounts VFS root, scans <span className="code-inline">/bin</span> for ELF programs,
              prints "Init complete. System ready.", enters idle loop <span className="code-inline">task_yield()</span>
            </p>
          </div>
        </div>

        {/* Shell REPL */}
        <div className="boot-step">
          <div className="boot-step-dot boot-step-dot-final"></div>
          <div className="boot-step-card" style={{borderLeft:'3px solid #cc6666'}}>
            <h4 style={{color:'#cc6666'}}>SHELL REPL (in kmain main thread)</h4>
            <p>
              <span className="code-inline">while(1)</span> loop:
              <span className="code-inline">input_getchar_nb()</span> (keyboard + serial) →
              command history (<span className="code-inline">↑</span><span className="code-inline">↓</span>) →
              <span className="code-inline">PgUp/PgDn</span> scroll →
              <span className="code-inline">F12</span> debug console →
              <span className="code-inline">Ctrl+C</span> SIGINT →
              <span className="code-inline">execute()</span> / <span className="code-inline">cmd_dispatch()</span>
            </p>
          </div>
        </div>

        {/* Userspace */}
        <div className="boot-step">
          <div className="boot-step-dot boot-step-dot-user"></div>
          <div className="boot-step-card" style={{borderLeft:'3px solid #88ee88'}}>
            <h4 style={{color:'#88ee88'}}>/bin/init (userspace PID 1)</h4>
            <p>
              Runs <span className="code-inline">/etc/rc</span>, launches <span className="code-inline">/bin/login</span> in a loop
              (or falls back to <span className="code-inline">/bin/sh</span> directly)
            </p>
          </div>
        </div>

        {/* Login */}
        <div className="boot-step">
          <div className="boot-step-dot boot-step-dot-user"></div>
          <div className="boot-step-card" style={{borderLeft:'3px solid #88ee88'}}>
            <h4 style={{color:'#88ee88'}}>/bin/login</h4>
            <p>
              Displays login banner, prompts for username/password (3 attempts),
              calls <span className="code-inline">auth_login()</span> syscall, spawns shell on success
            </p>
          </div>
        </div>

        {/* Shell */}
        <div className="boot-step">
          <div className="boot-step-dot boot-step-dot-user"></div>
          <div className="boot-step-card" style={{borderLeft:'3px solid #88ee88'}}>
            <h4 style={{color:'#88ee88'}}>/bin/sh (Shell)</h4>
            <p>
              REPL with builtins (<span className="code-inline">cd</span>, <span className="code-inline">exit</span>, <span className="code-inline">help</span>, <span className="code-inline">echo</span>),
              external commands via <span className="code-inline">fork() + execve()</span> (PATH: <span className="code-inline">/bin/</span>, <span className="code-inline">/system/</span>),
              pipes (<span className="code-inline">|</span>), redirection (<span className="code-inline">{'>'}</span>, <span className="code-inline">{'<'}</span>, <span className="code-inline">{'>>'}</span>), background (<span className="code-inline">{'&'}</span>)
            </p>
          </div>
        </div>

      </div>

      <h2>{t('bootFlow.diagram')}</h2>
      <div className="feature-grid">
        {[
          ['boot.asm', '→ kmain()'],
          ['screen_init', '→ keyboard_init → serial_init'],
          ['gdt_init', '→ idt_init → irq_install → syscall_init'],
          ['pmem_init', '→ paging_init → heap_init'],
          ['slab_init', '→ vm_init'],
          ['pit_init', '→ timer_init → sched_init'],
          ['ata_init', '→ partition_init → fat_init → VFS'],
          ['pci_scan', '→ rtl8139_init → net_init'],
        ].map(([a, b]) => (
          <div className="feature-card" key={a}>
            <code style={{ fontSize: '0.95em' }}>{a}</code>
            <p style={{ marginTop: 8 }}>{b}</p>
          </div>
        ))}
      </div>
    </>
  );
}
