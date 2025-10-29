import './App.css';
import Task from "./components/Task.jsx";
import Input from "./components/input.jsx";
import { useState } from 'react';

 

function App() {
   const [toDos, setToDos] = useState(['Bushy Park', 'Kingston', 'Milton Keynes', 'Boston Jamaica Pond']);
   const [input, setinput] = useState("");

const handleDelete = (clickedTask) => {
     setToDos((currTodos) => {
        return currTodos.filter((task) => {
          return task !== clickedTask;
      });
    });
  }; 


const addToDo = (newTask) => {
    setToDos((currTodos) => {
      return [...currTodos, newTask];
    })
}

  return (
    <>
     <h1>My Parkrun To Do List</h1>

    <Input addToDo={addToDo}/>



    <ul>
      {toDos.map((task) => {
        return <Task key={task} task ={task} handleDelete={handleDelete} />;
    })}
    </ul>

    </>

);

};



export default App;
