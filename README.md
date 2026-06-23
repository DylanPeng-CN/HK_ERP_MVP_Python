# HK ERP MVP

面试用 MVP Demo — 香港商业空间设计项目管理系统。

## 技术栈

- 前端：原生 HTML + CSS + JavaScript
- 后端：Python FastAPI
- 数据库：SQLite

## 项目结构

```text
HK_ERP_MVP/
├── app/                    # 后端代码
│   ├── main.py             # FastAPI 入口
│   ├── database.py         # SQLite 数据库配置
│   ├── dashboard/          # 看板模块
│   ├── customer_mgmt/      # 客户管理模块
│   ├── project_mgmt/       # 项目管理模块
│   ├── task_mgmt/          # 任务管理模块
│   └── ai_brief/           # AI Brief 模块
├── static/                 # 前端静态文件
│   ├── index.html          # 首页导航
│   ├── css/                # 公共样式
│   ├── js/                 # 公共脚本
│   └── pages/              # 各业务模块页面
├── data/                   # SQLite 数据库文件
├── docs/                   # 项目文档
└── requirements.txt
```

详细架构说明见 [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md)。

## 本地运行

### 1. 安装依赖

```powershell
pip install -r requirements.txt
```

### 2. 启动服务

在项目根目录执行：

```powershell
uvicorn app.main:app --reload
```

### 3. 访问

- 首页：http://127.0.0.1:8000/
- API 文档：http://127.0.0.1:8000/docs
- 健康检查：http://127.0.0.1:8000/api/health
- Dashboard 统计：http://127.0.0.1:8000/api/dashboard/summary

## 测试步骤（Phase 1）

1. 安装依赖：`pip install -r requirements.txt`
2. 启动服务：`uvicorn app.main:app --reload`
3. 打开首页 http://127.0.0.1:8000/ ，确认左侧导航栏显示 5 个模块，右侧默认展示 Dashboard 六项统计（均为 0）
4. 打开 http://127.0.0.1:8000/docs ，在 `dashboard` 分组下测试 `GET /api/dashboard/summary`
5. 直接访问 http://127.0.0.1:8000/api/dashboard/summary ，应返回 JSON：

```json
{
  "customer_count": 0,
  "project_count": 0,
  "task_count": 0,
  "active_project_count": 0,
  "overdue_task_count": 0,
  "ai_brief_count": 0
}
```

6. 打开 http://127.0.0.1:8000/static/pages/dashboard/index.html ，确认看板页显示完整统计数据
7. 确认 `data/hk_erp.db` 已自动创建（首次启动后）

## 业务模块

| 模块 | 后端目录 | 前端目录 |
|------|----------|----------|
| Dashboard | `app/dashboard/` | `static/pages/dashboard/` |
| 客户管理 | `app/customer_mgmt/` | `static/pages/customer_mgmt/` |
| 项目管理 | `app/project_mgmt/` | `static/pages/project_mgmt/` |
| 任务管理 | `app/task_mgmt/` | `static/pages/task_mgmt/` |
| AI Brief | `app/ai_brief/` | `static/pages/ai_brief/` |
