import './App.css'
import ToDoList from './components/ToDoList.jsx'
import { TodoContext } from './context/TodoContext.jsx';
import { useState } from 'react';
import { v4 as id } from 'uuid';

const cardsData = [
  { id: id(), title: 'Task 1', details: 'Details of Task 1', completed: true },
  { id: id(), title: 'Task 2', details: 'Details of Task 2', completed: false },
  { id: id(), title: 'Task 3', details: 'Details of Task 3', completed: false }
];
function App() {
  const [Cards, setCards] = useState(cardsData);
  return (
    <>
    <TodoContext.Provider value={{Cards, setCards}}>
      <ToDoList />
    </TodoContext.Provider>
    </>
  )
}

export default App
