import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "./TaskSlice";

const TaskList = () => {
  const { list, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const filteredList =
    filter === "done"
      ? list.filter((t) => t.isDone)
      : filter === "notDone"
      ? list.filter((t) => !t.isDone)
      : list;

  return (
    <div>
      <div>
        <button onClick={() => dispatch(setFilter("all"))}>Toutes</button>
        <button onClick={() => dispatch(setFilter("done"))}>Faites</button>
        <button onClick={() => dispatch(setFilter("notDone"))}>À faire</button>
      </div>
      {filteredList.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;
