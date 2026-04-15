import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {

  username: string='';
  password: string = '';

  constructor(private router: Router) {}

 login() {
  console.log("Login clicked");

  if (!this.username || !this.password) {
    alert('Please enter username and password');
    return;
  }

  console.log("Username:", this.username);
  console.log("Password:", this.password);

  let savedUser = localStorage.getItem("username");
  let savedPass = localStorage.getItem("password");

  if (this.username === savedUser && this.password === savedPass) {
    
    alert('Login Success 🔥');
    this.router.navigate(['/home']);

  } else {
    
    alert('New user, please register');
    this.router.navigate(['/register']);
  }
 }
   goToRegister() {
    this.router.navigate(['/register']);
  }
}