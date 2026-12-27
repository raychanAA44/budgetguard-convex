# BUILD BREAK build log — BudgetGuard Live

- Event: Convex BUILD BREAK Week 2 (2026-12-21–27, closes Sun 23:59 PT =
  Beijing 12-28 15:59). Registered via GitHub raychanAA44, profile
  buildbreak.sh/profile/raychanaa44. Week 2 submitted, in review,
  editable until Dec 28 11:59am PT (Beijing 12-29 03:59); owner-approved
  fix-and-save deadline Beijing 12-28 15:59.
- Stack: Convex (schema + record mutation + recent live query in `convex/`)
  + Sentry partner (runtime-config-gated init, BLOCK events via
  captureMessage; Sentry org rayyyme, project budgetguard).
- Idea: agent spend guardrail — a missing cap (cap=null) is BLOCK
  (no_cap_set_never_unlimited), never silently unlimited; over-cap and
  cumulative over-cap are BLOCK; every check is stored live in Convex and
  visible to the team in realtime.
- Verified locally: guard unit tests 21/21 PASS (re-run 2026-12-25);
  static page serves in local demo mode without config.
- Pending (owner/yellow): Convex deployment login (GitHub), Sentry DSN
  injection, public GitHub repo + live URL, submit at buildbreak.sh/submit,
  X/LinkedIn share tagging @convex. No card/payment involved expected
  (Convex free tier); stop and report if a card wall appears.
- 2026-12-22 05:1x CST 3路异构审查（规则FAIL/竞争力FAIL/证据条件PASS）必修本地全修：
  cap=NaN/Infinity/字符串静默PASS洞关闭（invalid_cap）、cap=null改BLOCK永不无限、
  allowlist先于cap且类型校验、服务端checks.ts与客户端规则同步（invalid/allowlist）、
  新增累计共享预算（spentSoFar+amount>cap BLOCK，服务端汇总PASS账本）为卖点、
  redactPII修空格/连字符卡号、空amount判invalid、index.html文案诚实化（本地demo明示）
  +部署配置注入时真接ConvexClient.onUpdate/mutation与Sentry captureMessage（CDN动态import，
  无硬编码DSN/URL）、README+demo脚本+.gitignore落盘。测试21/21 PASS、HTTP 200回读。
  仍黄区待批：Convex部署登录（生成_generated+URL）、Sentry DSN注入、公开仓+live URL、
  buildbreak.sh/submit正式提交、X/LinkedIn分享@convex。北京12-28 15:59截。
- 2026-12-22 07:40 CST AI旁聊轮复修：live ledger 历史渲染 innerHTML→textContent（tool 字段 XSS 洞关闭）、NaN amount/cap 前端先判 invalid 不入 Convex mutation（v.number 拒收防未捕获异常）；测试21/21 PASS、本地HTTP 200回读。余黄区不变：Convex部署登录、Sentry DSN、公开仓+live URL、buildbreak.sh/submit、X分享@convex，北京12-28 15:59截。
- 2026-12-25 CST 本地前置（机主全推进）：hackathon.md过期口径已改（cap=null
  =BLOCK非WARN、测试数21/21实测）；新增config注入位——config.example.js模板
  +index.html运行时加载./config.js（window.BUDGETGUARD优先），config.js已入
  .gitignore，Sentry DSN/Convex URL不入库不入包、部署时运行时注入；部署包
  zip已打（不含config.js/hackathon.md）。仍待浏览器线：Convex部署登录生成
  _generated+URL、Sentry DSN注入、公开仓+live URL、buildbreak.sh/submit提交，
  北京12-28 15:59截。
- 2026-12-25 17:42 CST 更正：Week2已提交in review（buildbreak.sh/submit实读），可编辑至Dec 28 11:59am PT=北京12-29 03:59；App URL/仓/Sentry勾选/截图均已填。live页仍local demo未接Convex/Sentry，与文案不一致，修复待黄区批。Convex项目budgetguard-live dev部署ideal-ibis-51；Sentry组织rayyyme项目budgetguard。本地21/21 PASS复验。
- 2026-12-27 本地修复筹备（机主已批修后保存，未推送未提交）：Sentry接线
  根因=config.js被gitignore、GitHub Pages只供已提交文件，DSN永远到不了
  线上页；且window注入单字段会遮蔽config.js另一字段。本地已修：双槽
  逐字段合并、Sentry/Convex init失败降级local demo不杀页、mode文案按
  实际接线显示、captureMessage带extra上下文。浏览器DSN为公开客户端标识，
  保存时可随config.js提交（密钥类永不入仓）。终版清单+提交页文案终稿见
  fix-final-2026-12-27.md。测试21/21 PASS（2026-12-27复跑）。
