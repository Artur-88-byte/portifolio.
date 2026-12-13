import { skills } from '../data/skills'

export default function Skills() {
  return (
    <>
      <section className="panel">
        <h2>Skills</h2>
        <p>As tecnologias que eu domino e que estou treinando para conseguir entrar no mercado de trabalho.</p>
      </section>
      <div className="hero-stack">
        {skills.map((s) => (
          <div className="card skill" key={s.name}>
            <div className="icon">{s.icon}</div>
            <h3>{s.name}</h3>
            <span className="tag">{s.level}</span>
            <p>{s.text}</p>
            <div className="meter"><i style={{ width: `${s.progress}%` }} /></div>
          </div>
        ))}
        <div className="card skill">
          <div className="icon">+</div>
          <h3>Próxima skill</h3>
          <span className="tag">Em estudo</span>
          <p>Novas tecnologias serão incluídas conforme a evolução do meu desenvolvimento profissional.</p>
          <div className="meter"><i style={{ width: '8%' }} /></div>
        </div>
      </div>
    </>
  )
}
