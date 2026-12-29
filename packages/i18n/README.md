<h1 align="center">canvas-editor-plugin-i18n</h1>

<p align="center">tree-shakable additional language packs for canvas-editor</p>

## usage

```bash
npm i @hufe921/canvas-editor-plugin-i18n --save
```

核心入口不内置语言包。每种语言都有独立模块，只引入实际需要的语言：

```javascript
import Editor from '@hufe921/canvas-editor'
import i18nPlugin from '@hufe921/canvas-editor-plugin-i18n'
import { ja } from '@hufe921/canvas-editor-plugin-i18n/locales/ja'

const instance = new Editor()

// 仅注册日语；其他语言包不会进入业务构建产物
instance.use(i18nPlugin, {
  locale: 'ja',
  langMap: { ja }
})

// 后续仍可使用编辑器原生命令切换
instance.command.executeSetLocale('ja')
```

需要多种语言时，显式引入对应模块：

```javascript
import { fr } from '@hufe921/canvas-editor-plugin-i18n/locales/fr'
import { de } from '@hufe921/canvas-editor-plugin-i18n/locales/de'

instance.use(i18nPlugin, {
  langMap: { fr, de }
})
```

支持 30 种扩展语言。子路径格式为 `locales/<locale>`，其中 `locale` 可选：`zhTW`、`ja`、`ko`、`fr`、`de`、`es`、`ru`、`pt`、`ptBR`、`it`、`nl`、`pl`、`tr`、`ar`、`he`、`hi`、`bn`、`id`、`ms`、`vi`、`th`、`uk`、`cs`、`sk`、`sv`、`da`、`fi`、`nb`、`el`、`hu`。

通过 `langMap` 也可以注册完全自定义的语言。部分语言包会按编辑器原有规则回退到内置中文文案，建议提供完整语言包。
