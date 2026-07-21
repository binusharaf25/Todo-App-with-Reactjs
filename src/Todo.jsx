import { useState } from 'react';
import './todo.css'
const Todo = () => {
    const [todos, setTodos] = useState([]);
    const [todo, setTodo] = useState('')
    const addTodo = () => {
        if (todo.trim() !== "") {
            const newTodo = {
                id: Date.now(),
                todoName: todo,
                completed: false
            }
            setTodos([...todos, newTodo])
            setTodo("")
        }
    }
    const deleteItem=(id)=>{
        const detItem=todos.filter(item=>item.id!==id);
        setTodos(detItem)
    }
    const completedItem=(id)=>{
        const checked=todos.map(item=>item.id==id?{...item,completed:!item.completed}:item)
        setTodos(checked)
    }
    return (
        <div className='container'>
            <div className='display'>
                    <input
                value={todo}
                type="text"
                placeholder='Enter your todo....'
                onChange={(e) => setTodo(e.target.value)}
            />

            <button
                onClick={addTodo}
            >Add</button>
            </div>

            <div >
                {
                    todos.length > 0 ? (
                        <div className='content'>
                            <h2>Todo List here...</h2>
                            <ol>
                                {
                                    todos.map((item) => (
                                        <div className='list'>

                                            <li 
                                            key={item.id}
                                            style={{textDecoration:item.completed?"line-through":"none"}}
                                            >
                                                <span>
                                                    <input 
                                                    type="checkbox" 
                                                    checked={item.completed}
                                                    onChange={()=>completedItem(item.id)}
                                                    />
                                                <span className='data'>{item.todoName}</span>
                                                </span>
                                              

                                            </li>
                                              <button 
                                                id='btn'
                                                onClick={()=>deleteItem(item.id)}
                                                >Delete</button>
                                        </div>
                                    ))
                                }
                            </ol>
                        </div>

                    ) : <h2>Todo List is Empty!</h2>
                }
            </div>
        </div>
    )
}
export default Todo;