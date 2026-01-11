import { Controller, Post } from '@nestjs/common';
import { SendNotificationUseCase } from 'src/application/use-cases/send-notification.use-case';
import { NotificationType } from 'src/domain/notification/notification-type.vo';

@Controller('notifications')
export class NotificationController {
  constructor(
    private readonly sendNotificationUseCase: SendNotificationUseCase,
  ) {}

  @Post()
  async sendNotification() {
    return this.sendNotificationUseCase.execute({
      userId: '1',
      message: 'this is normal message',
      type: NotificationType.URGENT(),
    });
  }
}
