import { Component } from '@angular/core';
import { EnquiryService } from '../../../service/enquiry.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-enquiry',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule,JsonPipe],
  templateUrl: './enquiry.component.html',
  styleUrl: './enquiry.component.css'
})
export class EnquiryComponent {
  constructor(private enquiryService:EnquiryService){

  }

EnquiryForm:FormGroup=new FormGroup({
    name:new FormControl("",[Validators.required,Validators.minLength(4),Validators.pattern('^[a-zA-Z ]*$')]),
    email:new FormControl("",[Validators.required,Validators.email]),
    mobile:new FormControl("",[Validators.required,Validators.pattern('^[0-9]{10}$')]),
    subject:new FormControl("",[Validators.required]),
    message:new FormControl("",[Validators.required,Validators.minLength(10)])
   });
   formsvalue:boolean=false;
  

  save(){
    if(this.EnquiryForm.invalid){
      this.EnquiryForm.markAllAsTouched();
      return;
    }

      this.enquiryService.submit(this.EnquiryForm.value).subscribe({
        next:()=>{
          alert("Enquiry Submitted!!!!");
        },
        error:(err: any)=>{
          console.log(err);
          alert("failed to submit");
        }
      })

    // this.formsvalue = this.EnquiryForm.value;
  }
  resetForm(){
    this.EnquiryForm.reset();
    this.formsvalue=false;
  }

}
