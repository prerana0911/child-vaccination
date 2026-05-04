import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-hospital-layout',
  standalone: true,
  imports: [CommonModule,RouterLink,RouterOutlet],
  templateUrl: './hospital-layout.component.html',
  styleUrl: './hospital-layout.component.css'
})
export class HospitalLayoutComponent {

  constructor(private router:Router){}

  logout(){
    localStorage.removeItem('hospital');
    localStorage.removeItem('hospitalId');
    this.router.navigate(['/hospital-login']);
  }
}
