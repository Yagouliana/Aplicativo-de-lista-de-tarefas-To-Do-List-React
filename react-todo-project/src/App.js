import React from 'react';
import TodoApp from './components/TodoApp';

export default function App(){
  return (
    <div className="app-container">
      <header>
        <h1>Lista de Tarefas</h1>
        <p>Projeto exemplo em React.</p>
      </header>
      <main>
        <TodoApp />
      </main>
    </div>
  );
}
