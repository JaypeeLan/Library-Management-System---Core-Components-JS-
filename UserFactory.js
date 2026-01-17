import { Student, Teacher } from './User.js';

export class UserFactory {
  static createUser(type, id, name) {
    switch(type.toLowerCase()) {
      case 'student': return new Student(id, name);
      case 'teacher': return new Teacher(id, name);
      default: throw new Error('Unknown user type');
    }
  }
}
