import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonButton, IonButtons, IonMenuButton } from '@ionic/angular/standalone';
import { SupabaseService } from '../services/supabase.service';
import { UsuariosService } from '../services/usuarios.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonItem, IonButton, ReactiveFormsModule, IonButtons, IonMenuButton]
})
export class LoginPage {
  form: FormGroup;
  errorMessage = '';

  constructor(
    private fb: FormBuilder, 
    private sb: SupabaseService, 
    private us: UsuariosService,
    private router: Router
  ) {
      this.form = this.fb.group({
        email: ['', [Validators.required]],
        password: ['', [Validators.required]]
      });
    }

  async login() {
    const { email, password } = this.form.value;
    const { data, error } = await this.sb.login(email, password);

    if (error) {
      this.errorMessage = error.message;
    } else {
      console.log('Usuario logueado:', data);
      this.router.navigate(['/']);
    }
  }

}
