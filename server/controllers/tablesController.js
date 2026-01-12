const { Pool } = require("pg");
const pool = require('../config/database');
const { decrypt } = require('../utils/encryption');

/**
 * Get all tables for a specific database connection
 * Option A: Read from cached metadata (fast)
 * Option B: Reconnect live (accurate, use ?refresh=true)
 */
const getTablesForConnection = async (req, res) => {
    const { id } = req.params;
    const refresh = req.query.refresh === 'true';

    try {
        // Get connection details
        const connResult = await pool.query(
            'SELECT * FROM connections WHERE id = $1',
            [id]
        );

        if (connResult.rows.length === 0) {
            return res.status(404).json({ error: 'Connection not found' });
        }

        const conn = connResult.rows[0];

        // Option A: Return cached tables (fast)
        if (!refresh) {
            const cachedTables = await pool.query(
                `SELECT schema_name as schemaname, table_name as tablename, table_size as size, column_count
         FROM connection_tables
         WHERE connection_id = $1
         ORDER BY table_name`,
                [id]
            );

            return res.json({
                connection: {
                    id: conn.id,
                    name: conn.name,
                    db_type: conn.db_type
                },
                tables: cachedTables.rows,
                cached: true
            });
        }

        // Option B: Reconnect and fetch live data
        const decryptedPassword = decrypt(conn.password);

        const targetPool = new Pool({
            host: conn.host,
            port: conn.port,
            user: conn.username,
            password: decryptedPassword,
            database: conn.database_name,
            connectionTimeoutMillis: 5000,
        });

        try {
            const client = await targetPool.connect();

            const tablesResult = await client.query(`
        SELECT 
          schemaname,
          tablename,
          pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size,
          (SELECT COUNT(*) FROM information_schema.columns 
           WHERE table_schema = schemaname AND table_name = tablename) AS column_count
        FROM pg_tables
        WHERE schemaname = 'public'
        ORDER BY tablename;
      `);

            client.release();
            await targetPool.end();

            // Update cache
            await pool.query('DELETE FROM connection_tables WHERE connection_id = $1', [id]);

            for (const table of tablesResult.rows) {
                await pool.query(
                    `INSERT INTO connection_tables (connection_id, schema_name, table_name, table_size, column_count)
           VALUES ($1, $2, $3, $4, $5)`,
                    [id, table.schemaname, table.tablename, table.size, table.column_count]
                );
            }

            res.json({
                connection: {
                    id: conn.id,
                    name: conn.name,
                    db_type: conn.db_type
                },
                tables: tablesResult.rows,
                cached: false
            });

        } catch (err) {
            console.error('Error querying target database:', err);
            await targetPool.end();
            res.status(500).json({ error: 'Failed to query database tables' });
        }
    } catch (err) {
        console.error('Error fetching tables:', err);
        res.status(500).json({ error: 'Failed to fetch tables' });
    }
};

/**
 * Get table data (rows) from a specific table
 */
const getTableData = async (req, res) => {
    const { id, tableName } = req.params;
    const limit = parseInt(req.query.limit) || 100;
    const offset = parseInt(req.query.offset) || 0;

    try {
        // Get connection details
        const connResult = await pool.query(
            'SELECT * FROM connections WHERE id = $1',
            [id]
        );

        if (connResult.rows.length === 0) {
            return res.status(404).json({ error: 'Connection not found' });
        }

        const conn = connResult.rows[0];
        const decryptedPassword = decrypt(conn.password);

        // Connect to target database
        const targetPool = new Pool({
            host: conn.host,
            port: conn.port,
            user: conn.username,
            password: decryptedPassword,
            database: conn.database_name,
            connectionTimeoutMillis: 5000,
        });

        try {
            const client = await targetPool.connect();

            // Get column information
            const columnsResult = await client.query(`
        SELECT column_name, data_type, is_nullable
        FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = $1
        ORDER BY ordinal_position
      `, [tableName]);

            const columns = columnsResult.rows;

            // Get total row count
            const countResult = await client.query(`SELECT COUNT(*) as total FROM "${tableName}"`);
            const totalRows = parseInt(countResult.rows[0].total);

            // Get table data with pagination
            const dataResult = await client.query(
                `SELECT * FROM "${tableName}" LIMIT $1 OFFSET $2`,
                [limit, offset]
            );

            client.release();
            await targetPool.end();

            res.json({
                table: tableName,
                columns: columns,
                rows: dataResult.rows,
                pagination: {
                    total: totalRows,
                    limit: limit,
                    offset: offset,
                    hasMore: offset + limit < totalRows
                }
            });

        } catch (err) {
            console.error('Error querying table data:', err);
            await targetPool.end();
            res.status(500).json({ error: 'Failed to query table data', details: err.message });
        }

    } catch (err) {
        console.error('Error fetching table data:', err);
        res.status(500).json({ error: 'Failed to fetch table data' });
    }
};

module.exports = {
    getTablesForConnection,
    getTableData
};
