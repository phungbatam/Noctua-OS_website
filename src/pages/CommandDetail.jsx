import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import CodeBlock from '../components/CodeBlock';

const allCmds = [
  'cd', 'exit', 'help', 'echo', 'clear',
  'ls', 'cat', 'mkdir', 'rm',
  'ps', 'top', 'killall', 'uname', 'uptime', 'free', 'dmesg', 'sysinfo', 'reboot',
  'login', 'su', 'useradd', 'passwd', 'id', 'debug_con',
];

const examples = {
  cd: ['cd /bin', 'cd ..', 'cd /system'],
  exit: ['exit', 'exit 1', 'exit 255'],
  help: ['help', 'help ls'],
  echo: ['echo Hello World', 'echo $PATH', 'echo "Noctua OS"'],
  clear: ['clear'],
  ls: ['ls', 'ls /bin', 'ls /system /tmp'],
  cat: ['cat /system/version', 'cat /proc/cpuinfo', 'cat /proc/meminfo'],
  mkdir: ['mkdir /tmp/test', 'mkdir /home/user/newfolder'],
  rm: ['rm /tmp/test/file.txt', 'rm /home/user/tmpfile'],
  ps: ['ps'],
  top: ['top'],
  killall: ['killall sh', 'killall init'],
  uname: ['uname'],
  uptime: ['uptime'],
  free: ['free'],
  dmesg: ['dmesg'],
  sysinfo: ['sysinfo'],
  reboot: ['reboot'],
  login: ['login'],
  su: ['su', 'su root', 'su admin'],
  useradd: ['useradd newuser'],
  passwd: ['passwd', 'passwd root'],
  id: ['id'],
  debug_con: ['debug_con'],
};

const seeAlso = {
  cd: ['ls', 'cat'],
  exit: ['killall'],
  help: ['man'],
  echo: ['cat'],
  clear: [],
  ls: ['cd', 'cat', 'mkdir'],
  cat: ['ls', 'echo'],
  mkdir: ['ls', 'rm'],
  rm: ['ls', 'mkdir'],
  ps: ['top', 'killall'],
  top: ['ps', 'killall'],
  killall: ['ps', 'top', 'exit'],
  uname: ['sysinfo', 'uptime', 'free'],
  uptime: ['uname', 'sysinfo', 'free'],
  free: ['uname', 'sysinfo', 'uptime'],
  dmesg: ['sysinfo'],
  sysinfo: ['uname', 'uptime', 'free', 'dmesg'],
  reboot: ['exit'],
  login: ['su', 'id'],
  su: ['login', 'id', 'useradd', 'passwd'],
  useradd: ['passwd', 'su', 'id'],
  passwd: ['useradd', 'su', 'login'],
  id: ['login', 'su', 'whoami'],
  debug_con: ['ps', 'top', 'dmesg'],
};

