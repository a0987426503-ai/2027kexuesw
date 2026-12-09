import type { ArticleEntry } from '@/types/articles';

export const CLIENT_ARTICLES: ArticleEntry[] = [
  {
    slug: '2027-client-status-and-sha256',
    hub: 'clients',
    title: '2027全平台科学上网客户端活跃状态与SHA256防钓鱼校验手册：告别停更Clash',
    description:
      '整理 Windows、macOS、iOS 与 Android 活跃维护与已归档停更客户端矩阵，提供标准 certutil / shasum SHA256 哈希校验命令，彻底避开钓鱼木马安装包。',
    primaryKeyword: '2027全平台科学上网客户端活跃状态对照表',
    secondaryKeywords: ['Mihomo内核与原版Clash内核区别说明', '客户端安装包SHA256校验与GitHub官方源核对', '下载来路不明的整合版一键翻墙客户端有什么危害'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_client_troubleshoot',
    searchIntent: '正版客户端导航与下载安全校验',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 5,
    summaryPoints: [
      '原版 Clash for Windows (CFW) 与 ClashX 已停更归档多年，不仅存在兼容性漏洞，搜索引擎前排的“Clash中文官网”多为篡改植入木马的仿冒钓鱼站。',
      '2027 主流活跃推荐：桌面端首选 Clash Verge Rev / FlClash / v2rayN；跨平台极客可选 sing-box；iOS 端选用 App Store 正版 Shadowrocket / Stash / Loon。',
      '每次从 GitHub Releases 下载安装包后，务必运行 SHA256 命令与发布页 sha256sum 逐位核对后再双击安装。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'status-matrix',
        heading: '一、2027 全平台客户端活跃维护与停更状态对照表',
        paragraphs: ['安装前先核对客户端是否仍在开源社区活跃维护、底层内核是否支持 VLESS-Reality 与 Hysteria 2：'],
        table: {
          caption: '主流代理客户端维护状态速查',
          headers: ['客户端名称', '适用平台', '底层内核', '当前维护状态', '获取渠道建议'],
          rows: [
            ['Clash Verge Rev', 'Win / macOS / Linux', 'Mihomo (原 Clash.Meta)', '活跃维护（桌面主力）', 'GitHub clash-verge-rev 官方 Releases'],
            ['FlClash', 'Win / macOS / Android / Linux', 'Mihomo', '活跃维护（多端 UI 统一）', 'GitHub chen08209/FlClash 官方 Releases'],
            ['v2rayN', 'Windows / Linux / macOS', 'Xray / sing-box / Mihomo', '活跃维护（轻量全能）', 'GitHub 2dust/v2rayN 官方 Releases'],
            ['sing-box (SFA/SFI)', 'iOS / Android / macOS / CLI', 'sing-box 原生内核', '活跃维护（高性能极客）', 'sing-box.sagernet.org / App Store'],
            ['Shadowrocket / Stash / Loon', 'iOS / iPadOS / macOS(M)', '各自专有内核', '活跃维护（商业正版）', '仅限非国区 App Store 正版购买'],
            ['Clash for Windows / ClashX', 'Win / macOS', '老旧 Clash 原版内核', '⛔ 已停更删库，禁止下载', '彻底弃用，切勿从任何“中文官网”下载'],
          ],
        },
      },
      {
        id: 'sha256-verify',
        heading: '二、三步完成安装包 SHA256 完整性防篡改校验',
        paragraphs: [
          '即便通过网盘、镜像或代理下载了安装程序，只要本地算出的 SHA256 值与官方 GitHub Release 页面公布的哈希值完全一致，即可证明安装包在传输途中未被注入木马或广告弹窗。',
        ],
        codeBlock: `# 1. Windows (CMD 或 PowerShell 均可)
certutil -hashfile Clash.Verge_x64-setup.exe SHA256
# 或使用 PowerShell 原生命令：
Get-FileHash .\\Clash.Verge_x64-setup.exe -Algorithm SHA256

# 2. macOS / Linux 终端
shasum -a 256 Clash.Verge_aarch64.dmg
sha256sum Clash.Verge_amd64.AppImage`,
      },
    ],
    faqs: [
      {
        id: 'faq-c1-1',
        clusterId: 'cluster_client_troubleshoot',
        question: '为什么在百度或必应搜索“Clash 官网”排在第一位的网站不能直接下？',
        answer: 'Clash 官方项目从未开设面向国内搜索引擎推广的中文商业官网（正版开源代码托管于 GitHub）。搜索广告或高仿站点经常打包修改版安装包，可能窃取订阅链接、浏览器 Cookie 甚至加密货币钱包。',
        targetKeywords: ['客户端安装包SHA256校验与GitHub官方源核对'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: 'Clash 官网导航活跃校验思路参考', url: 'https://clashxhub.com/', note: '参考停更/活跃客户端状态分类方法' },
      { label: 'SHA256 校验工程文档参考', url: 'https://singbox.my/', note: '参考 Windows/macOS 标准哈希核对命令行' },
      { label: '旗舰推荐：环球梯客户端配置与 VLESS 使用教程', url: '/clients/huanqiuti-setup-and-client-tutorial/', note: '对照环球梯 VLESS 订阅选择对应客户端内核' },
    ],
    relatedSlugs: ['clash-verge-rev-and-flclash-setup', 'singbox-srs-and-shadowrocket-ios', 'subscription-converter-and-phishing-safety'],
  },
  {
    slug: 'clash-verge-rev-and-flclash-setup',
    hub: 'clients',
    title: 'Clash Verge Rev与FlClash从安装到分流实战：Mihomo内核、Service Mode与TUN配置',
    description:
      '图文级步骤讲解 Windows/macOS 安装 Clash Verge Rev 与 FlClash：从订阅导入、开启系统代理与 Service Mode 服务模式，到添加 AI 专属分流规则与钉钉直连覆写。',
    primaryKeyword: 'Clash Verge Rev从安装到第一次连通教程',
    secondaryKeywords: ['FlClash跨平台客户端配置与订阅导入教程', 'Clash Verge如何为ChatGPT和Claude配置专属分流组', '开启Clash后钉钉微信或国内银行软件卡顿怎么办'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_client_troubleshoot',
    searchIntent: '桌面端详细配置教程',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 6,
    summaryPoints: [
      'Clash Verge Rev 与 FlClash 均基于 Mihomo（原 Clash.Meta）内核，完全兼容 20 家收录品牌的通用 Clash 订阅链接。',
      '普通网页浏览开启「系统代理 + Rule（规则模式）」即可；如需让终端、游戏、桌面 AI 走代理，需先安装 Service Mode（服务模式）再启用 TUN 虚拟网卡。',
      '借助全局扩展覆写（Merge/Script），无需修改机场原始配置即可强制让公司内网、钉钉/微信或网银直连，同时锁定 AI 域名走指定节点。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'first-connect',
        heading: '一、五步完成安装、订阅导入与首次连通',
        paragraphs: ['完成 SHA256 校验并安装 Clash Verge Rev 或 FlClash 后，按以下标准流程操作：'],
        steps: [
          '进入左侧「订阅 (Profiles)」栏，从机场后台复制“Clash / Mihomo 通用订阅地址”，粘贴进输入框后点击「导入 (Import)」，务必点击选中该配置卡片使其高亮激活。',
          '切换至「代理 (Proxies)」栏，顶部模式确保保持为「规则 (Rule)」，切勿长时间停留在「全局 (Global)」以免拖慢国内软件。',
          '在节点组中点击测速图标（Wi-Fi/闪电图标），优先挑选低延迟非高倍率的常用地区节点。',
          '回到「设置 (Settings)」，打开「系统代理 (System Proxy)」开关即可让浏览器正常科学上网。',
          '如需接管桌面 AI 应用与命令行，先点击「TUN 模式」旁的盾牌安装 Service Mode（服务模式），重启或授权管理员权限后再打开 TUN 开关。',
        ],
      },
      {
        id: 'ai-and-domestic-override',
        heading: '二、实用覆写规则：锁定 ChatGPT/Claude 节点 + 国内办公软件直连',
        paragraphs: [
          '在 Clash Verge Rev 的「订阅」页面右键点击当前配置 → 选择「编辑规则 / 全局扩展配置（Global Extend Config）」，可追加如下合并规则，避免每次更新订阅后手工修改丢失：',
        ],
        codeBlock: `prepend-rules:
  # 1. 国内常见办公与银行相关进程强制直连（防卡顿/风控）
  - PROCESS-NAME,DingTalk.exe,DIRECT
  - PROCESS-NAME,WeChat.exe,DIRECT
  - DOMAIN-SUFFIX,icbc.com.cn,DIRECT
  # 2. AI 生产力域名固定走向你指定的低风控分组（避免自动切区封号）
  - DOMAIN-SUFFIX,openai.com,AI_Fixed_Group
  - DOMAIN-SUFFIX,chatgpt.com,AI_Fixed_Group
  - DOMAIN-SUFFIX,anthropic.com,AI_Fixed_Group
  - DOMAIN-SUFFIX,claude.ai,AI_Fixed_Group`,
      },
    ],
    faqs: [
      {
        id: 'faq-c2-1',
        clusterId: 'cluster_client_troubleshoot',
        question: 'Clash Verge 提示 TUN 模式启动失败或 Service Mode 未安装怎么办？',
        answer: '在 Windows 上需右键选择“以管理员身份运行” Clash Verge Rev，在设置中找到 Service Mode 点击 Install 写入系统服务后再打开 TUN；若仍失败请检查电脑安全软件是否拦截了服务安装或驱动创建。',
        targetKeywords: ['Clash Verge Rev从安装到第一次连通教程'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: 'Clash Verge Rev 官方架构文档', url: 'https://github.com/clash-verge-rev/clash-verge-rev', note: '参考 Service Mode 与扩展覆写语法' },
      { label: 'VPNSum 故障排查逻辑参考', url: 'https://www.vpnsum.net/', note: '核对常见导入与 TUN 启动排错路径' },
    ],
    relatedSlugs: ['2027-client-status-and-sha256', 'desktop-ai-cursor-and-cli-proxy', 'tun-mtu-and-system-proxy-disconnect'],
  },
  {
    slug: 'singbox-srs-and-shadowrocket-ios',
    hub: 'clients',
    title: 'sing-box（.srs规则集）与iOS小火箭Shadowrocket选型配置：续航优化与外区ID安全',
    description:
      '对比 iOS 端 Shadowrocket、Stash 与 Loon 选型边界及自建外区 Apple ID 防锁安全要点；介绍移动端节省电量设置与 sing-box 现代 .srs 二进制规则集优化。',
    primaryKeyword: 'iOS小火箭Shadowrocket正版购买与订阅设置',
    secondaryKeywords: ['Stash与Loon苹果端客户端怎么选更合适', 'iOS切外区App Store下载小火箭后账号安全注意事项', '为什么手机开小火箭很耗电怎么优化规则和心跳'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_client_troubleshoot',
    searchIntent: 'iOS 与 sing-box 移动端教程',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 5,
    summaryPoints: [
      '严禁在手机“系统设置 → iCloud”里登录别人分享的免费公共 Apple ID，存在极高的远程锁定变砖风险；外区账号仅限在 App Store 内临时切换下载。',
      'Shadowrocket（$2.99 一次性买断）满足 95% 用户订阅导入与基础分流；重度 Clash 生态规则复用选 Stash，自动化脚本/极简原生 UI 选 Loon。',
      'sing-box 2026/2027 架构推荐使用二进制 .srs 规则集（rule_set），可显著降低移动端内存占用。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'apple-id-safety',
        heading: '一、绝对安全红线：下载 Shadowrocket 的外区 Apple ID 注意事项',
        paragraphs: [
          '中国大陆区 App Store 已下架代理类工具，需要非国区账号购买下载正版 Shadowrocket。很多低质量博客会提供“免费共享外区账号”，一旦你在系统 iCloud 界面登录共享账号并开启“查找我的 iPhone”，对方随时可远程锁机勒索！',
        ],
        steps: [
          '强烈建议自己用邮箱注册一个独立美区/港区 Apple ID（或购买正规礼品卡充值自行购买），不要贪图几十块省钱去登录陌生人共享号。',
          '切外区下载时，**只打开 App Store 图标** → 点右上角头像 → 滑到底部退出并登录外区账号；绝对不要在手机“设置”顶部登录。',
          '下载完 Shadowrocket 后，立刻在 App Store 里退回自己日常的国区账号（不影响软件正常使用）。',
        ],
      },
      {
        id: 'ios-battery-and-srs',
        heading: '二、iOS 端三款工具对比与省电优化技巧',
        paragraphs: ['移动端长时间挂机耗电往往源自“全局模式、频繁 URL-Test 心跳、开启 HTTPS 解密脚本或使用了 Hysteria 2 协议”：'],
        bullets: [
          'Shadowrocket：轻量高兼容，打开后在「全局路由」选择「配置（Config）」，并关闭不必要的后台定时测速；若遇耗电快，优先切换 VLESS 或 Trojan 节点。',
          'Stash / Loon：支持复杂策略组与重写模块，若仅日常看视频和查资料，建议保持默认规则集，避免加载几十万行无效去广告正则拖高内存。',
          'sing-box (SFI/SFA)：配置远程路由规则时优先采用官方二进制 `.srs`（rule_set）格式替代庞大的明文文本规则，加载速度更快且在 iOS Network Extension 严格内存上限（通常 50MB 内）下不易崩溃。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-c3-1',
        clusterId: 'cluster_client_troubleshoot',
        question: '为什么 iPhone 上小火箭每隔几小时就会自己断开？',
        answer: 'iOS 系统对 Network Extension 内存有严格限制（通常约 50MB）。如果规则列表过于庞大（例如几万行未精简的去广告域名列表）或同时并发连接过多，系统会主动杀掉扩展进程。精简规则集或关闭冗余 MitM 解密即可缓解。',
        targetKeywords: ['为什么手机开小火箭很耗电怎么优化规则和心跳'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: 'sing-box 二进制规则集文档参考', url: 'https://ygjc.cc/', note: '参考 sing-box 2026/2027 .srs rule_set 内存优化实践' },
      { label: '2027 客户端生态指南', url: 'https://yun-tu.wiki/', note: '核对 iOS 正版下载与订阅导入流程' },
    ],
    relatedSlugs: ['2027-client-status-and-sha256', 'vless-reality-hy2-trojan-matrix', 'clash-verge-rev-and-flclash-setup'],
  },
  {
    slug: 'desktop-ai-cursor-and-cli-proxy',
    hub: 'clients',
    title: 'Cursor、桌面端AI与Git/SSH终端代理配置实战：Electron代理端口与环境变量保活',
    description:
      '解决“浏览器能开 ChatGPT 但 Cursor / Claude Code / Git / npm / Docker 依然超时或报 403”的痛点，给出 Electron 手动代理端口与跨平台终端环境配置脚本。',
    primaryKeyword: 'Git与SSH以及终端CLI工具走代理完整配置',
    secondaryKeywords: ['v2rayN最新版Windows系统代理与TUN配置', '什么是TUN虚拟网卡模式和系统代理区别', 'ChatGPT网页能用但桌面客户端和Cursor连不上'],
    keywordTier: 'medium_p1',
    clusterId: 'cluster_client_troubleshoot',
    searchIntent: '开发者桌面工具与终端代理配置',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 6,
    summaryPoints: [
      'Windows/macOS 的“系统代理（PAC/HTTP Proxy）”仅对浏览器和部分遵循系统 API 的应用生效，绝大多数终端 CLI（Git/SSH/curl）与部分 Electron 桌面软件默认绕过系统代理。',
      '双轨解决方案：方案 A 开启客户端 TUN 虚拟网卡全局路由（最省心）；方案 B 在保留规则模式同时为 Cursor 设置内部 Proxy 并配置终端环境变量。',
      '注意：Clash Verge Rev 默认本地混合端口为 7897（部分版本 7890），v2rayN 默认混合端口常为 10808，务必在客户端设置页核实真实端口号。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'cursor-proxy',
        heading: '一、为什么 Cursor / 桌面 AI 客户端连不上？两步精准修复',
        paragraphs: [
          '当你在浏览器打开网页版工具很顺畅，但 Cursor 或桌面 AI 客户端提示连接超时或 403 时，除了检查出口 IP 是否为高风险云厂商机房段之外，最常见原因就是桌面应用根本没有走到你的本地代理通道。',
        ],
        steps: [
          '方案 A（推荐）：在 Clash Verge Rev 或 v2rayN 中开启 TUN 虚拟网卡模式（需管理员/Service Mode 权限），并确保开启严格路由（Strict Route）。',
          '方案 B（不愿开 TUN 时）：打开 Cursor → Settings（`Ctrl+,`）→ 搜索 `Proxy` → 在 `Http: Proxy` 填入你客户端实际的本地混合端口（例如 `http://127.0.0.1:7897` 或 `http://127.0.0.1:10808`）。',
        ],
      },
      {
        id: 'terminal-cli',
        heading: '二、Git、SSH 与 PowerShell / Bash 终端代理命令模板',
        paragraphs: ['如果只想在当前终端窗口临时走代理拉取依赖或运行 AI CLI 工具，可使用以下按需启停命令：'],
        codeBlock: `# 1. PowerShell 临时开启（假设 Clash Verge Rev 默认端口 7897，请按实际修改）
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"

# 2. Bash / Zsh 临时开启
export http_proxy=http://127.0.0.1:7897
export https_proxy=http://127.0.0.1:7897

# 3. Git 仅对 GitHub 走代理（不影响国内 Gitee / 公司内网 Git）
git config --global http.https://github.com.proxy http://127.0.0.1:7897

# 4. SSH (~/.ssh/config) 对 GitHub 走本地代理（Windows 使用 connect.exe，macOS 使用 nc）
# Host github.com
#   ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p`,
      },
    ],
    faqs: [
      {
        id: 'faq-c4-1',
        clusterId: 'cluster_client_troubleshoot',
        question: '开启 TUN 模式后，终端还需要手动 export http_proxy 吗？',
        answer: '一般不需要再手动设置环境变量；相反，如果环境变量里填了一个旧的错误端口而 TUN 已经接管了网卡，反而会导致端口连接失败报错。使用 TUN 时请确保环境变量无残留错误代理地址。',
        targetKeywords: ['什么是TUN虚拟网卡模式和系统代理区别'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: 'Cursor Proxy 与客户端连接排查参考', url: 'https://www.yousali.com/', note: '参考 Electron 应用手填 HTTP 代理配置法' },
      { label: 'Clash Verge Rev 端口与 TUN 说明', url: 'https://github.com/clash-verge-rev/clash-verge-rev', note: '核实默认混合端口与 TUN 接管机制' },
    ],
    relatedSlugs: ['clash-verge-rev-and-flclash-setup', 'ip-asn-reputation-and-ai-403', 'tun-mtu-and-system-proxy-disconnect', 'huanqiuti-setup-and-client-tutorial'],
  },
  {
    slug: 'huanqiuti-setup-and-client-tutorial',
    hub: 'clients',
    title: '环球梯使用教程与客户端配置指南：VLESS 订阅导入 Clash Verge Rev / FlClash / Shadowrocket 实操',
    description:
      '专为环球梯（huanqiuti）新购用户编写的全平台使用教程：涵盖 Clash Verge Rev、FlClash、Shadowrocket 与 sing-box 客户端导入、VLESS 内核要求及订阅更新排错。',
    primaryKeyword: '环球梯使用教程与全平台客户端配置',
    secondaryKeywords: ['环球梯客户端配置Clash Verge Rev', '环球梯VLESS订阅无法导入排查', '环球梯购买前后端兼容核对'],
    keywordTier: 'medium_p1',
    clusterId: 'cluster_client_troubleshoot',
    searchIntent: '环球梯购买后上手教程与多端客户端配置',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 6,
    summaryPoints: [
      '环球梯（huanqiuti）在公开资料库中标称支持 VLESS 协议，因此电脑端与移动端务必选择支持 Mihomo（Clash.Meta）或 sing-box 内核的活跃开源客户端，切勿再使用早已归档停更的旧版 Clash for Windows。',
      '订阅导入只需复制用户面板官方订阅 URL 至活跃客户端粘贴更新，切忌将个人带 Token 订阅链接粘贴到未知第三方在线订阅转换网站。',
      '若导入后出现全节点超时或 403，优先核对本机系统时间误差（≤ 30 秒）、关闭浏览器残留直连插件并关闭老旧分流工具。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'client-matrix-for-huanqiuti',
        heading: '一、环球梯 VLESS 协议全平台客户端匹配表',
        paragraphs: [
          '由于 VLESS 属于现代代理协议栈，许多数年前停更的老客户端无法解析对应节点字段，导致“在官网看到节点正常，但导入本地客户端后全部消失或无法连接”。下表列出 2027 年保持活跃维护且兼容 VLESS 的主流客户端选择：',
        ],
        table: {
          caption: '环球梯各操作系统推荐活跃开源/正规客户端对照',
          headers: ['操作系统平台', '推荐客户端名称', '底层核心引擎', '获取与安全核验提示'],
          rows: [
            ['Windows / macOS / Linux', 'Clash Verge Rev', 'Mihomo (Clash.Meta)', '仅从官方 GitHub Releases 下载并校验 SHA256'],
            ['Windows / Android / macOS', 'FlClash / v2rayNG / v2rayN', 'Mihomo / Xray-core', 'Android Google Play 或官方开源仓库签发 APK'],
            ['iOS / iPadOS', 'Shadowrocket / sing-box', '多协议自研 / sing-box', '需通过非中国区 Apple ID 从 App Store 正规购买下载'],
          ],
        },
      },
      {
        id: 'step-by-step-import',
        heading: '二、五步完成环球梯订阅导入与日常分流启用',
        paragraphs: [
          '完成套餐购买并在官网面板查看有效订阅后，建议按照以下标准工程顺序完成初始化配置（以 Clash Verge Rev 为例）：',
        ],
        steps: [
          '登录官方用户中心（请通过 /providers/huanqiuti/ 核对入口或确认书签域名），复制面板提供的 Clash / Meta 专属订阅链接。',
          '打开已完成 SHA256 校验安装的 Clash Verge Rev，进入「配置 / Profiles」页，粘贴订阅 URL 并点击「导入」。',
          '查看右下角是否成功解析出节点列表，并勾选「自动更新间隔（建议 12–24 小时）」以同步潜在入口变更。',
          '前往「设置」页：日常网页浏览优先开启「系统代理（System Proxy）」，需要让 Cursor、Git CLI 或容器走代理时可按需开启「TUN 模式」。',
          '进入「代理 / Proxies」选择「规则模式（Rule）」，先选取香港/日本/新加坡等常用节点执行浏览器访问测试（具体延迟与 AI 解锁表现请结合本地宽带自行试用观察）。',
        ],
      },
      {
        id: 'common-troubleshooting',
        heading: '三、环球梯初次配置最常见的 3 类报错自救',
        paragraphs: [
          '绝大多数新上手用户的连接失败并非线路问题，而是本地环境配置冲突导致：',
        ],
        bullets: [
          '导入失败或节点列表为空：检查是否使用了 2023 年已停更的 Clash for Windows 旧内核，建议立即更换 Clash Verge Rev 或 FlClash 后重新点击订阅更新。',
          '节点测速全红 Timeout（延迟 -1）：先打开系统「自动同步时间」校准误差至 30 秒内，再检查 Chrome/Edge 是否残留 SwitchyOmega 等旧扩展接管冲突。',
          '更新订阅提示 403 / 无法拉取：可能触发了系统全局代理死循环，先关闭系统代理再更新订阅；如提示套餐过期或流量用尽，请在官网后台核查当前剩余配额与有效期。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-hq-c1',
        clusterId: 'cluster_client_troubleshoot',
        question: '为什么我用以前的旧版 Clash for Windows 导入环球梯后节点数量显示不全或连不上？',
        answer: 'Clash for Windows 已于 2023 年底停止更新，其老版本对现代 VLESS 等扩展配置参数支持不完善。换成仍在维护的 Clash Verge Rev 或 FlClash（内置 Mihomo 内核）即可正常解析。',
        targetKeywords: ['环球梯客户端配置Clash Verge Rev'],
        verifiedAt: '2026-12-10',
      },
      {
        id: 'faq-hq-c2',
        clusterId: 'cluster_client_troubleshoot',
        question: '环球梯需要单独去第三方网站做“在线订阅转换”吗？',
        answer: '一般不需要。官网面板通常会直接提供适用主流客户端的订阅格式；除非确认可信的自建后端，否则切勿将包含账户 Token 的原始订阅链接输入公网来历不明的在线订阅转换页面。',
        targetKeywords: ['环球梯使用教程与全平台客户端配置'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: '旗舰品牌：环球梯套餐详情与 /go/ 入口', url: '/providers/huanqiuti/', note: '核对 19元/120GB 与 96元/年参数与优惠码 HQ66' },
      { label: '环球梯购买指南与 19元 vs 96元对比', url: '/guides/huanqiuti-buying-and-plan-guide/', note: '先选对套餐与试线预算再配客户端' },
      { label: '2027 全平台客户端活跃状态与 SHA256 核验', url: '/clients/2027-client-status-and-sha256/', note: '核实活跃客户端下载来源与哈希命令' },
    ],
    relatedSlugs: ['huanqiuti-buying-and-plan-guide', 'clash-verge-rev-and-flclash-setup', 'subscription-403-and-all-timeout', 'subscription-converter-and-phishing-safety'],
  },
];
