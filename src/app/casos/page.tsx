import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { casos } from "@/data/casos";
import styles from "./casos.module.css";

const TITULO = "Casos de clientes | Crestech";
const DESCRIPCION =
  "Sitios y sistemas que hicimos para una hostería, una inmobiliaria, una asociación civil y un club de barrio, con capturas reales y qué incluye cada uno.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: "/casos" },
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    url: "/casos",
    type: "website",
    locale: "es_AR",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Crestech Studio" }],
  },
};

export default function CasosPage() {
  return (
    <main style={{ padding: "96px 24px 80px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto 56px" }}>
        <h1
          className="font-display"
          style={{ fontSize: "clamp(34px, 6vw, 60px)", fontWeight: 500, color: "#ffffff", lineHeight: 1.1 }}
        >
          Casos de clientes
        </h1>
        <p style={{ marginTop: 24, maxWidth: 640, fontSize: 18, lineHeight: 1.7, color: "var(--text-secondary)" }}>
          Trabajos que están en línea. En cada uno mostramos cómo quedó y qué incluye.
        </p>
      </div>

      <div className={styles.grilla}>
        {casos.map((c) => (
          <Reveal key={c.slug}>
            <Link href={`/casos/${c.slug}`} className={styles.tarjeta}>
              <Image
                src={`/casos/escritorio-${c.pantallas[0].clave}.webp`}
                alt={c.pantallas[0].alt}
                width={2160}
                height={1350}
                sizes="(max-width: 899px) 100vw, 540px"
              />
              <div className={styles.cuerpo}>
                <span className={styles.rubro}>{c.rubro}</span>
                <h2 className="font-display">{c.cliente}</h2>
                <p>{c.resumen}</p>
                <span className={styles.ver}>
                  Ver el caso <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <p style={{ marginTop: 64, textAlign: "center" }}>
        <Link href="/" style={{ color: "#8a8577", fontSize: 13 }}>
          Volver al sitio
        </Link>
      </p>
    </main>
  );
}
