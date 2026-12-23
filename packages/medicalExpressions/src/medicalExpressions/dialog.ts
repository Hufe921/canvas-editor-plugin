import { EDITOR_COMPONENT, EditorComponent } from '@hufe921/canvas-editor'
import type { IMedicalExpressionDefinition } from './interface'

interface IMedicalExpressionDialogOptions<T> {
  definition: IMedicalExpressionDefinition<T>
  data: T
  autoSize: boolean
  onConfirm: (data: T, autoSize: boolean) => void | Promise<void>
  onCancel?: () => void
}

export function openMedicalExpressionDialog<T>(
  options: IMedicalExpressionDialogOptions<T>
): () => void {
  const { definition } = options
  const overlay = document.createElement('div')
  overlay.className = 'medical-expressions-dialog-mask'
  overlay.setAttribute(EDITOR_COMPONENT, EditorComponent.COMPONENT)

  const form = document.createElement('form')
  form.className = `medical-expressions-dialog medical-expressions-dialog--${
    definition.layout || 'grid'
  }`
  form.setAttribute('role', 'dialog')
  form.setAttribute('aria-modal', 'true')
  form.setAttribute('aria-label', definition.dialogTitle)
  // 静态骨架直接声明，动态标题和字段仍在下方安全赋值
  form.innerHTML = `
    <div class="medical-expressions-dialog__header">
      <span class="medical-expressions-dialog__title"></span>
      <button type="button" class="medical-expressions-dialog__close" aria-label="关闭">×</button>
    </div>
    <div class="medical-expressions-dialog__body">
      <div class="medical-expressions-dialog__fields"></div>
      <label class="medical-expressions-dialog__auto-size">
        <input type="checkbox" name="autoSize"><span>自动调整大小</span>
      </label>
      <div class="medical-expressions-dialog__error" role="alert"></div>
    </div>
    <div class="medical-expressions-dialog__footer">
      <button type="button" class="medical-expressions-dialog__button medical-expressions-dialog__button--cancel">取消</button>
      <button type="submit" class="medical-expressions-dialog__button medical-expressions-dialog__button--confirm">确定</button>
    </div>
  `
  form.querySelector<HTMLElement>('.medical-expressions-dialog__title')!.textContent =
    definition.dialogTitle
  const closeButton = form.querySelector<HTMLButtonElement>(
    '.medical-expressions-dialog__close'
  )!
  const fieldsContainer = form.querySelector<HTMLElement>(
    '.medical-expressions-dialog__fields'
  )!
  if (definition.layout === 'quadrant' || definition.layout === 'diagonal') {
    fieldsContainer.classList.add(
      `medical-expressions-dialog__fields--${definition.layout}`
    )
  }
  const autoSizeInput = form.querySelector<HTMLInputElement>(
    'input[name="autoSize"]'
  )!
  autoSizeInput.checked = options.autoSize
  const error = form.querySelector<HTMLElement>(
    '.medical-expressions-dialog__error'
  )!
  const cancelButton = form.querySelector<HTMLButtonElement>(
    '.medical-expressions-dialog__button--cancel'
  )!
  const confirmButton = form.querySelector<HTMLButtonElement>(
    '.medical-expressions-dialog__button--confirm'
  )!

  const data = { ...options.data }
  const inputList: HTMLInputElement[] = []
  definition.fields.forEach(field => {
    const fieldContainer = document.createElement('div')
    fieldContainer.className = 'medical-expressions-dialog__field'
    const label = document.createElement('label')
    label.className = 'medical-expressions-dialog__label'
    label.textContent = field.label
    const input = document.createElement('input')
    input.className = 'medical-expressions-dialog__input'
    input.id = `medical-expression-${definition.type}-${String(field.key)}`
    input.name = String(field.key)
    input.type = field.inputType || 'text'
    input.value = String(data[field.key] ?? '')
    input.placeholder = field.placeholder || ''
    input.required = field.required !== false
    if (field.min !== undefined) input.min = String(field.min)
    if (field.max !== undefined) input.max = String(field.max)
    if (field.step) input.step = field.step
    input.autocomplete = 'off'
    label.htmlFor = input.id
    fieldContainer.append(label, input)
    fieldsContainer.appendChild(fieldContainer)
    inputList.push(input)
    input.oninput = () => {
      data[field.key] = input.value.trim() as T[keyof T]
      error.textContent = ''
    }
  })

  overlay.appendChild(form)
  const actionButtons = [closeButton, cancelButton, confirmButton]
  let active = true
  const destroy = () => {
    if (!active) return
    active = false
    document.removeEventListener('keydown', keydownHandler)
    overlay.remove()
  }
  const cancel = () => {
    if (!active) return
    destroy()
    options.onCancel?.()
  }
  const keydownHandler = (evt: KeyboardEvent) => {
    if (evt.key === 'Escape') {
      evt.preventDefault()
      cancel()
    }
  }

  const handleConfirm = async () => {
    if (!active || confirmButton.disabled) return
    for (let index = 0; index < definition.fields.length; index++) {
      const field = definition.fields[index]
      const input = inputList[index]
      if (field.required !== false && !input.value.trim()) {
        error.textContent = `请输入${field.label}`
        input.focus()
        return
      }
      if (!input.validity.valid) {
        error.textContent = `请输入有效的${field.label}`
        input.focus()
        return
      }
    }
    const validationError = definition.validate?.(data)
    if (validationError) {
      error.textContent = validationError
      return
    }

    actionButtons.forEach(button => {
      button.disabled = true
    })
    error.textContent = ''
    try {
      await options.onConfirm(data, autoSizeInput.checked)
      destroy()
    } catch (err) {
      error.textContent = (err as Error).message || '表达式生成失败，请重试'
      actionButtons.forEach(button => {
        button.disabled = false
      })
    }
  }

  closeButton.onclick = cancel
  cancelButton.onclick = cancel
  overlay.onmousedown = evt => {
    if (evt.target === overlay) cancel()
  }
  form.onsubmit = evt => {
    evt.preventDefault()
    void handleConfirm()
  }
  document.addEventListener('keydown', keydownHandler)
  document.body.appendChild(overlay)
  window.setTimeout(() => {
    if (!active) return
    inputList[0]?.focus()
    inputList[0]?.select()
  })
  return destroy
}
