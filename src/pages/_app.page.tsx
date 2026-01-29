import { globalStyles } from '@/styles/global'
import type { AppProps } from 'next/app'
import Layout from '@/components/Layout'
import Provider from './Provider'

globalStyles()

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </Provider>
  )
}
