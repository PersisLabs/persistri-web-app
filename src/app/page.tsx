import { HeroBoard } from "@/components/home/hero-board";
import { StatsLedger } from "@/components/home/stats-ledger";
import { NewsDeck } from "@/components/home/news-deck";
import { AgendaStrips } from "@/components/agenda-strips";
import { AboutDropCap, BidangField, ContactBand, JoinStrip } from "@/components/home/sections";
import { getBerita, getBidangGarapan, getKegiatan, getStatistik } from "@/lib/api";
import { rentang, tanggal } from "@/lib/format";

export default async function Beranda() {
  const [stat, berita, kegiatan, bidang] = await Promise.all([
    getStatistik(),
    getBerita(),
    getKegiatan(),
    getBidangGarapan(),
  ]);
  const deck = berita.slice(0, 6);

  return (
    <>
      <HeroBoard stat={stat} />
      <StatsLedger stat={stat} />
      <NewsDeck items={deck} total={berita.length} tanggal={deck.map((b) => tanggal(b.tanggal))} />
      <AgendaStrips
        items={kegiatan}
        rentang={kegiatan.map((k) => rentang(k.tanggalMulai, k.tanggalSelesai))}
        mode="akan-datang"
        judul="Agenda"
        tautanSemua
      />
      <AboutDropCap />
      <BidangField bidang={bidang} />
      <JoinStrip />
      <ContactBand />
    </>
  );
}
