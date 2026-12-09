import type { ArticleEntry } from '@/types/articles';

export const PROTOCOL_ARTICLES: ArticleEntry[] = [
  {
    slug: 'vless-reality-hy2-trojan-matrix',
    hub: 'protocols',
    title: 'VLESS Reality、Hysteria2与Trojan协议深度对比：移动端续航、弱网丢包与UDP限制',
    description:
      '系统横评 2027 三大核心代理协议：剖析为什么 Trojan 与 VLESS Reality 在手机更省电，而 Hysteria 2 在高铁/地铁高丢包弱网下更快但更耗电。',
    primaryKeyword: 'Trojan协议和VLESS哪个更稳定省电',
    secondaryKeywords: [
      'VLESS协议是什么为什么主流机场都用它',
      'Hysteria 2基于QUIC弱网加速原理与适用限制',
      'AnyTLS协议是什么2027新机场为什么开始支持',
    ],
    keywordTier: 'core_p0',
    clusterId: 'cluster_protocol_ai',
    searchIntent: '协议原理与移动端选型对比',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 6,
    summaryPoints: [
      '移动端省电排序：Trojan ≈ VLESS-Reality >>> Hysteria 2（基于 UDP/QUIC 激进发包的 Hy2 在长时间亮屏/传输时明显更耗电且发热量更高）。',
      '弱网高丢包排序：Hysteria 2 >>> VLESS-Reality > Trojan（丢包率 20% 以上高铁/地下室环境 Hy2 具有压倒性抗队头阻塞优势）。',
      '20 家收录品牌中 18 家支持 VLESS，极连云主推 Trojan，灵动云与浪网提供双栈，选购前需关注目标宽带是否对 UDP QoS 限速。',
    ],
    dynamicDataBlock: 'line_protocol_matrix',
    sections: [
      {
        id: 'protocol-matrix',
        heading: '一、三大主流协议与 2027 新协议 AnyTLS 横向对照',
        paragraphs: [
          '在 2026–2027 代理协议生态中，传统 SSR 与老旧 VMess 已逐步退居边缘，主流机场与自建方案普遍收敛至 VLESS（含 Reality）、Trojan、Hysteria 2 以及新兴的 AnyTLS。不同协议在手机电池续航、弱网吞吐与运营商 QoS 容忍度上差异明显：',
        ],
        table: {
          caption: 'VLESS Reality vs Trojan vs Hysteria 2 vs AnyTLS 工程对照',
          headers: ['协议', '底层传输', '移动端省电度', '弱网丢包表现', '典型限制与注意事项'],
          rows: [
            ['VLESS (含 Reality)', 'TCP / TLS 1.3', '高（系统级 TCP 栈优化）', '良好（配合 BBR 更佳）', '需客户端支持较新 Mihomo 或 Xray 内核'],
            ['Trojan', 'TCP / 标准 TLS', '极高（成熟稳健、耗电低）', '一般（高丢包下 TCP 会降速）', '服务端需部署合法域名证书，特征相对经典'],
            ['Hysteria 2 (Hy2)', 'UDP / QUIC', '较低（高频发包唤醒 CPU）', '极强（无队头阻塞，Brutal 发包）', '部分地区宽带或校园网对 UDP 限速/阻断'],
            ['AnyTLS', 'TCP / 动态填充伪装', '中高', '良好', '2027 新兴抗审查协议，须确认客户端内核已升级支持'],
          ],
        },
      },
      {
        id: 'battery-vs-weaknet',
        heading: '二、为什么手机长挂用 VLESS/Trojan，而通勤弱网切 Hysteria 2？',
        paragraphs: [
          '在 Android 与 iOS 设备上，操作系统对 TCP 长连接有着深度的基带休眠与硬件卸载优化；当手机锁屏或轻度刷网页时，Trojan 与 VLESS（特别是无需额外冗余加密的轻量化 VLESS over IEPL）对 CPU 唤醒次数少，电量消耗接近正常直连浏览。',
          '相反，Hysteria 2 运行在用户态 UDP/QUIC 之上，为了对抗恶劣无线信号丢包会使用更积极的重传与 Brutal 拥塞控制，不仅导致用户态封包 CPU 开销翻倍、机身发热，在部分对 UDP 流量严格 QoS 的省份家宽（或企业内网）还可能被直接限速至 1Mbps 以下。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-p1-1',
        clusterId: 'cluster_protocol_ai',
        question: '我的机场只有 VLESS 没有 Hysteria 2，是不是代表很落后？',
        answer: '不是。在本身拥有 IEPL/IPLC 物理专线的架构下，境内到跨境出口段本身丢包极低，此时轻量级的 VLESS 或 Trojan 反而比 UDP/QUIC 协议更稳、更省电且不受运营商 UDP QoS 限速影响。',
        targetKeywords: ['VLESS协议是什么为什么主流机场都用它'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: '协议耗电与弱网实测社区总结', url: 'https://gfwoff.org/', note: '参考 VLESS-Reality、Hy2、Trojan 耗电与弱网对比结论' },
      { label: '本站 20 家收录品牌协议字段', url: '/providers/', note: '统计 20 家品牌实际采用协议栈' },
      { label: '旗舰推荐：环球梯（VLESS + IEPL）档案', url: '/providers/huanqiuti/', note: '查看采用 VLESS 协议架构的旗舰品牌参数' },
    ],
    relatedSlugs: ['verify-iepl-iplc-bgp-boundaries', 'clash-verge-rev-and-flclash-setup', 'singbox-srs-and-shadowrocket-ios'],
  },
  {
    slug: 'verify-iepl-iplc-bgp-boundaries',
    hub: 'protocols',
    title: '如何分辨真假IEPL/IPLC专线与BGP中转？路由追踪核验边界与20家标称统计',
    description:
      '几乎所有服务商都标榜 IEPL 专线，但客户端只能看到入口 IP。本文讲透 IEPL、IPLC 与 BGP 中转的架构区别，以及用户端究竟能核验到哪一层边界。',
    primaryKeyword: '如何识别真假IEPL专线机场话术',
    secondaryKeywords: ['IEPL和IPLC物理专线本质区别是什么', 'BGP多线中转和三网优化直连有什么区别'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_protocol_ai',
    searchIntent: '线路架构科普与防营销误导',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'pending_field_test',
    readingMinutes: 6,
    summaryPoints: [
      'IPLC（国际专线）与 IEPL（以太网专线）都是不经过公共互联网跨境出口防火墙的内网专线，IEPL 处于二层以太网，灵活度与并发吞吐通常更佳。',
      '重大技术边界认知：客户端对出口机房内网段存在路由黑盒，普通用户无法仅凭入口 Ping 或一次 traceroute 100% 证明后端必定是真物理专线。',
      '真正有效且可落地的验证逻辑，是比对三网跨省份晚高峰 21:00 实测表现与出口丢包连续性（而非盲信宣传标牌）。',
    ],
    dynamicDataBlock: 'line_protocol_matrix',
    sections: [
      {
        id: 'line-definitions',
        heading: '一、IEPL、IPLC、BGP 中转与三网优化直连的本质区别',
        paragraphs: [
          '跨境加速链路的核心差异在于“数据如何跨越国境线”。在 20 家收录品牌中，公开资料高频出现 IEPL、IPLC、BGP 多线与弹性专线四类标签，其工程含义如下：',
        ],
        table: {
          caption: '四大跨境传输链路架构对比',
          headers: ['线路类型', '过境方式', '成本结构', '敏感期与晚高峰韧性'],
          rows: [
            ['IEPL（国际以太网专线）', '端到端二层内网专线过境，不走公网 GFW', '高（按 Mbps 带宽购买）', '晚高峰丢包最低，抗常规公网阻塞极强'],
            ['IPLC（国际私用出租线路）', '点到点物理层/三层内网专线', '高', '延迟极为平稳，但部分老架构扩展弹性不如 IEPL'],
            ['BGP 多线中转', '境内多线接入机房后经公网隧道过境', '中等', '日常快且便宜，但严打或海缆拥塞期会受公网波动影响'],
            ['三网优化直连', '本地直连海外优化机房（如 CN2 GIA / 9929 / CMIN2）', '低至中等', '特殊时期备用价值高，但入口 IP 暴露容易遭阻断'],
          ],
        },
      },
      {
        id: 'verification-limits',
        heading: '二、为什么普通用户单靠路由追踪无法 100% 验证真假专线？',
        paragraphs: [
          '当你在电脑上对机场入口域名执行 traceroute（或 tracert / mtr）时，你只能看见数据包从你家宽带走到“境内入口服务器”（例如深圳移动、上海电信或杭州 BGP 机房）的跳数。数据到达境内入口机房后，如何穿过内网去往香港、日本或新加坡，对于终端用户来说是不可见的隧道内路由。',
          '因此，任何宣传“教你用一条命令三秒鉴定真假 IEPL”的说法都不够严谨。可行的工程交叉验证方法是：',
        ],
        steps: [
          '检测入口 ASN：核对客户端实际连接的入口 IP 是否为国内三大运营商或正规多线机房，而非直接连向海外 IP。',
          '比对晚高峰单线程稳定性：在 21:00–22:30 公网跨境国际出口普遍高丢包时段，真专线节点对香港/日本方向的连续丢包率通常明显低于普通直连。',
          '交叉验证高压敏感期：当公共中转节点频繁断流时，合规内网专线仍能保持较低抖动。',
        ],
        callout: {
          tone: 'pending',
          title: '标称属性 vs 持续核验状态说明',
          body: '下表汇总了 20 家收录品牌在其公开资料中标称的线路架构与协议，实际物理路由处于「线路资料整理中」、晚高峰表现处于「持续核验中」（测试数据持续完善），请务必通过月付试线亲自核验。',
        },
      },
    ],
    faqs: [
      {
        id: 'faq-p2-1',
        clusterId: 'cluster_protocol_ai',
        question: '既然普通用户很难百分百鉴定真专线，为什么大家还把 IEPL 作为选型重要参考？',
        answer: '因为在同等月付价位（18–25 元）下，具备真实内网隧道容灾与多入口备份的运营团队，其长期晚高峰稳定度通常远优于低成本纯直连小站；关键在于不要预先签多年长约，让 7 天月付实测替你把关。',
        targetKeywords: ['如何识别真假IEPL专线机场话术'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: '机场观察站线路判断边界科普', url: 'https://jcspot.com/', note: '参考 IPLC/IEPL/CN2/BGP 判断边界逻辑' },
      { label: '20 家品牌公开参数库', url: '/providers/', note: '提取各品牌标称 lineTypeRaw' },
      { label: '旗舰推荐：环球梯 IEPL 档案与买前核验建议', url: '/providers/huanqiuti/', note: '月付 19元 试线实务示范样本' },
    ],
    relatedSlugs: ['vless-reality-hy2-trojan-matrix', 'evening-peak-and-isp-congestion', 'first-month-7day-trial-sop'],
  },
  {
    slug: 'ip-asn-reputation-and-ai-403',
    hub: 'protocols',
    title: '原生IP、广播IP与机房ASN段差异：为什么ChatGPT与Claude频繁触发403与降智？',
    description:
      '拆解 AI 服务与流媒体风控的真正核心：为什么网页通畅却在 ChatGPT/Claude 频频报错 403 或降智？区分原生 ISP IP、广播 IP 与机房 Hosting ASN。',
    primaryKeyword: '原生IP广播IP和住宅IP对AI解锁的影响',
    secondaryKeywords: ['Claude账号刚注册就被封或提示地区不可用排查', 'AI服务商风控机制：为什么频繁换节点会封号', 'Google频繁弹出人机验证CAPTCHA怎么换节点缓解'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_protocol_ai',
    searchIntent: 'AI 风控排查与 IP 纯净度科普',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'pending_field_test',
    readingMinutes: 6,
    summaryPoints: [
      'AI 平台（OpenAI / Anthropic / Google）主要通过三大信号判断风险：出口 IP 所属 ASN 类型（Hosting 机房 vs ISP 住宅）、同一 IP 短时并发账号密度、账号会话地区是否高频跳跃。',
      '“原生 IP”不等于“低风控住宅 IP”，如果一个原生小机房 IP 被几百人共享注册 Claude，依然会被秒拒或降智。',
      '实操中比盲目追求“住宅 IP 噱头”更有效的策略是：在客户端固定单一冷门低拥挤节点 + 禁用 WebRTC/IPv6 泄漏 + 避免自动负载均衡频繁切地区。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'three-ip-types',
        heading: '一、原生 IP、广播 IP、机房段（Hosting）与住宅 IP（ISP）区别',
        paragraphs: [
          '当你的请求穿过机场出口落地机到达 ChatGPT 或 Claude 服务器时，对方风控引擎第一时间会查询这个出口 IP 的公开数据库（如 MaxMind、IPinfo）：',
        ],
        table: {
          caption: '四类常见出口 IP 属性及 AI 风控敏感度',
          headers: ['IP 类型', 'ASN 归属特征', '典型应用表现', '共享机场常见问题'],
          rows: [
            ['数据中心 IP（Hosting）', 'AWS、GCP、DigitalOcean、Vultr 等云厂商段', '易弹 CAPTCHA，Claude/Cursor 常见 403 Forbidden', '极易因大厂段被批量风控或 GPT-4 降智'],
            ['广播 IP（Anycast/BGP 跨区宣告）', '公司注册在甲地但实际机器部署在乙地', '部分库识别地区滞后，偶发地区不可用提示', 'YouTube/Apple 定价或 AI 地区校验错位'],
            ['本土机房原生 IP', '当地本土 IDC 运营商自有 IP 段', 'Netflix/Disney+ 常见绿标，AI 解锁率视并发人数而定', '若同节点人数过多仍可能触发风控'],
            ['家宽/商宽住宅 IP（ISP）', '当地家庭宽带或商业宽带 ASN', '纯净度最高，极少触发无端 403', '带宽成本极高且通常限流，共享过载亦会失效'],
          ],
        },
      },
      {
        id: 'reduce-risk-steps',
        heading: '二、降低 ChatGPT / Claude 降智与封号风险的四步自查',
        paragraphs: ['即使暂不更换现有机场，按以下四步配置分流规则也能大幅降低账号异常概率：'],
        steps: [
          '检测当前出口属性：连接代理后访问 ipinfo.io 或 browserleaks.com/ip，确认 ASN type 不是被严重污染的公共云大厂 Hosting 段，且国家/地区与账号注册要求一致（例如避开不支持地区）。',
          '切勿用 url-test 自动测速组绑定 AI 域名：自动测速组每 5 分钟切换延迟最低节点，会导致 OpenAI 在一小时内看到你的账号从新加坡、日本、美国反复瞬移，直接触发封号风控！请单独建立手动固定策略组（select）。',
          '改用日本、台湾、美西或欧洲冷门地区低并发节点，避开默认人人挤爆的“香港/新加坡 01 号节点”。',
          '同步排查 DNS 与 WebRTC 泄漏，确保没有暴露国内物理宽带 IPv6 或局域网 DNS。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-p3-1',
        clusterId: 'cluster_protocol_ai',
        question: '为什么网页端能正常聊天，但在 Cursor 或桌面 App 里调用却报错 403？',
        answer: '通常由两方面原因导致：一是桌面客户端（基于 Electron）未开启 TUN 模式且未手动设置本地 HTTP 代理端口，实际请求走成了本地直连；二是 API/IDE 工具对机房 ASN 校验比网页端更严苛。',
        targetKeywords: ['Claude账号刚注册就被封或提示地区不可用排查'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: 'IP ASN 与泄漏检测工具', url: 'https://ipinfo.io/', note: '查询真实出口 IP 归属 ASN 与 Hosting/ISP 类型' },
      { label: 'Cursor / ChatGPT 403 故障排查参考', url: 'https://gptvpnhelper.com/', note: '参考 AI 连续对话与 IDE 场景检测标准' },
    ],
    relatedSlugs: ['desktop-ai-cursor-and-cli-proxy', 'dns-webrtc-ipv6-leak-checklist', 'clash-verge-rev-and-flclash-setup'],
  },
];
