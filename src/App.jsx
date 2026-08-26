import { useState } from 'react'
import './App.css'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {

  const [todos, setTodos] = useState([
    { id: 1, title: 'Handla mat', description: 'Köp mjölk, ägg och bröd', done: false },
    { id: 2, title: 'Städa lägenheten', description: 'Dammsuga och diska', done: true },
    { id: 3, title: 'Träna', description: 'Löprunda 5km i Hagaparken', done: false },
    { id: 4, title: 'Läsa bok', description: 'Läs minst 30 sidor', done: false },
    { id: 5, title: 'Betala räkningar', description: 'Hyra, el och internet', done: true },
  ])

  function handleAddTodo(newTitle, newDescription) {
    setTodos([...todos, {id: Date.now(), title:newTitle, description: newDescription, done: false}]);
  }

  function removeTodo(id) {
    setTodos(todos.filter(todo=> todo.id !== id) //Filter every id and remove the one that matches the id.
    )
  }

  function toggleDone(id) {
    let updatedArray = todos.map(todo => todo.id === id ? {...todo, done:!todo.done} : todo) 
    setTodos(updatedArray)
  }

  return (
    <main>
        <h1>To do List</h1>
        <TodoForm onAdd={handleAddTodo}/>
        <TodoList todos={todos} onDelete={removeTodo} onToggle={toggleDone}/>
    </main>
  )
}

export default App
