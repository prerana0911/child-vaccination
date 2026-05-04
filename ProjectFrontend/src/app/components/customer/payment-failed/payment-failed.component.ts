import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PaymentService } from '../../../service/payment.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-payment-failed',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment-failed.component.html',
  styleUrl: './payment-failed.component.css'
})
export class PaymentFailedComponent {
  sessionId!: string;
  errorMessage = '';
  loading = true;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private paymentService: PaymentService
  ) {}

  ngOnInit(): void {

    // Stripe session id
    this.sessionId = this.route.snapshot.queryParamMap.get('session_id') || '';

    if (!this.sessionId) {
      this.errorMessage = "Invalid payment session";
      this.loading = false;
      return;
    }

    // confirm failure from backend
    this.paymentService.confirmPayment(this.sessionId).subscribe({
      next: () => {
        // If somehow success → redirect
        this.router.navigate(['/payment-success'], {
          queryParams: { session_id: this.sessionId }
        });
      },
      error: () => {
        this.errorMessage = "Payment Failed or Cancelled";
        this.loading = false;
      }
    });
  }

}
