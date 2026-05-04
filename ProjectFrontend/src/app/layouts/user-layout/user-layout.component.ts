import { Component, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './user-layout.component.html',
  styleUrl: './user-layout.component.css'
})
export class UserLayoutComponent {
   constructor(private router:Router){}

  @HostListener('window:keydown',['$event'])
  handleShortcut(event:KeyboardEvent){
    if(event.altKey && event.key.toLowerCase()==='a'){
      console.log('Shortcut triggered');
      this.router.navigate(['/admin/login']);
    }
  }
    
}
