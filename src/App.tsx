import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from './store'

const App = () => {
 const { value } = useSelector((state: RootState) => state.counter)
  const dispatch = useDispatch()
  return (
    <div>
      <h1>{value}</h1>
      <button onClick={()=>dispatch(increment())}>+</button>
      <button>-</button>
    </div>
  )
}

export default App