import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  firstName = '';
  lastName = '';
  email = '';
  department = '';
  password = '';

  constructor(private router: Router) {}

  register() {

    if (
      this.firstName &&
      this.lastName &&
      this.email &&
      this.department &&
      this.password
    ) {

      alert('Registration Successful');

      this.router.navigate(['/login']);

    } else {

      alert('Please fill all fields');

    }

  }

}