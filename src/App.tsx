import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const App = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['todos'],
    retry: 4,
    queryFn: async () => {
      const { data } = await axios.get('https://to-dos-api.softclub.tj/api/todos');
      return data.data;
    }
  });

  const { data: dataUser, isLoading: isloadingusers, error: errorusers } = useQuery({
    queryKey: ['users'],
    retry: 4,
    queryFn: async () => {
      const { data } = await axios.get('https://to-dos-api.softclub.tj/api/users');
      return data.data;
    }
  });

  const deleteUser = useMutation({
    mutationFn: async (id) => {
      const { data } = await axios.delete(`https://to-dos-api.softclub.tj/api/todos/${id}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const addUser = useMutation({
    mutationFn: async (newuser) => {
      const { data } = await axios.post('https://to-dos-api.softclub.tj/api/todos', newuser);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    let formdata = new FormData();

    formdata.append('images', e.target.images.files[0]);
    formdata.append('name', e.target.name.value);
    formdata.append('description', e.target.description.value);
    formdata.append('userId', e.target.userId.value);

    addUser.mutate(formdata);
    e.target.reset();
  };

  if (isLoading || isloadingusers) {
    return <p className="text-center mt-20 text-xl font-semibold">Loading...</p>;
  }

  if (error || errorusers) {
    return <p className="text-center mt-20 text-red-500">Error loading data</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Todo App
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-2xl shadow-lg mb-10 flex flex-col gap-4"
        >
          <h2 className="text-xl font-semibold text-gray-800">
            Add New Todo
          </h2>

          <input
            type="file"
            name="images"
            className="border border-gray-300 rounded-xl p-3 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none transition"
          />

          <input
            type="text"
            name="name"
            placeholder="Todo name"
            required
            className="border border-gray-300 rounded-xl p-3 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none transition"
          />

          <input
            type="text"
            name="description"
            placeholder="Description"
            required
            className="border border-gray-300 rounded-xl p-3 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none transition"
          />

          <select
            name="userId"
            className="border border-gray-300 rounded-xl p-3 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none transition bg-white"
          >
            {dataUser.map(el => (
              <option key={el.id} value={el.id}>
                {el.name}
              </option>
            ))}
          </select>

          <button
            type="submit"
            disabled={addUser.isPending}
            className="bg-blue-600 text-white py-3 rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg active:scale-95 transition font-semibold disabled:opacity-50"
          >
            {addUser.isPending ? 'Adding...' : 'Add Todo +'}
          </button>
        </form>

        <div className="flex flex-col gap-4">
          {data.map(el => (
            <div
              key={el.id}
              className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition flex items-center justify-between"
            >
              <div>
                <p className="font-semibold text-lg text-gray-800">
                  {el.name}
                </p>
                <p className="text-gray-400 text-sm">
                  ID: {el.id}
                </p>
              </div>

              <button
                disabled={deleteUser.isPending}
                onClick={() => deleteUser.mutate(el.id)}
                className="bg-red-500 text-white px-5 py-2 rounded-xl shadow-md hover:bg-red-600 hover:shadow-lg active:scale-95 transition disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;