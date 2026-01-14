import { v4 as id } from 'uuid';
export default function todoReducer(state, action) {
    switch (action.type) {
        case 'ADD_TODO':
            const { title } = action;
            console.log(title);
            const newTask = { id: id(), title: title, details: '', completed: false };
            const update = [...state, newTask];
            localStorage.setItem('cards', JSON.stringify(update));
            return update;
        case 'DELETE_TODO':
            const updateDelte = state.filter(card => card.id !== action.payload);
            localStorage.setItem('cards', JSON.stringify(updateDelte));
            return updateDelte;
        case 'UPDATE_TODO':
            console.log(action.payload);
            const updateTodo = state.map(card =>
                card.id === action.payload.id ? { ...card, title: action.payload.title, details: action.payload.details } : card
            );
            localStorage.setItem('cards', JSON.stringify(updateTodo));
            return updateTodo;

        case 'SET_TODOS':
            const storedCards = localStorage.getItem('cards');
            if (storedCards) {
                try {
                    const parsed = JSON.parse(storedCards);
                    return parsed;
                } catch (e) {
                    console.error("خطأ في قراءة البيانات");
                }
            }
        case 'TOGGLE_TODO':
            const updateState = state.map(card =>
                card.id === action.payload ? { ...card, completed: !card.completed } : card
            );
            localStorage.setItem('cards', JSON.stringify(updateState));
            return updateState;
        default:
            return state;
    }
}