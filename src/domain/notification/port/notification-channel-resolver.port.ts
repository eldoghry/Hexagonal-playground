import { UserPreference } from 'src/domain/notification/user-preference.entity';
import { NotificationType } from '../notification-type.vo';
import { NotificationChannel } from '../notification-channel.vo';

export interface NotificationChannelResolverPort {
  resolve(
    type: NotificationType,
    preference: UserPreference,
  ): NotificationChannel[];
}
