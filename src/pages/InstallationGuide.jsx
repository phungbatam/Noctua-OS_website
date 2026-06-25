import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import CodeBlock from '../components/CodeBlock';

export default function InstallationGuide() {
  const { t } = useTranslation();
  const reqs = t('installation.requirements_data', { returnObjects: true });
  const artifacts = t('installation.artifacts_data', { returnObjects: true });
  const bootSteps = t('installation.boot_steps', { returnObjects: true });
  const firstBoot = t('installation.firstBoot_data', { returnObjects: true });
  const limitations = t('installation.limitations_items', { returnObjects: true });

  return (
    <>
      <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
        <p>{t('installation.intro')}</p>
      </div>

      <div className="card" style={{ padding: '20px', marginBottom: '24px', borderLeft: '4px solid #e8a838', background: 'rgba(232,168,56,0.08)' }}>
        <h3 style={{ color: '#e8a838', margin: '0 0 8px', border: 'none', padding: 0 }}>{t('installation.betaNotice')}</h3>
        <p style={{ margin: 0 }}>{t('installation.betaNotice_desc')}</p>
      </div>

      <h2>{t('installation.requirements')}</h2>
      <div className="table-wrapper"><table>
        <thead><tr>{reqs[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {reqs.slice(1).map((row, i) => (
            <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table></div>

      <h2>{t('installation.building')}</h2>
      <p>{t('installation.building_desc')}</p>

      <h3>{t('installation.quickBuild')}</h3>
      <CodeBlock>{`$ git clone <repo-url> Noctua-OS
$ cd Noctua-OS/kernel
$ make all`}</CodeBlock>
      <p>{t('installation.artifacts')}</p>
      <div className="table-wrapper"><table>
        <thead><tr>{artifacts[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {artifacts.slice(1).map((row, i) => (
            <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table></div>

      <h2>{t('installation.qemu')}</h2>
      <p>{t('installation.qemu_desc')}</p>

      <h3>{t('installation.graphical')}</h3>
      <CodeBlock>make run                  # {t('installation.graphical_desc')}</CodeBlock>

      <h3>{t('installation.headless')}</h3>
      <CodeBlock>make run-nographic        # {t('installation.headless_desc')}
                           # {t('installation.headless_note')}</CodeBlock>

      <h3>{t('installation.vnc')}</h3>
      <CodeBlock>make run-vnc              # {t('installation.vnc_desc')}
                           # {t('installation.vnc_note')}</CodeBlock>

      <h3>{t('installation.debug')}</h3>
      <CodeBlock>make run-debug            # {t('installation.debug_desc')}
                           # {t('installation.debug_note')}</CodeBlock>

      <h3>{t('installation.manual')}</h3>
      <CodeBlock>{`qemu-system-i386 \\
  -boot order=d \\
  -drive file=hdd.img,format=raw \\
  -cdrom noctua.iso \\
  -nographic`}</CodeBlock>
      <p>{t('installation.requires')} <code>noctua.iso</code> and <code>hdd.img</code> in the current directory.</p>

      <h2>{t('installation.physical')}</h2>

      <h3>{t('installation.usb')}</h3>
      <p>{t('installation.usb_desc')}</p>
      <CodeBlock>{`# Identify your USB device
$ lsblk

# ${t('installation.usb_warn')}
$ sudo dd if=noctua.iso of=/dev/sdX bs=4M status=progress
$ sync`}</CodeBlock>
      <p>{t('installation.usb_boot')}</p>

      <h3>{t('installation.cd')}</h3>
      <CodeBlock>{`# Burn ISO to CD-RW
$ wodim -v -eject noctua.iso

# Or using growisofs for DVD
$ growisofs -dvd-compat -Z /dev/dvd=noctua.iso`}</CodeBlock>

      <h2>{t('installation.bootProcess')}</h2>
      <ol className="step-list">
        {bootSteps.map(([title, desc], i) => (
          <li key={i}>
            <span className="step-num">{i + 1}</span>
            <div><strong>{title}</strong> — {desc}</div>
          </li>
        ))}
      </ol>
      <p>See <a href="#!/boot-flow">Boot Flow</a> for a detailed diagram.</p>

      <h2>{t('installation.firstBoot')}</h2>
      <div className="table-wrapper"><table>
        <thead><tr>{firstBoot[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {firstBoot.slice(1).map((row, i) => (
            <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table></div>

      <h2>{t('installation.download')}</h2>
      <div className="card" style={{ padding: '24px' }}>
        <p style={{ fontSize: '1.1em', marginBottom: 12 }}>{t('installation.download_desc')}</p>
        <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: 16 }}>{t('installation.download_status')}</p>
        <a href="https://github.com/phungbatam/ISO_NOCTUA_OS" target="_blank" rel="noopener noreferrer"
           style={{
             display:'inline-flex', alignItems:'center', gap:8,
             padding:'12px 24px', borderRadius:8,
             background:'var(--bg-tertiary)', border:'1px solid var(--accent)',
             color:'#fff', fontWeight:700, fontSize:'1em',
             textDecoration:'none', marginBottom:12,
           }}>
          <span style={{fontSize:'1.3em'}}>⬇</span>
          GitHub — ISO_NOCTUA_OS
        </a>
        <p style={{fontSize:'0.9em', color:'var(--text-muted)'}}>{t('installation.download_note')}</p>
        <p style={{fontSize:'0.85em', color:'var(--text-muted)', marginTop:8}}>
          {t('installation.buildFromSource')}{' '}
          <Link to="/build-guide">{t('installation.buildGuideLink')}</Link>
        </p>
      </div>

      <h2>{t('installation.limitations')}</h2>
      <ul>
        {limitations.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </>
  );
}
