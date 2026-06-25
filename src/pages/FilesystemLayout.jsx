import { useTranslation } from 'react-i18next';
import CodeBlock from '../components/CodeBlock';

export default function FilesystemLayout() {
  const { t } = useTranslation();
  const procData = t('filesystem.proc_data', { returnObjects: true });
  const devData = t('filesystem.dev_data', { returnObjects: true });

  return (
    <>
      <p>{t('filesystem.intro')}</p>

      <h2>{t('filesystem.hierarchy')}</h2>
      <div className="project-tree">
        <pre><span className="tree-line"><span className="tree-dir">/</span>                   <span className="tree-comment">Root of the filesystem</span></span>
<span className="tree-line"><span className="tree-prefix">├──</span> <span className="tree-dir">bin</span><span className="tree-comment">/            User commands and utilities (24 ELF binaries)</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">init</span>        <span className="tree-comment">System initialization (PID 1)</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">sh</span>          <span className="tree-comment">Shell (command interpreter)</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">login</span>       <span className="tree-comment">Login manager</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">ls</span>          <span className="tree-comment">List directory contents</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">cat</span>         <span className="tree-comment">Display file contents</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">mkdir</span>       <span className="tree-comment">Create directories</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">rm</span>          <span className="tree-comment">Remove files</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">echo</span>        <span className="tree-comment">Print text</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">clear</span>       <span className="tree-comment">Clear terminal</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">help</span>        <span className="tree-comment">Display help</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">reboot</span>      <span className="tree-comment">Reboot system</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">ps</span>          <span className="tree-comment">Process status</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">top</span>         <span className="tree-comment">Process monitor</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">killall</span>     <span className="tree-comment">Kill processes by name</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">uname</span>       <span className="tree-comment">System information</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">uptime</span>      <span className="tree-comment">System uptime</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">free</span>        <span className="tree-comment">Memory usage</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">dmesg</span>       <span className="tree-comment">Kernel log</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">sysinfo</span>     <span className="tree-comment">Detailed system info</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">su</span>          <span className="tree-comment">Substitute user</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">useradd</span>     <span className="tree-comment">Create user account</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">passwd</span>      <span className="tree-comment">Change password</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">id</span>          <span className="tree-comment">Show user identity</span></span>
<span className="tree-line"><span className="tree-prefix">│   └──</span> <span className="tree-file">debug_con</span>   <span className="tree-comment">Kernel debug console</span></span>
<span className="tree-line"><span className="tree-prefix">├──</span> <span className="tree-dir">system</span><span className="tree-comment">/</span></span>
<span className="tree-line"><span className="tree-prefix">│   └──</span> <span className="tree-file">version</span>     <span className="tree-comment">OS version file ("Noctua OS v1.0")</span></span>
<span className="tree-line"><span className="tree-prefix">├──</span> <span className="tree-dir">home</span><span className="tree-comment">/           User home directories</span></span>
<span className="tree-line"><span className="tree-prefix">│   └──</span> <span className="tree-dir">user</span><span className="tree-comment">/       Default user home</span></span>
<span className="tree-line"><span className="tree-prefix">├──</span> <span className="tree-dir">etc</span><span className="tree-comment">/            System configuration (empty, for future use)</span></span>
<span className="tree-line"><span className="tree-prefix">├──</span> <span className="tree-dir">tmp</span><span className="tree-comment">/            Temporary files (empty)</span></span>
<span className="tree-line"><span className="tree-prefix">├──</span> <span className="tree-dir">boot</span><span className="tree-comment">/           Boot-related files (empty)</span></span>
<span className="tree-line"><span className="tree-prefix">├──</span> <span className="tree-dir">dev</span><span className="tree-comment">/            Device filesystem (virtual, kernel-managed)</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">tty0</span>        <span className="tree-comment">Terminal device</span></span>
<span className="tree-line"><span className="tree-prefix">│   ├──</span> <span className="tree-file">null</span>        <span className="tree-comment">Null device</span></span>
<span className="tree-line"><span className="tree-prefix">│   └──</span> <span className="tree-file">...</span>         <span className="tree-comment">Other device nodes</span></span>
<span className="tree-line"><span className="tree-prefix">└──</span> <span className="tree-dir">proc</span><span className="tree-comment">/           Process information (virtual, kernel-managed)</span></span>
<span className="tree-line"><span className="tree-prefix">    ├──</span> <span className="tree-file">cpuinfo</span>     <span className="tree-comment">CPU vendor, brand, features</span></span>
<span className="tree-line"><span className="tree-prefix">    ├──</span> <span className="tree-file">meminfo</span>     <span className="tree-comment">Memory usage statistics</span></span>
<span className="tree-line"><span className="tree-prefix">    ├──</span> <span className="tree-file">uptime</span>      <span className="tree-comment">System uptime in seconds</span></span>
<span className="tree-line"><span className="tree-prefix">    ├──</span> <span className="tree-file">version</span>     <span className="tree-comment">Kernel version string</span></span>
<span className="tree-line"><span className="tree-prefix">    └──</span> <span className="tree-file">stat</span>        <span className="tree-comment">System statistics</span></span></pre>
      </div>

      <h2>{t('filesystem.virtual')}</h2>

      <h3>{t('filesystem.proc')}</h3>
      <p>{t('filesystem.proc_desc1')}</p>
      <div className="table-wrapper"><table>
        <thead><tr>{procData[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {procData.slice(1).map((row, i) => (
            <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table></div>

      <h3>{t('filesystem.dev')}</h3>
      <p>{t('filesystem.dev_desc1')}</p>
      <div className="table-wrapper"><table>
        <thead><tr>{devData[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {devData.slice(1).map((row, i) => (
            <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table></div>

      <h2>{t('filesystem.hdd')}</h2>
      <CodeBlock>{`$ dd if=/dev/zero of=hdd.img bs=1M count=64
$ parted hdd.img mklabel msdos mkpart primary fat32 1s 100% set 1 boot on
$ mkfs.fat -F32 /dev/loop0p1
$ mount /dev/loop0p1 /mnt
$ mkdir -p /mnt/bin /mnt/home /mnt/home/user /mnt/system /mnt/tmp /mnt/dev /mnt/etc /mnt/proc /mnt/boot
$ cp userspace/fs/bin/* /mnt/bin/
$ echo "Noctua OS v1.0" > /mnt/system/version`}</CodeBlock>

      <p>{t('filesystem.hdd_desc1')}</p>
    </>
  );
}
