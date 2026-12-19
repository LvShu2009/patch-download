// 补丁特殊标记表：文件名 -> {type,label,detail}
// type: password=有密码(输密码可解) / encrypted=AES加密(工具不支持) / broken=文件损坏
const NOTICE_MAP = {
  "泠鸢桔梗去衣补丁（静态）": {
    "type": "password",
    "label": "有密码",
    "detail": "此补丁压缩包设置了打开密码，需要输入密码才能解压（密码请向补丁作者索取）。文件本身完好。"
  },
  "圣都梦幻岛地图补丁(明日方舟版）": {
    "type": "encrypted",
    "label": "加密不支持",
    "detail": "此补丁使用 AES 加密压缩，当前解压工具不支持该算法，可能无法正常解压。如有密码也需支持 AES 的解压软件（如 WinRAR/7-Zip）。"
  },
  "曼城茶座语音播报": {
    "type": "encrypted",
    "label": "加密不支持",
    "detail": "此补丁使用 AES 加密压缩，当前解压工具不支持该算法，可能无法正常解压。如有密码也需支持 AES 的解压软件（如 WinRAR/7-Zip）。"
  },
  "幻想万华镜标题": {
    "type": "broken",
    "label": "文件损坏",
    "detail": "此压缩包数据不完整（缺少中央目录），可能无法正常解压，建议重新下载或联系作者。"
  }
};