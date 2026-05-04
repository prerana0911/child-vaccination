import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { ICustomer } from '../../service/customer.service';

@Component({
  selector: 'app-customer-layout',
  standalone: true,
  imports: [RouterOutlet,RouterLink],
  templateUrl: './customer-layout.component.html',
  styleUrl: './customer-layout.component.css'
})
export class CustomerLayoutComponent {

  constructor(private router:Router){}

  customer:ICustomer | null=null;
 
  ngOnInit(): void {
    const store=localStorage.getItem('customer');
    this.customer=store ? JSON.parse(store):null;
    
  }
  logout(){
    localStorage.removeItem('customer');
    this.router.navigate(['/']);
  }


}
