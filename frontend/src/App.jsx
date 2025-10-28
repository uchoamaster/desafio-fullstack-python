import React, { useEffect, useState } from 'react'
import { api } from './api'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    const { data } = await api.get('/tasks/')
    setTasks(data)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const createTask = async (values) => {
    await api.post('/tasks/', values)
    await load()
  }

  const updateTask = async (id, values) => {
    await api.put(`/tasks/${id}`, values)
    await load()
  }

  const removeTask = async (id) => {
    await api.delete(`/tasks/${id}`)
    await load()
  }

  return (
    <div className="container py-4">
      <h1 className="mb-4">To-do List</h1>
      <TaskForm onSubmit={createTask} />
      <hr/>
      {loading ? <p>Carregando...</p> : (
        <TaskList tasks={tasks} onUpdate={updateTask} onDelete={removeTask} />
      )}
    </div>
  )
}
