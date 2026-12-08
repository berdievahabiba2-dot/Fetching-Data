
import CreateTodo from "./components/CreateTodo";
import EditTodo from "./components/EditTodo";
import DeleteTodo from "./components/DeleteTodo";
import AddTodoImages from "./components/AddTodoImages";
import DeleteTodoImage from "./components/DeleteTodoImage";

async function Home() {
  const response = await fetch(
    "https://to-dos-api.softclub.tj/api/todos"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch todos");
  }

  const user = await response.json();

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <CreateTodo />

      <h1 className="mb-5 text-3xl font-bold">Todos</h1>

      <div className="overflow-x-auto rounded-xl border bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Description</th>
              <th className="p-4">Priority</th>
              <th className="p-4">Status</th>
              <th className="p-4">User</th>
              <th className="p-4">Images</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {user.data.map((todo: any) => (
              <tr key={todo.id} className="border-t hover:bg-gray-50">
                <td className="p-4">{todo.id}</td>
                <td className="p-4 font-semibold">{todo.name}</td>
                <td className="p-4">{todo.description}</td>
                <td className="p-4"><span className="rounded bg-blue-100 px-3 py-1">{todo.priority}</span></td>
                <td className="p-4">
                  {todo.isCompleted ? (
                    <span className="text-green-600">Completed</span>
                  ) : (
                    <span className="text-orange-500">Not Completed</span>
                  )}
                </td>
                <td className="p-4">{todo.userId}</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-2">
                    {todo.images?.map((image: any) => (
                      <div key={image.id}>
                        <img src={image.url} alt={todo.name} className="h-16 w-16 rounded object-contain"/>
                        <DeleteTodoImage imageId={image.id} />
                      </div>
                    ))}
                  </div>
                  <AddTodoImages id={todo.id} />
                </td>

                <td className="p-4">
                  <div className="flex flex-col gap-2">
                    <EditTodo todo={todo} />
                    <DeleteTodo id={todo.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default Home;