import { Component } from '@angular/core';

// Force rebuild

@Component({
    selector: 'app-profile',
    templateUrl: './profile.component.html',
    styleUrls: ['./profile.component.scss'],
    standalone: false
})
export class ProfileComponent {
    user = {
        name: 'Karthik R',
        role: 'Senior Data Engineer',
        description: 'Specializing in high-volume data integration pipelines, cross-platform synchronization, and real-time ETL architectures. Committed to maintaining data integrity and system reliability.',
        tags: ['System Admin', 'ETL Specialist'],
        email: 'karthikr@levarus.com',
        phone: '+1 123 456 7890',
        department: 'Data Engineering & Integration',
        memberSince: 'January 15, 2023',
        lastLogin: '30 minutes ago',
        avatar: 'assets/profile.jfif' // Ensure this path matches the nav bar one
    };

    stats = [
        { label: 'Active Flows', value: '47', icon: 'alt_route' },
        { label: 'Connectors', value: '18', icon: 'hub' },
        { label: 'Jobs Executed', value: '1.2k', icon: 'task' },
        { label: 'Data Sources', value: '8', icon: 'database' },
        { label: 'Uptime', value: '99.9%', icon: 'verified_user' }
    ];

    roles = [
        { title: 'Workspace Admin', role: 'Admin', icon: 'admin_panel_settings' },
        { title: 'Data Architect', role: 'Editor', icon: 'architecture' }
    ];

    activities = [
        { text: 'Deployed Salesforce CRM Connector', time: '2 hours ago', icon: 'deployed_code', color: 'blue' },
        { text: 'Resolved schema mismatch in Oracle DB', time: '5 hours ago', icon: 'build_circle', color: 'yellow' },
        { text: 'Created new transformation agent for SAP', time: '1 day ago', icon: 'smart_toy', color: 'green' }
    ];

    workspace = {
        name: 'Levarus Main Workspace',
        description: 'Primary production environment for Levarus enterprise data integrations. Handles all critical ETL jobs and external connector synchronizations.',
        members: '24 Active Members',
        created: 'June 15, 2023',
        region: 'US-East (N. Virginia)',
        tier: 'Enterprise Plus',
        compliance: 'SOC2, HIPAA Compliant',
        storage: '4.2 TB / 10 TB Used',
        collaborators: [
            { name: 'Sarah J.', role: 'Lead Architect', initial: 'S' },
            { name: 'Mike C.', role: 'DevOps', initial: 'M' },
            { name: 'Priya P.', role: 'Product', initial: 'P' },
            { name: 'Alex R.', role: 'Engineer', initial: 'A' }
        ]
    };

    recentIntegrations = [ // Renaming for context, but keeping variable name for now if easier, actually let's just update the content to match the "Files" look but for integrations
        { name: 'Salesforce CRM Config', type: 'Configuration', size: '12.5 MB', status: 'Active', date: 'Jan 9, 2026', icon: 'description' },
        { name: 'Oracle DB Schema Map', type: 'Schema', size: '8.3 MB', status: 'Active', date: 'Jan 9, 2026', icon: 'schema' },
        { name: 'SAP ERP Data Dictionary', type: 'Documentation', size: '15.7 MB', status: 'Active', date: 'Jan 8, 2026', icon: 'menu_book' },
        { name: 'Dynamics 365 Endpoints', type: 'API Spec', size: '9.1 MB', status: 'Active', date: 'Jan 7, 2026', icon: 'api' },
        { name: 'Tableau Analytics Flow', type: 'Workflow', size: '6.8 MB', status: 'Active', date: 'Jan 4, 2026', icon: 'account_tree' }
    ];
}
