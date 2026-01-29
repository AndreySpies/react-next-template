import React, { useEffect, useState } from 'react'
import { NotificationContainer } from './styles'
import { Check, Info, Warning, X } from 'phosphor-react'

export interface NotificationProps {
  text: string
  type?: 'default' | 'success' | 'error' | 'warning'
  duration?: number
}

const Notification = ({
  text,
  type = 'default',
  duration = 3000,
}: NotificationProps) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)

    const timer = setTimeout(() => {
      setVisible(false)
    }, duration)

    return () => clearTimeout(timer)
  }, [duration])

  const iconMap = {
    default: <Info size={22} />,
    success: <Check size={22} />,
    error: <X size={22} />,
    warning: <Warning size={22} />,
  }

  return (
    <NotificationContainer visible={visible} type={type}>
      {iconMap[type]}
      {text}
    </NotificationContainer>
  )
}

Notification.displayName = 'Notification'

export default Notification
