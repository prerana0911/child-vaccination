import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HospitalService, IHospital } from '../../../service/hospital.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hospital-myprofile',
  standalone: true,
  imports: [CommonModule,FormsModule,],
  templateUrl: './hospital-myprofile.component.html',
  styleUrl: './hospital-myprofile.component.css'
})
export class HospitalMyprofileComponent {
     hospital: IHospital = {} as IHospital;
   success = '';
  error = '';

    constructor(private service: HospitalService, private router: Router) {}

  ngOnInit(): void {
    const data = localStorage.getItem('hospital');

    if (data) {
      this.hospital = JSON.parse(data);
    } else {
      this.router.navigate(['/hospital-login']);
    }
  }
  updateProfile() {
    if (!this.hospital.id) return;

    this.service.update(this.hospital.id, this.hospital).subscribe({
      next: (res) => {
        this.success = "Profile updated successfully";
        this.error = '';

        localStorage.setItem('hospital', JSON.stringify(res));
      },
      error: (err) => {
        this.error = err.error || "Update failed";
      }
    });
  }
  logout() {
    localStorage.removeItem('hospital');
    this.router.navigate(['/hospital-login']);
  }

}
