import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">
        DompetCepat Pro
      </h1>

      <p>Platform Keuangan Account-based</p>

      <div className="flex gap-4">
        <Link
          href="/register"
          className="bg-black text-white px-4 py-2 rounded"
        >
          Register
        </Link>

        <Link
          href="/login"
          className="border px-4 py-2 rounded"
        >
          Login
        </Link>
      </div>
    </div>
  )
}