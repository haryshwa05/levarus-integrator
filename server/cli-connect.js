const { Pool } = require('pg');
const readline = require('readline');

// Create readline interface for user input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Function to ask a question and return a promise
function question(query) {
    return new Promise((resolve) => {
        rl.question(query, resolve);
    });
}

// Main function to connect to database and list tables
async function connectAndListTables() {
    console.log('\n╔════════════════════════════════════════════════╗');
    console.log('║   PostgreSQL Database Connection Tool         ║');
    console.log('╚════════════════════════════════════════════════╝\n');

    try {
        // Collect connection details
        const host = await question('Host (default: localhost): ') || 'localhost';
        const port = await question('Port (default: 5432): ') || '5432';
        const database = await question('Database Name: ');
        const username = await question('Username: ');

        // Hide password input (basic implementation)
        process.stdout.write('Password: ');
        const password = await new Promise((resolve) => {
            const stdin = process.stdin;
            stdin.setRawMode(true);
            stdin.resume();
            stdin.setEncoding('utf8');

            let password = '';
            stdin.on('data', (char) => {
                if (char === '\n' || char === '\r' || char === '\u0004') {
                    stdin.setRawMode(false);
                    stdin.pause();
                    process.stdout.write('\n');
                    resolve(password);
                } else if (char === '\u0003') {
                    process.exit();
                } else if (char === '\u007f') {
                    // Backspace
                    password = password.slice(0, -1);
                    process.stdout.write('\b \b');
                } else {
                    password += char;
                    process.stdout.write('*');
                }
            });
        });

        console.log('\n⏳ Connecting to database...\n');

        // Create connection pool
        const pool = new Pool({
            host: host,
            port: parseInt(port),
            database: database,
            user: username,
            password: password,
            connectionTimeoutMillis: 5000,
        });

        // Test connection
        const client = await pool.connect();
        console.log('✅ Connection successful!\n');

        // Get all tables from public schema
        const tablesQuery = `
      SELECT 
        schemaname,
        tablename,
        pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
      FROM pg_tables
      WHERE schemaname = 'public'
      ORDER BY tablename;
    `;

        const result = await client.query(tablesQuery);

        if (result.rows.length === 0) {
            console.log('⚠️  No tables found in the public schema.\n');
        } else {
            console.log('╔════════════════════════════════════════════════╗');
            console.log('║           Tables in Database                   ║');
            console.log('╚════════════════════════════════════════════════╝\n');

            console.log('┌─────┬──────────────────────────────┬────────────┐');
            console.log('│ No. │ Table Name                   │ Size       │');
            console.log('├─────┼──────────────────────────────┼────────────┤');

            result.rows.forEach((row, index) => {
                const num = String(index + 1).padStart(3, ' ');
                const tableName = row.tablename.padEnd(28, ' ');
                const size = row.size.padEnd(10, ' ');
                console.log(`│ ${num} │ ${tableName} │ ${size} │`);
            });

            console.log('└─────┴──────────────────────────────┴────────────┘\n');
            console.log(`📊 Total tables found: ${result.rows.length}\n`);

            // Get database size
            const sizeQuery = `SELECT pg_size_pretty(pg_database_size($1)) as size`;
            const sizeResult = await client.query(sizeQuery, [database]);
            console.log(`💾 Database size: ${sizeResult.rows[0].size}\n`);
        }

        // Cleanup
        client.release();
        await pool.end();

        console.log('✅ Connection closed.\n');

    } catch (error) {
        console.error('\n❌ Error:', error.message);

        if (error.code === 'ECONNREFUSED') {
            console.error('   → Could not connect to the database server.');
            console.error('   → Make sure PostgreSQL is running and accepting connections.\n');
        } else if (error.code === '28P01') {
            console.error('   → Authentication failed.');
            console.error('   → Please check your username and password.\n');
        } else if (error.code === '3D000') {
            console.error('   → Database does not exist.\n');
        } else {
            console.error('   → Please check your connection details and try again.\n');
        }
    } finally {
        rl.close();
    }
}

// Run the tool
connectAndListTables().catch(console.error);
