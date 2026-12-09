import { Photo } from "@/components/photo";
import type { Foto } from "@/lib/images";

/**
 * Kepala halaman ringkas: judul dan pengantar di kiri,
 * mozaik foto kecil di kanan (di ponsel satu foto di atas judul).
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
  const foto = gambar.slice(0, 4);
  return (
    <section aria-labelledby="judul" className="wrap pt-4">
      <div className="grid overflow-hidden rounded-[var(--radius)] bg-surface md:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col justify-center p-6 sm:p-10 max-md:order-last">
          <h1 id="judul" className="display rv">
            {judul}
          </h1>
          <div className="rv mt-3 max-w-[46ch]" style={{ "--i": 1 } as React.CSSProperties}>
            {pengantar}
          </div>
          {catatan && (
            <div className="rv mt-4 small text-muted" style={{ "--i": 2 } as React.CSSProperties}>
              {catatan}
            </div>
          )}
        </div>
        <div className="shutter grid h-[200px] grid-cols-2 gap-0.5 md:h-auto md:min-h-[300px]">
          {foto.map((g, i) => (
            <Photo
              key={g.src}
              src={g.src}
              alt={g.alt}
              priority={i === 0}
              sizes="25vw"
              position={g.pos}
              className={`h-full ${foto.length === 3 && i === 0 ? "row-span-2" : ""} ${i > 1 ? "max-md:hidden" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
