import type { Metadata } from "next";
import { Masthead } from "@/components/masthead";
import { ContactForm } from "@/components/contact-form";
import { kontak } from "@/lib/api";
import { foto } from "@/lib/images";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Alamat, telepon dan WhatsApp sekretariat Pimpinan Pusat Persistri di Bandung.",
};

export default function KontakPage() {
  return (
    <>
      <Masthead
        judul="Kontak"
        pengantar={<p>Sekretariat Pimpinan Pusat di Astanaanyar, Bandung, beberapa menit berjalan dari Alun-alun.</p>}
        gambar={[
          { ...foto.masjidRaya, pos: "50% 55%" },
          { ...foto.braga, pos: "50% 60%" },
          { ...foto.gedungSate, pos: "50% 45%" },
          { ...foto.homann, pos: "50% 50%" },
        ]}
        catatan={<p>{kontak.jam}</p>}
      />

      <section aria-labelledby="h-alamat" className="frame grid12 gap-y-12 pb-[var(--section)]">
        <div className="rv side space-y-8">
          <h2 id="h-alamat" className="text-lead font-medium tracking-[-0.015em]">
            Sekretariat
          </h2>
          <address className="not-italic">
            <p className="text-body leading-snug">{kontak.alamat}</p>
            <p className="rv mt-6">
              Telepon{" "}
              <a className="link font-semibold" href={kontak.teleponHref}>
                {kontak.telepon}
              </a>
            </p>
            <p>
              WhatsApp{" "}
              <a className="link font-semibold" href={kontak.whatsappHref}>
                {kontak.whatsapp}
              </a>
            </p>
            <p>
              Email{" "}
              <a className="link font-semibold" href={`mailto:${kontak.email}`}>
                {kontak.email}
              </a>
            </p>
          </address>
          <ul className="rv flex gap-5">
            {kontak.sosial.map((s) => (
              <li key={s.nama}>
                <a className="link" href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.nama}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="btn"
            href="https://www.google.com/maps/search/?api=1&query=Jl.+Kalipah+Apo+No.+145+Bandung"
            target="_blank"
            rel="noopener noreferrer"
          >
            Buka di peta
          </a>
        </div>
        <div className="rv on-axis" style={{ "--i": 1 } as React.CSSProperties}>
          <h2 className="text-lead font-medium tracking-[-0.015em]">Kirim pesan</h2>
          <p className="mb-8 mt-2 max-w-[48ch]">Pesan untuk cabang atau wilayah akan kami teruskan ke pimpinan yang bersangkutan.</p>
          <ContactForm email={kontak.email} />
        </div>
      </section>
    </>
  );
}
