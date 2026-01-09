import React, { useState } from "react";
import { useContextData } from "../Context/CreContext";
import { Link } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import TodosList from "./TodoList";


const AddTodo = () => {

  const { todos, handelAddToDo, toggleCompleted, deleteHandel } = useContextData();

  const [searchParams] = useSearchParams();
  let todoData = searchParams.get("todos") || "all";

  let filterData = todos;

  if (todoData === "active") {
    filterData = filterData.filter((item) => !item.compleated);
  }

  if (todoData === "compleated") {
    filterData = filterData.filter((item) => item.compleated);
  }


  const [todo, setTodo] = useState<string>("");

  function formSubmitHandel(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    handelAddToDo(todo);
    setTodo("");
  }

  const baseClasses =
    "px-4 py-2 text-sm font-medium transition-all duration-200";
  const activeClasses =
    "border-b-2 border-blue-600 text-blue-600";
  const inactiveClasses =
    "text-gray-500 hover:text-blue-600";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
          Add Todo
        </h2>

        <div className="flex gap-6 mb-5 border-b border-gray-200">
          <Link
            to="/"
            className={`${baseClasses} ${todoData === "all" ? activeClasses : inactiveClasses
              }`}
          >
            All
          </Link>

          <Link
            to="/?todos=active"
            className={`${baseClasses} ${todoData === "active" ? activeClasses : inactiveClasses
              }`}
          >
            Active
          </Link>

          <Link
            to="/?todos=compleated"
            className={`${baseClasses} ${todoData === "compleated" ? activeClasses : inactiveClasses
              }`}
          >
            Completed
          </Link>
        </div>


        <form onSubmit={formSubmitHandel} className="flex gap-3">
          <input
            type="text"
            placeholder="Please enter..."
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl 
                       focus:outline-none focus:ring-2 focus:ring-blue-500
                       focus:border-blue-500 text-gray-700"
          />
          <button
            type="submit"
            disabled={todo.trim().length <= 2}
            className={`px-5 py-2.5 font-medium rounded-xl transition-all duration-200
    ${todo.trim().length > 2
                ? "bg-blue-600 text-white hover:bg-blue-700 active:scale-95 cursor-pointer"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }
  `}
          >
            Add
          </button>
        </form>

        <TodosList filterData={filterData} toggleCompleted={toggleCompleted} deleteHandel={deleteHandel} />

      </div>
    </div>
  );
};

export default AddTodo;
