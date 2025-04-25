import { Provider } from "react-redux";
import { createStore } from "redux";

/**
 * Redux Store Reducer action types
 */
export const reduxActions = {
  init: "INIT",
  add: "ADD-TASK",
  done: "DONE-TASK",
  doneAll: "DONE-ALL-TASK",
};

/**
 * Redux Reducer
 * @param state React Redux가 관리하는 State
 * @param action React Redux State를 변경할 Dispatcher의 Action Param
 * @returns
 */
function reduxReducer(
  state = {
    task: [],
  },
  action
) {
  const type = action.type;
  const payload = action.payload;

  if (type === reduxActions.init) {
    return { ...state, task: [...payload] };
  } else if (type === reduxActions.add) {
    return {
      ...state,
      task: [
        ...state.task,
        {
          id: payload.taskId,
          task: payload.task,
          dueDate: payload.dueDate,
          priority: payload.priority,
          done: false,
        },
      ],
    };
  } else if (type === reduxActions.done) {
    return {
      ...state,
      task: state.task.map((task) => {
        if (task.id === payload.id) {
          task.done = true;
        }
        return task;
      }),
    };
  } else if (type === reduxActions.doneAll) {
    return {
      ...state,
      task: state.task.map((task) => {
        task.done = true;
        return task;
      }),
    };
  }

  return state;
}

/**
 * Redux Store 생성
 * Redux Store는 Redux Reducer로 관리한다.
 * @returns Redux Store
 */
function createReduxStore() {
  return createStore(reduxReducer);
}

/**
 * Redux Store를 제공할 Provider Component 생성
 * @param {*} children
 * @returns ReduxProvier
 */
export default function ReduxProvider({ children }) {
  const reduxStore = createReduxStore();
  return <Provider store={reduxStore}>{children}</Provider>;
}
