# 更新时自动换旗：方案 2

方案 2 已由使用者在**普通 App Store 版 Quantumult X 1.9.0（973）**确认成功：先完成单个真实 VLESS 节点的换旗测试，再完成原 HTTPS 订阅的两次更新换旗。没有收集完整订阅地址、密钥或节点密码。

原订阅地址和 `#emoji=2&rename=...&sort=...` 可以继续使用。解析器本身不能联网；配套重写负责更新期间的网络查询。更新后的数据在手机本地交给解析器，不使用订阅转换服务器。

1. 第一次启用或遇到新节点：先导入，沿用原名称识别规则，例如 `US` 显示 🇺🇸、`JP` 显示 🇯🇵；名称也无法识别时才显示 🏴‍☠️。
2. 下一次更新：通过上次导入的这个节点查询出口，显示对应国旗，并按现有参数排序。
3. 之后每次更新重新查询。失败或本次尚未检测时也沿用名称规则；名称推断与实际检测是两种来源，不把名称推断或过期检测结果记作本次检测成功。
4. `rename` 手动指定的图标优先；`rrname` 没有新增强制图标功能。

修改服务器、端口、密码、协议参数或传输路径的节点作为新节点处理。正式订阅的检测记录只保存连接配置的 SHA-256 摘要和最终节点名称，不保存订阅地址、节点密码或出口 IP。单节点测试动作另行保存一份手机本地测试配置，测试结束后可删除。GeoIP 查询服务会看到通过该节点发出的请求及其出口 IP。

## 本机准备

在克隆目录执行：

```text
node Scripts/prepare-geoip-live.cjs <仓库外的私有输出目录>
node Scripts/build-geoip-live.cjs
```

私有输出目录中的 `private-setup.json` 包含本地签名种子和可修改的 `hosts` 域名列表。解析器中只有公钥；私钥只安装在手机脚本 URL 的片段中，不发送给脚本托管网站。**不要上传私有输出目录。**生成配置后再次运行准备脚本会复用种子。

将生成的设置行加入已有的对应分区，不能用配置片段覆盖整份圈 X 配置。原节点订阅保持“资源解析器”开启，解析器使用本仓库的 `Scripts/resource-parser.js`。HTTPS 订阅需已启用 MitM、安装并信任证书，并将订阅域名加入作用范围。

检测逻辑支持任意订阅域名，不把某个提供商写死在代码里。同域名换链接不需改代码；换域名时修改辅助重写的作用域。当前没有已验证的 API 可直接读取圈 X 全部订阅列表。不默认配置 `hostname=*`，因为这会扩大普通 HTTPS 连接的解密范围。

## 先做真实节点测试

- 添加 `geoip-live-gallery.json` 里的“准备自动换旗测试”节点操作。
- 从一个真实可用节点的菜单运行该操作，准备同配置的本地测试副本；密码不离开手机。
- 添加 `http://example.com/?qx_geoip_live_demo=1#emoji=2` 为节点订阅并开启资源解析器。
- 首次导入应显示 `🏴‍☠️ GeoIP Demo Node`；再更新一次应通过此测试节点查询，显示真实国家旗帜。
- 验证后删除测试订阅、测试动作和测试 HTTP 规则即可。真实订阅使用同一个通用处理流程。

## 边界与恢复

方案 1（全新节点第一次导入就测出口）尚未实现，不能用当前全局出口或某个现有策略的国家冒充新节点的检测结果。

源订阅下载失败或最终解析失败时返回错误，不用空订阅覆盖现有节点。仅接受本机签名的本地包装；签名不匹配不会触发携带 `#` 参数的重试。内部源站请求移除本地握手信息并使用旁路标记防止递归。

源订阅通常需要两次 HTTP 下载来使用圈 X 的一次 UA 重试；上游的自动 UA 切换、`UA=1` 和 `user-agent=` 共用这一次重试，`UA=0` 仍可关闭自动 UA 切换。没有指定替换 UA 时保留原请求 UA。使用中继输出的 `relay=` 不在本功能支持范围内。源下载默认 10 秒、单节点默认 6.5 秒、检测队列默认 45 秒，最多 4 个并发查询。手机脚本执行时间和订阅下载超时仍需实机确认。

退出本功能：停用“自动地区检测”辅助重写即可，原订阅地址和原有解析参数无需恢复或重填。

## 验证与来源

```text
node tests/geoip-live.cjs
node tests/upstream-20261204.cjs
node tests/geoip-bridge.cjs
node tests/geoip-browser-form.cjs
```

API 依据：[官方资源解析器与一次 UA 重试](https://github.com/crossutility/Quantumult-X/blob/master/resource-parser.js)、[官方指定节点发起请求示例](https://github.com/crossutility/Quantumult-X/blob/master/sample-fetch-opts-policy.js)、[官方重写配置](https://github.com/crossutility/Quantumult-X/blob/master/sample.conf)。地区查询使用 [IP.SB GeoIP API](https://ip.sb/api/)。签名采用 [TweetNaCl.js 1.0.3](https://github.com/dchest/tweetnacl-js/tree/1.0.3)，原许可证随源码保留。
