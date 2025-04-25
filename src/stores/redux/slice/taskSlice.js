import { createSlice } from "@reduxjs/toolkit";
import {
  addTask,
  allDoneTasks,
  doneTask,
  loadTasks,
} from "../../../http/taskHttp";

function now() {
  const now = new Date();
  const fullYear = now.getFullYear();
  const month = now.getMonth() + 1;
  const date = now.getDate();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  return `${fullYear}-${month >= 10 ? month : "0" + month}-${
    date >= 10 ? date : "0" + date
  } ${hours >= 10 ? hours : "0" + hours}:${
    minutes >= 10 ? minutes : "0" + minutes
  }:${seconds >= 10 ? seconds : "0" + seconds}`;
}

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
        createAt: now(),
      });
    },
    done(state, action) {
      const payload = action.payload;
      const index = state.findIndex((task) => task.id === payload.id);
      state[index].done = true;
      state[index].doneAt = now();
    },
    doneAll(state) {
      for (const task of state) {
        task.done = true;
        task.doneAt = now();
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
