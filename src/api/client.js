import axios from 'axios'

const client = axios.create({
  // For real backend, change baseURL to your API domain
  baseURL: '/',
  timeout: 8000,
})

export const DataAPI = {
  async loadSeed() {
    const { data } = await client.get('/data/seed.json')
    return data
  },
}

export default client
