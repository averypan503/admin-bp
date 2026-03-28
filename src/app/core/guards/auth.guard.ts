import { CanActivateFn } from "@angular/router";
import { inject } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "../services/auth.service";

export const authGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    // 存在token则返回true继续访问路由，否则跳转到登录页面
    if (authService.isLogin()) {return true;}
    router.navigate(['/login']);
    return false;
}