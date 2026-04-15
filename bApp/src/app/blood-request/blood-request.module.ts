import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BloodRequestPageRoutingModule } from './blood-request-routing.module';

import { BloodRequestPage } from './blood-request.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BloodRequestPageRoutingModule
  ],
})
export class BloodRequestPageModule {}
