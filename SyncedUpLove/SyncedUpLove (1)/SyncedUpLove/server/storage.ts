import { 
  users, type User, type InsertUser,
  person, type Person, type InsertPerson,
  compatibility, type Compatibility, type InsertCompatibility
} from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Person methods
  createPerson(insertPerson: InsertPerson): Promise<Person>;
  getPerson(id: number): Promise<Person | undefined>;
  
  // Compatibility methods
  createCompatibility(insertCompatibility: InsertCompatibility): Promise<Compatibility>;
  getCompatibility(id: number): Promise<Compatibility | undefined>;
  getCompatibilityByPersons(person1Id: number, person2Id: number): Promise<Compatibility | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private persons: Map<number, Person>;
  private compatibilities: Map<number, Compatibility>;
  currentUserId: number;
  currentPersonId: number;
  currentCompatibilityId: number;

  constructor() {
    this.users = new Map();
    this.persons = new Map();
    this.compatibilities = new Map();
    this.currentUserId = 1;
    this.currentPersonId = 1;
    this.currentCompatibilityId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createPerson(insertPerson: InsertPerson): Promise<Person> {
    const id = this.currentPersonId++;
    const newPerson: Person = { ...insertPerson, id };
    this.persons.set(id, newPerson);
    return newPerson;
  }

  async getPerson(id: number): Promise<Person | undefined> {
    return this.persons.get(id);
  }

  async createCompatibility(insertCompatibility: InsertCompatibility): Promise<Compatibility> {
    const id = this.currentCompatibilityId++;
    const newCompatibility: Compatibility = { ...insertCompatibility, id };
    this.compatibilities.set(id, newCompatibility);
    return newCompatibility;
  }

  async getCompatibility(id: number): Promise<Compatibility | undefined> {
    return this.compatibilities.get(id);
  }

  async getCompatibilityByPersons(person1Id: number, person2Id: number): Promise<Compatibility | undefined> {
    return Array.from(this.compatibilities.values()).find(
      (comp) => 
        (comp.person1Id === person1Id && comp.person2Id === person2Id) || 
        (comp.person1Id === person2Id && comp.person2Id === person1Id)
    );
  }
}

export const storage = new MemStorage();
