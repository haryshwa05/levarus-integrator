import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { ConnectorDefinitionRoutingModule } from './connector-definition-routing.module';
import { ConnectorDefinitionComponent } from './connector-definition.component';


@NgModule({
  declarations: [
    ConnectorDefinitionComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    ConnectorDefinitionRoutingModule
  ]
})
export class ConnectorDefinitionModule { }
