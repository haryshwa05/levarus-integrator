import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConnectorDefinitionComponent } from './connector-definition.component';

const routes: Routes = [
  { path: '', component: ConnectorDefinitionComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConnectorDefinitionRoutingModule { }
