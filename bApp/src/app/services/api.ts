import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  baseUrl = 'http://127.0.0.1:8000/';

  constructor(private http: HttpClient) {}

  login(data: any) {
    return this.http.post(this.baseUrl + 'login/', data);
  }

  createUser(data: any) {
    return this.http.post(this.baseUrl + 'register/', data);
  }
  
  getUsers() {
    return this.http.get(this.baseUrl + 'users/');
  }

  getDonors() {
  return this.http.get(this.baseUrl + 'donors/');
  }

  getPatients() {
    return this.http.get(this.baseUrl + 'patients/');
  }
  
  updateUser(id: number, data: any) {
  return this.http.patch(this.baseUrl + 'users/' + id + '/', data);
  } 

  getAvailableDonors(priority: string, blood_group: string) {
  return this.http.get(
    this.baseUrl + `donors/?priority=${priority}&blood_group=${blood_group}`
  );
}
}
