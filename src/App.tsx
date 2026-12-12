import {  useAtom, useStore } from 'jotai'
import { animeAtom } from './jotai'
import { useBear } from './zustand'
import { addUser, dataRedux } from './todo'
import { useState } from 'react'
import {useDispatch} from 'react-redux'

const App = () => {
  const [dataAtom] = useAtom(animeAtom)
  const dataZus = useBear((state) => state.dataBears)
  const dataRed = dataRedux

  const atomList = Array.isArray(dataAtom) ? dataAtom : []

  const [data, setData] = useState(atomList)

  const dispatch = useDispatch()

  const dataAll = data.map(el => {
    const a1 = dataZus.find((e) => e.id === el.id)
    const a2 = dataRed.find((e) => e.id === el.id)

    return {...a1,...a2,...el,}
  })

const deleteUser = (id) => {
  setData(prev => prev.filter(el => el.id !== id))
}

const subAdd = (e)=>{
  e.preventDefault()
  const formData = new FormData()
  formData.append('name',e.target.name.value )
  formData.append('age', e.target.age.value)

  dispatch(addUser(formData))
}


  return (
    <div>
     <form action="" onSubmit={subAdd}>
       <input type="text" name='name' className='border'/>
         <input type="text" name = 'age' className='border'/>
         <input type="text" name='desc' className='border'/>
         <button type='submit'>Add +</button>
     </form>
      {dataAll.map((el) => (
        <div key={el.key}>
         <h1>{el.name}</h1>
         <button onClick={()=> deleteUser(el.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default App