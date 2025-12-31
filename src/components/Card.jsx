import React from 'react'

const Card = ({title, text}) => {
  return (
    <div className='card'>
        <h1> {title} </h1>
        <p> {text} </p>
    </div>
  )
}

export default Card