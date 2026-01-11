import { Notification } from '../notification.entity';

export interface NotificationSenderPort {
  send(notification: Notification): Promise<boolean>;
}
