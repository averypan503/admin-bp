import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AuthService } from "../services/auth.service";
import { RouterModule } from "@angular/router";

@Component({
  selector: "app-layout",
  standalone: true,
  imports: [RouterModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container">
        <!-- 侧边栏 -->
        <aside class="sidebar">

        </aside>
        <!-- 内容区 -->
        <div class="content">
            <!-- 头部 -->
            <header class="header">
                <div class="logo">Admin-BP</div>
                <button class="btn" (click)="auth.logout()">退出</button>
            </header>
            <!-- 路由  outlet -->
            <main class="main">
                <router-outlet></router-outlet>
            </main>
        </div>
    </div>
  `,
  styles: [
    `
      .container {
        display: flex;
        height: 100vh;
      }
      .sidebar {
        width: 200px;
        background: #2d3a4b;
        color: #f5f5f5;
        padding: 0 1rem;
      }
      .content {
        flex: 1;
        padding: 0 1rem;
      }
      .header {
        display: flex;
        justify-content: space-between;
      }
      .main {
        margin-top: 1rem;
      }
    `
  ]
})

export class LayoutComponent {
    constructor(public auth: AuthService) {}
}