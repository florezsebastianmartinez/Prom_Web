import { useState } from 'react'
import "./App.css"
import SelectorMonitoria from './Components/SelectorMonitoria/SelectorMonitoria.jsx'
import RegistroAsistencia from './Components/RegistroAsistencia/RegistroAsistencia.jsx'

const App = () => {

  const [materiaSeleccionada, setMateriaSeleccionada] = useState(null)

  return (
    <div id='app'>
      <h1>REGISTRO DE ASISTENCIA A MONITORÍAS</h1>
      <SelectorMonitoria onSeleccionar={setMateriaSeleccionada} />
      <RegistroAsistencia materia={materiaSeleccionada} />
    </div>
  )
}

export default App