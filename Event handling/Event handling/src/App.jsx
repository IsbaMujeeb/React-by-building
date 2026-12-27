import { useState } from 'react'
import './App.css'

function App() {

  const [name, setName] = useState("")
  const [show, setShow] = useState(false)

  const handleChange = (e) => {
    setName(e.target.value)
  }

  const handleSubmit = () => {
    setShow(true)
  }

  const handleClear = () => {
    setName("")
    setShow(false)
  }

  return (
    <div className="container">

      <h1>My Profile</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChange}
      />

      <div className="buttons">

        <button onClick={handleSubmit}>
          Show Profile
        </button>

        <button onClick={handleClear}>
          Clear
        </button>

      </div>

      {show && <h2>Hello, {name}!</h2>}

    </div>
  )
}

export default App
