import { useState } from 'react'
import './App.css'
import { AiTwotoneVideoCamera, AiTwotonePushpin, AiOutlineRead, AiOutlineTeam } from "react-icons/ai";

function App() {

  return (
    <>
      <h1> <AiTwotoneVideoCamera className='icon' /> BROADCASTING</h1>
      <div className='fecha'>
        <label>
          <h4>Mes:</h4>
          <input type="month" name="mes" />
        </label>
        <label>
          <h4>Tema principal:</h4>
          <textarea name="temaPrincipal" id="temaPrincipal" placeholder='Escribí acá'></textarea>
        </label>
      </div>
      <form>
        <div>
          <h2><AiTwotonePushpin className='icon' /> Lo que más me gustó de lo escuchado</h2>
          <p>En todo el broadcasting hay muchas ideas las cuales llaman la atención y nos permiten sacarle el máximo provecho a lo que vimos ¿cuál es la que te gustó más?</p>
          <textarea name="loQueMasMeGusto" id="loQueMasMeGusto" placeholder='Escribí acá'></textarea>
        </div>
        <div>
          <h2><AiTwotonePushpin className='icon' /> Frase para recordar en mi día a día</h2>
          <p>¿Cuál frase te ayudará a que cada día logres tener presente el tema que viste este mes?</p>
          <textarea name="fraseParaRecordar" id="fraseParaRecordar" placeholder='Escribí acá'></textarea>
        </div>
        <div>
          <h2><AiOutlineRead className='icon' /> Textos bblicos para pensar</h2>
          <p>La biblia siempre es una guía confiable que nos ayuda en diferentes campos de nuestra vida. Estos textos te ayudarán a ver el punto de vista de Jehová sobre lo visto</p>
          <textarea name="textosBiblicos" id="textosBiblicos" placeholder='Escribí acá'></textarea>
        </div>
        <div>
          <h2><AiOutlineTeam className='icon' /> Ejemplo biblico o actual para imitar</h2>
          <p>Es bueno tener un ejemplo por el cual guiarnos, nos ayuda ver que muchas personas han logrado lo que quizás nosotros también queremos</p>
          <textarea name="ejemplos" id="ejemplos" placeholder='Escribí acá'></textarea>
        </div>
      </form>
    </>
  )
}

export default App
