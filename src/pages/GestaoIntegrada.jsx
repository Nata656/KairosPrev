import PageTitle from '../components/PageTitle'
import { FaChartLine, FaHardHat, FaShieldAlt } from 'react-icons/fa'
import PageBanner from '../components/PageBanner'

const highlights = [
  {
    title: 'Controle de dados',
    text: 'Todas as informações em um único lugar, simplificando o acesso e o controle de cada registro.',
  },
  {
    title: 'Integração total',
    text: 'Engenharia de Segurança, Medicina Ocupacional, eSocial e Previdência conectados em tempo real.',
  },
  {
    title: 'Otimizando tarefas',
    text: 'Com poucos cliques, acesso a relatórios, documentos, laudos técnicos, auditorias e muito mais.',
  },
]

const features = [
  {
    Icon: FaChartLine,
    title: 'Indicadores',
    text: 'Acompanhe vencimentos de exames, treinamentos e documentos com relatórios claros, para decidir com base em dados e agir antes dos prazos.',
  },
  {
    Icon: FaHardHat,
    title: 'Segurança do Trabalho',
    text: 'PGR, controle de EPIs, inspeções e laudos organizados por unidade e função, com a prevenção de acidentes no centro de cada ação.',
  },
  {
    Icon: FaShieldAlt,
    title: 'Conformidade',
    text: 'Sua empresa sempre em dia com as Normas Regulamentadoras e com os eventos de SST do eSocial, sem multas nem retrabalho.',
  },
]

export default function GestaoIntegrada() {
  return (
    <>
      <PageTitle title="Gestão Integrada" />
      <PageBanner
        overlap
        image="images/gestao-integrada.jpg"
        title="Gestão Integrada em SST."
        text="Integração entre Segurança do Trabalho e Saúde Ocupacional, aumentando a produtividade e otimizando tempo."
      />

      <section className="section section--soft" style={{ paddingTop: 0 }}>
        <div className="container cards overlap-cards">
          {highlights.map((h) => (
            <div key={h.title} className="card">
              <span className="accent-bar" />
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container features">
          {features.map(({ Icon, title, text }) => (
            <div key={title} className="feature">
              <span className="feature__icon"><Icon /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
