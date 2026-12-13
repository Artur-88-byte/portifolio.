import Tags from './Tags'

export default function Projects({ projects, onNew }) {
  return (
    <>
      <section className="panel">
        <h2>Painel de Projetos</h2>
        <p>Reúna aqui os projetos desenvolvidos, com descrição, tecnologias utilizadas e link de acesso. Cada projeto possui uma página própria e editável.</p>
        <div className="row" style={{ marginTop: 0 }}>
          <button onClick={onNew}>+ Novo projeto</button>
        </div>
      </section>
      {projects.length === 0 ? (
        <div className="empty">
          <div className="big">NENHUM PROJETO CADASTRADO</div>
          <p>O painel está vazio. Clique em “Novo projeto” para cadastrar o primeiro projeto do portfólio.</p>
        </div>
      ) : (
        <div className="grid">
          {projects.map((p, i) => (
            <a className="card" key={p.id} href={`#p-${p.id}`}>
              <span className="burst" style={{ fontSize: 16 }}>PROJETO #{i + 1}</span>
              <h3>{p.titulo || 'Sem título'}</h3>
              <p>{(p.desc || 'Descrição não informada.').slice(0, 110)}</p>
              <Tags value={p.stack} />
            </a>
          ))}
        </div>
      )}
    </>
  )
}
