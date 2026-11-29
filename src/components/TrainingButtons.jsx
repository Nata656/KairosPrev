import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { trainings } from '../data/trainings'

// Grade de botões, um por treinamento. `exclude` esconde o treinamento da página atual.
export default function TrainingButtons({ exclude }) {
  return (
    <div className="training-grid">
      {trainings
        .filter((t) => t.slug !== exclude)
        .map((t) => (
          <Link key={t.slug} to={`/servicos/treinamentos/${t.slug}`} className="training-btn">
            <span className="training-btn__code">{t.code}</span>
            <span className="training-btn__title">{t.title}</span>
            <FaArrowRight className="training-btn__arrow" aria-hidden="true" />
          </Link>
        ))}
    </div>
  )
}
