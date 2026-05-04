import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HospitalService } from '../../../service/hospital.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-search-vaccine',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './search-vaccine.component.html',
  styleUrl: './search-vaccine.component.css'
})
export class SearchVaccineComponent {
  vaccineName: string = '';
  vaccines: any[] = [];

  constructor(private hospitalService: HospitalService) {}

  searchVaccine() {
    if (!this.vaccineName.trim()) {
      this.vaccines = [];
      return;
    }

    this.hospitalService.searchVaccine(this.vaccineName).subscribe({
      next: (res: any) => {
        this.vaccines = res;
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

}
