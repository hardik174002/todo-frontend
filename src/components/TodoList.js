import React from "react";

export default function TodoList({ todos = [], onToggle }) {
  if (!todos.length) return <div>No todos</div>;
  return (
    <ul style={{listStyle:'none', padding:0}}>
      {todos.map(t => (
        <li key={t.id} style={{display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid #eee'}}>
          <div style={{display:'flex', gap:8, alignItems:'center'}}>
            <input type="checkbox" checked={t.completed} onChange={() => onToggle && onToggle(t.id)} />
            <span style={{textDecoration: t.completed ? 'line-through' : 'none'}}>{t.title}</span>
          </div>
          <div style={{color:'#777'}}>#{t.id}</div>
        </li>
      ))}
    </ul>
  );
}
