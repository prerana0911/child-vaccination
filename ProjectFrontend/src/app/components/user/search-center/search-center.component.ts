import { Component, OnInit } from '@angular/core';
import { HospitalService } from '../../../service/hospital.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-center',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './search-center.component.html',
  styleUrl: './search-center.component.css'
})
export class SearchCenterComponent implements OnInit {
  
   cities: any[] = [];
  hospitals: any[] = [];
  selectedCityId: any = '';

  constructor(
    private hospitalService: HospitalService
  ) {}

  ngOnInit() {
    this.loadCities();
    this.loadAllHospitals();
  }

  loadCities() {
    this.hospitalService.getCities().subscribe({
      next: (res: any) => {
        this.cities = res;
      }
    });
  }

  loadAllHospitals() {
    this.hospitalService.getAllHospitals().subscribe({
      next: (res: any) => {
        this.hospitals = res;
      }
    });
  }

  searchHospital() {
    if (!this.selectedCityId) {
      this.loadAllHospitals();
      return;
    }

    this.hospitalService.getHospitalsByCity(this.selectedCityId).subscribe({
      next: (res: any) => {
        this.hospitals = res;
      }
    });
  }
}
