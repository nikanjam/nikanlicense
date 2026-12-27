export function AdminFlash({ saved, error }: { saved?: string | null; error?: string | null }) {
  if (error) {
    return (
      <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-sm font-semibold text-danger">
        {error}
      </p>
    )
  }
  if (saved) {
    return (
      <p role="status" className="rounded-xl bg-gold/15 px-4 py-3 text-sm font-semibold text-gold">
        تغییرات با موفقیت ذخیره شد.
      </p>
    )
  }
  return null
}
