import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TopnavbarRoutingModule } from './topnavbar-routing.module';
import { TopnavbarComponent } from './topnavbar.component';
import { TopnavbarService } from './topnavbar.service';

@NgModule({
  declarations: [
    TopnavbarComponent
  ],
  imports: [
    CommonModule,
    TopnavbarRoutingModule
  ],
  providers: [TopnavbarService],
  exports: [TopnavbarComponent] // Export TopnavbarComponent so it can be used in AppModule
})
export class TopnavbarModule { }
