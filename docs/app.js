/* 丝竹雅韵 · Graceful Melody v1.0.0 — Interactive Proof Slider, Accessible Tabs & Bilingual Controller */
(() => {
  const I18N = {
    zh: {
      pageTitle: "丝竹雅韵 · Graceful Melody v1.0.0 — 最强专业谱务工作站 + 最强 OMR 识别引擎",
      metaDesc: "丝竹雅韵 Graceful Melody v1.0.0：原生 60fps 融合 MuseScore 4.7.8 与 Rust 实时校验的交响乐团专业谱务工作站，搭载 5 项全胜实测的 GracefulOMR Pro 8B 旗舰识谱引擎。Windows & macOS 严格一致，10 国音乐学院词典级多语言。",
      ariaNav: "主导航",
      ariaLang: "界面语言切换",
      ariaProofToggle: "对比引擎切换",
      ariaRange: "拖动对比原始手写扫描稿与识别结果",
      ariaTabs: "实际使用场景流程切换",
      ariaKpis: "关键实测指标摘要",
      ariaLangMatrix: "10 国界面语言术语样例",
      ariaTierStrip: "GracefulOMR Pro 订阅方案",
      altRaw: "马思聪思乡曲第 1 页真实手写小提琴乐谱原稿扫描图",
      altPro: "GracefulOMR Pro 云端零后处理识别后零报错直接编译的 53 小节乐谱",
      altHomr: "内置免费 HOMR 识别同一手写原稿产生的误判双行钢琴谱与崩坏结果",
      skip: "跳至正文内容",
      brandName: "丝竹雅韵 · Graceful Melody",
      navBench: "5 项实测对比",
      navWorkflow: "真实工作流",
      navPlatform: "双平台与 10 国语言",
      navDownload: "下载与授权",
      navCta: "免费下载 v1.0.0",
      heroTitle: "最强专业谱务工作站，<br>搭载最强 OMR 识别引擎。",
      heroLead: "专为交响乐团谱务、指挥、首席演奏家与音乐学院打造：C++20/Qt6 原生 60fps 深度融合 MuseScore 4.7.8、Rust 毫秒级乐理校验与柏林爱乐级分谱出版套件；无缝衔接 8B 旗舰云端识谱引擎 GracefulOMR Pro，手写乐谱、1890s 百年老印谱与复杂多行总谱一键转为可编辑 MusicXML。",
      heroPrimaryCta: "免费下载工作站（Win / macOS）",
      heroSecondaryCta: "查看 5 项全胜实测数据",
      heroSpec1: "<strong>工作站 GNU GPL v3.0 永久免费</strong>（内置免费离线 HOMR）",
      heroSpec2: "<strong>5/5 基准全面碾压内置 HOMR</strong>（手写多行 4.57 倍领先）",
      heroSpec3: "<strong>Windows x64 + macOS Apple Silicon</strong> 严格同功能同界面",
      heroSpec4: "<strong>10 国音乐学院词典级多语言</strong>（逐词校对 · 零机翻）",
      proofTitle: "真实手写原稿实测 · 《马思聪 思乡曲》第 1 页",
      proofSub: "拖动中轴线，零后处理对比原稿与新加坡云端实时识谱结果",
      proofBtnPro: "GracefulOMR Pro",
      proofBtnHomr: "对比内置 HOMR",
      proofTagLeft: "原始手写扫描稿",
      proofTagPro: "GracefulOMR Pro · 22.74s",
      proofTagHomr: "内置免费 HOMR（误判双行钢琴谱）",
      proofFootPro: "单页全行一次通过 · 53 小节 · 167 音符 · 零报错直接编译为可编辑 MusicXML / PDF",
      proofFootHomr: "对照可见：免费 HOMR 将独奏小提琴手稿误判为双行钢琴谱，后半页漏音并结构崩坏",
      proofPillPro: "HTTP 200 · 22.74s · 0 语法报错",
      proofPillHomr: "手写独奏误判 · 需大量返工",
      benchTitle: "五项公开与实战基准，全线实测领先免费 OMR",
      benchLead: "以下全部数据来自 <strong>阿里云新加坡 FC 3.0 生产节点（FP8 实时推理，零人工后处理）</strong> 与完全独立未见验证集的实跑 JSON 报告；内置免费 HOMR、Audiveris、SMT、OEMER 均在同一验证集与同一严格音符评测器下同台实测。",
      kpi1: "经典未见乐谱 D3 严格音符 F1（编译 100%，超 HOMR +5.49%）",
      kpi2: "现代手写与多行总谱领先内置 HOMR（44.81% vs 9.80%）",
      kpi3: "1890s 百年钢琴印谱 OLiMPiC 严格 F1（超 HOMR +3.07%）",
      kpi4Val: "4/4 · 0 幻觉",
      kpi4: "NorthStar 负样本门禁 100% 通过，纯文字/空白页零编造音符",
      benchCaption: "GracefulOMR Pro（Stage 4.6 线上生产版）与主流免费 OMR 引擎 5 项基准同台实测对照表（左右滑动或键盘滚动查看完整列）",
      thBench: "评测基准与场景",
      thPro: "GracefulOMR Pro (8B)",
      thHomr: "内置免费 HOMR",
      thAudiveris: "Audiveris",
      thSmt: "SMT / OEMER",
      thVerdict: "实测结论",
      row1Sub: "60 页 · 20 部完全未见古典乐谱",
      row1ProMeta: "MusicXML 编译 100%（BF16 基准）",
      row1Win: "全面领先 +5.49%",
      row2Sub: "120 条零泄露现代手写 + 2–4 行多声部谱",
      row2ProMeta: "语法 100% · 音高时值 55.84% · 4 行谱 67.54%",
      row2Win: "4.57× 碾压 HOMR",
      row3Name: "真实手写《马思聪 思乡曲》P1",
      row3Sub: "小提琴独奏手抄谱 · 含指法/弓法/演奏记号",
      row3ProMain: "22.74s · 53 小节",
      row3ProMeta: "167 音符 · 零后处理直接编译可编辑 MusicXML / PDF",
      row3Homr: "误判双行钢琴谱且尾段崩坏",
      row3Win: "肉眼级完胜",
      row4Sub: "30 页 1890s 百年钢琴印谱整页扫描",
      row4ProMeta: "语法 100% · Onset 87.58% · 音高包 93.94%",
      row4Win: "严格领先 +3.07%",
      row5Sub: "125 整页（含 600 DPI 超大图）+ 4 项负样本门禁",
      row5ProMeta: "老印谱 ALS 42.11% · 手稿 HWM 4.87% · NC-Gate 4/4",
      row5HomrMeta: "ALS 27.22% · HWM 1.40%",
      row5Win: "总分胜出 · ALS +14.89%",
      benchFootnote: "评测说明：以上第 2–5 项均为阿里云新加坡生产网关 live HTTP 200 实跑成绩（FP8 实时推理，无离线多采样作弊）；第 1 项为严格划分未见作品验证集 BF16 基准。历史手稿（HWM）在全行业仍是高难领域，GracefulOMR Pro 达 HOMR 的 3.48 倍并结合工作站内嵌原稿像素级疑点校对工作台完成最后一公里精修。",
      wfTitle: "五类真实乐团与排练场景，从纸谱到登台全流程实景",
      wfLead: "以下全部界面均为丝竹雅韵 v1.0.0 原生桌面端真实运行截图，无概念渲染图。点击下方工作流标签，查看每个真实任务从输入原稿到最终成品的完整动线。",
      tabOmr: "1. 双引擎识谱与原稿对照",
      tabRehearsal: "2. 排练现场精修与 Rust 校验",
      tabLibrarian: "3. 柏林爱乐级拆合与分谱出版",
      tabJianpu: "4. 多声部简谱互转与矢量导出",
      tabPit: "5. 乐池暗夜模式与 10 国语言",
      wf1CapL: "原生界面实拍 · 原稿对照 + 中央乐谱 + 双引擎识谱",
      wf1Title: "纸质/手写总谱进谱，低置信度小节直达原稿像素坐标",
      wf1Lead: "不再在两个软件之间来回切屏核对扫描件。拖入 PDF 或手机拍摄照片，一键按需选择免费离线 HOMR 或旗舰云端 GracefulOMR Pro，识别完毕直接同屏对照校谱。",
      wf1S1T: "按页段选引擎进谱",
      wf1S1D: "清晰打印谱可用免费离线 HOMR；手写谱、老印谱与交响总谱一键启用 GracefulOMR Pro，支持页码范围定向识别。",
      wf1S2T: "红/黄/绿置信度热力图与像素框定位",
      wf1S2D: "每条 GSCORE_UNCERTAIN 疑点直接高亮原稿精准像素框，点击即同步跳转中央乐谱小节，支持缩放、90° 旋转纠偏与逐条放行。",
      wf1S3T: "全局 LIFO 撤销/重做与登台清标",
      wf1S3D: "核对完毕一键剥离校对标记，直接进入分谱提取或排练精修，零格式损耗。",
      wf1Out: "输出成果：可编辑标准 MusicXML / .mscz + 原稿留痕校对清单",
      wf2CapL: "原生界面实拍 · 画布选区联动 + Rust 2.0ms 实时乐理校验",
      wf2Title: "排练现场秒级转谱号、移调与记号写入，Rust 2ms 守住零错音",
      wf2Lead: "指挥在排练厅临时要求大提琴 11–14 小节转高音谱号、降 B 调单簧管整体移调或统一补写 pizz./ff 时，画布框选即刻直改内存，全程支持原生撤销。",
      wf2S1T: "画布选区 / 小节区间 / 排练号三重精准作用域",
      wf2S1D: "直接在五线谱上框选或输入 11-14、B-D，所有变换严格限制在目标声部与小节边界，不伤及相邻乐句。",
      wf2S2T: "内存直改谱号与音程移调（实测 <40ms）",
      wf2S2D: "支持高音/中音/次中音/低音及 8va/8vb 谱号互转、原音高/八度变换、同步移调号与常用乐团弓法/力度记号一键落谱。",
      wf2S3T: "原生 Rust 实时校验与排练号快跳",
      wf2S3D: "内置 Rust 校验引擎 2 毫秒扫描整部总谱拍数溢缺、调号冲突与结构异常，点击排练号 [A]–[I] 毫秒级直达。",
      wf2Out: "输出成果：0 乐理错误排练定稿 + 完整历史撤销链路 + 残损 .mxl 自动修复",
      wf3CapL: "原生界面实拍 · 总谱拆合 + 柏林爱乐级乐团谱务台",
      wf3Title: "一套内置乐团谱务台，搞定百人交响乐团全部声部出版",
      wf3Lead: "不再手动逐份排版 30 个声部。丝竹雅韵把职业交响乐团谱务每日必做的 10 余项高风险手工工序全部固化为一键批处理与差异校验。",
      wf3S1T: "速度感知偶页翻谱与双面错位装订留白",
      wf3S1D: "自动避开高密度演奏段，在长休止处安排奇数页底翻谱，并按 B4 / 9×12 英寸乐团开本生成镜像骑马钉装订边距。",
      wf3S2T: "历史移调管、无调号铜管与跨音区提示音（Cue Notes）",
      wf3S2D: "自动在 ≥8 小节长休止进入前写入 70% 小音符移调提示音并自动切换提示谱号；支持无音高打击乐高音引导提示。",
      wf3S3T: "首席弓法同步、Divisi/a 2 拆合、Vi-de 跳节与勘误 Diff",
      wf3S3D: "一键将弦乐首席弓法广播至同声部谱，自动合并多小节休止并批量导出全部声部 PDF 与 .mscz。",
      wf3Out: "输出成果：可直接进印刷厂双面装订的全套乐团声部 PDF + 交响标准顺序总谱",
      wf4CapL: "原生界面实拍 · 首调/固定调多声部简谱双向互转",
      wf4Title: "民乐团、合唱团与普及教学：五线谱 ↔ 简谱精准双向转换",
      wf4Lead: "面向民族管弦乐团、合唱团与音乐教学的真实刚需：直接从当前五线谱实时生成首调或固定调简谱，亦支持编辑简谱文本反转为标准五线谱载入画布。",
      wf4S1T: "首调 / 固定调双模式一键生成",
      wf4S1D: "自动解析调号、临时升降号、高/低音点、附点、连线与多声部对齐，右侧即时渲染清晰预览并支持放大镜灯箱检视。",
      wf4S2T: "简谱草稿直编反转标准五线谱",
      wf4S2D: "在草稿框内快速修订或粘贴简谱记谱，一键转为规范五线谱载入中央乐谱画布，继续享受全部编配与播放功能。",
      wf4S3T: "导出 A4 高清矢量简谱 PDF",
      wf4S3D: "纯矢量文字与减时线排版，无论放多大或直接上机印刷都锐利无锯齿。",
      wf4Out: "输出成果：出版级 A4 矢量简谱 PDF + 可直接回写编辑的标准五线谱",
      wf5CapL: "原生界面实拍 · 乐池低眩光暗夜主题 + 实时多语言切换",
      wf5Title: "乐池暗光不刺眼，10 国乐团成员免重启即时切母语",
      wf5Lead: "面向国际交响乐团巡演、后台乐池与夜间改谱：一键切换低眩光暗夜工作台，同时在标题栏直接切换 10 种经过音乐学院专业术语词典逐词校对的界面语言。",
      wf5S1T: "浅色纸质与暗夜舞台双主题一键切换",
      wf5S1D: "深色调界面框架压低后台杂光，保持乐谱纸面清晰易读，长时间夜间校谱不疲劳。",
      wf5S2T: "标题栏 10 国语言免重启热切换",
      wf5S2D: "侧栏面板、对话框、工具提示与系统原生菜单栏同步切换，并联动底层 MuseScore 官方语言包（musescore_*.qm）。",
      wf5S3T: "异常崩溃自动快照恢复",
      wf5S3D: "内置自动保存恢复横幅与诊断日志一键打包，杜绝排练前夜意外丢稿。",
      wf5Out: "输出成果：跨国乐团协作零语言门槛 + 夜间高可靠排练工作台",
      platTitle: "Windows 与 macOS 严格一致，10 国音乐学院词典级多语言",
      platLead: "告别“Mac 版阉割功能”或“翻译腔机翻菜单”。两个桌面平台共用同一套 C++20/Qt6/Rust/Python 核心代码，全界面 1,079 条术语均对照德/法/意/英/日/韩/俄/西/繁/简音乐学院权威词典逐词审校。",
      archTitle: "双平台同源原生架构（Win x64 · macOS Apple Silicon）",
      archDesc: "除操作系统习惯快捷键（Ctrl vs Cmd）与 macOS 原生顶栏菜单适配外，所有功能模块、UI 动线、谱务算法、输入输出格式与云端/离线识谱能力严格 100% 一致。",
      sp1K: "原生引擎内核",
      sp1V: "C++20 / Qt 6.10.2 原生 60fps 融合 MuseScore 4.7.8 制谱与音频播放内核，无需外装 MuseScore。",
      sp2K: "高性能计算层",
      sp2V: "内置 Rust（symscore_rs）原生动态库负责毫秒级乐理与图像校验，内嵌独立 Python 谱务引擎。",
      sp3K: "开箱即用交付",
      sp3V: "Windows 提供免环境单包安装器（.exe）；macOS 提供 Apple Silicon (arm64) 原生包体（.app / .dmg），零依赖双击即用。",
      sp4K: "数据目录规范",
      sp4V: "Windows 遵循 AppData 规范，macOS 遵循 ~/Library/Application Support/GracefulMelody，支持多开隔离与崩溃恢复。",
      sp5K: "输入与输出全覆盖",
      sp5V: "输入支持 .mscz / .musicxml / .mxl / PDF / PNG / JPG；输出支持出版级双面分谱 PDF、矢量简谱 PDF、标准 MusicXML、.mscz 与音频。",
      archCap: "双平台同源界面实拍：左侧六栏导航、中央 60fps 双页乐谱画布与右侧谱务台在 Win 与 macOS 保持严格一致。",
      i18nTitle: "10 国音乐学院权威术语库（10,790 条逐词校对）",
      i18nDesc: "严格遵循各国交响乐团与音乐学院规范用语——例如德语区统一采用 Partitur / Stimmen / Stichnoten，法语区采用 Partition / Parties séparées / Petites notes，繁体中文严格遵循台湾/香港音乐术语规范（總譜/分譜/移調/譜號）。",
      i18nCap: "原生界面热切换实拍：无需重启软件，标题栏下拉即可秒切 10 国语言并同步底层原生菜单。",
      dlTitle: "开源工作站永久免费，旗舰云端识谱按需开通",
      dlLead: "我们对开源与商业边界保持彻底透明：桌面谱务工作站全部核心功能按 GNU GPL v3.0 永久免费开源；仅有高算力 GPU 成本的云端旗舰 OMR 引擎作为独立服务按次/周期提供。",
      edFreeTitle: "丝竹雅韵专业谱务工作站 v1.0.0",
      edFreeBadge: "GNU GPL v3.0 · 永久免费",
      edFreeDesc: "100% 本地离线可运行，无功能锁、无水印、无广告弹窗。下载即可使用完整乐团谱务台与免费离线 HOMR 基础识谱。",
      edFree1: "完整 60fps 融合 MuseScore 4.7.8 制谱、播放与音频导出",
      edFree2: "全套柏林爱乐级乐团谱务台（拆合、偶页翻谱、双面排版、提示音、弓法同步、勘误 Diff）",
      edFree3: "多声部五线谱 ↔ 简谱互转 + A4 高清矢量简谱 PDF + Rust 2ms 实时校验",
      edFree4: "内置免费离线 HOMR 基础识谱 + 像素级原稿对照校谱工作台 + 10 国语言",
      edFree5: "每台安装设备自动附赠 3 次 GracefulOMR Pro 全功能云端试识额度",
      btnWinDl: "下载 Windows x64 安装包",
      btnMacDl: "下载 macOS (.dmg)",
      edFreeNote: "源码与校验哈希同步发布于 GitHub Releases（swy2018/graceful-melody）。",
      edProTitle: "GracefulOMR Pro 旗舰云端识谱",
      edProBadge: "独立云端服务 · 先试后买",
      edProDesc: "面向手写乐谱、1890s 老印谱、复杂多行钢琴/室内乐与交响总谱的 8B 旗舰视觉-几何识谱引擎。阿里云新加坡节点直连，国内与海外乐团均可稳定访问。",
      tierDay: "天卡（临时加急）",
      tierDayNote: "24 小时不限页数",
      tierMonth: "月卡（演出季主力）",
      tierMonthNote: "自动发码 · 即买即用",
      tierYear: "年卡（乐团常备）",
      tierYearNote: "支持最多 2 台设备",
      edPro1: "5 项权威基准全线领先免费 HOMR（手写多行 4.57×、百年印谱 82.52%、老印谱 ALS +14.89%）",
      edPro2: "支持最高 45MP（600 DPI 档案级扫描）直接识别，自动生成小节热力图与像素级疑点框",
      edPro3: "工作站内直接输入爱发电激活码即可启用，无需繁琐账号注册",
      btnAfdian: "前往爱发电获取激活码",
      edProPrivacy: "隐私铁律：仅上传您主动勾选的乐谱页面，返回 MusicXML 后云端服务器立即销毁内存与临时图像，绝不留存、绝不将未出版乐谱用于模型训练。",
      footerTitle: "丝竹雅韵 · Graceful Melody v1.0.0",
      footerP1: "桌面谱务工作站基于 GNU GPL v3.0 协议开源，深度融合 MuseScore 4.7.8 制谱引擎；GracefulOMR Pro 为独立托管闭源云端识谱服务，通过公开 HTTP 协议与工作站解耦通信。",
      footerP2: "软件名称“丝竹雅韵”致敬《燕云十六声》（Where Winds Meet）中的乐谱演奏与曲谱雅集玩法。",
      footerRel: "版本发布",
      footerAfdian: "爱发电授权",
      colLabels: {
        2: "GracefulOMR Pro (8B)",
        3: "内置免费 HOMR",
        4: "Audiveris",
        5: "SMT / OEMER",
        6: "实测结论",
      },
    },
    en: {
      pageTitle: "Graceful Melody v1.0.0 — Flagship Orchestral Score Workstation + OMR Engine",
      metaDesc: "Graceful Melody v1.0.0: 60fps native MuseScore 4.7.8 fusion orchestral score workstation with millisecond Rust validation and GracefulOMR Pro 8B cloud OMR, winning all 5/5 benchmarks on Windows & macOS in 10 conservatory languages.",
      ariaNav: "Main navigation",
      ariaLang: "Interface language switcher",
      ariaProofToggle: "Comparison engine toggle",
      ariaRange: "Drag to compare raw handwritten scan with OMR transcription",
      ariaTabs: "Real-world orchestral workflow scenarios",
      ariaKpis: "Verified benchmark highlights",
      ariaLangMatrix: "10-language conservatory terminology specimens",
      ariaTierStrip: "GracefulOMR Pro licensing plans",
      altRaw: "Raw handwritten violin manuscript scan of Ma Sicong Nostalgia Page 1",
      altPro: "Live GracefulOMR Pro zero-post-processing transcription compiled with zero syntax errors (53 bars)",
      altHomr: "Built-in free HOMR transcription of the same handwritten page, misclassified as grand-staff piano with broken lower systems",
      skip: "Skip to main content",
      brandName: "Graceful Melody · 丝竹雅韵",
      navBench: "5/5 Benchmarks",
      navWorkflow: "Real Workflows",
      navPlatform: "Win/macOS & 10 Locales",
      navDownload: "Download & Plans",
      navCta: "Download v1.0.0 Free",
      heroTitle: "The strongest orchestral score workstation,<br>paired with the strongest OMR engine.",
      heroLead: "Built for symphony librarians, conductors, section principals, and conservatories: a 60fps C++20/Qt6 native fusion of MuseScore 4.7.8, millisecond Rust score validation, and a Berlin-grade part-publishing suite—coupled directly to our 8B cloud engine GracefulOMR Pro for handwritten manuscripts, 1890s archival prints, and multi-staff scores.",
      heroPrimaryCta: "Download Free Workstation (Win / macOS)",
      heroSecondaryCta: "Inspect 5/5 Verified Benchmarks",
      heroSpec1: "<strong>100% Free GNU GPL v3.0 Workstation</strong> (includes offline HOMR)",
      heroSpec2: "<strong>Wins All 5/5 Benchmarks vs HOMR</strong> (4.57× on handwritten multi-staff)",
      heroSpec3: "<strong>Windows x64 + macOS Apple Silicon</strong> strict feature & UI parity",
      heroSpec4: "<strong>10 Conservatory-Verified Languages</strong> (zero machine translation)",
      proofTitle: "Real Handwritten Manuscript · Ma Sicong “Nostalgia” Page 1",
      proofSub: "Drag the spine to compare the raw scan with live Singapore cloud OMR (zero post-edits)",
      proofBtnPro: "GracefulOMR Pro",
      proofBtnHomr: "Compare Free HOMR",
      proofTagLeft: "Raw Handwritten Scan",
      proofTagPro: "GracefulOMR Pro · 22.74s",
      proofTagHomr: "Built-in Free HOMR (Misread as Piano)",
      proofFootPro: "Single-pass full page · 53 measures · 167 notes · compiles cleanly to editable MusicXML/PDF with 0 syntax errors",
      proofFootHomr: "Built-in free HOMR misclassifies the solo violin manuscript as a grand-staff piano score and drops the lower systems",
      proofPillPro: "HTTP 200 · 22.74s · 0 Syntax Errors",
      proofPillHomr: "Misclassified Staff · Heavy Rework",
      benchTitle: "Empirical Dominance Across All 5 OMR Benchmarks",
      benchLead: "Every live score below is measured directly against our <strong>production Alibaba Cloud Singapore FC 3.0 endpoint (real-time FP8, zero manual post-processing)</strong> on strictly disjoint validation suites. Built-in free HOMR, Audiveris, SMT, and OEMER were evaluated on the exact same pages and strict note-level scorer.",
      kpi1: "D3 unseen classical pages strict note F1 (100% compile, +5.49% vs HOMR)",
      kpi2: "Lead over built-in HOMR on unseen handwritten & multi-staff systems (44.81% vs 9.80%)",
      kpi3: "1890s OLiMPiC full-page piano scans strict F1 (+3.07% over HOMR)",
      kpi4Val: "4/4 · 0 Halluc.",
      kpi4: "NorthStar negative-control gate 100% pass — 0 hallucinated notes on non-music pages",
      benchCaption: "GracefulOMR Pro (Stage 4.6 Live Production) vs Free OMR Competitors Across All 5 Verification Suites",
      thBench: "Benchmark & Domain",
      thPro: "GracefulOMR Pro (8B)",
      thHomr: "Built-in Free HOMR",
      thAudiveris: "Audiveris",
      thSmt: "SMT / OEMER",
      thVerdict: "Verified Result",
      row1Sub: "60 pages · 20 unseen classical works",
      row1ProMeta: "100% MusicXML compile (BF16 baseline)",
      row1Win: "Decisive Win +5.49%",
      row2Sub: "120 zero-leak handwritten + 2–4 staff systems",
      row2ProMeta: "100% syntax · 55.84% onset · 67.54% on 4-staff",
      row2Win: "4.57× Ahead of HOMR",
      row3Name: "Handwritten Ma Sicong “Nostalgia” P1",
      row3Sub: "Real solo violin manuscript with fingerings & bowings",
      row3ProMain: "22.74s · 53 Bars",
      row3ProMeta: "167 notes · compiles cleanly to editable MusicXML / PDF with 0 post-edits",
      row3Homr: "Wrong grand staff & broken tail",
      row3Win: "Visual Knockout",
      row4Sub: "30 full-page 1890s historical piano scans",
      row4ProMeta: "100% syntax · 87.58% onset · 93.94% pitch bag",
      row4Win: "Strict Win +3.07%",
      row5Sub: "125 full pages (incl. 600 DPI archival) + 4 NC-Gate",
      row5ProMeta: "ALS 42.11% · HWM 4.87% · NC-Gate 4/4 (0 hall.)",
      row5HomrMeta: "ALS 27.22% · HWM 1.40%",
      row5Win: "Overall Win · ALS +14.89%",
      benchFootnote: "Methodology: Rows 2–5 are live HTTP 200 results from the Singapore FC 3.0 production gateway (real-time FP8, single pass); Row 1 is the disjoint BF16 checkpoint baseline. Historical handwritten manuscripts (HWM) remain an industry frontier where GracefulOMR Pro scores 3.48× higher than HOMR and pairs directly with the workstation's pixel-grounded proofreader.",
      wfTitle: "Five Real Orchestral Workflows, Captured Live From the Native App",
      wfLead: "Every screenshot below is an authentic high-DPI capture from Graceful Melody v1.0.0—no concept mockups. Switch tabs to inspect each concert-prep workflow from raw input to final publication.",
      tabOmr: "1. Dual-Engine OMR & Scan Compare",
      tabRehearsal: "2. Rehearsal Edits & Rust Validation",
      tabLibrarian: "3. Orchestral Librarian & Part Publishing",
      tabJianpu: "4. Staff ↔ Jianpu & Vector PDF",
      tabPit: "5. Dark Pit Mode & 10 Locales",
      wf1CapL: "Live native capture · Split scan compare + central score + dual OMR",
      wf1Title: "Bring paper & handwritten scores straight into pixel-grounded review",
      wf1Lead: "Stop alt-tabbing between PDF viewers and notation editors. Drop any scan or phone photo, pick free offline HOMR or cloud GracefulOMR Pro, and verify uncertain bars side-by-side.",
      wf1S1T: "Choose engine & page range per task",
      wf1S1D: "Use free offline HOMR for crisp modern prints; invoke GracefulOMR Pro for handwritten scores, archival scans, and multi-staff scores with selective page ranges.",
      wf1S2T: "Confidence heatmap & exact scan-pixel callouts",
      wf1S2D: "Every GSCORE_UNCERTAIN pin highlights its exact source coordinates on the original scan and jumps the notation canvas to that measure with 90° rotate & zoom.",
      wf1S3T: "Global LIFO undo/redo & one-click publish clear",
      wf1S3D: "Confirm or edit uncertain bars, strip review markers in one click, and move directly into part extraction with zero format loss.",
      wf1Out: "Output: Clean editable MusicXML / .mscz + audited scan-referenced proof trail",
      wf2CapL: "Live native capture · Selection-bound edits + Rust 2.0ms live check",
      wf2Title: "Rehearsal-speed clef changes, transposition & markings—verified in 2ms by Rust",
      wf2Lead: "When the conductor asks for bars 11–14 in treble clef, a B-flat clarinet transposition, or section pizz./ff during rehearsal, select directly on the canvas for sub-40ms in-memory edits.",
      wf2S1T: "Canvas selection, bar range, or rehearsal-mark scope",
      wf2S1D: "Drag on the score or type 11-14 / B-D. Every change respects exact staff and measure boundaries without touching surrounding phrases.",
      wf2S2T: "Instant clef conversion & interval transposition (<40ms)",
      wf2S2D: "Convert Treble/Alto/Tenor/Bass/8va/8vb clefs, shift octaves, transpose with key sync, and stamp orchestral bowings & dynamics with native undo.",
      wf2S3T: "Native Rust validator & instant rehearsal jump",
      wf2S3D: "symscore_rs audits every bar's duration, key consistency, and structure in ~2 ms, paired with one-click rehearsal mark navigation [A]–[I].",
      wf2Out: "Output: Zero-error rehearsal score + full native undo history + malformed .mxl auto-repair",
      wf3CapL: "Live native capture · Score splitting + Berlin-grade librarian workbench",
      wf3Title: "One built-in orchestral librarian desk for 100-player part publishing",
      wf3Lead: "Stop laying out 30 parts by hand before dress rehearsal. Automate the high-risk publishing tasks symphony libraries perform every week.",
      wf3S1T: "Tempo-aware Verso page turns & mirrored duplex gutters",
      wf3S1D: "Avoid mid-passage turns by placing page breaks at rests on odd-page bottoms, with mirrored saddle-stitch gutters for B4 and 9×12″ concert stock.",
      wf3S2T: "Historical crooks, keyless brass & pitched cue clefs",
      wf3S2D: "Auto-insert transposed 70% cue notes before ≥8-bar multirests with automatic clef switches, plus pitched entry cues for unpitched percussion.",
      wf3S3T: "Principal bowing propagation, Divisi/a 2, Vi-de & errata diff",
      wf3S3D: "Broadcast concertmaster bowings across section parts, consolidate multirests, and batch-export all part PDFs and .mscz files in one click.",
      wf3Out: "Output: Press-ready duplex orchestral part books (PDF) + standard-order conductor full score",
      wf4CapL: "Live native capture · Movable/Fixed-Do polyphonic Staff ↔ Jianpu",
      wf4Title: "Bidirectional polyphonic Staff ↔ Jianpu with crisp A4 vector PDF export",
      wf4Lead: "Built for traditional Chinese orchestras, choirs, and music classrooms: generate movable-Do or fixed-Do numbered notation straight from staff scores—or convert Jianpu drafts back into full staff notation.",
      wf4S1T: "One-click Movable-Do & Fixed-Do rendering",
      wf4S1D: "Preserves key signatures, accidentals, octave dots, ties, and multi-voice alignment with an instant zoomable lightbox preview.",
      wf4S2T: "Edit Jianpu text & round-trip to standard staff",
      wf4S2D: "Tweak Jianpu notation in the side draft box and load it back into the main notation canvas for full orchestration and audio playback.",
      wf4S3T: "Publication-sharp A4 vector Jianpu PDF",
      wf4S3D: "Pure vector glyphs and underline beams stay razor-sharp at any magnification or print press.",
      wf4Out: "Output: Press-ready A4 vector Jianpu PDF + editable standard 5-line staff score",
      wf5CapL: "Live native capture · Low-glare Dark Pit studio + 10-language switcher",
      wf5Title: "Low-glare orchestra pit dark theme & hot-swappable 10-language UI",
      wf5Lead: "Designed for international touring orchestras and late-night score prep: drop into Dark Pit mode and switch any of 10 conservatory-verified languages live from the title bar with zero restart.",
      wf5S1T: "Warm Light & Dark Pit studio themes",
      wf5S1D: "Dark chrome eliminates stand-light glare backstage while keeping the score sheet legible through long rehearsals.",
      wf5S2T: "Zero-restart 10-language hot switching",
      wf5S2D: "Panels, dialogs, tooltips, and native OS menus update instantaneously alongside official MuseScore locale packs (musescore_*.qm).",
      wf5S3T: "Crash-safe autosave recovery & diagnostics",
      wf5S3D: "Automatic snapshot recovery banner and one-click diagnostic ZIP protect concert-eve edits from unexpected crashes.",
      wf5Out: "Output: Frictionless multilingual orchestra collaboration + dependable late-night workbench",
      platTitle: "Strict Windows & macOS Parity + 10 Conservatory-Verified Languages",
      platLead: "No stripped-down macOS port and no stiff machine translations. Both desktop platforms compile from the exact same C++20/Qt6/Rust/Python codebase, and all 1,079 UI entries (10,790 strings) are proofread against conservatory glossaries.",
      archTitle: "Unified Native Architecture (Windows x64 · macOS Apple Silicon)",
      archDesc: "Aside from native OS shortcuts (Ctrl vs Cmd) and macOS top menu-bar conventions, every feature, layout, librarian algorithm, I/O format, and OMR workflow is strictly identical.",
      sp1K: "Native Notation Core",
      sp1V: "60fps C++20 / Qt 6.10.2 deeply fused with MuseScore 4.7.8 engraving & playback—no external MuseScore install required.",
      sp2K: "Compute & Validation",
      sp2V: "Native Rust library (symscore_rs) for ~2ms theory & image checks alongside an embedded self-contained Python librarian sidecar.",
      sp3K: "Zero-Setup Packaging",
      sp3V: "Self-contained Windows x64 installer (.exe) and native macOS bundle (.app / .dmg) with zero external runtime dependencies.",
      sp4K: "OS Data Hygiene",
      sp4V: "Standard AppData on Windows and ~/Library/Application Support/GracefulMelody on macOS, with isolated profiles and crash recovery.",
      sp5K: "Complete I/O Coverage",
      sp5V: "Inputs: .mscz, .musicxml, .mxl, PDF, PNG, JPG. Outputs: duplex part PDFs, vector Jianpu PDF, MusicXML, .mscz, and audio.",
      archCap: "Unified native workspace capture: 6-tab left rail, 60fps central score canvas, and right librarian dock stay identical across Windows & macOS.",
      i18nTitle: "10-Language Conservatory Dictionary (10,790 Proofread Strings)",
      i18nDesc: "Follows authentic orchestral terminology in every locale—German Partitur/Stimmen/Stichnoten, French Partition/Parties séparées/Petites notes, Traditional Chinese 總譜/分譜/移調/譜號, Japanese 総譜/パート譜/キュー音符, and Korean 총보/파트보/이조.",
      i18nCap: "Live zero-restart English switch captured directly from the native workstation—panels and native menus update in sync.",
      dlTitle: "Permanently Free Open-Source Workstation + On-Demand Cloud OMR",
      dlLead: "Complete clarity between open-source software and cloud GPU compute: the full desktop workstation is permanently free under GNU GPL v3.0; only the GPU-backed cloud OMR engine is offered as an independent paid service.",
      edFreeTitle: "Graceful Melody Desktop Workstation v1.0.0",
      edFreeBadge: "GNU GPL v3.0 · Free Forever",
      edFreeDesc: "100% offline-capable with zero feature locks, watermarks, or promotional popups. Includes the full orchestral librarian suite and free offline HOMR.",
      edFree1: "Full 60fps fused MuseScore 4.7.8 engraving, playback, and audio export",
      edFree2: "Complete orchestral librarian suite (part split/merge, Verso turns, duplex gutters, cue clefs, bowing propagation, errata diff)",
      edFree3: "Bidirectional polyphonic Staff ↔ Jianpu + A4 vector PDF + ~2ms Rust live validation",
      edFree4: "Built-in free offline HOMR + pixel-grounded OMR review workbench + 10 conservatory languages",
      edFree5: "Every installed device includes 3 complimentary full-page GracefulOMR Pro cloud trials",
      btnWinDl: "Download Windows x64 Installer",
      btnMacDl: "Download macOS (.dmg)",
      edFreeNote: "Source code, installers, and SHA-256 checksums published on GitHub Releases (swy2018/graceful-melody).",
      edProTitle: "GracefulOMR Pro Flagship Cloud OMR",
      edProBadge: "Independent Cloud · Try Free First",
      edProDesc: "Our proprietary 8B vision-geometry OMR engine built for handwritten manuscripts, 1890s prints, and complex multi-staff scores—served globally from Alibaba Cloud Singapore.",
      tierDay: "Day Pass (Rush Gig)",
      tierDayNote: "24h unlimited pages",
      tierMonth: "Month Pass (Season)",
      tierMonthNote: "Instant activation code",
      tierYear: "Year Pass (Orchestra)",
      tierYearNote: "Up to 2 devices",
      edPro1: "Leads built-in HOMR across all 5/5 benchmarks (4.57× handwritten multi-staff, 82.52% OLiMPiC, +14.89% archival ALS)",
      edPro2: "Handles up to 45MP (600 DPI archival scans) with per-bar confidence heatmaps & scan-pixel uncertainty pins",
      edPro3: "Paste your Afdian activation code straight inside the workstation—no mandatory cloud account",
      btnAfdian: "Get Activation Code on Afdian",
      edProPrivacy: "Zero-Retention Privacy Pledge: Only user-selected pages are uploaded; images and temporary buffers are purged immediately after returning MusicXML and are never stored or used for training.",
      footerTitle: "Graceful Melody · 丝竹雅韵 v1.0.0",
      footerP1: "The desktop workstation is open-source under GNU GPL v3.0 (integrating MuseScore 4.7.8); GracefulOMR Pro is an independent proprietary cloud OMR service accessed via the documented HTTP protocol.",
      footerP2: "The Chinese name “丝竹雅韵” pays tribute to the music performance and score collection feature in Where Winds Meet (《燕云十六声》).",
      footerRel: "Releases",
      footerAfdian: "Afdian Licensing",
      colLabels: {
        2: "GracefulOMR Pro (8B)",
        3: "Built-in Free HOMR",
        4: "Audiveris",
        5: "SMT / OEMER",
        6: "Verified Result",
      },
    },
  };

  let currentLang = "zh";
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
      afterImg.src = isHomr ? "assets/hero-handwritten-homr.webp" : "assets/hero-handwritten-pro.webp";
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

  /* ── Accessible Workflow Tabs (focusgroup + roving tabindex + beforematch) ── */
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
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Respect saved preference or ?lang=en query parameter (default zh-CN)
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  let initialLang = "zh";
  try {
    const saved = localStorage.getItem("gm_site_lang");
    if (saved === "en" || saved === "zh") initialLang = saved;
  } catch (_) {}
  if (urlLang === "en" || urlLang === "zh") initialLang = urlLang;
  applyLanguage(initialLang);
  setSplit(50);
})();
