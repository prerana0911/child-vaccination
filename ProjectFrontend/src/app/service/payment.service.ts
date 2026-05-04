import { Injectable } from '@angular/core';
import { API_BASE_URL } from './api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface IPaymentDTO {
  appointmentId: number;

  amount: number;

  paymentMethod: string;

  transactionRef: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

 private apiUrl = `${API_BASE_URL}/payments`;

  constructor(private http: HttpClient) { }

  // Make Payment (CASH / UPI / CARD fallback)
  makePayment(data: IPaymentDTO): Observable<any> {
    return this.http.post(`${this.apiUrl}/save`, data);
  }

  //Get payment by appointment
  getPaymentByAppointment(appointmentId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/appointment/${appointmentId}`);
  }

  // Get payment by id
  getPaymentById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // Get appointment details (vaccine + amount)
  getAppointmentById(id: number): Observable<any> {
    return this.http.get(`${API_BASE_URL}/appointments/${id}`);
  }

  //  Stripe - Create Checkout Session
  createStripeSession(appointmentId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/create-session?appointmentId=${appointmentId}`,
      {}
    );
  }

  // Stripe - Confirm Payment after success redirect
  confirmPayment(sessionId: string): Observable<any> {
    return this.http.get( `${this.apiUrl}/confirm-payment?sessionId=${sessionId}`
    );
  }
}
