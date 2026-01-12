# Database Connection Manager - Backend

## Project Structure

```
server/
├── config/
│   └── database.js          # Database connection configuration
├── controllers/
│   └── connectionsController.js  # Business logic for connections
├── routes/
│   └── connections.js       # API route definitions
├── models/
│   └── init.js             # Database initialization
├── index.js                # Main application entry point
├── db.js                   # Legacy file (can be removed)
└── .env                    # Environment variables
```

## Features

### Database Connections Management
- **Create Connection**: Add new database connections with automatic validation
- **Test Connectivity**: Automatically tests connection and retrieves metadata
- **Table Count**: Automatically counts tables in the connected database
- **Database Size**: Retrieves the actual size of the database
- **List Connections**: View all stored database connections
- **Delete Connection**: Remove database connections

## API Endpoints

### Connections
- `GET /api/connections` - Get all database connections
- `POST /api/connections` - Create a new database connection
- `DELETE /api/connections/:id` - Delete a database connection

### Request/Response Examples

#### Create Connection
```json
POST /api/connections
{
  "name": "Production PostgreSQL",
  "db_type": "postgresql",
  "host": "localhost",
  "port": 5432,
  "database_name": "mydb",
  "username": "postgres",
  "password": "password"
}
```

Response:
```json
{
  "message": "Connection added successfully",
  "connection": {
    "id": 1,
    "name": "Production PostgreSQL",
    "db_type": "postgresql",
    "host": "localhost",
    "port": 5432,
    "status": "Connected",
    "metrics": {
      "tables": 15,
      "size": "45.2 MB",
      "latency": 12,
      "uptime": "99.9%",
      "version": "v14.0"
    }
  }
}
```

## Environment Variables

Create a `.env` file in the server directory:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=your_database
```

## Running the Server

```bash
cd server
npm install
npm start
```

## Database Schema

### connections
- `id` - Serial primary key
- `name` - Connection name
- `db_type` - Database type (postgresql, mysql, etc.)
- `host` - Database host
- `port` - Database port
- `database_name` - Database name
- `username` - Database username
- `password` - Database password (encrypted in production)
- `status` - Connection status (Connected, Error, etc.)
- `metrics` - JSONB field containing table count, size, etc.
- `created_at` - Timestamp
- `updated_at` - Timestamp

## Notes

- The old sample tables (employees_internal, contractors_external, etc.) have been removed
- Temporary/test endpoints have been cleaned up
- The codebase now follows a proper MVC-like structure
- All connection credentials are validated before storage
- Database connectivity is tested before saving
