import {
  EDITOR_COMPONENT,
  EditorComponent
} from '@hufe921/canvas-editor'
import type { ISealImageData, ISealLang, ISealBuildOptions } from './interface'
import { SealType } from './enum'
import { buildSealImage } from './builder'
import {
  DEFAULT_ROUND_SIZE,
  DEFAULT_OVAL_SIZE,
  DEFAULT_UPLOAD_WIDTH,
  PLUGIN_PREFIX
} from './constant'

// 当前确认动作交给外部编排（面板不直接操作编辑器）
export interface ISealDialogCallbacks {
  // 普通盖章：进入点击落章模式
  onPlaceStart: (seal: ISealImageData) => void
  // 骑缝章：直接插入
  onPaging: (seal: ISealImageData, fromPageNo: number, toPageNo: number) => void
}

// 盖章面板：内建印章（圆形/椭圆）或上传图片 + 预览 + 普通/骑缝模式
export class SealDialog {
  private lang: ISealLang
  private pageCount: number
  private callbacks: ISealDialogCallbacks
  private mask: HTMLDivElement | null = null
  private container: HTMLDivElement | null = null
  // 章来源：内建生成 / 上传图片
  private mode: 'builtIn' | 'upload' = 'builtIn'
  // 落章方式：普通盖章 / 骑缝章
  private sealMode: 'place' | 'paging' = 'place'
  // 内建章生成参数（随表单实时更新）
  private buildOptions: ISealBuildOptions
  // 上传章数据
  private uploadedSeal: ISealImageData | null = null

  private tabBuiltIn: HTMLDivElement | null = null
  private tabUpload: HTMLDivElement | null = null
  private builtInPanel: HTMLDivElement | null = null
  private uploadPanel: HTMLDivElement | null = null
  private starredItem: HTMLDivElement | null = null
  private previewImage: HTMLImageElement | null = null
  private previewError: HTMLDivElement | null = null
  private pagingConfig: HTMLDivElement | null = null
  private pageTotalLabel: HTMLSpanElement | null = null
  private fromPageInput: HTMLInputElement | null = null
  private toPageInput: HTMLInputElement | null = null
  private placeModeBtn: HTMLButtonElement | null = null
  private pagingModeBtn: HTMLButtonElement | null = null
  private confirmButton: HTMLButtonElement | null = null
  private errorTip: HTMLDivElement | null = null

  constructor(options: {
    lang: ISealLang
    defaultBuild?: ISealBuildOptions
    pageCount: number
    callbacks: ISealDialogCallbacks
  }) {
    this.lang = options.lang
    this.pageCount = options.pageCount
    this.callbacks = options.callbacks
    this.buildOptions = options.defaultBuild || {}
  }

  public open(): void {
    const mask = document.createElement('div')
    mask.classList.add(`${PLUGIN_PREFIX}-mask`)
    mask.setAttribute(EDITOR_COMPONENT, EditorComponent.COMPONENT)
    document.body.append(mask)
    this.mask = mask

    const container = document.createElement('div')
    container.classList.add(`${PLUGIN_PREFIX}-container`)
    container.setAttribute(EDITOR_COMPONENT, EditorComponent.COMPONENT)
    const dialog = document.createElement('div')
    dialog.classList.add(`${PLUGIN_PREFIX}-dialog`)
    dialog.append(this.createHeader(), this.createMain(), this.createFooter())
    container.append(dialog)
    document.body.append(container)
    this.container = container

    this.setMode(this.mode)
    this.renderPreview()
  }

  public destroy(): void {
    this.mask?.remove()
    this.container?.remove()
    this.mask = null
    this.container = null
  }

  private showError(text: string): void {
    if (!this.errorTip) return
    this.errorTip.innerText = text
    this.errorTip.style.display = ''
  }

  private createHeader() {
    const header = document.createElement('div')
    header.classList.add(`${PLUGIN_PREFIX}-header`)
    const title = document.createElement('span')
    title.classList.add(`${PLUGIN_PREFIX}-title`)
    title.innerText = this.lang.title
    const close = document.createElement('i')
    close.classList.add(`${PLUGIN_PREFIX}-close`)
    close.innerText = '×'
    close.onclick = () => this.destroy()
    header.append(title, close)
    return header
  }

  private createFormItem(
    label: string,
    control: HTMLElement
  ): HTMLDivElement {
    const item = document.createElement('div')
    item.classList.add(`${PLUGIN_PREFIX}-form-item`)
    const labelEl = document.createElement('span')
    labelEl.classList.add(`${PLUGIN_PREFIX}-form-label`)
    labelEl.innerText = label
    item.append(labelEl, control)
    return item
  }

  private createTextInput(
    value: string,
    placeholder: string,
    onInput: (value: string) => void
  ): HTMLInputElement {
    const input = document.createElement('input')
    input.type = 'text'
    input.value = value
    input.placeholder = placeholder
    input.oninput = () => onInput(input.value.trim())
    return input
  }

