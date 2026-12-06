import PageTitle from '../components/PageTitle'
import { FaArrowRight, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa'
import PageBanner from '../components/PageBanner'
import { site, whatsappLink } from '../data/site'

// Formulário de e-mail e mapa foram retirados (a empresa não tem endereço fixo).
// Para trazê-los de volta, veja o histórico do Git deste arquivo.
export default function Contato() {
  return (
    <>
      <PageTitle title="Contato" />
      <PageBanner
        image="images/contato.jpg"
        imagePosition="center 30%"
        title="Atendimento."
        text={`Atendemos a ${site.serviceArea} – tel.: ${site.phone}, e-mail: ${site.email}.`}
      />

      <section className="section">
        <div className="container">
          <h2 className="section-title">Fale com a gente</h2>
          <p className="section-lead">
            Vamos até a sua empresa. Escolha o canal que preferir e retornaremos o mais rápido possível.
          </p>

          <div className="contact-cards">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="contact-card contact-card--main">
              <span className="contact-card__icon"><FaWhatsapp /></span>
              <h3>WhatsApp</h3>
              <p>{site.phone}</p>
              <span className="btn">
                Chamar no WhatsApp <FaArrowRight />
              </span>
            </a>

            <a href={`mailto:${site.email}`} className="contact-card">
              <span className="contact-card__icon"><FaEnvelope /></span>
              <h3>E-mail</h3>
              <p>{site.email}</p>
              <span className="contact-card__more">
                Enviar e-mail <FaArrowRight />
              </span>
            </a>

            <div className="contact-card">
              <span className="contact-card__icon"><FaMapMarkerAlt /></span>
              <h3>Área de atendimento</h3>
              <p>{site.serviceArea}</p>
              <span className="contact-card__note">Atendimento in loco e in company</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
