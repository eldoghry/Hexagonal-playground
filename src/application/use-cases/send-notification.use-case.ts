import type { UserPreferenceRepositoryPort } from '../../domain/notification/port/user-preference-repository.port';
import type { NotificationRepositoryPort } from 'src/domain/notification/port/notification-repository.port';
import { NotificationType } from 'src/domain/notification/notification-type.vo';
import type { NotificationChannelResolverPort } from 'src/domain/notification/port/notification-channel-resolver.port';
import type { NotificationAttemptRepositoryPort } from 'src/domain/notification/port/notification-attempt-repository.port';
import { Notification } from 'src/domain/notification/notification.entity';
import type { NotificationSenderResolverPort } from 'src/domain/notification/port/notification-sender-resolver.port';
import { NotificationAttempt } from 'src/domain/notification/notification-attempt.entity';
import { Inject } from '@nestjs/common';

export class SendNotificationUseCase {
  constructor(
    @Inject('NotificationRepositoryPort')
    private readonly notificationRepo: NotificationRepositoryPort,
    @Inject('UserPreferenceRepositoryPort')
    private readonly userPreferenceRepo: UserPreferenceRepositoryPort,

    @Inject('NotificationAttemptPort')
    private readonly attemptRepo: NotificationAttemptRepositoryPort,
    @Inject('NotificationChannelResolverPort')
    private readonly notificationChannelResolver: NotificationChannelResolverPort,
    @Inject('NotificationSenderResolverPort')
    private readonly notificationSenderResolver: NotificationSenderResolverPort,
  ) {}

  async execute(command: {
    userId: string;
    message: string;
    type: NotificationType;
  }) {
    // 1️⃣ Load user preference
    const preference = await this.userPreferenceRepo.findByUserId(
      command.userId,
    );

    // 2️⃣ Resolve applicable channels (business decision)
    const channels = this.notificationChannelResolver.resolve(
      command.type,
      preference!,
    );

    // 3️⃣ Create notification (Entity lifecycle starts)
    const notification = Notification.create(
      command.userId,
      command.type,
      command.message,
    );

    await this.notificationRepo.save(notification);

    // 4️⃣ Try sending via resolved channels (order matters)

    for (const channel of channels) {
      const sender = this.notificationSenderResolver.resolve(channel);

      const success = await sender.send(notification);
      // 5️⃣ Record attempt

      await this.attemptRepo.recordAttempt(
        NotificationAttempt.create(notification.id, channel, success),
      );

      if (success) {
        notification.markAsSent();
        await this.notificationRepo.update(notification);
        return;
      }
    }

    // 6️⃣ All channels failed
    notification.markAsFailed();
    await this.notificationRepo.update(notification);
  }
}
