import { Injectable } from '@nestjs/common';
import { UserPreferenceRepositoryPort } from './../../domain/notification/port/user-preference-repository.port';
import { UserPreference } from 'src/domain/notification/user-preference.entity';

@Injectable()
export class MockUserPreferenceRepository implements UserPreferenceRepositoryPort {
  private userPreferences: Map<string, UserPreference> = new Map();

  findByUserId(userId: string): Promise<UserPreference | null> {
    const preference = this.userPreferences.get(userId) || null;
    console.log('getting user preference', preference);
    return Promise.resolve(preference);
  }

  saveUserPreference(
    userId: string,
    preference: UserPreference,
  ): Promise<void> {
    this.userPreferences.set(userId, preference);

    console.log('save user preference', this.userPreferences.get(userId));
    return Promise.resolve();
  }

  deleteUserPreference(userId: string): Promise<void> {
    console.log('delete user preference', this.userPreferences.get(userId));

    this.userPreferences.delete(userId);
    return Promise.resolve();
  }
}
