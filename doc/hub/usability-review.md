# 统一门户：易用性与安全提示

## 取舍

线上门户已具备快捷搜索、收藏、最近访问与服务端权限；没有必要再加一套导航。优先去掉已登录时重复的登录入口，并按访问场景分层。

- [Linear Search](https://linear.app/docs/search)：空搜索优先呈现最近打开和收藏，再补常用工具。输入后仍搜索全部有权显示的入口。结果行显示访问条件，而非重复栏目名。
- [Carbon Disclosures](https://www.carbondesignsystem.com/building-blocks/core/patterns/disclosures)：管理员低频工具折叠；排序模式自动展开，保留原入口和已保存的全站排序。
- [Vercel Access Roles](https://vercel.com/docs/rbac/access-roles)：区分入口可见性与实际授权。门槛提示不代替服务端校验，AI 的二次验证和 Workflow 独立登录不变。
- [GOV.UK Button](https://design-system.service.gov.uk/components/button/)：不可撤销的删除保留明示确认，默认焦点放在返回，失败在对话框内提示。服务端身份重验和 CSRF 保持不变。

## 验收

执行 `npm run build:production`、`npm test` 和 `STRGO_CHROME=/usr/bin/chromium npm run test:hub:browser`。浏览器回归使用模拟账户检查访客、成员、管理员、手机布局、搜索状态和键盘焦点；不改动线上数据，不将模拟身份等同于生产验收。

## 精修验收矩阵

| 场景 | 必须满足 |
| --- | --- |
| 320 px（访客）、375 / 768 px（成员）、1440 px（管理员） | 搜索触控高至少 44 px；页面不横向溢出；入口按账号角色呈现 |
| 快捷搜索 | 全角「３６０」能定位到全景；路径精确命中优先；输入法候选确认的 Enter 不导航；Esc 关闭后还原焦点 |
| 删除确认 | 展示确切作品名，焦点落在返回；该按钮和 Esc 均不会在请求处理中关闭弹层 |
| 删除结果不确定 | 关闭确认框后重新读取列表，不自动重试，不额外发出删除；在当前确认内禁用再次提交 |
| 账号切换 | 发操作请求前重新确认身份；账号变更时不发删除请求 |
| 维护边界 | 服务端角色、二次验证、会话与 CSRF 的实现不改动；浏览器测试使用模拟账号和记录 |

其他模块不随本轮换肤。下一轮应分开验收生图和视频的「输入 → 生成 → 任务状态 → 作品」主路径，尤其区分重试保存与重新调用模型。
