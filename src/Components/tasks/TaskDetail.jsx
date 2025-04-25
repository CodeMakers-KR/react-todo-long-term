import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { taskThunks } from "../../stores/redux/slice/taskSlice";

export default function TaskItem() {
  const param = useParams();
  const id = param.id;

  const task = useSelector((state) => {
    const index = state.task.findIndex((task) => task.id === id);
    return state.task[index];
  });

  const taskDispatcher = useDispatch();
  const doneTodoItemHandler = () => {
    taskDispatcher(taskThunks.done(id));
  };
  return (
    <div className="wrapper">
      <div>
        <h1>{task.task}</h1>
        <h3>완료 예정일자: {task.dueDate}</h3>
        <h3>우선순위: {task.priority}</h3>
        <h3>등록일자: {task.createAt}</h3>
        {!task.done && (
          <button
            type="button"
            className="confirm-ok"
            onClick={doneTodoItemHandler}
          >
            완료
          </button>
        )}
        {task.done && <h3>완료일자: {task.doneAt}</h3>}
      </div>
    </div>
  );
}
