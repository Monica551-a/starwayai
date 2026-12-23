export type Locale = 'zh' | 'en';
export type PageKey = 'home' | 'capabilities' | 'solutions' | 'about' | 'contact';

export const SITE_URL = 'https://www.starwayai.com';
export const ICP_NUMBER = '苏ICP备2025203051号';

export function withBase(path: string): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;
  if (!path.startsWith('/')) return path;
  if (!base || base === '/') return path;
  return `${base}${path}`;
}

export const ROUTES: Record<Locale, Record<PageKey, string>> = {
  zh: {
    home: '/',
    capabilities: '/capabilities/',
    solutions: '/solutions/',
    about: '/about/',
    contact: '/contact/',
  },
  en: {
    home: '/en/',
    capabilities: '/en/capabilities/',
    solutions: '/en/solutions/',
    about: '/en/about/',
    contact: '/en/contact/',
  },
};

export function altLocale(locale: Locale): Locale {
  return locale === 'zh' ? 'en' : 'zh';
}

export interface PartnerLogo {
  name: string;
  src?: string;
  height?: number;
}

export const PARTNER_LOGOS: PartnerLogo[] = [
  { name: 'Siemens', src: '/images/partners/siemens.webp', height: 20 },
  { name: 'Schneider Electric', src: '/images/partners/schneider.webp', height: 28 },
  { name: 'DFE', height: 24 },
  { name: 'Honeywell', src: '/images/partners/honeywell.webp', height: 20 },
  { name: 'Microsoft Azure', src: '/images/partners/azure.webp', height: 26 },
  { name: 'Fibocom', src: '/images/partners/fibocom.webp', height: 20 },
  { name: 'Quectel', src: '/images/partners/quectel.webp', height: 19 },
  { name: 'AWS', src: '/images/partners/aws.webp', height: 26 },
  { name: 'MTR', src: '/images/partners/mtr.webp', height: 24 },
  { name: 'AEON', src: '/images/partners/aeon.webp', height: 24 },
  { name: 'PLN', src: '/images/partners/pln.webp', height: 28 },
  { name: 'Tenaga Nasional Berhad', src: '/images/partners/tnb.webp', height: 24 },
  { name: 'Hitachi', src: '/images/partners/hitachi.webp', height: 24 },
];

export interface CapabilityItem {
  id: 'routing' | 'switching' | 'edge' | 'daq' | 'cloud';
  num: string;
  shortTitle: string;
  title: string;
  summary: string;
  detailIntro: string;
  image?: string;
  imageAlt?: string;
  imageMode?: 'cutout' | 'framed';
  points: { h: string; p: string }[];
  scenarios: string;
}

export interface SolutionItem {
  id: string;
  tab: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  challenge: string;
  architecture: string;
  value: string;
  points: { h: string; p: string }[];
}

export interface LocaleContent {
  htmlLang: string;
  brandCn: string;
  companyName: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  nav: {
    capabilities: string;
    solutions: string;
    about: string;
    contact: string;
    cta: string;
    switchLabel: string;
  };
  seo: Record<PageKey, { title: string; description: string }>;
  hero: {
    title: string;
    sub: string;
    primaryCta: string;
    secondaryLink: string;
  };
  homeSections: {
    partnersLead: string;
    capHeading: string;
    capDesc: string;
    capLearnMore: string;
    capDetailShort: string;
    capAllLink: string;
    solHeading: string;
    solDesc: string;
    solCta: string;
    solAllLink: string;
    aboutHeading: string;
    aboutLead: string;
    aboutMore: string;
  };
  capabilitiesPage: {
    title: string;
    lead: string;
    applicableLabel: string;
    consultLink: string;
  };
  solutionsPage: {
    title: string;
    lead: string;
    challengeLabel: string;
    architectureLabel: string;
    valueLabel: string;
    consultBtn: string;
  };
  aboutPage: {
    title: string;
    lead: string;
    p1: string;
    p2: string;
    p3: string;
    visualAlt: string;
    credHeading: string;
    credNote: string;
    credentials: { idx: string; title: string; desc: string }[];
  };
  contactPage: {
    title: string;
    lead: string;
    officeLabel: string;
    phoneLabel: string;
    emailLabel: string;
    copyBtn: string;
    copiedBtn: string;
    mapTitle: string;
    mapSub: string;
    amapBtn: string;
    baiduBtn: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    topicLabel: string;
    topics: string[];
    msgLabel: string;
    msgPlaceholder: string;
    submitBtn: string;
    submitSuccess: string;
  };
  prefooter: {
    title: string;
    btn: string;
    microLead: string;
  };
  footer: {
    capCol: string;
    solCol: string;
    aboutCol: string;
    aboutLinks: { label: string; href: string }[];
    copyright: string;
  };
  capabilities: CapabilityItem[];
  solutions: SolutionItem[];
}

