import React, { useState } from 'react'
import '../App.css';
import '../App.jsx'

function TodoCreate({ onCreateTodo }) {

    const [newTodo, setNewTodo] = useState('');

    const ClearInput = () => {
        setNewTodo("");
    }
    const createTodo = () => {
        if (!newTodo) return

        const request = {
            id: Math.floor(Math.random() * 999999),
            content: newTodo
        }

        onCreateTodo(request);
        ClearInput();

    }


    return (
        <div className='todo-create'>
            <input
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                className='todo-input' type="text" placeholder='To-Do Giriniz' />
            <button onClick={createTodo} className='todo-button'>Todo Oluştur</button>
        </div>
    )
}

export default TodoCreate
