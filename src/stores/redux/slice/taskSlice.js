import { createSlice } from "@reduxjs/toolkit";
import {
  addTask,
  allDoneTasks,
  doneTask,
  loadTasks,
} from "../../../http/taskHttp";

/**
 * Task만을 위한 Slice Store
 */
export const taskSliceStore = createSlice({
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
 * taskSliceStore의 action 객체를 노출
 * reducers의 함수 이름이 action이 된다.
 * init, add, done, doneAll
 */
export const taskActions = taskSliceStore.actions;

export const taskThunks = {
  load() {
    return async (dispatcher) => {
      const json = await loadTasks();
      dispatcher(taskActions.init(json.body));
    };
  },
  done(taskId) {
    return async (dispatcher) => {
      await doneTask(taskId);
      dispatcher(taskActions.done({ id: taskId }));
    };
  },
  doneAll() {
    return async (dispatcher) => {
      await allDoneTasks();
      dispatcher(taskActions.doneAll());
    };
  },
  add(task, dueDate, priority) {
    return async (dispatcher) => {
      const json = await addTask({ task, dueDate, priority });
      dispatcher(
        taskActions.add({ taskId: json.body.taskId, task, dueDate, priority })
      );
    };
  },
};
