import { 
  type User, 
  type InsertUser, 
  type Ticket,
  type InsertTicket,
  type Microtask,
  type InsertMicrotask,
  type JIRATicket,
  type TicketListItem,
  type MicroTask
} from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Ticket methods
  getAllTickets(): Promise<TicketListItem[]>;
  getTicket(key: string): Promise<JIRATicket | undefined>;
  getFocusedTicket(): Promise<JIRATicket | undefined>;
  createTicket(ticket: InsertTicket): Promise<Ticket>;
  updateTicket(key: string, updates: Partial<InsertTicket>): Promise<Ticket | undefined>;
  setFocusedTicket(key: string): Promise<void>;
  
  // Microtask methods
  getMicrotasksByTicket(ticketKey: string): Promise<MicroTask[]>;
  createMicrotask(microtask: InsertMicrotask): Promise<Microtask>;
  updateMicrotask(id: string, updates: Partial<InsertMicrotask>): Promise<Microtask | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private tickets: Map<string, Ticket>;
  private microtasks: Map<string, Microtask>;

  constructor() {
    this.users = new Map();
    this.tickets = new Map();
    this.microtasks = new Map();
    this.initializeWithMockData();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Ticket methods
  async getAllTickets(): Promise<TicketListItem[]> {
    const tickets = Array.from(this.tickets.values());
    return tickets.map(ticket => ({
      key: ticket.key,
      title: ticket.title,
      priority: ticket.priority as any,
      type: ticket.type as any,
      parent: ticket.parent || undefined,
      assignee: ticket.assignee,
      status: ticket.status as any,
      estimate: ticket.estimate || undefined,
      score: ticket.score,
      scoreFactors: ticket.scoreFactors as any,
      isFocused: ticket.isFocused || false
    }));
  }

  async getTicket(key: string): Promise<JIRATicket | undefined> {
    const ticket = Array.from(this.tickets.values()).find(t => t.key === key);
    if (!ticket) return undefined;
    
    const microtasks = await this.getMicrotasksByTicket(key);
    
    return {
      key: ticket.key,
      title: ticket.title,
      description: ticket.description || '',
      priority: ticket.priority as any,
      type: ticket.type as any,
      dueDate: ticket.dueDate || undefined,
      estimate: ticket.estimate || undefined,
      microTasks: microtasks,
      whySelected: ticket.whySelected || '',
      score: ticket.score,
      scoreFactors: ticket.scoreFactors as any
    };
  }

  async getFocusedTicket(): Promise<JIRATicket | undefined> {
    const focusedTicket = Array.from(this.tickets.values()).find(t => t.isFocused);
    if (!focusedTicket) return undefined;
    return this.getTicket(focusedTicket.key);
  }

  async createTicket(insertTicket: InsertTicket): Promise<Ticket> {
    const id = randomUUID();
    const now = new Date();
    const ticket: Ticket = { 
      ...insertTicket,
      description: insertTicket.description || null,
      parent: insertTicket.parent || null,
      estimate: insertTicket.estimate || null,
      dueDate: insertTicket.dueDate || null,
      id, 
      createdAt: now, 
      updatedAt: now 
    };
    this.tickets.set(id, ticket);
    return ticket;
  }

  async updateTicket(key: string, updates: Partial<InsertTicket>): Promise<Ticket | undefined> {
    const ticket = Array.from(this.tickets.values()).find(t => t.key === key);
    if (!ticket) return undefined;
    
    const updatedTicket = { ...ticket, ...updates, updatedAt: new Date() };
    this.tickets.set(ticket.id, updatedTicket);
    return updatedTicket;
  }

  async setFocusedTicket(key: string): Promise<void> {
    // Clear all focused tickets
    Array.from(this.tickets.entries()).forEach(([id, ticket]) => {
      if (ticket.isFocused) {
        this.tickets.set(id, { ...ticket, isFocused: false });
      }
    });
    
    // Set the new focused ticket
    const ticket = Array.from(this.tickets.values()).find(t => t.key === key);
    if (ticket) {
      this.tickets.set(ticket.id, { ...ticket, isFocused: true });
    }
  }

  // Microtask methods
  async getMicrotasksByTicket(ticketKey: string): Promise<MicroTask[]> {
    const ticket = Array.from(this.tickets.values()).find(t => t.key === ticketKey);
    if (!ticket) return [];
    
    const microtasks = Array.from(this.microtasks.values())
      .filter(mt => mt.ticketId === ticket.id)
      .sort((a, b) => a.order - b.order);
    
    return microtasks.map(mt => ({
      id: mt.id,
      title: mt.title,
      description: mt.description || '',
      timeEstimate: mt.timeEstimate,
      completed: mt.completed || false
    }));
  }

  async createMicrotask(insertMicrotask: InsertMicrotask): Promise<Microtask> {
    const id = randomUUID();
    const now = new Date();
    const microtask: Microtask = { 
      ...insertMicrotask,
      description: insertMicrotask.description || null,
      completed: insertMicrotask.completed || false,
      id, 
      createdAt: now 
    };
    this.microtasks.set(id, microtask);
    return microtask;
  }

  async updateMicrotask(id: string, updates: Partial<InsertMicrotask>): Promise<Microtask | undefined> {
    const microtask = this.microtasks.get(id);
    if (!microtask) return undefined;
    
    const updatedMicrotask = { ...microtask, ...updates };
    this.microtasks.set(id, updatedMicrotask);
    return updatedMicrotask;
  }

  private initializeWithMockData() {
    // This will be populated with realistic mock data in the next step
  }
}

export const storage = new MemStorage();
