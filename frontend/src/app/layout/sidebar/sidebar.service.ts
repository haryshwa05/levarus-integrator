import { Injectable } from '@angular/core';
import { SidebarLink } from './sidebar.model';

@Injectable({
  providedIn: 'root'
})
export class SidebarService {

  constructor() { }

  getSidebarLinks(): SidebarLink[] {
    return [
      { text: 'Dashboard', path: '/dashboard', isActive: false, iconName: 'dashboard' },
      
      {
        text: 'Administration',
        iconName: 'admin_panel_settings'
        
      },
      {
        text: 'Security',
        iconName: 'lock'
        
      },
      // Existing menu items
      { text: 'Field Definition', path: '/object-relation-definition', isActive: false, iconName: 'space_dashboard' },
      { text: 'Connector Definition', path: '/connector-definition', isActive: false, iconName: 'flare' },
      { text: 'Relation Definition', path: '/field-relation-definition', isActive: false, iconName: 'frame_source' },
      { text: 'Initialize Flow', path: '/node-relation-definition', isActive: false, iconName: 'account_tree' }
    ];
  }
}
