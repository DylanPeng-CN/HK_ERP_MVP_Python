# AI Understanding

## My Understanding

本次需求是在 **客户管理（customer_mgmt）产品线** 下新增第一个可演示的子功能：**业务线索列表**。

核心能力是：

1. 用户从左侧栏进入「客户管理 → 业务线索」。
2. 页面顶部用四个标签切换线索视图（所有 / 楼盘 / 部门 / 个人）。
3. 下方表格只读展示线索字段；跟踪日志由 `follow_days`、`follow_count` 组合为 `[ 15天 / 16次 ]` 形式；预约时间格式化为可读日期时间。
4. 后端提供分页列表 API，从 SQLite `business_leads` 表读取数据；MVP 使用种子数据支撑演示。

这是一个 **读多写无** 的列表页功能，属于客户管理模块的扩展，而非独立顶级模块。当前 `customer_mgmt` 在首页仅为占位面板（「开发中」），本次将把该面板升级为带子导航的产品线容器，并将「业务线索」作为首个子页面落地。

## Affected Areas

### Backend

- `app/customer_mgmt/` — 新建模块目录（当前不存在），包含：
  - `models.py` — `BusinessLead` ORM 模型
  - `schemas.py` — 列表响应 schema
  - `crud.py` — 按 `lead_type` 筛选与分页查询
  - `service.py` — 列表业务逻辑
  - `router.py` — `GET /api/business-leads`
- `app/database.py` — 确保模型被 `init_db` 注册
- `app/main.py` — 注册 customer_mgmt router
- `data/` — SQLite 种子数据初始化（可在 startup 或独立 seed 脚本中写入 demo 数据）

### Frontend

- `static/index.html` — 改造 `panel-customer_mgmt`：增加产品线内子导航（至少含「业务线索」入口）及内容区
- `static/js/main.js` — 扩展客户管理子页面切换逻辑；或引入模块 JS
- `static/js/modules/customer_mgmt/business_leads.js` — 标签切换、API 调用、表格渲染、空/错状态
- `static/css/modules/customer_mgmt/business_leads.css` — 标签卡片、表格、空状态样式
- 可选：`static/pages/customer_mgmt/business_leads.html` 片段，或直接在 `index.html` 内嵌（与现有 SPA 式模块切换一致）

### Database

- 新表 `business_leads`，字段与需求文档一致：

  | 字段 | 类型 | 说明 |
  | --- | --- | --- |
  | id | INTEGER PK | 线索 ID |
  | customer_name | TEXT | 客户名称 |
  | phone | TEXT | 联系电话 |
  | building_name | TEXT | 楼盘名称 |
  | follow_days | INTEGER | 跟踪天数 |
  | follow_count | INTEGER | 跟踪次数 |
  | appointment_time | DATETIME/TEXT | 预约时间 |
  | follow_department | TEXT | 跟单部门 |
  | follow_user | TEXT | 跟单人员 |
  | lead_type | TEXT | `building` / `department` / `personal`（不含 `all`，`all` 为查询维度） |
  | created_at | DATETIME | 创建时间 |
  | updated_at | DATETIME | 更新时间 |

### Docs

- `docs/PROJECT_BRIEF.md` — 更新模块目录表、核心数据对象、API 规划
- 规则要求的 `docs/MODULES.md`、`docs/API_CONTRACT.md`、`docs/CHANGELOG.md` **当前仓库尚不存在**；实现阶段将按规则新建或合并写入 `PROJECT_BRIEF.md`，以实际仓库状态为准

### Sidebar

- 一级侧栏仍为「客户管理」按钮（`data-module="customer_mgmt"`）
- **二级入口**「业务线索」放在客户管理面板内部（子导航），不新增顶级侧栏项

### API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/business-leads` | 获取业务线索列表，支持 `lead_type`、`page`、`page_size` |

## Assumptions

1. **`lead_type` 筛选语义**：每条线索在库中仅存一种类型（`building` / `department` / `personal`）。查询参数 `lead_type=all` 或不传时返回全部；其他值按字段等值过滤。一条线索不会同时出现在多个分类标签下（除非未来业务变更）。

2. **角色权限**：需求描述了三种角色可见范围，但明确不做鉴权。MVP 所有用户看到相同种子数据，仅通过标签做类型维度切换，不按当前用户过滤。

3. **分页**：接口支持 `page`、`page_size`；MVP 前端可先实现基础分页或使用较大 `page_size` 一次加载。后端仍实现分页逻辑以符合 API 契约。

4. **种子数据**：需插入若干条覆盖四种标签场景的 demo 数据（含需求示例中的「李先生」等），保证切换标签时有可见差异。

5. **子导航模式**：客户管理面板内增加二级导航（如左侧小菜单或顶部子 Tab），「业务线索」为当前唯一子项；保留扩展其他客户管理子页的空间。

6. **跟踪日志**：前端用 `follow_days`、`follow_count` 渲染为 `[ {days}天 / {count}次 ]`，不单独存「跟踪日志」字段。

7. **预约时间展示**：后端返回 ISO 或 `YYYY-MM-DD HH:mm:ss` 字符串；前端拆分为日期行 + 时间行展示。

8. **截图**：story 未提供参考截图，UI 延续现有 `main.css` 的浅色后台风格，标签采用圆角卡片 + 选中高亮。

9. **模块归属**：后端代码放在 `app/customer_mgmt/`，API 路径按需求使用 `/api/business-leads`（业务资源名），不强制路径嵌套 `/api/customer-mgmt/...`。

## Questions

以下问题 **不阻塞 MVP 实现**，默认按 Assumptions 处理；若与您预期不符，请在进入设计/开发前指出：

1. **子导航布局**：客户管理产品线内，二级入口偏好 **左侧竖向子菜单** 还是 **面板内顶部横向子 Tab**？（默认：面板内左侧窄子菜单，与主侧栏视觉层级区分）

2. **分页 UI**：表格底部是否需要分页控件（上一页/下一页），还是 MVP 仅后端支持、前端一次加载全部 demo 数据？（默认：后端分页 + 前端简单分页控件，每页 10 条）

3. **`lead_type=all` 存储**：需求返回示例中 `"lead_type": "all"` 出现在单条记录上；理解应为 **查询维度** 而非存储值。存储值仅 `building|department|personal`。是否同意？（默认：同意）

4. **文档文件**：`MODULES.md` / `API_CONTRACT.md` / `CHANGELOG.md` 尚未存在，是否在实现时 **新建这三份文档**，还是 **只更新 PROJECT_BRIEF.md**？（默认：新建三份文档并同步 PROJECT_BRIEF）

## Final Interpretation

在 `customer_mgmt` 模块下交付一个 **只读业务线索列表页**：

- 改造首页客户管理面板，增加「业务线索」子入口；
- 页面含四个分类标签 + 七列表格；
- 新建 `business_leads` 表、种子数据、`GET /api/business-leads`；
- 处理加载、空数据、错误三种前端状态；
- 不做 CRUD、搜索、权限、详情跳转；
- 完成后更新项目文档。

**当前阶段仅完成需求理解与确认，不进行编码。** 待您审阅本文档及 `00-requirement.md` 后指示，再进入 `02-design.md` 与实现。
