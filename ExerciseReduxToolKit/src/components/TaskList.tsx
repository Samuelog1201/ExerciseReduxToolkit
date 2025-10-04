import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { removeTask, updateTask } from "../redux/slices/toDoSlice";
import { useState } from "react";

export function TaskList() {
  const tasks = useSelector((state: RootState) => state.toDo.tasks);
  const dispatch = useDispatch<AppDispatch>();

  const [editId, setEditId] = useState<number | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const startEdit = (id: number, title: string, desc: string) => {
    setEditId(id);
    setNewTitle(title);
    setNewDesc(desc);
  };

  const saveEdit = (id: number) => {
    dispatch(updateTask({ id, title: newTitle, description: newDesc }));
    setEditId(null);
  };

  return (
    <div>
      <h2>Tareas</h2>
      {tasks.length === 0 && <p>No hay tareas aún</p>}
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            {editId === t.id ? (
              <>
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                />
                <button onClick={() => saveEdit(t.id)}>Guardar</button>
              </>
            ) : (
              <>
                <b>{t.title}</b>
                <p>{t.description}</p>
                <button onClick={() => startEdit(t.id, t.title, t.description)}>
                  Editar
                </button>
                <button onClick={() => dispatch(removeTask(t.id))}>
                  Eliminar
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