  private createBuiltInPanel(): HTMLDivElement {
    const panel = document.createElement('div')
    panel.classList.add(`${PLUGIN_PREFIX}-panel`)

    // 印章类型
    const typeSelect = document.createElement('select')
    const roundOption = document.createElement('option')
    roundOption.value = SealType.ROUND
    roundOption.innerText = this.lang.roundType
    const ovalOption = document.createElement('option')
    ovalOption.value = SealType.OVAL
    ovalOption.innerText = this.lang.ovalType
    typeSelect.append(roundOption, ovalOption)
    typeSelect.value = this.buildOptions.type || SealType.ROUND
    typeSelect.onchange = () => {
      this.buildOptions.type = typeSelect.value as SealType
      // 切换类型时按默认尺寸重置
      this.buildOptions.size =
        this.buildOptions.type === SealType.OVAL
          ? DEFAULT_OVAL_SIZE
          : DEFAULT_ROUND_SIZE
      if (sizeInput) {
        sizeInput.value = `${this.buildOptions.size}`
      }
      if (this.starredItem) {
        this.starredItem.style.display =
          this.buildOptions.type === SealType.OVAL ? 'none' : ''
      }
      this.renderPreview()
    }
    panel.append(this.createFormItem(this.lang.sealType, typeSelect))

    // 单位名称
    const unitNameInput = this.createTextInput(
      this.buildOptions.unitName || '',
      this.lang.unitNamePlaceholder,
      value => {
        this.buildOptions.unitName = value
        this.renderPreview()
      }
    )
    panel.append(this.createFormItem(this.lang.unitName, unitNameInput))

    // 印章名称
    const captionInput = this.createTextInput(
      this.buildOptions.caption || '',
      this.lang.captionPlaceholder,
      value => {
        this.buildOptions.caption = value
        this.renderPreview()
      }
    )
    panel.append(this.createFormItem(this.lang.caption, captionInput))

    // 编码
    const codeInput = this.createTextInput(
      this.buildOptions.code || '',
      this.lang.codePlaceholder,
      value => {
        this.buildOptions.code = value
        this.renderPreview()
      }
    )
    panel.append(this.createFormItem(this.lang.code, codeInput))

    // 五角星（仅圆形）
    const starredBox = document.createElement('label')
    starredBox.classList.add(`${PLUGIN_PREFIX}-checkbox`)
    const starredCheck = document.createElement('input')
    starredCheck.type = 'checkbox'
    starredCheck.checked = this.buildOptions.starred ?? true
    starredCheck.onchange = () => {
      this.buildOptions.starred = starredCheck.checked
      this.renderPreview()
    }
    starredBox.append(starredCheck, document.createTextNode(this.lang.starred))
    this.starredItem = this.createFormItem('', starredBox)
    panel.append(this.starredItem)

    // 颜色
    const colorInput = document.createElement('input')
    colorInput.type = 'color'
    colorInput.value = this.buildOptions.color || '#cf2b1d'
    colorInput.oninput = () => {
      this.buildOptions.color = colorInput.value
      this.renderPreview()
    }
    panel.append(this.createFormItem(this.lang.color, colorInput))

    // 尺寸
    const sizeInput = document.createElement('input')
    sizeInput.type = 'number'
    sizeInput.min = '60'
    sizeInput.max = '600'
    sizeInput.value = `${this.buildOptions.size || DEFAULT_ROUND_SIZE}`
    sizeInput.oninput = () => {
      const size = Number(sizeInput.value)
      this.buildOptions.size = size > 0 ? size : undefined
      this.renderPreview()
    }
    panel.append(this.createFormItem(this.lang.size, sizeInput))

    return panel
  }

