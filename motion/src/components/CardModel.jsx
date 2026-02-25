import React from 'react'
import {motion} from 'motion/react'
function CardModel({card, onClose}) {
  return (
    <motion.div className='overlay'
    initial={{opacity:0}}
    animate={{opacity:1}}
    exit={{opacity:0}}
    onClick={onClose}
    >
        <motion.div className='model'
         initial={{opacity:0.8}}
    animate={{opacity:1}}
    exit={{opacity:0.8}}
    layout
    onClick ={(e)=>e.stopPropagation()}
        >
            <h2>{card.title}</h2>
            <p>{card.description}</p>

            <button onClick={onClose}>Close</button>

        </motion.div>

    </motion.div>
  )
}

export default CardModel