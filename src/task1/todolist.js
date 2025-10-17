import React, { useState } from 'react'
import './todolist.css'
function Todolist() {

    const [tasks, setTasks] = useState([])
    const [newTask, setnewTask] = useState("")
    
    function Add() {
        if (newTask.trim() !== "") {

            setTasks(t => [
                ...t,
                { name: newTask, completed: false }
            ]);
            setnewTask("")
        }


    }
    function Delete(index) {
        const updatedTask = tasks.filter((_, i) => i !== index)
        setTasks(updatedTask)


    }
    function toggleCompleted(index) {
        setTasks(t =>
            t.map((task, i) =>
                i === index ? { ...task, completed: !task.completed } : task
            )
        );
    }

    return (
        <div className='to-do-list'>
            <h2>To do list</h2>
            <div>
                <input
                    type='text'
                    placeholder='Enter the task'
                    value={newTask}
                    onChange={e => setnewTask(e.target.value)}
                />

                <button onClick={Add}>Add</button>
            </div>
            <ol style={{ listStyleType: "none" }}>
                {
                    tasks.map((task, index) => (
                        <li key={index}>
                            {task.name}
                            <button onClick={() => toggleCompleted(index)}>
                                {task.completed ? "✔ Completed" : "Mark Complete"}
                            </button>

                            <button onClick={() => Delete(index)} className='delete'>Delete</button>
                        </li>
                    ))


                }
            </ol>

        </div>
    )
}
export default Todolist;