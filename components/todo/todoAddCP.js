"use client";

import { postTodo } from "@/actions/todoActions";
import { useActionState } from "react";

export default function TodoAddCP() {
  const [state, action, isPending] = useActionState(postTodo, { result: "" });

  return (
    <div>
      <div>Todo Add Component</div>

      <form action={action}>
        <div>
          <p>Title</p>
          <input type="text" name="title" />
        </div>
        <div>
          <p>Writer</p>
          <input type="text" name="writer" />
        </div>
        <div>
          <button type="submit">Save</button>
        </div>
      </form>
    </div>
  );
}
