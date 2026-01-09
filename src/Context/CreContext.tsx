import React, { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type PropsType = {
  children: ReactNode;
};

export interface TodoList {
  id: string;
  task: string;
  compleated: boolean;
}

export interface CreContextType {
  todos: TodoList[];
  handelAddToDo: (task: string) => void;
  toggleCompleted : (id:string) => void;
  deleteHandel : (id:string) => void;
}

export const CreContext = createContext<CreContextType | null>(null);

export const useContextData = () => {
  const context = useContext(CreContext);

  if (!context) {
    throw new Error("useContextData must be used within AppProvider");
  }

  return context;
};

export const AppProvider: React.FC<PropsType> = ({ children }) => {
  const [todos, setTodos] = useState<TodoList[]>([]);
  const STORAGE_KEY = "my_todos";

  useEffect(()=>{
    let loadData = localStorage.getItem(STORAGE_KEY);
    if(loadData) {
      setTodos(JSON.parse(loadData));
    }
  },[])

  useEffect(()=>{
     localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  },[todos]);

  const handelAddToDo = (task: string) => {
    const trimTask = task.trim();

    if(!trimTask) return;

     if (!/^[\p{L}\s]*$/u.test(trimTask)) {
      alert("Only letters are allowed ❌");
      return;
     } 

    setTodos((prev) => {
      
      const isDuplicate = prev.some(
        (todo) => todo.task.toLocaleLowerCase() === trimTask.toLocaleLowerCase() 
       )

       if(isDuplicate){
         alert("Task already exists ❌");
         return prev; // do not add duplicate
       }

      return [
      {
        id: Math.random().toString(),
        task: task,
        compleated: false,
      },
      ...prev,
    ]; 
   });
  };

  const toggleCompleted = (id:string) => {
    setTodos((prev)=> 
      prev.map((todo)=>
      todo.id === id
      ? {...todo, compleated: !todo.compleated}
      : todo
    )
   );
  };

  const deleteHandel = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };


  return (
    <CreContext.Provider value={{ todos, handelAddToDo, toggleCompleted, deleteHandel }}>
      {children}
    </CreContext.Provider>
  );
};
