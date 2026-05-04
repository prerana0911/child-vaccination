import { CommonModule, JsonPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PaymentService } from '../../../service/payment.service';

@Component({
  selector: 'app-payment-success',
  standalone: true,
  imports: [CommonModule, JsonPipe],
  templateUrl: './payment-success.component.html',
  styleUrl: './payment-success.component.css'
})
export class PaymentSuccessComponent implements OnInit {
   payment: any;
  loading = true;

  sessionId!: string;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private paymentService: PaymentService
  ) {}

  ngOnInit(): void {

    //Stripe session id
    this.sessionId = this.route.snapshot.queryParamMap.get('session_id') || '';

    if (!this.sessionId) {
      alert("Invalid payment session");
      this.router.navigate(['/appointments']);
      return;
    }

    // confirm payment from backend
    this.paymentService.confirmPayment(this.sessionId).subscribe({
      next: (res) => {
        this.payment = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.router.navigate(['/appointments']);
      }
    });
  }
}
