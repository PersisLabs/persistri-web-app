const bulan = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];
const hari = ["Ahad", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

function parse(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

/** "5 Desember 2026" */
export function tanggal(iso: string) {
  const t = parse(iso);
  return `${t.getUTCDate()} ${bulan[t.getUTCMonth()]} ${t.getUTCFullYear()}`;
}

/** "Sabtu, 12 Desember" */
export function hariTanggal(iso: string) {
  const t = parse(iso);
  return `${hari[t.getUTCDay()]}, ${t.getUTCDate()} ${bulan[t.getUTCMonth()]}`;
}

/** "12" dan "Des" untuk blok tanggal. */
export function tanggalPendek(iso: string) {
  const t = parse(iso);
  return { tgl: String(t.getUTCDate()), bln: bulan[t.getUTCMonth()].slice(0, 3), thn: String(t.getUTCFullYear()) };
}

/** "13–15 November 2026" */
export function rentang(mulai: string, selesai?: string) {
  if (!selesai || selesai === mulai) return tanggal(mulai);
  const a = parse(mulai);
  const b = parse(selesai);
  if (a.getUTCMonth() === b.getUTCMonth() && a.getUTCFullYear() === b.getUTCFullYear()) {
    return `${a.getUTCDate()}–${b.getUTCDate()} ${bulan[b.getUTCMonth()]} ${b.getUTCFullYear()}`;
  }
  return `${tanggal(mulai)} – ${tanggal(selesai)}`;
}

export const angka = (n: number) => n.toLocaleString("id-ID");
