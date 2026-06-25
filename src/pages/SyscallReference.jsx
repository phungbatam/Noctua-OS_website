import { useTranslation } from 'react-i18next';

export default function SyscallReference() {
  const { t } = useTranslation();
  const table = t('syscalls.table_data', { returnObjects: true });
  const calling = t('syscalls.calling_items', { returnObjects: true });

  return (
    <>
      <p>{t('syscalls.intro')}</p>

      <h2>{t('syscalls.calling')}</h2>
      <div className="card" style={{fontSize:'0.85em', padding:'12px 16px'}}>
        <p>{t('syscalls.calling_desc')}</p>
        <ul style={{margin:0}}>
          {calling.map((item, i) => <li key={i}><code>{item}</code></li>)}
        </ul>
      </div>

      <h2>{t('syscalls.table')}</h2>
      <div className="table-wrapper"><table className="syscall-table">
        <thead><tr>{table[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {table.slice(1).map(row => (
            <tr key={row[0]}>
              <td>{row[0]}</td>
              <td><code>{row[1]}</code></td>
              <td>{t(`syscalls.categories.${catKey(row[2])}`)}</td>
              <td style={{fontSize:'0.85em'}}>{row[3]}</td>
              <td>{row[4]}</td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </>
  );
}

function catKey(eng) {
  const map = {
    'Process': 'process',
    'Filesystem': 'filesystem',
    'Memory': 'memory',
    'Networking': 'networking',
    'IPC': 'ipc',
    'Authentication': 'auth',
    'Miscellaneous': 'misc',
    'Auth': 'auth',
  };
  return map[eng] || 'misc';
}
