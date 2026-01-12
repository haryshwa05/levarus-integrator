import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface DatabaseOption {
  id: string;
  name: string;
  icon: string;
  description: string;
  isPopular?: boolean;
}

interface ConnectionDetails {
  host: string;
  port: string;
  databaseName: string;
  username: string;
  password: string;
}

@Component({
  selector: 'app-connector-definition',
  standalone: false,
  templateUrl: './connector-definition.component.html',
  styleUrls: ['./connector-definition.component.scss']
})
export class ConnectorDefinitionComponent implements OnInit {

  // Navigation State
  showLandingPage: boolean = true;
  showWizard: boolean = false;

  // Wizard State
  currentStep: number = 1;
  steps = [1, 2, 3];

  // View mode for Landing Page
  viewMode: 'grid' | 'list' = 'grid';
  listItems: any[] = [];
  selectedRowIndex: number | null = null;
  showSnackbar = false;

  // Step 1: Database Selection
  selectedDatabase: DatabaseOption | null = null;

  allDatabases: DatabaseOption[] = [
    { id: 'postgresql', name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', description: 'Powerful open-source relational database' },
    { id: 'mysql', name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', description: 'Reliable and widely-used SQL database' },
    { id: 'mongodb', name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', description: 'Flexible NoSQL document database' },
    { id: 'sqlite', name: 'SQLite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg', description: 'Lightweight embedded database engine' },
    { id: 'redis', name: 'Redis', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', description: 'High-performance in-memory data store' },
    { id: 'oracle', name: 'Oracle', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg', description: 'Multi-model database management system' },
    { id: 'sqlserver', name: 'SQL Server', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg', description: 'Microsoft relational database system' },
    { id: 'mariadb', name: 'MariaDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mariadb/mariadb-original.svg', description: 'Community-developed fork of MySQL' }
  ];

  // Step 2: Connection Details
  connection: ConnectionDetails = {
    host: 'localhost',
    port: '3306',
    databaseName: '',
    username: '',
    password: ''
  };

  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadConnections();
  }

  loadConnections(): void {
    this.http.get<any[]>(`${this.apiUrl}/connections`).subscribe({
      next: (connections) => {
        this.listItems = connections.map(conn => ({
          id: `CONN-${String(conn.id).padStart(3, '0')}`,
          dbId: conn.id, // Store actual database ID
          name: conn.name,
          type: conn.db_type,
          icon: this.getDatabaseIcon(conn.db_type),
          description: `${conn.db_type} database at ${conn.host}`,
          host: `${conn.host}:${conn.port}`,
          status: conn.status,
          metrics: conn.metrics || {
            tables: 0,
            size: '0 MB',
            latency: 0,
            uptime: '0%',
            version: 'v0.0'
          },
          lastSynced: new Date(conn.updated_at || conn.created_at).toLocaleString()
        }));
      },
      error: (err) => {
        console.error('Error loading connections:', err);
        this.listItems = [];
      }
    });
  }

  getDatabaseIcon(dbType: string): string {
    const db = this.allDatabases.find(d => d.id.toLowerCase() === dbType.toLowerCase());
    return db ? db.icon : 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg';
  }

  initializeListData(): void {
    const statuses = ['Active', 'Connected', 'Error', 'Maintenance'];

    // Generate 12 items to ensure scrolling is visible
    this.listItems = Array.from({ length: 12 }).map((_, i) => {
      const db = this.allDatabases[Math.floor(Math.random() * this.allDatabases.length)];
      const idNum = i + 1;
      const status = statuses[Math.floor(Math.random() * statuses.length)];

      // Random impressive metrics
      const tableCount = Math.floor(Math.random() * 500) + 12;
      const sizeGB = (Math.random() * 800 + 10).toFixed(1);
      const activeSessions = Math.floor(Math.random() * 150) + 5;
      const latency = Math.floor(Math.random() * 45) + 2;
      const uptime = (99.5 + Math.random() * 0.49).toFixed(2);

      return {
        id: `CONN-${String(idNum).padStart(3, '0')}`,
        name: `${db.name} Production ${String.fromCharCode(65 + i)}`, // e.g. Production A
        type: db.name,
        icon: db.icon,
        description: `Primary connection for ${db.name} workload.`,
        host: `db-prod-${String(idNum).padStart(2, '0')}.internal`,
        status: status,
        metrics: {
          tables: tableCount,
          size: `${sizeGB} GB`,
          sessions: activeSessions,
          latency: latency, // ms
          uptime: `${uptime}%`,
          version: `v${Math.floor(Math.random() * 5) + 11}.0`
        },
        lastSynced: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toLocaleString()
      };
    });
  }

  setViewMode(mode: 'grid' | 'list'): void {
    this.viewMode = mode;
  }

  selectRow(index: number): void {
    this.selectedRowIndex = this.selectedRowIndex === index ? null : index;
  }

  // --- Wizard Logic ---

  openWizard(): void {
    this.showLandingPage = false;
    this.showWizard = true;
    this.resetWizard();
  }

  closeWizard(): void {
    this.showWizard = false;
    this.showLandingPage = true;
    this.resetWizard();
  }

  resetWizard(): void {
    this.currentStep = 1;
    this.selectedDatabase = null;
    this.connection = {
      host: 'localhost',
      port: '',
      databaseName: '',
      username: '',
      password: ''
    };
  }

  selectDatabase(db: DatabaseOption): void {
    this.selectedDatabase = db;
    // Set default port based on DB
    if (db.id === 'postgresql') this.connection.port = '5432';
    if (db.id === 'mysql') this.connection.port = '3306';
    if (db.id === 'mongodb') this.connection.port = '27017';
    if (db.id === 'redis') this.connection.port = '6379';
    if (db.id === 'sqlite') this.connection.port = '';
  }

  goToStep2(): void {
    if (this.selectedDatabase) {
      this.currentStep = 2;
      this.scrollToTop();
    }
  }

  goToStep3(): void {
    if (!this.selectedDatabase) return;

    const connectionData = {
      name: `${this.selectedDatabase.name} - ${this.connection.databaseName}`,
      db_type: this.selectedDatabase.id,
      host: this.connection.host,
      port: parseInt(this.connection.port),
      database_name: this.connection.databaseName,
      username: this.connection.username,
      password: this.connection.password
    };

    this.http.post(`${this.apiUrl}/connections`, connectionData).subscribe({
      next: (response: any) => {
        console.log('Connection created:', response);
        this.currentStep = 3;
        this.loadConnections(); // Reload the list
        this.scrollToTop();
      },
      error: (err) => {
        console.error('Error creating connection:', err);
        alert('Failed to connect to database. Please check your credentials.');
      }
    });
  }

  goBack(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.scrollToTop();
    } else {
      this.closeWizard();
    }
  }

  connectAnother(): void {
    this.resetWizard();
    this.scrollToTop();
  }

  deleteConnection(item: any, event: Event): void {
    event.stopPropagation();

    const confirmed = confirm(`Are you sure you want to delete "${item.name}"?\n\nThis will permanently remove the connection and all cached metadata.`);

    if (!confirmed) return;

    this.http.delete(`${this.apiUrl}/connections/${item.dbId}`).subscribe({
      next: () => {
        console.log('Connection deleted successfully');
        this.loadConnections(); // Reload the list
      },
      error: (err) => {
        console.error('Error deleting connection:', err);
        alert('Failed to delete connection. Please try again.');
      }
    });
  }

  scrollToTop(): void {
    const element = document.querySelector('.wizard-main');
    if (element) {
      element.scrollTop = 0;
    }
  }

  // Removed - now handled by loadConnections()

  getAvatarColor(id: string): string {
    const colors = ['#FF6B9D', '#C44569', '#F8B500', '#FF9800', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
    const num = parseInt(id.replace(/\D/g, '')) || 0;
    return colors[num % colors.length];
  }

  // Method placeholder for actions
  onView(e: Event, item: any) { e.stopPropagation(); }
  onEdit(e: Event, item: any) { e.stopPropagation(); }
  onDelete(e: Event, item: any) { e.stopPropagation(); }
}
