import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { RootState } from './store'
import axios from 'axios'
export const api = 'https://to-dos-api.softclub.tj/api/todos'

// Define a type for the slice state
export interface CounterState {
  value: number,
}

export const getData = createAsyncThunk('counter/getData', async()=>{
  try {
  const {data} = await axios.get(api)
    return data
  } catch (error) {
   console.error(error);
    
  }
})

export const deleteUser = createAsyncThunk('counter/deleteUser', async(id, {dispatch})=>{
  try {
    await axios.delete(`${api}/${id}`)
    dispatch(getData())
  } catch (error) {
    console.error(error);
  }
})

export const getUsers = createAsyncThunk('counter/getUsers', async()=>{
  try {
    let {data} = await axios.get('https://to-dos-api.softclub.tj/api/users')
    return data
  } catch (error) {
    console.error(error);
  }
})

export const addDo = createAsyncThunk('counter/addDo', async(users, {dispatch})=>
{
  try {
    let {data} = await axios.post(api, users)
    dispatch(getData())
  } catch (error) {
    console.error(error);
  }
})

export const put = createAsyncThunk('counter/put', async(obj,{dispatch})=>{
try {
  let {data} = await axios.put(`${api}/${obj.id}`, obj.users)
  dispatch(getData())
} catch (error) {
  console.error(error)
}
})

// Define the initial state using that type
const initialState: CounterState = {
  value: 10,
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState:{
     data: [],
     users: []
  },
  reducers: {},
  extraReducers: (builder)=>{
    builder
    .addCase(getData.fulfilled, (state, action)=>{
      state.data = action.payload.data
    })
    .addCase(getUsers.fulfilled, (state, action) => {
        state.users = action.payload.data
      })
  }
})

// Action creators are generated for each case reducer function
export const {} = counterSlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectCount = (state: RootState) => state.counter.value

export default counterSlice.reducer