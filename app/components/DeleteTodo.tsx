
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteTodo({ id }: { id: number }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);

    try {
      const response = await fetch(
        `https://to-dos-api.softclub.tj/api/todos/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      router.refresh();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <button onClick={handleDelete} disabled={loading} className="rounded bg-red-600 px-4 py-2 text-white">{loading ? "Deleting..." : "Delete"}</button>
  );
}