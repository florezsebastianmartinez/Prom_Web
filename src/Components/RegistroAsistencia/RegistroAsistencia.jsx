import { useState } from 'react'
import "./RegistroAsistencia.css"
import { collection, addDoc } from "firebase/firestore";
import { db } from '../../Firebase/config.js';

const RegistroAsistencia = ({ materia }) => {

    const [estudiante, setEstudiante] = useState("")
    const [semestre, setSemestre] = useState("")
    const [mensaje, setMensaje] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await addDoc(collection(db, "asistencias"), {
                asignatura: materia.asignatura,
                monitor: materia.monitor,
                estudiante: estudiante.trim(),
                semestre: Number(semestre),
                fechaRegistro: new Date().toLocaleString()
            });
            setMensaje("Asistencia registrada correctamente")
            // limpiar el formulario
            setEstudiante("")
            setSemestre("")
        } catch (error) {
            console.error("Error al registrar la asistencia:", error)
            setMensaje("Error al registrar la asistencia")
        }
    }

    return (
        <div id='registroAsistencia'>
            <h2>REGISTRO DE ASISTENCIA</h2>
            {
                materia != null ?
                    <>
                        <p><b>Materia:</b> {materia.asignatura}</p>
                        <p><b>Monitor:</b> {materia.monitor}</p>
                        <p><b>Salón:</b> {materia.salon}</p>
                        <form onSubmit={handleSubmit}>
                            <input
                                type="text"
                                placeholder='Nombre completo'
                                value={estudiante}
                                onChange={(e) => setEstudiante(e.target.value)}
                                required
                            />
                            <input
                                type="number"
                                placeholder='Semestre'
                                min="1"
                                max="12"
                                value={semestre}
                                onChange={(e) => setSemestre(e.target.value)}
                                required
                            />
                            <button type='submit'>Registrar Asistencia</button>
                        </form>
                        {mensaje != "" && <p>{mensaje}</p>}
                    </>
                    :
                    <p>Selecciona una materia para registrar la asistencia.</p>
            }
        </div>
    )
}

export default RegistroAsistencia