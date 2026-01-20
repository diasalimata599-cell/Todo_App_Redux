import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "./TaskSlice";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newDescription, setNewDescription] = useState(task.description);

  const handleSave = () => {
    dispatch(editTask({ id: task.id, newDescription }));
    setEditMode(false);
  };

  return (
    <div style={{ margin: "10px 0" }}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />
      {editMode ? (
        <>
          <input
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />
          <button onClick={handleSave}>💾</button>
        </>
      ) : (
        <>
          <span
            style={{
              textDecoration: task.isDone ? "line-through" : "none",
              marginLeft: 8,
            }}
          >
            {task.description}
          </span>
          <button onClick={() => setEditMode(true)}>✏️</button>
        </>
      )}
    </div>
  );
};

export default Task;
