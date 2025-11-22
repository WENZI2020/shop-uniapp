# shop-uniapp

## 介绍
积点品优购+

## 软件架构
该项目基于 [uni-app](https://uniapp.dcloud.io/) 开发，支持多端部署（如微信小程序、H5、App等）。项目中使用了以下主要依赖和模块：

- **@escook/request-miniprogram**: 用于小程序的请求库。
- **jweixin-module**: 微信小程序的官方 API 模块。
- **mobx-miniprogram**: 小程序的状态管理库，用于实现响应式数据绑定。
- **uni-ui**: DCloud 提供的跨端 UI 组件库。

项目结构清晰，包含多个页面（如首页、分类、购物车、个人中心等）和组件（如地址组件、商品组件、登录组件等），并使用了模块化开发方式。

## 安装教程

1. 安装 [HBuilderX](https://www.dcloud.io/hbuilderx) 或支持 uni-app 的开发工具。
2. 克隆项目：
   ```bash
   git clone https://gitee.com/WENZI2020/shop-uniapp.git
   ```
3. 使用 HBuilderX 打开项目文件夹。
4. 安装依赖：
   ```bash
   npm install
   ```
5. 运行项目：
   - 点击 HBuilderX 中的运行按钮，选择目标平台（如微信小程序、H5 或 App）。

## 使用说明

### 主要页面
- **首页 (pages/home/home.vue)**: 展示商品推荐、促销信息等。
- **分类 (pages/cate/cate.vue)**: 商品分类浏览。
- **购物车 (pages/cart/cart.vue)**: 展示用户添加的商品并支持结算。
- **个人中心 (pages/my/my.vue)**: 用户个人信息、订单管理等。

### 主要组件
- **components/my-address/my-address.vue**: 地址选择组件。
- **components/my-goods/my-goods.vue**: 商品展示组件。
- **components/my-login/my-login.vue**: 用户登录组件。
- **components/my-search/my-search.vue**: 搜索组件。
- **components/my-settle/my-settle.vue**: 结算组件。
- **components/my-user/my-user.vue**: 用户信息展示组件。

### 状态管理
项目使用了 [MobX](https://github.com/mobxjs/mobx) 进行状态管理，核心文件位于 `store/` 目录：
- `store/cart.js`: 购物车状态管理。
- `store/user.js`: 用户信息状态管理。
- `store/store.js`: 根 store 文件。

### 请求封装
项目使用 `@escook/request-miniprogram` 进行网络请求封装，位于 `mixins/tabbar_badge.js` 中，提供统一的请求入口。

### 样式与主题
- **uni.scss**: 全局样式文件。
- 使用了 `uni-ui` 提供的样式和组件，确保跨平台一致性。

## 参与贡献

1. Fork 本仓库。
2. 新建 Feat_xxx 分支。
3. 提交代码。
4. 新建 Pull Request。

## 特技
1. 使用 `Readme_XXX.md` 来支持不同的语言，例如 `Readme_en.md`, `Readme_zh.md`。
2. Gitee 官方博客 [blog.gitee.com](https://blog.gitee.com)
3. 你可以 [https://gitee.com/explore](https://gitee.com/explore) 这个地址来了解 Gitee 上的优秀开源项目。
4. [GVP](https://gitee.com/gvp) 全称是 Gitee 最有价值开源项目，是综合评定出的优秀开源项目。
5. Gitee 官方提供的使用手册 [https://gitee.com/help](https://gitee.com/help)
6. Gitee 封面人物是一档用来展示 Gitee 会员风采的栏目 [https://gitee.com/gitee-stars/](https://gitee.com/gitee-stars/)