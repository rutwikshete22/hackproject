import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../../data'
import { storage } from '../../utils/storage'

const initialState = storage.get('cityassist_local_services', [])

export const fetchLocalServices = createAsyncThunk('localServices/fetch', async () => {
  const d = await api.localServices()
  storage.set('cityassist_local_services', d)
  return d
})

const localServicesSlice = createSlice({
  name: 'localServices',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchLocalServices.fulfilled, (_, action) => action.payload)
  }
})

export default localServicesSlice.reducer
