import { Directive, inject, Input, TemplateRef, ViewContainerRef } from "@angular/core";
import { AuthService } from "../services/auth.service";

const USER_PERMISSIONS = ['view', 'edit', 'delete'];
@Directive({
    selector: '[hasPermission]',
    standalone: true
})

export class HasPermissionDirective {
    private authService = inject(AuthService);
    constructor(
        private templateRef: TemplateRef<any>, // 模板引用
        private viewContainer: ViewContainerRef // 视图容器引用
    ) {}

    @Input() set hasPermission(permission: string) {
        const permissions = ['view', 'add', 'edit', 'delete'];
        if (permissions.includes(permission)) {
            this.viewContainer.createEmbeddedView(this.templateRef);
        } else {
            this.viewContainer.clear();
        }
    }
}