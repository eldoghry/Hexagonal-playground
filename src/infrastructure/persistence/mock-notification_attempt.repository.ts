import { Injectable } from '@nestjs/common';
import { NotificationAttempt } from 'src/domain/notification/notification-attempt.entity';
import { NotificationAttemptRepositoryPort } from 'src/domain/notification/port/notification-attempt-repository.port';

@Injectable()
export class MockNotificationAttemptRepository implements NotificationAttemptRepositoryPort {
  private attempts: NotificationAttempt[] = [];

  async recordAttempt(attempt: NotificationAttempt): Promise<void> {
    this.attempts.push(attempt);
    console.log(`adding new attempt`, attempt);
  }

  async getAttempts(): Promise<NotificationAttempt[]> {
    console.log('return all attempts', this.attempts);
    return this.attempts;
  }
}
