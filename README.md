# Angular Enterprise Admin Blueprint
# 企业级中后台前端架构模板（基于 Standalone 模式）

## 1. 项目定位
本模板为 **Angular 17+ 独立组件（Standalone）企业级中后台标准架构**。
专注于：
- 架构分层
- 权限体系
- 服务与状态管理
- 路由与布局
- 工程化最佳实践
不包含冗余业务功能，适合作为所有后台系统的基础骨架。

---

# 2. 整体架构思想
## 核心分层
**Core / Shared / Features** 三层架构，是 Angular 企业项目标准实践。

- **Core**：全局核心逻辑，整个应用唯一一份
- **Shared**：通用 UI 组件、工具、管道、指令，无业务逻辑
- **Features**：业务页面模块，内聚、独立、按需加载

## 状态管理
- 全局状态：`Service + Signal`
- 页面状态：组件内部 `signal`
- 拒绝过度设计，**不使用 NgRx**（90% 后台系统无需）

## 权限体系
- 路由守卫：页面访问控制
- HTTP 拦截器：接口统一鉴权
- 结构型指令：按钮/元素级权限

---

# 3. 目录结构说明（最详细版）

```
src/app/
├── core/                # 全局核心（单例、全局唯一）
│   ├── guards/          # 路由守卫
│   ├── interceptors/     # HTTP 拦截器
│   ├── directives/       # 全局通用指令
│   ├── services/         # 全局服务（auth, http, config...）
│   ├── layout/           # 布局骨架（侧边栏 + 头部 + 内容区）
│   └── types/            # 全局通用类型定义
│
├── shared/              # 共享通用（可被所有业务引用）
│   ├── components/       # 通用 UI 组件（Button、Table、Search、Card...）
│   ├── pipes/           # 通用管道（date、currency、status）
│   ├── utils/           # 工具函数
│   └── directives/       # 通用非全局指令（仅组件内使用）
│
├── features/            # 业务页面（按模块划分，互相独立）
│   ├── login/           # 登录模块
│   ├── dashboard/       # 控制台
│   ├── user/            # 用户管理
│   └── xxx/             # 其他业务模块
│
├── app.routes.ts        # 全局路由配置
├── app.component.ts     # 根组件（仅 router-outlet）
└── app.config.ts        # 全局配置（拦截器、提供商）
```

---

# 4. 各目录详细职责说明

## 📁 core/ —— 全局核心
**只放全局唯一、贯穿整个应用的逻辑。**

### core/guards/
- 路由守卫
- 鉴权守卫 `auth.guard.ts`
- 权限守卫 `permission.guard.ts`
- 均为 **函数式 CanActivateFn**
- 使用 `inject()` 获取服务

### core/interceptors/
- `auth.interceptor.ts`：统一添加 token
- `error.interceptor.ts`：统一错误处理、401 自动登出
- 函数式拦截器，无 `this`，必须使用 `inject()`

### core/services/
**全局服务，必须使用 `providedIn: 'root'`**

- `auth.service.ts`：登录、登出、用户信息、权限
- `http.service.ts`：统一请求封装、baseUrl、参数格式化
- `settings.service.ts`：主题、全局配置

特点：
- 单例
- 全局共享
- 生命周期同应用

### core/layout/
- `layout.component.ts`
  后台布局外壳：
  - 侧边栏
  - 顶部导航
  - 主内容区 `<router-outlet>`

**注意：**
布局本身不承载业务，只做容器。

### core/directives/
- 全局指令，随处可用
- 例如：`hasPerm` 按钮权限指令
- 注册为 `standalone: true`

---

## 📁 shared/ —— 通用共享
**无业务逻辑，可被任意模块引用。**

### shared/components/
- 按钮、表格、搜索框、弹窗、表单容器等
- 纯展示组件
- 无依赖、无全局状态
- 高复用性

### shared/pipes/
- 日期格式化
- 状态文本转换
- 金额格式化

### shared/utils/
- 通用工具函数
- 防抖、节流、对象处理
- 表单校验工具

---

