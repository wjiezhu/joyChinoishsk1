import { WorkbookQuestion } from './types';

// Exercises covering HSK1 Standard Course Lessons 1-15.
// Types: 'match' (Match sentence to response/scenario) or 'fill' (Fill in the blank).

export const WORKBOOK_DATA: WorkbookQuestion[] = [
  // --- LESSON 1: Hello ---
  {
    id: 'L1-1', lesson: 1, type: 'match',
    question: 'Nǐ hǎo!',
    options: [
      { label: 'A', value: 'Nǐ hǎo!' },
      { label: 'B', value: 'Nǐ hǎo ma?' },
      { label: 'C', value: 'Bú kèqi.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L1-2', lesson: 1, type: 'match',
    question: 'Nǐ hǎo ma?',
    options: [
      { label: 'A', value: 'Nǐ hǎo!' },
      { label: 'B', value: 'Hěn hǎo.' },
      { label: 'C', value: 'Zàijiàn.' }
    ],
    correctAnswer: 'B'
  },
  {
    id: 'L1-3', lesson: 1, type: 'fill',
    question: '(___) hǎo!',
    options: [
      { label: 'A', value: 'Nǐ' }, { label: 'B', value: 'Míngzi' }, { label: 'C', value: 'Shì' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L1-4', lesson: 1, type: 'fill',
    question: 'Yī, (___), sān, sì, wǔ.',
    options: [
      { label: 'A', value: 'bā' }, { label: 'B', value: 'èr' }, { label: 'C', value: 'shí' }
    ],
    correctAnswer: 'B'
  },

  // --- LESSON 2: Thank you ---
  {
    id: 'L2-1', lesson: 2, type: 'match',
    question: 'Xièxie!',
    options: [
      { label: 'A', value: 'Nǐ hǎo.' },
      { label: 'B', value: 'Bú kèqi.' },
      { label: 'C', value: 'Zàijiàn.' }
    ],
    correctAnswer: 'B'
  },
  {
    id: 'L2-2', lesson: 2, type: 'match',
    question: 'Zàijiàn!',
    options: [
      { label: 'A', value: 'Xièxie.' },
      { label: 'B', value: 'Duìbuqǐ.' },
      { label: 'C', value: 'Zàijiàn.' }
    ],
    correctAnswer: 'C'
  },
  {
    id: 'L2-3', lesson: 2, type: 'match',
    question: 'Duìbuqǐ!',
    options: [
      { label: 'A', value: 'Méi guānxi.' },
      { label: 'B', value: 'Bú kèqi.' },
      { label: 'C', value: 'Hǎo.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L2-4', lesson: 2, type: 'fill',
    question: '(___) kèqi.',
    options: [
      { label: 'A', value: 'Bù' }, { label: 'B', value: 'Bú' }, { label: 'C', value: 'Méi' }
    ],
    correctAnswer: 'B'
  },

  // --- LESSON 3: What's your name? ---
  {
    id: 'L3-1', lesson: 3, type: 'match',
    question: 'Nǐ jiào shénme míngzi?',
    options: [
      { label: 'A', value: 'Wǒ shì Zhōngguó rén.' },
      { label: 'B', value: 'Wǒ jiào Lǐ Xīn.' },
      { label: 'C', value: 'Tā shì lǎoshī.' }
    ],
    correctAnswer: 'B'
  },
  {
    id: 'L3-2', lesson: 3, type: 'match',
    question: 'Nǐ shì lǎoshī ma?',
    options: [
       { label: 'A', value: 'Bú shì, wǒ shì xuéshēng.' },
       { label: 'B', value: 'Wǒ jiào Dàwèi.' },
       { label: 'C', value: 'Xièxie.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L3-3', lesson: 3, type: 'fill',
    question: 'Wǒ (___) shì Zhōngguó rén, wǒ shì Měiguó rén.',
    options: [
      { label: 'A', value: 'shénme' }, { label: 'B', value: 'bú' }, { label: 'C', value: 'ma' }
    ],
    correctAnswer: 'B'
  },
  {
    id: 'L3-4', lesson: 3, type: 'fill',
    question: 'Tā jiào (___)?',
    options: [
      { label: 'A', value: 'shénme' }, { label: 'B', value: 'shì' }, { label: 'C', value: 'míngzi' }
    ],
    correctAnswer: 'A'
  },

  // --- LESSON 4: She is my Chinese teacher ---
  {
    id: 'L4-1', lesson: 4, type: 'match',
    question: 'Tā shì shéi?',
    options: [
      { label: 'A', value: 'Tā shì wǒ de Hànyǔ lǎoshī.' },
      { label: 'B', value: 'Tā shì Měiguó rén.' },
      { label: 'C', value: 'Tā jiào Lǐ Yuè.' }
    ],
    correctAnswer: 'A' // Context usually asks for identity/role or name. A is best fit for 'Who is she?' in workbook contexts often focusing on relationships.
  },
  {
    id: 'L4-2', lesson: 4, type: 'match',
    question: 'Nǐ shì nǎ guó rén?',
    options: [
      { label: 'A', value: 'Wǒ shì lǎoshī.' },
      { label: 'B', value: 'Wǒ shì Měiguó rén.' },
      { label: 'C', value: 'Wǒ jiào Dàwèi.' }
    ],
    correctAnswer: 'B'
  },
  {
    id: 'L4-3', lesson: 4, type: 'fill',
    question: 'Tā shì wǒ (___) tóngxué.',
    options: [
      { label: 'A', value: 'de' }, { label: 'B', value: 'ma' }, { label: 'C', value: 'ne' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L4-4', lesson: 4, type: 'fill',
    question: 'Nǐ ne? Nǐ shì (___) guó rén?',
    options: [
      { label: 'A', value: 'nǎ' }, { label: 'B', value: 'nà' }, { label: 'C', value: 'zhè' }
    ],
    correctAnswer: 'A'
  },

  // --- LESSON 5: Her daughter is 20 ---
  {
    id: 'L5-1', lesson: 5, type: 'match',
    question: 'Nǐ jiā yǒu jǐ kǒu rén?',
    options: [
      { label: 'A', value: 'Wǒ jiā yǒu sān kǒu rén.' },
      { label: 'B', value: 'Wǒ shì xuéshēng.' },
      { label: 'C', value: 'Tā jīnnián sān suì.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L5-2', lesson: 5, type: 'match',
    question: 'Nǐ jīnnián duō dà le?',
    options: [
      { label: 'A', value: 'Wǒ jiā yǒu wǔ kǒu rén.' },
      { label: 'B', value: 'Wǒ 16 suì le.' },
      { label: 'C', value: 'Xièxie.' }
    ],
    correctAnswer: 'B'
  },
  {
    id: 'L5-3', lesson: 5, type: 'fill',
    question: 'Lǐ lǎoshī de nǚ\'ér jīnnián (___) suì le.',
    options: [
      { label: 'A', value: 'jǐ' }, { label: 'B', value: 'èrshí' }, { label: 'C', value: 'kǒu' }
    ],
    correctAnswer: 'B'
  },
  {
    id: 'L5-4', lesson: 5, type: 'fill',
    question: 'Nǐ jiā yǒu (___) kǒu rén?',
    options: [
      { label: 'A', value: 'jǐ' }, { label: 'B', value: 'duō' }, { label: 'C', value: 'gè' }
    ],
    correctAnswer: 'A'
  },

  // --- LESSON 6: I can speak Chinese ---
  {
    id: 'L6-1', lesson: 6, type: 'match',
    question: 'Nǐ huì shuō Hànyǔ ma?',
    options: [
      { label: 'A', value: 'Wǒ huì shuō.' },
      { label: 'B', value: 'Wǒ shì Zhōngguó rén.' },
      { label: 'C', value: 'Wǒ xiě Hànzì.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L6-2', lesson: 6, type: 'match',
    question: 'Zhōngguó cài hǎo chī ma?',
    options: [
      { label: 'A', value: 'Wǒ bú huì zuò.' },
      { label: 'B', value: 'Hěn hǎo chī.' },
      { label: 'C', value: 'Zhège zì wǒ huì dú.' }
    ],
    correctAnswer: 'B'
  },
  {
    id: 'L6-3', lesson: 6, type: 'fill',
    question: 'Wǒ huì shuō Hànyǔ, wǒ (___) xiě Hànzì.',
    options: [
       { label: 'A', value: 'bú huì' }, { label: 'B', value: 'bú shì' }, { label: 'C', value: 'bù hǎo' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L6-4', lesson: 6, type: 'fill',
    question: 'Nǐ (___) zuò Zhōngguó cài ma?',
    options: [
       { label: 'A', value: 'hěn' }, { label: 'B', value: 'huì' }, { label: 'C', value: 'shénme' }
    ],
    correctAnswer: 'B'
  },

  // --- LESSON 7: What's the date today? ---
  {
    id: 'L7-1', lesson: 7, type: 'match',
    question: 'Jīntiān jǐ hào?',
    options: [
      { label: 'A', value: 'Jīntiān xīngqī sān.' },
      { label: 'B', value: 'Jīntiān 9 yuè 1 hào.' },
      { label: 'C', value: 'Wǒ qù xuéxiào.' }
    ],
    correctAnswer: 'B'
  },
  {
    id: 'L7-2', lesson: 7, type: 'match',
    question: 'Jīntiān xīngqī jǐ?',
    options: [
      { label: 'A', value: 'Jīntiān xīngqī rì.' },
      { label: 'B', value: 'Jīntiān 5 hào.' },
      { label: 'C', value: 'Tā shì lǎoshī.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L7-3', lesson: 7, type: 'fill',
    question: 'Zuótiān shì 8 yuè 31 (___).',
    options: [
      { label: 'A', value: 'yuè' }, { label: 'B', value: 'hào' }, { label: 'C', value: 'suì' }
    ],
    correctAnswer: 'B'
  },
  {
    id: 'L7-4', lesson: 7, type: 'fill',
    question: 'Míngtiān wǒ (___) xuéxiào kàn shū.',
    options: [
      { label: 'A', value: 'qù' }, { label: 'B', value: 'zài' }, { label: 'C', value: 'shì' }
    ],
    correctAnswer: 'A'
  },

  // --- LESSON 8: I'd like some tea ---
  {
    id: 'L8-1', lesson: 8, type: 'match',
    question: 'Nǐ xiǎng hē shénme?',
    options: [
      { label: 'A', value: 'Wǒ xiǎng hē chá.' },
      { label: 'B', value: 'Wǒ xiǎng chī mǐfàn.' },
      { label: 'C', value: 'Wǒ qù shāngdiàn.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L8-2', lesson: 8, type: 'match',
    question: 'Zhège bēizi duōshao qián?',
    options: [
      { label: 'A', value: 'Sān ge.' },
      { label: 'B', value: 'Wǔshí kuài.' },
      { label: 'C', value: 'Hěn hǎo.' }
    ],
    correctAnswer: 'B'
  },
  {
    id: 'L8-3', lesson: 8, type: 'fill',
    question: 'Nǐ xiǎng (___) shénme?',
    options: [
      { label: 'A', value: 'mǎi' }, { label: 'B', value: 'qián' }, { label: 'C', value: 'kuài' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L8-4', lesson: 8, type: 'fill',
    question: 'Yí (___) bēizi.',
    options: [
      { label: 'A', value: 'ge' }, { label: 'B', value: 'kǒu' }, { label: 'C', value: 'suì' }
    ],
    correctAnswer: 'A'
  },

  // --- LESSON 9: Where does your son work? ---
  {
    id: 'L9-1', lesson: 9, type: 'match',
    question: 'Xiǎo gǒu zài nǎr?',
    options: [
      { label: 'A', value: 'Gǒu zài yǐzi xiàmiàn.' },
      { label: 'B', value: 'Wǒ zài gōngzuò.' },
      { label: 'C', value: 'Tā shì yīshēng.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L9-2', lesson: 9, type: 'match',
    question: 'Nǐ zài nǎr gōngzuò?',
    options: [
      { label: 'A', value: 'Wǒ zài xuéxiào gōngzuò.' },
      { label: 'B', value: 'Wǒ shì lǎoshī.' },
      { label: 'C', value: 'Wǒ yǒu yí ge érzi.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L9-3', lesson: 9, type: 'fill',
    question: 'Wǒ bàba zài (___) gōngzuò.',
    options: [
      { label: 'A', value: 'yīyuàn' }, { label: 'B', value: 'yīshēng' }, { label: 'C', value: 'yǐzi' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L9-4', lesson: 9, type: 'fill',
    question: 'Nǐ (___) zài nǎr?',
    options: [
      { label: 'A', value: 'érzi' }, { label: 'B', value: 'shéi' }, { label: 'C', value: 'gōngzuò' }
    ],
    correctAnswer: 'A'
  },

  // --- LESSON 10: Can I sit here? ---
  {
    id: 'L10-1', lesson: 10, type: 'match',
    question: 'Wǒ néng zuò zhèr ma?',
    options: [
      { label: 'A', value: 'Qǐng zuò.' },
      { label: 'B', value: 'Zài zhuōzi shàng.' },
      { label: 'C', value: 'Wǒ zài gōngzuò.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L10-2', lesson: 10, type: 'fill',
    question: 'Zhuōzi (___) yǒu yí ge bēizi.',
    options: [
      { label: 'A', value: 'shàng' }, { label: 'B', value: 'zuò' }, { label: 'C', value: 'nàr' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L10-3', lesson: 10, type: 'fill',
    question: 'Qiánmian nàge rén shì (___)?',
    options: [
      { label: 'A', value: 'shéi' }, { label: 'B', value: 'shénme' }, { label: 'C', value: 'nǎr' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L10-4', lesson: 10, type: 'fill',
    question: 'Wǒ (___) zuò zhèr ma?',
    options: [
      { label: 'A', value: 'néng' }, { label: 'B', value: 'yǒu' }, { label: 'C', value: 'zài' }
    ],
    correctAnswer: 'A'
  },

  // --- LESSON 11: What time is it? ---
  {
    id: 'L11-1', lesson: 11, type: 'match',
    question: 'Xiànzài jǐ diǎn?',
    options: [
      { label: 'A', value: 'Xiànzài shí diǎn shí fēn.' },
      { label: 'B', value: 'Jīntiān 10 yuè 10 hào.' },
      { label: 'C', value: 'Wǒ shí diǎn shuìjiào.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L11-2', lesson: 11, type: 'match',
    question: 'Wǒmen jǐ diǎn qù kàn diànyǐng?',
    options: [
      { label: 'A', value: 'Liù diǎn sānshí fēn.' },
      { label: 'B', value: 'Běijīng.' },
      { label: 'C', value: 'Hěn hǎo.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L11-3', lesson: 11, type: 'fill',
    question: 'Wǒ (___) shí\'èr diǎn chī fàn.',
    options: [
      { label: 'A', value: 'zhōngwǔ' }, { label: 'B', value: 'qián' }, { label: 'C', value: 'diǎn' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L11-4', lesson: 11, type: 'fill',
    question: 'Bàba xīngqī wǔ (___) huí jiā.',
    options: [
      { label: 'A', value: 'qián' }, { label: 'B', value: 'shí' }, { label: 'C', value: 'fēn' }
    ],
    correctAnswer: 'A'
  },

  // --- LESSON 12: Weather ---
  {
    id: 'L12-1', lesson: 12, type: 'match',
    question: 'Jīntiān tiānqì zěnmeyàng?',
    options: [
      { label: 'A', value: 'Tiānqì hěn hǎo, bù lěng bú rè.' },
      { label: 'B', value: 'Jīntiān xīngqī èr.' },
      { label: 'C', value: 'Wǒ qù shāngdiàn mǎi shuǐguǒ.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L12-2', lesson: 12, type: 'match',
    question: 'Míngtiān huì xià yǔ ma?',
    options: [
      { label: 'A', value: 'Bú huì.' },
      { label: 'B', value: 'Hěn rè.' },
      { label: 'C', value: 'Tài hǎo le.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L12-3', lesson: 12, type: 'fill',
    question: 'Jīntiān (___) lěng.',
    options: [
      { label: 'A', value: 'tài' }, { label: 'B', value: 'duō' }, { label: 'C', value: 'huì' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L12-4', lesson: 12, type: 'fill',
    question: 'Nǐ (___) hē shuǐ.',
    options: [
      { label: 'A', value: 'duō' }, { label: 'B', value: 'hěn' }, { label: 'C', value: 'tài' }
    ],
    correctAnswer: 'A'
  },

  // --- LESSON 13: Actions (Zai) ---
  {
    id: 'L13-1', lesson: 13, type: 'match',
    question: 'Wéi, nǐ zài zuò shénme ne?',
    options: [
      { label: 'A', value: 'Wǒ zài kàn shū ne.' },
      { label: 'B', value: 'Wǒ huì zuò fàn.' },
      { label: 'C', value: 'Wǒmen qù chī fàn ba.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L13-2', lesson: 13, type: 'match',
    question: 'Wéi, nǐ zài nǎr ne?',
    options: [
      { label: 'A', value: 'Wǒ zài jiā ne.' },
      { label: 'B', value: 'Wǒ zài shuìjiào.' },
      { label: 'C', value: 'Bú kèqi.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L13-3', lesson: 13, type: 'fill',
    question: 'Tā (___) xué zuò Zhōngguó cài ne.',
    options: [
      { label: 'A', value: 'zài' }, { label: 'B', value: 'bù' }, { label: 'C', value: 'méi' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L13-4', lesson: 13, type: 'fill',
    question: 'Wǒmen chī wǔfàn (___).',
    options: [
      { label: 'A', value: 'ba' }, { label: 'B', value: 'ne' }, { label: 'C', value: 'ma' }
    ],
    correctAnswer: 'A'
  },

  // --- LESSON 14: Completed Action (Le) ---
  {
    id: 'L14-1', lesson: 14, type: 'match',
    question: 'Nǐ mǎi shénme le?',
    options: [
      { label: 'A', value: 'Wǒ mǎi le yìxiē píngguǒ.' },
      { label: 'B', value: 'Wǒ qù shāngdiàn le.' },
      { label: 'C', value: 'Dōngxi hěn piàoliang.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L14-2', lesson: 14, type: 'match',
    question: 'Nǐ kànjiàn Lǐ lǎoshī le ma?',
    options: [
      { label: 'A', value: 'Kànjiàn le, tā qù xuéxiào le.' },
      { label: 'B', value: 'Tā shì wǒmen de lǎoshī.' },
      { label: 'C', value: 'Tā hěn gāoxìng.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L14-3', lesson: 14, type: 'fill',
    question: 'Zhèr de yīfu tài (___) le.',
    options: [
      { label: 'A', value: 'piàoliang' }, { label: 'B', value: 'gāoxìng' }, { label: 'C', value: 'rènshi' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L14-4', lesson: 14, type: 'fill',
    question: 'Wǒmen (___) le hěnduō dōngxi.',
    options: [
      { label: 'A', value: 'mǎi' }, { label: 'B', value: 'qù' }, { label: 'C', value: 'kàn' }
    ],
    correctAnswer: 'A'
  },

  // --- LESSON 15: Transportation (Shi...de) ---
  {
    id: 'L15-1', lesson: 15, type: 'match',
    question: 'Nǐ shì zěnme lái de?',
    options: [
      { label: 'A', value: 'Wǒ shì zuò fēijī lái de.' },
      { label: 'B', value: 'Wǒ shì Měiguó rén.' },
      { label: 'C', value: 'Wǒ lái xuéxiào xuéxí.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L15-2', lesson: 15, type: 'match',
    question: 'Nǐmen shì shénme shíhou rènshi de?',
    options: [
      { label: 'A', value: 'Wǒmen shì 2022 nián rènshi de.' },
      { label: 'B', value: 'Wǒmen shì dàxué tóngxué.' },
      { label: 'C', value: 'Wǒmen hěn gāoxìng.' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L15-3', lesson: 15, type: 'fill',
    question: 'Tā shì (___) chūzūchē lái de.',
    options: [
      { label: 'A', value: 'zuò' }, { label: 'B', value: 'kāi' }, { label: 'C', value: 'qù' }
    ],
    correctAnswer: 'A'
  },
  {
    id: 'L15-4', lesson: 15, type: 'fill',
    question: 'Hěn gāoxìng (___) nǐ.',
    options: [
      { label: 'A', value: 'rènshi' }, { label: 'B', value: 'jiào' }, { label: 'C', value: 'kàn' }
    ],
    correctAnswer: 'A'
  }
];
