import { combineReducers } from 'redux';
import {
  mac,
  mat,
  asyncMac,
  makeFetchingReducer,
  makeSetReducer,
  reduceReducers,
  makeCrudReducer,
} from './utils';

// ===============================================================
//  ACTION TYPES
// ===============================================================

const asyncTodos = mat('todos');
const [setPending, setFulfilled, setError] = asyncMac(asyncTodos);

export const setComplete = mac('todo/complete', 'payload');
export const setFilter = mac('filter/set', 'payload');

// ===============================================================
//  THUNK (FETCH)
// ===============================================================

export const fetchThunk = () => async (dispatch) => {
  dispatch(setPending());
  try {
    const resp = await fetch('https://jsonplaceholder.typicode.com/todos');
    const data = await resp.json();
    dispatch(setFulfilled(data.slice(0, 10))); // Solo los primeros 10
  } catch (e) {
    dispatch(setError(e.message));
  }
};

// ===============================================================
//  REDUCERS
// ===============================================================

// --- filter ---
export const filterReducer = makeSetReducer(['filter/set'], 'all');

// --- fetching state ---
export const fetchingReducer = makeFetchingReducer(asyncTodos);

// --- entities (todos) ---
const fulfilledReducer = makeSetReducer(['todos/fulfilled'], []);
const crudReducer = makeCrudReducer(['todo/add', 'todo/complete']);

export const todosReducer = reduceReducers(crudReducer, fulfilledReducer);

// Reducer raíz
export const reducer = combineReducers({
  todos: combineReducers({
    entities: todosReducer,
    status: fetchingReducer,
  }),
  filter: filterReducer,
});

// ===============================================================
//  SELECTORES
// ===============================================================

export const selectStatus = (state) => state.todos.status;

export const selectTodos = (state) => {
  const {
    todos: { entities },
    filter,
  } = state;

  if (!Array.isArray(entities)) return []; // Seguridad adicional

  switch (filter) {
    case 'complete':
      return entities.filter((t) => t.completed);
    case 'incomplete':
      return entities.filter((t) => !t.completed);
    default:
      return entities; // "all"
  }
};
