import { useState } from 'react'
import './App.css'
import TodoCreate from './components/TodoCreate';
import TodoList from './components/TodoList';
function App() {

  const [todos, setTodos] = useState([]);

  const createTodo = (newTodo) => {
    setTodos([...todos, newTodo]);
  }

  const removeTodo = (todoId) => {
    setTodos(todos.filter((todo) => todoId != todo.id));
  }

  const updateTodo = (newTodo) => {
    const updatedarray = todos.map((todo) => {
      if (todo.id !== newTodo.id) {
        return todo;
      }
      return newTodo;
    });
    setTodos([...updatedarray]);

  }

  console.log(todos);


  return (
    <div className='App'>

      <div style={{ width: '500px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>

        <div style={{ width: '100%' }}>
          <TodoCreate onCreateTodo={createTodo} />
        </div>

        <div style={{ width: '100%', marginTop: '50px' }}>
          <TodoList todos={todos} onRemoveTodo={removeTodo} onUpdateTodo={updateTodo} />
        </div>
      </div>
    </div>
  )
}

export default App
