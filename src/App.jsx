import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from './features/todos/todoSlice'


function App() {
    const [text, setText] = useState('')
  const dispatch = useDispatch()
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

        {/* Todos */}
        <div className="space-y-3">

          {/* Todo */}
          <div className="bg-white border rounded-lg px-4 py-3 flex items-center gap-3">

            <input type="checkbox" />

            <span className="flex-1">
              Learn Redux
            </span>

            <button className="text-blue-500 hover:text-blue-700">
              Edit
            </button>

            <button className="text-red-500 hover:text-red-700">
              Delete
            </button>

          </div>

          {/* Todo */}
          <div className="bg-white border rounded-lg px-4 py-3 flex items-center gap-3">

            <input type="checkbox" />

            <span className="flex-1">
              Build Todo App
            </span>

            <button className="text-blue-500 hover:text-blue-700">
              Edit
            </button>

            <button className="text-red-500 hover:text-red-700">
              Delete
            </button>

          </div>

        </div>

      </div>
    </div>
  )
}

export default App