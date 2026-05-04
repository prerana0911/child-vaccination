import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PaymentService } from '../../../service/payment.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css'
})
export class PaymentComponent implements OnInit{
  paymentForm!: FormGroup;

  appointmentId!: number;

  vaccineName: string = '';
  amount: number = 0;
  netAmount: number = 0;

  submitting = false;
  successMessage = '';

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private paymentService: PaymentService,
    private router: Router
  ) {}

  ngOnInit() {
     //get appointment id
    this.appointmentId = Number(this.route.snapshot.paramMap.get('id'));

    if (!this.appointmentId) {
      alert("Invalid Appointment");
      this.router.navigate(['/appointments']);
      return;
    }

    //fetch appointment details
    this.paymentService.getAppointmentById(this.appointmentId).subscribe({
      next: (res: any) => {
        this.vaccineName = res.vaccineName;
        this.amount = res.amount;
        this.netAmount = this.amount;
      },
      error: (err) => console.error(err)
    });

    // form
    this.paymentForm = this.fb.group({
      paymentMethod: ['CASH', Validators.required]
    });
  }

  // PAY NOW (CASH / UPI / CARD)
  payNow() {

    if (this.paymentForm.invalid) return;

    this.submitting = true;

    const method = this.paymentForm.value.paymentMethod;

   
    // CASH / UPI FLOW
    
    if (method === 'CASH' || method === 'UPI') {

      const paymentData = {
        appointmentId: this.appointmentId,
        amount: this.netAmount,
        paymentMethod: method,
        transactionRef: method + '-' + Date.now()
      };

      this.paymentService.makePayment(paymentData).subscribe({
        next: () => {
          this.successMessage = "Payment Successful 🎉";
          this.submitting = false;

          this.router.navigate(['/payment-success'], {
            queryParams: { appointmentId: this.appointmentId }
          });
        },
        error: (err) => {
          console.error(err);
          this.submitting = false;
        }
      });
    }

    // STRIPE CARD FLOW
   
    else if (method === 'CARD') {

      this.paymentService.createStripeSession(this.appointmentId).subscribe({
        next: (res: any) => {

          //redirect to Stripe checkout page
          window.location.href = res.url;

        },
        error: (err) => {
          console.error(err);
          this.submitting = false;
        }
      });
    }
    
  }
}
