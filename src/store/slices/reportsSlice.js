import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { uid } from '../../utils/storage'

const initialState = []

export const submitReport = createAsyncThunk('reports/submit', async ({ category, description, photoDataUrl, location }) => {
  const ticketId = uid('ticket')
  const createdAt = new Date().toISOString()
  const report = { id: ticketId, category, description, photoDataUrl, location, status: 'submitted', timeline: [
    { ts: createdAt, text: 'Report submitted' }
  ]}
  return report
})

const reportsSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {
    addTimeline(state, { payload }) {
      const { id, text } = payload
      const r = state.find(x => x.id === id)
      if (r) r.timeline.unshift({ ts: new Date().toISOString(), text })
    }
  },
  extraReducers: (builder) => {
    builder.addCase(submitReport.fulfilled, (state, action) => [action.payload, ...state])
  }
})

export const { addTimeline } = reportsSlice.actions
export default reportsSlice.reducer
