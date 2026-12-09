import type { ArticleEntry } from '@/types/articles';

export const SECURITY_ARTICLES: ArticleEntry[] = [
  {
    slug: 'dns-webrtc-ipv6-leak-checklist',
    hub: 'security',
    title: 'DNS泄漏、WebRTC与IPv6穿透自检修复：解决Windows多宿主解析与Strict Route配置',
    description:
      '为什么挂了代理仍暴露国内真实地理位置？详解 Windows 智能多宿主名称解析导致的 DNS 泄漏、浏览器 WebRTC 暴露及 IPv6 穿透，附 Mihomo 严格路由与 DNS 覆写修复。',
    primaryKeyword: '如何检测科学上网是否存在DNS泄漏和WebRTC泄漏',
    secondaryKeywords: ['Fake-IP和Redir-Host两种DNS解析模式对比', 'IPv6泄漏导致代理规则失效的原理与关闭检查'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_security_privacy',
    searchIntent: '隐私自检与防泄漏修复',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 5,
    summaryPoints: [
      '即使代理节点已经连通，只要系统物理网卡向国内运营商 DNS 发出了海外域名查询，就属于 DNS 泄漏（DNS Leak）。',
      'Windows 系统的“智能多宿主名称解析”会并行向所有网卡 DNS 发请求以取最快回复，开启 TUN 时必须在客户端启用 Strict Route（严格路由）并在设置里优先使用 Fake-IP 模式。',
      '如果本地宽带支持原生 IPv6 但你的机场节点未完整接管 IPv6 流量，会导致部分支持双栈的站点直接通过国内 IPv6 绕过代理直连。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'three-leaks',
        heading: '一、三大典型泄漏原理与快速自检入口',
        paragraphs: [
          '许多用户在访问风控极严的海外服务时莫名被拒绝，根源往往不在节点本身，而在“部分辅助请求走了本地直连”：',
        ],
        steps: [
          'DNS 泄漏检测：保持代理连接状态下访问 `browserleaks.com/dns`，若结果列表中出现了中国电信/联通/移动或本地路由器的 DNS IP，说明海外域名解析正在本地泄露。',
          'WebRTC 暴露检测：在同一网站点击 WebRTC Leak Test，检查是否暴露了本地局域网 IP（如 `192.168.x.x`）或真实公网 IP。',
          'IPv6 穿透检测：访问 `test-ipv6.com` 或 `ipinfo.io`，确认代理接管后的出口没有意外露出身处国内宽带的 IPv6 地址。',
        ],
      },
      {
        id: 'fix-steps',
        heading: '二、工程修复方案：Fake-IP + Strict Route + IPv6 接管',
        paragraphs: [
          '针对以上三类泄漏，在 Clash Verge Rev / Mihomo 内核中可按以下最佳实践彻底封堵：',
        ],
        bullets: [
          '开启严格路由（Strict Route）：在 TUN 设置中启用 `strict-route: true`，阻止 Windows 系统多宿主名称解析绕过虚拟网卡抢答。',
          '优选 Fake-IP DNS 模式：相比传统的 Redir-Host，Fake-IP 能避免本地先发真实 DNS 查询再匹配规则的延迟，显著减少 DNS 泄漏与启动卡顿。',
          '统一接管或关闭冗余 IPv6：若所使用的机场不支持全链路 IPv6 代理，在客户端设置中关闭 IPv6 分流开关（或关闭物理网卡非必要 IPv6 协议）可防止双栈绕过。',
        ],
        codeBlock: `tun:
  enable: true
  stack: system # 或 mixed
  auto-route: true
  auto-detect-interface: true
  strict-route: true
  dns-hijack:
    - any:53
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16`,
      },
    ],
    faqs: [
      {
        id: 'faq-s1-1',
        clusterId: 'cluster_security_privacy',
        question: 'Fake-IP 模式会不会影响我正常访问国内网站和局域网 NAS？',
        answer: '在默认正确的 `fake-ip-filter` 过滤列表下，国内域名、NTP 校时服务器与局域网后缀（如 `.local`）会绕过 Fake-IP 直接获取真实内网/国内解析结果，不会影响正常使用。',
        targetKeywords: ['Fake-IP和Redir-Host两种DNS解析模式对比'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: 'BrowserLeaks 在线安全检测套件', url: 'https://browserleaks.com/ip', note: '核对 DNS/WebRTC/IP 暴露检测方法' },
      { label: 'Mihomo 官方 TUN 与 Strict Route 文档', url: 'https://github.com/clash-verge-rev/clash-verge-rev', note: '核实严格路由对 Windows 多宿主 DNS 泄漏的阻断机制' },
    ],
    relatedSlugs: ['ip-asn-reputation-and-ai-403', 'tun-mtu-and-system-proxy-disconnect', 'subscription-converter-and-phishing-safety'],
  },
  {
    slug: 'subscription-converter-and-phishing-safety',
    hub: 'security',
    title: '第三方在线订阅转换安全风险与防钓鱼清单：Token泄露重置预案与原生订阅替代',
    description:
      '把机场订阅链接粘贴进陌生“在线订阅转换”网站是否会泄露账号与流量？解析订阅 URL 的 Token 鉴权本质，提供订阅泄露后 4 步止损预案与安全防钓鱼检查表。',
    primaryKeyword: '第三方在线订阅转换会把我的订阅链接泄露吗',
    secondaryKeywords: ['订阅链接泄露后流量被盗刷怎么办及重置步骤', '搜索引擎广告里的假冒Clash和假机场钓鱼站怎么识别', '免费VPN和超低价机场背后的隐私与流量劫持风险'],
    keywordTier: 'medium_p1',
    clusterId: 'cluster_security_privacy',
    searchIntent: '账号与订阅安全警示',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 5,
    summaryPoints: [
      '机场订阅 URL 通常自带一个长串唯一身份鉴权 Token，它等同于你的“节点使用密钥”：任何人拿到该链接，无需登录官网密码就能直接拉取全部节点消耗你的流量！',
      '20 家收录品牌与主流现代机场大多已原生提供 Clash / Shadowrocket / sing-box 专有订阅，能用原生订阅就绝不要经过陌生第三方在线转换后端。',
      '若怀疑订阅被盗刷或误贴至不信任网页，立即前往服务商官网点击「重置订阅链接」即可瞬间作废旧 Token。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'token-risk',
        heading: '一、为什么不能随便把订阅链接贴给陌生在线转换站？',
        paragraphs: [
          '一条标准订阅链接（形如 `https://example.com/api/v1/client/subscribe?token=xxxxxx`）中，最核心的不是域名，而是末尾的 `token`。为了方便客户端免密定时自动刷新节点，服务商面板默认允许任何持有效 Token 的请求直接下载节点密码与端口。',
          '当你把整条链接粘贴给来路不明的网页端“在线订阅转换器”时，该后端服务器会完整收到你的原始 URL；如果遇到恶意运营方，轻则记录并盗用你的流量余额，重则向返回的配置文件中悄悄插入恶意劫持分流规则。',
        ],
        callout: {
          tone: 'verify',
          title: '最安全的替代方案',
          body: '① 优先直接向机场后台获取原生 Clash / Mihomo / Shadowrocket / sing-box 订阅；② 如确有复杂合并需求，请在本地电脑运行开源 Subconverter 或直接使用 Clash Verge Rev 的“全局扩展脚本（Extend Script）”在本地内存完成规则覆写，零上传外泄。',
        },
      },
      {
        id: 'reset-sop',
        heading: '二、怀疑订阅泄露或遭遇钓鱼站后的 4 步止损 SOP',
        paragraphs: ['如果发现后台流量莫名异常暴涨，或曾误将订阅链接发到公开群聊/陌生工具站，请按以下步骤处理：'],
        steps: [
          '立即登录机场官网（务必通过可信书签或站内 /go/ 安全通道进入，切勿搜假冒仿冒站），修改账户登录密码。',
          '在用户面板首页找到「重置订阅信息 / Reset Subscription」按钮并确认执行，使旧 Token 立刻失效。',
          '删除所有设备客户端里的旧配置档案，仅重新导入重置后的新订阅链接。',
          '检查近期是否在同一密码上复用过其他邮箱或重要网站，如有复用请一并修改并开启两步验证。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-s2-1',
        clusterId: 'cluster_security_privacy',
        question: '怎样一眼识别搜索引擎里的假冒机场或假冒客户端钓鱼站？',
        answer: '首先核查 URL 域名是否与官方 GitHub 仓库或长期核验入口一致；其次凡是网页提示“点击一键下载全平台专用破解版绿色安装包”而无需配置开源客户端、或弹出扫码先付款却不展示任何账户面板的网站，均应高度警惕。',
        targetKeywords: ['搜索引擎广告里的假冒Clash和假机场钓鱼站怎么识别'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: '官方客户端 SHA256 安全校验指南', url: '/clients/2027-client-status-and-sha256/', note: '核对本地安全安装原则' },
      { label: '本站 20 家安全中转与核验页面', url: '/deals/', note: '通过 /go/ 统一隔离访问官网入口' },
      { label: '旗舰推荐：环球梯安全直达入口与档案', url: '/providers/huanqiuti/', note: '示范通过 /go/huanqiuti/ 与核验码 HQ66 规避钓鱼仿冒站' },
    ],
    relatedSlugs: ['2027-client-status-and-sha256', 'dns-webrtc-ipv6-leak-checklist', 'subscription-403-and-all-timeout'],
  },
];
