# SIMULATION ZERO — CODEBREAKER
### 零号推演：密码协议

**Black & Gold Signature Edition · V3.0**

An original logic and cipher puzzle game based on the Simulation Zero fictional universe. Play offline in English or Simplified Chinese, with ECHO (A04), a local rules-driven character.

原创数字推理与文字解密小游戏。ECHO 采用本地规则引擎，支持中文和英文，无需账号或 AI API。

## Play / 开始游戏

- **[Play online / 在线开始游戏](https://kjloo2311-a11y.github.io/Simulation-Zero-Codebreaker/)** — GitHub Pages deployment verified; open in your browser.
- Offline: [download index.html](https://raw.githubusercontent.com/kjloo2311-a11y/Simulation-Zero-Codebreaker/main/index.html) and open it in a web browser. No installation is required.

## How to play / 玩法

| Protocol / 模式 | Rules / 规则 |
| --- | --- |
| Number Protocol / 数字推演 | Guess four distinct digits. A = correct digit and position; B = correct digit, wrong position. 猜出四个不同数字，A 表示数字位置正确，B 表示数字正确但位置错误。 |
| Hidden Transmission / 文字解密 | Decode the given message using the displayed cipher method. 输入正确英文原文以解锁通讯。 |

Both protocols have five difficulty levels and a daily challenge. Daily puzzles change at midnight UTC+8. ECHO can provide clues and analysis, with seven personalities and five interaction modes. The default is Balanced + Random.

## Features / 功能

- Number and cipher puzzles, 15 hidden transmissions
- ECHO Lab, seven personalities and achievements
- English / 简体中文
- Game reports, spoiler-free result sharing
- Local saves and JSON import/export
- Optional local sound, reduced-motion support
- Black & Gold responsive UI, one self-contained HTML file

## Status / 开发状态

V3.0 is the final feature completion public preview. F03 personal statistics is intentionally excluded. 56/56 programmatic simulation tests passed; actual desktop/mobile browser and accessibility checks remain pending. See [QA notes](docs/QA-V3.0.md).

## Privacy and saves / 隐私与存档

Puzzles and ECHO run locally. No API calls, sign-in, analytics, or external asset dependencies are required by the game. Progress is saved in browser storage when available. Export a JSON backup before switching browsers. Backups may contain puzzle answers; share result text instead.

## Credits / 署名

Original world and game concept: the Simulation Zero project creator. The public repository contains the game edition only; the separate original novel is not included.

No open-source license has been selected for this release.
