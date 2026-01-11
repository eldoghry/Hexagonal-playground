import { PushSender } from './../notification-sender/push-sender';
import { EmailSender } from './../notification-sender/email-sender';
import { Injectable } from '@nestjs/common';
import { NotificationSenderResolverPort } from 'src/domain/notification/port/notification-sender-resolver.port';
import { NotificationSenderPort } from 'src/domain/notification/port/notification-sender.port';
import { NotificationChannel } from 'src/domain/notification/notification-channel.vo';
import { SMSSender } from '../notification-sender/sms-sender';

@Injectable()
export class NotificationSenderResolver implements NotificationSenderResolverPort {
  constructor(
    private readonly emailSender: EmailSender,
    private readonly smsSender: SMSSender,
    private readonly pushSender: PushSender,
  ) {}

  resolve(channel: NotificationChannel): NotificationSenderPort {
    const channelValue = channel.getValue().toLocaleUpperCase();

    switch (channelValue) {
      case 'EMAIL':
        return this.emailSender;
      case 'SMS':
        return this.smsSender;
      case 'PUSH':
        return this.pushSender;
      default:
        throw new Error(`Unsupported notification channel: ${channelValue}`);
    }
  }
}
