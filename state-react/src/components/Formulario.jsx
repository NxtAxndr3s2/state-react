import { useState } from "react"

function Formulario() {
  const [nombre, setNombre] = useState("")
  const [email, setEmail] = useState("")
  const [mensaje, setMensaje] = useState("")


const enviarFormulario = (e) => {
  e.preventDefault()
  
  setMensaje("Formulario Enviado")

}

  return (
    <div>
      <form onSubmit={enviarFormulario}>
      
      <h2>Manejo de Input</h2>
      <input
        type="text"
        placeholder="Escribe tu nombre"
        value={nombre}
        
        onChange={(e) => setNombre(e.target.value)}

      

      />
      <h3> Caracteres = {nombre.length}</h3>

      <input type="email" placeholder="Escribe tu correo" value={email} onChange={(e) => setEmail(e.target.value)} />
<button type="submit">Enviar</button>
</form>
      <h2>Hola {nombre}</h2>
      <h2>Hola {email}</h2>
      <h3>{mensaje}</h3>
    </div>
  )
}

export default Formulario