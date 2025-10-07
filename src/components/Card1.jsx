import React from 'react'
import { TEXT } from '../Text'

function Card1() {
  return (
    <article class="card bg-color">
      {TEXT.map((text, i) => {
        return<p id="text-decoration"key={i}>{text}
        </p>
      })}

    </article>
  )
}

export default Card1