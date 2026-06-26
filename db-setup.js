require('dotenv').config({ path: '.env.local' });
const { Client } = require('pg');

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

async function setup() {
  try {
    await client.connect();
    console.log('Connected to Neon!');

    // Create MenuItem table
    await client.query(`
      CREATE TABLE IF NOT EXISTS "MenuItem" (
        "id" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "description" TEXT NOT NULL,
        "price" DOUBLE PRECISION NOT NULL,
        "protein" INTEGER NOT NULL,
        "calories" INTEGER NOT NULL,
        "carbs" INTEGER NOT NULL,
        "category" TEXT NOT NULL,
        "isPopular" BOOLEAN NOT NULL DEFAULT false,
        "isAvailable" BOOLEAN NOT NULL DEFAULT true,
        "imageUrl" TEXT,
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "MenuItem_pkey" PRIMARY KEY ("id")
      );
    `);
    console.log('MenuItem table created.');

    // Create ContactMessage table
    await client.query(`
      CREATE TABLE IF NOT EXISTS "ContactMessage" (
        "id" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "email" TEXT NOT NULL,
        "phone" TEXT NOT NULL,
        "message" TEXT NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'new',
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "ContactMessage_pkey" PRIMARY KEY ("id")
      );
    `);
    console.log('ContactMessage table created.');

    // Create Subscriber table
    await client.query(`
      CREATE TABLE IF NOT EXISTS "Subscriber" (
        "id" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "phone" TEXT NOT NULL,
        "address" TEXT NOT NULL,
        "planTier" TEXT NOT NULL,
        "timePref" TEXT NOT NULL DEFAULT 'Anytime',
        "status" TEXT NOT NULL DEFAULT 'pending',
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "Subscriber_pkey" PRIMARY KEY ("id")
      );
    `);
    console.log('Subscriber table created.');

    console.log('Database setup complete!');
  } catch (error) {
    console.error('Setup error:', error);
  } finally {
    await client.end();
  }
}

setup();
