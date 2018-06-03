import { FormGroup, FormBuilder, AbstractControl, FormControl, Validators, FormArray } from '@angular/forms';
import { Injectable } from '@angular/core';

@Injectable()
export class RegisterForm {

    form: FormGroup;

    constructor(private fb: FormBuilder) { }

    buildForm(): FormGroup {
        this.form = this.fb.group({
            'firstNameControl': [null,Validators.required],
            'lastNameControl': [null,Validators.required],
            'userNameControl': [null,Validators.required],
            'emailControl': [null,Validators.required],
            'jobDescriptionControl': [null,Validators.required],
            'addressControl': ['',Validators.required],
            'mobilePhoneControl': ['',Validators.required],
            'passwordControl': [null,Validators.required],
            'confirmPasswordControl': [null,Validators.required],
            'termsControl': [null,Validators.required]
        });
        return this.form;
    }
}