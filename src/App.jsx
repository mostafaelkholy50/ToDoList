import './App.css'
import ToDoList from './components/ToDoList'
import { ToastProvider } from './context/ToastContext';
import { useState } from 'react';
import { v4 as id } from 'uuid';
import React from 'react';
import Toast from './components/Toast';
import  TodoProvider  from './context/TodoContext';


const cardsData = [
  { id: id(), title: 'Task 1', details: 'Details of Task 1', completed: true },
  { id: id(), title: 'Task 2', details: 'Details of Task 2', completed: false },
  { id: id(), title: 'Task 3', details: 'Details of Task 3', completed: false }
];
function App() {
  const [Cards, setCards] = useState(cardsData);

  return (
    <>
      <TodoProvider>
        <ToastProvider>
          <ToDoList />
        </ToastProvider>
      </TodoProvider>
    </>
  )
}

export default App
