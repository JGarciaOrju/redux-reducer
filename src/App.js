import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';

import {
  fetchThunk,
  setFilter,
  setComplete,
  selectTodos,
  selectStatus,
} from './features/todos';

import './style.css';

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();

  return (
    <li
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      onClick={() => dispatch(setComplete(todo))}
    >
      {todo.title}
    </li>
  );
};

const App = () => {
  const [value, setValue] = useState('');
  const dispatch = useDispatch();

  const todos = useSelector(selectTodos);
  const status = useSelector(selectStatus);

  const submit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;

    const id = Math.random().toString(36);
    const todo = { title: value, completed: false, id };

    dispatch({ type: 'todo/add', payload: todo });
    setValue('');
  };

  if (status.loading === 'pending') return <p>Cargando…</p>;
  if (status.loading === 'rejected') return <p>Error: {status.error}</p>;

  return (
    <div className="app-container">
      <h1 className="title">Lista de Tareas</h1>

      <form onSubmit={submit} className="todo-form">
        <input
          className="todo-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Escribe una tarea..."
        />
      </form>

      <div className="filter-buttons">
        <button onClick={() => dispatch(setFilter('all'))}>Todos</button>
        <button onClick={() => dispatch(setFilter('complete'))}>
          Completados
        </button>
        <button onClick={() => dispatch(setFilter('incomplete'))}>
          Incompletos
        </button>
        <button onClick={() => dispatch(fetchThunk())}>Fetch</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
};

export default App;
