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
    <div>
      <ul className="flex">
        {prev && (
          <li className="m-2 p-2 bg-blue-200">
            <Link href={`/todo/list?page=${start - 1}`}>Prev</Link>
          </li>
        )}

        {pages.map((num) => (
          <li key={num} className="m-2 p-2 bg-blue-200">
            <Link href={`/todo/list?page=${num}`}>{num}</Link>
          </li>
        ))}

        {next && (
          <li className="m-2 p-2 bg-blue-200">
            <Link href={`/todo/list?page=${end + 1}`}>Next</Link>
          </li>
        )}
      </ul>
    </div>
  );
}
