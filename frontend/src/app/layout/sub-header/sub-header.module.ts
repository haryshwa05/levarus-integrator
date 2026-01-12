import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubHeaderComponent } from './sub-header.component';
import { RouterModule } from '@angular/router'; // Import RouterModule

@NgModule({
  declarations: [
    SubHeaderComponent
  ],
  imports: [
    CommonModule,
    RouterModule // Add RouterModule here for router-related features if needed in template (though not directly used in this simple version)
  ],
  exports: [
    SubHeaderComponent
  ]
})
export class SubHeaderModule { } 