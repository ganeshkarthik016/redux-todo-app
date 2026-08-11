import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  addTodo,
  removeTodo,
  toggleTodo,
  editTodo,
} from './features/todos/todoSlice'


function App() {
    const [text, setText] = useState('')
    const [editingId, setEditingId] = useState(null)
const [editingText, setEditingText] = useState('')

    const dispatch = useDispatch()
    const todos = useSelector((state) => state.todos.todos)
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-16">
      <div className="w-full max-w-xl px-4">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-8">
          Todo List
        </h1>

        {/* Add Todo */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
              onClick={() => {
                if (text.trim() === '') return

                dispatch(addTodo(text))
                setText('')
              }}
              className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600"
            >
              Add
            </button>
        </div>

       <div className="space-y-3">
  {todos.map((todo) => (
    <div
      key={todo.id}
      className="bg-white border rounded-lg px-4 py-3 flex items-center gap-3"
    >
    <input
      type="checkbox"
      checked={todo.completed}
      onChange={() => dispatch(toggleTodo(todo.id))}
    />

<span
  className={`flex-1 ${
    todo.completed ? 'line-through text-gray-400' : ''
  }`}
>
  {todo.text}
</span>

      {editingId === todo.id ? (
  <>
    <input
      value={editingText}
      onChange={(e) => setEditingText(e.target.value)}
      className="flex-1 border border-gray-300 rounded px-2 py-1"
      autoFocus
    />

    <button
      onClick={() => {
        if (editingText.trim() === '') return

        dispatch(
          editTodo({
            id: todo.id,
            text: editingText,
          })
        )

        setEditingId(null)
        setEditingText('')
      }}
      className="text-green-600 hover:text-green-700"
    >
      Save
    </button>
  </>
) : (
  <button
    onClick={() => {
      setEditingId(todo.id)
      setEditingText(todo.text)
    }}
    className="text-blue-500 hover:text-blue-700"
  >
    Edit
  </button>
)}

      <button onClick={() => dispatch(removeTodo(todo.id))} className="text-red-500 hover:text-red-700">
        Delete
      </button>
    </div>
  ))}
</div>

      </div>
    </div>
  )
}

export default App