# Self-Test

基于 `00-requirement.md`、`01-ai-understanding.md`、`02-design.md`、`03-tasks.md` 的验证记录。

## Backend

| 检查项 | 结果 | 说明 |
| --- | --- | --- |
| FastAPI 应用可导入启动 | 通过 | `python -c "from app.main import app"` 成功 |
| 数据库表创建 | 通过 | `init_db()` 创建 `business_leads` |
| 种子数据写入 | 通过 | 首次启动写入 12 条 demo 数据 |
| API 路由注册 | 通过 | `GET /api/business-leads` |
| lead_type=all | 通过 | total=12，page1 返回 10 条 |
| lead_type=building | 通过 | total=4 |
| lead_type=department | 通过 | total=4 |
| lead_type=personal | 通过 | total=4 |
| 分页 page=2 | 通过 | 返回 2 条 |

测试方式：本地 `uvicorn app.main:app --port 18080` + Python urllib 请求。

## Frontend

| 检查项 | 结果 | 说明 |
| --- | --- | --- |
| 客户管理面板含子导航 | 通过 | 静态检查 `static/index.html` |
| 四分类标签 HTML | 通过 | all / building / department / personal |
| 表格七列 | 通过 | 静态检查 thead |
| JS 调用 `/api/business-leads` | 通过 | 静态检查 `business_leads.js` |
| 跟踪日志格式 | 通过 | `[ ${days}天 / ${count}次 ]` |
| 预约时间分行 | 通过 | date + time 两行渲染 |
| 空数据提示 | 通过 | `showEmpty()` |
| 错误提示 | 通过 | `showError()` |
| 分页控件 | 通过 | 上一页 / 下一页 + 页码信息 |

部分测试无法实际运行浏览器，前端交互为静态代码审查 + API 联调间接验证。

## Documentation

| 检查项 | 结果 |
| --- | --- |
| `docs/PROJECT_BRIEF.md` 已更新 | 通过 |
| `docs/MODULES.md` 已创建 | 通过 |
| `docs/API_CONTRACT.md` 已创建 | 通过 |
| `docs/CHANGELOG.md` 已创建 | 通过 |

## Known Issues

- 无真实登录鉴权，所有用户可见相同数据（符合需求 Out of Scope）。
- API 响应为分页包装对象，与 story 原始数组示例略有差异，已在 `API_CONTRACT.md` 说明。

## Conclusion

实现与需求、设计、任务清单一致，后端 API 实测通过，可进入演示。
