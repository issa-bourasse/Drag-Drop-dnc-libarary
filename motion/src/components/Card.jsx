import React from 'react'
import {motion} from 'motion/react'

function Card({Card, onclick}) {
  return (
    <motion.div className="card" whileHover={{scale:1.1}}
    whileTap={{scale:0.95}}
    onClick={onclick}
    layout
    >
        <h2>{Card.title}</h2>
        <p>{Card.description}</p>

    </motion.div>
  )
}

export default Card