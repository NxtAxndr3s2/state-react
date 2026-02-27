import { useState } from "react"

function Contador() {
  const [numero, setNumero] = useState(0)

  const [totalClicks, setTotalClicks] = useState(0)

  const aumentar = () => {
    setNumero(numero + 1)
    setTotalClicks(totalClicks + 1)
  }
  

  const disminuir = () => {
      if (numero <= 0 )
        alert("No se pueden numeros negativos")
      else 
        setNumero(numero - 1)
          setTotalClicks(totalClicks + 1)

    }

  const resetear= () => {
    setNumero(0)
              setTotalClicks(totalClicks + 1)


  }
  
  const multiplicarx2 = () => {
    setNumero(numero + 2)
             setTotalClicks(totalClicks + 1)


  }

  const restarx2 = () => {
    setNumero(numero - 2)
         setTotalClicks(totalClicks + 1)


  }

  const sumarAleatorio = () => {
    const numeroAleatorio = Math.floor(Math.random() * 10) + 1
    setNumero(numero + numeroAleatorio)
    setTotalClicks(totalClicks + 1)
  }
 let color = ""
let tipo = ""

if (numero % 2 === 0) {
  color = "green"
  tipo = "Par"
} else {
  color = "red"
  tipo = "Impar"
}
 
   // ejercicio 1 // 
   
   if (numero ===  10) {
    return (
      <div>
   <h2 style={{color: color}}>Felicidades, llegaste al numero {numero} - {tipo}</h2>
        <button style={{height: "500px"}} onClick={aumentar}>Aumentar</button>
        <button style={{height: "500px"}} onClick={disminuir}>Disminuir</button>
        <button style={{height: "500px"}} onClick={resetear}>Resetear</button>
        <button style={{height: "500px"}} onClick={multiplicarx2}>Sumarx2</button>
        <button style={{height: "500px"}} onClick={restarx2}>Restarx2</button>
        <button style={{height: "500px"}} onClick={sumarAleatorio}>Aleatorio 1-10</button>
                <p>Total de clics: {totalClicks}</p>

      </div>
    )
  }


     if (numero <= -1) {
    return (
      <div>
 <h2 style={{color: color}}>{numero} - {tipo}</h2>
        <button style={{height: "50px"}} onClick={aumentar}>Aumentar</button>
        <button style={{height: "50px"}} onClick={disminuir}>Disminuir</button>
         <button style={{height: "500px"}} onClick={resetear}>Resetear</button>
          <button style={{height: "500px"}} onClick={multiplicarx2}>Sumarx2</button>
        <button style={{height: "500px"}} onClick={restarx2}>Restarx2</button>
        <button style={{height: "500px"}} onClick={sumarAleatorio}>Aleatorio 1-10</button>
                <p>Total de clics: {totalClicks}</p>

      </div>
    )
  }

if (numero >= 50) {
  return (
    <div>
      <h2 style={{color: "white"}}>{numero}!</h2>
      <h3>Alto</h3>
   <h2 style={{color: color}}>{numero} - {tipo}</h2>
      <button style={{height: "50px"}} onClick={aumentar}>Disminuir</button> 
       <button style={{height: "50px"}} onClick={disminuir}>Disminuir</button>
         <button style={{height: "50px"}} onClick={resetear}>Resetear</button>
          <button style={{height: "50px"}} onClick={multiplicarx2}>Sumarx2</button>
        <button style={{height: "50px"}} onClick={restarx2}>Restarx2</button>
        <button style={{height: "50px"}} onClick={sumarAleatorio}>Aleatorio 1-10</button>
        <p>Total de clics: {totalClicks}</p>
    </div>
  )
}

if (numero >= 20) {
  return (
    <div>
    <h2 style={{color: color}}>{numero} - {tipo}</h2>
      <h3>Medio</h3>
                 <button style={{height: "50px"}} onClick={aumentar}>Aumentar</button> 
      <button style={{height: "50px"}} onClick={disminuir}>Disminuir</button> 
       <button style={{height: "50px"}} onClick={disminuir}>Disminuir</button>
         <button style={{height: "50px"}} onClick={resetear}>Resetear</button>
          <button style={{height: "50px"}} onClick={multiplicarx2}>Sumarx2</button>
        <button style={{height: "50px"}} onClick={restarx2}>Restarx2</button>
        <button style={{height: "50px"}} onClick={sumarAleatorio}>Aleatorio 1-10</button>
                <p>Total de clics: {totalClicks}</p>

    </div>
  )
}

if (numero >= 1) {
  return (
    <div>
      <h2 style={{color: color}}>{numero} - {tipo}</h2>
      <h3>Bajo</h3>
                 <button style={{height: "50px"}} onClick={aumentar}>Aumentar</button> 
      <button style={{height: "50px"}} onClick={disminuir}>Disminuir</button> 
       <button style={{height: "50px"}} onClick={disminuir}>Disminuir</button>
         <button style={{height: "50px"}} onClick={resetear}>Resetear</button>
          <button style={{height: "50px"}} onClick={multiplicarx2}>Sumarx2</button>
        <button style={{height: "50px"}} onClick={restarx2}>Restarx2</button>
        <button style={{height: "50px"}} onClick={sumarAleatorio}>Aleatorio 1-10</button>
                <p>Total de clics: {totalClicks}</p>

    </div>
  )
}


return (
  <div>
    <h2 style={{color: color}}>{numero} - {tipo}</h2>
    <button style={{height: "50px"}} onClick={aumentar}>Aumentar</button> 
    <button style={{height: "50px"}} onClick={disminuir}>Disminuir</button> 
       <button style={{height: "50px"}} onClick={resetear}>Resetear</button>
        <button style={{height: "50px"}} onClick={multiplicarx2}>Sumarx2</button>
      <button style={{height: "50px"}} onClick={restarx2}>Restarx2</button>
      <button style={{height: "50px"}} onClick={sumarAleatorio}>Aleatorio 1-10</button>
              <p>Total de clics: {totalClicks}</p>

  </div>
)
}
export default Contador
