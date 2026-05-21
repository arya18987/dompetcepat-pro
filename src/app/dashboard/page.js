'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import Navbar from '@/components/Navbar'

export default function DashboardPage() {
  const [wallet, setWallet] = useState(null)

  useEffect(() => {
    getWallet()
  }, [])

  const getWallet = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) return

    const { data } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', user.id)
      .single()

    setWallet(data)
  }

  return (
    <>
      <Navbar />

      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">
          Dashboard
        </h1>

        <div className="border p-6 rounded-xl max-w-md">
          <h2 className="text-xl mb-2">
            Saldo
          </h2>

          <p className="text-4xl font-bold">
            Rp {wallet?.balance || 0}
          </p>
        </div>
      </div>
    </>
  )
}