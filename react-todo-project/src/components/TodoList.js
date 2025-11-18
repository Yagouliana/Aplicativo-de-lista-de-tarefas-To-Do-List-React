import React, { useState } from 'react';

function TaskItem({task, onToggle, onDelete, onEdit}){
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(task.text);

  function save(){
    const v = text.trim();
    if(!v) return;
    onEdit(task.id, v);
    setEditing(false);
  }

  return (
    <li className="task-item" style={{display:'flex', gap:12, alignItems:'center', padding:'10px 8px', borderBottom:'1px solid #f3f4f6'}}>
      <input type="checkbox" checked={task.done} onChange={()=>onToggle(task.id)} aria-label={`Marcar ${task.text}`} />
      <div style={{flex:1}}>
        {editing ? (
          <div style={{display:'flex', gap:8}}>
            <input value={text} onChange={e=>setText(e.target.value)} style={{flex:1, padding:8}} />
            <button onClick={save}>Salvar</button>
            <button onClick={()=>{setEditing(false); setText(task.text);}}>Cancelar</button>
          </div>
        ) : (
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <span style={{textDecoration: task.done ? 'line-through' : 'none', color: task.done ? '#6b7280' : 'inherit'}}>{task.text}</span>
            <div style={{display:'flex', gap:8}}>
              <button onClick={()=>setEditing(true)}>Editar</button>
              <button onClick={()=>onDelete(task.id)} aria-label={`Excluir ${task.text}`}>Excluir</button>
            </div>
          </div>
        )}
      </div>
    </li>
  );
}

export default function TodoList({tasks, onToggle, onDelete, onEdit}){
  if(!tasks.length) return <p style={{color:'#6b7280'}}>Nenhuma tarefa — adicione a primeira!</p>
  return (
    <ul style={{listStyle:'none', margin:0, padding:0}}>
      {tasks.map(t => (
        <TaskItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </ul>
  );
}
