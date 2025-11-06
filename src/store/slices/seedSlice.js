import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { DataAPI } from '../../api/client'
import { storage } from '../../utils/storage'

const initialState = storage.get('cityassist_seed', null)

export const loadSeed = createAsyncThunk('seed/load', async () => {
  const data = await DataAPI.loadSeed()
  storage.set('cityassist_seed', data)
  return data
})

const seedSlice = createSlice({
  name: 'seed',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loadSeed.fulfilled, (_, action) => action.payload)
  }
})

export default seedSlice.reducer
