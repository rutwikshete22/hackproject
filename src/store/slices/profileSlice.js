import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  name: '', age: '', medicalFlags: [], commute: 'car', zone: 'A', notifications: { enabled: false }
}

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    saveProfile(state, { payload }) {
      Object.assign(state, payload)
    },
    toggleNotifications(state, { payload }) {
      state.notifications.enabled = payload ?? !state.notifications.enabled
    }
  }
})

export const { saveProfile, toggleNotifications } = profileSlice.actions
export default profileSlice.reducer
