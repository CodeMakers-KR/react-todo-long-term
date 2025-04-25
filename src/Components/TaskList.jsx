import {
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Confirm from "./modal/Confirm";
import { allDoneTasks, doneTask, loadTasks } from "../http/taskHttp";
import Alert from "./modal/Modal";
import { useDispatch, useSelector } from "react-redux";
import { useFetch } from "../hooks/useFetch";
import { reduxActions } from "../stores/redux/ReduxStore";

const TaskListContext = createContext();

export default function TaskList() {
  // useSelector: ReduxStore의 state를 반환하는 Hook.
  const todoLists = useSelector((state) => state.task);

  // useDispatch: ReduxStore의 Reducer를 반환하는 Hook.
  // useDispatch를 통해 ReduxStore Reducer를 호출할 수 있다.
  const taskDispatcher = useDispatch();

  const { fetchedData, isLoading } = useFetch(todoLists, loadTasks);

  useEffect(() => {
    if (!isLoading) {
      // todoDispatcher({ type: actionType.init, payload: fetchedData.body });
      taskDispatcher({ type: reduxActions.init, payload: fetchedData.body });
    }
  }, [taskDispatcher, fetchedData, isLoading]);

  const doneConfirmRef = useRef();

  const [doneConfirmMessage, setDoneConfirmMessage] = useState();

  const doneTodoHandler = (event) => {
    const todoId = event.currentTarget.value;
    setDoneConfirmMessage(
      `${todoId} task를 완료할까요? 이 작업은 되돌릴 수 없습니다.`
    );
    doneConfirmRef.current.open();
    doneConfirmRef.todoId = todoId;
  };

  const doneTodoItemHandler = () => {
    const doneFetch = async (fnCallback) => {
      try {
        const json = await doneTask(doneConfirmRef.todoId);
        fnCallback(json.body.taskId);
      } catch (e) {
        alert(e.message || "task 완료 실패");
      }
    };

    doneFetch(() => {
      taskDispatcher({
        type: reduxActions.done,
        payload: { id: doneConfirmRef.todoId },
      });
      doneConfirmRef.current.close();
    });
  };

  const contextValue = { componentName: "TaskList" };

  return (
    <TaskListContext.Provider value={contextValue}>
      <>
        <ul className="tasks">
          <TaskList.TaskHeader />
          {isLoading && <div>Loading...</div>}
          {!isLoading &&
            todoLists.map((item) => (
              <TaskList.TaskItem
                key={item.id}
                id={item.id}
                task={item.task}
                dueDate={item.dueDate}
                priority={item.priority}
                done={item.done}
                onCheckboxClick={doneTodoHandler}
              />
            ))}
        </ul>

        <Confirm ref={doneConfirmRef} okHandler={doneTodoItemHandler}>
          <div>{doneConfirmMessage}</div>
        </Confirm>
      </>
    </TaskListContext.Provider>
  );
}

TaskList.TaskHeader = memo(function TaskHeader() {
  const context = useContext(TaskListContext);
  if (!context) {
    throw new Error("TaskHeader 컴포넌트는 TaskList 내부에 위치해야 합니다.");
  }

  // useSelector: ReduxStore의 state를 반환하는 Hook.
  const todoLists = useSelector((state) => state.task);

  // useDispatch: ReduxStore의 Reducer를 반환하는 Hook.
  // useDispatch를 통해 ReduxStore Reducer를 호출할 수 있다.
  const taskDispatcher = useDispatch();

  const alertRef = useRef();
  const allDoneConfirmRef = useRef();
  const [allDoneConfirmMessage, setAllDoneConfirmMessage] = useState();
  const [alertMessage, setAlertMessage] = useState();

  const taskCount = {
    done: todoLists.filter((item) => item.done).length,
    process: todoLists.filter((item) => !item.done).length,
  };

  const doneAllTodoHandler = useCallback(
    (event) => {
      const processingTodoLength = todoLists.filter(
        (todo) => !todo.done
      ).length;
      if (event.currentTarget.checked && processingTodoLength === 0) {
        setAlertMessage("완료할 Task가 없습니다.");
        event.currentTarget.checked = false;
        alertRef.current.open();
        return;
      }

      if (event.currentTarget.checked) {
        event.currentTarget.checked = false;
        setAllDoneConfirmMessage(
          "모든 task를 완료할까요? 이 작업은 되돌릴 수 없습니다."
        );

        allDoneConfirmRef.current.open();
      }
    },
    [todoLists]
  );

  const allDoneOkHandler = () => {
    const allDoneFetch = async (fnCallback) => {
      try {
        await allDoneTasks();
        fnCallback();
      } catch (e) {
        alert(e.message || "task 완료 실패");
      }
    };

    allDoneFetch(() => {
      taskDispatcher({ type: reduxActions.doneAll, payload: {} });
      allDoneConfirmRef.current.close();
    });
  };

  return (
    <>
      <li className="tasks-counter">
        <div>진행중: {taskCount.process}</div>
        <div>완료: {taskCount.done}</div>
      </li>
      <li className="tasks-header">
        <input id="checkall" type="checkbox" onChange={doneAllTodoHandler} />
        <label>Task</label>
        <span className="due-date">Due date</span>
        <span className="priority">Priority</span>
      </li>
      <Confirm ref={allDoneConfirmRef} okHandler={allDoneOkHandler}>
        <div>{allDoneConfirmMessage}</div>
      </Confirm>
      <Alert ref={alertRef}>
        <div>
          <h3>{alertMessage}</h3>
        </div>
      </Alert>
    </>
  );
});

function TaskItem({ done, id, task, dueDate, priority, onCheckboxClick }) {
  const context = useContext(TaskListContext);
  if (!context) {
    throw new Error("TaskItem 컴포넌트는 TaskList 내부에 위치해야 합니다.");
  }
  return (
    <li className="task-item">
      <input
        id={id}
        type="checkbox"
        checked={done}
        value={id}
        onChange={onCheckboxClick}
        disabled={done}
      />
      <label htmlFor={id} className={done ? "done-todo" : undefined}>
        {task}
      </label>
      <span className={`due-date ${done ? "done-todo" : undefined}`}>
        {dueDate}
      </span>
      <span className={`priority ${done ? "done-todo" : undefined}`}>
        {priority}
      </span>
    </li>
  );
}
TaskList.TaskItem = TaskItem;
