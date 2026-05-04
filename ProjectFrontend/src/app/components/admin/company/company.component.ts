import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CompanyService, ICompany } from '../../../service/company.service';

@Component({
  selector: 'app-company',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './company.component.html',
  styleUrl: './company.component.css'
})
export class CompanyComponent {
   
  companies:ICompany[] = [];
  newCompany:ICompany={name:'',logoUrl:''};

  logoPreview:string | null = null;
  
  isEdit: boolean = false;

  success: string = '';
  error: string = '';

  @ViewChild('fileInput') fileInput!: ElementRef;
  
  constructor(private companyService:CompanyService){}

  ngOnInit(): void {
      this.loadCompanies();
  }

  loadCompanies(){
    this.companyService.getAll().subscribe({
      next:(res:ICompany[])=>{
        this.companies = res;
        console.log("Companies from backend:",res);
      },
       error:(err: any)=>{
        console.error("Error Fetching categories:",err);
      }
    });
  }

  onLogoSelected(event:any){
      const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    const result = reader.result as string;
    this.newCompany.logoUrl = result;
    this.logoPreview = result;
  };

  reader.readAsDataURL(file);
    }

     addCompany() {
    this.companyService.add(this.newCompany).subscribe({
      next: () => {
         alert("Company added successfully");
        this.resetForm();
        this.loadCompanies();
      },
      error:(err:any)=>{
      this.error = err.error || err.message;
      console.error("Error while adding company",err);
    }
    });
  }

  editCompany(c:ICompany){
     this.isEdit = true;
     this.newCompany = { ...c };
     this.logoPreview = c.logoUrl;

  if (this.fileInput) {
    this.fileInput.nativeElement.value = '';
  }
  }

  updateCompany() {
    if(!this.newCompany.id)
      return;
  this.companyService.update(this.newCompany.id!, this.newCompany).subscribe({
    next: () => {
       alert("Company updated successfully");
      this.resetForm();
      this.loadCompanies();
    },
    error: (err) =>{
      this.error = err.error || err.message || "Failed to update";
       console.error(err);
      }
    });
}

  deleteCompany(id: number){
  if(!confirm("Are you sure to delete ?")) return;

  this.companyService.delete(id).subscribe({
    next: () => {
      alert("Company deleted successfully");
      this.loadCompanies();
    },
    error: (err) => {
      this.error = err.error || err.message || "Failed to delete";
      console.error(err);
    }
  });
}

    resetForm(){
      this.isEdit = false;
  this.newCompany = { name: '', logoUrl: '' };
  this.logoPreview = null;

  setTimeout(() => {
    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }, 0);
    }

}
