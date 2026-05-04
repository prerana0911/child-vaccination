import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HospitalService } from '../../../service/hospital.service';
import { CompanyService, ICompany } from '../../../service/company.service';

@Component({
  selector: 'app-vaccine',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './vaccine.component.html',
  styleUrl: './vaccine.component.css'
})
export class VaccineComponent implements OnInit{
  vaccine:any = {};
  vaccines:any[] = [];
  companies:ICompany[]=[];
  hospitalId:any;

  constructor(private service:HospitalService,
    private companyService:CompanyService
  ){}



  // ngOnInit(): void {
  //    this.hospitalId = localStorage.getItem('hospitalId');
  //    console.log("Hospital ID:", this.hospitalId);
  //     if (!this.hospitalId) {
  //     alert("Hospital not logged in properly");
  //     return;
  //   }
  //   this.loadVaccines();
  // }

  //  addVaccine(){
  //   this.service.addVaccine(this.hospitalId, this.vaccine).subscribe(()=>{
  //     alert("Vaccine Added");
  //     this.loadVaccines();
  //   });
  // }

  // loadVaccines(){
  //   this.service.getHospitalVaccines(this.hospitalId).subscribe((res:any)=>{
  //     this.vaccines = res;
  //   });
  // }
 ngOnInit() {
    this.hospitalId = Number(localStorage.getItem('hospitalId'));

    console.log("Hospital ID:", this.hospitalId);

    this.loadVaccines();
    this.loadCompanies();
  }

  addVaccine() {
    if (!this.vaccine.name) {
      alert("Please enter vaccine name");
      return;
    }

    const payload = {
      name: this.vaccine.name,
      companyName: this.vaccine.companyName,
      mfgDate: this.vaccine.mfgDate,
      expiryDate: this.vaccine.expiryDate,
      weekInfo: this.vaccine.weekInfo,
      price: Number(this.vaccine.price)
    };

    console.log("Sending Vaccine:", payload);

    this.service.addVaccine(this.hospitalId, payload).subscribe({
      next: () => {
        alert("Vaccine Added Successfully");
        this.vaccine = {};
        this.loadVaccines();
      },
      error: (err) => {
        console.log(err);
        alert("Add Failed");
      }
    });
  }

  loadVaccines() {
    this.service.getHospitalVaccines(this.hospitalId).subscribe((res: any) => {
      console.log("Vaccines:", res);
      this.vaccines = res;
    });
  }
  loadCompanies() {
  this.companyService.getAll().subscribe({
    next: (res) => {
      this.companies = res;
      console.log("Companies:", res);
    },
    error: (err) => {
      console.log(err);
    }
  });
}

  editVaccine(vaccineData: any) {
    this.vaccine = {
      ...vaccineData,
      mfgDate: vaccineData.mfgDate?.split('T')[0],
      expiryDate: vaccineData.expiryDate?.split('T')[0]
    };
  }

  updateVaccine() {
    const payload = {
      name: this.vaccine.name,
      companyName: this.vaccine.companyName,
      mfgDate: this.vaccine.mfgDate,
      expiryDate: this.vaccine.expiryDate,
      weekInfo: this.vaccine.weekInfo,
      price: Number(this.vaccine.price)
    };

    this.service.updateVaccine(this.vaccine.id, payload).subscribe({
      next: () => {
        alert("Vaccine Updated Successfully");
        this.vaccine = {};
        this.loadVaccines();
      },
      error: (err) => {
        console.log(err);
        alert("Update Failed");
      }
    });
  }

  deleteVaccine(vaccineId: number) {
    if (confirm("Are you sure you want to delete this vaccine?")) {
      this.service.deleteVaccine(vaccineId).subscribe({
        next: (res) => {
          alert(res);
          this.loadVaccines();
        },
        error: (err) => {
          console.log(err);
          alert("Delete Failed");
        }
      });
    }
  }


}
