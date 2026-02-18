import React from 'react'
import { useState,useEffect, useMemo } from 'react'
import { DragOverlay, PointerSensor , DndContext,useSensor,useSensors } from '@dnd-kit/core'
import Board from '../components/Board/Board'
import { loadFromStorage  ,saveToStorage } from '../lib/storage'

import { initialBoard , IsCardId , addCardColumn, moveCardbyOverCard, moveCardToColumn } from '../lib/board'
function BoardPage() {

    const [board , setBoard] = useState(() => loadFromStorage(initialBoard))

    const [activeCardId, setActiveCardId] = useState(null)

    useEffect(()=>{
        saveToStorage(board)
    }, [board])

    const sensors = useSensors(
        useSensor(PointerSensor, {activationConstraint: {distance: 6}})
    )

    const columns = useMemo(() => {
        return board.columnsOrder.map((id) => board.columns[id])
    }, [board])
    const activeCard = activeCardId? board.cards[activeCardId] : null

    function onAddCard(columnId){
        const title = window.prompt('Enter card title')
        if(!title) return

        setBoard((prev) => addCardColumn(prev ,columnId, title))
    }

    function onReset(){
        if(confirm('Are you sure you want to reset the board?')){
            setBoard(initialBoard)
        }
    }


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Drag & Drop Board</h1>
          <button 
            onClick={onReset}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200 shadow-md"
          >
            Reset Board
          </button>
        </div>
        <DndContext sensors={sensors} onDragStart={({active})=>{
          if(IsCardId(active.id)){
            setActiveCardId(active.id)
          }}
        }
        onDragEnd={({active, over})=>{
          if(!over) {
            setActiveCardId(null)
            return
          }
          if(!IsCardId(active.id)) {
            setActiveCardId(null)
            return
          }
          if(active.id === over.id) {
            setActiveCardId(null)
            return
          }
          
          // Check if dropping over a column (empty column drop zone)
          if(board.columns[over.id]){
            setBoard((prev) => moveCardToColumn(prev, active.id, over.id))
          } else {
            // Dropping over another card
            setBoard((prev) => moveCardbyOverCard(prev, active.id, over.id))
          }
          setActiveCardId(null)
        }}>
          <Board board={board} columns={columns} onAddCard={onAddCard} />
          <DragOverlay>
            {activeCard ? (
              <div className="bg-white rounded-lg p-4 shadow-xl border border-blue-300 rotate-3">
                <p className="text-gray-800 font-medium">{activeCard.title}</p>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
        <p className="text-center text-gray-500 mt-8">Drag and drop the cards to reorder them</p>
      </div>
    </div>
  )
}

export default BoardPage