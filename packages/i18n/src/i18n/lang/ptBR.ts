import { II18nLang } from '../interface'

export const ptBR: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Recortar',
      copy: 'Copiar',
      paste: 'Colar',
      selectAll: 'Selecionar tudo',
      print: 'Imprimir'
    },
    control: { delete: 'Excluir controle' },
    hyperlink: {
      delete: 'Excluir link',
      cancel: 'Remover link',
      edit: 'Editar link'
    },
    image: {
      change: 'Alterar imagem',
      saveAs: 'Salvar como imagem',
      textWrap: 'Quebra automática de texto',
      textWrapType: {
        embed: 'Em linha',
        upDown: 'Superior e inferior',
        surround: 'Ao redor',
        floatTop: 'Na frente do texto',
        floatBottom: 'Atrás do texto'
      }
    },
    table: {
      insertRowCol: 'Inserir linha/coluna',
      insertTopRow: 'Inserir 1 linha acima',
      insertBottomRow: 'Inserir 1 linha abaixo',
      insertLeftCol: 'Inserir 1 coluna à esquerda',
      insertRightCol: 'Inserir 1 coluna à direita',
      deleteRowCol: 'Excluir linha/coluna',
      deleteRow: 'Excluir 1 linha',
      deleteCol: 'Excluir 1 coluna',
      deleteTable: 'Excluir tabela inteira',
      mergeCell: 'Mesclar células',
      mergeCancelCell: 'Desfazer mesclagem de células',
      autoFitToContent: 'Ajustar automaticamente ao conteúdo',
      autoFitToPage: 'Ajustar automaticamente à janela',
      verticalAlign: 'Alinhamento vertical',
      verticalAlignTop: 'Alinhar ao topo',
      verticalAlignMiddle: 'Centralizar verticalmente',
      verticalAlignBottom: 'Alinhar à parte inferior',
      border: 'Bordas da tabela',
      borderAll: 'Todas as bordas',
      borderEmpty: 'Sem bordas',
      borderDash: 'Bordas tracejadas',
      borderExternal: 'Bordas externas',
      borderInternal: 'Bordas internas',
      borderTd: 'Bordas da célula',
      borderTdTop: 'Borda superior',
      borderTdRight: 'Borda direita',
      borderTdBottom: 'Borda inferior',
      borderTdLeft: 'Borda esquerda',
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
    headerTip: 'Clique duas vezes para editar o cabeçalho',
    footerTip: 'Clique duas vezes para editar o rodapé'
  },
  accessibility: { selected: 'Selecionado: ', input: 'Entrada: ' },
  trace: {
    insert: 'Conteúdo inserido',
    delete: 'Conteúdo excluído',
    author: 'Autor',
    time: 'Data e hora',
    unknownAuthor: 'Autor desconhecido'
  },
  validate: {
    required: 'Este campo é obrigatório',
    minLength: 'O comprimento mínimo é {min}',
    maxLength: 'O comprimento máximo é {max}',
    pattern: 'O formato está incorreto',
    invalidNumber: 'Digite um número válido',
    min: 'O valor mínimo é {min}',
    max: 'O valor máximo é {max}',
    integer: 'Digite um número inteiro',
    precision: 'São permitidas no máximo {precision} casas decimais',
    minDate: 'A data não pode ser anterior a {date}',
    maxDate: 'A data não pode ser posterior a {date}',
    minChecked: 'Selecione pelo menos {count} itens',
    maxChecked: 'Selecione no máximo {count} itens'
  }
}
