import Editor from '@hufe921/canvas-editor'
import i18nPlugin from '@hufe921/canvas-editor-plugin-i18n'
import { ar } from '@hufe921/canvas-editor-plugin-i18n/locales/ar'
import { bn } from '@hufe921/canvas-editor-plugin-i18n/locales/bn'
import { cs } from '@hufe921/canvas-editor-plugin-i18n/locales/cs'
import { da } from '@hufe921/canvas-editor-plugin-i18n/locales/da'
import { de } from '@hufe921/canvas-editor-plugin-i18n/locales/de'
import { el } from '@hufe921/canvas-editor-plugin-i18n/locales/el'
import { es } from '@hufe921/canvas-editor-plugin-i18n/locales/es'
import { fi } from '@hufe921/canvas-editor-plugin-i18n/locales/fi'
import { fr } from '@hufe921/canvas-editor-plugin-i18n/locales/fr'
import { he } from '@hufe921/canvas-editor-plugin-i18n/locales/he'
import { hi } from '@hufe921/canvas-editor-plugin-i18n/locales/hi'
import { hu } from '@hufe921/canvas-editor-plugin-i18n/locales/hu'
import { id } from '@hufe921/canvas-editor-plugin-i18n/locales/id'
import { it } from '@hufe921/canvas-editor-plugin-i18n/locales/it'
import { ja } from '@hufe921/canvas-editor-plugin-i18n/locales/ja'
import { ko } from '@hufe921/canvas-editor-plugin-i18n/locales/ko'
import { ms } from '@hufe921/canvas-editor-plugin-i18n/locales/ms'
import { nb } from '@hufe921/canvas-editor-plugin-i18n/locales/nb'
import { nl } from '@hufe921/canvas-editor-plugin-i18n/locales/nl'
import { pl } from '@hufe921/canvas-editor-plugin-i18n/locales/pl'
import { pt } from '@hufe921/canvas-editor-plugin-i18n/locales/pt'
import { ptBR } from '@hufe921/canvas-editor-plugin-i18n/locales/ptBR'
import { ru } from '@hufe921/canvas-editor-plugin-i18n/locales/ru'
import { sk } from '@hufe921/canvas-editor-plugin-i18n/locales/sk'
import { sv } from '@hufe921/canvas-editor-plugin-i18n/locales/sv'
import { th } from '@hufe921/canvas-editor-plugin-i18n/locales/th'
import { tr } from '@hufe921/canvas-editor-plugin-i18n/locales/tr'
import { uk } from '@hufe921/canvas-editor-plugin-i18n/locales/uk'
import { vi } from '@hufe921/canvas-editor-plugin-i18n/locales/vi'
import { zhTW } from '@hufe921/canvas-editor-plugin-i18n/locales/zhTW'

const localeList = [
  { value: 'zhCN', label: '简体中文' },
  { value: 'en', label: 'English' },
  { value: 'zhTW', label: '繁體中文' },
  { value: 'ja', label: '日本語' },
  { value: 'ko', label: '한국어' },
  { value: 'fr', label: 'Français' },
  { value: 'de', label: 'Deutsch' },
  { value: 'es', label: 'Español' },
  { value: 'ru', label: 'Русский' },
  { value: 'pt', label: 'Português' },
  { value: 'ptBR', label: 'Português (Brasil)' },
  { value: 'it', label: 'Italiano' },
  { value: 'nl', label: 'Nederlands' },
  { value: 'pl', label: 'Polski' },
  { value: 'tr', label: 'Türkçe' },
  { value: 'ar', label: 'العربية' },
  { value: 'he', label: 'עברית' },
  { value: 'hi', label: 'हिन्दी' },
  { value: 'bn', label: 'বাংলা' },
  { value: 'id', label: 'Bahasa Indonesia' },
  { value: 'ms', label: 'Bahasa Melayu' },
  { value: 'vi', label: 'Tiếng Việt' },
  { value: 'th', label: 'ไทย' },
  { value: 'uk', label: 'Українська' },
  { value: 'cs', label: 'Čeština' },
  { value: 'sk', label: 'Slovenčina' },
  { value: 'sv', label: 'Svenska' },
  { value: 'da', label: 'Dansk' },
  { value: 'fi', label: 'Suomi' },
  { value: 'nb', label: 'Norsk bokmål' },
  { value: 'el', label: 'Ελληνικά' },
  { value: 'hu', label: 'Magyar' }
]

window.onload = function () {
  const container = document.querySelector<HTMLDivElement>('#editor')!
  const instance = new Editor(container, {
    main: [
      {
        value: '切换界面语言后，在编辑器中单击右键查看菜单文案。'
      }
    ]
  })
  instance.use(i18nPlugin, {
    langMap: {
      zhTW,
      ja,
      ko,
      fr,
      de,
      es,
      ru,
      pt,
      ptBR,
      it,
      nl,
      pl,
      tr,
      ar,
      he,
      hi,
      bn,
      id,
      ms,
      vi,
      th,
      uk,
      cs,
      sk,
      sv,
      da,
      fi,
      nb,
      el,
      hu
    }
  })

  const localeSelect = document.querySelector<HTMLSelectElement>('#locale')!
  const preview = document.querySelector<HTMLSpanElement>('#locale-preview')!
  for (const locale of localeList) {
    const option = document.createElement('option')
    option.value = locale.value
    option.textContent = locale.label
    localeSelect.append(option)
  }
  localeSelect.value = instance.command.getLocale()

  const updatePreview = () => {
    preview.textContent = instance.command.executeTranslate(
      'contextmenu.global.copy'
    )
  }
  localeSelect.onchange = () => {
    instance.command.executeSetLocale(localeSelect.value)
    updatePreview()
  }
  updatePreview()
}
