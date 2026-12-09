import type { ArticleEntry } from '@/types/articles';

export const TROUBLESHOOTING_ARTICLES: ArticleEntry[] = [
  {
    slug: 'subscription-403-and-all-timeout',
    hub: 'troubleshooting',
    title: '订阅更新失败403与节点全红Timeout排查树：NTP校时偏差、UA拦截与换域名核实',
    description:
      '遇到机场订阅导入报错 403/502 或节点测速全红 Timeout 时如何定位？提供按“系统时间校时 → 代理嵌套检查 → UA 与防屏蔽域名核实”排障决策树。',
    primaryKeyword: '机场订阅更新失败报错403或超时怎么排查',
    secondaryKeywords: ['节点测速全红timeout但本地网络正常是什么原因', '系统时间不同步导致VMess和VLESS全部连不上', '机场官网突然打不开是不是跑路了怎么核实'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_client_troubleshoot',
    searchIntent: '连接故障快速诊断',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 5,
    summaryPoints: [
      '全部节点瞬间同时 Timeout（即便本地百度/B站正常），超过一半的概率并非机场跑路，而是电脑系统时间偏差超过 90 秒（常见于 Windows+macOS/Linux 双系统或虚拟机）。',
      '更新订阅提示 403 Forbidden 或 SSL 握手失败，常见于服务商开启了防爬虫 WAF 拦截特定 User-Agent，或更新订阅时恰巧“正挂着已失效的旧代理节点套娃访问”。',
      '在我们的数据追踪中，20 家正式品牌里已有 8 家发生过历史推广域名变更，因此域名打不开应先排查是否换用了防屏蔽新入口。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'decision-tree',
        heading: '一、四步症状排障决策树（3 分钟定位根因）',
        paragraphs: ['不要一看到全部红叉就盲目重装软件或退订，请严格按从本地到远端的顺序逐一排除：'],
        steps: [
          '第 1 步（查系统时间）：核对电脑或手机右下角时间与北京时间是否误差超过 60–90 秒。VMess/VLESS/Trojan 等加密认证严格依赖 UTC 时间戳，哪怕只差 2 分钟也会全线鉴权失败全红。Windows 可在“设置 → 时间和语言”点击立即同步（NTP）。',
          '第 2 步（关代理再更新订阅）：如果点击更新订阅超时或报错，先关闭软件里的「系统代理」与「TUN 模式」再点更新，避免让软件通过一条已经死掉的节点去拉取新订阅。',
          '第 3 步（核对 UA 与机场换域名）：若浏览器报错 403，检查客户端是否开启了兼容 `Clash` 的 User-Agent（如 `ClashMeta` / `clash-verge`）；若连旧订阅域名都解析超时，说明服务商可能更换了防屏蔽入口域名（我们在审计中已记录 8 家发生过入口域变更）。',
          '第 4 步（核实余额与到期/并发）：登录官网检查当月流量是否耗尽（尤其是误买了 annual_total 70GB 整年总量提前耗光）或是否超出了并发设备限制。',
        ],
      },
      {
        id: 'domain-unreachable',
        heading: '二、如何判断“官网打不开”是换域名还是疑似跑路？',
        paragraphs: [
          '正常换域名的服务商通常会在官方 Telegram 公告频道或用户邮件发送最新防失联域名，且已导入客户端的订阅节点往往仍能短暂连接或提示 301/302 重定向；而真正停止运营的异常特征则是：官网与全线节点同步彻底无响应超过 72 小时、官方公告群禁言或解散、工单完全无人响应。',
          '这也是为什么我们在《双机场容灾指南》中始终建议准备第二条低成本备用线，避免单家失联时连查资料的通道都没有。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-t1-1',
        clusterId: 'cluster_client_troubleshoot',
        question: '为什么重启电脑后 Windows 系统时间总是慢 8 个小时？',
        answer: '这通常发生在同一台机器装了 Windows 与 Ubuntu/macOS 双系统时，二者对主板硬件时钟（RTC）是按本地时间还是 UTC 解释不一致。只需在 Windows 开启自动联网校时即可立即恢复节点连通。',
        targetKeywords: ['系统时间不同步导致VMess和VLESS全部连不上'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: '本站数据变更审计台账', url: '/deals/', note: '核实 8 家历史入口 URL 变更的客观事实' },
      { label: 'VPNSum 订阅全红排查指南参考', url: 'https://www.vpnsum.net/', note: '参考订阅失败与恢复步骤逻辑' },
    ],
    relatedSlugs: ['tun-mtu-and-system-proxy-disconnect', 'primary-backup-failover-strategy', 'subscription-converter-and-phishing-safety'],
  },
  {
    slug: 'tun-mtu-and-system-proxy-disconnect',
    hub: 'troubleshooting',
    title: '开启TUN就断网或退出代理电脑彻底断网修复：MTU 1500调优与系统代理残留清除',
    description:
      '解决两大最让新手崩溃的断网故障：① 强制退出客户端后国内网页也全部打不开（ERR_PROXY_CONNECTION_FAILED）；② 开启 TUN 虚拟网卡后反而断网（MTU 过大与驱动冲突）。',
    primaryKeyword: '电脑开着代理突然彻底断网连国内网站都打不开',
    secondaryKeywords: ['浏览器开代理后提示ERR_PROXY_CONNECTION_FAILED修复', 'Clash Verge提示TUN模式启动失败或服务未安装'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_client_troubleshoot',
    searchIntent: '断网急救与虚拟网卡修复',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 5,
    summaryPoints: [
      '浏览器提示 ERR_PROXY_CONNECTION_FAILED 且国内站全挂，99% 是因为电脑断电或强杀进程后，Windows/macOS 系统代理里还留着 `127.0.0.1:7897`（或 10808）死端口。',
      '开 TUN 模式反而断网或网页半加载卡死，通常需要检查 TUN 虚拟网卡 MTU（很多异常模板设为 9000，应手动调整为 1500）、开启严格路由，或重启网卡驱动。',
      '不要同时运行两个代理客户端或同时开启网游加速器+TUN，极易发生虚拟网卡路由表冲突。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'system-proxy-cleanup',
        heading: '一、彻底断网急救：一键清除系统代理残留',
        paragraphs: [
          '在系统正常退出客户端之前如果电脑崩溃、重启或直接从任务管理器强杀 Clash/v2rayN，操作系统仍会把所有网页流量发往早已关闭的 `127.0.0.1:7897`，导致“没开软件也上不去网”的假象。',
        ],
        steps: [
          '最快捷办法：重新打开你的代理客户端一次，然后手动关闭「系统代理」开关，再正常点击退出（Quit）。',
          '若客户端打不开，在 Windows 按 `Win + I` 进入「设置 → 网络和 Internet → 代理」，将「使用代理服务器」手动拨回「关」。',
          '命令行秒级清除（适合无法打开设置面板时）：在 CMD/PowerShell 运行下方命令即可立刻恢复国内网。',
        ],
        codeBlock: `# Windows 命令行立刻清理系统代理残留并刷新 DNS
reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings" /v ProxyEnable /t REG_DWORD /d 0 /f
ipconfig /flushdns`,
      },
      {
        id: 'tun-mtu-fix',
        heading: '二、开启 TUN 就断网？调整 MTU 1500 与冲突驱动排查',
        paragraphs: [
          '部分老旧转换规则会把虚拟网卡的 `mtu` 设为 9000（巨型帧），在普通家庭宽带或 PPPoE 拨号环境下会导致大量 TCP 分片包被丢弃，表现为“能连上但网页转圈打不开”。只需在扩展覆写中显式设置 `mtu: 1500`，并卸载冲突的旧版 TAP/TUN 虚拟网卡驱动即可。',
        ],
        codeBlock: `tun:
  enable: true
  stack: system
  mtu: 1500
  strict-route: true`,
      },
    ],
    faqs: [
      {
        id: 'faq-t2-1',
        clusterId: 'cluster_client_troubleshoot',
        question: '电脑同时安装了 UU/雷神等游戏加速器和 Clash Verge，为什么会交替断网？',
        answer: '主流游戏加速器（尤其是开启进程/驱动模式时）和代理客户端的 TUN 模式都会修改本地 Windows 虚拟网卡与路由表。切勿同时开启两者的虚拟网卡接管；玩国服/外服游戏需用加速器时，先暂时关闭代理软件的 TUN 与系统代理。',
        targetKeywords: ['浏览器开代理后提示ERR_PROXY_CONNECTION_FAILED修复'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: 'TUN MTU 1500 与冲突排查社区经验', url: 'https://github.com/clash-verge-rev/clash-verge-rev', note: '核实 MTU 过高引发分片丢包的解决方式' },
      { label: '桌面端代理配置实战', url: '/clients/clash-verge-rev-and-flclash-setup/', note: '关联 Service Mode 安装步骤' },
    ],
    relatedSlugs: ['clash-verge-rev-and-flclash-setup', 'dns-webrtc-ipv6-leak-checklist', 'subscription-403-and-all-timeout'],
  },
  {
    slug: 'evening-peak-and-isp-congestion',
    hub: 'troubleshooting',
    title: '晚高峰卡顿白天飞快与跨网丢包排查：电信/联通/移动路由差异与高敏感省份容灾建议',
    description:
      '为什么上午测速跑满几百兆、一到晚上 20:00–23:00 就缓冲转圈？解析电信/联通/移动三网跨区出口差异、校园网限速应对与多入口容灾切线技巧。',
    primaryKeyword: '晚上8点到11点视频卡顿白天飞快怎么解决',
    secondaryKeywords: ['为什么同一个机场晚高峰电信比联通慢', '福建江苏浙江地区电信宽带断流比其他省份频繁排查', '校园网或公司内网环境下节点全部连不上怎么办'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_client_troubleshoot',
    searchIntent: '晚高峰拥塞优化与运营商差异应对',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'pending_field_test',
    readingMinutes: 5,
    summaryPoints: [
      '“白天飞快、晚上 20:00–23:00 掉速”是典型的晚高峰拥塞信号：可能来自本地宽带到达机场国内入口的跨网拥塞，也可能来自机场出口带宽在高峰期超售。',
      '不要盲目只切换落地地区（比如香港换日本），先在客户端切换不同的“境内入口前缀”（如电信入口 vs 移动入口 vs BGP 入口）。',
      '部分省份宽带（如福建、江苏、浙江部分区域）或校园网对跨境特征及 UDP 较敏感，优先挑选 IEPL 专线 + TCP/TLS 类协议（VLESS/Trojan），并准备第二家不同协议的备用机场。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'evening-causes',
        heading: '一、白天快晚上慢的两个真实瓶颈（别换错节点）',
        paragraphs: [
          '一条代理链路分为“前段：你家宽带 → 境内入口机房”和“后段：入口 → 跨境出口 → 目标网站”。很多机场会针对同一香港落地配备深圳移动入口、上海电信入口或华中 BGP 入口。',
          '如果你家是电信宽带，却连着一个面向移动优化的深圳入口，白天余量充足时一样飞快；到了晚 21:00 跨省运营商互联带宽吃紧，丢包率立刻飙升。因此晚高峰卡顿时，优先寻找同地区标有不同入口编号或不同运营商标签的节点，而非死盯着香港 01 号硬扛。',
        ],
      },
      {
        id: 'isp-and-campus',
        heading: '二、高敏感省份与校园网/公司内网环境自救清单',
        paragraphs: ['处于高校校园网、限制严格的办公局域网或历史阻断高发省份宽带时，可依次尝试以下调整：'],
        bullets: [
          '避开被限速的 UDP 协议：如果 Hysteria 2 在晚上或校园网完全跑不动，立刻切回基于 TCP 443 端口的 VLESS 或 Trojan 节点（443 端口是标准 HTTPS 端口，内网防火墙最少拦截）。',
          '切勿忽略“冷门中转地区”：晚高峰香港、新加坡节点永远最拥挤，对文字查资料或 AI 对话而言，日本、台湾或欧洲部分节点在晚间的单线程体验往往反而更顺滑。',
          '以 7 天试线为准绳：任何博客推荐的“晚高峰不卡”都只是他人本地网络的快照，请以自己宽带连续 7 晚实际观看体验为准。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-t3-1',
        clusterId: 'cluster_client_troubleshoot',
        question: '为什么在手机开 5G 流量很流畅，一连家里 Wi-Fi 晚高峰就卡顿？',
        answer: '这正说明问题大概率不在机场境外出口，而在你家里那条固网宽带前往机场国内入口机房之间的跨网路由拥塞，或者家用老旧路由器/Wi-Fi 干扰所致。尝试切换匹配你固网运营商的入口节点，或用备用机场交叉对比。',
        targetKeywords: ['晚上8点到11点视频卡顿白天飞快怎么解决'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: '开源测速仓省份阻断提示参考', url: 'https://github.com/hwanz/SSR-V2ray-Trojan', note: '参考福建/江苏/浙江及校园网环境避坑经验' },
      { label: '7 天试线验收标准', url: '/guides/first-month-7day-trial-sop/', note: '配套晚高峰单线程验收步骤' },
    ],
    relatedSlugs: ['verify-iepl-iplc-bgp-boundaries', 'vless-reality-hy2-trojan-matrix', 'primary-backup-failover-strategy'],
  },
];
