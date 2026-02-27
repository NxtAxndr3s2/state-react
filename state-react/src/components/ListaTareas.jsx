import { useEffect, useState } from "react"
import Lista from "./lista"

function App() {
  const [tareas, setTareas] = useState([
    { texto: "Estudiar React", completada: false, fecha: "Hoy" },
    { texto: "Hacer ejercicio", completada: false, fecha: "Mañana" }
  ])

  const [nuevaTarea, setNuevaTarea] = useState("")
  const [editandoIndex, setEditandoIndex] = useState(null)
  const [textoEditado, setTextoEditado] = useState("")
  const [mostrarLista, setMostrarLista] = useState(true)
  const [modoOscuro, setModoOscuro] = useState(false)
  const [filtro, setFiltro] = useState("todas")
  const [cargandoAgregar, setCargandoAgregar] = useState(false)

  const agregarTarea = () => {
    if (nuevaTarea.trim() === "" || cargandoAgregar) return

    const tarea = {
      texto: nuevaTarea,
      completada: false,
      fecha: "Hoy",
      nueva: true
    }

    setCargandoAgregar(true)
    setTimeout(() => {
      setTareas((prev) => [...prev, tarea])
      setNuevaTarea("")
      setCargandoAgregar(false)
    }, 700)
  }

  const marcarCompletada = (index) => {
    const nuevas = [...tareas]
    nuevas[index].completada = !nuevas[index].completada
    setTareas(nuevas)
  }

  const marcarPendiente = (index) => {
    const nuevas = [...tareas]
    nuevas[index].completada = false
    setTareas(nuevas)
  }

  const eliminarTarea = (index) => {
    setTareas(tareas.filter((_, i) => i !== index))
  }

  const guardarEdicion = (index) => {
    const nuevas = [...tareas]
    nuevas[index].texto = textoEditado
    setTareas(nuevas)
    setEditandoIndex(null)
    setTextoEditado("")
  }

const completarTodas = () => {
  setTareas(prev =>
    prev.map(t => ({
      ...t,
      completada: true
    }))
  )
}
  const ordenarTareas = () => {
    const ordenadas = [...tareas].sort((a, b) =>
      a.texto.localeCompare(b.texto)
    )
    setTareas(ordenadas)
  }

  useEffect(() => {
    document.title = `Tareas: ${tareas.length}`
  }, [tareas.length])

  const tareasFiltradas = tareas
    .map((tarea, index) => ({ ...tarea, indiceOriginal: index }))
    .filter((tarea) => {
      if (filtro === "completadas") return tarea.completada
      if (filtro === "pendientes") return !tarea.completada
      return true
    })

  return (
    <div className={modoOscuro ? "dark" : "light"}>

      <button onClick={() => setModoOscuro(!modoOscuro)}>
        {modoOscuro ? "Modo claro" : "Modo oscuro"}
      </button>

      <br /><br />

      <input
        type="text"
        placeholder="Nueva tarea"
        value={nuevaTarea}
        onChange={(e) => setNuevaTarea(e.target.value)}
      />
      <button onClick={agregarTarea} disabled={cargandoAgregar}>
        {cargandoAgregar ? "Agregando..." : "Agregar"}
      </button>

      <br /><br />

      <button onClick={() => setMostrarLista(!mostrarLista)}>
        {mostrarLista ? "Ocultar tareas" : "Mostrar tareas"}
      </button>

      <button onClick={ordenarTareas}>Ordenar A-Z</button>

      <div className="filtros-tareas">
        <button
          className={filtro === "todas" ? "filtro-activo" : ""}
          onClick={() => setFiltro("todas")}
        >
          Todas
        </button>
        <button
          className={filtro === "completadas" ? "filtro-activo" : ""}
          onClick={() => setFiltro("completadas")}
        >
          Completadas
        </button>
        <button
          className={filtro === "pendientes" ? "filtro-activo" : ""}
          onClick={() => setFiltro("pendientes")}
        >
          Pendientes
        </button>
      </div>

      {mostrarLista && (
        <Lista
          tareas={tareasFiltradas}
          marcarCompletada={marcarCompletada}
          marcarPendiente={marcarPendiente}
          eliminarTarea={eliminarTarea}
          editandoIndex={editandoIndex}
          setEditandoIndex={setEditandoIndex}
          textoEditado={textoEditado}
          setTextoEditado={setTextoEditado}
          guardarEdicion={guardarEdicion}
          modoOscuro={modoOscuro}
          completarTodas={completarTodas}
        />
      )}
    </div>
  )
}

export default App
