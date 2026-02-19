export default function ConfirmEmailPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black p-6">
      <div className="max-w-md text-center bg-white dark:bg-zinc-900 rounded-lg p-10 shadow">
        <h1 className="text-2xl font-semibold mb-4 text-black dark:text-white">Check Your Email</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          We’ve sent a confirmation link to your email. Please click the link to verify your account before logging in.
        </p>
      </div>
    </div>
  );
}
