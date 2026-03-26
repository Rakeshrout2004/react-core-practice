import React from "react";

const TodoList = () => {
  const tasks = [
    { id: 1, task: "Learn React" },
    { id: 2, task: "Build App" },
    { id: 3, task: "Practice Hooks" },
    { id: 4, task: "Deploy Project" },
  ];

  return (
    <div>
      <h2>Todo List</h2>

      <ul>
        {tasks.map((item) => (
          <li key={item.id}>
            {item.task}
            <button style={{ marginLeft: "10px" }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;