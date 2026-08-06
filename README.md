# 《找一找泉州》MVP 源码

这是《找一找泉州》（Quanzhou Hidden Objects）的完整网页游戏项目。当前版本包含泉州地图、开元寺、天后宫、洛阳桥三个场景、递进式提示、文化小卡、收藏奖励和热点校准后台。

## 功能入口

- 普通游戏：`/`
- 热点校准后台：`/?admin=1`

后台中选择景点和物品后，点击图片里的正确位置即可调整触发点。坐标以图片宽高的百分比保存到浏览器的 `localStorage`。点击“复制全部坐标”可以导出结果。

## 本地运行

环境要求：Node.js 22.13 或更高版本。

```bash
npm install
npm run dev
```

浏览器打开终端中显示的本地地址即可。

## 常用修改位置

- 游戏逻辑、景点、物品、提示和文化小卡：`app/page.tsx`
- 页面布局、字体、颜色和动画：`app/globals.css`
- 地图和场景图片：`public/assets/`
- 页面标题和元数据：`app/layout.tsx`

### 修改热点默认坐标

在 `app/page.tsx` 的 `spots` 数组中找到对应物品，修改：

```ts
x: 51,
y: 92,
```

`x` 表示从图片左边开始的百分比，`y` 表示从图片顶部开始的百分比。

### 修改提示结构

每个隐藏物品包含：

- `clue`：第一层文化含义提示，不直接说答案
- `name`：第二层揭晓的物品名称
- `hint`：第二层显示的位置提示
- `fact`：玩家找对后弹出的文化小卡

### 更换图片

用相同文件名覆盖 `public/assets/` 中的图片最方便。若图片长宽比发生变化，建议进入热点校准后台重新调整全部坐标。

## 素材清单

- `quanzhou-map.png`：泉州卡通探索地图
- `kaiyuan-scene.png`：开元寺找物场景
- `tianhou-scene.png`：天后宫找物场景
- `luoyang-scene.png`：洛阳桥找物场景

这些图片是为本项目生成的原创游戏素材。地图是游戏化示意图，不应用于导航。

## 构建

```bash
npm run build
```

项目原部署环境为 ChatGPT Sites，相关配置保留在 `.openai/hosting.json` 中。若部署到其他平台，需要确认该平台支持当前的 Vinext/Cloudflare Worker 构建产物。
