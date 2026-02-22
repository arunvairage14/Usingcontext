import Stsat from './Stsat.jsx'
import './App.css'
import { useState } from 'react';
import { SubjectContext } from './ContextData.jsx'

function App() {
   const [subject,setSubject]=useState('');

  return (
    <>
    <div style={{backgroundColor:"yellow",padding:"10px"}}>
    <SubjectContext.Provider value={subject}>
      <h1>Context Api</h1>
      <select value={subject} onChange={(event)=>setSubject(event.target.value)} >
        <option value="selct subject">Select subject</option>
    <option value="Math">Math</option>
    <option value="English">English</option>
    <option value="Marathi">Marathi</option>
    <option value="Chemistry">Chemistry</option>
    
</select>
<button onClick={()=>setSubject('')}> clear</button>
      <Stsat/>
    </SubjectContext.Provider>
      </div>
    </>
  )
}

export default App
