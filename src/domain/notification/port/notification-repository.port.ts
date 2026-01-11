import { Notification } from '../notification.entity';

export interface NotificationRepositoryPort {
  save(notification: Notification): Promise<void>;
  update(notification: Notification): Promise<void>;
}
