import TodoReadCP from "@/components/todo/todoReadCP";

export const metadata = {
  title: "Todo Read Page",
  description: "This is a Todo Read Page",
  openGraph: {
    title: "Todo Read",
    description: "This is a Todo Read Page",
  },
};

export default async function TodoReadPage({ params, searchParams }) {
  const paramObj = await params;
  const query = await searchParams;

  const page = query?.page || "1";
  const queryObj = new URLSearchParams(query);
  queryObj.set("page", page);

  //fetch
  const res = await fetch(`http://localhost:8080/api/todos/${paramObj.tno}`);
  const todo = await res.json();

  console.log("todo: ", todo);

  return (
    <div>
      <TodoReadCP todo={todo} queryObj={queryObj} />
    </div>
  );
}
