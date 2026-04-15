import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BloodRequestPage } from './blood-request.page';

const routes: Routes = [
  {
    path: '',
    component: BloodRequestPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BloodRequestPageRoutingModule {}
