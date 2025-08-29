import {
  users,
  properties,
  bookings,
  reviews,
  type User,
  type UpsertUser,
  type Property,
  type InsertProperty,
  type Booking,
  type InsertBooking,
  type Review,
  type InsertReview,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gte, ilike, or, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserStripeInfo(userId: string, customerId: string, subscriptionId?: string): Promise<User>;
  
  // Property operations
  getProperties(search?: string, filters?: any): Promise<Property[]>;
  getProperty(id: string): Promise<Property | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  updateProperty(id: string, property: Partial<InsertProperty>): Promise<Property>;
  getUserProperties(hostId: string): Promise<Property[]>;
  
  // Booking operations
  getBookings(userId: string): Promise<Booking[]>;
  getBooking(id: string): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBooking(id: string, updates: Partial<Booking>): Promise<Booking>;
  getPropertyBookings(propertyId: string): Promise<Booking[]>;
  
  // Review operations
  getPropertyReviews(propertyId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  getUserReviews(userId: string): Promise<Review[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserStripeInfo(userId: string, customerId: string, subscriptionId?: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        stripeCustomerId: customerId,
        stripeSubscriptionId: subscriptionId,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  // Property operations
  async getProperties(search?: string, filters?: any): Promise<Property[]> {
    let whereConditions = [eq(properties.isActive, true)];
    
    if (search) {
      whereConditions.push(
        or(
          ilike(properties.title, `%${search}%`),
          ilike(properties.location, `%${search}%`),
          ilike(properties.city, `%${search}%`)
        )!
      );
    }

    if (filters?.propertyType) {
      whereConditions.push(eq(properties.propertyType, filters.propertyType));
    }

    if (filters?.roomType) {
      whereConditions.push(eq(properties.roomType, filters.roomType));
    }

    if (filters?.maxPrice) {
      whereConditions.push(gte(properties.pricePerMonth, filters.maxPrice));
    }

    return await db
      .select()
      .from(properties)
      .where(and(...whereConditions))
      .orderBy(desc(properties.rating));
  }

  async getProperty(id: string): Promise<Property | undefined> {
    const [property] = await db.select().from(properties).where(eq(properties.id, id));
    return property;
  }

  async createProperty(property: InsertProperty): Promise<Property> {
    const [newProperty] = await db
      .insert(properties)
      .values({
        ...property,
        availableSpots: property.capacity,
      })
      .returning();
    return newProperty;
  }

  async updateProperty(id: string, property: Partial<InsertProperty>): Promise<Property> {
    const [updatedProperty] = await db
      .update(properties)
      .set({ ...property, updatedAt: new Date() })
      .where(eq(properties.id, id))
      .returning();
    return updatedProperty;
  }

  async getUserProperties(hostId: string): Promise<Property[]> {
    return await db.select().from(properties).where(eq(properties.hostId, hostId));
  }

  // Booking operations
  async getBookings(userId: string): Promise<Booking[]> {
    return await db.select().from(bookings).where(eq(bookings.userId, userId));
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking;
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [newBooking] = await db.insert(bookings).values(booking).returning();
    
    // Update available spots
    await db
      .update(properties)
      .set({
        availableSpots: sql`${properties.availableSpots} - 1`,
        updatedAt: new Date(),
      })
      .where(eq(properties.id, booking.propertyId));
    
    return newBooking;
  }

  async updateBooking(id: string, updates: Partial<Booking>): Promise<Booking> {
    const [updatedBooking] = await db
      .update(bookings)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(bookings.id, id))
      .returning();
    return updatedBooking;
  }

  async getPropertyBookings(propertyId: string): Promise<Booking[]> {
    return await db.select().from(bookings).where(eq(bookings.propertyId, propertyId));
  }

  // Review operations
  async getPropertyReviews(propertyId: string): Promise<Review[]> {
    return await db.select().from(reviews).where(eq(reviews.propertyId, propertyId));
  }

  async createReview(review: InsertReview): Promise<Review> {
    const [newReview] = await db.insert(reviews).values(review).returning();
    
    // Update property rating
    const [avgRating] = await db
      .select({ avg: sql<number>`AVG(${reviews.rating})`, count: sql<number>`COUNT(*)` })
      .from(reviews)
      .where(eq(reviews.propertyId, review.propertyId));
    
    await db
      .update(properties)
      .set({
        rating: avgRating.avg.toString(),
        reviewCount: avgRating.count,
        updatedAt: new Date(),
      })
      .where(eq(properties.id, review.propertyId));
    
    return newReview;
  }

  async getUserReviews(userId: string): Promise<Review[]> {
    return await db.select().from(reviews).where(eq(reviews.userId, userId));
  }
}

export const storage = new DatabaseStorage();
