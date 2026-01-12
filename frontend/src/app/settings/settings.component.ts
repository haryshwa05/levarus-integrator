import { Component, OnInit } from '@angular/core';

interface SidebarItem {
    id: string;
    label: string;
    icon: string;
}

@Component({
    selector: 'app-settings',
    templateUrl: './settings.component.html',
    styleUrls: ['./settings.component.scss'],
    standalone: false
})
export class SettingsComponent implements OnInit {
    activeTab: string = 'profile';

    menuItems: SidebarItem[] = [
        { id: 'profile', label: 'Profile & Account', icon: 'account_circle' },
        { id: 'workspace', label: 'Workspace & Team', icon: 'domain' },
        { id: 'security', label: 'Security & Compliance', icon: 'security' },
        { id: 'integrations', label: 'Integrations', icon: 'integration_instructions' },
        { id: 'pipelines', label: 'Data & Defaults', icon: 'tune' },
        { id: 'notifications', label: 'Notifications', icon: 'notifications' },
        { id: 'usage', label: 'Usage & Billing', icon: 'data_usage' },
        { id: 'audit', label: 'Audit & Logs', icon: 'history' },
        { id: 'advanced', label: 'Advanced', icon: 'science' }
    ];

    // 1. Profile Data
    userProfile = {
        name: 'Karthik R',
        role: 'Senior Data Engineer',
        email: 'karthikr@levarus.com',
        avatar: 'assets/profile.jfif', // ensuring consistency
        timezone: '(GMT-05:00) Eastern Time (US & Canada)',
        language: 'English (US)',
        lastPasswordChange: '24 days ago',
        twoFactorStatus: 'Enabled',
        sessions: [
            { device: 'MacBook Pro 16"', location: 'Boston, MA, USA', ip: '192.168.1.42', lastActive: 'Current Session', icon: 'laptop_mac' },
            { device: 'iPhone 15 Pro', location: 'Boston, MA, USA', ip: '10.0.0.15', lastActive: '2 hours ago', icon: 'phone_iphone' },
            { device: 'Windows Workstation', location: 'Remote', ip: '172.16.0.5', lastActive: '3 days ago', icon: 'desktop_windows' }
        ]
    };

    // 2. Workspace Data
    workspaceSettings = {
        name: 'Levarus Main Workspace',
        environment: 'Production',
        region: 'US-East-1 (N. Virginia)',
        defaultTimezone: 'UTC',
        team: [
            { name: 'Sarah Jenkins', email: 'sarah@levarus.com', role: 'System Admin', lastActive: '10 mins ago', avatar: 'S', color: '#1565c0' },
            { name: 'Mike Chen', email: 'mike@levarus.com', role: 'Data Engineer', lastActive: '1 hour ago', avatar: 'M', color: '#2e7d32' },
            { name: 'Alex Rivera', email: 'alex@levarus.com', role: 'Viewer', lastActive: '2 days ago', avatar: 'A', color: '#f9a825' }
        ]
    };

    // 3. Security Data
    securitySettings = {
        passwordPolicy: {
            minLength: 12,
            complexity: true,
            rotationDays: 90
        },
        ipAllowlist: [
            { label: 'Waitlist Office VPN', cidr: '203.0.113.0/24' },
            { label: 'Engineering Bastion', cidr: '198.51.100.12/32' }
        ],
        compliance: {
            gdpr: true,
            encryptionAtRest: true,
            encryptionInTransit: true
        }
    };

    // 4. Integrations
    connectors = [
        { name: 'Salesforce CRM', status: 'Healthy', uptime: '99.98%', lastSync: '4 mins ago', icon: 'cloud', color: '#00a1e0' },
        { name: 'Snowflake DW', status: 'Healthy', uptime: '100%', lastSync: '12 mins ago', icon: 'ac_unit', color: '#29b5e8' },
        { name: 'Oracle ERP', status: 'Degraded', uptime: '98.5%', lastSync: 'Last failed 1h ago', icon: 'dns', color: '#f80000' }
    ];

    apiKeys = [
        { name: 'Prod-Read-Key', prefix: 'lv_pk_...', created: 'Jan 12, 2025', scopes: ['read:all'] },
        { name: 'CI-CD-Pipeline', prefix: 'lv_sk_...', created: 'Dec 05, 2024', scopes: ['write:jobs', 'read:logs'] }
    ];

    // 5. Usage
    usageStats = {
        jobsMonth: 12450,
        jobsQuota: 50000,
        storageUsed: '4.2 TB',
        storageLimit: '10 TB',
        planReset: '6 days'
    };

    // 6. Audit
    auditLogs = [
        { action: 'API Key Created', user: 'Karthik R', timestamp: 'Jan 09, 2026 09:12 AM', resource: 'Settings/Integrations' },
        { action: 'Pipeline "SFDC_Sync" Updated', user: 'Sarah Jenkins', timestamp: 'Jan 09, 2026 08:45 AM', resource: 'Pipelines' },
        { action: 'User Invited', user: 'Mike Chen', timestamp: 'Jan 08, 2026 04:30 PM', resource: 'Team' },
        { action: 'Schema Drift Detected', user: 'System', timestamp: 'Jan 08, 2026 02:15 PM', resource: 'Oracle Connector' }
    ];

    // 7. Data Defaults
    pipelineDefaults = {
        retryCount: 3,
        backoff: 'Exponential',
        timeout: 3600, // seconds
        schemaChange: 'Fail on Mismatch',
        dlqEnabled: true
    };

    // 8. Notifications
    notificationSettings = [
        { channel: 'Email Digests', enabled: true, frequency: 'Weekly' },
        { channel: 'Slack Alerts (#ops-alerts)', enabled: true, frequency: 'Real-time' },
        { channel: 'Critical Webhooks', enabled: true, frequency: 'Real-time' }
    ]

    constructor() { }

    ngOnInit(): void {
    }

    setActiveTab(tabId: string) {
        this.activeTab = tabId;
    }
}
