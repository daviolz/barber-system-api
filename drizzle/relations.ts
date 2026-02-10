import { relations } from "drizzle-orm/relations";
import { users, barbers, clients, appointments, orders, services, transactions } from "./schema";

export const barbersRelations = relations(barbers, ({one, many}) => ({
	user: one(users, {
		fields: [barbers.userId],
		references: [users.id]
	}),
	appointments: many(appointments),
	orders: many(orders),
}));

export const usersRelations = relations(users, ({many}) => ({
	barbers: many(barbers),
	clients: many(clients),
}));

export const clientsRelations = relations(clients, ({one, many}) => ({
	user: one(users, {
		fields: [clients.userId],
		references: [users.id]
	}),
	orders: many(orders),
}));

export const appointmentsRelations = relations(appointments, ({one}) => ({
	barber: one(barbers, {
		fields: [appointments.barberId],
		references: [barbers.id]
	}),
}));

export const ordersRelations = relations(orders, ({one, many}) => ({
	client: one(clients, {
		fields: [orders.clientId],
		references: [clients.id]
	}),
	barber: one(barbers, {
		fields: [orders.barberId],
		references: [barbers.id]
	}),
	service: one(services, {
		fields: [orders.serviceId],
		references: [services.id]
	}),
	transactions: many(transactions),
}));

export const servicesRelations = relations(services, ({many}) => ({
	orders: many(orders),
}));

export const transactionsRelations = relations(transactions, ({one}) => ({
	order: one(orders, {
		fields: [transactions.orderId],
		references: [orders.id]
	}),
}));