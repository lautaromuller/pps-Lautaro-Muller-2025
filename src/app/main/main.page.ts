import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton, IonButton } from '@ionic/angular/standalone';
import { SupabaseService } from '../services/supabase.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main',
  templateUrl: './main.page.html',
  styleUrls: ['./main.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton, IonButton]
})
export class MainPage {
  isLoggedIn = false;

  constructor(
    public sb: SupabaseService,
    private router: Router
  ) { }

  logOut() {
    this.sb.logout();
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }

  logIn() {
  this.router.navigate(['/login']);
}

}
