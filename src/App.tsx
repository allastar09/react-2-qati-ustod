import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const App = () => {
    const queryClient = useQueryClient()
  const { data, isLoading, error } = useQuery({
    queryKey: ['todos'],
    retry: 4,
    queryFn: async () => {
      const {data} = await axios.get('https://to-dos-api.softclub.tj/api/todos');
      return data.data;
    }
  });

  const { data: dataUser, isLoading: isloadingusers, error: errorusers} = useQuery({
    queryKey: ['users'],
    retry: 4,
    queryFn: async () => {
      const {data} = await axios.get('https://to-dos-api.softclub.tj/api/users');
      return data.data;
    }
  });

  const deleteUser = useMutation({
    mutationFn: async (id)=> {
      const {data} = await axios.delete(`https://to-dos-api.softclub.tj/api/todos/${id}`)
      return data
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  const addUser = useMutation({
    mutationFn: async (newuser)=> {
      const {data} = await axios.post(`https://to-dos-api.softclub.tj/api/todos`, newuser)
      return data
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  const handleSubmit=(e)=>{
    e.preventDefault()
     let formdata = new FormData()

     formdata.append('images', e.target.images.files[0])
     formdata.append('name', e.target.name.value)
     formdata.append('description', e.target.description.value)
     formdata.append('userId', e.target.userId.value)
     addUser.mutate(formdata)
  }

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  if(isloadingusers) return <p>Loading.....</p>
  if (errorusers) return <p>Error: {errorusers.message}</p>

  return (
    <div>

    <form action="" onSubmit={handleSubmit}>
      <input type="file" name="images" id="" className='border'/>
      <input type="text" name='name' className='border'/>
      <input type="text" name='description' className='border'/> 
      <select name="userId" id="" >
        {
          dataUser.map(el=>{
            return <option value={el.id}>{el.name}</option>
          })
        }
      </select>
      <button type='submit'>Add +</button>
    </form>

      {data.map(el=>{
        return (
          <div key={el.id}>
            <p>{el.name}</p>
              <button className='border p-1 bg-red-600 text-white rounded-[10px]' onClick={()=> deleteUser.mutate(el.id)}>Delete</button>
          </div>
        )
      })}
      </div>
  );
}

export default App