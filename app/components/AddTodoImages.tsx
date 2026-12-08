
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddTodoImages({ id }: { id: number }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    setLoading(true);

    try {
      const response = await fetch(
        `https://to-dos-api.softclub.tj/api/todos/${id}/images`,
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.detail || "Images upload failed");
      }

      e.currentTarget.reset();
      router.refresh();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 space-y-2">
      <input type="file" name="images" accept="image/png,image/jpeg,image/webp,image/gif" multiple required className="w-full text-sm"/>
      <button type="submit" disabled={loading} className="rounded bg-blue-600 px-3 py-2 text-white">{loading ? "Uploading..." : "Add Images"}</button>
    </form>
  );
}
