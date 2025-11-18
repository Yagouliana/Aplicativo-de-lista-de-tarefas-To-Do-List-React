import React, { useState } from 'react';

export default function TodoForm({ onAdd }){
  const [value, setValue] = useState('');

  function submit(e){
    e.preventDefault();
    const v = value.trim();
    if(!v) return;
    onAdd(v);
    setValue('');
  }

  return (
    <form onSubmit={submit} className="todo-form" style={{display:'flex', gap:8, marginBottom:12}}>
      <input 
        value={value}
        onChange={e=>setValue(e.target.value)}
        placeholder="Adicionar nova tarefa..."
        aria-label="Nova tarefa"
        style={{flex:1, padding:'10px 12px', borderRadius:8, border:'1px solid #e5e7eb'}}
      />
      <button type="submit" style={{padding:'10px 14px', borderRadius:8, border:'none', background:'#2563eb', color:'#fff'}}>Adicionar</button>
    </form>
  );
}
