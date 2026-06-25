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
      <div className="table-wrapper"><table className="spec-table">
        <tbody>
          {specs.map(([k, v]) => (
            <tr key={k}><td>{k}</td><td>{v}</td></tr>
          ))}
        </tbody>
      </table></div>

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
      <div className="project-tree">
        <pre><span className="tree-line"><span className="tree-dir">Noctua-OS</span><span className="tree-comment">/</span></span>
<span className="tree-line"><span className="tree-prefix">├──</span> <span className="tree-dir">kernel</span><span className="tree-comment">/                  # Kernel source</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-dir">boot</span><span className="tree-comment">/                # Multiboot header + entry</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-dir">kernel</span><span className="tree-comment">/</span></span>
<span className="tree-line"><span className="tree-prefix">│   │   ├──</span> <span className="tree-dir">arch</span><span className="tree-comment">/            # x86: GDT, IDT, ISR, IRQ, ports</span></span>
<span className="tree-line"><span className="tree-prefix">│   │   ├──</span> <span className="tree-dir">core</span><span className="tree-comment">/            # kmain, syscalls, init, auth, procfs</span></span>
<span className="tree-line"><span className="tree-prefix">│   │   ├──</span> <span className="tree-dir">drivers</span><span className="tree-comment">/         # ATA, PCI, keyboard, serial, RTL8139</span></span>
<span className="tree-line"><span className="tree-prefix">│   │   ├──</span> <span className="tree-dir">fs</span><span className="tree-comment">/              # FAT32, EXT2, NTFS, Btrfs, ZFS</span></span>
<span className="tree-line"><span className="tree-prefix">│   │   ├──</span> <span className="tree-dir">ipc</span><span className="tree-comment">/             # Shared Memory, Message Queues</span></span>
<span className="tree-line"><span className="tree-prefix">│   │   ├──</span> <span className="tree-dir">lib</span><span className="tree-comment">/             # string, vsprintf, printk, rbtree</span></span>
<span className="tree-line"><span className="tree-prefix">│   │   ├──</span> <span className="tree-dir">mm</span><span className="tree-comment">/              # buddy, paging, heap, slab, vm</span></span>
<span className="tree-line"><span className="tree-prefix">│   │   ├──</span> <span className="tree-dir">net</span><span className="tree-comment">/             # TCP/IP, socket, ARP</span></span>
<span className="tree-line"><span className="tree-prefix">│   │   ├──</span> <span className="tree-dir">proc</span><span className="tree-comment">/            # task, sched, signal, pid</span></span>
<span className="tree-line"><span className="tree-prefix">│   │   └──</span> <span className="tree-dir">ui</span><span className="tree-comment">/              # framebuffer, terminal, font</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">link.ld</span></span>
<span className="tree-line"><span className="tree-prefix">│   └──</span> <span className="tree-file">Makefile</span></span>
<span className="tree-line"><span className="tree-prefix">└──</span> <span className="tree-dir">userspace</span><span className="tree-comment">/               # Userspace programs</span></span>
<span className="tree-line"><span className="tree-prefix">    ├──</span> <span className="tree-dir">libc</span><span className="tree-comment">/                # crt0, syscall wrappers, stdio</span></span>
<span className="tree-line"><span className="tree-prefix">    └──</span> <span className="tree-dir">programs</span><span className="tree-comment">/            # init, sh, login, ls, cat, ... (24)</span></span></pre>
      </div>
    </>
  );
}
