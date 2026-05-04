import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppointmentService, IAppointment } from '../../../service/appointment.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './appointment.component.html',
  styleUrl: './appointment.component.css'
})
export class AppointmentComponent implements OnInit {
  appointmentForm!: FormGroup;
  submitting = false;
  successMessage = '';
  children: any[] = [];
  customerId = 1;

  
  constructor(
    private fb: FormBuilder,
    private appointmentService: AppointmentService,
    private route: ActivatedRoute,
    private childService: 
  ) { }

  ngOnInit() {

    this.appointmentForm = this.fb.group({
       childId: ['', Validators.required],
      vaccineName: ['', Validators.required],
      appointmentDate: ['', Validators.required],
      amount: [0]
    });

    // auto update amount when vaccine changes
    this.appointmentForm.get('vaccineName')?.valueChanges.subscribe(value => {
      this.updateAmount(value);
    });

    // Read query params for pre-filled vaccine name
    this.route.queryParams.subscribe(params => {
      if (params['vaccineName']) {
        const vaccineName = params['vaccineName'];
        // ensure vaccine price exists or add a default
        if (!this.vaccinePrices[vaccineName]) {
          this.vaccinePrices[vaccineName] = 500; // default price for unknown vaccines
        }

        // Add to options if it doesn't exist
        if (!this.vaccineOptions.includes(vaccineName)) {
          this.vaccineOptions.push(vaccineName);
        }

        this.appointmentForm.patchValue({
          vaccineName: vaccineName
        });
      }
    });
  }

  //Auto price set
  updateAmount(vaccine: string) {
    const price = this.vaccinePrices[vaccine] || 0;
    this.appointmentForm.patchValue({
      amount: price
    });
  }

  // Book Appointment
  bookAppointment() {

    if (this.appointmentForm.invalid) return;

    this.submitting = true;

    const data: IAppointment = this.appointmentForm.value;

    this.appointmentService.bookAppointment(data).subscribe({
      next: (res) => {
        this.successMessage = "Appointment Booked Successfully 🎉";
        this.appointmentForm.reset();
        this.submitting = false;
      },
      error: (err) => {
        console.error(err);
        this.submitting = false;
      }
    });
  }


}
