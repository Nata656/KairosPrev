import PageTitle from '../components/PageTitle'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaExclamationTriangle, FaHome, FaWhatsapp } from 'react-icons/fa'
import { services } from '../data/services'
import { whatsappLink } from '../data/site'

// Página exibida quando o endereço não existe (erro 404)
const shortcuts = [
  { to: '/', label: 'Home' },
  { to: '/quem-somos', label: 'Quem Somos' },
  { to: '/gestao-integrada', label: 'Gestão Integrada' },
  ...services.map((s) => ({ to: `/servicos/${s.slug}`, label: s.title })),
  { to: '/contato', label: 'Contato' },
]

export default function NotFound() {
  return (
    <>
      <PageTitle title="Página não encontrada" />
      <section className="banner notfound-hero">
        <div className="container notfound-hero__content">
          <div className="notfound-hero__sign" aria-hidden="true">
            <FaExclamationTriangle />
          </div>
          <p className="notfound-hero__code">404</p>
          <h1 className="banner__title">Ops! Página não encontrada.</h1>
          <p className="banner__text">
            Parece que este caminho está interditado. O endereço que você acessou não existe ou foi alterado.
          </p>
          <div className="notfound-hero__actions">
            <Link to="/" className="btn">
              <FaHome /> Voltar para a Home
            </Link>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn--light">
              <FaWhatsapp /> Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <h2 className="section-title">Talvez você esteja procurando</h2>
          <p className="section-lead">Escolha uma das páginas abaixo para continuar navegando.</p>
          <div className="notfound-links">
            {shortcuts.map((s) => (
              <Link key={s.to} to={s.to} className="training-btn">
                <span className="training-btn__title">{s.label}</span>
                <FaArrowRight className="training-btn__arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
