import TodoEditCP from "@/components/todo/todoEditCP";

export default async function TodoEditPage({ params, searchParams }) {
  const paramObj = await params;
  const query = await searchParams;

  const page = query?.page || "1";

  const queryObj = new URLSearchParams(query);
  queryObj.set("page", page);

  const res = await fetch(`http://localhost:8080/api/todos/${paramObj.tno}`);
  const todo = await res.json();

  console.log("todo: ", todo);

  return (
    <div>
      <div>Todo Edit Page</div>
      <TodoEditCP todo={todo} queryObj={queryObj} />
    </div>
  );
}
