export default function Profile() {
  return (
    <>
      <section className="panel">
        <div className="hero">
          <div className="avatar">AR</div>
          <div>
            <h1>ARTUR RODRIGUES</h1>
            <h3>Estudante de Engenharia da Computação</h3>
          </div>
        </div>
      </section>
      <section className="panel">
        <h2>Quem sou eu</h2>
        <p>Eu sou um aluno do CEUMA e estou em caminho de aprendizado para conseguir me profissionalizar em front-end.</p>
        <div className="stats">
          <div className="stat"><h3>Objetivo</h3>Atuar como desenvolvedor front-end, criando interfaces web acessíveis e bem estruturadas.</div>
          <div className="stat"><h3>Formação</h3>Estudante cursando engenharia da computação no CEUMA, com foco em HTML, CSS, JavaScript e React.</div>
          <div className="stat"><h3>Base técnica</h3>Python e lógica de programação.</div>
        </div>
        <div className="row">
          <a className="btn" href="#projetos">Ver projetos</a>
          <a className="btn alt" href="#skills">Ver skills</a>
        </div>
      </section>
    </>
  )
}
