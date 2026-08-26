import { useState } from "react"

function TodoForm({ onAdd }) {
    
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')

    function handleTitleChange(e) {
        setTitle(e.target.value);
    }

    function handleDescriptionChange(e) {
        setDescription(e.target.value);
    }

    function handleSubmit(e) {
        e.preventDefault();
        onAdd(title, description);
        setTitle('');
        setDescription('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <label><span>New Task:</span>
                <input
                    type="text"
                    value={title}
                    onChange={handleTitleChange}
                />
            </label>

            <label><span>Description:</span>
                <input 
                    type="text"
                    value={description}
                    onChange={handleDescriptionChange}
                />
            </label>
            <button type="submit">Add task</button>

        </form>

    )

}

export default TodoForm