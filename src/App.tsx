import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState} from './store'
import { addDo, deleteUser, getData, getUsers, put } from './todo'

const App = () => {
  const dispatch = useDispatch()

  const {data, users} = useSelector((state: RootState) => state.todo)

  const [editId, setEditId] = useState(null)
  const [editName, setEditName] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editUserId, setEditUserId] = useState('')


  useEffect(() => {
  dispatch(getData())
  dispatch(getUsers())
}, [dispatch])

const handleSubmit = (e)=>{
  e.preventDefault()

  const formData = new FormData()
  formData.append('images', e.target.images.files[0])
  formData.append('name', e.target.name.value)
  formData.append('description', e.target.description.value)
  formData.append('userId', e.target.userId.value)
  dispatch(addDo(formData))
}

const handleEdit = (user) => {
    setEditId(user.id)
    setEditName(user.name)
    setEditDescription(user.description)
    setEditUserId(String(user.userId))
  }


  const handleUpdate = (e) => {
    e.preventDefault()

    const formData = new FormData()
    const file = e.target.images.files[0]

    formData.append('images', file)
    formData.append('name', editName)
    formData.append('description', editDescription)
    formData.append('userId', editUserId)

    dispatch(put({id: editId,users: formData}))

    setEditId(null)
    setEditName('')
    setEditDescription('')
    setEditUserId('')
    e.target.reset()
  }


  return (
    <div>
      <h1>Users</h1>

      <form action="" onSubmit={handleSubmit}>
        <input type="file" name="images" />
        <input type="text" name='name' />
        <input type="text" name='description'/>
        <select name="userId" id="">
          {
            users.map(el=>{
              return <option value={el.id}>
                {el.name}
              </option>
            })
          }
        </select>
        <button type='submit'>add</button>
      </form>


      <form onSubmit={handleUpdate}>
        <input type="file" name="images" />

        <input
          type="text"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          placeholder="Name"
        />

        <input
          type="text"
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          placeholder="Description"
        />

        <select
          value={editUserId}
          onChange={(e) => setEditUserId(e.target.value)}
        >
          <option value="">Select user</option>

          {users.map(el => (
            <option key={el.id} value={el.id}>
              {el.name}
            </option>
          ))}
        </select>

        <button type="submit" disabled={editId === null}>
          Save Edit
        </button>
      </form>

      {data.map((user) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <button onClick={()=> dispatch(deleteUser(user.id))}>Delete</button>
          <button onClick={()=> handleEdit(user )}>Edit </button>
        </div>
      ))}
    </div>
  )
}

export default App