## 📁 features/ —— 业务模块
**按业务域划分，互相独立、内聚。**

每个业务模块内部结构：
```
user/
├── user.component.ts     # 页面组件
├── user.service.ts       # 业务服务（页面级）
├── user.model.ts         # 类型定义
└── components/           # 内部组件（弹窗、表单等）
```

### 业务服务特点
- **不写 providedIn: root**
- 在组件 `providers: [UserService]` 注册
- 页面创建 → 服务创建
- 页面销毁 → 服务销毁
- 避免全局状态污染

---

# 5. 路由架构（最关键）
## 结构设计
```
/           → 重定向到 dashboard
/login      → 独立页面，无布局
/dashboard  → 进入 Layout
/user       → 进入 Layout
/*          →  Layout 子页面
```

## 双层 router-outlet
1. **根 router-outlet**（app.component）
   渲染：Login / Layout

2. **Layout 内部 router-outlet**
   渲染：dashboard / user / 其他子页面

**不会出现双布局、双侧边栏。**

## 路由守卫
整个 Layout 路由统一添加守卫：
```ts
{
  path: '',
  component: LayoutComponent,
  canActivate: [authGuard],
  children: [...]
}
```

---

# 6. 权限体系完整闭环

## ① 路由级别
authGuard 判断是否登录，未登录跳转 login。

## ② 接口级别
authInterceptor 统一添加 token
errorInterceptor 处理 401 → 自动 logout

## ③ 按钮/元素级别
hasPerm 指令根据权限控制显示隐藏

```html
<button *hasPerm="'user:add'">新增</button>
```

---

# 7. 服务与状态管理最佳实践

## 全局服务
```ts
@Injectable({ providedIn: 'root' })
export class AuthService {
  private _user = signal<User | null>(null);
  user = this._user.asReadonly();

  login() {}
  logout() {}
}
```

## 业务服务（页面级）
```ts
@Injectable()
export class UserService {
  list = signal<User[]>([]);
}
```

```ts
@Component({
  providers: [UserService]
})
```

## 状态管理原则
- 全局状态 → core service + signal
- 页面状态 → 组件内 signal
- 业务状态 → 业务 service signal
- 对外只读 `asReadonly()`
- 派生状态用 `computed()`

---

# 8. HTTP 拦截器最佳实践

## 函数式写法
```ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  // add token
};
```

## 注意
- 非类，无 `this`
- 必须用 `inject()`
- 先 auth 后 error

---

# 9. 开发代理（proxy.config.json）
## 作用
- 本地开发转发 `/api` 请求到后端
- 绕过浏览器 CORS 跨域
- 相当于本地 Nginx 反向代理

## 原理
浏览器请求 `localhost:4200/api`
→ 开发服务器转发到 `localhost:3000/api`
→ 浏览器无跨域

---

# 10. 工程化规范（最简企业级）
- ESLint：代码质量检查
- Prettier：代码格式化
- IDE 保存自动修复
- 非大型团队可不用 husky + lint-staged

---

# 11. 本架构优势
- 标准三层架构，易于维护与协作
- 权限闭环，页面/接口/按钮三级控制
- 服务作用域清晰，避免状态污染
- Signal 状态管理，轻量高效
- 无过度设计，90% 后台系统直接可用
- 可无限扩展业务模块
- 适合作为企业内部通用前端脚手架

---

# 12. 适用场景
- 管理后台
- 中台系统
- SaaS 平台
- 企业后台管理系统
- 任何需要稳定架构的 Angular 项目

---

# 13. 核心注意点（避坑指南）
- 函数式拦截器/守卫无 `this`，必须用 `inject()`
- 业务服务不要设 `providedIn: root`
- 双层路由是父子关系，不会重复渲染
- 刷新页面需在 AuthService 恢复状态
- 代理只在开发环境生效
- 权限指令不要滥用，避免性能问题

---

# 14. 一句话总结
> 这是一套轻量、健壮、可直接用于生产的 Angular 企业级架构模板，遵循最佳实践，分层清晰、权限完善、状态简洁，适合作为所有中后台项目的统一基础骨架。

---