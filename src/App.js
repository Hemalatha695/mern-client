import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import Main from './Main';

function App() {
  const [todo,setToDo]= useState([]);
  return (
   <>
   <Main/>
    </>
  );
}

export default App;
