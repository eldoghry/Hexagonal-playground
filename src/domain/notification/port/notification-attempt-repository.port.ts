import { NotificationAttempt } from '../notification-attempt.entity';

export interface NotificationAttemptRepositoryPort {
  recordAttempt(attempt: NotificationAttempt): Promise<void>;
}
