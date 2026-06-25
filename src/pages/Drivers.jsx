import { useTranslation } from 'react-i18next';

export default function Drivers() {
  const { t } = useTranslation();
  const categories = [
    {
      title: 'Block Drivers (drivers/block/)',
      items: [
        ['ata.c/h', 'ATA PIO — detect drives, read/write sectors, LBA28/LBA48, ATAPI'],
        ['ahci.c/h', 'AHCI SATA driver'],
        ['partition.c/h', 'MBR + GPT partition table parser'],
        ['blockdev.c/h', 'Block device abstraction — register, get, read/write by ID'],
        ['dma.c/h', 'DMA controller'],
        ['floppy.c/h', 'Floppy disk driver'],
      ]
    },
    {
      title: 'Bus Drivers (drivers/bus/)',
      items: [
        ['pci.c/h', 'PCI config space access, device enumeration (class/vendor/device lookup)'],
      ]
    },
    {
      title: 'Character Drivers (drivers/char/)',
      items: [
        ['serial.c/h', 'COM1/COM2 serial — 115200 8N1 polling, read/write/printf, non-blocking read'],
        ['pcspkr.c/h', 'PC speaker beep'],
      ]
    },
    {
      title: 'Input Drivers (drivers/input/)',
      items: [
        ['keyboard.c/h', 'PS/2 keyboard — US layout, shift/ctrl modifiers, keycodes (K_UP, K_F12, etc.), blocking + non-blocking'],
        ['mouse.c/h', 'PS/2 mouse driver'],
      ]
    },
    {
      title: 'Timer Drivers (drivers/timer/)',
      items: [
        ['pit.c/h', 'PIT — init(TICK_HZ), sleep(ms), get_ticks()'],
        ['cmos.c/h', 'CMOS/RTC memory access, checksum validation'],
        ['rtc.c/h', 'RTC — read_time(), month names, uptime_get_seconds()'],
      ]
    },
    {
      title: 'Network Drivers (drivers/net/)',
      items: [
        ['rtl8139.c/h', 'Realtek RTL8139 — PCI-based, packet send/receive, interrupt-driven'],
      ]
    },
  ];

  return (
    <>
      <p>{t('drivers.intro')}</p>

      {categories.map(c => (
        <>
          <h2>{c.title}</h2>
          <div className="table-wrapper"><table>
            <thead><tr><th style={{width:'140px'}}>File</th><th>Purpose</th></tr></thead>
            <tbody>
              {c.items.map(([file, desc]) => (
                <tr key={file}><td><code>{file}</code></td><td>{desc}</td></tr>
              ))}
            </tbody>
          </table></div>
        </>
      ))}

      <h2>Driver Registration Interfaces</h2>
      <div className="table-wrapper"><table>
        <thead><tr><th>Interface</th><th>Function</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>irq_register_handler</code></td><td><code>(int irq, void (*handler)())</code></td><td>Register IRQ handler</td></tr>
          <tr><td><code>blockdev_register</code></td><td><code>(int ata_idx, uint32_t lba, uint32_t count)</code></td><td>Register block device</td></tr>
          <tr><td><code>blockdev_get</code></td><td><code>(int id)</code></td><td>Get block device by ID</td></tr>
          <tr><td><code>netif_register</code></td><td><code>(netif_t *iface)</code></td><td>Register network interface</td></tr>
          <tr><td><code>netif_get</code></td><td><code>(const char *name)</code></td><td>Get NIC by name</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
