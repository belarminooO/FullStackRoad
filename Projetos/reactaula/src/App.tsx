import { useState } from 'react'
import './App.css'

import logoImg from './assets/logo.png'

export default function App() {

  const[textoFrase, setTextoFrase] = useState('')
  const[categoriaSelecionada, setCategoriaSelecionada] = useState(0)

  const allFrases = [
    {
      id: 1,
      nome: 'Motivacao',
      frases: [
        "A jornada mais longa começa com um único passo.",
        "Não espere por condições perfeitas para começar; comece para criar as condições perfeitas.",
        "Aquilo que não nos mata torna-nos mais fortes.",
        "A persistência realiza o impossível.",
        "Se queres ir depressa, vai sozinho. Se queres ir longe, vai acompanhado.",
        "Juntar-se é um começo, manter-se junto é um progresso, trabalhar em conjunto é o sucesso."
      ]
    },
    {
      id: 2,
      nome: 'Bom dia',
      frases: [
        "Bom dia! Que hoje não te faltem motivos para sorrir e razões para agradecer.",
        "Acorda com determinação e vai dormir com satisfação. Bom dia!",
        "O sucesso do teu dia começa na atitude com que sais da cama. Bom dia e bom trabalho!",
        "Bom dia! Passando só para lembrar o quanto és especial e desejar-te um dia luminoso."
      ]
    },
    {
      id: 3,
      nome: 'Boa noite',
      frases: [
        "Boa noite! Que os seus sonhos sejam tão doces quanto você.",
        "Durma bem e acorde renovado para um novo dia cheio de oportunidades!",
        "A noite é um convite ao descanso. Aproveite cada momento!",
        "Que a sua noite seja cheia de paz e seus sonhos, repletos de luz."
      ]
    }
  ]

  function handleSwitchCategory(index: number){
    //console.log('Posicao do item premido: ' + index)
    setCategoriaSelecionada(index)
  }

  function gerarFrase(){
    const numeroAleatorio = Math.floor(Math.random() * allFrases[categoriaSelecionada].frases.length)

    setTextoFrase(`"${allFrases[categoriaSelecionada].frases[numeroAleatorio]}"`)
    //console.log(allFrases[categoriaSelecionada].frases[numeroAleatorio])
  }

  return (
    <div className='container'>
      <img className='logo' src={logoImg} alt="Logo frases" />

      <h2 className='title'>Categorias</h2>

      <section className='category-area'>
        {allFrases.map((item, index) => (
          <button
          key={item.id}
          className='category-button'
          style={{
            borderWidth: item.nome === allFrases[categoriaSelecionada].nome ? 2 : 0,
            borderColor: '#1fa4db'
          }}

          onClick={() => handleSwitchCategory(index) }
          >
            {item.nome}
          </button>
        ))}
      </section>

      <button className='button-frase' onClick={gerarFrase}>Gerar Frase</button>

      {textoFrase !== '' && <p className='textoFrase'>{textoFrase}</p>}

    </div>
  )
}
