import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

// ── Angular Material Modules ──
import { MatCardModule }        from '@angular/material/card';
import { MatFormFieldModule }   from '@angular/material/form-field';
import { MatInputModule }       from '@angular/material/input';
import { MatIconModule }        from '@angular/material/icon';
import { MatSelectModule }      from '@angular/material/select';
import { MatDatepickerModule }  from '@angular/material/datepicker';
import { MatNativeDateModule }  from '@angular/material/core';
import { MatRadioModule }       from '@angular/material/radio';
import { MatSliderModule }      from '@angular/material/slider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatCheckboxModule }    from '@angular/material/checkbox';
import { MatTooltipModule }     from '@angular/material/tooltip';
import { MatButtonModule }      from '@angular/material/button';
import { MatDividerModule }     from '@angular/material/divider';

// ──────────────────────────────────────────────
// Custom Validator: password strength
// ──────────────────────────────────────────────
function passwordStrengthValidator(control: AbstractControl): ValidationErrors | null {
  const value: string = control.value || '';
  const hasUpperCase = /[A-Z]/.test(value);
  const hasNumber    = /[0-9]/.test(value);
  const hasSpecial   = /[^A-Za-z0-9]/.test(value);
  const isLongEnough = value.length >= 8;

  if (!isLongEnough || !hasUpperCase || !hasNumber || !hasSpecial) {
    return { passwordStrength: { hasUpperCase, hasNumber, hasSpecial, isLongEnough } };
  }
  return null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatRadioModule,
    MatSliderModule,
    MatSlideToggleModule,
    MatCheckboxModule,
    MatTooltipModule,
    MatButtonModule,
    MatDividerModule,
  ],
  templateUrl: './register.component.html',
  styleUrl:    './register.component.css'
})
export class RegisterComponent implements OnInit {

  registerForm!: FormGroup;
  isSubmitted  = false;
  hidePassword = true;

  // ── Theme state ──
  isDarkMode = signal(true);
  themeClass = computed(() => this.isDarkMode() ? 'theme-dark' : 'theme-light');

  toggleTheme(): void {
    this.isDarkMode.update(v => !v);
  }

  // Date constraints: user must be at least 13 years old
  readonly today   = new Date();
  readonly minDate = new Date(1900, 0, 1);
  readonly maxDate = new Date(
    this.today.getFullYear() - 13,
    this.today.getMonth(),
    this.today.getDate()
  );

  readonly roles = [
    { value: 'frontend',  label: 'Frontend Developer'   },
    { value: 'backend',   label: 'Backend Developer'    },
    { value: 'fullstack', label: 'Full-Stack Developer'  },
    { value: 'devops',    label: 'DevOps Engineer'      },
    { value: 'designer',  label: 'UI/UX Designer'       },
    { value: 'pm',        label: 'Product Manager'      },
  ];

  readonly genderOptions = [
    { value: 'male',       label: 'Male'              },
    { value: 'female',     label: 'Female'            },
    { value: 'non-binary', label: 'Non-binary'        },
    { value: 'prefer-not', label: 'Prefer not to say' },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      username:     ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(30),
        Validators.pattern(/^[a-zA-Z0-9_]+$/)
      ]],
      email:        ['', [Validators.required, Validators.email]],
      password:     ['', [Validators.required, passwordStrengthValidator]],
      address:      ['', [Validators.required, Validators.minLength(5)]],
      role:         ['', Validators.required],
      birthDate:    [null, Validators.required],
      gender:       ['', Validators.required],
      skillLevel:   [1],
      newsletter:   [false],
      agreeToTerms: [false, Validators.requiredTrue],
    });
  }

  // ── Convenience getter ──
  get f() { return this.registerForm.controls; }

  // ── Skill level label (getter for template display) ──
  get skillLevelLabel(): string {
    const v = this.f['skillLevel'].value;
    if (v <= 2) return 'Beginner';
    if (v <= 4) return 'Elementary';
    if (v <= 6) return 'Intermediate';
    if (v <= 8) return 'Advanced';
    return 'Expert';
  }

  /**
   * formatSkillLabel — bound to MatSlider [displayWith].
   * MUST be a method (not a getter) so Angular can pass it as a function reference.
   * @param value  The raw numeric slider value
   * @returns      String shown in the slider thumb tooltip
   */
  formatSkillLabel(value: number): string {
    return `${value}`;
  }

  // ── Password hint for MatTooltip ──
  readonly passwordHint =
    'Min 8 characters · At least 1 uppercase letter · 1 number · 1 special character (e.g. @, #, !)';

  // ── Decomposed password error messages ──
  get passwordErrors(): string[] | null {
    const errs = this.f['password'].errors?.['passwordStrength'];
    if (!errs) return null;
    const msgs: string[] = [];
    if (!errs.isLongEnough) msgs.push('at least 8 characters');
    if (!errs.hasUpperCase) msgs.push('one uppercase letter');
    if (!errs.hasNumber)    msgs.push('one number');
    if (!errs.hasSpecial)   msgs.push('one special character');
    return msgs;
  }

  // ── Submit handler ──
  onSubmit(): void {
    this.registerForm.markAllAsTouched();
    if (this.registerForm.valid) {
      this.isSubmitted = true;
    }
  }

  // ── Reset ──
  resetForm(): void {
    this.registerForm.reset({ skillLevel: 1, newsletter: false, agreeToTerms: false });
    this.isSubmitted = false;
  }
}
