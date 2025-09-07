import "./App.css";
import Todo from "./components/Todo.jsx";
import Title from "./components/Title.jsx";
import Modal from "./components/Modal.jsx";
import React, { useState, useEffect } from "react";
import Counter from "./components/Counter.jsx";

function App() {
  const [showModal, setShowModal] = useState(false);

  function onTodoDelete() {
    setShowModal(true);
  }
  function cancelInApp() {
    setShowModal(false);
  }
  function confirmInApp() {
    setShowModal(false);
  }

  useEffect (() => {
    console.log('on mount')
  }, [])

  return (
    <div>
      <Title />
      <div>
        <input
          type="text"
          onChange={(event) => {
          }}
        />
        <button onClick={() => setShowModal(true)}>Add Todo</button>
      </div>
      <div className="todo__wrapper">
        <Todo onTodoDelete={onTodoDelete} title="Finish Frontend Simplified" />
        <Todo onTodoDelete={onTodoDelete} title="Finish Interview Section" />
        <Todo onTodoDelete={onTodoDelete} title="Land a $100k Job" />
      </div>
      {showModal && (
        <Modal
          cancelInModal={cancelInApp}
          confirmInModal={confirmInApp}
          title="Confirm delete?"
        />
      )}
    </div>
  );
}
export default App;