import { pgTable, text, timestamp, integer, boolean, jsonb, numeric, uuid, pgEnum } from 'drizzle-orm/pg-core';

export const tierEnum = pgEnum('tier', ['free', 'bronze', 'silver', 'gold', 'diamond']);

export const wallets = pgTable('wallets', {
  id: uuid('id').defaultRandom().primaryKey(),
  pubkey: text('pubkey').notNull().unique(),
  tier: tierEnum('tier').notNull().default('free'),
  displayName: text('display_name'),
  avatarUrl: text('avatar_url'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const walletSessions = pgTable('wallet_sessions', {
  id: uuid('id').defaultRandom().primaryKey(),
  walletId: uuid('wallet_id').references(() => wallets.id, { onDelete: 'cascade' }),
  nonce: text('nonce').notNull().unique(),
  message: text('message').notNull(),
  issuedAt: timestamp('issued_at').defaultNow().notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  verified: boolean('verified').default(false).notNull(),
});

export const usageRecords = pgTable('usage_records', {
  id: uuid('id').defaultRandom().primaryKey(),
  walletId: uuid('wallet_id').references(() => wallets.id, { onDelete: 'cascade' }).notNull(),
  model: text('model').notNull(),
  inputTokens: integer('input_tokens').notNull().default(0),
  outputTokens: integer('output_tokens').notNull().default(0),
  costLamports: numeric('cost_lamports').notNull().default('0'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const billingRecords = pgTable('billing_records', {
  id: uuid('id').defaultRandom().primaryKey(),
  walletId: uuid('wallet_id').references(() => wallets.id, { onDelete: 'cascade' }).notNull(),
  txSignature: text('tx_signature').unique(),
  amountLamports: numeric('amount_lamports').notNull(),
  type: text('type').notNull(), // 'subscription' | 'usage' | 'topup'
  status: text('status').notNull().default('pending'), // 'pending' | 'confirmed' | 'failed'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const stakingRecords = pgTable('staking_records', {
  id: uuid('id').defaultRandom().primaryKey(),
  walletId: uuid('wallet_id').references(() => wallets.id, { onDelete: 'cascade' }).notNull(),
  stakeAccount: text('stake_account').notNull(),
  amountLamports: numeric('amount_lamports').notNull(),
  validator: text('validator').notNull(),
  status: text('status').notNull().default('active'), // 'active' | 'deactivating' | 'withdrawn'
  stakedAt: timestamp('staked_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const apiKeys = pgTable('api_keys', {
  id: uuid('id').defaultRandom().primaryKey(),
  walletId: uuid('wallet_id').references(() => wallets.id, { onDelete: 'cascade' }).notNull(),
  keyHash: text('key_hash').notNull().unique(),
  label: text('label').notNull(),
  lastUsedAt: timestamp('last_used_at'),
  expiresAt: timestamp('expires_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  revoked: boolean('revoked').default(false).notNull(),
});

export const mcpTools = pgTable('mcp_tools', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull().unique(),
  description: text('description').notNull(),
  category: text('category').notNull(),
  inputSchema: jsonb('input_schema').notNull(),
  endpoint: text('endpoint').notNull(),
  enabled: boolean('enabled').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const blinks = pgTable('blinks', {
  id: uuid('id').defaultRandom().primaryKey(),
  walletId: uuid('wallet_id').references(() => wallets.id, { onDelete: 'cascade' }).notNull(),
  type: text('type').notNull(), // 'swap' | 'transfer' | 'stake' | 'nft'
  payload: jsonb('payload').notNull(),
  txSignature: text('tx_signature'),
  status: text('status').notNull().default('pending'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const auditLogs = pgTable('audit_logs', {
  id: uuid('id').defaultRandom().primaryKey(),
  walletId: uuid('wallet_id').references(() => wallets.id, { onDelete: 'set null' }),
  action: text('action').notNull(),
  resource: text('resource').notNull(),
  metadata: jsonb('metadata'),
  ip: text('ip'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const platformStats = pgTable('platform_stats', {
  id: uuid('id').defaultRandom().primaryKey(),
  metric: text('metric').notNull(),
  value: numeric('value').notNull(),
  period: text('period').notNull(), // 'hourly' | 'daily' | 'weekly'
  recordedAt: timestamp('recorded_at').defaultNow().notNull(),
});
