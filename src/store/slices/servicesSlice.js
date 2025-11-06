import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../../data'

const initialState = { subscriptions: [], outages: [] }

export const fetchOutages = createAsyncThunk('services/outages', async () => {
  return await api.outages()
})

const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    toggleSubscription(state, { payload }) {
      const idx = state.subscriptions.indexOf(payload)
      if (idx >= 0) state.subscriptions.splice(idx, 1)
      else state.subscriptions.push(payload)
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchOutages.fulfilled, (state, action) => {
      state.outages = action.payload
    })
  }
})

export const { toggleSubscription } = servicesSlice.actions
export default servicesSlice.reducer
