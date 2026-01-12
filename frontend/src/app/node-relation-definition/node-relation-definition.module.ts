import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NodeRelationDefinitionRoutingModule } from './node-relation-definition-routing.module';
import { NodeRelationDefinitionComponent } from './node-relation-definition.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    NodeRelationDefinitionRoutingModule,
    NodeRelationDefinitionComponent
  ]
})
export class NodeRelationDefinitionModule { }
