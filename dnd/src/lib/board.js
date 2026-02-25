import  {arrayMove} from "@dnd-kit/sortable"


export const initialBoard = {
    columns:{
        todo:{id:'todo', title:'To Do', cardIds:[]},
        doing:{id:'doing', title:'Doing', cardIds:[]},
        done:{id:'done', title:'Done', cardIds:[]}
    },
    cards:{
        c1:{id:'c1', title:'Task 1'},
        c2:{id:'c2', title:'Task 2'},
        c3:{id:'c3', title:'Task 3'},
        c4:{id:'c4', title:'Task 4'},
    },
    columnsOrder: ['todo', 'doing', 'done']
}

export function IsCardId(id){
    return typeof id === 'string' && id.startsWith('c')
}

export function findColumnByCardId(board, cardId){
    for(const colId of board.columnsOrder){
        if(board.columns[colId].cardIds.includes(cardId)){
            return colId
        }
    }
    return null
}

export function addCardColumn(board, columnId,title){

    const next = structuredClone(board)
    const id = `c${Date.now()}`
    next.cards[id] = {id, title}
    next.columns[columnId].cardIds.push(id)
    return next
}

export function moveCardbyOverCard(board,activeId,overId){
    const next  = structuredClone(board)
    const formColId = findColumnByCardId(next, activeId)
    const toColId = findColumnByCardId(next, overId)

    if(formColId && toColId){
        const formCol = next.columns[formColId]
        const toCol = next.columns[toColId]
        const formindex = formCol.cardIds.indexOf(activeId)
        const toIndex = toCol.cardIds.indexOf(overId)

        if(formColId === toColId){
            formCol.cardIds = arrayMove(formCol.cardIds, formindex, toIndex)
        } else {
            formCol.cardIds.splice(formindex, 1)
            toCol.cardIds.splice(toIndex, 0, activeId)
        }
    }
    return next
}

export function moveCardToColumn(board, cardId, columnId){
    const next = structuredClone(board)
    const fromColId = findColumnByCardId(next, cardId)
    
    if(fromColId && fromColId !== columnId){
        const fromCol = next.columns[fromColId]
        const toCol = next.columns[columnId]
        const fromIndex = fromCol.cardIds.indexOf(cardId)
        
        fromCol.cardIds.splice(fromIndex, 1)
        toCol.cardIds.push(cardId)
    }
    return next
}