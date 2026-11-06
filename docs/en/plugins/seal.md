# Seal

Company seal plugin: generate round company chops or oval seals (invoice seal style) built-in, or upload transparent seal images; supports click-to-place and **paging seals** (the seal is split evenly across pages with one slice on each page's right edge). Complements the [Signature](./signature) plugin for electronic contract scenarios.

## Installation

```bash
npm install @hufe921/canvas-editor-plugin-seal
```

## Usage

```javascript
import Editor from '@hufe921/canvas-editor'
import sealPlugin from '@hufe921/canvas-editor-plugin-seal'

const instance = new Editor()
instance.use(sealPlugin)

// Open the seal panel
command.executeSeal()
```

The panel supports two seal sources:

- **Built-in**: configure type (round / oval), organization name, caption, code (anti-fake code / tax number), star, color and size with live preview — generated as pure SVG
- **Upload**: transparent PNG / WebP / SVG images

And two placement modes:

- **Place**: enter placement mode after confirm; a semi-transparent seal preview follows the cursor, click anywhere to place (seal centered on the click point); place repeatedly, finish with `Esc` or right-click
- **Paging**: choose a page range and insert; the whole seal is split into N slices, one slice on each page's right edge; re-insert to refresh after page count changes

### Programmatic placement

```javascript
// Place a seal at (x, y) on page 1 (page logical coordinates, origin at page top-left)
command.executeSealPlace({
  value: sealDataURL,
  width: 120,
  height: 120,
  pageNo: 1,
  x: 560,
  y: 800
})

// Insert (or refresh) a paging seal, returns { count, fromPageNo, toPageNo }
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

### Build a seal image without inserting

```javascript
import { buildSealImage, SealType } from '@hufe921/canvas-editor-plugin-seal'

const { dataURL, width, height } = buildSealImage({
  type: SealType.ROUND,
  unitName: 'Hufe Technology Co., Ltd.',
  caption: 'Contract Seal',
  starred: true,
  color: '#cf2b1d',
  size: 120
})
```

## Plugin Options

```javascript
instance.use(sealPlugin, {
  locale: 'en',
  defaultBuild: {
    type: SealType.ROUND,
    unitName: 'Hufe Technology Co., Ltd.',
    caption: 'Contract Seal'
  },
  onPlaced: result => {
    console.log(result.pageNo, result.x, result.y)
  },
  onPagingPlaced: result => {
    console.log(result.count)
  }
})
```

| Parameter        | Type                 | Description                                                                |
| ---------------- | -------------------- | -------------------------------------------------------------------------- |
| locale           | string               | Optional, panel language (built-in zhCN and en), defaults to editor locale |
| lang             | Partial\<ISealLang\> | Optional, overrides panel texts of the corresponding language              |
| defaultBuild     | ISealBuildOptions    | Optional, initial build options of the panel                               |
| onPlaced         | function             | Optional, callback after each placement                                    |
| onPagingPlaced   | function             | Optional, callback after a paging seal is inserted                         |

## Notes

- Seals are inserted as float image elements (`imgDisplay: float-top` + `imgFloatPosition`); they persist with `getValue` and are included in printing and `getImage` export
- Each element carries `sealData` metadata in `extension` (`kind: 'place' | 'paging'`, `groupId`) so seals can be identified by the business layer
- Placement requires an editable state; paging seals only apply in paging page mode
- Seals can be deleted like document content; switch to readonly mode after sealing if you need to lock them
