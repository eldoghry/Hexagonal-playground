export class NotificationType {
  constructor(private readonly type: 'urgent' | 'normal') {}

  static URGENT() {
    return new NotificationType('urgent');
  }

  static NORMAL() {
    return new NotificationType('normal');
  }

  getValue() {
    return this.type;
  }
}
