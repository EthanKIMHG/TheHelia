import type { Metadata } from 'next'
import { Admin } from './Admin'

export const metadata: Metadata = {
  title: '사이트 관리 | The Helia',
  robots: { index: false, follow: false },
}

export default function AdminPage() {
  return <Admin />
}
