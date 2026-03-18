
export const SPANISH_KEY_LAYOUT = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', { char: 'ñ', reading: 'enye' }],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', '¿', '¡'],
  ['á', 'é', 'í', 'ó', 'ú', { char: 'ü', reading: 'u sound' }],
  ['Á', 'É', 'Í', 'Ó', 'Ú', { char: 'Ñ', reading: 'enye' }, { char: 'Ü', reading: 'u sound' }],
  [' '],
];

export const THAI_KEY_LAYOUT = [
    ['ๅ', '/', '-', {char: 'ภ', reading: 'p'}, {char: 'ถ', reading: 'th'}, {char: 'ุ', reading: 'u'}, {char: 'ึ', reading: 'ue'}, {char: 'ค', reading: 'kh'}, {char: 'ต', reading: 't'}, {char: 'จ', reading: 'ch'}, {char: 'ข', reading: 'kh'}, {char: 'ช', reading: 'ch'}],
    ['ๆ', 'ไ', 'ำ', {char: 'พ', reading: 'ph'}, {char: 'ะ', reading: 'a'}, {char: 'ั', reading: 'a'}, {char: 'ี', reading: 'i'}, {char: 'ร', reading: 'r'}, {char: 'น', reading: 'n'}, {char: 'ย', reading: 'y'}, {char: 'บ', reading: 'b'}, {char: 'l', reading: 'l'}],
    [{char: 'ฟ', reading: 'f'}, {char: 'ห', reading: 'h'}, {char: 'ก', reading: 'k'}, {char: 'ด', reading: 'd'}, {char: 'เ', reading: 'e'}, '้', '่', 'า', {char: 'ส', reading: 's'}, {char: 'ว', reading: 'w'}, {char: 'ง', reading: 'ng'}],
    [{char: 'ผ', reading: 'ph'}, {char: 'ป', reading: 'p'}, {char: 'แ', reading: 'ae'}, {char: 'อ', reading: 'o'}, {char: 'ิ', reading: 'i'}, {char: 'ื', reading: 'ue'}, {char: 'ท', reading: 't'}, {char: 'ม', reading: 'm'}, 'ใ', 'ฝ'],
    [' '],
];

export const DIACRITICS_KEY_LAYOUT = [
  ['à', 'è', 'ì', 'ò', 'ù', 'á', 'é', 'í', 'ó', 'ú', 'ý'],
  ['â', 'ê', 'î', 'ô', 'û', 'ã', 'ñ', 'õ', 'ä', 'ë', 'ï', 'ö', 'ü', 'ÿ'],
  ['ç', 'š', 'ž', 'ć', 'ś', 'ń', 'ł', 'ą', 'ę', 'ø', 'æ', 'œ'],
  ['´', '`', '^', '¨', '~', 'ˇ', '˘', '˙', '˚', '˛', '¸', '˝'],
  [' '],
];

export const IPA_KEY_LAYOUT = [
  ['ɪ', 'i', 'ɛ', 'e', 'æ', 'a', 'ə', 'ʌ', 'ʊ', 'u', 'ɔ', 'o', 'ɑ', 'ɒ'],
  ['p', 'b', 't', 'd', 'k', 'g', 'f', 'v', 'θ', 'ð', 's', 'z', 'ʃ', 'ʒ'],
  ['m', 'n', 'ŋ', 'l', 'r', 'j', 'w', 'tʃ', 'dʒ', 'h', 'ʔ', 'ɥ', 'ʟ'],
  ['ː', 'ˑ', 'ˈ', 'ˌ', '̆', '̌', '̂', '̃', '̥', '̬', '̪', '̺', '̻', '̼'],
  [' '],
];

export const TAMIL_KEY_LAYOUT = [
  ['அ', 'ஆ', 'இ', 'ஈ', 'உ', 'ஊ', 'எ', 'ஏ', 'ஐ', 'ஒ', 'ஓ', 'ஔ'],
  ['க்', 'ங்', 'ச்', 'ஞ்', 'ட்', 'ண்', 'த்', 'ந்', 'ப்', 'ம்'],
  ['ய்', 'ர்', 'ல்', 'வ்', 'ழ்', 'ள்', 'ற்', 'ன்', 'ஹ', 'க்ஷ'],
  ['ா', 'ி', 'ீ', 'ு', 'ூ', 'ெ', 'ே', 'ை', 'ொ', 'ோ', 'ௌ', '்'],
  ['ஜ', 'ஷ', 'ஸ', 'ஸ்ரீ', 'ஃ', '0', '1', '2', '3', '4'],
  ['5', '6', '7', '8', '9', ' '],
];

export const PASHTO_KEY_LAYOUT = [
  ['۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹', '۰', '-', '='],
  ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'چ', 'څ', 'ځ'],
  ['ش', 'س', 'ی', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ک', 'گ', 'ښ', 'ږ'],
  ['ظ', 'ط', 'ز', 'ر', 'ذ', 'د', 'پ', 'ټ', 'ډ', 'ړ', 'ڼ', 'ې', 'ئ', 'ء'],
  [' '],
];
