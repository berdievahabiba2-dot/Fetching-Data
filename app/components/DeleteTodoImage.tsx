
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteTodoImage({
  imageId,
}: {
  imageId: number;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);

    try {
      const response = await fetch(
        `https://to-dos-api.softclub.tj/api/todos/images/${imageId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Image delete failed");
      }

      router.refresh();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button onClick={handleDelete}disabled={loading}>X</button>
  );
}
