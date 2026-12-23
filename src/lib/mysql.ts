import mysql, { type Pool } from "mysql2/promise";

/**
 * Server-side MySQL connection pool.
 *
 * These values must be configured in the hosting panel's Node.js environment.
 * Never expose them through NEXT_PUBLIC_* variables or client components.
 */
type MysqlGlobal = typeof globalThis & {
  aleynaMysqlPool?: Pool;
};

const globalWithMysql = globalThis as MysqlGlobal;

function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required MySQL environment variable: ${name}`);
  }
  return value;
}

function positiveIntegerEnv(name: string, fallback: number, max: number): number {
  const raw = process.env[name]?.trim();
  if (!raw) return fallback;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > max) {
    throw new Error(`${name} must be an integer between 1 and ${max}.`);
  }
  return value;
}

export function getMysqlPool(): Pool {
  if (globalWithMysql.aleynaMysqlPool) {
    return globalWithMysql.aleynaMysqlPool;
  }

  const pool = mysql.createPool({
    host: requiredEnv("MYSQL_HOST"),
    port: positiveIntegerEnv("MYSQL_PORT", 3306, 65535),
    user: requiredEnv("MYSQL_USER"),
    password: process.env.MYSQL_PASSWORD ?? "",
    database: requiredEnv("MYSQL_DATABASE"),
    waitForConnections: true,
    connectionLimit: positiveIntegerEnv("MYSQL_CONNECTION_LIMIT", 5, 20),
    maxIdle: 5,
    idleTimeout: 60_000,
    queueLimit: 0,
    charset: "utf8mb4",
    decimalNumbers: true,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
  });

  globalWithMysql.aleynaMysqlPool = pool;
  return pool;
}
