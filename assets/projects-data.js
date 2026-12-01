// 在这里维护作品。每个 id 需要唯一，并保持稳定，便于收藏和站内搜索定位。
// detail 中用 \n\n 分隔段落；sourceUrl 仅填写已经确认可公开访问的真实项目地址。
// featured 控制首页精选；image 是首页和作品详情共用的本地界面示例。
window.SITE_PROJECTS = [
  {
    id: 'image-tools', title: '图片工坊 · 本地图片转换', category: '网页工具', status: '已上线 · 本地处理', featured: false,
    summary: '多张图片顺序转换 WebP、JPEG、AVIF、PNG，并调整尺寸；编解码来自 jSquash / Squoosh，全程本地处理。',
    tags: ['图片压缩', '批量转换', 'WebAssembly'], keywords: ['图片工坊', '图片转换', '缩放', 'WebP', 'JPEG', 'AVIF', 'PNG', 'jSquash', 'Squoosh'],
    sourceUrl: 'https://github.com/jamsinclair/jSquash',
    detail: '融合 jSquash / Squoosh 的单线程 WebP、JPEG、AVIF 编码与缩放能力，PNG 使用浏览器 Canvas。图片在当前浏览器本地顺序处理，不上传文件。\n\n支持批量选择与拖放，统一格式、质量和宽度档，逐张显示大小变化并下载。页面壳可离线打开；编码器二进制不预缓存，首次转换需要联网加载。'
  },
  {
    id: 'image-prompts', title: '图片灵感室 · 图片提示词起点', category: '网页工具', status: '已上线 · 20 个起点', featured: false,
    summary: '按人物、产品、海报、场景和插画找灵感，复制图片提示词，收藏喜欢的构图。',
    tags: ['图片提示词', '原创示意', '本地收藏'], keywords: ['图片灵感室', '生图', '摄影', '水彩', '产品图', '海报', 'Nano Banana'],
    sourceUrl: 'https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts',
    detail: '20 个图片提示词起点与本站原创构图示意。提供分类、搜索、本地收藏和收藏备份。浏览与复制不调用 AI，实际生成需使用自己的模型服务。\n\n18 条提示词由本站编写，2 条参考改写自 YouMind OpenLab 的收录项目，保留原作者、来源与 CC BY 4.0 说明。配图不代表模型生成结果，也未验证具体模型效果。'
  },
  {
    id: 'prompt-optimizer', title: '提示词优化器 · Prompt Optimizer', category: '网页工具', status: '自托管 · v2.12.0', featured: false,
    summary: '接入自己的模型，优化提示词、比较结果，管理模板、变量与收藏。',
    tags: ['开源部署', '提示词优化', '自配模型'], keywords: ['Prompt Optimizer', '优化器', '系统提示词', '用户提示词', '模型管理', '对比测试'],
    sourceUrl: 'https://github.com/linshenkx/prompt-optimizer',
    detail: '基于 linshenkx/prompt-optimizer v2.12.0 的独立网页部署，保留原作者归属与 AGPL-3.0-only 许可。\n\n提供提示词优化、结果测试、模板、历史与收藏管理。公开版本没有预置 API 密钥；实际优化需要在模型管理中配置自己的服务，输入会发送至所选模型服务商。'
  },
  {
    id: 'video-prompts', title: '视频灵感室 · AI 提示词工具', category: '网页工具', status: '已上线 · 15 个模板', featured: false,
    summary: '选一个拍摄方向，填写自己的故事，整理可复制的提示词，收藏模板并保存草稿。',
    tags: ['AI 视频', '提示词', '本地草稿'],
    keywords: ['视频灵感室', 'Seedance', '电影', '动漫', 'MV', '分镜', '宠物', '定格动画'],
    detail: '小站里的视频创作工具：提供电影、动画、产品、分镜叙事、一镜到底与可灵等 15 个方向，并附 57 条摄影候选词。按模板整理文字，不调用 AI 或生成视频。\n\n支持本地收藏、可编辑草稿及 JSON 导入导出。方法参考 LearnPrompt/awesome-seedance，保留署名；中文示例由本站重新编写。'
  },
  {
    id: 'recallai',
    title: 'RecallAI',
    category: '本地工具',
    summary: 'Windows 本地资料搜索。按 Alt+Space 呼出，按文件名、正文或截图文字找回资料。',
    tags: ['Electron', 'React', 'TypeScript', 'SQLite FTS5', '本地 OCR'],
    keywords: ['记忆晾衣绳', '本地检索', '剪贴板历史', '截图文字', '中转篮', '资料整理'],
    status: '本地开发 · v2.6.1',
    featured: true,
    image: {
      src: 'assets/images/recallai-2-6-preview.webp', smallSrc: 'assets/images/recallai-2-6-preview-640.webp', width: 980, height: 650,
      caption: 'RecallAI 2.6.0 的待机预览，展示应用内置的示例卡片。'
    },
    detail: 'RecallAI 是 Windows 上的本地资料搜索工具。按 Alt+Space 呼出「记忆晾衣绳」，就能用文件名、正文片段或截图里的文字找回资料。文档索引、OCR 和搜索都在本机完成。\n\nv2.6.1 改进了文件移动后的索引更新。在监控目录内移动文件夹时，RecallAI 会尝试重新关联原卡片，保留已有备注和置顶。单独收纳的文件即使内容相同，也可以保留各自的副本和主题归属。',
    sections: [
      {
        heading: '把资料挂上晾衣绳',
        paragraphs: ['可以直接拖入文件、图片或文字，也可以点击「开始工作」，让 RecallAI 记录剪贴板中的文字、截图与受支持的文件。', '按课程或项目新建主题晾衣绳，用备注、置顶和彩色夹标记常用资料。']
      },
      {
        heading: '按内容和来源查找',
        paragraphs: ['PDF、DOCX、XLSX、PPTX 和纯文本支持正文搜索，截图可以按识别出的文字查找。输入 @微信 可按来源筛选，输入 #待办 可筛选红夹卡片。']
      },
      {
        heading: '用中转篮批量取用',
        paragraphs: ['找到卡片后，可以打开文件，或复制文字和截图。把卡片放进中转篮，可以批量拖出到其他应用，也可以把多张截图横向或纵向拼接。']
      },
      {
        heading: '文件保存在哪里',
        paragraphs: ['手动拖入的文件默认保存副本，单份上限为 50 MiB。保存副本后，即使原件改名或移动，也可以打开卡片中的文件。超过上限、关闭副本保存时拖入的文件，以及监控目录中的文件，仍从原路径打开。', '监控文件夹默认收录添加后新建或修改的文件。如需搜索原有资料，可以在设置中开启历史文件索引。']
      },
      {
        heading: '控制剪贴板采集',
        paragraphs: ['首次启动时处于待机状态。可以在设置里调整采集范围，也可以从托盘暂停采集。未标记的临时截图默认保留 3 天，保留期限可在设置中修改。']
      }
    ],
    articleId: 'recallai-local-search'
  },
  {
    id: 'document-assistant',
    title: 'SnapFlow · 轻截录屏',
    category: '本地工具',
    summary: '按 Alt+S 框选屏幕，随手标注、滚动截长图或录制选区。截图可以复制、保存或贴在桌面。',
    tags: ['Python', 'PySide6', 'Windows'],
    keywords: ['SnapFlow', '轻截录屏', 'DocumentAssistant', '截图标注', '滚动长截图', '区域录屏', '桌面贴图'],
    status: '公开源码 · v0.23.4',
    featured: true,
    image: {
      src: 'assets/images/snapflow-capture.webp', smallSrc: 'assets/images/snapflow-capture-640.webp', width: 948, height: 600,
      caption: 'SnapFlow 的框选截图与标注工具栏示例。'
    },
    detail: 'SnapFlow 是一款 Windows 本地截图与录屏工具，从 DocumentAssistant 的截图功能发展而来。按 Alt+S 打开选区工具栏，可以在截图、长截图和视频之间切换。',
    sourceUrl: 'https://github.com/ZLongLab/SnapFlow',
    articleId: 'documentassistant-confirm-before-archive',
    sections: [
      {
        heading: '框选与标注',
        paragraphs: ['可以手动框选，也可以用窗口吸附定位。选区内支持画笔、矩形、箭头、文字和马赛克标注。完成后可以复制到剪贴板、保存为 PNG，或把截图置顶贴在桌面上。']
      },
      {
        heading: '滚动长截图',
        paragraphs: ['在选区里手动滚动，或启动自动滚动。采集过程中可以查看实时拼接预览，结束后再标注、复制或保存。']
      },
      {
        heading: '区域录屏',
        paragraphs: ['录制指定区域时，可以选择无声模式或收录电脑声音。停止后先预览，再导出 MP4。']
      }
    ]
  },
  {
    id: 'folia-android',
    title: 'Folia · Android 适配',
    category: '开源适配',
    summary: '把开源音乐播放器 Folia 适配到 Android，支持配置网易云音乐服务地址。',
    tags: ['开源适配', 'Capacitor', 'React', 'TypeScript'],
    status: 'Android 适配 · v0.7.19',
    detail: '基于 chthollyphile/folia-major 开源项目的 Android 适配，沿用原项目的音乐播放与歌词界面。通过 Capacitor 打包成 Android 应用，可以在应用中配置网易云音乐服务地址。在线播放取决于音乐服务、网络和账号设置。\n\n源码入口指向 Android 适配分支。项目保留原作者署名与 AGPL-3.0 许可。',
    sourceUrl: 'https://github.com/ZLongLab/folia-major/tree/codex/android-xiaomi-0.7.19'
  },
  {
    id: 'frame-studio',
    title: '画框工坊 · 截图与文字卡片',
    category: '网页工具',
    summary: '粘贴截图、代码或摘录文字，套上柔和画廊底色、圆角窗口与投影后高清导出。',
    tags: ['截图美化', '代码卡片', 'Canvas 导出'],
    keywords: ['画框工坊', '截图', '套壳', '代码图', '引文卡', 'PNG', 'WebP', 'Frame Studio'],
    status: '已上线 · 本地合成',
    featured: false,
    detail: '纯浏览器 Canvas 实时合成工具：支持拖入或 Ctrl+V 粘贴截图，也可以直接切换到文字 / 代码卡片模式，选择背景氛围、画框风格、画幅比例与底部落款，一键导出 PNG、WebP 或直接复制到剪贴板。'
  },
  {
    id: 'focus-lab',
    title: '专注时钟 · 白噪音实验室',
    category: '网页工具',
    summary: '零外部音频文件，用 Web Audio 实时合成细雨、壁炉、松风与溪流，搭配时间戳校准番茄钟。',
    tags: ['番茄钟', 'Web Audio', '本地统计'],
    keywords: ['专注时钟', '白噪音', '番茄钟', '雨声', '壁炉', '风声', '溪流', 'Focus Lab'],
    status: '已上线 · 实时合成',
    featured: false,
    detail: '结合极简番茄钟与四路 Web Audio 环境音混音台（细雨、壁炉、松风、溪流）。计时采用目标时间戳校准，支持 Space 空格启停；今日专注轮次与时长仅保存在当前浏览器。'
  },
  {
    id: 'starlight-box',
    title: '星轨八音盒 · 音画编曲台',
    category: '互动特辑',
    summary: '16 拍五声音阶发光音序器，支持 4 种纯 Web Audio 音色、键盘 A–K 弹奏与 3D 星环粒子绽放。',
    tags: ['Web Audio', '3D 星环', '旋律分享'],
    keywords: ['星轨八音盒', '八音盒', '编曲', '钢琴', '音序器', '粒子', 'Starlight'],
    status: '声光特辑 · 互动实验',
    featured: false,
    detail: '纯前端声光互动音乐玩具：内置水晶八音盒、温暖电钢、空灵竖琴与星云垫音 4 种实时合成音色，怎么点都不会跑调；每一个音符都在 3D 旋转星轨上绽放星尘涟漪，支持将编好的旋律编码为链接分享。'
  },
  {
    id: 'fireworks',
    title: '夜空烟花湖 · 互动物理烟花',
    category: '互动特辑',
    summary: '点击夜空发射 5 种真实物理形态烟花，湖面实时映出微光倒影，附带合成音效与壁纸导出。',
    tags: ['物理烟花', '湖面倒影', '壁纸导出'],
    keywords: ['烟花', '夜空烟花湖', '湖面倒影', '物理粒子', '壁纸', 'Fireworks'],
    status: '声光特辑 · 互动实验',
    featured: false,
    detail: '一页全屏夜空与静谧湖面互动场景：支持菊花球、垂柳金雨、双层星环、五芒星芒与螺旋花束 5 种烟花形态、盛典鎏金 / 极光青碧 / 绯樱流萤三套配色、纯 Web Audio 合成声效与 1600×960 高清壁纸 PNG 导出。'
  },
  {
    id: 'christmas',
    title: '圣诞夜 · 3D 粒子圣诞树',
    category: '互动特辑',
    summary: '可惯性旋转的粒子圣诞树，带三层景深飘雪、六瓣冰晶、八音盒《平安夜》与高清贺卡导出。',
    tags: ['Canvas 3D', '八音盒', '贺卡导出'],
    keywords: ['圣诞树', '圣诞夜', '飘雪', '雪花', '八音盒', '贺卡', 'Christmas'],
    status: '冬日限定 · 互动实验',
    featured: false,
    detail: '一页独立的冬夜互动实验：包含 3D 粒子树、枝头落霜、暖金 / 冰蓝 / 玫瑰三色联动、轻点树身星屑涟漪、纯 Web Audio 钢片琴八音盒，以及支持自定义祝福语的 1600×960 高清贺卡合成导出。'
  },
  {
    id: 'personal-site',
    title: '有间小站 · 个人网站',
    category: '网站',
    summary: '这里收着我的作品和开发手记，也有可以直接使用的图片、提示词和声光互动工具。',
    tags: ['React', 'Vite', 'JavaScript / TypeScript', 'CSS'],
    status: '持续完善',
    sourceUrl: 'https://github.com/ZLongLab/MyWeb',
    detail: '有间小站使用 React 与 Vite 组织 22 个多页入口，界面代码采用 JavaScript 与 TypeScript，样式使用 CSS。文章、项目与近况维护在本地数据文件中，构建后通过 GitHub Pages 提供静态访问。\n\n站内包括作品与开发记录、图片工坊、画框工坊、图片与视频灵感室、专注白噪音实验室、声光互动特辑（星轨八音盒、夜空烟花湖、圣诞夜粒子树），以及浏览器本地随手便签与统一本地数据保险箱。'
  }
];
