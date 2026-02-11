import { Button } from './ui/button'

type ErrorMessageProps = {
  message: string
  onRetry?: () => void
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className='flex flex-col items-center justify-center py-20 text-center'>
      <p className='mb-4 text-sm text-zinc-400'>{message}</p>
      {onRetry && (
        <Button
          variant='outline'
          onClick={onRetry}
          className='border-zinc-900 text-xs tracking-widest uppercase hover:bg-zinc-900 hover:text-white'
        >
          Try again
        </Button>
      )}
    </div>
  )
}
