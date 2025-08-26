import dispatcher from './dispatcher';

export const addTask = (task) => {
  dispatcher.dispatch({
    type: 'ADD_TASK',
    payload: task,
  });
};

export const toggleTask = (id) => {
  dispatcher.dispatch({
    type: 'TOGGLE_TASK',
    payload: id,
  });
};

export const removeTask = (id) => {
  dispatcher.dispatch({
    type: 'REMOVE_TASK',
    payload: id,
  });
};
