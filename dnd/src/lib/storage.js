const STORAGE_KEY = 'dnd-board'


export function loadFromStorage(defaultValue){
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : defaultValue
}

export function saveToStorage(board){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board))
}