import { useState } from "react";

type Task = {
  id: number;
  text: string;
  completed: boolean;
};

export default function Todo() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: "First list", completed: true },
  ]); // Save to do list
  const [newTask, setNewTask] = useState(""); // For input

  const addTask = () => {
    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      {
        id: tasks.length + 1,
        text: newTask,
        completed: false,
      },
    ]);
    setNewTask("");
  };

  function completed(id: number) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  return (
    <>
      <div>
        <section>
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button onClick={addTask} className="button">Add Task</button>
        </section>

        <ul className="list">
          {tasks.map((task) => (
            <li key={task.id} className={`${task.completed ? 'completed' : ''} task`}>
              <span onClick={() => completed(task.id)}>{task.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
