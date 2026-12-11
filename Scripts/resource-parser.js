/** 
☑️ 资源解析器 ©DONG  ⟦2026-12-07⟧
----------------------------------------------------------

🤖 主要功能: 
❶ 将其它格式的⟦服务器订阅⟧解析成 𝐐𝐮𝐚𝐧𝐭𝐮𝐦𝐮𝐥𝐭 𝐗 格式
☑︎ 支持 𝐕2𝐫𝐚𝐲𝐍/𝗦𝗦(𝗥/𝗗)/𝗧𝗿𝗼𝗷𝗮𝗻/𝐕𝐋𝗲𝐬𝐬/𝗛𝗧𝗧𝗣(𝗦)/𝗔𝗻𝘆𝗧𝗟𝗦/𝗤𝘂𝗮𝗻𝘁𝘂𝗺𝘂𝗹𝘁(𝗫)/𝗦𝘂𝗿𝗴𝗲/𝐂𝐥𝐚𝐬𝐡/𝐒𝐡𝐚𝐝𝐨𝐰𝐫𝐨𝐜𝐤𝐞𝐭/𝐋𝐨𝐨𝐧/𝗛𝘆𝘀𝘁𝗲𝗿𝗶𝗮𝟮/𝗺𝗶𝗲𝗿𝘂 格式
☑︎ 提供说明 1⃣️ 中的可选个性化参数(筛选、重命名 等)
☑︎ 节点扫码识别疑似订阅链接时，点击通知跳转添加节点订阅
❷ 𝗿𝗲𝘄𝗿𝗶𝘁𝗲(重写) & 𝗳𝗶𝗹𝘁𝗲𝗿(分流) 的 转换 & 筛选 
☑︎ 用于禁用/修改远程引用中某(几)项 𝗿𝗲𝘄𝗿𝗶𝘁𝗲/𝗵𝗼𝘀𝘁𝗻𝗮𝗺𝗲/𝗳𝗶𝗹𝘁𝗲𝗿
☑︎ 𝐒𝐮𝐫𝐠𝐞/𝐂𝐥𝐚𝐬𝐡 类型规则 𝗹𝗶𝘀𝘁 与 模块 𝐦𝐨𝐝𝐮𝐥𝐞 的解析使用
----------------------------------------------------------
0️⃣ 在 ⟦订阅链接⟧ 后加 "#" 使用, 不同参数用 "&" 连接 
⚠️ ☞ "你的订阅连接#emoji=1&tfo=1&in=香港+台湾"
❖ 951+ 本地/iCloud 路径也支持 "#in=xxx&out=yyy"；路径参数优先，未提供时兼容资源片段第 ① 行的 #参数
❖ 分流/重写支持行首说明 {# note #}：950+ 保留说明，旧版仅输出规则正文；筛选、替换和策略修改只作用于正文
❖ 🚦 支持中文, "操作" 以下特殊字符时请先替换(URL-Encode) 🚦
  ∎ "+"⇒"%2B", 空格⇒"%20", "@"⇒"%40", "&"⇒"%26", "."⇒"\.", ","⇒"%2C"

1️⃣ ⟦𝐬𝐞𝐫𝐯𝐞𝐫 节点⟧ ➠ 参数说明:
⦿ emoji=1(国行设备用2)/-1, 添加/删除节点名内地区旗帜;
⦿ geoip-name=1，配合方案2与 emoji=1/2，将名称开头已有的两位国家代码同步为本次检测结果；保留改名前排序，默认关闭，rename 改名优先;
⦿ udp=1/-1, tfo=1/-1, 分别强制开启(关闭) 𝐮𝐝𝐩-𝐫𝐞𝐥𝐚𝐲/𝐟𝐚𝐬𝐭-𝐨𝐩𝐞𝐧;
⦿ uot=1, 开启 udp-over-tcp=true选项（仅限SS(R)）
⦿ cert=1/-1/domain, 分别开启/关闭 𝐭𝐥𝐬 证书验证；938+ 支持 domain 作为 tls-verification 校验证书域名，省略时沿用来源;
  ❖ csha/psha, tls-cert-sha256 以及 tls-pubkey-sha256 参数
  ❖ alpn, 标准 TLS 节点（含 WSS）的 ALPN，填写 h2、http/1.1 或有效的十六进制
⦿ in, out, regex, regout 分别为 保留、删除、正则保留、正则删除 节点;
  ❖ in/out 仅对节点名匹配生效, 多参数(逻辑"或")用 "+", 逻辑"与"用 "." 表示;
  ❖ regex/regout 对节点的完整信息进行匹配(类型、端口、加密等);
  ❖ 示范: "in=香港.0\.2倍率+台湾&out=BGP&regex=iplc"
⦿ rename 重命名, "旧名@新名", "前缀@", "@后缀", 用 "+" 连接多个参数;
  ❖ 删除字段: "字段1.字段2☠️", 想删除 "." 时用 "\." 替代
  ❖ 示范: "rename=香港@𝐇𝐊+[𝐒𝐒]@+@[1𝐗]+流量.0\.2☠️"
  ❖ 先执行 rrname，再执行 replace 和 rename，最后处理地区旗帜
⦿ replace 正则替换节点中字段, 可用于重命名/更改加密方式等
  ❖ replace=regex1@𝘀𝘁𝗿1+regex2@𝘀𝘁𝗿2
⦿ ptn/npt=1-8, 将节点名英文/数字替换成样式 ⇒ 🅰/🄰/𝐀/𝗮/𝔸/𝕒/ᵃ/ᴬ, ①\❶\⓵\𝟙\¹\₁\𝟏\𝟷
⦿ delreg, 利用正则表达式来删除 "节点名" 中的字段(⚠️ 慎用)
⦿ aead=-1, 关闭 Vmess 的 AEAD 参数
⦿ host=xxx, 修改已有 host , 如要增加host，请用☠️结尾
⦿ obfs=vhttp/shttp, 指定 obfs=shadowsocks-http 或 obfs=vmess-http 的特殊需求
⦿ tsession=0/1/2, 0/1 代表关闭 tls-session-ticket/reuse，2 表示全部关闭
⦿ checkurl=xxx , 指定 server_check_url 参数
⦿ sort=1/-1 按节点名排序，x 随机，0 沿用原顺序
  ❖ 用 < 或 > 连接关键词或正则时，匹配整条节点配置并分组排序
  ❖ sort=🇭🇰>🇸🇬>🇯🇵>🇺🇸 , 靠前排序
  ❖ sort=IEPL<IPLC<BGP , 靠后排序
⦿ sort-group=PrivateNET>PublicNET，在每个 sort 分组内按节点名关键词再次排序；未匹配的放在该组最后
  ❖ sortx=1/-1，指定组内名称正序/逆序；配合 sort-group 时按数字大小排列编号
⦿ info=1, 开启通知提示机场 ✈️ 流量信息(如有提供);
  ❖ SIP008 订阅的已用和剩余流量可随解析结果回传，也可用 info=1 查看
⦿ flow=2022-06-02:1000:54, 订阅到期时间:总流量:已用流量
⦿ 占位符，可用于 rename/replace 等操作
  ❖ $type0～$type8 用于插入节点类型标签，支持 HY2 和 MIERU。$type 与 $type8 同义
    ∎ rename=@|$type2
    ∎ 样式分别为 "𝐬𝐬","𝐒𝐒","🅢🅢","🆂🆂","ⓢⓢ","🅂🅂","𝕊𝕊","ˢˢ","SS"
  ❖ $types 输出普通缩写，$type0s～$type8s 输出对应字形，$typeu 输出统一的上标缩写
    ∎ 缩写：SS、SR、SK、VM、VL、TR、AT、HT、HY、MI
    ∎ AnyTLS 示例：$types → AT，$type5s → 🄰🅃，$typeu → ᴬᵀ
  ❖ $index0/1/2/3/4/5/6/7/8 占位符，将节点的序号作为可操作参数，如
    ∎ rename=@「$index1」
    ∎ 样式分别为 1\①\❶\⓵\𝟙\¹\₁\𝟏\𝟷
  ❖ $emoji1/2 占位符, 将emoji(🇭🇰 等)作为可操作参数
    ∎ rename=@「$emoji1」
  ❖ $tag 占位符，将订阅的 tag 作为可操作参数，如
    ∎ 可接数字以单独给 tag 添加字母/数字样式
    ∎ rename=@「$tag34」, 样式同下边的 ptn/npt
⦿ ⟦进阶参数⟧: 𝘀𝗳𝗶𝗹𝘁𝗲𝗿/𝘀𝗿𝗲𝗻𝗮𝗺𝗲, 传入一段 base64 编码的脚本, 可用于更为复杂的[过滤/重命名] 需求
  ❖ 说明: https://github.com/KOP-XIAO/QuantumultX/pull/9

2⃣️ ⟦𝐫𝐞𝐰𝐫𝐢𝐭𝐞 重写⟧/⟦𝐟𝐢𝐥𝐭𝐞𝐫 分流⟧ ➠ 参数说明:
⦿ 分流资源可直接读取 𝐕2𝐫𝐚𝐲𝐍 路由规则 JSON 数组，支持域名及 IP 段。
⦿ in, out, 根据关键词 保留/禁用 相关分流、重写规则;
⦿ inhn, outhn, “保留/删除”主机名(𝒉𝒐𝒔𝒕𝒏𝒂𝒎𝒆);
  ❖ 示范: 禁用 "淘宝比价" 及 "weibo" 的 js 同主机名
  𝐡𝐭𝐭𝐩𝐬://𝐦𝐲𝐥𝐢𝐬𝐭#out=tb_price.js+wb_ad.js&outhn=weibo
⦿ regex/regout, 正则保留/删除, 请自行折腾正则表达式;
  ❖ 可与 in(hn)/out(hn) 一起使用，in(hn)/out(hn) 会优先执行;
  ❖ 对 𝒉𝒐𝒔𝒕𝒏𝒂𝒎𝒆 & 𝐫𝐞𝐰𝐫𝐢𝐭𝐞/𝐟𝐢𝐥𝐭𝐞𝐫 同时生效(⚠️ 慎用)
⦿ policy 参数, 用于直接指定策略组，或为 𝐒𝐮𝐫𝐠𝐞 类型 𝗿𝘂𝗹𝗲-𝘀𝗲𝘁 生成策略组(默认"𝐒𝐡𝐚𝐰𝐧"策略组);
⦿ pset=regex1@policy1+regex2@policy2, 为同一分流规则中不同关键词(允许正则表达式)指定不同策略组;
⦿ replace 参数, 正则替换 𝐟𝐢𝐥𝐭𝐞𝐫/𝐫𝐞𝐰𝐫𝐢𝐭𝐞 内容, regex@newregex;
  ❖ pset/replace 的正则可直接使用 +。正则中的 @ 写作 %40，右侧文本中的 + 写作 %2B。
  ❖ 将淘宝比价中脚本替换成 lite 版本(如有此版本的脚本)
    ∎ replace=(price)(.*)@$1_lite$2
⦿ dst=rewrite/filter，分别为将 𝐦𝐨𝐝𝐮𝐥𝐞&𝗿𝘂𝗹𝗲-𝘀𝗲𝘁 转换成 重写/分流;
  ❖ ⚠️ 默认将 𝐦𝐨𝐝𝐮𝐥𝐞 转换到重写, 𝗿𝘂𝗹𝗲-𝘀𝗲𝘁 转成分流
  ❖ 需要转换拒绝类 url-regex 时，将资源添加到重写；build 844+ 可同时保留分流规则。
  ❖ ⚠️ 把 𝐦𝐨𝐝𝐮𝐥𝐞 中的分流规则转换时, 必须要加 dst=filter
⦿ cdn=1, 将 github 脚本的地址转换成免翻墙 fastly.jsdelivr.net/gh
⦿ fcr=1/2/3, 为分流规则添加 force-cellular/multi-interface/multi-interface-balance 参数，强制移动数据/混合数据/负载均衡
⦿ via=接口, 为分流规则添加 via-interface 参数, 0 表示 via-interface=%TUN%
⦿ relay=目标策略名, 批量将节点订阅转换为ip/host规则，用于实现代理链

3⃣️ 其他参数
⦿ build 921+ 的远程 HTTP(S) 资源可用 UA=1，以 Shadowrocket 的 User-Agent 重拉一次
  ❖ user-agent=ExampleClient%2F1.0，指定自定义 User-Agent，有值时优先使用
  ❖ 远程节点订阅默认用 Quantumult X，首轮无法导入且符合条件时换 UA 重试一次。链接参数 UA=0 关闭自动重试
  ❖ 面板「UA 替换」可选 Shadowrocket、Surge iOS、Stash、Loon iOS、Mihomo 或 Clash Verge Rev
⦿ 通知参数 ntf=0/1，每次刷新最多显示一条解析结果
  ❖ 𝘀𝗲𝗿𝘃𝗲𝗿/𝗿𝗲𝘄𝗿𝗶𝘁𝗲/𝗳𝗶𝗹𝘁𝗲𝗿 默认提示跳过及异常。ntf=0 仅关键提醒，ntf=1 显示结果汇总
  ❖ 未导入条目按原因归组，每组最多显示三条原始 URI 或规则
  ❖ cnt=1 高于 ntf。节点显示完整保留列表，重写和分流附规则类型预览
  ❖ dbg=1 或 type=X 在已有横幅上补充输入格式
⦿ sfilter/srename 通过资源链接或路径的 #参数 设置，脚本须为每个输入节点返回一项结果
⦿ 类型参数 type=domain-set/rule/module/list/nodes
  ❖ 当解析器未能正确识别类型时, 可尝试使用此参数强制指定
⦿ 隐藏参数 hide=0, 禁用筛除的分流/重写，默认方式为删除
⦿ profile=111 , URL-Scheme 添加 QuanX 类型配置中远程资源
----------------------------------------------------------
*/

/**
* 使用说明，
0️⃣ 在QuantumultX 配置文件中[general] 部分，加入 
resource_parser_url = https://raw.githubusercontent.com/hsdmore/QuantumultX/refs/heads/master/Scripts/resource-parser.js
⚠️⚠️如提示"没有自定义解析器"，请长按右下角图标后点击左侧刷新按钮，更新资源，后台退出 app，直到出现解析器说明

------------------------------
*/

// ==== Parser Helper UI by Quantumult-X (918+) ====
var $parser = $parser || {};

// schema：作者声明的全部参数（不带 value）
$parser.hashSchema = function () {
  // helper 必须定义在函数体内部 —— 协议要求三个函数自包含
  function _overrideOptions() {
    return [
      { label: "沿用来源", value: "" },
      { label: "强制开启", value: "1" },
      { label: "强制关闭", value: "-1" }
    ];
  }
  function _emojiOptions() {
    return [
      { label: "沿用旗帜", value: "" },
      { label: "添加旗帜（外版）", value: "1" },
      { label: "添加旗帜（国行）", value: "2" },
      { label: "移除旗帜", value: "-1" }
    ];
  }
  function _ptnOptions() {
    return [
      { label: "原样", value: "" },
      { label: "🅰🅱 实心方块", value: "1" },
      { label: "🄰🄱 描边方块", value: "2" },
      { label: "𝐀𝐁 加粗", value: "3" },
      { label: "𝗮𝗯 加粗小写", value: "4" },
      { label: "𝔸𝔹 双线", value: "5" },
      { label: "𝕒𝕓 双线小写", value: "6" },
      { label: "ᵃᵇ 小写上标", value: "7" },
      { label: "ᴬᴮ 大写上标", value: "8" }
    ];
  }
  function _nptOptions() {
    return [
      { label: "原样", value: "" },
      { label: "①②③ 圈号", value: "1" },
      { label: "❶❷❸ 实心圈号", value: "2" },
      { label: "⓵⓶⓷ 双圈", value: "3" },
      { label: "𝟙𝟚𝟛 双线", value: "4" },
      { label: "¹²³ 上标", value: "5" },
      { label: "₁₂₃ 下标", value: "6" },
      { label: "𝟏𝟐𝟑 粗体", value: "7" },
      { label: "𝟷𝟸𝟹 等宽", value: "8" }
    ];
  }

  function _notificationItems(node) {
    return [
      { type: "select", key: "ntf", label: "解析通知",
        description: "用 ntf 设置解析通知。正常导入及筛选无匹配项时默认静默。",
        options: [
          { label: "异常提醒（默认）", value: "" },
          { label: "仅关键提醒", value: "0" },
          { label: "显示汇总", value: "1" }
        ] },
      { type: "switch", key: "cnt", label: node ? "节点明细" : "规则预览",
        description: node ? "用 cnt 列出保留节点的完整配置，优先于解析通知设置。" :
          "用 cnt 查看最多 10 条输出规则的位置和类型，优先于解析通知设置。",
        onValue: "1", offValue: "" }
    ];
  }

  function _userAgentItems() {
    var build = typeof $environment !== "undefined" && $environment ?
      Number(String($environment.version || "").split("build")[1]) : NaN;
    var link = resource.link;
    if ((build > 0 && build < 921) ||
        (typeof link === "string" && link && !/^https?:\/\//i.test(link))) return [];

    var automatic = resourceType === "server";
    var presets = [
      { label: "Surge iOS", agent: "Surge iOS/3618" },
      { label: "Stash", agent: "Stash" },
      { label: "Loon iOS", agent: "Loon/991 CFNetwork/3896.100.1.1.1 Darwin/27.0.0" },
      { label: "Mihomo（Clash.Meta）", agent: "clash.meta" },
      { label: "Clash Verge Rev", agent: "clash-verge/v2.5.10" }
    ];
    return [{
      type: "select", key: "UA", label: "UA 替换",
      description: (automatic ? "默认先用 Quantumult X。节点订阅无法导入且符合条件时自动换 UA 重取一次。" : "") +
        "build 921+ 的远程 HTTP(S) 资源可用所选 UA 重取一次。Shadowrocket 对应 UA=1，自定义使用 user-agent。",
      options: [
        { label: automatic ? "自动重试（默认）" : "Quantumult X 默认", value: "" },
        { label: "Shadowrocket", value: "UA=1" }
      ].concat(presets.map(function (preset) {
        return { label: preset.label, value: "user-agent=" + encodeURIComponent(preset.agent) };
      }))
    }];
  }

  function _ruleFilterGroup(rewrite) {
    var regexTarget = rewrite ? "规则正文和主机名" : "规则正文";
    return {
      type: "group",
      title: "🔎 规则筛选",
      items: [
        { type: "tags", key: "in", label: "保留规则",
          description: "用 in 保留正文命中任一关键词的规则。", placeholder: "weibo" },
        { type: "tags", key: "out", label: "排除规则",
          description: "用 out 排除正文命中任一关键词的规则。", placeholder: "ad.example.com" },
        { type: "select", key: "hide", label: "筛除处理",
          description: (rewrite ? "hide=0 将关键词筛除的规则保留为禁用。" :
            "同时使用 in 和 out 时，hide=0 仅将 out 命中的规则保留为禁用。") + "正则筛除直接移除。",
          options: [
            { label: "移除（默认）", value: "1" },
            { label: "保留为禁用", value: "0" }
          ] },
        { type: "text", key: "regex", label: "正则保留",
          description: "用 regex 匹配" + regexTarget + "，保留命中的条目。", placeholder: "weibo|bilibili" },
        { type: "text", key: "regout", label: "正则排除",
          description: "用 regout 匹配" + regexTarget + "，排除命中的条目。", placeholder: "ad|tracking" }
      ]
    };
  }

  var formatHelp = "用 type 手动指定来源格式，默认自动识别。";
  var replaceHelp = "填写 正则@替换文本。多项用 + 连接。正则中的 @ 写作 %40，替换文本中的 + 写作 %2B。";
  var resource = typeof $resource === "undefined" || !$resource ? {} : $resource;
  var resourceType = String(resource.type || "").toLowerCase();
  if (resourceType === "server" || resourceType === "uri") {
    return {
      version: 1,
      sections: [
        { type: "group", title: "🔎 节点筛选",
          items: [
            { type: "tags", key: "in", label: "保留节点",
              description: "用 in 按节点名匹配，命中任一标签即可保留。同一标签内用 . 连接时须同时命中，字面点写作 \\.",
              placeholder: "香港.IPLC" },
            { type: "tags", key: "out", label: "排除节点",
              description: "用 out 按节点名排除，关键词写法同 in。", placeholder: "BGP.试用" },
            { type: "text", key: "regex", label: "正则保留",
              description: "用 regex 匹配整条配置，保留命中的节点。", placeholder: "香港|IPLC" },
            { type: "text", key: "regout", label: "正则排除",
              description: "用 regout 匹配整条配置，排除命中的节点。", placeholder: "试用|到期" }
          ] },
        { type: "group", title: "🏷️ 命名排序",
          items: [
            { type: "text", key: "rename", label: "节点改名",
              description: "用 rename 改名，填 旧名@新名、前缀@ 或 @后缀。可直接输入空格。多项用 + 连接，末尾加 ☠️ 可删除片段。",
              placeholder: "香港@HK+@[1X]" },
            { type: "text", key: "rrname", label: "前置改名",
              description: "用 rrname 先于正则替换和节点改名执行，写法同 rename。",
              placeholder: "香港@HK" },
            { type: "select", key: "emoji", label: "地区旗帜",
              description: "用 emoji 添加、移除或沿用节点名中的旗帜。",
              options: _emojiOptions() },
            { type: "select", key: "geoip-name", label: "地区代码",
              description: "配合方案2和 emoji=1/2，本次检测成功后替换名称开头已有的两位国家代码，例如 DE 改为 AT，并保留改名前的排序位置。rename 手动改名优先；无检测结果时保留原名。",
              options: [
                { label: "保留原代码", value: "" },
                { label: "跟随检测地区", value: "1" }
              ] },
            { type: "select", key: "ptn", label: "字母样式",
              description: "用 ptn 调整节点名中的英文字母。", options: _ptnOptions() },
            { type: "select", key: "npt", label: "数字样式",
              description: "用 npt 调整节点名中的数字。", options: _nptOptions() },
            { type: "text", key: "sort", label: "节点排序",
              description: "用 sort 在改名与旗帜处理后排序。1 正序，-1 逆序，x 随机，0 沿用原序。用 > 或 < 连接关键词或正则，可直接输入空格，按整条配置分组。",
              placeholder: "🇭🇰>🇯🇵>🇺🇸" },
            { type: "text", key: "sort-group", label: "组内类型顺序",
              description: "在每个 sort 分组内按节点名关键词排序，用 > 连接；不区分大小写，未匹配的放在该组最后。",
              placeholder: "PrivateNET>PublicNET" },
            { type: "select", key: "sortx", label: "组内名称顺序",
              description: "1 正序，-1 逆序；配合 sort-group 时，编号按数字大小排序。",
              options: [
                { label: "沿用原顺序", value: "" },
                { label: "正序", value: "1" },
                { label: "逆序", value: "-1" }
              ] }
          ] },
        { type: "group", title: "🔌 连接设置",
          items: [
            { type: "select", key: "udp", label: "UDP 中继",
              description: "用 udp 为支持的协议设置 UDP 中继，留空沿用来源。", options: _overrideOptions() },
            { type: "select", key: "tfo", label: "TCP Fast Open",
              description: "用 tfo 为支持的协议设置 TCP Fast Open，留空沿用来源。", options: _overrideOptions() },
            { type: "switch", key: "uot", label: "UDP over TCP",
              description: "用 uot 为 SS/SSR 节点启用 UDP over TCP（build 665+）。",
              onValue: "1", offValue: "" },
            { type: "select", key: "aead", label: "VMess AEAD",
              description: "用 aead 调整 VMess AEAD，留空沿用来源。", options: _overrideOptions() },
            { type: "text", key: "cert", label: "证书校验",
              description: "cert 填 1 开启，-1 关闭。build 938+ 可填独立于握手 SNI 的校验域名。",
              placeholder: "1 / -1 / cert.example.com" },
            { type: "text", key: "host", label: "主机名",
              description: "用 host 替换 TLS 或混淆主机名。协议支持时，末尾加 ☠️ 可补写缺失字段。",
              placeholder: "cdn.example.com" },
            { type: "text", key: "alpn", label: "TLS ALPN",
              description: "alpn 用于标准 TLS（含 WSS），可填 h2、http/1.1 或有效十六进制。",
              placeholder: "h2" },
            { type: "text", key: "checkurl", label: "测速地址",
              description: "checkurl 填完整测速 URL，可含查询参数。",
              placeholder: "https://example.com/ping", keyboard: "url" }
          ] },
        { type: "group", title: "🔔 通知与流量",
          items: _notificationItems(true).concat([
            { type: "switch", key: "info", label: "订阅流量",
              description: "用 info 显示有效流量数据，可并入解析通知。",
              onValue: "1", offValue: "" },
            { type: "text", key: "flow", label: "手填流量",
              description: "flow 可只填到期日，或填写 到期日:总量:已用量。用 info 查看摘要，流量单位为 GB。",
              placeholder: "2027-06-30:1000:54" }
          ]) },
        { type: "group", title: "⚙️ 高级设置",
          items: _userAgentItems().concat([
            { type: "select", key: "type", label: "来源格式",
              description: formatHelp,
              options: [
                { label: "自动识别", value: "" },
                { label: "节点订阅", value: "nodes" },
                { label: "节点列表", value: "list" },
                { label: "Clash", value: "clash" }
              ] },
            { type: "text", key: "replace", label: "正则替换",
              description: "用 replace 对整条节点配置做正则替换。" + replaceHelp,
              placeholder: "Example@Sample" }
          ]) }
      ]
    };
  }

  var isFilter = resourceType === "filter";
  var sections = [_ruleFilterGroup(!isFilter)];
  if (isFilter) {
    sections.push(
      { type: "group", title: "🧭 分流策略",
        items: [
          { type: "text", key: "policy", label: "统一策略",
            description: "用 policy 统一策略。留空沿用原策略，来源无策略时用 Shawn。",
            placeholder: "Proxy" },
          { type: "text", key: "pset", label: "策略映射",
            description: "pset 在 policy 之后生效。填 正则@策略，多项用 + 连接。正则中的 @ 写作 %40，策略名中的 + 写作 %2B。",
            placeholder: "weibo@Proxy" }
        ] },
      { type: "group", title: "🔗 网络路由",
        items: [
          { type: "select", key: "fcr", label: "接口模式",
            description: "用 fcr 设置分流规则的网络接口模式。",
            options: [
              { label: "沿用来源", value: "" },
              { label: "强制蜂窝数据", value: "1" },
              { label: "混合接口", value: "2" },
              { label: "负载均衡", value: "3" }
            ] },
          { type: "text", key: "via", label: "指定接口",
            description: "用 via 指定分流规则的接口名，填 0 使用 %TUN%。",
            placeholder: "0" },
          { type: "text", key: "relay", label: "代理链",
            description: "用 relay 将节点订阅转成分流规则。填中转策略或节点名。以分流资源添加订阅，并关闭该引用的「策略偏好」。",
            placeholder: "中转策略组或节点名" }
        ] }
    );
  } else {
    sections.push(
      { type: "group", title: "🌐 主机筛选",
        items: [
          { type: "tags", key: "inhn", label: "保留主机名",
            description: "用 inhn 保留 hostname 列表中命中任一关键词的主机名。", placeholder: "api.example.com" },
          { type: "tags", key: "outhn", label: "排除主机名",
            description: "用 outhn 排除 hostname 列表中命中任一关键词的主机名。", placeholder: "ad.example.com" }
        ] },
      { type: "group", title: "✏️ 规则编辑",
        items: [
          { type: "text", key: "replace", label: "正则替换",
            description: "用 replace 对规则正文和合并后的主机名做正则替换。" + replaceHelp,
            placeholder: "example@sample" },
          { type: "switch", key: "cdn", label: "链接转 CDN",
            description: "用 cdn 将重写规则中的 GitHub Raw 链接改为 jsDelivr 链接。",
            onValue: "1", offValue: "" }
        ] }
    );
  }

  sections.push({
    type: "group",
    title: "🔔 通知设置",
    items: _notificationItems(false)
  });
  var typeOptions = [{ label: "自动识别", value: "" }];
  if (isFilter) {
    typeOptions.push({ label: "分流规则", value: "rule" }, { label: "域名集合", value: "domain-set" });
  } else {
    typeOptions.push({ label: "Surge 模块", value: "module" });
  }
  var conversion = [
    { type: "select", key: "type", label: "来源格式", description: formatHelp, options: typeOptions },
    { type: "select", key: "dst", label: "转换目标",
      description: "用 dst 指定转换目标，默认将 Surge 模块转为重写，规则集转为分流。",
      options: [
        { label: "自动转换", value: "" },
        { label: "重写", value: "rewrite" },
        { label: "分流", value: "filter" }
      ] }
  ];
  if (isFilter) {
    conversion.push({ type: "text", key: "replace", label: "正则替换",
      description: "用 replace 对规则正文做正则替换，保留行首说明。" + replaceHelp,
      placeholder: "example@sample" });
  }
  sections.push({ type: "group", title: "⚙️ 高级设置", items: conversion.concat(_userAgentItems()) });
  return {version: 1, sections: sections};
};

// 复合表达式只转换空格，保留已有的转义与分隔符。
const spaceEncodedTextKeys = ["rename", "sort"];

// hashToUI：回填已声明的字段，保留未识别参数的原文。
$parser.hashToUI = function (hash) {
  if (!hash) return { version: 1, sections: [], unknown: "" };

  var schema = $parser.hashSchema();
  var allItems = Object.create(null);
  schema.sections.forEach(function (g) {
    g.items.forEach(function (it) { allItems[it.key] = it; });
  });

  var pairs = hash.split("&");
  var values = Object.create(null);
  var unknown = [];
  var customUserAgent;
  var decodedTextKeys = ["checkurl", "regex", "regout", "policy", "relay", "sort-group"];

  pairs.forEach(function (p) {
    if (!p) return;
    var eq = p.indexOf("=");
    var k = eq < 1 ? "" : p.substring(0, eq).trim();
    if (k === "tls-verification" && allItems.cert) k = "cert";
    var raw = p.substring(eq + 1);
    if (k === "user-agent" && allItems.UA) {
      if (customUserAgent === undefined) customUserAgent = raw;
      return;
    }
    var meta = allItems[k];
    if (!meta) {
      unknown.push(p);
      return;
    }
    if (k in values) return;
    if ((k === "type" && raw === "X") || (k === "flow" && Number(raw) === 1)) {
      // 预置诊断值只在原始链接里保留。dbg 未声明，已由同一透传机制处理。
      values[k] = undefined;
      unknown.push(p);
      return;
    }
    if (meta.type === "switch") {
      // CDN 以非空值开启。其他开关兼容手写的 0。
      if (raw === meta.onValue || raw === meta.offValue || (raw === "0" && k !== "cdn")) {
        values[k] = raw === meta.onValue;
      } else {
        values[k] = undefined;
        unknown.push(p);
      }
      return;
    }
    try {
      if (spaceEncodedTextKeys.includes(k)) raw = raw.replace(/%20/g, " ");
      values[k] = meta.type === "tags" ? raw.split("+").filter(Boolean).map(decodeURIComponent) :
        decodedTextKeys.includes(k) ? decodeURIComponent(raw) : raw;
    } catch (err) {
      // 保存时原样交还无法解码的值，避免改变旧链接的含义。
      values[k] = undefined;
      unknown.push(p);
    }
  });

  // 单选项携带对应的 UA 参数，保留旧链接中预设与自定义值的组合。
  if (values.UA !== undefined) {
    var defaultUA = values.UA === "0" &&
      (typeof $resource === "undefined" || String($resource?.type || "").toLowerCase() !== "server");
    values.UA = values.UA && !defaultUA ? "UA=" + values.UA : "";
  }
  if (customUserAgent !== undefined) {
    try {
      var agent = decodeURIComponent(customUserAgent);
      var blank = !agent.trim() && !/[\x00-\x1f\x7f-\x9f\u2028\u2029]/.test(agent);
      customUserAgent = blank ? "" : encodeURIComponent(agent);
    } catch (err) {
      // 保留无法解码的原值，选择新预设时会替换它。
    }
    if (customUserAgent) values.UA = [values.UA, "user-agent=" + customUserAgent].filter(Boolean).join("&");
    else if (values.UA === undefined) values.UA = "";
  }

  var sections = [];

  schema.sections.forEach(function (g) {
    var items = [];
    g.items.forEach(function (it) {
      if (values[it.key] === undefined) return;

      var clone = JSON.parse(JSON.stringify(it));
      clone.value = values[it.key];
      if (it.type === "select") {
        if (it.key === "udp" || it.key === "tfo") {
          var number = Number(clone.value);
          if (number === 0 || number === 1 || number === -1) clone.value = number === 0 ? "" : String(number);
        } else if (it.key === "aead" && clone.value !== "") {
          clone.value = clone.value == -1 ? "-1" : "1";
        }
        if (!clone.options.some(function (option) { return option.value === clone.value; })) {
          var label = "保留现有值（" + clone.value + "）";
          if (it.key === "UA") label = clone.value === "UA=0" ? "已关闭自动重试" : "保留现有 UA";
          clone.options.push({ label: label, value: clone.value });
        }
      }

      items.push(clone);
    });

    if (items.length) {
      sections.push({
        type: "group",
        title: g.title,
        description: g.description,
        items: items
      });
    }
  });

  return {
    version: 1,
    sections: sections,
    unknown: unknown.join("&")
  };
};


// uiToHash：按字段语法写入 fragment，透传未识别参数。
$parser.uiToHash = function (values) {
  var schema = $parser.hashSchema();
  var allItems = Object.create(null);
  schema.sections.forEach(function (g) {
    g.items.forEach(function (it) { allItems[it.key] = it; });
  });

  var parts = [];
  var decodedTextKeys = ["checkurl", "regex", "regout", "policy", "relay", "user-agent", "sort-group"];

  Object.keys(values).forEach(function (k) {
    if (k === "__unknown") return;
    var v = values[k];
    if (v == null) return;
    if (k === "UA") {
      if (/^(?:UA=[^&]*(?:&user-agent=[^&]*)?|user-agent=[^&]*)$/.test(v)) parts.push(v);
      return;
    }
    var meta = allItems[k];
    var serialized;

    if (meta && meta.type === "switch") {
      serialized = v ? meta.onValue : meta.offValue;
    } else if (meta && meta.type === "tags") {
      serialized = v.filter(Boolean).map(encodeURIComponent).join("+");
      if (!serialized) return;
    } else {
      serialized = String(v);
      if (k === "policy" && !serialized.trim()) return;
      if (serialized === "" && ["udp", "tfo", "aead", "user-agent"].includes(k)) return;
      if (decodedTextKeys.includes(k)) serialized = encodeURIComponent(serialized);
      else if (spaceEncodedTextKeys.includes(k)) serialized = serialized.replace(/ /g, "%20");
    }

    // 复合字段按原语法处理，保留 + 和 @ 等分隔符。
    parts.push(k + "=" + serialized.replace(/&/g, "%26"));
  });

  if (typeof values.__unknown === "string" && values.__unknown) parts.push(values.__unknown);
  return parts.join("&");
};

// end ==== Parser Helper UI by Quantumult-X (918+) ====



//beginning 解析器正常使用，調試註釋此部分


//
let version = typeof $environment != "undefined" && $environment ? Number(String($environment.version || "").split("build")[1]) : 0

const UA_Retry= "Shadowrocket/3218 CFNetwork/3860.600.12 Darwin/25.5.0 iPhone18,1"
const currentUA = $resource.user_agent;
const inRetry = currentUA && currentUA.length > 0;

let link0 = typeof $resource.link == "string" ? $resource.link : ""
let content0 = typeof $resource.content == "string" ? $resource.content : ""
let subinfo = $resource.info
// 更新时检测的本地包装必须通过签名验证；普通订阅仍走原有流程。
var GeoIPLiveRuntime = null, GeoIPLivePacket = null, GeoIPLiveError = ""
var GeoIPLivePlan = $resource.__qx_geoip_live_plan
var GeoIPLiveCountries = Object.create(null)
if (GeoIPLivePlan && typeof GeoIPLivePlan === "object") {
  GeoIPLiveRuntime = QXGeoIPLive()
  GeoIPLiveCountries = GeoIPLivePlan.countries || Object.create(null)
} else if (/^\s*\{\s*"qx_geoip_live"\s*:/.test(content0)) {
  try {
    GeoIPLiveRuntime = QXGeoIPLive()
    GeoIPLivePacket = GeoIPLiveRuntime.open(content0, link0, Math.floor(Date.now() / 1000))
    content0 = GeoIPLivePacket.content
    if (GeoIPLivePacket.info !== undefined) subinfo = GeoIPLivePacket.info
  } catch (err) { GeoIPLiveError = "自动地区检测数据校验失败，请更新辅助规则与解析器后重试。" }
} else if (typeof currentUA == "string" && currentUA.indexOf("QXGeoIP/2 ") === 0) {
  // 第二步的重试没有经过辅助重写（超时或未拦截）：按名称重新解析会把已实测的旗帜换掉，
  // 所以报错并保留现有节点，等下次更新。
  GeoIPLiveError = "自动地区检测第二步未完成，已保留现有节点。"
}
// 本地中转将原订阅和已检测的地区一同提供；解析器自身不联网或读取持久存储。
var GeoIPCountryCache = Object.create(null)
var GeoIPRuntime = null
var GeoIPCacheHits = Object.create(null)
if (/^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\]):\d+\/qxgeoip\/[A-Za-z0-9_-]{32,64}\/sub\/[a-z0-9_-]{1,32}(?:[?#]|$)/i.test(link0) &&
    content0.length <= 8 * 1024 * 1024 && /^\s*\{/.test(content0) && content0.slice(0, 100).indexOf('"qx_geoip_bridge"') !== -1) {
  try {
    var geoPacket = JSON.parse(content0)
    if (geoPacket.qx_geoip_bridge === 1 && typeof geoPacket.content === "string") {
      GeoIPRuntime = QXGeoIPHelpers()
      GeoIPCountryCache = GeoIPRuntime.cache(geoPacket.cache, Math.floor(Date.now() / 1000))
      content0 = geoPacket.content
    }
  } catch (err) { /* 无效包装按原格式处理，不套用地区缓存。 */ }
}
var invalidParameter = false

function GeoIPCountryForServer(server) {
  if (GeoIPLiveRuntime) {
    var liveCode = QXGeoIPHelpers().country(GeoIPLiveCountries[GeoIPLiveRuntime.identity(server)])
    return liveCode
  }
  if (!GeoIPRuntime) return ""
  var key = GeoIPRuntime.identity(server)
  var record = key && GeoIPCountryCache[key]
  if (!record) return ""
  GeoIPCacheHits[key] = true
  return record.country
}

function DecodeParameter(value) {
  try { return decodeURIComponent(value) }
  catch (err) {
    invalidParameter = true
    return ""
  }
}

const ADDRes = `quantumult-x:///add-resource?remote-resource=url-encoded-json`
const Field = {
  "filter" : "filter_remote",
  "rewrite": "rewrite_remote",
  "server" : "server_remote"
}  

const subtag = typeof $resource.tag != "undefined" ? $resource.tag : "";


// 文件路径的 hash 从 build 951 起可用；旧式本地首行参数必须以 #key= 开头，不能读取说明块中的 #。
var firstResourceLine = content0.split("\n")[0].trim();
const remoteResource = /^https?:\/\//i.test(link0)
var useLinkParameters = remoteResource || (version >= 951 && link0.includes("#"))
var para = useLinkParameters ? link0 :
  (/^#[ \t]*[a-z][\w-]*=/i.test(firstResourceLine) ? firstResourceLine : "");
var para1 = para.slice(para.indexOf("#") + 1).replace(/\$type/g,"node_type_para_prefix").replace(/\$emoji/g,"node_emoji_flag_prefix").replace(/\$tag/g,"node_tag_prefix").replace(/\$index/g,"node_index_prefix") //防止参数中其它位置也存在"#"
// 分隔后只按完整键名读取，保留值中的等号，转义按各参数的语法处理。
var resourceParams = new Map()
if (para.includes("#")) {
  for (var pair of para1.split("&")) {
    var separator = pair.indexOf("=")
    if (separator < 1) continue
    var key = pair.slice(0, separator).trim()
    if (!resourceParams.has(key)) resourceParams.set(key, pair.slice(separator + 1))
  }
}
const Base64 = new Base64Code()
const escapeRegExp = str => str.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')

function KeywordParameter(key) {
  var terms = (resourceParams.get(key) ?? "").split("+").filter(Boolean)
  return terms.length ? terms.map(DecodeParameter) : null
}
function RegexParameter(key) {
  return resourceParams.has(key) ? DecodeParameter(resourceParams.get(key)).replace(/，/g, ",") : null
}

var assignmentError = ""
function CompileAssignments(key, flags) {
  var input = resourceParams.get(key) ?? ""
  if (!input.trim()) return []
  var start = 0, separator = -1, pairs = []
  try {
    for (var i = 0; i <= input.length; i++) {
      if (input[i] == "\\" && i + 1 < input.length) {
        i++
      } else if (input[i] == "@" && separator < 0) {
        separator = i
      } else if (i == input.length || (input[i] == "+" && separator >= 0)) {
        if (separator <= start) throw new Error("缺少正则或 @")
        var source = decodeURIComponent(input.slice(start, separator))
        var value = decodeURIComponent(input.slice(separator + 1, i)).replace(/\\([+@])/g, "$1")
        if (key == "pset") {
          value = value.trim()
          if (!value || !ValidPolicy(value)) throw new Error("策略无效")
        } else {
          source = source.replace(/，/g, ",")
          value = value.replace(/，/g, ",")
        }
        pairs.push({pattern: new RegExp(source, flags), value})
        start = i + 1
        separator = -1
      }
    }
    return pairs
  } catch (err) {
    assignmentError ||= key + " 参数无效，请检查正则、@ 分隔符和目标值。"
    return []
  }
}

function ValidPolicy(value) {
  return !/[,\x00-\x1f\x7f\u0085\u2028\u2029]/.test(value)
}

var retryUserAgent = ""
var invalidUserAgent = false
if (remoteResource && version >= 921 && !inRetry) {
  var agent = DecodeParameter(resourceParams.get("user-agent") ?? "")
  invalidUserAgent = /[\x00-\x1f\x7f-\x9f\u2028\u2029]/.test(agent)
  retryUserAgent = agent.trim() || (resourceParams.get("UA") === "1" ? UA_Retry : "")
}
var Pinfo = resourceParams.get("info") === "1"
var Pin0 = KeywordParameter("in")
var Pout0 = KeywordParameter("out")
var Psfilter = useLinkParameters && resourceParams.get("sfilter") ? Base64.decode(resourceParams.get("sfilter"), true) : ""
var Preg = RegexParameter("regex")
var Pregout = RegexParameter("regout")
var Pregdel = RegexParameter("delreg")
var Phin0 = KeywordParameter("inhn")
var Phout0 = KeywordParameter("outhn")
var Preplace = CompileAssignments("replace", "gmi")
var Pemoji = resourceParams.get("emoji") ?? null
var PGeoIPName = resourceParams.get("geoip-name") === "1"
var GeoIPManualNameServers = Object.create(null)
var GeoIPSortOrigins = null
// 仅记录 rename 显式设置的图标；rrname 等操作保持原有行为。
var RenameEmojiServers = Object.create(null);
var Pdbg = resourceParams.get("dbg") === "1"
var Pudp0 = resourceParams.get("udp") ?? 0
var Ptfo0 = resourceParams.get("tfo") ?? 0
var Prname = resourceParams.has("rename") ? resourceParams.get("rename").split("+") : null
var Psrename = useLinkParameters && resourceParams.get("srename") ? Base64.decode(resourceParams.get("srename"), true) : ""
var Prrname = resourceParams.has("rrname") ? resourceParams.get("rrname").split("+") : null
var Psuffix = resourceParams.get("suffix") ?? 0
var Ppolicy = DecodeParameter(resourceParams.get("policy") ?? "").trim()
if (!ValidPolicy(Ppolicy)) assignmentError ||= "policy 参数无效，请检查策略名称。"
var Ppolicyset = CompileAssignments("pset", "")
var certKey = [...resourceParams.keys()].find(key => key === "cert" || key === "tls-verification")
var Pcert0 = resourceParams.get(certKey)
var Psort0 = resourceParams.get("sort") ?? 0
var PsortX = resourceParams.get("sortx") ?? 0
var PsortGroup = DecodeParameter(resourceParams.get("sort-group") ?? "").split(">").map(item => item.trim().toLowerCase()).filter(Boolean)
if (PsortGroup.some(item => item.indexOf("<") != -1)) assignmentError ||= "sort-group 请用 > 连接节点名关键词。"
var PTls13 = resourceParams.get("tls13") ?? 0
var notificationOption = resourceParams.get("ntf")
var Pntf0 = notificationOption === "0" || notificationOption === "1" ? Number(notificationOption) : 2
var Phide = resourceParams.get("hide") ?? 1
var Pb64 = resourceParams.get("b64") ?? 0
var Pcnt = resourceParams.get("cnt") === "1"
var Pcap = resourceParams.get("cap") ?? ""
var Pptn = resourceParams.get("ptn") ?? ""
var Pnptn = resourceParams.get("npt") ?? ""
var Pcdn = resourceParams.get("cdn") ?? ""
var total = ""
var Pdel = resourceParams.get("del") ?? 0
var typeU = resourceParams.get("type") ?? ""
var Pdst = resourceParams.get("dst")
var Pfcr = resourceParams.get("fcr") ?? ""
var Pvia = resourceParams.get("via") ?? ""
const ruleInterfaceModes = ["force-cellular", "multi-interface", "multi-interface-balance"]
const ruleViaInterface = /^via-interface\s*=\s*\S+$/i
const ruleRegexLine = /^(?:domain|url)-regex\s*,/i
const rewriteProfileSection = /^[ \t]*\[(?:body rewrite|filter(?:_local)?|header rewrite|map local|mitm|rewrite(?:_local)?|rule|script|url rewrite)\][ \t]*\r?$/im
var Paead = resourceParams.get("aead") ?? ""
var Phost = resourceParams.get("host") ?? ""
var Pcsha256 = version >= 646 ? resourceParams.get("csha") ?? "" : ""
var Ppsha256 = version >= 646 ? resourceParams.get("psha") ?? "" : ""
var typeQ = $resource.type ? String($resource.type).toLowerCase() : "unsupported"
var PRelay = DecodeParameter(resourceParams.get("relay") ?? "")
var PUOT = version >= 665 ? resourceParams.get("uot") ?? "" : ""
var PcheckU = DecodeParameter(resourceParams.get("checkurl") ?? "")
typeQ = PRelay != "" ? "server" : typeQ
const nodeTarget = /^(?:server|uri|unsupported)$/i.test(typeQ)
var typec = ""
var Pflow = resourceParams.get("flow") ?? 0
var PProfile = resourceParams.get("profile") ?? 0
var Palpn = nodeTarget && version >= 712 ? ALPNValue(DecodeParameter(resourceParams.get("alpn") ?? "")) : ""
var Pobfs = version >= 770 ? resourceParams.get("obfs") ?? "" : ""
var Psession = version >= 771 ? resourceParams.get("tsession") ?? "" : ""
// 0/1 代表关闭 session-ticket/reuse，2 表示全部关闭。
var Pmix = version>=844? 1 : 0 // allow rewrite and filter mix from version 844
var Pjsonjq = version>=845? 0 : 1 // allow jsonjq from version 845

// tls-verification 参数修复说明 ⟦2026-07-21 17:47:28 +08⟧
// Quantumult X build 938+ 支持 tls-verification=domain；旧版仍只输出 true/false，避免旧客户端误读域名值。
function TLSCertDomainValue(Pcert0) {
  var raw = Pcert0 === undefined || Pcert0 === null ? "" : String(Pcert0).trim();
  if (raw === "") return "";
  try { raw = decodeURIComponent(raw); } catch (e) {}
  raw = raw.trim();
  var low = raw.toLowerCase();
  if (low === "1" || low === "true") return "true";
  if (low === "-1" || low === "0" || low === "false") return "false";
  if (version >= 938 && /^(?=.{1,253}$)(?!-)(?:[A-Za-z0-9-]{1,63}\.)+[A-Za-z0-9-]{2,63}$/.test(raw)) {
    return raw;
  }
  return "";
}

function TLSCertParam(override, sourceVerification) {
  var value = TLSCertDomainValue(override) || sourceVerification || "true"
  return "tls-verification=" + value
}

function QXNodeField(line, key) {
  var match = new RegExp(",[ \\t]*" + key + "[ \\t]*=([^,]*)", "i").exec(line)
  return match ? match[1].trim() : undefined
}

function TLSFromSkipVerify(value, verifyName) {
  if (typeof value == "string") value = value.trim()
  var skip = NodeBool(value === "" ? undefined : value, false)
  var name = NodeVerifyName(verifyName)
  if (skip && name) NodeInvalid("证书校验开关与校验域名冲突")
  return skip ? "false" : name || "true"
}

function ProxyOption(line, key) {
  var value = QXNodeField(line, key)
  return value === undefined ? value : value.replace(/^(["'])([\s\S]*)\1$/, "$2")
}

function TLSFromProxyLine(line) {
  if (ProxyOption(line, "server-cert-fingerprint-sha256") || ProxyOption(line, "client-cert")) {
    NodeInvalid("当前目标格式无法等价保留 Surge 指纹或客户端证书")
  }
  return TLSFromSkipVerify(ProxyOption(line, "skip-cert-verify"), ProxyOption(line, "server-cert-verify-name"))
}

function ProxyTLSHost(line) {
  var sni = ProxyOption(line, "sni") || ProxyOption(line, "tls-name")
  if (sni && sni.toLowerCase() == "off") NodeInvalid("当前目标格式无法保留禁用 SNI 的设置")
  return TLSHostValue(sni)
}

function TLSHostValue(value) {
  if (value === undefined || value === "") return ""
  if (!NodeSafeValue(value)) NodeInvalid("TLS 握手域名或 WebSocket Host 无法安全表示")
  return value
}

function TLSWebSocketHost(sni, host) {
  sni = TLSHostValue(sni)
  host = TLSHostValue(host)
  if (sni && host && sni.toLowerCase() != host.toLowerCase()) {
    NodeInvalid("当前目标格式无法分别保留 WebSocket Host 和 TLS 握手域名")
  }
  return sni || host
}

function VLESSWebSocketTLS(sni, host, verification, override, source) {
  sni = TLSHostValue(sni)
  host = TLSHostValue(host)
  if (!sni || !host || sni.toLowerCase() == host.toLowerCase()) return {host: sni || host, verification}
  if (sni.toLowerCase() == "off" || !NodeHostname(host)) {
    return {host: TLSWebSocketHost(sni, host), verification}
  }
  if (!Phost) {
    // WSS 以 Host 路由请求。可单独指定证书校验域名时，保留来源的有效校验对象。
    if (!TLSCertDomainValue(override) && !Pcsha256 && !Ppsha256 && (!verification || verification == "true") &&
        sni.includes(".") && NodeHostname(sni)) {
      verification = TLSCertDomainValue(sni) || verification
    }
    source.tlsAdjustment ??= {protocol: "vless",
      reason: "已按来源 WebSocket Host 导入，Quantumult X 同时用该域名发起 TLS 握手"}
  }
  return {host, verification}
}

function TLSFromURI(uri) {
  var query = uri.split("#", 1)[0].split("?").slice(1).join("?")
  var verification = ""
  for (var match of query.matchAll(/(?:^|&)(?:allowinsecure|insecure)=([^&]*)/gi)) {
    var value = TLSFromSkipVerify(decodeURIComponent(match[1]))
    if (verification && value != verification) NodeInvalid("URI 证书校验开关冲突")
    verification = value
  }
  var name = /(?:^|&)vcn=([^&]*)/i.exec(query)
  return name ? TLSFromSkipVerify(verification == "false", decodeURIComponent(name[1])) : verification
}

function HasTLSTransport(line) {
  return /,\s*(?:over-tls\s*=\s*true|obfs\s*=\s*(?:over-tls|wss))\s*(?=,|$)/i.test(line)
}

var PNS=0 // 不支持的节点统计
var HY2Supported = Number.isInteger(version) && version >= 965
var MieruSupported = Number.isInteger(version) && version >= 968
const nodeProtocolLabels = {
  hysteria2: "Hysteria 2", hy2: "Hysteria 2", hysteria: "Hysteria",
  mieru: "mieru", mierus: "mieru", tuic: "TUIC", wireguard: "WireGuard", wg: "WireGuard",
  vless: "VLESS", vmess: "VMess", anytls: "AnyTLS", trojan: "Trojan",
  ss: "Shadowsocks", shadowsocks: "Shadowsocks", ssr: "ShadowsocksR", shadowsocksr: "ShadowsocksR",
  ssd: "SSD", http: "HTTP", https: "HTTPS", socks: "SOCKS", socks5: "SOCKS5", ssocks: "SOCKS"
}
const nodeSkipped = new Map()
const nodeTLSAdjustments = []
const preparedNodeSources = []
const noticeExampleLimit = 3
const noticeDetailNumbers = ["1️⃣", "2️⃣", "3️⃣"]
const noticeDetailLimit = noticeDetailNumbers.length
const nodeIssues = []
const githubRawHint = "请使用 GitHub 原始文件（Raw）链接。"
const clashProviderEntries = new Map()
var loonProfile, loonRemote, loonConnections, rocketProfile
if (nodeTarget && !useLinkParameters && (resourceParams.get("sfilter") || resourceParams.get("srename"))) {
  nodeIssues.push("脚本参数需在资源链接或路径的 #参数 中设置。")
}
const nodeCounts = {filtered: 0, duplicates: 0, renamed: 0, unnamed: 0, emptyList: false}
const noticeSeparator = " | "
const unsupportedProtocolMessage = "Quantumult X 版本暂未支持此协议"
var nodeFlow = ""

function ProfileSelection() {
  return PProfile == 0 ? "111" : PProfile == 1 ? "001" : PProfile == 8 ? "010" :
    PProfile == 9 ? "011" : String(PProfile)
}

function ProfileRemoteResources(body) {
  var selection = ProfileSelection()
  var sections = body.split(/^[ \t]*\[([\w-]+)\][ \t]*\r?$/m)
  var resources = {}
  var fields = [Field.server, Field.filter, Field.rewrite]
  fields.forEach(function (field, index) {
    if (selection[index] != "1") return
    var section = sections.findIndex((part, i) => i % 2 == 1 && part.toLowerCase() == field)
    if (section < 0) return
    var rows = sections[section + 1].split("\n").map(row => row.trim()).filter(row => /^https?:\/\/[^/?#\s,]+/i.test(row))
    if (rows.length) resources[field] = rows
  })
  return resources
}

function ReadProxyProfileSections(body) {
  if (!/^(?:[ \t]*(?:(?:[#;]|\/\/)[^\r\n]*)?\r?\n)*[ \t]*\[[a-z][a-z -]*\][ \t]*(?:\r?\n|$)/i.test(body)) return
  var parts = body.split(/^[ \t]*\[([a-z][a-z -]*)\][ \t]*\r?$/im)
  var sections = Object.create(null)
  for (var i = 1; i + 1 < parts.length; i += 2) {
    var key = parts[i].toLowerCase()
    sections[key] = (sections[key] ?? "") + parts[i + 1]
  }
  return sections
}

function ReadLoonProfile(body, sections = ReadProxyProfileSections(body)) {
  if (!sections) return
  var proxyRows = sections.proxy?.split("\n")
  var loonURI = /^[ \t]*(?:ssr?|vmess|vless|trojan|hysteria2|hy2|anytls|mierus):\/\//i
  if (["remote proxy", "remote rule", "remote rewrite", "proxy chain"].some(key => key in sections) ||
      IsLoonPlugin() && sections.rule !== undefined ||
      proxyRows && (sections.dns !== undefined || proxyRows.some(row => IsLoonNode(row)) ||
        proxyRows.some(row => loonURI.test(row)) && proxyRows.every(row => IsRuleMetadata(row) || loonURI.test(row)))) {
    return sections
  }
}

function ReadShadowrocketProfile(sections) {
  if (!sections || IsLoonPlugin() ||
      ["remote proxy", "remote rule", "remote rewrite", "proxy chain", "rewrite"].some(key => key in sections)) return
  var nodeRows = sections.proxy?.split("\n")
  if (nodeRows?.some(ShadowrocketProxyKind) ||
      (sections.proxy !== undefined || sections.rule !== undefined || sections["url rewrite"] !== undefined) &&
      /^[ \t]*(?:always-reject-url-rewrite|dns-direct-system|udp-policy-not-supported-behaviour)[ \t]*=/im.test(sections.general ?? "")) {
    return sections
  }
}

function SelectShadowrocketProfile() {
  var kind = Pdst === "filter" || Pdst === "rewrite" ? Pdst : nodeTarget ? "server" : typeQ
  typec = kind + "-shadowrocket"
  if (kind == "server") {
    content0 = rocketProfile.proxy ?? ""
    return "Subs"
  }
  if (kind == "filter") {
    content0 = rocketProfile.rule ?? ""
    return "Rule"
  }
  content0 = Object.keys(rocketProfile)
    .filter(section => ["url rewrite", "header rewrite", "body rewrite", "map local", "script", "mitm"].includes(section))
    .map(section => "[" + section + "]\n" + rocketProfile[section]).join("\n")
  return "sgmodule"
}

function SelectLoonProfile() {
  var kind = Pdst === "filter" || Pdst === "rewrite" ? Pdst : nodeTarget ? "server" : typeQ
  if (kind == "server" && IsLoonPlugin() && loonProfile.proxy === undefined) {
    typec = "rewrite-loon"
    return "wrong-field"
  }
  loonRemote = LoonRemoteResources(loonProfile, kind == "server" && !PRelay ? ["server", "filter", "rewrite"] : [kind])
  if (kind == "server") {
    typec = "server-loon"
    content0 = loonProfile.proxy ?? ""
    loonConnections = ReadLoonConnections(loonProfile)
    nodeCounts.emptyList = content0.split("\n").every(IsRuleMetadata)
    return "Subs"
  }
  if (kind == "rewrite") {
    typec = "rewrite-loon"
    content0 = Object.keys(loonProfile).filter(section => ["rule", "rewrite", "url rewrite", "script", "mitm"].includes(section))
      .map(section => "[" + section + "]\n" + loonProfile[section]).join("\n")
    return "sgmodule"
  }
  typec = "filter-loon"
  content0 = loonProfile.rule ?? ""
  return "Rule"
}

function LoonRemoteResources(sections, kinds) {
  var result = {resources: {}, count: 0, skipped: 0}
  for (var kind of kinds) {
    var section = {"server": "remote proxy", "filter": "remote rule", "rewrite": "remote rewrite"}[kind]
    var entries = new Set()
    for (var row of (sections[section] ?? "").split("\n")) {
      if (IsRuleMetadata(row)) continue
      try {
        var entry = LoonRemoteEntry(row.trim(), kind)
        entries.add(entry)
      } catch (err) {
        result.skipped++
      }
    }
    if (entries.size) {
      result.resources[Field[kind]] = [...entries]
      result.count += entries.size
    }
  }
  return result
}

function LoonRemoteEntry(row, kind) {
  var parts = SplitLoonFields(row)
  var url = parts.shift()
  var name = ""
  var label = !/^(?:https?:\/\/|")/i.test(url) && /^([^=]+)=\s*(.+)$/.exec(url)
  if (label) {
    name = label[1].trim()
    url = label[2]
  }
  url = LoonUnquote(url).split("#", 1)[0]
  var address = /^https?:\/\/(\[[a-f\d:.]+\]|[a-z\d.-]+)(?::(\d{1,5}))?(?=[/?]|$)/i.exec(url)
  if (!address || url == link0.split("#", 1)[0]) NodeInvalid("Loon 远程资源地址无效")
  NodeHost(address[1])
  if (address[2]) NodePort(address[2])
  var options = ReadLoonOptions(parts)
  var booleanParams = {"udp": "udp", "fast-open": "tfo", "vmess-aead": "aead", "skip-cert-verify": "cert"}
  if (Object.keys(options).some(key => !/^(?:tag|enable|enabled|policy|interval|update-interval|img-url)$/.test(key) &&
      !(kind == "server" && (/^(?:parser-enabled?|block-quic|flexible-sni)$/.test(key) ||
        Object.prototype.hasOwnProperty.call(booleanParams, key))))) {
    NodeInvalid("Loon 远程资源含无法等价保留的选项")
  }
  var parserEnabled = NodeBool(options["parser-enabled"], true)
  if (options["parser-enable"] !== undefined) {
    var alias = NodeBool(options["parser-enable"])
    if (options["parser-enabled"] !== undefined && parserEnabled !== alias) NodeInvalid("Loon 远程解析开关冲突")
    parserEnabled = alias
  }
  var blockQUIC = /^(?:default)?$/i.test(options["block-quic"] ?? "") ? false : NodeBool(options["block-quic"])
  if (NodeBool(options["flexible-sni"], false) ||
      blockQUIC && !/^(?:false|0)$/i.test(options.udp ?? "")) NodeInvalid("Loon 远程资源含无法等价保留的连接选项")
  var parameters = []
  if (kind == "server") {
    for (var [key, parameter] of Object.entries(booleanParams)) {
      var value = options[key]
      if (value !== undefined && !/^default$/i.test(value)) {
        var enabled = NodeBool(value)
        parameters.push(parameter + "=" + ((key == "skip-cert-verify" ? !enabled : enabled) ? "1" : "-1"))
      }
    }
  }
  if (!parserEnabled && parameters.length) NodeInvalid("关闭解析器时无法保留 Loon 订阅连接覆盖参数")
  name = options.tag || name || "Loon 远程资源"
  if (!ValidPolicy(name)) NodeInvalid("Loon 远程资源名称无效")
  var entry = ResourceRemoteEntry(url + (parameters.length ? "#" + parameters.join("&") : ""), name, parserEnabled)
  if (!entry) NodeInvalid("Loon 远程资源地址无效")
  var enabled = NodeBool(options.enabled ?? options.enable, undefined)
  if (enabled !== undefined) entry += ", enabled=" + enabled
  var interval = options["update-interval"] ?? options.interval
  if (interval !== undefined) {
    if (!/^-?\d+$/.test(interval) || !Number.isSafeInteger(Number(interval))) NodeInvalid("Loon 远程资源间隔无效")
    entry += ", update-interval=" + Number(interval)
  }
  if (options.policy) {
    if (kind != "filter" || !ValidPolicy(options.policy)) NodeInvalid("Loon 远程资源策略无法等价保留")
    entry += ", force-policy=" + NormalizeRulePolicy(options.policy)
  }
  return entry
}

function LoonRemoteAction() {
  return loonRemote?.count && !(version && version < 670) ? AddResourceURL(loonRemote.resources) : undefined
}

function LoonRemoteDetails(action) {
  var details = []
  if (loonRemote?.count) details.push("发现 " + loonRemote.count + " 条 Loon 远程资源。" +
    (action ? "点按通知，在资源添加页确认。" : "请从源配置复制地址后手动添加。"))
  if (loonRemote?.skipped) details.push(loonRemote.skipped + " 条 Loon 远程资源需手动处理，涉及地址或附加设置。")
  return details
}

//
//流量信息
//{bytes_used: 1073741824, bytes_remaining: 2147483648, expire_date: 1653193966}}
var Finfo={}
var manualFlowSummary = ""
if (Pflow && Pflow != 1) {
  var flowValues = Pflow.split(":")
  var flowDate = Date.parse(flowValues[0]) / 1000
  var flowTotal = Number(flowValues[1] || 0) * 1024 ** 3
  var flowUsed = Number(flowValues[2] || 0) * 1024 ** 3
  if (Number.isFinite(flowDate) && Number.isFinite(flowTotal) && Number.isFinite(flowUsed) && flowTotal >= 0 && flowUsed >= 0) {
    Finfo = {bytes_used: flowUsed, bytes_remaining: flowTotal ? Math.max(0, flowTotal - flowUsed) : 1, expire_date: flowDate}
    if (Pinfo) manualFlowSummary = FlowSummary(flowTotal, flowUsed, flowDate)
  }
}

//STATUS=🚀↑:0.62GB,↓:15.1GB,TOT:200GB💡Expires:2026-08-02
//status=🚀↑:0.83gb,↓:17.73gb,tot:200gb💡expires:2026-08-02
//2026-05-06 for shadowrocket sub with flow-info-fake server
function Rocket_flow(info) {
  var upload = /↑:\s*(\d+(?:\.\d+)?)gb/i.exec(info)
  var download = /↓:\s*(\d+(?:\.\d+)?)gb/i.exec(info)
  var total = /tot:\s*(\d+(?:\.\d+)?)gb/i.exec(info)
  var expiry = /expires:\s*(\d{4}-\d{2}-\d{2})(?!\d)/i.exec(info)
  var bytes = 1024 ** 3
  var used = upload && download ? (Number(upload[1]) + Number(download[1])) * bytes : NaN
  var quota = total ? Number(total[1]) * bytes : NaN
  var date = expiry ? FlowExpiry(expiry[1]) : NaN
  if (Number.isFinite(used) && Number.isFinite(quota)) {
    Finfo = {bytes_used: used, bytes_remaining: quota ? Math.max(0, quota - used) : 1}
    if (Number.isFinite(date)) Finfo.expire_date = date
    manualFlowSummary = ""
  }
  if (Pinfo && !nodeFlow) nodeFlow = FlowSummary(quota, used, date)
}

//花漾字 pattern
var pat=[]
pat[0] = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
pat[1] = ["🅰","🅱","🅲","🅳","🅴","🅵","🅶","🅷","🅸","🅹","🅺","🅻","🅼","🅽","🅾","🅿","🆀","🆁","🆂","🆃","🆄","🆅","🆆","🆇","🆈","🆉"]
pat[2] = ["🄰","🄱","🄲","🄳","🄴","🄵","🄶","🄷","🄸","🄹","🄺","🄻","🄼","🄽","🄾","🄿","🅀","🅁","🅂","🅃","🅄","🅅","🅆","🅇","🅈","🅉"]
pat[3] = ["𝐀","𝐁","𝐂","𝐃","𝐄","𝐅","𝐆","𝐇","𝐈","𝐉","𝐊","𝐋","𝐌","𝐍","𝐎","𝐏","𝐐","𝐑","𝐒","𝐓","𝐔","𝐕","𝐖","𝐗","𝐘","𝐙"]
pat[4] = ["𝗮","𝗯","𝗰","𝗱","𝗲","𝗳","𝗴","𝗵","i","𝗷","𝗸","𝗹","𝗺","𝗻","𝗼","𝗽","𝗾","𝗿","𝘀","𝐭","𝘂","𝘃","𝘄","𝘅","𝘆","𝘇"]
pat[5] = ["𝔸","𝔹","ℂ","𝔻","𝔼","𝔽","𝔾","ℍ","𝕀","𝕁","𝕂","𝕃","𝕄","ℕ","𝕆","ℙ","ℚ","ℝ","𝕊","𝕋","𝕌","𝕍","𝕎","𝕏","𝕐","ℤ"]
pat[6] = ["𝕒","𝕓","𝕔","𝕕","𝕖","𝕗","𝕘","𝕙","𝕚","𝕛","𝕜","𝕝","𝕞","𝕟","𝕠","𝕡","𝕢","𝕣","𝕤","𝕥","𝕦","𝕧","𝕨","𝕩","𝕪","𝕫"]
pat[7] = ["ᵃ","ᵇ","ᶜ","ᵈ","ᵉ","ᶠ","ᵍ","ʰ","ⁱ","ʲ","ᵏ","ˡ","ᵐ","ⁿ","ᵒ","ᵖ","ᵒ⃒","ʳ","ˢ","ᵗ","ᵘ","ᵛ","ʷ","ˣ","ʸ","ᙆ"]
pat[8] = ["ᴬ","ᴮ","ᒼ","ᴰ","ᴱ","ᶠ","ᴳ","ᴴ","ᴵ","ᴶ","ᴷ","ᴸ","ᴹ","ᴺ","ᴼ","ᴾ","ᴼ̴","ᴿ","ˢ","ᵀ","ᵁ","ᵛ","ᵂ","ˣ","ʸ","ᙆ"]

// 花式数字
var patn=[]
patn[0] = ["0","1","2","3","4","5","6","7","8","9"]
patn[1] = [ '⓪', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨' ]
patn[2] = [ '⓪', '❶', '❷', '❸', '❹', '❺', '❻', '❼', '❽', '❾' ]
patn[3] = [ '⓪', '⓵', '⓶', '⓷', '⓸', '⓹', '⓺', '⓼', '⓻', '⓽' ]
patn[4] = [ '𝟘', '𝟙', '𝟚', '𝟛', '𝟜', '𝟝', '𝟞', '𝟟', '𝟠', '𝟡' ]
patn[5] = [ '⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹' ]
patn[6] = [ '₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉' ]
patn[7] = ["𝟎","𝟏","𝟐","𝟑","𝟒","𝟓","𝟔","𝟳","𝟖","𝟗"]
patn[8] = ["𝟶","𝟷","𝟸","𝟹","𝟺","𝟻","𝟼","𝟽","𝟾","𝟿"]


// 花漾字类型标签，索引 8 用于 $type 或 $type8。
const nodeTypeStyles = {
  "shadowsocks": ["𝐬𝐬", "𝐒𝐒", "🅢🅢", "🆂🆂", "ⓢⓢ", "🅂🅂", "𝕊𝕊", "ˢˢ", "SS"],
  "shadowsocksr": ["𝐬𝐬𝐫", "𝐒𝐒𝐑", "🅢🅢🅡", "🆂🆂🆁", "ⓢⓢⓡ", "🅂🅂🅁", "𝕊𝕊ℝ", "ˢˢʳ", "SSR"],
  "vmess": ["𝐯𝐦𝐞𝐬𝐬", "𝐕𝐌𝐄𝐒𝐒", "🅥🅜🅔🅢🅢", "🆅🅼🅴🆂🆂", "ⓥⓜⓔⓢⓢ", "🅅🄼🄴🅂🅂", "𝕍𝕞𝕖𝕤𝕤", "ᵛᵐᵉˢˢ", "VMESS"],
  "trojan": ["𝐭𝐫𝐨𝐣𝐚𝐧", "𝐓𝐑𝐎𝐉𝐀𝐍", "🅣🅡🅞🅙🅐🅝", "🆃🆁🅾🅹🅰🅽", "ⓣⓡⓞⓙⓐⓝ", "🅃🅁🄾🄹🄰🄽", "𝕋𝕣𝕠𝕛𝕒𝕟", "ᵀʳᵒʲᵃⁿ", "TROJAN"],
  "http": ["𝐡𝐭𝐭𝐩", "𝐇𝐓𝐓𝐏", "🅗🅣🅣🅟", "🅷🆃🆃🅿", "ⓗⓣⓣⓟ", "🄷🅃🅃🄿", "𝕙𝕥𝕥𝕡", "ʰᵗᵗᵖ", "HTTP"],
  "socks5": ["𝐬𝐨𝗰𝗸𝐬", "𝐒𝐎𝐂𝐊𝐒", "🅢🅞🅒🅚🅢", "🆂🅾🅲🅺🆂", "ⓢⓞⓒⓚⓢ", "🅂🄾🄲🄺🅂", "𝕤𝕠𝕔𝕜𝕤", "ˢᵒᶜᵏˢ", "SOCKS"],
  "vless": ["𝐯𝐥𝐞𝐬𝐬", "𝐕𝐋𝐄𝐒𝐒", "🅥🅛🅔🅢🅢", "🆅🅻🅴🆂🆂", "ⓥⓛⓔⓢⓢ", "🅅🄻🄴🅂🅂", "𝕍𝕝𝕖𝕤𝕤", "ᵛˡᵉˢˢ", "VLESS"],
  "anytls": ["𝐚𝐧𝐲𝐭𝐥𝐬", "𝐀𝐍𝐘𝐓𝐋𝐒", "🅐🅝🅨🅣🅛🅢", "🅰🅽🆈🆃🅻🆂", "ⓐⓝⓨⓣⓛⓢ", "🄰🄽🅈🅃🄻🅂", "𝔸𝕟𝕪𝕥𝕝𝕤", "ᴬⁿʸᵗˡˢ", "𝖠𝖭𝖸𝖳𝖫𝖲"],
  "hysteria2": ["𝐡𝐲𝟐", "𝐇𝐘𝟐", "🅗🅨❷", "🅷🆈2", "ⓗⓨ②", "🄷🅈2", "𝕙𝕪𝟚", "ʰʸ²", "HY2"],
  "mieru": ["𝐦𝐢𝐞𝐫𝐮", "𝐌𝐈𝐄𝐑𝐔", "🅜🅘🅔🅡🅤", "🅼🅸🅴🆁🆄", "ⓜⓘⓔⓡⓤ", "🄼🄸🄴🅁🅄", "𝕞𝕚𝕖𝕣𝕦", "ᴹⁱᵉʳᵘ", "MIERU"]
}

// 缩写沿用相同的字形顺序，$typeu 直接选用第 7 项。
const shortNodeTypeStyles = {
  "shadowsocks": ["𝐬𝐬", "𝐒𝐒", "🅢🅢", "🆂🆂", "ⓢⓢ", "🅂🅂", "𝕊𝕊", "ˢˢ", "SS"],
  "shadowsocksr": ["𝐬𝐫", "𝐒𝐑", "🅢🅡", "🆂🆁", "ⓢⓡ", "🅂🅁", "𝕊ℝ", "ˢᴿ", "SR"],
  "vmess": ["𝐯𝐦", "𝐕𝐌", "🅥🅜", "🆅🅼", "ⓥⓜ", "🅅🄼", "𝕍𝕄", "ⱽᴹ", "VM"],
  "trojan": ["𝐭𝐫", "𝐓𝐑", "🅣🅡", "🆃🆁", "ⓣⓡ", "🅃🅁", "𝕋ℝ", "ᵀᴿ", "TR"],
  "http": ["𝐡𝐭", "𝐇𝐓", "🅗🅣", "🅷🆃", "ⓗⓣ", "🄷🅃", "ℍ𝕋", "ᴴᵀ", "HT"],
  "socks5": ["𝐬𝐤", "𝐒𝐊", "🅢🅚", "🆂🅺", "ⓢⓚ", "🅂🄺", "𝕊𝕂", "ˢᴷ", "SK"],
  "vless": ["𝐯𝐥", "𝐕𝐋", "🅥🅛", "🆅🅻", "ⓥⓛ", "🅅🄻", "𝕍𝕃", "ⱽᴸ", "VL"],
  "anytls": ["𝐚𝐭", "𝐀𝐓", "🅐🅣", "🅰🆃", "ⓐⓣ", "🄰🅃", "𝔸𝕋", "ᴬᵀ", "AT"],
  "hysteria2": ["𝐡𝐲", "𝐇𝐘", "🅗🅨", "🅷🆈", "ⓗⓨ", "🄷🅈", "ℍ𝕐", "ᴴʸ", "HY"],
  "mieru": ["𝐦𝐢", "𝐌𝐈", "🅜🅘", "🅼🅸", "ⓜⓘ", "🄼🄸", "𝕄𝕀", "ᴹᴵ", "MI"]
}

//避免json undefined错误的 函数
const getValue = (fn, defaultVaule) => {
  try {
    return fn();
  } catch (error) {
    return defaultVaule;
  }
};

var type0 = ""
// flag=1,2,3 分别为节点、重写、分流。
var flag = 1
var resourceError = ""
var rocketSubscription = nodeTarget && /^shadowrocket:\/\/add\/sub:\/\//i.test(content0.trim())
var rocketLink = rocketSubscription && /^shadowrocket:\/\/add\/(sub:\/\/[^?#\s]+)(?:\?([^#\r\n]*))?(?:#([^\r\n]*))?$/i.exec(content0.trim())
var subscriptionURL = SubscriptionURL(rocketLink ? rocketLink[1] : content0)
const autoRetryEligible = remoteResource && version >= 921 && !inRetry && typeQ === "server" &&
  !PRelay && PProfile == 0 && Pdst !== "filter" && Pdst !== "rewrite" &&
  !resourceParams.get("UA") && !retryUserAgent
var autoRetryAgent = ""

// 订阅二维码先引导添加资源，URL 的 #参数留给添加后的订阅解析。
if (GeoIPLivePacket && GeoIPLivePacket.stage === "result") {
  FinishResource({})
} else if (GeoIPLiveError) {
  FinishResource({error: GeoIPLiveError})
} else if (subscriptionURL) {
  type0 = "sub-http"
  FinishResource({content: ResourceParse()})
} else if (rocketSubscription) {
  NotifyNodeResult(0, {failed: true, nextStep: "订阅分享链接无效，请检查封装的 HTTP(S) 地址。"})
  FinishResource({error: "订阅分享链接无效，请检查封装的 HTTP(S) 地址。"})
} else if (retryUserAgent && !invalidParameter && !invalidUserAgent && !assignmentError && Palpn !== null) {
  FinishResource({retry: {user_agent: retryUserAgent}})
} else {
  total = Parser()
  if (autoRetryAgent) FinishResource({retry: {user_agent: autoRetryAgent}})
  else FinishResource(resourceError ? {error: resourceError} : {content: total, info: Finfo})
}

function FinishResource(result) {
  // Return the final parse exactly once: no second rename, numbering or shuffle.
  if (GeoIPLivePacket && GeoIPLivePacket.stage === "result") {
    if (GeoIPLivePacket.tag !== QXGeoIPHelpers().sha256(String(subtag))) {
      return $done({error: "自动地区检测的订阅标识不匹配，请重试更新。"})
    }
    return $done(GeoIPLivePacket.result)
  }
  if (GeoIPLivePlan && GeoIPLiveRuntime && typeof result.content === "string" && !PRelay && nodeTarget) {
    result.geoipNodes = GeoIPLiveRuntime.nodes(Base64.decode(result.content, true))
  }
  if (GeoIPLivePacket && GeoIPLivePacket.stage === "prepare" && nodeTarget &&
      (Pemoji == 1 || Pemoji == 2) && !inRetry && !invalidParameter && !assignmentError && !invalidUserAgent &&
      (typeof result.content === "string" || result.retry)) {
    if (version < 921) return $done({error: "更新时检测地区需要圈 X build 921 或更新版本。"})
    try {
      result.retry = {user_agent: GeoIPLiveRuntime.retry(GeoIPLivePacket, link0, subtag,
        result.retry ? result.retry.user_agent : "", version)}
    } catch (err) { return $done({error: "订阅参数过长，未启动自动地区检测。"}) }
  }
  return $done(result)
}

function FailResource(reason) {
  resourceError = reason
  return ""
}

function Parser() {
  if (Pinfo && nodeTarget) nodeFlow = SubFlow()
  var parameterError = assignmentError || (invalidParameter ? "资源参数编码无效，请检查百分号转义。" :
    invalidUserAgent ? "自定义 User-Agent 不能包含换行或控制字符。" :
    Palpn === null ? "ALPN 格式无效，请填写 h2、http/1.1 或有效的十六进制。" : "")
  if (parameterError) {
    if (nodeTarget) NotifyNodeResult(0, {failed: true, nextStep: parameterError})
    else NotifyResource("❌ 资源参数无效", [parameterError])
    return FailResource(parameterError)
  }
  try {
    if (/^https?:\/\/(?:www\.)?github\.com\//i.test(link0) && IsHTML(content0)) {
      content0 = ToRaw(content0)
    }
    if (typeQ === "rewrite" && (resourceParams.has("geoip-key") || resourceParams.has("geoip-host"))) {
      try { content0 = QXGeoIPConfig().apply(content0, resourceParams) }
      catch (err) { return FailResource("自动地区检测链接配置无效，请检查本机密钥、订阅域名和模板。") }
    }
    var loonLink = /^(?:https?:\/\/(?:www\.)?nsloon\.com\/openloon\/|loon:\/\/)import\?(plugin|nodelist|rules|sub)=(.+)$/i.exec(link0)
    if (loonLink) {
      var url = /^https?%3a/i.test(loonLink[2]) ? DecodeParameter(loonLink[2]) : loonLink[2]
      var section = {plugin: Field.rewrite, nodelist: Field.server, rules: Field.filter, sub: Field.server}[loonLink[1].toLowerCase()]
      var action = ResourceAddAction(url, section, "Loon 资源")
      NotifyResource("⚠️ 请添加 Loon 原始资源",
        [action ? "点按通知，在资源添加页确认原始链接。" : "请复制资源的原始链接后手动添加。"], "", action)
      return ""
    }
    var body = content0.trim()
    if (!body) return FailInput("订阅返回空内容", "请检查订阅地址和提供方的返回内容。", body)
    if (body.toLowerCase() == "wrong-link") return FailInput("资源链接无效", "请检查资源地址。")
    if (IsErrorResponse(body)) return FailInput("订阅返回错误信息", "请检查订阅地址、服务状态或 User-Agent。", body)
    // 有可添加条目的配置段优先识别，避免将远程链接当成节点 URI。
    var detectProfile = (!typeU || typeU == "X") && Pdst !== "filter" && Pdst !== "rewrite" && !PRelay &&
      /^(?:[ \t]*(?:[#;][^\r\n]*)?\r?\n)*[ \t]*\[[a-z][\w-]*\][ \t]*(?:\r?\n|$)/i.test(body)
    var profileResources = PProfile != 0 || detectProfile ? ProfileRemoteResources(body) : null
    if ((!profileResources || !Object.keys(profileResources).length) &&
        (!typeU || ["X", "nodes", "list", "rule", "module"].includes(typeU))) {
      var proxySections = ReadProxyProfileSections(body)
      if (proxySections) {
        rocketProfile = ReadShadowrocketProfile(proxySections)
        if (!rocketProfile) loonProfile = ReadLoonProfile(body, proxySections)
      }
    }
    if (PProfile != 0 && loonProfile) {
      var selection = ProfileSelection()
      profileResources = LoonRemoteResources(loonProfile,
        ["server", "filter", "rewrite"].filter((kind, index) => selection[index] == "1")).resources
    }
    var isProfile = PProfile != 0 || (profileResources && Object.keys(profileResources).length)
    var routingRules = isProfile ? undefined : ReadV2rayNRules(body)
    if (routingRules !== undefined) {
      typec = "filter-v2rayn"
      type0 = typeQ == "filter" || typeQ == "unsupported" ? "Rule" : "wrong-field"
      if (type0 == "Rule" && routingRules === null) {
        return FailInput("v2rayN 分流 JSON 无效", "请检查规则数组中的括号、引号和逗号。")
      }
    } else type0 = isProfile ? "profile" : rocketProfile ? SelectShadowrocketProfile() :
      loonProfile ? SelectLoonProfile() : Type_Check(content0)
    if (type0 == "wrong-field") {
      var kind = typec.split("-")[0]
      var category = {server: "节点", rewrite: "重写", filter: "分流"}[kind]
      var action = ResourceAddAction(link0, Field[kind], "重新添加的资源")
      var title = nodeTarget ? (PRelay ? "⚠️ 未生成代理链规则" : "⚠️ 节点未导入") : "⚠️ 资源添加类型有误"
      NotifyResource(title, [
        category ? "检测为" + category + "资源。" : "请检查资源格式和添加位置。",
        action ? "点按通知，在正确的资源分类中添加。" : "请在对应的资源分类中手动添加。"
      ], "", action)
      return ""
    }
    if (type0 == "web" || type0 == "JS-0") {
      var web = type0 == "web"
      var title = web ? "订阅返回网页" : "资源内容为 JavaScript"
      var step = web ? "请检查订阅是否有效，或确认提供方要求的 User-Agent。" : "请使用节点订阅或相应的重写资源链接。"
      return FailInput(title, step, web ? body : undefined)
    }
    if (type0 == "profile") {
      var resources = profileResources || ProfileRemoteResources(body)
      var labels = {server_remote: "节点", filter_remote: "分流", rewrite_remote: "重写"}
      var counts = Object.keys(resources).map(field => labels[field] + " " + resources[field].length + " 条")
      var action = counts.length && !(version && version < 670) ? AddResourceURL(resources) : undefined
      NotifyResource("ℹ️ 检测到完整配置", [
        action ? "点按通知，选择要添加的远程资源。" : "请从配置中复制所需资源并手动添加。"
      ], counts.join(noticeSeparator), action)
      return ""
    }

    return ResourceParse(body, routingRules)
  } catch (err) {
    var kind = flag == 2 || typeQ == "rewrite" ? "重写" : flag == 3 || typeQ == "filter" ? "分流" : "节点"
    var title = kind + "解析中断"
    var reason = err.nodeReason || title + "，请检查资源格式与解析参数。"
    if (kind == "节点") NotifyNodeResult(0, {failed: true, nextStep: reason})
    else NotifyResource("❌ " + title, [reason])
    return FailResource(reason)
  }
}

function IsHTML(content) {
  var body = content.trimStart()
  while (body.startsWith("<!--")) {
    var end = body.indexOf("-->")
    if (end < 0) return false
    body = body.slice(end + 3).trimStart()
  }
  return /^(?:<!doctype\s+html\b|<(?:html|head|body)\b)/i.test(body)
}

function IsErrorResponse(body) {
  if (/^(?:HTTP\/[0-9.]+\s+[45]\d\d(?:[ \t][^\r\n]*)?|(?:(?:401|403|404|429|500|502|503|504)[ \t]+)?(?:Unauthorized|Forbidden|Not Found|Too Many Requests|Internal Server Error|Bad Gateway|Service Unavailable|Gateway Timeout))\.?$/i.test(body)) {
    return true
  }
  if (!/^\{/.test(body) || !/"(?:errors?|message|msg|status|code|success)"\s*:/i.test(body)) return false
  try {
    var response = JSON.parse(body)
    if (Array.isArray(response.proxies) || Array.isArray(response.servers) || Array.isArray(response.payload)) return false
    var providers = response["proxy-providers"]
    var groups = response["proxy-groups"]
    if (response.success !== false && !/^[45]\d\d$/.test(String(response.status ?? response.code)) &&
        (providers && typeof providers == "object" && !Array.isArray(providers) && Object.keys(providers).length ||
         Array.isArray(groups) && groups.some(group => Array.isArray(group?.["use-url"])))) return false
    return ["error", "errors", "message", "msg"].some(key => key in response) ||
      response.success === false || /^[45]\d\d$/.test(String(response.status ?? response.code))
  } catch (err) {
    return false
  }
}

function RequestNodeUARetry(body) {
  if (!autoRetryEligible || body === undefined) return false
  if (body && (/^\[\s*\]$/.test(body) || body.split("\n").every(IsRuleMetadata))) return false
  // 没有节点时，筛选正则尚未编译。
  try {
    if (Preg) new RegExp(Preg, "i")
    if (Pregout) new RegExp(Pregout, "i")
  } catch (err) {
    return false
  }

  var message = body.slice(0, 4096)
  if (message.startsWith("{") && message.length === body.length) {
    try {
      var response = JSON.parse(message)
      var error = response.error
      message = [response.status, response.code, response.message, response.msg, error, error?.code, error?.message]
        .filter(value => typeof value == "number" || typeof value == "string")
        .map(value => String(value).trim()).join("\n")
    } catch (err) {}
  } else if (IsHTML(message)) {
    var headings = [...message.matchAll(/<(title|h1)\b[^>]*>([^<]*)<\/\1\s*>/gi)]
    message = headings.length ? headings.map(match => match[2].trim()).join("\n") :
      message.replace(/<!--[\s\S]*?-->|<[^>]*>/g, " ").trim()
  }

  message = message.replace(/_/g, " ")
  if (/^(?:HTTP\/[\d.]+[ \t]+)?(?:401|429|5\d\d)(?=[:\s.]|$)/im.test(message) ||
      /\b(?:too many requests|rate limit(?:ed| exceeded)|internal server error|bad gateway|service unavailable|gateway timeout)\b/i.test(message)) return false
  if (/^(?:expired|login|log in|sign in)(?:[.!]?$|[ \t]+[-–|][ \t]+)/im.test(message) ||
      /\b(?:unauthorized|(?:subscription|account|link|token) (?:has |is )?expired|(?:invalid|expired) (?:credentials|subscription|token)|(?:please|must) (?:log in|sign in)|login required)\b/i.test(message) ||
      /(?:订阅|訂閱|套餐|令牌|账号|帳號)(?:链接|連結)?(?:已经|已經|已)?(?:过期|過期|到期|失效|无效|無效)|(?:请|請)(?:先|重新)?(?:登录|登入)|请求过多|請求過多|服务不可用|服務不可用/.test(message)) return false

  // 仅从明确的客户端要求选择内置 UA。
  var hint = /(?:\b(?:please use|must use|requires?|only supports?)\s+|(?:请使用|請使用|请改用|請改用|仅支持|僅支援|只支持|只支援|必须使用|必須使用)\s*)(shadowrocket|surge|stash|loon|mihomo|clash\.meta|clash verge rev)(?![\w-]|\.\w)/i.exec(message)
  var presets = {
    shadowrocket: UA_Retry, surge: "Surge iOS/3618", stash: "Stash",
    loon: "Loon/991 CFNetwork/3896.100.1.1.1 Darwin/27.0.0",
    mihomo: "clash.meta", "clash.meta": "clash.meta", "clash verge rev": "clash-verge/v2.5.10"
  }
  autoRetryAgent = hint ? presets[hint[1].toLowerCase()] : UA_Retry
  return true
}

function ResourceAddAction(url, field, tag) {
  if (!field || version && version < 670) return
  var entry = ResourceRemoteEntry(url, tag)
  if (entry) return AddResourceURL({[field]: [entry]})
}

function ResourceRemoteEntry(url, tag, parserEnabled = true) {
  if (!/^https?:\/\/[^/?#]+(?:[/?#]|$)/i.test(url) || /[\s\x00-\x1f\x7f<>"\\]/.test(url)) return ""
  return url.replace(/,/g, "%2C") + (parserEnabled ? ", opt-parser=true" : "") + ", tag=" + tag
}

function AddResourceURL(resources) {
  return {"open-url": ADDRes.replace("url-encoded-json", encodeURIComponent(JSON.stringify(resources)))}
}

function FailInput(title, step, body) {
  if (RequestNodeUARetry(body)) return ""
  var reason = title + "。" + step
  if (nodeTarget) NotifyNodeResult(0, {failed: true, nextStep: reason})
  else NotifyResource("❌ " + title, [step])
  return FailResource(reason)
}

function ResourceParse(body, routingRules) {
  var ruleReport = {failures: [], hostnameFailures: [], changes: new Map(), warnings: [],
    filtered: 0, duplicates: 0, hostnameFiltered: 0, hostnameEmpty: false,
    ignoredRegex: false, rewriteRequired: false}
  //预处理，分流/重写等处理完成
  if (type0 == "Subs") {
    //$notify("subs","",content0+Pudp0+Ptfo0+Pcert0+PTls13)
    total = Subs2QX(content0, Pudp0, Ptfo0, Pcert0, PTls13, preparedNodeSources);
  } else if (type0 == "QuanX" || type0 == "Clash" || type0 == "Surge") {
    var normalizedSources = []
    var normalized = isQuanX(content0, preparedNodeSources, normalizedSources)
    total = Subs2QX(normalized.join("\n"), Pudp0, Ptfo0, Pcert0, PTls13, normalizedSources, true);
  } else if (type0 == "sgmodule" || type0 == "rewrite") {
    flag = 2
    ruleReport.surgeBodyRows = new Set()
    total = Rewrite_Filter(isQuanXRewrite(content0.split("\n"), ruleReport), Pin0, Pout0, ruleReport)
    if (Preplace.length) {
      var before = total.length
      total = CarryRuleChanges(total, ReplaceReg(total, Preplace), ruleReport).filter(Boolean)
      ruleReport.surgeBodyRows = new Set(ReplaceReg([...ruleReport.surgeBodyRows], Preplace))
      ruleReport.filtered += before - total.length
    }
    var unique = []
    var seen = new Set()
    for (var row of total) {
      // Surge 正文替换按顺序执行，重复条目仍可能改变上一步的结果。
      if (ruleReport.surgeBodyRows.has(row) || !seen.has(row)) unique.push(row)
      seen.add(row)
    }
    ruleReport.duplicates = total.length - unique.length
    if (Pcdn) unique = CarryRuleChanges(unique, CDN(unique), ruleReport)
    ruleReport.warnings = RetainedRuleChanges(unique, ruleReport)
    total = unique.join("\n")
  } else if (type0 == "Rule") {
    flag = 3
    var sourceRows = routingRules ? V2rayNRuleRows(routingRules, ruleReport) : content0.split("\n")
    if (typec == "filter-shadowrocket") sourceRows = ShadowrocketRuleSets(sourceRows, ruleReport)
    var sourceName = link0.split(/[?#]/, 1)[0].replace(/^https?:\/\/[^/]+/i, "").split("/").pop()
    if (!routingRules && (typec == "filter-loon" || IsLoonPlugin() || /\.lsr(?:[?#]|$)/i.test(link0) ||
        !/\.[a-z0-9]+$/i.test(sourceName) && /^[ \t]*(?:\{#[^\n]*?#\}[ \t]*)?OR[ \t]*,/im.test(content0))) {
      sourceRows = sourceRows.flatMap(row => LoonDomainOR(row) || [row])
    }
    total = Rule_Handle(sourceRows, Pout0, Pin0, ruleReport)
    if (Preg || Pregout) {
      var active = total.filter(row => !RuleNoteBody(row).startsWith("-")).length
      total = FilterRuleRegex(total)
      ruleReport.filtered += active - total.filter(row => !RuleNoteBody(row).startsWith("-")).length
    }
    if (Preplace.length) {
      var before = total.length
      total = CarryRuleChanges(total, ReplaceReg(total, Preplace), ruleReport).filter(Boolean)
      ruleReport.filtered += before - total.length
    }
    if (Ppolicyset.length) total = CarryRuleChanges(total, policy_sets(total, Ppolicyset), ruleReport).filter(Boolean)
    var unique = Array.from(new Set(total))
    ruleReport.warnings = RetainedRuleChanges(unique, ruleReport)
    ruleReport.duplicates = total.length - unique.length
    total = unique.join("\n")
  } else if (type0 == "sub-http") {
    var name = rocketLink ? getValue(() => {
      var options = NodeQuery(rocketLink[2], false)
      var title = (options.remark || decodeURIComponent(rocketLink[3] || "")).trim()
      return ValidPolicy(title) && !/["'\\<>]/.test(title) ? title : ""
    }, "") : ""
    var action = ResourceAddAction(subscriptionURL, Field.server, name || "扫码订阅-" + Date.now())
    NotifyResource("ℹ️ 疑似节点订阅链接", [
      action ? "点按通知，在节点资源添加页确认订阅地址。" : "请复制订阅地址并手动添加到节点资源。"
    ], "", action)
    return ""
  } else if (type0 == "unknown") {
    if (nodeTarget && HttpProxyParts(content0)) {
      NotifyNodeResult(1, {nodeContent: content0.trim(), relay: false})
      return content0
    }
    if (typeQ == "rewrite" && content0.split("\n").every(IsRuleMetadata)) {
      NotifyRuleResult("重写", [], ruleReport, true)
      return ""
    }
    return FailInput(nodeTarget ? "无法识别节点内容" : "无法识别资源内容",
      "请核对资源地址、返回格式和解析参数。", body)
  }

  if (flag == 1) {
    var keptSources = nodeTLSAdjustments.length ? [] : undefined
    var nodes = isQuanX(total.join("\n"), keptSources ? nodeTLSAdjustments : undefined, keptSources)
    function filterNodes(predicate) {
      if (!keptSources) return nodes.filter(predicate)
      var nextSources = []
      var nextNodes = nodes.filter((node, index) => {
        if (!predicate(node, index)) return false
        nextSources.push(keptSources[index])
        return true
      })
      keptSources = nextSources
      return nextNodes
    }
    if (Pinfo && !nodeFlow) nodeFlow = manualFlowSummary || FlowCheck(nodes)
    var converted = nodes.length
    if (!converted && !PNS && !nodeCounts.emptyList && !clashProviderEntries.size && !loonRemote?.count &&
        RequestNodeUARetry(body)) return ""
    if (nodes.length && (Pin0 || Pout0)) nodes = filterNodes(node => Scheck(node, Pin0) != 0 && Scheck(node, Pout0) != 1)
    var filterParameter = "regex"
    try {
      if (nodes.length && Preg) {
        var include = new RegExp(Preg, "i")
        nodes = filterNodes(node => include.test(node))
      }
      filterParameter = "regout"
      if (nodes.length && Pregout) {
        var exclude = new RegExp(Pregout, "i")
        nodes = filterNodes(node => !exclude.test(node))
      }
    } catch (err) {
      nodeCounts.filtered = converted - nodes.length
      var reason = filterParameter + " 筛选正则无效，请检查参数。"
      NotifyNodeResult(0, {failed: true, nextStep: reason})
      return FailResource(reason)
    }
    if (nodes.length && Psfilter) {
      var scriptMask = FilterScript(nodes, Psfilter)
      if (scriptMask) nodes = filterNodes((_, index) => scriptMask[index])
    }
    nodeCounts.filtered = converted - nodes.length
    var adjustmentGroups = new Map()
    var relayRules = []

    if (nodes.length) {
      if (Prrname) {
        Prn = Prrname;
        nodes = nodes.map(Rename);
      }
      if (Pregdel) {
        delreg = Pregdel
        nodes = nodes.map(DelReg)
      }
      if (Psrename) nodes = RenameScript(nodes, Psrename)
      if (Preplace.length) {
        nodes = ReplaceReg(nodes, Preplace)
        nodes = filterNodes(node => {
          if (node.trim()) return NodeTagStart(node) >= 0
          nodeCounts.filtered++
          return false
        })
      }
      if (Prname) {
        Prn = Prname;
        nodes = nodes.map(Rename);
      }
      if (Pemoji) {
        if (keptSources) nodes = filterNodes(node => node.includes("tag="))
        nodes = emoji_handle(nodes, Pemoji)
      }
      if (Psuffix == 1 || Psuffix == -1) nodes = nodes.map(Psuffix == 1 ? type_suffix : type_prefix)
      nodes = nodes.map(type_handle).map(emoji_prefix_handle).map(tag_handle)
      var finalized = FinalizeNodes(nodes, keptSources, adjustmentGroups)
      nodes = finalized.nodes
      relayRules = finalized.rules
      if (PUOT == 1) nodes = nodes.map(UOT)
    }

    var nodeContent = !PRelay || Pcnt ? nodes.join("\n") : ""
    var output = PRelay ? relayRules.join("\n") : nodes.length ? Base64.encode(nodeContent) : ""
    if (Pflow == 1 && nodes.length) {
      Finfo = {bytes_used: 3073741824, bytes_remaining: 2147483648, expire_date: 1854193966}
    }
    var allFiltered = converted > 0 && nodeCounts.filtered == converted
    var failure = ""
    if (!output && !allFiltered) {
      if (PNS) failure = "未能导入节点，共跳过 " + PNS + " 条。请查看解析通知。"
      else if (!nodeCounts.emptyList || !(clashProviderEntries.size || loonRemote?.count)) {
        if (type0 == "Clash" && (clashProviderEntries.size || nodeIssues.length)) {
          failure = "Clash 资源没有可直接导入的节点。请查看解析通知。"
        } else if (type0 != "Clash" && typec != "server-sip008") {
          failure = "资源中没有可导入的节点。"
        }
      }
    }
    NotifyNodeResult(nodes.length, {failed: !!failure, filteredOut: allFiltered,
      nodeContent, adjustments: [...adjustmentGroups.values()]})
    return failure ? FailResource(failure) : output
  }
  // 说明先随规则完成转换和筛选，输出到不支持说明的客户端时才降级。
  var rows = total.split("\n").map(RuleNoteOutput)
  var empty = !rows.some(row => row.trim())
  var emptyList = empty && (routingRules ? !ruleReport.failures.length && !ruleReport.filtered :
    content0.split("\n").every(IsRuleMetadata))
  if (empty && ruleReport.ignoredRegex && !ruleReport.failures.length && !ruleReport.hostnameFailures.length &&
      !ruleReport.filtered && !ruleReport.hostnameFiltered) {
    return ruleReport.rewriteRequired ? FailResource("拒绝正则请通过重写资源导入。") : ""
  }
  NotifyRuleResult(flag == 2 ? "重写" : "分流", rows, ruleReport, emptyList)
  if (empty && !ruleReport.filtered && !ruleReport.hostnameFiltered) {
    if (ruleReport.failures.length) {
      return FailResource("未能导入规则，共跳过 " + ruleReport.failures.length + " 条。请查看解析通知。")
    }
    if (ruleReport.hostnameFailures.length) return FailResource("未能导入主机名。请查看解析通知。")
    if (!emptyList && !loonRemote?.count && !ruleReport.ruleSets?.length) return FailResource("资源中没有可导入的规则。")
  }
  return rows.join("\n")
}

function NotifyResource(title, details, counts = "", action, listing = "") {
  var name = typeof subtag == "string" ? subtag : ""
  // 部分客户端以原始 URL 充当资源名。只显示便于识别的短名称。
  if (/(?:[a-z][\w+.-]*(?::\/\/|%3a%2f%2f)|(?:password|token|secret|uuid|auth|key)\s*(?:=|%3d))/i.test(name) || name == link0) name = ""
  name = name.replace(/[\x00-\x1f\x7f\u0085\u2028\u2029\u202a-\u202e\u2066-\u2069]/g, " ").trim()
  name = Array.from(name).slice(0, 40).join("") || "资源"
  var body = details.slice(0, noticeDetailLimit).map((detail, index) => noticeDetailNumbers[index] + " " + detail).join("\n")
  if (remoteResource && version >= 921 && inRetry && /^(?:❌|⚠️) /.test(title) && !title.startsWith("⚠️ 筛选后无")) {
    body += (body ? "\n" : "") + (currentUA === UA_Retry ? "已使用 Shadowrocket 的 UA 重试。" : "已使用替换后的 UA 重试。")
  }
  if (listing) body = body ? body + "\n\n" + listing : listing
  var subtitle = counts ? name + noticeSeparator + counts : name
  if (action) $notify(title, subtitle, body, action)
  else $notify(title, subtitle, body)
}

function ShouldNotifyResult(hasResult, skipped, critical, showDetails) {
  return !hasResult || critical || showDetails || Pntf0 == 1 || (Pntf0 != 0 && skipped > 0)
}

function NoticeOmittedLine(label) {
  var digits = label.replace(/\D/g, "").length
  var han = label.length - digits
  // iPhone 17 Pro 通知详情实测正文约 45.6 列，分隔线占用最多 44 列。
  var labelColumns = han * 1.68 + digits
  var dashCount = Math.max(1, Math.floor((44 - labelColumns) / 2))
  var dashes = "-".repeat(dashCount)
  var lineColumns = labelColumns + 2 * dashCount
  var indent = Math.max(0, Math.round((45.6 - lineColumns) / 2))
  return "\u00A0".repeat(indent) + dashes + label + dashes
}

function NoticeFailureDetails(groups, skipped, limit) {
  var visible = groups.slice().sort((a, b) => Number(!!b.critical) - Number(!!a.critical)).slice(0, limit)
  var exampleNumber = 0
  var details = []
  for (var group of visible) {
    var heading = group.label ? group.label + " ×" + group.count + noticeSeparator + group.reason :
      group.reason + noticeSeparator + group.count + " 条"
    var samples = group.samples.map(raw => patn[1][++exampleNumber] + " " + raw)
    var lines = [heading, ...samples]
    var unshown = group.count - samples.length
    if (unshown > 0) lines.push(NoticeOmittedLine(unshown + "条未展开"))
    details.push(lines.join("\n"))
    skipped -= group.count
  }
  if (details.length && skipped > 0) {
    details[details.length - 1] += "\n" + NoticeOmittedLine("其他原因" + skipped + "条未展开")
  }
  return details
}

function NotifyNodeResult(kept, {failed = false, filteredOut = false, nextStep = "", nodeContent = "",
    adjustments = [], relay = !!PRelay} = {}) {
  var reasons = Array.from(nodeSkipped.values())
  var showSummary = Pntf0 == 1
  var showDetails = showSummary || Pcnt
  if (!showDetails) adjustments = []
  var issues = kept && !showDetails ? nodeIssues.filter(issue => issue !== githubRawHint) : nodeIssues
  var adjusted = adjustments.reduce((sum, group) => sum + group.count, 0)
  var hostAdjusted = adjustments.reduce((sum, group) => sum + (group.label == "VLESS" ? group.count : 0), 0)
  var providerCount = clashProviderEntries.size
  var action = providerCount && !(version && version < 670) ?
    AddResourceURL({server_remote: [...clashProviderEntries.values()]}) : LoonRemoteAction()
  var critical = reasons.some(item => item.critical) || issues.length > 0 || providerCount > 0 ||
    !!(loonRemote?.count || loonRemote?.skipped)
  var showNodes = Pcnt && nodeContent != ""
  var emptyList = nodeCounts.emptyList && !PNS && !critical && !failed
  var hasResult = !failed && (kept > 0 || emptyList || filteredOut)
  if (!ShouldNotifyResult(hasResult, PNS, critical, showNodes || !!nodeFlow || (Pcnt && filteredOut))) return

  var title
  if (kept) {
    if (relay) title = PNS ? "⚠️ 已生成 " + kept + " 条代理链规则" : "✅ 代理链规则生成成功"
    else title = PNS ? "⚠️ 已导入 " + kept + " 条节点" : "✅ 节点导入成功"
  } else if (filteredOut) {
    title = (PNS ? "⚠️ " : "ℹ️ ") + (relay ? "筛选后无代理链规则" : "筛选后无节点")
  } else if (emptyList) {
    title = "ℹ️ 节点列表为空"
  } else if (!failed && (providerCount || loonRemote?.count)) {
    title = "ℹ️ 暂无节点导入"
  } else {
    title = relay ? "❌ 代理链规则生成失败" : "❌ 节点导入失败"
  }
  var counts = []
  if (!kept || !PNS) counts.push((relay ? "已生成 " : "已导入 ") + kept + " 条")
  if (PNS) counts.push((relay ? "未生成 " : "未导入 ") + PNS + " 条")
  if (nodeCounts.filtered) counts.push("筛除 " + nodeCounts.filtered + " 条")
  if (nodeCounts.duplicates) counts.push("去重 " + nodeCounts.duplicates + " 条")
  if (adjusted > hostAdjusted) counts.push("校验调整 " + (adjusted - hostAdjusted) + " 条")
  if (hostAdjusted) counts.push("连接调整 " + hostAdjusted + " 条")

  var details = []
  if (nextStep) details.push(nextStep)
  else if (filteredOut) details.push("请检查节点筛选参数。")
  else if (!kept && !emptyList && !PNS && !providerCount && !issues.length && !loonRemote?.count && !loonRemote?.skipped) {
    details.push("请检查订阅是否包含可转换的节点。")
  }

  if (providerCount) details.push(["发现 " + providerCount + " 个 Clash HTTP 子订阅。",
    action ? "点按通知，在节点资源中确认添加。" : "请从源配置复制子订阅地址，添加为节点资源。"].join(""))
  details.push(...LoonRemoteDetails(action))

  var limit = noticeDetailLimit - Number(!!nodeFlow)
  details.push(...NoticeFailureDetails(reasons.concat(adjustments), PNS + adjusted, limit - details.length))
  details.push(...issues.slice(0, limit - details.length))
  if (showSummary) {
    if (nodeCounts.unnamed) details.push("补全 " + nodeCounts.unnamed + " 个空节点名。")
    if (nodeCounts.renamed) details.push("为 " + nodeCounts.renamed + " 个重名节点添加编号。")
  }
  if (Pntf0 != 0 && (Pdbg || typeU == "X")) {
    var formats = {Subs: "节点列表", QuanX: "QuanX", Clash: "Clash", Surge: "Surge"}
    if (formats[type0]) details.push("识别格式" + noticeSeparator +
      (typec == "server-loon" ? "Loon" : typec == "server-shadowrocket" ? "Shadowrocket" : formats[type0]))
  }
  details = details.slice(0, limit)
  if (nodeFlow) details.push(nodeFlow)
  var keptNodes = showNodes ? (PNS ? "保留节点\n" : "") + nodeContent : ""
  NotifyResource(title, details, counts.join(noticeSeparator), action, keptNodes)
}

// 响应头信息只读取数值和日期，缺失或无效字段不影响节点解析。
function SubFlow() {
  if (typeof subinfo != "string") return ""
  var values = Object.create(null)
  var info = subinfo.replace(/^\s*subscription-userinfo\s*:\s*/i, "")
  for (var part of info.split(/[;,]/)) {
    var field = /^\s*(upload|download|total|expire)\s*=\s*(.*?)\s*$/i.exec(part)
    if (field) {
      var key = field[1].toLowerCase()
      var value = /^\d+$/.test(field[2]) ? Number(field[2]) : NaN
      values[key] = Number.isSafeInteger(value) && (!(key in values) || values[key] == value) ? value : NaN
    }
  }
  return FlowSummary(values.total, (values.upload === undefined ? 0 : values.upload) + values.download, values.expire)
}

function FlowExpiry(value) {
  var date = new Date(value + "T00:00:00Z")
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) == value ? date.getTime() / 1000 : NaN
}

function FlowSummary(total, used, expires) {
  var details = []
  if (Number.isFinite(total) && Number.isFinite(used) && total > 0 && used >= 0) {
    var gb = 1024 ** 3
    details.push("已用 " + (used / gb).toFixed(2) + " / " + (total / gb).toFixed(2) + " GB")
    details.push("剩余 " + (Math.max(0, total - used) / gb).toFixed(2) + " GB")
  }
  if (expires > 0) {
    var date = new Date(expires * 1000)
    if (Number.isFinite(date.getTime())) {
      var day = [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(value => String(value).padStart(2, "0")).join("-")
      details.push(day + " 到期")
    }
  }
  return details.length ? ["流量"].concat(details).join(noticeSeparator) : ""
}

// 从流量信息节点的名称中仅提取可识别的容量和日期。
function FlowCheck(nodes) {
  var remaining = "", expires = ""
  for (var node of nodes) {
    var tag = node.match(/,\s*tag=(.*)$/)
    if (!tag) continue
    var capacity = /剩余流量\s*[:：]?\s*(\d+(?:\.\d+)?)\s*([KMGT]i?B|B)\b/i.exec(tag[1])
    var date = /(?:到期时间|过期时间|有效期至)\s*[:：]?\s*(\d{4}-\d{2}-\d{2})(?!\d)/.exec(tag[1])
    if (capacity && Number.isFinite(Number(capacity[1]))) remaining = "剩余 " + Number(capacity[1]) + " " + capacity[2].toUpperCase()
    if (date && Number.isFinite(FlowExpiry(date[1]))) expires = date[1] + " 到期"
  }
  return remaining || expires ? ["流量", remaining, expires].filter(Boolean).join(noticeSeparator) : ""
}

// 行首说明仅作为元数据保留；不跨行、不扫描正文，转换失败时不留下孤立说明。
function RuleNoteSplit(row) {
  var match = row.match(/^([ \t]*\{#[^\r\n]*?#\}[ \t]*)([^\r\n]*)\r?$/);
  return match ? { note: match[1], body: match[2] } : { note: "", body: row };
}

function RuleNoteBody(row) {
  return RuleNoteSplit(row).body;
}

function RuleNoteJoin(note, body) {
  return body && body.trim() && body.trim() != "-" ? note + body : "";
}

function RuleNoteMap(row, transform) {
  var parts = RuleNoteSplit(row);
  return RuleNoteJoin(parts.note, transform(parts.body));
}

function CarryRuleChanges(before, after, report) {
  if (!report.changes.size) return after
  var changes = new Map()
  before.forEach(function (row, index) {
    var change = report.changes.get(row)
    if (change && after[index]) changes.set(after[index], change)
  })
  report.changes = changes
  return after
}

function RetainedRuleChanges(rows, report) {
  if (!report.changes.size) return []
  return [...new Set(rows)].filter(row => !/^-|^\S+\s+-\s+/.test(RuleNoteBody(row).trim()))
    .map(row => report.changes.get(row)).filter(Boolean)
}

function RuleNoteOutput(row) {
  var parts = RuleNoteSplit(row);
  if (parts.note) { return RuleNoteJoin(version >= 950 ? parts.note : "", parts.body) }
  return /^[ \t]*\{#/.test(row) ? "" : row; // 未闭合说明也不能经未知类型回退输出。
}

function IsRuleMetadata(row) {
  var body = RuleNoteBody(row).trim()
  return !body || /^(?:#|;|\/\/|\{#)/.test(body) ||
    /^\[[a-z][a-z0-9_ -]*\]$/i.test(body) || /^payload:\s*(?:\[\s*\])?$/i.test(body)
}

//判断订阅类型
// 扫码可能传入订阅 URL；仅识别单个、具有订阅特征的链接，不请求其内容。
function SubscriptionURL(content) {
    if (!/^(server|uri|unsupported)$/i.test(typeQ)) { return "" }
    var url = content.trim()
    var wrapped = /^subs?:\/\//i.test(url)
    if (wrapped) {
      var encoded = url.replace(/^subs?:\/\//i, "").split("#")[0]
      if (!/^[a-z0-9+/_-]+={0,2}$/i.test(encoded)) { return "" }
      url = Base64.decode(encoded.replace(/-/g, "+").replace(/_/g, "/")).trim()
    }
    if (/[\s\x00-\x1f\x7f<>"\\]/.test(url)) { return "" }
    var parts = /^https?:\/\/([^/?#]+)(\/[^?#]*)?(\?[^#]*)?(#.*)?$/i.exec(url)
    if (!parts) { return "" }
    // user:pass@host 和 Base64 主机段属于 HTTP(S) 节点 URI，不能改成订阅。
    if (!/^(?:[a-z0-9-]+(?:\.[a-z0-9-]+)+|\[[a-f0-9:.]+\])(?::\d{1,5})?$/i.test(parts[1])) { return "" }
    var path = parts[2] || "", query = parts[3] || ""
    var subscriptionPath = /(?:^|\/)(?:sub|subscribe|subscription|link)(?:[/.]|$)/i.test(path)
    var resourceFile = /\.(?:txt|list|yaml|yml|conf|json|snippet)$/i.test(path)
    var tokenPath = path.split("/").some(function (part) { return /^[a-z0-9_-]{16,}$/i.test(part) && /[a-z]/i.test(part) && /\d/.test(part) })
    var subscriptionQuery = /[?&](?:token|access_token|subscription|subscribe|sub|target)=[^&#]+/i.test(query) || /[?&](?:type|flag|format)=(?:quanx|quantumultx?|clash|surge|v2ray|sing-?box)(?:&|$)/i.test(query)
    return wrapped || subscriptionPath || resourceFile || tokenPath || subscriptionQuery ? url : ""
}

// 单条合法 HTTP(S) 代理 URI 可由 QuanX 导入。混合订阅也用同一地址校验。
function HttpProxyParts(content) {
  var url = /^(https?):\/\/([^/?#\s]+)\/?(?:\?[^#\s]*)?(?:#([^\r\n]*))?$/i.exec(content.trim())
  if (!url) return null
  var authority = url[2], at = authority.lastIndexOf("@"), credentials = ""
  var endpoint = authority.slice(at + 1)
  var encoded = /^[a-z0-9+/_-]+={0,2}$/i
  if (at >= 0) {
    credentials = authority.slice(0, at)
    if (encoded.test(credentials)) credentials = Base64.decode(credentials, true)
    if (!/^[^@:\s]+:[^@\s]*$/.test(credentials)) return null
  } else if (encoded.test(endpoint)) {
    endpoint = Base64.decode(endpoint, true)
  }
  var address = /^([a-z0-9]+(?:[.-][a-z0-9]+)*|\[[a-f0-9:.]+\])(?::(\d{1,5}))?$/i.exec(endpoint)
  if (!address || (address[1].startsWith("[") && !IsBareIPv6(address[1].slice(1, -1)))) return null
  if (address[2] ? Number(address[2]) < 1 || Number(address[2]) > 65535 : !credentials) return null
  return {endpoint, credentials, tls: url[1].toLowerCase() == "https", tag: url[3]}
}

function Type_Check(subs) {
    // 判型使用正文副本；content0 保留原始说明供逐条转换。
    if (typeQ != "server" && typeQ != "uri" && subs.indexOf("{#") != -1) { subs = subs.split("\n").map(RuleNoteBody).join("\n") }
    var type = "unknown"
    var RuleK = ["host,", "-suffix,", "domain,", "domain-regex,", "-keyword,", "ip-cidr,", "ip-cidr6,",  "geoip,", "user-agent,", "ip6-cidr,", "ip-asn", "and,", "or,", "not,"];
    var DomainK = ["domain-set,"]
    var QuanXK = ["shadowsocks=", "trojan=", "vmess=", "http=", "socks5=", "vless=","anytls=","wireguard=","tuic="];
    var SurgeK = ["=ss,", "=vmess,", "=trojan,", "=http,", "=custom,", "=https,", "=shadowsocks", "=shadowsocksr", "=sock5", "=sock5-tls","=anytls","=wireguard,","=tuic,"];
    var flowClash = /^\s*\{/.test(subs) && /\b(?:proxies|proxy-providers|proxy-groups)\b/.test(subs) ? FlowMapKeys(subs.trimStart()) : undefined
    var clashDocument = flowClash ? flowClash.has("proxies") || flowClash.has("proxy-providers") :
      /^[ \t]*(?:proxy-providers|proxies|"(?:proxy-providers|proxies)"|'(?:proxy-providers|proxies)')[ \t]*:/m.test(subs)
    var stashGroupURLs = (flowClash ? flowClash.has("proxy-groups") :
      /^[ \t]*(?:proxy-groups|"proxy-groups"|'proxy-groups')[ \t]*:/m.test(subs)) &&
      /(?:^[ \t]*(?:-[ \t]+)?|[,{][ \t]*)(?:use-url|"use-url"|'use-url')[ \t]*:/m.test(subs)
    var RewriteK = [" url 302", " url 307", " url reject", " url script", " url req", " url res", " url echo", " url-and-header 302", " url-and-header 307", " url-and-header reject", " url-and-header script", " url-and-header req", " url-and-header res", " url-and-header echo", " url jsonjq", " url-and-header jsonjq"] // quantumult X 类型 rewrite
    var JsonJQK = [" response-body-json-jq ", " request-body-json-jq ", " response-body-json-del ", " response-body-json-replace ", " http-response-jq ", " http-request-jq "] // 需要转换成 QuanX jsonjq 的 rewrite
    // 新协议 URI 与旧节点共用订阅入口，逐条检查 build。
    var SubK2 = ["ss://", "vmess://", "ssr://", "trojan://", "ssd://", "\nhttps://", "\nhttp://","socks://","ssocks://","vless://","anytls://","hysteria://","wireguard://","wg://","tuic://","hysteria2://","hy2://","mieru://","mierus://"];
    var ModuleK = ["[Script]", "[Rule]", "[URL Rewrite]", "[Body Rewrite]", "[Map Local]", "\nhttp-r", "script-path"]
    var QXProfile = ["[filter_local]","[filter_remote]","[server_local]","[server_remote]"]
    var html = "DOCTYPE html"
    var subi = subs.replace(/ /g, "")
    const RuleCheck = (item) => subi.toLowerCase().indexOf(item) != -1;
    const NodeCheck = (item) => subi.toLowerCase().indexOf(item.toLowerCase()) != -1;
    const NodeCheck2 = (item) => subi.toLowerCase().indexOf(item.toLowerCase()) != -1; //URI 类型
    const RewriteCheck = (item) => subs.indexOf(item) != -1 ; // quanx 重写判定
    const JsonJQCheck = (item) => (" " + subs.toLowerCase().replace(/\s+/g," ") + " ").indexOf(item) != -1;
    const ProfileCheck = (item) => subs.indexOf(item) != -1; //是否为quanx配置文件
    var subsn = subs.split("\n")
    var rewriteRegex = typeQ == "rewrite" && subsn.some(row => ruleRegexLine.test(row.trim()))
    var surgeResponseBody = (typeQ == "rewrite" || typeQ == "unsupported") &&
      (/^[ \t]*\[body rewrite\][ \t]*\r?$/im.test(subs) ||
        BeginsSurgeResponseBody(RuleNoteBody(subsn.find(row => !IsRuleMetadata(row)) || "").trim()))
    var loonSection = /^[ \t]*\[rewrite\][ \t]*\r?$/im.test(subs) ? "[rewrite]" : ""
    var loonRewrite = (typeQ == "rewrite" || typeQ == "unsupported") &&
      subsn.some(row => LoonRewriteKind(RuleNoteBody(row).trim(), loonSection))
    var standaloneFinal = /^final[ \t]*,[^,\r\n]+$/i.test(subs.trim())
    var allowNodeExtensions = ["server", "uri", "unsupported"].indexOf(String(typeQ).toLowerCase()) != -1
    var extendedClash = ExtendedClashSnippet(subs)
    var extendedLines = subsn.some(ExtendedNodeLine)
    var vmessRecords
    var decodedSubscription
    var encodedPayload
    if (IsHTML(subs)) {
      type = "web";
    } else if (typeQ == "rewrite" && Pdst !== "filter" && (!typeU || typeU == "X" || typeU == "module") &&
        /^[ \t]*\[proxy\][ \t]*\r?$/im.test(subs) && rewriteProfileSection.test(subs)) {
      typec = "rewrite-surge-profile"
      type = "sgmodule"
    } else if ((vmessRecords = ReadVMessShareJSON(subs))) {
      typec = "server-v2rayn-json"
      type = allowNodeExtensions ? "Subs" : "wrong-field"
      if (type == "Subs") content0 = VMessShareRecords(vmessRecords)
    } else if (extendedClash || clashDocument || stashGroupURLs || typeU == "clash"){ // Clash / Stash 节点转换
      type = (extendedClash && allowNodeExtensions || typeQ == "unsupported" || typeQ =="server")? "Clash":"wrong-field";
      typec = "server"
      if (type == "Clash") {
        try { content0 = Clash2QX(extendedClash || subs, subs, preparedNodeSources, flowClash) }
        catch (err) {
          nodeIssues.push("无法读取 Clash 的 proxies 列表，请检查源配置。")
          throw err
        }
      }
    } else if ( (((ModuleK.some(RewriteCheck) || subsn.some(IsMapLocalInline) || rewriteRegex || loonRewrite || surgeResponseBody || Pdst === "rewrite") && (Pdst !== "filter") && subs.indexOf("[Proxy]") == -1) || typeU == "module") && typeU != "nodes" && typeU != "rule" && typeQ !="filter") { // 模块、插件与混合重写
      typec="rewrite"
      type = (typeQ == "unsupported" || typeQ =="rewrite")? "sgmodule" : "wrong-field"
    } else if ((/(?:^|\n)hostname\s*=/i.test(subi) || RewriteK.some(RewriteCheck) || JsonJQK.some(JsonJQCheck) ||
        subsn.some(row => /^["']?\^?https?/i.test(row.trim()) && (ShadowrocketReject(row) || ShadowrocketRedirect(row)))) &&
        Pdst !== "filter" && subi.indexOf("securehostname") == -1 && !/module|nodes|rule/.test(typeU) &&
        !(RuleK.some(RuleCheck) && typeQ == "filter") && !(typeQ != "rewrite" && QXProfile.some(ProfileCheck))) {
      // 2022-07-20 remove constrain && !/\[(Proxy|filter_local)\]/.test(subs)
      typec = "rewrite"
      type = (typeQ == "unsupported" || typeQ =="rewrite")? "rewrite":"wrong-field" //Quantumult X 类型 rewrite/ Surge Script/
    } else if (typeQ == "filter" && (!typeU || typeU == "rule" || typeU == "X") &&
        subsn.some(IsShadowrocketRuleSet) && subsn.every(row => IsRuleMetadata(row) || IsShadowrocketRuleSet(row))) {
      typec = "filter-shadowrocket"
      type = "Rule"
    } else if ((((RuleK.some(RuleCheck) || standaloneFinal) && subs.indexOf(html) == -1) || (typeQ == "filter" && subsn.some(function (row) { return /^[a-z][\w-]*\s*,/i.test(row.trim()) })) || typeU == "rule" || Pdst === "filter") && typeU != "nodes" && !(allowNodeExtensions && extendedLines) && !(typeQ == "server" && (QuanXK.some(NodeCheck) || SurgeK.some(NodeCheck))) ) {
      // rule/filter类型
      // 2022-07-20 remove constrain && !/\[(Proxy|server_local)\]/.test(subs) adter html
      typec = "filter"
      type = (typeQ == "unsupported" || typeQ =="filter")? "Rule":"wrong-field";
    } else if (typeU == "domain-set") {// 仅限用户指定为 domain-set；((DomainK.some(RuleCheck) || typeU == "domain-set") && subs.indexOf("[Proxy]") == -1 && typeU != "nodes") {
      typec = "filter-domain-set"
      type = (typeQ == "unsupported" || typeQ =="filter")? "Rule":"wrong-field";
    } else if (subsn.length >= 1 && SubK2.some(NodeCheck2) && !/\[(Proxy|filter_local)\]/.test(subs)) { //未b64加密的多行URI 组合订阅
      typec = "server-uri"
      type= (typeQ == "unsupported" || typeQ =="server" || typeQ =="uri") ? "Subs":"wrong-field"
    } else if ((subi.indexOf("tag=") != -1 && QuanXK.some(NodeCheck) && !/\[(Proxy|filter_local)\]/.test(subs)) || typeU =="list") {
      typec = "server-quanx"
      type = (typeQ == "unsupported" || typeQ =="server" || typeQ =="uri")? "Subs":"wrong-field" // QuanX list
    } else if (subs.indexOf("[Proxy]") != -1 && typeU != "nodes") {
      typec= "server-surge"
      type = (typeQ == "unsupported" || typeQ =="server" || typeQ =="uri")? "Surge":"wrong-field"; // Surge Profiles
      if (type == "Surge") content0 = Surge2QX(content0, preparedNodeSources).join("\n");
    } else if (extendedLines || subsn.some(row => IsLoonNode(row))) {
      typec = "server"
      type = allowNodeExtensions ? "Subs" : "wrong-field"
    } else if ((SurgeK.some(NodeCheck)  && !/\[(Proxy|filter_local)\]/.test(subs)) || typeU == "list") {
      typec="server-surge"
      type = (typeQ == "unsupported" || typeQ =="server" || typeQ =="uri")? "Subs":"wrong-field" // Surge proxy list
    } else if (subs.indexOf("[server_local]") != -1 && QuanXK.some(NodeCheck)) {
      //type = "QuanX"  // QuanX Profile
      typec="server-quanx"
      type = (typeQ == "unsupported" || typeQ =="server"|| typeQ =="uri")? "Subs":"wrong-field"
    } else if (/^\s*[\[{]/.test(subs) && /"server_port"\s*:|"servers"\s*:\s*\[/.test(subs)) {
      typec = "server-sip008"
      type = (typeQ == "unsupported" || typeQ == "server") ? "Subs" : "wrong-field"
      if (type == "Subs") content0 = SIP2QuanX(content0, preparedNodeSources)
    } else if ((encodedPayload = NodeSubscriptionPayload(subs)) &&
        (decodedSubscription = DecodeNodeSubscription(encodedPayload))) {
      var jsonNodes = Array.isArray(decodedSubscription)
      typec = jsonNodes ? "server-v2rayn-json" : "server-b64"
      type = allowNodeExtensions ? "Subs" : "wrong-field"
      if (type == "Subs") {
        if (!jsonNodes) {
          var sections = ReadProxyProfileSections(decodedSubscription)
          if (sections) {
            if ((rocketProfile = ReadShadowrocketProfile(sections))) return SelectShadowrocketProfile()
            if ((loonProfile = ReadLoonProfile(decodedSubscription, sections))) return SelectLoonProfile()
          }
        }
        content0 = jsonNodes ? VMessShareRecords(decodedSubscription) : decodedSubscription
      }
    } else if (typeU == "nodes" && typeQ == "server") {
      type = "Subs"
    } else if (typeQ == "filter") {
      typec = subs.indexOf("payload:") == -1 ? "filter-list" : "Clash-Provider"
      type = "Rule"
    } else if (QXProfile.every(ProfileCheck)) {
      typec = "profile"
      type = "profile"  //默认配置类型
    } else if (/\.[cm]?js$/i.test(link0.split(/[?#]/)[0])) {
      type = "JS-0"
    }
    return type
}

function NodeTagStart(row) {
  var offset = row.search(/,\s*tag=/)
  if (offset < 0) {
    NodeSkip(row.split("=")[0].trim(), "缺少节点名字段", false, {format: "QuanX 结果", raw: row})
  }
  return offset
}

function FinalizeNodes(content, sources, adjustments) {
  var entries = []
  var useIndex = para1.includes("node_index_prefix")
  var origins = GeoIPSortOrigins
  if (origins) {
    if (Psuffix == 1 || Psuffix == -1) origins = origins.map(Psuffix == 1 ? type_suffix : type_prefix)
    origins = origins.map(type_handle).map(emoji_prefix_handle).map(tag_handle)
  }
  for (var rowIndex = 0; rowIndex < content.length; rowIndex++) {
    var row = content[rowIndex]
    var tagAt = NodeTagStart(row)
    if (tagAt < 0) continue
    var item = row.trimEnd()
    var nl = item.slice(tagAt + 1).trim()
    var name = nl.slice(nl.indexOf("=") + 1)
    var head = item.slice(0, -nl.length).trimStart()
    if (!name) {
      var extended = HY2LineKind(item) == "quanx" || MieruLineKind(item) == "quanx"
      var endpoint = item.split("=")[1].split(",")[0]
      var host = extended ? endpoint.replace(/:\d+$/, "") : endpoint.split(":")[0]
      name = (getnode_type(item, 3) + " | " + host).replace("shadowsocks", "ss")
      nodeCounts.unnamed++
    }
    entries.push({row, head, name, sortRow: origins?.[rowIndex], source: sources?.[rowIndex]})
  }
  if (PsortGroup.length || (Psort0 && Psort0 != "0")) entries = QXSort(entries, Psort0, useIndex)

  var nodes = [], rules = []
  var names = new Set()
  var nextSuffix = new Map()
  for (var entry of entries) {
    let {head, name} = entry
    var source = entry.source
    var indexToken = useIndex && /node_index_prefix(\d?)/.exec(entry.row)
    if (indexToken) {
      var style = /^[0-8]$/.test(indexToken[1]) ? indexToken[1] : "0"
      var number = PatternN(String(nodes.length + 1), "", style)
      head = head.replace(/node_index_prefix\d?/g, number)
      name = name.replace(/node_index_prefix\d?/g, number)
    }
    if (Pcap) name = Capitalize(name, Pcap)
    if (Pptn || Pnptn) name = PatternN(name, Pptn, Pnptn)
    var key = name.trim()
    var duplicate = names.has(key)
    var next
    if (duplicate) {
      if (Pdel == 1) {
        nodeCounts.duplicates++
        continue
      }
      var base = name
      next = nextSuffix.get(key) ?? 1
      do { name = base + NoReplace(next++) } while (names.has(name.trim()))
    }
    var finalRow = head + "tag=" + name
    if (PcheckU) finalRow = Add_URL(finalRow)
    if (PRelay) {
      var rule = NodeRelayRule(finalRow, PRelay)
      if (!rule) continue
      rules.push(rule)
    }
    if (duplicate) {
      nextSuffix.set(key, next)
      nodeCounts.renamed++
    }
    names.add(name.trim())
    nodes.push(finalRow)
    var adjustment = source?.tlsAdjustment
    if (adjustment) RecordNodeReason(adjustments, adjustment.protocol, adjustment.reason, false, source)
  }
  return {nodes, rules}
}

// 为节点添加 server-check-url参数
function Add_URL(cnt) {
  if (cnt) {
    cnt = cnt +", server_check_url="+PcheckU
  }
  return cnt
}

//节点名重名时添加数字序号替换
function NoReplace(cnt) {
  if(cnt){
    for (var i=0;i<10;i++) {
      cnt = cnt.toString().replace(new RegExp(patn[0][i], "gmi"),patn[5][i])
    }
    return " " + cnt + " "
  }
}


// 对节点名pattern化操作
function PatternN(cnt, para,npara) {
  if(cnt){
    if(para!=""){//字符
      for (var i=0;i<26;i++) {
        cnt = cnt.toLowerCase()
        cnt = cnt.replace(new RegExp(pat[0][i], "gmi"),pat[para][i])
      }
    }
    if(npara!=""){ //数字
      for (var i=0;i<10;i++) {
        cnt = cnt.replace(new RegExp(patn[0][i], "gmi"),patn[npara][i])
      }
    }
    return cnt
  }
}


// 大小写样式仅作用于节点名。
function Capitalize(name, style) {
  if (style == 1) return name.toUpperCase()
  if (style == -1) return name.toLowerCase()
  if (style == 0) return titleCase(name)
  return name
}

function titleCase(str) {
  var newStr = str.split(" ");
  for(var i = 0; i<newStr.length; i++){
    newStr[i] = newStr[i].slice(0,1).toUpperCase() + newStr[i].slice(1).toLowerCase();
  }    return newStr.join(" ");
}


// 类型前缀/后缀
function type_prefix(item) {
  if (item.trim() != "") {
    var label = getnode_type(item, 0)
    var parts = item.split("tag=")
    return [parts[0] + "tag=", label ? "「" + label + "」" : "", parts[1]].join(" ")
  }
}

function type_suffix(item) {
  if (item.trim() != "") {
    var label = !/^\s*socks5\s*=/.test(item) && getnode_type(item, 0)
    return [item, label ? "「" + label + "」" : ""].join(" ")
  }
}

function getnode_type(item, index, short = false) {
  var type = item.split("=", 1)[0].trim().toLowerCase()
  if (type == "shadowsocks" && item.includes("ssr-protocol")) type = "shadowsocksr"
  var styles = short ? shortNodeTypeStyles[type] : nodeTypeStyles[type]
  return styles && styles[/^[0-7]$/.test(index) ? index : 8]
}

// 先识别完整缩写占位符，再兼容原有 $type 和 $type0～$type8。
function type_handle(item) {
  return item.replace(/node_type_para_prefix(?:([0-8]?s|u)(?=node_(?:type_para|emoji_flag|tag|index)_prefix|[^a-zA-Z0-9]|$)|(\d?))/g, (token, short, index) => {
    if (short) return getnode_type(item, short == "u" ? 7 : short.slice(0, -1), true) || token
    return getnode_type(item, index) || token
  })
}

// 操作emoji占位符
function emoji_prefix_handle(item) {
  if(item.indexOf("node_emoji_flag_prefix")!=-1) {
    item = item.replace(/node_emoji_flag_prefix\d{0,1}/g,getnode_emoji(item,item.split("node_emoji_flag_prefix")[1][0]))
    //console.log(item)
  }
  return item
}

// 获取emoji
function getnode_emoji(item,ind){
  ind = !/^(1|2)$/.test(ind) ? 2 : ind
  if(item.indexOf("tag=")!=-1) {
    return get_emoji(ind,item.split("tag=")[1],RenameEmojiServers[item],GeoIPCountryForServer(item))[1]
  }
}




// 操作订阅的 tag
function tag_handle(item) {
  if(item.indexOf("node_tag_prefix")!=-1) {
    //item = item.replace(/node_tag_prefix/g,subtag)
    //console.log(item.split("node_tag_prefix")[1][1])
    ptnn = /\d/.test(item.split("node_tag_prefix")[1][0])? item.split("node_tag_prefix")[1][0]:""
    nptnn = /\d/.test(item.split("node_tag_prefix")[1][1])? item.split("node_tag_prefix")[1][1]:""
    //console.log(ptnn)
    item = item.replace(/node_tag_prefix\d{0,2}/g,PatternN(subtag,ptnn,nptnn))
  }
  return item
}

// 用于单条 URI 的 tag 参数, 直接指定节点名
function URI_TAG(cnt0,tag0) {
  cnt0 = cnt0.split("tag=")[0] + "tag=" + tag0
  return cnt0
}

function NodeRelayRule(node, policy) {
  var endpoint = /^([a-z][\w-]*)\s*=\s*([^,\s]+):(\d+)\s*(?=,|$)/i.exec(node)
  try {
    if (!endpoint) NodeInvalid("代理链节点缺少有效服务器地址或端口")
    var address = NodeHost(endpoint[2])
    NodePort(endpoint[3])
    if (address.startsWith("[")) return "ip6-cidr," + address.slice(1, -1) + "/128," + policy
    if (IsIPv4(address)) return "ip-cidr," + address + "/32," + policy
    return "host-suffix," + address + "," + policy
  } catch (err) {
    return NodeSkip(endpoint ? endpoint[1] : node.split("=")[0], err.nodeReason || "代理链节点地址无效", false, {format: "QuanX 结果", raw: node})
  }
}

// 用于某些奇葩用户不使用 raw 链接的问题
function rawtest(cnt) {
  var Preg0 = RegExp(".*js-file-line\".*?\<\/td\>", "i")
  if (Preg0.test(cnt)) {
    return cnt.replace(/(.*js-file-line\"\>)(.*?)(\<\/td\>)/g,"$2").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").trim()
  }
}

function ToRaw(cnt) {
  var raw = cnt.split("\n").map(rawtest).filter(Boolean).join("\n")
  nodeIssues.push(githubRawHint)
  return raw || cnt
}

function CDN(cnt) {
  return cnt.map(item => RuleNoteMap(item, body => body.replace(/https:\/\/raw.githubusercontent.com\/(.*?)\/(.*?)\/(.*)/gmi,"https://fastly.jsdelivr.net/gh/$1/$2@$3")))
}

// 指定节点 host 参数
function HOST_Handle(cnt,phost) {
  phost="host="+phost+","
  if (phost.indexOf("☠️") == -1) { //只替换已有host类型
    cnt = cnt.replace(/host\s*\=(.*?)\,/,phost)
  } else { // 为已有的替换，为没有的增加 obfs-host\tls-host
    phost=phost.split("☠️")[0]
    if (/-host\s*\=/.test(cnt)) {// 如已有 host 参数
      cnt = cnt.replace(/host\s*\=(.*?)\,/,phost+", ")
    } else if (/over-tls\s*\=\s*true/.test(cnt)) { // 如无host，但可以增加
      cnt = cnt+", tls-"+phost
    } else if (/obfs\s*\=/.test(cnt)) {
      cnt = cnt + ", obfs-"+phost
    }
  }
  return cnt
}

// 指定节点 obfs=xx-http 参数
function OBFS_Handle(cnt,pobfs) {
  if (pobfs == "shttp") {
    pobfs="obfs="+"shadowsocks-http"
  } else if (pobfs == "vhttp") {
    pobfs="obfs="+"vmess-http"
  } else { 
    pobfs="invalid"
  }
  if (/obfs\s*\=\s*http/.test(cnt) && pobfs!="invalid") { //只替换有 obfs=http 参数
    cnt = cnt.replace(/obfs\s*\=\s*http/,pobfs)
  }
  return cnt
}

// 指定节点 tls-no-session-ticket/reuse 参数
function Session_Handle(cnt,psession) {
  let st = ", tls-no-session-ticket=true"
  let sr = ", tls-no-session-reuse=true"
  if (psession == 0) {
    cnt =cnt + st
  } else if (psession == 1) {
     cnt =cnt + sr
  } else if (psession == 2){ 
    cnt =cnt + st + sr
  }
  return cnt
}

// 指定 cert-sha256 pubkey-sha256 参数
function SHA256_Handle(cnt, pcsha256, ppsha256) {
  if (!HasTLSTransport(cnt) && !/^(?:trojan|anytls)\s*=/i.test(cnt)) return cnt
  var certPin = QXNodeField(cnt, "tls-cert-sha256")
  var keyPin = QXNodeField(cnt, "tls-pubkey-sha256")
  var certOverride = pcsha256 && NodePin(decodeURIComponent(pcsha256))
  var keyOverride = ppsha256 && NodePin(decodeURIComponent(ppsha256))
  if ((certPin && certOverride && NodePin(certPin) != certOverride) ||
      (keyPin && keyOverride && NodePin(keyPin) != keyOverride) ||
      (certPin && !keyPin && keyOverride)) NodeInvalid("资源参数与来源指纹冲突")
  var fields = [
    !certPin && certOverride ? "tls-cert-sha256=" + certOverride : "",
    !keyPin && keyOverride ? "tls-pubkey-sha256=" + keyOverride : ""
  ].filter(Boolean)
  return fields.length ? cnt.replace(/,\s*tag\s*=/, ", " + fields.join(", ") + ", tag=") : cnt
}

// Quantumult X 使用每项为单字节长度加协议名的十六进制序列。
function ALPNValue(value) {
  value = value.trim()
  if (!value) return ""
  if (value == "h2") return "026832"
  if (value == "http/1.1") return "08687474702f312e31"
  if (!/^(?:(?:[0-9a-f]{2})+|[0-9a-f]{2}(?::[0-9a-f]{2})+)$/i.test(value)) return null
  var hex = value.replace(/:/g, "").toLowerCase()
  for (var i = 0; i < hex.length;) {
    var bytes = parseInt(hex.slice(i, i + 2), 16)
    i += 2 * (1 + bytes)
    if (!bytes || i > hex.length) return null
  }
  return hex
}

function ALPN_Handle(cnt,palpn) {
  var tagAt = cnt.search(/,\s*tag\s*=/)
  var fields = tagAt < 0 ? cnt : cnt.slice(0, tagAt)
  if (!HasTLSTransport(fields) || QXNodeField(fields, "reality-base64-pubkey")) return cnt
  fields = fields.replace(/,\s*tls-alpn\s*=[^,]*/gi, "")
  return fields + ", tls-alpn=" + palpn + (tagAt < 0 ? "" : cnt.slice(tagAt))
}

// Map Local 修复说明 ⟦2026-09-16 11:05 +08⟧
// 正文效果优先：空白正文用 reject-200，空 JSON 用内置响应，其余安全文本用 response-body。
// 正文替换会访问上游，不保证原状态码/响应头，空响应不执行；不附加行尾注释。
// 不创建文件或辅助脚本；非 200、额外响应头及无法安全表达的替换文本仍跳过。
// ⟦2026-09-16 11:17 +08⟧ 仅通知未转换的原始条目及逐条原因，成功转换不再通知。
// 模块修复说明 ⟦2026-09-16 11:55 +08⟧：tiny-gif 用内置 reject-img，不依赖本地文件。
function IsMapLocalInline(row) {
    var text = row.trim()
    return !/^(?:#|;|\/\/)/.test(text) && /^(?:"[^"]+"|\S+)\s+(?:data(?:-type)?|status-code|header)\s*=/i.test(text) && /\sdata-type\s*=\s*(?:"(?:text|tiny-gif)"|'(?:text|tiny-gif)'|text|tiny-gif)(?=\s|$)/i.test(text)
}

function MapLocalInline2QX(row, failures, raw) {
    function skip(reason, critical = false) {
        failures.push({rule: raw, reason, critical})
        return ""
    }
    var rule = row.match(/^("[^"]+"|\S+)(\s+[\s\S]+)$/)
    if (!rule) { return skip("无法识别 URL 匹配表达式或参数部分") }
    var rest = rule[2], options = Object.create(null)
    while (rest.trim()) {
        var field = rest.match(/^\s+(data-type|data|status-code|header)\s*=\s*/i)
        if (!field) { return skip("含未知参数、行尾注释或参数格式错误") }
        var key = field[1].toLowerCase()
        if (options[key] !== undefined) { return skip("参数 " + key + " 重复") }
        rest = rest.slice(field[0].length)
        var quote = rest[0], end = 0, value = ""
        if (quote === '"' || quote === "'") {
            // data="{"no":0}" 的内层引号不结束字段，只在参数边界处结束正文。
            for (end = 1; end < rest.length; end++) {
                if (rest[end] === "\\") { end++; continue }
                if (rest[end] !== quote) { continue }
                if (key !== "data" || /^\s*$|^\s+(?:[a-z][\w-]*\s*=|#|;|\/\/)/i.test(rest.slice(end + 1))) { break }
            }
            if (end >= rest.length) { return skip("参数 " + key + " 的引号未闭合或边界无法识别") }
            value = rest.slice(1, end)
            end++
        } else {
            var token = rest.match(/^[^\s"'\\]+/)
            if (!token) { return skip("参数 " + key + " 缺少有效值") }
            value = token[0]
            end = value.length
        }
        options[key] = value
        rest = rest.slice(end)
        if (rest && !/^\s/.test(rest)) { return skip("参数之间缺少空白分隔") }
    }
    var tinyGif = /^tiny-gif$/i.test(options["data-type"] || "")
    if (!tinyGif && !/^text$/i.test(options["data-type"] || "")) { return skip("data-type 不是 text 或 tiny-gif，无法按内置正文转换", true) }
    if (!tinyGif && options.data === undefined) { return skip("缺少 data 正文参数") }
    var status = options["status-code"] === undefined ? "200" : options["status-code"]
    if (status !== "200") {
        if (/^\d{3}$/.test(status)) return skip("指定状态码为 " + status + "，当前转换仅支持 200", true)
        return skip("状态码格式无效")
    }
    if (options.header !== undefined && !/^Content-Type\s*:\s*[\w.+-]+\/[\w.+-]+(?:\s*;\s*charset\s*=\s*[\w-]+)?\s*$/i.test(options.header)) { return skip("含额外响应头或无法识别的 Content-Type 参数", true) }
    if (tinyGif) {
        if (options.data !== undefined || (options.header !== undefined && !/^Content-Type\s*:\s*image\/gif\s*$/i.test(options.header))) { return skip("tiny-gif 含自定义正文或非 image/gif 响应头，无法用 reject-img 保留", true) }
        return rule[1] + " url reject-img"
    }
    var action = "", simpleJSON = options.header === undefined || /^Content-Type\s*:\s*application\/json(?:\s*;\s*charset\s*=\s*[\w-]+)?\s*$/i.test(options.header)
    if (/^[ \t]*$/.test(options.data)) {
        action = "reject-200"
    } else if (simpleJSON) {
        try {
            var body = JSON.parse(options.data)
            if (body && typeof body === "object" && Object.keys(body).length === 0) { action = Array.isArray(body) ? "reject-array" : "reject-dict" }
        } catch (err) { /* 非 JSON 文本继续尝试原生正文替换。 */ }
    }
    if (action) { return rule[1] + " url " + action }
    // 不猜测 QX 对替换模板的转义规则，避免 $ 分组引用、反斜线、控制符或分隔符改变正文。
    if (/[\\$\x00-\x1f\x7f\u2028\u2029]/.test(options.data)) { return skip("正文含 $、反斜线或控制字符，无法保证原样替换", true) }
    if (options.data !== options.data.trim()) { return skip("非空正文的首尾空白无法保证保留", true) }
    if (/\s(?:response-body|url-and-header)\s/.test(options.data)) { return skip("正文含重写分隔符，可能被 QX 当作规则语法", true) }
    return rule[1] + " url response-body ^[\\s\\S]+$ response-body " + options.data
}

function Mock2QXReject(row, filename) {
    if (/dict/i.test(filename)) {
        return row.replace(/ /g, "").split("data=")[0].split("data-type=")[0] + " url " + "reject-dict"
    } else if (/array/i.test(filename)) {
        return row.replace(/ /g, "").split("data=")[0].split("data-type=")[0] + " url " + "reject-array"
    } else if (/(txt|html)/i.test(filename) || filename==null) {
        return row.replace(/ /g, "").split("data=")[0].split("data-type=")[0] + " url " + "reject-200"
    } else if (/(png|jpg|gif)/i.test(filename)) {
        return row.replace(/ /g, "").split("data=")[0].split("data-type=")[0] + " url " + "reject-img"
    } else {
        return row.replace(/ /g, "").split("data=")[0].split("data-type=")[0] + " url " + "reject"
    }
}

// 旧式 Map Local 转换
function LegacyMapLocal2QX(subs) {
    var nrw = []
    var rw = ""
    subs = subs.split("\n")
    var NoteK = ["//", "#", ";"];  //排除注释项
    for (var i = 0; i < subs.length; i++) {
        const notecheck = (item) => subs[i].indexOf(item) == 0
        if (!NoteK.some(notecheck)) {
        if (subs[i].indexOf("data=") != -1 && subs.indexOf("[Map Local]") != -1){ // Map Local 类型
            // 取subs[i]的文件名
            let fn = subs[i].match(/data=.+\/(.+)"/) ? subs[i].match(/data=.+\/(.+)"/)[1] : null
            if ((!/header=".*content-type/i.test(subs[i]) && /blank/i.test(fn)) || fn==null) {
                rw = Mock2QXReject(subs[i], fn)
            } else {
                rw = subs[i].replace(/ /g, "").split("data=")[0].split("data-type=")[0].replace(/\"/g,"") + " url echo-response text/html echo-response " + subs[i].split("data=")[1].split(" ")[0].replace(/\"/g,"").replace(/ /g, "")//"reject-dict"
                if (subs[i].indexOf("header=")!=-1) {
                    if (subs[i].indexOf("Content-Type:") !=-1) {
                        let tpe = subs[i].split("header=")[1].split("Content-Type:")[1].split(",")[0].replace(/\"/g,"")
                        rw = rw.replace(/text\/html/g,tpe)
                    }
                }
            }
            nrw.push(rw)
        } 
    }
    }
    //$notify("URX","",nrw)
    return nrw
}

/*
JSON-JQ rewrite 转换说明 ⟦2026-07-07 20:24:29 +08⟧
----------------------------------------------------------
仅改动 resource-parser-r.js。
新增/扩展以下输入语法转换：
  - pattern response-body-json-jq 'jq expression'      -> pattern url jsonjq-response-body 'jq expression'
  - pattern request-body-json-jq 'jq expression'       -> pattern url jsonjq-request-body 'jq expression'
  - pattern response-body-json-del paths               -> pattern url jsonjq-response-body 'del(...)' / 'delpaths(...)'
  - pattern response-body-json-replace path value, ... -> pattern url jsonjq-response-body 'if ... then setpath(...) else . end'
----------------------------------------------------------
*/
function IsJsonJQRewrite(row) {
  return /^\s*(?:http-(?:request|response)-jq(?:\s|$)|(?:"[^"]+"|'[^']+'|\S+)\s+(?:response-body-json-jq|request-body-json-jq|response-body-json-del|response-body-json-replace)(?:\s|$))/i.test(row);
}

function JsonJQRewrite2QX(row) {
  function stripOuterJQQuotes(str) {
    str = typeof str == "undefined" || str === null ? "" : String(str).trim();
    if (str.length > 1 && ((str[0] == "'" && str[str.length - 1] == "'") || (str[0] == "\"" && str[str.length - 1] == "\""))) {
      return str.slice(1, -1);
    }
    return str;
  }

  function quoteJQExpression(str) {
    return "'" + str.replace(/'/g, "\\'") + "'";
  }

  function normalizeJsonPattern(pattern) {
    pattern = stripOuterJQQuotes(pattern);
    if (/^\^?https?\??/i.test(pattern)) {
      return pattern;
    }
    return pattern;
  }

  function splitTopLevel(str, delimiter) {
    var parts = [];
    var buf = "";
    var quote = "";
    var escaped = false;
    var depth = 0;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (quote) {
        buf += ch;
        if (quote == "\"" && ch == "\\" && !escaped) {
          escaped = true;
          continue;
        }
        if (quote == "'" && ch == "'" && str[i + 1] == "'") {
          buf += str[++i];
          continue;
        }
        if (ch == quote && !escaped) {
          quote = "";
        }
        escaped = false;
      } else if (ch == "\"" || ch == "'") {
        quote = ch;
        buf += ch;
      } else if (ch == "[" || ch == "{" || ch == "(") {
        depth++;
        buf += ch;
      } else if (ch == "]" || ch == "}" || ch == ")") {
        depth--;
        buf += ch;
      } else if (ch == delimiter && depth == 0) {
        if (buf.trim() != "") {
          parts.push(buf.trim());
        }
        buf = "";
      } else {
        buf += ch;
      }
    }
    if (buf.trim() != "") {
      parts.push(buf.trim());
    }
    return parts;
  }

  function splitTopLevelCommaOrSemi(str) {
    var commaParts = splitTopLevel(str, ",");
    if (commaParts.length > 1) {
      return commaParts;
    }
    return splitTopLevel(str, ";");
  }

  function splitTopLevelWhitespace(str) {
    var parts = [];
    var buf = "";
    var quote = "";
    var escaped = false;
    var depth = 0;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (quote) {
        buf += ch;
        if (quote == "\"" && ch == "\\" && !escaped) {
          escaped = true;
          continue;
        }
        if (ch == quote && !escaped) {
          quote = "";
        }
        escaped = false;
      } else if (ch == "\"" || ch == "'") {
        quote = ch;
        buf += ch;
      } else if (ch == "[" || ch == "{" || ch == "(") {
        depth++;
        buf += ch;
      } else if (ch == "]" || ch == "}" || ch == ")") {
        depth--;
        buf += ch;
      } else if (/\s/.test(ch) && depth == 0) {
        if (buf.trim() != "") {
          parts.push(buf.trim());
        }
        buf = "";
      } else {
        buf += ch;
      }
    }
    if (buf.trim() != "") {
      parts.push(buf.trim());
    }
    return parts;
  }

  function findTopLevelOperator(str, ops) {
    var quote = "";
    var escaped = false;
    var depth = 0;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (quote) {
        if (quote == "\"" && ch == "\\" && !escaped) {
          escaped = true;
          continue;
        }
        if (ch == quote && !escaped) {
          quote = "";
        }
        escaped = false;
      } else if (ch == "\"" || ch == "'") {
        quote = ch;
      } else if (ch == "[" || ch == "{" || ch == "(") {
        depth++;
      } else if (ch == "]" || ch == "}" || ch == ")") {
        depth--;
      } else if (depth == 0) {
        for (var j = 0; j < ops.length; j++) {
          if (str.slice(i, i + ops[j].length) == ops[j]) {
            return { index: i, op: ops[j] };
          }
        }
      }
    }
    return null;
  }

  function normalizeJsonPath(path) {
    path = stripOuterJQQuotes(path);
    if (path.indexOf("$.") == 0) {
      return "." + path.slice(2);
    }
    if (path[0] != "." && path[0] != "[" && path.indexOf("getpath(") != 0) {
      return "." + path;
    }
    return path;
  }

  function pathToSegments(path) {
    path = stripOuterJQQuotes(path);
    if (path.indexOf("$.") == 0) {
      path = path.slice(2);
    } else if (path[0] == "$") {
      path = path.slice(1);
    }
    if (/^\[[\s\S]*\]$/.test(path)) {
      try {
        var arr = JSON.parse(path);
        return Array.isArray(arr) ? arr : null;
      } catch (err) {
        return null;
      }
    }
    path = path.replace(/\[['"]([^'"]+)['"]\]/g, ".$1").replace(/\[(\d+)\]/g, ".$1");
    if (path[0] == ".") {
      path = path.slice(1);
    }
    if (!/^[^.\s]+(\.[^.\s]+)*$/.test(path)) {
      return null;
    }
    return path.split(".").map(function(part) {
      return /^\d+$/.test(part) ? Number(part) : part;
    });
  }

  function canUseDirectJQPath(path) {
    return /^\.[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*$/.test(path);
  }

  function jqValueLiteral(value) {
    value = stripOuterJQQuotes(value);
    if (value == "") {
      return "null";
    }
    if (/^(true|false|null)$/i.test(value) || /^[+-]?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(value)) {
      return value.toLowerCase();
    }
    if (/^["\[{]/.test(value) || /^(if\s|\.|getpath\(|setpath\(|del\(|delpaths\()/.test(value)) {
      return value;
    }
    return JSON.stringify(value);
  }

  function buildDelJQ(payload) {
    payload = stripOuterJQQuotes(payload);
    if (/^(del|delpaths)\s*\(/.test(payload)) {
      return payload;
    }
    if (/^\[\s*\[/.test(payload)) {
      return "delpaths(" + payload + ")";
    }
    var paths = splitTopLevelCommaOrSemi(payload);
    if (paths.length == 1) {
      var ws = splitTopLevelWhitespace(payload);
      if (ws.length > 1) {
        paths = ws;
      }
    }
    paths = paths.map(function(path) {
      return normalizeJsonPath(path);
    }).filter(Boolean);
    if (paths.length == 0) {
      return "";
    }
    if (paths.every(canUseDirectJQPath)) {
      return "del(" + paths.join(", ") + ")";
    }
    var segments = paths.map(pathToSegments);
    if (segments.every(function(item) { return Array.isArray(item) })) {
      return "delpaths(" + JSON.stringify(segments) + ")";
    }
    return "del(" + paths.join(", ") + ")";
  }

  function parseReplacePair(item) {
    var found = findTopLevelOperator(item, ["=>", "="]);
    if (found) {
      return {
        path: item.slice(0, found.index).trim(),
        value: item.slice(found.index + found.op.length).trim()
      };
    }
    var parts = splitTopLevelWhitespace(item);
    if (parts.length >= 2) {
      return {
        path: parts[0],
        value: parts.slice(1).join(" ")
      };
    }
    return null;
  }

  function buildSafeSetpath(path, value) {
    var segments = pathToSegments(path);
    var literal = jqValueLiteral(value);
    if (!segments || segments.length == 0) {
      return normalizeJsonPath(path) + " = " + literal;
    }
    var parent = segments.slice(0, -1);
    var key = segments[segments.length - 1];
    var typeCheck = typeof key == "number" ? "type == \"array\" and has(" + key + ")" : "type == \"object\" and has(" + JSON.stringify(key) + ")";
    return "if (getpath(" + JSON.stringify(parent) + ")? | " + typeCheck + ") then setpath(" + JSON.stringify(segments) + "; " + literal + ") else . end";
  }

  function buildReplaceJQ(payload) {
    payload = stripOuterJQQuotes(payload);
    if (/^(if\s|setpath\(|getpath\(|reduce\s|map\(|walk\()/.test(payload)) {
      return payload;
    }
    try {
      var obj = JSON.parse(payload);
      if (obj && typeof obj == "object" && !Array.isArray(obj)) {
        return Object.keys(obj).map(function(key) {
          return buildSafeSetpath(key, JSON.stringify(obj[key]));
        }).join(" | ");
      }
    } catch (err) {}
    var items = splitTopLevelCommaOrSemi(payload);
    var expressions = [];
    for (var i = 0; i < items.length; i++) {
      var pair = parseReplacePair(items[i]);
      if (pair) {
        expressions.push(buildSafeSetpath(pair.path, pair.value));
      }
    }
    return expressions.join(" | ");
  }

  // ⟦2026-09-16 11:55 +08⟧ Surge 动作在 URL 前，保留 jq 正文中的空格、引号和运算顺序。
  var surge = row.match(/^\s*http-(request|response)-jq\s+(\"[^\"]+\"|'[^']+'|\S+)\s+([\s\S]+?)\s*$/i);
  if (surge) {
    var surgePattern = normalizeJsonPattern(surge[2]);
    if (/^http-(?:request|response)(?:-jq)?$/i.test(surgePattern) || /\s|^["']/.test(surgePattern)) { return "" }
    var expression = surge[3].trim();
    if ((expression[0] == "'" || expression[0] == '"') && expression.slice(-1) != expression[0]) { return "" }
    row = surge[2] + " " + surge[1].toLowerCase() + "-body-json-jq " + expression;
  }
  var matched = row.match(/^\s*(\"[^\"]+\"|'[^']+'|\S+)\s+(response-body-json-jq|request-body-json-jq|response-body-json-del|response-body-json-replace)\s+([\s\S]+?)\s*$/i);
  if (!matched) { return "" }
  var pattern = normalizeJsonPattern(matched[1]);
  var action = matched[2].toLowerCase();
  var body = matched[3].trim();
  var type = action == "request-body-json-jq" ? "jsonjq-request-body" : "jsonjq-response-body";
  var jq = "";
  if (action == "response-body-json-del") {
    jq = buildDelJQ(body);
  } else if (action == "response-body-json-replace") {
    jq = buildReplaceJQ(body);
  } else {
    jq = stripOuterJQQuotes(body);
  }
  return jq ? pattern + " url " + type + " " + quoteJQExpression(jq) : "";
}

//script&rewrite 转换成 Quantumult X
function ShadowrocketReject(row) {
  return /^("(?:\\.|[^"\\])+"|'(?:\\.|[^'\\])+'|\S+)[ \t]+-[ \t]+(reject(?:-[\w-]+)?)(?:\s+(?:#|;|\/\/).*)?\s*$/i.exec(row.trim())
}

function ShadowrocketRedirect(row) {
  var match = /^("(?:\\.|[^"\\])+"|'(?:\\.|[^'\\])+'|\S+)[ \t]+(?:-[ \t]+(30[27])[ \t]+(\S+)|(\S+)[ \t]+(30[27]|header))(?:[ \t]+(?:#|;|\/\/).*)?$/i.exec(row.trim())
  if (!match || /^[a-z][\w-]*,/i.test(match[1])) return
  var target = match[3] || match[4]
  var action = (match[2] || match[5]).toLowerCase()
  if (/^(?:https?:\/\/[^/?#\s]+|\$\d|\/[^/\s])/i.test(target) ||
      action != "header" && /^tg:\/\/[a-z][\w-]*(?:[/?#][^\x00-\x20\x7f<>"\\]*)?$/i.test(target)) {
    return {pattern: UnquoteRuleField(match[1]), target, action}
  }
}

function IsLoonPlugin() {
  return /\.(?:lpx|plugin)(?:[?#]|$)/i.test(link0)
}

function LoonRewriteKind(row, section = "", loonModule = false) {
  if (/^(?:request|response)\s+if\s+/i.test(row)) return "modern"
  if (/^(?:"[^"]+"|'[^']+'|\S+)\s+30[27]\s+https?:\/\/\S+(?:\s+(?:#|;).*)?$/i.test(row)) return "redirect"
  if (section == "[rewrite]" || loonModule && section == "[url rewrite]") {
    if (/^\S+\s+reject(?:-200|-img|-dict|-array)?\s*$/i.test(row)) return "reject"
    if (/^\S+\s+(?:(?:request-|response-)?header(?:-[a-z-]+)?|(?:request-|response-)?body-replace-regex|mock-(?:request|response)-body)\s+/i.test(row)) {
      return "unsupported"
    }
  }
  if (loonModule && section == "[script]") {
    if (/^http-(?:request|response)\s+/i.test(row) && /\bscript-path\s*=/i.test(row)) return "script"
    if (/^(?:cron|network-changed|generic)\b/i.test(row)) return "unsupported"
  }
  return ""
}

function LoonRewritePattern(pattern, ignoreCase) {
  pattern = pattern.replace(/^(['"])(.*)\1$/, "$2").replace(/\\\//g, "/")
  if (!pattern || /[\s\x00-\x1f\x7f]|\$\{/.test(pattern)) NodeInvalid("Loon 重写正则无法安全表示")
  return (ignoreCase ? "(?i)" : "") + pattern
}

function LoonRewriteURL(url) {
  if (!/^https?:\/\/[^/?#]+/i.test(url) || /[\s\x00-\x1f\x7f<>"\\]|\$\{/.test(url)) {
    NodeInvalid("Loon 重写或脚本地址无法安全表示")
  }
  return url
}

function LoonScriptRewrite(phase, pattern, url, options) {
  if (!NodeBool(options.enable ?? options.enabled, true)) return ""
  if (Object.keys(options).some(key => !/^(?:enable|enabled|tag|img[-_]url|script-path|requires[-_]body|binary[-_]body[-_]mode|debug)$/.test(key)) ||
      NodeBool(options["binary-body-mode"] ?? options.binary_body_mode, false) || NodeBool(options.debug, false)) {
    NodeInvalid("无法等价保留 Loon 脚本参数或运行选项")
  }
  var stage = NodeBool(options["requires-body"] ?? options.requires_body, false) ? "body" : "header"
  return pattern + " url script-" + phase + "-" + stage + " " + LoonRewriteURL(url)
}

function LoonRewrite2QX(row, kind) {
  if (kind == "redirect") {
    var match = /^("[^"]+"|'[^']+'|\S+)\s+(30[27])\s+(https?:\/\/\S+)/i.exec(row)
    return LoonRewritePattern(match[1], true) + " url " + match[2] + " " + LoonRewriteURL(match[3])
  }
  if (kind == "reject") {
    var [pattern, action] = row.split(/\s+/)
    if (action.toLowerCase() == "reject") NodeInvalid("Loon reject 会关闭连接，无法等价转换")
    return LoonRewritePattern(pattern, true) + " url " + action.toLowerCase()
  }
  if (kind == "script") {
    var match = /^http-(request|response)\s+("[^"]+"|'[^']+'|\S+)\s+(.+)$/i.exec(row)
    if (!match) NodeInvalid("Loon 脚本缺少 URL 匹配条件")
    var options = ReadLoonOptions(SplitLoonFields(match[3]))
    return LoonScriptRewrite(match[1].toLowerCase(), LoonRewritePattern(match[2], true), options["script-path"], options)
  }
  if (kind != "modern") NodeInvalid("无法等价转换此 Loon 重写或脚本动作")
  var match = /^(request|response)\s+if\s+\$\{url\}\s*~=\s*\/((?:\\.|[^/\\])+)\/(i?)\s+then\s+(.+)$/i.exec(row)
  if (!match) NodeInvalid("无法等价保留 Loon 的复合匹配条件或插件变量")
  var phase = match[1].toLowerCase()
  var pattern = LoonRewritePattern(match[2], !!match[3])
  var script = /^script\(("(?:\\.|[^"\\])*")\)(?:\s+with\s+(.+))?$/.exec(match[4])
  if (script) {
    return LoonScriptRewrite(phase, pattern, LoonUnquote(script[1]), ReadLoonOptions(SplitLoonFields(script[2] ?? "")))
  }
  var action = /^([a-z][\w.]*)\((.*)\)$/.exec(match[4])
  if (!action) NodeInvalid("无法等价保留 Loon 的多动作、脚本参数或插件变量")
  var args = SplitLoonFields(action[2])
  if (phase == "request") {
    if (action[1] == "redirect" && args.length == 2 && /^30[27]$/.test(args[0])) {
      return pattern + " url " + args[0] + " " + LoonRewriteURL(LoonUnquote(args[1]))
    }
    if (/^(?:reject|reject_img|reject_dict|reject_array)$/.test(action[1]) && args.length == 1 && args[0] == "200") {
      return pattern + " url " + (action[1] == "reject" ? "reject-200" : action[1].replace("_", "-"))
    }
  }
  var json = new RegExp("^" + phase + "\\.json\\.(jq|delete|replace)$").exec(action[1])
  if (!json || !(version >= 845)) NodeInvalid(json ? "jsonjq 需要 Quantumult X build 845+" : "无法等价转换此 Loon 重写动作")
  if (json[1] == "jq" && args.length == 1 && args[0].startsWith('"')) {
    var expression = LoonUnquote(args[0])
    if (!expression.trim() || /[\x00-\x1f\x7f]|\$\{/.test(expression)) NodeInvalid("Loon jq 表达式无法安全表示")
    return JsonJQRewrite2QX(pattern + " " + phase + "-body-json-jq '" + expression + "'")
  }
  var path = LoonUnquote(args[0])
  if (!/^[a-z_]\w*(?:\.[a-z_]\w*|\[\d+\])*$/i.test(path)) NodeInvalid("Loon JSON 路径无法等价表示")
  var jq = ""
  if (json[1] == "delete" && args.length == 1) {
    jq = JsonJQRewrite2QX(pattern + " response-body-json-del " + path)
  } else if (json[1] == "replace" && args.length == 2 && !/\$\{/.test(args[1])) {
    var value
    try { value = JSON.parse(args[1]) }
    catch (err) { NodeInvalid("Loon JSON 替换值必须是字面量") }
    jq = JsonJQRewrite2QX(pattern + " response-body-json-replace " + JSON.stringify({[path]: value}))
  }
  if (!jq) NodeInvalid("Loon JSON 重写参数无法等价转换")
  return phase == "request" ? jq.replace(" url jsonjq-response-body ", " url jsonjq-request-body ") : jq
}

// 无标题的正文重写片段以 HTTP URL 正则起始，避开 [Script] 的旧式 script-path 行。
function BeginsSurgeResponseBody(row) {
  return /^http-response[ \t]+"?(?:\(\?[a-z-]+\))?\^?https?[^ \t]*[ \t]+\S/i.test(row) &&
    !/[ \t,]script-path[ \t]*=/i.test(row)
}

function SurgeResponseBody2QX(row, note, report, original) {
  // Surge 以空白分隔替换对，行内注释从引号外的字段边界开始。
  var fields = []
  var token = /[ \t]+(?:"((?:\\.|[^"\\])*)"(?=[ \t]|$)|([^ \t]+))/gy
  token.lastIndex = "http-response".length
  while (token.lastIndex < row.length) {
    var match = token.exec(row)
    if (!match) return []
    var [, quoted, plain] = match
    if (plain && /^(?:#|;|\/\/)/.test(plain)) break
    if (plain?.startsWith('"') && !/^"(?:\\.|[^"\\])*"/.test(plain)) return []
    fields.push(plain ?? quoted.replace(/\\(["\\])/g, "$1"))
  }
  var [pattern, ...pairs] = fields
  if (!pattern || /\s/.test(pattern) || !pairs.length || pairs.length % 2 ||
      fields.some(field => !field || field != field.trim() || /[\x00-\x1f\x7f\u0085\u2028\u2029]/.test(field) ||
        / (?:url|url-and-header|response-body) /i.test(" " + field + " "))) return []

  var rewrites = []
  for (var i = 0; i < pairs.length; i += 2) {
    var expression = pairs[i]
    // Surge 的正文锚点默认按行匹配。
    if (/[$^]/.test(expression)) expression = "(?m)" + expression
    var converted = RuleNoteJoin(note, pattern + " url response-body " + expression + " response-body " + pairs[i + 1])
    if (/^(?:\(\?[ims-]+\))*?(?:\^\$|\\A\\[zZ])$/.test(pairs[i])) {
      report.changes.set(converted, {rule: original, critical: true,
        reason: "已导入正文重写，Quantumult X 在响应正文为空时会跳过此规则"})
    }
    rewrites.push(converted)
  }
  return rewrites
}

function SurgeScriptOptions(text) {
  var options = Object.create(null)
  var field = /[ \t]*([a-z][\w-]*)[ \t]*=[ \t]*/iy
  var separator = /,[ \t]*[a-z][\w-]*[ \t]*=/iy
  for (var cursor = 0; cursor < text.length;) {
    field.lastIndex = cursor
    var match = field.exec(text)
    if (!match) NodeInvalid("Surge 脚本参数无效")
    var key = match[1].toLowerCase()
    if (key in options) NodeInvalid("Surge 脚本参数重复")
    var start = field.lastIndex
    var quoted = /^("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')(?=[ \t]*(?:,|$))/.exec(text.slice(start))
    if (quoted) {
      options[key] = quoted[1].slice(1, -1)
      cursor = start + quoted[1].length
      while (cursor < text.length && /[ \t]/.test(text[cursor])) cursor++
    } else {
      var inClass = false, groups = 0
      cursor = start
      for (; cursor < text.length; cursor++) {
        var char = text[cursor]
        if (char == "," && !inClass && !groups) {
          separator.lastIndex = cursor
          if (separator.test(text)) break
        }
        if (key != "pattern") continue
        if (char == "\\") cursor++
        else if (inClass && char == "]") inClass = false
        else if (!inClass && char == "[") inClass = true
        else if (!inClass && char == "(") groups++
        else if (!inClass && char == ")") groups--
      }
      if (groups || inClass) NodeInvalid("Surge 脚本的 URL 正则括号未闭合")
      options[key] = text.slice(start, cursor).trim()
    }
    cursor++
  }
  return options
}

function SurgeHTTPScript(row, original, note, report) {
  if (!/script-path[ \t]*=/i.test(row)) return
  var named = /^[^=\r\n]+=[ \t]*(?=[a-z][\w-]*[ \t]*=)(.*)$/i.exec(row)
  var legacy = /^(http-(?:request|response))[ \t]+("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\S+)[ \t]+(.+)$/i.exec(row)
  if (!legacy && (!named || !/(?:^|,)[ \t]*type[ \t]*=[ \t]*["']?http-(?:request|response)\b/i.test(named[1]))) return
  try {
    var options = SurgeScriptOptions(legacy ? legacy[3] : named[1])
    var phase = /^(?:http-)(request|response)$/i.exec(legacy ? legacy[1] : options.type)?.[1].toLowerCase()
    var pattern = (legacy ? legacy[2] : options.pattern ?? "").replace(/^(["'])(.*)\1$/, "$2")
    var path = options["script-path"] ?? ""
    if (!phase || !pattern || !path || /[\s\x00-\x1f\x7f]|^["']|["']$/.test(pattern) ||
        /[\s\x00-\x1f\x7f<>"']/.test(path)) NodeInvalid("Surge 脚本缺少可用的 URL 正则或脚本地址")
    if (!NodeBool(options.enabled ?? options.enable, true)) return []
    var body = NodeBool(options["requires-body"], false)
    var converted = RuleNoteJoin(note, pattern + " url script-" + phase + "-" + (body ? "body" : "header") + " " + path)
    var changes = Object.keys(options).filter(key => !/^(?:type|pattern|script-path|requires-body|enable|enabled|tag)$/.test(key) &&
      options[key] !== "" && (!(key == "max-size" || key == "binary-body-mode") || body) &&
      (!/^(?:binary-body-mode|full-header-mode|debug)$/.test(key) || NodeBool(options[key], false)))
    if (changes.length) {
      report.changes.set(converted, {rule: original, critical: true, reason: "已导入脚本规则，需核对运行设置 " + changes.sort().join("、") +
        (changes.includes("binary-body-mode") ? "。二进制正文使用 bodyBytes" : "")})
    }
    return [converted]
  } catch (err) {
    report.failures.push({rule: original, reason: err.nodeReason || "无法读取 Surge 脚本参数"})
    return []
  }
}

function SCP2QX(subs, failures, raw) {
  var nrw = []
  var rw = ""
  var RewriteK = [" url 302", " url 307", " url reject", " url script", " url req", " url res", " url echo", " url-and-header 302", " url-and-header 307", " url-and-header reject", " url-and-header script", " url-and-header req", " url-and-header res", " url-and-header echo", " url jsonjq"] // quantumult X 类型 rewrite
  var rawSubs = subs.split("\n").map(x => x.trim())
  subs = rawSubs.map(x => x.replace(/\s+/g," "))
  //$notify("Script","",subs)
  for (var i = 0; i < subs.length; i++) {
    try {
      //$notify(i,"",subs[i])
      var NoteK = ["//", "#", ";"]; //排除注释项
      const notecheck = (item) => subs[i].indexOf(item) == 0
      const RewriteCheck = (item) => subs[i].indexOf(item) != -1 ; // quanx 重写判定
      if (!NoteK.some(notecheck) && !RewriteK.some(RewriteCheck)){
        if (IsJsonJQRewrite(rawSubs[i])) {
          rw = JsonJQRewrite2QX(rawSubs[i])
          if (rw != "") {
            nrw.push(rw)
          }
        } else if(subs[i].split(" ")[1] == "header-replace") { // rewrite header-replace 类型
          var pget = subs[i].split("header-replace")[1].split(":")[0].trim()
          var pgetn = subs[i].split("header-replace")[1].trim()
          rw = subs[i].split(" ")[0] + " url request-header " +"(.+\\r\\n)"+pget+":.+(\\r\\n) request-header " + "$1" + pgetn + "$2"
          nrw.push(rw)
        } else if(subs[i].indexOf(" _ reject") != -1) { // rewrite reject 类型(surge)
          rw = subs[i].split(" ")[0] + " url reject-200"
          nrw.push(rw)
        } else if(subs[i].split(" ").length == 2 && (/\s(reject)$/.test(subs[i]) || /\s(reject\-)/.test(subs[i]))){ // loon 类型？ http://xxx/yyy reject
          rw = subs[i].replace(" reject", " url reject")
          nrw.push(rw)
        }
      } else if(RewriteK.some(RewriteCheck)) {
        nrw.push(subs[i])
      }
    } catch (err) {
      failures.push({rule: raw, reason: "无法读取重写字段"})
    }
  }
  return nrw
}

// 合并旧式 Map Local 与脚本重写
function SGMD2QX(subs, failures, raw) {
    var nrw0 = LegacyMapLocal2QX(subs)
    var nrw1 = SCP2QX(subs, failures, raw)
    var nrwt = [...nrw0, ...nrw1]
    return nrwt
}

//Rewrite过滤，使用+连接多个关键词(逻辑"或"):in 为保留，out 为排除
function Rewrite_Filter(subs, Pin, Pout, report) {
    var Nlist = [];
    var noteK = ["//", "#", ";"];
    var dwrite = []
    var hostnameRows = []
    //$notify("S0","Content",subs)
    for (var i = 0; i < subs.length; i++) {
        var noteParts = RuleNoteSplit(subs[i].trim());
        subi = noteParts.body;
        var isHostname = /^hostname\s*=/i.test(subi)
        if (subi != "" && (subi.indexOf(" url ")!=-1 || subi.indexOf("host")!=-1 || /^(?:ip-cidr|ip6-cidr|geoip|ip-asn|user-agent|final)\s*,/i.test(subi) || subi.indexOf(" url-and-header ")!=-1 || isHostname)) {
            const notecheck = (item) => subi.indexOf(item) == 0
            if (noteK.some(notecheck)) { // 注释项跳过 
                continue;
            } else if (isHostname) {
                hostnameRows.push(subs[i]);
            } else { //rewrite 部分
                var inflag = Rcheck(subi, Pin);
                var outflag = Rcheck(subi, Pout);
                if (outflag == 1 || inflag == 0) {
                    dwrite.push(RuleNoteJoin(noteParts.note, /^[a-z][\w-]*\s*,/i.test(subi) ? "-" + subi : subi.replace(" url "," - ").replace(" url-and-header "," - "))); // 混合分流也需禁用，hide=0 不能恢复为有效规则
                } else if (outflag == 0 && inflag != 0) { //out 未命中 && in 未排除
                    Nlist.push(RuleNoteJoin(noteParts.note, subi));
                } else if (outflag == 2 && inflag != 0) { //无 out 参数 && in 未排除
                    Nlist.push(RuleNoteJoin(noteParts.note, subi));
                }
            }
        }
    }

    var beforeRegex = Nlist.length
    Nlist = FilterRuleRegex(Nlist)
    report.filtered += dwrite.length + beforeRegex - Nlist.length
    var hostname = MergeRewriteHostnames(hostnameRows, report)
    if (hostname) Nlist.push(hostname)
    return Phide == 1 ? Nlist : [...dwrite, ...Nlist]
}

function MergeRewriteHostnames(rows, report) {
  if (!rows.length) return ""
  var prepend = [], append = [], needsReformat = false
  function validHostname(host) {
    var address = host.replace(/^\[([^\]]+)\]$/, "$1")
    return IsRuleHostname(host) || address.includes(":") && IsBareIPv6(address)
  }
  function hostnameFailure(rule, reason) {
    report.hostnameFailures.push({rule, reason, critical: true})
  }

  for (var raw of rows) {
    var body = RuleNoteBody(raw).trim()
    var value = body.slice(body.indexOf("=") + 1).trim()
    var operator = /^%(APPEND|INSERT)%\s*/i.exec(value)
    if (operator) {
      needsReformat = true
      value = value.slice(operator[0].length)
    }
    if (/^%[^%\s]+%/.test(value)) {
      hostnameFailure(raw, "hostname 使用未识别的模块操作符")
      return ""
    }
    var names = []
    for (var name of value.split(",").map(name => name.trim()).filter(Boolean)) {
      var host = name.replace(/^-/, "")
      // 先识别完整 IPv6，避免把末段当作端口。
      if (!validHostname(host)) {
        var portHost = /^(\[[^\]\s]+\]|[^:\s]+):\d+$/.exec(host)
        if (!portHost || !validHostname(portHost[1])) {
          hostnameFailure(raw, "hostname 含无法识别的主机名或模块参数")
          return ""
        }
        name = (name.startsWith("-") ? "-" : "") + portHost[1]
        needsReformat = true
      }
      names.push(name)
    }
    var target = operator && operator[1].toUpperCase() == "INSERT" ? prepend : append
    target.push({raw, names})
  }
  var seen = new Map(), merged = []
  for (var entry of prepend.reverse().concat(append)) {
    for (var name of entry.names) {
      var key = name.toLowerCase().replace(/^-/, "").replace(/\.$/, "")
      var excluded = name.startsWith("-")
      if (seen.has(key)) {
        if (seen.get(key) != excluded) {
          hostnameFailure(entry.raw, "hostname 同时包含相同主机的启用和排除条目")
          return ""
        }
        needsReformat = true
        continue
      }
      seen.set(key, excluded)
      merged.push(name)
    }
  }
  if (!Phin0 && !Phout0 && !Preg && !Pregout) {
    if (rows.length == 1 && !needsReformat) {
      return RuleNoteBody(rows[0]).trim().replace(/^hostname/i, "hostname")
    }
    return "hostname=" + merged.join(", ")
  }
  var kept = merged.filter(host => (!Phout0 || !Phout0.some(term => host.includes(term))) &&
    (!Phin0 || Phin0.some(term => host.includes(term))))
  kept = FilterRuleRegex(kept)
  report.hostnameFiltered = merged.length - kept.length
  report.hostnameEmpty = report.hostnameFiltered > 0 && !kept.length
  return "hostname=" + kept.join(", ")
}

//Rewrite 筛选的函数
function Rcheck(content, param) {
    name = content.toUpperCase()
    if (param) {
        var flag = 0; //没命中
        const checkpara = (item) => name.indexOf(item.toUpperCase()) != -1;
        if (param.some(checkpara)) {
            flag = 1 //命中
        }
        return flag
    } else { //if param
        return 2
    } //无参数
}

function IsV2rayNRuleGroup(item) {
  return typeof item.enabled == "boolean" || typeof item.remarks == "string" || "ruleType" in item
}

function ReadV2rayNRules(body) {
  body = body.replace(/^(?:(?:#|;|\/\/)[^\n]*\n\s*)+/, "")
  // outboundTag 或与域名/IP 一起出现的 v2rayN 组字段区分于普通 JSON 数组。
  if (!body.startsWith("[")) return
  var hasOutbound = /"outboundTag"\s*:/.test(body)
  var hasMatchAndMetadata = /"(?:domain|ip)"\s*:/.test(body) && /"(?:enabled|remarks|ruleType)"\s*:/.test(body)
  if (!hasOutbound && !hasMatchAndMetadata) return
  try {
    var rules = JSON.parse(body)
    if (Array.isArray(rules) && rules.some(item => item && typeof item == "object" &&
        ("outboundTag" in item || (("domain" in item || "ip" in item) && IsV2rayNRuleGroup(item))))) return rules
  } catch (err) {
    if (/^\[\s*\{/.test(body)) return null
  }
}

function V2rayNRuleRows(rules, report) {
  var rows = []
  var supported = new Set(["id", "type", "remarks", "enabled", "ruleType", "outboundTag", "domain", "ip", "process"])
  var domainKinds = {domain: "host-suffix", full: "host", keyword: "host-keyword"}
  function skip(value, reason, compatibility = false) {
    report.failures.push({rule: JSON.stringify(value), reason, compatibility})
  }

  for (var item of rules) {
    if (!item || typeof item != "object" || Array.isArray(item) ||
        ("enabled" in item && typeof item.enabled != "boolean")) {
      skip(item, "v2rayN 规则对象或启用状态无效")
      continue
    }
    // v2rayN 将 ruleType=2 用于 DNS 规则。
    if (item.enabled === false || item.ruleType === 2 ||
        (typeof item.ruleType == "string" && /^(?:2|dns)$/i.test(item.ruleType))) continue
    var policy = item.outboundTag ?? "proxy"
    if (typeof policy != "string" || !ValidPolicy(policy) || /^["']|(?:^|\s)(?:#|\/\/)/.test(policy.trim())) {
      skip(item, "v2rayN 策略名称无效")
      continue
    }
    policy = policy.trim() || "proxy"
    if (policy == "block") policy = "reject"

    if (Object.keys(item).some(key => !supported.has(key) && item[key] != null && item[key] !== "" &&
        !(Array.isArray(item[key]) && item[key].length == 0))) {
      skip(item, "v2rayN 规则含端口、网络或其他无法等价保留的附加条件")
      continue
    }
    if (["domain", "ip", "process"].some(key => item[key] != null && !Array.isArray(item[key]))) {
      skip(item, "v2rayN 域名、IP 和进程字段须为数组")
      continue
    }
    if (!IsV2rayNRuleGroup(item) && ["domain", "ip", "process"].filter(key => item[key]?.length).length > 1) {
      report.failures.push({rule: JSON.stringify(item), critical: true,
        reason: "路由规则含多种匹配条件，缺少能确认 v2rayN 分组语义的字段"})
      continue
    }

    // v2rayN 依次把 domain、ip、process 展开为独立的路由规则。
    for (var value of item.domain ?? []) {
      if (typeof value == "string" && value.startsWith("#")) continue
      var match = typeof value == "string" && value === value.trim() && /^(?:(domain|full|keyword):)?([^:]+)$/.exec(value)
      var kind = match && (match[1] || "keyword")
      var host = match && match[2]
      if (match && (kind == "keyword" ? /^[\p{L}\p{N}\p{M}_.-]+$/u.test(host) :
          IsRuleHostname(host) && !/[*?]/.test(host))) {
        rows.push(domainKinds[kind] + ", " + host + ", " + policy)
      } else skip(value, "v2rayN 域名匹配无效或无法等价转换")
    }
    var ips = item.ip ?? []
    if (ips.some(value => typeof value == "string" && value.startsWith("!"))) {
      skip(ips, "v2rayN 反向 IP 匹配无法等价转换")
    } else {
      for (var value of ips) {
        var converted = typeof value == "string" && value === value.trim() &&
          /^[0-9a-f:./]+$/i.test(value) && RuleListEntry(value, false, policy)
        if (converted && /^ip6?-cidr,/.test(converted)) rows.push(converted)
        else skip(value, "v2rayN IP 地址或 CIDR 无效，或引用了外部 IP 数据集")
      }
    }
    if (item.process?.length) skip(item.process, "v2rayN 进程匹配无法转换", true)
  }
  return rows
}

//分流规则转换及过滤(in&out)，可用于 surge 及 quanx 的 rule-list
function Rule_Handle(subs, Pout, Pin, report) {
  var active = []
  var disabled = []
  var hasExclude = Pout && Pout != ""
  for (var i = 0; i < subs.length; i++) {
    var raw = subs[i].replace(/\r$/, "")
    var row = subs[i].trim().replace(/^\s*-\s/g, "").trim()
    if (IsRuleMetadata(row)) continue
    var converted = Rule_Policy(row, report, raw, typec == "filter-domain-set")
    if (!converted) continue
    var body = RuleNoteBody(converted)
    var original = typec == "filter-list" ? body : RuleNoteBody(row)
    var excluded = hasExclude && Pout.some(term => original.includes(term))
    var included = !Pin || Pin.some(term => body.includes(term))
    if (excluded || !included) {
      report.filtered++
      // 同时使用 in/out 时，仅保留 out 对应的禁用规则。
      if (excluded || !hasExclude) disabled.push(RuleNoteMap(converted, body => "-" + body))
    } else {
      active.push(converted)
    }
  }
  var nlist = Phide == 1 ? active : [...disabled, ...active]
  var mode = ruleInterfaceModes[Number(Pfcr) - 1]
  var converted = nlist.map(item => RuleNoteMap(item, body => {
    if (/^-?final\s*,/i.test(body)) return body
    // 保留原生附加项及行首说明。
    var fields = body.split(",").map(field => field.trim())
    if (fields.length < 3) return body
    var options = fields.slice(3).filter(option =>
      !(mode && ruleInterfaceModes.includes(option.toLowerCase())) &&
      !(Pvia && ruleViaInterface.test(option))
    )
    if (mode) options.push(mode)
    if (Pvia) options.push("via-interface=" + (Pvia == 0 ? "%TUN%" : Pvia))
    return fields.slice(0, 3).concat(options).join(", ")
  }))
  return CarryRuleChanges(nlist, converted, report)
}

function IsShadowrocketRuleSet(row) {
  return /^rule-set[ \t]*,/i.test(RuleNoteBody(row.trim()))
}

function ShadowrocketRuleSets(rows, report) {
  var refs = rows.filter(IsShadowrocketRuleSet)
  if (!refs.length) return rows
  var local = rows.filter(row => !IsShadowrocketRuleSet(row))
  var reason = local.some(row => !IsRuleMetadata(row)) ? "RULE-SET 与本地规则混排，需按原顺序手动添加" :
    (Pin0 || Pout0 || Preg || Pregout || Preplace.length || Ppolicyset.length || Pfcr || Pvia) ?
      "RULE-SET 含需逐条应用的资源参数，请手动添加" : ""
  if (!reason) {
    var urls = new Set()
    var entries = []
    for (var row of refs) {
      var fields = SplitRuleFields(RuleNoteBody(row.trim()))
      var url = fields && fields.length == 3 ? UnquoteRuleField(fields[1]) : ""
      var policy = fields && fields.length == 3 ? Ppolicy || UnquoteRuleField(fields[2]) : ""
      var entry = ResourceRemoteEntry(url, "规则集-" + (entries.length + 1))
      if (!entry || !policy || !ValidPolicy(policy) || /["'\\]/.test(policy) || urls.has(url)) {
        reason = "RULE-SET 地址或策略无法安全保留，或引用重复，请按原顺序手动添加"
        break
      }
      urls.add(url)
      entries.push(entry + ", force-policy=" + policy)
    }
    if (!reason) report.ruleSets = entries
  }
  if (reason) {
    for (var ref of refs) report.failures.push({rule: ref, reason, critical: true})
  }
  return local
}

// 同策略的域名 OR 可按原顺序展开。遇到附加条件时保留原规则交给现有拒转逻辑。
function LoonDomainOR(row) {
  var parts = RuleNoteSplit(row.trim())
  var group = /^OR\s*,\s*\(\s*(\([^()]+\)(?:\s*,\s*\([^()]+\))+)\s*\)\s*(?:,\s*([^,()]+))?$/i.exec(parts.body)
  if (!group || group[2] && !ValidPolicy(group[2])) return
  var children = [...group[1].matchAll(/\(([^()]+)\)/g)].map(child => SplitRuleFields(child[1]))
  if (!children.every(fields => fields && fields.length == 2 &&
      /^(?:DOMAIN|DOMAIN-SUFFIX|DOMAIN-KEYWORD)$/i.test(fields[0]) &&
      IsRuleHostname(UnquoteRuleField(fields[1])) && !/[*?]/.test(fields[1]))) return
  return children.map(fields => RuleNoteJoin(parts.note, fields.join(", ") + (group[2] ? ", " + group[2].trim() : "")))
}

function SplitRuleFields(row) {
  var fields = [], start = 0, end = row.length, quote = ""
  var regex = ruleRegexLine.test(row)
  for (var i = 0; i < end; i++) {
    var char = row[i]
    if (quote) {
      if (char == "\\") i++
      else if (char == quote) quote = ""
    } else if (char == ",") {
      fields.push(row.slice(start, i).trim())
      start = i + 1
    } else if ((char == '"' || char == "'") && !row.slice(start, i).trim()) {
      quote = char
    } else if (regex && fields.length == 1 && char == "\\") {
      i++
    } else if (regex && fields.length == 1 && (char == "[" || char == "{")) {
      // 正则字符类和量词内的逗号属于匹配表达式。
      var atom = (char == "[" ? /^\[(?:\\.|[^\]\\])*\]/ : /^\{\d+,\d*\}/).exec(row.slice(i))
      if (atom) i += atom[0].length - 1
    } else if ((char == "#" || row.startsWith("//", i)) && (i == start || /\s/.test(row[i - 1]))) {
      end = i
    }
  }
  if (quote) return null
  fields.push(row.slice(start, end).trim())
  return fields
}

function UnquoteRuleField(field) {
  return field.replace(/^(["'])([\s\S]*)\1$/, "$2")
}

function NormalizeRulePolicy(policy) {
  return /^(?:reject-tinygif|reject-drop)$/i.test(policy) ? "reject" : policy
}

function DomainRegexRejectPattern(pattern) {
  var startsAtHost = pattern.startsWith("^")
  var endsAtHost = pattern.endsWith("$")
  var body = pattern.slice(startsAtHost ? 1 : 0, endsAtHost ? -1 : undefined)
  var tokens = body.match(/\(\?:|\[\^?(?:\\[.dw]|[a-z0-9_.-])+\]|\\[.dw]|\{\d+(?:,\d*)?\}|[a-z0-9_.()|*+?-]/gi)
  if (!tokens || tokens.join("") != body) return ""
  try { new RegExp(body, "u") }
  catch { return "" }

  var hostChar = "[a-z0-9_.-]"
  var depth = 0, hostPattern = ""
  for (var token of tokens) {
    if (token == "(" || token == "(?:") depth++
    else if (token == ")") depth--
    else if (token == "|" && depth == 0 && (startsAtHost || endsAtHost)) return ""
    // 通配符和字符类只消耗主机字符，避免把端口、路径或查询值当成主机。
    if (token == ".") hostPattern += hostChar
    else if (token.startsWith("[") || /^\\[dw]$/.test(token)) hostPattern += "(?:(?=" + hostChar + ")" + token + ")"
    else hostPattern += token
  }
  var prefix = startsAtHost ? "" : hostChar + "*"
  var suffix = endsAtHost ? "" : hostChar + "*"
  return "^https?://(?i:" + prefix + "(?:" + hostPattern + ")" + suffix + ")(?::[0-9]+)?(?:[/?#]|$)"
}

function Rule_Policy(content, report, raw = content, exactDomain = false) {
  var parts = RuleNoteSplit(content)
  var body = parts.body
  function skip(reason, critical = false) {
    report.failures.push({rule: raw, reason, critical})
    return ""
  }
  if (/^(?:AND|OR|NOT)\s*,/i.test(body)) return skip("逻辑组合规则无法直接转换，拆开会改变匹配条件", true)
  var fields = SplitRuleFields(body)
  if (!fields) return skip("分流字段引号未闭合")
  if (fields.length == 1) {
    var listRule = RuleListEntry(fields[0], exactDomain)
    return listRule ? RuleNoteJoin(parts.note, listRule) : skip("无法识别为分流规则、域名或 IP 地址")
  }

  var kind = fields[0]
  var match = UnquoteRuleField(fields[1])
  if (/^process-name$/i.test(kind) && match) {
    report.failures.push({rule: raw, reason: "PROCESS-NAME 暂无可靠的 Quantumult X 转换", compatibility: true})
    return ""
  }
  var urlRegex = /^url-regex$/i.test(kind)
  var domainRegex = /^domain-regex$/i.test(kind)
  if (kind.toLowerCase() == "final") {
    if (fields.length != 2 || !match || match.includes(",")) return skip("FINAL 规则需要一个有效策略")
    return RuleNoteJoin(parts.note, kind + ", " + (Ppolicy || NormalizeRulePolicy(match)))
  }
  if (!urlRegex && !/^(?:domain(?:-suffix|-keyword|-wildcard|-regex)?|host(?:-suffix|-keyword|-wildcard)?|ip-cidr6?|ip6-cidr|ip-asn|geoip|user-agent)$/i.test(kind)) {
    return skip("当前解析器没有此分流类型的可靠转换", true)
  }
  var modifier = /^(?:no-resolve|pre-matching|extended-matching|extend-matching|extend-matchig)$/i
  var tail = fields.slice(2).filter(part => !modifier.test(part))
  // URL-REGEX 单独作为重写规则集时沿用既有的缺省拒绝动作。
  var policy = tail.length ? UnquoteRuleField(tail[0]) : IsLoonPlugin() ? "DIRECT" :
    urlRegex && flag == 2 ? "REJECT" : "Shawn"
  var options = tail.slice(1)
  if (!match || !policy) return skip("分流缺少匹配内容或有效策略")
  if ((!urlRegex && !domainRegex && match.includes(",")) || policy.includes(",")) return skip("含逗号的分流字段无法安全转换", true)
  if (domainRegex && /^\^?(?:[a-z0-9_-]|\\\.|\.\*?)+\$?$/i.test(match)) {
    // 简单域名正则可转为 host-wildcard。保留两端的匹配边界。
    var wildcard = match.replace(/^\^|\$$/g, "").replace(/\\\.|\.\*|\./g, token => token == "\\." ? "." : token == ".*" ? "*" : "?")
    kind = "host-wildcard"
    match = ((match[0] == "^" ? "" : "*") + wildcard + (match.endsWith("$") ? "" : "*")).replace(/\*+/g, "*")
  } else if (urlRegex || domainRegex) {
    var reject = /^reject$/i.test(NormalizeRulePolicy(Ppolicy || policy))
    if (reject && !options.length) {
      var pattern = urlRegex ? match : DomainRegexRejectPattern(match)
      if (/^[\x21-\x7e]+$/.test(pattern) && !/^[*+?]/.test(pattern)) {
        if (flag == 2) return RuleNoteJoin(parts.note, pattern + " url reject-200")
        report.rewriteRequired = true
      }
    }
    report.ignoredRegex = true
    return ""
  }
  if (options.some(option => !ruleInterfaceModes.includes(option.toLowerCase()) && !ruleViaInterface.test(option))) {
    return skip("分流参数数量或附加参数无法识别，未擅自删除未知条件", true)
  }
  kind = kind.replace(/^ip-cidr6/i, "ip6-cidr").replace(/^domain/i, "host")
  if (/^host(?:-suffix)?$/i.test(kind)) match = match.replace(/^([^:\s]+):\d+$/, "$1")
  if (/^host-suffix$/i.test(kind)) match = match.replace(/^\./, "")
  return RuleNoteJoin(parts.note, [kind, match, Ppolicy || NormalizeRulePolicy(policy)].concat(options).join(", "))
}

// 将纯列表、Clash domain provider 和显式 domain-set 条目写成分流规则。
function IsRuleHostname(domain) {
  return domain.length <= 254 && /^(?:[\p{L}\p{N}\p{M}_*?-]{1,63}\.)*[\p{L}\p{N}\p{M}_*?-]{1,63}\.?$/u.test(domain)
}

function RuleListEntry(field, exactDomain, policy = Ppolicy || "Shawn") {
  var quoted = /^['"]/.test(field)
  var value = quoted ? UnquoteRuleField(field) : field.split("#", 1)[0].trim()
  var address = value.split("/")
  var ip = address[0].replace(/^\[([^\]]+)\]$/, "$1")
  var ipv6 = ip.includes(":") && IsBareIPv6(ip)
  var ipv4 = ip == address[0] && IsIPv4(ip)
  if (ipv4 || ipv6) {
    var bits = ipv6 ? 128 : 32
    var prefix = address[1] ?? String(bits)
    if (address.length > 2 || !/^\d{1,3}$/.test(prefix) || Number(prefix) > bits) return ""
    return (ipv6 ? "ip6-cidr, " : "ip-cidr, ") + ip + "/" + prefix + ", " + policy
  }
  if (/^\d+(?:\.\d+){3}$/.test(value)) return ""
  var leadingDot = value.startsWith(".")
  var domain = value.replace(/^\+?\./, "")
  if (quoted && leadingDot && !exactDomain) domain = "*." + domain
  var wildcard = /[*?]/.test(domain)
  if (!exactDomain && !leadingDot && !domain.includes(".") && domain.toLowerCase() != "localhost") return ""
  if (!IsRuleHostname(domain)) return ""
  var kind = wildcard ? "host-wildcard" : exactDomain && !leadingDot ? "host" : "host-suffix"
  return kind + ", " + domain + ", " + policy
}

// 按顺序应用策略映射。每个正则在读取参数时编译一次。
function policy_sets(rows, mappings) {
  for (var {pattern, value} of mappings) rows = rows.map(row => filter_set(row, pattern, value))
  return rows
}

function filter_set(row, pattern, policy) {
  return RuleNoteMap(row, body => {
    var fields = body.split(",")
    var policyField = /^-?final\s*$/i.test(fields[0]) ? 1 : 2
    if (fields.length > policyField && (pattern.test(fields[1].trim()) || policyField == 2 && pattern.test(fields[2].trim()))) {
      fields[policyField] = policy
    }
    return fields.join(",")
  })
}

function ReplaceReg(rows, replacements) {
  for (var {pattern, value} of replacements) {
    rows = rows.map(item => flag == 2 || flag == 3
      ? RuleNoteMap(item, body => body.replace(pattern, value))
      : item.replace(pattern, value))
  }
  return rows
}

// read parameters 2026-05-17
function param(res,org,mbody) {
  if(mbody.indexOf(org)!=-1) {
    tmp=mbody.split(org)[1].split("&")[0].split("#")[0].replace(/\s/,"")
    tmp = tmp!=""? res+"="+tmp : ""
    return tmp
  }
  else return ""
}

// get reality parameters
function Reality_Handle(cnt) {
//add reality-base64-pubkey, reality-hex-shortid, vless-flow=xtls-rprx-vision
  a1=param("reality-base64-pubkey","pbk=",cnt)
  a2=param("reality-hex-shortid","sid=",cnt)
  a3=(cnt.indexOf("flow=xtls-rprx-vision")!=-1 || cnt.indexOf("xtls=2")!=-1)? "vless-flow=xtls-rprx-vision": ""
  rnt=[a1,a2,a3].filter(Boolean).join(", ")
  return rnt
}


//混合订阅类型，用于未整体进行 base64 encode 以及已经 decode 后的类型
function Subs2QX(subs, Pudp, Ptfo, Pcert0, PTls13, sources = [], normalized = false) {
    var structured = Array.isArray(subs)
    var list0 = structured ? subs : subs.split("\n")
    var QuanXK = ["shadowsocks=", "trojan=", "vmess=", "http=","socks5=", "vless=", "anytls="];
    var SurgeK = ["=ss,", "=vmess,", "=trojan,", "=http,", "=https,", "=custom,", "=socks5", "=socks5-tls","=anytls","=wireguard,","=tuic,"];
    var QXlist = [];
    var convertedFormat = ["Clash", "Surge", "QuanX"].includes(type0) ? type0 : typec == "server-sip008" ? "SIP008" : ""
    var decoded = typec == "server-b64"
    for (var i = 0; i < list0.length; i++) {
        var node = ""
        var record = structured ? list0[i] : null
        var raw = record ? sources[i].raw : list0[i].replace(/\r$/, "")
        if (decoded && !ExtendedNodeLine(raw)) {
          list0[i] = list0[i].replace(/&gt;/g, ">").replace(/&lt;/g, "<")
        }
        var row = record ? "" : list0[i].trim()
        if (!record && (row.length <= 3 || /^[;\/#\[]/.test(row))) continue
        var uri = /^([a-z][\w+.-]*):\/\//i.exec(row)
        var hy2Kind = HY2LineKind(row)
        var rocket = !uri && typec == "server-shadowrocket" && ShadowrocketProxyKind(row)
        var loon = !uri && !rocket && IsLoonNode(row, typec == "server-loon")
        var format = uri ? "URI" : convertedFormat || (rocket ? "Shadowrocket" : loon ? "Loon" : hy2Kind == "surge" ? "Surge" : "QuanX")
        var source = sources[i] || {format, raw}
        if (hy2Kind) {
          node = LoonProfileEndpoint(HY2Convert(hy2Kind, list0[i], source), source)
          if (node) {
            if (!PRelay && source.tlsAdjustment) nodeTLSAdjustments[QXlist.length] = source
            QXlist.push(node)
          }
          continue
        }
        var mieruKind = MieruLineKind(row)
        if (mieruKind) {
          node = LoonProfileEndpoint(MieruConvert(mieruKind, list0[i], source), source)
          if (node) QXlist.push(Palpn ? ALPN_Handle(node, Palpn) : node)
          continue
        }
        if (record || list0[i].indexOf(" url ")==-1) {
            var type = record ? "vmess" : list0[i].split("://")[0].trim()
            var sourceType = record ? "vmess" : uri ? uri[1] : (list0[i].match(/^[^=]+=\s*([a-z][\w-]*)\s*,/i) || [])[1] || list0[i].split("=")[0].trim()
            var skippedBefore = PNS
            var listi = record ? "" : list0[i].replace(/ /g, "")
            var tag0 = !record && list0[i].indexOf("tag=")!=-1 ? list0[i].split(/\&*(emoji|udp|tfo|cert|rename|replace)\=/)[0].split("tag=")[1] : ""
            list0[i] = (type=="ssr") ? list0[i].split(/#|,|，/)[0] : list0[i] // 2023-04-18 remove type == "vmess" ||
            const NodeCheck = (item) => listi.toLowerCase().indexOf(item) != -1;
            const NodeCheck1 = (item) => listi.toLowerCase().indexOf(item) == 0;
            try {
                if (record) {
                    node = V2QX(record, Ptfo, Pcert0, PTls13, source)
                } else if (rocket) {
                    node = ShadowrocketProxyLine(row, rocket, source)
                } else if (loon) {
                    node = Loon2QX(row, source)
                    if (node && PTls13 == 1) node = QX_TLS(node, Pcert0, PTls13)
                } else if (type == "vmess") {
                    var share = ReadShareURI(row)
                    var payload = share.address.trim()
                    if (share.encoded && /^\{/.test(payload)) {
                        node = V2QX(JSON.parse(payload.replace(/&gt;/g, ">").replace(/&lt;/g, "<")), Ptfo, Pcert0, PTls13, source)
                    } else if (share.encoded && payload.includes("over-tls=") && /^[^=]+=[^,]+,/.test(payload)) {
                        node = VQ2QX(row, Pudp, Ptfo, Pcert0, PTls13)
                    } else if (payload.includes("@")) {
                        node = ShadowrocketShareNode(type, row, share, source)
                    }
                    if (node && tag0) node = URI_TAG(node, tag0)
                } else if (type == "socks" || type == "ssocks") {
                    node = ShadowrocketShareNode(type, row, ReadShareURI(row), source)
                    if (node && tag0) node = URI_TAG(node, tag0)
                } else if (type == "ssr") {
                    node = SSR2QX(list0[i], Pudp, Ptfo)
                    node = tag0 != "" ? URI_TAG(node, tag0) : node
                } else if (type == "ss") {
                    node = SS2QX(list0[i], Pudp, Ptfo, source)
                    if (node && tag0) node = URI_TAG(node, tag0)
                } else if (type == "ssd") {
                    node = SSD2QX(list0[i], Pudp, Ptfo)
                } else if (type == "trojan") {
                    node = row.split(/[?#]/, 1)[0].includes("@") ? TJ2QX(list0[i], Pudp, Ptfo, Pcert0, PTls13) :
                      ShadowrocketShareNode(type, row, ReadShareURI(row), source)
                    if (node && tag0) node = URI_TAG(node, tag0)
                } else if (type == "https" || type == "http") {
                    var proxy = HttpProxyParts(row)
                    if (!proxy) {
                      NodeSkip(sourceType, "HTTP(S) 链接未包含可识别的代理地址", false, source)
                      continue
                    }
                    node = HPS2QX(row, proxy, Ptfo, Pcert0, PTls13)
                    node = tag0 != "" ? URI_TAG(node, tag0) : node
                } else if (type == "vless" && version<821) {
                  NodeSkip("vless", "需要 Quantumult X build 821+", true, source)
                  continue
                } else if (type == "vless" ) { // version 150 support vless 
                  node=VL2QX(list0[i], Pudp, Ptfo, Pcert0, PTls13, source)
                } else if (type == "anytls") { // 2026-04-15 tls 类型支持
                  if (version <914) {
                    NodeSkip("anytls", "需要 Quantumult X build 914+", true, source)
                    continue
                  } else {
                    node=Anytls2QX(list0[i],Pcert0)
                  }
                } else if (QuanXK.some(NodeCheck1)) { // QuanX type 
                    var native = normalized ? row : isQuanX(list0[i], source)[0]
                    if (native) node = QX_TLS(native, Pcert0, PTls13, source.format == "QuanX")
                } else if (SurgeK.some(NodeCheck) ) { // Surge type, 第2为端口号
                    if (!uri) source.format = "Surge"
                    var surge = Surge2QX(list0[i], undefined, raw)[0]
                    if (surge) node = QX_TLS(surge, Pcert0, PTls13)
                } else if (/^STATUS\=/i.test(listi)) { // 订阅流量元数据
                  Rocket_flow(listi)
                  continue
                } else {
                  if (uri || /^(?:wireguard|tuic)\s*=/i.test(list0[i].trim())) {
                    NodeSkip(sourceType, unsupportedProtocolMessage, true, source)
                  }
                  continue
                }
            } catch (err) {
                if (PNS == skippedBefore) NodeSkip(sourceType, err.nodeReason || "无法读取节点字段", !!err.nodeReason, source)
                continue
            }
            if (!node || Array.isArray(node) && !node.some(Boolean)) {
                if (PNS == skippedBefore) NodeSkip(sourceType, "无法读取节点字段", false, source)
                continue
            }
            for (var candidate of Array.isArray(node) ? node : [node]) {
                if (!candidate) continue
                try {
                    if (Paead != "") candidate = AeadVmess(candidate, Paead)
                    if (Phost != "") candidate = HOST_Handle(candidate, Phost)
                    if (Pobfs != "") candidate = OBFS_Handle(candidate, Pobfs)
                    if (Psession != "") candidate = Session_Handle(candidate, Psession)
                    if (Pcsha256 || Ppsha256) candidate = SHA256_Handle(candidate, Pcsha256, Ppsha256)
                    if (Palpn != "") candidate = ALPN_Handle(candidate, Palpn)
                    candidate = TLS_Check(candidate)
                    if (Pudp != 0) candidate = XUDP(candidate, Pudp)
                    if (Ptfo != 0) candidate = XTFO(candidate, Ptfo)
                    candidate = LoonProfileEndpoint(candidate, source)
                    if (candidate) {
                      if (!PRelay && source.tlsAdjustment) nodeTLSAdjustments[QXlist.length] = source
                      QXlist.push(candidate)
                    }
                } catch (err) {
                    NodeSkip(sourceType, err.nodeReason || "无法处理节点参数", !!err.nodeReason, source)
                }
            }
        }
    }
    return QXlist;
}

// Vmess Aead  关闭-默认开启
function AeadVmess(cnt,aeadp) {
  let paead = aeadp == -1? "aead=false" : "aead=true" 
  if (/^vmess\s*\=/.test(cnt)) {
    if (/aead\s*\=/.test(cnt)) {
      cnt = cnt.replace(/aead\s*\=.*\,/,paead+",")
    } else {
      cnts = cnt.split(",")
      cnts.push(paead)
      //console.log(cnts)
      cnt=cnts.join(", ")
    }

  }
  return cnt
}

//新版本tls 的检验（存在sha256 参数时）
function TLS_Check(cnt) {
  if (!QXNodeField(cnt, "tls-cert-sha256") && !QXNodeField(cnt, "tls-pubkey-sha256")) return cnt
  if (QXNodeField(cnt, "reality-base64-pubkey")) NodeInvalid("REALITY 和 TLS 证书指纹不能同时设置")
  var verification = QXNodeField(cnt, "tls-verification")
  if (verification && TLSCertDomainValue(verification) == "false") {
    NodeInvalid("关闭证书验证会使 SHA-256 指纹失效")
  }
  return verification === undefined ? cnt.replace(/,\s*tag\s*=/, ", tls-verification=true, tag=") : cnt
}

// 保留原生或转换后的证书设置，只有明确的资源参数才覆盖它。
function QX_TLS(cnt, Pcert0, PTls13, preserveVerificationDefault = false) {
  cnt = cnt.replace(/(,\s*tag)\s*=/g, "$1=")
  var sourceVerification = QXNodeField(cnt, "tls-verification")
  var override = TLSCertDomainValue(Pcert0)
  var tls13 = PTls13 == 1 ? "tls13=true, " : ""
  if (sourceVerification !== undefined) {
    var verification = override || TLSCertDomainValue(sourceVerification)
    if (!verification) NodeInvalid(version < 938 && sourceVerification.includes(".")
      ? "TLS 校验域名需要 Quantumult X build 938+" : "TLS 证书校验值无效")
    if (verification != sourceVerification) {
      cnt = cnt.replace(/(,\s*tls-verification\s*=\s*)[^,]*/i, (_, field) => field + verification)
    }
  } else if ((preserveVerificationDefault ? override : !QXNodeField(cnt, "reality-base64-pubkey")) &&
      (HasTLSTransport(cnt) || override && /^(?:trojan|anytls)\s*=/i.test(cnt))) {
    var cert = TLSCertParam(Pcert0)
    cnt = cnt.replace(/,\s*tag=/, ", " + cert + ", tag=")
  }
  if (tls13 !="") {
  if(cnt.indexOf("tls13") != -1){
    cnt = cnt.replace(RegExp("tls13.*?\,", "gmi"), tls13)
  } else if(cnt.indexOf("obfs=over-tls")!=-1 || /over\-tls\s*\=\s*true/.test(cnt) || cnt.indexOf("obfs=wss")!=-1){
    cnt = cnt.replace(new RegExp("tag\s*\=", "gmi"), tls13+"tag=")
  }
  }
  if (!/^(shadowsocks|trojan|vmess|vless|anytls)/.test(cnt.trim())) { //关闭非 ss/ssr/trojan/vmess/vless 类型的 udp
    udp =  "udp-relay=false, "
    if(cnt.indexOf("udp-relay") != -1){
      var cnt = cnt.replace(RegExp("udp\-relay.*?\,", "gmi"), udp)
    }else{
      var cnt = cnt.replace(new RegExp("tag\s*\=", "gmi"), udp+"tag=")
    }
  }
  return cnt
}

//将sip008格式的订阅转换成quanx格式
function SIP2QuanX(content, sources = []) {
  var input = JSON.parse(content)
  var servers = Array.isArray(input) ? input : input && input.version === 1 && input.servers
  if (!Array.isArray(servers)) NodeInvalid("无法读取 SIP008 的 servers 列表")
  nodeCounts.emptyList = servers.length == 0
  if (!Array.isArray(input) && Number.isSafeInteger(input.bytes_used) && input.bytes_used >= 0) {
    if (Finfo.bytes_used === undefined) {
      Finfo = {bytes_used: input.bytes_used}
      var inputRemaining = input.bytes_remaining
      if (Number.isSafeInteger(inputRemaining) && inputRemaining >= 0) Finfo.bytes_remaining = inputRemaining
    }
    if (Pinfo && !nodeFlow) {
      var used = Finfo.bytes_used
      var remaining = Finfo.bytes_remaining
      nodeFlow = manualFlowSummary || FlowSummary(used + remaining, used, Finfo.expire_date)
      if (!nodeFlow) {
        nodeFlow = "流量" + noticeSeparator + "已用 " + (used / 1024 ** 3).toFixed(2) + " GB"
        if (remaining === 0) nodeFlow += noticeSeparator + "剩余 0.00 GB"
      }
    }
  }
  var records = FlowNodeRecords(content, "servers")
  var exact = records.length == servers.length
  return servers.map((server, index) => {
    var source = {format: "SIP008", raw: exact ? records[index] : JSON.stringify(server), fields: !exact}
    try {
      if (!server || !LegacyNodeValue(server.password) || !LegacyNodeValue(server.method)) {
        NodeInvalid("认证字段或加密方式缺失或无效")
      }
      var endpoint = NodeHost(server.server) + ":" + NodePort(server.server_port)
      var options = ""
      if (server.plugin || server.plugin_opts) {
        if (server.plugin && !/^(?:obfs-local|simple-obfs|obfs)$/.test(server.plugin) ||
            typeof server.plugin_opts != "string") {
          NodeInvalid("无法等价转换 SIP008 的插件")
        }
        var fields = NodeFields(server.plugin_opts.replace(/;/g, ",").replace(/,$/, ""), false)
        if (!/^(?:http|tls)$/.test(fields.obfs) ||
            Object.keys(fields).some(key => key != "obfs" && key != "obfs-host") ||
            fields["obfs-host"] !== undefined && !NodeHostname(fields["obfs-host"])) {
          NodeInvalid("无法等价转换 SIP008 的插件选项")
        }
        options = Object.keys(fields).map(key => key + "=" + fields[key]).join(", ")
      }
      var name = ClashNameFix(server.remarks).replace(/[\r\n]/g, " ")
      sources.push(source)
      return "shadowsocks= " + [endpoint, "password=" + server.password, "method=" + server.method, options,
        "tag=" + name].filter(Boolean).join(", ")
    } catch (err) {
      return NodeSkip("ss", err.nodeReason || "无法读取 SIP008 节点字段", !!err.nodeReason, source)
    }
  }).filter(Boolean).join("\n")
}

//http=example.com:443, username=name, password=pwd, over-tls=true, tls-host=example.com, tls-verification=true, tls13=true, fast-open=false, udp-relay=false, tag=http-tls-02
//HTTPS 类型 URI 转换成 QUANX 格式
function HPS2QX(uri, proxy, Ptfo, Pcert0, PTls13) {
  var fields = [proxy.endpoint]
  if (proxy.credentials) {
    var separator = proxy.credentials.indexOf(":")
    var user = proxy.credentials.slice(0, separator)
    var secret = proxy.credentials.slice(separator + 1)
    if (!LegacyNodeValue(user) || (secret && !LegacyNodeValue(secret))) NodeInvalid("HTTP 代理认证字段无法安全表示")
    fields.push("username=" + user, "password=" + secret)
  }
  if (proxy.tls) {
    fields.push("over-tls=true", TLSCertParam(Pcert0, TLSFromURI(uri)), "tls13=" + (PTls13 == 1))
    var match = /[?&](?:peer|sni)=([^&#]*)/i.exec(uri.split("#", 1)[0])
    if (match && match[1]) fields.push("tls-host=" + TLSHostValue(decodeURIComponent(match[1])))
  }
  fields.push("fast-open=" + (Ptfo == 1), "tag=" + (proxy.tag ? decodeURIComponent(proxy.tag) : proxy.endpoint))
  return "http=" + fields.join(", ")
}

//quantumult 格式的 vmess URI 转换
function VQ2QX(subs, Pudp, Ptfo, Pcert0, PTls13) {
  var server = String(Base64.decode(subs.replace("vmess://", "").trim()).split("\u0000")[0])
  var node = ""
  var ip = "vmess=" + server.split(",")[1].trim() + ":" + server.split(",")[2].trim() + ", " + "method=aes-128-gcm, " + "password=" + server.split(",")[4].split("\"")[1] + ", "
  var tag = "tag=" + server.split("=")[0]
  var tfo = subs.indexOf("tfo=1") != -1 ? "fast-open=true, " : "fast-open=false, "
  var udp = Pudp == 1 ? "udp-relay=false, " : "udp-relay=false, "; // 不支持 vmess 类型 udp
  node = ip + tfo + udp
  var obfs = ""
  if (server.indexOf("obfs=") == -1) { // 非 ws/http 类型
    obfs = server.indexOf("over-tls=true") != -1 ? "obfs=over-tls, " : "" //over-tls
    var host = server.indexOf("tls-host") != -1 ? "obfs-host=" + server.split("tls-host=")[1].split(",")[0] + ", " : ""
    obfs = obfs + host
  } else if (server.indexOf("obfs=ws") != -1) {
    obfs = server.indexOf("over-tls=true") != -1 ? "obfs=wss, " : "obfs=ws, " //ws,wss 类型
    var uri = server.indexOf("obfs-path=") != -1 ? "obfs-uri=" + server.split("obfs-path=")[1].split("\"")[1] + ", " : "obfs-uri=/, "
    obfs = obfs + uri
    var host = server.indexOf("obfs-header=") != -1 ? "obfs-host=" + server.split("obfs-header=\"Host:")[1].split("[")[0].trim() + ", " : ""
    obfs = obfs + host
  } else if (server.indexOf("obfs=http") != -1) {
    obfs = "obfs=http, "
    var uri = server.indexOf("obfs-path=") != -1 ? "obfs-uri=" + server.split("obfs-path=")[1].split("\"")[1] + ", " : "obfs-uri=/, "
    obfs = obfs + uri
    var host = server.indexOf("obfs-header=") != -1 ? "obfs-host=" + server.split("obfs-header=\"Host:")[1].split("[")[0].trim() + ", " : ""
    obfs = obfs + host
  }
  if (obfs.indexOf("obfs=over-tls") != -1 || obfs.indexOf("obfs=wss") != -1) {
    var cert = TLSCertParam(Pcert0, TLSFromURI(subs) || "true") + ", "
    var tls13 = PTls13 == 1 ? "tls13=true, " : ""
    obfs = obfs + cert + tls13
  }
  node = node + obfs + tag
  return node
}


function ReadShareURI(row) {
  row = row.replace(/\r$/, "")
  var parts = /^[a-z][\w+.-]*:\/\/([^?#\r\n]+)(?:\?([^#\r\n]*))?(?:#([^\r\n]*))?$/i.exec(row)
  if (!parts) NodeInvalid("节点分享链接格式无效")
  var encoded = !parts[1].includes("@") && !/:\d+\/?$/.test(parts[1])
  var address = encoded ? Base64.decode(parts[1], true).replace(/\u0000+$/, "") : parts[1]
  return {address, encoded, query: parts[2], fragment: parts[3]}
}

function ShadowrocketShareNode(protocol, row, share, source) {
  var socks = protocol == "socks" || protocol == "ssocks"
  var {address, encoded} = share
  var at = address.lastIndexOf("@")
  var endpoint = /^(\[[^\]]+\]|[^:/@\s]+):(\d+)\/?$/.exec(address.slice(at + 1))
  if (!endpoint || at < 0 && !socks) NodeInvalid("分享链接缺少有效的服务器、端口或认证")
  var userinfo = at < 0 ? "" : address.slice(0, at)
  var separator = protocol == "trojan" && !/^(?:none|auto):/i.test(userinfo) ? -1 : userinfo.indexOf(":")
  var user = separator < 0 ? "" : userinfo.slice(0, separator)
  var secret = userinfo.slice(separator + 1)
  if (!encoded) {
    user = decodeURIComponent(user)
    secret = decodeURIComponent(secret)
  }
  var options = NodeQuery(share.query, false)
  var name = decodeURIComponent(share.fragment || "") || options.remarks || options.remark ||
    (socks ? endpoint[1] : (protocol == "vless" ? " [vless]" : "") + endpoint[1] + ":" + endpoint[2])
  return ShadowrocketNode({protocol, host: NodeHost(endpoint[1]), port: NodePort(endpoint[2]),
    name, user, secret, options, uri: row}, source)
}

function ShadowrocketProxyKind(row) {
  var match = /^(?![#;\/\[])[^=\r\n]+\s*=\s*(vmess|vless)\s*,[^,\r\n]+,[ \t]*\d+[ \t]*,/i.exec(row.trim())
  return match && /,[ \t]*password[ \t]*=/i.test(row) && !/,[ \t]*username[ \t]*=/i.test(row) ? match[1].toLowerCase() : ""
}

function ShadowrocketProxyLine(row, protocol, source) {
  if (protocol == "vless" && version < 821) return NodeSkip(protocol, "需要 Quantumult X build 821+", true, source)
  var equal = row.indexOf("=")
  var [, host, port, ...fields] = SplitLoonFields(row.slice(equal + 1), "Shadowrocket")
  var options = ReadLoonOptions(fields, "Shadowrocket")
  options.obfsparam ??= options["obfs-host"]
  options.tls ??= options["over-tls"]
  var verification = TLSFromSkipVerify(options.insecure ?? options.allowinsecure ?? options["skip-cert-verify"],
    options.vcn ?? options["server-cert-verify-name"])
  return ShadowrocketNode({protocol, host: NodeHost(host), port: NodePort(port), name: row.slice(0, equal).trim(),
    user: options.method ?? "", secret: options.password ?? "", options, verification}, source)
}

function ShadowrocketNode(node, source) {
  var {protocol, host, port, name, user, secret, options} = node
  var socks = protocol == "socks" || protocol == "ssocks"
  if (/[\x00-\x1f\x7f\u0085\u2028\u2029]/.test(name) ||
      [user, secret].some(value => value && (!LegacyNodeValue(value) || /tag\s*=/i.test(value)))) {
    NodeInvalid("分享节点名称或认证字段无法安全表示")
  }
  var requiredTLS = protocol == "ssocks" || protocol == "trojan"
  var security = (options.security || "").toLowerCase()
  if (security && !/^(?:none|tls|reality)$/.test(security)) NodeInvalid("分享节点的安全层无法等价转换")
  var tls = NodeBool(options.tls, requiredTLS || security == "tls" || security == "reality" || !!options.pbk)
  if (requiredTLS && !tls) NodeInvalid("节点协议与关闭 TLS 的参数冲突")
  var sni = tls ? TLSHostValue(options.peer || options.sni) : ""
  if (sni.toLowerCase() == "off") NodeInvalid("当前目标格式无法保留禁用 SNI 的设置")
  var fields = [(socks ? "socks5" : protocol) + "=" + host + ":" + port]
  var reality
  var verification
  if (socks) {
    if (secret && !user || user && !secret) NodeInvalid("SOCKS 认证字段不完整")
    if (user) fields.push("username=" + user, "password=" + secret)
    if (tls) fields.push("over-tls=true")
    if (sni) fields.push("tls-host=" + sni)
  } else {
    if (!secret || !LegacyNodeValue(secret)) NodeInvalid("分享节点缺少认证字段")
    if (protocol == "vmess") {
      var cipher = user.toLowerCase()
      if (!cipher || cipher == "auto") cipher = "aes-128-gcm"
      if (!["none", "aes-128-gcm", "chacha20-poly1305", "chacha20-ietf-poly1305"].includes(cipher)) {
        NodeInvalid("VMess 加密方式无法等价转换")
      }
      fields.push("method=" + cipher)
      var aid = options.alterid ?? options.aid
      if (aid !== undefined && !/^\d+$/.test(aid)) NodeInvalid("VMess Alter ID 无效")
      if (aid === undefined || Number(aid) !== 0) fields.push("aead=false")
    } else if (protocol == "vless") {
      if (user && !/^(?:none|auto)$/i.test(user)) NodeInvalid("VLESS 加密方式无法等价转换")
      fields.push("method=none")
    }
    fields.push("password=" + secret)
    var network = (options.obfs || options.network || options.type || "tcp").toLowerCase()
    var ws = network == "websocket" || network == "ws"
    var http = network == "http"
    if (!ws && !http && !/^(?:tcp|raw|none)$/.test(network) || http && (tls || protocol == "trojan")) {
      return NodeTransportSkip(protocol, network, source)
    }
    var wsHost = options.obfsparam || options.wshost || options.host
    if (wsHost && wsHost.startsWith("{")) {
      var headers = JSON.parse(wsHost)
      if (!headers || Object.keys(headers).some(key => key.toLowerCase() != "host")) {
        NodeInvalid("无法等价保留 WebSocket 的附加请求头")
      }
      wsHost = headers.Host ?? headers.host
    }
    if (options.pbk !== undefined || options.sid !== undefined || security == "reality") {
      reality = ClashReality({type: protocol, tls, server: host, servername: sni, sni, network: ws ? "ws" : "tcp",
        "reality-opts": {"public-key": options.pbk, "short-id": options.sid}}, "Shadowrocket", wsHost)
      sni = reality.sni
      fields.push(reality.fields)
    }
    if (protocol == "vless") {
      if (options.flow && options.flow != "xtls-rprx-vision" ||
          options.xtls && !/^[02]$/.test(options.xtls)) NodeInvalid("VLESS 流控模式无法等价转换")
      if (options.flow || options.xtls == "2") fields.push("vless-flow=xtls-rprx-vision")
    }
    if (ws || http) {
      fields.push("obfs=" + (http ? "http" : tls ? "wss" : "ws"))
      var obfsHost
      if (tls && protocol == "vless" && !reality && !options.pcs && !options.pinsha256) {
        var wss = VLESSWebSocketTLS(sni, wsHost, node.uri ? TLSFromURI(node.uri) : node.verification, Pcert0, source)
        obfsHost = wss.host
        verification = wss.verification
      } else {
        obfsHost = tls ? TLSWebSocketHost(sni, wsHost) : TLSHostValue(wsHost)
      }
      if (obfsHost) fields.push("obfs-host=" + obfsHost)
      var path = options.path || options.wspath || options["obfs-uri"] || "/"
      fields.push(SharePathField(path))
    } else if (tls) {
      var trojan = protocol == "trojan"
      fields.push(trojan ? "over-tls=true" : "obfs=over-tls")
      var tlsHost = sni || TLSHostValue(wsHost)
      if (tlsHost) fields.push((trojan ? "tls-host=" : "obfs-host=") + tlsHost)
    }
    fields.push("udp-relay=" + (protocol != "vmess" && NodeBool(options.udp, false)))
  }
  if (tls && !reality) {
    fields.push(TLSCertParam(Pcert0, verification ?? (node.uri ? TLSFromURI(node.uri) : node.verification)))
    if (PTls13 == 1) fields.push("tls13=true")
  }
  fields.push("fast-open=" + NodeBool(options.tfo, false), "tag=" + name)
  return fields.join(", ")
}

function SharePathField(path) {
  if (typeof path != "string" || !LegacyNodeValue(path) || /\s|tag\s*=/i.test(path)) {
    NodeInvalid("WebSocket 或 HTTP 路径无法安全表示")
  }
  return "obfs-uri=" + (path.startsWith("/") ? path : "/" + path)
}

// v2rayN JSON 与 URI 使用同一个节点转换。
function V2QX(record, Ptfo, Pcert0, PTls13, source) {
  if (typeof record?.id != "string" || !LegacyNodeValue(record.id) ||
      source.format == "v2rayN JSON" && !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(record.id)) {
    NodeInvalid("v2rayN VMess 节点字段或 UUID 无效")
  }
  var host = NodeHost(record.add)
  var port = NodePort(record.port)
  var label = record.ps ?? ""
  var name = getValue(() => decodeURIComponent(label), label)
  if (typeof label != "string" || /[\x00-\x1f\x7f\u0085\u2028\u2029]/.test(name)) {
    NodeInvalid("v2rayN VMess 节点名无法安全表示")
  }
  if (["host", "path"].some(key => record[key] != null && record[key] !== "" && !NodeSafeValue(record[key]))) {
    NodeInvalid("v2rayN VMess Host 或路径无法安全表示")
  }
  var cipher = record.scy ?? ""
  if (cipher === "" || cipher === "auto") cipher = "aes-128-gcm"
  if (!["none", "aes-128-gcm", "chacha20-poly1305", "chacha20-ietf-poly1305"].includes(cipher)) {
    NodeInvalid("v2rayN VMess 加密方式无法等价转换")
  }
  var obfs = Fobfs(record, Pcert0, PTls13)
  if (obfs == "NOT-SUPPORTTED") return NodeTransportSkip("vmess", record.net, source)
  var fields = ["vmess=" + host + ":" + port, "method=" + cipher, "password=" + record.id]
  if (obfs) fields.push(obfs)
  fields.push("fast-open=" + (Ptfo == 1), "udp-relay=false", "aead=" + (!record.aid || record.aid == "0"), "tag=" + name)
  return fields.join(", ")
}

// Vmess obfs 参数
function Fobfs(jsonl, Pcert0, PTls13) {
  var obfsi = [];
  var cert = Pcert0;
  var tls = jsonl.tls == "tls"
  var network = jsonl.net === "raw" ? "tcp" : jsonl.net || "tcp"
  if (jsonl.tls && jsonl.tls != "none" && !tls) NodeInvalid("v2rayN VMess 安全层无法等价转换")
  if (tls && jsonl.type == "http" && (network == "tcp" || network == "none")) {
    NodeInvalid("当前目标格式无法同时保留 VMess HTTP 混淆和 TLS")
  }
  if (tls && jsonl.pcs) NodeInvalid("v2rayN 证书链指纹无法等价转换为 Quantumult X 叶证书指纹")
  tcert = TLSCertParam(cert, TLSFromSkipVerify(jsonl.allowInsecure ?? jsonl.insecure, tls ? jsonl.vcn : undefined));
  var alpn = tls ? TLSALPNList(jsonl.alpn) : ""
  if (alpn) tcert += ", tls-alpn=" + alpn
  var sni = tls && jsonl.sni ? TLSHostValue(jsonl.sni) : ""
  if (sni && (!NodeHostname(sni) || sni.toLowerCase() == "off")) NodeInvalid("v2rayN VMess SNI 无效或无法等价转换")
  tls13 = PTls13 == 1 ? "tls13=true" : "tls13=false"
  if (network == "ws" && tls) {
    obfs0 = "obfs=wss, " + tcert + ", " + tls13 + ", ";
    uri0 = jsonl.path && jsonl.path != "" ? "obfs-uri=" + jsonl.path : "obfs-uri=/";
    uri0 = uri0.indexOf("uri=/")!=-1 ? uri0:uri0.replace("uri=","uri=/")
    var wsHost = sni ? TLSWebSocketHost(sni, jsonl.host) : jsonl.host
    host0 = wsHost ? "obfs-host=" + wsHost + ", " : "";
    obfsi.push(obfs0 + host0 + uri0)
    return obfsi.join(", ")
  } else if (network == "ws") {
    obfs0 = "obfs=ws";
    uri0 = jsonl.path && jsonl.path != "" ? "obfs-uri=" + jsonl.path : "obfs-uri=/";
    uri0 = uri0.indexOf("uri=/")!=-1 ? uri0:uri0.replace("uri=","uri=/")
    host0 = jsonl.host && jsonl.host != "" ? "obfs-host=" + jsonl.host + ", " : "";
    obfsi.push(obfs0, host0 + uri0);
    return obfsi.join(", ")
  } else if (tls && (network == "tcp" || network == "none")) { // 过滤掉 h2/http 等类型
    obfs0 = "obfs=over-tls, " + tcert + ", " + tls13;
    uri0 = jsonl.path && jsonl.path != "" ? "obfs-uri=" + jsonl.path : "";
    uri0 = uri0.indexOf("uri=/")!=-1 ? uri0:uri0.replace("uri=","uri=/")
    var handshakeHost = sni || jsonl.host
    host0 = handshakeHost ? ", obfs-host=" + handshakeHost : "";
    obfsi.push(obfs0 + host0)
    return obfsi.join(", ")
  } else if ((network == "tcp" || network == "none") && jsonl.type == "http"){
    obfs0 = "obfs=http";
    uri0 = jsonl.path && jsonl.path != "" ? "obfs-uri=" + jsonl.path : "obfs-uri=/";
    uri0 = uri0.indexOf("uri=/")!=-1 ? uri0:uri0.replace("uri=","uri=/")
    host0 = jsonl.host && jsonl.host != "" ? "obfs-host=" + jsonl.host + ", " : "";
    obfsi.push(obfs0, host0 + uri0);
    return obfsi.join(", ")
  } else if (network != "tcp" && network != "none"){ // 过滤掉 h2/http 等类型
    return "NOT-SUPPORTTED"
  } else if (jsonl.type != undefined && jsonl.type != "none" && jsonl.type != "" && jsonl.type != "vmess") {
    return "NOT-SUPPORTTED"
  } else {return ""}
}

function TLSALPNList(value) {
  if (value == null || value === "" || Array.isArray(value) && !value.length) return ""
  if (version < 712) NodeInvalid("ALPN 需要 Quantumult X build 712+")
  var parts = typeof value == "string" ? value.split(",") : value
  if (!Array.isArray(parts) || parts.some(part => typeof part != "string")) NodeInvalid("ALPN 格式无效")
  return parts.map(part => {
    var protocol = part.trim()
    if (!/^[\x21-\x7e]{1,255}$/.test(protocol)) NodeInvalid("ALPN 格式无效")
    return protocol.length.toString(16).padStart(2, "0") +
      Array.from(protocol, char => char.charCodeAt(0).toString(16)).join("")
  }).join("")
}

//对.的特殊处理(in/out & rename中)
function Dot2(cnt) {
    cnt = cnt ? cnt.replace(/\\\./g, "这是个点") : ""
    return cnt
}

function ToDot(cnt) {
    cnt = cnt ? cnt.replace(/这是个点/g, ".") : ""
    return cnt
}

function FilterRuleRegex(rows) {
    for (var [parameter, pattern] of [["regex", Preg], ["regout", Pregout]]) {
        if (!pattern || !rows.length) continue
        var expression
        try { expression = new RegExp(pattern, "i") }
        catch (err) { NodeInvalid(parameter + " 筛选正则无效，请检查参数。") }
        rows = rows.filter(row => expression.test(RuleNoteBody(row)) == (parameter == "regex"))
    }
    return rows
}

// 判断节点过滤的函数
function Scheck(content, param) {
    var name = (content.match(/,\s*tag=(.*)$/) || ["", ""])[1].toUpperCase()
    param = param ? param.map(Dot2) : param // 对符号.的特殊处理
    if (param) {
        var flag = 0;
        for (var i = 0; i < param.length; i++) {
            var params = param[i].split(".").map(ToDot);
            const checkpara = (item) => name.indexOf(item.toUpperCase()) != -1;
            if (params.every(checkpara)) {
                flag = 1
            }
        }//for
        return flag
    } else { //if param
        return 2
    }
}

function FilterScript(servers, script) {
    try {
        const tools = Tools();
        const load = new Function("$", script + "\n;return filter;");
        const include = load(tools)(tools.getNodeInfo(servers));
        if (Array.isArray(include) && include.length === servers.length &&
            Array.from(include).every(value => typeof value === "boolean" || value === 0 || value === 1)) {
            return include;
        }
        nodeIssues.push("脚本筛选失败" + noticeSeparator + "sfilter 需为每个节点返回布尔值或 0/1。");
    } catch (err) {
        nodeIssues.push("脚本筛选失败，请检查 sfilter 参数。");
    }
}

//a.c.com:0031:origin:aes-256-gcm:plain:pwdpwd/?obfsparam=&remarks=xxxx
//SSR 类型 URI 转换 quanx 格式
function SSR2QX(subs, Pudp, Ptfo) {
    var nssr = []
    var cnt = Base64.decode(subs.split("ssr://")[1].replace(/-/g, "+").replace(/_/g, "/")).split("\u0000")[0]
    var obfshost = '';
    var oparam = '';
    if (cnt.split(":").length <= 8) { //排除难搞的 ipv6 节点
        type = "shadowsocks=";
        ip = cnt.split(":")[0] + ":" + cnt.split(":")[1];
        pwd = "password=" + Base64.decode(cnt.split("/?")[0].split(":")[5].replace(/-/g, "+").replace(/_/g, "/")).split("\u0000")[0];
        mtd = "method=" + cnt.split(":")[3];
        obfs =cnt.split(":")[4]!= "plain"? "obfs=" + cnt.split(":")[4] : ""; //plain?
        ssrp = cnt.split(":")[2] != "origin"? "ssr-protocol=" + cnt.split(":")[2] : ""; //origin?
        if (cnt.indexOf("obfsparam=") != -1 && obfs != "") {
            obfshost = cnt.split("obfsparam=")[1].split("&")[0] != "" ? "obfs-host=" + Base64.decode(cnt.split("obfsparam=")[1].split("&")[0].replace(/-/g, "+").replace(/_/g, "/")).split(",")[0].split("\u0000")[0] : ""
        }
        if (cnt.indexOf("protoparam=") != -1) {
            oparam = cnt.split("protoparam=")[1].split("&")[0] != "" ? "ssr-protocol-param=" + Base64.decode(cnt.split("protoparam=")[1].split("&")[0].replace(/-/g, "+").replace(/_/g, "/")).split(",")[0].split("\u0000")[0]  : ""
        }
        tag = "tag=" + (Base64.decode(cnt.split("remarks=")[1].split("&")[0].replace(/-/g, "+").replace(/_/g, "/"))).split("\u0000")[0]
        pudp = Pudp == 1 ? "udp-relay=true" : "udp-relay=false";
        ptfo = Ptfo == 1 ? "fast-open=true" : "fast-open=false";
        nssr.push(type + ip, pwd, mtd, obfs , obfshost, oparam, ssrp, pudp, ptfo, tag)
        QX = nssr.filter(Boolean).join(", ")
    } else { QX = "" }
    return QX;
}

// ⟦2026-11-20 11:03⟧ Hysteria2 build 965+：四种输入共用校验和输出，失败只记录脱敏原因。
function HY2Type(type) {
  return typeof type == "string" && /^(?:hysteria2|hy2)$/i.test(type)
}

function HY2LineKind(row) {
  var line = row.trim()
  if (/^(?:hysteria2|hy2):\/\//i.test(line)) return "uri"
  if (/^(?:[a-z][\w+.-]*:\/\/|[#;\[])/i.test(line)) return ""
  if (/^[^=\r\n]+=\s*hysteria2\s*,\s*[^,\s]+\s*,/i.test(line)) return IsLoonNode(line) ? "loon" : "surge"
  return /^hysteria2\s*=/i.test(line) ? "quanx" : ""
}

function MieruLineKind(row) {
  var line = row.trim()
  if (/^mierus?:\/\//i.test(line)) return "uri"
  if (/^(?![#;\/\[])[^=\r\n]+=\s*mieru\s*,/i.test(line)) return "loon"
  return /^mieru\s*=/i.test(line) ? "quanx" : ""
}

function ExtendedNodeLine(row) {
  return HY2LineKind(row) || MieruLineKind(row)
}

function ExtendedClashType(type) {
  return HY2Type(type) || typeof type == "string" && /^mieru$/i.test(type)
}

function NodeSubscriptionPayload(content) {
  var text = content.trim().replace(/^(?:[ \t]*(?:[#;]|\/\/[ \t])[^\n]*\n)+/, "")
  var compact = text.replace(/\s/g, "")
  var nextLine = text.indexOf("\n")
  // 兼容旧式首行说明，仅在说明含 Base64 之外的字符时跳过该行。
  if (nextLine >= 0 && /[^A-Za-z0-9+/_=\s-]/.test(text.slice(0, nextLine))) {
    compact = text.slice(nextLine + 1).replace(/\s/g, "")
  }
  return /^[A-Za-z0-9+/_-]+={0,2}$/.test(compact) && compact.replace(/=+$/, "").length % 4 != 1 ? compact : ""
}

function IsVMessShareRecord(item) {
  return item && typeof item == "object" && !Array.isArray(item) &&
    "add" in item && "port" in item && "id" in item &&
    (item.v === 2 || item.v === "2" || "ps" in item && "net" in item)
}

function ReadVMessShareJSON(content) {
  var text = content.trim().replace(/^(?:(?:#|;|\/\/)[^\n]*\n\s*)+/, "")
  if (!/^[\[{]/.test(text) || !/"add"\s*:/.test(text)) return null
  try {
    var input = JSON.parse(text)
    var records = Array.isArray(input) ? input : [input]
    return records.some(IsVMessShareRecord) ? records : null
  } catch (err) {
    return null
  }
}

function VMessShareRecords(records) {
  var nodes = []
  for (var item of records) {
    var source = {format: "v2rayN JSON", raw: JSON.stringify(item)}
    if (!IsVMessShareRecord(item)) {
      NodeSkip("vmess", "v2rayN VMess 节点字段或 UUID 无效", true, source)
      continue
    }
    nodes.push(item)
    preparedNodeSources.push(source)
  }
  return nodes
}

function DecodeNodeSubscription(payload) {
  var content = Base64.decode(payload, true)
  var vmessRecords = ReadVMessShareJSON(content)
  if (vmessRecords) return vmessRecords
  var rows = content.split("\n")
  var hasNode = rows.some(row => {
    row = row.trim()
    return ExtendedNodeLine(row) || /^[a-z][\w+.-]*:\/\//i.test(row) ||
      /^(?:shadowsocks|vmess|vless|trojan|anytls|http|socks5|wireguard|tuic)\s*=/i.test(row) ||
      isSurge(row) || IsLoonNode(row)
  })
  return hasNode || ReadLoonProfile(content) ? rows.join("\n") : ""
}

function ExtendedClashSnippet(content) {
  var text = content.trim()
  if (!/\b(?:hysteria2|hy2|mieru)\b/i.test(text)) return ""
  if (/^[{\[]/.test(text)) {
    try {
      var input = JSON.parse(text)
      var nodes = Array.isArray(input) ? input : [input]
      if (nodes.some(node => node && ExtendedClashType(node.type)) &&
          nodes.every(node => node && typeof node.type == "string")) {
        return JSON.stringify({proxies: nodes})
      }
    } catch (err) {}
  }
  return /^-\s*\{/.test(text) && /(?:[{,]\s*["']?type["']?\s*:\s*["']?(?:hysteria2|hy2|mieru)\b)/i.test(text)
    ? "proxies:\n" + text : ""
}

function FlowMapKeys(text) {
  var tokens = /"(?:\\[\s\S]|[^"\\])*"|'(?:''|[^'])*'|[\[\]{},]|[a-z][\w-]*(?=\s*:)/gi
  var separator = /\s*:\s*/y
  var keys = new Map()
  var depth = 0, start = -1
  for (var token of text.matchAll(tokens)) {
    var part = token[0]
    if (part == "{" || part == "[") {
      depth++
      if (depth == 1) start = token.index + 1
    } else if (part == "}" || part == "]") depth--
    else if (depth == 1 && part == ",") start = token.index + 1
    else if (depth == 1 && start >= 0 && !text.slice(start, token.index).trim()) {
      separator.lastIndex = token.index + part.length
      if (separator.test(text)) keys.set(part.replace(/^(["'])(.*)\1$/, "$2"), separator.lastIndex)
    }
  }
  return keys
}

// 取出流式列表中的原文片段，分隔符与引号内的内容各自处理。
function FlowNodeRecords(text, key, flowKeys) {
  text = text.trimStart()
  var tokens = /"(?:\\[\s\S]|[^"\\])*"|'(?:''|[^'])*'|[\[\]{},]/g
  if (text.startsWith("{") && key) {
    var offset = (flowKeys ?? FlowMapKeys(text)).get(key)
    if (offset === undefined) return []
    text = text.slice(offset)
  }
  if (!text.startsWith("[")) return []
  var rows = [], depth = 0, start = 1
  tokens.lastIndex = start
  for (var token; (token = tokens.exec(text));) {
    var part = token[0]
    if (depth == 0 && (part == "," || part == "]")) {
      var record = text.slice(start, token.index).trim()
      if (record) rows.push(record)
      if (part == "]") return rows
      start = token.index + 1
    } else if (part == "{" || part == "[") depth++
    else if (part == "}" || part == "]") depth--
  }
  return []
}

function ClashSourceRecords(text, wrappedSnippet, flowKeys) {
  var trimmed = text.trim()
  if (/^[{\[]/.test(trimmed)) {
    var rows = FlowNodeRecords(trimmed, "proxies", flowKeys)
    return !rows.length && wrappedSnippet && trimmed.startsWith("{") ? [trimmed] : rows
  }
  var lines = text.split("\n")
  var header = -1, headerIndent = Infinity
  for (var i = 0; i < lines.length; i++) {
    var key = /^([ \t]*)(?:proxies|"proxies"|'proxies')\s*:/.exec(lines[i])
    if (key && key[1].length < headerIndent) {
      header = i
      headerIndent = key[1].length
    }
  }
  var tail = header >= 0 ? lines[header].slice(lines[header].indexOf(":") + 1).trimStart() : ""
  if (tail.startsWith("[")) return FlowNodeRecords([tail, ...lines.slice(header + 1)].join("\n"))
  var starts = [], indent
  var end = lines.length
  for (var i = header + 1; i < lines.length; i++) {
    if (!lines[i].trim() || /^[ \t]*#/.test(lines[i])) continue
    var item = /^([ \t]*)-(?:\s|$)/.exec(lines[i])
    var rowIndent = lines[i].match(/^[ \t]*/)[0].length
    if (indent === undefined && item) indent = item[1].length
    if (item && rowIndent == indent) starts.push(i)
    else if (indent === undefined || rowIndent <= indent) { end = i; break }
  }
  return starts.map((start, index) => {
    var last = starts[index + 1] ?? end
    while (last > start + 1 && (!lines[last - 1].trim() ||
      /^[ \t]*#/.test(lines[last - 1]) && lines[last - 1].match(/^[ \t]*/)[0].length <= indent)) last--
    return lines.slice(start, last).join("\n").replace(/\r$/, "")
  })
}

function RecordNodeReason(groups, protocol, reason, critical, source) {
  var key = typeof protocol == "string" ? protocol.toLowerCase() : ""
  var label = Object.prototype.hasOwnProperty.call(nodeProtocolLabels, key) ? nodeProtocolLabels[key] : "节点"
  var group = label + "\n" + source.format + "\n" + reason
  var item = groups.get(group)
  if (!item) {
    item = {label, reason, count: 0, critical: false, samples: []}
    groups.set(group, item)
  }
  item.count++
  item.critical ||= critical
  if (item.samples.length < noticeExampleLimit && source.raw) {
    var sample = source.raw + (source.fields ? "\n（节点字段）" : "")
    if (!item.samples.includes(sample)) item.samples.push(sample)
  }
}

function NodeSkip(protocol, reason, critical = false, source = {format: "QuanX 结果"}) {
  RecordNodeReason(nodeSkipped, protocol, reason, critical, source)
  PNS++
  return ""
}

function NodeTransportSkip(protocol, transport, source) {
  // 只显示已知传输名称，外部协议字段也可能包含任意文本。
  var names = {
    grpc: "gRPC", h2: "HTTP/2", kcp: "mKCP", mkcp: "mKCP", xhttp: "XHTTP",
    httpupgrade: "HTTP Upgrade", "http-upgrade": "HTTP Upgrade", quic: "QUIC", dtls: "DTLS"
  }
  var key = typeof transport == "string" ? transport.toLowerCase() : ""
  var name = Object.prototype.hasOwnProperty.call(names, key) ? names[key] : ""
  return NodeSkip(protocol, name ? "不支持 " + name + " 传输" : "当前目标格式不支持此传输方式", true, source)
}

function NodeInvalid(reason) {
  // 原始行和错误消息可能含密码，通知只使用本函数的固定说明。
  throw {nodeReason: reason}
}

function NodeBool(value, fallback) {
  if (value === undefined) return fallback
  if (typeof value == "string") value = value.trim()
  if (value === true || value === 1 || typeof value == "string" && /^(?:1|true)$/i.test(value)) return true
  if (value === false || value === 0 || typeof value == "string" && /^(?:0|false)$/i.test(value)) return false
  NodeInvalid("布尔参数无效")
}

function NodeVerifyName(value) {
  if (value === undefined || value === "") return ""
  if (version < 938) NodeInvalid("TLS 校验域名需要 Quantumult X build 938+")
  if (typeof value != "string" || !value.includes(".") || TLSCertDomainValue(value) != value) {
    NodeInvalid("TLS 校验域名无效")
  }
  return value
}

function NodePin(value) {
  if (value === undefined || value === "") return ""
  if (typeof value == "string") value = value.trim()
  if (typeof value != "string" || !/^(?:[0-9a-f]{64}|(?:[0-9a-f]{2}:){31}[0-9a-f]{2})$/i.test(value)) {
    NodeInvalid("SHA-256 指纹格式无效")
  }
  return value.replace(/:/g, "").toLowerCase()
}

function NodeFields(text, quoted) {
  var fields = Object.create(null)
  if (!text.trim()) return fields
  text.split(/,[ \t]*(?=[a-z][\w-]*[ \t]*=)/i).forEach(function (part) {
    var m = part.trim().match(/^([a-z][\w-]*)[ \t]*=([\s\S]*)$/i)
    if (!m) NodeInvalid("节点字段无效")
    var key = m[1].toLowerCase()
    var value = m[2].trim()
    if (quoted && /^["']/.test(value)) {
      if (value.length < 2 || value.slice(-1) != value[0]) NodeInvalid("字段引号不完整")
      value = value.slice(1, -1)
    }
    if (key in fields && fields[key] !== value) NodeInvalid("节点字段重复且值不同")
    fields[key] = value
  })
  return fields
}

function NodeQuery(text, formEncoding = true) {
  var params = Object.create(null)
  var query = (text || "").split("&").filter(Boolean)
  query.forEach(function (pair) {
    var pos = pair.indexOf("=")
    var field = pos < 0 ? pair : pair.slice(0, pos)
    var key = decodeURIComponent(formEncoding ? field.replace(/\+/g, " ") : field).toLowerCase()
    var raw = pos < 0 ? "" : pair.slice(pos + 1)
    var value = decodeURIComponent(formEncoding ? raw.replace(/\+/g, " ") : raw)
    if (key in params && params[key] !== value) NodeInvalid("URI 参数重复且值不同")
    params[key] = value
  })
  return params
}

function HY2URI(line) {
  var match = line.match(/^(?:hysteria2|hy2):\/\/([^/?#\s]+)\/?(?:\?([^#]*))?(?:#(.*))?$/i)
  if (!match) NodeInvalid("URI 格式无效")
  var at = match[1].lastIndexOf("@")
  var address = match[1].slice(at + 1).match(/^(\[[0-9a-f:.]+\]|[^:\s]+)(?::(.+))?$/i)
  if (at < 1 || !address) NodeInvalid("缺少服务器或认证密码")
  var params = NodeQuery(match[2])
  if (params.ech || params.alpn && params.alpn != "h3") NodeInvalid("当前目标格式无法等价保留 URI 连接参数")
  var allowInsecure = NodeBool(params.allowinsecure)
  var insecure = NodeBool(params.insecure, allowInsecure ?? false)
  var ports = address[2] || "443"
  var obfs = params.obfs?.trim().toLowerCase()
  var gecko = obfs == "gecko"
  var geckoKey = params["gecko-password"]
  if (obfs != "none" && obfs != "plain" &&
      ((gecko && params["salamander-password"] !== undefined) || (!gecko && geckoKey !== undefined) ||
       (geckoKey !== undefined && params["obfs-password"] !== undefined && geckoKey !== params["obfs-password"]))) {
    NodeInvalid("混淆模式与密钥字段冲突")
  }
  var certPin = params.pinsha256
  // QuanX 开启验证并指定证书指纹时，只核对指纹，跳过常规证书校验。
  return {
    host: address[1], port: ports.split(/[,-]/)[0], auth: decodeURIComponent(match[1].slice(0, at)),
    name: params.tag || decodeURIComponent(match[3] || ""), sni: params.sni || params.peer,
    verification: insecure && !certPin ? "false" : "true",
    insecureConflict: allowInsecure !== undefined && insecure !== allowInsecure ? insecure : undefined,
    certPin, chainAndPin: !insecure && !!certPin, udp: params.udp, obfs,
    key: obfs ? params["obfs-password"] || params[gecko ? "gecko-password" : "salamander-password"] : params["salamander-password"],
    geckoSizing: ["obfs-min-packet-size", "obfs-max-packet-size", "minpacketsize", "maxpacketsize"]
      .some(key => params[key] !== undefined),
    ports: params["port-hopping"] || params.mport || (/[,-]/.test(ports) ? ports : undefined),
    interval: params["port-hopping-interval"] || params["hop-interval"],
    down: params["download-bandwidth"] || params.down
  }
}

function HY2Surge(line) {
  var m = line.match(/^([^=]+)=\s*hysteria2\s*,\s*([^,]+),\s*(\d+)\s*,\s*(.+)$/i)
  if (!m) NodeInvalid("Surge 节点字段无效")
  var p = NodeFields(m[4], true)
  var gecko = p["gecko-password"] !== undefined
  if (gecko && p["salamander-password"] !== undefined) NodeInvalid("Gecko 和 Salamander 密钥不能同时设置")
  if (p["client-cert"] || p["ech-config"] || p["underlying-proxy"] || p.sni == "off" ||
      (p.alpn && p.alpn != "h3")) NodeInvalid("当前目标格式无法等价保留 Surge 连接参数")
  var pin = p["server-cert-fingerprint-sha256"]
  var verifyName = NodeVerifyName(p["server-cert-verify-name"])
  var skipVerify = NodeBool(p["skip-cert-verify"], false)
  if (skipVerify && verifyName) NodeInvalid("Surge 证书校验开关与校验域名冲突")
  return {
    host: m[2].trim(), port: m[3], auth: p.password, name: m[1].trim(), sni: p.sni,
    verification: skipVerify ? "false" : verifyName || "true",
    certPin: pin, udp: p["udp-relay"], key: p[gecko ? "gecko-password" : "salamander-password"],
    obfs: gecko ? "gecko" : undefined, ports: p["port-hopping"],
    interval: p["port-hopping-interval"], down: p["download-bandwidth"], check: p["test-url"]
  }
}

function HY2Clash(node) {
  if ((node["realm-opts"] && node["realm-opts"].enable) ||
      (node["ech-opts"] && node["ech-opts"].enable) || node["private-key"] ||
      node.certificate || node.ca || node["ca-str"] ||
      (node.alpn && String(node.alpn) != "h3")) NodeInvalid("当前目标格式无法等价保留 Clash 连接参数")
  var skipVerify = NodeBool(node["skip-cert-verify"], false)
  return {
    host: node.server, port: node.port, auth: node.password, name: node.name, sni: node.sni,
    verification: NodeVerifyName(node["name-cert-verify"]) || (skipVerify ? "false" : "true"),
    certPin: node.fingerprint, clashFingerprint: !!node.fingerprint, udp: node.udp, obfs: node.obfs,
    key: node.obfs ? node["obfs-password"] : undefined,
    geckoSizing: node["obfs-min-packet-size"] !== undefined || node["obfs-max-packet-size"] !== undefined,
    ports: node.ports, interval: node["hop-interval"], down: node.down
  }
}

function HY2Loon(line) {
  var {name, host, port, auth, options} = ReadLoonNode(line)
  var udp = NodeBool(options.udp, true)
  LoonConnectionOptions(options, udp)
  if (options["public-key"] || options["short-id"] !== undefined || options.alpn && options.alpn != "h3") {
    NodeInvalid("无法等价保留 Loon Hysteria2 的 TLS 参数")
  }
  var salamander = options["salamander-password"]
  var gecko = options["gecko-password"]
  var encoded = options["gecko-password-base64"]
  if (salamander !== undefined && (gecko !== undefined || encoded !== undefined) ||
      gecko !== undefined && encoded !== undefined) NodeInvalid("Loon 混淆密钥配置冲突")
  if (encoded !== undefined) {
    if (!/^(?:[a-z0-9+/]{4})*(?:[a-z0-9+/]{2}==|[a-z0-9+/]{3}=)?$/i.test(encoded)) {
      NodeInvalid("Loon Gecko Base64 密钥无效")
    }
    gecko = Base64.decode(encoded, true)
  }
  return {name, host, port, auth: auth[0], sni: LoonSNI(options) || undefined, udp,
    verification: LoonVerification(options), certPin: options["tls-cert-sha256"], keyPin: options["tls-pubkey-sha256"],
    obfs: gecko === undefined ? undefined : "gecko", key: gecko ?? salamander,
    ports: options["server-ports"]?.replace(/:/g, "-"), interval: options["hop-interval"], down: options["download-bandwidth"]}
}

function IsBareIPv6(host) {
  var tail = host.slice(host.lastIndexOf(":") + 1)
  if (tail.includes(".")) {
    var octets = tail.split(".")
    if (octets.length != 4 || octets.some(octet => !/^(?:0|[1-9]\d{0,2})$/.test(octet) || Number(octet) > 255)) {
      return false
    }
    host = host.slice(0, -tail.length) + "0:0"
  }
  var halves = host.split("::")
  if (halves.length > 2) return false
  var groups = halves.filter(Boolean).flatMap(half => half.split(":"))
  return groups.every(group => /^[0-9a-f]{1,4}$/i.test(group)) &&
    (halves.length == 2 ? groups.length < 8 : groups.length == 8)
}

function HY2QuanX(line) {
  // 原生节点允许不加方括号的 IPv6，最后一个冒号后的数字为端口。
  var m = line.match(/^hysteria2\s*=\s*([^,\s]+):(\d+)\s*,\s*(.*)$/i)
  if (!m) NodeInvalid("原生 QuanX 地址或字段无效")
  if (m[1].includes(":") && !m[1].startsWith("[") && !IsBareIPv6(m[1])) {
    NodeInvalid("原生 QuanX IPv6 地址无效")
  }
  var p = NodeFields(m[3], false)
  var gecko = p["gecko-password"] !== undefined
  if (gecko && p["salamander-password"] !== undefined) NodeInvalid("Gecko 和 Salamander 密钥不能同时设置")
  return {
    host: m[1], port: m[2], auth: p.password, name: p.tag, sni: p["tls-host"],
    verification: p["tls-verification"], certPin: p["tls-cert-sha256"], keyPin: p["tls-pubkey-sha256"],
    udp: p["udp-relay"], key: p[gecko ? "gecko-password" : "salamander-password"], obfs: gecko ? "gecko" : undefined, ports: p["port-hopping"],
    interval: p["port-hopping-interval"], down: p["download-bandwidth"], native: p
  }
}

function NodeSafeValue(value) {
  return typeof value == "string" && value.length > 0 && value.trim() == value &&
    !/[,;"'\\\x00-\x1f\x7f\u0085\u2028\u2029]|tag\s*=|node_(?:type|emoji|tag|index)_prefix/i.test(value)
}
function NodePort(value) {
  if ((typeof value != "number" && typeof value != "string") || !/^\d{1,5}$/.test(value) || Number(value) < 1 || Number(value) > 65535) NodeInvalid("端口超出有效范围")
  return Number(value)
}
function NodeHostname(value) {
  return typeof value == "string" && /^(?=.{1,254}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.?$/i.test(value)
}

function IsIPv4(host) {
  var octets = host.split(".")
  return octets.length == 4 && octets.every(octet => /^(?:0|[1-9]\d{0,2})$/.test(octet) && Number(octet) <= 255)
}

function NodeHost(host) {
  if (NodeHostname(host) && (!/^\d+(?:\.\d+){3}$/.test(host) || IsIPv4(host))) return host
  var bare = typeof host == "string" ? host.replace(/^\[([^\]]+)\]$/, "$1") : ""
  if (!bare.includes(":") || !IsBareIPv6(bare)) NodeInvalid("服务器地址无效")
  return "[" + bare + "]"
}

function LegacyNodeValue(value) {
  return (typeof value == "string" || Number.isFinite(value)) && String(value).trim() != "" &&
    !/[,\x00-\x1f\x7f\u0085\u2028\u2029]/.test(value)
}

function HY2TLS(node, adjustments) {
  var verification = node.verification
  if (verification !== undefined && !/^(?:true|false)$/i.test(verification)) verification = NodeVerifyName(verification)
  else if (verification !== undefined) verification = verification.toLowerCase()
  var certPin = NodePin(node.certPin)
  var keyPin = NodePin(node.keyPin)
  var verifyOverride = TLSCertDomainValue(Pcert0)
  var verifyByName = verifyOverride && verifyOverride != "true" && verifyOverride != "false"
  var certOverride = Pcsha256 && NodePin(decodeURIComponent(Pcsha256))
  var keyOverride = Ppsha256 && NodePin(decodeURIComponent(Ppsha256))
  var hasPinOverride = certOverride || keyOverride
  var sourceDisabled = verification == "false"
  // Clash 指纹可以指向 CA 或服务端证书。QuanX 的证书指纹只匹配服务端证书。
  if ((node.clashFingerprint || (!node.native && sourceDisabled && (certPin || keyPin))) &&
      !hasPinOverride && verifyOverride != "false" && !verifyByName) {
    NodeInvalid(node.clashFingerprint ? "无法区分 Clash 指纹指定的是服务端还是 CA 证书" :
      "来源关闭证书校验且设置了指纹，请指定校验方式")
  }
  verification = verifyOverride || verification

  if (verifyOverride == "false" || (verification == "false" && !hasPinOverride)) {
    if (certPin || keyPin || hasPinOverride) {
      adjustments.push("校验开关优先，已按" + (verifyOverride ? "资源参数 " + certKey : "来源 tls-verification") +
        " 关闭证书校验，忽略 SHA-256 指纹")
    }
    return {verification, certPin: "", keyPin: ""}
  }
  if (hasPinOverride) {
    var conflict = keyOverride ? certOverride || certPin || (keyPin && keyPin != keyOverride) :
      keyPin || (certPin && certPin != certOverride)
    if (conflict || node.clashFingerprint || node.chainAndPin || (verification && verification != "true")) {
      adjustments.push("校验参数冲突，已采用资源参数 " +
        (keyOverride ? "psha 指定的公钥指纹" : "csha 指定的证书指纹"))
    }
    return {verification: "true", certPin: keyOverride ? "" : certOverride, keyPin: keyOverride}
  }
  if (verifyByName && (certPin || keyPin)) {
    adjustments.push("已采用资源参数 " + certKey + " 指定的校验域名，忽略来源指纹")
    return {verification, certPin: "", keyPin: ""}
  }
  if (node.chainAndPin) {
    adjustments.push("已保留源证书指纹。Quantumult X 仅核对指纹，无法同时验证证书链")
  }
  if (certPin && keyPin) {
    adjustments.push("同时设置了证书和公钥指纹，已采用公钥指纹")
    certPin = ""
  }
  if (certPin || keyPin) {
    if (sourceDisabled) adjustments.push("已按资源参数 " + certKey + " 开启校验并启用来源指纹")
    else if (verification && verification != "true") adjustments.push("指纹校验优先，忽略来源校验域名")
    verification = "true"
  }
  return {verification, certPin, keyPin}
}

function HY2Serialize(node, adjustments) {
  var host = NodeHost(node.host)
  if (node.native) host = node.host // 保留原生地址的方括号写法或无括号写法。
  if (!NodeSafeValue(node.auth)) NodeInvalid("认证密码缺失或含 QuanX 无法安全表示的字符")
  var sni = typeof node.sni == "string" ? node.sni.trim() || undefined : node.sni
  if (sni !== undefined && !NodeHostname(sni)) NodeInvalid("SNI 无效")
  var hopping = node.ports === undefined || node.ports === "" ? "" : String(node.ports).trim().split(/[,;/]/).map(function (item) {
    var range = item.trim().split("-").map(NodePort)
    if (range.length > 2 || range.length == 2 && range[0] > range[1]) NodeInvalid("端口跳跃范围无效")
    return range.join("-")
  }).join(",")
  var port = NodePort(node.port === undefined && hopping ? hopping.split(/[,-]/)[0] : node.port)
  var interval = node.interval
  if (interval !== undefined && (!hopping || !/^\d+$/.test(interval) || interval < 5 || interval > 3600)) {
    NodeInvalid("QuanX 端口跳跃仅支持 5–3600 秒的固定间隔")
  }
  // ⟦2026-11-20 12:11⟧ obfs=none/plain 表示无混淆，输出时省略 Salamander 密钥。
  var obfs = typeof node.obfs == "string" ? node.obfs.trim().toLowerCase() : node.obfs
  var plainObfs = obfs == "none" || obfs == "plain"
  var gecko = obfs == "gecko"
  if (obfs && !plainObfs && !gecko && obfs != "salamander") NodeInvalid("不支持此 Hysteria2 混淆类型")
  if (gecko && version < 969) NodeInvalid("Gecko 需要 build 969+")
  if (gecko && node.geckoSizing) NodeInvalid("当前目标格式不能保留 Gecko 自定义报文大小")
  if (!plainObfs && (node.key !== undefined || obfs == "salamander" || gecko)) {
    if (!NodeSafeValue(node.key) || encodeURIComponent(node.key).replace(/%[A-F0-9]{2}/g, "x").length < 4) {
      NodeInvalid((gecko ? "Gecko" : "Salamander") + " 密钥缺失、少于 4 字节或无法安全表示")
    }
  }
  var {verification, certPin, keyPin} = HY2TLS(node, adjustments)
  if (node.insecureConflict !== undefined) {
    var method = verification == "false" ? "关闭证书校验" : keyPin ? "核对公钥指纹" :
      certPin ? "核对证书指纹" : "使用常规证书校验"
    adjustments.unshift("URI 校验开关冲突，优先读取 insecure=" + Number(node.insecureConflict) + "。最终" + method)
  }
  var udp = NodeBool(node.udp, node.native ? undefined : true)
  if (Pudp0 == 1 || Pudp0 == -1) udp = Pudp0 == 1
  var mbps
  if (node.down !== undefined) {
    var rate = String(node.down).trim().match(/^(\d+(?:\.\d+)?)(?:\s*([KMGT]?)([bB])ps)?$/i)
    if (!rate) NodeInvalid("下载带宽格式无效")
    mbps = Number(rate[1]) * (rate[3] ? Math.pow(1000, " KMGT".indexOf(rate[2].toUpperCase() || " ") - 2) * (rate[3] == "B" ? 8 : 1) : 1)
    if (!Number.isFinite(mbps) || /e/i.test(String(mbps))) NodeInvalid("下载带宽超出可表示范围")
  }
  var fields = {
    password: node.auth, "tls-host": sni, "tls-verification": verification,
    "tls-cert-sha256": certPin, "tls-pubkey-sha256": keyPin, "udp-relay": udp,
    "salamander-password": plainObfs || gecko ? undefined : node.key, "download-bandwidth": mbps || undefined,
    "port-hopping": hopping, "port-hopping-interval": interval === undefined ? undefined : Number(interval),
    server_check_url: node.check
  }
  if (gecko) fields["gecko-password"] = node.key
  Object.keys(node.native || {}).forEach(function (key) {
    if (key == "tag" || Object.prototype.hasOwnProperty.call(fields, key) && key != "server_check_url") return
    if (!NodeSafeValue(node.native[key])) NodeInvalid("原生 QuanX 字段无法安全表示")
    Object.defineProperty(fields, key, {value: node.native[key], enumerable: true})
  })
  if (node.check !== undefined && !NodeSafeValue(node.check)) NodeInvalid("测试 URL 无法安全表示")
  var name = ClashNameFix(node.name).replace(/[\x00-\x1f\x7f\u0085\u2028\u2029]/g, " ").replace(/=/g, "＝").trim()
  fields.tag = name || "[hysteria2] " + host + ":" + port
  var entries = Object.keys(fields).filter(key => fields[key] !== undefined && fields[key] !== "")
  return "hysteria2=" + host + ":" + port + ", " + entries.map(key => key + "=" + fields[key]).join(", ")
}

function HY2Convert(kind, input, source) {
  if (!HY2Supported) return NodeSkip("hysteria2", "需要 Quantumult X build 965+", true, source)
  try {
    var line = kind == "clash" ? "" : input.trim()
    var adjustments = []
    var row = HY2Serialize(kind == "uri" ? HY2URI(line) : kind == "surge" ? HY2Surge(line) :
      kind == "loon" ? HY2Loon(line) : kind == "quanx" ? HY2QuanX(line) : HY2Clash(input), adjustments)
    if (adjustments.length) {
      source.tlsAdjustment ??= {protocol: "hysteria2", reason: adjustments.join("。")}
    }
    return row
  } catch (err) {
    return NodeSkip("hysteria2", err.nodeReason || "无法安全读取节点字段", !!err.nodeReason, source)
  }
}

// mieru: build 968+。原生连接字段按原意输出；外部格式仅转换可等价表示的 TCP 节点。
function MieruURI(line) {
  if (/^mieru:\/\//i.test(line)) NodeInvalid("mieru:// 是完整客户端配置，请使用可等价转换的 mierus:// 链接")
  var match = line.match(/^mierus:\/\/([^/?#\s]+)\?([^#]+)(?:#(.*))?$/i)
  if (!match) NodeInvalid("mierus 分享链接格式无效")
  var at = match[1].lastIndexOf("@")
  var colon = match[1].indexOf(":")
  if (colon < 1 || at <= colon + 1 || at == match[1].length - 1) NodeInvalid("缺少服务器或用户名和密码")
  var params = NodeQuery(match[2])
  var protocol = params.protocol === undefined ? undefined : params.protocol.toUpperCase()
  var transport = params.transport === undefined ? undefined : params.transport.toUpperCase()
  if (protocol !== undefined && transport !== undefined && protocol !== transport) {
    NodeInvalid("mierus 的 protocol 与 transport 冲突")
  }
  if (!params.profile || !/^\d+$/.test(params.port || "") || (protocol === undefined ? transport : protocol) !== "TCP") {
    NodeInvalid("mierus 仅支持含 profile 的单端口 TCP 节点")
  }
  if (Object.keys(params).some(key => !/^(?:profile|port|protocol|transport|udp|user-hint-is-mandatory|handshake-mode)$/.test(key)) ||
      params["handshake-mode"] !== undefined && params["handshake-mode"] !== "HANDSHAKE_STANDARD") {
    NodeInvalid("当前目标格式不能保留分享链接中的连接参数")
  }
  // 服务端握手标记只校验格式，QuanX 节点没有对应字段。
  NodeBool(params["user-hint-is-mandatory"])
  return {
    host: match[1].slice(at + 1), port: params.port,
    username: decodeURIComponent(match[1].slice(0, colon)),
    password: decodeURIComponent(match[1].slice(colon + 1, at)),
    "udp-relay": NodeBool(params.udp, true), tag: decodeURIComponent(match[3] || "") || params.profile
  }
}

function MieruClash(node) {
  if (node.transport !== "TCP" || node["port-range"] ||
      node["handshake-mode"] && node["handshake-mode"] !== "HANDSHAKE_STANDARD" ||
      node.multiplexing || node["traffic-pattern"] ||
      Object.keys(node).some(key => !/^(?:type|name|server|port|port-range|transport|username|password|udp|handshake-mode|multiplexing|traffic-pattern|_subName)$/.test(key))) {
    NodeInvalid("Clash mieru 仅支持单端口 TCP 和可等价表示的连接参数")
  }
  return {
    host: node.server, port: node.port, username: node.username, password: node.password,
    "udp-relay": NodeBool(node.udp, false), tag: node.name
  }
}

function MieruLoon(line) {
  var {name, host, port, auth, options} = ReadLoonNode(line)
  var udp = NodeBool(options.udp, false)
  LoonConnectionOptions(options, udp)
  if (options["traffic-pattern"] || options["public-key"] || options["over-tls"] || options.sni ||
      options["tls-cert-sha256"] || options["tls-pubkey-sha256"]) {
    NodeInvalid("无法等价保留 Loon mieru 的附加连接参数")
  }
  return {host, port, username: auth[0], password: auth[1], tag: name,
    "udp-relay": udp, "fast-open": options["fast-open"]}
}

function MieruQuanX(line) {
  var match = line.match(/^mieru\s*=\s*(\[[0-9a-f:.]+\]|[^:,\s]+):(\d+)\s*,\s*(.*)$/i)
  if (!match) NodeInvalid("原生 QuanX 地址或字段无效")
  var fields = NodeFields(match[3], false)
  if (Object.keys(fields).some(key => !/^(?:username|password|over-tls|tls-host|tls-verification|tls-cert-sha256|tls-pubkey-sha256|tls-alpn|reality-base64-pubkey|reality-hex-shortid|fast-open|udp-relay|udp-over-tcp|tag|server_check_url)$/.test(key))) {
    NodeInvalid("原生 QuanX mieru 包含未识别字段")
  }
  fields.host = match[1]
  fields.port = match[2]
  return fields
}

function MieruSerialize(fields, preserveVerificationDefault) {
  var host = NodeHost(fields.host)
  var port = NodePort(fields.port)
  if (!NodeSafeValue(fields.username) || !NodeSafeValue(fields.password)) {
    NodeInvalid("用户名或密码缺失，或含 QuanX 无法安全表示的字符")
  }
  var tls = NodeBool(fields["over-tls"])
  var sni = fields["tls-host"]
  var verification = fields["tls-verification"]
  var alpn = fields["tls-alpn"] === undefined ? undefined : ALPNValue(fields["tls-alpn"])
  var certPin = NodePin(fields["tls-cert-sha256"])
  var keyPin = NodePin(fields["tls-pubkey-sha256"])
  var realityKey = fields["reality-base64-pubkey"]
  var shortId = fields["reality-hex-shortid"]
  if (alpn === null) NodeInvalid("ALPN 格式无效")
  if (!tls && (sni !== undefined || verification !== undefined || alpn !== undefined || certPin || keyPin ||
      realityKey !== undefined || shortId !== undefined)) NodeInvalid("TLS 或 REALITY 字段需要 over-tls=true")
  if (sni !== undefined && !NodeHostname(sni)) NodeInvalid("SNI 无效")
  if (realityKey !== undefined && !/^(?:[A-Za-z0-9+/]{43}|[A-Za-z0-9_-]{43})=?$/.test(realityKey) ||
      shortId !== undefined && (!realityKey || !/^(?:[a-f0-9]{2}){0,8}$/i.test(shortId))) {
    NodeInvalid("REALITY 公钥或 Short ID 格式无效")
  }
  if (verification !== undefined) {
    verification = /^(?:true|false)$/i.test(verification) ? verification.toLowerCase() : NodeVerifyName(verification)
  }
  if (realityKey && (certPin || keyPin)) NodeInvalid("REALITY 和 TLS 证书指纹不能同时设置")
  if (tls && !realityKey) {
    var certOverride = Pcsha256 && NodePin(decodeURIComponent(Pcsha256))
    var keyOverride = Ppsha256 && NodePin(decodeURIComponent(Ppsha256))
    if ((certPin && certOverride && certPin != certOverride) ||
        (keyPin && keyOverride && keyPin != keyOverride)) NodeInvalid("资源参数与来源指纹冲突")
    certPin = certPin || certOverride
    keyPin = keyPin || keyOverride
    var override = TLSCertDomainValue(Pcert0)
    if ((certPin || keyPin) && (verification == "false" || override == "false")) {
      NodeInvalid("关闭证书验证会使 SHA-256 指纹失效")
    }
    verification = override || verification || (!preserveVerificationDefault || certPin || keyPin ? "true" : undefined)
  }
  var udp = NodeBool(fields["udp-relay"])
  var udpOverTcp = NodeBool(fields["udp-over-tcp"])
  if (udp && udpOverTcp === false) NodeInvalid("mieru 的 UDP 中继必须经 TCP")
  if (Pudp0 == 1 || Pudp0 == -1) udp = Pudp0 == 1
  if (udp) udpOverTcp = true
  else if (udp === false && udpOverTcp !== undefined) udpOverTcp = false
  var fastOpen = NodeBool(fields["fast-open"])
  if (Ptfo0 == 1 || Ptfo0 == -1) fastOpen = Ptfo0 == 1
  var check = fields.server_check_url
  if (check !== undefined && !NodeSafeValue(check)) NodeInvalid("测试 URL 无法安全表示")
  var name = ClashNameFix(fields.tag).replace(/[\x00-\x1f\x7f\u0085\u2028\u2029]/g, " ").replace(/=/g, "＝").trim()
  var output = {
    username: fields.username, password: fields.password, "over-tls": tls, "tls-host": sni,
    "tls-verification": verification, "tls-cert-sha256": certPin, "tls-pubkey-sha256": keyPin,
    "tls-alpn": alpn,
    "reality-base64-pubkey": realityKey, "reality-hex-shortid": shortId, "fast-open": fastOpen,
    "udp-relay": udp, "udp-over-tcp": udpOverTcp, server_check_url: check,
    tag: name || "[mieru] " + host + ":" + port
  }
  return "mieru=" + host + ":" + port + ", " + Object.keys(output)
    .filter(key => output[key] !== undefined && (output[key] !== "" || key == "reality-hex-shortid"))
    .map(key => key + "=" + output[key]).join(", ")
}

function MieruConvert(kind, input, source) {
  if (!MieruSupported) return NodeSkip("mieru", "需要 Quantumult X build 968+", true, source)
  try {
    var fields = kind == "clash" ? MieruClash(input) :
      kind == "uri" ? MieruURI(input.trim()) : kind == "loon" ? MieruLoon(input.trim()) : MieruQuanX(input.trim())
    return MieruSerialize(fields, kind == "quanx" && source.format == "QuanX")
  } catch (err) {
    return NodeSkip("mieru", err.nodeReason || "无法安全读取节点字段", !!err.nodeReason, source)
  }
}

// AnyTLS uri 转换成 quanx 格式
//anytls://pwd@name:443?peer=xxx.com&udp=1#US-A-ANYTLS-0.5%E5%80%8D%E7%8E%8
// tls with reality
//anytls://ip:port?security=reality&pbk=yourkey&sid=yourshortip&fp=chrome&sni=sample.com#Server-Anytls_Reality

function Anytls2QX(subs,Pcert0) {
  try {
    var Nanytls=[];
    var cnt=subs.split("anytls://")[1]
    type="anytls=";
    ip = cnt.split("@")[1].split("encry")[0].split("?")[0];
    var encodedAuth = cnt.split("@", 1)[0]
    // 兼容旧链接中未转义的字面百分号。
    var auth = getValue(() => decodeURIComponent(encodedAuth), encodedAuth)
    if (auth !== encodedAuth && !NodeSafeValue(auth)) NodeInvalid("AnyTLS URI 密码解码后无法安全表示")
    pwd = auth ? "password=" + auth : "";
    ptls="over-tls=true"
    pcert = TLSCertParam(Pcert0, TLSFromURI(cnt));
    thost = cnt.indexOf("sni=") != -1? "tls-host="+cnt.split("sni=")[1].split(/&|#/)[0]:""
    thost = cnt.indexOf("peer=") != -1? "tls-host="+cnt.split("peer=")[1].split(/&|#/)[0]:thost
    pudp = Pudp0 == -1 ? "udp-relay=false" : "udp-relay=true" // 默认开启
    tag = cnt.indexOf("#") != -1 ? "tag=" + decodeURIComponent(cnt.split("#").slice(-1)[0]) : "tag= [anytls]" + ip
    // reality
    prlt= version>=914? Reality_Handle(cnt) : ""
    if (prlt.includes("reality-base64-pubkey=")) pcert = ""
    Nanytls.push(type + ip, pwd, ptls, pcert, pudp, thost, prlt, tag)
    QX= Nanytls.filter(Boolean).join(", ")
    return QX
  } catch (error) {
    if (error.nodeReason) throw error
    return ""
  }
}

// Vless uri 转换成 QUANX 格式
// vless://pwd@a.b.c.gq:443?encryption=none&security=tls&type=ws&host=a.b.c.d&path=dsjdaaaaj#VLESS_WSS
// Vless Shadowrocket URI
// vless://YXV0bzpkampkakAxLjEuMS4xOjY2NjY?remarks=vless&obfsParam=123.com&path=/jsjdj&obfs=websocket&tls=1&peer=abc.com&tfo=1
//;vless=example.com:443, method=none, password=23ad6b10-8d1a-40f7-8ad0-e3e35cd32291, obfs=wss, obfs-uri=/ws, fast-open=false, udp-relay=false, tag=vless-ws-tls-01
//vless://YXV0bzpkampkakAxLjEuMS4xOjY2NjY?remarks=vless&obfsParam=hshdh&path=/jsjdj&obfs=http&tls=1&peer=abc.com&tfo=1
//vls = VLESS,1.1.1.1,443,"b0dd64e4-0fbd-4038-9139-d1f32a68a0dc",transport=ws,path=patha,host=host.com,udp=true,over-tls=true,tls-name=sni.co
function VL2QX(subs, Pudp, Ptfo, Pcert0, PTls13, source) {
  var nvless = []
  var verification
  var cnt = subs.split("vless://")[1]
  var uri = cnt.split("#", 1)[0]
  if (!uri.split("?", 1)[0].includes("@") ||
      /[?&](?:obfs|obfsParam)=/i.test(uri) && !/[?&](?:type|security)=/i.test(uri)) {
    return ShadowrocketShareNode("vless", subs, ReadShareURI(subs), source)
  }
  type = "vless=";
  mtd= "method=none"
  obfs=""
  thost=""
  ip = cnt.split("@")[1].split("encry")[0].split("?")[0];
  pwd = cnt.split("@")[0]? "password=" + cnt.split("@")[0]:"";
  thost = cnt.indexOf("sni=") != -1? "tls-host="+cnt.split("sni=")[1].split(/&|#/)[0]:""
  thost = cnt.indexOf("peer=") != -1? "tls-host="+cnt.split("peer=")[1].split(/&|#/)[0]:thost
  tag = cnt.indexOf("#") != -1 ? "tag=" + decodeURIComponent(cnt.split("#").slice(-1)[0]) : "tag= [vless]" + ip
 
  puri = ""
 
  pudp = (Pudp == 1 || cnt.indexOf("udp=1")!=-1) ? "udp-relay=true" : "udp-relay=false";
  ptfo = (Ptfo == 1 || cnt.indexOf("tfo=1")!=-1)? "fast-open=true" : "fast-open=false";
  //ptfo = cnt.indexOf("tfo=1") != -1? "fast-open=true" : ptfo
  if (cnt.indexOf("&type=ws")!=-1 || cnt.indexOf("?type=ws")!=-1 || cnt.indexOf("type=http")!=-1 || cnt.indexOf("security=tls")!=-1 || cnt.indexOf("security=reality")!=-1) {//v2rayN uri
    if(cnt.indexOf("type=http") != -1) {
      obfs="obfs=http"
    } else if (cnt.indexOf("type=ws") != -1) {
      obfs = cnt.indexOf("security=tls") != -1 || cnt.indexOf("security=reality")!=-1? "obfs=wss" : "obfs=ws" 
    } else if(cnt.indexOf("type=")==-1 || cnt.indexOf("type=tcp")!=-1) {
      obfs = "obfs=over-tls"
    } else if(cnt.indexOf("type=")!=-1 && cnt.indexOf("type=tcp")==-1) {//暂不支持类型
    type="NS"
  }
    if (obfs == "obfs=wss") {
      var options = NodeQuery(uri.slice(uri.indexOf("?") + 1), false)
      var wssHost
      if (options.security == "tls" && options.pbk === undefined && options.sid === undefined &&
          !options.pcs && !options.pinsha256) {
        var wss = VLESSWebSocketTLS(options.peer || options.sni, options.host, TLSFromURI(cnt), Pcert0, source)
        wssHost = wss.host
        verification = wss.verification
      } else {
        wssHost = TLSWebSocketHost(options.peer || options.sni, options.host)
      }
      thost = wssHost ? "obfs-host=" + wssHost : ""
      if (options.path) puri = SharePathField(options.path)
    } else {
      thost1=cnt.indexOf("&host=") == -1? thost : "obfs-host=" + decodeURIComponent(cnt.split("&host=")[1].split("&")[0].split("#")[0])
      thost2=cnt.indexOf("sni=") == -1? thost : "obfs-host=" + decodeURIComponent(cnt.split("sni=")[1].split("&")[0].split("#")[0]).replace(/\"|(Host\":)|\{|\}/g,"")
      thost = thost1.length >= thost2.length ? thost1 : thost2;
      puri = cnt.indexOf("&path=") == -1? puri : "obfs-uri=" + decodeURIComponent(cnt.split("&path=")[1].split("&")[0].split("#")[0])
    }
  } 
if(obfs=="obfs=wss" || obfs=="obfs=over-tls"){
  ptls13 = PTls13 == 1 ? "tls13=true" : "tls13=false"
  pcert = TLSCertParam(Pcert0, verification ?? TLSFromURI(cnt));
} else {
  pcert=""
  ptls13=""
}
// Reality para 2025-12-30
  prlt= version>=891? Reality_Handle(cnt) : ""
  if (prlt.includes("reality-base64-pubkey=")) pcert = ""
  nvless.push(type + ip, pwd, mtd, obfs, pcert, thost, puri, pudp, ptfo, prlt, tag)
  QX = type!="NS"? nvless.filter(Boolean).join(", ")  : ""
  if (type=="NS") {
    var transport = /[?&](?:type|obfs)=([^&#]*)/.exec(cnt)
    return NodeTransportSkip("vless", transport && transport[1], source)
  }
  return QX
}

//Trojan 类型 URI 转换成 QX, 包含小火箭类型
function TJ2QX(subs, Pudp, Ptfo, Pcert0, PTls13) {
    var ntrojan = []
    var cnt = subs.split("trojan://")[1]
    type = "trojan=";
    if (cnt.indexOf(":443") != -1) {
        ip = cnt.split("@")[1].split(":443")[0] + ":443";
    } else {
        ip = cnt.split("@")[1].split("?")[0].split("\n")[0].split("#")[0].trim(); //非 443 端口的奇葩机场？
    }
    pwd = cnt.split("@")[0]? "password=" + decodeURIComponent(cnt.split("@")[0]):"";
    obfs = "over-tls=true";
    thost = cnt.indexOf("sni=") != -1? "tls-host="+cnt.split("sni=")[1].split(/&|#/)[0]:""
    thost = cnt.indexOf("peer=") != -1? "tls-host="+cnt.split("peer=")[1].split(/&|#/)[0]:thost
    ptls13 = PTls13 == 1 ? "tls13=true" : "tls13=false"
    puri = ""
    pcert = TLSCertParam(Pcert0, TLSFromURI(cnt));
    pudp = (Pudp == 1 || cnt.indexOf("udp=1")!=-1) ? "udp-relay=true" : "udp-relay=false";
    ptfo = (Ptfo == 1 || cnt.indexOf("tfo=1")!=-1)? "fast-open=true" : "fast-open=false";
    //ptfo = cnt.indexOf("tfo=1") != -1? "fast-open=true" : ptfo
    tag = cnt.indexOf("#") != -1 ? "tag=" + decodeURIComponent(cnt.split("#").slice(-1)[0]) : "tag= [trojan]" + ip
    if (cnt.indexOf("&plugin=obfs-local")!=-1) {//小火箭内的websocket写法
    obfs = cnt.indexOf("obfs=websocket") != -1? "obfs=wss" : obfs 
    thost=cnt.indexOf("obfs-host=") == -1? thost : "obfs-host=" + decodeURIComponent(cnt.split("obfs-host=")[1].split(";")[0].split("#")[0])
    puri = cnt.indexOf("obfs-uri=") == -1? puri : "obfs-uri=" + decodeURIComponent(cnt.split("obfs-uri=")[1].split(";")[0].split("#")[0])
    } else if (cnt.indexOf("&type=ws")!=-1 || cnt.indexOf("?type=ws")!=-1) {//v2rayN uri
      obfs = cnt.indexOf("security=tls") != -1? "obfs=wss" : obfs 
      thost=cnt.indexOf("&host=") == -1? thost : "obfs-host=" + decodeURIComponent(cnt.split("&host=")[1].split("&")[0].split("#")[0])
      puri = cnt.indexOf("&path=") == -1? puri : "obfs-uri=" + decodeURIComponent(cnt.split("&path=")[1].split("&")[0].split("#")[0])
    }
    // Reality para 2025-12-31
    prlt= version>=891? Reality_Handle(cnt) : ""
    ntrojan.push(type + ip, pwd, obfs, pcert, thost, puri, pudp, ptfo,prlt,tag)
    QX = ntrojan.filter(Boolean).join(", ");
    //$notify("title","subtitle",QX)
    return QX;
}

function joinx(total,item) {
  return total+":"+item
}

//SS 类型 URI 转换 quanx 格式
function SS2QX(subs, Pudp, Ptfo, source) {
  var nssr = []
  var cnt = subs.split("ss://")[1]
  QX=""
  var query = /^[^?#]*\?([^#]*)/.exec(cnt)?.[1]
  var v2rayOptions
  if (query) {
    for (var option of query.split("&")) {
      // SIP002 的插件名位于第一个分号前，分号也可能经过 URL 编码。
      var plugin
      try { plugin = NodeQuery(option.split(/;|%3b/i, 1)[0]).plugin }
      catch (err) { continue }
      if (plugin && /^shadow-?tls$/i.test(plugin.trim())) {
        return NodeSkip("ss", "无法等价转换 ShadowTLS 插件", true, source)
      }
      if (plugin && /^v2ray(?:-plugin)?$/i.test(plugin.trim())) {
        v2rayOptions = decodeURIComponent(option.slice(option.indexOf("=") + 1)).split(";").slice(1)
      }
    }
  }
  // 计数排除服务器 IPv6 地址中的冒号，避免误拒双密码的 SS 2022 链接。
  var ipv6Endpoint = /^[^@?#]+@\[([a-f\d:.]+)\]:\d{1,5}(?=[/?#]|\s*$)/i.exec(cnt)
  var ipv6Colons = ipv6Endpoint && IsBareIPv6(ipv6Endpoint[1]) ? ipv6Endpoint[1].split(":").length - 1 : 0
  if (cnt.split(":").length - ipv6Colons <= 10) {
    type = "shadowsocks=";
    let cntt = cnt.split("#")[0]// 
    //console.log(cntt)
    if (cntt.indexOf("@") != -1 && cntt.indexOf(":") != -1) { 
      ip = cnt.split("@")[1].split("#")[0].split("/")[0].split("?")[0];
      if(cntt.indexOf("%")==-1 || cntt.split("@")[0].indexOf(":")==-1){ // 2026-05-18 :(%3D)|(\=)
        pwdmtd = Base64.decode(cnt.split("@")[0].replace(/-/g, "+").replace(/_/g, "/").replace(/(%3D)|(\=)/g,"")).split("\u0000")[0].split(":")
      } else {
        pwdmtd = decodeURIComponent(cnt.split("@")[0]).split(":")
      }
    } else if (cntt.indexOf("?")==-1) { // 后部 b64 encode 类型
      var cnt0 = Base64.decode(cnt.split("#")[0].replace(/-/g, "+").replace(/_/g, "/").split("\u0000")[0]);
      ip = cnt0.split("@")[1].split("#")[0].split("/")[0];
      pwdmtd = cnt0.split("@")[0].split(":")
    } else if (cntt.indexOf("?") !=-1) { // 火箭类型？
      var cnt0 = Base64.decode(cnt.split("#")[0].split("?")[0].replace(/-/g, "+").replace(/_/g, "/").split("\u0000")[0]);
      var cnt1 = Base64.decode(cnt.split("#")[0].split("?")[1].split("=")[1].replace(/-/g, "+").replace(/_/g, "/").split("\u0000")[0]);
      ip = cnt0.split("@")[1].split("#")[0].split("/")[0];
      pwdmtd = cnt0.split("@")[0].split(":")
    } 
    mtd = "method=" + pwdmtd[0];
    pwdmtd.splice(0,1) 
    pwd = "password=" + pwdmtd.reduce(joinx);
    if (v2rayOptions) {
      var options = Object.create(null)
      for (var part of v2rayOptions.filter(Boolean)) {
        var property = /^([a-z][\w-]*)(?:=(.*))?$/i.exec(part.trim())
        if (!property || property[1].toLowerCase() in options) NodeInvalid("v2ray 插件参数无效或重复")
        var key = property[1].toLowerCase()
        options[key] = property[2] ?? (key == "tls" ? "1" : "")
      }
      if (options.mode && !/^(?:ws|websocket)$/i.test(options.mode)) {
        return NodeTransportSkip("ss", options.mode, source)
      }
      var tls = NodeBool(options.tls, false)
      obfs = tls ? ", obfs=wss" : ", obfs=ws"
      var host = TLSHostValue(options.host)
      obfshost = host ? ", obfs-host=" + host : ""
      if (options.path) obfs += ", " + SharePathField(options.path)
      if (tls) {
        var cert = TLSCertDomainValue(Pcert0) || TLSFromURI(subs)
        if (cert) obfs += ", tls-verification=" + cert
      }
    } else if (cntt.indexOf("v2ray-plugin")==-1 && cntt.indexOf("plugin=v2ray")==-1) { //Shadowrocket style v2-plugin
      obfs = cnt.split("obfs%3D")[1] != null ? ", obfs=" + cnt.split("obfs%3D")[1].split("%3B")[0].split("#")[0] : "";
      obfshost = cnt.split("obfs-host%3D")[1] != null ? ", obfs-host=" + decodeURIComponent(cnt.split("obfs-host%3D")[1].split("&")[0].split("#")[0]) : "";
    } else if (cnt1 != undefined){
      cnt1 = JSON.parse(cnt1)
      obfs= cnt1.tls? ", obfs=wss" : ", obfs=ws"
      obfshost = cnt1.host? ", obfs-host="+cnt1.host+", "+TLSCertParam(Pcert0, TLSFromURI(subs)) : ""
      if (cnt1.path) obfs += ", " + SharePathField(cnt1.path)
    } else if (cntt.indexOf("v2ray-plugin")!=-1){
      cnt1 = decodeURIComponent(cntt.split("v2ray-plugin")[1])
      obfs= cnt1.indexOf("tls")!=-1? ", obfs=wss" : ", obfs=ws"
      obfshost = cnt1.indexOf("host=")!=-1? ", obfs-host="+cnt1.split("host=")[1].split(";")[0].split("#")[0].trim() : ""
      obfshost = obfshost != "obfs-host="? obfshost : ""
      //$notify("CNTT","",cnt1+obfs+obfshost)
    } else if (cntt.indexOf("plugin=v2ray")!=-1) {
      cnt1 = decodeURIComponent(cntt.split("plugin=v2ray")[1])
      obfs= cnt1.indexOf("tls")!=-1? ", obfs=wss" : ", obfs=ws"
      obfshost = cnt1.indexOf("host=")!=-1? ", obfs-host="+cnt1.split("host=")[1].split(";")[0].split("#")[0].trim() : ""
      obfshost = obfshost != "obfs-host="? obfshost : ""
      //$notify("CNTT","",cnt1+obfs+obfshost)

    }
    tag = decodeURIComponent(cnt.split("#")[1])!="undefined"? "tag=" + decodeURIComponent(cnt.split("#")[1]) : "tag=" + ip
    pudp = Pudp == 1 ? "udp-relay=true" : "udp-relay=false";
    ptfo = Ptfo == 1 ? "fast-open=true" : "fast-open=false";
    nssr.push(type + ip, pwd, mtd + obfs + obfshost, pudp, ptfo, tag)
    QX = nssr.join(", ")
  }
  return QX;
}


//SSD 类型 URI 转换 quanx 格式
function SSD2QX(subs, Pudp, Ptfo) {
    var j = 0
    var QX = []
    var cnt = JSON.parse(Base64.decode(subs.split("ssd://")[1]))
    var type = "shadowsocks=";
    var pwd = "password=" + cnt.password;
    var mtd = "method=" + cnt.encryption;
    var obfs = ""
    var obfshost = ""
    var port = cnt.port ? ":" + cnt.port : ""
    if (cnt.plugin_options) {
        obfs = cnt.plugin_options.split(";")[0] != null ? ", " + cnt.plugin_options.split(";")[0] : "";
        obfshost = cnt.plugin_options.split(";")[1] != null ? ", " + cnt.plugin_options.split(";")[1] : "";
    }
    pudp = Pudp == 1 ? "udp-relay=true" : "udp-relay=false";
    ptfo = Ptfo == 1 ? "fast-open=true" : "fast-open=false";
    for (var i in cnt.servers) {
        ip = cnt.servers[i].server;
        if (cnt.servers[i].plugin_options) {
            obfs = cnt.servers[i].plugin_options.split(";")[0] != null ? ", " + cnt.servers[i].plugin_options.split(";")[0] : "";
            obfshost = cnt.servers[i].plugin_options.split(";")[1] != null ? ", " + cnt.servers[i].plugin_options.split(";")[1] : "";
        }
        if (cnt.servers[i].encryption) {  //独立的加密方式
            mtd = "method=" + cnt.servers[i].encryption
        }
        if (cnt.servers[i].password) {  //独立的密码
            pwd = "password=" + cnt.servers[i].password
        }
        if (ip.indexOf(".") > 0) { //排除难搞的 ipv6 节点
            port = cnt.servers[i].port ? ":" + cnt.servers[i].port : port;
            tag = "tag=" + cnt.servers[i].remarks;
            QX[j] = type + ip + port + ", " + pwd + ", " + mtd + obfs + obfshost + ", " + pudp + ", " + ptfo + ", " + tag;
            var j = j + 1;
        }
    }
    return QX;
}

/*
QXFix 修复说明 ⟦2026-07-11 09:51:48 +08⟧
----------------------------------------------------------
仅改动 resource-parser-r.js。
修复 obfs-uri 中逗号被 cnti.split(",") 误拆，并被拼入 tag 的问题。
QuanX 不支持 path/uri 中包含逗号，因此在 QXFix 内部拆字段前，将 obfs-uri 值中逗号列表压缩为首项，并保留最后的 query。
----------------------------------------------------------
*/
// 纠正部分不规范的写法(没有把 tag 写在最后)
function QXFix(cntf, source) {
var cnti = cntf.replace(/,\s*tag\s*=/g, ",tag=")
  .replace(/(,\s*method\s*=\s*)chacha20-poly1305(?=\s*(?:,|$))/, "$1chacha20-ietf-poly1305")
try {
  function normalizeQXObfsUriValue(str) {
    var fieldK = "(password|method|udp-relay|udp-over-tcp|fast-open|obfs|obfs-host|obfs-uri|over-tls|tls-host|tls-verification|tls13|aead|tag|username|tls-alpn|server_check_url|tls-cert-sha256|tls-pubkey-sha256|reality-base64-pubkey|reality-hex-shortid|vless-flow)";
    return str.replace(new RegExp("(obfs-uri=)([\\s\\S]*?)(,\\s*" + fieldK + "=|$)", "g"), function(match, key, value, tail) {
      if (value.indexOf(",") == -1) {
        return key + value + tail;
      }
      var first = value.split(",")[0];
      var queryIndex = value.lastIndexOf("?");
      var query = queryIndex == -1 ? "" : value.slice(queryIndex);
      if (first.indexOf("?") != -1) {
        first = first.split("?")[0];
      }
      return key + first + query + tail;
    });
  }
  var hd = cnti.split(",tag=")[0]
  var tag = "tag="+cnti.split(",tag=")[1].split(",")[0].trim()
  var tail = cnti.split(tag+",")
  cnti = tail.length<=1?  cnti : String(hd + ","+tail[1].split("\r")[0] +"," + tag)
  cnti = normalizeQXObfsUriValue(cnti)
  cntis = cnti.split(",").filter(Boolean).map(item => item.trim()) //防止节点名中有,符号而导致的错误情况
  tagfix = ""
  cntii = ""
  for (i in cntis) {
    if (cntis[i].indexOf("=") == -1 && cntis[i].trim() !="") {  // tag 中多出的项目
      tagfix += ","+cntis[i]
    } else {
      cntis[i].indexOf("tag=") != 0? cntii += cntis[i]+", ": cntii=cntii
    }
  }
  cntii = cntii+tag+tagfix
  //$notify("tag-fix","Look","cntf:\n"+cntf+"\nhd:\n"+hd+"\ntag:\n"+tag+"\ntail:\n"+tail+"\ncnti: \n"+cnti +"\n\ncntii: \n"+cntii)
  return cntii
} catch (err) {
  return NodeSkip(cntf.split("=")[0].trim(), "无法读取原生 QuanX 字段", false, source)
}
}

// 用于过滤非节点部分（比如整份配置中其它内容）,同时纠正部分不规范的写法(没有把 tag 写在最后)
function isQuanX(content, source, keptSources) {
    var cnts = content.split("\n");
    var nlist = []
    for (var i = 0; i < cnts.length; i++) {
        var cnti = cnts[i];
        var origin = (Array.isArray(source) ? source[i] : source) || {format: "QuanX 结果", raw: cnti};
        if ((HY2Supported && HY2LineKind(cnti) == "quanx") || (MieruSupported && MieruLineKind(cnti) == "quanx")) {
            nlist.push(cnti.trim())
            if (keptSources) keptSources.push(origin)
            continue
        }
        if (cnti.indexOf("=") != -1 && cnti.indexOf("tag") != -1) {
            var cnt = cnti.split("=")[0].trim()
            if (cnt == "http" || cnt == "shadowsocks" || cnt == "trojan" || cnt == "vmess" || cnt == "socks5" || cnt == "vless" ||  cnt == "anytls") {
                var node = QXFix(cnti, origin)
                if (node) {
                  nlist.push(node)
                  if (keptSources) keptSources.push(origin)
                }
            }
        }
    }
   return nlist
}

/*
Rewrite pattern quote 修复说明 ⟦2026-07-06 18:29:51 +08⟧
----------------------------------------------------------
仅改动 resource-parser-r.js。
修复 Loon/Surge rewrite 转 QuanX 后，规则最前面的 http/https 匹配正则保留外层双引号的问题：
  - 例如 `"^https://example.com/ad" reject` 之前会输出 `"https://example.com/ad" url reject`
  - 修正点放在 isQuanXRewrite() 最终写入前，覆盖各转换分支与原生 QuanX rewrite 透传
  - 只移除首段 pattern 的成对双引号，不全局删除引号，避免影响 echo/header/script 等内容
----------------------------------------------------------
*/
function RewritePatternQuoteFix(cnti) {
  if (!cnti) { return cnti }
  function stripQuote(pattern) {
    if (pattern.length > 1 && pattern[0] == "\"" && pattern[pattern.length - 1] == "\"") {
      var unquoted = pattern.slice(1, -1).trim();
      if (/^\^?https?\??/i.test(unquoted)) {
        return unquoted;
      }
    }
    return pattern;
  }
  var marker = cnti.indexOf(" url-and-header ") != -1 ? " url-and-header " : " url ";
  var idx = cnti.indexOf(marker);
  if (idx == -1) { return cnti }
  var pattern = cnti.slice(0, idx).trim();
  var rest = cnti.slice(idx);
  if (marker == " url-and-header ") {
    var matched = pattern.match(/^(\"[^\"]+\")(\s+[\s\S]+)$/);
    if (matched) {
      return stripQuote(matched[1]) + matched[2] + rest;
    }
  }
  return stripQuote(pattern) + rest;
}

// cnt 预览只显示输出规则的类型和位置。
function RuleNoticeLabel(row) {
  var body = RuleNoteBody(row).trim().replace(/^-\s*/, "")
  if (/^hostname\s*=/i.test(body)) return "hostname"
  if (/\sdata-type\s*=/i.test(body)) return "Map Local"
  var filter = /^(AND|OR|NOT|URL-REGEX|DOMAIN(?:-SUFFIX|-KEYWORD|-WILDCARD|-REGEX)?|HOST(?:-SUFFIX|-KEYWORD|-WILDCARD)?|IP-CIDR6?|IP6-CIDR|IP-ASN|GEOIP|USER-AGENT|FINAL|RULE-SET|PROCESS-NAME)\s*,/i.exec(body)
  if (filter) return filter[1].toUpperCase()
  var jq = /(?:^|\s)(http-(?:request|response)-jq|(?:request|response)-body-json-(?:jq|del|replace))(?=\s|$)/i.exec(body)
  if (jq) return jq[1].toLowerCase()
  var rewrite = /\s(?:url(?:-and-header)?|-)\s+(302|307|reject(?:-200|-dict|-array|-img)?|echo-response|script-(?:echo-response|(?:request|response)-(?:header|body))|(?:request|response)-(?:body|header)|jsonjq-(?:request|response)-body)(?=\s|$)/i.exec(body)
  if (rewrite) return rewrite[1].toLowerCase()
  if (/\bscript-path\s*=/i.test(body)) return "Surge Script"
  return "规则条目"
}

function NotifyRuleResult(kind, rows, report, emptyList) {
  var hostnameCount = 0
  var kept = 0
  var preview = []
  var nonEmptyRows = 0
  for (var i = 0; i < rows.length; i++) {
    var body = RuleNoteBody(rows[i]).trim()
    if (!body) continue
    nonEmptyRows++
    if (Pcnt && preview.length < 10) {
      preview.push("输出第 " + (i + 1) + " 行" + noticeSeparator + RuleNoticeLabel(rows[i]))
    }
    if (/^hostname\s*=/.test(body)) {
      hostnameCount += body.slice(body.indexOf("=") + 1).split(",").filter(host => host.trim()).length
    } else if (!/^-|^\S+\s+-\s+/.test(body)) {
      kept++
    }
  }

  var hasOutput = kept > 0 || hostnameCount > 0
  var filteredOut = !hasOutput && (report.filtered > 0 || report.hostnameFiltered > 0)
  var hasResult = hasOutput || emptyList || filteredOut
  var showPreview = preview.length > 0
  var failures = report.failures
  var compatibility = []
  if (hasOutput || filteredOut) {
    failures = report.failures.filter(item => !item.compatibility)
    if (Pntf0 == 1 || Pcnt) compatibility = report.failures.filter(item => item.compatibility)
  }
  var skipped = failures.length
  var changed = report.warnings.length
  var hostnameFailures = report.hostnameFailures
  var hostnameIssues = hostnameFailures.length
  var hostnameFilteredOut = report.hostnameEmpty && (Pntf0 == 1 || Pcnt)
  var ruleSets = report.ruleSets?.length || 0
  var action = ruleSets ? (version && version < 670 ? undefined : AddResourceURL({[Field.filter]: report.ruleSets})) : LoonRemoteAction()
  var remoteDetails = ruleSets ? ["发现 " + ruleSets + " 条 RULE-SET 引用。" +
    (action ? "点按通知，按列出的顺序确认添加。" : "请按源配置的顺序手动添加。")] : LoonRemoteDetails(action)
  var critical = changed > 0 || hostnameIssues > 0 || failures.some(item => item.critical) ||
    remoteDetails.length > 0
  if (!ShouldNotifyResult(hasResult, skipped, critical, showPreview || (Pcnt && filteredOut))) return

  var skipInTitle = hasOutput && skipped > 0
  var counts = ["保留 " + kept + " 条"]
  if (report.filtered) counts.push("筛除 " + report.filtered + " 条")
  if (skipped && !skipInTitle) counts.push("跳过 " + skipped + " 条")
  if (compatibility.length) counts.push("兼容跳过 " + compatibility.length + " 条")
  if (changed) counts.push("行为变化 " + changed + " 条")
  if (report.duplicates) counts.push("去重 " + report.duplicates + " 条")
  if (hostnameCount || report.hostnameFiltered || hostnameIssues) counts.push("主机名 " + hostnameCount + " 个")
  if (report.hostnameFiltered) counts.push("主机名筛除 " + report.hostnameFiltered + " 个")
  if (hostnameIssues) counts.push("主机名问题 " + hostnameIssues + " 项")

  var guidance = hostnameFilteredOut ? "主机名筛选后无匹配项，请检查 inhn/outhn 或正则。" :
    filteredOut ? "请检查筛选参数。" : !hasResult && !skipped && !hostnameIssues && !remoteDetails.length ?
      "未识别到可导入的规则。" : ""
  var details = remoteDetails.concat(NoticeFailureDetails(RuleFailureGroups(failures.concat(hostnameFailures, report.warnings, compatibility)),
    changed + skipped + hostnameIssues + compatibility.length, noticeDetailLimit - Number(!!guidance) - remoteDetails.length))
  if (guidance) details.push(guidance)
  if (Pntf0 != 0 && (Pdbg || typeU == "X")) {
    var format = typec == "filter-v2rayn" ? "v2rayN JSON" : typec.endsWith("-shadowrocket") ? "Shadowrocket" :
      type0 == "sgmodule" ? "Surge 模块" : type0 == "rewrite" ? "重写" : "分流"
    details.push("识别格式" + noticeSeparator + format)
  }
  var listing = preview.length ? "规则预览\n" + preview.join("\n") : ""
  if (preview.length && nonEmptyRows > preview.length) listing += "\n另 " + (nonEmptyRows - preview.length) + " 条未展开"
  var title
  if (filteredOut) title = "⚠️ 筛选后无" + kind + "规则"
  else if (ruleSets) title = "ℹ️ 检测到远程规则集"
  else if (!skipped && !hostnameIssues && loonRemote?.count) title = "ℹ️ 检测到 Loon 远程资源"
  else if (emptyList) title = "ℹ️ " + kind + "列表为空"
  else if (!hasOutput) title = hostnameIssues && !skipped ? "❌ 未导入主机名" : "❌ 未导入" + kind + "规则"
  else if (skipInTitle) title = "⚠️ " + skipped + " 条" + kind + "规则未导入"
  else if (hostnameIssues && !changed) title = hostnameCount ? "⚠️ 重写主机名需检查" : "⚠️ 重写主机名未导入"
  else if (critical) title = "⚠️ " + kind + "处理需检查"
  else if (listing) title = "ℹ️ " + kind + "解析明细"
  else if (compatibility.length) title = "ℹ️ " + kind + "解析汇总"
  else title = "✅ " + kind + "解析完成"
  NotifyResource(title, details, counts.join(noticeSeparator), action, listing)
}

function RuleFailureGroups(failures) {
  var groups = new Map()
  for (var item of failures) {
    var group = groups.get(item.reason)
    if (!group) {
      group = {reason: item.reason, count: 0, critical: false, samples: []}
      groups.set(item.reason, group)
    }
    group.count++
    group.critical ||= !!item.critical
    if (group.samples.length < noticeExampleLimit && !group.samples.includes(item.rule)) group.samples.push(item.rule)
  }
  return Array.from(groups.values())
}

// ⟦2026-11-02 18:07⟧ reject/跳转重写转换排除已识别的分流，避免把末尾策略误转为 url reject。
function isQuanXRewrite(content, report) {
  var cnt = content
  var cnt0=[]
  var failures = report.failures
  var section = "", inComment = false, sectionInComment = false
  var loonModule = typec == "rewrite-loon" || IsLoonPlugin()
  var surgeProfile = typec == "rewrite-surge-profile"
  for (var i = 0; i< cnt.length; i++){
    if(cnt[i]){
      var originalRewrite = cnt[i].replace(/\r$/, "")
      var cnti = originalRewrite.trim()
      var noteParts = RuleNoteSplit(cnti)
      cnti = noteParts.body
      if (!noteParts.note && /^\{#/.test(cnti)) { continue } // 未闭合说明不作为重写正文透传。
      if (!cnti || /^(?:#|;|\/\/)/.test(cnti)) { continue }
      // ⟦2026-09-16 16:36 +08⟧ 注释内的配置区段仅在该注释中有效，不延续到脚本正文。
      if (/^\/\*/.test(cnti)) { inComment = inComment || cnti.indexOf("*/", 2) == -1; continue }
      if (/^\*+\/(?:\s|$)/.test(cnti)) {
        if (sectionInComment) { section = "" }
        inComment = false; sectionInComment = false; continue
      }
      if (/^\[[^\]]+\]$/.test(cnti)) {
        section = cnti.toLowerCase()
        if (surgeProfile && section == "[filter]") section = "[rule]"
        sectionInComment = inComment
        continue
      }
      if (surgeProfile && !rewriteProfileSection.test(section)) continue
      if (/^hostname\s*=/i.test(cnti)) {
        cnt0.push(originalRewrite)
        continue
      }
      if (typec == "rewrite-shadowrocket" && section == "[header rewrite]") {
        failures.push({rule: originalRewrite, reason: "Header Rewrite 的动作需手动转换", critical: true})
        continue
      }
      if ((section == "[body rewrite]" && /^http-response(?:[ \t]|$)/i.test(cnti)) ||
          (!section && !inComment && BeginsSurgeResponseBody(cnti))) {
        var bodyRules = SurgeResponseBody2QX(cnti, noteParts.note, report, originalRewrite)
        if (!bodyRules.length) {
          failures.push({rule: originalRewrite, reason: "Surge 正文重写缺少 URL 或完整替换对，或字段无法等价转换"})
        }
        for (var bodyRule of bodyRules) {
          report.surgeBodyRows.add(bodyRule)
          cnt0.push(bodyRule)
        }
        continue
      }
      var loonKind = LoonRewriteKind(cnti, section, loonModule)
      if (loonKind) {
        try {
          var convertedLoon = LoonRewrite2QX(cnti, loonKind)
          if (convertedLoon) cnt0.push(RuleNoteJoin(noteParts.note, convertedLoon))
        } catch (err) {
          failures.push({rule: originalRewrite, reason: err.nodeReason || "Loon 重写参数无法读取", critical: true})
        }
        continue
      }
      var surgeScripts = SurgeHTTPScript(cnti, originalRewrite, noteParts.note, report)
      if (surgeScripts) {
        cnt0.push(...surgeScripts)
        continue
      }
      if (ruleRegexLine.test(cnti)) {
        var regexRule = Rule_Policy(noteParts.note + cnti, report, originalRewrite)
        if (!regexRule) continue
        if (Pmix || !/^host-wildcard\s*,/i.test(RuleNoteBody(regexRule))) {
          cnt0.push(regexRule)
        } else {
          failures.push({rule: originalRewrite, reason: "重写资源混合分流需要 Quantumult X build 844 或更新版本", critical: true})
        }
        continue
      }
      // 分流区段外只识别已知类型且逗号后仍有内容的行，不再把 url, 等 JS 字段视为分流。
      var filterRule = /^[a-z][\w-]*\s*,/i.test(cnti) && (
        section == "[rule]" || section == "[filter_local]" ||
        /^(?:(?:host|domain)(?:-[\w-]+)?|ip-cidr6?|ip6-cidr|ip-asn|geoip|user-agent|final)\s*,\s*\S/i.test(cnti) ||
        /^(?:AND|OR|NOT)\s*,\s*\(/i.test(cnti)
      )
      var failureCount = failures.length
      var redirect = !filterRule && ShadowrocketRedirect(cnti)
      if (redirect) {
        if (redirect.action == "header" || /\s/.test(redirect.pattern)) {
          failures.push({rule: originalRewrite, reason: redirect.action == "header" ?
            "HEADER 无法等价转换为 Quantumult X 的请求重写" : "重定向正则包含无法表示的空白", critical: true})
        } else {
          cnt0.push(RuleNoteJoin(noteParts.note, redirect.pattern + " url " + redirect.action + " " + redirect.target))
        }
        continue
      }
      var rocket = !filterRule && ShadowrocketReject(cnti)
      if (rocket) {
        cnt0.push(RuleNoteJoin(noteParts.note, RewritePatternQuoteFix(rocket[1] + " url " + rocket[2].toLowerCase())))
        continue
      }
      // echo-response 修复说明 ⟦2026-09-16 09:15:50 +08⟧
      // ⟦2026-09-16 10:32 +08⟧ 拦截上一版本生成的本地辅助脚本引用，不影响用户自己的远程脚本参数。
      if (!/^(?:#|;|\/\/)/.test(cnti) && /\surl(?:-and-header)?\s+script-echo-response\s+resource-parser-response\.js(?:#[^\s]*)?$/i.test(cnti)) {
        failures.push({rule: originalRewrite, reason: "旧版本地辅助脚本引用已停用，解析器不能自动部署该文件", critical: true})
        continue
      }
      // 内联 text 优先保留正文效果，不引入额外文件依赖。
      if (IsMapLocalInline(cnti)) {
        var inlineRewrite = MapLocalInline2QX(cnti, failures, originalRewrite)
        if (inlineRewrite) {
          var converted = RuleNoteJoin(noteParts.note, RewritePatternQuoteFix(inlineRewrite))
          cnt0.push(converted)
          if (/\surl\s+response-body\s/.test(inlineRewrite)) {
            report.changes.set(converted, {rule: originalRewrite, critical: true,
              reason: "已导入为 response-body，仍会请求上游，原状态码和响应头可能不同"})
          }
        }
        continue
      }
      // jq 先于脚本识别，避免表达式里的 type/pattern/http-response 被误认为脚本参数。
      if (IsJsonJQRewrite(cnti)) {
        if (version < 845) {
          failures.push({rule: originalRewrite, reason: "jsonjq 需要 Quantumult X build 845 或更新版本", critical: true})
          continue
        }
        cnti = JsonJQRewrite2QX(cnti)
        if (!cnti) {
          var reason = /^http-(?:request|response)-jq\s+http-(?:request|response)(?:-jq)?\s/i.test(noteParts.body) ?
            "jq 规则的 URL 位置多出 http-request/http-response 动作，源格式错误" : "jq 规则缺少有效 URL、表达式，或引号未闭合"
          failures.push({rule: originalRewrite, reason})
        }
      } else if (/\surl(?:-and-header)?\s+jsonjq-(?:request|response)-body\s/i.test(cnti)) {
        // 原生 jq 已是目标格式，保留其匹配表达式和正文。
      } else if (filterRule && /^(?:AND|OR|NOT)\s*,/i.test(cnti)) {
        var children = Pmix && loonModule && LoonDomainOR(noteParts.note + cnti)
        if (children) {
          cnt0.push(...children.map(rule => Rule_Policy(rule, report, originalRewrite)).filter(Boolean))
          continue
        }
        failures.push({rule: originalRewrite, reason: "逻辑组合规则无法直接转换，拆开会改变匹配条件", critical: true})
        continue
      } else if (cnti.indexOf("pattern")!=-1 && cnti.indexOf("type")!=-1 || cnti.indexOf("http-r")!=-1) {
        cnti=SGMD2QX(cnti, failures, originalRewrite)[0] || ""
        //console.log(cnti)
      }else if (!filterRule && (cnti.indexOf(" 302")!=-1 || cnti.indexOf(" 307")!=-1 || (/\s(_|-)\s(reject|REJECT)/.test(cnti)) || (/\sreject$/.test(cnti)) || (/\sreject-/.test(cnti))) && cnti.indexOf(" url ")==-1 && cnti.indexOf(" url-and-header ")==-1 ){
        cnti=SGMD2QX(cnti, failures, originalRewrite)[0] || ""
        //console.log("sss",cnti)
      }else if(cnti.indexOf(" data=")!=-1){
        cnti = SGMD2QX("[Map Local]\n"+cnti, failures, originalRewrite)[0] || ""
        //cnti=cnti.replace(/ /g, "").split("data=")[0] + " url " + "reject-dict"
      }else if(cnti.indexOf(" header")!=-1){
        cnti=SGMD2QX(cnti, failures, originalRewrite)[0] || ""
      }else if (cnti.indexOf(" url ")!=-1 && cnti.indexOf(" simple-response ")==-1 && cnti.indexOf(" url = ")==-1){ // 2023-03-09 去掉 quan类型的 simple- response
        cnti= cnti.split(" ")[1] == "url" ? cnti : ""
      } else if (cnti.indexOf(" url-and-header ")!=-1 ){ // url-and-header : ^https:xxx.com header-content url-and-header type-rule content
        cnti= cnti //cnti.split(" ")[2] == "url-and-header" ? cnti : ""
      } else if (filterRule) {
        if (Pmix==1) { cnti = Rule_Policy(noteParts.note + cnti, report, originalRewrite); cnti = RuleNoteBody(cnti) }
        else {
          failures.push({rule: originalRewrite, reason: "重写资源混合分流需要 Quantumult X build 844 或更新版本", critical: true})
          cnti = ""
        }
      } else {
        cnti=""
      }
      if (!cnti && failures.length == failureCount && (/^\[(?:rule|url rewrite|body rewrite|map local|script)\]$/.test(section) || /\sdata-type\s*=|^http-(?:request|response)(?:\s|$)/i.test(noteParts.body))) {
        failures.push({rule: originalRewrite, reason: "未识别到此条目的可靠 Quantumult X 转换语法"})
      }
      if (/\surl(?:-and-header)?\s+jsonjq-(?:request|response)-body\s/i.test(cnti) && version < 845) {
        failures.push({rule: originalRewrite, reason: "jsonjq 需要 Quantumult X build 845 或更新版本", critical: true})
        continue
      }
      if (cnti!="" && cnti.trim()[0]!="[" && cnti.indexOf("RULE-SET")==-1 && !/cronexp\=|type\=cron/.test(cnti.replace(/ /g,""))) { //&& !RuleK.some(RuleCheck)
        if (!(/\;$/.test(cnti))) { // 某些特殊情形 let url = xxx;
        // 原生/转换后的 echo-response 也排除内联 JSON、HTML、远程 URL 和空文件名，保留本地文件引用。
        var echo = cnti.match(/\surl(?:-and-header)?\s+echo-response\s+\S[\s\S]*?\s+echo-response(?:\s+([\s\S]*))?$/i)
        var echoBody = echo ? (echo[1] || "").trim().replace(/^(['"])([\s\S]*)\1$/, "$2") : ""
        if (echo && (!echoBody || /^(?:\{[\s\S]*\}|\[[\s\S]*\]|<[\s\S]*>)$|^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(echoBody))) {
          var echoReason = !echoBody ? "echo-response 缺少本地正文文件名" : /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(echoBody) ? "echo-response 需要本机 Data 目录中的正文文件，不能直接引用 URL/URI" : "echo-response 不接受内联正文，需要本机 Data 目录中的正文文件"
          failures.push({rule: originalRewrite, reason: echoReason, critical: !!echoBody})
          continue
        }
        cnt0.push(RuleNoteJoin(noteParts.note, RewritePatternQuoteFix(cnti))) // 说明仅在正文通过检查后回附
        //$notify(cnti,"已经写入")
      }
      }
    }
  }
  //console.log(cnt0)
  return cnt0
}



// 按节点名排序。关键词分组仍匹配整条配置。
function QXSort(entries, para, useIndex) {
    for (var entry of entries) {
        var name = entry.sortRow ? SortNodeName(entry.sortRow) : entry.name
        entry.sortName = (useIndex ? name.replace(/node_index_prefix\d?/g, "") : name).trim()
    }
    var ascending = (a, b) => a.sortName == b.sortName ? 0 : a.sortName > b.sortName ? 1 : -1
    var descending = (a, b) => ascending(b, a)
    if (para == 1) entries.sort(ascending)
    else if (para == -1) entries.sort(descending)
    else if (para == "x") shuffle(entries)
    else if (para != "0" && para) return Sort_KWD(entries, para, entry => entry.sortRow || entry.row, ascending, descending)
    return PsortGroup.length ? Sort_NodeGroups(entries) : entries
}
// 随机洗牌排序
function shuffle(arr) {
    var input = arr;
    for (var i = input.length - 1; i >= 0; i--) {
        var randomIndex = Math.floor(Math.random() * (i + 1));
        var itemAtIndex = input[randomIndex];
        input[randomIndex] = input[i];
        input[i] = itemAtIndex;
    }
    return input;
}

//根据指定规则排序
// sort-group 只在当前主分组内生效，匹配节点名，不读取服务器地址或密码。
function Sort_NodeGroups(nodes) {
  var buckets = PsortGroup.map(() => []);
  buckets.push([]);
  nodes.forEach(function(node) {
    var tag = node.sortName.toLowerCase();
    var rank = PsortGroup.findIndex(keyword => tag.indexOf(keyword) != -1);
    buckets[rank < 0 ? PsortGroup.length : rank].push(node);
  });
  var output = [];
  buckets.forEach(function(bucket) {
    if (PsortX == 1 || PsortX == -1) {
      var direction = PsortX == -1 ? -1 : 1;
      bucket = bucket.map((node, index) => ({node, index})).sort(function(a, b) {
        return direction * SortNaturalName(a.node.sortName, b.node.sortName) || a.index - b.index;
      }).map(item => item.node);
    }
    output = output.concat(bucket);
  });
  return output;
}

function SortNodeName(node) {
  var tagAt = NodeTagStart(node);
  return tagAt < 0 ? "" : node.slice(node.indexOf("=", tagAt) + 1).trim();
}

// 比较数字片段的长度和值，避免 10 排在 2 前面，也不丢失较长编号的精度。
function SortNaturalName(left, right) {
  var a = left.match(/\d+|\D+/g) || [];
  var b = right.match(/\d+|\D+/g) || [];
  for (var i = 0; i < Math.min(a.length, b.length); i++) {
    var x = a[i], y = b[i];
    if (/^\d+$/.test(x) && /^\d+$/.test(y)) {
      x = x.replace(/^0+(?=\d)/, "");
      y = y.replace(/^0+(?=\d)/, "");
      if (x.length != y.length) return x.length < y.length ? -1 : 1;
    }
    if (x != y) return x < y ? -1 : 1;
  }
  return a.length - b.length;
}

function Sort_KWD(cnt, strs, getRow, ascending, descending) {
  strlist = strs.indexOf("<") != -1 ? strs.split("<"):strs.split(">")
  regj = strlist.map(item => RegExp(item.replace(/%20/g, " "), "i"))
  //dir = PsortX
  dir = strs.indexOf("<") != -1 ? -1:1
  var arr =  new Array(strlist.length+1);   //表格有n行
  for(var i = 0;i < arr.length; i++){
    arr[i] = [];    //每行有列
  }
  for (var i =0; i<cnt.length ; i++) {
    var matched = false
    for (var j=0; j<strlist.length ; j++){
      if(regj[j].test(getRow(cnt[i]))) {
        arr[j].push(cnt[i])
        matched = true
        break
      } 
    }
    if (!matched){
      arr[strlist.length].push(cnt[i]) } // 不匹配项
  }
  //console.log(arr)
  if (PsortGroup.length) arr = arr.map(Sort_NodeGroups)
  else {
    if (PsortX == -1) arr.forEach(item => item.sort(descending))
    if (PsortX == 1) arr.forEach(item => item.sort(ascending))
  }
  return MixArr(arr, dir, ascending, descending)
}

function MixArr(cnt, dir, ascending, descending) {
  var cnt0=[]
  for (i=0; i<cnt.length-1; i++){
    //console.log(dir)
    cnt0 = dir ==1? cnt0.concat(cnt[i]):cnt0.concat(cnt[cnt.length-2-i])
  }
  var remainder = cnt[cnt.length-1]
  if (!PsortGroup.length) remainder.sort(dir == 1 ? ascending : descending)
  cnt0 = dir == 1 ? cnt0.concat(remainder) : remainder.concat(cnt0)
  return cnt0
}


//正则删除节点名内的字符
function DelReg(content) {
    delreg = RegExp(delreg, "gmi")
    content=content.replace(/tag\s*\=\s*/,"tag=")
    cnt0 = content.split("tag=")[0]
    cnt1 = content.split("tag=")[1].split(",")[0]
    cnt2 = content.split("tag=")[1].split(",").length==1 ? "": content.split(cnt1)[1]
    cnt = cnt0 + "tag=" + cnt1.replace(delreg, "")+cnt2
    return cnt
}

//节点重命名
function Rename(str) {
    var server = str;
    var renameEmoji = null;
    var manualNameChange = false;
    if (server.indexOf("tag=") != -1) {
        hd = server.split("tag=")[0] // 非 name 部分
        name = server.split("tag=")[1].split(",")[0].trim() // name 部分
        tail = server.split("tag=")[1].split(",").length <=1 ? "" : server.split("tag=")[1].split(name)[1]
        for (var i = 0; i < Prn.length; i++) {
            var previousName = name;
            var deletionOnly = false;
            nname = Prn[i].split("@")[1] ? decodeURIComponent(Prn[i].split("@")[1]) : Prn[i].split("@")[1];
            oname = Prn[i].split("@")[0] ? decodeURIComponent(Prn[i].split("@")[0]) : Prn[i].split("@")[0];
            if (oname && nname) { //重命名
                var rn = escapeRegExp(oname)
                name = name.replace(new RegExp(rn, "gm"), nname)
            } else if (oname && nname == "") {//前缀
                var nemoji = emoji_del(name)
                if ((Pemoji == 1 || Pemoji == 2) && Prname ) { //判断是否有重复 emoji，有则删除旧有
                    name = oname + nemoji //name.replace(name.split(" ")[0] + " ", name.split(" ")[0] + " " + oname)
                } else { name = oname + name.trim() }
            } else if (nname && oname == "") {//后缀
                name = name.trim() + nname
            } else if (oname && oname.indexOf("☠️") != -1) { //删除特定字符，多字符用.连接
                deletionOnly = true;
                hh = Dot2(oname.slice(0, oname.length - 2)).split(".") //符号.的特殊处理
                for (j = 0; j < hh.length; j++) {
                    var nn = escapeRegExp(ToDot(hh[j]))
                    var del = new RegExp(nn, "gm");
                    name = name.replace(del, "")
                }
            } else if (oname == "" && nname == "") { //仅有@时，删除@符号
                name = name.replace(/@/g, "")
            } else {
                name = name
            }
            // Deleting a fragment (for example [V]☠️) is cleanup, not an
            // explicit replacement name. Only rename records this priority.
            if (PGeoIPName && Prn === Prname && name !== previousName && !deletionOnly) manualNameChange = true;
            // 仅 rename 可覆盖图标；rrname 共用此函数但不启用覆盖。
            if (Prn === Prname && (name !== previousName || (oname && previousName.indexOf(oname) !== -1) || (oname && nname === "")) && (Pemoji == 1 || Pemoji == 2)) {
                var emojiOverride = rename_emoji(name, oname && nname === "" ? oname : nname);
                if (emojiOverride) {
                    name = emojiOverride[0];
                    renameEmoji = emojiOverride[1];
                }
            }
            nserver = hd + "tag=" + name + tail
        }
      // 多条 rename 后再记录最终名称，后续普通文字替换不会丢失覆盖。
      if (renameEmoji && name.indexOf(renameEmoji) !== -1) { RenameEmojiServers[nserver] = renameEmoji; }
      if (manualNameChange) { GeoIPManualNameServers[nserver] = true; }
      return nserver
    } else {
      return server
    }
}

function RenameScript(servers, script) {
    try {
        const tools = Tools();
        const load = new Function("$", script + "\n;return rename;");
        const names = load(tools.rename)(tools.getNodeInfo(servers));
        if (Array.isArray(names) && names.length === servers.length &&
            Array.from(names).every(name => typeof name === "string" && !/[\r\n\x00-\x1f\x7f\u0085\u2028\u2029]/.test(name))) {
            return servers.map((row, i) => row.replace(/(,\s*tag=).*$/, (_, field) => field + names[i]));
        }
        nodeIssues.push("脚本重命名失败" + noticeSeparator + "srename 需为每个节点返回一个名称。");
    } catch (err) {
        nodeIssues.push("脚本重命名失败，请检查 srename 参数。");
    }
    return servers;
}

//删除 emoji 
function emoji_del(str) {
    return str.replace(/[\uD83C][\uDDE6-\uDDFF][\uD83C][\uDDE6-\uDDFF]/g, "").trim();//unescape(escape(str).replace(/\%uD.{3}/g, ''));
}

// 使用 UTF-16 范围匹配常见 Emoji（含国旗、肤色、连接序列和键帽），兼容原脚本运行环境。
function rename_emoji_pattern() {
    var base = "(?:[\\uD83C][\\uDDE6-\\uDDFF][\\uD83C][\\uDDE6-\\uDDFF]|[#*0-9]\\uFE0F?\\u20E3|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u2199\\u21A9\\u21AA\\u2300-\\u23FF\\u25AA\\u25AB\\u25B6\\u25C0\\u25FB-\\u25FE\\u2600-\\u27BF\\u2934\\u2935\\u2B05-\\u2B07\\u2B1B\\u2B1C\\u2B50\\u2B55\\u3030\\u303D\\u3297\\u3299]|\\uD83C[\\uDC04\\uDCCF\\uDD70-\\uDDFF\\uDE00-\\uDFFF]|[\\uD83D\\uD83E][\\uDC00-\\uDFFF])";
    var suffix = "[\\uFE0E\\uFE0F]?(?:\\uD83C[\\uDFFB-\\uDFFF])?";
    return new RegExp(base + suffix + "(?:\\u200D" + base + suffix + ")*", "g");
}

// 只有本条规则明确插入 Emoji 才覆盖；没有指定图标的节点仍自动识别国家。
function rename_emoji(sname, preferred) {
    var matches = (preferred || "").match(rename_emoji_pattern());
    if (!matches) { return null; }
    var icon = matches[matches.length - 1];
    var plainName = sname.replace(rename_emoji_pattern(), "").trim();
    return [icon + " " + plainName, icon];
}

// Only a leading explicit ISO alpha-2 code is replaced. The measured country
// comes from this live update; no inference, cached country or connection field
// is used to rename. Ambiguous words such as AI need a node-type/number context.
function GeoIPCountryName(sname, detectedCountry) {
    var helpers = QXGeoIPHelpers();
    var country = helpers.country(detectedCountry);
    if (!country) return sname;
    var offset = 0, rest = sname, pattern = rename_emoji_pattern(), match;
    while (true) {
        var spaces = /^[ \t]*/.exec(rest)[0].length;
        offset += spaces;
        rest = rest.slice(spaces);
        pattern.lastIndex = 0;
        match = pattern.exec(rest);
        if (!match || match.index !== 0) break;
        offset += match[0].length;
        rest = rest.slice(match[0].length);
    }
    match = /^([A-Z]{2})(?=$|[\s\d._|:\/-])/.exec(rest);
    if (!match || !helpers.country(match[1])) return sname;
    if (/^(?:AI|AM|AS|AT|BE|BY|DO|ID|IN|IS|IT|ME|MY|NO|SO|TO)$/.test(match[1]) &&
        !/^[\s._|:\/-]*(?:PublicNET\b|PrivateNET\b|\d)/i.test(rest.slice(2))) return sname;
    return sname.slice(0, offset) + country + rest.slice(2);
}

// 英文名称按完整单词/短语匹配；支持 Hong Kong、Hong-Kong 和 HongKong，允许紧接数字。
function CountryEmojiNamePattern(keyword) {
    var letters = "A-Za-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u024F";
    var words = keyword.split(/[\s_-]+/).map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    return new RegExp("(^|[^" + letters + "])" + words.join("[\\s_-]*") + "(?=$|[^" + letters + "])", "i");
}

function BuildCountryEmojiRules(table, supplement) {
    var rules = {info: table["🏳️‍🌈"], names: [], codes: Object.create(null), weak: []};
    var order = 0;
    Object.keys(table).forEach(function(rawFlag) {
        if (rawFlag === "🏳️‍🌈") return;
        var flag = rawFlag.replace(/\uFE0F$/, "");
        var seen = Object.create(null);
        table[rawFlag].concat(supplement[rawFlag] || []).forEach(function(value) {
            var keyword = value.trim();
            var normalized = keyword.toLowerCase();
            if (!keyword || seen[normalized]) return;
            seen[normalized] = true;
            var code = keyword.replace(/[\s_-]+$/g, "");
            if (/^[A-Z]{2,3}$/.test(code) || /^(?:HKBN|HINET)$/.test(code)) {
                if (!rules.codes[code]) rules.codes[code] = {flag: flag, order: order};
            } else if (/^[\u3400-\u9FFF]$/.test(keyword)) {
                rules.weak.push({flag: flag, pattern: new RegExp("(^|[^\\u3400-\\u9FFF])" + keyword + "(?=$|[^\\u3400-\\u9FFF])")});
            } else if (/^[\x00-\x7F\u00C0-\u024F]+$/.test(keyword)) {
                var rule = {flag: flag, pattern: CountryEmojiNamePattern(keyword)};
                (normalized === "back" ? rules.weak : rules.names).push(rule);
            } else {
                rules.names.push({flag: flag, keyword: keyword});
            }
        });
        order++;
    });
    return rules;
}

function MatchCountryEmoji(sname, rules) {
    var lowerName = sname.toLowerCase();
    if (rules.info.some(keyword => lowerName.indexOf(keyword.toLowerCase()) !== -1)) return "🏳️‍🌈";
    // 完整地区名/城市名优先，避免短码抢先命中。不同地区之间沿用原地区表顺序。
    for (var i = 0; i < rules.names.length; i++) {
        var named = rules.names[i];
        if (named.pattern ? named.pattern.test(sname) : sname.indexOf(named.keyword) !== -1) return named.flag;
    }
    var words = /[A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u024F]+/g;
    var match, selected = null;
    while ((match = words.exec(sname)) !== null) {
        var word = match[0], upper = word.toUpperCase();
        // 大写代码作为显式标记；小写代码仅在紧接编号时识别，避免英语 is/no/it/us 被当作地区。
        if (word !== upper && !/\d/.test(sname.charAt(words.lastIndex))) continue;
        var coded = rules.codes[upper];
        if (coded && (!selected || coded.order < selected.order)) selected = coded;
    }
    if (selected) return selected.flag;
    for (var j = 0; j < rules.weak.length; j++) {
        if (rules.weak[j].pattern.test(sname)) return rules.weak[j].flag;
    }
    return "🏴‍☠️";
}

// BEGIN QX GEOIP SHARED
// Shared by the parser and local-only GeoIP helpers. Generated copies are built
// by Scripts/build-geoip.cjs. Identity hashes never contain plaintext credentials.
function QXGeoIPHelpers() {
  var CACHE_KEY = 'qx.geoip.country-cache.v1';
  var MAX_AGE = 30 * 24 * 60 * 60;
  var MAX_ENTRIES = 512;
  var codes = 'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET EU FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'.split(' ');
  var countrySet = Object.create(null);
  codes.forEach(function (code) { countrySet[code] = true; });

  function country(value) {
    var code = typeof value === 'string' ? value.toUpperCase() : '';
    return countrySet[code] ? code : '';
  }

  function flag(value, mode) {
    var code = country(value);
    if (!code) return '';
    if (code === 'TW' && Number(mode) === 2) code = 'CN';
    return String.fromCodePoint(127397 + code.charCodeAt(0), 127397 + code.charCodeAt(1));
  }

  // SHA-256 is used for stable local identifiers, not for authentication.
  var initial = [], constants = [], primes = [];
  for (var candidate = 2; primes.length < 64; candidate++) {
    var prime = true;
    for (var pi = 0; pi < primes.length && primes[pi] * primes[pi] <= candidate; pi++) {
      if (candidate % primes[pi] === 0) { prime = false; break; }
    }
    if (!prime) continue;
    primes.push(candidate);
    if (initial.length < 8) initial.push((Math.sqrt(candidate) * 4294967296) | 0);
    constants.push((Math.pow(candidate, 1 / 3) * 4294967296) | 0);
  }

  function rotate(value, count) { return (value >>> count) | (value << (32 - count)); }
  function sha256(text) {
    var bytes = unescape(encodeURIComponent(String(text)));
    var length = bytes.length;
    var words = [];
    for (var bi = 0; bi < length; bi++) words[bi >> 2] = (words[bi >> 2] || 0) | (bytes.charCodeAt(bi) << (24 - (bi % 4) * 8));
    words[length >> 2] = (words[length >> 2] || 0) | (128 << (24 - (length % 4) * 8));
    var end = (((length + 8) >> 6) + 1) * 16;
    words[end - 2] = Math.floor(length / 536870912);
    words[end - 1] = length * 8;
    var hash = initial.slice();
    for (var block = 0; block < end; block += 16) {
      var w = [], a = hash[0], b = hash[1], c = hash[2], d = hash[3];
      var e = hash[4], f = hash[5], g = hash[6], h = hash[7];
      for (var round = 0; round < 64; round++) {
        if (round < 16) w[round] = words[block + round] | 0;
        else {
          var x = w[round - 15], y = w[round - 2];
          w[round] = ((rotate(x, 7) ^ rotate(x, 18) ^ (x >>> 3)) + w[round - 16] +
            (rotate(y, 17) ^ rotate(y, 19) ^ (y >>> 10)) + w[round - 7]) | 0;
        }
        var first = (h + (rotate(e, 6) ^ rotate(e, 11) ^ rotate(e, 25)) +
          ((e & f) ^ (~e & g)) + constants[round] + w[round]) | 0;
        var second = ((rotate(a, 2) ^ rotate(a, 13) ^ rotate(a, 22)) +
          ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + first) | 0;
        d = c; c = b; b = a; a = (first + second) | 0;
      }
      [a, b, c, d, e, f, g, h].forEach(function (value, index) { hash[index] = (hash[index] + value) | 0; });
    }
    return hash.map(function (value) { return ('00000000' + (value >>> 0).toString(16)).slice(-8); }).join('');
  }

  function fields(line) {
    if (typeof line !== 'string' || line.length > 32768 || /[\r\n\x00]/.test(line)) return null;
    var parts = [], start = 0, quote = '', escaped = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line.charAt(i);
      if (escaped) { escaped = false; continue; }
      if (ch === '\\' && quote) { escaped = true; continue; }
      if (quote) { if (ch === quote) quote = ''; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === ',') { parts.push(line.slice(start, i)); start = i + 1; }
    }
    parts.push(line.slice(start));
    if (quote) return null;
    var result = Object.create(null);
    for (var j = 0; j < parts.length; j++) {
      var eq = parts[j].indexOf('=');
      if (eq < 1) continue;
      var key = parts[j].slice(0, eq).trim().toLowerCase();
      var value = parts[j].slice(eq + 1).trim();
      if (/^".*"$/.test(value)) { try { value = JSON.parse(value); } catch (error) { value = value.slice(1, -1); } }
      else if (/^'.*'$/.test(value)) value = value.slice(1, -1);
      if (!Object.prototype.hasOwnProperty.call(result, key)) result[key] = value;
    }
    return { parts: parts, values: result };
  }

  function identity(line) {
    try {
      var parsed = fields(line);
      if (!parsed || !parsed.parts.length) return '';
      var head = parsed.parts[0].match(/^\s*([a-z][a-z0-9-]*)\s*=\s*(.+?)\s*$/i);
      if (!head || !/^(?:shadowsocks|vmess|vless|trojan|http|socks5|anytls|hysteria2|mieru)$/i.test(head[1])) return '';
      var values = parsed.values;
      var endpoint = head[2].toLowerCase().replace(/\.(?=:\d+$)/, '');
      if (!/^(?:\[[0-9a-f:.]+\]|[^\s,:\[\]]+):\d+$/i.test(endpoint)) return '';
      var portAt = endpoint.lastIndexOf(':');
      var port = Number(endpoint.slice(portAt + 1));
      if (port < 1 || port > 65535) return '';
      endpoint = endpoint.slice(0, portAt) + ':' + port;
      var password = values.password || '';
      if (/^(?:vmess|vless)$/i.test(head[1]) && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(password)) password = password.toLowerCase();
      var material = [head[1].toLowerCase(), endpoint, values.username || values.user || '', password];
      // Names, flags, numbering, fast-open and UDP preferences do not identify a node.
      var routeKeys = ['obfs', 'obfs-host', 'obfs-uri', 'tls-host',
        'reality-base64-pubkey', 'reality-hex-shortid'];
      routeKeys.forEach(function (key) {
        var value = values[key] || '';
        if (key === 'obfs' || key === 'obfs-host' || key === 'tls-host') value = value.toLowerCase();
        material.push(key, value);
      });
      return sha256(JSON.stringify(material));
    } catch (error) { return ''; }
  }

  function cache(value, now) {
    try { if (typeof value === 'string') value = JSON.parse(value); } catch (error) { value = null; }
    var result = Object.create(null);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return result;
    var keys = Object.keys(value).filter(function (key) {
      if (!/^[0-9a-f]{64}$/.test(key)) return false;
      var row = value[key];
      return row && country(row.country) && typeof row.checkedAt === 'number' &&
        isFinite(row.checkedAt) && row.checkedAt <= now + 300 && row.checkedAt >= now - MAX_AGE;
    }).sort(function (a, b) { return value[b].checkedAt - value[a].checkedAt; }).slice(0, MAX_ENTRIES);
    keys.forEach(function (key) { result[key] = { country: country(value[key].country), checkedAt: value[key].checkedAt }; });
    return result;
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  return { CACHE_KEY: CACHE_KEY, MAX_AGE: MAX_AGE, MAX_ENTRIES: MAX_ENTRIES, country: country, flag: flag,
    sha256: sha256, identity: identity, cache: cache, escapeHTML: escapeHTML };
}
// END QX GEOIP SHARED

// BEGIN QX GEOIP LIVE SHARED
function QXGeoIPSignature() {
if (QXGeoIPSignature.runtime) return QXGeoIPSignature.runtime;
var module = {exports:{}}, require, self;
!function(i){"use strict";var v=function(r){var t,n=new Float64Array(16);if(r)for(t=0;t<r.length;t++)n[t]=r[t];return n},h=function(){throw new Error("no PRNG")},o=new Uint8Array(16),n=new Uint8Array(32);n[0]=9;var s=v(),u=v([1]),p=v([56129,1]),c=v([30883,4953,19914,30187,55467,16705,2637,112,59544,30585,16505,36039,65139,11119,27886,20995]),y=v([61785,9906,39828,60374,45398,33411,5274,224,53552,61171,33010,6542,64743,22239,55772,9222]),e=v([54554,36645,11616,51542,42930,38181,51040,26924,56412,64982,57905,49316,21502,52590,14035,8553]),a=v([26200,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214]),l=v([41136,18958,6951,50414,58488,44335,6150,12099,55207,15867,153,11085,57099,20417,9344,11139]);function f(r,t,n,e){r[t]=n>>24&255,r[t+1]=n>>16&255,r[t+2]=n>>8&255,r[t+3]=255&n,r[t+4]=e>>24&255,r[t+5]=e>>16&255,r[t+6]=e>>8&255,r[t+7]=255&e}function w(r,t,n,e,o){var i,h=0;for(i=0;i<o;i++)h|=r[t+i]^n[e+i];return(1&h-1>>>8)-1}function b(r,t,n,e){return w(r,t,n,e,16)}function g(r,t,n,e){return w(r,t,n,e,32)}function A(r,t,n,e){!function(r,t,n,e){for(var o,i=255&e[0]|(255&e[1])<<8|(255&e[2])<<16|(255&e[3])<<24,h=255&n[0]|(255&n[1])<<8|(255&n[2])<<16|(255&n[3])<<24,a=255&n[4]|(255&n[5])<<8|(255&n[6])<<16|(255&n[7])<<24,f=255&n[8]|(255&n[9])<<8|(255&n[10])<<16|(255&n[11])<<24,s=255&n[12]|(255&n[13])<<8|(255&n[14])<<16|(255&n[15])<<24,u=255&e[4]|(255&e[5])<<8|(255&e[6])<<16|(255&e[7])<<24,c=255&t[0]|(255&t[1])<<8|(255&t[2])<<16|(255&t[3])<<24,y=255&t[4]|(255&t[5])<<8|(255&t[6])<<16|(255&t[7])<<24,l=255&t[8]|(255&t[9])<<8|(255&t[10])<<16|(255&t[11])<<24,w=255&t[12]|(255&t[13])<<8|(255&t[14])<<16|(255&t[15])<<24,v=255&e[8]|(255&e[9])<<8|(255&e[10])<<16|(255&e[11])<<24,p=255&n[16]|(255&n[17])<<8|(255&n[18])<<16|(255&n[19])<<24,b=255&n[20]|(255&n[21])<<8|(255&n[22])<<16|(255&n[23])<<24,g=255&n[24]|(255&n[25])<<8|(255&n[26])<<16|(255&n[27])<<24,A=255&n[28]|(255&n[29])<<8|(255&n[30])<<16|(255&n[31])<<24,_=255&e[12]|(255&e[13])<<8|(255&e[14])<<16|(255&e[15])<<24,U=i,d=h,E=a,x=f,M=s,m=u,B=c,S=y,k=l,K=w,Y=v,L=p,T=b,z=g,R=A,P=_,N=0;N<20;N+=2)U^=(o=(T^=(o=(k^=(o=(M^=(o=U+T|0)<<7|o>>>25)+U|0)<<9|o>>>23)+M|0)<<13|o>>>19)+k|0)<<18|o>>>14,m^=(o=(d^=(o=(z^=(o=(K^=(o=m+d|0)<<7|o>>>25)+m|0)<<9|o>>>23)+K|0)<<13|o>>>19)+z|0)<<18|o>>>14,Y^=(o=(B^=(o=(E^=(o=(R^=(o=Y+B|0)<<7|o>>>25)+Y|0)<<9|o>>>23)+R|0)<<13|o>>>19)+E|0)<<18|o>>>14,P^=(o=(L^=(o=(S^=(o=(x^=(o=P+L|0)<<7|o>>>25)+P|0)<<9|o>>>23)+x|0)<<13|o>>>19)+S|0)<<18|o>>>14,U^=(o=(x^=(o=(E^=(o=(d^=(o=U+x|0)<<7|o>>>25)+U|0)<<9|o>>>23)+d|0)<<13|o>>>19)+E|0)<<18|o>>>14,m^=(o=(M^=(o=(S^=(o=(B^=(o=m+M|0)<<7|o>>>25)+m|0)<<9|o>>>23)+B|0)<<13|o>>>19)+S|0)<<18|o>>>14,Y^=(o=(K^=(o=(k^=(o=(L^=(o=Y+K|0)<<7|o>>>25)+Y|0)<<9|o>>>23)+L|0)<<13|o>>>19)+k|0)<<18|o>>>14,P^=(o=(R^=(o=(z^=(o=(T^=(o=P+R|0)<<7|o>>>25)+P|0)<<9|o>>>23)+T|0)<<13|o>>>19)+z|0)<<18|o>>>14;U=U+i|0,d=d+h|0,E=E+a|0,x=x+f|0,M=M+s|0,m=m+u|0,B=B+c|0,S=S+y|0,k=k+l|0,K=K+w|0,Y=Y+v|0,L=L+p|0,T=T+b|0,z=z+g|0,R=R+A|0,P=P+_|0,r[0]=U>>>0&255,r[1]=U>>>8&255,r[2]=U>>>16&255,r[3]=U>>>24&255,r[4]=d>>>0&255,r[5]=d>>>8&255,r[6]=d>>>16&255,r[7]=d>>>24&255,r[8]=E>>>0&255,r[9]=E>>>8&255,r[10]=E>>>16&255,r[11]=E>>>24&255,r[12]=x>>>0&255,r[13]=x>>>8&255,r[14]=x>>>16&255,r[15]=x>>>24&255,r[16]=M>>>0&255,r[17]=M>>>8&255,r[18]=M>>>16&255,r[19]=M>>>24&255,r[20]=m>>>0&255,r[21]=m>>>8&255,r[22]=m>>>16&255,r[23]=m>>>24&255,r[24]=B>>>0&255,r[25]=B>>>8&255,r[26]=B>>>16&255,r[27]=B>>>24&255,r[28]=S>>>0&255,r[29]=S>>>8&255,r[30]=S>>>16&255,r[31]=S>>>24&255,r[32]=k>>>0&255,r[33]=k>>>8&255,r[34]=k>>>16&255,r[35]=k>>>24&255,r[36]=K>>>0&255,r[37]=K>>>8&255,r[38]=K>>>16&255,r[39]=K>>>24&255,r[40]=Y>>>0&255,r[41]=Y>>>8&255,r[42]=Y>>>16&255,r[43]=Y>>>24&255,r[44]=L>>>0&255,r[45]=L>>>8&255,r[46]=L>>>16&255,r[47]=L>>>24&255,r[48]=T>>>0&255,r[49]=T>>>8&255,r[50]=T>>>16&255,r[51]=T>>>24&255,r[52]=z>>>0&255,r[53]=z>>>8&255,r[54]=z>>>16&255,r[55]=z>>>24&255,r[56]=R>>>0&255,r[57]=R>>>8&255,r[58]=R>>>16&255,r[59]=R>>>24&255,r[60]=P>>>0&255,r[61]=P>>>8&255,r[62]=P>>>16&255,r[63]=P>>>24&255}(r,t,n,e)}function _(r,t,n,e){!function(r,t,n,e){for(var o,i=255&e[0]|(255&e[1])<<8|(255&e[2])<<16|(255&e[3])<<24,h=255&n[0]|(255&n[1])<<8|(255&n[2])<<16|(255&n[3])<<24,a=255&n[4]|(255&n[5])<<8|(255&n[6])<<16|(255&n[7])<<24,f=255&n[8]|(255&n[9])<<8|(255&n[10])<<16|(255&n[11])<<24,s=255&n[12]|(255&n[13])<<8|(255&n[14])<<16|(255&n[15])<<24,u=255&e[4]|(255&e[5])<<8|(255&e[6])<<16|(255&e[7])<<24,c=255&t[0]|(255&t[1])<<8|(255&t[2])<<16|(255&t[3])<<24,y=255&t[4]|(255&t[5])<<8|(255&t[6])<<16|(255&t[7])<<24,l=255&t[8]|(255&t[9])<<8|(255&t[10])<<16|(255&t[11])<<24,w=255&t[12]|(255&t[13])<<8|(255&t[14])<<16|(255&t[15])<<24,v=255&e[8]|(255&e[9])<<8|(255&e[10])<<16|(255&e[11])<<24,p=255&n[16]|(255&n[17])<<8|(255&n[18])<<16|(255&n[19])<<24,b=255&n[20]|(255&n[21])<<8|(255&n[22])<<16|(255&n[23])<<24,g=255&n[24]|(255&n[25])<<8|(255&n[26])<<16|(255&n[27])<<24,A=255&n[28]|(255&n[29])<<8|(255&n[30])<<16|(255&n[31])<<24,_=255&e[12]|(255&e[13])<<8|(255&e[14])<<16|(255&e[15])<<24,U=0;U<20;U+=2)i^=(o=(b^=(o=(l^=(o=(s^=(o=i+b|0)<<7|o>>>25)+i|0)<<9|o>>>23)+s|0)<<13|o>>>19)+l|0)<<18|o>>>14,u^=(o=(h^=(o=(g^=(o=(w^=(o=u+h|0)<<7|o>>>25)+u|0)<<9|o>>>23)+w|0)<<13|o>>>19)+g|0)<<18|o>>>14,v^=(o=(c^=(o=(a^=(o=(A^=(o=v+c|0)<<7|o>>>25)+v|0)<<9|o>>>23)+A|0)<<13|o>>>19)+a|0)<<18|o>>>14,_^=(o=(p^=(o=(y^=(o=(f^=(o=_+p|0)<<7|o>>>25)+_|0)<<9|o>>>23)+f|0)<<13|o>>>19)+y|0)<<18|o>>>14,i^=(o=(f^=(o=(a^=(o=(h^=(o=i+f|0)<<7|o>>>25)+i|0)<<9|o>>>23)+h|0)<<13|o>>>19)+a|0)<<18|o>>>14,u^=(o=(s^=(o=(y^=(o=(c^=(o=u+s|0)<<7|o>>>25)+u|0)<<9|o>>>23)+c|0)<<13|o>>>19)+y|0)<<18|o>>>14,v^=(o=(w^=(o=(l^=(o=(p^=(o=v+w|0)<<7|o>>>25)+v|0)<<9|o>>>23)+p|0)<<13|o>>>19)+l|0)<<18|o>>>14,_^=(o=(A^=(o=(g^=(o=(b^=(o=_+A|0)<<7|o>>>25)+_|0)<<9|o>>>23)+b|0)<<13|o>>>19)+g|0)<<18|o>>>14;r[0]=i>>>0&255,r[1]=i>>>8&255,r[2]=i>>>16&255,r[3]=i>>>24&255,r[4]=u>>>0&255,r[5]=u>>>8&255,r[6]=u>>>16&255,r[7]=u>>>24&255,r[8]=v>>>0&255,r[9]=v>>>8&255,r[10]=v>>>16&255,r[11]=v>>>24&255,r[12]=_>>>0&255,r[13]=_>>>8&255,r[14]=_>>>16&255,r[15]=_>>>24&255,r[16]=c>>>0&255,r[17]=c>>>8&255,r[18]=c>>>16&255,r[19]=c>>>24&255,r[20]=y>>>0&255,r[21]=y>>>8&255,r[22]=y>>>16&255,r[23]=y>>>24&255,r[24]=l>>>0&255,r[25]=l>>>8&255,r[26]=l>>>16&255,r[27]=l>>>24&255,r[28]=w>>>0&255,r[29]=w>>>8&255,r[30]=w>>>16&255,r[31]=w>>>24&255}(r,t,n,e)}var U=new Uint8Array([101,120,112,97,110,100,32,51,50,45,98,121,116,101,32,107]);function d(r,t,n,e,o,i,h){var a,f,s=new Uint8Array(16),u=new Uint8Array(64);for(f=0;f<16;f++)s[f]=0;for(f=0;f<8;f++)s[f]=i[f];for(;64<=o;){for(A(u,s,h,U),f=0;f<64;f++)r[t+f]=n[e+f]^u[f];for(a=1,f=8;f<16;f++)a=a+(255&s[f])|0,s[f]=255&a,a>>>=8;o-=64,t+=64,e+=64}if(0<o)for(A(u,s,h,U),f=0;f<o;f++)r[t+f]=n[e+f]^u[f];return 0}function E(r,t,n,e,o){var i,h,a=new Uint8Array(16),f=new Uint8Array(64);for(h=0;h<16;h++)a[h]=0;for(h=0;h<8;h++)a[h]=e[h];for(;64<=n;){for(A(f,a,o,U),h=0;h<64;h++)r[t+h]=f[h];for(i=1,h=8;h<16;h++)i=i+(255&a[h])|0,a[h]=255&i,i>>>=8;n-=64,t+=64}if(0<n)for(A(f,a,o,U),h=0;h<n;h++)r[t+h]=f[h];return 0}function x(r,t,n,e,o){var i=new Uint8Array(32);_(i,e,o,U);for(var h=new Uint8Array(8),a=0;a<8;a++)h[a]=e[a+16];return E(r,t,n,h,i)}function M(r,t,n,e,o,i,h){var a=new Uint8Array(32);_(a,i,h,U);for(var f=new Uint8Array(8),s=0;s<8;s++)f[s]=i[s+16];return d(r,t,n,e,o,f,a)}var m=function(r){var t,n,e,o,i,h,a,f;this.buffer=new Uint8Array(16),this.r=new Uint16Array(10),this.h=new Uint16Array(10),this.pad=new Uint16Array(8),this.leftover=0,t=255&r[this.fin=0]|(255&r[1])<<8,this.r[0]=8191&t,n=255&r[2]|(255&r[3])<<8,this.r[1]=8191&(t>>>13|n<<3),e=255&r[4]|(255&r[5])<<8,this.r[2]=7939&(n>>>10|e<<6),o=255&r[6]|(255&r[7])<<8,this.r[3]=8191&(e>>>7|o<<9),i=255&r[8]|(255&r[9])<<8,this.r[4]=255&(o>>>4|i<<12),this.r[5]=i>>>1&8190,h=255&r[10]|(255&r[11])<<8,this.r[6]=8191&(i>>>14|h<<2),a=255&r[12]|(255&r[13])<<8,this.r[7]=8065&(h>>>11|a<<5),f=255&r[14]|(255&r[15])<<8,this.r[8]=8191&(a>>>8|f<<8),this.r[9]=f>>>5&127,this.pad[0]=255&r[16]|(255&r[17])<<8,this.pad[1]=255&r[18]|(255&r[19])<<8,this.pad[2]=255&r[20]|(255&r[21])<<8,this.pad[3]=255&r[22]|(255&r[23])<<8,this.pad[4]=255&r[24]|(255&r[25])<<8,this.pad[5]=255&r[26]|(255&r[27])<<8,this.pad[6]=255&r[28]|(255&r[29])<<8,this.pad[7]=255&r[30]|(255&r[31])<<8};function B(r,t,n,e,o,i){var h=new m(i);return h.update(n,e,o),h.finish(r,t),0}function S(r,t,n,e,o,i){var h=new Uint8Array(16);return B(h,0,n,e,o,i),b(r,t,h,0)}function k(r,t,n,e,o){var i;if(n<32)return-1;for(M(r,0,t,0,n,e,o),B(r,16,r,32,n-32,r),i=0;i<16;i++)r[i]=0;return 0}function K(r,t,n,e,o){var i,h=new Uint8Array(32);if(n<32)return-1;if(x(h,0,32,e,o),0!==S(t,16,t,32,n-32,h))return-1;for(M(r,0,t,0,n,e,o),i=0;i<32;i++)r[i]=0;return 0}function Y(r,t){var n;for(n=0;n<16;n++)r[n]=0|t[n]}function L(r){var t,n,e=1;for(t=0;t<16;t++)n=r[t]+e+65535,e=Math.floor(n/65536),r[t]=n-65536*e;r[0]+=e-1+37*(e-1)}function T(r,t,n){for(var e,o=~(n-1),i=0;i<16;i++)e=o&(r[i]^t[i]),r[i]^=e,t[i]^=e}function z(r,t){var n,e,o,i=v(),h=v();for(n=0;n<16;n++)h[n]=t[n];for(L(h),L(h),L(h),e=0;e<2;e++){for(i[0]=h[0]-65517,n=1;n<15;n++)i[n]=h[n]-65535-(i[n-1]>>16&1),i[n-1]&=65535;i[15]=h[15]-32767-(i[14]>>16&1),o=i[15]>>16&1,i[14]&=65535,T(h,i,1-o)}for(n=0;n<16;n++)r[2*n]=255&h[n],r[2*n+1]=h[n]>>8}function R(r,t){var n=new Uint8Array(32),e=new Uint8Array(32);return z(n,r),z(e,t),g(n,0,e,0)}function P(r){var t=new Uint8Array(32);return z(t,r),1&t[0]}function N(r,t){var n;for(n=0;n<16;n++)r[n]=t[2*n]+(t[2*n+1]<<8);r[15]&=32767}function O(r,t,n){for(var e=0;e<16;e++)r[e]=t[e]+n[e]}function C(r,t,n){for(var e=0;e<16;e++)r[e]=t[e]-n[e]}function F(r,t,n){var e,o,i=0,h=0,a=0,f=0,s=0,u=0,c=0,y=0,l=0,w=0,v=0,p=0,b=0,g=0,A=0,_=0,U=0,d=0,E=0,x=0,M=0,m=0,B=0,S=0,k=0,K=0,Y=0,L=0,T=0,z=0,R=0,P=n[0],N=n[1],O=n[2],C=n[3],F=n[4],I=n[5],Z=n[6],G=n[7],q=n[8],D=n[9],V=n[10],X=n[11],j=n[12],H=n[13],J=n[14],Q=n[15];i+=(e=t[0])*P,h+=e*N,a+=e*O,f+=e*C,s+=e*F,u+=e*I,c+=e*Z,y+=e*G,l+=e*q,w+=e*D,v+=e*V,p+=e*X,b+=e*j,g+=e*H,A+=e*J,_+=e*Q,h+=(e=t[1])*P,a+=e*N,f+=e*O,s+=e*C,u+=e*F,c+=e*I,y+=e*Z,l+=e*G,w+=e*q,v+=e*D,p+=e*V,b+=e*X,g+=e*j,A+=e*H,_+=e*J,U+=e*Q,a+=(e=t[2])*P,f+=e*N,s+=e*O,u+=e*C,c+=e*F,y+=e*I,l+=e*Z,w+=e*G,v+=e*q,p+=e*D,b+=e*V,g+=e*X,A+=e*j,_+=e*H,U+=e*J,d+=e*Q,f+=(e=t[3])*P,s+=e*N,u+=e*O,c+=e*C,y+=e*F,l+=e*I,w+=e*Z,v+=e*G,p+=e*q,b+=e*D,g+=e*V,A+=e*X,_+=e*j,U+=e*H,d+=e*J,E+=e*Q,s+=(e=t[4])*P,u+=e*N,c+=e*O,y+=e*C,l+=e*F,w+=e*I,v+=e*Z,p+=e*G,b+=e*q,g+=e*D,A+=e*V,_+=e*X,U+=e*j,d+=e*H,E+=e*J,x+=e*Q,u+=(e=t[5])*P,c+=e*N,y+=e*O,l+=e*C,w+=e*F,v+=e*I,p+=e*Z,b+=e*G,g+=e*q,A+=e*D,_+=e*V,U+=e*X,d+=e*j,E+=e*H,x+=e*J,M+=e*Q,c+=(e=t[6])*P,y+=e*N,l+=e*O,w+=e*C,v+=e*F,p+=e*I,b+=e*Z,g+=e*G,A+=e*q,_+=e*D,U+=e*V,d+=e*X,E+=e*j,x+=e*H,M+=e*J,m+=e*Q,y+=(e=t[7])*P,l+=e*N,w+=e*O,v+=e*C,p+=e*F,b+=e*I,g+=e*Z,A+=e*G,_+=e*q,U+=e*D,d+=e*V,E+=e*X,x+=e*j,M+=e*H,m+=e*J,B+=e*Q,l+=(e=t[8])*P,w+=e*N,v+=e*O,p+=e*C,b+=e*F,g+=e*I,A+=e*Z,_+=e*G,U+=e*q,d+=e*D,E+=e*V,x+=e*X,M+=e*j,m+=e*H,B+=e*J,S+=e*Q,w+=(e=t[9])*P,v+=e*N,p+=e*O,b+=e*C,g+=e*F,A+=e*I,_+=e*Z,U+=e*G,d+=e*q,E+=e*D,x+=e*V,M+=e*X,m+=e*j,B+=e*H,S+=e*J,k+=e*Q,v+=(e=t[10])*P,p+=e*N,b+=e*O,g+=e*C,A+=e*F,_+=e*I,U+=e*Z,d+=e*G,E+=e*q,x+=e*D,M+=e*V,m+=e*X,B+=e*j,S+=e*H,k+=e*J,K+=e*Q,p+=(e=t[11])*P,b+=e*N,g+=e*O,A+=e*C,_+=e*F,U+=e*I,d+=e*Z,E+=e*G,x+=e*q,M+=e*D,m+=e*V,B+=e*X,S+=e*j,k+=e*H,K+=e*J,Y+=e*Q,b+=(e=t[12])*P,g+=e*N,A+=e*O,_+=e*C,U+=e*F,d+=e*I,E+=e*Z,x+=e*G,M+=e*q,m+=e*D,B+=e*V,S+=e*X,k+=e*j,K+=e*H,Y+=e*J,L+=e*Q,g+=(e=t[13])*P,A+=e*N,_+=e*O,U+=e*C,d+=e*F,E+=e*I,x+=e*Z,M+=e*G,m+=e*q,B+=e*D,S+=e*V,k+=e*X,K+=e*j,Y+=e*H,L+=e*J,T+=e*Q,A+=(e=t[14])*P,_+=e*N,U+=e*O,d+=e*C,E+=e*F,x+=e*I,M+=e*Z,m+=e*G,B+=e*q,S+=e*D,k+=e*V,K+=e*X,Y+=e*j,L+=e*H,T+=e*J,z+=e*Q,_+=(e=t[15])*P,h+=38*(d+=e*O),a+=38*(E+=e*C),f+=38*(x+=e*F),s+=38*(M+=e*I),u+=38*(m+=e*Z),c+=38*(B+=e*G),y+=38*(S+=e*q),l+=38*(k+=e*D),w+=38*(K+=e*V),v+=38*(Y+=e*X),p+=38*(L+=e*j),b+=38*(T+=e*H),g+=38*(z+=e*J),A+=38*(R+=e*Q),i=(e=(i+=38*(U+=e*N))+(o=1)+65535)-65536*(o=Math.floor(e/65536)),h=(e=h+o+65535)-65536*(o=Math.floor(e/65536)),a=(e=a+o+65535)-65536*(o=Math.floor(e/65536)),f=(e=f+o+65535)-65536*(o=Math.floor(e/65536)),s=(e=s+o+65535)-65536*(o=Math.floor(e/65536)),u=(e=u+o+65535)-65536*(o=Math.floor(e/65536)),c=(e=c+o+65535)-65536*(o=Math.floor(e/65536)),y=(e=y+o+65535)-65536*(o=Math.floor(e/65536)),l=(e=l+o+65535)-65536*(o=Math.floor(e/65536)),w=(e=w+o+65535)-65536*(o=Math.floor(e/65536)),v=(e=v+o+65535)-65536*(o=Math.floor(e/65536)),p=(e=p+o+65535)-65536*(o=Math.floor(e/65536)),b=(e=b+o+65535)-65536*(o=Math.floor(e/65536)),g=(e=g+o+65535)-65536*(o=Math.floor(e/65536)),A=(e=A+o+65535)-65536*(o=Math.floor(e/65536)),_=(e=_+o+65535)-65536*(o=Math.floor(e/65536)),i=(e=(i+=o-1+37*(o-1))+(o=1)+65535)-65536*(o=Math.floor(e/65536)),h=(e=h+o+65535)-65536*(o=Math.floor(e/65536)),a=(e=a+o+65535)-65536*(o=Math.floor(e/65536)),f=(e=f+o+65535)-65536*(o=Math.floor(e/65536)),s=(e=s+o+65535)-65536*(o=Math.floor(e/65536)),u=(e=u+o+65535)-65536*(o=Math.floor(e/65536)),c=(e=c+o+65535)-65536*(o=Math.floor(e/65536)),y=(e=y+o+65535)-65536*(o=Math.floor(e/65536)),l=(e=l+o+65535)-65536*(o=Math.floor(e/65536)),w=(e=w+o+65535)-65536*(o=Math.floor(e/65536)),v=(e=v+o+65535)-65536*(o=Math.floor(e/65536)),p=(e=p+o+65535)-65536*(o=Math.floor(e/65536)),b=(e=b+o+65535)-65536*(o=Math.floor(e/65536)),g=(e=g+o+65535)-65536*(o=Math.floor(e/65536)),A=(e=A+o+65535)-65536*(o=Math.floor(e/65536)),_=(e=_+o+65535)-65536*(o=Math.floor(e/65536)),i+=o-1+37*(o-1),r[0]=i,r[1]=h,r[2]=a,r[3]=f,r[4]=s,r[5]=u,r[6]=c,r[7]=y,r[8]=l,r[9]=w,r[10]=v,r[11]=p,r[12]=b,r[13]=g,r[14]=A,r[15]=_}function I(r,t){F(r,t,t)}function Z(r,t){var n,e=v();for(n=0;n<16;n++)e[n]=t[n];for(n=253;0<=n;n--)I(e,e),2!==n&&4!==n&&F(e,e,t);for(n=0;n<16;n++)r[n]=e[n]}function G(r,t){var n,e=v();for(n=0;n<16;n++)e[n]=t[n];for(n=250;0<=n;n--)I(e,e),1!==n&&F(e,e,t);for(n=0;n<16;n++)r[n]=e[n]}function q(r,t,n){var e,o,i=new Uint8Array(32),h=new Float64Array(80),a=v(),f=v(),s=v(),u=v(),c=v(),y=v();for(o=0;o<31;o++)i[o]=t[o];for(i[31]=127&t[31]|64,i[0]&=248,N(h,n),o=0;o<16;o++)f[o]=h[o],u[o]=a[o]=s[o]=0;for(a[0]=u[0]=1,o=254;0<=o;--o)T(a,f,e=i[o>>>3]>>>(7&o)&1),T(s,u,e),O(c,a,s),C(a,a,s),O(s,f,u),C(f,f,u),I(u,c),I(y,a),F(a,s,a),F(s,f,c),O(c,a,s),C(a,a,s),I(f,a),C(s,u,y),F(a,s,p),O(a,a,u),F(s,s,a),F(a,u,y),F(u,f,h),I(f,c),T(a,f,e),T(s,u,e);for(o=0;o<16;o++)h[o+16]=a[o],h[o+32]=s[o],h[o+48]=f[o],h[o+64]=u[o];var l=h.subarray(32),w=h.subarray(16);return Z(l,l),F(w,w,l),z(r,w),0}function D(r,t){return q(r,t,n)}function V(r,t){return h(t,32),D(r,t)}function X(r,t,n){var e=new Uint8Array(32);return q(e,n,t),_(r,o,e,U)}m.prototype.blocks=function(r,t,n){for(var e,o,i,h,a,f,s,u,c,y,l,w,v,p,b,g,A,_,U,d=this.fin?0:2048,E=this.h[0],x=this.h[1],M=this.h[2],m=this.h[3],B=this.h[4],S=this.h[5],k=this.h[6],K=this.h[7],Y=this.h[8],L=this.h[9],T=this.r[0],z=this.r[1],R=this.r[2],P=this.r[3],N=this.r[4],O=this.r[5],C=this.r[6],F=this.r[7],I=this.r[8],Z=this.r[9];16<=n;)y=c=0,y+=(E+=8191&(e=255&r[t+0]|(255&r[t+1])<<8))*T,y+=(x+=8191&(e>>>13|(o=255&r[t+2]|(255&r[t+3])<<8)<<3))*(5*Z),y+=(M+=8191&(o>>>10|(i=255&r[t+4]|(255&r[t+5])<<8)<<6))*(5*I),y+=(m+=8191&(i>>>7|(h=255&r[t+6]|(255&r[t+7])<<8)<<9))*(5*F),c=(y+=(B+=8191&(h>>>4|(a=255&r[t+8]|(255&r[t+9])<<8)<<12))*(5*C))>>>13,y&=8191,y+=(S+=a>>>1&8191)*(5*O),y+=(k+=8191&(a>>>14|(f=255&r[t+10]|(255&r[t+11])<<8)<<2))*(5*N),y+=(K+=8191&(f>>>11|(s=255&r[t+12]|(255&r[t+13])<<8)<<5))*(5*P),y+=(Y+=8191&(s>>>8|(u=255&r[t+14]|(255&r[t+15])<<8)<<8))*(5*R),l=c+=(y+=(L+=u>>>5|d)*(5*z))>>>13,l+=E*z,l+=x*T,l+=M*(5*Z),l+=m*(5*I),c=(l+=B*(5*F))>>>13,l&=8191,l+=S*(5*C),l+=k*(5*O),l+=K*(5*N),l+=Y*(5*P),c+=(l+=L*(5*R))>>>13,l&=8191,w=c,w+=E*R,w+=x*z,w+=M*T,w+=m*(5*Z),c=(w+=B*(5*I))>>>13,w&=8191,w+=S*(5*F),w+=k*(5*C),w+=K*(5*O),w+=Y*(5*N),v=c+=(w+=L*(5*P))>>>13,v+=E*P,v+=x*R,v+=M*z,v+=m*T,c=(v+=B*(5*Z))>>>13,v&=8191,v+=S*(5*I),v+=k*(5*F),v+=K*(5*C),v+=Y*(5*O),p=c+=(v+=L*(5*N))>>>13,p+=E*N,p+=x*P,p+=M*R,p+=m*z,c=(p+=B*T)>>>13,p&=8191,p+=S*(5*Z),p+=k*(5*I),p+=K*(5*F),p+=Y*(5*C),b=c+=(p+=L*(5*O))>>>13,b+=E*O,b+=x*N,b+=M*P,b+=m*R,c=(b+=B*z)>>>13,b&=8191,b+=S*T,b+=k*(5*Z),b+=K*(5*I),b+=Y*(5*F),g=c+=(b+=L*(5*C))>>>13,g+=E*C,g+=x*O,g+=M*N,g+=m*P,c=(g+=B*R)>>>13,g&=8191,g+=S*z,g+=k*T,g+=K*(5*Z),g+=Y*(5*I),A=c+=(g+=L*(5*F))>>>13,A+=E*F,A+=x*C,A+=M*O,A+=m*N,c=(A+=B*P)>>>13,A&=8191,A+=S*R,A+=k*z,A+=K*T,A+=Y*(5*Z),_=c+=(A+=L*(5*I))>>>13,_+=E*I,_+=x*F,_+=M*C,_+=m*O,c=(_+=B*N)>>>13,_&=8191,_+=S*P,_+=k*R,_+=K*z,_+=Y*T,U=c+=(_+=L*(5*Z))>>>13,U+=E*Z,U+=x*I,U+=M*F,U+=m*C,c=(U+=B*O)>>>13,U&=8191,U+=S*N,U+=k*P,U+=K*R,U+=Y*z,E=y=8191&(c=(c=((c+=(U+=L*T)>>>13)<<2)+c|0)+(y&=8191)|0),x=l+=c>>>=13,M=w&=8191,m=v&=8191,B=p&=8191,S=b&=8191,k=g&=8191,K=A&=8191,Y=_&=8191,L=U&=8191,t+=16,n-=16;this.h[0]=E,this.h[1]=x,this.h[2]=M,this.h[3]=m,this.h[4]=B,this.h[5]=S,this.h[6]=k,this.h[7]=K,this.h[8]=Y,this.h[9]=L},m.prototype.finish=function(r,t){var n,e,o,i,h=new Uint16Array(10);if(this.leftover){for(i=this.leftover,this.buffer[i++]=1;i<16;i++)this.buffer[i]=0;this.fin=1,this.blocks(this.buffer,0,16)}for(n=this.h[1]>>>13,this.h[1]&=8191,i=2;i<10;i++)this.h[i]+=n,n=this.h[i]>>>13,this.h[i]&=8191;for(this.h[0]+=5*n,n=this.h[0]>>>13,this.h[0]&=8191,this.h[1]+=n,n=this.h[1]>>>13,this.h[1]&=8191,this.h[2]+=n,h[0]=this.h[0]+5,n=h[0]>>>13,h[0]&=8191,i=1;i<10;i++)h[i]=this.h[i]+n,n=h[i]>>>13,h[i]&=8191;for(h[9]-=8192,e=(1^n)-1,i=0;i<10;i++)h[i]&=e;for(e=~e,i=0;i<10;i++)this.h[i]=this.h[i]&e|h[i];for(this.h[0]=65535&(this.h[0]|this.h[1]<<13),this.h[1]=65535&(this.h[1]>>>3|this.h[2]<<10),this.h[2]=65535&(this.h[2]>>>6|this.h[3]<<7),this.h[3]=65535&(this.h[3]>>>9|this.h[4]<<4),this.h[4]=65535&(this.h[4]>>>12|this.h[5]<<1|this.h[6]<<14),this.h[5]=65535&(this.h[6]>>>2|this.h[7]<<11),this.h[6]=65535&(this.h[7]>>>5|this.h[8]<<8),this.h[7]=65535&(this.h[8]>>>8|this.h[9]<<5),o=this.h[0]+this.pad[0],this.h[0]=65535&o,i=1;i<8;i++)o=(this.h[i]+this.pad[i]|0)+(o>>>16)|0,this.h[i]=65535&o;r[t+0]=this.h[0]>>>0&255,r[t+1]=this.h[0]>>>8&255,r[t+2]=this.h[1]>>>0&255,r[t+3]=this.h[1]>>>8&255,r[t+4]=this.h[2]>>>0&255,r[t+5]=this.h[2]>>>8&255,r[t+6]=this.h[3]>>>0&255,r[t+7]=this.h[3]>>>8&255,r[t+8]=this.h[4]>>>0&255,r[t+9]=this.h[4]>>>8&255,r[t+10]=this.h[5]>>>0&255,r[t+11]=this.h[5]>>>8&255,r[t+12]=this.h[6]>>>0&255,r[t+13]=this.h[6]>>>8&255,r[t+14]=this.h[7]>>>0&255,r[t+15]=this.h[7]>>>8&255},m.prototype.update=function(r,t,n){var e,o;if(this.leftover){for(n<(o=16-this.leftover)&&(o=n),e=0;e<o;e++)this.buffer[this.leftover+e]=r[t+e];if(n-=o,t+=o,this.leftover+=o,this.leftover<16)return;this.blocks(this.buffer,0,16),this.leftover=0}if(16<=n&&(o=n-n%16,this.blocks(r,t,o),t+=o,n-=o),n){for(e=0;e<n;e++)this.buffer[this.leftover+e]=r[t+e];this.leftover+=n}};var j=k,H=K;var J=[1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591];function Q(r,t,n,e){for(var o,i,h,a,f,s,u,c,y,l,w,v,p,b,g,A,_,U,d,E,x,M,m,B,S=new Int32Array(16),k=new Int32Array(16),K=r[0],Y=r[1],L=r[2],T=r[3],z=r[4],R=r[5],P=r[6],N=r[7],O=t[0],C=t[1],F=t[2],I=t[3],Z=t[4],G=t[5],q=t[6],D=t[7],V=0;128<=e;){for(_=0;_<16;_++)U=8*_+V,S[_]=n[U+0]<<24|n[U+1]<<16|n[U+2]<<8|n[U+3],k[_]=n[U+4]<<24|n[U+5]<<16|n[U+6]<<8|n[U+7];for(_=0;_<80;_++)if(o=Y,i=L,h=T,c=C,y=F,l=I,x=65535&(E=D),M=E>>>16,m=65535&(d=N),B=d>>>16,x+=65535&(E=((w=Z)>>>14|(a=z)<<18)^(Z>>>18|z<<14)^(z>>>9|Z<<23)),M+=E>>>16,m+=65535&(d=(z>>>14|Z<<18)^(z>>>18|Z<<14)^(Z>>>9|z<<23)),B+=d>>>16,x+=65535&(E=Z&(v=G)^~Z&(p=q)),M+=E>>>16,m+=65535&(d=z&(f=R)^~z&(s=P)),B+=d>>>16,d=J[2*_],x+=65535&(E=J[2*_+1]),M+=E>>>16,m+=65535&d,B+=d>>>16,d=S[_%16],M+=(E=k[_%16])>>>16,m+=65535&d,B+=d>>>16,m+=(M+=(x+=65535&E)>>>16)>>>16,x=65535&(E=A=65535&x|M<<16),M=E>>>16,m=65535&(d=g=65535&m|(B+=m>>>16)<<16),B=d>>>16,x+=65535&(E=(O>>>28|K<<4)^(K>>>2|O<<30)^(K>>>7|O<<25)),M+=E>>>16,m+=65535&(d=(K>>>28|O<<4)^(O>>>2|K<<30)^(O>>>7|K<<25)),B+=d>>>16,M+=(E=O&C^O&F^C&F)>>>16,m+=65535&(d=K&Y^K&L^Y&L),B+=d>>>16,u=65535&(m+=(M+=(x+=65535&E)>>>16)>>>16)|(B+=m>>>16)<<16,b=65535&x|M<<16,x=65535&(E=l),M=E>>>16,m=65535&(d=h),B=d>>>16,M+=(E=A)>>>16,m+=65535&(d=g),B+=d>>>16,Y=K,L=o,T=i,z=h=65535&(m+=(M+=(x+=65535&E)>>>16)>>>16)|(B+=m>>>16)<<16,R=a,P=f,N=s,K=u,C=O,F=c,I=y,Z=l=65535&x|M<<16,G=w,q=v,D=p,O=b,_%16==15)for(U=0;U<16;U++)d=S[U],x=65535&(E=k[U]),M=E>>>16,m=65535&d,B=d>>>16,d=S[(U+9)%16],x+=65535&(E=k[(U+9)%16]),M+=E>>>16,m+=65535&d,B+=d>>>16,g=S[(U+1)%16],x+=65535&(E=((A=k[(U+1)%16])>>>1|g<<31)^(A>>>8|g<<24)^(A>>>7|g<<25)),M+=E>>>16,m+=65535&(d=(g>>>1|A<<31)^(g>>>8|A<<24)^g>>>7),B+=d>>>16,g=S[(U+14)%16],M+=(E=((A=k[(U+14)%16])>>>19|g<<13)^(g>>>29|A<<3)^(A>>>6|g<<26))>>>16,m+=65535&(d=(g>>>19|A<<13)^(A>>>29|g<<3)^g>>>6),B+=d>>>16,B+=(m+=(M+=(x+=65535&E)>>>16)>>>16)>>>16,S[U]=65535&m|B<<16,k[U]=65535&x|M<<16;x=65535&(E=O),M=E>>>16,m=65535&(d=K),B=d>>>16,d=r[0],M+=(E=t[0])>>>16,m+=65535&d,B+=d>>>16,B+=(m+=(M+=(x+=65535&E)>>>16)>>>16)>>>16,r[0]=K=65535&m|B<<16,t[0]=O=65535&x|M<<16,x=65535&(E=C),M=E>>>16,m=65535&(d=Y),B=d>>>16,d=r[1],M+=(E=t[1])>>>16,m+=65535&d,B+=d>>>16,B+=(m+=(M+=(x+=65535&E)>>>16)>>>16)>>>16,r[1]=Y=65535&m|B<<16,t[1]=C=65535&x|M<<16,x=65535&(E=F),M=E>>>16,m=65535&(d=L),B=d>>>16,d=r[2],M+=(E=t[2])>>>16,m+=65535&d,B+=d>>>16,B+=(m+=(M+=(x+=65535&E)>>>16)>>>16)>>>16,r[2]=L=65535&m|B<<16,t[2]=F=65535&x|M<<16,x=65535&(E=I),M=E>>>16,m=65535&(d=T),B=d>>>16,d=r[3],M+=(E=t[3])>>>16,m+=65535&d,B+=d>>>16,B+=(m+=(M+=(x+=65535&E)>>>16)>>>16)>>>16,r[3]=T=65535&m|B<<16,t[3]=I=65535&x|M<<16,x=65535&(E=Z),M=E>>>16,m=65535&(d=z),B=d>>>16,d=r[4],M+=(E=t[4])>>>16,m+=65535&d,B+=d>>>16,B+=(m+=(M+=(x+=65535&E)>>>16)>>>16)>>>16,r[4]=z=65535&m|B<<16,t[4]=Z=65535&x|M<<16,x=65535&(E=G),M=E>>>16,m=65535&(d=R),B=d>>>16,d=r[5],M+=(E=t[5])>>>16,m+=65535&d,B+=d>>>16,B+=(m+=(M+=(x+=65535&E)>>>16)>>>16)>>>16,r[5]=R=65535&m|B<<16,t[5]=G=65535&x|M<<16,x=65535&(E=q),M=E>>>16,m=65535&(d=P),B=d>>>16,d=r[6],M+=(E=t[6])>>>16,m+=65535&d,B+=d>>>16,B+=(m+=(M+=(x+=65535&E)>>>16)>>>16)>>>16,r[6]=P=65535&m|B<<16,t[6]=q=65535&x|M<<16,x=65535&(E=D),M=E>>>16,m=65535&(d=N),B=d>>>16,d=r[7],M+=(E=t[7])>>>16,m+=65535&d,B+=d>>>16,B+=(m+=(M+=(x+=65535&E)>>>16)>>>16)>>>16,r[7]=N=65535&m|B<<16,t[7]=D=65535&x|M<<16,V+=128,e-=128}return e}function W(r,t,n){var e,o=new Int32Array(8),i=new Int32Array(8),h=new Uint8Array(256),a=n;for(o[0]=1779033703,o[1]=3144134277,o[2]=1013904242,o[3]=2773480762,o[4]=1359893119,o[5]=2600822924,o[6]=528734635,o[7]=1541459225,i[0]=4089235720,i[1]=2227873595,i[2]=4271175723,i[3]=1595750129,i[4]=2917565137,i[5]=725511199,i[6]=4215389547,i[7]=327033209,Q(o,i,t,n),n%=128,e=0;e<n;e++)h[e]=t[a-n+e];for(h[n]=128,h[(n=256-128*(n<112?1:0))-9]=0,f(h,n-8,a/536870912|0,a<<3),Q(o,i,h,n),e=0;e<8;e++)f(r,8*e,o[e],i[e]);return 0}function $(r,t){var n=v(),e=v(),o=v(),i=v(),h=v(),a=v(),f=v(),s=v(),u=v();C(n,r[1],r[0]),C(u,t[1],t[0]),F(n,n,u),O(e,r[0],r[1]),O(u,t[0],t[1]),F(e,e,u),F(o,r[3],t[3]),F(o,o,y),F(i,r[2],t[2]),O(i,i,i),C(h,e,n),C(a,i,o),O(f,i,o),O(s,e,n),F(r[0],h,a),F(r[1],s,f),F(r[2],f,a),F(r[3],h,s)}function rr(r,t,n){var e;for(e=0;e<4;e++)T(r[e],t[e],n)}function tr(r,t){var n=v(),e=v(),o=v();Z(o,t[2]),F(n,t[0],o),F(e,t[1],o),z(r,e),r[31]^=P(n)<<7}function nr(r,t,n){var e,o;for(Y(r[0],s),Y(r[1],u),Y(r[2],u),Y(r[3],s),o=255;0<=o;--o)rr(r,t,e=n[o/8|0]>>(7&o)&1),$(t,r),$(r,r),rr(r,t,e)}function er(r,t){var n=[v(),v(),v(),v()];Y(n[0],e),Y(n[1],a),Y(n[2],u),F(n[3],e,a),nr(r,n,t)}function or(r,t,n){var e,o=new Uint8Array(64),i=[v(),v(),v(),v()];for(n||h(t,32),W(o,t,32),o[0]&=248,o[31]&=127,o[31]|=64,er(i,o),tr(r,i),e=0;e<32;e++)t[e+32]=r[e];return 0}var ir=new Float64Array([237,211,245,92,26,99,18,88,214,156,247,162,222,249,222,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,16]);function hr(r,t){var n,e,o,i;for(e=63;32<=e;--e){for(n=0,o=e-32,i=e-12;o<i;++o)t[o]+=n-16*t[e]*ir[o-(e-32)],n=Math.floor((t[o]+128)/256),t[o]-=256*n;t[o]+=n,t[e]=0}for(o=n=0;o<32;o++)t[o]+=n-(t[31]>>4)*ir[o],n=t[o]>>8,t[o]&=255;for(o=0;o<32;o++)t[o]-=n*ir[o];for(e=0;e<32;e++)t[e+1]+=t[e]>>8,r[e]=255&t[e]}function ar(r){var t,n=new Float64Array(64);for(t=0;t<64;t++)n[t]=r[t];for(t=0;t<64;t++)r[t]=0;hr(r,n)}function fr(r,t,n,e){var o,i,h=new Uint8Array(64),a=new Uint8Array(64),f=new Uint8Array(64),s=new Float64Array(64),u=[v(),v(),v(),v()];W(h,e,32),h[0]&=248,h[31]&=127,h[31]|=64;var c=n+64;for(o=0;o<n;o++)r[64+o]=t[o];for(o=0;o<32;o++)r[32+o]=h[32+o];for(W(f,r.subarray(32),n+32),ar(f),er(u,f),tr(r,u),o=32;o<64;o++)r[o]=e[o];for(W(a,r,n+64),ar(a),o=0;o<64;o++)s[o]=0;for(o=0;o<32;o++)s[o]=f[o];for(o=0;o<32;o++)for(i=0;i<32;i++)s[o+i]+=a[o]*h[i];return hr(r.subarray(32),s),c}function sr(r,t,n,e){var o,i=new Uint8Array(32),h=new Uint8Array(64),a=[v(),v(),v(),v()],f=[v(),v(),v(),v()];if(n<64)return-1;if(function(r,t){var n=v(),e=v(),o=v(),i=v(),h=v(),a=v(),f=v();if(Y(r[2],u),N(r[1],t),I(o,r[1]),F(i,o,c),C(o,o,r[2]),O(i,r[2],i),I(h,i),I(a,h),F(f,a,h),F(n,f,o),F(n,n,i),G(n,n),F(n,n,o),F(n,n,i),F(n,n,i),F(r[0],n,i),I(e,r[0]),F(e,e,i),R(e,o)&&F(r[0],r[0],l),I(e,r[0]),F(e,e,i),R(e,o))return 1;P(r[0])===t[31]>>7&&C(r[0],s,r[0]),F(r[3],r[0],r[1])}(f,e))return-1;for(o=0;o<n;o++)r[o]=t[o];for(o=0;o<32;o++)r[o+32]=e[o];if(W(h,r,n),ar(h),nr(a,f,h),er(f,t.subarray(32)),$(a,f),tr(i,a),n-=64,g(t,0,i,0)){for(o=0;o<n;o++)r[o]=0;return-1}for(o=0;o<n;o++)r[o]=t[o+64];return n}function ur(r,t){if(32!==r.length)throw new Error("bad key size");if(24!==t.length)throw new Error("bad nonce size")}function cr(){for(var r=0;r<arguments.length;r++)if(!(arguments[r]instanceof Uint8Array))throw new TypeError("unexpected type, use Uint8Array")}function yr(r){for(var t=0;t<r.length;t++)r[t]=0}i.lowlevel={crypto_core_hsalsa20:_,crypto_stream_xor:M,crypto_stream:x,crypto_stream_salsa20_xor:d,crypto_stream_salsa20:E,crypto_onetimeauth:B,crypto_onetimeauth_verify:S,crypto_verify_16:b,crypto_verify_32:g,crypto_secretbox:k,crypto_secretbox_open:K,crypto_scalarmult:q,crypto_scalarmult_base:D,crypto_box_beforenm:X,crypto_box_afternm:j,crypto_box:function(r,t,n,e,o,i){var h=new Uint8Array(32);return X(h,o,i),j(r,t,n,e,h)},crypto_box_open:function(r,t,n,e,o,i){var h=new Uint8Array(32);return X(h,o,i),H(r,t,n,e,h)},crypto_box_keypair:V,crypto_hash:W,crypto_sign:fr,crypto_sign_keypair:or,crypto_sign_open:sr,crypto_secretbox_KEYBYTES:32,crypto_secretbox_NONCEBYTES:24,crypto_secretbox_ZEROBYTES:32,crypto_secretbox_BOXZEROBYTES:16,crypto_scalarmult_BYTES:32,crypto_scalarmult_SCALARBYTES:32,crypto_box_PUBLICKEYBYTES:32,crypto_box_SECRETKEYBYTES:32,crypto_box_BEFORENMBYTES:32,crypto_box_NONCEBYTES:24,crypto_box_ZEROBYTES:32,crypto_box_BOXZEROBYTES:16,crypto_sign_BYTES:64,crypto_sign_PUBLICKEYBYTES:32,crypto_sign_SECRETKEYBYTES:64,crypto_sign_SEEDBYTES:32,crypto_hash_BYTES:64,gf:v,D:c,L:ir,pack25519:z,unpack25519:N,M:F,A:O,S:I,Z:C,pow2523:G,add:$,set25519:Y,modL:hr,scalarmult:nr,scalarbase:er},i.randomBytes=function(r){var t=new Uint8Array(r);return h(t,r),t},i.secretbox=function(r,t,n){cr(r,t,n),ur(n,t);for(var e=new Uint8Array(32+r.length),o=new Uint8Array(e.length),i=0;i<r.length;i++)e[i+32]=r[i];return k(o,e,e.length,t,n),o.subarray(16)},i.secretbox.open=function(r,t,n){cr(r,t,n),ur(n,t);for(var e=new Uint8Array(16+r.length),o=new Uint8Array(e.length),i=0;i<r.length;i++)e[i+16]=r[i];return e.length<32||0!==K(o,e,e.length,t,n)?null:o.subarray(32)},i.secretbox.keyLength=32,i.secretbox.nonceLength=24,i.secretbox.overheadLength=16,i.scalarMult=function(r,t){if(cr(r,t),32!==r.length)throw new Error("bad n size");if(32!==t.length)throw new Error("bad p size");var n=new Uint8Array(32);return q(n,r,t),n},i.scalarMult.base=function(r){if(cr(r),32!==r.length)throw new Error("bad n size");var t=new Uint8Array(32);return D(t,r),t},i.scalarMult.scalarLength=32,i.scalarMult.groupElementLength=32,i.box=function(r,t,n,e){var o=i.box.before(n,e);return i.secretbox(r,t,o)},i.box.before=function(r,t){cr(r,t),function(r,t){if(32!==r.length)throw new Error("bad public key size");if(32!==t.length)throw new Error("bad secret key size")}(r,t);var n=new Uint8Array(32);return X(n,r,t),n},i.box.after=i.secretbox,i.box.open=function(r,t,n,e){var o=i.box.before(n,e);return i.secretbox.open(r,t,o)},i.box.open.after=i.secretbox.open,i.box.keyPair=function(){var r=new Uint8Array(32),t=new Uint8Array(32);return V(r,t),{publicKey:r,secretKey:t}},i.box.keyPair.fromSecretKey=function(r){if(cr(r),32!==r.length)throw new Error("bad secret key size");var t=new Uint8Array(32);return D(t,r),{publicKey:t,secretKey:new Uint8Array(r)}},i.box.publicKeyLength=32,i.box.secretKeyLength=32,i.box.sharedKeyLength=32,i.box.nonceLength=24,i.box.overheadLength=i.secretbox.overheadLength,i.sign=function(r,t){if(cr(r,t),64!==t.length)throw new Error("bad secret key size");var n=new Uint8Array(64+r.length);return fr(n,r,r.length,t),n},i.sign.open=function(r,t){if(cr(r,t),32!==t.length)throw new Error("bad public key size");var n=new Uint8Array(r.length),e=sr(n,r,r.length,t);if(e<0)return null;for(var o=new Uint8Array(e),i=0;i<o.length;i++)o[i]=n[i];return o},i.sign.detached=function(r,t){for(var n=i.sign(r,t),e=new Uint8Array(64),o=0;o<e.length;o++)e[o]=n[o];return e},i.sign.detached.verify=function(r,t,n){if(cr(r,t,n),64!==t.length)throw new Error("bad signature size");if(32!==n.length)throw new Error("bad public key size");var e,o=new Uint8Array(64+r.length),i=new Uint8Array(64+r.length);for(e=0;e<64;e++)o[e]=t[e];for(e=0;e<r.length;e++)o[e+64]=r[e];return 0<=sr(i,o,o.length,n)},i.sign.keyPair=function(){var r=new Uint8Array(32),t=new Uint8Array(64);return or(r,t),{publicKey:r,secretKey:t}},i.sign.keyPair.fromSecretKey=function(r){if(cr(r),64!==r.length)throw new Error("bad secret key size");for(var t=new Uint8Array(32),n=0;n<t.length;n++)t[n]=r[32+n];return{publicKey:t,secretKey:new Uint8Array(r)}},i.sign.keyPair.fromSeed=function(r){if(cr(r),32!==r.length)throw new Error("bad seed size");for(var t=new Uint8Array(32),n=new Uint8Array(64),e=0;e<32;e++)n[e]=r[e];return or(t,n,!0),{publicKey:t,secretKey:n}},i.sign.publicKeyLength=32,i.sign.secretKeyLength=64,i.sign.seedLength=32,i.sign.signatureLength=64,i.hash=function(r){cr(r);var t=new Uint8Array(64);return W(t,r,r.length),t},i.hash.hashLength=64,i.verify=function(r,t){return cr(r,t),0!==r.length&&0!==t.length&&(r.length===t.length&&0===w(r,0,t,0,r.length))},i.setPRNG=function(r){h=r},function(){var o="undefined"!=typeof self?self.crypto||self.msCrypto:null;if(o&&o.getRandomValues){i.setPRNG(function(r,t){var n,e=new Uint8Array(t);for(n=0;n<t;n+=65536)o.getRandomValues(e.subarray(n,n+Math.min(t-n,65536)));for(n=0;n<t;n++)r[n]=e[n];yr(e)})}else"undefined"!=typeof require&&(o=require("crypto"))&&o.randomBytes&&i.setPRNG(function(r,t){var n,e=o.randomBytes(t);for(n=0;n<t;n++)r[n]=e[n];yr(e)})}()}("undefined"!=typeof module&&module.exports?module.exports:self.nacl=self.nacl||{});
return (QXGeoIPSignature.runtime = module.exports);
}

// Local subscription-update protocol. Only the rewrite holds the signing seed.
// The parser contains the public key and never sends URL fragments upstream.
function QXGeoIPLive() {
  var helpers = QXGeoIPHelpers();
  var PUBLIC_KEY = '642f1fa42500b7e3a2a161df1efd78e88d2f80f701cef6d86e5889a2c26a6f95';
  var PREFIX = 'QXGeoIP/2 ';
  var MAX_BODY = 8 * 1024 * 1024;
  var alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  function bytes(text) {
    var value = unescape(encodeURIComponent(text)), result = new Uint8Array(value.length);
    for (var i = 0; i < value.length; i++) result[i] = value.charCodeAt(i);
    return result;
  }
  function text(value) {
    var result = '';
    for (var i = 0; i < value.length; i += 4096) result += String.fromCharCode.apply(null, value.subarray(i, i + 4096));
    return decodeURIComponent(escape(result));
  }
  function encode(value) {
    var result = '';
    for (var i = 0; i < value.length; i += 3) {
      var n = (value[i] << 16) | ((value[i + 1] || 0) << 8) | (value[i + 2] || 0);
      result += alphabet[(n >>> 18) & 63] + alphabet[(n >>> 12) & 63];
      if (i + 1 < value.length) result += alphabet[(n >>> 6) & 63];
      if (i + 2 < value.length) result += alphabet[n & 63];
    }
    return result;
  }
  function decode(value) {
    if (typeof value !== 'string' || !/^[A-Za-z0-9_-]*$/.test(value) || value.length % 4 === 1) throw Error('encoding');
    var result = new Uint8Array(Math.floor(value.length * 3 / 4)), bits = 0, n = 0, at = 0;
    for (var i = 0; i < value.length; i++) {
      n = (n << 6) | alphabet.indexOf(value.charAt(i)); bits += 6;
      if (bits >= 8) { bits -= 8; result[at++] = (n >>> bits) & 255; }
    }
    if (bits && (n & ((1 << bits) - 1))) throw Error('encoding');
    return result;
  }
  function fromHex(value) {
    if (typeof value !== 'string' || !/^[0-9a-f]{64}$/i.test(value)) throw Error('key');
    var result = new Uint8Array(32);
    for (var i = 0; i < 32; i++) result[i] = parseInt(value.slice(i * 2, i * 2 + 2), 16);
    return result;
  }
  function hex(value) { return Array.prototype.map.call(value, function (n) { return ('0' + n.toString(16)).slice(-2); }).join(''); }
  function seedBytes(value) {
    if (typeof value === 'string' && /^[0-9a-f]{64}$/i.test(value)) return fromHex(value);
    if (typeof value !== 'string' || value.length !== 43) throw Error('key');
    var result = decode(value);
    if (result.length !== 32) throw Error('key');
    return result;
  }
  function compactSeed(value) { return encode(seedBytes(value)); }
  function source(url) { return helpers.sha256(String(url).split('#')[0]); }
  function fragment(url) { var at = String(url).indexOf('#'); return at < 0 ? '' : String(url).slice(at + 1); }
  function stringify(value) { return encode(bytes(JSON.stringify(value))); }
  function parse(value) { return JSON.parse(text(decode(value))); }
  function privateKey(seed) {
    var pair = QXGeoIPSignature().sign.keyPair.fromSeed(seedBytes(seed));
    if (hex(pair.publicKey) !== PUBLIC_KEY) throw Error('key');
    return pair.secretKey;
  }
  function seal(payload, seed) {
    var message = stringify(payload);
    if (message.length > MAX_BODY * 1.5) throw Error('size');
    return JSON.stringify({ qx_geoip_live: 2, payload: message,
      signature: encode(QXGeoIPSignature().sign.detached(bytes(message), privateKey(seed))) });
  }
  function open(body, url, now) {
    if (typeof body !== 'string' || body.length > MAX_BODY * 2) throw Error('packet');
    var envelope = JSON.parse(body);
    if (envelope.qx_geoip_live !== 2 || typeof envelope.payload !== 'string' || envelope.payload.length > MAX_BODY * 1.5 ||
        typeof envelope.signature !== 'string' || envelope.signature.length !== 86 ||
        !QXGeoIPSignature().sign.detached.verify(bytes(envelope.payload), decode(envelope.signature), fromHex(PUBLIC_KEY))) throw Error('signature');
    var packet = parse(envelope.payload);
    if (!packet || packet.source !== source(url) || !/^[0-9a-f]{32}$/.test(packet.nonce) ||
        typeof packet.at !== 'number' || packet.at > now + 60 || packet.at < now - 300 ||
        !/^(prepare|result)$/.test(packet.stage) || typeof packet.content !== 'string' || packet.content.length > MAX_BODY) throw Error('packet');
    if (packet.stage === 'result' && (packet.params !== helpers.sha256(fragment(url)) || !packet.result ||
        typeof packet.result !== 'object' || (typeof packet.result.content !== 'string' && typeof packet.result.error !== 'string'))) throw Error('result');
    return packet;
  }
  // The first download is kept on the device for the retry round only, and
  // encrypted with a key derived from the local seed: the store never holds
  // subscription text or credentials in the clear.
  function cacheBox(seed, nonce) {
    var nacl = QXGeoIPSignature(), material = seedBytes(seed), label = bytes('qxgeo-body-cache/1');
    var input = new Uint8Array(material.length + label.length);
    input.set(material); input.set(label, material.length);
    return {key: nacl.hash(input).subarray(0, 32), nonce: nacl.hash(bytes(String(nonce))).subarray(0, 24), nacl: nacl};
  }
  function cacheSeal(value, seed, nonce) {
    var box = cacheBox(seed, nonce);
    return encode(box.nacl.secretbox(bytes(JSON.stringify(value)), box.nonce, box.key));
  }
  function cacheOpen(value, seed, nonce) {
    var box = cacheBox(seed, nonce), opened = box.nacl.secretbox.open(decode(value), box.nonce, box.key);
    if (!opened) throw Error('cache');
    return JSON.parse(text(opened));
  }
  function retry(packet, link, tag, ua, build) {
    var value = PREFIX + stringify({ nonce: packet.nonce, params: fragment(link), tag: String(tag || ''), ua: String(ua || ''), build: build });
    if (value.length > 12288 || /[\r\n\x00]/.test(value)) throw Error('parameters');
    return value;
  }
  function readRetry(ua) {
    if (typeof ua !== 'string' || ua.indexOf(PREFIX) !== 0 || ua.length > 12288) throw Error('retry');
    var value = parse(ua.slice(PREFIX.length));
    if (!value || !/^[0-9a-f]{32}$/.test(value.nonce) || typeof value.params !== 'string' ||
        value.params.length > 8192 || typeof value.tag !== 'string' || value.tag.length > 512 ||
        typeof value.build !== 'number' || value.build < 921 || value.build > 99999 || value.build % 1 !== 0 ||
        typeof value.ua !== 'string' || value.ua.length > 1024 || /[\x00-\x1f\x7f-\x9f]/.test(value.ua) ||
        value.ua.indexOf(PREFIX) === 0) throw Error('retry');
    return value;
  }
  // All connection fields participate. Display fields and preferences which do
  // not change the TCP route are excluded. A changed account/route starts anew.
  function tagAt(line) {
    var quote = '', escaped = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line.charAt(i);
      if (escaped) { escaped = false; continue; }
      if (quote && ch === '\\') { escaped = true; continue; }
      if (quote) { if (ch === quote) quote = ''; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === ',' && /^,\s*tag\s*=/i.test(line.slice(i))) return i;
    }
    return -1;
  }
  function identity(line) {
    if (typeof line !== 'string' || line.length > 32768 || /[\r\n\x00]/.test(line)) return '';
    var split = tagAt(line);
    var head = split < 0 ? line : line.slice(0, split);
    var parts = [], start = 0, quote = '', escaped = false;
    for (var i = 0; i <= head.length; i++) {
      var ch = head.charAt(i);
      if (escaped) { escaped = false; continue; }
      if (quote && ch === '\\') { escaped = true; continue; }
      if (quote) { if (ch === quote) quote = ''; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === ',' || i === head.length) { parts.push(head.slice(start, i).trim()); start = i + 1; }
    }
    if (quote || !helpers.identity(head)) return '';
    var route = [], seen = Object.create(null);
    for (var j = 0; j < parts.length; j++) {
      var eq = parts[j].indexOf('=');
      if (eq < 1) return '';
      var key = parts[j].slice(0, eq).trim().toLowerCase(), value = parts[j].slice(eq + 1).trim();
      if (seen[key]) return ''; seen[key] = true;
      if (/^(tag|fast-open|udp-relay|check-url|server_check_url|udp-over-tcp)$/.test(key)) continue;
      route.push([key, value]);
    }
    route.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
    return helpers.sha256(JSON.stringify(route));
  }
  function nodes(content) {
    var result = [];
    String(content || '').split(/\r?\n/).forEach(function (line) {
      var at = tagAt(line), id = identity(line);
      var tag = at < 0 ? '' : line.slice(line.indexOf('=', at) + 1).trim();
      if (id && tag && tag.length <= 512 && !/[\r\n\x00]/.test(tag) && !/^(direct|reject|proxy|reject-tinygif|reject-drop)$/i.test(tag)) result.push({ id: id, tag: tag });
    });
    return result.slice(0, 512);
  }
  return { PUBLIC_KEY: PUBLIC_KEY, PREFIX: PREFIX, MAX_BODY: MAX_BODY, source: source, fragment: fragment,
    seal: seal, open: open, retry: retry, cacheSeal: cacheSeal, cacheOpen: cacheOpen, readRetry: readRetry, identity: identity, nodes: nodes,
    stringify: stringify, parse: parse, hex: hex, fromHex: fromHex, compactSeed: compactSeed, tagAt: tagAt };
}

// Expand only the opt-in helper template. Ordinary resources keep their parameters.
function QXGeoIPConfig() {
  function hosts(value) {
    if (typeof value !== 'string' || !value) throw Error('hosts');
    var result = [], seen = Object.create(null);
    value.split('+').forEach(function (item) {
      var host = item.trim().toLowerCase();
      if (host.length > 253 || !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/.test(host)) throw Error('hosts');
      if (!seen[host]) { seen[host] = true; result.push(host); }
    });
    return result;
  }
  function apply(content, params) {
    var seedMarker = 'QXGEO_SEED', hostMarker = 'QXGEO_HOST_PATTERN', nameMarker = 'qxgeo-subscription.invalid';
    var seedFragment = '#seed=' + seedMarker;
    if (content.indexOf(seedFragment) < 0 || !params.has('geoip-key')) throw Error('template');
    var needsHosts = content.indexOf(hostMarker) >= 0;
    if (needsHosts !== (content.indexOf(nameMarker) >= 0) || needsHosts !== params.has('geoip-host')) throw Error('template');
    var live = QXGeoIPLive(), key = live.compactSeed(decodeURIComponent(params.get('geoip-key')));
    // A compact representation must still identify the existing public key.
    live.seal({test: true}, key);
    var domains = needsHosts ? hosts(decodeURIComponent(params.get('geoip-host'))) : [];
    var silent = params.get('notify') === '0', verbose = params.get('notify') === '1', fast = params.get('fast') === '1';
    var scriptSeed = key;
    if (/^# geoip-script-options=seed\r?$/m.test(content)) {
      if (silent) scriptSeed += '.quiet';
      if (fast) scriptSeed += '.fast';
      // Temporary diagnostics: one notification per update with timings and unknown flags.
      if (verbose) scriptSeed += '.notify';
    } else {
      // Older cached templates may still point to a script that needs separate arguments.
      if (silent) content = content.split(seedFragment).join('#notify=0&seed=' + seedMarker);
      if (fast) scriptSeed += '&budget=12000&nodeTimeout=3000';
    }
    content = content.split(seedMarker).join(scriptSeed);
    if (needsHosts) {
      var pattern = domains.map(function (host) { return host.replace(/\./g, '\\.'); }).join('|');
      content = content.split(hostMarker).join(pattern).split(nameMarker).join(domains.join(', '));
    }
    return content;
  }
  return {apply: apply};
}
// END QX GEOIP LIVE SHARED

//为节点名添加 emoji
function get_emoji(emojip, sname, forcedEmoji, detectedCountry) {
   if (forcedEmoji) { return [sname.trim(), forcedEmoji]; }
   var detectedFlag = GeoIPLiveRuntime ? QXGeoIPHelpers().flag(detectedCountry, emojip) :
     GeoIPRuntime ? GeoIPRuntime.flag(detectedCountry, emojip) : "";

   if (!detectedFlag && !get_emoji.countryRules) {
   var Lmoji = { 
    "🏳️‍🌈": ["流量", "套餐", "剩余", "重置", "到期" , "时间", "应急", "过期", "Bandwidth", "expire", "Traffic", "traffic"],
    "🇴🇲": ["阿曼", " OM "],
    "🇦🇩": ["安道尔","安道爾", "Andorra"],
    "🇦🇴": ["安哥拉"],
    "🇦🇫": ["阿富汗"],
    "🇩🇿": ["阿尔及利亚","阿爾及利亞"],
    "🇫🇴": ["法羅群島","法罗群岛"],
    "🇧🇲": ["百慕大"],
    "🇦🇽": ["奧蘭群島", "奥兰群岛"],
    "🇦🇿": ["阿塞拜疆","Azerbaijan"],
    "🇦🇹": ["奥地利", "奧地利", "Austria", "维也纳"],
    "🇦🇺": ["AU", "Australia", "Sydney", "澳大利亚", "澳洲", "墨尔本", "悉尼" ,"土澳", "京澳","廣澳","滬澳","沪澳","广澳"],
    "🇧🇪": ["BE", "比利時","比利时","Belgium"],
    "🇧🇬": ["保加利亚", "保加利亞","Bulgaria"],
    "🇵🇰": ["巴基斯坦","Pakistan", "PAKISTAN"],
    "🇧🇭": ["巴林","Bahrain"],
    "🇵🇾": ["巴拉圭","Paraguay"],
    "🇧🇧": ["巴巴多斯"],
    "🇬🇶": ["赤道几内亚","赤道幾內亞"],
    "🇹🇱": ["东帝汶","東帝汶"],
    "🇰🇭": ["柬埔寨","Cambodia"],
    "🇿🇼": ["津巴布韦","津巴布韋"],
    "🇺🇦": ["烏克蘭","乌克兰","Ukraine"],
    "🇺🇿": ["乌兹别克斯坦", "烏茲別克斯坦","Uzbekistan"],
    "🇭🇷": ["克罗地亚","HR","克羅地亞", "Croatia"],
    "🇨🇦": ["CA", "Canada","CANADA", "CAN", "Waterloo", "加拿大", "蒙特利尔", "温哥华", "楓葉", "枫叶", "滑铁卢", "多伦多"],
    "🇨🇭": ["瑞士", "苏黎世", "Switzerland", "CH "],
    "🇳🇬": ["尼日利亚", "NG", "尼日利亞","拉各斯", "Nigeria"],
    "🇨🇿": ["Czechia", "捷克"],
    "🇸🇰": ["斯洛伐克", "SK" , "Slovakia"],
    "🇸🇮": ["斯洛文尼亚", "斯洛文尼亞", "Slovenia"],
    "🇦🇲": ["亚美尼亚", "亞美尼亞", "Armenia"],
    "🇷🇸": ["RS ","RS_", "塞尔维亚", "塞爾維亞"],
    "🇲🇩": ["摩爾多瓦"," MD-","摩尔多瓦", "Moldova"," MD "],
    "🇩🇪": ["DE ", "DE-", "DE_", "German", "GERMAN", "德国", "德國", "法兰克福","京德","滬德","廣德","沪德","广德"],
    "🇩🇰": ["DK","DNK","丹麦","丹麥", "Denmark"],
    "🇪🇸": ["ES", "西班牙", "Spain"],
    "🇪🇺": ["EU", "欧盟", "欧罗巴","欧洲", "European"],
    "🇫🇮": ["Finland", "芬兰","芬蘭","赫尔辛基"],
    "🇫🇷": ["FR", "France", "法国", "法國", "巴黎"],
    "🇷🇪": ["留尼汪", "留尼旺", "Réunion", "Reunion"],
    "🇨🇼": ["库拉索", "庫拉索", "Curaçao"],
    "🇬🇧": ["UK", "GB ", "England", "United Kingdom", "英国", "伦敦", "英", "Britain"],
    "🇲🇴": ["MO", "Macao","Macau", "MAC", "澳门", "澳門", "CTM"],
    "🇰🇿": ["哈萨克斯坦", "哈薩克斯坦", "Kazakhstan"],
    "🇱🇦": ["老挝","老挝", "Laos"],
    "🇭🇺": ["匈牙利", "Hungary"],
    "🇭🇳": ["洪都拉斯"],
    "🇱🇹": ["立陶宛", "Lithuania"],
    "🇱🇰": ["斯里兰卡", "斯里蘭卡", "Sri Lanka"],
    "🇧🇾": ["BY","白俄罗斯","白俄羅斯", "White Russia", "Republic of Belarus", "Belarus"],
    "🇷🇺": ["RU ","RU-", "RU_", "RUS", "Russia", "俄罗斯", "毛子", "俄国", "俄羅斯", "伯力", "莫斯科", "圣彼得堡", "西伯利亚", "新西伯利亚", "京俄", "杭俄","廣俄","滬俄","广俄","沪俄"],
    "🇸🇬": ["SG", "Singapore","SINGAPORE", "新加坡", "狮城", "獅城", "沪新", "京新", "泉新", "穗新", "深新", "杭新", "广新","廣新","滬新"],
    "🇺🇸": ["US", "USA", "America", "United States", "美国", "美", "京美", "波特兰", "达拉斯", "俄勒冈", "凤凰城", "费利蒙", "硅谷", "矽谷", "拉斯维加斯", "洛杉矶", "圣何塞", "圣荷西", "圣克拉拉", "西雅图", "芝加哥", "沪美", "哥伦布", "纽约"],
    "🇹🇼": ["TW", "Taiwan","TAIWAN", "台湾", "台北", "台中", "新北", "彰化", "CHT", "台", "HINET"],
    "🇮🇩": ["ID ","ID-", "IDN ", "Indonesia", "印尼", "印度尼西亚", "雅加达"],
    "🇮🇪": ["Ireland", "IRELAND", "IE ", "爱尔兰", "愛爾蘭", "都柏林"],
    "🇮🇱": ["Israel", "以色列"],
    "🇮🇳": ["India", "IND", "INDIA","印度", "孟买", "Mumbai","IN "],
    "🇮🇸": ["IS","ISL", "冰岛","冰島", "Iceland"],
    "🇰🇵": ["KP", "朝鲜", "North Korea","朝鮮"],
    "🇰🇷": ["KR", "Korea", "KOR", "韩国", "首尔", "韩", "韓","春川"],
    "🇬🇭": ["加纳", "Ghana", "迦納"],
    "🇱🇺": ["卢森堡", "盧森堡", "LU ", "Luxembourg"],
    "🇱🇻": ["Latvia", "Latvija", "拉脱维亚"],
    "🇧🇩": ["孟加拉", "Bengal"],
    "🇲🇽️": [" MEX", "MX", "墨西哥", "Mexico", "MEXICO"],
    "🇲🇾": [" MY", "MY-", "Malaysia","MALAYSIA", "马来西亚", "马来", "馬來", "大马", "大馬", "馬來西亞", "吉隆坡"],
    "🇲🇲": ["缅甸","緬甸"],
    "🇳🇮": ["尼加拉瓜"],
    "🇳🇱": [" NL","NL-", "Netherlands", "荷兰", "荷蘭", "尼德蘭", "阿姆斯特丹"],
    "🇵🇭": [" PH", "Philippines", "菲律宾", "菲律賓"],
    "🇷🇴": [" RO ", "罗马尼亚", "Rumania", "羅馬尼亞"],
    "🇸🇦": ["沙特", "利雅得", "Saudi Arabia", "Saudi"],
    "🇸🇪": ["SE", "Sweden","瑞典"],
    "🇹🇭": [" TH", "Thailand", "泰国", "泰國", "曼谷"],
    "🇹🇷": ["TR ","TR-", "TR_", "TUR", "Turkey", "土耳其", "伊斯坦布尔"],
    "🇻🇳": ["VN", "越南", "胡志明市", "Vietnam"],
    "🇮🇹": ["Italy", " IT ", "Nachash", "意大利", "米兰", "義大利"],
    "🇿🇦": ["South Africa", "南非", "Johannesburg"],
    "🇦🇪": ["United Arab Emirates", "阿联酋","AE ", "迪拜", "阿聯酋", "Dubai"],
    "🇧🇷": ["BR", "Brazil", "巴西", "圣保罗"],
    "🇯🇵": ["JP", "Japan","JAPAN", "日本", "东京", "大阪", "埼玉", "京日", "苏日", "沪日","上日", "穗日", "川日", "中日", "泉日", "杭日", "深日", "辽日", "广日", "Tokyo"],
    "🇦🇷": ["AR ", "Argentina", "阿根廷","AR-"],
    "🇳🇴": ["Norway", "挪威", "NO"],
    "🇵🇱": [" PL", "POL", "波兰","波蘭", "Poland"],
    "🇨🇱": ["智利","Chile","CHILE"],
    "🇳🇿": ["新西蘭","新西兰", "New Zealand"],
    "🇬🇷": ["希腊","希臘", "Greece"],
    "🇪🇬": ["埃及", "Egypt"],
    "🇮🇲": ["马恩岛","馬恩島", "Isle of Man", "Mannin"],
    "🇵🇹": ["葡萄牙", "Portugal"],
    "🇲🇳": ["蒙古", "Mongolia"],
    "🇵🇪": ["秘鲁","祕魯", "Peru"],
    "🇨🇴": ["哥伦比亚", "哥倫比亞", "Colombia"],
    "🇪🇪": ["爱沙尼亚", "愛沙尼亞", "Estonia"],
    "🇱🇾": ["利比亚","利比亞", "Libya"],
    "🇲🇰": ["马其顿","馬其頓", "Macedonia"],
    "🇲🇹": ["马耳他", "馬其他", "Malta"],
    "🇻🇪": ["委内瑞拉", "Venezuela"],
    "🇧🇦": ["波黑共和国","波黑", "Bosnia and Herzegovina"],
    "🇬🇪": ["格魯吉亞","格鲁吉亚", "Georgia"],
    "🇦🇱": ["阿爾巴尼亞","阿尔巴尼亚", "Albania"],
    "🇨🇾": ["CY","塞浦路斯", "Cyprus"],
    "🇨🇷": ["哥斯达黎加", "哥斯達尼加", "Costa Rica"],
    "🇹🇳": ["突尼斯", "Tunisia"],
    "🇻🇦": ["梵蒂冈","梵蒂岡"],
    "🇷🇼": ["卢旺达","盧旺達"],
    "🇵🇦": ["巴拿马","巴拿馬", "Panama"],
    "🇮🇷": ["伊朗", "Iran"],
    "🇯🇴": ["约旦", "約旦", "Jordan"],
    "🇺🇾": ["乌拉圭" , "烏拉圭", "Uruguay"],
    "🇰🇪": ["肯尼亚", "肯尼亞", "Kenya"],
    "🇰🇬": ["吉尔吉斯坦","吉尔吉斯斯坦", "Kyrghyzstan"],
    "🇳🇵": ["尼泊尔", "尼泊爾", "Nepal"],
    "🇽🇰": ["科索沃", "Kosovo"],
    "🇲🇦": ["摩洛哥", "Morocco"],
    "🇪🇨": ["厄瓜多尔", "厄瓜多爾", "EC", "Ecuador"],
    "🇲🇺": ["毛里求斯", "Mauritius"],
    "🇵🇷": ["波多黎各", "PR ","PR-", "Puerto Rico"],
    "🇬🇹": ["危地马拉", "危地馬拉", " GT "],
    "🇭🇰": ["HK", "Hongkong", "Hong Kong", "HongKong", "HONG KONG","香港", "深港", "沪港", "呼港", "HKT", "HKBN", "HGC", "WTT", "CMI", "穗港", "京港", "港"],
    "🇨🇳": ["CN", "China", "回国", "中国","中國", "江苏", "北京", "上海", "广州", "深圳", "杭州", "徐州", "青岛", "宁波", "镇江", "back"],
    "🇨🇺": ["古巴"],
    "🇸🇲": ["圣马力诺","聖馬利諾"],
    "🇰🇾": ["开曼群岛","開曼群島"],
    "🇫🇯": ["斐济","斐濟"],
    "🇬🇱": ["格陵兰","格陵蘭"],
    "🇬🇮": ["直布罗陀","直布羅陀"],
    "🇲🇪": ["黑山"],
    "🇱🇮": ["列支敦士登"],
    "🇬🇺": ["关岛","關島"],
    "🇦🇶": ["南极","南極"],
    "🇧🇹": ["不丹"], 
    "🇲🇻": ["马尔代夫", "馬爾代夫"],
    "🇮🇶": ["伊拉克"],
    "🇸🇨": ["塞舌尔","塞舌爾"],
    "🇶🇦": ["卡塔尔", "卡塔爾", " QA "],
    "🇸🇾": ["叙利亚", "敘利亞", " SY "],
    "🇱🇧": ["黎巴嫩","LB", "Lebanon"],
    "🇧🇳": ["文莱","汶萊", "BRN","Negara Brunei Darussalam"],
    "🇨🇻": ["佛得角"],
    "🇸🇷": ["苏里南","蘇里南"],
    "🇲🇨": ["摩纳哥","摩納哥"],
    "🇯🇲": ["牙买加","牙買加 "],
    "🌏": ["亚洲","Asia"],
    "🇹🇬": ["多哥"],
    "🇵🇸": ["巴勒斯坦"],
    "🇬🇫": ["法屬圭亞那","法属圭亚那"],
    "🇹🇹": ["特立尼达和多巴哥","特立尼達和多巴哥"]
  }
    // 标准代码/英文地区名根据联合国 M49 表核对；仅内嵌数据，不发起网络查询。
    // https://unstats.un.org/unsd/methodology/m49/overview/
    var supplement = {
       "🇴🇲": ["OM","OMN","Oman"],
       "🇦🇩": ["AD","AND","Andorra"],
       "🇦🇴": ["AO","AGO","Angola"],
       "🇦🇫": ["AF","AFG","Afghanistan"],
       "🇩🇿": ["DZ","DZA","Algeria"],
       "🇫🇴": ["FO","FRO","Faroe Islands"],
       "🇧🇲": ["BM","BMU","Bermuda"],
       "🇦🇽": ["AX","ALA","Åland Islands"],
       "🇦🇿": ["AZ","AZE","Azerbaijan"],
       "🇦🇹": ["AT","AUT","Austria"],
       "🇦🇺": ["AU","AUS","Australia","Melbourne","Brisbane","Perth"],
       "🇧🇪": ["BE","BEL","Belgium"],
       "🇧🇬": ["BG","BGR","Bulgaria"],
       "🇵🇰": ["PK","PAK","Pakistan"],
       "🇧🇭": ["BH","BHR","Bahrain"],
       "🇵🇾": ["PY","PRY","Paraguay"],
       "🇧🇧": ["BB","BRB","Barbados"],
       "🇬🇶": ["GQ","GNQ","Equatorial Guinea"],
       "🇹🇱": ["TL","Timor-Leste"],
       "🇰🇭": ["KH","KHM","Cambodia"],
       "🇿🇼": ["ZW","ZWE","Zimbabwe"],
       "🇺🇦": ["UA","UKR","Ukraine"],
       "🇺🇿": ["UZ","UZB","Uzbekistan"],
       "🇭🇷": ["HR","HRV","Croatia"],
       "🇨🇦": ["CA","CAN","Canada","Toronto","Vancouver","Montreal"],
       "🇨🇭": ["CH","CHE","Switzerland"],
       "🇳🇬": ["NG","NGA","Nigeria"],
       "🇨🇿": ["CZ","CZE","Czechia","Czech Republic"],
       "🇸🇰": ["SK","SVK","Slovakia"],
       "🇸🇮": ["SI","SVN","Slovenia"],
       "🇦🇲": ["AM","ARM","Armenia"],
       "🇷🇸": ["RS","SRB","Serbia","Serbia","Belgrade","塞尔维亚","塞爾維亞","贝尔格莱德","貝爾格萊德"],
       "🇲🇩": ["MD","MDA","Republic of Moldova"],
       "🇩🇪": ["DE","DEU","Germany","Frankfurt","Berlin","Munich"],
       "🇩🇰": ["DK","DNK","Denmark"],
       "🇪🇸": ["ES","ESP","Spain","Seville","Sevilla","Madrid","Barcelona","塞维利亚","塞維利亞"],
       "🇪🇺": ["EU","Europe"],
       "🇫🇮": ["FI","FIN","Finland"],
       "🇫🇷": ["FR","FRA","France","Paris"],
       "🇷🇪": ["RE","REU","Réunion"],
       "🇨🇼": ["CW","CUW","Curaçao"],
       "🇬🇧": ["GB","GBR","United Kingdom of Great Britain and Northern Ireland","U.K.","London","Manchester","Scotland","Wales","Northern Ireland"],
       "🇲🇴": ["MO","MAC","China, Macao Special Administrative Region"],
       "🇰🇿": ["KZ","KAZ","Kazakhstan"],
       "🇱🇦": ["LA","LAO","Lao People's Democratic Republic"],
       "🇭🇺": ["HU","HUN","Hungary"],
       "🇭🇳": ["HN","HND","Honduras"],
       "🇱🇹": ["LT","LTU","Lithuania"],
       "🇱🇰": ["LK","LKA","Sri Lanka"],
       "🇧🇾": ["BY","BLR","Belarus"],
       "🇷🇺": ["RU","RUS","Russian Federation"],
       "🇸🇬": ["SG","SGP","Singapore"],
       "🇺🇸": ["US","USA","United States of America","Los Angeles","San Francisco","New York","Seattle","New Mexico","U.S.","U.S.A."],
       "🇹🇼": ["TW","TWN","Taipei","Taichung","Kaohsiung"],
       "🇮🇩": ["ID","IDN","Indonesia"],
       "🇮🇪": ["IE","IRL","Ireland"],
       "🇮🇱": ["IL","ISR","Israel"],
       "🇮🇳": ["IN","IND","India"],
       "🇮🇸": ["IS","ISL","Iceland"],
       "🇰🇵": ["KP","PRK","Democratic People's Republic of Korea"],
       "🇰🇷": ["KR","KOR","Republic of Korea","Seoul","Busan","South Korea","釜山"],
       "🇬🇭": ["GH","GHA","Ghana"],
       "🇱🇺": ["LU","LUX","Luxembourg"],
       "🇱🇻": ["LV","LVA","Latvia"],
       "🇧🇩": ["BD","BGD","Bangladesh"],
       "🇲🇽️": ["MX","MEX","Mexico"],
       "🇲🇾": ["MY","MYS","Malaysia"],
       "🇲🇲": ["MM","MMR","Myanmar"],
       "🇳🇮": ["NI","NIC","Nicaragua"],
       "🇳🇱": ["NL","NLD","Netherlands (Kingdom of the)"],
       "🇵🇭": ["PH","PHL","Philippines"],
       "🇷🇴": ["RO","ROU","Romania"],
       "🇸🇦": ["SA","SAU","Saudi Arabia"],
       "🇸🇪": ["SE","SWE","Sweden"],
       "🇹🇭": ["TH","THA","Thailand"],
       "🇹🇷": ["TR","TUR","Türkiye","Turkiye"],
       "🇻🇳": ["VN","VNM","Viet Nam"],
       "🇮🇹": ["IT","ITA","Italy"],
       "🇿🇦": ["ZA","ZAF","South Africa"],
       "🇦🇪": ["AE","ARE","United Arab Emirates"],
       "🇧🇷": ["BR","BRA","Brazil"],
       "🇯🇵": ["JP","JPN","Japan","Osaka","Kyoto","Nagoya","Fukuoka","Sapporo","Yokohama"],
       "🇦🇷": ["AR","ARG","Argentina"],
       "🇳🇴": ["NO","NOR","Norway"],
       "🇵🇱": ["PL","POL","Poland"],
       "🇨🇱": ["CL","CHL","Chile"],
       "🇳🇿": ["NZ","NZL","New Zealand"],
       "🇬🇷": ["GR","GRC","Greece"],
       "🇪🇬": ["EG","EGY","Egypt"],
       "🇮🇲": ["IM","IMN","Isle of Man"],
       "🇵🇹": ["PT","PRT","Portugal"],
       "🇲🇳": ["MN","MNG","Mongolia"],
       "🇵🇪": ["PE","PER","Peru"],
       "🇨🇴": ["CO","COL","Colombia"],
       "🇪🇪": ["EE","EST","Estonia"],
       "🇱🇾": ["LY","LBY","Libya"],
       "🇲🇰": ["MK","MKD","North Macedonia"],
       "🇲🇹": ["MT","MLT","Malta","馬耳他"],
       "🇻🇪": ["VE","VEN","Venezuela (Bolivarian Republic of)"],
       "🇧🇦": ["BA","BIH","Bosnia and Herzegovina"],
       "🇬🇪": ["GE","GEO","Georgia"],
       "🇦🇱": ["AL","ALB","Albania"],
       "🇨🇾": ["CY","CYP","Cyprus"],
       "🇨🇷": ["CR","CRI","Costa Rica","哥斯大黎加"],
       "🇹🇳": ["TN","TUN","Tunisia"],
       "🇻🇦": ["VA","VAT","Holy See"],
       "🇷🇼": ["RW","RWA","Rwanda"],
       "🇵🇦": ["PA","PAN","Panama"],
       "🇮🇷": ["IR","IRN","Iran (Islamic Republic of)"],
       "🇯🇴": ["JO","JOR","Jordan"],
       "🇺🇾": ["UY","URY","Uruguay"],
       "🇰🇪": ["KE","KEN","Kenya"],
       "🇰🇬": ["KG","KGZ","Kyrgyzstan"],
       "🇳🇵": ["NP","NPL","Nepal"],
       "🇽🇰": ["XK"],
       "🇲🇦": ["MA","MAR","Morocco"],
       "🇪🇨": ["EC","ECU","Ecuador"],
       "🇲🇺": ["MU","MUS","Mauritius"],
       "🇵🇷": ["PR","PRI","Puerto Rico"],
       "🇬🇹": ["GT","GTM","Guatemala"],
       "🇭🇰": ["HK","HKG","China, Hong Kong Special Administrative Region"],
       "🇨🇳": ["CN","CHN","China"],
       "🇨🇺": ["CU","CUB","Cuba"],
       "🇸🇲": ["SM","SMR","San Marino"],
       "🇰🇾": ["KY","CYM","Cayman Islands"],
       "🇫🇯": ["FJ","FJI","Fiji"],
       "🇬🇱": ["GL","GRL","Greenland"],
       "🇬🇮": ["GI","GIB","Gibraltar"],
       "🇲🇪": ["ME","MNE","Montenegro"],
       "🇱🇮": ["LI","LIE","Liechtenstein"],
       "🇬🇺": ["GU","GUM","Guam"],
       "🇦🇶": ["AQ","ATA","Antarctica"],
       "🇧🇹": ["BT","BTN","Bhutan"],
       "🇲🇻": ["MV","MDV","Maldives"],
       "🇮🇶": ["IQ","IRQ","Iraq"],
       "🇸🇨": ["SC","SYC","Seychelles"],
       "🇶🇦": ["QA","QAT","Qatar"],
       "🇸🇾": ["SY","SYR","Syrian Arab Republic"],
       "🇱🇧": ["LB","LBN","Lebanon"],
       "🇧🇳": ["BN","BRN","Brunei Darussalam"],
       "🇨🇻": ["CV","CPV","Cabo Verde"],
       "🇸🇷": ["SR","SUR","Suriname"],
       "🇲🇨": ["MC","MCO","Monaco"],
       "🇯🇲": ["JM","JAM","Jamaica"],
       "🇹🇬": ["TG","TGO","Togo"],
       "🇵🇸": ["PS","PSE","State of Palestine"],
       "🇬🇫": ["GF","GUF","French Guiana"],
       "🇹🇹": ["TT","TTO","Trinidad and Tobago"]
    };
    get_emoji.countryRules = BuildCountryEmojiRules(Lmoji, supplement);
   }
   var flag = detectedFlag || MatchCountryEmoji(sname, get_emoji.countryRules);
   if (emojip != 1 && flag === "🇹🇼") flag = "🇨🇳";
   var plainName = sname.replace(/[\uD83C][\uDDE6-\uDDFF][\uD83C][\uDDE6-\uDDFF]\uFE0F?/g, "").trim()
       .replace(/^(?:(?:🏴‍☠️|🏳️‍🌈|🌏)\s*)+/, "").trim();
   if (detectedFlag) {
     var leadingPattern = rename_emoji_pattern();
     var leading;
     while ((leading = leadingPattern.exec(plainName)) && leading.index === 0) {
       plainName = plainName.slice(leading[0].length).trim();
       leadingPattern.lastIndex = 0;
     }
   }
   return [flag + " " + plainName, flag];
}

//emoji 处理
function emoji_handle(servers, Pemoji) {
    var nlist = []
    var ser0 = servers
    var sortOrigins = [], changedSortOrigin = false;

    for (var i = 0; i < ser0.length; i++) {
        if (ser0[i].indexOf("tag=") != -1) {
            var oname = ser0[i].split("tag=")[1].trim();
            var hd = ser0[i].split("tag=")[0];
            var nname = oname;//emoji_del(oname);
            var sortName = null;
            var detectedCountry = GeoIPCountryForServer(ser0[i]);
            if (PGeoIPName && GeoIPLiveRuntime && (Pemoji == 1 || Pemoji == 2) &&
                !RenameEmojiServers[ser0[i]] && !GeoIPManualNameServers[ser0[i]]) {
                nname = GeoIPCountryName(nname, detectedCountry);
                if (nname !== oname && (Psort0 || PsortGroup.length)) {
                    sortName = get_emoji(Pemoji, oname)[0];
                    changedSortOrigin = true;
                }
            }
            // Code: https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2, Emoji: https://emojipedia.org/flags/
            if (Pemoji == 1) {
                var nname = get_emoji(1, nname, RenameEmojiServers[ser0[i]], detectedCountry)[0]
            } else if (Pemoji == 2) {
                var nname = get_emoji(2, nname, RenameEmojiServers[ser0[i]], detectedCountry)[0]
            } else if (Pemoji == -1) {
                nname = emoji_del(oname);
            }
            var nserver = hd + "tag=" + nname.replace("  ", " ").trim()
            nlist.push(nserver)
            sortOrigins.push(sortName === null ? nserver : hd + "tag=" + sortName.replace("  ", " ").trim());
        }
    }
    GeoIPSortOrigins = changedSortOrigin ? sortOrigins : null;
    if (GeoIPRuntime && resourceParams.get("geo-debug") === "1") {
      $notify("地区缓存应用结果", "命中 " + Object.keys(GeoIPCacheHits).length + " 个节点",
        "可用缓存 " + Object.keys(GeoIPCountryCache).length + " 条；手动 rename 图标仍然优先。")
    }
    return nlist
}

//Surge2QX 转换主函数
function Surge2QX(conf, sources, rawLine) {
  var rows = conf.split("\n")
  var nodes = []
  for (var index = 0; index < rows.length; index++) {
    var row = rows[index]
    var hy2Kind = HY2LineKind(row)
    var isHy2 = hy2Kind == "surge" || hy2Kind == "loon"
    var isMieru = MieruLineKind(row) == "loon"
    var isLoon = IsLoonNode(row)
    if (!isHy2 && !isMieru && !isLoon && !isSurge(row)) continue
    var source = {format: isLoon ? "Loon" : "Surge", raw: rawLine ?? row.replace(/\r$/, "")}
    if (isHy2 || isMieru) {
      var extended = isHy2 ? HY2Convert(hy2Kind, row, source) : MieruConvert("loon", row, source)
      if (extended) {
        nodes.push(extended)
        if (sources) sources.push(source)
      }
      continue
    }
    var protocol = row.split("=")[1].split(",")[0].trim()
    var node = ""
    var skippedBefore = PNS
    try {
      if (isLoon) node = Loon2QX(row, source)
      else if (protocol == "trojan") node = Strojan2QX(row)
      else if (protocol == "http" || protocol == "https") node = Shttp2QX(row)
      else if (protocol == "vmess") node = SVmess2QX(row)
      else if (protocol == "ss") node = SSS2QX(row)
      else if (protocol == "socks5" || protocol == "socks5-tls") node = SS52QX(row)
      else if (protocol == "custom") node = SCT2QX(row)
      else if (protocol == "anytls") {
        if (!(version > 913)) {
          NodeSkip("anytls", "需要 Quantumult X build 914+", true, source)
          continue
        }
        node = SATS2QX(row)
      } else {
        NodeSkip(protocol, unsupportedProtocolMessage, true, source)
        continue
      }
      if (!node) {
        if (PNS == skippedBefore) NodeSkip(protocol, "无法读取节点字段", false, source)
        continue
      }
      if (Pudp0 != 0) node = XUDP(node, Pudp0)
      if (Ptfo0 != 0) node = XTFO(node, Ptfo0)
      if (row.indexOf("test-url") != -1) {
        var checkurl = ", server_check_url" + row.split("test-url")[1].split(",")[0]
        node = node.replace(/\,(\s)*tag/, checkurl + ", tag")
      }
      nodes.push(node)
      if (sources) sources.push(source)
    } catch (err) {
      NodeSkip(protocol, err.nodeReason || "无法读取节点字段", !!err.nodeReason, source)
    }
  }
  return nodes
}

// surge2 中的 SS 类型写法(custom)
//🇷🇺 俄罗斯 GIA = custom, ip, 152, aes-128-gcm, password123, https://xxx/download/SSEncrypt.module, obfs=tls, obfs-host=xxx.windows.com, udp-relay=true
function SCT2QX(content) {
    var cnt = content;
    var tag = "tag=" + cnt.split("=")[0].trim();
    var ipport = cnt.split(",")[1].trim() + ":" + cnt.split(",")[2].trim();
    var pmtd = "method=" + cnt.split(",")[3].trim();
    var pwd = "password=" + cnt.split(",")[4].trim();
    if (cnt.indexOf("obfs") != -1) {
        pobfs = "obfs=" + cnt.replace(/obfs-host/, "").split("obfs")[1].split(",")[0].split("=")[1]
    } else { pobfs = "" }
    var phost = cnt.indexOf("obfs-host") != -1 ? "obfs-host" + cnt.split("obfs-host")[1].split(",")[0].trim() : "";
    if (phost != "") {
        pobfs = pobfs + ", " + phost
    }
    var ptfo = paraCheck(cnt, "tfo") == "true" ? "fast-open=true" : "fast-open=false";
    var pudp = paraCheck(cnt, "udp-relay") == "true" ? "udp-relay=true" : "udp-relay=false";
    var nserver = pobfs != "" ? "shadowsocks= " + [ipport, pmtd, pwd, pobfs, ptfo, pudp, tag].join(", ") : "shadowsocks= " + [ipport, pmtd, pwd, ptfo, pudp, tag].join(", ");
    return nserver
}


// surge3 中的 SS 类型
function SSS2QX(content) {
    var cnt = content;
    var cnts=cnt.replace(" ","").replace("\"","")
    var tag = "tag=" + cnt.split("=")[0].trim();
    var ipport = cnt.split(",")[1].trim() + ":" + cnt.split(",")[2].trim();
    var pmtd = "method=" + cnt.split("encrypt-method")[1].split(",")[0].split("=")[1];
    var pwd = "password=" + cnts.split("password=")[1].split(",")[0].replace("\"","")//.split("\"")[0];
    if (cnt.indexOf("obfs") != -1) {
        pobfs = "obfs=" + cnt.replace(/obfs-host/, "").split("obfs")[1].split(",")[0].split("=")[1]
    } else { pobfs = "" }
    var phost = cnt.indexOf("obfs-host") != -1 ? "obfs-host" + cnt.split("obfs-host")[1].split(",")[0].trim() : "";
    if (phost != "") {
        pobfs = pobfs + ", " + phost
    }
    var ptfo = paraCheck(cnt, "tfo") == "true" ? "fast-open=true" : "fast-open=false";
    var pudp = paraCheck(cnt, "udp-relay") == "true" ? "udp-relay=true" : "udp-relay=false";
    var nserver = pobfs != "" ? "shadowsocks= " + [ipport, pmtd, pwd, pobfs, ptfo, pudp, tag].join(", ") : "shadowsocks= " + [ipport, pmtd, pwd, ptfo, pudp, tag].join(", ");
    return nserver
}


// surge 中的 Vmess 类型
function SVmess2QX(content) {
    var cnt = content;
    var tag = "tag=" + cnt.split("=")[0].trim();
    var ipport = cnt.split(",")[1].trim() + ":" + cnt.split(",")[2].trim();
    var puname = cnt.indexOf("username") != -1 ? "password=" + cnt.split("username")[1].split(",")[0].split("=")[1].trim() : "";
    var pmtd = "method=aes-128-gcm";
    var ptls13 = paraCheck(cnt, "tls13") == "true" ? "tls13=true" : "tls13=false";
    var pverify = TLSCertParam(Pcert0, TLSFromProxyLine(cnt));
    if (paraCheck(cnt.replace(/tls13/, ""), "tls") == "true" && paraCheck(cnt.replace(/ws-header/, ""), "ws") == "true") {
        pobfs = "obfs=wss" + ", " + ptls13 + ", " + pverify
    } else if (paraCheck(cnt.replace(/ws-header/, ""), "ws") == "true") {
        pobfs = "obfs=ws"
    } else if (paraCheck(cnt.replace(/tls13/, ""), "tls") != "false") {
        pobfs = "obfs=over-tls" + ", " + ptls13 + ", " + pverify
    } else if (paraCheck(cnt.replace(/ws-header/, ""), "ws") == "false") {
        pobfs = ""
    }
    var puri = paraCheck(cnt, "ws-path") != "false" ? "obfs-uri=" + cnt.split("ws-path")[1].split(",")[0].split("=")[1].trim() : "obfs-uri=/"
    var phost = cnt.indexOf("ws-headers") != -1 ? "obfs-host=" + cnt.split("ws-headers")[1].split(",")[0].split("=")[1].split(":")[1].trim() : "";
    if (pobfs.indexOf("ws" || "wss") != -1) {
        if (phost != "") {
            pobfs = pobfs + ", " + puri + ", " + phost
        } else { pobfs = pobfs + ", " + puri }
    }
    var ptfo = paraCheck(cnt, "tfo") == "true" ? "fast-open=true" : "fast-open=false";
    var nserver = pobfs != "" ? "vmess= " + [ipport, puname, pmtd, pobfs, ptfo, tag].join(", ") : "vmess= " + [ipport, puname, pmtd, ptfo, tag].join(", ");
    return nserver
}

// 用于过滤非节点部分（比如整份配置中其它内容）
function isSurge(content) {
  var match = /^(?!\s*[#;\/\[])[^=\n]+=\s*([a-z][\w-]*)\s*,/.exec(content)
  return !!match && ["http", "https", "ss", "trojan", "vmess", "custom", "socks5", "socks5-tls", "anytls", "wireguard", "tuic"].includes(match[1])
}

// 用于参数检查
function paraCheck(content, para) {
  content=content.replace(/ /g,"")
  if (content.indexOf(para+"=") == -1) {
    return "false"
  } else {
      //console.log(para)
    return content.split(para+"=")[1].split(",")[0].trim()
  }
}
//surge中 trojan 类型转换
function Strojan2QX(content) {
  var cnt = content;
  var tag = "tag=" + cnt.split("=")[0].trim();
  var ipport = cnt.split(",")[1].trim() + ":" + cnt.split(",")[2].trim();
  var pwd = "password=" + cnt.split("password")[1].split(",")[0].split("=")[1].trim();
  var ptls = "over-tls=true";
  var ptfo = paraCheck(cnt, "tfo") == "true" ? "fast-open=true" : "fast-open=false";
  var pverify = TLSCertParam(Pcert0, TLSFromProxyLine(cnt));
  var sni = ProxyTLSHost(cnt)
  var phost = sni ? "tls-host=" + sni : ""
  var ptls13 = paraCheck(cnt, "tls13") == "true" ? "tls13=true" : "tls13=false";
  var nserver = "trojan= " + [ipport, pwd, ptls, ptfo, ptls13, phost,pverify, tag].filter(Boolean).join(", ");
  return nserver
}

// surge中 anytls类型转换
function SATS2QX(content) {
  try {
    var cnt = content;
    var tag = "tag=" + cnt.split("=")[0].trim();
    var ipport = cnt.split(",")[1].trim() + ":" + cnt.split(",")[2].trim();
    var pwd = "password=" + cnt.split("password")[1].split(",")[0].split("=")[1].trim();
    var ptls = "over-tls=true";
    //var ptfo = paraCheck(cnt, "tfo") == "true" ? "fast-open=true" : "fast-open=false";
    var pverify = TLSCertParam(Pcert0, TLSFromProxyLine(cnt));
    var sni = ProxyTLSHost(cnt)
    var phost = sni ? "tls-host=" + sni : ""
    pudp = Pudp0 == -1 ? "udp-relay=false" : "udp-relay=true" // 默认开启
    var nserver = "anytls= " + [ipport, pwd, ptls, pverify, phost,pudp, tag].filter(Boolean).join(", ");
    return nserver
  } catch (error) {
    if (error.nodeReason) throw error
    return ""
  }
}


// surge 中的 http 类型
function Shttp2QX(content) {
  var cnt = content;
  var tag = "tag=" + cnt.split("=")[0].trim();
  var ipport = cnt.split(",")[1].trim() + ":" + cnt.split(",")[2].trim();
  var puname = cnt.indexOf("username") != -1 ? "username=" + cnt.split("username")[1].split(",")[0].split("=")[1].trim() : "";
  var pwd = cnt.indexOf("password") != -1 ? "password=" + cnt.split("password")[1].split(",")[0].split("=")[1].trim() : "";
  var ptls = cnt.split("=")[1].split(",")[0].trim() == "https" ? "over-tls=true" : "over-tls=false";
  var ptfo = paraCheck(cnt, "tfo") == "true" ? "fast-open=true" : "fast-open=false";
  if (ptls == "over-tls=true") {
    var pverify = TLSCertParam(Pcert0, TLSFromProxyLine(cnt));
    var ptls13 = paraCheck(cnt, "tls13") == "true" ? "tls13=true" : "tls13=false";
    var sni = ProxyTLSHost(cnt)
    ptls = ptls + (sni ? ", tls-host=" + sni : "") + ", " + pverify + ", " + ptls13
  }
  var nserver = puname != "" ? "http= " + [ipport, puname, pwd, ptls, ptfo, tag].join(", ") : "http= " + [ipport, ptls, ptfo, tag].join(", ");
  return nserver
}

// surge 中的 socks5 类型
function SS52QX(content) {
  var cnt = content;
  var tag = "tag=" + cnt.split("=")[0].trim();
  var ipport = cnt.split(",")[1].trim() + ":" + cnt.split(",")[2].trim();
  var puname = cnt.indexOf("username") != -1 ? "username=" + cnt.split("username")[1].split(",")[0].split("=")[1].trim() : "";
  var pwd = cnt.indexOf("password") != -1 ? "password=" + cnt.split("password")[1].split(",")[0].split("=")[1].trim() : "";
  var ptls = cnt.split("=")[1].split(",")[0].trim() == "socks5-tls" ? "over-tls=true" : "over-tls=false";
  var ptfo = paraCheck(cnt, "tfo") == "true" ? "fast-open=true" : "fast-open=false";
  if (ptls == "over-tls=true") {
    var pverify = TLSCertParam(Pcert0, TLSFromProxyLine(cnt));
    var ptls13 = paraCheck(cnt, "tls13") == "true" ? "tls13=true" : "tls13=false";
    var sni = ProxyTLSHost(cnt)
    ptls = ptls + (sni ? ", tls-host=" + sni : "") + ", " + pverify + ", " + ptls13
  }
  var nserver = puname != "" ? "socks5= " + [ipport, puname, pwd, ptls, ptfo, tag].join(", ") : "socks5= " + [ipport, ptls, ptfo, tag].join(", ");
  return nserver
}

function IsLoonNode(row, inProfile = false) {
  var match = /^(?![#;\/\[])[^=\r\n]+=\s*([a-z][\w-]*)\s*,(.*)$/i.exec(row.trim())
  if (!match) return false
  var type = match[1].toLowerCase()
  if (["shadowsocks", "shadowsocksr", "vless", "mieru", "snell"].includes(type)) return true
  if (inProfile && ["wireguard", "tailscale", "custom"].includes(type)) return true
  var address = /^[^,]+,[^,]+(?:,(.*))?$/.exec(match[2])
  if (!address) return false
  var tail = (address[1] ?? "").trim()
  var positional = tail && !/^[a-z][\w-]*\s*=/i.test(tail)
  if (["vmess", "trojan", "anytls", "hysteria2"].includes(type)) return !!positional
  if (["http", "https", "socks5"].includes(type)) {
    return inProfile || !!positional || match[1] != type ||
      /(?:^|,)\s*(?:tls-(?:cert|pubkey)-sha256|tls-profile|server-dns|ip-mode|always-use-connect)\s*[:=]/i.test(tail) ||
      type == "socks5" && (!tail || /(?:^|,)\s*over-tls\s*=/i.test(tail))
  }
  return false
}

// 引号内的逗号和 SSR 的旧式花括号参数属于原字段。
function SplitLoonFields(text, format = "Loon") {
  text = text.replace(/("(?:\\.|[^"\\])*"|\{[^{}]*\})|[ \t]+(?:#|;|\/\/).*$/g, (_, value) => value || "").trim()
  var result = []
  var field = /((?:"(?:\\.|[^"\\])*"|\{[^{}\r\n]*\}|[^",{}\r\n])*)(,|$)/gy
  do {
    var match = field.exec(text)
    if (!match) NodeInvalid(format + " 字段引号或分隔符无效")
    result.push(match[1].trim())
  } while (match[2])
  return result
}

function LoonUnquote(value, format = "Loon") {
  if (!value.startsWith('"')) return value
  try { return JSON.parse(value) }
  catch (err) { NodeInvalid(format + " 字段引号或转义无效") }
}

function ReadLoonOptions(parts, format = "Loon") {
  var options = Object.create(null)
  for (var part of parts) {
    if (!part) continue
    var pair = /^([a-z][\w-]*)\s*[:=]\s*(.*)$/i.exec(part)
    if (!pair || pair[1].toLowerCase() in options) NodeInvalid(format + " 参数无效或重复")
    options[pair[1].toLowerCase()] = LoonUnquote(pair[2], format)
  }
  return options
}

function ReadLoonNode(line) {
  var equal = line.indexOf("=")
  var name = line.slice(0, equal).trim()
  var parts = SplitLoonFields(line.slice(equal + 1))
  var [protocol, server, port] = parts.splice(0, 3)
  var type = protocol.toLowerCase()
  var optionPattern = /^[a-z][\w-]*\s*[:=]/i
  var optionalAuth = ["http", "https", "socks5"].includes(type)
  var authLength = optionalAuth ? parts.length && !optionPattern.test(parts[0]) ? 2 : 0 :
    ["shadowsocks", "shadowsocksr", "vmess", "mieru"].includes(type) ? 2 : 1
  var auth = parts.splice(0, authLength).map(value => LoonUnquote(value))
  if (auth.length != authLength || auth.some(value => !NodeSafeValue(value))) {
    NodeInvalid("Loon 认证字段缺失或无法安全表示")
  }
  var rest = parts.findIndex(part => optionPattern.test(part))
  var legacy = parts.splice(0, rest < 0 ? parts.length : rest)
  var options = ReadLoonOptions(parts)
  if (optionalAuth && (options.username !== undefined || options.password !== undefined)) {
    if (auth.length || !NodeSafeValue(options.username) || !NodeSafeValue(options.password)) {
      NodeInvalid("Loon 认证字段缺失、冲突或无法安全表示")
    }
    auth = [options.username, options.password]
  }
  if (legacy.length) {
    var keys = type == "shadowsocks" ? ["obfs-name", "obfs-host"] :
      type == "shadowsocksr" ? ["protocol", "protocol-param", "obfs", "obfs-param"] : []
    if (keys.length != legacy.length || keys.some(key => options[key] !== undefined)) {
      NodeInvalid("Loon 位置字段无效或与命名参数冲突")
    }
    for (var i = 0; i < keys.length; i++) options[keys[i]] = LoonUnquote(legacy[i]).replace(/^\{(.*)\}$/, "$1")
  }
  return {type, name, host: NodeHost(server), port: NodePort(port), auth, options}
}

function LoonHostKey(host) {
  var text = host.toLowerCase().replace(/^\[([^\]]+)\]$/, "$1").replace(/\.$/, "")
  if (!text.includes(":") || !IsBareIPv6(text)) return text
  var tail = text.slice(text.lastIndexOf(":") + 1)
  if (IsIPv4(tail)) {
    var octets = tail.split(".").map(Number)
    text = text.slice(0, -tail.length) + ((octets[0] << 8) | octets[1]).toString(16) + ":" +
      ((octets[2] << 8) | octets[3]).toString(16)
  }
  var halves = text.split("::").map(half => half ? half.split(":") : [])
  var groups = halves.length == 1 ? halves[0] : [...halves[0], ...Array(8 - halves[0].length - halves[1].length).fill("0"), ...halves[1]]
  return groups.map(group => parseInt(group, 16).toString(16)).join(":")
}

function ReadLoonConnections(sections) {
  var dns = /^[ \t]*(?:dns|doh|doq|doh3)-server[ \t]*=[ \t]*[^#;\r\n \t]/im.test(sections.general ?? "") ||
    (sections.dns ?? "").split("\n").some(row => !IsRuleMetadata(row))
  var exact = new Map()
  var wildcards = []
  for (var row of (sections.host ?? "").split("\n")) {
    if (IsRuleMetadata(row)) continue
    var match = /^([^=]+?)\s*=\s*(.+)$/.exec(row.trim())
    if (!match) continue
    var name = LoonHostKey(match[1].trim())
    if (/^[\w.*?-]+$/.test(name) && /[*?]/.test(name)) {
      wildcards.push(new RegExp("^" + escapeRegExp(name).replace(/\\\*/g, ".*").replace(/\\\?/g, ".") + "$"))
    } else {
      var value = match[2].replace(/[ \t]+(?:#|;|\/\/).*$/, "").trim()
      var address = IsIPv4(value) || value.includes(":") && IsBareIPv6(value.replace(/^\[([^\]]+)\]$/, "$1"))
        ? NodeHost(value) : ""
      exact.set(name, exact.has(name) && exact.get(name) != address ? "" : address)
    }
  }
  if (dns || exact.size || wildcards.length) return {dns, exact, wildcards, wildcardMatches: new Map()}
}

function LoonProfileEndpoint(node, source) {
  if (!loonConnections || !node) return node
  var endpoint = /^([a-z][\w-]*\s*=\s*)([^,\s]+)(:\d+\s*,)/i.exec(node)
  if (!endpoint) return node
  var name = LoonHostKey(endpoint[2])
  var {dns, exact, wildcards, wildcardMatches} = loonConnections
  if (wildcards.length && !wildcardMatches.has(name)) wildcardMatches.set(name, wildcards.some(pattern => pattern.test(name)))
  var mapped = exact.get(name)
  if (!wildcardMatches.get(name)) {
    if (mapped && LoonHostKey(mapped) == name) return node
    if (mapped && /^(?:shadowsocks|vmess|vless|http|socks5|mieru)\s*=/i.test(endpoint[1]) &&
        !HasTLSTransport(node) && !QXNodeField(node, "obfs")) {
      return endpoint[1] + mapped + endpoint[3] + node.slice(endpoint[0].length)
    }
    if (!exact.has(name) && !(dns && !IsIPv4(name) && !name.includes(":"))) return node
  }
  return NodeSkip(endpoint[1].split("=")[0].trim(), "无法在节点资源中保留此 Loon 配置的 Host 或 DNS", true, source)
}

function LoonConnectionOptions(options, udp) {
  if (Object.keys(options).some(key => key.startsWith("shadow-tls-")) ||
      options["script-path"] || options["underlying-proxy"] || options["udp-port"]) {
    NodeInvalid("无法等价保留 Loon 节点的 ShadowTLS、上游代理或独立 UDP 端口")
  }
  if (options["server-dns"] || options["ip-mode"] && !/^(?:auto|dual)$/i.test(options["ip-mode"])) {
    NodeInvalid("无法等价保留 Loon 节点的专用 DNS 或地址族")
  }
  if ((Pudp0 == 1 || udp && Pudp0 != -1) && NodeBool(options["block-quic"], false)) {
    NodeInvalid("无法等价保留 Loon 节点的 QUIC 阻止开关")
  }
  if (options["tls-profile"] && !/^(?:global|default)$/i.test(options["tls-profile"])) {
    NodeInvalid("无法等价保留 Loon 节点的指定 TLS 指纹")
  }
}

function LoonSNI(options) {
  if (options.sni && options["tls-name"] && options.sni.toLowerCase() != options["tls-name"].toLowerCase()) {
    NodeInvalid("Loon SNI 与 tls-name 设置冲突")
  }
  var sni = options.sni || options["tls-name"]
  if (sni && sni.toLowerCase() == "off") NodeInvalid("当前目标格式无法保留禁用 SNI 的设置")
  return TLSHostValue(sni)
}

function LoonVerification(options) {
  return TLSFromSkipVerify(options["skip-cert-verify"], options["server-cert-verify-name"])
}

function LoonTLSFields(options, tls, server, sni, fields) {
  var certPin = NodePin(options["tls-cert-sha256"])
  var keyPin = NodePin(options["tls-pubkey-sha256"])
  if (!tls) {
    if (certPin || keyPin || sni || options["public-key"] || options["short-id"] !== undefined || options.alpn) {
      NodeInvalid("Loon TLS 字段要求启用 TLS")
    }
    return sni
  }
  if (options["public-key"] || options["short-id"] !== undefined) {
    if (certPin || keyPin || NodeBool(options["skip-cert-verify"], false) ||
        options["server-cert-verify-name"] || options.alpn) NodeInvalid("无法等价保留 Loon REALITY 的附加 TLS 参数")
    var reality = ClashReality({server, servername: sni,
      "reality-opts": {"public-key": options["public-key"], "short-id": options["short-id"]}}, "Loon")
    fields.push(reality.fields)
    return reality.sni
  }
  var verification = LoonVerification(options)
  if (certPin || keyPin) {
    if (!(version >= 646)) NodeInvalid("SHA-256 指纹需要 Quantumult X build 646+")
    if (verification == "false" || TLSCertDomainValue(Pcert0) == "false") {
      NodeInvalid("关闭证书验证会使 SHA-256 指纹失效")
    }
    if (certPin) fields.push("tls-cert-sha256=" + certPin)
    if (keyPin) fields.push("tls-pubkey-sha256=" + keyPin)
  }
  fields.push(TLSCertParam(Pcert0, verification))
  if (options.alpn) {
    if (!(version >= 712)) NodeInvalid("ALPN 需要 Quantumult X build 712+")
    var alpn = options.alpn.split(",").map(part => {
      var value = part.trim()
      if (!/^(?:h2|http\/1\.1)$/.test(value)) NodeInvalid("无法等价保留 Loon 节点的 ALPN")
      return ALPNValue(value)
    }).join("")
    fields.push("tls-alpn=" + alpn)
  }
  return sni
}

function Loon2QX(line, source) {
  var protocol = /^[^=]+=\s*([\w-]+)/.exec(line)?.[1].toLowerCase()
  if (["wireguard", "tailscale", "snell", "custom"].includes(protocol)) {
    return NodeSkip(protocol, "无法等价转换此 Loon 节点协议", true, source)
  }
  var {type, name, host, port, auth, options} = ReadLoonNode(line)
  if (type == "anytls" && !(version >= 914)) return NodeSkip(type, "需要 Quantumult X build 914+", true, source)
  if (type == "vless" && !(version >= 821)) return NodeSkip(type, "需要 Quantumult X build 821+", true, source)
  var udp = NodeBool(options.udp, undefined)
  LoonConnectionOptions(options, udp)
  var fields = [host + ":" + port]
  var kind = type
  if (type == "shadowsocks" || type == "shadowsocksr") {
    kind = "shadowsocks"
    fields.push("method=" + auth[0], "password=" + auth[1])
    var obfs = options["obfs-name"] || options.obfs
    if (type == "shadowsocksr") {
      if (!NodeSafeValue(options.protocol) || !NodeSafeValue(obfs)) NodeInvalid("SSR 协议或混淆方式缺失或无效")
      fields.push("ssr-protocol=" + options.protocol)
      if (options["protocol-param"]) fields.push("ssr-protocol-param=" + LoonSafeOption(options["protocol-param"]))
    } else if (obfs && !["none", "plain", "http", "tls"].includes(obfs)) {
      return NodeSkip(type, "无法等价转换 Loon SS 的混淆方式", true, source)
    }
    if (obfs && !["none", "plain"].includes(obfs)) fields.push("obfs=" + obfs)
    var obfsHost = options["obfs-host"] || options["obfs-param"]
    if (obfsHost) fields.push("obfs-host=" + LoonSafeOption(obfsHost))
    if (options["obfs-uri"]) fields.push("obfs-uri=" + LoonSafeOption(options["obfs-uri"]))
    if (NodeBool(options["udp-over-tcp"], false)) NodeInvalid("无法确认 Loon Shadowsocks 的 UDP over TCP 版本")
  } else if (["http", "https", "socks5"].includes(type)) {
    kind = type == "socks5" ? type : "http"
    if (udp) NodeInvalid("无法在 Quantumult X 节点中保留此代理的 UDP 中继")
    if (NodeBool(options["always-use-connect"], false)) NodeInvalid("无法等价保留 Loon 的强制 HTTP CONNECT")
    if (auth.length) fields.push("username=" + auth[0], "password=" + auth[1])
    var tls = NodeBool(options["over-tls"], type == "https")
    if (type == "https" && !tls) NodeInvalid("HTTPS 与关闭 TLS 的参数冲突")
    var sni = LoonTLSFields(options, tls, host, LoonSNI(options), fields)
    if (tls) fields.push("over-tls=true")
    if (sni) fields.push("tls-host=" + sni)
  } else {
    var tls = NodeBool(options["over-tls"], type == "trojan" || type == "anytls")
    var network = (options.transport || (NodeBool(options.ws, false) ? "ws" : "tcp")).toLowerCase()
    if (network == "http" && type == "trojan") network = "ws"
    if (!["tcp", "ws", "http"].includes(network) || type == "anytls" && network != "tcp") {
      return NodeTransportSkip(type, network, source)
    }
    if (network == "http" && tls) NodeInvalid("无法等价保留 HTTP 传输的 TLS")
    if (!tls && (type == "trojan" || type == "anytls")) NodeInvalid("当前目标格式要求此节点启用 TLS")
    if (type == "vless" && options["encryption-mode"] && options["encryption-mode"] != "none") {
      NodeInvalid("无法等价保留 Loon VLESS 的 Encryption 设置")
    }
    var obfs = network == "ws" ? tls ? "wss" : "ws" : network == "http" ? "http" : ""
    if (!obfs && tls) fields.push(type == "vmess" || type == "vless" ? "obfs=over-tls" : "over-tls=true")
    if (obfs) fields.push("obfs=" + obfs)
    var sni = LoonTLSFields(options, tls, host, LoonSNI(options), fields)
    var legacyHost = (options["ws-headers"] ?? "").match(/^Host:\s*([^,]+)$/i)?.[1]
    if (options["ws-headers"] && (!legacyHost || options.host && options.host != legacyHost)) {
      NodeInvalid("无法等价保留 Loon WebSocket 请求头")
    }
    var wsHost = options.host || legacyHost
    var overHost = obfs == "wss" ? TLSWebSocketHost(sni, wsHost) : TLSHostValue(sni || wsHost)
    if (overHost) fields.push((obfs || type == "vmess" || type == "vless" ? "obfs-host=" : "tls-host=") + overHost)
    if (options.path && options["ws-path"] && options.path != options["ws-path"]) {
      NodeInvalid("Loon 传输路径设置冲突")
    }
    var path = options.path || options["ws-path"]
    if (path && obfs) fields.push("obfs-uri=" + LoonSafeOption(path))
    if (type == "vmess") {
      var method = {auto: "aes-128-gcm", "chacha20-ietf-poly1305": "chacha20-poly1305"}[auth[0]] || auth[0]
      if (!["none", "aes-128-gcm", "chacha20-poly1305"].includes(method)) NodeInvalid("无法等价保留 Loon VMess 加密方式")
      fields.push("method=" + method)
      if (options.alterid !== undefined) {
        if (!/^\d+$/.test(options.alterid)) NodeInvalid("VMess alterId 无效")
        fields.push("aead=" + (Number(options.alterid) == 0))
      }
    }
    if (type == "vless") {
      fields.push("method=none")
      if (options.flow) {
        if (options.flow != "xtls-rprx-vision" || network != "tcp" || !tls) {
          NodeInvalid("无法等价保留 Loon VLESS 的 flow")
        }
        fields.push("vless-flow=xtls-rprx-vision")
      }
    }
    var password = auth[auth.length - 1]
    if (["vmess", "vless"].includes(type) &&
        !/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(password)) NodeInvalid("VMess/VLESS UUID 无效")
    fields.push("password=" + password)
  }
  if (udp !== undefined) fields.push("udp-relay=" + udp)
  if (options["fast-open"] !== undefined) fields.push("fast-open=" + NodeBool(options["fast-open"]))
  if (options["test-url"]) fields.push("server_check_url=" + LoonSafeOption(options["test-url"]))
  return kind + "=" + [...fields, "tag=" + name].join(", ")
}

function LoonSafeOption(value) {
  if (!NodeSafeValue(value)) NodeInvalid("Loon 参数值无法安全表示")
  return value
}

////////////////////

function ValidateClashNode(node, source) {
  var type = node.type
  try {
    node.server = NodeHost(node.server)
    NodePort(node.port)
  } catch (err) {
    return NodeSkip(type, err.nodeReason, false, source)
  }
  if ((type == "vmess" || type == "vless") && !LegacyNodeValue(node.uuid)) {
    return NodeSkip(type, "UUID 缺失或无效", false, source)
  }
  if (["ss", "ssr", "trojan", "anytls"].includes(type) && !LegacyNodeValue(node.password)) {
    return NodeSkip(type, "认证密码缺失或无效", false, source)
  }
  if ((type == "ss" || type == "ssr") && !LegacyNodeValue(node.cipher)) {
    return NodeSkip(type, "加密方式缺失或无效", false, source)
  }
  if (type == "ssr" && (!LegacyNodeValue(node.protocol) || !LegacyNodeValue(node.obfs))) {
    return NodeSkip(type, "SSR 协议或混淆方式缺失或无效", false, source)
  }

  if (type == "ss") {
    var plugin = node.plugin
    var options = node["plugin-opts"]
    if (plugin || options) {
      var modes = !plugin || /^(?:obfs|simple-obfs|obfs-local)$/.test(plugin) ? ["http", "tls"] : []
      if (!plugin || plugin == "v2ray-plugin") modes.push("websocket")
      if (!options || !modes.includes(options.mode)) {
        return NodeSkip("ss", "无法等价转换 Clash SS 的插件", true, source)
      }
    }
  }

  if (node.tls !== undefined) node.tls = NodeBool(node.tls)
  if (["shadow-tls-opts", "restls-opts", "jls-opts", "tlsmirror-opts"].some(key =>
      node[key] && Object.keys(node[key]).length) || NodeBool(node["ech-opts"]?.enable, false)) {
    NodeInvalid("无法等价保留 Clash 节点的 ShadowTLS 或其他 TLS 扩展")
  }
  if (type == "vless" && node.encryption && node.encryption != "none") {
    NodeInvalid("无法等价保留 Clash VLESS 的 Encryption 设置")
  }
  if (type == "vmess" || type == "trojan" || type == "vless") {
    var network = node.network || "tcp"
    var supported = type == "vmess" ? ["tcp", "ws", "http"] : ["tcp", "ws"]
    if (!supported.includes(network)) return NodeTransportSkip(type, network, source)
    if (network == "http" && node.tls) {
      return NodeSkip(type, "无法等价保留 HTTP 传输的 TLS", true, source)
    }
    var wsOptions = node["ws-opts"]
    if (network == "ws" && wsOptions && NodeBool(wsOptions["v2ray-http-upgrade"], false)) {
      return NodeTransportSkip(type, "httpupgrade", source)
    }
  }
  return true
}

// Clash parser
function ClashProviderNodes(providers, urlGroups) {
  var nodes = []
  var issues = new Map()
  function skipped(reason) {
    issues.set(reason, (issues.get(reason) || 0) + 1)
  }
  function hasOptions(settings, keys) {
    return keys.some(key => settings[key] && (typeof settings[key] != "object" || Object.keys(settings[key]).length))
  }
  function addRemote(address, parameters = "", interval) {
    // HTTP 请求不使用源 fragment，避免把它误当成 QuanX 解析参数。
    var url = typeof address == "string" ? address.split("#", 1)[0] : ""
    var endpoint = /^https?:\/\/(\[[a-f\d:.]+\]|[a-z\d.-]+)(?::(\d{1,5}))?(?=[/?]|$)/i.exec(url)
    var host = endpoint && endpoint[1]
    if (!host || !(NodeHostname(host) || host.startsWith("[") && IsBareIPv6(host.slice(1, -1))) ||
        endpoint[2] && (Number(endpoint[2]) < 1 || Number(endpoint[2]) > 65535) ||
        url == link0.split("#", 1)[0]) {
      return skipped("HTTP 地址无效或指向当前资源")
    }
    var target = url + parameters
    if (clashProviderEntries.has(target)) return
    var entry = ResourceRemoteEntry(target, "Clash 子订阅 " + (clashProviderEntries.size + 1))
    if (entry) clashProviderEntries.set(target, entry + (interval === undefined ? "" : ", update-interval=" + interval))
    else skipped("HTTP 地址无法用于添加资源")
  }
  for (var provider of Object.values(providers || {})) {
    // Stash 的远程代理集可省略 type。
    var type = provider?.type
    if (type === undefined && typeof provider?.url == "string") type = "http"
    if (!provider || typeof provider != "object" || !["inline", "http"].includes(type)) {
      skipped("需要手动导入 file 或未知类型")
      continue
    }
    if (provider["age-secret-key"]) {
      skipped("订阅需要解密，请在支持的客户端中处理")
      continue
    }
    if (hasOptions(provider, ["filter", "exclude-filter", "exclude-type", "override", "dialer-proxy", "proxy"])) {
      skipped("含需要手动保留的筛选、覆盖或请求设置")
      continue
    }
    var parameters = ""
    if (hasOptions(provider, ["header"]) && hasOptions(provider, ["headers"])) {
      skipped("同时设置了 header 和 headers，请检查请求头")
      continue
    }
    var headers = hasOptions(provider, ["header"]) ? provider.header : provider.headers ?? provider.header
    if (headers != null) {
      var keys = typeof headers == "object" && !Array.isArray(headers) ? Object.keys(headers) : null
      if (!keys || keys.length && (type != "http" || keys.length != 1 || keys[0].toLowerCase() != "user-agent")) {
        skipped("含无法保留的请求头")
        continue
      }
      if (keys.length) {
        var agent = headers[keys[0]]
        if (Array.isArray(agent) && agent.length == 1) agent = agent[0]
        if (typeof agent != "string" || !agent.trim() || /[\x00-\x1f\x7f-\x9f\u2028\u2029]/.test(agent)) {
          skipped("User-Agent 无效或含多个值")
          continue
        }
        if (!(version >= 921)) {
          skipped("保留 User-Agent 需要 Quantumult X build 921+")
          continue
        }
        try { parameters = "#user-agent=" + encodeURIComponent(agent.trim()) }
        catch (err) {
          skipped("User-Agent 无效或含多个值")
          continue
        }
      }
    }
    if (type == "inline") {
      if (Array.isArray(provider.payload)) {
        for (var node of provider.payload) nodes.push(node)
      } else skipped("inline 缺少有效的 payload 列表")
    } else {
      var interval = provider.interval
      if (interval != null && (!/^[1-9]\d*$/.test(String(interval)) || !Number.isSafeInteger(Number(interval)))) {
        skipped("无法保留显式的子订阅刷新间隔")
        continue
      }
      addRemote(provider.url, parameters, interval == null ? undefined : Number(interval))
    }
  }
  for (var group of urlGroups) {
    if (!Array.isArray(group["use-url"])) skipped("use-url 必须是 URL 列表")
    else if (hasOptions(group, ["filter", "exclude-filter", "exclude-type"])) skipped("use-url 所在代理组含需手动保留的筛选")
    else for (var url of group["use-url"]) addRemote(url)
  }
  for (var [reason, count] of issues) nodeIssues.push("Clash provider " + count + " 个未导入" + noticeSeparator + reason + "。")
  return nodes
}

function Clash2QX(cnt, sourceText = cnt, sources = [], flowKeys) {
  var config
  var records
  var text = cnt.trim()
  if (text.startsWith("{") || text.startsWith("[")) {
    try { config = JSON.parse(text) }
    catch (err) {}
  }
  if (config === undefined) {
    var yaml = new YAML()
    config = yaml.parse(text)
    if (yaml.errors.length) NodeInvalid("Clash YAML 结构无效，请检查缩进、引号和锚点。")
    if (sourceText == cnt && yaml.proxyRecords.length) records = yaml.proxyRecords
  }
  var providers = config && config["proxy-providers"]
  if (providers !== undefined && (!providers || typeof providers != "object" || Array.isArray(providers))) {
    nodeIssues.push("Clash 的 proxy-providers 必须是映射。")
    providers = {}
  }
  var groups = config && config["proxy-groups"]
  var urlGroups = Array.isArray(groups) ? groups.filter(group => group && group["use-url"] !== undefined) : []
  var bb = typeU == "clash" && Array.isArray(config) ? config : config && config.proxies
  var invalidProxies = bb !== undefined && !Array.isArray(bb)
  if (!Array.isArray(bb)) {
    if (!providers && !urlGroups.length) throw new Error("Clash proxies must be a list")
    if (bb !== undefined) nodeIssues.push("Clash 的 proxies 必须是列表。")
    bb = []
  }
  var directCount = bb.length
  if (providers || urlGroups.length) bb = bb.concat(ClashProviderNodes(providers, urlGroups))
  nodeCounts.emptyList = bb.length == 0 && !invalidProxies
  records ||= ClashSourceRecords(sourceText, sourceText != cnt, flowKeys)
  var nodelist=[]
  for (var i = 0; i < bb.length; i++) {
    var typecc = ""
    var exact = records.length == directCount && i < directCount
    var raw = exact ? records[i] : JSON.stringify(bb[i])
    var source = {format: "Clash", raw, fields: !exact}
    try {
      var node = bb[i]
      typecc = node && node.type
      if (node?.["dialer-proxy"]) {
        NodeSkip(typecc, "无法保留 dialer-proxy 指定的上游代理", true, source)
        continue
      }
      if (typeof typecc == "string" && /^mieru$/i.test(typecc)) {
        node = MieruConvert("clash", node, source)
        if (node) {
          nodelist.push(node)
          sources.push(source)
        }
        continue
      }
      if (HY2Type(typecc)) {
        node = HY2Convert("clash", node, source)
        if (node) {
          nodelist.push(node)
          sources.push(source)
        }
        continue
      }
      if (["ss", "ssr", "vmess", "trojan", "http", "socks5", "vless", "anytls"].includes(typecc) &&
          !ValidateClashNode(node, source)) continue
      if (typecc == "ss") {
        node = CSS2QX(node)
      } else if (typecc == "ssr"){
        node = CSSR2QX(node)
      } else if (typecc == "vmess"){
        node = CV2QX(node)
      } else if (typecc == "trojan"){
        node = CT2QX(node)
      } else if (typecc == "http"){
        node = CH2QX(node)
      } else if (typecc == "socks5"){
        node = CS52QX(node)
      } else if (typecc == "vless"){
        node = CVL2QX(node)
      } else if (typecc == "anytls") {
        if (!(version > 913)) {
          NodeSkip("anytls", "需要 Quantumult X build 914+", true, source)
          continue
        }
        node = CTLS2QX(node)
      } else {
        NodeSkip(typecc, typecc ? unsupportedProtocolMessage : "缺少 Clash 节点类型", !!typecc, source)
        continue
      }
      if (!node) continue
      node = Pudp0 != 0 ? XUDP(node, Pudp0) : node
      node = Ptfo0 != 0 ? XTFO(node, Ptfo0) : node
      node = node.replace(/^([^,]*)\s+/g, (match, endpoint) => endpoint.replace(/\s+/g, ""))
      nodelist.push(node)
      sources.push(source)
    } catch (err) {
      NodeSkip(typecc, err.nodeReason || "无法读取 Clash 节点字段", !!err.nodeReason, source)
    }
  }
  return nodelist.join("\n")
}

/*
Clash YAML name Unicode 修复说明 ⟦2026-07-06 18:50:58 +08⟧
----------------------------------------------------------
仅改动 resource-parser-r.js。
修复 Clash YAML server name 中双层转义 Unicode 未还原的问题：
  - "\\U0001F534"、"\U0001F534" 均会还原为对应 emoji/字符
  - 新增解码限定在 Clash 节点 name -> QuanX tag，不扩大 YAML 全局字段处理范围
----------------------------------------------------------
*/
function ClashNameFix(name) {
  var text = typeof name == "undefined" || name === null ? "" : String(name);
  function safeCodePoint(fallback, hex) {
    var code = parseInt(hex, 16);
    if (!isFinite(code) || code < 0 || code > 0x10FFFF) {
      return fallback;
    }
    return String.fromCodePoint(code);
  }
  return text
    .replace(/\\\\U([0-9A-Fa-f]{8})/g, function(match, hex) {
      return safeCodePoint(match, hex);
    })
    .replace(/\\U([0-9A-Fa-f]{8})/g, function(match, hex) {
      return safeCodePoint(match, hex);
    })
    .replace(/\\\\u\{([0-9A-Fa-f]+)\}/g, function(match, hex) {
      return safeCodePoint(match, hex);
    })
    .replace(/\\u\{([0-9A-Fa-f]+)\}/g, function(match, hex) {
      return safeCodePoint(match, hex);
    })
    .replace(/\\\\u([0-9A-Fa-f]{4})/g, function(match, hex) {
      return String.fromCharCode(parseInt(hex, 16));
    })
    .replace(/\\u([0-9A-Fa-f]{4})/g, function(match, hex) {
      return String.fromCharCode(parseInt(hex, 16));
    });
}

function ClashReality(node, format = "Clash", wsHost) {
  var reality = node["reality-opts"]
  if (reality === undefined || reality && typeof reality == "object" &&
      !Array.isArray(reality) && !Object.keys(reality).length) return null
  if (!Number.isInteger(version) || version < 887) NodeInvalid("REALITY 需要 Quantumult X build 887+")
  if (!reality || typeof reality != "object" || Array.isArray(reality)) NodeInvalid(format + " REALITY 参数无效")
  if ((node.type == "vmess" || node.type == "vless") && !node.tls || node.type == "trojan" && node.tls === false) {
    NodeInvalid("REALITY 需要启用 TLS 传输")
  }
  if (Object.keys(reality).some(key => !["public-key", "short-id", "support-x25519mlkem768"].includes(key)) ||
      NodeBool(reality["support-x25519mlkem768"], false) ||
      ["fingerprint", "certificate", "private-key", "ca", "ca-str", "name-cert-verify"].some(key => node[key]) ||
      node["ech-opts"] && NodeBool(node["ech-opts"].enable, false)) {
    NodeInvalid("当前目标格式无法等价保留此 " + format + " REALITY 的 TLS 扩展")
  }
  var key = reality["public-key"]
  var shortId = reality["short-id"]
  if (typeof key != "string" || !/^(?:[A-Za-z0-9+/]{43}|[A-Za-z0-9_-]{43})=?$/.test(key) ||
      shortId !== undefined && (typeof shortId != "string" || !/^(?:[a-f\d]{2}){0,8}$/i.test(shortId))) {
    NodeInvalid(format + " REALITY 公钥或 Short ID 格式无效")
  }
  var sni = node.type == "trojan" ? node.sni : node.servername
  if (!sni && (node.type == "vmess" || node.type == "vless") && node.network == "ws") sni = wsHost
  if (sni === undefined || sni === "") sni = node.server
  if (!NodeHostname(sni) || IsIPv4(sni)) NodeInvalid(format + " REALITY 需要有效的 SNI 域名")
  var fields = "reality-base64-pubkey=" + key
  if (shortId !== undefined) fields += ", reality-hex-shortid=" + shortId
  return {sni, fields}
}

function ClashTLSCert(node, options = node) {
  if (node["reality-opts"] && node["reality-opts"]["public-key"]) {
    NodeInvalid("当前转换无法保留此 Clash 节点的 REALITY 设置")
  }
  if (["fingerprint", "certificate", "private-key", "ca", "ca-str"].some(key => options[key] || node[key])) {
    NodeInvalid("当前目标格式无法等价保留 Clash 指纹、CA 或客户端证书")
  }
  var verification = TLSCertParam(Pcert0, TLSFromSkipVerify(
    options["skip-cert-verify"] ?? node["skip-cert-verify"],
    options["name-cert-verify"] ?? node["name-cert-verify"]
  ))
  var alpn = Palpn || TLSALPNList(options.alpn ?? node.alpn)
  return verification + (alpn ? ", tls-alpn=" + alpn : "")
}

function ClashTransportHost(headers, network) {
  if (headers == null) return ""
  if (typeof headers != "object" || Array.isArray(headers)) NodeInvalid("Clash " + network + " 请求头无效")
  var keys = Object.keys(headers)
  if (!keys.length) return ""
  if (keys.length != 1 || keys[0].toLowerCase() != "host") {
    NodeInvalid("无法等价保留 Clash " + network + " 的自定义请求头")
  }
  var value = headers[keys[0]]
  if (network == "HTTP" && Array.isArray(value) && value.length == 1) value = value[0]
  return TLSHostValue(value)
}

function ClashWebSocket(node) {
  var options = node["ws-opts"] ?? {}
  if (typeof options != "object" || Array.isArray(options)) NodeInvalid("Clash WebSocket 参数无效")
  if (options["max-early-data"] != null && !/^(?:0)?$/.test(String(options["max-early-data"]))) {
    NodeInvalid("无法等价保留 Clash WebSocket Early Data")
  }
  var host = ClashTransportHost(options.headers, "WebSocket")
  var legacyHost = ClashTransportHost(node["ws-headers"], "WebSocket")
  var path = options.path || node["ws-path"]
  if (host && legacyHost && host.toLowerCase() != legacyHost.toLowerCase() ||
      options.path && node["ws-path"] && options.path != node["ws-path"]) {
    NodeInvalid("Clash WebSocket 的现行与旧式设置冲突")
  }
  if (path && (!NodeSafeValue(path) || /\s/.test(path))) NodeInvalid("Clash WebSocket 路径无法安全表示")
  return {host: host || legacyHost, path}
}

function ClashHTTPTransport(node) {
  var options = node["http-opts"] ?? {}
  if (typeof options != "object" || Array.isArray(options)) NodeInvalid("Clash HTTP 传输参数无效")
  if (options.method && options.method != "GET") NodeInvalid("无法等价保留 Clash HTTP 传输的请求方法")
  var paths = options.path ?? []
  if (!Array.isArray(paths) || paths.length > 1 || paths.length && (!NodeSafeValue(paths[0]) || !/^\/\S*$/.test(paths[0]))) {
    NodeInvalid("无法等价保留 Clash HTTP 传输的路径设置")
  }
  return {host: ClashTransportHost(options.headers, "HTTP"), path: paths[0]}
}

function ClashUDP(node) {
  return "udp-relay=" + NodeBool(node.udp, node.type == "anytls")
}

//Clash ss type server
function CSS2QX(cnt) {
  tag = "tag="+ClashNameFix(cnt.name)
  ipt = cnt.server+":"+cnt.port
  pwd = "password=" + cnt.password
  mtd = "method="+ cnt.cipher
  udp = ClashUDP(cnt)
  uot = cnt["udp-over-tcp"] ?  "udp-over-tcp=true" : "udp-over-tcp=false"
  tfo = cnt.tfo ? "fast-open=true" : "fast-open=false"
  obfs = cnt["plugin-opts"] ? "obfs=" + cnt["plugin-opts"].mode : ""
  ohost = cnt["plugin-opts"] && cnt["plugin-opts"].host ? "obfs-host=" + cnt["plugin-opts"].host : ""
  ouri = ""
  cert = ""
  if (obfs.indexOf("websocket") != -1) {
      obfs = NodeBool(cnt["plugin-opts"].tls, false) ? "obfs=wss" : "obfs=ws"
      ohost = cnt["plugin-opts"].host? "obfs-host=" + cnt["plugin-opts"].host:""
      ouri = cnt["plugin-opts"].path? "obfs-uri=" + cnt["plugin-opts"].path: ""
    if (obfs == "obfs=wss") cert = ClashTLSCert(cnt, cnt["plugin-opts"])
  }
  node = "shadowsocks="+[ipt, pwd, mtd, udp, uot, tfo, obfs, ohost, ouri, cert, tag].filter(Boolean).join(", ")
  return node
}

//Clash ssr type server
function CSSR2QX(cnt) {
  tag = "tag="+ClashNameFix(cnt.name)
  ipt = cnt.server+":"+cnt.port
  pwd = "password=" + cnt.password
  mtd = "method="+ cnt.cipher
  udp = ClashUDP(cnt)
  tfo = cnt.tfo ? "fast-open=true" : "fast-open=false"
  prot = "ssr-protocol=" + cnt.protocol
  ohost=""
  ppara=""
  if(cnt["protocolparam"]) {
    cnt["protocol-param"] = cnt["protocolparam"]
  }
  if (typeof(cnt["protocol-param"]) == "string") {
    ppara = "ssr-protocol-param=" + cnt["protocol-param"]
  } else if (typeof(cnt["protocol-param"]) == "object") {
    ppara = "ssr-protocol-param=" + JSON.stringify(cnt["protocol-param"]).replace(/{|}|\s|"/g,"")
  }
  obfs = "obfs=" + cnt.obfs
  if ( cnt["obfs-param"]) {
     ohost = "obfs-host=" + cnt["obfs-param"]
  } else if (cnt["obfsparam"]) {
     ohost = "obfs-host=" + cnt["obfsparam"]
  }
 
  node = "shadowsocks="+[ipt, pwd, mtd, udp, tfo, prot, ppara, obfs, ohost, tag].filter(Boolean).join(", ")
  //console.log(node)
  return node
}


//Clash vmess type server
function CV2QX(cnt) {
  var transport = cnt.network == "ws" ? ClashWebSocket(cnt) : cnt.network == "http" ? ClashHTTPTransport(cnt) : {}
  var reality = ClashReality(cnt, "Clash", transport.host)
  var cipher = !cnt.cipher || cnt.cipher == "auto" ? "aes-128-gcm" : cnt.cipher
  if (!["none", "aes-128-gcm", "chacha20-poly1305", "chacha20-ietf-poly1305"].includes(cipher)) {
    NodeInvalid("当前目标格式无法等价保留此 Clash VMess 加密方式")
  }
  tag = "tag="+ClashNameFix(cnt.name)
  ipt = cnt.server+":"+cnt.port
  pwd = "password=" + cnt.uuid
  mtd = "method=" + cipher
  udp = ClashUDP(cnt)
  tfo = cnt.tfo ? "fast-open=true" : "fast-open=false"
  obfs = ""
  if (cnt.network == "ws" && cnt.tls) {
    obfs = "obfs=wss"
  } else if (cnt.network == "ws"){
    obfs = "obfs=ws"
  } else if (cnt.network == "http"){
    obfs = "obfs=http"
  } else if (cnt.tls){
    obfs = "obfs=over-tls"
  }
  var host = transport.host
  var sni = reality ? reality.sni : cnt.servername
  if (cnt.tls) host = cnt.network == "ws" ? TLSWebSocketHost(sni, host) : TLSHostValue(sni || host)
  else if (cnt.network == "ws" && !host) host = TLSHostValue(cnt.servername)
  ohost = host ? "obfs-host=" + host : ""
  ouri = transport.path ? "obfs-uri=" + transport.path : ""
  cert = cnt.tls && !reality ? ClashTLSCert(cnt) : ""
  caead = cnt["alterId"] && cnt["alterId"]!=0? "aead=false" : "" // aead 选项
  //caead = cnt["alterId"] == 0? "aead=true" : caead // aead 选项
  //caead=""
  //$notify(cert)
  node = "vmess="+[ipt, pwd, mtd, udp, tfo, obfs, ohost, ouri, cert, reality && reality.fields, caead, tag].filter(Boolean).join(", ")
  //console.log(node)
  return node
}


//Clash Trojan
function CT2QX(cnt) {
  tag = "tag="+ClashNameFix(cnt.name)
  ipt = cnt.server+":"+cnt.port
  pwd = "password=" + cnt.password
  otls = "over-tls=true"
  opath=""
  var reality = ClashReality(cnt)
  var sni = reality ? reality.sni : TLSHostValue(cnt.sni)
  ohost = sni ? "tls-host=" + sni : ""
  cert = reality ? "" : ClashTLSCert(cnt)
  tls13 = reality ? "" : PTls13 == 1 ? "tls13=true" : "tls13=false"
  udp = ClashUDP(cnt)
  tfo = cnt.tfo ? "fast-open=true" : "fast-open=false"
  if (cnt.network=="ws") { //wss类型
    otls = "obfs=wss"
    var transport = ClashWebSocket(cnt)
    opath = transport.path ? "obfs-uri=" + transport.path : ""
    var wsHost = TLSWebSocketHost(sni, transport.host)
    ohost = wsHost ? "obfs-host=" + wsHost : ""
  }
  node = "trojan="+[ipt, pwd, otls, opath, ohost, cert, reality && reality.fields, tls13, udp, tfo, tag].filter(Boolean).join(", ")
  //console.log(node)
  return node
}

// Clash Anytls 2026-04-15

function CTLS2QX(cnt) {
  tag = "tag="+ClashNameFix(cnt.name)
  ipt = cnt.server+":"+cnt.port
  pwd = "password=" + cnt.password
  otls = "over-tls=true"
  opath=""
  var sni = TLSHostValue(cnt.sni)
  ohost = sni ? "tls-host=" + sni : ""
  cert = ClashTLSCert(cnt)
  pudp = ClashUDP(cnt)
  node = "anytls="+[ipt, pwd, otls, ohost, pudp, cert, tag].filter(Boolean).join(", ")
  //console.log(node)
  return node
}

// Clash http
function CH2QX(cnt){
    tag = "tag="+ClashNameFix(cnt.name)
    ipt = cnt.server+":"+cnt.port
    uname = cnt.username ? "username=" + cnt.username : ""
    pwd = cnt.password && typeof(cnt.password) == "string" ? "password=" + cnt.password : ""
    tls = cnt.tls ? "over-tls=true" : ""
    var sni = cnt.tls && TLSHostValue(cnt.sni)
    cert = cnt.tls ? ClashTLSCert(cnt) : ""
    node = "http="+[ipt, uname, pwd, tls, sni ? "tls-host=" + sni : "", cert, tag].filter(Boolean).join(", ")
    //console.log(node)
    return node
}

// Clash socks5
function CS52QX(cnt){
    tag = "tag="+ClashNameFix(cnt.name)
    ipt = cnt.server+":"+cnt.port
    uname = cnt.username ? "username=" + cnt.username : ""
    pwd = cnt.password && typeof(cnt.password) == "string" ? "password=" + cnt.password : ""
    tls = cnt.tls ? "over-tls=true" : ""
    var sni = cnt.tls && TLSHostValue(cnt.sni)
    cert = cnt.tls ? ClashTLSCert(cnt) : ""
    node = "socks5="+[ipt, uname, pwd, tls, sni ? "tls-host=" + sni : "", cert, tag].filter(Boolean).join(", ")
    //console.log(node)
    return node
}

// clash vless type ,2026-01-07
function CVL2QX(cnt){
  var transport = cnt.network == "ws" ? ClashWebSocket(cnt) : {}
  var reality = ClashReality(cnt, "Clash", transport.host)
  if (cnt.flow && (cnt.flow != "xtls-rprx-vision" || !cnt.tls || (cnt.network || "tcp") != "tcp")) {
    NodeInvalid("无法等价保留 Clash VLESS 的 flow")
  }
  tag = "tag="+ClashNameFix(cnt.name).replace(/(\"|\')/gi,"")
  ipt = cnt.server+":"+cnt.port
  pwd = "password=" + cnt.uuid
  mtd = "method=none" //cnt.cipher
  udp = ClashUDP(cnt)
  tfo = cnt.tfo ? "fast-open=true" : "fast-open=false"
  obfs = ""
  if (cnt.network == "ws" && cnt.tls) {
    obfs = "obfs=wss"
  } else if (cnt.network == "ws"){
    obfs = "obfs=ws"
  } else if (cnt.tls){
    obfs = "obfs=over-tls"
  }
  vfl=cnt.flow? "vless-flow=xtls-rprx-vision":""
  var host = transport.host
  var sni = reality ? reality.sni : cnt.servername
  if (cnt.tls) host = cnt.network == "ws" ? TLSWebSocketHost(sni, host) : TLSHostValue(sni)
  else if (cnt.network == "ws" && !host) host = TLSHostValue(cnt.servername)
  ohost = host ? "obfs-host=" + host : ""

  puri = transport.path ? "obfs-uri=" + transport.path : ""

  cert = cnt.tls && !reality ? ClashTLSCert(cnt) : ""
  //$notify(cert)
  node = "vless="+[ipt, pwd, mtd, udp, tfo, obfs, ohost, puri, vfl, reality && reality.fields, cert, tag].filter(Boolean).join(", ")
  //console.log(node)
  return node
}

// UDP/TFO 参数 (强制 surge/quanx 类型转换)
function XUDP(cnt,pudp) {
  var udp = pudp != -1 && /^(shadowsocks|trojan|vmess|vless|anytls)/.test(cnt.trim()) ? "udp-relay=true, " : "udp-relay=false, "
  if(cnt.indexOf("udp-relay") != -1){
    var cnt0 = cnt.replace(RegExp("udp\-relay.*?\,", "gmi"), udp)
  }else{
    var cnt0 = cnt.replace(new RegExp("tag.*?\=", "gmi"), udp+"tag=")
  }
  //console.log("UDP-Handle","",cnt0)
  return cnt0
}

function XTFO(cnt,ptfo) {
    var tfo = ptfo == 1? "fast-open=true, " : "fast-open=false, "
    if(cnt.indexOf("fast-open") != -1){
        var cnt0 = cnt.replace(RegExp("fast\-open.*?\,", "gmi"), tfo)
    }else{
        var cnt0 = cnt.replace(RegExp("tag.*?\=", "gmi"), tfo+"tag=")
    }
    return cnt0
}


// udp-over-tcp=true  开启
function UOT(cnt) {
  cnts=cnt.replace(/\s*/g,"")
  if(/^shadowsocks=/.test(cnts)) {
    cnt= cnts.indexOf("udp-over-tcp")!=-1? cnt.replace(/udp-over-tcp\s*\=\s*false/g,"udp-over-tcp=true") : cnt+", udp-over-tcp=true"
    
  }
  return cnt
}

//比较完美的一款 base64 encode/decode 工具
/*
 *  base64.js: https://github.com/dankogai/js-base64#readme
 *
 *  Licensed under the BSD 3-Clause License.
 *    http://opensource.org/licenses/BSD-3-Clause
 *
 *  References:
 *    http://en.wikipedia.org/wiki/Base64
 */
//base64 完毕
function Base64Code() {
    // constants
    var b64chars
        = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    var b64tab = function (bin) {
        var t = {};
        for (var i = 0, l = bin.length; i < l; i++) t[bin.charAt(i)] = i;
        return t;
    }(b64chars);
    var fromCharCode = String.fromCharCode;
    // encoder stuff
    var cb_utob = function (c) {
        if (c.length < 2) {
            var cc = c.charCodeAt(0);
            return cc < 0x80 ? c
                : cc < 0x800 ? (fromCharCode(0xc0 | (cc >>> 6))
                    + fromCharCode(0x80 | (cc & 0x3f)))
                    : (fromCharCode(0xe0 | ((cc >>> 12) & 0x0f))
                        + fromCharCode(0x80 | ((cc >>> 6) & 0x3f))
                        + fromCharCode(0x80 | (cc & 0x3f)));
        } else {
            var cc = 0x10000
                + (c.charCodeAt(0) - 0xD800) * 0x400
                + (c.charCodeAt(1) - 0xDC00);
            return (fromCharCode(0xf0 | ((cc >>> 18) & 0x07))
                + fromCharCode(0x80 | ((cc >>> 12) & 0x3f))
                + fromCharCode(0x80 | ((cc >>> 6) & 0x3f))
                + fromCharCode(0x80 | (cc & 0x3f)));
        }
    };
    var re_utob = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g;
    var utob = function (u) {
        return u.replace(re_utob, cb_utob);
    };
    var cb_encode = function (ccc) {
        var padlen = [0, 2, 1][ccc.length % 3],
            ord = ccc.charCodeAt(0) << 16
                | ((ccc.length > 1 ? ccc.charCodeAt(1) : 0) << 8)
                | ((ccc.length > 2 ? ccc.charCodeAt(2) : 0)),
            chars = [
                b64chars.charAt(ord >>> 18),
                b64chars.charAt((ord >>> 12) & 63),
                padlen >= 2 ? '=' : b64chars.charAt((ord >>> 6) & 63),
                padlen >= 1 ? '=' : b64chars.charAt(ord & 63)
            ];
        return chars.join('');
    };
    var btoa = function (b) {
        return b.replace(/[\s\S]{1,3}/g, cb_encode);
    };
    // var _encode = function(u) {
    //  var isUint8Array = Object.prototype.toString.call(u) === '[object Uint8Array]';
    //  return isUint8Array ? u.toString('base64')
    //    : btoa(utob(String(u)));
    // }
    this.encode = function (u) {
        var isUint8Array = Object.prototype.toString.call(u) === '[object Uint8Array]';
        return isUint8Array ? u.toString('base64')
            : btoa(utob(String(u)));
    }
    var uriencode = function (u, urisafe) {
        return !urisafe
            ? _encode(u)
            : _encode(String(u)).replace(/[+\/]/g, function (m0) {
                return m0 == '+' ? '-' : '_';
            }).replace(/=/g, '');
    };
    var encodeURI = function (u) { return uriencode(u, true) };
    // decoder stuff
    var re_btou = /[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g;
    var cb_btou = function (cccc) {
        switch (cccc.length) {
            case 4:
                var cp = ((0x07 & cccc.charCodeAt(0)) << 18)
                    | ((0x3f & cccc.charCodeAt(1)) << 12)
                    | ((0x3f & cccc.charCodeAt(2)) << 6)
                    | (0x3f & cccc.charCodeAt(3)),
                    offset = cp - 0x10000;
                return (fromCharCode((offset >>> 10) + 0xD800)
                    + fromCharCode((offset & 0x3FF) + 0xDC00));
            case 3:
                return fromCharCode(
                    ((0x0f & cccc.charCodeAt(0)) << 12)
                    | ((0x3f & cccc.charCodeAt(1)) << 6)
                    | (0x3f & cccc.charCodeAt(2))
                );
            default:
                return fromCharCode(
                    ((0x1f & cccc.charCodeAt(0)) << 6)
                    | (0x3f & cccc.charCodeAt(1))
                );
        }
    };
    var btou = function (b) {
        return b.replace(re_btou, cb_btou);
    };
    var cb_decode = function (cccc) {
        var len = cccc.length,
            padlen = len % 4,
            n = (len > 0 ? b64tab[cccc.charAt(0)] << 18 : 0)
                | (len > 1 ? b64tab[cccc.charAt(1)] << 12 : 0)
                | (len > 2 ? b64tab[cccc.charAt(2)] << 6 : 0)
                | (len > 3 ? b64tab[cccc.charAt(3)] : 0),
            chars = [
                fromCharCode(n >>> 16),
                fromCharCode((n >>> 8) & 0xff),
                fromCharCode(n & 0xff)
            ];
        chars.length -= [0, 0, 2, 1][padlen];
        return chars.join('');
    };
    var _atob = function (a) {
        return a.replace(/\S{1,4}/g, cb_decode);
    };
    var atob = function (a) {
        return _atob(String(a).replace(/[^A-Za-z0-9\+\/]/g, ''));
    };
    // var _decode = buffer ?
    //  buffer.from && Uint8Array && buffer.from !== Uint8Array.from
    //  ? function(a) {
    //    return (a.constructor === buffer.constructor
    //        ? a : buffer.from(a, 'base64')).toString();
    //  }
    //  : function(a) {
    //    return (a.constructor === buffer.constructor
    //        ? a : new buffer(a, 'base64')).toString();
    //  }
    //  : function(a) { return btou(_atob(a)) };
    var _decode = function (u) {
        return btou(_atob(u))
    }
    this.decode = function (a, literal) {
        var decoded = _decode(
            String(a).replace(/[-_]/g, function (m0) { return m0 == '-' ? '+' : '/' })
                .replace(/[^A-Za-z0-9\+\/]/g, '')
        );
        return literal ? decoded : decoded.replace(/&gt;/g, ">").replace(/&lt;/g, "<");
    };
}


/*
YAML parser for Javascript
Author: Diogo Costa

This program is released under the MIT License as follows:

Copyright (c) 2011 Diogo Costa (costa.h4evr@gmail.com)

*/

/*
YAML parser 修复说明 ⟦2026-06-30 18:29:46 HKT⟧
----------------------------------------------------------
仅改动 function YAML() 本体，原文件 resource-parser.js 未修改。
修复重点：
1. 移除 Date.parse 自动转换，避免 http/1.1、HK:01、2026-06-30 等普通字段被误转 Date。
2. 支持单字符 key、quoted key、key:value 无空格写法、空值、顶层数组。
3. 重写注释处理，仅将行首或空白后的 # 视为注释，保留 pa#ss、URL fragment 等值。
4. 改善 flow map/flow array 解析，按引号与括号层级拆分逗号，支持引号内逗号和冒号。
5. 增加基础 anchor/alias/merge(<<) 支持，并在缩进异常时记录 errors，避免 undefined.children 崩溃。
----------------------------------------------------------
*/
function YAML() {
        var self = this;
        var errors = [];
        var reference_blocks = Object.create(null);
        var processing_time = 0;
        var lines = [];
        var sourceLines = [];
        var sourceIndexes = [];
        var cursor = 0;

        this.errors = errors;
        this.processing_time = processing_time;

        function clone(obj) {
                if (obj === null || typeof obj !== "object") {
                        return obj;
                }
                try {
                        return JSON.parse(JSON.stringify(obj));
                } catch (err) {
                        return obj;
                }
        }

        function isObject(obj) {
                return obj !== null && typeof obj === "object" && !Array.isArray(obj);
        }

        function mergeInto(target, source) {
                if (!isObject(target) || !isObject(source)) {
                        return target;
                }
                for (var key in source) {
                        if (typeof target[key] == "undefined") {
                                target[key] = clone(source[key]);
                        }
                }
                return target;
        }

        function countIndent(line) {
                var match = String(line).match(/^\s*/);
                return match ? match[0].length : 0;
        }

        function trimRight(str) {
                return String(str).replace(/\s+$/, "");
        }

        function stripComments(line) {
                var quote = "";
                var escaped = false;
                var result = "";
                for (var i = 0; i < line.length; i++) {
                        var ch = line[i];
                        if (quote) {
                                result += ch;
                                if (quote == "\"" && ch == "\\" && !escaped) {
                                        escaped = true;
                                        continue;
                                }
                                if (quote == "'" && ch == "'" && line[i + 1] == "'") {
                                        result += line[++i];
                                        continue;
                                }
                                if (ch == quote && !escaped) {
                                        quote = "";
                                }
                                escaped = false;
                                continue;
                        }
                        if (ch == "\"" || ch == "'") {
                                quote = ch;
                                result += ch;
                        } else if (ch == "#" && (i == 0 || /\s/.test(line[i - 1]))) {
                                return trimRight(result);
                        } else {
                                result += ch;
                        }
                }
                return trimRight(result);
        }

        function preProcess(src) {
                sourceLines = String(src).split("\n");
                sourceIndexes = [];
                return sourceLines
                        .map(line => stripComments(line.replace(/\r/g, "")))
                        .filter(function(line, index) {
                                var trimmed = line.trim();
                                var keep = trimmed != "" && trimmed != "---" && trimmed != "..." &&
                                        !/^%YAML[ \t]+\d+\.\d+$/.test(line);
                                if (keep) sourceIndexes.push(index);
                                return keep;
                        });
        }

        function splitTopLevel(str, delimiter) {
                var result = [];
                var buf = "";
                var quote = "";
                var escaped = false;
                var depth = 0;
                for (var i = 0; i < str.length; i++) {
                        var ch = str[i];
                        if (quote) {
                                buf += ch;
                                if (quote == "\"" && ch == "\\" && !escaped) {
                                        escaped = true;
                                        continue;
                                }
                                if (quote == "'" && ch == "'" && str[i + 1] == "'") {
                                        buf += str[++i];
                                        continue;
                                }
                                if (ch == quote && !escaped) {
                                        quote = "";
                                }
                                escaped = false;
                                continue;
                        }
                        if (ch == "\"" || ch == "'") {
                                quote = ch;
                                buf += ch;
                        } else if (ch == "[" || ch == "{") {
                                depth++;
                                buf += ch;
                        } else if (ch == "]" || ch == "}") {
                                depth--;
                                buf += ch;
                        } else if (ch == delimiter && depth == 0) {
                                result.push(buf.trim());
                                buf = "";
                        } else {
                                buf += ch;
                        }
                }
                if (buf.trim() != "" || str.trim() == "") {
                        result.push(buf.trim());
                }
                return result;
        }

        function findTopLevelColon(str) {
                var quote = "";
                var escaped = false;
                var depth = 0;
                for (var i = 0; i < str.length; i++) {
                        var ch = str[i];
                        if (quote) {
                                if (quote == "\"" && ch == "\\" && !escaped) {
                                        escaped = true;
                                        continue;
                                }
                                if (quote == "'" && ch == "'" && str[i + 1] == "'") {
                                        i++;
                                        continue;
                                }
                                if (ch == quote && !escaped) {
                                        quote = "";
                                }
                                escaped = false;
                                continue;
                        }
                        if (ch == "\"" || ch == "'") {
                                quote = ch;
                        } else if (ch == "[" || ch == "{") {
                                depth++;
                        } else if (ch == "]" || ch == "}") {
                                depth--;
                        } else if (ch == ":" && depth == 0) {
                                return i;
                        }
                }
                return -1;
        }

        function unescapeDoubleQuoted(str) {
                var escapes = {"\"": "\"", "\\": "\\", "/": "/", b: "\b", f: "\f", n: "\n", r: "\r", t: "\t"};
                return str.replace(/\\(?:U([0-9a-fA-F]{8})|u([0-9a-fA-F]{4})|x([0-9a-fA-F]{2})|(["\\\/bfnrt]))/g,
                        function(match, unicode, shortUnicode, hex, ch) {
                                if (ch) return escapes[ch];
                                var code = parseInt(unicode || shortUnicode || hex, 16);
                                return code <= 0x10ffff ? String.fromCodePoint(code) : match;
                        });
        }

        function parseKey(raw) {
                var key = String(raw).trim();
                if (/^".*"$/.test(key)) {
                        return unescapeDoubleQuoted(key.slice(1, -1));
                }
                if (/^'.*'$/.test(key)) {
                        return key.slice(1, -1).replace(/''/g, "'");
                }
                return key;
        }

        function parseKeyValue(str) {
                var idx = findTopLevelColon(str);
                if (idx <= 0) {
                        return null;
                }
                return {
                        key: parseKey(str.slice(0, idx)),
                        value: str.slice(idx + 1).trim()
                };
        }

        function parseAnchor(value) {
                var match = String(value).match(/^&([^\s]+)\s*(.*)$/);
                if (!match) {
                        return null;
                }
                return {
                        name: match[1],
                        value: match[2].trim()
                };
        }

        function processAlias(value) {
                var name = String(value).slice(1).trim();
                if (typeof reference_blocks[name] == "undefined") {
                        errors.push("Reference '" + name + "' not found");
                        return {};
                }
                return clone(reference_blocks[name]);
        }

        function parseFlowArray(value) {
                var inner = value.slice(1, -1).trim();
                if (inner == "") {
                        return [];
                }
                return splitTopLevel(inner, ",").map(value => processValue(value));
        }

        function parseFlowMap(value) {
                var inner = value.slice(1, -1).trim();
                var obj = Object.create(null);
                if (inner == "") {
                        return obj;
                }
                var parts = splitTopLevel(inner, ",");
                for (var i = 0; i < parts.length; i++) {
                        var item = parseKeyValue(parts[i]);
                        if (!item) {
                                continue;
                        }
                        var parsed = processValue(item.value, item.key);
                        if (item.key == "<<") {
                                if (Array.isArray(parsed)) {
                                        for (var j = 0; j < parsed.length; j++) {
                                                mergeInto(obj, parsed[j]);
                                        }
                                } else {
                                        mergeInto(obj, parsed);
                                }
                        } else {
                                obj[item.key] = parsed;
                        }
                }
                return obj;
        }

        function processValue(val, key) {
                val = typeof val == "undefined" || val === null ? "" : String(val).trim();
                if (val == "") {
                        return null;
                }
                if (val[0] == "*") {
                        // 兼容旧订阅中未加引号、以星号开头的节点名。
                        if (key == "name" && !(val.slice(1).trim() in reference_blocks)) return val;
                        return processAlias(val);
                }
                if (/^".*"$/.test(val)) {
                        return unescapeDoubleQuoted(val.slice(1, -1));
                }
                if (/^'.*'$/.test(val)) {
                        return val.slice(1, -1).replace(/''/g, "'");
                }
                if (val == "null" || val == "~") {
                        return null;
                }
                if (key == "name") return val;
                if (/^\[[\s\S]*\]$/.test(val)) {
                        return parseFlowArray(val);
                }
                if (/^\{[\s\S]*\}$/.test(val)) {
                        return parseFlowMap(val);
                }
                // 这些字段的数字、前导零和布尔拼写都是配置原文。
                if (/^(?:username|password|short-id)$/.test(key)) return val;
                if (val == "true") {
                        return true;
                }
                if (val == "false") {
                        return false;
                }
                if (val == ".NaN") {
                        return Number.NaN;
                }
                if (val == ".inf" || val == "+.inf") {
                        return Number.POSITIVE_INFINITY;
                }
                if (val == "-.inf") {
                        return Number.NEGATIVE_INFINITY;
                }
                if (/^[+-]?\d+$/.test(val)) {
                        return parseInt(val, 10);
                }
                if (/^[+-]?(?:\d+\.\d*|\d*\.\d+)(?:e[+-]?\d+)?$/i.test(val)) {
                        return parseFloat(val);
                }
                return val;
        }

        function parseTextBlock(indent, folded) {
                var collected = [];
                while (cursor < lines.length) {
                        var line = lines[cursor];
                        var lineIndent = countIndent(line);
                        if (lineIndent < indent) {
                                break;
                        }
                        collected.push(line.slice(Math.min(indent, line.length)));
                        cursor++;
                }
                return folded ? collected.join(" ").replace(/\s+/g, " ").trim() : collected.join("\n");
        }

        function readFlow(value, parentIndent) {
                if (!/^[\[{]/.test(value)) return value;
                var depth = 0, chunk = value;
                while (true) {
                        for (var token of chunk.matchAll(/"(?:\\.|[^"\\])*"|'(?:''|[^'])*'|[\[\]{}]/g)) {
                                if (/^[\[{]$/.test(token[0])) depth++;
                                else if (/^[\]}]$/.test(token[0])) depth--;
                        }
                        if (depth <= 0) return value;
                        if (cursor >= lines.length || countIndent(lines[cursor]) < parentIndent) {
                                errors.push("Unclosed flow collection");
                                return value;
                        }
                        chunk = lines[cursor++].trim();
                        value += " " + chunk;
                }
        }

        function parseNestedValue(parentIndent, value, key) {
                if (/^[|>](?:[+-][1-9]?|[1-9][+-]?)?$/.test(value)) {
                        if (cursor < lines.length && countIndent(lines[cursor]) > parentIndent) {
                                var indicator = /[1-9]/.exec(value);
                                var indent = indicator ? parentIndent + Number(indicator[0]) : countIndent(lines[cursor]);
                                return parseTextBlock(indent, value.startsWith(">"));
                        }
                        return "";
                }
                if (value == "") {
                        if (cursor < lines.length) {
                                var nextIndent = countIndent(lines[cursor]);
                                if (nextIndent > parentIndent ||
                                        nextIndent == parentIndent && /^-(?:[ \t]|$)/.test(lines[cursor].trimStart())) {
                                        return parseBlock(nextIndent);
                                }
                        }
                        return null;
                }
                var quoted = value[0] == "\"" ? /^"(?:\\.|[^"\\])*"(?=\s|$)/ :
                        value[0] == "'" ? /^'(?:''|[^'])*'(?=\s|$)/ : null;
                if (quoted && !quoted.test(value)) {
                        while (!quoted.test(value) && cursor < lines.length && countIndent(lines[cursor]) > parentIndent) {
                                var continued = value[0] == "\"" && /(?:^|[^\\])(?:\\\\)*\\$/.test(value);
                                value = (continued ? value.slice(0, -1) : value + " ") + lines[cursor++].trim();
                        }
                        var scalar = quoted.exec(value);
                        if (scalar && /^(?:\s+#.*)?$/.test(value.slice(scalar[0].length))) value = scalar[0];
                        else errors.push("Unclosed quoted scalar");
                }
                return processValue(key == "name" ? value : readFlow(value, parentIndent), key);
        }

        function isClashProxyItem(line, headerIndent) {
                if (headerIndent === undefined || !line) return false;
                var item = /^( *)-[ \t]+(.*)$/.exec(line);
                if (!item || ![headerIndent, headerIndent + 2].includes(item[1].length)) return false;
                if (item[2].startsWith("{")) return true;
                var pair = parseKeyValue(item[2]);
                return !!pair && ["name", "type", "server", "<<"].includes(pair.key);
        }

        function parseMap(indent, root) {
                var obj = Object.create(null);
                while (cursor < lines.length) {
                        var line = lines[cursor];
                        var lineIndent = countIndent(line);
                        var trimmed = line.trim();
                        if (lineIndent < indent) {
                                break;
                        }
                        if (lineIndent > indent) {
                                errors.push("Invalid indentation at line " + (cursor + 1) + ": " + line);
                                cursor++;
                                continue;
                        }
                        if (/^-(?:[ \t]|$)/.test(trimmed)) {
                                break;
                        }
                        var pair = parseKeyValue(trimmed);
                        if (!pair) {
                                errors.push("Invalid map item at line " + (cursor + 1) + ": " + line);
                                cursor++;
                                continue;
                        }
                        cursor++;
                        var anchor = parseAnchor(pair.value);
                        var anchorName = anchor ? anchor.name : "";
                        var value = anchor ? anchor.value : pair.value;
                        // 兼容顶层 proxies 混用无缩进和两空格缩进的节点条目。
                        var directProxies = root && pair.key == "proxies";
                        if (directProxies) self.proxyRecords = [];
                        var proxyList = directProxies && value == "" &&
                                isClashProxyItem(lines[cursor], lineIndent);
                        var parsed = proxyList ? parseSeq(countIndent(lines[cursor]), lineIndent) :
                                parseNestedValue(lineIndent, value, pair.key);
                        if (anchorName) {
                                reference_blocks[anchorName] = clone(parsed);
                        }
                        if (pair.key == "<<") {
                                if (Array.isArray(parsed)) {
                                        for (var i = 0; i < parsed.length; i++) {
                                                mergeInto(obj, parsed[i]);
                                        }
                                } else {
                                        mergeInto(obj, parsed);
                                }
                        } else {
                                obj[pair.key] = parsed;
                        }
                }
                return obj;
        }

        function parseSeq(indent, proxyIndent) {
                var arr = [];
                while (cursor < lines.length) {
                        var line = lines[cursor];
                        var lineIndent = countIndent(line);
                        var trimmed = line.trim();
                        if (lineIndent != indent && !isClashProxyItem(line, proxyIndent)) {
                                if (lineIndent < indent) break;
                                errors.push("Invalid indentation at line " + (cursor + 1) + ": " + line);
                                cursor++;
                                continue;
                        }
                        if (!/^-(?:[ \t]|$)/.test(trimmed)) {
                                break;
                        }
                        var itemStart = cursor;
                        var itemText = trimmed.replace(/^-\s*/, "");
                        cursor++;
                        var anchor = parseAnchor(itemText);
                        var anchorName = anchor ? anchor.name : "";
                        itemText = anchor ? anchor.value : itemText;
                        var item;
                        var pair = parseKeyValue(itemText);
                        // Stash 的 MitM 列表中，host:* 是带通配端口的标量。
                        var plainAddress = /^(?:[a-z][a-z0-9+.-]*:\/\/|[a-z\d-]+(?:\.[a-z\d-]+)+:\*$)/i.test(itemText);
                        if (itemText == "") {
                                item = cursor < lines.length && countIndent(lines[cursor]) > lineIndent ? parseBlock(countIndent(lines[cursor])) : null;
                        } else if (pair && !plainAddress) {
                                item = Object.create(null);
                                var fieldIndent = lineIndent + (/^-[ \t]+/.exec(trimmed)?.[0].length ?? 2);
                                var value = parseNestedValue(fieldIndent, pair.value, pair.key);
                                if (pair.key == "<<") {
                                        for (var source of Array.isArray(value) ? value : [value]) mergeInto(item, source);
                                } else {
                                        item[pair.key] = value;
                                }
                                if (cursor < lines.length && countIndent(lines[cursor]) > lineIndent &&
                                        !isClashProxyItem(lines[cursor], proxyIndent)) {
                                        var next = parseBlock(countIndent(lines[cursor]));
                                        if (isObject(next)) {
                                                mergeInto(next, item);
                                                item = next;
                                        }
                                }
                        } else {
                                item = processValue(readFlow(itemText, lineIndent));
                                if (cursor < lines.length && countIndent(lines[cursor]) > lineIndent && item === null) {
                                        item = parseBlock(countIndent(lines[cursor]));
                                }
                        }
                        if (anchorName) {
                                reference_blocks[anchorName] = clone(item);
                        }
                        arr.push(item);
                        if (proxyIndent !== undefined) {
                                // 按解析时的节点边界取原文，保留缩进、引号及注释。
                                self.proxyRecords.push(sourceLines.slice(sourceIndexes[itemStart], sourceIndexes[cursor - 1] + 1)
                                        .join("\n").replace(/\r$/, ""));
                        }
                }
                return arr;
        }

        function parseBlock(indent, root = false) {
                if (cursor >= lines.length) {
                        return {};
                }
                var lineIndent = countIndent(lines[cursor]);
                if (lineIndent < indent) {
                        return {};
                }
                var first = lines[cursor].trim();
                if (/^[\[{]/.test(first)) {
                        cursor++;
                        return processValue(readFlow(first, lineIndent));
                }
                if (/^-(?:[ \t]|$)/.test(first)) {
                        return parseSeq(lineIndent);
                }
                return parseMap(lineIndent, root);
        }

        this.parse = function eval0(str) {
                errors = [];
                self.proxyRecords = [];
                reference_blocks = Object.create(null);
                processing_time = (new Date()).getTime();
                lines = preProcess(str);
                cursor = 0;
                var result = lines.length == 0 ? {} : parseBlock(countIndent(lines[0]), true);
                processing_time = (new Date()).getTime() - processing_time;
                self.errors = errors;
                self.processing_time = processing_time;
                return result;
        }
}


/***********************************************************************************************/
function Tools() {
    const filter = (src, ...regex) => {
        const initial = [...Array(src.length).keys()].map(() => false);
        return regex.reduce((a, expr) => OR(a, src.map(item => expr.test(item))), initial)
    }

    const rename = {
        replace: (src, old, now) => {
            return src.map(item => item.replace(old, now));
        },

        delete: (src, ...args) => {
            return src.map(item => args.reduce((now, expr) => now.replace(expr, ''), item));
        },

        trim: (src) => {
            return src.map(item => item.trim().replace(/[^\S\r\n]{2,}/g, ' '));
        }
    }

    const getNodeInfo = servers => {
        const nodes = {
            names: servers.map(s => (s.match(/,\s*tag=(.*)$/) || ["", ""])[1]),
            types: servers.map(s => {
                const type = s.slice(0, s.indexOf("=")).trim().toLowerCase();
                return Object.prototype.hasOwnProperty.call(nodeTypeStyles, type) ? type : "unknown";
            })
        };
        return nodes;
    }


    return {
        filter, rename, getNodeInfo
    }
}

function AND(...args) {
    return args.reduce((a, b) => a.map((c, i) => b[i] && c));
}

function OR(...args) {
    return args.reduce((a, b) => a.map((c, i) => b[i] || c))
}

function NOT(array) {
    return array.map(c => !c);
}
