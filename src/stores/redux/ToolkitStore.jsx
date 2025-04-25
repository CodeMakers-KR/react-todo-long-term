import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { taskSliceStore } from "./slice/taskSlice";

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

export default function ToolkitProvider({ children }) {
  return <Provider store={toolkitStore}>{children}</Provider>;
}
