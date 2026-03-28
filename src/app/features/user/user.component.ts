import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { HasPermissionDirective } from "../../core/directives/has-per.directive";
import { UserService } from "./user.service";

interface User {
    id: number;
    name: string;
    status: string;
}
@Component({
  selector: "app-user",
  standalone: true,
  imports: [HasPermissionDirective],
  providers: [UserService],
  template: `
    <div class="page-header">
        <h2>用户管理</h2>
        <!-- 有权限才显示新增按钮 -->
        <button *hasPermission="'add'" class="btn btn-primary">新增用户</button>
    </div>

    <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
            <tr>
                <th>ID</th>
                <th>用户名</th>
                <th>状态</th>
                <th>操作</th>
            </tr>
        </thead>
        @for (user of userService.userList(); track user) {
            <tr>
                <td>{{ user.id }}</td>
                <td>{{ user.name }}</td>
                <td>{{ user.status }}</td>
                <td>
                    <button *hasPermission="'edit'" class="btn btn-primary">编辑</button>
                </td>
            </tr>
        }
    </table>
  `,
  styles: [
    `
    .page-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
    }
    table {
        width: 100%;
        border-collapse: collapse;
        th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }
    }
    button {
        background: #4CAF50;
        color: white;
        border: none;
        cursor: pointer;
        padding: 8px 16px;
        border-radius: 4px;
        &:hover {
            background: #45a049;
        }
    }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class UserComponent {
    userService = inject(UserService)

    ngOnInit(): void {
        //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
        //Add 'implements OnInit' to the class.

    }
}
