'use client'

type ConfirmSubmitProps = {
  message: string
  children: React.ReactNode
  className?: string
  title?: string
  formAction?: (formData: FormData) => void | Promise<void>
}

export function ConfirmSubmit({ message, children, className, title, formAction }: ConfirmSubmitProps) {
  return (
    <button
      type="submit"
      title={title}
      formAction={formAction}
      className={className}
      onClick={(event) => {
        if (!window.confirm(message)) event.preventDefault()
      }}
    >
      {children}
    </button>
  )
}
