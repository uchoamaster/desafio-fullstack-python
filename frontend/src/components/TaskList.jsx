import React from 'react'

export default function TaskList({ tasks, onUpdate, onDelete }) {
  if (!tasks.length) return <p>Nenhuma tarefa cadastrada.</p>

  return (
    <ul className="list-group">
      {tasks.map(t => (
        <li key={t.id} className="list-group-item d-flex align-items-center justify-content-between">
          <div className="me-3" style={{flex:1}}>
            <strong className={t.status === 'concluida' ? 'text-decoration-line-through' : ''}>{t.titulo}</strong>
            {t.descricao ? <div className="text-muted small">{t.descricao}</div> : null}
            <div className="small">#{t.id} · {new Date(t.data_criacao).toLocaleString()}</div>
          </div>
          <div className="btn-group">
            <button className="btn btn-outline-secondary btn-sm" onClick={() => onUpdate(t.id, { status: t.status === 'pendente' ? 'concluida' : 'pendente' })}>
              {t.status === 'pendente' ? 'Concluir' : 'Reabrir'}
            </button>
            <button className="btn btn-outline-primary btn-sm" onClick={() => {
              const titulo = prompt('Novo título', t.titulo)
              if (titulo !== null) onUpdate(t.id, { titulo })
            }}>Editar</button>
            <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(t.id)}>Excluir</button>
          </div>
        </li>
      ))}
    </ul>
  )
}
