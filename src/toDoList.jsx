import { useState  } from "react";
/* eslint-disable react/prop-types */

function EditingTask({update, task}){
    const [editTask, setEditTask] = useState(task.task)

    function handleUpdating(id){
        // if nothing changed so there is no need to update
        // or if the input is empty
        if(editTask.trim() !== ""){
            update(id, editTask) 
        }
    }
    
    return(
        <div className="edit-container">
            <input className="the-task input-edit" type="text" value={editTask} onChange={(e) => setEditTask(e.target.value)} />

            <div className="flex-end">
                <button className="save-btn list-action" onClick={() => handleUpdating(task.id)}>Save</button>
            </div>
        </div>
    )
}

function ToDo({task, toggleEditTodo, onDelete,toggleCheckBox}){

    function editToggle(id){
        toggleEditTodo(id)
    }
    function handleDeleting(id){
        onDelete(id)
    }
    function handleIsDone(id , isDone){
        toggleCheckBox(id ,isDone)
    }
    return(
        <>
            <li className={`list-items ${task.isDone? "complete" : ""}`} >
               <input className="checkbox" onChange={() => handleIsDone(task.id ,task.isDone)} checked={task.isDone} type="checkbox"/>
               <p className="the-task">{task.task}</p>
                
                <div className="flex-end">
                    <button title="Edit" onClick={() => editToggle(task.id)} disabled={task.isDone}  className="list-action edit">
                        <svg  aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="27" height="27" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor"  d="m14.304 4.844 2.852 2.852M7 7H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4.5m2.409-9.91a2.017 2.017 0 0 1 0 2.853l-6.844 6.844L8 14l.713-3.565 6.844-6.844a2.015 2.015 0 0 1 2.852 0Z"/>
                        </svg>
                    </button>
                    <button className="list-action delete" onClick={() => handleDeleting(task.id)}>
                    <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" >
                    <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                    </svg>
                    </button>
                </div> 
            </li>
        </>
    )
}

function List ({tasks, onDelete, onUpdate,toggleEditTodo, toggleCheckBox}){
    
    return(
    <>
    {
        tasks.map((t) => {
        /* return is important */
        return t.isEditing?  <EditingTask update={onUpdate} task={t}  key={t.id}/>  
            :
            <ToDo onDelete={onDelete} toggleCheckBox={toggleCheckBox} task={t} toggleEditTodo={toggleEditTodo} key={t.id}/> 
        })
    }
    </>
    )
}

function ToDoList(){
    const [tasks, setTasks] = useState([])
    const [newTask, setNewTask] = useState("")
    /* only for checking which tasks are done */
    const completedTask = tasks.filter(t => t.isDone).length


    function handleNewTask(){
        if(newTask.trim() !== ""){
            const newObj = {"task": newTask,"isDone": false, "id": Date.now(),"isEditing":false};
            setTasks((t) => [...t, newObj])
            setNewTask("")
        }
        
    }

    function toggleEditTodo(id){
        setTasks((t) => {
          return  t.map((items) =>{
         return items.id === id? {...items, isEditing: !items.isEditing} : items  
        })
        } )
       
    }

    function handleUpdate(id, newValue){
        // I Have no idea what is happening 
        setTasks( (t) => {
           return t.map((items) => items.id === id? {...items, task: newValue, isEditing: !items.isEditing} : items )
        })

    }

    function handleDelete(id){
        const updatedTasks = tasks.filter((item) => item.id !== id)
        setTasks(updatedTasks)
    }

    function toggleCheckBox(id ,isDone){
        setTasks(t => {
            return t.map(items => {
                return items.id === id? {...items , isDone: !isDone} : items
            })
        })
    }

    return(
        <>
        <div className="to-do-list">
            <div className="complete-task">
                <div className="flex-rows">
                    <h2 className="h2-task">Task Done</h2>
                    <p className="small-p">keep it up</p>
                </div>
                <div className="bg-task" style={{background: "#109e0e"}}>
                    <span className="task-num">{completedTask}/{tasks.length}</span>
                </div>
            </div>
            <div className="flex">
                <input className="input-task" type="text" value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Write your task" />
                <button className="bg-green add-btn" onClick={handleNewTask}>+</button>
            </div>
            <ol className="ol-items">
                {tasks.length === 0 && <p>Seems lonely in here, what are you up to?</p>}
                {tasks.length > 0 && <List toggleCheckBox={toggleCheckBox} toggleEditTodo={toggleEditTodo} onUpdate={handleUpdate} onDelete={handleDelete} tasks={tasks}/>}
            </ol>
        </div>
        </>
    )
}

export default ToDoList