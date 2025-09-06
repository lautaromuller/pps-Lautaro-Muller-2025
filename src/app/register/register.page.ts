import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonButton, IonInput, IonButtons, IonMenuButton } from '@ionic/angular/standalone';
import { SupabaseService } from '../services/supabase.service';
import { UsuariosService } from '../services/usuarios.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, ReactiveFormsModule, IonItem, IonButton, IonInput, IonButtons, IonMenuButton],
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss']
})
export class RegisterPage {
  form: FormGroup;
  errorMessage = '';
  successMessage = '';

  usuariosRapidos = [
    { id: 1, mail: 'lautaro8520@gmail.com', password: '123456', nombre: 'Lautaro Muller' },
    { id: 2, mail: 'candela@gmail.com', password: 'password', nombre: 'Candela Castaño' },
    { id: 3, mail: 'german@gmail.com', password: '666666', nombre: 'German Ibañez' },
  ];

  constructor(
    private fb: FormBuilder, 
    private sb: SupabaseService, 
    private us: UsuariosService,
    private router: Router
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordsIguales('password', 'confirmPassword') });
  }

  async sesionRapida(mail: string, password: string) {
    await this.sb.login(mail, password);
    this.router.navigate(['/']);
  }

   passwordsIguales(pass: string, confirm: string) {
    return (group: AbstractControl): ValidationErrors | null => {
      const p = group.get(pass)?.value;
      const c = group.get(confirm)?.value;
      return p === c ? null : { noCoinciden: true };
    };
  }

  async register() {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.value;
    const { data, error } = await this.sb.signUp(email, password);

    if (error) {
      this.errorMessage = error.message;
    } else {
      this.successMessage = '✅ Registro exitoso!';
      console.log('Usuario registrado:', data);
      this.form.reset();
      this.router.navigate(['/']);
      this.successMessage = '';
    }
  }
}