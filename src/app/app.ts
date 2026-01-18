import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent {
  form!: FormGroup;
  bmiValue: number | null = null;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      weightKg: [null, [Validators.required, Validators.min(1), Validators.max(500)]],
      heightCm: [null, [Validators.required, Validators.min(30), Validators.max(300)]],
    });
  }

  calculate(): void {
    if (this.form.invalid) {
      this.bmiValue = null;
      this.form.markAllAsTouched();
      return;
    }

    const weightKg = this.form.value.weightKg;
    const heightCm = this.form.value.heightCm;

    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);

    this.bmiValue = Math.round(bmi * 100) / 100;
  }

  reset(): void {
    this.form.reset();
    this.bmiValue = null;
  }

  get weightKg() {
    return this.form.get('weightKg');
  }

  get heightCm() {
    return this.form.get('heightCm');
  }
}
