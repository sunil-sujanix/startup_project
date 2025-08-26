import axios from 'axios'
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'
export async function fetchAnalytics() {
  const res = await axios.get(`${BASE_URL}/analytics`)
  return res.data
}
