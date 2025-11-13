import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { RouterModule } from '@angular/router';
import { FLIGHTS_ROUTES } from './dashboard.routes';
import {HttpClientModule} from "@angular/common/http";

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(FLIGHTS_ROUTES),
    HttpClientModule,
  ],
  declarations: [
    DashboardComponent
  ]
})
export class DashboardModule { }
