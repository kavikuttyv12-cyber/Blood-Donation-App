import { Component, Input } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [IonicModule, CommonModule], 
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>{{ pageTitle }}</ion-title>
      </ion-toolbar>
    </ion-header>
  `
})
export class HeaderComponent {
  @Input() pageTitle: string = '';
}