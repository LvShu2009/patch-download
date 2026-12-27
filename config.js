// 站点配置 —— 可用 editor.py 直接编辑
const SITE = {
  "title": "300大作战 · 补丁下载中心",
  "subtitle": "《300大作战》客户端补丁 · 资源更新 · 热修复 统一下载与说明",
  "announcement": "欢迎来到补丁下载中心，最新补丁见下方列表～",
  "bg_url": "https://www.loliapi.com/acg/",
  "footer": "本页面为《300大作战》玩家自建补丁下载与说明页面，仅用于补丁分发与介绍。游戏相关内容版权归官方所有。",
  "repo": {
    "owner": "LvShu2009",
    "name": "patch-download",
    "branch": "main",
    "dir": "patches",
    "meta": "patches/meta.json"
  },
  // 下载次数统计（Abacus 免费计数服务，基于 Cloudflare，免注册）
  // enabled: 是否开启；base: 服务地址；namespace: 命名空间（改成不易猜的，避免被刷）
  "counter": {
    "enabled": true,
    "base": "https://abacus.jasoncameron.dev",
    "namespace": "patchdl-9f3c7a2e"
  },
  // 暂时屏蔽的分类（联系不上作者、尚未获得授权在本站托管）。
  // 作者同意授权后，从下面的数组里删掉对应名字即可恢复显示，无需改代码。
  "blocked_categories": ["秋月的补丁"],
  "show_guide": false,
  "guide": [
    {
      "title": "客户端补丁",
      "desc": "覆盖游戏主程序或资源文件的完整更新包，适用于版本跨度较大的升级。",
      "steps": [
        "下载对应版本的补丁包",
        "解压到游戏安装目录覆盖同名文件",
        "重新启动游戏客户端即可生效"
      ]
    },
    {
      "title": "资源 / 热修复补丁",
      "desc": "小体积增量更新，用于修复 Bug、新增资源或调整配置，下载后直接替换即可。",
      "steps": [
        "下载增量补丁",
        "按补丁说明放置到指定目录",
        "进入游戏自动加载，无需重装"
      ]
    },
    {
      "title": "注意事项",
      "desc": "更新前建议备份原文件；若更新后出现异常，可回退到上一个稳定版本。",
      "steps": [
        "下载补丁前核对版本号",
        "避免混用不同渠道的补丁",
        "遇到问题可联系管理员反馈"
      ]
    }
  ]
};

// build: 1798216761

// build: 1798394038
