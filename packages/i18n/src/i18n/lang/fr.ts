import { II18nLang } from '../interface'

export const fr: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Couper',
      copy: 'Copier',
      paste: 'Coller',
      selectAll: 'Tout sélectionner',
      print: 'Imprimer'
    },
    control: { delete: 'Supprimer le contrôle' },
    hyperlink: {
      delete: 'Supprimer le lien',
      cancel: 'Annuler le lien',
      edit: 'Modifier le lien'
    },
    image: {
      change: 'Changer l’image',
      saveAs: 'Enregistrer comme image',
      textWrap: 'Habillage du texte',
      textWrapType: {
        embed: 'Intégré',
        upDown: 'Haut et bas',
        surround: 'Encadré',
        floatTop: 'Devant le texte',
        floatBottom: 'Derrière le texte'
      }
    },
    table: {
      insertRowCol: 'Insérer une ligne ou une colonne',
      insertTopRow: 'Insérer une ligne au-dessus',
      insertBottomRow: 'Insérer une ligne en dessous',
      insertLeftCol: 'Insérer une colonne à gauche',
      insertRightCol: 'Insérer une colonne à droite',
      deleteRowCol: 'Supprimer une ligne ou une colonne',
      deleteRow: 'Supprimer une ligne',
      deleteCol: 'Supprimer une colonne',
      deleteTable: 'Supprimer tout le tableau',
      mergeCell: 'Fusionner les cellules',
      mergeCancelCell: 'Annuler la fusion',
      autoFitToContent: 'Ajuster automatiquement au contenu',
      autoFitToPage: 'Ajuster automatiquement à la fenêtre',
      verticalAlign: 'Alignement vertical',
      verticalAlignTop: 'Aligner en haut',
      verticalAlignMiddle: 'Centrer verticalement',
      verticalAlignBottom: 'Aligner en bas',
      border: 'Bordure du tableau',
      borderAll: 'Toutes les bordures',
      borderEmpty: 'Aucune bordure',
      borderDash: 'Bordures en pointillés',
      borderExternal: 'Bordures extérieures',
      borderInternal: 'Bordures intérieures',
      borderTd: 'Bordure de cellule',
      borderTdTop: 'Bordure supérieure',
      borderTdRight: 'Bordure droite',
      borderTdBottom: 'Bordure inférieure',
      borderTdLeft: 'Bordure gauche',
      borderTdForward: 'Diagonale descendante',
      borderTdBack: 'Diagonale montante'
    }
  },
  datePicker: {
    now: 'Maintenant',
    confirm: 'Confirmer',
    return: 'Revenir à la date',
    timeSelect: 'Sélection de l’heure',
    weeks: {
      sun: 'dim.',
      mon: 'lun.',
      tue: 'mar.',
      wed: 'mer.',
      thu: 'jeu.',
      fri: 'ven.',
      sat: 'sam.'
    },
    year: 'année',
    month: 'mois',
    months: {
      jan: 'janv.',
      feb: 'févr.',
      mar: 'mars',
      apr: 'avr.',
      may: 'mai',
      jun: 'juin',
      jul: 'juil.',
      aug: 'août',
      sep: 'sept.',
      oct: 'oct.',
      nov: 'nov.',
      dec: 'déc.'
    },
    hour: 'Heure',
    minute: 'Minute',
    second: 'Seconde'
  },
  frame: { header: 'En-tête', footer: 'Pied de page' },
  pageBreak: { displayName: 'Saut de page' },
  zone: {
    headerTip: 'Double-cliquez pour modifier l’en-tête',
    footerTip: 'Double-cliquez pour modifier le pied de page'
  },
  accessibility: { selected: 'Sélection : ', input: 'Saisie : ' },
  trace: {
    insert: 'Contenu inséré',
    delete: 'Contenu supprimé',
    author: 'Auteur',
    time: 'Date',
    unknownAuthor: 'Auteur inconnu'
  },
  validate: {
    required: 'Ce champ est obligatoire',
    minLength: 'La longueur minimale est {min}',
    maxLength: 'La longueur maximale est {max}',
    pattern: 'Format non valide',
    invalidNumber: 'Veuillez saisir un nombre valide',
    min: 'La valeur minimale est {min}',
    max: 'La valeur maximale est {max}',
    integer: 'La valeur doit être un entier',
    precision: 'Jusqu’à {precision} décimales',
    minDate: 'La date ne peut pas être antérieure au {date}',
    maxDate: 'La date ne peut pas être postérieure au {date}',
    minChecked: 'Sélectionnez au moins {count} élément(s)',
    maxChecked: 'Sélectionnez au maximum {count} élément(s)'
  }
}
