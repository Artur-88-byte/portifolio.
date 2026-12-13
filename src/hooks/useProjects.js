import { useState, useEffect } from 'react'

const KEY = 'artur-projetos-v1'

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

export default function useProjects() {
  const [projects, setProjects] = useState(read)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(projects))
    } catch {
      /* armazenamento indisponível */
    }
  }, [projects])

  const add = () => {
    const id = Date.now().toString(36)
    setProjects((p) => [...p, { id, titulo: '', desc: '', stack: '', link: '' }])
    return id
  }
  const update = (id, data) =>
    setProjects((p) => p.map((x) => (x.id === id ? { ...x, ...data } : x)))
  const remove = (id) => setProjects((p) => p.filter((x) => x.id !== id))

  return { projects, add, update, remove }
}
