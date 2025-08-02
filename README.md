# 🛒 冰点优选 - Vue3 电商项目

一个基于 Vue3 + Vite + Element Plus 的现代化电商前端项目，提供完整的购物体验。

## 📸 项目预览

### 🏠 首页展示
![首页](docs/images/homepage.png)

### 🛍️ 商品分类
![商品分类](docs/images/category.png)

### 📱 商品详情
![商品详情](docs/images/detail.png)

### 🛒 购物车
![购物车](docs/images/cart.png)

### 👤 用户中心
![用户中心](docs/images/member.png)

*更多页面截图请查看 [docs/images/](docs/images/) 文件夹*

## ✨ 功能特性

- 🏠 **首页展示** - 轮播图、新鲜好物、人气推荐、商品分类
- 🛍️ **商品浏览** - 商品分类、商品详情、搜索功能
- 🛒 **购物车** - 添加商品、数量调整、价格计算
- 👤 **用户中心** - 登录注册、个人中心、订单管理
- 💳 **订单支付** - 订单确认、支付流程、订单状态
- 📱 **响应式设计** - 适配多种设备屏幕

## 🛠️ 技术栈

### 前端框架
- **Vue 3** - 渐进式 JavaScript 框架
- **Vite** - 下一代前端构建工具
- **Vue Router 4** - 官方路由管理器
- **Pinia** - Vue 的状态管理库

### UI 组件库
- **Element Plus** - 基于 Vue 3 的组件库
- **Sass** - CSS 预处理器

### 工具库
- **Axios** - HTTP 客户端
- **Day.js** - 轻量级日期处理库
- **@vueuse/core** - Vue 组合式 API 工具集

### 开发工具
- **ESLint** - 代码质量检查
- **Vite DevTools** - 开发调试工具
- **Auto Import** - 自动导入组件和 API

## 🚀 快速开始

### 环境要求
- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装依赖
```bash
npm install
```

### 开发环境运行
```bash
npm run dev
```
访问 http://localhost:5173

### 生产环境构建
```bash
npm run build
```

### 代码检查
```bash
npm run lint
```

## 📁 项目结构

```
vue3-icepick/
├── public/                 # 静态资源
├── src/
│   ├── apis/              # API 接口
│   │   ├── home.js        # 首页相关接口
│   │   ├── user.js        # 用户相关接口
│   │   └── ...
│   ├── assets/            # 资源文件
│   ├── components/        # 公共组件
│   ├── composables/       # 组合式函数
│   ├── directives/        # 自定义指令
│   ├── router/            # 路由配置
│   ├── stores/            # Pinia 状态管理
│   ├── styles/            # 全局样式
│   ├── utils/             # 工具函数
│   │   └── http.js        # Axios 封装
│   ├── views/             # 页面组件
│   │   ├── Home/          # 首页
│   │   ├── Category/      # 分类页
│   │   ├── Detail/        # 商品详情
│   │   ├── CartList/      # 购物车
│   │   ├── Checkout/      # 结算页
│   │   ├── Pay/           # 支付页
│   │   ├── Login/         # 登录页
│   │   ├── Member/        # 会员中心
│   │   └── Layout/        # 布局组件
│   ├── App.vue            # 根组件
│   └── main.js            # 入口文件
├── package.json           # 项目配置
├── vite.config.js         # Vite 配置
└── README.md              # 项目说明
```

## 🔧 核心功能模块

### 1. 首页模块 (`src/views/Home/`)
- **HomeBanner.vue** - 轮播图组件
- **HomeNew.vue** - 新鲜好物组件
- **HomeHot.vue** - 人气推荐组件
- **HomeProduct.vue** - 商品展示组件

### 2. 商品模块 (`src/views/Category/`, `src/views/Detail/`)
- 商品分类浏览
- 商品详情展示
- 商品搜索功能

### 3. 购物车模块 (`src/views/CartList/`)
- 购物车商品管理
- 数量调整
- 价格计算

### 4. 订单模块 (`src/views/Checkout/`, `src/views/Pay/`)
- 订单确认
- 支付流程
- 订单状态跟踪

### 5. 用户模块 (`src/views/Login/`, `src/views/Member/`)
- 用户登录注册
- 个人中心
- 订单管理

## 🔌 API 接口

项目使用 Axios 进行 HTTP 请求，主要接口包括：

- **首页接口** - `/home/banner`, `/home/new`, `/home/hot`, `/home/goods`
- **用户接口** - 登录、注册、用户信息
- **商品接口** - 分类、详情、搜索
- **购物车接口** - 添加、删除、更新
- **订单接口** - 创建、查询、支付

### 接口配置
```javascript
// src/utils/http.js
const httpInstance = axios.create({
    baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
    timeout: 10000
})
```

## 🎨 样式规范

- 使用 **SCSS** 预处理器
- 采用 **BEM** 命名规范
- 响应式设计，支持移动端适配
- 统一的颜色和字体规范

## 📦 状态管理

使用 **Pinia** 进行状态管理，主要 store：

- **userStore** - 用户信息管理
- **cartStore** - 购物车状态管理
- **categoryStore** - 分类数据管理

## 🔒 安全特性

- Token 认证机制
- 请求拦截器自动添加认证头
- 响应拦截器处理 401 未授权
- 数据持久化存储

## 🚀 部署说明

### 开发环境
```bash
npm run dev
```

### 生产环境
```bash
npm run build
npm run preview
```

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情



⭐ 如果这个项目对你有帮助，请给它一个星标！
