
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateTodo() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        "https://to-dos-api.softclub.tj/api/todos",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.detail || "Error creating todo");
      }

      setMessage("Todo successfully created!");
      form.reset();
      router.refresh();
    } catch (error: any) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-10 max-w-md space-y-3 rounded-xl border p-5">
      <h2 className="text-2xl font-bold">Create Todo</h2>
      <input name="name" placeholder="Todo name" maxLength={100} required className="w-full rounded border p-2"/>
      <textarea name="description" placeholder="Description" maxLength={1000} required className="w-full rounded border p-2"/>
      <select name="priority" defaultValue="medium" className="w-full rounded border p-2">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <input type="date" name="dueDate" className="w-full rounded border p-2"/>
      <input type="number" name="userId" placeholder="User ID" defaultValue="8" required className="w-full rounded border p-2"/>
      <input type="file" name="images" accept="image/png,image/jpeg,image/webp,image/gif" multiple required className="w-full"/>
      <button type="submit" disabled={loading} className="w-full rounded bg-blue-600 p-2 text-white">{loading ? "Creating..." : "Add Todo"}</button>
      {message && <p>{message}</p>}
    </form>
  );
}