import React from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import Card from './Card'

function SortableCard({cardId, card}) {
    const {attributes, listeners, setNodeRef, transform, transition, isDragging} = useSortable({id: cardId})
    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    }
  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners}
      className={`${isDragging ? 'opacity-50 scale-105' : ''} transition-all duration-200`}
    >
      <Card card={card} />
    </div>
  )
}

export default SortableCard