
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  todo: {
    id: number;
    name: string;
    description: string;
    priority: string;
    dueDate: string | null;
    userId: number;
  };
};

export default function EditTodo({ todo }: Props) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleEdit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const body = {
      name: formData.get("name"),
      description: formData.get("description"),
      priority: formData.get("priority"),
      dueDate: formData.get("dueDate") || null,
      userId: Number(formData.get("userId")),
    };

    setLoading(true);

    try {
      const response = await fetch(
        `https://to-dos-api.softclub.tj/api/todos/${todo.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || "Edit failed");
      }

      setOpen(false);
      router.refresh();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button onClick={() => setOpen(!open)} className="rounded bg-yellow-500 px-4 py-2 text-white">Edit</button>
      {open && (
        <form onSubmit={handleEdit} className="mt-3 space-y-2">
          <input name="name" defaultValue={todo.name} required className="w-full rounded border p-2"/>
          <textarea name="description" defaultValue={todo.description} required className="w-full rounded border p-2"/>
          <select name="priority" defaultValue={todo.priority} className="w-full rounded border p-2">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <input type="date" name="dueDate" defaultValue={todo.dueDate?.slice(0, 10) || ""} className="w-full rounded border p-2"/>
          <input type="number" name="userId" defaultValue={todo.userId} required className="w-full rounded border p-2"/>
          <button type="submit" disabled={loading} className="rounded bg-green-600 px-4 py-2 text-white">
            {loading ? "Saving..." : "Save"}
          </button>
        </form>
      )}
    </div>
  );
}