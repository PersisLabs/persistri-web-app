import type { Metadata } from "next";
import { Masthead } from "@/components/masthead";
import { CabangFinder } from "@/components/cabang-finder";
import { getStatistik, getWilayah } from "@/lib/api";
import { foto } from "@/lib/images";

export const metadata: Metadata = {
  title: "Jenjang",
  description: "Pimpinan pusat, wilayah, daerah dan cabang Persistri. Cari cabang terdekat dari rumah Anda.",
};

export default async function JenjangPage() {
  const [stat, wilayah] = await Promise.all([getStatistik(), getWilayah()]);

  const tingkat = [
    { nama: "Pimpinan Pusat", n: 1, uraian: "Menetapkan arah lewat muktamar dan muskernas, membina delapan bidang garapan." },
    { nama: "Pimpinan Wilayah", n: stat.wilayah, uraian: "Setingkat provinsi. Menggelar musyawarah wilayah dan mengoordinasikan daerah." },
    { nama: "Pimpinan Daerah", n: stat.daerah, uraian: "Setingkat kota dan kabupaten. Membina cabang dan lembaga PAUD." },
    { nama: "Pimpinan Cabang", n: stat.cabang, uraian: "Setingkat kecamatan. Tempat pengajian pekanan, tahsin dan halaqoh." },
  ];

  return (
    <>
      <Masthead
        judul="Jenjang"
        pengantar={
          <p>
            Dari satu sekretariat di Bandung ke {stat.cabang} cabang di {stat.wilayah} provinsi. Temukan pimpinan terdekat
            dan datang ke pengajian berikutnya.
          </p>
        }
        gambar={[
          { ...foto.gedungSate, pos: "50% 45%" },
          { ...foto.homann, pos: "50% 50%" },
          { ...foto.braga, pos: "50% 60%" },
          { ...foto.majelisTaklim, pos: "50% 55%" },
        ]}
      />

      <section aria-labelledby="h-tingkat" className="wrap pt-[var(--section)]">
        <h2 id="h-tingkat" className="head">
          Empat tingkat pimpinan
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tingkat.map((t, i) => (
            <li
              key={t.nama}
              className={`rv rounded-[var(--radius)] p-5 ${i === 3 ? "on-dark bg-field-green text-white" : "bg-surface"}`}
              style={{ "--i": i } as React.CSSProperties}
            >
              <p className="num font-serif text-[2.25rem] font-semibold leading-none">{t.n}</p>
              <p className="mt-2 font-bold">{t.nama}</p>
              <p className="mt-1 small opacity-85">{t.uraian}</p>
            </li>
          ))}
        </ul>
      </section>

      <CabangFinder wilayah={wilayah} />
    </>
  );
}
