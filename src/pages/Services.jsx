import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import Button from "../components/Button";
import { services } from "../data/services";
import { whatsappLink, gmailLink } from "../data/contact";
import PageMeta from "../components/PageMeta";
import "./Services.css";

function Services() {
  const confirmed = services.filter((s) => s.confirmed);
  const upcoming = services.filter((s) => !s.confirmed);

  return (
    <main>
        <PageMeta
        title="Services"
        description="Occupational therapy services for children and families at World of Wellness."
      />
      <PageHeader
        label="Services"
        title={
          <>
            Our <em>services</em>
          </>
        }
        intro="Support for children and families, planned around each child's needs."
      />

      {confirmed.map((service) => (
        <section key={service.title} className="service">
          <div className="container">
            <h2>{service.title}</h2>
            {service.pending && (
              <span className="pending">Pending approval</span>
            )}

            <div className="service__intro">
              {service.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="service__grid">
              <div>
                <p className="label">Who may benefit</p>
                <ul className="service__list">
                  {service.whoMayBenefit.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link to="/who-we-support" className="service__link">
                  See everything we support →
                </Link>
              </div>

              <div>
                <p className="label">Key objectives</p>
                <ul className="service__list">
                  {service.objectives.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="label service__approach-label">Our approach</p>
            <ul className="service__approaches">
              {service.approaches.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>

            <div className="service__cta">
              <Button
                href={whatsappLink(service.title)}
              >
                Enquire on WhatsApp
              </Button>
              <Button href={gmailLink(service.title)} variant="outline">
                Enquire by Email
              </Button>
            </div>
          </div>
        </section>
      ))}

      {upcoming.length > 0 && (
        <section className="section section--ivory">
          <div className="container">
            <p className="label">Other services</p>
            <ul className="service__upcoming">
              {upcoming.map((service) => (
                <li key={service.title}>
                  <span>{service.title}</span>
                  <span className="label">To be confirmed</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}

export default Services;