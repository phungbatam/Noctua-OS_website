import { useTranslation } from 'react-i18next';

export default function ConfigurationGuide() {
  const { t } = useTranslation();
  const users = t('config.defaultUsers', { returnObjects: true });
  const netData = t('config.network_data', { returnObjects: true });
  const sysInfoData = t('config.sysInfo_data', { returnObjects: true });
  const initdData = t('config.initd_data', { returnObjects: true });
  const loginSteps = t('config.loginFlow_steps', { returnObjects: true });
  const debugItems = t('config.debugConsole_items', { returnObjects: true });

  return (
    <>
      <p>{t('config.intro')}</p>

      <h2>{t('config.userManagement')}</h2>
      <p>{t('config.userManagement_desc')}</p>
      <div className="table-wrapper"><table>
        <thead><tr>{users[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {users.slice(1).map((row, i) => (
            <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table></div>

      <h3>{t('config.userCommands')}</h3>
      <div className="table-wrapper"><table>
        <thead><tr><th>Command</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>useradd name</code></td><td>{t('commands.useradd.desc')}</td></tr>
          <tr><td><code>passwd [user]</code></td><td>{t('commands.passwd.desc')}</td></tr>
          <tr><td><code>su [user]</code></td><td>{t('commands.su.desc')}</td></tr>
          <tr><td><code>id</code></td><td>{t('commands.id.desc')}</td></tr>
        </tbody>
      </table></div>

      <h3>{t('config.loginFlow')}</h3>
      <p>{t('config.loginFlow_desc1')}</p>
      <ol>
        {loginSteps.map((step, i) => <li key={i}>{step}</li>)}
      </ol>

      <h2>{t('config.network')}</h2>
      <p>{t('config.network_desc1')}</p>
      <div className="table-wrapper"><table>
        <thead><tr>{netData[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {netData.slice(1).map((row, i) => (
            <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table></div>
      <p>{t('config.network_note')}</p>

      <h2>{t('config.sysInfo')}</h2>
      <div className="table-wrapper"><table>
        <thead><tr>{sysInfoData[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {sysInfoData.slice(1).map((row, i) => (
            <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table></div>

      <h2>{t('config.debugConsole')}</h2>
      <p>{t('config.debugConsole_desc1')}</p>
      <ul>
        {debugItems.map((item, i) => <li key={i}>{item}</li>)}
      </ul>

      <h2>{t('config.initd')}</h2>
      <p>{t('config.initd_desc1')}</p>
      <div className="table-wrapper"><table>
        <thead><tr>{initdData[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {initdData.slice(1).map((row, i) => (
            <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table></div>
      <p>{t('config.initd_desc2')}</p>
    </>
  );
}
