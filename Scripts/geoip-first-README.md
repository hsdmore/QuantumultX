# 方案 1：首次导入时测出口（实验中）

手机已确认普通 App Store Quantumult X 的普通脚本可以通过 WebSocket 实际收发数据。它不是资源解析器直接联网接口，也不证明 Reality 或原生 TCP 可用。

当前原型自己按节点配置建立 VLESS WS/WSS 连接，发送 VLESS 认证和 HTTP 地区查询，不使用已注册的节点名称或 `opts.policy`。本地已通过官方 Xray 26.11.9 验证：从未注册的合成测试配置可以通过认证访问本地查询样本；错误 UUID 和错误 WS 路径失败。样本国家是测试数据，不是手机真实出口验证结果。

目前仅添加单独的测试动作，**尚未接入正式订阅更新**，方案 2、解析器、rename 优先级和排序均未修改。

## 手机测试

添加 `geoip-first-gallery.json`，运行“方案1节点测试”。它读取手机策略组的候选节点，最多检查 128 个节点的传输类型，只对其中一个兼容节点执行直接查询。没有出现在这些策略组中的节点不会被遍历；也可从特定节点的操作菜单运行。

动作只显示数量、跳过原因、连接状态和两位国家代码。节点描述只在本机内存中使用，不显示、不打印、不持久保存、不上传。VLESS 认证只发送给该节点自身；地区服务会看到查询的出口 IP。

- `DIRECT_PROTOCOL_OK`：手机上的直接协议查询成功。仍需要接入订阅更新后验证首次导入流程。
- `NO_COMPATIBLE_NODE`：检查范围内没有当前原型支持的节点，不是方案 2 失效。
- `REALITY` / `NOT_WEBSOCKET`：需要其他传输入口，继续研究。
- `CUSTOM_HOST` / `CUSTOM_SNI` / `UNREPRESENTABLE_OPTIONS`：浏览器 WebSocket 不能忠实表达此配置，跳过而非丢弃参数。
- `TIMEOUT` / `CONNECTION_ERROR`：本次未成功，不改用当前策略出口冒充结果。

HTTP 查询使用 [IP-API 官方 JSON 接口](https://ip-api.com/docs/api:json) 的 `status,countryCode` 字段，仅用于单节点实验。免费接口无 HTTPS、限制每出口 IP 每分钟 45 次，正式批量整合前需要解决加密查询和限流。HTTPS/WSS 外层的证书检查保持开启；自定义 Host、SNI、证书指纹、关闭证书检查、Vision、Reality 或额外加密选项暂不支持。

## 本地验证

```text
node Scripts/build-geoip-first.cjs
node tests/vless-ws.cjs
node tests/geoip-first-probe.cjs
node tests/vless-ws.cjs --xray <已核验摘要的官方 xray.exe>
```

独立验证仅在回环地址启动临时 Xray 和 HTTP 样本服务，使用合成账号；结束后关闭并清理。不修改系统代理、Clash、圈 X 配置或防火墙。

协议依据为 Xray 原始源码：[VLESS 请求与响应](https://github.com/XTLS/Xray-core/blob/v26.11.9/proxy/vless/encoding/encoding.go)、[地址类型](https://github.com/XTLS/Xray-core/blob/v26.11.9/common/protocol/payload.go)。节点描述读取依据 [圈 X 官方配置 API 示例](https://github.com/crossutility/Quantumult-X/blob/master/sample-configuration-api.js)。
