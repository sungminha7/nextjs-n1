import Link from "next/link";

export default function TodoPagingCP({ totalCount, page, size }) {
  // 1 -> 10, 11 -> 20, 20 -> 20 마지막 페이지 계산
  const tempEnd = Math.ceil(page / 10.0) * 10; // Assuming 10 items per page

  //시작 페이지 계산
  const start = tempEnd - 9; // Start of the current page range

  console.log("------------------------------------------", size);

  const totalPages = Math.ceil(totalCount / Number(size)); // Total number of

  const prev = start > 1;
  const next = tempEnd < totalPages;

  const end = totalPages < tempEnd ? totalPages : tempEnd; // End of the current page range

  //페이지 번호 배열 생성
  const pages = Array.from(
    { length: end - start + 1 },
    (_, index) => start + index
  );

  return (
    <div className="flex items-center justify-center space-x-2 mt-8">
      {/* 이전 버튼 */}
      {prev && (
        <Link
          href={`/todo/list?page=${start - 1}`}
          className="inline-flex items-center justify-center w-10 h-10 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white transition-colors duration-200"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </Link>
      )}

      {/* 페이지 번호들 */}
      <div className="flex items-center space-x-1">
        {pages.map((num) => (
          <Link
            key={num}
            href={`/todo/list?page=${num}`}
            className={`inline-flex items-center justify-center w-10 h-10 text-sm font-medium rounded-lg transition-colors duration-200 ${
              num === Number(page)
                ? "bg-blue-600 text-white dark:bg-blue-500"
                : "text-gray-500 bg-white border border-gray-300 hover:bg-gray-50 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            }`}
          >
            {num}
          </Link>
        ))}
      </div>

      {/* 다음 버튼 */}
      {next && (
        <Link
          href={`/todo/list?page=${end + 1}`}
          className="inline-flex items-center justify-center w-10 h-10 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white transition-colors duration-200"
        >
          <svg
            className="w-4 h-4"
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
        </Link>
      )}

      {/* 페이지 정보 */}
      <div className="ml-4 text-sm text-gray-500 dark:text-gray-400">
        {page} / {totalPages} 페이지
      </div>
    </div>
  );
}
