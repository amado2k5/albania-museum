# Design study

A large place name sits in a narrow left column. A thin horizontal rule separates each entry on the right. Look for the date in the margin of the entry and the evidence immediately below the statement. The page uses a plain ground and a lighter reading surface. A printed copy places the name above the entries and expands the source notes.

## Proposed palette

| Role | Light | Dark |
|---|---|---|
| Page | #E3ECD4 | #142746 |
| Reading surface | #F8F4DF | #263E57 |
| Text | #132B44 | #FAF7E8 |
| Underlined links and focus outline | #815A00 | #97DAFF |

The lowest text contrast across the two surfaces is 11.82:1 in light mode and 10.23:1 in dark mode. The corresponding link ratios are 5.07:1 and 7.22:1. Use a visible three-pixel focus outline with a gap. Keep borders and controls legible independently of the background change.

## Type and layout

Propose Lora for the heading and reading text, Manrope for dates and controls, and El Messiri as the Arabic face. Set the body at 18 pixels with a line height of 1.6 and a measure of 62 characters. Use a single column below 48 rem. Keep the heading in normal flow at high zoom and on short screens. No animated movement is required. Follow the system theme initially and make the theme switch accessible by keyboard.

Test the Latin files with Ë, ë, Ç and ç. Check the licence, glyph coverage and shaping of every additional script before adding it. Use language and direction attributes for names and quotations. A font fallback must preserve the same reading order.

## Comparison and open decisions

The local engine registry contains thirteen museum designs. Using its CIEDE2000 function, the smallest distances for the page, reading surface and link were 4.91, 4.84 and 13.89 in light mode and 6.43, 11.12 and 11.07 in dark mode. The engine thresholds are 4 for each ground and 10 for links. These measurements cover only the proposed colours.

The closest conceptual comparisons are Iraq's Catchline, which follows reading across entries, and Afghanistan's Ground Line, which follows traces. Here the place heading stays fixed while the source changes. Review the finished pages side by side. The study includes locally licensed type files. Registration and final built-site checks remain open.

## Prototype decisions

The registry comparison found Source Serif 4 in Morocco and Noto Sans in Egypt. The prototype uses Lora and Manrope instead. The local Arabic font is reserved for a future script sample. No Arabic text appears in the study. The heading stays in normal flow in short landscape windows. The transition from one column to two is at 48 rem.

The proposed design uses 20, 22, 26 and 34 pixels at 1600, 1920, 2560 and 3840 pixels respectively. The original sequence matched Afghanistan. The study has no animated transitions.

## Emblem

The original drawing for The Place Index is a folded index tab with a detached corner. Its three planes use colours already defined in the design. The solid dark tile gives it the same outline in both themes. The mark is a modern graphic for this museum. It does not represent a historical object or national symbol.

Use site/static/emblem.svg for the header, menu, footer and larger service-page placements. Keep the adjacent name as the accessible text in the header. The favicon uses the same drawing. The study includes the header and footer on both pages. The final About, Volunteer, Donate and mobile menu placements require the corresponding site templates.
