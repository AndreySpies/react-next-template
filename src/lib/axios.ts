import axios, { AxiosInstance } from 'axios'
import { getSession } from 'next-auth/react'

let api: AxiosInstance

export function getAPIClient() {
  if (!api) {
    api = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache',
        Expires: '0',
      },
    })

    api.interceptors.request.use(
      async (config) => {
        const session = await getSession()
        if (session?.user?.accessToken) {
          config.headers.Authorization = session.user.accessToken
        }
        return config
      },
      (error) => {
        return Promise.reject(error)
      },
    )
  }

  return api
}
