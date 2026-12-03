import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/icons/Icon";
import { tr } from "@/lib/i18n-server";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-background" aria-hidden="true">
        <Image
          src="/images/generated/mec-hero-consulting-meeting.webp"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="(max-width: 760px) 1px, 100vw"
        />
      </div>
      <div className="container hero-inner">
        <div className="hero-copy reveal">
          <p className="eyebrow">{tr("Cabinet de conseil financier et comptable à Tanger")}</p>
          <h1>{tr("Votre partenaire stratégique pour réussir au Maroc")}</h1>
          <p className="lead" style={{ marginTop: 22 }}>
            {tr("Morocco Europe Consulting accompagne les entreprises marocaines et internationales dans leur création, leur développement et leur transformation. Nous mettons notre expertise au service des dirigeants en les accompagnant dans la comptabilité, la gestion administrative, les obligations fiscales et juridiques, ainsi que dans l’optimisation de leur organisation et de leurs performances.")}
          </p>
          <div className="hero-actions">
            <ButtonLink href="/contact" variant="primary" trackId="hero-cta-consultation" trackLabel="Hero — Consultation confidentielle">
              Consultation confidentielle
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary" trackId="hero-cta-services" trackLabel="Hero — Explorer les services">
              Explorer les services
            </ButtonLink>
          </div>
          <div className="hero-points" aria-label={tr("Expertises clés")}>
            <div className="hero-point reveal">
              <Icon name="finance" />
              <strong>{tr("Finance & reporting")}</strong>
              <span>{tr("Des chiffres fiables pour arbitrer avec précision.")}</span>
            </div>
            <div className="hero-point reveal">
              <Icon name="shield" />
              <strong>{tr("Audit & contrôle")}</strong>
              <span>{tr("Conformité, risques et gouvernance mieux cadrés.")}</span>
            </div>
            <div className="hero-point reveal">
              <Icon name="globe" />
              <strong>{tr("Local & international")}</strong>
              <span>{tr("Entreprises marocaines et projets venus de l’étranger.")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
