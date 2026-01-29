import Notification, { NotificationProps } from './components/item'

export interface NotificationsProps {
  notifications: NotificationProps[]
}

export function Notifications({ notifications }: NotificationsProps) {
  return notifications.map((notification, index) => {
    return (
      <Notification
        key={index}
        text={notification.text}
        type={notification.type}
      />
    )
  })
}
