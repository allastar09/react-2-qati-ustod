import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { RootState } from './store'
export const api = 'https://to-dos-api.softclub.tj/api/todos'

// Define a type for the slice state
export interface CounterState {
  value: number,
}

// Define the initial state using that type
const initialState: CounterState = {
  value: 10,
}

export const dataRedux = [
    {
      id: 1,
      name: 'Alijon',
      age: 19
    },
    {
      id: 2,
      name: 'Qurbon',
      age: 16
    },
    {
      id: 3,
      name: 'Muhammad',
      age: 21
    }
]

export const counterSlice = createSlice({
  name: 'counter',
  initialState:{},
  reducers: {
    addUser:(state, action)=>{
      state.dataRedux.push(action.payload)
    }
  },
  extraReducers: (builder)=>{
    // builder
    // .addCase(getData.fulfilled, (state, action)=>{
    //   state.data = action.payload.data
    // })
    // .addCase(getUsers.fulfilled, (state, action) => {
    //     state.users = action.payload.data
    //   })
  }
})

// Action creators are generated for each case reducer function
export const {addUser} = counterSlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectCount = (state: RootState) => state.counter.value

export default counterSlice.reducer