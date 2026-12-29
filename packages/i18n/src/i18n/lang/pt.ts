import { II18nLang } from '../interface'

export const pt: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Cortar',
      copy: 'Copiar',
      paste: 'Colar',
      selectAll: 'Selecionar tudo',
      print: 'Imprimir'
    },
    control: { delete: 'Eliminar controlo' },
    hyperlink: {
      delete: 'Eliminar hiperligação',
      cancel: 'Remover hiperligação',
      edit: 'Editar hiperligação'
    },
    image: {
      change: 'Alterar imagem',
      saveAs: 'Guardar como imagem',
      textWrap: 'Disposição do texto',
      textWrapType: {
        embed: 'Em linha',
        upDown: 'Superior e inferior',
        surround: 'À volta',
        floatTop: 'À frente do texto',
        floatBottom: 'Atrás do texto'
      }
    },
    table: {
      insertRowCol: 'Inserir linha/coluna',
      insertTopRow: 'Inserir 1 linha acima',
      insertBottomRow: 'Inserir 1 linha abaixo',
      insertLeftCol: 'Inserir 1 coluna à esquerda',
      insertRightCol: 'Inserir 1 coluna à direita',
      deleteRowCol: 'Eliminar linha/coluna',
      deleteRow: 'Eliminar 1 linha',
      deleteCol: 'Eliminar 1 coluna',
      deleteTable: 'Eliminar toda a tabela',
      mergeCell: 'Unir células',
      mergeCancelCell: 'Dividir células',
      autoFitToContent: 'Ajustar automaticamente ao conteúdo',
      autoFitToPage: 'Ajustar automaticamente à janela',
      verticalAlign: 'Alinhamento vertical',
      verticalAlignTop: 'Alinhar ao topo',
      verticalAlignMiddle: 'Centrar verticalmente',
      verticalAlignBottom: 'Alinhar à base',
      border: 'Limites da tabela',
      borderAll: 'Todos os limites',
      borderEmpty: 'Sem limites',
      borderDash: 'Limites tracejados',
      borderExternal: 'Limites externos',
      borderInternal: 'Limites internos',
      borderTd: 'Limites da célula',
      borderTdTop: 'Limite superior',
      borderTdRight: 'Limite direito',
      borderTdBottom: 'Limite inferior',
      borderTdLeft: 'Limite esquerdo',
      borderTdForward: 'Diagonal descendente',
      borderTdBack: 'Diagonal ascendente'
    }
  },
  datePicker: {
    now: 'Agora',
    confirm: 'Confirmar',
    return: 'Voltar à data',
    timeSelect: 'Selecionar hora',
    weeks: {
      sun: 'dom',
      mon: 'seg',
      tue: 'ter',
      wed: 'qua',
      thu: 'qui',
      fri: 'sex',
      sat: 'sáb'
    },
    year: 'Ano',
    month: 'Mês',
    months: {
      jan: 'Janeiro',
      feb: 'Fevereiro',
      mar: 'Março',
      apr: 'Abril',
      may: 'Maio',
      jun: 'Junho',
      jul: 'Julho',
      aug: 'Agosto',
      sep: 'Setembro',
      oct: 'Outubro',
      nov: 'Novembro',
      dec: 'Dezembro'
    },
    hour: 'Hora',
    minute: 'Minuto',
    second: 'Segundo'
  },
  frame: { header: 'Cabeçalho', footer: 'Rodapé' },
  pageBreak: { displayName: 'Quebra de página' },
  zone: {
    headerTip: 'Faça duplo clique para editar o cabeçalho',
    footerTip: 'Faça duplo clique para editar o rodapé'
  },
  accessibility: { selected: 'Selecionado: ', input: 'Entrada: ' },
  trace: {
    insert: 'Conteúdo inserido',
    delete: 'Conteúdo eliminado',
    author: 'Autor',
    time: 'Data e hora',
    unknownAuthor: 'Autor desconhecido'
  },
  validate: {
    required: 'Este campo é obrigatório',
    minLength: 'O comprimento mínimo é {min}',
    maxLength: 'O comprimento máximo é {max}',
    pattern: 'O formato está incorreto',
    invalidNumber: 'Introduza um número válido',
    min: 'O valor mínimo é {min}',
    max: 'O valor máximo é {max}',
    integer: 'Introduza um número inteiro',
    precision: 'São permitidas no máximo {precision} casas decimais',
    minDate: 'A data não pode ser anterior a {date}',
    maxDate: 'A data não pode ser posterior a {date}',
    minChecked: 'Selecione pelo menos {count} itens',
    maxChecked: 'Selecione no máximo {count} itens'
  }
}
