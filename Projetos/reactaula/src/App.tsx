import { useState } from 'react'
import './App.css'

export default function App() {
  const [signed, setSigned] = useState(false);
  return (
    <div>
      <button onClick={ () => setSigned(true)}>Entrar</button>

      <br /><br />

      {/* sem if ternario */}
      {signed && (
        <div>
          <h1>Bem vindo Belarmino Sacate</h1>
          <p>Usuario online!</p>
          <button onClick={ () => setSigned(false)}> Sair</button>
        </div>
      )}

      {/* Forma de fazer com if ternario */}
      {/* {signed ? (
        <h1>Bem vindo Belarmino!</h1>
      ) : (
        <h1>Nenhum usuario online!</h1>
      )} */}
    </div>
  )
}
