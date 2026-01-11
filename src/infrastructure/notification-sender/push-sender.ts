import { Notification } from 'src/domain/notification/notification.entity';
import { NotificationSenderPort } from 'src/domain/notification/port/notification-sender.port';
import { Injectable } from '@nestjs/common';

@Injectable()
export class PushSender implements NotificationSenderPort {
  async send(notification: Notification): Promise<boolean> {
    console.log(`Sending push notification: ${notification.message}`);
    return true;
  }
}
