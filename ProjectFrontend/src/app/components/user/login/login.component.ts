import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CutomerService, ILogin } from '../../../service/customer.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterOutlet,RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
 loginRequest : ILogin={
    email:'',
    password:''
  }
  error='';

  constructor(private service:CutomerService, private router:Router){}

   login(){
     this.service.login(this.loginRequest).subscribe({
      next:(res:any)=>{
        alert('login successful');
        localStorage.setItem('customerId', String(res.id));
        this.router.navigate(['/customer/home']);
      },
      error:(err)=>{
        alert('login failed: ' +err.message || err.error);
      }
     })
  }
}
