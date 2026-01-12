import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TopnavbarComponent } from './topnavbar.component';

const routes: Routes = [
  { path: '', component: TopnavbarComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TopnavbarRoutingModule { }
