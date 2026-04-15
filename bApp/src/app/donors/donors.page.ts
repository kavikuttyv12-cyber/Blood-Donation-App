import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api';

@Component({
  standalone: false,
  selector: 'app-donors',
  templateUrl: './donors.page.html',
  styleUrls: ['./donors.page.scss'],
})
export class DonorsPage implements OnInit {

  donors: any[] = [];

  selectedUser: any = null;
  isModalOpen = false;

  constructor(private api: ApiService) {}

  ngOnInit() {
    console.log("🔥 Donors Page Loaded");
    this.loadDonors();
  }

  // ✅ LOAD DONORS
  loadDonors() {
    console.log("🚀 API Call Started");

    this.api.getDonors().subscribe({
      next: (res: any) => {
        console.log("✅ DATA:", res);

        // handle different API formats
        this.donors = res.data || res.results || res;

        console.log("🎯 FINAL ARRAY:", this.donors);
      },
      error: (err: any) => {
        console.log("❌ ERROR:", err);
      }
    });
  }

  // ✅ VIEW BUTTON CLICK
  viewUser(user: any) {
    this.selectedUser = { ...user }; // clone object
    this.isModalOpen = true;
  }

  // ✅ CLOSE MODAL
  closeModal() {
    this.isModalOpen = false;
    this.selectedUser = null;
  }

  // ✅ UPDATE LAST DONATE DATE
  updateDonateDate() {

    // safety check
    if (!this.selectedUser) return;

    // validation
    if (!this.selectedUser.last_donate_date) {
      alert("Please select date");
      return;
    }

    const data = {
      last_donate_date: this.selectedUser.last_donate_date.split('T')[0]
    };

    this.api.updateUser(this.selectedUser.id, data).subscribe({
      next: () => {
        alert("Updated successfully ✅");
        this.closeModal();
        this.loadDonors(); // refresh table
      },
      error: (err) => {
        console.log("❌ UPDATE ERROR:", err);
        alert("Update failed ❌");
      }
    });
  }

}