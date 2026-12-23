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
  mobileDisplay: string;
  mobileHref: string;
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
    allTab: string;
    backToAll: string;
    cardCta: string;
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
    vmvHeading: string;
    vmvNote: string;
    vmv: { label: string; enTag: string; desc: string }[];
    credHeading: string;
    credNote: string;
    credentials: { idx: string; title: string; desc: string }[];
    certWall: { id: string; title: string; sub: string; style: 'sme' | 'plaque' | 'soft' | 'patent' | 'ce'; image?: string }[];
  };
  contactPage: {
    title: string;
    lead: string;
    directTitle: string;
    officeLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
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
    requiredHint: string;
    submitBtn: string;
    submittingBtn: string;
    submitSuccess: string;
    submitError: string;
  };
  prefooter: {
    title: string;
    btn: string;
    microLead: string;
  };
  footer: {
    tagline: string;
    capCol: string;
    solCol: string;
    solAllLabel: string;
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
    mobileDisplay: '13244712202',
    mobileHref: 'tel:+8613244712202',
    email: 'info@starwayai.com',
    nav: {
      capabilities: '产品中心',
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
          '江苏星为智能科技有限公司专注工业无线路由、工业以太网交换、AI 边缘计算、工业数据采控与物联网云管理平台产品及解决方案，服务能源、制造、交通与城市基础设施。',
      },
      capabilities: {
        title: '产品中心 — 星为智能 STARWAY',
        description:
          '围绕工业连接、以太网交换、AI 边缘计算、现场数据采控与 Starway Cloud 云管理平台，星为提供高度定制化、深度垂直的工业软硬件产品与解决方案。',
      },
      solutions: {
        title: '行业解决方案 — 星为智能 STARWAY',
        description:
          '覆盖能源电力、工业制造、交通物流、城市安防、水务环保、楼宇暖通、政企终端、油气矿山与农业冷链九大行业的端边云整体解决方案。',
      },
      about: {
        title: '关于星为 — 江苏星为智能科技有限公司',
        description:
          '江苏星为智能科技有限公司位于无锡新吴区，核心研发团队来自中电科、华为、爱立信，获评科技型中小企业与无锡市物联网产业协会理事单位。',
      },
      contact: {
        title: '联系我们 — 星为智能 STARWAY',
        description:
          '联系江苏星为智能科技有限公司进行工业物联网组网、AI 边缘计算与定制行业方案对接。地址：江苏省无锡市新吴区景贤路52号901室，电话：0510-82806116 / 13244712202。',
      },
    },
    hero: {
      title: 'AIoT 智能解决方案\n供应商',
      sub: '为能源、制造、交通与城市基础设施提供工业通信、边缘智能与云端运维底座。',
      primaryCta: '探索核心产品',
      secondaryLink: '查看行业解决方案 →',
    },
    homeSections: {
      partnersLead: '深受全球工业、芯片与云生态伙伴信赖',
      capHeading: '核心产品',
      capDesc: '覆盖连接、交换、边缘智能与云端运维的全栈工业产品体系',
      capLearnMore: '查看产品详情 →',
      capDetailShort: '详情 →',
      capAllLink: '浏览全部核心产品 →',
      solHeading: '行业解决方案',
      solDesc: '面向能源电力、工业制造、交通物流、城市安防、油气矿山等九大行业的端边云整体交付',
      solCta: '对接该场景方案',
      solAllLink: '查看全部行业方案 →',
      aboutHeading: '关于星为智能',
      aboutLead: '深耕工业通信与边缘智能，打造高可靠连接与计算底座',
      aboutMore: '了解更多公司与资质信息 →',
    },
    capabilitiesPage: {
      title: '核心产品',
      lead: '围绕工业现场的连接、交换、边缘计算、现场采控与云端运维，星为提供高度定制化、深度垂直的工业软硬件产品与端边云整体解决方案。',
      applicableLabel: '典型适用场景：',
      consultLink: '咨询项目方案 →',
    },
    solutionsPage: {
      title: '行业解决方案',
      lead: '立足工业与政企客户真实工况，将高可靠工业通信、边缘 AI 推理与现场采控有机融合，构建可持续演进的端边云架构。',
      allTab: '全部',
      backToAll: '← 返回全部行业',
      cardCta: '查看方案 →',
      challengeLabel: '现场痛点',
      architectureLabel: '星为端边云方案架构',
      valueLabel: '核心交付价值',
      consultBtn: '咨询项目方案',
    },
    aboutPage: {
      title: '关于星为智能',
      lead: '深耕工业通信与边缘智能，打造经得起工业现场考验的连接与计算底座。',
      p1: '江苏星为智能科技有限公司位于无锡新吴区，专注工业通信网关、工业以太网交换、AI 边缘计算、现场数据采控及物联网云管理平台研发与项目交付。',
      p2: '公司核心研发团队来自中电科、华为、爱立信等通信与工业技术机构，长期深耕 5G、工业以太网与人工智能边缘计算领域，具备从底层硬件设计、嵌入式系统到云端运维平台的全栈工程能力。',
      p3: '面向能源电力、工业制造、交通运输、城市安防、油气矿山与政企自助终端等关键行业，星为以高可靠工程标准服务中国及欧洲、北美、东南亚等多个海外市场客户。',
      visualAlt: '无锡新吴区物联网产业周边实景',
      vmvHeading: '愿景、使命与价值观',
      vmvNote: '以工程可靠性为底色，与行业伙伴长期共建工业数字化基础设施。',
      vmv: [
        {
          label: '愿景',
          enTag: 'VISION',
          desc: '成为值得信赖的工业物联网连接与边缘智能核心伙伴，让每一处工业现场都具备稳定、自主、可持续演进的数字底座。',
        },
        {
          label: '使命',
          enTag: 'MISSION',
          desc: '以扎实可靠的通信与边缘计算工程能力，帮助能源、制造、交通与基础设施客户化繁为简，降低现场互联与运维门槛。',
        },
        {
          label: '价值观',
          enTag: 'VALUES',
          desc: '工作务实、可靠为先、开放协作、长期主义——把每一条通信链路和每一次现场交付做到经得起时间检验。',
        },
      ],
      credHeading: '企业资质与知识产权',
      credNote: '深耕工业通信与边缘智能底层研发，持续构建自主知识产权与海内外合规认证体系。',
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
          title: '多项专利与认证',
          desc: '自主知识产权涵盖发明与实用专利、端边云计算机软件著作权，并具备面向海内外市场准入的 CCC、SRRC、NAL 及 CE、FCC、RoHS 等工业合规认证。',
        },
      ],
      certWall: [
        { id: 'sme', title: '科技型中小企业', sub: '入库登记资质', style: 'sme' },
        { id: 'plaque', title: '无锡市物联网产业协会', sub: '理事单位牌匾', style: 'plaque' },
        { id: 'soft', title: '计算机软件著作权', sub: '端边云核心软件登记', style: 'soft' },
        { id: 'patent', title: '核心技术知识产权', sub: '发明与实用技术布局', style: 'patent' },
        { id: 'ce', title: 'CE 等工业合规认证', sub: '面向海内外市场准入', style: 'ce' },
      ],
    },
    contactPage: {
      title: '联系我们',
      lead: '欢迎围绕工业物联网组网、工业交换、AI 边缘计算或定制化行业方案与我们交流，我们将在 1 个工作日内响应。',
      directTitle: '直接联系',
      officeLabel: '公司地址',
      phoneLabel: '联系电话',
      emailLabel: '商务邮箱',
      hoursLabel: '工作时间',
      hoursValue: '周一至周五 09:00 – 18:00',
      copyBtn: '复制',
      copiedBtn: '已复制',
      mapTitle: '江苏星为智能科技有限公司',
      mapSub: '江苏省无锡市新吴区景贤路52号901室',
      amapBtn: '高德地图 →',
      baiduBtn: '百度地图 →',
      formTitle: '项目咨询与技术对接',
      nameLabel: '您的姓名 *',
      namePlaceholder: '请输入姓名',
      companyLabel: '公司 / 单位 *',
      companyPlaceholder: '请输入公司或机构名称',
      contactLabel: '电话或邮箱 *',
      contactPlaceholder: '方便联系的手机号或企业邮箱',
      topicLabel: '关注产品方向（可多选）',
      topics: [
        '工业无线路由',
        '工业以太网交换',
        'AI 边缘计算',
        '工业数据采控',
        'Starway Cloud / 行业方案',
      ],
      msgLabel: '项目背景或需求说明',
      msgPlaceholder: '简述应用场景、设备接入方式、预期交付周期或定制诉求…',
      requiredHint: '* 为必填项',
      submitBtn: '提交咨询',
      submittingBtn: '提交中…',
      submitSuccess: '感谢您的咨询，我们已收到您的项目信息，工程与商务团队将在 1 个工作日内与您联系。',
      submitError: '提交暂未成功，请稍后重试，或直接发邮件至 info@starwayai.com / 致电 0510-82806116。',
    },
    prefooter: {
      title: '工业级高可靠连接与边缘智能\n携手伙伴共建端边云数字底座',
      btn: '咨询项目方案',
      microLead: '需要直接沟通或获取资料？',
    },
    footer: {
      tagline: '专注工业物联网通信、边缘计算与云端运维底座',
      capCol: '产品中心',
      solCol: '行业方案',
      solAllLabel: '全部行业方案 →',
      aboutCol: '关于星为',
      aboutLinks: [
        { label: '公司简介与研发团队', href: '/about/' },
        { label: '愿景与价值观', href: '/about/#values' },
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
        title: '工业无线路由与联网',
        summary: '5G / 4G 多链路冗余接入与工业级加密专网，保障无人值守站点 7×24 在线。',
        detailIntro: '面向电力配网、工厂车间与户外无人值守站点，提供高可靠多制式无线路由产品与加密专网接入。',
        image: '/images/hw-gateway-clean.webp',
        imageAlt: '工业级无线通信网关硬件',
        imageMode: 'cutout',
        points: [
          { h: '多制式蜂窝与多链路冗余', p: '支持 5G / 4G 全网通与有线双卡智能切换，保障关键业务不断链。' },
          { h: '工业级加密专网传输', p: '内置 IPsec、OpenVPN、GRE 隧道与防火墙，满足电力与政企安全规范。' },
          { h: '主流工业协议兼容', p: '支持 Modbus、MQTT、OPC 与串口透传，快速打通现场 PLC 与云平台。' },
          { h: '严苛环境宽温高可靠设计', p: '-40°C ~ +75°C 工业宽温宽压设计，适应户外机柜与车载振动工况。' },
        ],
        scenarios: '电力配网自动化、风光储新能源场站回传、工厂设备远程运维、特种车辆联网、24 小时自助终端在线保障',
      },
      {
        id: 'switching',
        num: '02',
        shortTitle: '工业以太网交换',
        title: '工业以太网交换与组网',
        summary: '覆盖非网管、L2+/L3 工业网管与高功率 PoE，构建毫秒级自愈现场主干网。',
        detailIntro: '提供从接入层到汇聚层的完整工业以太网交换机产品，保障现场大带宽、毫秒自愈与室外供电。',
        image: '/images/hw-switch-unipoe.webp',
        imageAlt: '工业级网管以太网环网交换机硬件',
        imageMode: 'cutout',
        points: [
          { h: '快速环网与光路 Bypass 保护', p: '毫秒级环网自愈，配合光路旁路保护在单点断电时保障全网畅通。' },
          { h: '高功率工业 PoE 供电', p: '支持 IEEE 802.3af/at/bt，一线解决室外摄像头与无线终端供电。' },
          { h: '完善 L2+ / L3 网管与安全', p: '支持静态路由、VLAN、QoS、ACL 控制及 Web / SSH / SNMP 远程运维。' },
          { h: '无风扇宽温与高防浪涌结构', p: '铝合金散热与 -40°C ~ +75°C 宽温，适应导轨、机架及高振动环境。' },
        ],
        scenarios: '智能工厂车间主干网、变电站光环网、轨道交通与隧道通信、室外安防监控与智慧园区汇聚',
      },
      {
        id: 'edge',
        num: '03',
        shortTitle: 'AI 边缘计算',
        title: 'AI 边缘计算',
        summary: '端侧高算力实时视觉推理与开放容器生态，融合 5G 与 RS232/RS485 总线。',
        detailIntro: '将实时 AI 推理与多路视频分析下沉至现场，降低回传带宽并实现毫秒级本地联动。',
        image: '/images/hw-edge-board.webp',
        imageAlt: 'AI 边缘计算核心主板硬件',
        imageMode: 'cutout',
        points: [
          { h: '端侧实时视觉与 AI 推理', p: '高性能异构 AI 算力与多路高清硬件编解码，支持实时质检与安全识别。' },
          { h: '双系统与开放算法容器生态', p: '支持 Android / Linux 容器与主流推理框架，便于客户快速部署自有模型。' },
          { h: '5G 连接与工业总线融合', p: '集成 5G / 4G、双千兆网口与 RS232/RS485 串口，直连现场执行机构。' },
          { h: '7×24 工业级无人值守架构', p: '铝镁合金工业散热外壳与智能电源管理，保障高温满载稳定运行。' },
        ],
        scenarios: '产线视觉缺陷质检、厂区安全生产作业识别、智慧交通路侧感知分析、无人值守站点智能监控',
      },
      {
        id: 'daq',
        num: '04',
        shortTitle: '工业数据采控',
        title: '工业数据采集与控制',
        summary: '多接口传统仪表利旧改造，经 4G/5G 实现远程采集、告警与阀门/暖通控制。',
        detailIntro: '面向存量设备数字化改造与分散站点监测，打通传感器、阀门、暖通与云端控制闭环。',
        image: '/images/hw-daq-cutout-v2.webp',
        imageAlt: '工业级 4G 数据采集与远程控制终端',
        imageMode: 'cutout',
        points: [
          { h: '多接口传统设备无缝利旧', p: '集成 GPIO、模拟/开关量、RS485 与 Modbus/BACnet，存量仪表快速联网。' },
          { h: '阀门、配电与暖通精准控制', p: '支持电磁阀、配电回路及商业暖通远程启停、定时调度与能耗监测。' },
          { h: '4G / 5G 蜂窝与有线稳定回传', p: '免拉线快速部署，支持断网本地缓存续传与越界阈值即时告警。' },
          { h: '多样供电与便捷批量运维', p: '适配宽压直流与太阳能野外供电，支持近场快配与云端批量下发。' },
        ],
        scenarios: '市政供排水与阀门远控、商业楼宇暖通节能改造、工厂车间能耗与工况监测、农业水利与户外站房采集',
      },
      {
        id: 'cloud',
        num: '05',
        shortTitle: 'Starway Cloud',
        title: 'Starway Cloud 云管理平台',
        summary: '端边云一体化运维中枢，对跨地域路由、交换、边缘计算与采控终端集中管控。',
        detailIntro: '面向大规模跨地域物联网项目，提供零接触上线、状态监测、远程排障与开放 API。',
        image: '/images/hw-cloud-gui.webp',
        imageAlt: 'Starway Cloud 工业物联网云管理平台实景界面',
        imageMode: 'framed',
        points: [
          { h: '零接触配置与批量升级', p: '终端通电自动注册上线，支持按区域模板批量配置与分组灰度固件升级。' },
          { h: '全链路实时状态与告警', p: '实时采集信号、流量、在线率与边缘负载，异常掉线即时推送告警。' },
          { h: '远程安全穿透排障', p: '无需公网 IP 即可安全访问远端网关及下挂 PLC / 摄像头，分钟级排障。' },
          { h: '标准开放 API 对接中台', p: '提供标准 REST API 与数据推送，无缝对接客户 ERP、MES 与数字大屏。' },
        ],
        scenarios: '跨省市设备集群运维、系统集成商托管运维服务、政企数字化中台统一接入',
      },
    ],
    solutions: [
      {
        id: 'energy',
        tab: '能源与电力',
        title: '能源与电力配网',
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
        id: 'manufacturing',
        tab: '工业制造',
        title: '工业制造与自动化车间',
        summary: '面向数字化车间与自动化产线，构建确定性工业以太网环网、PLC 远程运维与端侧视觉 AI 质检闭环。',
        image: '/images/sol-manufacturing.webp',
        imageAlt: '现代化工业制造自动化产线实景',
        challenge: '车间设备协议异构、传统产线停机排查依赖工程师到场，人工视觉质检效率低且难以及时联动产线剔除不良品。',
        architecture: '车间主干采用毫秒级自愈工业交换环网，产线边缘部署 AI 边缘计算板卡/节点执行毫秒级视觉质检并经工业串口联动执行机构，同时通过加密网关实现 PLC 安全远程排障。',
        value: '降低非计划停机时长与差旅维护成本，提升产线质检一致性与数字化设备联网率。',
        points: [
          { h: '确定性车间工业环网', p: '无风扇宽温 L2+/L3 工业交换配合毫秒级环网自愈，保障产线设备高可靠互通。' },
          { h: '端侧 AI 产线视觉质检', p: '在产线边缘节点实时完成外观缺陷识别与安全作业监测，低时延触发本地联动。' },
          { h: 'PLC 远程加密安全排障', p: '无需固定公网 IP 即可经 Starway Cloud 远程接入现场 PLC 与工控机，分钟级定位故障。' },
        ],
      },
      {
        id: 'transport',
        tab: '交通与物流',
        title: '交通与车载物流互联',
        summary: '适应高速移动、高振动与剧烈温差工况，为干线物流车辆、轨道交通与路侧基础设施提供稳定连接与边缘感知。',
        image: '/images/sol-transport.webp',
        imageAlt: '高速公路货运与交通干线实景',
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
        tab: '城市与安防',
        title: '城市设施与户外安防监测',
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
        id: 'water',
        tab: '水务与环保',
        title: '水务管网与环保监测',
        summary: '面向市政供排水管网、泵站水厂、水库闸门与环保排口，实现野外免布线多传感器利旧采控与阀门远程精准联动。',
        image: '/images/sol-water.webp',
        imageAlt: '水利大坝与水务站房航拍实景',
        challenge: '水务管网、野外闸门与排口站点地处偏远、供电条件受限，人工抄表与现场开关阀响应滞后，管网漏损与超标难以及时处置。',
        architecture: '现场部署支持宽压直流与太阳能供电的 4G/5G 工业采控终端，通过 RS485、AI/DI/DO 接口利旧接入流量计、液位计、水质仪与电动阀，异常本地缓存并实时告警上报云平台。',
        value: '野外点位免拉线快速上线，实现管网压力、水质与闸阀状态 7×24 可视可控，有效降低漏损与巡检成本。',
        points: [
          { h: '多接口水文仪表无缝利旧', p: '直接对接存量流量计、压力变送器、液位与水质传感器，支持标准 Modbus 协议采集。' },
          { h: '电磁阀与泵站远程精准控阀', p: '支持远程启停与阈值策略自动联动控制阀门及水泵，断网本地缓存续传不丢数据。' },
          { h: '野外宽压与太阳能稳定运行', p: '适应潮湿、温差及无市电工况，配合 Starway Cloud 批量下发阈值与固件运维。' },
        ],
      },
      {
        id: 'building',
        tab: '楼宇与暖通',
        title: '商业楼宇与暖通节能',
        summary: '面向商业综合体、写字楼与产业园区，打通多联机暖通空调、配电回路与环境感知数据，实现精细化能耗监测与策略节能。',
        image: '/images/sol-building.webp',
        imageAlt: '现代化玻璃幕墙商业写字楼建筑实景',
        challenge: '商业楼宇空调与照明长期粗放运行、跨楼层改造拉线困难，机电系统孤岛林立导致高峰能耗居高不下且难统一管控。',
        architecture: '通过多接口工业采控终端接入多联机/暖通空调、智能电表与温湿度传感器，结合楼宇 PoE 交换与 4G/5G 灵活回传，经开放 API 对接园区能源管理与楼宇自控平台。',
        value: '不破坏既有装修快速完成存量机电智能化改造，实现分区域策略控温与能耗可视压降。',
        points: [
          { h: '暖通与多联机精细化调度', p: '支持分区域温控策略、定时启停与末端运行状态监测，避免非工作时段无效耗能。' },
          { h: '配电回路与环境实时感知', p: '同步采集配电功率、用电量与环境温湿度，异常过载与超标状态即时推送告警。' },
          { h: '标准开放接口融入园区中台', p: '支持 Modbus / BACnet 与 REST API 输出，无缝对接既有 BMS、能耗监测与数字孪生大屏。' },
        ],
      },
      {
        id: 'kiosk',
        tab: '政企与终端',
        title: '政企服务与 24 小时自助终端',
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
      {
        id: 'oil-mining',
        tab: '油气与矿山',
        title: '油气管网与矿山工业监测',
        summary: '面向野外油气井口、输油气场站及露天矿区，构建宽温防尘、抗干扰的远程通信回传与边缘安全生产监测网络。',
        image: '/images/sol-oil-mining.webp',
        imageAlt: '现代化油气管道与工业能源场站实景',
        challenge: '油气井口与矿山作业区地处偏远、气候极端且粉尘电磁干扰强，传统通信易掉线，管压异常与违章作业难以及时发现。',
        architecture: '前端通过无风扇宽温工业路由与采控终端对接压力、温度、流量及气体传感仪表，结合边缘 AI 节点执行场站安全作业视觉识别，经加密专网稳定回传调度中心。',
        value: '显著提升野外无人值守场站通信在线率与安全预警时效，降低高风险区域人工巡检频次。',
        points: [
          { h: '极端工况高可靠通信', p: '-40°C ~ +75°C 宽温工业级设计与双卡多链冗余，保障偏远油气井口与矿区持续在线。' },
          { h: '管压与仪表现场采控', p: '通过 RS485 与模拟量接口接入压力、液位与气体传感器，超限状态秒级告警联动。' },
          { h: '场站边缘安全视觉分析', p: '端侧 AI 节点本地识别人员闯入、安全帽佩戴与作业异常，大幅减少无效视频回传。' },
        ],
      },
      {
        id: 'agri-coldchain',
        tab: '农业与冷链',
        title: '现代农业与冷链物流监控',
        summary: '面向设施农业大棚、高标准农田与医药食品冷链仓储，实现温湿度/墒情多点采集、灌溉环控联动与全程断链续传。',
        image: '/images/sol-agri-coldchain.webp',
        imageAlt: '现代设施农业温室大棚与环境监测实景',
        challenge: '温室大棚与分散冷库面积广、布线维护困难，温湿度波动或制冷/灌溉设备故障如不能即时联动，易造成农作物减产或冷链货损。',
        architecture: '通过 4G/5G 工业采控终端接入温湿度、CO2、光照与土壤墒情传感器，联动卷膜机、灌溉电磁阀与冷机告警通道，断网自动本地缓存并在网络恢复后补传至云平台。',
        value: '实现环境参数全程可追溯与异常即时告警，自动化环控与灌溉联动有效降低人工值守与损耗。',
        points: [
          { h: '免布线环境与墒情采集', p: '蜂窝工业采控终端快速接入温湿度、光照及土壤传感器，覆盖大面积温室与冷库节点。' },
          { h: '灌溉与环控阈值自动联动', p: '支持按时间策略或环境阈值远程控制电磁阀、风机与制冷告警，响应更及时。' },
          { h: '断网缓存与全程合规追溯', p: '冷链运输与仓储数据本地断点续传不丢失，经 Starway Cloud 生成连续监控记录。' },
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
    mobileDisplay: '+86 13244712202',
    mobileHref: 'tel:+8613244712202',
    email: 'info@starwayai.com',
    nav: {
      capabilities: 'Products',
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
          'Jiangsu Starway Intelligent Technology Co., Ltd. delivers tailored industrial routing, Ethernet switching, AI edge computing, field data acquisition, and cloud management products and solutions.',
      },
      capabilities: {
        title: 'Products — STARWAY',
        description:
          'Spanning industrial routing, Ethernet switching, AI edge computing, field data acquisition, and Starway Cloud, Starway delivers tailored vertical hardware, software, and end-edge-cloud solutions.',
      },
      solutions: {
        title: 'Industry Solutions — STARWAY',
        description:
          'End-edge-cloud industrial AIoT architectures across energy, manufacturing, transportation, urban security, water utilities, buildings, 24/7 kiosks, oil & mining, and agriculture & cold chain.',
      },
      about: {
        title: 'About Us — Jiangsu Starway Intelligent Technology Co., Ltd.',
        description:
          'Headquartered in Xinwu District, Wuxi with core R&D leadership from CETC, Huawei, and Ericsson. Recognized National Tech-Based SME and Wuxi IoT Association Council Member.',
      },
      contact: {
        title: 'Contact Us — STARWAY',
        description:
          'Connect with Starway’s engineering team for industrial connectivity, AI edge computing, and custom project delivery. Tel: +86-510-82806116 / +86 13244712202, Email: info@starwayai.com.',
      },
    },
    hero: {
      title: 'AIoT Smart Solutions\nProvider',
      sub: 'Industrial connectivity, edge AI, and cloud operations built for energy, manufacturing, and infrastructure.',
      primaryCta: 'Explore Products',
      secondaryLink: 'View Industry Solutions →',
    },
    homeSections: {
      partnersLead: 'Trusted by global industrial, silicon and cloud partners',
      capHeading: 'Core Products',
      capDesc: 'Tailored industrial hardware, edge intelligence, and cloud operations',
      capLearnMore: 'View Details →',
      capDetailShort: 'Details →',
      capAllLink: 'Explore all core products →',
      solHeading: 'Industry Solutions',
      solDesc: 'End-edge-cloud architectures across nine core industrial and infrastructure sectors',
      solCta: 'Discuss This Solution',
      solAllLink: 'Explore all industry solutions →',
      aboutHeading: 'About Starway',
      aboutLead: 'Reliable industrial connectivity and edge intelligence built for real sites',
      aboutMore: 'More about Starway & credentials →',
    },
    capabilitiesPage: {
      title: 'Core Products',
      lead: 'Spanning industrial connectivity, switching, edge AI, field acquisition, and cloud operations, Starway delivers tailored, vertically integrated hardware, software, and end-edge-cloud solutions.',
      applicableLabel: 'Typical Scenarios: ',
      consultLink: 'Consult Solution →',
    },
    solutionsPage: {
      title: 'Industry Solutions',
      lead: 'Field-tested end-edge-cloud architectures uniting resilient industrial connectivity, on-device AI inference, and centralized fleet operations.',
      allTab: 'All',
      backToAll: '← All Industries',
      cardCta: 'View solution →',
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
      p3: 'Serving energy utilities, industrial manufacturing, transportation, outdoor security, oil & mining, and self-service infrastructure, Starway supports deployments across China, Europe, North America, and Southeast Asia.',
      visualAlt: 'Wuxi Xinwu District industrial IoT neighborhood',
      vmvHeading: 'Vision, Mission & Values',
      vmvNote: 'Guided by engineering reliability and long-term partnership across industrial deployments.',
      vmv: [
        {
          label: 'Vision',
          enTag: '01',
          desc: 'To be a trusted industrial connectivity and edge intelligence partner, empowering every field site with a resilient, autonomous digital foundation.',
        },
        {
          label: 'Mission',
          enTag: '02',
          desc: 'To simplify industrial networking, edge AI, and fleet operations through dependable engineering for energy, manufacturing, transportation, and public infrastructure.',
        },
        {
          label: 'Values',
          enTag: '03',
          desc: 'Pragmatic execution, reliability first, open collaboration, and long-term focus—delivering hardware and software that stand the test of real industrial sites.',
        },
      ],
      credHeading: 'Qualifications & Intellectual Property',
      credNote: 'Grounded in compliant R&D and independent engineering across industrial connectivity, edge software, and global hardware certifications.',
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
          title: 'Patents, Software IP & Certifications',
          desc: 'Independent IP spanning invention and utility patents, edge-to-cloud software copyrights, plus CCC, SRRC, NAL, CE, FCC, and RoHS compliance certifications for domestic and global deployment.',
        },
      ],
      certWall: [
        { id: 'sme', title: 'Tech-Based SME', sub: 'National Registry', style: 'sme' },
        { id: 'plaque', title: 'Wuxi IoT Association', sub: 'Council Member Plaque', style: 'plaque' },
        { id: 'soft', title: 'Software Copyrights', sub: 'Edge & Cloud IP', style: 'soft' },
        { id: 'patent', title: 'Core Technology IP', sub: 'Invention & Architecture', style: 'patent' },
        { id: 'ce', title: 'CE & Compliance', sub: 'Global Market Access', style: 'ce' },
      ],
    },
    contactPage: {
      title: 'Contact Us',
      lead: 'Reach out to discuss industrial networking, switching, AI edge computing, or custom integration. Our engineering team responds within one business day.',
      directTitle: 'Direct Contact',
      officeLabel: 'Office Address',
      phoneLabel: 'Telephone',
      emailLabel: 'Business Email',
      hoursLabel: 'Business Hours',
      hoursValue: 'Mon – Fri, 09:00 – 18:00 (UTC+8)',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      mapTitle: 'Jiangsu Starway Intelligent Technology Co., Ltd.',
      mapSub: 'Room 901, No. 52 Jingxian Road, Xinwu District, Wuxi, Jiangsu, China',
      amapBtn: 'Amap →',
      baiduBtn: 'Baidu Maps →',
      formTitle: 'Project Inquiry',
      nameLabel: 'Name *',
      namePlaceholder: 'Your name',
      companyLabel: 'Company / Organization *',
      companyPlaceholder: 'Company or organization name',
      contactLabel: 'Phone or Email *',
      contactPlaceholder: 'Phone number or business email',
      topicLabel: 'Product & Solution Interest',
      topics: [
        'Wireless Routing',
        'Industrial Switching',
        'AI Edge Computing',
        'Data Acquisition',
        'Cloud / Turnkey Solution',
      ],
      msgLabel: 'Project Background & Requirements',
      msgPlaceholder: 'Briefly describe your scenario, field interfaces, or delivery timeline…',
      requiredHint: '* Required fields',
      submitBtn: 'Submit Inquiry',
      submittingBtn: 'Sending…',
      submitSuccess: 'Thank you for reaching out. We have received your inquiry and our engineering team will respond within one business day.',
      submitError: 'Submission failed. Please try again shortly or email info@starwayai.com directly.',
    },
    prefooter: {
      title: 'Industrial-Grade Connectivity & Edge AI\nBuilt for Mission-Critical Operations',
      btn: 'Start a Conversation',
      microLead: 'Prefer direct contact with our team?',
    },
    footer: {
      tagline: 'Industrial connectivity, edge AI, and cloud operations for mission-critical sites.',
      capCol: 'Products',
      solCol: 'Solutions',
      solAllLabel: 'All Industry Solutions →',
      aboutCol: 'Company',
      aboutLinks: [
        { label: 'Company & R&D Team', href: '/en/about/' },
        { label: 'Vision & Values', href: '/en/about/#values' },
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
        image: '/images/hw-switch-unipoe.webp',
        imageAlt: 'Industrial fast-ring managed Ethernet switch hardware',
        imageMode: 'cutout',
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
        image: '/images/hw-edge-board.webp',
        imageAlt: 'AI edge computing core board hardware',
        imageMode: 'cutout',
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
        image: '/images/hw-daq-cutout-v2.webp',
        imageAlt: 'Industrial 4G data acquisition and remote I/O controller',
        imageMode: 'cutout',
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
        image: '/images/hw-cloud-gui.webp',
        imageAlt: 'Starway Cloud industrial device management GUI',
        imageMode: 'framed',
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
        tab: 'Energy',
        title: 'Energy & Power Distribution',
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
        id: 'manufacturing',
        tab: 'Manufacturing',
        title: 'Industrial Manufacturing & Automation',
        summary: 'Deterministic industrial Ethernet backbones, secure remote PLC access, and real-time edge vision inspection for modern production lines.',
        image: '/images/sol-manufacturing.webp',
        imageAlt: 'Automated industrial manufacturing production line',
        challenge: 'Heterogeneous workshop equipment, costly on-site PLC troubleshooting, and manual visual inspection create unplanned downtime and inconsistent quality control.',
        architecture: 'Fast-ring L2+/L3 industrial switches form a resilient plant backbone while AI edge computing boards run millisecond visual inspection and encrypted gateways enable remote PLC diagnostics.',
        value: 'Shorter unplanned downtime, consistent automated quality inspection, and faster remote engineering support.',
        points: [
          { h: 'Deterministic Factory Ring', p: 'Fanless rugged L2+/L3 industrial switches with millisecond ring recovery keep production lines connected.' },
          { h: 'On-Line Edge Vision AI', p: 'Edge computing nodes run real-time defect inspection and safety monitoring with immediate local I/O triggers.' },
          { h: 'Secure Remote PLC Access', p: 'Reach field PLCs and HMIs safely through Starway Cloud without static public IPs to resolve faults in minutes.' },
        ],
      },
      {
        id: 'transport',
        tab: 'Transport',
        title: 'Transportation & Fleet Connectivity',
        summary: 'Vibration-resistant, wide-temperature networking and roadside edge perception for commercial fleets, rail, and highway corridors.',
        image: '/images/sol-transport.webp',
        imageAlt: 'Highway freight truck and transportation corridor',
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
        tab: 'City & Security',
        title: 'Urban Infrastructure & Outdoor Security',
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
        id: 'water',
        tab: 'Water',
        title: 'Water Utilities & Environmental Monitoring',
        summary: 'Trenchless cellular telemetry and precision valve actuation for municipal pipelines, pumping stations, reservoirs, and environmental monitoring.',
        image: '/images/sol-water.webp',
        imageAlt: 'Aerial view of water utility dam and intake station',
        challenge: 'Dispersed pumping stations, reservoirs, and pipeline nodes often lack grid power or fiber, delaying leak detection and manual valve shutoffs.',
        architecture: 'Wide-DC and solar-ready 4G/5G industrial I/O controllers connect legacy flow, pressure, level, and water-quality sensors via RS485 and AI/DI/DO with local buffering and cloud alarms.',
        value: 'Rapid trenchless field rollout, continuous pipeline visibility, and automated valve control that curbs water loss.',
        points: [
          { h: 'Legacy Hydro Instrument Retrofit', p: 'Connect existing flow, pressure, level, and water-quality meters seamlessly over RS485, Modbus, and analog I/O.' },
          { h: 'Automated Valve & Pump Actuation', p: 'Remote and threshold-triggered control for motorized/solenoid valves and pumps with offline data caching.' },
          { h: 'Off-Grid Solar & Rugged Power', p: 'Engineered for humid outdoor cabinets and solar-battery sites with batch configuration via Starway Cloud.' },
        ],
      },
      {
        id: 'building',
        tab: 'Building & HVAC',
        title: 'Commercial Buildings & HVAC Control',
        summary: 'Fine-grained metering and automated HVAC/VRF scheduling for commercial complexes, office towers, and industrial campuses.',
        image: '/images/sol-building.webp',
        imageAlt: 'Modern glass curtain-wall commercial office building',
        challenge: 'Legacy commercial HVAC and electrical systems run inefficiently without zone visibility, while recabling occupied floors is costly and disruptive.',
        architecture: 'Multi-interface field controllers bridge VRF/HVAC units, smart power meters, and indoor sensors over PoE or cellular links into campus BMS and energy platforms via standard APIs.',
        value: 'Non-invasive retrofit for existing buildings, measurable HVAC energy savings, and unified multi-site energy governance.',
        points: [
          { h: 'Precision HVAC & VRF Scheduling', p: 'Zone-level temperature policies, occupancy scheduling, and status monitoring eliminate off-hours energy waste.' },
          { h: 'Power & Environmental Telemetry', p: 'Real-time circuit metering paired with indoor environmental sensing triggers instant overload and drift alerts.' },
          { h: 'Open BMS & Platform Integration', p: 'Standard Modbus, BACnet, and REST API feeds integrate smoothly into existing BMS and digital-twin dashboards.' },
        ],
      },
      {
        id: 'kiosk',
        tab: 'Gov & Kiosks',
        title: 'Gov, Finance & 24/7 Self-Service Kiosks',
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
      {
        id: 'oil-mining',
        tab: 'Oil & Mining',
        title: 'Oil, Gas & Mining Operations',
        summary: 'Wide-temperature, interference-resistant telemetry and on-edge safety analytics for remote wellheads, pipelines, and mining sites.',
        image: '/images/sol-oil-mining.webp',
        imageAlt: 'Modern industrial oil and gas pipeline facility',
        challenge: 'Remote wellheads, pipeline stations, and mining zones endure harsh weather, heavy dust, and EMI where link drops delay pressure alarms and hazard response.',
        architecture: 'Fanless wide-temperature industrial routers and field I/O controllers collect pressure, temperature, flow, and gas readings while edge AI nodes monitor site safety over encrypted VPN backhaul.',
        value: 'Higher uptime across unattended remote sites, faster anomaly alerting, and fewer high-risk manual field patrols.',
        points: [
          { h: 'Rugged Remote Backhaul', p: '-40°C to +75°C fanless architecture with dual-SIM failover keeps remote oilfield and mining stations online.' },
          { h: 'Pipeline & Instrument Telemetry', p: 'RS485 and analog I/O integrate pressure, level, and gas sensors with instant threshold alerting.' },
          { h: 'On-Edge Safety Vision AI', p: 'Local edge nodes detect PPE compliance and zone intrusion without flooding cellular uplink bandwidth.' },
        ],
      },
      {
        id: 'agri-coldchain',
        tab: 'Agri & Cold Chain',
        title: 'Precision Agriculture & Cold Chain',
        summary: 'Cellular environmental sensing, automated irrigation and climate actuation, and offline-resilient telemetry for greenhouses and cold storage.',
        image: '/images/sol-agri-coldchain.webp',
        imageAlt: 'Modern controlled-environment agriculture greenhouse interior',
        challenge: 'Large greenhouses, farmland, and distributed cold rooms are difficult to wire, and undetected temperature drift or equipment faults risk crop or cold-chain spoilage.',
        architecture: 'Cellular 4G/5G industrial controllers gather temperature, humidity, CO2, and soil metrics, automate valves and fans, and cache telemetry locally through link interruptions.',
        value: 'Continuous end-to-end environmental traceability, automated climate and irrigation control, and lower spoilage risk.',
        points: [
          { h: 'Wireless Field & Cold-Room Sensing', p: 'Deploy cellular I/O terminals rapidly across greenhouses and cold rooms without costly trenching.' },
          { h: 'Automated Irrigation & Climate Control', p: 'Schedule or threshold-trigger irrigation valves, ventilation, and refrigeration alerts automatically.' },
          { h: 'Store-and-Forward Traceability', p: 'Local offline buffering guarantees zero gaps in compliance logs synced to Starway Cloud.' },
        ],
      },
    ],
  },
};
