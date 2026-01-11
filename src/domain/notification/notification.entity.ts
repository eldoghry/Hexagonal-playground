import { NotificationType } from './notification-type.vo';

export class Notification {
  userId: string;
  id: string;
  type: NotificationType;
  message: string;
  status: 'pending' | 'sent' | 'failed' = 'pending';
  sentAt: Date | null = null;

  private constructor(type: NotificationType, message: string, userId: string) {
    this.id = crypto.randomUUID();
    this.type = type;
    this.message = message;
    this.userId = userId;
  }

  markAsSent() {
    this.status = 'sent';
    this.sentAt = new Date();
  }

  markAsFailed() {
    this.status = 'failed';
  }

  static create(
    userId: string,
    type: NotificationType,
    message: string,
  ): Notification {
    return new Notification(type, message, userId);
  }
}