  private createUploadPanel(): HTMLDivElement {
    const panel = document.createElement('div')
    panel.classList.add(`${PLUGIN_PREFIX}-panel`)

    const tip = document.createElement('div')
    tip.classList.add(`${PLUGIN_PREFIX}-upload-tip`)
    tip.innerText = this.lang.uploadTip
    panel.append(tip)

    const fileInput = document.createElement('input')
    fileInput.type = 'file'
    fileInput.accept = 'image/png,image/jpeg,image/webp,image/svg+xml'
    fileInput.style.display = 'none'
    fileInput.onchange = () => {
      const file = fileInput.files?.[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = () => {
        this.loadUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
      // 允许重复选择同一文件
      fileInput.value = ''
    }
    const uploadButton = document.createElement('button')
    uploadButton.type = 'button'
    uploadButton.classList.add(`${PLUGIN_PREFIX}-upload-button`)
    uploadButton.innerText = this.lang.uploadTab
    uploadButton.onclick = () => fileInput.click()
    panel.append(uploadButton, fileInput)
    return panel
  }

  // 读取上传图片尺寸，按默认显示宽度等比缩放
  private loadUploadedImage(dataURL: string): void {
    const image = new Image()
    image.onload = () => {
      const naturalWidth = image.naturalWidth || image.width
      const naturalHeight = image.naturalHeight || image.height
      const scale = Math.min(
        1,
        DEFAULT_UPLOAD_WIDTH / Math.max(naturalWidth, naturalHeight)
      )
      this.uploadedSeal = {
        value: dataURL,
        width: Math.round(naturalWidth * scale),
        height: Math.round(naturalHeight * scale),
        naturalWidth,
        naturalHeight
      }
      this.renderPreview()
    }
    image.onerror = () => {
      this.showError(this.lang.uploadInvalid)
    }
    image.src = dataURL
  }

  private createPreviewPanel(): HTMLDivElement {
    const panel = document.createElement('div')
    panel.classList.add(`${PLUGIN_PREFIX}-preview`)
    const title = document.createElement('div')
    title.classList.add(`${PLUGIN_PREFIX}-section-title`)
    title.innerText = this.lang.previewTitle
    const body = document.createElement('div')
    body.classList.add(`${PLUGIN_PREFIX}-preview-body`)
    this.previewImage = document.createElement('img')
    this.previewError = document.createElement('div')
    this.previewError.classList.add(`${PLUGIN_PREFIX}-preview-error`)
    this.previewError.style.display = 'none'
    body.append(this.previewImage, this.previewError)
    panel.append(title, body)
    return panel
  }

  private createMain(): HTMLDivElement {
    const main = document.createElement('div')
    main.classList.add(`${PLUGIN_PREFIX}-main`)
    const configColumn = document.createElement('div')
    configColumn.classList.add(`${PLUGIN_PREFIX}-config`)

    // 章来源切换
    const tabs = document.createElement('div')
    tabs.classList.add(`${PLUGIN_PREFIX}-tabs`)
    this.tabBuiltIn = document.createElement('div')
    this.tabBuiltIn.classList.add(`${PLUGIN_PREFIX}-tab`)
    this.tabBuiltIn.innerText = this.lang.builtInTab
    this.tabBuiltIn.onclick = () => this.setMode('builtIn')
    this.tabUpload = document.createElement('div')
    this.tabUpload.classList.add(`${PLUGIN_PREFIX}-tab`)
    this.tabUpload.innerText = this.lang.uploadTab
    this.tabUpload.onclick = () => this.setMode('upload')
    tabs.append(this.tabBuiltIn, this.tabUpload)

    this.builtInPanel = this.createBuiltInPanel()
    this.uploadPanel = this.createUploadPanel()
    this.uploadPanel.style.display = 'none'
    configColumn.append(tabs, this.builtInPanel, this.uploadPanel)
    main.append(configColumn, this.createPreviewPanel())
    return main
  }

  private createFooter(): HTMLDivElement {
    const footer = document.createElement('div')
    footer.classList.add(`${PLUGIN_PREFIX}-footer`)

    // 落章方式切换 + 骑缝页码范围
    const modeGroup = document.createElement('div')
    modeGroup.classList.add(`${PLUGIN_PREFIX}-mode`)
    this.placeModeBtn = document.createElement('button')
    this.placeModeBtn.type = 'button'
    this.placeModeBtn.innerText = this.lang.placeMode
    this.placeModeBtn.onclick = () => this.setSealMode('place')
    this.pagingModeBtn = document.createElement('button')
    this.pagingModeBtn.type = 'button'
    this.pagingModeBtn.innerText = this.lang.pagingMode
    this.pagingModeBtn.onclick = () => this.setSealMode('paging')
    modeGroup.append(this.placeModeBtn, this.pagingModeBtn)

    this.pagingConfig = document.createElement('div')
    this.pagingConfig.classList.add(`${PLUGIN_PREFIX}-paging`)
    this.fromPageInput = document.createElement('input')
    this.fromPageInput.type = 'number'
    this.fromPageInput.min = '1'
    this.fromPageInput.value = '1'
    this.toPageInput = document.createElement('input')
    this.toPageInput.type = 'number'
    this.toPageInput.min = '1'
    this.toPageInput.value = `${Math.max(this.pageCount, 1)}`
    this.pageTotalLabel = document.createElement('span')
    this.pageTotalLabel.classList.add(`${PLUGIN_PREFIX}-page-total`)
    this.pagingConfig.append(
      document.createTextNode(this.lang.fromPage),
      this.fromPageInput,
      document.createTextNode(this.lang.toPage),
      this.toPageInput,
      this.pageTotalLabel
    )
    this.pagingConfig.style.display = 'none'

    this.errorTip = document.createElement('div')
    this.errorTip.classList.add(`${PLUGIN_PREFIX}-error`)
    this.errorTip.style.display = 'none'

    const actions = document.createElement('div')
    actions.classList.add(`${PLUGIN_PREFIX}-actions`)
    const cancelButton = document.createElement('button')
    cancelButton.type = 'button'
    cancelButton.innerText = this.lang.cancel
    cancelButton.onclick = () => this.destroy()
    const confirmButton = document.createElement('button')
    confirmButton.type = 'button'
    confirmButton.classList.add(`${PLUGIN_PREFIX}-confirm`)
    confirmButton.innerText = this.lang.startPlace
    confirmButton.onclick = () => this.confirm()
    this.confirmButton = confirmButton

    actions.append(cancelButton, confirmButton)
    footer.append(modeGroup, this.pagingConfig, this.errorTip, actions)
    return footer
  }

  private setMode(mode: 'builtIn' | 'upload'): void {
    this.mode = mode
    const isBuiltIn = mode === 'builtIn'
    this.tabBuiltIn?.classList.toggle('active', isBuiltIn)
    this.tabUpload?.classList.toggle('active', !isBuiltIn)
    if (this.builtInPanel) {
      this.builtInPanel.style.display = isBuiltIn ? '' : 'none'
    }
    if (this.uploadPanel) {
      this.uploadPanel.style.display = isBuiltIn ? 'none' : ''
    }
    this.renderPreview()
  }

  private setSealMode(sealMode: 'place' | 'paging'): void {
    this.sealMode = sealMode
    const isPaging = sealMode === 'paging'
    this.placeModeBtn?.classList.toggle('active', !isPaging)
    this.pagingModeBtn?.classList.toggle('active', isPaging)
    if (this.pagingConfig) {
      this.pagingConfig.style.display = isPaging ? '' : 'none'
    }
    if (this.pageTotalLabel) {
      this.pageTotalLabel.innerText = this.lang.totalPages.replace(
        '{n}',
        `${this.pageCount}`
      )
    }
    if (this.toPageInput) {
      this.toPageInput.value = `${Math.max(this.pageCount, 1)}`
    }
    this.updateConfirmText()
    this.renderPreview()
  }

  private updateConfirmText(): void {
    if (!this.confirmButton) return
    this.confirmButton.innerText =
      this.sealMode === 'paging' ? this.lang.insertPaging : this.lang.startPlace
  }

  // 骑缝模式下自动放大印章宽度，保证每页切片可辨识
  private ensurePagingWidth(seal: ISealImageData): ISealImageData {
    const minWidth = Math.max(this.pageCount * 16, 120)
    if (seal.width >= minWidth) return seal
    const scale = minWidth / seal.width
    return {
      ...seal,
      width: minWidth,
      height: Math.round(seal.height * scale)
    }
  }

  // 当前章数据：内建实时生成 / 上传图
  private getCurrentSeal(): ISealImageData | null {
    if (this.mode === 'upload') {
      if (!this.uploadedSeal) return null
      return this.sealMode === 'paging'
        ? this.ensurePagingWidth(this.uploadedSeal)
        : this.uploadedSeal
    }
    const built = buildSealImage(this.buildOptions)
    const seal: ISealImageData = {
      value: built.dataURL,
      width: built.width,
      height: built.height,
      naturalWidth: built.width,
      naturalHeight: built.height
    }
    return this.sealMode === 'paging' ? this.ensurePagingWidth(seal) : seal
  }

  private renderPreview(): void {
    if (!this.previewImage || !this.previewError) return
    const seal = this.getCurrentSeal()
    if (!seal) {
      // 无印章数据时隐藏 img（无 src 的 img 在 Chrome 会渲染裂图占位符）
      this.previewImage.style.display = 'none'
      this.previewImage.removeAttribute('src')
      this.previewError.innerText =
        this.mode === 'upload' ? this.lang.uploadTip : this.lang.emptyUnitName
      this.previewError.style.display = ''
      return
    }
    this.previewError.style.display = 'none'
    this.previewImage.style.display = ''
    this.previewImage.src = seal.value
    this.previewImage.style.width = `${seal.width}px`
    this.previewImage.style.height = `${seal.height}px`
  }

  private confirm(): void {
    if (this.mode === 'builtIn' && !this.buildOptions.unitName) {
      this.showError(this.lang.emptyUnitName)
      return
    }
    const seal = this.getCurrentSeal()
    if (!seal) {
      this.showError(this.lang.noUploadImage)
      return
    }
    if (this.sealMode === 'paging') {
      const from = Math.max(Number(this.fromPageInput?.value) || 1, 1)
      const to = Math.max(Number(this.toPageInput?.value) || from, from)
      this.destroy()
      this.callbacks.onPaging(seal, from, to)
      return
    }
    this.destroy()
    this.callbacks.onPlaceStart(seal)
  }
}
