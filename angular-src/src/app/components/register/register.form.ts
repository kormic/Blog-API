import { FormGroup, FormBuilder, AbstractControl, FormControl, Validators, FormArray } from '@angular/forms';
import { Injectable } from '@angular/core';

@Injectable()
export class RegisterForm {

    form: FormGroup;

    constructor(private fb: FormBuilder) { }

    buildForm(): FormGroup {
        this.form = this.fb.group({
            'firstNameControl': [null, Validators.required],
            'lastNameControl': [null, Validators.required],
            'userNameControl': [null, Validators.required],
            'emailControl': [null, Validators.required],
            'jobDescriptionControl': [null, Validators.required],
            'addressControl': ['', Validators.required],
            'mobilePhoneControl': ['', Validators.required],
            'passwordControl': ['', [Validators.required, this.passwordValidator.bind(this)]],
            'confirmPasswordControl': ['', Validators.required, this.confirmPasswordValidator.bind(this)],
            'termsControl': [null, Validators.required]
        });
        return this.form;
    }

    passwordValidator(control: FormControl): { [s: string]: boolean } {
        if ((<string>control.value).length < 8 || (<string>control.value).length > 16) {
            return { "shortPassword": true };
        }
        return null;
    }

    confirmPasswordValidator(control: FormControl): { [s: string]: boolean } {
        if(control.value != this.form.get('passwordControl').value) {
            return { "confirmationFailed": true };
        }
        return null;
    }
}