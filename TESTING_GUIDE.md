# Testing Guide

## How to Test the Database Connection Manager

### 1. Start the Backend Server

```bash
cd server
npm start
```

You should see:
```
✓ Database tables initialized successfully
✓ Sample connections seeded successfully
Server running on port 5000
```

### 2. Start the Frontend

```bash
cd frontend
npm start
```

The Angular app will start on `http://localhost:4200`

### 3. Test the Connected Databases Page

1. Navigate to **Connector Definition** from the sidebar
2. You should see **6 sample database connections** displayed in cards
3. Each card shows:
   - Database name and type
   - Connection status (Connected/Error/Maintenance)
   - Metrics: Tables count, Size, Latency, Uptime, Version
   - Host information

### 4. Test Adding a New Database Connection

1. Click **"Connect New"** button
2. Select a database type (e.g., PostgreSQL)
3. Fill in connection details:
   - **Host**: `localhost`
   - **Port**: `5432`
   - **Database Name**: `levarustest` (your test database)
   - **Username**: `postgres`
   - **Password**: your password
4. Click **Connect**
5. The system will:
   - Test the connection
   - Count the tables automatically
   - Get the database size
   - Save the connection
   - Display it in the list

### 5. Test the Field Definition (Database Explorer) Page

1. Navigate to **Field Definition** from the sidebar
2. You should see:
   - Header with connection count
   - Database connection dropdown
3. Click the dropdown to see all your connections
4. Select a connection (e.g., "Development PostgreSQL")
5. The page will automatically load and display:
   - All tables from that database
   - Table names, schemas, column counts, and sizes
   - Beautiful card layout with hover effects
6. Use the search box to filter tables
7. Click on a table card to select it

### 6. Verify the API Endpoints

You can test the API directly using curl or Postman:

#### Get all connections:
```bash
curl http://localhost:5000/api/connections
```

#### Add a new connection:
```bash
curl -X POST http://localhost:5000/api/connections \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Test DB",
    "db_type": "postgresql",
    "host": "localhost",
    "port": 5432,
    "database_name": "levarustest",
    "username": "postgres",
    "password": "your_password"
  }'
```

#### Get tables for a connection (replace :id with actual connection id):
```bash
curl http://localhost:5000/api/connections/1/tables
```

### 7. Expected Results

✅ **Connected Databases Page:**
- Shows 6 sample connections initially
- Displays real metrics (table count, size) for new connections
- Cards have smooth animations and hover effects
- Status indicators show connection health

✅ **Field Definition Page:**
- Dropdown shows all database connections
- Selecting a connection loads its tables
- Tables display in a beautiful grid
- Search/filter works smoothly
- Loading states and animations are smooth

### Troubleshooting

**Issue**: No sample connections showing
- **Solution**: Check that the backend started successfully and seeded the data

**Issue**: Can't connect to database
- **Solution**: Verify your PostgreSQL credentials in the connection form

**Issue**: Tables not loading
- **Solution**: Ensure the selected database has tables in the 'public' schema

**Issue**: CORS errors
- **Solution**: Backend has CORS enabled by default, but verify it's running on port 5000

### What's Impressive About This Implementation

1. **Automatic Table Detection**: When you add a database, it automatically counts tables
2. **Real-time Metrics**: Shows actual database size and table information
3. **Beautiful UI**: Modern, gradient-based design with smooth animations
4. **Smart Filtering**: Search works across both connections and tables
5. **Status Indicators**: Color-coded connection health
6. **Responsive Design**: Works on different screen sizes
7. **Clean Architecture**: Proper MVC structure on backend
8. **Type Safety**: Full TypeScript interfaces on frontend
