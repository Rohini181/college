import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  username = '';
  password = '';

  constructor(private router: Router) {}

  login() {

    if (this.username && this.password) {

      alert('Login Successful');

      this.router.navigate(['/']);

    } else {

      alert('Enter Username and Password');

    }

  }

}