# Levarus Integrator

A powerful database connection manager with encryption, persistence, and beautiful UI.

## Features

- 🔒 **Secure**: AES-256 encrypted password storage
- 💾 **Persistent**: Connections saved forever in PostgreSQL
- ⚡ **Fast**: Cached table metadata for instant loading
- 🎨 **Beautiful**: Modern UI with smooth animations
- 📊 **Data Viewing**: Browse actual table rows
- 🔄 **Live Refresh**: Option to fetch fresh data
- 🗑️ **Easy Management**: Add and delete connections easily

## Tech Stack

**Backend:**
- Node.js + Express
- PostgreSQL
- Native crypto for encryption

**Frontend:**
- Angular 19
- TypeScript
- SCSS

## Quick Start

### Backend

```bash
cd server
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## Documentation

- [Implementation Summary](IMPLEMENTATION_SUMMARY.md)
- [Quick Start Guide](QUICK_START.md)
- [Testing Guide](TESTING_GUIDE.md)
- [CLI Tool](server/CLI_TOOL.md)

## API Endpoints

- `GET /api/connections` - List all connections
- `POST /api/connections` - Add new connection
- `GET /api/connections/:id/tables` - Get tables
- `GET /api/connections/:id/tables/:name/data` - Get table rows
- `DELETE /api/connections/:id` - Delete connection

## License

MIT
