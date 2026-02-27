function Lista({
  tareas,
  marcarCompletada,
  marcarPendiente,
  eliminarTarea,
  editandoIndex,
  setEditandoIndex,
  textoEditado,
  setTextoEditado,
  guardarEdicion,
  modoOscuro,
  completarTodas,
}) {
  return (
    <ul>
          <button onClick={completarTodas}>
    Completar todas
  </button>
      {tareas.map((t, index) => {
        const indiceReal = t.indiceOriginal ?? index
        return (
        <li
          key={indiceReal}
          className={t.nueva ? "tarea-nueva" : ""}
          style={{
            textDecoration: t.completada ? "line-through" : "none",
            color: t.completada
              ? "green"
              : modoOscuro
              ? "white"
              : "black"
          }}
        >
          {editandoIndex === indiceReal ? (
            <>
              <input
                value={textoEditado}
                onChange={(e) => setTextoEditado(e.target.value)}
              />
              <button onClick={() => guardarEdicion(indiceReal)}>
                Guardar
              </button>
            </>
          ) : (
            <>
   {t.texto}
              <button
                onClick={() => {
                  setEditandoIndex(indiceReal)
                  setTextoEditado(t.texto)
                }}
              >
                Editar
              </button>
            </>
          )}

          <button onClick={() => marcarCompletada(indiceReal)}>
            {t.completada ? "Desmarcar" : "Completar"}
          </button>

          <button onClick={() => marcarPendiente(indiceReal)}>
            Marcar como pendiente
          </button>

          <button onClick={() => eliminarTarea(indiceReal)}>
            Eliminar
          </button>

          <br />
          <small>{t.fecha}</small>
        </li>
      )})}
    </ul>
  )
}

export default Lista