export const CONTENT: Record<Locale, LocaleContent> = {
  zh: {
    htmlLang: 'zh-CN',
    brandCn: '星为智能',
    companyName: '江苏星为智能科技有限公司',
    address: '江苏省无锡市新吴区景贤路52号901室',
    phoneDisplay: '0510-82806116',
    phoneHref: 'tel:+8651082806116',
    email: 'info@starwayai.com',
    nav: {
      capabilities: '产品能力',
      solutions: '行业方案',
      about: '关于星为',
      contact: '联系我们',
      cta: '联系合作',
      switchLabel: 'EN',
    },
    seo: {
      home: {
        title: '星为智能 STARWAY — AIoT 智能解决方案供应商',
        description:
          '江苏星为智能科技有限公司专注工业无线路由、工业以太网交换、AI 边缘计算、工业数据采控与物联网云管理平台能力，服务能源、制造、交通与城市基础设施。',
      },
      capabilities: {
        title: '产品能力 — 星为智能 STARWAY',
        description:
          '深入了解星为智能在工业无线路由、工业以太网交换、AI 边缘计算、工业数据采集与控制及 Starway Cloud 云管理平台的工程级核心能力。',
      },
      solutions: {
        title: '行业解决方案 — 星为智能 STARWAY',
        description:
          '覆盖智慧能源与电力配网、智慧交通与车载互联、智慧城市与户外安防、智慧政企与 24 小时自助终端的端边云整体解决方案。',
      },
      about: {
        title: '关于星为 — 江苏星为智能科技有限公司',
        description:
          '江苏星为智能科技有限公司位于无锡新吴区，核心研发团队来自中国电子科技、华为、爱立信，获评科技型中小企业与无锡市物联网产业协会理事单位。',
      },
      contact: {
        title: '联系我们 — 星为智能 STARWAY',
        description:
          '联系江苏星为智能科技有限公司进行工业物联网组网、AI 边缘计算与定制行业方案对接。地址：江苏省无锡市新吴区景贤路52号901室，电话：0510-82806116。',
      },
    },
    hero: {
      title: 'AIoT 智能解决方案\n供应商',
      sub: '专注工业无线路由、工业以太网交换、AI 边缘计算与现场数据采控能力，为能源电力、智能制造与城市基础设施构建高可靠端边云底座。',
      primaryCta: '探索产品能力',
      secondaryLink: '查看行业解决方案 →',
    },
    homeSections: {
      partnersLead: '深受全球工业、芯片与云生态伙伴信赖',
      capHeading: '核心产品能力',
      capDesc: '覆盖连接、交换、边缘智能与云端运维的全栈工业能力体系',
      capLearnMore: '查看能力详情 →',
      capDetailShort: '详情 →',
      capAllLink: '浏览全部五项核心能力 →',
      solHeading: '行业解决方案',
      solDesc: '面向能源、交通、城市与政企场景的端边云整体交付',
      solCta: '对接该场景方案',
      solAllLink: '查看全部行业方案 →',
      aboutHeading: '关于星为智能',
      aboutLead: '深耕工业通信与边缘智能，打造高可靠连接与计算底座',
      aboutMore: '了解更多公司与资质信息 →',
    },
    capabilitiesPage: {
      title: '核心产品能力',
      lead: '我们不以单一硬件型号定义交付，而是围绕工业现场的连接、汇聚、计算、采控与云端运维五大环节，提供可按项目灵活组合的工程级能力体系。',
      applicableLabel: '典型适用场景：',
      consultLink: '围绕该能力对接项目需求 →',
    },
    solutionsPage: {
      title: '行业解决方案',
      lead: '立足工业与政企客户真实工况，将高可靠工业通信、边缘 AI 推理与现场采控有机融合，构建可持续演进的端边云架构。',
      challengeLabel: '现场痛点',
      architectureLabel: '星为端边云能力组合',
      valueLabel: '核心交付价值',
      consultBtn: '咨询该行业方案',
    },
    aboutPage: {
      title: '关于星为智能',
      lead: '深耕工业通信与边缘智能，打造经得起工业现场考验的连接与计算底座。',
      p1: '江苏星为智能科技有限公司位于无锡新吴区，专注工业通信网关、工业以太网交换、AI 边缘计算、现场数据采控及物联网云管理平台研发与项目交付。',
      p2: '公司核心研发团队来自中国电子科技、华为、爱立信等通信与工业技术机构，长期深耕 5G、工业以太网与人工智能边缘计算领域，具备从底层硬件设计、嵌入式系统到云端运维平台的全栈工程能力。',
      p3: '面向能源电力、智能制造、交通运输、城市安防与政企自助终端等关键行业，星为以高可靠工程标准服务中国及欧洲、北美、东南亚等多个海外市场客户。',
      visualAlt: '无锡新吴区物联网产业周边实景',
      credHeading: '企业资质与知识产权',
      credNote: '坚持合规研发与自主技术积累，以下三项均为已核实的企业主体资质与软件知识产权。',
      credentials: [
        {
          idx: '01',
          title: '科技型中小企业',
          desc: '国家科技型中小企业入库认定，持续投入工业物联网通信与边缘智能底层技术研发。',
        },
        {
          idx: '02',
          title: '无锡市物联网产业协会理事单位',
          desc: '深度参与无锡物联网产业生态建设、行业技术交流与政企标杆项目落地。',
        },
        {
          idx: '03',
          title: '多项计算机软件著作权',
          desc: '自主知识产权覆盖工业终端接入管控、边缘数据采集处理与云端集群运维平台。',
        },
      ],
    },
    contactPage: {
      title: '联系我们',
      lead: '欢迎围绕工业物联网组网、工业交换、AI 边缘计算或定制化行业方案与我们交流，我们将在 1 个工作日内响应。',
      officeLabel: '公司地址',
      phoneLabel: '联系电话',
      emailLabel: '商务邮箱',
      copyBtn: '复制',
      copiedBtn: '已复制',
      mapTitle: '江苏星为智能科技有限公司',
      mapSub: '江苏省无锡市新吴区景贤路52号901室',
      amapBtn: '高德地图导航 →',
      baiduBtn: '百度地图导航 →',
      formTitle: '项目咨询与技术对接',
      nameLabel: '您的姓名 *',
      namePlaceholder: '请输入姓名',
      companyLabel: '公司 / 单位 *',
      companyPlaceholder: '请输入公司或机构名称',
      contactLabel: '电话或邮箱 *',
      contactPlaceholder: '方便联系的手机号或企业邮箱',
      topicLabel: '关注能力方向',
      topics: [
        '工业无线路由与联网能力',
        '工业以太网交换与组网能力',
        'AI 边缘计算能力',
        '工业数据采集与控制能力',
        'Starway Cloud 云管理平台 / 行业整体方案',
      ],
      msgLabel: '项目背景或需求说明',
      msgPlaceholder: '简述应用场景、设备接入方式、预期交付周期或定制诉求…',
      submitBtn: '提交咨询',
      submitSuccess: '已收到您的咨询意向（当前为本地预览环境；正式上线阿里云后将直连企业邮箱与飞书提醒）。',
    },
    prefooter: {
      title: '工业级高可靠连接与边缘智能\n携手伙伴共建端边云数字底座',
      btn: '咨询项目方案',
      microLead: '需要直接沟通或获取资料？',
    },
    footer: {
      capCol: '产品能力',
      solCol: '行业方案',
      aboutCol: '关于星为',
      aboutLinks: [
        { label: '公司简介与研发团队', href: '/about/' },
        { label: '企业资质与知识产权', href: '/about/#credentials' },
        { label: '联系地址与商务对接', href: '/contact/' },
      ],
      copyright: '© 2026 江苏星为智能科技有限公司 版权所有',
    },
    capabilities: [
      {
        id: 'routing',
        num: '01',
        shortTitle: '工业无线路由',
        title: '工业无线路由与联网能力',
        summary: '5G / 4G 全网通高可靠蜂窝接入、有线无线多链路冗余备份与工业级 VPN 安全加密，保障户外及无人值守站点 7×24 在线。',
        detailIntro: '面向电力配网、智能制造、车载与户外无人值守站点，提供高可用多制式无线通信与安全工业接入能力。',
        image: '/images/hw-gateway-clean.webp',
        imageAlt: '工业级无线通信网关硬件',
        imageMode: 'cutout',
        points: [
          { h: '多制式蜂窝与多链路冗余', p: '支持 5G / 4G 全网通及有线/双卡智能切换与链路保活，确保关键业务 7×24 不断链。' },
          { h: '工业级加密专网传输', p: '内置 IPsec、OpenVPN、GRE 等安全隧道及状态防火墙策略，满足电力与政企专网接入规范。' },
          { h: '主流工业协议兼容', p: '支持 Modbus、MQTT、OPC 及串口透传，便捷打通现场 PLC、电表与远端 SCADA/云平台。' },
          { h: '严苛环境宽温高可靠设计', p: '-40°C ~ +75°C 工业宽温、宽压供电、防电磁干扰与断电告警机制，适应户外机柜与车载振动场景。' },
        ],
        scenarios: '电力配网自动化、风光储新能源场站回传、工厂设备远程运维、特种车辆联网、24 小时自助终端在线保障',
      },
      {
        id: 'switching',
        num: '02',
        shortTitle: '工业以太网交换',
        title: '工业以太网交换与组网能力',
        summary: '覆盖非网管、L2+/L3 工业网管与严苛导轨/高振动环境，构建确定性工业现场主干网。',
        detailIntro: '提供从接入层到汇聚层的完整工业以太网交换能力，保障工业现场大带宽传输、毫秒级自愈与户外供电。',
        points: [
          { h: '快速环网与光路 Bypass 保护', p: '毫秒级环网自愈，配合光路旁路保护在单节点断电或异常时自动隔离，避免全链路通信中断。' },
          { h: '高功率工业 PoE 供电能力', p: '支持 IEEE 802.3af/at/bt 标准，简化室外高清监控摄像头、无线 AP 及现场终端的供电与布线。' },
          { h: '完善 L2+ / L3 网管与安全', p: '提供静态路由、VLAN、QoS、ACL 访问控制、风暴抑制及 Web / SSH / SNMP 统一远程运维。' },
          { h: '无风扇宽温与高防浪涌结构', p: '铝合金导热沟槽散热、-40°C ~ +75°C 宽温、高浪涌与防静电等级，支持导轨、机架及轨交高振动环境部署。' },
        ],
        scenarios: '智能工厂车间主干网、变电站光环网、轨道交通与隧道通信、室外安防监控与智慧园区汇聚',
      },
      {
        id: 'edge',
        num: '03',
        shortTitle: 'AI 边缘计算',
        title: 'AI 边缘计算能力',
        summary: '端侧高算力实时视觉推理与多路高清视频分析，支持 Android / Linux 开放容器与 5G、RS232/RS485 工业总线融合。',
        detailIntro: '将实时 AI 推理与多路视频分析能力下沉至工业现场，大幅降低云端带宽消耗并实现毫秒级本地闭环联动。',
        points: [
          { h: '端侧实时视觉与 AI 推理', p: '搭载高性能异构 AI 算力平台，支持多路高清视频硬件编解码与毫秒级工业质检、识别与安全行为分析。' },
          { h: '双系统与开放算法容器生态', p: '支持 Android / Linux 容器化环境，兼容主流深度学习推理框架，便于行业客户与集成商快速移植自有模型。' },
          { h: '5G 连接与工业总线融合', p: '集成 5G / 4G 蜂窝、双千兆网口及 RS232 / RS485 工业串口，可直接联动现场执行器与声光告警装置。' },
          { h: '7×24 工业级无人值守架构', p: '铝镁合金工业散热外壳与智能电源管理，保障高温、粉尘及长期满载推理工况下的稳定运行。' },
        ],
        scenarios: '产线视觉缺陷质检、厂区安全生产作业识别、智慧交通路侧感知分析、无人值守站点智能监控',
      },
      {
        id: 'daq',
        num: '04',
        shortTitle: '工业数据采控',
        title: '工业数据采集与控制',
        summary: '多接口传统传感器与仪表利旧改造，基于 4G/5G 蜂窝与有线网络实现远程采集、阈值告警及阀门/暖通精准控制。',
        detailIntro: '面向存量传统工业设备数字化改造与分散现场监测，打通传感器、阀门、暖通空调与云端控制闭环。',
        image: '/images/hw-terminal.webp',
        imageAlt: '工业数据采控与传感终端',
        imageMode: 'framed',
        points: [
          { h: '多接口传统设备无缝利旧', p: '集成 GPIO、模拟量/开关量、RS485 串口及标准 Modbus / BACnet 采集能力，让存量传感器与仪表快速联网。' },
          { h: '阀门、配电与暖通精准控制', p: '支持电磁阀/电动阀、配电回路及商业多联机/暖通空调的远程启停、定时策略调度与精细化能耗监测。' },
          { h: '4G / 5G 蜂窝与有线稳定回传', p: '分散点位免拉线快速部署，支持本地断网缓存续传与压力/温湿度/能耗阈值越界即时告警。' },
          { h: '多样供电与便捷批量运维', p: '适配宽压直流、太阳能+蓄电池等野外供电条件，结合近场快配与云端批量配置运维。' },
        ],
        scenarios: '市政供排水与阀门远控、商业楼宇暖通节能改造、工厂车间能耗与工况监测、农业水利与户外站房采集',
      },
      {
        id: 'cloud',
        num: '05',
        shortTitle: 'Starway Cloud',
        title: 'Starway Cloud 云管理平台',
        summary: '端边云一体化运维中枢，对跨地域工业路由、交换、边缘计算与采控终端集中可视管控。',
        detailIntro: '面向大规模跨地域部署的工业物联网项目，提供零接触上线、全链路状态监测、远程排障与开放 API 集成。',
        points: [
          { h: '零接触配置与批量升级', p: '海量终端通电自动注册上线，支持按项目/区域模板化批量下发参数与分组灰度固件运维。' },
          { h: '全链路实时状态与告警', p: '持续采集信号强度、流量波动、设备在线率与边缘运行指标，异常掉线实时触发告警通知。' },
          { h: '远程安全穿透排障', p: '无需现场固定公网 IP 即可安全访问远端网关及下挂 PLC / 摄像头，将现场故障排查压缩至分钟级。' },
          { h: '标准开放 API 对接中台', p: '提供标准 REST API 与数据推送能力，无缝集成客户既有的 ERP、MES、智慧园区或数字孪生大屏。' },
        ],
        scenarios: '跨省市设备集群运维、系统集成商托管运维服务、政企数字化中台统一接入',
      },
    ],
    solutions: [
      {
        id: 'energy',
        tab: '智慧能源与电力',
        title: '智慧能源与电力配网',
        summary: '面向光伏风电新能源场站、变电站与配电房，构建抗电磁干扰、宽温高可靠的工业采控与加密通信网络。',
        image: '/images/sol-energy.webp',
        imageAlt: '光伏与风电新能源场站实景',
        challenge: '电力配网与新能源场站分布广、环境严苛（高低温、强电磁干扰），人工巡检成本高且单点链路中断易造成监测盲区。',
        architecture: '现场通过多接口采控终端接入电表与保护装置，经工业环网交换与双链加密 5G/4G 路由回传，由 Starway Cloud 实现全站在线监测与断电告警。',
        value: '保障关键能源链路 7×24 稳定在线，显著缩短故障定位时间，降低偏远场站人工巡检频次。',
        points: [
          { h: '分散场站高可靠回传', p: '工业路由双链冗余加密传输，保障偏远风光储与配网站点数据持续在线。' },
          { h: '配电与逆变器利旧采控', p: '多串口/I/O 采集电表与工况参数，异常越界与断电状态实时告警上报。' },
          { h: '云端集中巡检运维', p: '通过 Starway Cloud 远程掌握全站链路状态，大幅减少人工下站巡检。' },
        ],
      },
      {
        id: 'transport',
        tab: '智慧交通与物流',
        title: '智慧交通与车载互联',
        summary: '适应高速移动、高振动与剧烈温差工况，为干线物流车辆、轨道交通与路侧基础设施提供稳定连接与边缘感知。',
        image: '/images/sol-transport.webp',
        imageAlt: '高速公路货运与智慧交通实景',
        challenge: '移动车辆与路侧点位在跨基站切换、隧道遮挡与持续振动条件下易出现断链，导致车载监控与调度数据延迟。',
        architecture: '部署多链路 5G/4G 车载无线路由与抗振动工业交换环网，叠加端侧 AI 边缘计算在本地完成视频分析与安全预警，云端统一调度管理。',
        value: '保障跨区域车队与路侧数据持续回传、提升安全事件主动预警效率，降低车队通信运维复杂度。',
        points: [
          { h: '移动场景不间断联网', p: '多链路 5G/4G 车载无线路由保障跨基站切换与复杂路段下的视频与调度回传。' },
          { h: '路侧高可靠环网汇聚', p: '工业级交换与光路 Bypass 保护确保隧道与干道沿线监控及传感节点稳定互通。' },
          { h: '端侧 AI 路况与安全分析', p: '在车载或路侧边缘节点实时完成视频分析与异常本地预警，节省回传带宽。' },
        ],
      },
      {
        id: 'city',
        tab: '智慧城市与安防',
        title: '智慧城市与户外安防监测',
        summary: '覆盖室外高清监控、市政管网与公共设施远程监测，免除复杂挖沟布线，实现广域点位快速部署与集中智管。',
        image: '/images/sol-city.webp',
        imageAlt: '室外高清安防监控摄像机实景',
        challenge: '室外安防点位与市政泵站分布零散、拉线施工周期长，传统模式只传裸视频不分析，带宽成本高且故障响应慢。',
        architecture: '室外通过高功率 PoE 工业交换一线解决供电与汇聚，前端 AI 边缘计算本地处理多路监控流并上报结构化告警，配合 4G 采控终端管理市政阀门与照明。',
        value: '免挖沟快速规模化上线，显著压降视频回传带宽与现场维护开销，实现城市设施主动感知。',
        points: [
          { h: '室外 PoE 极简供电汇聚', p: '高功率工业 PoE 交换搭配宽温外壳，一线解决户外摄像机供电与高速回传。' },
          { h: '边缘智能视觉识别', p: '端侧 AI 边缘计算本地处理多路高清流，仅上传关键告警事件与结构化结果。' },
          { h: '市政设施远程采控', p: '结合 4G 采控终端实现户外阀门、泵站与照明远程启停调度及异常即时告警。' },
        ],
      },
      {
        id: 'kiosk',
        tab: '智慧政企与自助终端',
        title: '智慧政企与 24 小时自助终端',
        summary: '面向政务服务厅、金融网点与分布式商业自助终端，提供安全合规专网接入、高可用备链与跨区域集中运维。',
        image: '/images/sol-kiosk.webp',
        imageAlt: '24 小时政企与金融自助终端实景',
        challenge: '分散在社区、商超与大厅的 24 小时自助设备一旦断网即停摆，人工上门重启排查响应慢、跨区运维成本高。',
        architecture: '通过工业级安全路由建立加密专网并在有线异常时毫秒级切换至 5G/4G 备链，全网终端接入 Starway Cloud 实现在线监控与远程诊断恢复。',
        value: '保障 24 小时自助服务高可用不断业，满足金融政企数据合规传输要求，跨省市网点集中高效运维。',
        points: [
          { h: '金融政企级加密传输', p: '内置多协议安全隧道与严格访问控制，保障自助办理终端与业务中心间的数据安全。' },
          { h: '7×24 高可用不断业', p: '有线宽带故障时自动切换至 5G/4G 蜂窝备链，避免自助网点停摆影响体验。' },
          { h: '跨区域无人值守管理', p: '通过云管理平台统一监控终端在线率并远程排障恢复，大幅压缩现场运维成本。' },
        ],
      },
    ],
  },
  en: {
    htmlLang: 'en',
    brandCn: 'STARWAY',
    companyName: 'Jiangsu Starway Intelligent Technology Co., Ltd.',
    address: 'Room 901, No. 52 Jingxian Road, Xinwu District, Wuxi, Jiangsu, China',
    phoneDisplay: '+86-510-82806116',
    phoneHref: 'tel:+8651082806116',
    email: 'info@starwayai.com',
    nav: {
      capabilities: 'Capabilities',
      solutions: 'Solutions',
      about: 'About Us',
      contact: 'Contact',
      cta: 'Get in Touch',
      switchLabel: '中文',
    },
    seo: {
      home: {
        title: 'STARWAY — AIoT Smart Solutions Provider',
        description:
          'Jiangsu Starway Intelligent Technology Co., Ltd. delivers industrial routing, Ethernet switching, AI edge computing, field data acquisition, and IoT cloud management capabilities.',
      },
      capabilities: {
        title: 'Core Capabilities — STARWAY',
        description:
          'Explore Starway’s modular industrial capabilities spanning 5G/4G routing, L2+/L3 industrial Ethernet switching, AI edge computing, cellular data acquisition, and Starway Cloud.',
      },
      solutions: {
        title: 'Industry Solutions — STARWAY',
        description:
          'End-edge-cloud industrial AIoT architectures for smart energy, transportation, outdoor security, municipal utilities, and 24/7 government and finance kiosks.',
      },
      about: {
        title: 'About Us — Jiangsu Starway Intelligent Technology Co., Ltd.',
        description:
          'Headquartered in Xinwu District, Wuxi with core R&D leadership from CETC, Huawei, and Ericsson. Recognized National Tech-Based SME and Wuxi IoT Association Council Member.',
      },
      contact: {
        title: 'Contact Us — STARWAY',
        description:
          'Connect with Starway’s engineering team for industrial connectivity, AI edge computing, and custom project delivery. Tel: +86-510-82806116, Email: info@starwayai.com.',
      },
    },
    hero: {
      title: 'AIoT Smart Solutions\nProvider',
      sub: 'Engineering-grade industrial routing, Ethernet switching, AI edge computing, and field data acquisition built for energy, manufacturing, transportation, and public infrastructure.',
      primaryCta: 'Explore Capabilities',
      secondaryLink: 'View Industry Solutions →',
    },
    homeSections: {
      partnersLead: 'Trusted by global industrial, silicon and cloud partners',
      capHeading: 'Core Capabilities',
      capDesc: 'Full-stack industrial connectivity, switching, edge AI, and cloud operations',
      capLearnMore: 'Capability details →',
      capDetailShort: 'Details →',
      capAllLink: 'Explore all five core capabilities →',
      solHeading: 'Industry Solutions',
      solDesc: 'End-edge-cloud architectures engineered for real-world industrial sites',
      solCta: 'Discuss This Solution',
      solAllLink: 'Explore all industry solutions →',
      aboutHeading: 'About Starway',
      aboutLead: 'Reliable industrial connectivity and edge intelligence built for real sites',
      aboutMore: 'More about Starway & credentials →',
    },
    capabilitiesPage: {
      title: 'Core Capabilities',
      lead: 'Rather than locking projects into rigid catalog SKUs, we deliver modular engineering capabilities across connectivity, switching, edge AI, field acquisition, and cloud operations.',
      applicableLabel: 'Typical Scenarios: ',
      consultLink: 'Discuss project requirements →',
    },
    solutionsPage: {
      title: 'Industry Solutions',
      lead: 'Field-tested end-edge-cloud architectures uniting resilient industrial connectivity, on-device AI inference, and centralized fleet operations.',
      challengeLabel: 'Operational Challenge',
      architectureLabel: 'Starway End-Edge-Cloud Stack',
      valueLabel: 'Delivered Value',
      consultBtn: 'Discuss This Solution',
    },
    aboutPage: {
      title: 'About Starway',
      lead: 'Engineering reliable connectivity and edge intelligence built for real industrial sites.',
      p1: 'Headquartered in Xinwu District, Wuxi, Jiangsu Starway Intelligent Technology Co., Ltd. specializes in industrial gateways, rugged Ethernet switching, AI edge computing, field data acquisition, and IoT cloud management platforms.',
      p2: 'Our core R&D team brings deep communications and industrial engineering heritage from CETC, Huawei, and Ericsson across 5G, industrial networking, and edge AI—delivering full-stack hardware, embedded software, and cloud operations.',
      p3: 'Serving energy utilities, smart manufacturing, transportation, outdoor security, and self-service infrastructure, Starway supports deployments across China, Europe, North America, and Southeast Asia.',
      visualAlt: 'Wuxi Xinwu District industrial IoT neighborhood',
      credHeading: 'Qualifications & Intellectual Property',
      credNote: 'Committed to compliant R&D and independent IP—verified corporate credentials and registered software copyrights.',
      credentials: [
        {
          idx: '01',
          title: 'National Tech-Based SME',
          desc: 'Recognized science and technology SME with sustained R&D investment in industrial AIoT connectivity and edge intelligence.',
        },
        {
          idx: '02',
          title: 'Council Member, Wuxi IoT Association',
          desc: 'Active contributor to Wuxi’s industrial IoT ecosystem collaboration and enterprise deployment practices.',
        },
        {
          idx: '03',
          title: 'Registered Software Copyrights',
          desc: 'Proprietary software IP spanning industrial device access management, edge data processing, and cloud fleet O&M.',
        },
      ],
    },
    contactPage: {
      title: 'Contact Us',
      lead: 'Reach out to discuss industrial networking, switching, AI edge computing, or custom integration. Our engineering team responds within one business day.',
      officeLabel: 'Office Address',
      phoneLabel: 'Telephone',
      emailLabel: 'Business Email',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      mapTitle: 'Jiangsu Starway Intelligent Technology Co., Ltd.',
      mapSub: 'Room 901, No. 52 Jingxian Road, Xinwu District, Wuxi, Jiangsu, China',
      amapBtn: 'Open in Amap →',
      baiduBtn: 'Open in Baidu Maps →',
      formTitle: 'Project Inquiry',
      nameLabel: 'Name *',
      namePlaceholder: 'Your name',
      companyLabel: 'Company / Organization *',
      companyPlaceholder: 'Company or organization name',
      contactLabel: 'Phone or Email *',
      contactPlaceholder: 'Phone number or business email',
      topicLabel: 'Capability Focus',
      topics: [
        'Industrial Wireless Routing',
        'Industrial Ethernet Switching',
        'AI Edge Computing',
        'Data Acquisition & Remote Control',
        'Starway Cloud / Integrated Industry Solution',
      ],
      msgLabel: 'Project Background & Requirements',
      msgPlaceholder: 'Briefly describe your scenario, field interfaces, or delivery timeline…',
      submitBtn: 'Submit Inquiry',
      submitSuccess: 'Inquiry received (local preview mode — production connects directly to Starway business email & Feishu alerts).',
    },
    prefooter: {
      title: 'Industrial-Grade Connectivity & Edge AI\nBuilt for Mission-Critical Operations',
      btn: 'Start a Conversation',
      microLead: 'Prefer direct contact with our team?',
    },
    footer: {
      capCol: 'Capabilities',
      solCol: 'Solutions',
      aboutCol: 'Company',
      aboutLinks: [
        { label: 'Company & R&D Team', href: '/en/about/' },
        { label: 'Qualifications & IP', href: '/en/about/#credentials' },
        { label: 'Office & Contact', href: '/en/contact/' },
      ],
      copyright: '© 2026 Jiangsu Starway Intelligent Technology Co., Ltd. All Rights Reserved.',
    },
    capabilities: [
      {
        id: 'routing',
        num: '01',
        shortTitle: 'Industrial Routing',
        title: 'Industrial Wireless Routing',
        summary: '5G / 4G full-Netcom cellular access, multi-link wired/wireless failover, and encrypted VPN tunneling engineered for unattended 24/7 field operations.',
        detailIntro: 'Resilient cellular backhaul, multi-link redundancy, and secure industrial protocol integration for demanding remote sites.',
        image: '/images/hw-gateway-clean.webp',
        imageAlt: 'Industrial wireless gateway hardware',
        imageMode: 'cutout',
        points: [
          { h: 'Multi-Link Cellular Failover', p: '5G / 4G full-Netcom access with automatic wired WAN and dual-SIM failover plus active link-health monitoring.' },
          { h: 'Encrypted Private Networking', p: 'IPsec, OpenVPN, GRE tunneling and stateful firewall policies aligned with utility and enterprise security standards.' },
          { h: 'Industrial Protocol Bridging', p: 'Modbus, MQTT, OPC, and serial-to-IP tunneling bridging field PLCs and meters seamlessly to SCADA or cloud backends.' },
          { h: 'Wide-Temperature Ruggedness', p: '-40°C to +75°C operation, wide DC power input, EMC immunity, and power-loss alerting for outdoor cabinets and vehicles.' },
        ],
        scenarios: 'Power distribution, renewable energy telemetry, remote factory O&M, in-vehicle networking, 24/7 unattended kiosks',
      },
      {
        id: 'switching',
        num: '02',
        shortTitle: 'Industrial Switching',
        title: 'Industrial Ethernet Switching',
        summary: 'Unmanaged, L2+/L3 managed, and rugged DIN-rail/rail-ready switching for deterministic industrial backbones.',
        detailIntro: 'Complete access-to-aggregation industrial Ethernet switching engineered for deterministic bandwidth, millisecond ring recovery, and rugged PoE.',
        points: [
          { h: 'Fast Ring & Optical Bypass', p: 'Millisecond ring recovery paired with optical bypass protection isolates powered-down nodes without disrupting the backbone.' },
          { h: 'High-Power Industrial PoE', p: 'IEEE 802.3af/at/bt delivery simplifying outdoor IP camera, wireless AP, and field device cabling.' },
          { h: 'L2+ / L3 Management & Security', p: 'Static routing, VLAN, QoS, ACL access control, storm suppression, and unified Web / SSH / SNMP operations.' },
          { h: 'Fanless Rugged Thermal Chassis', p: 'Aluminum-alloy grooved heat dissipation, -40°C to +75°C rating, high surge/ESD protection, and DIN-rail/EN50155 readiness.' },
        ],
        scenarios: 'Smart factory backbones, substation fiber rings, rail & tunnel communications, outdoor security & campus aggregation',
      },
      {
        id: 'edge',
        num: '03',
        shortTitle: 'AI Edge Computing',
        title: 'AI Edge Computing',
        summary: 'On-device real-time vision analytics and multi-stream video inference with open Android / Linux container ecosystems and 5G plus RS232/RS485 industrial buses.',
        detailIntro: 'Execute real-time vision inference and local closed-loop actuation directly at the industrial edge to slash latency and backhaul bandwidth.',
        points: [
          { h: 'Real-Time Edge AI & Vision Analytics', p: 'High-efficiency heterogeneous compute with hardware 4K decoding for multi-camera inspection, recognition, and workplace safety.' },
          { h: 'Open Dual-OS Container Ecosystem', p: 'Android and Linux containerized environments supporting mainstream AI inference frameworks for fast custom model deployment.' },
          { h: '5G + Industrial Bus Convergence', p: 'Combines 5G/4G cellular, dual Gigabit Ethernet, and RS232/RS485 serial ports to trigger local actuators immediately.' },
          { h: '24/7 Unattended Reliability', p: 'Rugged aluminum-magnesium enclosure and smart thermal/power design engineered for continuous edge workloads.' },
        ],
        scenarios: 'Automated optical inspection, industrial safety vision AI, roadside traffic perception, unattended smart stations',
      },
      {
        id: 'daq',
        num: '04',
        shortTitle: 'Data Acquisition',
        title: 'Data Acquisition & Remote Control',
        summary: 'Multi-interface legacy sensor and meter retrofitting over 4G/5G cellular or Ethernet—supporting threshold alerts and precision valve or HVAC control.',
        detailIntro: 'Modernize legacy field instruments and dispersed equipment through multi-interface sensing, cellular telemetry, and remote actuation.',
        image: '/images/hw-terminal.webp',
        imageAlt: 'Industrial data acquisition and sensing terminal',
        imageMode: 'framed',
        points: [
          { h: 'Multi-Interface Legacy Retrofit', p: 'GPIO, analog/digital I/O, RS485 serial, and Modbus/BACnet interfaces bring traditional meters and sensors online seamlessly.' },
          { h: 'Valve, Circuit & HVAC Control', p: 'Remote and scheduled control for solenoid/motorized valves, electrical circuits, and commercial HVAC/VRF systems with power metering.' },
          { h: 'Reliable Cellular & Wired Backhaul', p: 'Trenchless 4G/5G deployment with local buffering and instant threshold anomaly alerts.' },
          { h: 'Flexible Power & Batch O&M', p: 'Wide DC and solar + battery field power options paired with fast local commissioning and cloud batch updates.' },
        ],
        scenarios: 'Municipal water & valve control, commercial HVAC energy optimization, factory telemetry, remote utility stations',
      },
      {
        id: 'cloud',
        num: '05',
        shortTitle: 'Starway Cloud',
        title: 'Starway Cloud Platform',
        summary: 'Unified operational plane managing dispersed routers, switches, edge nodes, and controllers across regions.',
        detailIntro: 'Centralized fleet visibility, zero-touch onboarding, telemetry monitoring, and secure remote troubleshooting across dispersed industrial networks.',
        points: [
          { h: 'Zero-Touch & Batch O&M', p: 'Automated fleet registration, template-based configuration rollout, and staged OTA firmware upgrades across sites.' },
          { h: 'Live Link & Device Telemetry', p: 'Continuous visibility into signal strength, throughput, uptime, and edge load with real-time alerting.' },
          { h: 'Secure Remote Troubleshooting', p: 'Reach remote gateways and downstream PLCs or cameras without static public IPs to resolve site issues in minutes.' },
          { h: 'Open API Platform Integration', p: 'Standardized REST APIs and webhooks streaming clean operational data into customer MES, ERP, or digital-twin platforms.' },
        ],
        scenarios: 'Multi-region fleet operations, managed services for system integrators, enterprise digital platform integration',
      },
    ],
    solutions: [
      {
        id: 'energy',
        tab: 'Smart Energy',
        title: 'Smart Energy & Power Grids',
        summary: 'EMC-hardened, wide-temperature connectivity and field telemetry for solar/wind stations, substations, and distribution rooms.',
        image: '/images/sol-energy.webp',
        imageAlt: 'Solar PV panels and wind turbines power site',
        challenge: 'Substations and renewable power sites span harsh, remote terrain where extreme temperatures, EMI, and single-link outages create visibility blind spots.',
        architecture: 'Field controllers integrate meters and protection relays into fast-ring industrial switches and encrypted dual-link 5G/4G routers, monitored centrally in Starway Cloud.',
        value: '24/7 telemetry uptime, faster fault isolation, and significantly fewer manual dispatches to remote energy assets.',
        points: [
          { h: 'Resilient Remote Backhaul', p: 'Encrypted multi-link 5G/4G routing keeps remote renewable and distribution stations continuously connected.' },
          { h: 'Legacy Meter & Relay Telemetry', p: 'Multi-interface acquisition integrates field meters and relays with instant threshold and power-loss alerts.' },
          { h: 'Centralized Cloud O&M', p: 'Unified visibility across regional stations cuts manual site inspections and accelerates maintenance.' },
        ],
      },
      {
        id: 'transport',
        tab: 'Transportation',
        title: 'Smart Transportation & Logistics',
        summary: 'Vibration-resistant, wide-temperature networking and roadside edge perception for commercial fleets, rail, and highway corridors.',
        image: '/images/sol-transport.webp',
        imageAlt: 'Highway freight truck and smart transportation corridor',
        challenge: 'Moving fleets and roadside cabinets endure constant vibration, thermal swings, and cellular handoffs that disrupt video and dispatch links.',
        architecture: 'Multi-link 5G/4G industrial routers and rugged optical-bypass switches maintain persistent connectivity while edge AI nodes analyze video locally.',
        value: 'Reliable fleet telemetry, proactive incident alerting, and simplified multi-region asset operations.',
        points: [
          { h: 'Persistent Mobile Connectivity', p: 'Multi-link 5G/4G routing maintains stable video and dispatch links across cellular handoffs.' },
          { h: 'Roadside Ring Redundancy', p: 'Rugged industrial switching with optical bypass protects corridor cameras and roadside telemetry.' },
          { h: 'On-Edge Safety & Traffic AI', p: 'Local video analytics detect safety events in real time while conserving cellular backhaul bandwidth.' },
        ],
      },
      {
        id: 'city',
        tab: 'Smart City',
        title: 'Smart City & Outdoor Security',
        summary: 'Rapid, trenchless deployment and centralized management for outdoor surveillance, municipal utilities, and public facilities.',
        image: '/images/sol-city.webp',
        imageAlt: 'Outdoor security bullet camera deployment',
        challenge: 'Dispersed outdoor surveillance poles and municipal utilities face costly fiber trenching, raw-video backhaul congestion, and slow reactive repairs.',
        architecture: 'High-power rugged PoE switches power outdoor cameras, AI edge nodes run local video analytics, and cellular controllers manage municipal valves and lighting.',
        value: 'Faster trenchless rollout, lower backhaul bandwidth consumption, and proactive remote utility control.',
        points: [
          { h: 'Simplified Outdoor PoE', p: 'High-power rugged PoE switches deliver power and data to outdoor IP cameras in extreme weather.' },
          { h: 'Edge Video Intelligence', p: 'On-site AI edge nodes analyze multi-camera feeds locally, transmitting structured events instead of raw streams.' },
          { h: 'Remote Municipal Actuation', p: 'Cellular controllers manage valves, pump stations, and lighting with automated fault alerting.' },
        ],
      },
      {
        id: 'kiosk',
        tab: 'Smart Kiosks',
        title: 'Smart Gov, Finance & 24/7 Kiosks',
        summary: 'Encrypted networking, automatic cellular failover, and remote fleet management for unattended government, banking, and retail kiosks.',
        image: '/images/sol-kiosk.webp',
        imageAlt: '24/7 self-service government and banking kiosk room',
        challenge: 'Unattended 24/7 self-service kiosks distributed across branches and public venues halt service immediately during wired outages and are expensive to visit on-site.',
        architecture: 'Industrial routers establish encrypted VPN tunnels with millisecond 5G/4G failover while Starway Cloud tracks uptime and enables remote recovery.',
        value: 'Always-on 24/7 citizen and retail service, strict data security compliance, and centralized nationwide fleet maintenance.',
        points: [
          { h: 'Compliant Encrypted Access', p: 'Enterprise VPN tunneling and strict access policies safeguard sensitive transaction and citizen data.' },
          { h: 'Always-On Cellular Failover', p: 'Automatic switchover to 5G/4G keeps 24/7 self-service terminals operating through wired line outages.' },
          { h: 'Centralized Fleet Recovery', p: 'Monitor uptime and execute remote diagnostics across nationwide kiosk networks from Starway Cloud.' },
        ],
      },
    ],
  },
};
