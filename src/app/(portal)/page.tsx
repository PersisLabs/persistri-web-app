import { HeroBoard } from "@/components/home/hero-board";
import { AboutBrief, BidangField, JoinStrip, NewsCards, StatsBand } from "@/components/home/sections";
import { AgendaList } from "@/components/agenda-list";
import { getBerita, getBidangGarapan, getKegiatan, getStatistik } from "@/lib/api";
import { rentang, tanggal } from "@/lib/format";

export default async function Beranda() {
  const [stat, berita, kegiatan, bidang] = await Promise.all([
    getStatistik(),
    getBerita(),
    getKegiatan(),
    getBidangGarapan(),
  ]);
  const terbaru = berita.slice(0, 3);

  return (
    <>
      <HeroBoard stat={stat} />
      <NewsCards items={terbaru} tanggal={terbaru.map((b) => tanggal(b.tanggal))} />
      <AgendaList
        items={kegiatan}
        rentang={kegiatan.map((k) => rentang(k.tanggalMulai, k.tanggalSelesai))}
        mode="akan-datang"
        batas={4}
        tautanSemua
      />
      <StatsBand stat={stat} />
      <AboutBrief />
      <BidangField bidang={bidang} />
      <JoinStrip />
    </>
  );
}
