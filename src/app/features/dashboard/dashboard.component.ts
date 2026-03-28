import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AuthService } from "../../core/services/auth.service";

@Component({
    selector: 'app-dashboard',
    standalone: true,
    template: `
        <h1>欢迎回来！{{auth.user()?.username}}</h1>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class DashboardComponent {
    constructor(public auth: AuthService) {}

    ngOnInit(): void {
        //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
        //Add 'implements OnInit' to the class.
        console.log(this.auth.user());
    }
}