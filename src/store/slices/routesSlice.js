import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../../data'

const initialState = []

export const fetchRoutes = createAsyncThunk('routes/fetch', async () => {
  return await api.routes()
})

const routesSlice = createSlice({
  name: 'routes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchRoutes.fulfilled, (_, action) => action.payload)
  }
})

export default routesSlice.reducer
