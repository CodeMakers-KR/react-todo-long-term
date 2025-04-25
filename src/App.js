import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import TaskAppender from "./Components/TaskAppender";
import TaskList from "./Components/TaskList";
import Confirm from "./Components/modal/Confirm";
import Alert from "./Components/modal/Modal";
import taskReducers, { actionType } from "./reducers/TaskReducers";
import { addTask, allDoneTasks, doneTask, loadTasks } from "./http/taskHttp";
import { useFetch } from "./hooks/useFetch";

function App() {
  console.log("Call [App] Component");
  console.log("Rendered [App] Component");

  const alertRef = useRef();
  const allDoneConfirmRef = useRef();
  const doneConfirmRef = useRef();

  const [allDoneConfirmMessage, setAllDoneConfirmMessage] = useState();
  const [alertMessage, setAlertMessage] = useState();

  const [todoLists, todoDispatcher] = useReducer(taskReducers, []);

  const { fetchedData, isLoading } = useFetch(todoLists, loadTasks);

  useEffect(() => {
    if (!isLoading) {
      todoDispatcher({ type: actionType.init, payload: fetchedData.body });
    }
  }, [fetchedData, isLoading]);

  // const [isLoading, setIsLoading] = useState(true);
  // const taskFetch = async () => {
  //   setIsLoading(true);
  //   try {
  //     const json = await loadTasks();
  //     todoDispatcher({ type: actionType.init, payload: json.body });
  //   } catch (e) {
  //     alert(e.message || "데이터 조회 실패");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
  // useEffect(() => {
  //   taskFetch();
  // }, []);

  const taskCount = useMemo(() => {
    return {
      done: todoLists.filter((item) => item.done).length,
      process: todoLists.filter((item) => !item.done).length,
    };
  }, [todoLists]);

  const addNewTodoHandler = useCallback((task, dueDate, priority) => {
    const addFetch = async (fnCallback) => {
      try {
        const json = await addTask({ task, dueDate, priority });
        fnCallback(json.body.taskId);
      } catch (e) {
        alert(e.message || "task 등록 실패");
      }
    };

    addFetch((taskId) => {
      todoDispatcher({
        type: actionType.add,
        payload: { taskId, task, dueDate, priority },
      });
    });
  }, []);

  const doneTodoHandler = (event) => {
    const todoId = event.currentTarget.value;
    setAllDoneConfirmMessage(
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
      todoDispatcher({
        type: actionType.done,
        payload: { id: doneConfirmRef.todoId },
      });
      doneConfirmRef.current.close();
    });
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
      todoDispatcher({ type: actionType.allDone, payload: {} });
      allDoneConfirmRef.current.close();
    });
  };

  return (
    <>
      <div className="wrapper">
        <header>React Todo</header>
        <TaskList>
          <TaskList.TaskHeader
            taskCount={taskCount}
            onCheckboxClick={doneAllTodoHandler}
          />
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
        </TaskList>
        <TaskAppender onButtonClick={addNewTodoHandler} />
      </div>
      <Alert ref={alertRef}>
        <div>
          <h3>{alertMessage}</h3>
        </div>
      </Alert>
      <Confirm ref={allDoneConfirmRef} okHandler={allDoneOkHandler}>
        <div>{allDoneConfirmMessage}</div>
      </Confirm>
      <Confirm ref={doneConfirmRef} okHandler={doneTodoItemHandler}>
        <div>{allDoneConfirmMessage}</div>
      </Confirm>
    </>
  );
}

export default App;
