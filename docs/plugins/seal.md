# 盖章

电子印章插件：内建生成圆形公章 / 椭圆章（发票专用章样式），或上传透明底印章图片；支持点击落章与**骑缝章**（整章按页切分、每页右缘一片）。与 [签名](./signature) 插件互补，覆盖电子合同场景中企业公章的盖章需求。

## 安装

```bash
npm install @hufe921/canvas-editor-plugin-seal
```

## 使用

```javascript
import Editor from '@hufe921/canvas-editor'
import sealPlugin from '@hufe921/canvas-editor-plugin-seal'

const instance = new Editor()
instance.use(sealPlugin)

// 打开盖章面板
command.executeSeal()
```

面板支持两种印章来源：

- **内建印章**：配置类型（圆形 / 椭圆）、单位名称、印章名称、编码（防伪码 / 税号）、五角星、颜色、尺寸，实时预览，纯 SVG 生成
- **上传印章**：透明底 PNG / WebP / SVG 图片

以及两种落章方式：

- **普通盖章**：确认后进入落章模式，文档上跟随半透明印章预览，点击任意位置落章（章中心对准点击点），可连续多盖，`Esc` 或右键结束
- **骑缝章**：选择页码范围后一键插入，整枚印章按页均分为 N 片，每页右缘放置对应切片；内容增删导致页数变化后重新插入即可刷新

### 编程式落章

```javascript
// 在第 1 页 (x, y) 放置印章（页面逻辑坐标，原点为页左上角）
command.executeSealPlace({
  value: sealDataURL,
  width: 120,
  height: 120,
  pageNo: 1,
  x: 560,
  y: 800
})

// 插入（或刷新）骑缝章，返回 { count, fromPageNo, toPageNo }
const result = command.executeSealPaging({
  value: sealDataURL,
  width: 160,
  height: 160,
  naturalWidth: 160,
  fromPageNo: 1,
  toPageNo: 10,
  offsetX: 10
})
```

### 生成印章图片（不插入文档）

```javascript
import { buildSealImage, SealType } from '@hufe921/canvas-editor-plugin-seal'

const { dataURL, width, height } = buildSealImage({
  type: SealType.ROUND,
  unitName: '华飞科技有限公司',
  caption: '合同专用章',
  code: '91110108MA01A2B3C4',
  starred: true,
  color: '#cf2b1d',
  size: 120
})
```

## 插件选项

```javascript
instance.use(sealPlugin, {
  locale: 'zhCN',
  lang: { title: '盖章' },
  defaultBuild: {
    type: SealType.ROUND,
    unitName: '华飞科技有限公司',
    caption: '合同专用章'
  },
  onPlaced: result => {
    console.log(result.pageNo, result.x, result.y)
  },
  onPagingPlaced: result => {
    console.log(result.count)
  }
})
```

| 参数             | 类型                          | 说明                                                        |
| ---------------- | ----------------------------- | ----------------------------------------------------------- |
| locale           | string                        | 可选，面板语言（内置 zhCN、en），默认取编辑器 locale 配置   |
| lang             | Partial\<ISealLang\>          | 可选，覆盖对应语言的面板文案                                |
| defaultBuild     | ISealBuildOptions             | 可选，面板初始生成参数                                      |
| onPlaced         | function                      | 可选，普通盖章每次落章回调                                  |
| onPagingPlaced   | function                      | 可选，骑缝章插入回调                                        |

## 说明

- 印章以浮动图片元素（`imgDisplay: float-top` + `imgFloatPosition`）插入，随文档 `getValue` 保存、参与打印与 `getImage` 导出
- 元素 `extension` 携带 `sealData` 元数据（`kind: 'place' \| 'paging'`、`groupId`），业务侧可据此识别印章
- 落章 / 插入骑缝章需在可编辑状态；骑缝章仅适用分页模式
- 印章可随文档内容被删除，如需“盖章后锁定”可在盖章后切换 readonly 模式
