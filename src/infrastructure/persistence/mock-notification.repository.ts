import { Injectable } from '@nestjs/common';
import { NotificationAttempt } from 'src/domain/notification/notification-attempt.entity';
import { Notification } from 'src/domain/notification/notification.entity';
import { NotificationRepositoryPort } from 'src/domain/notification/port/notification-repository.port';

const notifications: Notification[] = [];

@Injectable()
export class MockNotificationRepository implements NotificationRepositoryPort {
  save(notification: Notification): Promise<void> {
    notifications.push(notification);
    console.log(`adding new notification`, notification);
    return Promise.resolve();
  }

  update(notification: Notification): Promise<void> {
    const index = notifications.findIndex((n) => n.id === notification.id);
    if (index !== -1) {
      notifications[index] = notification;
      console.log(`update old notification`, notifications[index]);
    }

    return Promise.resolve();
  }
}
