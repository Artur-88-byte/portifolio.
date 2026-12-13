import { useState } from 'react'
import Tags from './Tags'

export default function ProjectDetail({ project, editing, setEditing, onSave, onDelete }) {
  const [form, setForm] = useState(project || {})

  if (!project) {
    return (
      <div className="empty">
        <div className="big">PROJETO NÃO ENCONTRADO</div>
        <p><a className="back" href="#projetos">← Voltar aos projetos</a></p>
      </div>
    )
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  if (editing) {
    return (
      <section className="panel">
        <a className="back" href="#projetos">← Projetos</a>
        <h2>Editar projeto</h2>
        <label>Título</label>
        <input value={form.titulo || ''} onChange={set('titulo')} />
        <label>Descrição</label>
        <textarea value={form.desc || ''} onChange={set('desc')} />
        <label>Tecnologias (separe por vírgula)</label>
        <input value={form.stack || ''} onChange={set('stack')} />
        <label>Link (opcional)</label>
        <input value={form.link || ''} onChange={set('link')} placeholder="https://..." />
        <div className="row">
          <button onClick={() => { onSave(project.id, form); setEditing(false) }}>Salvar</button>
          <button className="ghost" onClick={() => { setForm(project); setEditing(false) }}>Cancelar</button>
          <button className="alt" onClick={() => onDelete(project.id)}>Excluir</button>
        </div>
      </section>
    )
  }

  const linkOk = /^https?:\/\//i.test(project.link || '')
  return (
    <section className="panel">
      <a className="back" href="#projetos">← Projetos</a>
      <span className="burst" style={{ marginLeft: 10 }}>DETALHES DO PROJETO</span>
      <h1 style={{ fontSize: 'clamp(36px,7vw,64px)' }}>{project.titulo || 'Sem título'}</h1>
      <p style={{ whiteSpace: 'pre-wrap' }}>{project.desc || 'Descrição não informada.'}</p>
      <div><Tags value={project.stack} /></div>
      <div className="row">
        {linkOk && <a className="btn alt" target="_blank" rel="noopener noreferrer" href={project.link}>Abrir projeto</a>}
        <button onClick={() => { setForm(project); setEditing(true) }}>Editar</button>
      </div>
    </section>
  )
}
