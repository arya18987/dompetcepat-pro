'use client'

import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="p-4 border-b flex gap-4">
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/transfer">Transfer</Link>
      <Link href="/history">History</Link>
    </nav>
  )
}