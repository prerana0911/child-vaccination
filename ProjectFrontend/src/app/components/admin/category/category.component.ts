import { Component, ElementRef, ViewChild } from '@angular/core';
import { CategoryService, ICategory } from '../../../service/category.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent {
  categories: ICategory[] =[];
  newCategory:ICategory={name:'',imageUrl:''};
  imagePreview:string | null = null;
  
  isEdit: boolean = false;

  success: string = '';
  error: string = '';

  @ViewChild('fileInput') fileInput!: ElementRef;
  
  constructor(private categoryService:CategoryService){}

  ngOnInit(): void {
      this.loadCategories();
  }
  loadCategories(){
    this.categoryService.getAll().subscribe({
      next:(res: ICategory[])=>{
      //  
        this.categories =res;
        console.log("Categories from backend:",res);
      },
      error:(err: any)=>{
        console.error("Error Fetching categories:",err);
      }
    });
  }

    onImageSelected(event:any){
      const file = event.target.files[0];
      if(!file) return;

      const reader = new FileReader();
      reader.onload =() =>{
        this.newCategory.imageUrl = reader.result as string;
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
    
    addCategory() {
    this.categoryService.add(this.newCategory).subscribe({
      next: () => {
         alert("Category added successfully");
        this.resetForm();
        this.loadCategories();
      },
      error:(err:any)=>{
      this.error = err.error || err.message || "Registration Failed";
      console.error("Error while register",err);
    }
    });
  }


  
  editCategory(c:ICategory){
    this.isEdit =true;
    this.newCategory ={... c};
    this.imagePreview = c.imageUrl;
  }
  updateCategory() {
    if(!this.newCategory.id)
      return;
  this.categoryService.update(this.newCategory.id!, this.newCategory).subscribe({
    next: () => {
       alert("Category updated successfully");
      this.resetForm();
      this.loadCategories();
    },
    error: (err) =>{
      this.error = err.error || err.message || "Failed to update";
       console.error(err);

    }
       
  });
}
  
 deleteCategory(id: number){
  if(!confirm("Are you sure to delete ?")) return;

  this.categoryService.delete(id).subscribe({
    next: () => {
      alert("Category deleted successfully");
      this.loadCategories();
    },
    error: (err) => {
      this.error = err.error || err.message || "Failed to delete";
      console.error(err);
    }
  });
}
  resetForm(){
    this.isEdit = false;
    this.newCategory = {name:'',imageUrl:''};
    this.imagePreview = null;

    if(this.fileInput){
    this.fileInput.nativeElement.value = '';
  }
    
    }

}
