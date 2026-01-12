# PostgreSQL CLI Connection Tool

## Quick Start

Run the interactive CLI tool to connect to your PostgreSQL database:

```bash
cd server
npm run connect
```

## What It Does

The tool will prompt you for:
1. **Host** (default: localhost)
2. **Port** (default: 5432)
3. **Database Name**
4. **Username**
5. **Password** (hidden input with asterisks)

After successful connection, it displays:
- ✅ Connection status
- 📋 All tables in the database (formatted table)
- 📊 Table sizes
- 💾 Total database size

## Example Session

```
╔════════════════════════════════════════════════╗
║   PostgreSQL Database Connection Tool         ║
╚════════════════════════════════════════════════╝

Host (default: localhost): localhost
Port (default: 5432): 5432
Database Name: levarustest
Username: postgres
Password: ********

⏳ Connecting to database...

✅ Connection successful!

╔════════════════════════════════════════════════╗
║           Tables in Database                   ║
╚════════════════════════════════════════════════╝

┌─────┬──────────────────────────────┬────────────┐
│ No. │ Table Name                   │ Size       │
├─────┼──────────────────────────────┼────────────┤
│   1 │ casts                        │ 8192 bytes │
│   2 │ catalogs                     │ 8192 bytes │
│   3 │ event_triggers               │ 8192 bytes │
│   4 │ extensions                   │ 8192 bytes │
└─────┴──────────────────────────────┴────────────┘

📊 Total tables found: 4

💾 Database size: 8473 kB

✅ Connection closed.
```

## Error Handling

The tool provides helpful error messages:

- **Connection refused**: PostgreSQL server not running
- **Authentication failed**: Wrong username/password
- **Database not found**: Database doesn't exist
- **Other errors**: Detailed error messages

## Features

- 🔒 **Secure password input** (hidden with asterisks)
- 📊 **Beautiful table formatting**
- 💾 **Size information** for each table and database
- ✅ **Clear status messages**
- ❌ **Helpful error messages**
- 🎨 **Color-coded output** (using emojis and box-drawing characters)

## Use Cases

- Quickly verify database connection
- Check what tables exist in a database
- View table sizes
- Test database credentials
- Explore database structure without GUI tools
