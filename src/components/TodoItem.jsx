import { useState } from "react";

function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }) {
    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(todo.text);

    const handleEdit = () => {
        if (isEditing && newText.trim()) {
            editTodo(todo.id, newText);
        }
        setIsEditing(!isEditing);
    };

    return (
        <li className={`item ${todo.completed ? "done" : ""}`}>
            {isEditing ? (
                <input
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                />
            ) : (
                <span className="todo-text">
                    <span
                        className={`priority-dot ${todo.priority}`}
                    ></span>
                    {todo.text}
                </span>

            )}

            <div className="actions">
                <button onClick={() => toggleTodo(todo.id)}>✓</button>
                <button onClick={handleEdit}>{isEditing ? "Salvar" : "Editar"}</button>
                <button onClick={() => deleteTodo(todo.id)}>X</button>
            </div>
        </li>
    );
}

export default TodoItem;
