import { useState } from 'react';
function Student({ name, course, age, setCount }) {
  const [showDetails, setShowDetails] = useState(false);
   
  return (
    
    <div className="student-card">
      
      <h2>{name}</h2>
      <p>Course: {course}</p>
    {showDetails && <p>Age: {age}</p>}
      <button  className="details-btn" onClick={() => {setShowDetails(!showDetails);  setCount(prevCount => showDetails ? prevCount - 1 : prevCount + 1)} } >
        {showDetails ? 'Hide Details' : 'Show Details'}
      </button>
    </div>
  );
}

export default Student;
