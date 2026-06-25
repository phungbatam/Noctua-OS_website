import { useTranslation } from 'react-i18next';

export default function Credits() {
  const { t } = useTranslation();
  const authorData = t('credits.author_data', { returnObjects: true });
  const techCards = t('credits.techCards', { returnObjects: true });
  const ackData = t('credits.ack_data', { returnObjects: true });
  const timeline = t('credits.timeline_steps', { returnObjects: true });

  return (
    <>
      <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
        <div style={{ fontSize: '80px', marginBottom: '16px' }}>🦉</div>
        <h1 style={{ border: 'none', margin: '8px 0', fontSize: '2.5em' }}>Noctua OS</h1>
        <p style={{ fontSize: '1.2em', color: 'var(--accent)', fontStyle: 'italic' }}>
          {t('credits.subtitle')}
        </p>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '16px auto' }}>
          {t('credits.description')}
        </p>
      </div>

      <h2>{t('credits.author_label')}</h2>
      <div className="card" style={{ padding: '24px', display: 'flex', gap: '24px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div style={{
          width: 120, height: 120, borderRadius: '50%',
          background: 'var(--bg-tertiary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2.5em', color: 'var(--text-muted)',
          border: '2px dashed var(--border)', flexShrink: 0,
          overflow: 'hidden',
        }}>
          <span>📷</span>
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <h3 style={{ margin: '0 0 4px', border: 'none', padding: 0 }}>{t('credits.author_name')}</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 12, fontStyle: 'italic' }}>{t('credits.author_bio')}</p>
          <table style={{ margin: 0 }}>
            <tbody>
              {authorData.map(([k, v], i) => (
                <tr key={i}><td style={{fontWeight:600,width:'130px',color:'var(--text-secondary)',padding:'3px 12px 3px 0'}}>{k}</td><td style={{padding:'3px 0'}}>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <h2>{t('credits.author_links')}</h2>
      <div className="card" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <a href="https://www.facebook.com/profile.php?id=61579744494836"
             target="_blank" rel="noopener noreferrer"
             className="social-link" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{fontSize:'1.3em'}}>📘</span>
            <span>{t('credits.facebook')}</span>
            <span style={{fontSize:'0.85em', color:'var(--text-muted)'}}>Phùng Bá Tâm</span>
          </a>
          <a href="mailto:pbtyt1998@gmail.com"
             className="social-link" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{fontSize:'1.3em'}}>📧</span>
            <span>{t('credits.gmail')}</span>
            <span style={{fontSize:'0.85em', color:'var(--text-muted)'}}>pbtyt1998@gmail.com</span>
          </a>
        </div>
      </div>

      <h2>{t('credits.techStack')}</h2>
      <div className="feature-grid">
        {techCards.map(([title, desc]) => (
          <div className="feature-card" key={title}>
            <h4>{title}</h4>
            <p>{desc}</p>
          </div>
        ))}
      </div>

      <h2>{t('credits.acknowledgments')}</h2>
      <div className="table-wrapper"><table>
        <thead><tr>{ackData[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {ackData.slice(1).map((row, i) => (
            <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table></div>

      <h2>{t('credits.timeline')}</h2>
      <ol className="step-list">
        {timeline.map(([title, desc], i) => (
          <li key={i}>
            <span className="step-num">{i + 1}</span>
            <div><strong>{title}</strong> — {desc}</div>
          </li>
        ))}
      </ol>
    </>
  );
}
