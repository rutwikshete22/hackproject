import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../../data'

const initialState = []

export const fetchNotifications = createAsyncThunk('notifications/fetch', async () => {
  return await api.notifications()
})

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    markRead(state, { payload }) {
      const item = state.find(n => n.id === payload)
      if (item) item.read = true
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchNotifications.fulfilled, (_, action) => action.payload)
  }
})

export const { markRead } = notificationsSlice.actions
export default notificationsSlice.reducer
