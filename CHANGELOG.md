# Changelog

Every version is published at `https://savcomponents.com/v/<version>/` and never changes afterwards.

## 1.3.23 — 2026-12-28

- Theme choice: the menu looks and works like the language choice (and every select): the same field, an arrow that turns
  when it opens, the chosen theme coloured and bold on a light row, the focus on it when the list opens, letters and ← → on
  the closed field, and with `sheet-on-mobile` the same sheet with Done. It was a button with a menu, with only a tick on
  the chosen theme. Attributes, `value` and the `change` event are the same.
- Select, date and time picker, language and country choice: with `aria-label` and no visible label, screen readers read that
  name and then the value («Style, Tilt»). They read only the value.
- Select, language and country choice: after a choice the focus goes back to the field (it was lost on the page), and with
  `multiple` the keys go on working in the open list after the first choice.
- Select, language and country choice: a value with an icon or a flag is centred in the field (it was about 1px off).

## 1.3.22 — 2026-12-28

- Video and audio: the Replay icon at the end shows also where the page cannot load anything from another site (a
  Content-Security-Policy with `connect-src 'self'`, a page offline). It was loaded from the icon set only then, so the big
  button stayed empty; the same for the icons of volume, loop, captions and picture in picture.
- Every icon that a component draws by itself is now in the library: also the ones of the colour picker (the eyedropper),
  the dropzone (a file), the stat (going down), the infinite scroll (Try again) and the menu. The drawings are the same.
- Stat: the arrow going down is as large as the one going up. It came from the icon set, and was drawn a little larger.

## 1.3.21 — 2026-12-20

- Alert: the icon keeps a contrast of 3:1 on its tinted box in the light theme. A light colour such as warning (yellow) is
  drawn no lighter than a lightness of .6; the dark theme keeps the colour as it is.
- Level: the earned stars keep 3:1 on the label in the light theme, in the same way.

## 1.3.20 — 2026-12-20

- Tooltip: taken out of the page while it waited to open (the pointer had just reached it, and the app drew that part of
  the page again), it no longer tries to open and no longer throws an error.

## 1.3.19 — 2026-12-19

- Focus that a component moves by itself shows its ring only after a key, as `:focus-visible` does: a dialog opened with a
  click or a tap focuses the window itself (Tab still goes to the first button), while from the keyboard the first button
  keeps the focus and its ring. The first item of a menu opened with the mouse has no ring either; the arrow keys bring it back.
- Dialog and sheet: `no-close` really hides the X (its own `display` drew it anyway).
- Dropdown on phones: a menu of one choice shows only Cancel at the bottom, no X as well.
- Button: a label inside an element that the page hides (a `<span>` shown only on wide screens) counts as no text, so the
  button turns square with its icon and back when the label shows again; the hidden label leaves no gap.
- Time picker: hours with two digits in 24-hour time («08:00», not «8:00»), as clocks of 24 hours write them.
- Dropdown: menus can grow to 36rem before they scroll (they were 22rem).
- Line chart: an area starts at the bottom of the scale when `min` is above 0 (it went under the axis).

## 1.3.18 — 2026-12-17

