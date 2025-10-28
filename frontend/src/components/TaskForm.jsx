import React, { useState } from 'react'

export default function TaskForm({ onSubmit }) {
  const [titulo, setTitulo] = useState('')
  const [descricao, setDescricao] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!titulo.trim()) return
    onSubmit({ titulo, descricao, status: 'pendente' })
    setTitulo('')
    setDescricao('')
  }

  return (
    <form className="row g-2" onSubmit={handleSubmit}>
      <div className="col-md-4">
        <input className="form-control" placeholder="Título" value={titulo} onChange={e=>setTitulo(e.target.value)} />
      </div>
      <div className="col-md-6">
        <input className="form-control" placeholder="Descrição" value={descricao} onChange={e=>setDescricao(e.target.value)} />
      </div>
      <div className="col-md-2 d-grid">
        <button className="btn btn-primary" type="submit">Adicionar</button>
      </div>
    </form>
  )
}
