import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FeedbackService } from '../../../service/feedback.service';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.css'
})
export class FeedbackComponent implements OnInit{
  errorMessage: string = '';
  feedbackForm!:FormGroup
  submitting=false;
  submitted=false;

  constructor(private fb : FormBuilder,private feedbackService: FeedbackService){}
  ngOnInit(): void {
    this.feedbackForm=this.fb.group({
      name:['',[Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      hospitalName:['',[Validators.required]],
      doctorKnowledge:[0,[Validators.required]],
      nurseKnowledge:[0,[Validators.required]],
      waitingTime:[0,[Validators.required]],
      hygiene:[0,[Validators.required]],
      message:['',[Validators.required]]
    });
  }
  setRating(controlName: string, rating: number) {
    this.feedbackForm.get(controlName)?.setValue(rating);
  }

  submit() {
    if (this.feedbackForm.invalid) return;

    this.submitting = true;

    this.feedbackService.submit(this.feedbackForm.value).subscribe({
      next: () => {
        this.submitting = false;
        this.submitted = true;

        
        this.feedbackForm.reset({
          doctorKnowledge: 0,
          nurseKnowledge: 0,
          waitingTime: 0,
          hygiene: 0
        });
         setTimeout(() => {
          this.submitted = false;
          }, 3000);
      },
      error: (err) => {
        this.submitting = false;
        if (err.error && err.error.message) {
        this.errorMessage = err.error.message;
      } else if (typeof err.error === 'string') {
        this.errorMessage = err.error;
      } else {
        this.errorMessage = "Something went wrong. Please try again.";
      }
      }
    });
  }


}
