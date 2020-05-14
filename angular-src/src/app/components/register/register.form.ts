import { FormGroup, FormBuilder, AbstractControl, FormControl, Validators, FormArray, ValidationErrors } from '@angular/forms';
import { Injectable } from '@angular/core';

@Injectable()
export class RegisterForm {

    form: FormGroup;

    constructor(private fb: FormBuilder) {
        this.form = this.buildForm();
    }

    private buildForm(): FormGroup {
        return this.fb.group({
                    'firstNameControl': [null, Validators.required],
                    'lastNameControl': [null, Validators.required],
                    'userNameControl': [null, Validators.required],
                    'emailControl': [null, Validators.required],
                    'jobDescriptionControl': [null, Validators.required],
                    'addressControl': ['', Validators.required],
                    'mobilePhoneControl': ['', Validators.required],
                    'passwordControl': ['', [Validators.required, this.passwordValidator.bind(this)]],
                    'confirmPasswordControl': ['', [Validators.required, this.confirmPasswordValidator.bind(this)]],
                    'termsControl': [null, [Validators.required, this.termsValidator.bind(this)]]
                });
    }

    passwordValidator(control: FormControl): ValidationErrors {
        if ((<string>control.value).length < 8 || (<string>control.value).length > 16) {
            return { "shortPassword": true };
        }
        return null;
    }

    confirmPasswordValidator(control: FormControl): ValidationErrors {
        if (control.root.get('passwordControl')) {
            if (control.value != control.root.get('passwordControl').value) {
                return { "confirmationFailed": true };
            }
        }
        return null;
    }

    termsValidator(control: FormControl): ValidationErrors {
        if (control.value == false) {
            return { "termsNotChecked": true };
        }
        return null;
    }
}