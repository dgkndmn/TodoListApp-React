import React, { useState } from 'react'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { FaCheck } from "react-icons/fa";
import '../App.css'


function Todo({ todo, onRemoveTodo, onUpdateTodo }) {

    const { id, content } = todo;

    const [editable, setEditable] = useState(false);

    const [newTodo, setNewTodo] = useState(content);


    const removeTodo = () => {
        onRemoveTodo(id);
    }

    const updateTodo = () => {
        const request = {
            id: id,
            content: newTodo
        }
        onUpdateTodo(request);
        setEditable(false);
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', border: '1px solid lightgray', padding: '15px', marginTop: '20px' }}>
            <div>
                {
                    editable ? <input value={newTodo} onChange={(e) => setNewTodo(e.target.value)} className='todo-input' type="text" /> : content
                }
            </div>

            <div className='todo-icons'>
                <MdDelete onClick={removeTodo} />
                {
                    editable ?
                        <FaCheck onClick={updateTodo} /> : // Onay ikonuna basınca modu kapat
                        <FaEdit onClick={(updateTodo) => setEditable(true)} />    // Düzenle ikonuna basınca modu aç
                }
            </div>
        </div>
    )
}

export default Todo
