import { Component, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule]
})
export class HomePage implements AfterViewInit {

  stats = [
    { icon: 'people-outline', label: 'Donors', value: 1245 },
    { icon: 'heart-outline', label: 'Lives Saved', value: 3500 },
    { icon: 'medkit-outline', label: 'Blood Units', value: 890 }
  ];

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  ngAfterViewInit() {}

  goToDonors() {
    this.router.navigate(['/donors']);
  }

  goToPatients() {
    this.router.navigate(['/patients']);
  }

  goToBloodRequest() {
    this.router.navigate(['/blood-request']);
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}