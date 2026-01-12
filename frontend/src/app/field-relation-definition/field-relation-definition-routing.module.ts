import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FieldRelationDefinitionComponent } from './field-relation-definition.component';

const routes: Routes = [
  { path: '', component: FieldRelationDefinitionComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FieldRelationDefinitionRoutingModule { }
