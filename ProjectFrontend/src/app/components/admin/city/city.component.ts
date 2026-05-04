import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CityService, ICity } from '../../../service/city.service';

@Component({
  selector: 'app-city',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './city.component.html',
  styleUrl: './city.component.css',
})
export class CityComponent implements OnInit {
  success: String = '';
  error: String = '';
  cities: ICity[] = [];

  newCity: ICity = {
    name: '',
  };
  isEdit: boolean = false;

  constructor(private cityService: CityService) {}

  ngOnInit(): void {
    this.loadcities();
  }
  loadcities() {
    this.cityService.getAll().subscribe({
      next: (res: ICity[]) => {
        this.cities = res;
        console.log('Cities from backend:', res);
      },
      error: (err: any) => {
        console.error('Error fetching cities:', err);
      },
    });
  }
  addCities() {
    this.cityService.add(this.newCity).subscribe({
      next: () => {
        this.success = 'City added successfully';
        this.error = '';
        this.loadcities();
        this.resetForm();
      },
      error: (err: any) => {
        console.error('Error adding city :', err);

        if (err.error && err.error.message) {
          this.error = err.error.message;
        } else if (typeof err.error === 'string') {
          this.error = err.error;
        } else {
          this.error = 'City already exist or server error';
        }
        this.success = '';
      },
    });
  }

  editCity(c: ICity) {
    this.isEdit = true;
    this.newCity = { ...c };
  }

  updateCity() {
    if (!this.newCity.id) return;

    this.cityService.update(this.newCity.id!, this.newCity).subscribe({
      next: (res) => {
        this.success = 'City updated successfully';

        this.loadcities();
        this.resetForm();
      },
      error: (err) => {
        this.error = err.error || err.message || 'Failed to update';
        console.error(err);
      },
    });
  }
  deleteCity(id: number) {
    if (!confirm('Are you sure to delete ?')) return;

    this.cityService.delete(id).subscribe({
      next: (res: any) => {
        this.success = res;
        this.error = '';
        this.loadcities();
      },
      error: (err) => {
        this.error = err.error || err.message || 'Failed to delete';
        console.error(err);
      },
    });
  }
  resetForm() {
    this.isEdit = false;
    this.newCity = {
      name: '',
    };
  }
}
