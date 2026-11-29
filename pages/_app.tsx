import '../styles/globals.css'
import type { AppProps } from 'next/app'
import SiteNav from '../src/components/SiteNav'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <SiteNav />
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
