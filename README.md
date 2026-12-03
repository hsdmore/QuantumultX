# Quantumult X 资源解析器 · DONG

个人使用的资源解析器修改版，基于 [KOP-XIAO/QuantumultX](https://github.com/KOP-XIAO/QuantumultX)。

## 使用

在圈 X 配置的 `[general]` 中设置：

```ini
resource_parser_url = https://raw.githubusercontent.com/hsdmore/QuantumultX/refs/heads/master/Scripts/resource-parser.js
```

为节点订阅开启资源解析器（`opt-parser=true`），保存配置、更新解析器并刷新订阅。

## 自定义节点图标

配合 `emoji=1` 或 `emoji=2`，通过 `rename` 为任意节点指定国旗或常见 Emoji。显式指定的图标优先于自动国家识别，并清理节点名中的旧图标。

例如保留完整名称，改用 🧠：

```text
#emoji=2&rename=AI%20JUST%20FOR%20AGENT@🧠%20AI%20JUST%20FOR%20AGENT
```

将 🧠 换成 🇯🇵 即可更换图标。未指定图标的节点按名称识别地区；`rrname` 沿用上游功能，不增加图标覆盖。

地区匹配统一按以下顺序处理：

1. `rename` 显式指定的图标优先。
2. 流量、到期等信息节点保留信息图标；其他节点优先匹配完整地区名或城市名。
3. 再识别独立的国家代码，允许紧接编号，例如 `US01`、`ES01`、`DE01`、`NZ01`。
4. 最后处理“美”“港”等单字简称，避免把“美团”“后台”等普通词当作地区。

短代码不再匹配长英文单词内部的字母，因此 `JUST`、`TEST`、`LOCAL`、`SERVER` 不会仅因为 `US/ES/CA/SE` 被误判。
英文地区名不区分大小写，`TOKYO`、`OSAKA`、`HONGKONG` 可正常识别；多词名称允许空格、横线、下划线或直接连写。
标准代码采用大写标记；小写代码仅在紧接编号时识别（如 `jp01`），避免英语 `is/no/it/us` 被误识别为地区。
`TLS` 因为常用作协议标记，不新增为地区代码；东帝汶可使用 `TL` 或 `Timor-Leste`。

已依据[联合国 M49 代码表](https://unstats.un.org/unsd/methodology/m49/overview/)核对并补充原地区表所覆盖地区的代码与英文名称，另补充常见城市别名。
原表将 `Seville/Sevilla` 归入塞尔维亚的错误已修正为[西班牙塞维利亚](https://www.spain.info/en/destination/seville/)。
未找到地区信息时显示 🏴‍☠️。解析器自身不联网查询 IP；启用下方本地地区助手后，可读取经指定节点检测的缓存。`AI JUST FOR AGENT` 也可继续用 `rename` 指定为 🧠。

已有 `#` 参数时用 `&` 拼接；同一个 `rename` 中的多条规则用 `+` 连接。

## 节点排序

```text
sort=🇨🇳>🇭🇰>AI.*JUST.*FOR.*AGENT>🇺🇸>🇩🇪>🇫🇷>🇯🇵>🇸🇬&sort-group=PublicNET>PrivateNET&sortx=1
```

排序按三层执行：

1. `sort`：先按国家或主关键词分组，示例中的 AI 节点排在其他美国节点之前。
2. `sort-group`：每个主分组内部统一按 PublicNET → PrivateNET 排列。交换这两项即可让 PrivateNET 在前。
3. `sortx=1`：每类内部按名称和自然编号正序排列，例如 2 在 10 前；`sortx=-1` 为逆序。

`sort-group` 使用节点名关键词，不区分大小写，多项用 `>` 连接；未匹配的节点放在所属主分组最后。它只匹配名称，不匹配服务器地址或密码。
省略 `sortx` 时，同一类型内部保留原顺序。省略 `sort-group` 时，完全沿用原有排序行为。
未设置 `sort` 或使用 `sort=0` 时，整个订阅视为一个主分组，不会自动猜测国家。
可在解析器的可视化界面中设置“组内类型顺序”和“组内名称顺序”。

完整参数示例（不手动指定 AI 的图标，可由检测缓存或名称识别决定）：

```text
#emoji=2&rename=[V]☠️+FR%20PublicNET01@FR%20PublicNET%2001&sort=🇨🇳>🇭🇰>AI.*JUST.*FOR.*AGENT>🇺🇸>🇩🇪>🇫🇷>🇯🇵>🇸🇬&sort-group=PublicNET>PrivateNET&sortx=1
```

## 检测地区后自动套用

这是一套可选的手机本地辅助功能：检测脚本通过所选节点访问 IP.SB，保存国家代码；本地 HTTP backend 下载原订阅并附上缓存，资源解析器在更新订阅时应用结果。订阅地址保存在圈 X 的存储中，不提交到 GitHub 或第三方订阅转换服务。

当前为首版，已通过本地模拟和回归测试，仍需在真实设备上验证 HTTP backend 与节点菜单的完整联动。

1. 保持使用本仓库正常版 `resource-parser.js`，更新解析器。
2. 为本机生成一个 32～64 位随机访问路径标记，替换下面的 `YOUR_DEVICE_TOKEN_32_CHARS`。不要将实际标记或原订阅地址写进公开仓库。
3. 将下面两行分别加入现有的 `[http_backend]` 和 `[task_local]` 分区。已有分区时仅添加对应配置行。

```ini
[http_backend]
https://raw.githubusercontent.com/hsdmore/QuantumultX/refs/heads/master/Scripts/geoip-backend.js, tag=本地节点地区助手, path=^/qxgeoip/YOUR_DEVICE_TOKEN_32_CHARS/, enabled=true

[task_local]
event-interaction https://raw.githubusercontent.com/hsdmore/QuantumultX/refs/heads/master/Scripts/geoip-detect.js, tag=识别地区并缓存, img-url=location.fill.viewfinder.system, enabled=true
```

4. 保存配置，在圈 X 设置中进入 **HTTP Backend** 页面，点击 **开启 HTTP Backend**，监听地址与端口使用 `127.0.0.1:9999`。这是独立于 VPN 和单条脚本 `enabled=true` 的服务总开关；按钮显示“关闭 HTTP Backend”时表示已开启。更新脚本资源后，保持圈 X VPN 开启。
5. 在手机 Safari 打开 `http://127.0.0.1:9999/qxgeoip/你的标记/health`，先确认 `storage: true` 和 `fetch: true`，再打开 `http://127.0.0.1:9999/qxgeoip/你的标记/setup/main`。
6. 在本地页面粘贴原始订阅地址（可以包含原来的 `#emoji=…&rename=…&sort=…`），保存后复制生成的本地地址。编辑原来的这份节点订阅，替换地址，保持 `opt-parser=true`；资源名称和其他选项继续保留。
7. 更新这份订阅。在需要纠正地区的节点操作菜单中运行“识别地区并缓存”，完成后再更新这份订阅。原英文名称保留，地区图标会按缓存显示。

第二份订阅可用 `setup/free` 等不同代号注册；代号由小写字母、数字、下划线和横线组成。每份本地地址保留各自原有的参数。

优先级为：`rename` 显式图标 → 有效检测缓存 → 原有名称识别。需要由检测结果决定图标时，移除该节点旧的手动图标覆盖规则；普通文字重命名继续生效。`emoji=1/2` 添加图标，国行模式对检测到的 TW 显示 🇨🇳；关闭或移除旗帜的模式继续生效。`rrname` 未增加强制覆盖功能。

缓存有效期 30 天，最多保留 512 个节点；只保存节点配置的 SHA-256 指纹、国家代码和检测时间，不保存原始节点密码或出口 IP。名称修改不影响指纹，服务器、账号或主要传输路径改变后不会继承原地区。检测失败时保留旧记录；未检测、缓存过期或匹配不到时沿用名称识别。

该功能在检测后、下一次订阅更新时应用结果；不会持续实时检测。若节点出口会动态变化，应重新检测。可在本地订阅参数后追加 `&geo-debug=1` 查看缓存命中数量。

本地健康检查地址：`http://127.0.0.1:9999/qxgeoip/你的标记/health`，正常应显示 `storage: true` 和 `fetch: true`。退出该功能时，将原订阅地址填回即可；现有订阅无需使用本地中转。

共享代码和发布脚本由 `node Scripts/build-geoip.cjs` 生成，避免分别修改解析器、检测脚本和 backend 中的指纹算法。运行 `node tests/geoip-bridge.cjs` 可复核本地联动测试。
本机有 Chrome、Chromium 或 Edge 时，可运行 `node tests/geoip-browser-form.cjs` 检查浏览器表单保存；浏览器路径也可通过 `QX_TEST_BROWSER` 指定。

## 更新维护

通过 Sync fork 合并上游更新。出现冲突时，需要同时保留上游的新功能和本仓库的图标覆盖逻辑，并完成测试；不要直接丢弃本仓库修改。

顶部显示名称为 DONG，日期只保留到日，首页说明已精简。原始项目来源见页首链接。
