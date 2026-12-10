# inan brand kit

Mark: an "n" drawn as a PCB trace on a paper tile, with brick-red solder pads.
Palette is shared with Second Postcode (same ink, paper and brick).

## Palette
| Name | Hex | Use |
|---|---|---|
| Ink | #141312 | Background, mark trace, text on light |
| Paper | #F0EEE9 | Mark tile, text on dark, light background |
| Brick | #B73821 | Pads, buttons, accents |
| Brick bright | #D7442B | Red on dark: i dot, link underlines, hover |
| Surface | #1C1B19 | Cards on dark |
| Border | #33302D | Dividers on dark |
| Muted | #A39E95 | Secondary text on dark |
| Muted light | #5E5A54 | Secondary text on paper |

Contrast (checked): paper on ink 16:1, paper on brick 5.0:1, brick on paper 5.0:1, muted on ink 7.0:1.
Do NOT set body text in brick or brick-bright on ink (3.2:1 / 4.2:1). Use red for lines, buttons, small marks.

## Type
Space Grotesk 500/700 (headings, wordmark), Inter 400/500 (body), JetBrains Mono (code).

## Files
- svg/inan-mark.svg: main mark (use on dark)
- svg/inan-mark-on-light.svg: same, with a hairline border so the paper tile shows on light pages
- svg/inan-mark-mono.svg: no red, for single-colour print
- svg/inan-glyph-*.svg: trace only, no tile
- svg/inan-wordmark-on-dark|light.svg, svg/inan-lockup-on-dark|light.svg
- png/: mark 16 to 512, lockups (dark one also with filled bg)
- favicon/: copy into site root, paste head-snippet.html into <head>
- tokens.css: CSS variables, dark default, light via data-theme="light"

Clear space: 25% of mark width. Minimum size: 16 px favicon, 24 px elsewhere.
