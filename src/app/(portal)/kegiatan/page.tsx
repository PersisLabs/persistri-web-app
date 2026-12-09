import type { Metadata } from "next";
import { Masthead } from "@/components/masthead";
import { AgendaList } from "@/components/agenda-list";
import { getKegiatan } from "@/lib/api";
import { rentang } from "@/lib/format";
import { foto } from "@/lib/images";

export const metadata: Metadata = {
  title: "Kegiatan",
  description: "Agenda kajian, musyawarah dan pelatihan Persistri dari pusat sampai cabang.",
};

export default async function KegiatanPage() {
  const kegiatan = await getKegiatan();
  const urut = [...kegiatan].sort((a, b) => b.tanggalMulai.localeCompare(a.tanggalMulai));
  const terbuka = kegiatan.filter((k) => k.akses === "TERBUKA").length;

  return (
    <>
      <Masthead
        judul="Kegiatan"
        pengantar={
          <p>
            Tahsin selepas subuh, halaqoh pimpinan, pelatihan guru PAUD sampai musyawarah nasional. {terbuka} dari{" "}
            {kegiatan.length} kegiatan di bawah terbuka untuk umum.
          </p>
        }
        gambar={[
          { ...foto.masjidRaya, pos: "50% 60%" },
          { ...foto.anakTk, pos: "50% 30%" },
          { ...foto.selasar, pos: "50% 50%" },
          { ...foto.masjidilHaram, pos: "50% 60%" },
        ]}
        catatan={<p>Saring menurut jenjang penyelenggara: pusat, wilayah, daerah atau cabang.</p>}
      />
      <AgendaList
        items={urut}
        rentang={urut.map((k) => rentang(k.tanggalMulai, k.tanggalSelesai))}
        judul="Semua agenda"
      />
      <div className="pb-[var(--section)]" />
    </>
  );
}
