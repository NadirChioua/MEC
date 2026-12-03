import { SectionTitle } from "@/components/ui/SectionTitle";
import { Icon } from "@/components/icons/Icon";
import { tr } from "@/lib/i18n-server";

const reasons = [
  {
    icon: "globe",
    title: "Expertise réglementaire marocaine",
    text: "Fiscalité et comptabilité marocaines, reporting aux normes internationales."
  },
  {
    icon: "strategy",
    title: "Approche sur-mesure",
    text: "Suivi personnalisé adapté à chaque client."
  },
  {
    icon: "shield",
    title: "Confidentialité absolue",
    text: "Données traitées avec la plus stricte confidentialité."
  },
  {
    icon: "time",
    title: "Réactivité garantie",
    text: "Cabinet disponible pour tous vos besoins."
  }
];

export function WhyChooseUs() {
  return (
    <section className="section dark-band">
      <div className="container">
        <SectionTitle
          eyebrow="Pourquoi nous choisir"
          title="Une expertise locale, une ouverture internationale"
          text="Ancrés à Tanger, nous maîtrisons la réglementation marocaine et accompagnons aussi bien les entreprises locales que les projets venus de l’étranger."
        />
        <div className="grid four" style={{ marginTop: 36 }}>
          {reasons.map((reason) => (
            <div className="card reveal" key={reason.title}>
              <span className="icon-box">
                <Icon name={reason.icon} />
              </span>
              <h3>{tr(reason.title)}</h3>
              <p>{tr(reason.text)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
