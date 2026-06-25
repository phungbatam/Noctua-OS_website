import { useState, useMemo, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const categoriesMap = [
  { key: 'shellBuiltins', cmds: ['cd', 'exit', 'help', 'echo', 'clear'] },
  { key: 'fileCmds', cmds: ['ls', 'cat', 'mkdir', 'rm'] },
  { key: 'systemCmds', cmds: ['ps', 'top', 'killall', 'uname', 'uptime', 'free', 'dmesg', 'sysinfo', 'reboot'] },
  { key: 'authCmds', cmds: ['login', 'su', 'useradd', 'passwd', 'id'] },
  { key: 'debug', cmds: ['debug_con'] },
];

function highlight(text, query) {
  if (!query || !text) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase()
      ? <mark key={i} style={{background:'var(--accent)', color:'#fff', borderRadius:2, padding:'0 2px'}}>{part}</mark>
      : part
  );
}

export default function CommandReference() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const cats = useMemo(() => {
    return categoriesMap.map(({ key, cmds }) => ({
      key,
      label: key === 'debug' ? t('commands.debug') : t(`commands.${key}`),
      cmds: cmds.map(cmd => ({
        cmd,
        name: t(`commands.${cmd}.name`),
        synopsis: t(`commands.${cmd}.synopsis`),
        desc: t(`commands.${cmd}.desc`),
        exit: t(`commands.${cmd}.exit`, ''),
        descItems: cmd === 'debug_con' ? t('commands.debug_con.desc_items', { returnObjects: true }) : [],
        note: cmd === 'debug_con' ? t('commands.debug_con.note') : '',
      })),
    }));
  }, [t]);

  const filtered = useMemo(() => {
    if (!query) return cats;
    const q = query.toLowerCase();
    return cats
      .map(cat => ({
        ...cat,
        cmds: cat.cmds.filter(c =>
          c.name.toLowerCase().includes(q) ||
          c.synopsis.toLowerCase().includes(q) ||
          c.desc.toLowerCase().includes(q) ||
          c.cmd.toLowerCase().includes(q)
        ),
      }))
      .filter(cat => cat.cmds.length > 0);
  }, [query, cats]);

  const total = filtered.reduce((s, c) => s + c.cmds.length, 0);

  return (
    <>
      <p>{t('commands.intro')}</p>

      <div className="cmd-search-wrapper">
        <span className="cmd-search-icon">🔍</span>
        <input
          ref={inputRef}
          type="text"
          className="cmd-search"
          placeholder={t('commands.searchPlaceholder', 'Search commands...')}
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <span className="cmd-search-hint">Ctrl+K</span>
      </div>

      {query && (
        <div className="cmd-search-count">
          {total === 0
            ? t('commands.noResults', 'No commands match your search.')
            : `${total} ${total === 1 ? 'command' : 'commands'} found`}
        </div>
      )}

      {filtered.map(cat => (
        <section key={cat.key}>
          <h2 className="cmd-category-title">{cat.label}</h2>
          <div className="cmd-grid">
            {cat.cmds.map(c => (
              <Link to={`/commands/${c.cmd}`} className="cmd-card" key={c.cmd}>
                <div className="cmd-card-header">
                  <code className="cmd-card-name">{c.name}</code>
                  <span className="cmd-card-badge">{c.cmd}</span>
                </div>
                <div className="cmd-card-body">
                  <div className="cmd-card-field">
                    <span className="cmd-card-label">Name</span>
                    <span className="cmd-card-value">{highlight(c.name, query)}</span>
                  </div>
                  <div className="cmd-card-field">
                    <span className="cmd-card-label">Synopsis</span>
                    <code className="cmd-card-value cmd-synopsis">{highlight(c.synopsis, query)}</code>
                  </div>
                  <div className="cmd-card-field">
                    <span className="cmd-card-label">Description</span>
                    <span className="cmd-card-value">{highlight(c.desc, query)}</span>
                  </div>
                  {c.exit && (
                    <div className="cmd-card-field">
                      <span className="cmd-card-label">Exit status</span>
                      <span className="cmd-card-value">{c.exit}</span>
                    </div>
                  )}
                  {c.descItems.length > 0 && (
                    <div className="cmd-card-field">
                      <span className="cmd-card-label">Features</span>
                      <ul style={{margin:0, paddingLeft:16}}>
                        {c.descItems.map((item, i) => (
                          <li key={i} style={{margin:'2px 0'}}>{highlight(item, query)}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {c.note && (
                    <div className="cmd-card-field">
                      <span className="cmd-card-label">Note</span>
                      <span className="cmd-card-value" style={{fontStyle:'italic'}}>{highlight(c.note, query)}</span>
                    </div>
                  )}
                </div>
                <div className="cmd-card-footer">
                  <code className="cmd-card-category">{cat.key}</code>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
