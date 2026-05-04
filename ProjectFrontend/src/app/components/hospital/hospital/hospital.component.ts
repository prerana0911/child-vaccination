import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HospitalService, IHospital } from '../../../service/hospital.service';
import { CityService, ICity } from '../../../service/city.service';

@Component({
  selector: 'app-hospital',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './hospital.component.html',
  styleUrl: './hospital.component.css'
})
export class HospitalComponent {
  hospital: IHospital = {
    name: '',
    email: '',
    contactNo: '',
    address: '',
    password: '',
    cityId: 0,
    image:''
  
  };
   success: string = '';
  error: string = '';
  cities:ICity[]=[];

  constructor(private service: HospitalService,
    private cityService:CityService,
     private router: Router) {}

     ngOnInit() {
  this.loadCities();
}

loadCities() {
  this.cityService.getAll().subscribe({
    next: (res) => {
      this.cities = res;
    },
    error: (err) => {
      console.log(err);
    }
  });
}

  register() {
  const payload = {
    name: this.hospital.name,
    email: this.hospital.email,
    contactNo: this.hospital.contactNo,
    address: this.hospital.address,
    password: this.hospital.password,
    image: this.hospital.image,
    city: {
      id: this.hospital.cityId
    }
  };
   console.log("Hospital Register Payload:", payload);

  this.service.register(payload).subscribe({
    next: () => {
      this.success = "Registered successfully";
      this.error = '';

      setTimeout(() => {
        this.router.navigate(['/hospital-login']);
      }, 1500);
    },
    error: (err) => {
      this.error = err.error || "Registration failed";
    }
  });
}
}