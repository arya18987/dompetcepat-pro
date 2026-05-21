'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import Navbar from '@/components/Navbar'

export default function TransferPage() {
  const [toAddress, setToAddress] = useState('')
  const [amount, setAmount] = useState('')

  const handleTransfer = async (e) => {
    e.preventDefault()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    // wallet pengirim
    const { data: senderWallet } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', user.id)
      .single()

    // profile penerima
    const { data: receiverProfile } = await supabase
      .from('profiles')
      .select('*')
      .eq('wallet_address', toAddress)
      .single()

    if (!receiverProfile) {
      alert('Wallet tujuan tidak ditemukan')
      return
    }

    // wallet penerima
    const { data: receiverWallet } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', receiverProfile.id)
      .single()

    const nominal = parseInt(amount)

    if (senderWallet.balance < nominal) {
      alert('Saldo tidak cukup')
      return
    }

    // kurangi saldo pengirim
    await supabase
      .from('wallets')
      .update({
        balance: senderWallet.balance - nominal,
      })
      .eq('user_id', user.id)

    // tambah saldo penerima
    await supabase
      .from('wallets')
      .update({
        balance: receiverWallet.balance + nominal,
      })
      .eq('user_id', receiverProfile.id)

    // simpan transaksi
    await supabase.from('transactions').insert({
      from_user: user.id,
      to_user: receiverProfile.id,
      amount: nominal,
    })

    alert('Transfer berhasil!')
  }

  return (
    <>
      <Navbar />

      <div className="p-8 max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Transfer Saldo
        </h1>

        <form
          onSubmit={handleTransfer}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="Wallet Address"
            className="w-full border p-3 rounded"
            value={toAddress}
            onChange={(e) => setToAddress(e.target.value)}
          />

          <input
            type="number"
            placeholder="Jumlah Transfer"
            className="w-full border p-3 rounded"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button className="w-full bg-black text-white p-3 rounded">
            Kirim Saldo
          </button>
        </form>
      </div>
    </>
  )
}