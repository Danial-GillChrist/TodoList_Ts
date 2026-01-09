import type { TodoList } from "../Context/CreContext";

interface TodoListType {
    filterData : TodoList[];
    toggleCompleted : (id:string) => void;
    deleteHandel : (id:string) => void;
}

const TodosList:React.FC<TodoListType> = (props) => {

    const {filterData, toggleCompleted, deleteHandel} = props;

    return (
         <div className="todosList">
          <div className="mt-6">
            <ul className="space-y-3">
              {filterData.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3
                   bg-gray-50 border border-gray-200
                   rounded-xl px-4 py-3 shadow-sm
                   hover:shadow-md transition"
                >
                  {/* Left Side */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={item.compleated}
                      onChange={() => toggleCompleted(item.id)}
                      id={item.id}
                      className="w-5 h-5 accent-blue-600 cursor-pointer"
                    />

                    <label
                      htmlFor={item.id}
                      className={`text-gray-800 select-none cursor-pointer
              ${item.compleated ? "line-through text-gray-400" : ""}
            `}
                    >
                      {item.task}
                    </label>
                  </div>

                  {/* Right Side */}
                  {item.compleated && (
                    <button
                      onClick={() => deleteHandel(item.id)}
                      className="px-3 py-1.5 text-sm bg-red-600 text-white
                       rounded-lg hover:bg-red-700
                       active:scale-95 transition"
                    >
                      Delete
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

        </div>
    )
}

export default TodosList;