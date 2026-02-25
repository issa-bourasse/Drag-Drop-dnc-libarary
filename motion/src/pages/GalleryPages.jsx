import React from 'react'
import { AnimatePresence } from 'motion/react'
import Card from '../components/Card'
import CardModel from '../components/CardModel'
import { useState } from 'react'

const cards = [
    {id:1, title:'Card 1', description:'This is the first card'},
    {id:2, title:'Card 2', description:'This is the second card'},
    {id:3, title:'Card 3', description:'This is the third card'},
]

function GalleryPages() {
    const [active,setActive] = useState(null)
  return (
    <div>
        <div className='gallery'>
            <h1>Motion Cards Gallary</h1>
            <div className='cards'>
                {cards.map((card)=>(
                    <Card key={card.id} 
                    Card={card}
                     onclick={()=>setActive(card)}/>
                ))}
            </div>
        </div>
        <AnimatePresence>
            {active && 
            <CardModel card={active} onClose={()=>setActive(null)}/>}
        </AnimatePresence>
    </div>
  )
}

export default GalleryPages