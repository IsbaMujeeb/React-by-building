
import { useState } from 'react';
import Student from './StudentTemp.jsx';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="container">

      <h1>Student Management Dashboard</h1>
      <h2>Total Visible Details: {count}</h2>
      <div className="student-container">

        <Student
          name="John Doe"
          course="Computer Science"
          age={20}
            setCount={setCount}
        />

        <Student
          name="Jane Smith"
          course="Mathematics"
          age={22}
            setCount={setCount}
        />

        <Student
          name="Alice Johnson"
          course="Physics"
          age={21}
            setCount={setCount}
        />

      </div>
    </div>
  );
}

export default App;