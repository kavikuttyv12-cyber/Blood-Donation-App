import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { ApiService } from '../services/api';

@Component({
  standalone: false,
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss']
})
export class RegisterPage {

  name = '';
  email = '';
  phone = '';
  altPhone = '';
  bloodGroup = '';
  role = '';
  lastDonateDate: string = '';
  dob: string = '';
  age: number = 0;
  address = '';
  city = '';
  state = '';
  pincode = '';

  constructor(
    private api: ApiService,
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  // 🔹 AGE CALC
  calculateAge() {
    if (!this.dob) return;

    const today = new Date();
    const birthDate = new Date(this.dob);

    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    this.age = age;
  }

  // 🔥 ELIGIBILITY CHECK
  isEligible(): boolean {
    if (!this.lastDonateDate) return true;

    const lastDate = new Date(this.lastDonateDate);
    const today = new Date();

    const diffTime = today.getTime() - lastDate.getTime();
    const diffDays = diffTime / (1000 * 3600 * 24);

    return diffDays >= 90;
  }

  async register() {

    if (!this.name || !this.email || !this.phone || !this.bloodGroup || !this.role || !this.dob) {
      const alert = await this.alertCtrl.create({
        header: 'Error',
        message: 'Please fill all required fields',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    if (this.role === 'donor' && this.age < 18) {
      const alert = await this.alertCtrl.create({
        header: 'Error',
        message: 'Donor must be 18+',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    if (this.role === 'donor') {
      if (!this.lastDonateDate) {
        const alert = await this.alertCtrl.create({
          header: 'Error',
          message: 'Please select last donate date',
          buttons: ['OK'],
        });
        await alert.present();
        return;
      }

      if (!this.isEligible()) {
        const alert = await this.alertCtrl.create({
          header: 'Not Eligible',
          message: 'You can donate only after 3 months',
          buttons: ['OK'],
        });
        await alert.present();
        return;
      }
    }

    // 🔥 FIXED PAYLOAD (IMPORTANT)
    const payload = {
      name: this.name,
      email: this.email,
      phone: this.phone,
      alt_phone: this.altPhone,
      blood_group: this.bloodGroup,
      role: this.role,

      last_donate_date: this.lastDonateDate
        ? new Date(this.lastDonateDate).toISOString().split('T')[0]
        : null,

      dob: this.dob
        ? new Date(this.dob).toISOString().split('T')[0]
        : null,

      age: this.age,
      address: this.address,
      city: this.city,
      state: this.state,
      pincode: this.pincode,
    };

    this.api.createUser(payload).subscribe({

      next: async () => {
        const alert = await this.alertCtrl.create({
          header: 'Success',
          message: 'User registered successfully!',
          buttons: ['OK'],
        });

        await alert.present();
        await alert.onDidDismiss();

        this.router.navigate(['/home']);
        this.resetForm();
      },

      error: async (err: any) => {

        const alert = await this.alertCtrl.create({
          header: 'Error',
          message: JSON.stringify(err?.error || 'Registration failed'),
          buttons: ['OK'],
        });

        await alert.present();
      }

    });
  }

  // 🔄 RESET (CLEAN FIX)
  resetForm() {
    this.name = '';
    this.email = '';
    this.phone = '';
    this.altPhone = '';
    this.bloodGroup = '';
    this.role = '';
    this.lastDonateDate = '';
    this.dob = '';
    this.age = 0;
    this.address = '';
    this.city = '';
    this.state = '';
    this.pincode = '';
  }
}