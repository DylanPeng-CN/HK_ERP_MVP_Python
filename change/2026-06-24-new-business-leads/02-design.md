# Design

## Backend Design

### Module: `app/customer_mgmt/`

| 文件 | 职责 |
| --- | --- |
| `models.py` | `BusinessLead` SQLAlchemy 模型，映射 `business_leads` 表 |
| `schemas.py` | `BusinessLeadOut`、`BusinessLeadListResponse` Pydantic 模型 |
| `crud.py` | 按 `lead_type` 筛选 + offset/limit 分页查询 |
| `service.py` | 列表业务逻辑，调用 crud |
| `seed.py` | 种子数据写入（表空时插入 demo 数据） |
| `router.py` | `GET /api/business-leads` |

### routes

- `GET /api/business-leads`
  - Query: `lead_type`（默认 `all`）、`page`（默认 1）、`page_size`（默认 10）
  - Response: `{ items, total, page, page_size }`

### database

- 在 `init_db()` 前 import models 以注册 metadata
- startup 时调用 seed，表为空则插入 12+ 条 demo 数据

## Frontend Design

### page

- 改造 `static/index.html` 中 `panel-customer_mgmt`
- 布局：左侧子导航（业务线索）+ 右侧内容区

### css

- `static/css/modules/customer_mgmt/business_leads.css`
  - 子导航、分类标签（圆角卡片）、表格、分页、空/错/加载状态

### js

- `static/js/modules/customer_mgmt/business_leads.js`
  - 标签切换 → 重置 page=1 → 请求 API → 渲染表格
  - 跟踪日志：`[ {days}天 / {count}次 ]`
  - 预约时间：拆分为日期 + 时间两行
  - 分页：上一页 / 下一页 + 页码信息

### sidebar

- 一级侧栏不变；进入「客户管理」后展示二级「业务线索」子入口

## API Design

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/business-leads` | 获取业务线索分页列表 |

**Query Parameters**

| 参数 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| lead_type | string | all | all / building / department / personal |
| page | int | 1 | 页码，≥1 |
| page_size | int | 10 | 每页条数，1–100 |

**Response**

```json
{
  "items": [
    {
      "id": 1,
      "customer_name": "李先生",
      "phone": "13609090905",
      "building_name": "龙湖时代天街 1-02-1001",
      "follow_days": 15,
      "follow_count": 16,
      "appointment_time": "2022-05-20 14:15:36",
      "follow_department": "业务一部",
      "follow_user": "业务员/王锤锤",
      "lead_type": "building"
    }
  ],
  "total": 1,
  "page": 1,
  "page_size": 10
}
```

## Data Design

### Table: `business_leads`

| Column | Type | Notes |
| --- | --- | --- |
| id | INTEGER PK | autoincrement |
| customer_name | VARCHAR(100) | NOT NULL |
| phone | VARCHAR(30) | NOT NULL |
| building_name | VARCHAR(200) | NOT NULL |
| follow_days | INTEGER | NOT NULL, default 0 |
| follow_count | INTEGER | NOT NULL, default 0 |
| appointment_time | DATETIME | nullable |
| follow_department | VARCHAR(100) | NOT NULL |
| follow_user | VARCHAR(100) | NOT NULL |
| lead_type | VARCHAR(20) | building / department / personal |
| created_at | DATETIME | server default |
| updated_at | DATETIME | on update |

### Seed Data Strategy

- 每种 `lead_type` 至少 3 条
- 含需求示例「李先生」记录
- 总计约 12 条，便于分页演示

## Risks

- 首页 SPA 与子页面 JS 初始化时机：需在首次进入 customer_mgmt 或 DOMContentLoaded 时绑定事件
- SQLite 已有空库时 seed 仅运行一次；重复启动不会重复插入
- 响应格式采用分页包装（非 story 原始数组），已在 API 文档中说明
