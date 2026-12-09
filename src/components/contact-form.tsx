"use client";

import { useState } from "react";

/**
 * Formulir sementara: membuka aplikasi email dengan isian pengunjung.
 * Ganti dengan POST ke endpoint Spring Boot (mis. /api/v1/pesan) setelah backend siap.
 */
export function ContactForm({ email }: { email: string }) {
  const [nama, setNama] = useState("");
  const [perihal, setPerihal] = useState("Keanggotaan");
  const [pesan, setPesan] = useState("");

  const href = `mailto:${email}?subject=${encodeURIComponent(`[${perihal}] dari ${nama || "pengunjung situs"}`)}&body=${encodeURIComponent(pesan)}`;

  const field = "mt-2 w-full border-0 border-b-[3px] border-ink bg-surface px-4 py-3 text-body focus:bg-white focus:outline-none";

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = href;
      }}
    >
      <div className="rv">
        <label htmlFor="nama" className="font-semibold">
          Nama
        </label>
        <input id="nama" name="nama" autoComplete="name" required value={nama} onChange={(e) => setNama(e.target.value)} className={field} />
      </div>
      <div className="rv" style={{ "--i": 1 } as React.CSSProperties}>
        <label htmlFor="perihal" className="font-semibold">
          Perihal
        </label>
        <select id="perihal" value={perihal} onChange={(e) => setPerihal(e.target.value)} className={field}>
          <option>Keanggotaan</option>
          <option>Undangan kajian</option>
          <option>Liputan kegiatan</option>
          <option>PAUD Persis</option>
          <option>Lainnya</option>
        </select>
      </div>
      <div className="rv" style={{ "--i": 2 } as React.CSSProperties}>
        <label htmlFor="pesan" className="font-semibold">
          Pesan
        </label>
        <textarea id="pesan" rows={5} required value={pesan} onChange={(e) => setPesan(e.target.value)} className={field} />
      </div>
      <button type="submit" className="rv btn" style={{ "--i": 3 } as React.CSSProperties}>
        Kirim lewat email
      </button>
    </form>
  );
}