export default function CommandDetail() {
  const { cmd } = useParams();
  const { t } = useTranslation();

  if (!cmd || !allCmds.includes(cmd)) {
    return (
      <div className="card" style={{ padding: 32, textAlign: 'center' }}>
        <div style={{ fontSize: '3em', marginBottom: 16 }}>❓</div>
        <h2>Unknown command: <code>{cmd}</code></h2>
        <p style={{ color: 'var(--text-secondary)' }}>No documentation found for this command.</p>
        <Link to="/commands" style={{ display: 'inline-block', marginTop: 16 }}>← Back to Command Reference</Link>
      </div>
    );
  }

  const name = t(`commands.${cmd}.name`);
  const synopsis = t(`commands.${cmd}.synopsis`);
  const desc = t(`commands.${cmd}.desc`);
  const exitStatus = t(`commands.${cmd}.exit`, '');
  const cmdExamples = examples[cmd] || [];
  const related = seeAlso[cmd] || [];

  const isDebug = cmd === 'debug_con';
  const descItems = isDebug ? t('commands.debug_con.desc_items', { returnObjects: true }) : [];
  const note = isDebug ? t('commands.debug_con.note') : '';

  const options = [];
  if (cmd === 'ls') options.push(['path...', 'Directory or file path(s) to list (optional)']);
  if (cmd === 'cat') options.push(['file...', 'File path(s) to display (optional)']);
  if (cmd === 'mkdir') options.push(['dir', 'Directory path to create']);
  if (cmd === 'rm') options.push(['file', 'File path to remove']);
  if (cmd === 'cd') options.push(['dir', 'Directory to change to (optional, defaults to /)']);
  if (cmd === 'exit') options.push(['code', 'Exit code (optional, defaults to 0)']);
  if (cmd === 'help') options.push(['command', 'Command name to show help for (optional)']);
  if (cmd === 'echo') options.push(['string...', 'Text to display (optional)']);
  if (cmd === 'killall') options.push(['name', 'Process name to kill']);
  if (cmd === 'su') options.push(['user', 'Username to switch to (optional, defaults to root)']);
  if (cmd === 'useradd') options.push(['username', 'Username for the new account']);
  if (cmd === 'passwd') options.push(['user', 'Username to change password for (optional, defaults to current user)']);

  return (
    <div className="cmd-detail">
      <Link to="/commands" className="cmd-detail-back">← {t('commands.back', 'Back to Command Reference')}</Link>

      <div className="cmd-detail-card">
        <div className="cmd-detail-header">
          <div>
            <h1 className="cmd-detail-title">{name}</h1>
            <code className="cmd-detail-synopsis">{synopsis}</code>
          </div>
          <span className="cmd-card-badge">{cmd}</span>
        </div>

        <div className="cmd-detail-body">
          <section>
            <h3 className="cmd-detail-section-title">Description</h3>
            <p>{desc}</p>
          </section>

          {options.length > 0 && (
            <section>
              <h3 className="cmd-detail-section-title">Options</h3>
              <table>
                <thead><tr><th style={{width:'180px'}}>Argument</th><th>Description</th></tr></thead>
                <tbody>
                  {options.map(([arg, argDesc], i) => (
                    <tr key={i}><td><code>{arg}</code></td><td>{argDesc}</td></tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {isDebug && descItems.length > 0 && (
            <section>
              <h3 className="cmd-detail-section-title">Features</h3>
              <ul>{descItems.map((item, i) => <li key={i}>{item}</li>)}</ul>
            </section>
          )}

          {cmdExamples.length > 0 && (
            <section>
              <h3 className="cmd-detail-section-title">Examples</h3>
              {cmdExamples.map((ex, i) => (
                <CodeBlock key={i} compact>{'$ ' + ex}</CodeBlock>
              ))}
            </section>
          )}

          {exitStatus && (
            <section>
              <h3 className="cmd-detail-section-title">Exit Status</h3>
              <p>{exitStatus}</p>
            </section>
          )}

          {note && (
            <section>
              <h3 className="cmd-detail-section-title">Notes</h3>
              <p style={{fontStyle:'italic', color:'var(--text-secondary)'}}>{note}</p>
            </section>
          )}

          {related.length > 0 && (
            <section>
              <h3 className="cmd-detail-section-title">See Also</h3>
              <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
                {related.map(r => (
                  <Link key={r} to={`/commands/${r}`} className="cmd-detail-tag">
                    <code>{r}</code>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="cmd-card-footer">
          <code className="cmd-card-category">
            {isDebug ? 'debug' :
              ['cd','exit','help','echo','clear'].includes(cmd) ? 'shell-builtins' :
              ['ls','cat','mkdir','rm'].includes(cmd) ? 'file-commands' :
              ['ps','top','killall','uname','uptime','free','dmesg','sysinfo','reboot'].includes(cmd) ? 'system-commands' :
              'auth-commands'}
          </code>
        </div>
      </div>
    </div>
  );
}
