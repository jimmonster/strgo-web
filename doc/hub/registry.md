# 门户功能与视觉清单

由 `content/app-registry.json` 生成；请修改源清单后执行 `python3 scripts/sync-hub-docs.py`。

共 32 个主入口、11 个网页实验。访客和成员可见 29 个入口；管理员额外可见管理分类入口。可见入口不表示已取得模块或模型授权。

| 编号 | 功能 | 路径基准 | 分类 | 访问条件 |
| --- | --- | --- | --- | --- |
| C01 | AI 生图 | `/image-playground/` | 创作工具 | 需登录 |
| C02 | AI 对话 | `/ai/chat/` | 创作工具 | 按授权使用 |
| C03 | AI 音乐 | `/ai/music/` | 创作工具 | 按授权使用 |
| C04 | 终端 | `/terminal/` | 创作工具 | 需登录 |
| C05 | Workflow | `https://workflow.strgo.com/` | 管理 | 管理员 · 独立登录 |
| C06 | 创作概览 | `/ai/` | 创作工具 | 公开浏览 |
| C07 | AI 视频 | `/video/` | 创作工具 | 管理员或明确授权 |
| S01 | 阳光卧室 | `/home` | 网页实验 | 公开体验 |
| S02 | 舞蹈舞台 | `/dance` | 网页实验 | 公开体验 |
| S03 | 星际穿越 | `/nexus/` | 网页实验 | 公开体验 |
| S04 | 梦境花园 | `/dreams/` | 网页实验 | 公开体验 |
| S05 | 多维几何宇宙 | `/polyverse/` | 网页实验 | 公开体验 |
| S06 | 粉色猫咪天堂 | `/meow/` | 网页实验 | 本地体验 |
| S07 | 虫族狂潮 | `/swarmera/` | 网页实验 | 本地体验 |
| S08 | 银河归档 | `/archive/` | 网页实验 | 公开体验 |
| S09 | 360° 全景 | `/360/` | 创作工具 | 公开体验 |
| S10 | 虫潮生存 | `/swarmera/survival/` | 网页实验 | 本地体验 |
| S11 | 浮岛四季 | `/floating-island/` | 网页实验 | 本地体验 |
| S13 | 烬月行 | `/ember-moon/` | 网页实验 | 本地体验 |
| N01 | 交流社区 | `/forum/` | 社区内容 | 需登录 |
| N02 | 精选作品 | `/classic/#projects` | 社区内容 | 公开浏览 |
| N03 | 创作记录 | `/updates/` | 社区内容 | 公开浏览 |
| N04 | 关于 STRGO | `/classic/#stack` | 社区内容 | 公开浏览 |
| N05 | 交互实验 | `/classic/#lab` | 社区内容 | 公开体验 |
| N06 | 联系作者 | `/classic/#contact` | 社区内容 | 公开浏览 |
| U01 | 我的作品 | `/ai/assets/` | 我的工作区 | 需登录 |
| U02 | 任务中心 | `/ai/tasks/` | 我的工作区 | 需登录 |
| U03 | 账号与权限 | `/ai/settings/` | 我的工作区 | 需登录 |
| U04 | 账号登录 | `/ai/login/` | 我的工作区 | 公开浏览 |
| A01 | 全站管理 | `/admin/` | 管理 | 管理员 |
| N07 | 经典主页 | `/classic/` | 社区内容 | 公开浏览 |
| A02 | AI 模型与权限 | `/admin/ai/` | 管理 | 管理员 · 需二次验证 |

终端地址和 Workflow 域名由 `site.json` 的 `TERMINAL_TARGET_URL`、`WORKFLOW_ORIGIN` 覆盖；构建产物中的注册表保存实际地址。

## 视觉变量

| 变量 | 值 |
| --- | --- |
| `bg` | `#070b10` |
| `surface` | `#0e151c` |
| `border` | `#27333b` |
| `text` | `#f1f7f7` |
| `muted` | `#a5b9b5` |
| `accent` | `#79f8cb` |
| `violet` | `#a59bff` |
| `warning` | `#f4c576` |
| `radius` | `14` |
| `spacing` | `8` |
| `surface-raised` | `#15232c` |
| `input` | `#0b141b` |
| `accent-ink` | `#09251d` |
| `accent-soft` | `#16372c` |
| `danger` | `#ffaba5` |
| `danger-soft` | `#392225` |

颜色使用十六进制；radius 和 spacing 的单位为 px。构建输出 `/hub/tokens.css`，供门户、生图和 AI 工作区共用。
