import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ObjectRelationDefinitionComponent } from './object-relation-definition.component';
import { ObjectRelationDefinitionRoutingModule } from './object-relation-definition-routing.module';

@NgModule({
  declarations: [
    ObjectRelationDefinitionComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    ObjectRelationDefinitionRoutingModule
  ]
})
export class ObjectRelationDefinitionModule { } 