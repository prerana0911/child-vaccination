import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HospitalService, ILogin } from '../../../service/hospital.service';

@Component({
  selector: 'app-hospital-login',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './hospital-login.component.html',
  styleUrl: './hospital-login.component.css'
})
export class HospitalLoginComponent {
    loginData: ILogin = {
    email: '',
    password: ''
  };
   error: string = '';

    constructor(private service:HospitalService,private router:Router){}

   login() {
  this.service.login(this.loginData).subscribe({
    next: (res: any) => {
      console.log("Login Response:", res);

      localStorage.setItem('hospital', JSON.stringify(res));

      // IMPORTANT
      localStorage.setItem('hospitalId', res.id);

      // optional
      localStorage.setItem('hospitalName', res.name);

      alert("Login Successful");

      this.router.navigate(['/hospital/hospital-profile']);
    },

    error: (err) => {
      console.log(err);
      this.error = err.error || "Invalid credentials";
    }
  });
}
}
