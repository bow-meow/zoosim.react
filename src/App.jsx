import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  return (
    <>
       <header class="container">
            <h1>{"zoo sim >:]"}</h1>
        </header>
        <main class="container container-flex">
            
            <section class="game">
                <div id="monkey-grid" class="animal-grid"></div>
                <div id="giraff-grid" class="animal-grid giraff-grid"></div>  
                <div id="elephant-grid" class="animal-grid elephant-grid"></div>
            </section>
            <aside>
                <div class="action-bar">
                    <h2>actions:</h2>
                    <div id="hourButton" class="button">
                        +1 hr
                    </div>
                    <div id="resetButton" class="button">
                        reset
                    </div>
                    <div id="feedButton" class="button">
                        feed
                    </div>
                </div>
                <h2>time:</h2>
                <h1 id="clock"></h1>
            </aside>
        </main> 
    </>
  )
}

export default App
