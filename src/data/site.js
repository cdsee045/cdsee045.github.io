export const site = {name:'Weijian LI',username:'cdsee045',description:'学习、记录与实践。',github:'https://github.com/cdsee045'};
export const projects = [
 // 项目介绍
 {name:'Atricles',tag:'学习记录',description:'记录日常遇到的问题以及学习笔记。',url:'https://github.com/cdsee045/Atricles'},
 {name:'FER',tag:'课程项目',description:'表情识别大作业。',url:'https://github.com/cdsee045/FER'},
 {name:'Notes',tag:'笔记仓库',description:'公开笔记仓库。',url:'https://github.com/cdsee045/Notes'},
 {name:'FER_model',tag:'模型仓库',description:'表情识别相关仓库。',url:'https://github.com/cdsee045/FER_model'}
];
export const tools = [
  // 工具导航：最后一项为排序名称，中文名称也按常用英文名参与排序。
  ['哔哩哔哩','社交媒体','','https://www.bilibili.com/','/images/tools/bilibili.ico','Bilibili'],
  ['YouTube','社交媒体','','https://www.youtube.com/','/images/tools/youtube.png','YouTube'],
  ['ChatGPT','AI工具','openai旗下的chatgpt','https://chatgpt.com/','/images/tools/chatgpt.webp','ChatGPT'],
  ['AI Pai Box','AI工具','AI API 控制台','https://api.aipaibox.com/console','/images/tools/aipaibox.png','AI Pai Box'],
  ['Artificial Analysis','AI工具','独立 AI 模型性能、价格与服务商分析','https://artificialanalysis.ai/zh','/images/tools/artificial-analysis.ico','Artificial Analysis'],
  ['Claude','AI工具','Anthropic 旗下的 AI 助手','https://claude.ai/','/images/tools/claude.ico','Claude'],
  ['DeepSeek','AI工具','deepseek','https://www.deepseek.com/','/images/tools/deepseek.ico','DeepSeek'],
  ['PriceAI','AI工具','AI 订阅与 API 价格比较','https://priceai.cc/','/images/tools/priceai.svg','PriceAI'],
  ['FTA','在线工具','','https://www.faulttreeanalysis.top/zh/','/images/tools/fta.svg','FTA Genator'],
  ['Gemini','AI工具','谷/歌旗下的Gemini','https://gemini.google.com/app','/images/tools/gemini.png','Gemini'],
  ['GitHub','社交媒体','','https://github.com/','/images/tools/github.svg','GitHub'],
  ['Google 日历','在线工具','日程安排、提醒与日历共享','https://calendar.google.com/','/images/tools/google-calendar.svg','Google Calendar'],
  ['I love PDF','在线工具','在线pdf工具，格式转换','https://www.ilovepdf.com/zh-cn','/images/tools/ilovepdf.png','I love PDF'],
  ['imgdiet','在线工具','在线图片编辑工具','https://www.imgdiet.com/zh-CN','/images/tools/imgdiet.ico','imgdiet'],
  ['IPPure','网络工具','IP检测工具','https://ippure.com/','/images/tools/ippure.png','IPPure'],
  ['SeaOSS 邮箱','在线工具','在线邮箱工具','https://mail.seaoss.com/','/images/tools/seaoss.png','SeaOSS Mail'],
  ['IP查询','网络工具','IP检测工具','https://ip.net.coffee/','/images/tools/ip-query.svg','IP Lookup'],
  ['LinuxDo','社交媒体','','https://linux.do/','/images/tools/linuxdo.svg','LinuxDo'],
  ['良心云','网络工具','','https://xn--9kqz23b19z.com/#/login','/images/tools/liangxinyun.png','Liangxinyun'],
  ['Leafiel','网络工具','服务器状态、流量与网络质量监测（妙妙屋X）','https://mmw.beyonder.cc/','/images/tools/leafiel.ico','Leafiel'],
  ['Shifter 网页代理','网络工具','免费在线网页代理，支持选择国家浏览网站','https://shifter.io/cn/web-proxy','/images/tools/shifter.png','Shifter'],
  ['VPS兄弟会','网络工具','VPS 评测、推荐与优惠信息','https://www.vpsbros.com/','/images/tools/vpsbros.png','VPSBros'],
  ['小红书','社交媒体','','https://www.xiaohongshu.com/explore','/images/tools/xiaohongshu.png','Xiaohongshu'],
  ['Z-Library','在线工具','免费电子书','https://z-library.bz/','/images/tools/z-library.png','Z-Library'],
  ['知乎','社交媒体','','https://www.zhihu.com/','/images/tools/zhihu.ico','Zhihu'],
  ['TradingView','投资理财','全球市场行情、图表与技术分析平台','https://cn.tradingview.com/','/images/tools/tradingview.png','TradingView'],
]
  .map(([name,category,description,url,image,sortName])=>({name,category,description,url,image,sortName}))
  .sort((a,b)=>a.sortName.localeCompare(b.sortName,'en',{sensitivity:'base'}));

