type Projeto = {
  nome: string
  status: string
  descricao: string
  urlPublicaAprovada?: `https://${string}`
}

const projetos: readonly Projeto[] = [
  {
    nome: 'Manato',
    status: 'Em desenvolvimento',
    descricao: 'Sistema full-stack de gestão de chamados. A arquitetura combina Java com Spring Boot, interface em React com Vite e banco PostgreSQL em Docker. O projeto usa Git para controle de versão.',
  },
]

function CartaoProjeto({ nome, status, descricao, urlPublicaAprovada }: Projeto) {
  return (
    <article>
      <p className="rotulo">{status}</p>
      <h3>{urlPublicaAprovada ? <a href={urlPublicaAprovada}>{nome}</a> : nome}</h3>
      <p>{descricao}</p>
    </article>
  )
}

export function Projetos() {
  return (
    <div className="cartoes">
      {projetos.map(projeto => <CartaoProjeto key={projeto.nome} {...projeto} />)}
    </div>
  )
}
