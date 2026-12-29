# HSK 1 Review with Joy

A small web app that helps French-speaking beginners in Morocco review HSK 1 Chinese. The interface and explanations are in French.

给摩洛哥中文学习者的 HSK 1 复习网页，界面和讲解都用法语。

## What is inside

| Module | What learners do |
|---|---|
| Vocabulary | Flip through HSK 1 word cards with pinyin |
| Grammar | Read short explanations with examples, lesson by lesson |
| Workbook | Do matching and fill-in exercises |
| Syntax test | Take a pre-test, rebuild scrambled sentences, then take a post-test |

## The question behind it

Does explaining *why* an answer is wrong help beginners with Chinese word order more than only marking it right or wrong?

The syntax test has two versions to explore this. When a practice sentence is wrong, one version explains the rule in French, and the other only shows the correct answer. The version depends on whether the participant number is odd or even, so this is not random assignment. This repository contains the tool, not study results.

## Run it locally

You need Node.js.

```bash
npm install
npm run dev
```

No API key is needed. Test results are sent to the Google Apps Script address in `services/api.ts`, so **replace that address with your own before you try the syntax test or workbook**. The matching script is `google_apps_script.js`.

## Built with

React, TypeScript and Vite. The project started from a Google AI Studio template.

Made by [Joy](https://wjiezhu.github.io). My later work on tones is in [PinYintone](https://github.com/wjiezhu/PinYintone).
