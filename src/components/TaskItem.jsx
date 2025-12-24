import { useContext } from "react";
import { TaskContext } from "../store/taskContext";

const TaskItem = ({ task }) => {
  const { toggleTask, deleteTask } = useContext(TaskContext);

  return (
    <li className={task.completed ? "completed" : ""}>
      <div>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />
        <span>{task.text}</span>
      </div>
      <button className="danger" onClick={() => deleteTask(task.id)}>Delete</button>
    </li>
  );
};

export default TaskItem;
