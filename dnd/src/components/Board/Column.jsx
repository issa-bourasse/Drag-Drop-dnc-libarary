import React from 'react'
import { useDroppable } from '@dnd-kit/core'
import { SortableContext , verticalListSortingStrategy} from '@dnd-kit/sortable'
import SortableCard from './SortableCard'


function Column({column, cardsById, onAddCard}) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })
  
  return (
    <div className={`bg-gray-100 rounded-xl p-4 min-h-[400px] flex flex-col ${isOver ? 'ring-2 ring-blue-400 bg-blue-50' : ''}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-700">{column.title}</h2>
        <span className="bg-gray-200 text-gray-600 text-sm px-2 py-1 rounded-full">
          {column.cardIds.length}
        </span>
      </div>
      <div ref={setNodeRef} className="flex-1 space-y-3 min-h-[100px]">
        <SortableContext items={column.cardIds} strategy={verticalListSortingStrategy}>
          {column.cardIds.map((cardId) => (
            <SortableCard
              key={cardId}
              cardId={cardId}
              card={cardsById[cardId]}
            />
          ))}
        </SortableContext>
      </div>
      <button
        onClick={() => onAddCard(column.id)}
        className="mt-4 w-full py-2 px-4 bg-white border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50 transition-colors duration-200"
      >
        + Add Card
      </button>
    </div>
  )
}

export default Column