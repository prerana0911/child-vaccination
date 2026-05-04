import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CutomerService } from '../../../service/customer.service';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent implements OnInit{
 child:any = {};
  children:any[] = [];
  customerId:any;

  constructor(private service:CutomerService){}

  ngOnInit() {
  console.log("CustomerId from storage:", localStorage.getItem('customerId'));

  this.customerId = Number(localStorage.getItem('customerId'));

  if (!this.customerId) {
    alert("Customer not logged in properly");
    return;
  }

  this.loadChildren();
}

  addChild(){
  if(!this.child.name || !this.child.birthDate){
    alert("Please fill required fields");
    return;
  }
  const payload = {
  name: this.child.name,
  birthDate: this.child.birthDate, 
  age: Number(this.child.age),     
  weight: Number(this.child.weight),
  height: Number(this.child.height),
  medicalHistory: this.child.medicalHistory || ""
};
  console.log("Sending data:", payload);

  this.service.addChild(this.customerId, payload).subscribe({
    next: () => {
      alert("Child Added");
      this.child = {};
      this.loadChildren();
    },
    error: (err) => {
      console.log(err);
      alert("Error: " + (err.error?.message || "Something went wrong"));
    }
  });
}

  calculateAge() {
  if (!this.child.birthDate) return;

  const birthDate = new Date(this.child.birthDate);
  const today = new Date();

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  this.child.ageData = { years, months, days };

  
  if (years > 0) {
   this.child.age = years;
   this.child.ageDisplay=`${years} year(s)`;
  } else if (months > 0) {
   this.child.age = 0;
   this.child.ageDisplay=`${months} month(s)`;
  } else {
    this.child.age = 0;
    this.child.ageDisplay=`${days} day(s)`;
  }
}


getAge(birthDate: string): string {
  if (!birthDate) return '';

  const birth = new Date(birthDate);
  const today = new Date();

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  if (years > 0) return `${years} year(s)`;
  if (months > 0) return `${months} month(s)`;
  return `${days} day(s)`;
}

  loadChildren(){
    this.service.getChildren(this.customerId).subscribe((res:any)=>{
      this.children = res;
    });
  }
  editChild(childData: any) {
  this.child = {
    ...childData,
    birthDate: childData.birthDate?.split('T')[0]
  };
}

 updateChild() {
  const payload = {
    name: this.child.name,
    birthDate: this.child.birthDate,
    age: Number(this.child.age),
    weight: Number(this.child.weight),
    height: Number(this.child.height),
    medicalHistory: this.child.medicalHistory || ""
  };

  this.service.updateChild(this.child.id, payload).subscribe({
    next: () => {
      alert("Child Updated Successfully");
      this.child = {};
      this.loadChildren();
    },
    error: (err) => {
      console.log(err);
      alert("Update Failed");
    }
  });
}

deleteChild(childId: number) {
  if (confirm("Are you sure you want to delete this child?")) {
    this.service.deleteChild(childId).subscribe({
      next: (res) => {
        alert(res);
        this.loadChildren();
      },
      error: (err) => {
        console.log(err);
        alert("Failed to delete child");
      }
    });
  }
}

}
