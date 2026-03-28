import { HttpClient } from "@angular/common/http";
import { Injectable, signal } from "@angular/core";
import { Router } from "@angular/router";

@Injectable({ providedIn: 'root' })
export class AuthService {
    user = signal<{username: string} | null>(null);
    private api = 'http://localhost:3000/api/v1/auth';

    constructor(private http: HttpClient, private router: Router) {
        const token = localStorage.getItem('token');
        if (token) {
            this.user.set({ username: 'admin' });
        }
    }

    login(username: string, password: string) {
        if (username && password) {
            localStorage.setItem('token', '1234567890');
            this.user.set({ username: 'admin' });
            this.router.navigate(['/']);
        }
        // return this.http.post(`${this.api}/login`, data).subscribe((res: any) => {
        //     localStorage.setItem('token', res.token);
        //     this.user.set(res.user);
        //     this.router.navigate(['/']);
        // })
    }

    logout() {
        localStorage.removeItem('token');
        this.user.set(null);
        this.router.navigate(['/login']);
    }

    isLogin() {
        return !!localStorage.getItem('token');
    }
}