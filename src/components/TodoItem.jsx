import './TodoItem.css';

function TodoItem ({todo, onDelete, onToggle}) {
    return (
        <div className="todo-item">
        <h3 className={`todo-title ${todo.done ? 'todo-title--done' : 'todo-title--pending'}`}>
            {todo.title}
        </h3>

        {!todo.done && <p className="todo-description">{todo.description}</p>}

        <button onClick={() => onToggle(todo.id)}>
            {todo.done ? "Cancel" : "Done"}
        </button>
        <button onClick={() => onDelete(todo.id)}>Remove</button>
        </div>
    )
}



export default TodoItem;