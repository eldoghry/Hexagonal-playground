import { UserPreference } from '../user-preference.entity';

export interface UserPreferenceRepositoryPort {
  findByUserId(userId: string): Promise<UserPreference | null>;
}
