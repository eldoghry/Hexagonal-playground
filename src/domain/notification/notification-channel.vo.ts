export class NotificationChannel {
  constructor(private readonly channel: 'email' | 'sms' | 'push') {}

  static EMAIL() {
    return new NotificationChannel('email');
  }

  static SMS() {
    return new NotificationChannel('sms');
  }

  static PUSH() {
    return new NotificationChannel('push');
  }

  getValue() {
    return this.channel;
  }
}
