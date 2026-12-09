import { angka } from "@/lib/format";
import type { Statistik } from "@/lib/types";

/** Kolom angka seperti buku besar: angka rata kanan, keterangan di garis dasarnya. */
export function StatsLedger({ stat }: { stat: Statistik }) {
  const rows = [
    { n: stat.anggota, k: "Anggota terdaftar di seluruh jenjang" },
    { n: stat.wilayah, k: "Pimpinan wilayah, setingkat provinsi" },
    { n: stat.daerah, k: "Pimpinan daerah, setingkat kota dan kabupaten" },
    { n: stat.cabang, k: "Pimpinan cabang, tempat pengajian pekanan berlangsung" },
    { n: stat.pengurusPusat, k: "Pengurus pusat yang menjalankan delapan bidang garapan" },
  ];
  return (
    <section aria-labelledby="h-jaringan" className="frame grid12 gap-y-12 py-[var(--section)]">
      <h2 id="h-jaringan" className="head rv col-span-5 self-center max-lg:col-span-full">
        <span className="block text-muted">Satu jam&apos;iyyah,</span>
        <span className="block">empat jenjang.</span>
      </h2>
      <ul className="col-span-7 col-start-6 flex flex-col gap-5 max-lg:col-span-full max-lg:col-start-1">
        {rows.map((r, i) => (
          <li key={r.k}
            className="rv grid grid-cols-[minmax(0,48%)_minmax(0,1fr)] items-baseline gap-x-6 max-md:grid-cols-1"
            style={{ "--i": i } as React.CSSProperties}
          >
            <p className="num text-right text-[clamp(3.5rem,7vw,7rem)] font-medium leading-none tracking-[-0.04em] max-md:text-left max-md:text-[15vw]">
              {angka(r.n)}
            </p>
            <p className="text-body leading-snug max-md:mt-1 max-md:text-small">{r.k}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
