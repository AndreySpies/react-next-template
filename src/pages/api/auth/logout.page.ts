import type { NextApiRequest, NextApiResponse } from 'next'
import { destroyCookie } from 'nookies'

export default async function logout(
  req: NextApiRequest,
  res: NextApiResponse,
): Promise<void> {
  if (req.method !== 'DELETE') {
    res.status(405).end()
    return
  }

  try {
    destroyCookie({ res }, 'session', { path: '/' })
    res.status(200).end()
  } catch (error) {
    res.status(500).json({ error: 'Error logging out' })
  }
}
