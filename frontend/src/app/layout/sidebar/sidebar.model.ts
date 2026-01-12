export interface SidebarLink {
  text: string;
  path?: string;    // Router path for navigation
  icon?: string;    // Optional: For an icon class or path
  isActive?: boolean; // To highlight the active link
  iconName?: string; // Optional Material Symbol icon name
  imagePath?: string; // Optional: For custom image icon
  children?: SidebarLink[]; // Optional: For dropdown sub-items
}
