import ToolkitProvider from "../../stores/redux/ToolkitStore";
import TaskAppender from "./TaskAppender";
import TaskList from "./TaskList";

export default function TaskMain() {
  return (
    <ToolkitProvider>
      <div className="wrapper">
        <header>React Todo</header>
        <TaskList />
        <TaskAppender />
      </div>
    </ToolkitProvider>
  );
}
