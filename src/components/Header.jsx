const links = [
  ['perfil', 'Perfil'],
  ['projetos', 'Projetos'],
  ['skills', 'Skills'],
]

export default function Header({ page }) {
  return (
    <header>
      <a className="logo" href="#perfil">ARTUR RODRIGUES</a>
      <nav>
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={page === id ? 'on' : ''}>{label}</a>
        ))}
      </nav>
    </header>
  )
}
