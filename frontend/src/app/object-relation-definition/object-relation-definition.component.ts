import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface DatabaseConnection {
  id: number;
  name: string;
  db_type: string;
  host: string;
  port: number;
  database_name: string;
  status: string;
  metrics: any;
}

interface DatabaseTable {
  schemaname: string;
  tablename: string;
  size: string;
  column_count: number;
}

interface TableData {
  table: string;
  columns: Array<{ column_name: string; data_type: string; is_nullable: string }>;
  rows: any[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
}

@Component({
  selector: 'app-object-relation-definition',
  standalone: false,
  templateUrl: './object-relation-definition.component.html',
  styleUrls: ['./object-relation-definition.component.scss']
})
export class ObjectRelationDefinitionComponent implements OnInit {
  private apiUrl = 'http://localhost:5000/api';

  connections: DatabaseConnection[] = [];
  selectedConnection: DatabaseConnection | null = null;
  tables: DatabaseTable[] = [];
  selectedTable: DatabaseTable | null = null;

  // Table data viewing
  tableData: TableData | null = null;
  showTableDataModal = false;
  loadingTableData = false;

  loading = false;
  loadingTables = false;
  error: string | null = null;

  // Dropdown states
  connectionDropdownOpen = false;

  // Search/filter
  searchQuery = '';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadConnections();
  }

  loadConnections(): void {
    this.loading = true;
    this.error = null;

    this.http.get<DatabaseConnection[]>(`${this.apiUrl}/connections`).subscribe({
      next: (data) => {
        this.connections = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading connections:', err);
        this.error = 'Failed to load database connections';
        this.loading = false;
      }
    });
  }

  selectConnection(connection: DatabaseConnection): void {
    this.selectedConnection = connection;
    this.connectionDropdownOpen = false;
    this.selectedTable = null;
    this.tableData = null;
    this.loadTables(connection.id);
  }

  loadTables(connectionId: number): void {
    this.loadingTables = true;
    this.tables = [];

    this.http.get<any>(`${this.apiUrl}/connections/${connectionId}/tables`).subscribe({
      next: (response) => {
        this.tables = response.tables;
        this.loadingTables = false;
      },
      error: (err) => {
        console.error('Error loading tables:', err);
        this.error = 'Failed to load tables from database';
        this.loadingTables = false;
      }
    });
  }

  selectTable(table: DatabaseTable): void {
    this.selectedTable = table;
  }

  viewTableData(table: DatabaseTable): void {
    if (!this.selectedConnection) return;

    this.loadingTableData = true;
    this.showTableDataModal = true;
    this.selectedTable = table;

    this.http.get<TableData>(
      `${this.apiUrl}/connections/${this.selectedConnection.id}/tables/${table.tablename}/data?limit=100`
    ).subscribe({
      next: (data) => {
        this.tableData = data;
        this.loadingTableData = false;
      },
      error: (err) => {
        console.error('Error loading table data:', err);
        this.error = 'Failed to load table data';
        this.loadingTableData = false;
      }
    });
  }

  closeTableDataModal(): void {
    this.showTableDataModal = false;
    this.tableData = null;
  }

  toggleConnectionDropdown(): void {
    this.connectionDropdownOpen = !this.connectionDropdownOpen;
  }

  get filteredTables(): DatabaseTable[] {
    if (!this.searchQuery) {
      return this.tables;
    }
    return this.tables.filter(table =>
      table.tablename.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  getDatabaseIcon(dbType: string): string {
    const icons: { [key: string]: string } = {
      'postgresql': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
      'mysql': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
      'mongodb': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
      'redis': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg',
      'sqlite': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg'
    };
    return icons[dbType.toLowerCase()] || icons['postgresql'];
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'Connected': '#10b981',
      'Error': '#ef4444',
      'Maintenance': '#f59e0b'
    };
    return colors[status] || '#6b7280';
  }
}
