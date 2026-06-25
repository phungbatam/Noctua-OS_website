import { useTranslation } from 'react-i18next';

export default function Home() {
  const { t } = useTranslation();
  const specs = t('home.specs_data', { returnObjects: true });
  const features = t('home.features_data', { returnObjects: true });

  return (
    <>
      <div className="card" style={{ textAlign: 'center', padding: '32px' }}>
        <div style={{ fontSize: '64px', marginBottom: '8px' }}>🦉</div>
        <h1 style={{ border: 'none', margin: '8px 0', fontSize: '2.5em' }}>{t('home.title')}</h1>
        <p style={{ fontSize: '1.1em', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
          {t('home.subtitle')}<br />
          {t('home.subtitle_detail')}
        </p>
      </div>

      <h2>{t('home.specs')}</h2>
      <table className="spec-table">
        <tbody>
          {specs.map(([k, v]) => (
            <tr key={k}><td>{k}</td><td>{v}</td></tr>
          ))}
        </tbody>
      </table>

      <h2>{t('home.features')}</h2>
      <div className="feature-grid">
        {features.map(([title, desc]) => (
          <div className="feature-card" key={title}>
            <h4>{title}</h4>
            <p>{desc}</p>
          </div>
        ))}
      </div>

      <h2>{t('home.projectStructure')}</h2>
      <pre><code>{`Noctua-OS/
├── kernel/                  # Kernel source
│   ├── boot/                # Multiboot header + entry
│   ├── kernel/
│   │   ├── arch/            # x86: GDT, IDT, ISR, IRQ, ports
│   │   ├── core/            # kmain, syscalls, init, auth, procfs
│   │   ├── drivers/         # ATA, PCI, keyboard, serial, RTL8139
│   │   ├── fs/              # FAT32, EXT2, NTFS, Btrfs, ZFS
│   │   ├── ipc/             # Shared Memory, Message Queues
│   │   ├── lib/             # string, vsprintf, printk, rbtree
│   │   ├── mm/              # buddy, paging, heap, slab, vm
│   │   ├── net/             # TCP/IP, socket, ARP
│   │   ├── proc/            # task, sched, signal, pid
│   │   └── ui/              # framebuffer, terminal, font
│   ├── link.ld
│   └── Makefile
└── userspace/               # Userspace programs
    ├── libc/                # crt0, syscall wrappers, stdio
    └── programs/            # init, sh, login, ls, cat, ... (24)`}</code></pre>
    </>
  );
}
