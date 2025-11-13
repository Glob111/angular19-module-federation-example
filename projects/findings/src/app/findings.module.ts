import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { FindingsListComponent } from './findings-list/findings-list.component';

const routes: Routes = [
  {
    path: '',
    component: FindingsListComponent
  }
];

@NgModule({
  declarations: [FindingsListComponent],
  imports: [
    CommonModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class FindingsModule { }

