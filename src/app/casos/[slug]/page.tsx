import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { casoSlugs, getCaso } from "@/data/casos";
import { waLink } from "@/data/landings";
// Misma escena (escritorio + celular) que la página de sistemas internos.
import escena from "../../sistemas-internos/sistemas.module.css";
import styles from "../casos.module.css";

export function generateStaticParams() {
  return casoSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const caso = getCaso(slug);
  if (!caso) return {};
  const title = `${caso.cliente}: ${caso.titulo.toLowerCase()} | Crestech`;
  return {
    title,
    description: caso.resumen,
    alternates: { canonical: `/casos/${slug}` },
    openGraph: {
      title,
      description: caso.resumen,
      url: `/casos/${slug}`,
      type: "article",
      locale: "es_AR",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Crestech Studio" }],
    },
  };
}

export default async function CasoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const caso = getCaso(slug);
  if (!caso) notFound();
  const host = new URL(caso.sitio).hostname.replace(/^www\./, "");

  return (
    <main>
      <section style={{ padding: "96px 24px 56px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Link href="/casos" style={{ color: "var(--gold-mid)", fontSize: 13, fontWeight: 600 }}>
            Casos de clientes
          </Link>
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(34px, 6vw, 60px)",
              fontWeight: 500,
              marginTop: 20,
              color: "#ffffff",
              lineHeight: 1.1,
            }}
          >
            {caso.titulo}
          </h1>
          <p className={styles.rubro} style={{ marginTop: 18, fontSize: 15 }}>
            {caso.cliente} · {caso.rubro}
          </p>
          <p style={{ marginTop: 24, maxWidth: 700, fontSize: 18, lineHeight: 1.7, color: "var(--text-secondary)" }}>
            {caso.intro}
          </p>
          <div style={{ marginTop: 32 }}>
            <a
              href={caso.sitio}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              data-umami-event="caso-sitio"
            >
              {host} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section style={{ padding: "24px 24px 40px" }}>
        <div className={escena.lista}>
          {caso.pantallas.map((p, i) => (
            <Reveal key={p.clave}>
              <article className={`${escena.pantalla} ${i % 2 === 1 ? escena.invertida : ""}`}>
                <div className={escena.texto}>
                  <span className={escena.etiqueta}>{p.etiqueta}</span>
                  <h2 className="font-display">{p.titulo}</h2>
                  <p>{p.texto}</p>
                </div>
                <div className={escena.escena}>
                  <a
                    className={escena.escritorio}
                    href={`/casos/escritorio-${p.clave}.webp`}
                    target="_blank"
                    rel="noopener"
                    title="Ver la captura en tamaño completo"
                  >
                    <Image
                      src={`/casos/escritorio-${p.clave}.webp`}
                      alt={p.alt}
                      width={2160}
                      height={1350}
                      sizes="(max-width: 899px) 100vw, 700px"
                    />
                  </a>
                  <div className={escena.celular}>
                    <Image
                      src={`/casos/celular-${p.clave}.webp`}
                      alt={`${p.alt}, en el celular`}
                      width={780}
                      height={1688}
                      sizes="(max-width: 899px) 300px, 150px"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ padding: "56px 24px 40px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 className="font-display" style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 500, color: "#ffffff" }}>
            También incluye
          </h2>
          <ul className={escena.rubros}>
            {caso.incluye.map((x) => (
              <li key={x.que}>
                <strong>{x.que}:</strong> {x.detalle}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section style={{ padding: "48px 24px 96px", textAlign: "center" }}>
        <h2 className="font-display" style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 500, color: "#ffffff" }}>
          ¿Querés algo así para tu negocio?
        </h2>
        <p style={{ margin: "16px auto 32px", maxWidth: 520, lineHeight: 1.7, color: "var(--text-secondary)" }}>
          Contanos cómo trabajás y te damos un primer vistazo gratis.
        </p>
        <a
          href={waLink(caso.waMensaje)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
          data-umami-event="caso-whatsapp"
        >
          ESCRIBINOS POR WHATSAPP
        </a>
      </section>
    </main>
  );
}
