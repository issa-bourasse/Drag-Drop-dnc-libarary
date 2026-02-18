import React from 'react'
import Column from './Column'
function Board({board , columns, onAddCard}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
        {columns.map((column) => (
            <Column key={column.id}
            column={column}
            cardsById={board.cards}
            onAddCard={onAddCard}
            />
        ))}
    </div>
  )
}

export default Board