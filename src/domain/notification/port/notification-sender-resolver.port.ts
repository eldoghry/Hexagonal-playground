import { NotificationChannel } from '../notification-channel.vo';
import { NotificationSenderPort } from './notification-sender.port';

export interface NotificationSenderResolverPort {
  resolve(channel: NotificationChannel): NotificationSenderPort;
}
