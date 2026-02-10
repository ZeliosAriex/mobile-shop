import { Button } from './ui/button'

type ErrorMessageProps = {
  message: string
  onRetry?: () => void
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className='flex flex-col items-center justify-center py-16 text-center'>
      <p className='text-muted-foreground mb-4 text-sm'>{message}</p>
      {onRetry && (
        <Button variant='outline' onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  )
}
