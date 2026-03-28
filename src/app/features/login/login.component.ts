import { ChangeDetectionStrategy, Component } from "@angular/core";
import { FormGroup, FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { AuthService } from "../../core/services/auth.service";
import { CommonModule } from "@angular/common";

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [ReactiveFormsModule, CommonModule],
    template: `
      <div class="login">
        <h2>登陆系统</h2>
        <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="form-group">
                <label for="username">用户名</label>
                <input type="text" id="username" formControlName="username" name="username" required>
            </div>

            <div class="form-group">
                <label for="password">密码</label>
                <input type="password" id="password" formControlName="password" name="password" required>
            </div>

            <button type="submit" [disabled]="form.invalid">登陆</button>
        </form>
      </div>
    `,
    styles: [
        `
        .login {
            max-width: 300px;
            margin: 0 auto;
            padding: 20px;
            border: 1px solid #ccc;
            border-radius: 5px;
        }
        .form-group {
            margin-bottom: 10px;
        }
        input {
            width: 100%;
            padding: 5px;
            box-sizing: border-box;
        }
        button {
            width: 100%;
            padding: 10px;
            background-color: #4CAF50;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            &:hover {
                background-color: #45a049;
            }
        }
        `
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class LoginComponent {
    form: FormGroup;
    constructor(
        private authService: AuthService,
        private fb : FormBuilder
    ) {
        this.form = this.fb.group({
            username: ['', Validators.required],
            password: ['', [Validators.required, Validators.minLength(3)]]
        });
     }

     onSubmit() {
        if (this.form.invalid) {
            return;
        }
        const {username, password} = this.form.value;
        this.authService.login(username, password);
    }
}