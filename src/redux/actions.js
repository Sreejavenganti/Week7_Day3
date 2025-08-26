// redux/actions.js
export const addTask = (text) => ({ type: 'ADD_TASK', payload: text });
export const removeTask = (id) => ({ type: 'REMOVE_TASK', payload: id });
export const toggleTask = (id) => ({ type: 'TOGGLE_TASK', payload: id });
