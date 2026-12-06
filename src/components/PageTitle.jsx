import { site } from '../data/site'

// Título da aba do navegador (e do resultado no Google) de cada página.
// Sem `title`, usa o título padrão da página inicial.
export default function PageTitle({ title }) {
  return <title>{title ? `${title} | ${site.name}` : `${site.name} | Segurança do Trabalho`}</title>
}
