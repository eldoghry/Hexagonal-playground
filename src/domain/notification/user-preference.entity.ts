import { NotificationChannel } from 'src/domain/notification/notification-channel.vo';

export class UserPreference {
  notificationChannels = new Set<NotificationChannel>();

  constructor(
    private userId: string,
    notificationChannels: NotificationChannel[] = [],
  ) {
    this.notificationChannels = new Set(notificationChannels);
  }

  addNotificationChannel(channel: NotificationChannel) {
    this.notificationChannels.add(channel);
  }

  getNotificationChannels(): NotificationChannel[] {
    return Array.from(this.notificationChannels);
  }
}
