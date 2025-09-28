
import React, { useState } from 'react';
import './App.css';

function App() {
  const [tareas, setTareas] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const agregarTarea = () => {
    if (inputValue.trim() !== '') {
      setTareas([...tareas, { id: Date.now(), texto: inputValue }]);
      setInputValue('');
    }
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id));
  };

  return (
    <div className="App">
      <h1>Lista de Tareas</h1>
      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Escribir una tarea"
        />
        <button onClick={agregarTarea}>Agregar</button>
      </div>
      {tareas.length === 0 ? (
        <p>No hay tareas cargadas. ¿Queres agregar una tarea? Escribila Arriba</p>
      ) : (
        <ul>
          {tareas.map(tarea => (
            <li key={tarea.id}>
              {tarea.texto}
              <button onClick={() => eliminarTarea(tarea.id)}>Eliminar</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;