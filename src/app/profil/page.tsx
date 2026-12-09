import type { Metadata } from "next";
import { Masthead } from "@/components/masthead";
import { BidangField } from "@/components/home/sections";
import { getBidangGarapan, getPengurusPusat, getStatistik } from "@/lib/api";
import { angka } from "@/lib/format";
import { foto } from "@/lib/images";

export const metadata: Metadata = {
  title: "Profil",
  description: "Profil Persatuan Islam Istri: visi, misi, pengurus pusat, bidang garapan dan legalitas.",
};

// Visi & misi di bawah adalah contoh; ganti dengan rumusan resmi hasil muktamar.
const misi = [
  "Membina muslimah agar memahami dan mengamalkan Al-Qur'an dan As-Sunnah dalam kehidupan sehari-hari.",
  "Menguatkan ketahanan keluarga sebagai benteng pertama pendidikan anak.",
  "Menyelenggarakan pendidikan anak usia dini yang berlandaskan Al-Qur'an.",
  "Menggerakkan kepedulian sosial dan kemandirian ekonomi anggota.",
];

export default async function ProfilPage() {
  const [stat, pengurus, bidang] = await Promise.all([getStatistik(), getPengurusPusat(), getBidangGarapan()]);

  return (
    <>
      <Masthead
        judul="Profil"
        pengantar={
          <p>
            Persatuan Islam Istri adalah badan otonom Persatuan Islam (Persis) yang menghimpun{" "}
            <span className="num">{angka(stat.anggota)}</span> muslimah di {stat.wilayah} provinsi.
          </p>
        }
        gambar={[
          { ...foto.homann, pos: "50% 50%" },
          { ...foto.pelatihan, pos: "70% 40%" },
          { ...foto.masjidRaya, pos: "50% 60%" },
          { ...foto.anakTk, pos: "50% 35%" },
        ]}
        catatan={<p>Berdiri di Bandung pada 1936.</p>}
      />

      <section aria-labelledby="h-visi" className="frame grid12 gap-y-8 py-[var(--section)]">
        <h2 id="h-visi" className="head side rv">
          Visi dan misi
        </h2>
        <div className="on-axis">
          <p className="rv text-lead leading-[1.2] tracking-[-0.01em]">
            Terwujudnya muslimah dan keluarga yang berpegang teguh pada Al-Qur&apos;an dan As-Sunnah.
          </p>
          <ol className="mt-12 list-decimal space-y-5 pl-6 marker:font-semibold">
            {misi.map((m, i) => (
              <li key={m} className="rv max-w-[52ch] pl-2" style={{ "--i": i } as React.CSSProperties}>
                {m}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="h-pengurus" className="frame grid12 gap-y-10 bg-surface py-[var(--section)]">
        <div className="side">
          <h2 id="h-pengurus" className="head rv">
            Pengurus pusat
          </h2>
          <p className="rv mt-6 max-w-[30ch]" style={{ "--i": 1 } as React.CSSProperties}>
            {stat.pengurusPusat} pengurus menjalankan amanah masa jihad ini. Di bawah ini pimpinan harian dan ketua bidang.
          </p>
        </div>
        <table className="rv on-axis w-full border-collapse text-left">
          <caption className="sr-only">Susunan pengurus pusat</caption>
          <thead>
            <tr className="border-b-2 border-ink">
              <th scope="col" className="py-3 pr-6 font-semibold">
                Jabatan
              </th>
              <th scope="col" className="py-3 font-semibold">
                Nama
              </th>
            </tr>
          </thead>
          <tbody>
            {pengurus.map((p) => (
              <tr key={p.jabatan} className="even:bg-white">
                <td className="py-4 pl-3 pr-6 align-top">{p.jabatan}</td>
                <th scope="row" className="py-4 text-body font-medium">
                  {p.nama}
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <BidangField bidang={bidang} />

      <section aria-labelledby="h-legal" className="frame grid12 gap-y-8 py-[var(--section)]">
        <h2 id="h-legal" className="head side rv">
          Legalitas
        </h2>
        <div className="on-axis grid gap-10 sm:grid-cols-2">
          <div className="rv">
            <p className="text-lead font-medium">Badan hukum</p>
            <p className="mt-2">
              Terdaftar sebagai perkumpulan berbadan hukum. Nomor SK dan masa berlaku ditampilkan dari data resmi sekretariat.
            </p>
          </div>
          <div className="rv" style={{ "--i": 1 } as React.CSSProperties}>
            <p className="text-lead font-medium">Sekretariat</p>
            <p className="mt-2">Jl. Kalipah Apo No. 145/22, Karanganyar, Astanaanyar, Kota Bandung 40241.</p>
          </div>
        </div>
      </section>
    </>
  );
}
