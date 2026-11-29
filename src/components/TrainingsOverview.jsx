import { FaArrowRight, FaBuilding, FaCertificate, FaChalkboardTeacher, FaClipboardList, FaWhatsapp } from 'react-icons/fa'
import TrainingButtons from './TrainingButtons'
import { trainings } from '../data/trainings'
import { site } from '../data/site'

// Conteúdo da página "Treinamentos": diferenciais, botões das NRs e chamada final
const perks = [
  { Icon: FaClipboardList, title: 'Conforme as NRs', text: 'Conteúdo e carga horária de acordo com cada norma.' },
  { Icon: FaChalkboardTeacher, title: 'Teoria e prática', text: 'Aulas práticas com situações reais do dia a dia.' },
  { Icon: FaBuilding, title: 'In loco e in company', text: 'Levamos o treinamento até a sua empresa.' },
  { Icon: FaCertificate, title: 'Certificado', text: 'Certificado para cada participante ao final.' },
]

const ctaLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  'Olá! Vim pelo site e gostaria de montar uma turma de treinamento para a minha empresa.',
)}`

export default function TrainingsOverview() {
  return (
    <>
      <section className="section">
        <div className="container">
          <div className="perks">
            {perks.map(({ Icon, title, text }) => (
              <div key={title} className="perk">
                <span className="perk__icon"><Icon /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="training-head">
            <div>
              <span className="accent-bar" />
              <h2>Nossos treinamentos</h2>
            </div>
            <p>{trainings.length} capacitações · clique em uma para ver os detalhes</p>
          </div>
          <TrainingButtons />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="photo-cta">
            <div
              className="photo-cta__img"
              style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/atividade-em-equipe.jpeg")` }}
              role="img"
              aria-label="Equipe em treinamento prático de resgate com maca"
            />
            <div className="photo-cta__body">
              <span className="accent-bar" />
              <h2>Precisa capacitar sua equipe?</h2>
              <p>
                Montamos a turma de acordo com a necessidade da sua empresa, com datas e horários que não atrapalham a
                rotina de trabalho.
              </p>
              <a href={ctaLink} target="_blank" rel="noreferrer" className="btn">
                <FaWhatsapp /> Montar uma turma <FaArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
