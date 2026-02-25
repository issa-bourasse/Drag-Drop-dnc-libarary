import React from 'react'

function Card({card}) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 cursor-grab active:cursor-grabbing">
      <p className="text-gray-800 font-medium">{card.title}</p>
    </div>
  )
}

export default Card