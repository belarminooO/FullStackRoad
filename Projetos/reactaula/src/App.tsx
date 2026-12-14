import { useState } from 'react'
import './App.css'

import logoImg from './assets/logo.png'

export default function App() {

  return (
    <div className='container'>
      <img className='logo' src={logoImg} alt="Logo frases" />

      <h2 className='title'>Categorias</h2>

      <section className='category-area'>
        <button className='category-button'>Motivacao</button>
        <button className='category-button'>Bem estar</button>
      </section>

      <button className='button-frase'>Gerar Frase</button>

      <p className='textoFrase'>Alguma frase vai vir aqsdasdadadas ad asd as dsa das dsa dui!</p>
    </div>
  )
}
