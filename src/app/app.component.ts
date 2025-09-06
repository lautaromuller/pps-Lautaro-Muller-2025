import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonApp, IonRouterOutlet, IonMenu, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonMenuToggle } from '@ionic/angular/standalone';
import { SupabaseService } from './services/supabase.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonRouterOutlet, IonApp, IonMenu, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, RouterLink, IonList, IonMenuToggle, CommonModule],
})
export class AppComponent {

  constructor(
    public sb: SupabaseService
  ) { 
  }
}
