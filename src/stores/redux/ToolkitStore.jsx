import { configureStore, createSlice } from "@reduxjs/toolkit";
import { Provider } from "react-redux";

/**
 * Task만을 위한 Slice Store
 */
const taskSliceStore = createSlice({
  name: "task slice store", // slice store를 구분 지을 이름
  initialState: [], // task slice store의 초기값
  // task slice store의 reducer (state 변경자)
  reducers: {
    init(state, action) {
      if (state.length === 0) {
        const payload = action.payload;
        state.push(...payload);
      }
    },
    add(state, action) {
      const payload = action.payload;
      state.push({
        id: payload.taskId,
        task: payload.task,
        dueDate: payload.dueDate,
        priority: payload.priority,
        done: false,
      });
    },
    done(state, action) {
      const payload = action.payload;
      const index = state.findIndex((task) => task.id === payload.id);
      state[index].done = true;
    },
    doneAll(state) {
      for (const task of state) {
        task.done = true;
      }
    },
  },
});

/**
 * Redux Toolkit Store
 * Slice Store들이 여기에 저장된다.
 *
 * store: {
 *   task: []
 * }
 */
const toolkitStore = configureStore({
  reducer: {
    task: taskSliceStore.reducer,
  },
});

/**
 * taskSliceStore의 action 객체를 노출
 * reducers의 함수 이름이 action이 된다.
 * init, add, done, doneAll
 */
export const taskActions = taskSliceStore.actions;

export default function ToolkitProvider({ children }) {
  return <Provider store={toolkitStore}>{children}</Provider>;
}
