import Link from "next/link";
import TodoPagingCP from "./todoPagingCP";

export default function TodoListCP({ data, queryObj }) {
  const { list, total } = data;

  console.log("TodoListCP list: ", list);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Todo List
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          총 {total}개의 할 일이 있습니다
        </p>
      </div>

      <div className="grid gap-4 md:gap-6">
        {list.map((todo) => (
          <Link
            key={todo.tno}
            href={`/todo/read/${todo.tno}?${queryObj.toString()}`}
            className="block group"
          >
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 shadow-sm hover:shadow-md transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-600">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 truncate">
                    {todo.title}
                  </h3>
                  <div className="mt-1 flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                      ID: {todo.tno}
                    </span>
                    <span className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      작성자: {todo.writer}
                    </span>
                  </div>
                </div>
                <div className="ml-4 flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <TodoPagingCP
          totalCount={total}
          size={10}
          page={queryObj.get("page")}
        />
      </div>
    </div>
  );
}
