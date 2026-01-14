import { createContext, useReducer, useContext } from 'react';
import todoReducer from '../Reducers/TodoReducer';

const TodoContext = createContext();

const TodoProvider = ({ children }) => {
    const [Cards, dispatch] = useReducer(todoReducer, []);
    return (
        <TodoContext.Provider value={{ Cards, dispatch }}>
            {children}
        </TodoContext.Provider>
    );
}
export const useTodo = () => {
    return useContext(TodoContext);
}
export default TodoProvider;