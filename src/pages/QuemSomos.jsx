import PageTitle from '../components/PageTitle'
import { FaBullseye, FaCheckCircle, FaEye, FaHandshake } from 'react-icons/fa'
import PageBanner from '../components/PageBanner'
import { site } from '../data/site'

const pillars = [
  {
    Icon: FaBullseye,
    title: 'Missão',
    text: 'Proteger a vida e a saúde dos trabalhadores, oferecendo às empresas soluções em Segurança do Trabalho e Saúde Ocupacional com qualidade, agilidade e total conformidade com a legislação.',
  },
  {
    Icon: FaEye,
    title: 'Visão',
    text: 'Ser referência em Segurança e Saúde no Trabalho na Baixada Santista, em São Paulo e região, reconhecida pela confiança, pela proximidade com o cliente e pela excelência técnica.',
  },
  {
    Icon: FaHandshake,
    title: 'Valores',
    text: 'Valorização da vida, ética e transparência, compromisso com o cliente, responsabilidade técnica e melhoria contínua.',
  },
]

export default function QuemSomos() {
  return (
    <>
      <PageTitle title="Quem Somos" />
      <PageBanner
        image="images/atividade-em-equipe.jpeg"
        imagePosition="center 62%"
        title="Quem Somos."
        text="Compromisso com a segurança, a saúde e a vida de quem trabalha."
      />

      <section className="section">
        <div className="container split">
          <div>
            <span className="accent-bar" />
            <h2>Sobre a {site.name}</h2>
            <p>
              A {site.name} é uma consultoria em Segurança do Trabalho e Saúde Ocupacional que nasceu com um propósito
              claro: proteger a vida de quem trabalha e ajudar as empresas a cumprirem a legislação de forma simples e
              sem burocracia. Com uma equipe técnica experiente, atendemos empresas de todos os portes, dos mais
              diversos segmentos, na Baixada Santista, em São Paulo e região.
            </p>
            <p>
              Nosso diferencial é estar perto do cliente: vamos até a sua empresa, conhecemos a rotina de cada setor e
              oferecemos soluções sob medida — da elaboração de programas e laudos aos treinamentos práticos e ao envio
              dos eventos de SST no eSocial —, com agilidade na entrega e acompanhamento contínuo.
            </p>
          </div>
          <div className="panel">
            <h3>Por que escolher a {site.name}?</h3>
            <ul className="check-list">
              <li><FaCheckCircle /> Atendimento a empresas de todos os portes</li>
              <li><FaCheckCircle /> Atendimento in loco e in company</li>
              <li><FaCheckCircle /> Equipe técnica qualificada</li>
              <li><FaCheckCircle /> Documentação em conformidade com as NRs</li>
              <li><FaCheckCircle /> Gestão integrada de SST e eSocial</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container cards">
          {pillars.map(({ Icon, title, text }) => (
            <div key={title} className="card">
              <span className="card__icon"><Icon /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
