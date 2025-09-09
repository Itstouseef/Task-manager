import React, { useState } from "react";

function TaskInput() {
    const [task, setTask] = useState(""); // track input value
    const [tasks, setTasks] = useState([]); // track list of tasks

    function handleAddTask() {

        setTasks([...tasks, task]);// ... add new task to tasks array
        setTask("");
    }

    return (
        <div>
            <h2>Task Manager</h2>
            <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Enter a task"
            />
            <button onClick={handleAddTask}>Add Task</button>

            <ul>
                {tasks.map((t, index) => (
                    <li key={index}>{t}</li>
                ))}
            </ul>
        </div>
    );
}

export default TaskInput;
