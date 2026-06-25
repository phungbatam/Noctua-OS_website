import { useTranslation } from 'react-i18next';

export default function Subsystems() {
  const { t } = useTranslation();
  const subsystems = [
    {
      title: 'Process Management (kernel/kernel/proc/)',
      items: [
        ['task.c/h', 'Task Control Block — PID, PGID, state, priority, vruntime, context registers, parent/child tree'],
        ['sched.c/h', 'CFS-inspired scheduler — round-robin with vruntime, nice-to-weight conversion, context switch'],
        ['signal.c/h', 'Signal delivery — SIGKILL, SIGINT, SIGSEGV, SIGPIPE, SIGTERM, pending/blocked bitmasks'],
        ['pid.c/h', 'PID allocator — bitmap-based, up to 32 tasks (MAX_TASKS)'],
      ]
    },
    {
      title: 'Memory Management (kernel/kernel/mm/)',
      items: [
        ['page.c/h', 'Physical page allocator — buddy system (order 0–10 = 4KB–4MB)'],
        ['paging.c/h', 'x86 paging — page directory/tables, kernel mapping, page fault handler'],
        ['heap.c/h', 'Kernel heap — kmalloc/kfree at KERNEL_HEAP_START'],
        ['slab.c/h', 'Slab allocator — fixed-size object caching (Linux-style)'],
        ['vm.c/h', 'Virtual memory manager — per-process address spaces, VM_USER_START = 0x40000000'],
      ]
    },
    {
      title: 'Filesystem (kernel/kernel/fs/)',
      items: [
        ['fat32.c/h', 'FAT32 driver + VFS layer — vfs_node_t tree, file_operations_t vtables, open/read/write/readdir'],
        ['ext2.c/h', 'EXT2 filesystem driver'],
        ['ntfs.c/h', 'NTFS filesystem driver'],
        ['btrfs.c/h', 'Btrfs filesystem driver'],
        ['zfs.c/h', 'ZFS filesystem driver'],
        ['procfs.c/h', '/proc virtual filesystem — cpuinfo, meminfo, uptime, version, stat'],
        ['blockcache.c/h', 'Block cache — 512 entries, 512-byte blocks, LRU-ish, dirty tracking'],
      ]
    },
    {
      title: 'Network Stack (kernel/kernel/net/)',
      items: [
        ['socket.c', 'Socket API — create, bind, listen, accept, connect, send, recv (64 sockets max)'],
        ['arp.c', 'ARP — resolve IP→MAC, handle ARP packets, cache'],
        ['ip.c', 'IP layer — output, input, route, checksum'],
        ['icmp.c', 'ICMP — ping'],
        ['udp.c', 'UDP — send, input'],
        ['tcp.c', 'TCP state machine — LISTEN, SYN_SENT, ESTABLISHED, CLOSE_WAIT, etc.'],
        ['netif.c', 'Network interface registration'],
        ['net_utils.c', 'IP/MAC-to-string, checksum utilities'],
      ]
    },
    {
      title: 'IPC (kernel/kernel/ipc/)',
      items: [
        ['shm.c/h', 'System V Shared Memory — create(key,size), attach, detach, delete'],
        ['msg.c/h', 'System V Message Queues — get, send, recv, ctl, messages up to 4096 bytes'],
      ]
    },
    {
      title: 'UI / Framebuffer (kernel/kernel/ui/)',
      items: [
        ['fb.c/h', 'Framebuffer — 640×400 VBE, 32-bit color, double buffering, fb_char, fb_str, fb_fill'],
        ['screen.c/h', 'Terminal emulator — scrollback buffer (500 lines), colored output, header drawing'],
        ['font.c', 'Bitmap font 8×16'],
        ['editor.c/h', 'Simple text editor'],
      ]
    },
  ];

  return (
    <>
      <p>{t('subsystems.intro')}</p>

      {subsystems.map(s => (
        <>
          <h2>{s.title}</h2>
          <table>
            <thead><tr><th style={{width:'140px'}}>File</th><th>Purpose</th></tr></thead>
            <tbody>
              {s.items.map(([file, desc]) => (
                <tr key={file}><td><code>{file}</code></td><td>{desc}</td></tr>
              ))}
            </tbody>
          </table>
        </>
      ))}
    </>
  );
}
