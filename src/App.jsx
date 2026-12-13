import { useEffect, useState } from 'react'
import Header from './components/Header'
import Profile from './components/Profile'
import Projects from './components/Projects'
import ProjectDetail from './components/ProjectDetail'
import Skills from './components/Skills'
import useProjects from './hooks/useProjects'

function useHash() {
  const read = () => window.location.hash.slice(1) || 'perfil'
  const [hash, setHash] = useState(read)
  useEffect(() => {
    const onChange = () => {
      setHash(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

export default function App() {
  const hash = useHash()
  const { projects, add, update, remove } = useProjects()
  const [editing, setEditing] = useState(false)
  const isProject = hash.startsWith('p-')
  const page = isProject ? 'projetos' : hash

  useEffect(() => {
    if (!isProject) setEditing(false)
  }, [isProject])

  const handleNew = () => {
    const id = add()
    setEditing(true)
    window.location.hash = `p-${id}`
  }

  const handleDelete = (id) => {
    remove(id)
    setEditing(false)
    window.location.hash = 'projetos'
  }

  let content
  if (isProject) {
    const id = hash.slice(2)
    content = (
      <ProjectDetail
        key={id}
        project={projects.find((p) => p.id === id)}
        editing={editing}
        setEditing={setEditing}
        onSave={update}
        onDelete={handleDelete}
      />
    )
  } else if (hash === 'projetos') {
    content = <Projects projects={projects} onNew={handleNew} />
  } else if (hash === 'skills') {
    content = <Skills />
  } else {
    content = <Profile />
  }

  return (
    <>
      <Header page={page} />
      <main>{content}</main>
    </>
  )
}
