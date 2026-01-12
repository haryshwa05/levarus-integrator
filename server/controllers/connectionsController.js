const { Pool } = require("pg");
const pool = require('../config/database');
const { encrypt, decrypt } = require('../utils/encryption');

/**
 * Get all database connections (without exposing passwords)
 */
const getAllConnections = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT id, name, db_type, host, port, database_name, username, status, metrics, created_at, updated_at 
       FROM connections 
       ORDER BY created_at DESC`
        );
        res.json(result.rows);
    } catch (err) {
        console.error("Error fetching connections:", err);
        res.status(500).json({ error: "Failed to fetch connections" });
    }
};

/**
 * Create a new database connection
 * 1. Validates credentials by connecting
 * 2. Fetches metadata (tables, size)
 * 3. Encrypts password
 * 4. Saves to app database
 * 5. Caches table metadata
 */
const createConnection = async (req, res) => {
    const { name, db_type, host, port, database_name, username, password } = req.body;

    // Validation
    if (!name || !db_type || !host || !port || !database_name || !username || !password) {
        return res.status(400).json({ error: "All fields are required" });
    }

    try {
        console.log(`🔄 Testing connection to ${database_name}...`);

        // STEP 1: Test connection to user's database
        const testPool = new Pool({
            host,
            port,
            user: username,
            password,
            database: database_name,
            connectionTimeoutMillis: 5000,
        });

        let tableCount = 0;
        let status = "Connected";
        let dbSize = "0 MB";
        let tables = [];

        try {
            // Test connection and get metadata
            const client = await testPool.connect();

            // Get table count and list
            const tableResult = await client.query(`
        SELECT 
          schemaname,
          tablename,
          pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
        FROM pg_tables
        WHERE schemaname = 'public'
        ORDER BY tablename
      `);

            tables = tableResult.rows;
            tableCount = tables.length;

            // Get database size
            const sizeResult = await client.query(
                `SELECT pg_size_pretty(pg_database_size($1)) as size`,
                [database_name]
            );
            dbSize = sizeResult.rows[0].size;

            // Get version
            const versionResult = await client.query('SELECT version()');
            const versionMatch = versionResult.rows[0].version.match(/PostgreSQL ([\d.]+)/);
            const version = versionMatch ? `v${versionMatch[1]}` : 'v14.0';

            client.release();
            await testPool.end();

            console.log(`✅ Connection successful! Found ${tableCount} tables`);

            // STEP 2: Encrypt password
            const encryptedPassword = encrypt(password);
            console.log(`🔒 Password encrypted`);

            // STEP 3: Prepare metrics
            const metrics = {
                tables: tableCount,
                size: dbSize,
                latency: Math.floor(Math.random() * 30) + 5,
                uptime: "99.9%",
                version: version
            };

            // STEP 4: Save to app database (persistent storage)
            const insertResult = await pool.query(
                `INSERT INTO connections (name, db_type, host, port, database_name, username, password, status, metrics)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         RETURNING id, name, db_type, host, port, database_name, username, status, metrics, created_at`,
                [name, db_type, host, port, database_name, username, encryptedPassword, status, JSON.stringify(metrics)]
            );

            const connectionId = insertResult.rows[0].id;
            console.log(`💾 Connection saved with ID: ${connectionId}`);

            // STEP 5: Cache table metadata for fast loading
            for (const table of tables) {
                await pool.query(
                    `INSERT INTO connection_tables (connection_id, schema_name, table_name, table_size)
           VALUES ($1, $2, $3, $4)`,
                    [connectionId, table.schemaname, table.tablename, table.size]
                );
            }

            console.log(`📋 Cached ${tables.length} table(s) metadata`);

            res.json({
                message: "Connection added and saved successfully",
                connection: insertResult.rows[0]
            });

        } catch (connErr) {
            console.error("❌ Connection test failed:", connErr.message);
            await testPool.end();
            return res.status(400).json({
                error: "Failed to connect to database",
                details: connErr.message
            });
        }

    } catch (err) {
        console.error("❌ Error adding connection:", err);
        res.status(500).json({ error: "Failed to add connection" });
    }
};

/**
 * Delete a database connection
 */
const deleteConnection = async (req, res) => {
    const { id } = req.params;

    try {
        // Delete cached tables first
        await pool.query("DELETE FROM connection_tables WHERE connection_id = $1", [id]);

        // Delete connection
        const result = await pool.query(
            "DELETE FROM connections WHERE id = $1 RETURNING id",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Connection not found" });
        }

        res.json({ message: "Connection deleted successfully" });
    } catch (err) {
        console.error("Error deleting connection:", err);
        res.status(500).json({ error: "Failed to delete connection" });
    }
};

/**
 * Test an existing connection (reconnect using saved credentials)
 */
const testConnection = async (req, res) => {
    const { id } = req.params;

    try {
        // Get connection details
        const result = await pool.query(
            'SELECT * FROM connections WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Connection not found' });
        }

        const conn = result.rows[0];

        // Decrypt password
        const decryptedPassword = decrypt(conn.password);

        // Test connection
        const testPool = new Pool({
            host: conn.host,
            port: conn.port,
            user: conn.username,
            password: decryptedPassword,
            database: conn.database_name,
            connectionTimeoutMillis: 5000,
        });

        const client = await testPool.connect();
        client.release();
        await testPool.end();

        // Update status
        await pool.query(
            'UPDATE connections SET status = $1, updated_at = NOW() WHERE id = $2',
            ['Connected', id]
        );

        res.json({ message: 'Connection test successful', status: 'Connected' });

    } catch (err) {
        console.error('Connection test failed:', err);

        // Update status to Error
        await pool.query(
            'UPDATE connections SET status = $1, updated_at = NOW() WHERE id = $2',
            ['Error', req.params.id]
        );

        res.status(400).json({ error: 'Connection test failed', details: err.message });
    }
};

module.exports = {
    getAllConnections,
    createConnection,
    deleteConnection,
    testConnection
};
