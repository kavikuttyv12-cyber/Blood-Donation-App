import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ApiService } from '../services/api';

@Component({
  selector: 'app-blood-request',
  templateUrl: './blood-request.page.html',
  styleUrls: ['./blood-request.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonicModule
  ]
})
export class BloodRequestPage implements OnInit {

  constructor(private api: ApiService) {}

  ngOnInit() {}

  form: any = {
    blood_group: '',
    priority: 'Not Immediate'
  };

  bloods: string[] = [
    'A+','A-','B+','B-','O+','O-','AB+','AB-'
  ];

  availableDonors: any[] = [];

  loadDonors() {

    if (!this.form.blood_group || !this.form.priority) {
      this.availableDonors = [];
      return;
    }

    this.api.getAvailableDonors(
      this.form.priority,
      this.form.blood_group
    ).subscribe({
      next: (res: any) => {
        this.availableDonors = res || [];
      },
      error: (err: any) => {
        console.log(err);
        this.availableDonors = [];
      }
    });
  }
}