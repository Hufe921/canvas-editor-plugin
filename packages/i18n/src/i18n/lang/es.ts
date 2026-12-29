import { II18nLang } from '../interface'

export const es: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Cortar',
      copy: 'Copiar',
      paste: 'Pegar',
      selectAll: 'Seleccionar todo',
      print: 'Imprimir'
    },
    control: { delete: 'Eliminar control' },
    hyperlink: {
      delete: 'Eliminar enlace',
      cancel: 'Quitar enlace',
      edit: 'Editar enlace'
    },
    image: {
      change: 'Cambiar imagen',
      saveAs: 'Guardar como imagen',
      textWrap: 'Ajuste de texto',
      textWrapType: {
        embed: 'En línea',
        upDown: 'Arriba y abajo',
        surround: 'Cuadrado',
        floatTop: 'Delante del texto',
        floatBottom: 'Detrás del texto'
      }
    },
    table: {
      insertRowCol: 'Insertar fila o columna',
      insertTopRow: 'Insertar una fila encima',
      insertBottomRow: 'Insertar una fila debajo',
      insertLeftCol: 'Insertar una columna a la izquierda',
      insertRightCol: 'Insertar una columna a la derecha',
      deleteRowCol: 'Eliminar fila o columna',
      deleteRow: 'Eliminar una fila',
      deleteCol: 'Eliminar una columna',
      deleteTable: 'Eliminar toda la tabla',
      mergeCell: 'Combinar celdas',
      mergeCancelCell: 'Separar celdas',
      autoFitToContent: 'Ajustar automáticamente al contenido',
      autoFitToPage: 'Ajustar automáticamente a la ventana',
      verticalAlign: 'Alineación vertical',
      verticalAlignTop: 'Alinear arriba',
      verticalAlignMiddle: 'Centrar verticalmente',
      verticalAlignBottom: 'Alinear abajo',
      border: 'Borde de tabla',
      borderAll: 'Todos los bordes',
      borderEmpty: 'Sin bordes',
      borderDash: 'Bordes discontinuos',
      borderExternal: 'Bordes exteriores',
      borderInternal: 'Bordes interiores',
      borderTd: 'Borde de celda',
      borderTdTop: 'Borde superior',
      borderTdRight: 'Borde derecho',
      borderTdBottom: 'Borde inferior',
      borderTdLeft: 'Borde izquierdo',
      borderTdForward: 'Diagonal descendente',
      borderTdBack: 'Diagonal ascendente'
    }
  },
  datePicker: {
    now: 'Ahora',
    confirm: 'Confirmar',
    return: 'Volver a la fecha',
    timeSelect: 'Seleccionar hora',
    weeks: {
      sun: 'dom',
      mon: 'lun',
      tue: 'mar',
      wed: 'mié',
      thu: 'jue',
      fri: 'vie',
      sat: 'sáb'
    },
    year: 'año',
    month: 'mes',
    months: {
      jan: 'ene',
      feb: 'feb',
      mar: 'mar',
      apr: 'abr',
      may: 'may',
      jun: 'jun',
      jul: 'jul',
      aug: 'ago',
      sep: 'sep',
      oct: 'oct',
      nov: 'nov',
      dec: 'dic'
    },
    hour: 'Hora',
    minute: 'Minuto',
    second: 'Segundo'
  },
  frame: { header: 'Encabezado', footer: 'Pie de página' },
  pageBreak: { displayName: 'Salto de página' },
  zone: {
    headerTip: 'Haga doble clic para editar el encabezado',
    footerTip: 'Haga doble clic para editar el pie de página'
  },
  accessibility: { selected: 'Seleccionado: ', input: 'Entrada: ' },
  trace: {
    insert: 'Contenido insertado',
    delete: 'Contenido eliminado',
    author: 'Autor',
    time: 'Fecha',
    unknownAuthor: 'Autor desconocido'
  },
  validate: {
    required: 'Este campo es obligatorio',
    minLength: 'La longitud mínima es {min}',
    maxLength: 'La longitud máxima es {max}',
    pattern: 'Formato no válido',
    invalidNumber: 'Introduzca un número válido',
    min: 'El valor mínimo es {min}',
    max: 'El valor máximo es {max}',
    integer: 'Debe ser un número entero',
    precision: 'Hasta {precision} decimales',
    minDate: 'La fecha no puede ser anterior a {date}',
    maxDate: 'La fecha no puede ser posterior a {date}',
    minChecked: 'Seleccione al menos {count} elemento(s)',
    maxChecked: 'Seleccione como máximo {count} elemento(s)'
  }
}
