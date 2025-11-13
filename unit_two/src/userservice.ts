import UserRepository from "./userrepository";
import { User } from "./types/user";

export class UserService {
  repo: UserRepository;
  
  constructor(repo: UserRepository) {
    this.repo = repo;
  }

  getFullNames(): string[] {
    const users = this.repo.getAll();
    const names = [];

    for (const user of users) {
      names.push(`${user.firstName} ${user.lastName}`);
    }

    return names;
  }

 
  // método 1: obtener mayores de edad
  // Se establede un rango de edad > 17 anos 
  getAdultUsers(): User [] {
    const users = this.repo.getAll();
    const adults: User []= [];

    for (const user of users) {
      if (user.age > 17) {
        adults.push(user);
      }
    }
    return adults;
  }

  // método 2: obtener menores de edad
  // Se establede rango de edad < 18 anos
  getMinorUsers(): User [] {
    const users = this.repo.getAll();
    const minors: User []= [];

    for (const user of users) {
      if (user.age < 18) {
        minors.push(user);
      }
    }
    return minors;
  }
}