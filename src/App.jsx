import React from 'react'
import Card2 from './components/Card2'
import Card1 from './components/Card1'
import { Card_Data } from './Card_Data'

function App() {
  return (
    <section class="min-100-vh items-center">
      <div class="container w-100">
        <h3 class="heading">How We Did It</h3>
        <div class="row">
          <div class="col-12 col-md-9">
            <Card1/>
               </div>


          {Card_Data.map((card, i) => {  
             return<div class="col-12 col-md-3" key={i}>
              <Card2 
              heading={card.heading}
              paragraph={card.paragraph}
              />
            </div>
            })}
          </div>
        </div>
    </section>

  )
}

export default App