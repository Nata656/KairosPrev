import PageTitle from '../components/PageTitle'
import { Link, useParams } from 'react-router-dom'
import { FaArrowLeft, FaCheckCircle, FaUsers, FaWhatsapp } from 'react-icons/fa'
import PageBanner from '../components/PageBanner'
import TrainingButtons from '../components/TrainingButtons'
import { getTraining } from '../data/trainings'
import { site } from '../data/site'
import NotFound from './NotFound'

// Página de um treinamento. O conteúdo de cada um fica em src/data/trainings.js
export default function Treinamento() {
  const { slug } = useParams()
  const training = getTraining(slug)

  if (!training) return <NotFound />

  const isNR = training.code.startsWith('NR')
  const heading = isNR ? `${training.code} – ${training.title}` : training.title
  const whatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Olá! Vim pelo site e gostaria de informações sobre o treinamento ${heading}.`,
  )}`

  return (
    <>
      <PageTitle title={heading} />
      <PageBanner
        image={training.image}
        imagePosition={training.imagePosition}
        title={`${heading}.`}
        subtitle={training.fullTitle !== training.title ? training.fullTitle : undefined}
        text={training.summary}
      />

      <section className="section">
        <div className="container">
          <Link to="/servicos/treinamentos" className="back-link">
            <FaArrowLeft /> Todos os treinamentos
          </Link>
        </div>
        <div className="container split">
          <div>
            <span className="accent-bar" />
            <h2>Sobre o treinamento</h2>
            <p>{training.description}</p>
            <p className="training-audience">
              <FaUsers /> <span><strong>Para quem é:</strong> {training.audience}</span>
            </p>
            <div className="training-actions">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="btn">
                <FaWhatsapp /> Solicitar este treinamento
              </a>
              <Link to="/contato" className="btn btn--outline">Fale conosco</Link>
            </div>
          </div>
          <div className="panel">
            <h3>Conteúdo do treinamento</h3>
            <ul className="check-list">
              {training.topics.map((t) => (
                <li key={t}><FaCheckCircle /> {t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <h2 className="section-title">Outros treinamentos</h2>
          <p className="section-lead">Veja as demais capacitações que oferecemos.</p>
          <TrainingButtons exclude={training.slug} />
        </div>
      </section>
    </>
  )
}
