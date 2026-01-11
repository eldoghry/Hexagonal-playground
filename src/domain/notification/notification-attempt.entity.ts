import { NotificationChannel } from './notification-channel.vo';

export class NotificationAttempt {
  attemptTimestamp: Date;
  channel: string;
  success: boolean;
  errorReason?: string;
  notificationId: string;

  private constructor(
    notificationId: string,
    channel: string,
    success: boolean,
    errorReason?: string,
  ) {
    this.notificationId = notificationId;
    this.channel = channel;

    if (success) {
      this.markSuccess();
    } else {
      this.markFailure(errorReason || 'Unknown error');
    }
  }

  markSuccess() {
    this.attemptTimestamp = new Date();
    this.success = true;
  }

  markFailure(errorReason: string) {
    this.attemptTimestamp = new Date();
    this.success = false;
    this.errorReason = errorReason;
  }

  static create(
    notificationId: string,
    channel: NotificationChannel,
    success: boolean,
    errorReason?: string,
  ): NotificationAttempt {
    return new NotificationAttempt(
      notificationId,
      channel.getValue(),
      success,
      errorReason,
    );
  }
}
