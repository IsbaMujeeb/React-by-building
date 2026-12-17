import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');
  const [status, setIsActive] = useState('Active');
  useEffect(() => {
    setMessage('Welcome Sara! Your dashboard is ready.');
  }, []);

  useEffect(()=>{
    document.title = `Activity Count: ${count}`;
  }, [count]);

  useEffect(() => {
    document.body.style.backgroundColor = status === 'Active' ? 'blue' : 'lightgray';
  })



  return (
    <div className="container">
      <h1>Student Activity Dashboard</h1>

      <div className="card">
        <h2>Student: Sara</h2>

        <h3>Activity Count: {count}</h3>

        <button onClick={() => setCount(count + 1)}>
          Increase Activity
        </button>
        <p>{message}</p>

        <button onClick={() => setIsActive(status === 'Active' ? 'Away' : 'Active')}>
  Change Status
</button>

<p>Status: {status}</p>
      </div>
    </div>
  );
}

export default App;