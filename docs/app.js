/* 丝竹雅韵 · Graceful Melody v1.0.0-beta2 — Interactive Comparison, Tabs & Bilingual Controller */
(() => {
  const I18N = {
    zh: {
      pageTitle: "丝竹雅韵 · Graceful Melody v1.0.0-beta2 — 专业交响乐团谱务工作站与光学乐谱识别引擎",
      metaDesc: "丝竹雅韵 Graceful Melody v1.0.0-beta2：面向交响乐团、音乐学院与专业制谱机构的一体化桌面谱务工作站与光学乐谱识别引擎。原生融合 MuseScore 4.7.8 与 Rust 乐理校验，支持 Windows x64 与 macOS Apple Silicon，内置 10 国音乐学院术语界面。",
      ariaNav: "主导航",
      ariaLang: "界面语言切换",
      ariaProofToggle: "对比引擎切换",
      ariaRange: "拖动对比馆藏扫描原图与识别输出",
      ariaTabs: "业务场景流程切换",
      ariaKpis: "关键评测指标摘要",
      ariaLangMatrix: "10 国界面语言术语样例",
      ariaTierStrip: "GracefulOMR Pro 授权方案",
      altRaw: "莫扎特第二弦乐四重奏 K.155 馆藏劣化扫描全页原图（含倾斜、反光、咖啡渍与便利贴）",
      altPro: "GracefulOMR Pro 单次实时识别输出的四声部总谱（256/256 音符严格匹配 100.0%，含中音谱号与三连音）",
      altHomr: "内置离线 HOMR 对同一四重奏原图识别出的乐谱（红框标出 5 类明显错误：四声部错压为单行 Voice、漏 3#、凭空 6/8 与 6#、谱号乱切、三连音畸形）",
      skip: "跳至正文内容",
      brandName: "丝竹雅韵 · Graceful Melody",
      navBench: "识别评测",
      navWorkflow: "应用场景",
      navPlatform: "平台与语种",
      navDownload: "下载与授权",
      navCta: "下载 v1.0.0-beta2",
      heroTitle: "面向交响乐团与音乐出版的<br>谱务工作站与光学乐谱识别引擎",
      heroLead: "丝竹雅韵将原生 60fps 制谱环境（深度融合 MuseScore 4.7.8）、毫秒级 Rust 乐理校验、职业交响乐团分谱出版工作流与高精度光学乐谱识别（OMR）整合于同一桌面端，帮助谱务团队、指挥、首席演奏家与音乐学院将手写手稿、历史印谱及电子总谱高效转化为可登台使用的演出分谱。",
      heroPrimaryCta: "获取桌面工作站（Win / macOS）",
      heroSecondaryCta: "查看 5 项基准评测报告",
      heroSpec1: "<strong>工作站基于 GNU GPL v3.0 开源免费</strong>（含离线 HOMR 基线）",
      heroSpec2: "<strong>5 项公开与实战基准综合领先</strong>（手写多行达基线 4.57 倍）",
      heroSpec3: "<strong>Windows x64 与 macOS Apple Silicon</strong> 同源一致架构",
      heroSpec4: "<strong>10 语种音乐学院术语体系</strong>（10,800 条人工校对词条）",
      proofTitle: "四声部馆藏扫谱实测 · 莫扎特《第二弦乐四重奏》K.155",
      proofSub: "倾斜 + 咖啡渍原稿，两款引擎均完整出谱（红框标出离线 HOMR 错识处）",
      proofBtnPro: "GracefulOMR Pro",
      proofBtnHomr: "对比离线 HOMR（红框标错）",
      proofTagLeft: "馆藏劣化扫描原图",
      proofTagPro: "GracefulOMR Pro · 100% 音符还原",
      proofTagHomr: "内置离线 HOMR（红框标注 5 处错识）",
      proofFootPro: "13 小节四声部全页单次直出 · 256/256 音符严格 F1 = 100.0% · 含中音谱号、3# 调号、三连音与强弱记号",
      proofFootHomr: "同图出谱红框核验：离线 HOMR 把四声部错压成单行 Voice（13→57 小节），并出现漏 3#、幻觉 6/8 与 6#、谱号乱切及三连音畸形（F1 = 0.00%）",
      proofPillPro: "256/256 音符全对 · 0 语法错误",
      proofPillHomr: "红框 5 类错识 · 严格 F1 0.00%",
      benchTitle: "多场景光学乐谱识别（OMR）公开基准实测",
      benchLead: "以下成绩均在严格划分的未见测试集上通过统一音符级评测器测得，GracefulOMR Pro 成绩直接采自<strong>阿里云新加坡生产网关（FP8 单次实时推理，无人工修正）</strong>，与内置离线 HOMR、Audiveris、SMT 及 OEMER 在同一基准下同台对照。",
      kpi1: "经典未见乐谱 D3 严格音符 F1（编译通过率 100%，较 HOMR +5.49%）",
      kpi2: "未见手写与多行总谱相对内置基线倍率（44.81% vs 9.80%）",
      kpi3: "1890s 百年钢琴印谱 OLiMPiC 严格 F1（较 HOMR +3.07%）",
      kpi4Val: "4/4 · 0 误识",
      kpi4: "NorthStar 非乐谱负样本门禁全部通过，纯文字与空白页零虚构音符",
      benchCaption: "GracefulOMR Pro（线上生产版）与主流开源 OMR 引擎在 5 项标准与实战基准中的同台实测数据",
      thBench: "测试基准与谱面类型",
      thPro: "GracefulOMR Pro (8B)",
      thHomr: "内置离线 HOMR",
      thAudiveris: "Audiveris",
      thSmt: "SMT / OEMER",
      thVerdict: "评测表现",
      row1Sub: "60 页 · 20 部未见古典乐谱",
      row1ProMeta: "MusicXML 编译 100%（BF16 基准）",
      row1Win: "领先基线 +5.49%",
      row2Sub: "120 条未见现代手写与 2–4 行多声部谱",
      row2ProMeta: "语法 100% · Onset 55.84% · 4 行总谱 67.54%",
      row2Win: "基线 4.57×",
      row3Name: "莫扎特《第二弦乐四重奏》K.155（馆藏劣化全页）",
      row3Sub: "4 声部弦乐总谱（含中音谱号）· 倾斜 + 咖啡渍 + 反光（两引擎均出谱对照）",
      row3ProMain: "100.0%（256/256）",
      row3ProMeta: "13 小节四声部零差错还原 · 0 语法错误直出 MusicXML / PDF",
      row3Homr: "0.00%（压成单行 · 漏调/错拍/乱切谱号）",
      row3Win: "256 音符逐字全对",
      row4Sub: "30 页 1890s 历史钢琴印谱整页扫描",
      row4ProMeta: "语法 100% · Onset 87.58% · 音高集 93.94%",
      row4Win: "领先基线 +3.07%",
      row5Sub: "125 整页（含 600 DPI 档案级扫描）+ 4 项负样本",
      row5ProMeta: "历史印谱 ALS 42.11% · 手稿 HWM 4.87% · 负样本 4/4",
      row5HomrMeta: "ALS 27.22% · HWM 1.40%",
      row5Win: "综合领先 · ALS +14.89%",
      benchFootnote: "评测与能力边界说明：第 2–5 项均为新加坡线上生产网关单次实时推理实测数据（无离线多次采样）；第 1 项为严格独立未见作品集 BF16 基准。当前 v1.0.0-beta2 在古典印刷谱、百年历史扫谱与复杂倾斜污渍多声部总谱上已达到高实用准确度；对于非受限自由笔迹手写手稿（HWM），虽在节奏型、连线与声部框架上达到基线 3.48–4.57 倍领先，但单音音高仍存在误差，须通过工作站内置的像素级原稿对照校对台完成人工终审（手写音高精度将在后续版本持续专项攻关）。",
      wfTitle: "五类核心业务场景实景流程",
      wfLead: "以下界面均采自丝竹雅韵 v1.0.0-beta2 原生桌面端真实运行截图。切换标签即可查阅从纸质/电子输入、人工复核到分谱交付的完整工作流。",
      tabOmr: "1. 双引擎识谱与原稿对照",
      tabRehearsal: "2. 排练现场修订与 Rust 校验",
      tabLibrarian: "3. 乐团分谱出版与谱务台",
      tabJianpu: "4. 五线谱与简谱双向转换",
      tabPit: "5. 乐池暗夜主题与多语言协同",
      wf1CapL: "原生界面实拍 · 原稿高清对照 + 中央乐谱 + 双引擎识谱",
      wf1Title: "原稿对照与乐谱编辑同屏联动，疑点直达扫描像素坐标",
      wf1Lead: "将扫描件检视、双引擎光学识谱与人工校对统一至单一视图。导入 PDF 或拍摄原稿后，按谱面复杂度自由切换本地离线 HOMR 或云端 GracefulOMR Pro，并在同屏完成逐小节复核。",
      wf1S1T: "按页段灵活选择识别引擎",
      wf1S1D: "清晰现代印谱可直接使用内置免费离线 HOMR；手写乐谱、历史印谱及复杂多行总谱可调用 GracefulOMR Pro，支持按页码范围定向识别。",
      wf1S2T: "小节置信度热力图与像素框精准回溯",
      wf1S2D: "每条低置信度疑点（GSCORE_UNCERTAIN）均绑定原稿像素坐标框，点击即可联动跳转中央乐谱小节，支持缩放、90° 旋转纠偏与逐项确认。",
      wf1S3T: "全局统一撤销栈与出版清标",
      wf1S3D: "校对操作与制谱编辑共享全局 LIFO 撤销/重做链路；核对无误后可一键移除校对标记，直接进入分谱排版流程。",
      wf1Out: "交付产物：可编辑标准 MusicXML / .mscz 与完整校对留痕",
      wf2CapL: "原生界面实拍 · 画布选区联动 + Rust 2.0ms 乐理校验",
      wf2Title: "排练现场实时转谱号、移调与记号修订，Rust 毫秒级守住乐理合规",
      wf2Lead: "面向排练厅高频改谱需求，所有谱号转换、音程移调与弓法力度批注均在原生乐谱内存中瞬时执行，并支持完整历史撤销与即时校验。",
      wf2S1T: "画布选区、小节区间与排练号三重作用域",
      wf2S1D: "支持在乐谱画布直接框选或输入 11-14、B-D 区间，精确限定修改边界，避免误改相邻乐段。",
      wf2S2T: "亚 40ms 内存直改谱号与音程移调",
      wf2S2D: "涵盖高音、中音、次中音、低音及 8va/8vb 谱号转换、八度平移、同步调号移调以及常用弦乐弓法与力度记号快捷落谱。",
      wf2S3T: "内置 Rust 校验引擎与排练号快跳",
      wf2S3D: "symscore_rs 在约 2 毫秒内扫描整部总谱的时值溢缺、调号冲突与结构异常，并支持排练号 [A]–[I] 一键定位。",
      wf2Out: "交付产物：经乐理校验的排练定稿与畸形 .mxl 自动容错修复",
      wf3CapL: "原生界面实拍 · 总分谱拆合与职业交响乐团谱务台",
      wf3Title: "内建职业乐团谱务套件，覆盖大型编制分谱出版全流程",
      wf3Lead: "将职业交响乐团谱务部在演出季中反复执行的高风险出版工序系统化，减少人工逐份排版带来的翻谱失误与版本错漏。",
      wf3S1T: "速度感知偶页翻谱与镜像双面装订留白",
      wf3S1D: "结合 BPM 与拍号自动计算可翻谱休止窗口，优先在奇数页底安排翻页，并支持 A4 / B4 / 9×12 英寸交响开本镜像骑马钉装订边距。",
      wf3S2T: "历史移调管、无调号铜管与跨音区提示音",
      wf3S2D: "在 ≥8 小节长休止进入前自动写入 70% 移调提示音并按需切换提示谱号，同时支持无固定音高打击乐的高音引导提示。",
      wf3S3T: "首席弓法传递、Divisi 拆合、Vi-de 删节与勘误比对",
      wf3S3D: "一键向同声部分谱广播弦乐首席弓法，支持 div. / a 2 往返拆合、总分谱实音勘误对比及全套分谱 PDF / .mscz 批量导出。",
      wf3Out: "交付产物：可直接送印的双面分谱册 PDF 与标准交响顺序指挥总谱",
      wf4CapL: "原生界面实拍 · 首调与固定调多声部简谱双向互转",
      wf4Title: "适配民族管弦乐团、合唱团与教学场景的五线谱 ↔ 简谱互转",
      wf4Lead: "同一份乐谱即可同步服务西洋管弦与简谱使用习惯：由五线谱直接生成规范简谱并导出高清矢量 PDF，亦支持修订简谱草稿反转为五线谱继续编配。",
      wf4S1T: "首调与固定调双模式实时渲染",
      wf4S1D: "准确保留调号、临时升降号、高低音点、复附点、连线与多声部纵向对齐，并提供放大灯箱预览核对。",
      wf4S2T: "简谱文本编辑反向生成标准五线谱",
      wf4S2D: "可在右侧草稿区直接调整或粘贴简谱记谱，一键回写为标准五线谱载入中央画布，继续使用移调、分谱与播放能力。",
      wf4S3T: "A4 纯矢量出版级简谱 PDF 导出",
      wf4S3D: "纯矢量字体与减时线绘制，任意倍率缩放及双面印刷均保持锐利清晰。",
      wf4Out: "交付产物：印刷级 A4 矢量简谱 PDF 与可编辑标准五线谱工程",
      wf5CapL: "原生界面实拍 · 乐池低眩光暗夜主题 + 10 语种免重启切换",
      wf5Title: "低眩光乐池暗夜主题与 10 语种免重启实时切换",
      wf5Lead: "兼顾日间桌面校谱与乐池/后台暗光排练环境，并支持跨国乐团与国际巡演团队在不中断当前编辑的前提下即时切换母语界面。",
      wf5S1T: "浅色原典纸面与暗夜舞台双主题",
      wf5S1D: "暗色边框与面板有效降低乐池与后台杂散眩光，同时维持乐谱纸面高对比可读性。",
      wf5S2T: "10 语种免重启热切换并同步系统菜单",
      wf5S2D: "标题栏下拉切换后，全部侧栏面板、对话框、工具提示与系统原生菜单栏及底层 MuseScore 语言包即刻联动更新。",
      wf5S3T: "异常退出快照恢复与一键诊断",
      wf5S3D: "内置自动保存恢复横幅、异常转储机制与诊断日志打包导出，保障演出前夕关键编辑的连续性。",
      wf5Out: "交付产物：适应多语言国际乐团与全天候排练现场的高可靠桌面工作站",
      platTitle: "Windows 与 macOS 同源原生构建，10 语种音乐学院专业术语体系",
      platLead: "两个桌面平台基于同一套 C++20/Qt6/Rust/Python 工程同源编译，确保跨平台团队在功能逻辑、界面结构与输入输出规范上保持一致；全部 1,079 组界面词条均对照各国音乐学院规范译名逐词校对。",
      archTitle: "双平台同源技术架构（Win x64 · macOS Apple Silicon）",
      archDesc: "在遵循各系统操作习惯（如 Ctrl / Cmd 快捷键及 macOS 顶部原生菜单栏）的同时，功能模块、谱务算法、文件格式兼容与识谱工作流在双平台严格对齐。",
      sp1K: "原生制谱内核",
      sp1V: "C++20 / Qt 6.10.2 原生 60fps 深度融合 MuseScore 4.7.8 制谱与音频播放内核，无需用户另行安装 MuseScore。",
      sp2K: "校验与谱务层",
      sp2V: "内置 Rust（symscore_rs）原生二进制库负责毫秒级乐理与图像校验，并内嵌独立 Python 谱务处理引擎。",
      sp3K: "自包含交付包",
      sp3V: "Windows 提供免环境单包安装器（.exe）；macOS 提供 Apple Silicon (arm64) 原生包体（.app / .dmg），开箱即用。",
      sp4K: "数据目录规范",
      sp4V: "Windows 遵循 AppData 规范，macOS 遵循 ~/Library/Application Support/GracefulMelody，支持隔离配置与崩溃恢复。",
      sp5K: "输入输出格式",
      sp5V: "支持 .mscz / .musicxml / .mxl / PDF / PNG / JPG 输入，导出双面分谱 PDF、矢量简谱 PDF、标准 MusicXML、.mscz 与音频。",
      archCap: "同源桌面工作区实拍：左侧六栏导航、中央双页乐谱画布与右侧谱务工作台在 Windows 与 macOS 保持统一布局。",
      i18nTitle: "10 语种音乐学院术语库（10,790 条校对词条）",
      i18nDesc: "依据德、法、意、英、日、韩、俄、西及简繁中文音乐学院与交响乐团通用规范审校，确保总谱、分谱、提示音、移调及弓法等专业概念准确贴合当地职业习惯。",
      i18nCap: "实时语言切换实拍：标题栏下拉即可免重启切换 10 种界面语言，侧栏控件与底层原生菜单同步刷新。",
      dlTitle: "清晰的开源与云端服务边界",
      dlLead: "桌面谱务工作站全部核心功能遵循 GNU GPL v3.0 协议永久免费开源；涉及云端 GPU 算力支出的 GracefulOMR Pro 作为独立托管识别引擎按需提供，并向每台设备提供免费试识额度。",
      edFreeTitle: "丝竹雅韵桌面工作站 v1.0.0-beta2",
      edFreeBadge: "GNU GPL v3.0 · 免费开源",
      edFreeDesc: "全部制谱、谱务排版、简谱互转与基础光学识谱均可完全离线运行，无功能限制、无水印、无商业弹窗。",
      edFree1: "完整 60fps 融合 MuseScore 4.7.8 制谱核心、原生 VST3 宿主插件及内置 MS Basic + FluidR3Mono GM 音色库",
      edFree2: "完整交响乐团谱务台（分谱拆合、偶页翻谱、双面留白、提示音、弓法传递、勘误比对）",
      edFree3: "多声部五线谱 ↔ 简谱双向转换、A4 矢量 PDF 导出与 Rust 毫秒级校验",
      edFree4: "内置免费离线 HOMR 基础识谱、原稿像素对照校对台与 10 国语言界面",
      edFree5: "每台安装设备默认附赠 3 次 GracefulOMR Pro 云端试识（单次最高 10 页）",
      btnWinDl: "下载 Windows x64 安装包",
      btnMacDl: "下载 macOS (.dmg)",
      edFreeNote: "公开源码、双平台安装包与 SHA-256 校验值均发布于 GitHub（swy2018/graceful-melody）。",
      edProTitle: "GracefulOMR Pro 云端识别服务",
      edProBadge: "独立云端引擎 · 3 次免费试用",
      edProDesc: "面向手写乐谱、历史扫描印本与多行复杂总谱的 8B 视觉-几何融合识谱引擎，部署于阿里云新加坡弹性节点，支持中国大陆及海外乐团稳定直连。",
      tierDay: "天卡（临时应急）",
      tierDayNote: "24 小时不限页数",
      tierMonth: "月卡（演出季推荐）",
      tierMonthNote: "自动发码 · 即买即用",
      tierYear: "年卡（机构常备）",
      tierYearNote: "支持最多 2 台设备",
      edPro1: "5 项标准及实战基准综合领先内置基线（手写多行 4.57×、历史钢琴印谱 82.52%、老印谱 ALS +14.89%）",
      edPro2: "支持最高 45MP（600 DPI 档案级扫描）直接识别，自动生成小节置信度热力图与像素级疑点锚点",
      edPro3: "工作站内粘贴爱发电激活码即可启用，无需注册额外云端账号",
      btnAfdian: "前往爱发电获取激活码",
      edProPrivacy: "数据安全与零留存承诺：云端仅处理用户主动勾选的乐谱页面，返回 MusicXML 后立即销毁内存与临时图像，不存储任何未出版乐谱，亦不用于模型训练。",
      footerTitle: "丝竹雅韵 · Graceful Melody v1.0.0-beta2 · 苏晚颜软件工作室出品",
      footerP1: "作者：Wanyan Su（苏晚颜软件工作室）。桌面谱务工作站依据 GNU GPL v3.0 协议开源，深度融合 MuseScore 4.7.8 制谱引擎；GracefulOMR Pro 为独立托管闭源云端识谱服务，通过公开 HTTP 协议与工作站解耦通信。",
      footerP2: "名称“丝竹雅韵”源自《燕云十六声》（Where Winds Meet）中的乐谱演奏与曲谱雅集玩法。",
      footerRel: "版本发布",
      footerAfdian: "爱发电授权",
      faqTitle: "常见问题",
      faqLead: "关于开源协议、OMR 乐谱识别边界、跨平台支持与未出版乐谱隐私保护的简明说明。",
      faqQ1: "丝竹雅韵（Graceful Melody）是免费的吗？",
      faqA1: "桌面谱务工作站遵循 GNU GPL v3.0 协议永久免费开源，包含融合 MuseScore 4.7.8 制谱核心、交响乐团谱务台、五线谱 ↔ 简谱互转、Rust 校验与内置离线 HOMR 基础识谱。可选的云端 GracefulOMR Pro 引擎每台设备附赠 3 次免费试识。",
      faqQ2: "它与 HOMR、Audiveris 等其他 OMR 乐谱识别软件有什么区别？",
      faqA2: "GracefulOMR Pro 在 5 项标准与实战基准上综合领先开源基线：D3 古典印谱达 97.41%（较 HOMR +5.49%），未见手写与多行总谱达基线 4.57 倍，莫扎特 K.155 馆藏倾斜四重奏实现 256/256 音符全对，非乐谱负样本 4/4 零误识。",
      faqQ3: "支持哪些系统与乐谱输入输出格式？",
      faqA3: "同时提供 Windows x64（.exe）与 macOS Apple Silicon（.dmg）自包含安装包，无需另装 MuseScore 或 Python。支持 PDF、PNG、JPG、.mscz、.musicxml、.mxl 输入，导出标准 MusicXML、.mscz、双面分谱册 PDF 与 A4 矢量简谱 PDF。",
      faqQ4: "上传乐谱到 GracefulOMR Pro 云端识别会泄密吗？",
      faqA4: "不会。云端仅处理用户主动勾选的页面，返回 MusicXML 后立即销毁内存与临时图像，绝不存储任何未出版乐谱，也不用于模型训练。常规制谱、谱务排版与离线 HOMR 识谱均在本地完成。",
      colLabels: {
        2: "GracefulOMR Pro (8B)",
        3: "内置离线 HOMR",
        4: "Audiveris",
        5: "SMT / OEMER",
        6: "评测表现",
      },
    },
    en: {
      pageTitle: "Graceful Melody v1.0.0-beta2 — Orchestral Score Preparation Workstation & OMR Engine",
      metaDesc: "Graceful Melody v1.0.0-beta2: Unified orchestral score preparation workstation and optical music recognition engine for symphony orchestras, conservatories, and music publishers on Windows x64 and macOS Apple Silicon in 10 conservatory languages.",
      ariaNav: "Main navigation",
      ariaLang: "Interface language switcher",
      ariaProofToggle: "Comparison engine toggle",
      ariaRange: "Drag to compare raw handwritten scan with OMR transcription",
      ariaTabs: "Orchestral workflow scenarios",
      ariaKpis: "Benchmark highlights",
      ariaLangMatrix: "10-language conservatory terminology specimens",
      ariaTierStrip: "GracefulOMR Pro licensing tiers",
      altRaw: "Archival degraded scan of Mozart String Quartet No. 2 K.155 (4-part score with tilt, glare, coffee stain, and sticky note)",
      altPro: "Single-pass live GracefulOMR Pro transcription matching 256/256 notes (100.0% strict F1) across Violin I, Violin II, Alto-clef Viola, and Cello",
      altHomr: "Built-in offline HOMR rendered output with 5 red-boxed recognition errors: 4 parts collapsed into 1 Voice line, missing 3# key signature, hallucinated 6/8 meter & 6#, chaotic clef flips, and broken triplets",
      skip: "Skip to main content",
      brandName: "Graceful Melody · 丝竹雅韵",
      navBench: "Benchmarks",
      navWorkflow: "Workflows",
      navPlatform: "Platforms & Locales",
      navDownload: "Download & Licensing",
      navCta: "Download v1.0.0-beta2",
      heroTitle: "Orchestral Score Preparation Workstation<br>&amp; Optical Music Recognition Engine",
      heroLead: "Graceful Melody unites a native 60fps engraving workspace (integrating MuseScore 4.7.8), millisecond Rust score validation, concert-grade orchestral part publishing, and multimodal optical music recognition (OMR)—helping symphony libraries, conductors, principals, and conservatories turn manuscripts, archival prints, and digital scores into performance-ready parts.",
      heroPrimaryCta: "Download Workstation (Win / macOS)",
      heroSecondaryCta: "Review 5-Benchmark Report",
      heroSpec1: "<strong>Open-Source GNU GPL v3.0 Workstation</strong> (includes offline HOMR)",
      heroSpec2: "<strong>Leads Baseline Across All 5 Benchmarks</strong> (4.57× on handwritten multi-staff)",
      heroSpec3: "<strong>Windows x64 &amp; macOS Apple Silicon</strong> unified native build",
      heroSpec4: "<strong>10 Conservatory-Proofread Languages</strong> (10,800 curated strings)",
      proofTitle: "4-Part Archival Quartet Evaluation · Mozart String Quartet K.155",
      proofSub: "Both engines render full scores without crashing — red boxes mark HOMR’s real recognition errors",
      proofBtnPro: "GracefulOMR Pro",
      proofBtnHomr: "Compare Offline HOMR (Red Boxes)",
      proofTagLeft: "Degraded Archival Scan",
      proofTagPro: "GracefulOMR Pro · 100.0% Note F1",
      proofTagHomr: "Offline HOMR (5 Errors Circled)",
      proofFootPro: "13-bar 4-part recovery · 256/256 notes exact (100.0% strict F1) · Alto clef, 3# key, triplets & dynamics intact",
      proofFootHomr: "Red-boxed baseline audit: offline HOMR collapses 4 parts into 1 Voice line (13→57 bars), drops 3#, hallucinates 6/8 & 6#, and scrambles clefs (0.00% F1)",
      proofPillPro: "256/256 Notes Exact · 0 Syntax Errors",
      proofPillHomr: "5 Circled Error Types · 0.00% F1",
      benchTitle: "Empirical OMR Evaluation Across Five Benchmark Suites",
      benchLead: "All results below were measured on strictly disjoint validation sets using the same note-level evaluator. GracefulOMR Pro figures come directly from our <strong>production Alibaba Cloud Singapore gateway (single-pass real-time FP8, zero manual edits)</strong> alongside built-in offline HOMR, Audiveris, SMT, and OEMER.",
      kpi1: "D3 unseen classical pages strict note F1 (100% compile, +5.49% vs. HOMR)",
      kpi2: "Accuracy ratio over built-in baseline on handwritten & multi-staff systems (44.81% vs. 9.80%)",
      kpi3: "1890s OLiMPiC full-page piano scans strict F1 (+3.07% vs. HOMR)",
      kpi4Val: "4/4 · 0 False Notes",
      kpi4: "NorthStar non-music negative-control gate 100% pass with zero hallucinated notes",
      benchCaption: "Side-by-Side Evaluation of GracefulOMR Pro (Production) and Open-Source OMR Baselines Across Five Suites",
      thBench: "Benchmark & Material",
      thPro: "GracefulOMR Pro (8B)",
      thHomr: "Offline HOMR",
      thAudiveris: "Audiveris",
      thSmt: "SMT / OEMER",
      thVerdict: "Summary",
      row1Sub: "60 pages · 20 unseen classical works",
      row1ProMeta: "100% MusicXML compile (BF16 baseline)",
      row1Win: "+5.49% vs. Baseline",
      row2Sub: "120 unseen modern handwritten & 2–4 staff systems",
      row2ProMeta: "100% syntax · 55.84% onset · 67.54% on 4-staff",
      row2Win: "4.57× Baseline",
      row3Name: "Mozart String Quartet K.155 (Archival ALS Full Page)",
      row3Sub: "4-part string quartet (incl. Alto clef) · tilt + coffee stain + glare (both engines render)",
      row3ProMain: "100.0% (256/256)",
      row3ProMeta: "13 bars, 4 staves exact · 0 syntax errors straight to MusicXML / PDF",
      row3Homr: "0.00% (1 staff · wrong key/meter/clefs)",
      row3Win: "256/256 Notes Exact",
      row4Sub: "30 full-page 1890s historical piano scans",
      row4ProMeta: "100% syntax · 87.58% onset · 93.94% pitch set",
      row4Win: "+3.07% vs. Baseline",
      row5Sub: "125 full pages (incl. 600 DPI archival) + 4 negative controls",
      row5ProMeta: "Archival ALS 42.11% · HWM 4.87% · NC-Gate 4/4",
      row5HomrMeta: "ALS 27.22% · HWM 1.40%",
      row5Win: "Overall Lead · ALS +14.89%",
      benchFootnote: "Methodology & Current Scope: Rows 2–5 reflect single-pass live HTTP 200 inference on the Singapore production gateway (no offline resampling); Row 1 is the disjoint BF16 checkpoint benchmark. In v1.0.0-beta2, printed scores, 1890s scans, and degraded multi-part scores achieve high practical note accuracy; on unconstrained wild handwritten manuscripts (HWM), GracefulOMR Pro leads the offline baseline by 3.48–4.57× on rhythm and structure, while note-level pitch still requires verification in the built-in pixel-grounded proofreader and remains a primary focus for upcoming releases.",
      wfTitle: "Five Core Orchestral Workflows in Production",
      wfLead: "Every image below is captured directly from the native Graceful Melody v1.0.0-beta2 desktop application. Select a tab to inspect each workflow from source intake to concert-ready delivery.",
      tabOmr: "1. Dual-Engine OMR & Scan Sync",
      tabRehearsal: "2. Rehearsal Edits & Rust Validation",
      tabLibrarian: "3. Orchestral Librarian & Publishing",
      tabJianpu: "4. Bidirectional Staff ↔ Jianpu",
      tabPit: "5. Pit Dark Mode & Multilingual UI",
      wf1CapL: "Native desktop capture · Side-by-side scan compare & dual-engine OMR",
      wf1Title: "Unified scan comparison and score editing with pixel-grounded callouts",
      wf1Lead: "Consolidate PDF inspection, dual-engine OMR, and editorial proofreading in a single window. Select offline HOMR or cloud GracefulOMR Pro by page complexity and verify uncertain passages directly against the source scan.",
      wf1S1T: "Engine & page-range selection per score",
      wf1S1D: "Use built-in offline HOMR for crisp modern prints, or invoke GracefulOMR Pro for manuscripts, archival prints, and multi-staff scores with selective page ranges.",
      wf1S2T: "Confidence heatmap & source pixel boxes",
      wf1S2D: "Each GSCORE_UNCERTAIN marker highlights its exact bounding region on the original scan and synchronizes the notation canvas to that measure with zoom and 90° rotation.",
      wf1S3T: "Unified global undo stack & stage-ready clearance",
      wf1S3D: "Proofreading actions share a global LIFO undo/redo stack with notation edits; clear reviewed markers in one action before entering part extraction.",
      wf1Out: "Deliverable: Standard editable MusicXML / .mscz with audited review trail",
      wf2CapL: "Native desktop capture · Selection-scoped edits & 2.0ms Rust validation",
      wf2Title: "In-rehearsal clef changes, transposition & markings backed by 2ms Rust checks",
      wf2Lead: "Designed for live rehearsal adjustments: clef conversions, transpositions, and bowing/dynamic annotations apply in-memory with immediate native undo and structural verification.",
      wf2S1T: "Canvas selection, bar range & rehearsal-mark scoping",
      wf2S1D: "Drag directly on the score or enter ranges such as 11-14 or B-D to isolate edits strictly within target staves and measure boundaries.",
      wf2S2T: "Sub-40ms clef conversion & interval transposition",
      wf2S2D: "Convert Treble, Alto, Tenor, Bass, and 8va/8vb clefs, shift octaves, transpose with key synchronization, and apply standard orchestral bowings and dynamics.",
      wf2S3T: "Native Rust validator & rehearsal navigation",
      wf2S3D: "symscore_rs checks measure durations, key consistency, and score integrity in ~2 ms, paired with one-click rehearsal mark jump controls [A]–[I].",
      wf2Out: "Deliverable: Validated rehearsal edition + automatic malformed .mxl recovery",
      wf3CapL: "Native desktop capture · Score splitting & orchestral librarian desk",
      wf3Title: "Built-in orchestral librarian suite for large-ensemble part publishing",
      wf3Lead: "Systematizes high-risk publishing tasks routinely performed by symphony music libraries, reducing page-turn errors and part-to-score discrepancies across full ensembles.",
      wf3S1T: "Tempo-aware Verso page turns & mirrored duplex gutters",
      wf3S1D: "Calculates rest durations from BPM and meter to position page turns at odd-page bottoms, with mirrored saddle-stitch margins for A4, B4, and 9×12″ concert stock.",
      wf3S2T: "Historical crooks, keyless brass & pitched cue clefs",
      wf3S2D: "Inserts transposed 70% cue notes ahead of ≥8-bar multirests with automatic clef switches, plus pitched entry cues for unpitched percussion.",
      wf3S3T: "Bowing propagation, Divisi/a 2, Vi-de cuts & errata diff",
      wf3S3D: "Propagates principal string bowings across section parts, handles div. / a 2 round-trips, diffs parts against full scores, and batch-exports PDF and .mscz sets.",
      wf3Out: "Deliverable: Press-ready duplex orchestral part books (PDF) & standard-order full score",
      wf4CapL: "Native desktop capture · Movable/Fixed-Do polyphonic Staff ↔ Jianpu",
      wf4Title: "Bidirectional polyphonic Staff ↔ Jianpu for ensembles & education",
      wf4Lead: "Serve both Western staff and numbered-notation workflows from one source score: generate movable-Do or fixed-Do Jianpu with vector PDF export, or round-trip Jianpu drafts back to staff notation.",
      wf4S1T: "Movable-Do & Fixed-Do polyphonic rendering",
      wf4S1D: "Preserves key signatures, accidentals, octave dots, dotted rhythms, ties, and multi-voice alignment with an integrated zoomable preview.",
      wf4S2T: "Editable Jianpu draft to standard 5-line staff",
      wf4S2D: "Edit or paste Jianpu text in the draft pane and convert directly into standard staff notation on the central canvas for full editing and playback.",
      wf4S3T: "Publication-grade A4 vector Jianpu PDF",
      wf4S3D: "Pure vector typography and beam underlines remain sharp at any display magnification or commercial print resolution.",
      wf4Out: "Deliverable: Press-ready A4 vector Jianpu PDF & editable standard staff score",
      wf5CapL: "Native desktop capture · Low-glare Pit Dark theme & 10-language switcher",
      wf5Title: "Low-glare orchestra pit theme & zero-restart 10-language collaboration",
      wf5Lead: "Supports both daytime library preparation and dimly lit orchestra pits, enabling international touring ensembles to switch interface languages live without closing open scores.",
      wf5S1T: "Warm Urtext Light & Pit Dark studio themes",
      wf5S1D: "Dark chrome minimizes backstage glare during rehearsals while preserving clear contrast across the score canvas.",
      wf5S2T: "Zero-restart 10-language hot switching",
      wf5S2D: "Panels, dialogs, tooltips, and native OS menu bars update instantaneously alongside official MuseScore locale packs.",
      wf5S3T: "Crash-safe autosave recovery & diagnostics",
      wf5S3D: "Built-in recovery banner, crash minidump handling, and one-click diagnostic packaging safeguard concert-week edits.",
      wf5Out: "Deliverable: Dependable multilingual desktop workstation for touring & resident ensembles",
      platTitle: "Unified Windows & macOS Native Architecture + 10 Conservatory Languages",
      platLead: "Both desktop platforms compile from the same C++20/Qt6/Rust/Python codebase for consistent behavior, layouts, and I/O fidelity. All 1,079 UI entries (10,790 strings) are proofread against conservatory terminology.",
      archTitle: "Cross-Platform Native Stack (Win x64 · macOS Apple Silicon)",
      archDesc: "Respects native OS conventions (Ctrl/Cmd shortcuts and macOS global menu bar) while keeping every feature module, librarian algorithm, file format, and OMR workflow consistent across platforms.",
      sp1K: "Notation Core",
      sp1V: "60fps C++20 / Qt 6.10.2 deeply integrated with MuseScore 4.7.8 engraving and playback—no separate MuseScore installation required.",
      sp2K: "Validation & Logic",
      sp2V: "Native Rust binary (symscore_rs) for ~2ms theory and image validation paired with an embedded self-contained Python librarian engine.",
      sp3K: "Self-Contained Kits",
      sp3V: "Zero-setup Windows x64 installer (.exe) and native macOS Apple Silicon bundle (.app / .dmg) ready out of the box.",
      sp4K: "OS Data Hygiene",
      sp4V: "Standard AppData on Windows and ~/Library/Application Support/GracefulMelody on macOS, with isolated profiles and crash recovery.",
      sp5K: "Complete I/O",
      sp5V: "Inputs: .mscz, .musicxml, .mxl, PDF, PNG, JPG. Outputs: duplex part PDFs, vector Jianpu PDF, MusicXML, .mscz, and audio.",
      archCap: "Unified native workspace: 6-tab left rail, central dual-page score canvas, and right librarian dock stay consistent across Windows and macOS.",
      i18nTitle: "10-Language Conservatory Glossary (10,790 Proofread Strings)",
      i18nDesc: "Reviewed against conservatory and orchestral conventions across German, French, Italian, English, Japanese, Korean, Russian, Spanish, and Simplified/Traditional Chinese.",
      i18nCap: "Zero-restart English switch captured live from the workstation—side panels and native OS menus refresh in sync.",
      dlTitle: "Transparent Open-Source & Cloud Engine Boundaries",
      dlLead: "The complete desktop score workstation is permanently free and open source under GNU GPL v3.0. GracefulOMR Pro is offered as an optional independent cloud GPU service with complimentary device trials.",
      edFreeTitle: "Graceful Melody Workstation v1.0.0-beta2",
      edFreeBadge: "GNU GPL v3.0 · Free & Open Source",
      edFreeDesc: "Runs 100% offline for engraving, orchestral publishing, Staff ↔ Jianpu conversion, and baseline OMR—with zero feature locks, watermarks, or promotional popups.",
      edFree1: "Full 60fps integrated MuseScore 4.7.8 engraving, native VST3 3.7.12 plugin host, and built-in MS Basic + FluidR3Mono GM SoundFonts",
      edFree2: "Complete orchestral librarian suite (part split/merge, Verso turns, duplex gutters, cue clefs, bowing propagation, errata diff)",
      edFree3: "Bidirectional polyphonic Staff ↔ Jianpu, A4 vector PDF export, and ~2ms Rust validation",
      edFree4: "Built-in offline HOMR baseline, pixel-grounded scan proofreader, and 10 conservatory languages",
      edFree5: "Every installed device includes 3 complimentary GracefulOMR Pro cloud trials (up to 10 pages each)",
      btnWinDl: "Download Windows x64 Installer",
      btnMacDl: "Download macOS (.dmg)",
      edFreeNote: "Source code, installers, and SHA-256 checksums published on GitHub (swy2018/graceful-melody).",
      edProTitle: "GracefulOMR Pro Cloud Recognition Service",
      edProBadge: "Independent Cloud · 3 Free Trials",
      edProDesc: "Proprietary 8B vision-geometry OMR engine designed for handwritten scores, historical scans, and multi-staff works—hosted on Alibaba Cloud Singapore for reliable regional and global access.",
      tierDay: "Day Pass (Urgent Project)",
      tierDayNote: "24h unlimited pages",
      tierMonth: "Month Pass (Season)",
      tierMonthNote: "Instant activation code",
      tierYear: "Year Pass (Institution)",
      tierYearNote: "Up to 2 devices",
      edPro1: "Outperforms built-in baseline across all 5 suites (4.57× handwritten multi-staff, 82.52% OLiMPiC, +14.89% archival ALS)",
      edPro2: "Accepts up to 45MP (600 DPI archival scans) directly, returning per-bar confidence heatmaps and scan-pixel review markers",
      edPro3: "Activate inside the workstation with an Afdian key—no mandatory cloud account required",
      btnAfdian: "Get Activation Code on Afdian",
      edProPrivacy: "Zero-Retention Data Commitment: Only user-selected pages are transmitted; images and buffers are purged immediately after returning MusicXML and are never stored or used for training.",
      footerTitle: "Graceful Melody · 丝竹雅韵 v1.0.0-beta2 · Wanyan Su Software Studio",
      footerP1: "Created by Wanyan Su (Wanyan Su Software Studio). The desktop workstation is open-source under GNU GPL v3.0 (integrating MuseScore 4.7.8); GracefulOMR Pro is an independent proprietary cloud OMR service connected via the documented HTTP protocol.",
      footerP2: "The Chinese name “丝竹雅韵” originates from the music performance and score collection feature in Where Winds Meet (《燕云十六声》).",
      footerRel: "Releases",
      footerAfdian: "Afdian Licensing",
      faqTitle: "Frequently Asked Questions",
      faqLead: "Clear answers on licensing, OMR accuracy scope, cross-platform builds, and zero-retention score privacy.",
      faqQ1: "Is Graceful Melody free to use?",
      faqA1: "Yes. The desktop orchestral workstation is permanently free and open source under GNU GPL v3.0, including MuseScore 4.7.8 engraving, the full orchestral librarian suite, Staff ↔ Jianpu conversion, ~2 ms Rust validation, and built-in offline HOMR. Every device also receives 3 complimentary GracefulOMR Pro cloud trials.",
      faqQ2: "How does GracefulOMR Pro compare to HOMR and Audiveris?",
      faqA2: "Across 5 disjoint benchmarks, GracefulOMR Pro leads open-source baselines: 97.41% strict F1 on D3 classical prints (+5.49% vs. HOMR), 4.57× on unseen handwritten & multi-staff systems, 256/256 exact notes on the coffee-stained Mozart K. 155 quartet scan, and 4/4 zero false notes on non-music controls.",
      faqQ3: "Which platforms and file formats are supported?",
      faqA3: "Self-contained installers are provided for Windows x64 (.exe) and macOS Apple Silicon (.dmg) with no separate MuseScore or Python setup. Inputs include PDF, PNG, JPG, .mscz, .musicxml, and .mxl; outputs include MusicXML, .mscz, duplex orchestral part PDFs, and A4 vector Jianpu PDFs.",
      faqQ4: "Are unpublished orchestral scores stored on the cloud?",
      faqA4: "No. Only user-selected pages are transmitted for GracefulOMR Pro recognition, and all images and buffers are purged immediately after returning MusicXML — never stored or used for training. Engraving, librarian tasks, and offline HOMR run 100% locally.",
      colLabels: {
        2: "GracefulOMR Pro (8B)",
        3: "Offline HOMR",
        4: "Audiveris",
        5: "SMT / OEMER",
        6: "Summary",
      },
    },
  };

  const ASSET_BASE = document.documentElement.dataset.assetBase || "assets/";
  let currentLang = document.documentElement.dataset.staticLang === "en" ? "en" : "zh";
  let currentProofEngine = "pro";

  const stage = document.getElementById("compareStage");
  const rawImg = document.getElementById("compareRawImg");
  const afterImg = document.getElementById("compareAfterImg");
  const rangeInput = document.getElementById("compareRange");
  const btnPro = document.getElementById("btnProofPro");
  const btnHomr = document.getElementById("btnProofHomr");
  const tagRight = document.getElementById("proofTagRight");
  const footText = document.getElementById("proofFootText");
  const verdictPill = document.getElementById("proofVerdictPill");
  const benchTable = document.getElementById("benchTable");

  function setSplit(pct) {
    const clamped = Math.max(6, Math.min(94, Number(pct) || 50));
    if (stage) stage.style.setProperty("--split", `${clamped}%`);
    if (rangeInput && Number(rangeInput.value) !== clamped) {
      rangeInput.value = String(clamped);
    }
  }

  function updateProofCopy() {
    const dict = I18N[currentLang];
    const isHomr = currentProofEngine === "homr";
    if (stage) stage.dataset.engine = currentProofEngine;
    if (rawImg) rawImg.alt = dict.altRaw;
    if (afterImg) {
      afterImg.src = isHomr
        ? (currentLang === "en" ? `${ASSET_BASE}hero-mozart-homr-en.webp` : `${ASSET_BASE}hero-mozart-homr.webp`)
        : `${ASSET_BASE}hero-mozart-pro.webp`;
      afterImg.alt = isHomr ? dict.altHomr : dict.altPro;
    }
    if (btnPro) btnPro.setAttribute("aria-pressed", String(!isHomr));
    if (btnHomr) btnHomr.setAttribute("aria-pressed", String(isHomr));
    if (tagRight) tagRight.textContent = isHomr ? dict.proofTagHomr : dict.proofTagPro;
    if (footText) footText.textContent = isHomr ? dict.proofFootHomr : dict.proofFootPro;
    if (verdictPill) {
      verdictPill.textContent = isHomr ? dict.proofPillHomr : dict.proofPillPro;
      verdictPill.classList.toggle("is-homr", isHomr);
    }
  }

  if (rangeInput) {
    rangeInput.addEventListener("input", (e) => setSplit(e.target.value));
  }
  if (btnPro) {
    btnPro.addEventListener("click", () => {
      currentProofEngine = "pro";
      updateProofCopy();
    });
  }
  if (btnHomr) {
    btnHomr.addEventListener("click", () => {
      currentProofEngine = "homr";
      updateProofCopy();
    });
  }

  /* ── Accessible Workflow Tabs ── */
  const tabs = Array.from(document.querySelectorAll('.wf-tab[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('.wf-panel[role="tabpanel"]'));

  function selectTab(targetTab, shouldFocus = false) {
    const panelId = targetTab.dataset.panel;
    for (const tab of tabs) {
      const selected = tab === targetTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.setAttribute("tabindex", selected ? "0" : "-1");
      tab.toggleAttribute("focusgroupstart", selected);
    }
    for (const panel of panels) {
      const active = panel.id === panelId;
      if (active) {
        panel.removeAttribute("hidden");
        panel.setAttribute("tabindex", "0");
      } else {
        panel.setAttribute("hidden", "until-found");
        panel.removeAttribute("tabindex");
      }
    }
    targetTab.scrollIntoView({ block: "nearest", inline: "nearest" });
    if (shouldFocus) targetTab.focus();
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        selectTab(tabs[(idx + 1) % tabs.length], true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        selectTab(tabs[(idx - 1 + tabs.length) % tabs.length], true);
      } else if (e.key === "Home") {
        e.preventDefault();
        selectTab(tabs[0], true);
      } else if (e.key === "End") {
        e.preventDefault();
        selectTab(tabs[tabs.length - 1], true);
      }
    });
  });

  panels.forEach((panel) => {
    panel.addEventListener("beforematch", () => {
      const owner = tabs.find((t) => t.dataset.panel === panel.id);
      if (owner) selectTab(owner);
    });
  });

  /* ── Bilingual Controller (zh-CN / en) ── */
  const HTML_KEYS = new Set(["heroTitle", "heroSpec1", "heroSpec2", "heroSpec3", "heroSpec4", "benchLead"]);
  const langButtons = Array.from(document.querySelectorAll(".lang-btn"));

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
    document.title = dict.pageTitle;
    const metaDesc = document.getElementById("metaDesc");
    if (metaDesc && dict.metaDesc) metaDesc.setAttribute("content", dict.metaDesc);
    const ariaMap = [
      ["mainNav", "ariaNav"],
      ["langSwitchGroup", "ariaLang"],
      ["proofToggleGroup", "ariaProofToggle"],
      ["compareRange", "ariaRange"],
      ["wfTablist", "ariaTabs"],
      ["benchKpiStrip", "ariaKpis"],
      ["langMatrix", "ariaLangMatrix"],
      ["proTierStrip", "ariaTierStrip"],
    ];
    ariaMap.forEach(([id, key]) => {
      const node = document.getElementById(id);
      if (node && dict[key]) node.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!(key in dict)) return;
      if (HTML_KEYS.has(key)) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    if (benchTable && dict.colLabels) {
      Object.entries(dict.colLabels).forEach(([colIdx, label]) => {
        benchTable.style.setProperty(`--col-${colIdx}`, `"${label}"`);
      });
    }

    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
    });

    updateProofCopy();
    try {
      localStorage.setItem("gm_site_lang", currentLang);
    } catch (_) {
      /* ignore storage restrictions */
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (btn.tagName === "A") return; // Let static / <-> /en/ navigation work natively for SEO & clean URLs
      e.preventDefault();
      applyLanguage(btn.dataset.lang);
    });
  });

  const staticLang = document.documentElement.dataset.staticLang;
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (staticLang === "en") {
    applyLanguage("en");
  } else if (urlLang === "en" && !window.location.pathname.endsWith("/en/")) {
    // Keep ?lang=en links working cleanly while serving static English content when crawled
    applyLanguage("en");
  } else {
    applyLanguage("zh");
  }
  setSplit(50);
})();
