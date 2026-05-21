'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import Navbar from '@/components/Navbar'

export default function HistoryPage() {
  const [transactions, setTransactions] = useState([])

  useEffect(() => {
    getHistory()
  }, [])

  const getHistory = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    // transaksi keluar atau masuk
    const { data } = await supabase
      .from('transactions')
      .select('*')
      .or(`from_user.eq.${user.id},to_user.eq.${user.id}`)
      .order('created_at', { ascending: false })

    setTransactions(data)
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-4xl mx-auto">

          <h1 className="text-4xl font-bold mb-8">
            Histori Transaksi
          </h1>

          <div className="space-y-4">

            {transactions.length === 0 && (
              <div className="bg-gray-900 p-6 rounded-2xl">
                Belum ada transaksi
              </div>
            )}

            {transactions.map((trx) => (
              <div
                key={trx.id}
                className="bg-gray-900 border border-gray-800 p-5 rounded-2xl"
              >
                <div className="flex justify-between items-center">

                  <div>
                    <p className="text-sm text-gray-400">
                      Nominal
                    </p>

                    <h2 className="text-2xl font-bold">
                      Rp {trx.amount.toLocaleString()}
                    </h2>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-gray-400">
                      Tanggal
                    </p>

                    <p>
                      {new Date(
                        trx.created_at
                      ).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="mt-4 text-sm text-gray-400">
                  <p>
                    From: {trx.from_user}
                  </p>

                  <p>
                    To: {trx.to_user}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}