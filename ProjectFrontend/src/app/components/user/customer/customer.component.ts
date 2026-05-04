import { Component } from '@angular/core';
import { CutomerService, ICustomer } from '../../../service/customer.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css'
})
export class CustomerComponent {
  customer :ICustomer ={
    name:'',
    address:'',
    city:'',
    contact:0,
    email:'',
    password:''
}
error='';
 response='';

  constructor(private service: CutomerService){}

 save(){
    this.service.register(this.customer).subscribe({
      next:(res:any)=>{
        this.response="Registration Successful";

      },
      error:(err:any)=>{
      this.error = err.error || err.message || "Registration Failed";
      console.error("Error while register",err);
    }
 })
    }
}
