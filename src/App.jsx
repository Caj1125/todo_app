import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState(() => {
    const todoString = localStorage.getItem("todos");
    return todoString ? JSON.parse(todoString) : [];
  });
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const toggleFinished = (params) => {
    setshowFinished(!setshowFinished);
  }
  

  const handleEdit = (e, id) => {
    let t = todos.find(i => i.id === id)
    setTodo(t.todo)
    let newTodos = todos.filter(item => item.id !== id)
    setTodos(newTodos)
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => item.id !== id)
    setTodos(newTodos)
  }

  const handleAdd = () => {
    if (todo.trim() === "") return
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let newTodos = todos.map(item => {
      if (item.id === id) {
        return { ...item, isCompleted: !item.isCompleted }
      }
      return item
    })
    setTodos(newTodos)
  }

  return (
    <>
      <Navbar />
      <div className="container bg-slate-300 p-9 min-h-[80vh]">
        <div className="addTodo">
          <h2>Add a Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className='bg-white' />
          <button onClick={handleAdd} disabled={todo.length<=3} className='bg-slate-500 text-white hover:bg-slate-700 disabled:bg-slate-500 disabled:cursor-not-allowed cursor-pointer p-1 py-1 rounded-sm m-2'>Save</button>
        </div>
        <input onChange={toggleFinished} type="checkbox" name="" id="show" checked={showFinished} /> Show Finished
        <h2>Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div>NO TODOS TO DISPLAY</div>}
          {todos.map(item => {
            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex items-center w-1/2 justify-between">
              <div className="flex items-center gap-4">
                <input onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} name={item.id} />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>
              <div className="buttons">
                <button onClick={(e) => handleEdit(e, item.id)} className='bg-slate-500 text-white hover:bg-slate-700 cursor-pointer p-1 py-1 rounded-sm m-2'>Edit</button>
                <button onClick={(e) => handleDelete(e, item.id)} className='bg-slate-500 text-white hover:bg-slate-700 cursor-pointer p-1 py-1 rounded-sm m-2'>Delete</button>
              </div>
            </div>
          }
          )}
        </div>
      </div>
    </>
  )
}

export default App
