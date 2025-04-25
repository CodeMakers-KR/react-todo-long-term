import TaskAppender from "./TaskAppender";
import TaskList from "./TaskList";

export default function TaskMain() {
  return (
    <>
      <div className="wrapper">
        <header>React Todo</header>
        <TaskList />
        <TaskAppender />
      </div>
    </>
  );
}
