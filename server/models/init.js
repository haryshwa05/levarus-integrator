const pool = require('../config/database');
const { seedSampleConnections } = require('./seed');

const initializeDatabase = async () => {
    try {
        await pool.query(`
      -- Create connections table to store database connection configurations
      CREATE TABLE IF NOT EXISTS connections (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        db_type VARCHAR(50) NOT NULL,
        host VARCHAR(255) NOT NULL,
        port INTEGER NOT NULL,
        database_name VARCHAR(255) NOT NULL,
        username VARCHAR(255) NOT NULL,
        password TEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'Connected',
        metrics JSONB,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      -- Create table to cache table metadata (for fast loading)
      CREATE TABLE IF NOT EXISTS connection_tables (
        id SERIAL PRIMARY KEY,
        connection_id INTEGER REFERENCES connections(id) ON DELETE CASCADE,
        schema_name VARCHAR(255) NOT NULL,
        table_name VARCHAR(255) NOT NULL,
        table_size VARCHAR(50),
        column_count INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      -- Create field_mappings table for field mapping functionality
      CREATE TABLE IF NOT EXISTS field_mappings (
        id SERIAL PRIMARY KEY,
        source_api VARCHAR(255) NOT NULL,
        connector VARCHAR(255) NOT NULL,
        source_field VARCHAR(255) NOT NULL,
        target_field VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        console.log("✓ Database tables initialized successfully");

        // Seed sample connections
        await seedSampleConnections();
    } catch (err) {
        console.error("Error initializing database:", err);
        throw err;
    }
};

module.exports = { initializeDatabase };
