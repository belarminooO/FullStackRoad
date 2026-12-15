import { useState } from 'react'
import './App.css'

export default function App() {

  return(
    <section className='container'>
        <h1>Descubra a sua idade</h1>

        <form>
          <label htmlFor='name'>Digite o seu nome?</label>
          <input id='name' type="text" placeholder='Digite o seu nome...' />

          <label htmlFor='name'>Digite o ano em que nasceu</label>
          <input id='name' type="text" placeholder='Digite o ano do nascimento...' />

          <button>Decobrir idade</button>
        </form>


    </section>
  )
}