- Colour picker: with `swatches`, a last rainbow button after the suggested colours ("Another colour", in Italian "Un altro
  colore") opens the panel, or the system picker where that is the one in use. It is the pressed one (`aria-pressed`) when the
  value is none of the suggested colours. The suggestions inside the panel do not have it.
- Colour picker: a code typed by hand now gives `change` when the field is left or Enter is pressed. It gave only `input`,
  as the value was already set while typing; the same happened with the system picker.

## 1.3.17 — 2026-12-14

- Readable text by default: `auto-text` is now on in every component that has it, with nothing to write, and it no longer
  paints everything black or white. It checks the colour the text has (the one of the style, or the `--text-color` you set)
  against what is behind it: while it reaches WCAG AA (4.5:1) the colour stays as it is; only when it does not, the text (or
  the tick, the dot, the icon) turns black or white, whichever is readable. The change shows with colours of your own,
  like white text on a yellow button: the themes of the library look the same, in every style, but for two parts of the
  light theme that were under 4.5:1, the number of the current step (3.7:1, now black) and the icon of a success or danger
  dot of the timeline (3.9:1, now white).
- Light theme: coloured text is a touch darker (`--sav-tint` from 52% to 49%, the primary from `rgb(66 114 147)` to
  `rgb(64 109 141)`). On its own soft fill it had 4.496:1, just under AA (4.44:1 on the selected tab of Tilt, 4.28:1 on an
  avatar); now 4.8:1, 4.75:1 and 4.59:1, so it keeps its colour.
- What auto-text takes as "behind the text" is what the browser paints: a fill with some transparency blended over the
  page, the selected tab of the line appearance on the page itself (a style that fills it says so with
  `--sav-tab-active-behind`, as Tilt and Glass do), an alert on its own fill, the marker of a step on the surface.
- It works in Button, Badge, Tag, Label, New label, Chip, Alert and toasts, Avatar, Tooltip, Tabs, Pagination, Header, Menu,
  Breadcrumb, Steps, Level path, Timeline, Tree, Checkbox, Radio, Select (`multiple`), Date and time picker, Video and Audio.
  The value written on a progress bar is still black or white, as it has no colour of its own.
- The same check for the small bubbles on the tooltip colour (`--sav-color-tooltip-bg`), which had none: the "Start" bubble
  over the current level of a Level path, the tip of a folded vertical tab and the tooltip of the charts. With a light
  tooltip colour their white text was unreadable.
- `auto-text="off"` keeps the colours whatever the contrast, as before this version. On a group (button, chip and radio
  groups, menu, breadcrumb, steps, timeline, tree) off reaches its items; an item with its own `auto-text` decides for itself.
  `auto-text` written without a value still works.
- `--text-color` is checked the same way: a colour that does not reach 4.5:1 on its background is replaced (before, with
  `auto-text`, it always won). To keep it anyway, write `auto-text="off"`.
- In Windows high contrast (forced colors) the system colours stay: auto-text does nothing there.
- `sav-header`: the link of the current page gets the colour of the header also when the page styles its links (`a { color }`);
  `auto-text="off"` leaves it to the page, as before.
- `autoText` of `sav-chip-group` is true unless the attribute says off; setting it to false writes `auto-text="off"`.
- Docs: the Readable text switch of the playground and of the builder is on from the start; turning it off writes
  `auto-text="off"` in the code.

## 1.3.16 — 2026-12-14

- Time picker: type-ahead reads hours and minutes as numbers. "9" reaches 09 (the zero in front does not count), "1" is 01
  and not 10, "5" then "5" is 55 and "1" then "1" is 11 (before, a repeated digit went round the times starting with it).
  ":" or "." goes on to the next column, so "14:30" can be typed in one go; AM and PM still go by their letter.
- Time picker: typing on the closed field opens the panel and goes on in the hours: "14:30" on the field sets the time.
- Date picker: type-ahead in the days too: "1" then "5" reaches the 15th of the month shown (the days of the months around
  and the dates out of `min`/`max` are skipped); years by their digits ("2019"), months by their name as before. Enter
  chooses, as with the arrows.
- Date picker: typing on the closed field opens the calendar and goes on there: "22" reaches the 22nd.
- Date picker: T (or the first letter of “Today” in the language of the page, "o" for Oggi) goes to today; Escape in
  the months or the years goes back one view instead of closing the calendar.
- Reduced motion (WCAG 2.3.3): with "Reduce motion" on in the device settings, `--sav-motion` becomes 0, so the pulse of a
  badge, the stripes of a progress bar and the opening of dialogs, drawers, action sheets and accordions stop. A spinner
  and an indeterminate progress bar keep moving, slower: they are the only sign of loading. A page that sets
  `--sav-motion` itself, or `animation="on"`, keeps its choice.
- Target size (WCAG 2.5.8): the small buttons react on at least 24 × 24 px, while they look the same: the × of tags,
  chips, alerts, multiple selects and chip inputs, the ? and × of an info tip, the steppers of a small number input.
- Tooltip (WCAG 1.4.13): the pointer can move onto the tooltip (to read or select its text) and it stays open; it closes a
  moment after the pointer leaves both. Escape closes it wherever the focus is.
- Map chart: usable from the keyboard. One Tab stop; the arrows go to the nearest country (or continent) in that
  direction, Home and End to the first and the last by name, letters typed quickly to a name; the tooltip and a live
  region say its value, Enter or Space chooses it (`sav-country`, `sav-continent`).
- Button group: new `toolbar` attribute. The group becomes a WAI-ARIA toolbar: one Tab stop, ← → (mirrored right to left),
  Home and End move between the buttons and skip disabled ones. Without it nothing changes.
- Bar, pie, line and radar charts: new `patterns` attribute (WCAG 1.4.1). Bars and slices get a texture, lines a dash and
  points a shape, the legend the same marks: the series can be told apart without seeing colours.
- Alert: buttons next to the message, in the new `actions` slot (under the text, or beside it with
  `actions-placement="end"`); a button with `data-close` also closes the alert. While the focus is on them the timer of a
  toast waits. `Sav.toast(message, { actions: [{ label, onClick, variant, appearance, close }] })` adds them to a toast,
  which then stays until it is answered (unless `duration` says otherwise).
- Popups stay attached to their field: the panels of select, date picker, time picker, colour picker, dropdown, popover
  and the others follow the field when it moves (a dialog that scrolls, a page that changes size or layout) instead of
  staying where they opened.
- Bar, line, pie and radar charts: usable from the keyboard. One Tab stop; the arrows go from value to value (and from
  series to series), Home and End to the first and the last; the value reached has a focus ring and the tooltip, and a
  live region says it.
- Windows high contrast (forced colors): switches, ranges, progress bars, chosen tabs, chips, options, days, pages, steps,
  badges and pressed buttons keep a line or the highlight colour of the system; focus rings drawn with a shadow become
  outlines; colour swatches and chart keys keep their colours.
- Button: a toggle button (`aria-pressed="true"`) now looks pressed.
- Strict Content-Security-Policy: the components need no inline scripts or styles. With Trusted Types required
  (`require-trusted-types-for 'script'`) allow the library's own policy: `trusted-types sav`. Style attributes are set
  through the CSSOM, so `style-src` without `'unsafe-inline'` changes nothing; the rules of `sav-table` are a constructed
  sheet instead of a `<style>` element.
- Releases also have `sav.min.css` and `sav.min.js` (minified with esbuild), with their hashes in `integrity.json`.
- Editor support: `dist/custom-elements.json` (Custom Elements Manifest), `dist/vscode.html-data.json` (VS Code custom
  data) and `dist/sav.d.ts` (TypeScript declarations: an interface for every element, `HTMLElementTagNameMap`, the `Sav`
  global), generated from the library; they are also in the zip of the GitHub release.
- Reflow (WCAG 1.4.10): a folded header whose actions still do not fit wraps them onto another row instead of leaving the
  page; the radar chart keeps its axis labels inside its box, so it scales down in a narrow column.
- Accessibility fixes found by axe-core on every demo: a loading button keeps its text as its name; the copy button, the
  avatar link, the levels of the level path and the remove × of a multiple select say a name that matches what is shown;
  the infinite scroll is a WAI-ARIA feed of articles; the menu fold button sits outside the menu role; tabs point to their
  panels with element references (across shadow roots) and name them; sortable lists announce through a page-wide live
  region; the code colours and the muted "no change" of a stat reach 4.5:1 in every style.
- Browser tests: `tests/` (run with `sh tools/test.sh`, Playwright and Chromium) check the keyboard, reduced motion, target
  sizes, the tooltip, the chart patterns and that every component starts without errors; axe-core on every demo in every
  style and mode; every demo against the previous release, pixel by pixel; every demo under a strict CSP with Trusted
  Types, at 320 px wide and with the text spacing of WCAG 1.4.12; forced colors; the minified build; and that the editor
  files are up to date. They run before every release and on pull requests: a failing test stops the release.

## 1.3.15 — 2026-12-13

- Date picker: more keys in the calendar. Days: Home and End go to the first and the last day of the week, Shift+PageUp and
  Shift+PageDown to the same day a year before or after; a month later on the 31st is the last day of that month (31 January
  → 28 February, not 3 March). Months and years: the arrows go on into the year (or the 12 years) before or after instead of
  stopping at the edge, PageUp and PageDown move by a year (or 12 years), Home and End go to the first and the last, and
  typing reaches a month by its name or a year by its digits.
- Date picker: the keys never reach a date out of `min`/`max`: the focus stops at the nearest one in range. Before, it was
  lost on a disabled day.
- Date picker, time picker: Tab (or Shift+Tab) out of the panel closes it and the focus goes on, as in the select and the
  dropdown. Before, the panel stayed open behind.
- Accordion: ↑ ↓ go to the header before or after (round the list, skipping the disabled ones), Home and End to the first
  and the last.
- Chip group: one Tab stop for the whole group (the selected chip, else the first); ← → (and ↑ ↓) go to the chip before or
  after, Home and End to the first and the last. A removable chip is taken away with Delete or Backspace (its × was not
  reachable from the keyboard), and the focus goes to the chip beside it.
- Chip input, search with `multiple`: ← at the start of the field goes to the last chip; ← → move among the chips and back
  to the field, Home and End go to the first chip and to the field, Delete or Backspace takes the chip away.
- Tabs: Tab from the tabs reaches the panel also when nothing inside it takes the focus (the panel shows the focus ring);
  in a page written right to left, ← goes to the next tab.
- Every arrow left/right above follows the direction of the page: mirrored when it is written right to left.

## 1.3.14 — 2026-12-13

- Time picker: the columns (hours, minutes, AM/PM) work with the keyboard like lists. ↑ ↓ choose the time before or after
  (round the column), PageUp and PageDown move by 6 hours or about 10 minutes, Home and End go to the first and the last,
  ← → go to the column beside it, and typing reaches a time ("1" then "4" → 14, "a" or "p" → AM or PM). Enter keeps the time
  and closes. Each column is one Tab stop (before, every hour and every minute was one), then Now and Done.
- Time picker: with `min` or `max`, the hours with no time in range and the minutes out of range for the chosen hour are
  disabled, and the arrows skip them. Choosing an hour whose minutes would fall out of range takes the nearest time in range
  (with `min="09:30"`, 10:15 → 9 gives 09:30); before, nothing happened.
- Time picker: the times are options of their column (`role="option"`, `aria-selected`), and after a click or a key the focus
  stays on the time chosen.

## 1.3.13 — 2026-12-13

- Type-ahead, as in the select of the browser: letters typed quickly one after the other make one word, and the first item
  whose name starts with it is reached ("ab" goes to "Abruzzo", not to the next item starting with "b"). The same letter typed
  again and again goes through the items that start with it; case and accents do not count ("e" finds "Élodie"); after a short
  pause a new word starts, and a Space in the middle of a word is a letter of it ("new z" → "New Zealand").
  Before, only the first letter counted. It works in the select, the language choice, the country choice, the dropdown, the
  context menu, the action sheet and, new, in the menu and the tree.
- Select, language choice, country choice: typing works also on the closed field. A single select changes its value at once
  to the first option that matches, without opening; a multiple select opens on it; with a search box (`searchable`, or a long
  language or country list) the list opens and the letters go into the search.
- Menus: type-ahead reads only the words of an item, not its shortcut (`slot="suffix"`) or the items of its submenu.
- Select: the arrow keys no longer change the value of a `readonly` select.

## 1.3.12 — 2026-12-12

- Select, language choice, country choice: the search on top of the list no longer has a square band of its own. It stays
  put while only the options scroll under it, so behind it is the panel itself, with the corners, the lean and the glass of
  the style (round in Soft, leaning in Tilt, see-through in Glass). Opened above the field, the search stays at the bottom.

## 1.3.11 — 2026-12-12

- Icons: `Sav.registerIcon()` now redraws every `sav-icon` with that name, also those inside the shadow of a component (the
  picture of `sav-empty-state`, the mark of `sav-alert`…). Before, an icon registered after the page was drawn stayed empty there.
- Empty state: an icon outside the built-in set is drawn as large as a built-in one (it was 1em).
- Breadcrumb: the words of a step stay in one box, so a name written in parts (`<span>Sav</span>Office`) is no longer split by
  the gap between the icon and the text.
- Language choice, country choice: the search in the list comes by itself only when the list is longer than 8 (a short list
  chosen with `include` opens without it); `searchable` always shows it, `no-search` never.
- Language choice: native names begin with a capital (Italiano, Français), and a language alone in the list is named without
  its region (English and Italiano, not British English and italiano (Italia)); two variants of one language keep it.

## 1.3.10 — 2026-12-11

- Menu: `icon-collapsed` and `icon-expanded` on a `sav-menu-item` with a submenu choose the icon of its arrow while folded
  and while open (e.g. `chevron-down` and `chevron-up`), drawn as they are instead of turned. With one of them only, the other
  is `chevron-right` folded and `chevron-down` open. Without them nothing changes: the chevron turns as before.

## 1.3.9 — 2026-12-09

- Sortable: `direction="grid"` reorders items laid out in rows, like the icons of a launcher. The item follows the pointer in
  both directions and goes where the pointer is in reading order (right to left too); with the keyboard the left and right
  arrows move it by one, up and down by a row. `columns="4"` fixes the columns; without it there are as many as fit, at least
  `--sav-sortable-min` wide (6rem). Vertical and horizontal lists work as before.

## 1.3.8 — 2026-12-09

- Chip group: `required` keeps one chip selected, as the docs say. Pressing the selected chip of a single-choice group switched it
  off and left the group empty (the check was inverted); now it stays on and no `change` is fired. With `multiple`, the last
  selected chip stays on too. Without `required`, pressing the selected chip still empties the group.

## 1.3.7 — 2026-12-03

- Glass: the submenus of `sav-menu` (dropping down from a horizontal bar, flying out of a rail) and the panel of
  `sav-command` get `--sav-color-panel` and the blur behind, like the other popups since 1.3.6: the page under them no longer
  shows through.

## 1.3.6 — 2026-12-03

- Date picker: `mode="datetime"` with `time-zone` written in the page no longer stops the library. When the field was already in
  the page as the script ran, it asked the time picker for the name of the zone before the time picker existed («Cannot access
  'SavTimePicker' before initialization»), and every component defined after it was left undefined. The two pickers now share
  the code of the time zone.
- Glass: what floats over the page reads better. Menus, dropdown lists, selects, pickers, popovers, info tips and the folded menu
  of the header get `--sav-color-panel`, thicker than the glass of cards (light: 84%, dark: 86%) and blurred behind, so the text
  under them no longer shows through. The other styles do not set it and keep the surface colour; set it to change the panels only.
- Header: in Glass the bar blurs the page behind it like every other surface (`appearance="floating"` and `bar`), and the folded
  menu that opens under a narrow header is a frosted panel instead of a see-through one. The floating bar takes the normal shadow
  (it asked for a token that does not exist).
- Rating: `aria-label` names the stars for screen readers without showing a caption (`label` still shows one), for a rating next
  to a title or inside a card.
- Menu item: `href` (and `target="_blank"`) makes the item a link, in dropdowns, menus, context menus and action sheets: the menu
  fires `sav-select` as usual, then the page goes to the address; ⌘/Ctrl-click and the middle button open it in a new tab. Only
  relative, http(s), `mailto:` and `tel:` addresses are followed.

## 1.3.5 — 2026-12-02

- Time picker: the time zone. `time-zone="Europe/Rome"` says in which zone the time is (its short name follows the time in the
  field: CET, GMT-5…); `time-zone-select` adds a `sav-select` with search under the columns: every zone with its offset, the zone of
  the device marked, so the person can choose it. Without them nothing changes. The zone is read and set with `el.timeZone` (the zone of
  the device when none was given); changing it fires `input` and `change`. The value stays 24-hour `HH:MM`. «Now» gives the time
  of now in the zone of the field.
- Date picker, `mode="datetime"`: `time-zone` too. The zone follows the date and time in the field and «Now» is the moment of
  now in that zone; `el.timeZone` reads it.

## 1.3.4 — 2026-12-02

- Code block: the line numbers keep a column of their own. From line 10 on they ran past it, and code scrolled sideways (most
  code on a phone) ran into them; now it slides under them. With `wrap`, the rest of a long line starts under its code again,
  not slightly to the left of it.
- Code block and inline code: phones keep the text at the size it was given (`text-size-adjust: 100%`), so the browser cannot
  enlarge some lines of a block and not the others.
- Security: charts no longer let the data write markup. The `color` of a series is used only when it is a real CSS colour
  (otherwise the palette colour), and the values in the hidden table read by screen readers are escaped; before, a series
  colour or a value that came from an API could run a script in the page.
- Security: a search suggestion or a command (`sav-search`, `sav-command`) goes only to relative, http(s), `mailto:` and `tel:`
  addresses: a `javascript:` or `data:` `href` that came with the data is ignored.
- Security: the `id` of a `sav-tab` is escaped in the tab list; `sav-input type="password"` and `sav-password` send their value
  with the form but no longer keep it as state the browser restores (back button, reopened tab), like a native password field.
- The highlighter and the dedenting of code blocks take linear time: a very long name or many blank lines no longer freeze the page.

## 1.3.3 — 2026-11-29

- Dialog and drawer: on older Safari the body of a tall dialog no longer runs out of it, cut at the bottom of the screen: the
  header and the footer keep their size and the body shrinks and scrolls (`min-height: 0`); `100vh` stands in where `100dvh` is
  unknown.

## 1.3.2 — 2026-11-28

- Sheets on phones (`sheet-on-mobile`, still opt-in: without it nothing changes): the dropdown, the context menu, the info tip,
  the popover and the dialog open in a real `sav-action-sheet` instead of a sheet of their own, with its handle (drag it down to
  close), title, close button, overlay and focus trap. The dropdown and the context menu also get Cancel (Done with `multiple` or
  `stay-open`); submenus of the context menu open in place under their item; the buttons of the dialog go one under the other,
  the main one on top. The focus goes back to the trigger when the sheet closes, also inside another component.
- The select, the language and country choices, the date and time pickers keep a sheet of their own (search, calendar, columns):
  its panel now clips what is inside and its header reaches the edges (no box around it, most visible in Glass); the search of
  the select spans the whole sheet.
- Colour picker: `sheet-on-mobile` opens the panel as a sheet from the bottom on phones, with a bigger area, sliders and buttons
  for a finger, the name of the field and Done, the suggested colours inside it; drag the handle down or tap outside to close it.
- Theme choice: `sheet-on-mobile` opens its menu as an action sheet on phones. A choice now sends a single `change` (with the
  theme); the inner menu's own `change` and `sav-select` no longer leave the component.
- Time picker: the AM/PM column has a header, so its rows line up with the hours; with no time yet the period of the current
  time is already chosen, and pressing AM or PM no longer sets 12:00. The column headers sit above the columns, with no
  background of their own; Hour and Min are translated.
- Bottom navigation: with more than `max-items` (default 5) destinations, the first four stay and a fifth, More (three dots;
  `more-label`, `more-icon`), opens an action sheet with the others. More is marked when the current page is inside it and
  shows a dot when one of them has a badge. Avoid it if you can: keep the bar to 3–5 destinations.
- Toasts on phones: across the screen whatever the corner, clear of the notch and the home bar, three at most at a time; a swipe
  to the side closes one; touching it pauses it, and a tap no longer leaves its timer paused for good; a bigger close button.
  Toasts at the top come in from above.
- Docs: an "On phones" section for the select, the pickers, the language, country and theme choices, the colour picker, the
  dropdown, the context menu, the popover and the dialog.
- Subresource Integrity: every release carries `v/<version>/integrity.json` with the `sha384` hashes of its `sav.js` and
  `sav.css` (backfilled for the earlier releases too), and the copy-paste snippet now includes `integrity` and
  `crossorigin="anonymous"` so a site that embeds a frozen release can pin the exact bytes.

## 1.3.1 — 2026-11-28

- Action sheet: `footer-layout="row"` puts the footer buttons side by side only on screens wider than 640px; on phones they go
  one under the other again, at full width, with Cancel at the bottom. The new `footer-layout="row-always"` keeps them side by
  side everywhere.
- Action sheet: `placement="center"` is gone. In the middle of a wide screen the sheet was a dialog with menu items: for that use
  `sav-dialog`, and for a menu that opens next to its button on wide screens and rises from the bottom on phones use
  `sav-dropdown sheet-on-mobile`. The sheet now always rises from the bottom; a page that still sets the attribute gets the sheet
  at the bottom. Sites that load `v/1.3.0/` keep the old behaviour.

## 1.3.0 — 2026-11-28

- New component: action sheet (`sav-action-sheet`). A list of actions, or any content, that rises from the bottom of the screen:
  a handle to drag it down to close it (and up to unfold it, with `expandable`), a title with a close button (an icon, or a word with
  `close-style="text"`), and a tinted footer with Cancel and any buttons of your own (`slot="footer"`, side by side with
  `footer-layout="row"`). Its rows are the items of the dropdown (`sav-menu-item`, `sav-menu-label`, `sav-divider`, checkbox and
  danger items), bigger for a finger, with the arrow keys, Home, End and type-ahead; choosing one closes it (`stay-open` keeps it).
  `size="half"` or `"full"` sets its height; on wide screens it stays at the bottom, `--width` wide, or opens in the middle with
  `placement="center"`. `sheet.pick()` opens it and resolves with the value chosen (null when it closes without a choice);
  `Sav.actionSheet({ label, items })` builds one from a list and does the same. The panel is the popup panel of every style.

## 1.2.2 — 2026-11-28

- Sheets on phones (`sheet-on-mobile` of the dialog, the dropdown, the popover and the select): the panel reaches the edges of the
  screen. The panel kept a transparent border of its own and its surface was drawn inside it, so a thin strip of the backdrop
  showed along the sides and the rounded top corners of the two did not match. The line of the sheet is now on its top edge only.

## 1.2.1 — 2026-11-28

- Context menu: a right click that something inside the area already answered (`preventDefault()` in its own `contextmenu`
  listener: a menu of its own, a canvas or a drawing surface that uses the right button) no longer opens it as well. Before, a
  context menu on a large area (the whole page) opened on top of the menus of the elements inside it. A context menu nested in
  the area still wins over the outer one, as before.

## 1.2.0 — 2026-11-28

- New component: context menu (`sav-context-menu`). Your own menu for the right click on an area of the page, instead of the
  browser's: `for="id"` names the area, or the area goes inside it with `slot="target"`. It also opens with a long press on phones
  and tablets (iPhone and iPad too) and with the menu key or Shift F10 on the focused area, under the focused element. It opens at
  the pointer and turns to another corner near the edges of the window. Same items as the dropdown (`sav-menu-item`,
  `sav-menu-label`, `sav-divider`, checkbox and danger items, shortcuts in the `suffix` slot), and submenus that fly out to the side
  (`<sav-menu slot="submenu">` inside an item), on the left when there is no room on the right; resting the pointer on an item opens
  its submenu, like the menus of the system. The panel and its submenus are the popup panel of every style: the leaning plate of
  Tilt, the offset block of Sharp, the ink of Brutal, the frosted glass of Glass. `sav-show` tells which element was right-clicked
  (`detail.target`, also in `sav-select`) and `preventDefault()` on it lets the browser's menu show instead; in text fields the
  browser's menu always stays, for copy and paste. Keyboard: arrows, Home, End, type-ahead, Enter, → into a submenu, ← or Escape
  back, Tab closes; the focus returns where it was. A right click or a long press does not move the focus, as with the menu of
  the system: a text field elsewhere on the page keeps it, with its caret and selection (no blur, so no "required" error appears),
  choosing an item with the pointer does not take it either, and the arrow keys or a letter still move into the menu.

## 1.1.4 — 2026-11-28

- Video: a spinner in the middle of the player while the video waits for its data (a jump to a part not loaded yet, a slow
  connection), so it no longer looks frozen. It shows after a quarter of a second, so a short wait does not flash it, and goes
  away as soon as the video plays again, is paused, ends or fails. Screen readers hear "Loading" (`role="status"`); its part is
  `loading`.

## 1.1.3 — 2026-11-27

- Themes: the text on the primary colour follows it. A site that sets only `--sav-color-primary` used to keep the dark text made
  for the default light blue, so a violet or a dark green button had dark text on it (2.98:1 on #7845f4, below WCAG AA). Now
  `--sav-color-on-primary` is worked out from the primary colour: white or near-black (#041722), whichever has the higher
  contrast. Set `--sav-color-on-primary` yourself to choose another colour; it always wins. The choice is made on `:root` or on
  the element with a `sav-theme-*` class, so an element that changes the primary colour only for itself still sets its own
  `--sav-color-on-primary`. Browsers without relative colours keep the written values.
- Command palette: the search ignores accents, so "citta" finds "Città", and a command whose name matches comes before one that
  matches only in its description, keywords or group.

## 1.1.2 — 2026-11-26

- Details (`appearance="plain"`): the last one has no line under it. The line separates one row from the next, so the last of an
  accordion, or a single plain details inside a card, no longer ends with a separator hanging below it.

## 1.1.1 — 2026-11-26

- Radio group: `appearance="cards"` turns the options into a grid of cards, each with a picture of its own (slot `media`), its name
  and a line under it (slot `description`): looks, layouts, templates, plans. The cards are drawn with the tokens of `sav-card`, so
  they follow every style (Tilt's leaning plate, Sharp's offset block, Brutal's ink, Glass's rim); the mark of the radio sits in their
  top corner and the chosen one takes the colour. Same keyboard, form value and events as the other radio groups. `columns="n"`
  fixes how many per row; `--sav-choice-min`, `--sav-choice-gap`, `--sav-choice-padding` and `--sav-choice-align` shape the grid.
  New style tokens: `--sav-choice-checked-border`, `--sav-choice-checked-shadow`, `--sav-choice-checked-tint`,
  `--sav-choice-hover-shadow`, `--sav-choice-hover-transform`.

## 1.1.0 — 2026-11-25

- The words the components write by themselves (Done, Today, Light, Show password, "Character 1 of 6"…) follow the language of
  the page: the closest `lang` attribute, then English. Italian is built in; `Sav.addStrings('fr', { Done: 'Terminé' })` adds a
  language or changes some words. English pages look exactly the same, and the `*-label` attributes still win.
  Every word goes through it, also what only screen readers hear ("carousel", "slide", "200 degrees"), the zoom buttons, the key names
  of `sav-kbd` and of the command palette (Maiusc, Spazio, Canc, Invio; "G poi I") and the names of the continents of the map.
  Names of languages, countries and continents follow the closest `lang` too (they followed only the whole page).
- Focus: a table is a stop of the Tab key only when it is wider than its frame (then the frame is a region named by `label`
  or the caption, scrolled with the arrows); a table that fits, like separators and containers, never takes the focus.
- Avatar with `href` or `button`: `focus()` reaches its link or button, so a popover opened from it gives the focus back.
- Fields (input, select, pickers, number, search, chips, password, colour, OTP, zoom) look the part in every style: Glass etches them
  into the glass (a soft shadow inside, a rim of light, brighter while you hover and type, a coloured glow on focus); Tilt and Sharp
  show a tinted block behind the focused field; Brutal keeps its ink border on focus and the hard shadow turns to the main colour;
  a filled field keeps the ink border in Brutal and gets an underline in Sharp. New tokens: `--sav-field-shadow`, `--sav-field-sheen`,
  `--sav-field-bg-hover`, `--sav-field-bg-focus`, `--sav-field-focus-shadow`, `--sav-field-focus-border`, `--sav-field-filled-bg`,
  `--sav-field-filled-border`.
- Styles mixed in one page: a section with another style no longer inherits what the page's style set (Tilt's lean on the number
  buttons, colour swatches and OTP cells of a Sharp, Brutal or Glass section, Brutal's ink, Glass's sheen).
- Same height for every control of the same size, in every style: in Brutal select, date, time, language and country pickers were 2px
  taller than fields and buttons; the buttons of a radio group, the theme choice buttons and the segmented tabs are now as tall as a
  field (the theme choice also takes `size`).
- OTP: the cells shrink together to fit a narrow space instead of wrapping onto a second line.
- Brutal: empty stars and hearts of the rating are light with an ink outline (they looked filled in black); chart grid lines are a light
  ink instead of crossing the bars (`--sav-rating-empty`, `--sav-chart-grid`).
- Showcase: one column when the showcase itself is narrow, not only on narrow screens.

## 1.0.0 — 2026-11-17

The first public version.

- New site: savcomponents.com, with the library in versioned folders (`/v/1.0.0/sav.js`).
- New components: select with its own list (search, multiple choice, groups), date picker (day, month, year),
  time picker, info tip, container, code block and inline code.
- Pickers, dropdown, dialog and info tip can open as a sheet from the bottom on phones (`sheet-on-mobile`);
  pickers can use the phone's own picker (`native-on-mobile`).
- Dropdown: several choices at once (`multiple`).
- Alert: `protected` variant with a shield.
- Tilt style: the lean can follow the length of each element (`--sav-tilt-lift`) or be a fixed angle (`--sav-tilt`);
  fields, tabs, switches, radios, checkboxes and avatars have a tilt look.
- `shape="tilt | squared | rounded"` on any component.
- Popups (pickers, dropdown, info tip, dialog) lean with the Tilt style while their content stays upright (`--sav-panel-lift`, `--sav-panel-shadow`);
  the checkboxes of a multiple select follow the style like `sav-checkbox`.
- Range: track and thumb change with the style (Tilt leaning tile, Sharp bar, Brutal inked block, Glass pearl), set by the `--sav-range-*` tokens.
- Code block: a highlighted line is one continuous band, the same height as its number and as wide as the block.
- Fields: a label or help given in a slot replaces the `label`/`help` attribute instead of showing both.
- Number input: after a wrong entry a line under the field says why instead of a red border only (too small, too large,
  which steps fit); `limits="always"` also shows the allowed range beforehand ("From 1,024 to 131,072 tokens"), `limits="never"`
  shows nothing. `button-step` lets the buttons and arrows move by more than `step`.
- Radio group `appearance="buttons"`: drawn like the segmented tabs in every style (leaning in Tilt).
- Spinner and progress ring follow the style: in Tilt the spinner is the logo's four tiles lighting up and the ring is a leaning square;
  Sharp uses squares, Brutal rounded squares (`--sav-spinner-tiles`, `--sav-spinner-radius`, `--sav-ring-radius`, `--sav-ring-tilt`, `--sav-ring-start`).
- Tilt popups and dialogs look like the cards: a tinted plate leaning the other way and a soft shadow instead of an offset block
  (`--sav-panel-back`; the info tip arrow is hidden while the panel leans, `--sav-panel-arrow`); tooltips and toasts drop the offset shadow too.
- Tooltips, info tips, dropdowns and pickers close when the element they belong to scrolls out of view.
- Pickers open from anywhere on the field, the arrow included.
- Glass style redone: a glossy sheen on surfaces, slightly see-through colours, frosted buttons, tags, badges, tracks and tooltips,
  in light and dark (`--sav-sheen`, `--sav-fill-opacity`, `--sav-button-backdrop`, `--sav-track-shadow`, `--sav-switch-*`).
- Copy button: drawn on a layer that leans in Tilt (flips on hover), with a small "stamp" and a pop of the tick when the text is copied.
- Style review: Sharp has no round shapes left (badges, tags, pill tabs, avatars), Brutal inks badges and tags,
  and the round skeleton takes the avatar shape of the style (a leaning square in Tilt).
- Container: in Tilt the surface and muted backgrounds lean (content upright) and the surface has the card's tinted plate behind it.
- Glass: a light section inside a dark page (or the other way round) keeps its own glass colours.
- Icons live in their own versioned set, `/icons/1.0.0/`, shared by every library version instead of being copied into each one
  (`Sav.iconsVersion`; `data-icon-base` on the script tag or `Sav.iconBase` to load them from elsewhere).
- Icons that were identical drawings under two names keep one file; the old names still work (`aliases.json`).
- Accessibility: every component page has a WCAG 2.2 AA section with the colour contrast measured live in all styles and modes.
  Light colours adjusted to pass: coloured text (`--sav-tint` 52%), field and control borders, focus ring, success and danger, placeholders, Glass borders.
  In light mode indicators (progress, spinner, range, tab marker, filled star or icon, switch on) use a darker shade of the same colour
  (`--sav-indicator-l`): every measured combination now meets WCAG AA.
- The avatar in the top bar and on the account page follows the chosen style.
- Vertical tabs follow the style: in Soft and Sharp the tabs sit on a rail and the selected one is a raised card, Tilt fills it,
  Brutal inks it, Glass makes it a glass plate (`--sav-tab-vertical-*` tokens); the site's side menu matches.
- New components: `sav-label` (section caption), `sav-chip` + `sav-chip-group` (selectable chips), `sav-heading` (h1–h6 with marker, label, subtitle),
  `sav-grid`, `sav-table` (styles a normal table, sortable), `sav-image` (ratio, caption, zoom), `sav-list` + `sav-list-item`.
- Code block: TypeScript, JSX and TSX are named correctly.
- New: `sav-language-choice` (about 140 languages with regional variants, flags, ISO 639-3 codes) and `sav-country-choice` (all 249 ISO countries,
  flags, alpha-3 codes), both searchable and multiple, names in the page language; `sav-flag`; `sav-chart-map` (world choropleth,
  highlight, zoom on countries). Flags and the map are asset sets with their own version (`flags/1.0.0/`, `maps/1.0.0/`).
- Carousel: solid arrow buttons that read on any picture; full width by default (it collapsed in flex rows); the drag lands on the
  nearest slide, a quick flick moves one, pictures are never dragged as images.
- Carousel: drag with the mouse; `no-swipe` and `no-keyboard` switch gestures and keys off. Image: the zoom shows the picture (it
  collapsed to nothing). Sortable: mouse dragging works. Drop zone: also text, links and HTML dragged or pasted (`kind`).
- Video: its own control bar (play, ±10 s, seek, time, volume, speed, captions, picture-in-picture, full screen; hides while playing; keys),
  `native-controls` for the browser's bar; video, audio and image take the full width (they collapsed in flex rows).
- Showcase: one or two desktops, one to three phones, or both (`desktop` and `mobile` take lists).
- Breadcrumb: the current page follows the style (tint, leaning tile, underline, inked block, glass), hover on links, `appearance="contained"`,
  `max-items` folds long paths behind “…”. Site: the header uses the Theme choice (Light, Dark, Auto).
- Theme choice: Auto has its own built-in icon, a circle half filled (dark and light together): `theme-auto`.
- Charts: `sav-chart-bar` (vertical or horizontal, grouped or stacked, spacing, values), `sav-chart-pie` (pie or donut, gaps of the same width all the way to the centre, centre text),
  `sav-chart-radar`, `sav-chart-line` (area or line, smooth, points, stacked, negative values), `sav-chart-activity` (calendar heatmap).
  Colours from `--sav-chart-1…8`; every chart has a summary and a data table for screen readers.
- New: `sav-carousel` + `sav-slide` (images or image and text, per-view, loop, autoplay), `sav-video`, `sav-audio`, `sav-menu` (a menu that stays
  on the page), `sav-bottom-nav` (phone tab bar), `sav-new-label` (marks what is new, hides itself after a date or once seen), `sav-header` (top bar whose links and search fold into buttons when narrow), `sav-sortable` (drag and drop, also with the keyboard), `sav-dropzone` (file drop),
  `sav-showcase` (section with desktop and phone screenshots).
- New form components: `sav-otp` (one-time code: length, numbers / letters / both / any, groups, mask), `sav-password` (strength meter and
  rules: length, upper and lower case, digits, symbols; can refuse weak passwords), `sav-search` (suggestions while typing, from options or
  live from the page), `sav-theme-choice` (Light, Dark, Auto with icons, as a menu or buttons). `Sav.getMode()`.
- New component: `sav-favourite-button`, a star, heart or bookmark toggle (aria-pressed) that fills with its colour, with a small pop.
- Site: a demo website made only with the library (`demo.html`); pages of components built from others say which; groups Content, Media,
  Charts and Sections.
- Icons: old names are resolved before loading, so no request fails on the way.
- Site: practical examples show the JavaScript and TypeScript that handle their events; Getting started explains Vue, Angular, React, Svelte,
  TypeScript and server rendering; the page label and the favourite star use the library's own components; the version badge opens a
  version picker for the documentation.
- Site: Tilt is the default style and the chosen style now shapes the whole site; new Versions page (changes between major versions).
- More than 2,000 icons (plus their older names), loaded on demand (most from Lucide, ISC licence).
- Primary colour: the light blue of saveriomorelli.com (`#66cbff`).

- New: `sav-range-dual`, a slider with two handles for a span (start and end), also with dates (`type="date"`), a minimum gap
  (`min-gap`), and a form value sent as two fields (`name-start`, `name-end`).
- New: `sav-number-input`, a number field with − and + buttons (`buttons="sides | end | none"`) that switch off at min and max;
  hold a button to keep counting, PageUp and PageDown step ten times.
- Range and double range share the same thumb look in every style.
- Tabs: `icon-placement="start | after | end"` on `sav-tabs` or on one `sav-tab` puts the icon before the text, right after it,
  or at the far end of the tab (parts `tab-icon`, `tab-label`).
- Tabs: vertical tabs can fold to icons only and open again with a small handle on the border of the rail, next to the first tab (`collapsible`, `collapsed`,
  `collapse-label`, `expand-label`, `collapse()`, `expand()`, event `sav-collapse`). The labels fold away smoothly and the icons stay put;
  collapsed, each name shows in a tooltip, a tab without an icon shows its first letter, sub tabs become dots under their main tab
  (the open one bigger and coloured) and the main tab stays marked. `collapse-button="row"` puts the button as a row with text
  at the bottom of the rail instead.
- New components: `sav-pagination` (page numbers with “…”, links or buttons, simple mode), `sav-steps` / `sav-step` (the steps of a task, across or down,
  clickable back), `sav-stat` (a KPI with change and trend line), `sav-empty-state`, `sav-popover` (a panel with any content next to a trigger),
  `sav-timeline` / `sav-timeline-item`, `sav-tree` / `sav-tree-item` (keyboard like a file tree), `sav-command` (command palette with ⌘K / Ctrl+K),
  `sav-kbd` (keycaps, ⌘ on a Mac and Ctrl elsewhere), `sav-relative-time` (“3 minutes ago”, kept up to date) and `sav-infinite-scroll`
  (loads more near the end, or with a button, with loading, end and error states).
- `--text-color` on Button, Badge, Tag, Label, Chip and New label: the colour of the text whatever the background.
- `auto-text` on the same six: black or white text, whichever reaches WCAG AA (4.5:1) on the colour behind it — the fill mixed with the page where it is see-through —
  worked out in CSS from the relative luminance, so it follows the theme, the mode and your own colours.
- `auto-text` also on Alert, Avatar, Tooltip, Pagination, Tabs, Header, Date and time picker, Select (`multiple`), Checkbox, Radio,
  Video and Audio (the play button), and on groups that pass it to their items: Steps, Timeline, Tree, Menu, Breadcrumb, Button group,
  Chip group and Radio group. The value on the progress bar is now always black or white by the same exact WCAG formula.
- Animations on every component: `animation="off"` (also on a container: everything inside), `animation="on"`, and
  `animation-duration="ms"` (50–1000, 200 is the normal pace) that scales all its animations; `--sav-motion` does the same in CSS.
  Charts now draw themselves in (bars grow, lines are drawn, slices fade in) the first time and when the data changes; timeline items,
  stat cards and empty states fade in; tags, the audio play button and time options ease their changes. In the builder: an Animation section.
- Tabs: `orientation="horizontal | vertical"` and, for vertical tabs, `side="start | end"` take the place of `placement`
  (`placement="start"` / `"end"` still works).
- Builder and playground: a choice shows its real default by name (for example "Edge", "Underline", "Horizontal") instead of "Default";
  options that only matter in one case (the side and the fold options of vertical tabs) show only then. When the device is larger
  than the stage, the stage scrolls to the component itself.
- New: `sav-chip-input`, a field whose values are chips (Enter, comma or semicolon add one; paste a list; × or Backspace remove), `kind="color"`
  (each chip with its swatch) or `kind="number"`, `max-terms`, suggestions from options. The builder and the playground use it for lists, such as the
  suggested colours of the colour picker.
- New: `sav-zoom`, a zoom control: “−”, the percentage, “+”; a click on the percentage goes back to 100% (`reset`). `min`, `max`,
  `step`, `for` (zooms an element by itself), sizes, `appearance="plain"`; keyboard + − 0.
- Component builder: a zoom for the preview (`sav-zoom`, 25–150 %) and "Fit", the zoom that shows the whole width of the device.
- Portal: every component page has a “Browser support” section: the oldest version of each browser that runs it, then what differs
  between browsers and systems (eyedropper, picture in picture, iOS volume, pop-ups, shortcuts…).
- Builder and playground: every attribute a component takes is there (the ones the table named without a type, or did not name, are added
  with the right control), and the reference tables list them all. Fields with known values suggest them: countries and continents for the
  map (searchable, by name), languages for locale and include/exclude, countries for the country choice, keys for separators, common values
  for autocomplete, accept and hotkey.
- Builder and playground: the data of the charts can be filled in as a table (UI) or written as JSON, with a choice over the field that is
  remembered. Bar, line and radar: the series (named, added, removed) and a row per label with one value per series; pie: label and value;
  activity: a date picker and a value; map: a country choice, or the continents with `by="continent"`, and a value. Other keys of the data
  (such as a series colour) are kept.
- Component builder: what is inside a component (tabs, accordion sections, steps, tree items, bottom navigation, breadcrumb, menu and
  dropdown items, list items, slides, timeline events, sortable and infinite scroll items, options, buttons…) can be edited as a form (UI)
  or as HTML, with a choice that is remembered. Each item shows its main text; the arrow opens its other options (icon, link, value, badge,
  on/off ones) and moves it up or down; items are added like the last one and removed with ×; tree items and command groups take items
  inside. The HTML stays the source: anything the form does not show (an avatar, a shortcut, a style) is kept.
  Header: logo, links (one is the current page), search, buttons and avatar. Dialog and drawer: the message, groups of fields (checkbox,
  switch, field, range), the footer buttons (colour, appearance, "closes it") and buttons in the header. "Current page", the open tab and
  the current item of the bottom navigation are on for one item at a time.
- Brutal: the ink outline (and, on avatars and empty states, the hard shadow) on every filled shape that missed it: avatars (also
  over a picture), the dot of the timeline, the done and failed markers of the steps, the chosen radio, the badge dot, the tiles of
  the empty state, the heading marker, the current carousel dot, the change of a stat, flags, the current bottom navigation item,
  chart bars, pie slices and points. Every other style is unchanged (the ink colour, `--sav-ink-border`, is set only by Brutal).
  Switches, checkboxes and radios too: an ink border that stays when checked or hovered and a hard shadow (larger on hover, like
  the buttons); the switch has a light inked track when off, a coloured inked one when on, and an inked thumb.
- New: `sav-level-path` and `sav-level`, the map of a course as in learning apps: levels on a winding line (`wave`), done ones
  coloured with their icon or a tick and their stars (0–3), the current one with a breathing ring and a bubble (`current-label`), the
  next ones locked (or open with `open`); `milestone`, `variant`, `status`, `href`. A heading, divider or card inside starts a new stretch.
  The nodes are drawn like the style's buttons and knobs (fill, ink border and hard shadow in Brutal, frosted in Glass, a leaning tile in
  Tilt); events `sav-select` and `sav-locked`. In the builder its levels are edited as a form.
  The dotted way ahead has round dots, or little squares in Tilt and with square shapes (`--sav-level-dot-cap`).
- Avatar: `href` (and `target`) makes it a link, `button` a button, for an avatar that opens the profile or a menu. Hover draws a ring
  on the avatar's own shape (the leaning square in Tilt, the circle elsewhere) and the keyboard focus ring follows the same shape,
  instead of the box of a button wrapped around it.
- Date picker: `mode="datetime"` picks a day and a time (2026-11-16T10:30): hours and minutes under the calendar, typed or moved with the
  arrow keys; a day keeps the panel open, Done closes it, Now picks this moment. On phones with `native-on-mobile` it uses the system picker.
- Builder and playground: the moment of the relative time is chosen with the date and time picker, the period of the activity chart with
  date pickers, and the keys of the keyboard key as chips (mod, shift, K…, "then" for a sequence, "or" for another shortcut). The table
  is filled in as a form: its columns (title, numbers or not, added and removed) and a grid of its cells, one row per row.
- Glass: the switch has a frosted track with a rim of light, a coloured glow when it is on and a glossy thumb, in light and dark
  (`--sav-switch-track-shadow`, `--sav-switch-on-shadow`, `--sav-switch-backdrop`, `--sav-switch-thumb-border`).
- Map: `region` frames one continent (Europe, Africa, Asia, North America, South America, Oceania, Antarctica) and dims the rest of the world.
  `by="continent"` makes each continent one area (one colour, one name in the page language, one value; `sav-continent` on a click), and
  `highlight` also takes continents (`highlight="europe"` lights all its countries).
- Video and audio: when they end, the video shows an end screen (the last frame dimmed, the big button again with “Replay”) and the audio's
  play button turns into Replay (with `loop` they start again by themselves instead). `replay-label` names the button. The back and
  forward buttons are rewind and fast forward with “10” beside them, so they are not mistaken for Replay (round arrow) or Loop (repeat). A Loop button in the controls
  (pressed when `loop` is on) turns the repeat on and off; like any control it can be left out with `controls`. When the bar is short of room the
  volume bar leaves it first: the volume button then opens a small panel with the volume bar and a mute switch, instead of muting.
- Infinite scroll: the spinner and its text are spaced and centred; the error line has a “Try again” button with its icon (`retry-label`).
- Practical examples: the list at the top uses the library's buttons, so it follows the chosen style.
- Select: `select-all` (with multiple) adds a row that picks every option or clears them all, also Ctrl/⌘ + A in the list. The Controls
  field of video and audio in the builder uses it: all chosen at first, none chosen means `controls="none"`.
- Audio: the controls of the video player — back and forward 10 s, volume bar, speed — and its keys (Space/K, ← →, ↑ ↓, M);
  `native-controls` uses the browser's player. Audio and video: when the player is small, the controls that do not fit move into a ⋯
  menu (a panel of the library, with named rows), and come back when there is room; `controls="…"` chooses which ones show (by default play / pause /
  replay, the progress bar, the time, mute, the volume and, for the video, full screen; the 10 s buttons, speed, loop, captions and picture in
  picture on request)
  (`controls="none"`: only the video, no bar and no play button, for a muted autoplay loop). In the builder and the playground it is a
  multiple choice with "Select all": all chosen at first, none chosen means no controls. Their seek and
  volume bars are drawn by the library (the same in every browser, the thumb in the style's knob shape).
- Sortable: `grip` shows the drag handle (six dots) in each item, at the start or with `grip="end"` at the end (sideways when horizontal);
  `handle="grip"` lets only the handle drag.
- Search: removing a term (× or Backspace) or emptying the field searches again at once, live or not, so the results follow.
- Search (and the icon fields): the first suggestion is highlighted as the list opens, so Enter takes it; `no-autoselect` keeps the old way.
- Radio: `mark` chooses how the chosen option looks: `fill` (the shape filled, now the default), `dot` (filled with a small mark, as
  before) or `ring` (a coloured border with a mark in the middle); on the group it reaches every radio.
- Builder and playground: an option that depends on another one is disabled, and says why, until that option allows it (the animation
  duration with animations off, the side and fold options of horizontal tabs, the multiple-only options of search and select, and others).
- Colour picker: the eyedropper keeps the panel open while you pick, so the chosen colour is not lost. Where the browser has no eyedropper
  (Safari, Firefox), on Apple devices the button opens the system colour picker, which has its own pipette. By default (`picker="auto"`) the panel is used where the
  browser offers all of it (Chrome, Edge) and the system picker elsewhere; `picker="custom"` keeps the panel everywhere; the page says what each browser does.
- Textarea: the resize handle sits in the corner of the field (the inner space belongs to the text area).
- Portal: the theme presets in Customise sit in as many columns as fit the panel, so it never scrolls sideways.
- Portal: every sidebar link has its icon; the sidebar folds to a rail of icons with a round handle on its edge, like vertical tabs (the names become tooltips; on
  phones the menu button still opens it as a drawer). The builder's options fold the same way, to a rail with one icon per section
  that opens the options there. Both are remembered.
- Component builder: desktop (1024 × 640), tablet (600 × 800) and phone (360 × 720) are shown at their real size inside a frame like
  the device, never shrunk: when the page has less room the stage scrolls. Tablet and phone can be turned to landscape.
- Search: `multiple` turns every term into a chip inside the field (on comma, semicolon, Enter and Space, or the keys in `separators`),
  with `max-terms`, Backspace and × to remove, pasted lists split into terms, `sav-term-add` / `sav-term-remove`; without it the field works as before.
  `live` fires `sav-search` while typing (from `min-chars`), otherwise only on `search-keys` (Enter by default); `sav-search` now also gives `terms`.
- Select (and language, country and region choice): when the list opens above the field, the search box moves to its bottom, next to the field;
  while it is open it stays on the side where it opened, also when filtering makes it shorter. The search box blurs the options
  scrolling underneath (readable on the see-through Glass surfaces) and sits right against the edge of the list.
- New: `sav-color-picker`, a colour field (swatch, hex code, suggested colours `swatches`, `clearable`, `compact`), form-associated. The swatch opens
  the library's own colour panel, in the style and theme of the page: an area for saturation and brightness, hue, opacity (`alpha`, value `#rrggbbaa`),
  the code, an eyedropper where the browser has one, and the keyboard for all of it. `picker="native"` uses the system colour picker instead.
- Button: `aria-expanded`, `aria-pressed`, `aria-controls`, `aria-haspopup` set on `sav-button` reach the real button inside (menu and toggle buttons).
- Header: it can shrink in a flex or grid row (`min-width: 0`), so when there is no room it folds its links instead of overflowing.
- Fewer leftovers when components leave the page: Video removes its full-screen listener, Dropdown and the pickers close and remove their outside-press listener, the lean measurer stops watching removed elements.
- Search: a `suffix` slot (for a key hint or a button).
- A wrong or half-typed `locale` no longer breaks Language choice, Country choice, Date picker and the charts: the page language is used instead.
- Button `loading`: the spinner is the library's own, so it follows the style (the leaning tiles in Tilt and Glass, a square in Sharp); Spinner `variant="current"` takes the colour of the text around it.
- Carousel: a slide with only a picture has no empty band under it.
- Accordion `appearance="plain"` in Glass: the rows have some room on the sides (`--sav-details-plain-inline`).
- Theme choice: `no-auto` offers only Light and Dark (with no value, it shows the mode the system uses).
- Tabs: `placement="end"` puts vertical tabs on the right of the content; the fold handle and the tooltips then sit on their left side.
- Tabs: the main tab of an open sub tab has a light background in vertical tabs, folded or not (it had only a coloured text when open).
- Select: options can have an icon (`<option data-icon="…">`), shown in the list and in the field.
- Tooltip: the arrow is a triangle outside the body, so see-through colours (Glass) no longer show a darker spot where it overlapped.
- Tabs: the bar scrolls only sideways (the indicator stuck out by a pixel and let it scroll up and down).
- Radio group `appearance="buttons"`: a row wider than its place scrolls sideways; an icon next to the text keeps a small gap.
- Avatar: `--ring` draws a ring on the avatar's own shape (leaning square in Tilt, circle, rounded), for avatars that overlap.
- Chip group: the `value` written in the HTML selects its chips even before they are set up (it could start with nothing selected).

## 0.1.0 – 0.2.0 — 2026-11-16

- Development versions, never published.
