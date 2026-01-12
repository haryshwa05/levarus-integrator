import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ObjectRelationDefinitionComponent } from './object-relation-definition.component';

const routes: Routes = [
  {
    path: '',
    component: ObjectRelationDefinitionComponent
  },
  {
    path: 'field-relation',
    component: ObjectRelationDefinitionComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ObjectRelationDefinitionRoutingModule { } 