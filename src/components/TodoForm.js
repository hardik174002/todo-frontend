import React, { useState } from "react";

export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      await onAdd(title.trim());
      setTitle("");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} style={{display:'flex', gap:8, marginBottom:12}}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="New todo" style={{flex:1}} />
      <button disabled={saving} type="submit">Add</button>
    </form>
  );
}
