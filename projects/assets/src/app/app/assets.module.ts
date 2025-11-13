import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AssetListComponent } from './asset-list/asset-list.component';
import { AssetDetailsComponent } from './asset-details/asset-details.component';

const routes: Routes = [
  {
    path: '',
    component: AssetListComponent
  },
  {
    path: ':id',
    component: AssetDetailsComponent
  }
];

@NgModule({
  declarations: [AssetListComponent, AssetDetailsComponent],
  imports: [
    CommonModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class AssetsModule { }

