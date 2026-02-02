import { useToast } from "@/hooks/use-toast"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider duration={2000}>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props} className="bg-gradient-to-r from-red-700 to-red-800 border-yellow-500/50 text-yellow-100">
            <div className="grid gap-1">
              {title && <ToastTitle className="text-yellow-300">{title}</ToastTitle>}
              {description && (
                <ToastDescription className="text-yellow-100/80">{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose className="text-yellow-300 hover:text-yellow-100" />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}
