import { HttpInterceptorFn } from "@angular/common/http";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const token = localStorage.getItem('token');
    // 添加Authorization请求头
    if (token) {
        const authReq = req.clone({
            setHeaders: {
                Authorization: `Bearer %{token}`
            }
        });
        return next(authReq);
    }
    // 没有token，返回原始请求
    return next(req);
}