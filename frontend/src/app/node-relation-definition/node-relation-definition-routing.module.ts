import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NodeRelationDefinitionComponent } from './node-relation-definition.component';

const routes: Routes = [
  { path: '', component: NodeRelationDefinitionComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NodeRelationDefinitionRoutingModule { }
