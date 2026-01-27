
import { GrammarLesson } from './types';

export const GRAMMAR_DATA: GrammarLesson[] = [
  {
    lesson: 1,
    title: "你好 (Hello)",
    points: [
      {
        title: "La phrase avec '是' (Être)",
        explanation: "Le verbe 'shì' (是) est utilisé pour relier deux noms. Structure: Sujet + 是 + Nom.",
        examples: [
          { hanzi: "我是老师。", pinyin: "Wǒ shì lǎoshī.", translation: "Je suis professeur." },
          { hanzi: "我是学生。", pinyin: "Wǒ shì xuésheng.", translation: "Je suis étudiant." }
        ]
      },
      {
        title: "La particule interrogative '吗'",
        explanation: "Ajouter 'ma' (吗) à la fin d'une phrase déclarative la transforme en question (oui/non).",
        examples: [
          { hanzi: "你是老师吗？", pinyin: "Nǐ shì lǎoshī ma?", translation: "Es-tu professeur ?" },
          { hanzi: "我是中国人，你呢？", pinyin: "Wǒ shì Zhōngguó rén, nǐ ne?", translation: "Je suis Chinois, et toi ?" }
        ]
      }
    ]
  },
  {
    lesson: 2,
    title: "谢谢你 (Thank you)",
    points: [
      {
        title: "La négation avec '不'",
        explanation: "'bù' (不) est placé devant le verbe pour former la forme négative.",
        examples: [
          { hanzi: "我不是老师。", pinyin: "Wǒ bú shì lǎoshī.", translation: "Je ne suis pas professeur." },
          { hanzi: "他不吃米饭。", pinyin: "Tā bù chī mǐfàn.", translation: "Il ne mange pas de riz." }
        ]
      }
    ]
  },
  {
    lesson: 3,
    title: "你叫什么名字 (What's your name)",
    points: [
      {
        title: "Pronom interrogatif '什么' (Quoi/Quel)",
        explanation: "'shénme' (什么) est utilisé pour demander 'quoi' ou 'quel'. Il se place après le verbe.",
        examples: [
          { hanzi: "你叫什么名字？", pinyin: "Nǐ jiào shénme míngzi?", translation: "Quel est ton nom ?" },
          { hanzi: "这是什么？", pinyin: "Zhè shì shénme?", translation: "C'est quoi ?" }
        ]
      },
      {
        title: "La phrase avec '是' (Rappel)",
        explanation: "Sujet + 是 + Objet.",
        examples: [
          { hanzi: "这是书。", pinyin: "Zhè shì shū.", translation: "Ceci est un livre." }
        ]
      }
    ]
  },
  {
    lesson: 4,
    title: "她是我的汉语老师 (She is my Chinese teacher)",
    points: [
      {
        title: "Pronom interrogatif '哪' (Lequel)",
        explanation: "'nǎ' (哪) signifie 'lequel' ou 'quel'. Souvent suivi d'un classificateur.",
        examples: [
          { hanzi: "你是哪国人？", pinyin: "Nǐ shì nǎ guó rén?", translation: "De quel pays es-tu ?" }
        ]
      },
      {
        title: "Particule structurelle '的'",
        explanation: "'de' (的) indique la possession ou la relation. Structure: Possesseur + 的 + Objet.",
        examples: [
          { hanzi: "我的老师", pinyin: "wǒ de lǎoshī", translation: "Mon professeur" },
          { hanzi: "这是我的书。", pinyin: "Zhè shì wǒ de shū.", translation: "C'est mon livre." }
        ]
      },
      {
        title: "Particule interrogative '呢'",
        explanation: "'ne' (呢) est utilisé pour poser une question en retour (et... ?).",
        examples: [
          { hanzi: "我很好，你呢？", pinyin: "Wǒ hěn hǎo, nǐ ne?", translation: "Je vais bien, et toi ?" }
        ]
      }
    ]
  },
  {
    lesson: 5,
    title: "她女儿今年二十岁 (Her daughter is 20)",
    points: [
      {
        title: "Pronom interrogatif '几' (Combien)",
        explanation: "'jǐ' (几) est utilisé pour demander un nombre (généralement < 10).",
        examples: [
          { hanzi: "你有几个朋友？", pinyin: "Nǐ yǒu jǐ gè péngyou?", translation: "Combien d'amis as-tu ?" },
          { hanzi: "你几岁？", pinyin: "Nǐ jǐ suì?", translation: "Quel âge as-tu ?" }
        ]
      },
      {
        title: "Nombres 0-100",
        explanation: "10 (shí), 20 (èrshí), 99 (jiǔshíjiǔ).",
        examples: [
          { hanzi: "五口人", pinyin: "wǔ kǒu rén", translation: "Cinq membres de la famille" }
        ]
      },
      {
        title: "Indiquer l'âge avec '了'",
        explanation: "Sujet + Nombre + 岁 + 了 (indique un changement ou l'état actuel).",
        examples: [
          { hanzi: "她今年二十岁了。", pinyin: "Tā jīnnián èrshí suì le.", translation: "Elle a 20 ans cette année." }
        ]
      }
    ]
  },
  {
    lesson: 6,
    title: "我会说汉语 (I can speak Chinese)",
    points: [
      {
        title: "Verbe auxiliaire '会' (Savoir faire)",
        explanation: "'huì' (会) exprime une capacité acquise par l'apprentissage.",
        examples: [
          { hanzi: "我会说汉语。", pinyin: "Wǒ huì shuō Hànyǔ.", translation: "Je sais parler chinois." },
          { hanzi: "你妈妈会做中国菜吗？", pinyin: "Nǐ māma huì zuò Zhōngguó cài ma?", translation: "Ta mère sait-elle cuisiner chinois ?" }
        ]
      },
      {
        title: "Pronom interrogatif '怎么' (Comment)",
        explanation: "'zěnme' (怎么) demande la manière de faire quelque chose.",
        examples: [
          { hanzi: "这个字怎么读？", pinyin: "Zhège zì zěnme dú?", translation: "Comment lit-on ce caractère ?" },
          { hanzi: "中国菜怎么做？", pinyin: "Zhōngguó cài zěnme zuò?", translation: "Comment cuisine-t-on chinois ?" }
        ]
      }
    ]
  },
  {
    lesson: 7,
    title: "今天几号 (What's the date today)",
    points: [
      {
        title: "Dates et Jours",
        explanation: "Ordre : Année + Mois + Jour. En chinois, on va du plus grand au plus petit.",
        examples: [
          { hanzi: "今天九月一号。", pinyin: "Jīntiān jiǔ yuè yī hào.", translation: "Aujourd'hui, c'est le 1er septembre." },
          { hanzi: "明天星期三。", pinyin: "Míngtiān xīngqī sān.", translation: "Demain, c'est mercredi." }
        ]
      },
      {
        title: "Phrases à prédicat nominal",
        explanation: "Pour dire la date, l'âge ou le prix, le verbe 'shì' est souvent omis.",
        examples: [
          { hanzi: "我今年二十岁。", pinyin: "Wǒ jīnnián èrshí suì.", translation: "J'ai 20 ans." }
        ]
      }
    ]
  },
  {
    lesson: 8,
    title: "我想喝茶 (I'd like some tea)",
    points: [
      {
        title: "Verbe auxiliaire '想' (Vouloir/Désirer)",
        explanation: "'xiǎng' (想) exprime un désir ou une intention.",
        examples: [
          { hanzi: "我想喝茶。", pinyin: "Wǒ xiǎng hē chá.", translation: "Je voudrais boire du thé." },
          { hanzi: "我想去学校。", pinyin: "Wǒ xiǎng qù xuéxiào.", translation: "Je veux aller à l'école." }
        ]
      },
      {
        title: "Interrogatif '多少' (Combien)",
        explanation: "'duōshao' (多少) est utilisé pour les nombres supérieurs à 10 ou indéterminés (prix).",
        examples: [
          { hanzi: "这个杯子多少钱？", pinyin: "Zhège bēizi duōshao qián?", translation: "Combien coûte ce verre ?" }
        ]
      },
      {
        title: "Classificateur '个' et '口'",
        explanation: "'gè' est le classificateur général. 'kǒu' est pour les membres de la famille.",
        examples: [
          { hanzi: "三个学生", pinyin: "sān gè xuésheng", translation: "Trois étudiants" }
        ]
      }
    ]
  },
  {
    lesson: 9,
    title: "你儿子在哪儿工作 (Where does your son work)",
    points: [
      {
        title: "Verbe '在' (Être à/Se trouver)",
        explanation: "Indique la localisation. Sujet + 在 + Lieu.",
        examples: [
          { hanzi: "我朋友在学校。", pinyin: "Wǒ péngyou zài xuéxiào.", translation: "Mon ami est à l'école." },
          { hanzi: "小狗在椅子下面。", pinyin: "Xiǎo gǒu zài yǐzi xiàmiàn.", translation: "Le petit chien est sous la chaise." }
        ]
      },
      {
        title: "Interrogatif '哪儿' (Où)",
        explanation: "Utilisé pour demander le lieu.",
        examples: [
          { hanzi: "你去哪儿？", pinyin: "Nǐ qù nǎr?", translation: "Où vas-tu ?" },
          { hanzi: "我的杯子在哪儿？", pinyin: "Wǒ de bēizi zài nǎr?", translation: "Où est mon verre ?" }
        ]
      },
      {
        title: "Préposition '在'",
        explanation: "Structure : Sujet + 在 + Lieu + Verbe d'action.",
        examples: [
          { hanzi: "我在朋友家喝茶。", pinyin: "Wǒ zài péngyou jiā hē chá.", translation: "Je bois du thé chez un ami." }
        ]
      }
    ]
  },
  {
    lesson: 10,
    title: "我能坐这儿吗 (Can I sit here)",
    points: [
      {
        title: "Phrase d'existence avec '有'",
        explanation: "Lieu + 有 + Objet (Il y a un objet à tel endroit).",
        examples: [
          { hanzi: "桌子上有一个杯子。", pinyin: "Zhuōzi shang yǒu yí gè bēizi.", translation: "Il y a un verre sur la table." },
          { hanzi: "椅子下面有一只狗。", pinyin: "Yǐzi xiàmiàn yǒu yì zhī gǒu.", translation: "Il y a un chien sous la chaise." }
        ]
      },
      {
        title: "Verbe auxiliaire '能' (Pouvoir)",
        explanation: "'néng' (能) exprime la possibilité ou la permission.",
        examples: [
          { hanzi: "我能坐这儿吗？", pinyin: "Wǒ néng zuò zhèr ma?", translation: "Puis-je m'asseoir ici ?" }
        ]
      }
    ]
  },
  {
    lesson: 11,
    title: "现在几点 (What time is it)",
    points: [
      {
        title: "Dire l'heure",
        explanation: "Heure + 点 (diǎn) + Minute + 分 (fēn).",
        examples: [
          { hanzi: "现在十点十分。", pinyin: "Xiànzài shí diǎn shí fēn.", translation: "Il est 10h10." },
          { hanzi: "八点", pinyin: "bā diǎn", translation: "8 heures" }
        ]
      },
      {
        title: "Position des mots de temps",
        explanation: "Le temps se place avant le verbe (Sujet + Temps + Verbe) ou avant le sujet.",
        examples: [
          { hanzi: "我中午去商店。", pinyin: "Wǒ zhōngwǔ qù shāngdiàn.", translation: "Je vais au magasin à midi." },
          { hanzi: "爸爸什么时候回家？", pinyin: "Bàba shénme shíhou huí jiā?", translation: "Quand papa rentre-t-il ?" }
        ]
      }
    ]
  },
  {
    lesson: 12,
    title: "明天天气怎么样 (Weather)",
    points: [
      {
        title: "Structure '太...了' (Trop)",
        explanation: "Exprime l'excès ou l'admiration.",
        examples: [
          { hanzi: "太热了！", pinyin: "Tài rè le!", translation: "Il fait trop chaud !" },
          { hanzi: "太好了！", pinyin: "Tài hǎo le!", translation: "C'est génial !" }
        ]
      },
      {
        title: "Verbe auxiliaire '会' (Possibilité future)",
        explanation: "Indique que quelque chose va probablement arriver.",
        examples: [
          { hanzi: "明天会下雨吗？", pinyin: "Míngtiān huì xià yǔ ma?", translation: "Va-t-il pleuvoir demain ?" },
          { hanzi: "爸爸八点前会回家。", pinyin: "Bàba bā diǎn qián huì huí jiā.", translation: "Papa sera rentré avant 8 heures." }
        ]
      }
    ]
  },
  {
    lesson: 13,
    title: "他在学做中国菜呢 (He is learning to cook)",
    points: [
      {
        title: "L'action en cours '在...呢'",
        explanation: "Indique le présent progressif (être en train de).",
        examples: [
          { hanzi: "你在做什么呢？", pinyin: "Nǐ zài zuò shénme ne?", translation: "Qu'est-ce que tu es en train de faire ?" },
          { hanzi: "我在睡觉呢。", pinyin: "Wǒ zài shuìjiào ne.", translation: "Je suis en train de dormir." }
        ]
      },
      {
        title: "Particule de suggestion '吧'",
        explanation: "Placé à la fin pour proposer ou suggérer.",
        examples: [
          { hanzi: "我们去吃饭吧。", pinyin: "Wǒmen qù chī fàn ba.", translation: "Allons manger." }
        ]
      }
    ]
  },
  {
    lesson: 14,
    title: "她买了不少衣服 (She bought quite a few clothes)",
    points: [
      {
        title: "Particule '了' (Action accomplie)",
        explanation: "Placé après le verbe pour indiquer qu'une action est terminée.",
        examples: [
          { hanzi: "我去商店了。", pinyin: "Wǒ qù shāngdiàn le.", translation: "Je suis allé au magasin." },
          { hanzi: "我买了一点儿苹果。", pinyin: "Wǒ mǎi le yìdiǎnr píngguǒ.", translation: "J'ai acheté un peu de pommes." }
        ]
      },
      {
        title: "Mot '后' (Après)",
        explanation: "Temps/Action + 后 (Après...)",
        examples: [
          { hanzi: "四十分钟后回来。", pinyin: "Sìshí fēnzhōng hòu huílái.", translation: "Revenir dans 40 minutes." }
        ]
      }
    ]
  },
  {
    lesson: 15,
    title: "我是坐飞机来的 (I came by plane)",
    points: [
      {
        title: "Structure '是...的'",
        explanation: "Utilisé pour insister sur le moment, le lieu ou la manière d'une action PASSÉE.",
        examples: [
          { hanzi: "我是昨天来的。", pinyin: "Wǒ shì zuótiān lái de.", translation: "C'est hier que je suis venu." },
          { hanzi: "这是在北京买的。", pinyin: "Zhè shì zài Běijīng mǎi de.", translation: "C'est à Pékin que cela a été acheté." },
          { hanzi: "我是坐出租车来的。", pinyin: "Wǒ shì zuò chūzūchē lái de.", translation: "Je suis venu en taxi." }
        ]
      }
    ]
  }
];
