import React from 'react'
import { IoIosRemoveCircle } from "react-icons/io";
import { FaEdit } from "react-icons/fa";
import Todo from './Todo';
import '../App.jsx';

function TodoList({ todos, onRemoveTodo, onUpdateTodo }) {
    return (
        <div>
            {
                todos && todos.map((todo) => (
                    <Todo key={todo.id} todo={todo} onRemoveTodo={onRemoveTodo} onUpdateTodo={onUpdateTodo} />
                ))
            }
        </div >
    )
}

export default TodoList
