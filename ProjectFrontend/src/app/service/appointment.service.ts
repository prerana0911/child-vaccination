import { Injectable } from '@angular/core';
import { API_BASE_URL } from './api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface IAppointment {

  id?: number;
  childName: string;
  age: number;
  gender: string;
  vaccineName: string;
  appointmentDate: string;
  status?: string;
  amount?: number;
  paymentStatus?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private apiUrl = `${API_BASE_URL}/appointments`;

  constructor(private http: HttpClient) { }

  //Book Appointment
  bookAppointment(appointment: IAppointment): Observable<IAppointment> {
    return this.http.post<IAppointment>(this.apiUrl, appointment);
  }

  // Get All Appointments
  getAllAppointments(): Observable<IAppointment[]> {
    return this.http.get<IAppointment[]>(this.apiUrl);
  }

  // Get Appointment by ID
  getAppointmentById(id: number): Observable<IAppointment> {
    return this.http.get<IAppointment>(`${this.apiUrl}/${id}`);
  }

  // Mark Appointment as Completed
  completeAppointment(id: number): Observable<IAppointment> {
    return this.http.put<IAppointment>(`${this.apiUrl}/${id}/complete`, {});
  }

 
}
