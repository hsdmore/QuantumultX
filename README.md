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
未找到地区信息时显示 🏴‍☠️，不会通过 IP 查询或擅自猜测实际出口。`AI JUST FOR AGENT` 可继续用 `rename` 指定为 🧠。

已有 `#` 参数时用 `&` 拼接；同一个 `rename` 中的多条规则用 `+` 连接。

## 节点排序

```text
sort=🇨🇳>🇭🇰>🇺🇸>🇩🇪>🇫🇷>🧠>🇯🇵>🇸🇬&sort-group=PrivateNET>PublicNET&sortx=1
```

排序按三层执行：

1. `sort`：先按国家或主关键词分组，🧠 节点在法国之后、日本之前。
2. `sort-group`：每个主分组内部统一按 PrivateNET → PublicNET 排列。交换这两项即可让 PublicNET 在前。
3. `sortx=1`：每类内部按名称和自然编号正序排列，例如 2 在 10 前；`sortx=-1` 为逆序。

`sort-group` 使用节点名关键词，不区分大小写，多项用 `>` 连接；未匹配的节点放在所属主分组最后。它只匹配名称，不匹配服务器地址或密码。
省略 `sortx` 时，同一类型内部保留原顺序。省略 `sort-group` 时，完全沿用原有排序行为。
未设置 `sort` 或使用 `sort=0` 时，整个订阅视为一个主分组，不会自动猜测国家。
可在解析器的可视化界面中设置“组内类型顺序”和“组内名称顺序”。

当前使用的完整参数：

```text
#emoji=2&rename=[V]☠️+FR%20PublicNET01@FR%20PublicNET%2001+AI%20JUST%20FOR%20AGENT@🧠%20AI%20JUST%20FOR%20AGENT&sort=🇨🇳>🇭🇰>🇺🇸>🇩🇪>🇫🇷>🧠>🇯🇵>🇸🇬&sort-group=PublicNET>PrivateNET&sortx=1
```

## 更新

通过 Sync fork 合并上游更新。出现冲突时，需要同时保留上游的新功能和本仓库的图标覆盖逻辑，并完成测试；不要直接丢弃本仓库修改。

顶部显示名称为 DONG，日期只保留到日，首页说明已精简。原始项目来源见页首链接。
