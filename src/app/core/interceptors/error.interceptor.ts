import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, throwError } from "rxjs";
import { AuthService } from "../services/auth.service";

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
    const router = inject(Router);
    const authService = inject(AuthService);

    return next(req).pipe(
        catchError((err) => {
            // 401的时候跳转到登录页面
            if (err.status === 401) {
                console.log('登录过期，跳转');
                authService.logout();
            }

            if (err.status >= 500) {
                console.log('internal error');
            }
            // 抛出错误
            return throwError(() => err);
        })
    )
}