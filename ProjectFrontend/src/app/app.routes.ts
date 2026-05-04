import { Routes } from '@angular/router';
import { UserLayoutComponent } from './layouts/user-layout/user-layout.component';
import { AdminLoginComponent } from './components/admin/admin-login/admin-login.component';
import { adminAuthGuard } from './guards/admin-auth.guard';

import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { HospitalLayoutComponent } from './layouts/hospital-layout/hospital-layout.component';
import { CustomerLayoutComponent } from './layouts/customer-layout/customer-layout.component';
import { customerAuthGuard } from './guards/customer-auth.guard';
import { AboutUsComponent } from './components/user/about-us/about-us.component';
import { VaccineDetailComponent } from './components/user/vaccine-detail/vaccine-detail.component';
import { BookHomeVaccineComponent } from './components/user/book-home-vaccine/book-home-vaccine.component';

export const routes: Routes = [
    {path:'',
        component:UserLayoutComponent,
        children:[
            {path:'',loadComponent:()=>import('./components/user/home/home.component').then(m=>m.HomeComponent)},
            {path:'home',loadComponent:()=>import('./components/user/home/home.component').then(m=>m.HomeComponent)},
            {path:'enquiry',loadComponent:()=>import('./components/user/enquiry/enquiry.component').then(m=>m.EnquiryComponent)},
            {path: 'search-center',loadComponent: () =>import('./components/user/search-center/search-center.component').then(m => m.SearchCenterComponent)},
            {path: 'about-us', loadComponent: () => import('./components/user/about-us/about-us.component').then(m => m.AboutUsComponent)},
            {path: 'vaccine-detail', loadComponent: () => import('./components/user/vaccine-detail/vaccine-detail.component').then(m => m.VaccineDetailComponent)},
            {path: 'book-home-vaccine', loadComponent: () => import('./components/user/book-home-vaccine/book-home-vaccine.component').then(m => m.BookHomeVaccineComponent)}

        ]
    },
    // Standalone Routes for Login/Signup (No Navbar/Footer)
    {path:'login',loadComponent:()=>import('./components/user/login/login.component').then(m=>m.LoginComponent)},
    {path:'signup',loadComponent:()=>import('./components/user/customer/customer.component').then(m=>m.CustomerComponent)},
    {path:'hospital-login',loadComponent:()=>import('./components/hospital/hospital-login/hospital-login.component').then(m=>m.HospitalLoginComponent)},
    {path:'hospital-register',loadComponent:()=>import('./components/hospital/hospital/hospital.component').then(m=>m.HospitalComponent)},
    {
    path:'customer',
    component:CustomerLayoutComponent,
    canActivate:[customerAuthGuard],
    children:[
      {path:'home',loadComponent:()=>import('./components/customer/home/home.component').then(m=>m.HomeComponent)},
      {path:'feedback',loadComponent:()=>import('./components/customer/feedback/feedback.component').then(m=>m.FeedbackComponent)},
      {path:'child',loadComponent:()=>import('./components/customer/child/child.component').then(m=>m.ChildComponent)},
      {path:'search-vaccine',loadComponent:()=>import('./components/customer/search-vaccine/search-vaccine.component').then(m=>m.SearchVaccineComponent)},
      { path: 'Appointment', loadComponent: () => import('./components/customer/appointment/appointment.component').then(m=>m.AppointmentComponent)},
      { path: 'payment', loadComponent: () => import('./components/customer/payment/payment.component').then(m => m.PaymentComponent) },
      { path: 'payment-success', loadComponent: () => import('./components/customer/payment-success/payment-success.component').then(m => m.PaymentSuccessComponent) },
      { path: 'payment-failed', loadComponent: () => import('./components/customer/payment-failed/payment-failed.component').then(m => m.PaymentFailedComponent) },

    ]
    },
    
    {
       path:'hospital',
       component:HospitalLayoutComponent,
       children:[
      {path:'home',loadComponent:()=>import('./components/hospital/hospital/hospital.component').then(m=>m.HospitalComponent)},
      {path:'hospital-login',loadComponent:()=>import('./components/hospital/hospital-login/hospital-login.component').then(m=>m.HospitalLoginComponent)},
      {path:'hospital-profile',loadComponent:()=>import('./components/hospital/hospital-myprofile/hospital-myprofile.component').then(m=>m.HospitalMyprofileComponent)},
      {path:'add-vaccine', loadComponent:()=>import('./components/hospital/vaccine/vaccine.component').then(m=>m.VaccineComponent)},
    ]
    },
    {
        path:'admin/login',
        component:AdminLoginComponent
    
    },
   {
    path:'admin',
    component:AdminLayoutComponent,
        canActivate:[adminAuthGuard],
        children:[
            {path:'dashboard',loadComponent:()=>import('./components/admin/dashboard/dashboard.component').then(m=>m.DashboardComponent)},
            {path:'categories',loadComponent:()=> import('./components/admin/category/category.component').then(m=>m.CategoryComponent)},
            {path:'company',loadComponent:()=>import('./components/admin/company/company.component').then(m=>m.CompanyComponent)},
            {path:'city',loadComponent:()=>import('./components/admin/city/city.component').then(m=>m.CityComponent)}
        ]
    }
];
