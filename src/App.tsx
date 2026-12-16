
import {
  useDeleteUserMutation,
  useGetUserQuery,
  useAddUserMutation,
  useGetUsersQuery
} from "./to-dost-list";

import { useState } from "react";

const App = () => {
  const { data, refetch } = useGetUserQuery(null);

  const [deleteData] = useDeleteUserMutation();
  const [addData] = useAddUserMutation();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const {data: user} = useGetUsersQuery(null)

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!image) {
      console.log('slect')
      return;
    }

    const formData = new FormData();

    formData.append("name", name);
    formData.append("description", description);
    formData.append("userId", e.target.userid.value);
    formData.append("images", image);

    try {
      await addData(formData)

      setName("");
      setDescription("");
      setImage(null);

      e.target.reset();
      refetch();

    } catch (error) {
      console.log("POST ERROR:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteData(id)
      refetch();
    } catch (error) {
      console.log(error);
    }
  };

  return (
   <div className="max-w-xl mx-auto p-6">
  <h1 className="text-2xl font-bold mb-4">Todo List</h1>

  <form onSubmit={handleAdd} className="flex flex-col gap-3 mb-6">
    <input
      className="border rounded-lg p-2"
      type="text"
      placeholder="Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      required
    />

    <input
      className="border rounded-lg p-2"
      type="text"
      placeholder="Description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      required
    />

    <input
      className="border rounded-lg p-2"
      type="file"
      name="file"
      onChange={(e) => setImage(e.target.files[0])}
      required
    />

    <select name="userid" id="">
      {
        user?.data?.map(el=>{
          return <option value={el.id}>
            {el.name}
          </option>
        })
      }
    </select>

    <button className="bg-blue-600 text-white rounded-lg p-2 hover:bg-blue-700">
      Add Todo
    </button>

  </form>

  {data?.data?.map((el) => (
    <div key={el.id} className="border rounded-lg p-4 mb-3">
      <h2 className="font-bold text-lg">{el.name}</h2>
      <p className="text-gray-600">{el.description}</p>

      <button
        onClick={() => handleDelete(el.id)}
        className="bg-red-600 text-white px-4 py-2 rounded-lg mt-3 hover:bg-red-700"
      >
        Delete
      </button>
    </div>
  ))}
</div>
  );
};

export default App;
