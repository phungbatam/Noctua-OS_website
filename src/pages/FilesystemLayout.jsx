import { useTranslation } from 'react-i18next';

export default function FilesystemLayout() {
  const { t } = useTranslation();
  const procData = t('filesystem.proc_data', { returnObjects: true });
  const devData = t('filesystem.dev_data', { returnObjects: true });

  return (
    <>
      <p>{t('filesystem.intro')}</p>

      <h2>{t('filesystem.hierarchy')}</h2>
      <pre><code>{`/                   Root of the filesystem
├── bin/            User commands and utilities (24 ELF binaries)
│   ├── init        System initialization (PID 1)
│   ├── sh          Shell (command interpreter)
│   ├── login       Login manager
│   ├── ls          List directory contents
│   ├── cat         Display file contents
│   ├── mkdir       Create directories
│   ├── rm          Remove files
│   ├── echo        Print text
│   ├── clear       Clear terminal
│   ├── help        Display help
│   ├── reboot      Reboot system
│   ├── ps          Process status
│   ├── top         Process monitor
│   ├── killall     Kill processes by name
│   ├── uname       System information
│   ├── uptime      System uptime
│   ├── free        Memory usage
│   ├── dmesg       Kernel log
│   ├── sysinfo     Detailed system info
│   ├── su          Substitute user
│   ├── useradd     Create user account
│   ├── passwd      Change password
│   ├── id          Show user identity
│   └── debug_con   Kernel debug console
├── system/
│   └── version     OS version file ("Noctua OS v1.0")
├── home/           User home directories
│   └── user/       Default user home
├── etc/            System configuration (empty, for future use)
├── tmp/            Temporary files (empty)
├── boot/           Boot-related files (empty)
├── dev/            Device filesystem (virtual, kernel-managed)
│   ├── tty0        Terminal device
│   ├── null        Null device
│   └── ...         Other device nodes
└── proc/           Process information (virtual, kernel-managed)
    ├── cpuinfo     CPU vendor, brand, features
    ├── meminfo     Memory usage statistics
    ├── uptime      System uptime in seconds
    ├── version     Kernel version string
    └── stat        System statistics`}</code></pre>

      <h2>{t('filesystem.virtual')}</h2>

      <h3>{t('filesystem.proc')}</h3>
      <p>{t('filesystem.proc_desc1')}</p>
      <table>
        <thead><tr>{procData[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {procData.slice(1).map((row, i) => (
            <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>

      <h3>{t('filesystem.dev')}</h3>
      <p>{t('filesystem.dev_desc1')}</p>
      <table>
        <thead><tr>{devData[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {devData.slice(1).map((row, i) => (
            <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>

      <h2>{t('filesystem.hdd')}</h2>
      <pre><code>{`dd if=/dev/zero of=hdd.img bs=1M count=64
parted hdd.img mklabel msdos mkpart primary fat32 1s 100% set 1 boot on
mkfs.fat -F32 /dev/loop0p1
mount /dev/loop0p1 /mnt
mkdir -p /mnt/bin /mnt/home /mnt/home/user /mnt/system /mnt/tmp /mnt/dev /mnt/etc /mnt/proc /mnt/boot
cp userspace/fs/bin/* /mnt/bin/
echo "Noctua OS v1.0" {'>'} /mnt/system/version`}</code></pre>

      <p>{t('filesystem.hdd_desc1')}</p>
    </>
  );
}
