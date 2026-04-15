import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api';

@Component({
  standalone: false,
  selector: 'app-patients',
  templateUrl: './patients.page.html',
  styleUrls: ['./patients.page.scss'],
})
export class PatientsPage implements OnInit {

  patients: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadPatients();
  }

  loadPatients() {
    this.api.getUsers().subscribe({

      next: (res: any) => {

        console.log('API Response:', res); // 🔥 check console

        // 🔥 முக்கியம்
        this.patients = res.filter((user: any) => user.role === 'patient');

      },

      error: (err: any) => {
        console.error('API Error:', err);
      }

    });
  }
}