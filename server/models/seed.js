const pool = require('../config/database');

/**
 * Seed sample database connections for testing
 */
const seedSampleConnections = async () => {
    try {
        // Check if connections already exist
        const existing = await pool.query('SELECT COUNT(*) FROM connections');

        if (parseInt(existing.rows[0].count) > 0) {
            console.log('Sample connections already exist, skipping seed...');
            return;
        }

        const sampleConnections = [
            {
                name: 'Production PostgreSQL',
                db_type: 'postgresql',
                host: 'prod-db-01.internal',
                port: 5432,
                database_name: 'production_db',
                username: 'prod_user',
                password: 'encrypted_password',
                status: 'Connected',
                metrics: {
                    tables: 45,
                    size: '2.3 GB',
                    latency: 8,
                    uptime: '99.98%',
                    version: 'v14.5'
                }
            },
            {
                name: 'Analytics MySQL',
                db_type: 'mysql',
                host: 'analytics.internal',
                port: 3306,
                database_name: 'analytics',
                username: 'analytics_user',
                password: 'encrypted_password',
                status: 'Connected',
                metrics: {
                    tables: 28,
                    size: '1.8 GB',
                    latency: 12,
                    uptime: '99.95%',
                    version: 'v8.0'
                }
            },
            {
                name: 'Cache Redis',
                db_type: 'redis',
                host: 'cache-01.internal',
                port: 6379,
                database_name: 'cache_db',
                username: 'redis_user',
                password: 'encrypted_password',
                status: 'Connected',
                metrics: {
                    tables: 0,
                    size: '512 MB',
                    latency: 2,
                    uptime: '99.99%',
                    version: 'v7.0'
                }
            },
            {
                name: 'Development PostgreSQL',
                db_type: 'postgresql',
                host: 'localhost',
                port: 5432,
                database_name: 'levarustest',
                username: 'postgres',
                password: 'postgres',
                status: 'Connected',
                metrics: {
                    tables: 12,
                    size: '156 MB',
                    latency: 5,
                    uptime: '99.90%',
                    version: 'v14.0'
                }
            },
            {
                name: 'Staging MongoDB',
                db_type: 'mongodb',
                host: 'staging-mongo.internal',
                port: 27017,
                database_name: 'staging_app',
                username: 'mongo_user',
                password: 'encrypted_password',
                status: 'Maintenance',
                metrics: {
                    tables: 18,
                    size: '890 MB',
                    latency: 15,
                    uptime: '99.85%',
                    version: 'v6.0'
                }
            },
            {
                name: 'Backup PostgreSQL',
                db_type: 'postgresql',
                host: 'backup-db.internal',
                port: 5432,
                database_name: 'backup_db',
                username: 'backup_user',
                password: 'encrypted_password',
                status: 'Error',
                metrics: {
                    tables: 42,
                    size: '3.1 GB',
                    latency: 45,
                    uptime: '98.50%',
                    version: 'v13.8'
                }
            }
        ];

        for (const conn of sampleConnections) {
            await pool.query(
                `INSERT INTO connections (name, db_type, host, port, database_name, username, password, status, metrics)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
                [
                    conn.name,
                    conn.db_type,
                    conn.host,
                    conn.port,
                    conn.database_name,
                    conn.username,
                    conn.password,
                    conn.status,
                    JSON.stringify(conn.metrics)
                ]
            );
        }

        console.log('✓ Sample connections seeded successfully');
    } catch (err) {
        console.error('Error seeding sample connections:', err);
    }
};

module.exports = { seedSampleConnections };
