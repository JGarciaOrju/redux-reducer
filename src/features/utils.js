// ===============================================================
// reduceReducers
// Aplica múltiples reducers secuencialmente sobre el mismo estado.
// ===============================================================
export const reduceReducers =
  (...reducers) =>
  (state, action) =>
    reducers.reduce((acc, reducer) => reducer(acc, action), state);

// ===============================================================
// makeFetchingReducer
// Genera un reducer de estados asíncronos: pending, fulfilled, rejected
// ===============================================================
export const makeFetchingReducer =
  (types, initialState = { loading: 'idle', error: null }) =>
  (state = initialState, action) => {
    switch (action.type) {
      case types[0]: // pending
        return { ...state, loading: 'pending', error: null };

      case types[1]: // fulfilled
        return { ...state, loading: 'succeeded', error: null };

      case types[2]: // rejected
        return { loading: 'rejected', error: action.error };

      default:
        return state;
    }
  };

// ===============================================================
// makeSetReducer
// Crea reducers simples que reemplazan el estado con action.payload
// ===============================================================
export const makeSetReducer =
  (types, initialState = null) =>
  (state = initialState, action) =>
    action.type === types[0] ? action.payload : state;

// ===============================================================
// makeCrudReducer
// CRUD genérico: add + toggle
// ===============================================================
export const makeCrudReducer =
  ([addType, toggleType], initialState = []) =>
  (state = initialState, action) => {
    switch (action.type) {
      case addType:
        return [...state, { ...action.payload }];

      case toggleType:
        return state.map((entity) =>
          entity.id === action.payload.id
            ? { ...entity, completed: !entity.completed }
            : entity
        );

      default:
        return state;
    }
  };

// ===============================================================
// mat (make async types)
// Genera acciones async normales: pending / fulfilled / rejected
// ===============================================================
export const mat = (entity) => [
  `${entity}/pending`,
  `${entity}/fulfilled`,
  `${entity}/rejected`,
];

// ===============================================================
// mac (make action creator)
// Crea action creators muy compactos
// ===============================================================
export const mac =
  (type, ...args) =>
  (...values) => {
    const action = { type };
    args.forEach((key, i) => {
      action[key] = values[i];
    });
    return action;
  };

// ===============================================================
// asyncMac
// Genera action creators async automáticamente
// ===============================================================
export const asyncMac = (asyncTypes) => [
  mac(asyncTypes[0]), // pending()
  mac(asyncTypes[1], 'payload'), // fulfilled(payload)
  mac(asyncTypes[2], 'error'), // error(error)
];
