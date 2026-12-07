import { useState, useEffect } from 'react'
import "./SelectorMonitoria.css"
import { collection, getDocs } from "firebase/firestore";
import { db } from '../../Firebase/config.js';

const SelectorMonitoria = ({ onSeleccionar }) => {

    const [materias, setMaterias] = useState([])
    const [cargando, setCargando] = useState(true)

    useEffect(() => {
        const getMaterias = async () => {
            const querySnapshot = await getDocs(collection(db, "materias"));
            const arrayMaterias = [];
            querySnapshot.forEach((doc) => {
                arrayMaterias.push({ id: doc.id, ...doc.data() });
            });
            setMaterias(arrayMaterias);
            setCargando(false);
        };
        getMaterias();
    }, [])

    const handleChange = (e) => {
        const id = e.target.value
        const materia = materias.find((item) => item.id === id)
        // Si elige la opción vacía, materia es undefined y se manda null
        onSeleccionar(materia || null)
    }

    return (
        <div id='selectorMonitoria'>
            <h2>SELECCIONA LA MONITORÍA</h2>
            {
                cargando ?
                    <p>Cargando materias...</p>
                    :
                    <select onChange={handleChange} defaultValue="">
                        <option value="" disabled>-- Selecciona una materia --</option>
                        {
                            materias.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.asignatura} - Monitor: {item.monitor}
                                </option>
                            ))
                        }
                    </select>
            }
        </div>
    )
}

export default SelectorMonitoria