import './App.css'
import Contador from './components/Contador'
import Formulario from './components/Formulario'
import ListaTareas from './components/ListaTareas'
import RetoClase from "./components/RetoClase"
import Card from './components/Card'

function App() {
  return (
    <>
      <h1>Uso de Estados en React</h1>

      <Card style = {{border: "3px solid green" , boxShadow: "0 4px 8px rgba(0,0,0,1)" }} titulo="Contador">
        <Contador />
      </Card>

      <Card style = {{boxShadow: "0 4px 8px rgba(0,0,0,1)" }} titulo="Formulario">
        <Formulario />
      </Card>

      <Card style = {{boxShadow: "0 4px 8px rgba(0,0,0,1)" }} titulo="Lista de tareas">
        <ListaTareas />
      </Card>

      {/*<Card titulo="Reto en clase">
        <RetoClase />
      </Card>*/}

    </>
  )
}

export default App
