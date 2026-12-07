
import { useState, useEffect } from 'react';
import { create } from 'zustand';
import axios from 'axios';

const api = 'https://6b1670fc4dc1db2e1e176b5f.mockapi.io/data';

const useBear = create((set) => ({
  dataList: [],
  loading: false,

  getData: async () => {
    try {
      set({ loading: true });

      const { data } = await axios.get(api);

      set({ dataList: data });

    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      set({ loading: false });
    }
  },

  addUser: async (name) => {
    try {
      const { data } = await axios.post(api, {
        name: name
      });

      set(state => ({
        dataList: [...state.dataList, data]
      }));

    } catch (error) {
      console.error('Error adding user:', error);
    }
  },

  deleteUser: async (id) => {
    try {
      await axios.delete(`${api}/${id}`);

    } catch (error) {
      console.error('Error deleting user:', error);
    }
  },

  editUser: async (id, newName) => {
    try {
      const { data } = await axios.put(`${api}/${id}`, {
        name: newName
      });

      set(state => ({
        dataList: state.dataList.map(el =>
          el.id === id ? data : el
        )
      }));

    } catch (error) {
      console.error('Error editing user:', error);
    }
  }
}));

const App = () => {
  const {
    dataList,
    loading,
    getData,
    addUser,
    deleteUser,
    editUser
  } = useBear();

  const [name, setName] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    getData();
  }, [getData]);

  const handleSubmit = async () => {

    if (editId !== null) {
      await editUser(editId, name);
      setEditId(null);
    } else {
      await addUser(name);
    }

    setName('');
  };

  const handleEdit = (user) => {
    setEditId(user.id);
    setName(user.name);
  };

  const handleCancel = () => {
    setEditId(null);
    setName('');
  };

  return (
    <div className="p-5">

      <h1 className="text-2xl font-bold mb-4">
        User CRUD
      </h1>

      <div className="flex gap-2 mb-5">

        <input
          type="text"
          className="border p-2 rounded"
          placeholder="Enter name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          className="bg-blue-500 text-white p-2 rounded"
          onClick={handleSubmit}
        >
          {editId !== null ? 'Update' : 'Add User'}
        </button>

        {editId !== null && (
          <button
            className="bg-gray-500 text-white p-2 rounded"
            onClick={handleCancel}
          >
            Cancel
          </button>
        )}

      </div>

      {loading && <p>Loading...</p>}

      {!loading && dataList.map(el => (
        <div
          key={el.id}
          className="flex items-center gap-3 mb-3 border p-3 rounded"
        >

          <p className="flex-1">
            {el.name}
          </p>

          <button
            className="bg-yellow-500 text-white p-2 rounded"
            onClick={() => handleEdit(el)}
          >
            Edit
          </button>

          <button
            className="bg-red-500 text-white p-2 rounded"
            onClick={() => deleteUser(el.id)}
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  );
};

export default App;
