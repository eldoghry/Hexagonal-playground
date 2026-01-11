import { NotificationSenderResolver } from './../infrastructure/notification-sender-resolver/notification-sender-resolver';
import { Module } from '@nestjs/common';
import { SendNotificationUseCase } from 'src/application/use-cases/send-notification.use-case';
import { NotificationChannelResolver } from 'src/infrastructure/notification-sender-resolver/notification-channel.resolver';
import { EmailSender } from 'src/infrastructure/notification-sender/email-sender';
import { PushSender } from 'src/infrastructure/notification-sender/push-sender';
import { SMSSender } from 'src/infrastructure/notification-sender/sms-sender';
import { MockNotificationRepository } from 'src/infrastructure/persistence/mock-notification.repository';
import { MockNotificationAttemptRepository } from 'src/infrastructure/persistence/mock-notification_attempt.repository';
import { MockUserPreferenceRepository } from 'src/infrastructure/persistence/mock-user_preference.repository';
import { NotificationController } from 'src/interfaces/http/notification.controller';

@Module({
  providers: [
    SendNotificationUseCase,
    EmailSender,
    SMSSender,
    PushSender,
    {
      provide: 'NotificationSenderResolverPort',
      useClass: NotificationSenderResolver,
    },
    {
      provide: 'UserPreferenceRepositoryPort',
      useClass: MockUserPreferenceRepository,
    },
    {
      provide: 'NotificationRepositoryPort',
      useClass: MockNotificationRepository,
    },
    {
      provide: 'NotificationAttemptPort',
      useClass: MockNotificationAttemptRepository,
    },
    {
      provide: 'NotificationChannelResolverPort',
      useClass: NotificationChannelResolver,
    },
  ],
  controllers: [NotificationController],
  exports: [],
})
export class NotificationModule {}
