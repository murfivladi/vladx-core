/**
 * VladX - Token Types
 * Definizione dei tipi di token e keyword italiane
 */

const TokenType = {
    // Literals
    NUMERO: 'NUMERO',
    STRINGA: 'STRINGA',
    IDENTIFICATORE: 'IDENTIFICATORE',

    // Keywords
    VARIABILE: 'VARIABILE',
    COSTANTE: 'COSTANTE',
    FUNZIONE: 'FUNZIONE',
    SE: 'SE',
    ALTRIMENTI: 'ALTRIMENTI',
    MENTRE: 'MENTRE',
    PER: 'PER',
    RITORNA: 'RITORNA',
    VERO: 'VERO',
    FALSO: 'FALSO',
    NULLO: 'NULLO',
    E: 'E',
    O: 'O',
    NON: 'NON',
    STAMPA: 'STAMPA',
    CLASSE: 'CLASSE',
    NUOVO: 'NUOVO',
    QUESTO: 'QUESTO',
    IMPORTA: 'IMPORTA',
    ESPORTA: 'ESPORTA',
    DA: 'DA',
    PROVA: 'PROVA',
    CATTURA: 'CATTURA',
    FINALMENTE: 'FINALMENTE',
    LANCIA: 'LANCIA',
    ASINCRONO: 'ASINCRONO',
    ATTENDI: 'ATTENDI',
    INTERROMPI: 'INTERROMPI',
    CONTINUA: 'CONTINUA',

    // Operators
    PIU: 'PIU',
    MENO: 'MENO',
    MOLTIPLICA: 'MOLTIPLICA',
    DIVIDI: 'DIVIDI',
    MODULO: 'MODULO',
    ASSEGNA: 'ASSEGNA',
    UGUALE: 'UGUALE',
    UGUALE_STRETTO: 'UGUALE_STRETTO',
    DIVERSO: 'DIVERSO',
    DIVERSO_STRETTO: 'DIVERSO_STRETTO',
    MINORE: 'MINORE',
    MAGGIORE: 'MAGGIORE',
    MINORE_UGUALE: 'MINORE_UGUALE',
    MAGGIORE_UGUALE: 'MAGGIORE_UGUALE',
    PIU_ASSEGNA: 'PIU_ASSEGNA',
    MENO_ASSEGNA: 'MENO_ASSEGNA',
    INCREMENTA: 'INCREMENTA',
    DECREMENTA: 'DECREMENTA',
    FRECCIA: 'FRECCIA',
    AND: 'AND',
    OR: 'OR',

    // Delimiters
    PARENTESI_APERTA: 'PARENTESI_APERTA',
    PARENTESI_CHIUSA: 'PARENTESI_CHIUSA',
    GRAFFA_APERTA: 'GRAFFA_APERTA',
    GRAFFA_CHIUSA: 'GRAFFA_CHIUSA',
    QUADRA_APERTA: 'QUADRA_APERTA',
    QUADRA_CHIUSA: 'QUADRA_CHIUSA',
    VIRGOLA: 'VIRGOLA',
    PUNTO_VIRGOLA: 'PUNTO_VIRGOLA',
    PUNTO: 'PUNTO',
    DUE_PUNTI: 'DUE_PUNTI',
    PUNTO_INTERROGATIVO: 'PUNTO_INTERROGATIVO',

    // Special
    FINE: 'FINE',
    SCONOSCIUTO: 'SCONOSCIUTO'
};

const KEYWORDS = {
    'variabile': TokenType.VARIABILE,
    'costante': TokenType.COSTANTE,
    'funzione': TokenType.FUNZIONE,
    'se': TokenType.SE,
    'altrimenti': TokenType.ALTRIMENTI,
    'mentre': TokenType.MENTRE,
    'per': TokenType.PER,
    'ritorna': TokenType.RITORNA,
    'vero': TokenType.VERO,
    'falso': TokenType.FALSO,
    'nullo': TokenType.NULLO,
    'e': TokenType.E,
    'o': TokenType.O,
    'non': TokenType.NON,
    'stampa': TokenType.STAMPA,
    'classe': TokenType.CLASSE,
    'nuovo': TokenType.NUOVO,
    'questo': TokenType.QUESTO,
    'importa': TokenType.IMPORTA,
    'esporta': TokenType.ESPORTA,
    'da': TokenType.DA,
    'prova': TokenType.PROVA,
    'cattura': TokenType.CATTURA,
    'finalmente': TokenType.FINALMENTE,
    'lancia': TokenType.LANCIA,
    'asincrono': TokenType.ASINCRONO,
    'attendi': TokenType.ATTENDI,
    'interrompi': TokenType.INTERROMPI,
    'continua': TokenType.CONTINUA
};

module.exports = { TokenType, KEYWORDS };
