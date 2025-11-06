import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../../data'

// Keep it simple for dev: no localStorage caching so edits to data.js reflect after refresh
const initialState = { stats: {}, charts: {}, projects: [], orders: [] }

export const fetchDashboard = createAsyncThunk('dashboard/fetch', async () => {
  const d = await api.dashboard()
  return d
})

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchDashboard.fulfilled, (_, action) => action.payload)
  }
})

export default dashboardSlice.reducer
