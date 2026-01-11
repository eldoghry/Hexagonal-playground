import { Injectable } from '@nestjs/common';
import { NotificationChannel } from 'src/domain/notification/notification-channel.vo';
import { NotificationType } from 'src/domain/notification/notification-type.vo';
import { NotificationChannelResolverPort } from 'src/domain/notification/port/notification-channel-resolver.port';
import { UserPreference } from 'src/domain/notification/user-preference.entity';

@Injectable()
export class NotificationChannelResolver implements NotificationChannelResolverPort {
  resolve(
    type: NotificationType,
    preference: UserPreference,
  ): NotificationChannel[] {
    // throw new Error('Method not implemented.');
    return [new NotificationChannel('email')];
  }
}
