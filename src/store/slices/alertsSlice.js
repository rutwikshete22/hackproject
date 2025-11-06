import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../../data'

const initialState = []

export const fetchAlerts = createAsyncThunk('alerts/fetch', async () => {
  return await api.alerts()
})

const alertsSlice = createSlice({
  name: 'alerts',
  initialState,
  reducers: {
    markConsumed(state, { payload }) {
      const a = state.find(x => x.id === payload)
      if (a) a.consumed = true
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAlerts.fulfilled, (_, action) => action.payload)
  }
})

export const { markConsumed } = alertsSlice.actions
export default alertsSlice.reducer
