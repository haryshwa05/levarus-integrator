import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// No direct component for sidebar route, it's part of layout

const routes: Routes = [
  // Sidebar itself doesn't have a route, it contains navigation to other routes.
  // If you wanted a specific route to *only* show the sidebar, you could define it here.
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SidebarRoutingModule { }
