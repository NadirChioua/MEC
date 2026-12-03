import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/icons/Icon";
import { tr } from "@/lib/i18n-server";

const points = [
  "Comptabilité, fiscalité et gestion des entreprises installées au Maroc.",
  "Création et implantation pour les entrepreneurs marocains, les MRE et les investisseurs étrangers.",
  "Accompagnement discret des dirigeants, investisseurs et filiales de groupes internationaux."
];

export function MoroccoEuropePositioning() {
  return (
    <section className="section morocco-europe-section">
      <div className="container split">
        <div className="reveal">
          <p className="eyebrow">{tr("Local et international")}</p>
          <h2>{tr("Au service des entreprises au Maroc et à l’international.")}</h2>
          <p className="lead" style={{ marginTop: 14 }}>
            {tr("Des entreprises marocaines aux groupes étrangers, MEC transforme les obligations comptables, fiscales et financières en décisions claires : finance, audit, comptabilité, fiscalité et coordination des partenaires.")}
          </p>
          <ul className="positioning-list">
            {points.map((point) => (
              <li key={point}>
                <Icon name="check" />
                <span>{tr(point)}</span>
              </li>
            ))}
          </ul>
          <div className="cta-row">
            <ButtonLink href="/services/implantation-internationale" variant="secondary" trackId="positioning-cta-implantation" trackLabel="Positionnement — Implantation internationale">
              Voir l’accompagnement international
            </ButtonLink>
          </div>
        </div>
        <div className="positioning-visual reveal">
          <Image src="/images/generated/mec-morocco-europe-bridge.webp" width={1600} height={840} sizes="(max-width: 900px) 100vw, 45vw" alt={tr("Équipe de conseil international discutant une stratégie Maroc Europe dans un bureau premium")} />
          <div className="positioning-seal">
            <img loading="lazy" decoding="async" src="/images/brand/logo-mark.webp" width={240} height={240} alt="" aria-hidden="true" />
            <span>Morocco-Europe advisory</span>
          </div>
        </div>
      </div>
    </section>
  );
}
