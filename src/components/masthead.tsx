import { Photo } from "@/components/photo";
import type { Foto } from "@/lib/images";

/**
 * Kepala halaman bergaya laporan cetak: pita gambar tanpa celah,
 * lalu judul besar di garis sumbu dengan pengantar dua kalimat.
 */
export function Masthead({
  judul,
  pengantar,
  gambar,
  catatan,
}: {
  judul: string;
  pengantar: React.ReactNode;
  gambar: (Foto & { pos?: string })[];
  catatan?: React.ReactNode;
}) {
  return (
    <section aria-labelledby="judul" className="pb-[calc(var(--section)*0.6)]">
      <div className="shutter mx-[var(--gap)] mt-[var(--gap)] grid h-[42svh] min-h-[280px] grid-flow-col auto-cols-fr">
        {gambar.map((g, i) => (
          <Photo
            key={g.src}
            src={g.src}
            alt={g.alt}
            priority={i === 0}
            sizes={`${Math.round(100 / gambar.length)}vw`}
            position={g.pos}
            className={`h-full ${i > 1 ? "max-md:hidden" : ""}`}
          />
        ))}
      </div>
      <div className="frame grid12 mt-10 gap-y-6">
        <div className="rv side self-end text-small max-lg:order-last" style={{ "--i": 2 } as React.CSSProperties}>{catatan}</div>
        <div className="on-axis">
          <h1 id="judul" className="display rv max-md:text-[16vw]">
            {judul}
          </h1>
          <div className="rv lead mt-6 max-w-[40ch]" style={{ "--i": 1 } as React.CSSProperties}>
            {pengantar}
          </div>
        </div>
      </div>
    </section>
  );
}
