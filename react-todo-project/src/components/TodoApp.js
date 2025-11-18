import React, { useState, useEffect } from 'react';
import TodoList from './TodoList';
import TodoForm from './TodoForm';

const STORAGE_KEY = 'react_todo_tasks_v1';

export default function TodoApp(){
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw) setTasks(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(task){
    setTasks(prev => [{ id: Date.now(), text: task, done:false }, ...prev]);
  }

  function toggleDone(id){
    setTasks(prev => prev.map(t => t.id===id ? {...t, done: !t.done} : t));
  }

  function deleteTask(id){
    setTasks(prev => prev.filter(t=>t.id!==id));
  }

  function editTask(id, newText){
    setTasks(prev => prev.map(t=> t.id===id ? {...t, text:newText} : t));
  }

  return (
    <div>
      <TodoForm onAdd={addTask} />
      <TodoList 
        tasks={tasks}
        onToggle={toggleDone}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </div>
  );
}
