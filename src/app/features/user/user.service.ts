import { Injectable, signal } from "@angular/core";
import { HttpService } from "../../core/services/http.service";
import { tap } from "rxjs";

export interface User {
    id: number;
    name: string;
    status: string;
}

@Injectable()
export class UserService {
    userList = signal<User[]>([
        { id: 1, name: 'admin', status: '正常' },
        { id: 2, name: 'user', status: '禁用' },
        { id: 3, name: 'test', status: '正常' },
    ]);

    constructor(private http: HttpService) { }

    getUsers() {
        return this.http.get<User[]>('/users').pipe(
            tap(res => this.userList.set(res))
        );
    }
}