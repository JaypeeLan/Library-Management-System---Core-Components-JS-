export class NotificationService {
  constructor() {
    this.subscribers = [];
  }

  subscribe(user) {
    if (!this.subscribers.includes(user)) this.subscribers.push(user);
  }

  unsubscribe(user) {
    this.subscribers = this.subscribers.filter(u => u !== user);
  }

  notify(message) {
    this.subscribers.forEach(user => user.notify(message));
  }
}
