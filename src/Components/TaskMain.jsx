import { useEffect, useReducer } from "react";
import TaskAppender from "./TaskAppender";
import TaskList from "./TaskList";
import taskReducers, { actionType } from "../reducers/TaskReducers";
import { loadTasks } from "../http/taskHttp";
import { useFetch } from "../hooks/useFetch";

export default function TaskMain() {
  console.log("Call [TaskMain] Component");
  console.log("Rendered [TaskMain] Component");

  const [todoLists, todoDispatcher] = useReducer(taskReducers, []);
  const { fetchedData, isLoading } = useFetch(todoLists, loadTasks);

  useEffect(() => {
    if (!isLoading) {
      todoDispatcher({ type: actionType.init, payload: fetchedData.body });
    }
  }, [fetchedData, isLoading]);

  return (
    <>
      <div className="wrapper">
        <header>React Todo</header>
        <TaskList
          todoLists={todoLists}
          todoDispatcher={todoDispatcher}
          isLoading={isLoading}
        />
        <TaskAppender todoDispatcher={todoDispatcher} />
      </div>
    </>
  );
}
