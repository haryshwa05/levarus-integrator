import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { FieldRelationDefinitionRoutingModule } from './field-relation-definition-routing.module';
import { FieldRelationDefinitionComponent } from './field-relation-definition.component';

@NgModule({
  declarations: [
    FieldRelationDefinitionComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    FieldRelationDefinitionRoutingModule
  ]
})
export class FieldRelationDefinitionModule { }
