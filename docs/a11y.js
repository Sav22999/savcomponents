/* SavComponents docs — "Accessibility" section of each component page (WCAG 2.2, level AA).
   Colours: the contrast is measured live in the browser for every style and both modes, with the current theme
   (so a customised primary colour is checked too). Translucent surfaces (Glass) are measured over the plain page colour.
   Everything else (keyboard, roles, focus, motion, target size) is a written list kept in sync with dist/sav.js. */
(() => {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- colour maths */
  const ctx = (() => { const c = document.createElement('canvas'); c.width = c.height = 1; return c.getContext('2d', { willReadFrequently: true }); })();
  /** Any CSS colour (oklab, color-mix results…) → [r, g, b, a] in sRGB 0–255, via a 1-pixel canvas. */
  function rgba(css) {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000'; ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  }
  const over = (fg, bg) => { const a = fg[3]; return [fg[0] * a + bg[0] * (1 - a), fg[1] * a + bg[1] * (1 - a), fg[2] * a + bg[2] * (1 - a), 1]; };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

  /* ---------- what to measure: [label, foreground, background layers from top to bottom, minimum ratio] */
  const C = (v) => `var(--sav-color-${v})`;
  const ON = (v) => `var(--sav-color-on-${v})`;
  const CTEXT = (v) => `color-mix(in oklab, ${C(v)} var(--sav-tint, 62%), var(--sav-color-text))`;
  const FILL = (v) => `color-mix(in oklab, ${C(v)} var(--sav-fill-opacity, 100%), transparent)`;
  const SOFT = (v) => `color-mix(in oklab, ${C(v)} 13%, transparent)`;
  const BG = 'var(--sav-color-bg)', SURF = 'var(--sav-color-surface)', SURF2 = 'var(--sav-color-surface-2)', INPUT = 'var(--sav-color-input-bg)';
  const TEXT = 'var(--sav-color-text)', MUTED = 'var(--sav-color-text-muted)';
  const IND = (v) => `oklch(from ${C(v)} calc(l * var(--sav-indicator-l, 1)) c h)`;
  const VARIANTS = ['primary', 'neutral', 'success', 'warning', 'danger', 'protected'];
  const name = (v) => v[0].toUpperCase() + v.slice(1);

  const G = {
    text: [['Text on a surface', TEXT, [SURF, BG], 4.5], ['Secondary text on a surface', MUTED, [SURF, BG], 4.5]],
    pageText: [['Secondary text on the page', MUTED, [BG], 4.5]],
    solid: VARIANTS.map((v) => [`${name(v)}: text on the filled colour`, ON(v), [FILL(v), SURF, BG], 4.5]),
    soft: VARIANTS.map((v) => [`${name(v)}: coloured text on its light tint`, CTEXT(v), [SOFT(v), SURF, BG], 4.5]),
    outline: VARIANTS.map((v) => [`${name(v)}: coloured text on a surface`, CTEXT(v), [SURF, BG], 4.5]),
    alert: VARIANTS.map((v) => [`${name(v)}: text on the tinted box`, TEXT, [SOFT(v), SURF, BG], 4.5]),
    focus: [['Focus ring against the page', 'var(--sav-color-focus)', [BG], 3]],
    field: [['Typed text in a field', TEXT, [INPUT, SURF, BG], 4.5], ['Placeholder text', MUTED, [INPUT, SURF, BG], 4.5],
      ['Field border against the page (where the field is)', 'var(--sav-color-border-strong)', [BG], 3]],
    control: [['Check mark or dot on the checked control', ON('primary'), [C('primary'), BG], 3], ['Empty control border against the page', 'var(--sav-color-border-strong)', [BG], 3]],
    switchTrack: [['Switch off: track against the page', 'var(--sav-switch-track, var(--sav-color-border-strong))', [BG], 3]],
    track: [['Filled part against the track', IND('primary'), [SURF2, BG], 3]],
    spinner: [['Spinner arc against the page', IND('primary'), [BG], 3]],
    rating: [['Filled star against the page', IND('warning'), [BG], 3], ['Empty star against the page', 'var(--sav-color-border-strong)', [BG], 3]],
    tooltip: [['Tooltip text on the tooltip', 'var(--sav-color-tooltip-text)', ['var(--sav-color-tooltip-bg)', BG], 4.5]],
    code: [['Code text on the code background', 'var(--sav-code-text)', ['var(--sav-code-bg)', BG], 4.5]],
    tabs: [['Inactive tab text on the page', MUTED, [BG], 4.5], ['Active tab text on the page', CTEXT('primary'), [BG], 4.5], ['Active tab marker against the page', IND('primary'), [BG], 3]],
    surface2: [['Text on the muted background', TEXT, [SURF2, BG], 4.5]],
    favourite: [['Filled star against its button', IND('warning'), [`color-mix(in oklab, ${C('warning')} 12%, ${SURF})`, BG], 3], ['Filled heart against its button', IND('danger'), [`color-mix(in oklab, ${C('danger')} 12%, ${SURF})`, BG], 3], ['Filled bookmark against its button', IND('primary'), [`color-mix(in oklab, ${C('primary')} 12%, ${SURF})`, BG], 3]],
    avatar: [['Initials on their tint', CTEXT('primary'), [`color-mix(in oklab, ${C('primary')} 22%, transparent)`, SURF, BG], 4.5]],
  };
  const COLOR = {
    button: ['solid', 'soft', 'outline', 'focus'], 'button-group': ['outline', 'focus'], 'copy-button': ['text', 'focus'], 'favourite-button': ['favourite', 'text', 'focus'],
    alert: ['alert'], toast: ['alert', 'solid'], badge: ['solid', 'soft', 'outline'], tag: ['soft', 'solid'],
    spinner: ['spinner'], progress: ['track', 'pageText'], skeleton: [], input: ['field', 'focus'], textarea: ['field', 'focus'],
    select: ['field', 'text', 'focus'], 'date-picker': ['field', 'text', 'focus'], 'time-picker': ['field', 'text', 'focus'],
    checkbox: ['control', 'switchTrack', 'focus'], radio: ['control', 'focus'], range: ['track', 'focus'], 'range-dual': ['track', 'focus'], 'color-picker': ['field', 'focus'], pagination: ['text', 'focus'], steps: ['text', 'focus'], tree: ['text', 'focus'], 'infinite-scroll': ['text'], stat: ['text', 'pageText'], timeline: ['text'], kbd: ['text'], 'relative-time': ['pageText'], 'empty-state': ['pageText'], popover: ['text', 'focus'], command: ['text', 'focus'], 'number-input': ['field', 'soft', 'focus'], rating: ['rating', 'focus'],
    card: ['text'], avatar: ['avatar'], divider: ['pageText'], container: ['text', 'surface2'], icon: [], code: ['code'],
    dialog: ['text'], drawer: ['text'], 'action-sheet': ['text', 'focus'], dropdown: ['text', 'focus'], 'context-menu': ['text', 'focus'], 'info-tip': ['text', 'pageText'], tooltip: ['tooltip'],
    tabs: ['tabs', 'focus'], accordion: ['text', 'focus'], breadcrumb: ['pageText'],
    otp: ['field', 'focus'], password: ['field', 'focus'], search: ['field', 'text', 'focus'], 'theme-choice': ['field', 'text', 'focus'],
    'new-label': ['text'], header: ['text', 'focus'], carousel: ['spinner', 'focus'], video: ['pageText'], audio: ['text', 'focus'], menu: ['text', 'focus'], 'bottom-nav': ['text', 'focus'], sortable: ['focus'], dropzone: ['text', 'field', 'focus'], showcase: ['pageText'],
    'chart-bar': ['spinner', 'pageText'], 'chart-pie': ['spinner'], 'chart-radar': ['spinner', 'pageText'], 'chart-line': ['spinner', 'pageText'], 'chart-activity': ['spinner', 'pageText'],
    'language-choice': ['field', 'text', 'focus'], 'country-choice': ['field', 'text', 'focus'], flag: [], 'chart-map': ['spinner', 'pageText'],
    label: ['solid', 'soft', 'outline'], chip: ['soft', 'text', 'focus'], heading: ['text', 'pageText'], grid: [], table: ['text', 'pageText'], image: ['pageText'], list: ['text', 'focus'],
  };

  /* ---------- everything else: [criterion, 'ok' | 'partial' | 'you', explanation] */
  const KEY = '2.1.1 Keyboard', FOCUS = '2.4.7 Focus visible', NAME = '4.1.2 Name, role, value', MOTION = '2.3.3 Animation';
  const LABEL = '3.3.2 Labels', TARGET = '2.5.8 Target size', ALT = '1.1.1 Text alternatives', STATUS = '4.1.3 Status messages', ERRORS = '3.3.1 Error identification';
  const NOTES = {
    button: [[KEY, 'ok', 'A real button (or link with href): Enter and Space work.'], ['1.4.3 Contrast (minimum)', 'ok', 'The text keeps the colour of the style, or the one you set, while it reaches 4.5:1 on the colour behind it; when it does not, it turns black or white, whichever is readable (auto-text, on by default; also Badge, Tag, Label, Chip, New label, Alert, Avatar, Tooltip, Tabs, Pagination, Steps, Menu, Breadcrumb, Tree and the pickers). auto-text="off" keeps the colours whatever the contrast: then it depends on the colours you choose.'], [FOCUS, 'ok', 'Focus ring shown on keyboard focus.'],
      [NAME, 'ok', 'Name from its text; loading sets aria-busy, disabled sets aria-disabled.'], [ALT, 'you', 'An icon-only button needs a label (label attribute or aria-label).'], [TARGET, 'ok', 'At least 32px high (size sm).']],
    'button-group': [[NAME, 'ok', 'role="group" (role="toolbar" with toolbar); give it a label when the group has a meaning.'], [KEY, 'ok', 'Each button stays a normal button. With toolbar the group is one Tab stop: ← → (mirrored right to left), Home and End move between the buttons, skipping disabled ones.']],
    'copy-button': [[NAME, 'ok', 'Labelled "Copy" (copy-label); the result is announced ("Copied") in a live region.'], [STATUS, 'ok', 'Success or failure announced politely.'], [MOTION, 'ok', 'The stamp animation is off with reduced motion.']],
    'favourite-button': [[NAME, 'ok', 'A toggle button with aria-pressed; the name does not change ("Favourite", or its text), the state does.'], [KEY, 'ok', 'A real button: Enter and Space.'], ['1.4.1 Use of colour', 'ok', 'On and off differ by shape too: outline or filled icon.'], [MOTION, 'ok', 'The pop is off with reduced motion.']],
    alert: [[NAME, 'ok', 'role="status" (or "alert" for warning and danger): screen readers announce it.'], [KEY, 'ok', 'The close button is a real button with a label; buttons in the actions slot are normal buttons, in reading order after the message.'], [TARGET, 'ok', 'The close button reacts on at least 24 × 24 px.'], ['3.2.1 On focus', 'you', 'An alert announces itself but does not take the focus: when the user must answer before going on, use a dialog.']],
    toast: [[STATUS, 'ok', 'Announced like an alert, without moving the focus.'], ['2.2.1 Timing adjustable', 'partial', 'Toasts close by themselves: the timer pauses on hover, while a finger is on it and while the keyboard is on one of its buttons; a toast with actions stays until it is answered. Use sticky (duration 0) for important messages.'], ['2.5.1 Pointer gestures', 'ok', 'The swipe that closes a toast on phones is only a shortcut: the close button (about 44px there) does the same.']],
    badge: [[NAME, 'ok', 'Plain text.'], [ALT, 'you', 'A dot badge has no text: add a visually hidden label next to it.'], [MOTION, 'ok', 'The pulse stops with "Reduce motion" on the device; animation="on" brings it back.']],
    tag: [[KEY, 'ok', 'The remove button is a real button labelled "Remove".'], [TARGET, 'ok', 'The remove button is drawn small but reacts on at least 24 × 24 px.']],
    spinner: [[NAME, 'ok', 'role="progressbar" with the label "Loading" (label attribute).'], [MOTION, 'ok', 'Slower with reduced motion.']],
    progress: [[NAME, 'ok', 'role="progressbar" with aria-valuenow, min and max; give it a label.'], ['1.4.3 Contrast (minimum)', 'ok', 'A value written on the bar takes its colour from the bar: near-black on light fills, white on dark ones, at least 4.5:1 in every style, mode and variant (and with your own colours).'], [MOTION, 'ok', 'With "Reduce motion" on the device the stripes stop; an indeterminate bar keeps moving, slower, as the only sign of loading.']],
    skeleton: [[NAME, 'ok', 'Hidden from screen readers.'], [STATUS, 'you', 'Mark the loading area with aria-busy="true" and announce when the content arrives.'], [MOTION, 'ok', 'Still with reduced motion.']],
    input: [[LABEL, 'ok', 'label is a real <label>; help text is linked with aria-describedby.'], [KEY, 'ok', 'A native input inside; clear and show-password are buttons.'], ['3.3.1 Error identification', 'ok', 'Form-associated: native validity, the field is marked invalid after the user leaves it.']],
    textarea: [[LABEL, 'ok', 'Real <label>, help linked with aria-describedby; the counter is announced politely.'], [KEY, 'ok', 'Native textarea.']],
    select: [[KEY, 'ok', 'Arrows, Home, End, Enter, Escape and type-ahead (letters typed quickly make one word: "ab" reaches the first option starting with it); typing on the closed field chooses the first match at once (multiple: opens on it; with a search box: opens and types into it); search box in the list.'], [NAME, 'ok', 'Trigger with aria-haspopup and aria-expanded, listbox with options, aria-activedescendant, aria-multiselectable.'], [LABEL, 'ok', 'Labelled by its label, or by aria-label when none shows; the value is read after it.'], ['2.5.8 Target size', 'partial', 'The × on the chips of a multiple select is small.']],
    'date-picker': [[KEY, 'ok', 'One Tab stop for the calendar. Days: arrows move by day and week, Home/End to the start and end of the week, PageUp/PageDown by month, with Shift by year. Months and years: arrows go on across pages, PageUp/PageDown by year (or 12 years), Home/End. Type-ahead: a day by its number, a month by its name, a year by its digits, also typed on the closed field. T (or the first letter of “Today” in the language of the page) goes to today. Escape in the months or the years goes back one view; in the days it closes. Dates out of min/max are never reached. Tab out of the panel closes it. The native picker is available on phones.'], [NAME, 'ok', 'Grid of buttons with full dates as labels; the month title is announced.'], [LABEL, 'ok', 'Labelled by its label.']],
    'time-picker': [[KEY, 'ok', 'Each column (hours, minutes, AM/PM) is a listbox and one Tab stop: ↑ ↓ choose the time before or after, PageUp/PageDown move by 6 hours or about 10 minutes, Home and End, ← → change column, digits reach a time by type-ahead ("9" is 09, "55" is 55; ":" goes to the next column, so "14:30" can be typed, also on the closed field), Enter keeps it and closes; Tab out of the panel closes it; times out of min/max are disabled and skipped; the native picker is available on phones.'], [NAME, 'ok', 'Hour and minute lists are labelled; the list of time zones (time-zone-select) is a sav-select with its label and a search field, and the zone is also written after the time in the field.']],
    checkbox: [[KEY, 'ok', 'Native checkbox (switch: role="switch"); Space toggles.'], [LABEL, 'ok', 'The text is part of the clickable label.'], [TARGET, 'ok', 'The whole label is the target.']],
    radio: [[KEY, 'ok', 'Arrows move and select, Tab enters and leaves the group (also with cards: the grid is one stop).'], [NAME, 'ok', 'role="radiogroup" and "radio" with aria-checked; a card reads its name and its description, the picture is up to you (alt text or aria-hidden).'], [LABEL, 'ok', 'The group label names the group.']],
    range: [[KEY, 'ok', 'Native range: arrows, Home, End, PageUp, PageDown.'], [NAME, 'ok', 'aria-valuetext uses the unit or the step names.']],
    'range-dual': [[KEY, 'ok', 'Two native sliders: Tab goes from the start handle to the end one; arrows, Home, End, PageUp and PageDown move the focused one, never past the other.'],
      [NAME, 'ok', 'A group named by its label; each handle has its own name (start-label, end-label) and says its value with the unit or as a date (aria-valuetext).'],
      ['2.5.7 Dragging movements', 'ok', 'A tap on the track moves the nearest handle there, and the keys work too: dragging is never the only way.']],
    pagination: [[NAME, 'ok', 'A navigation named “Pages”; every number says “Page 6”, the current one has aria-current="page"; previous and next are named.'], [KEY, 'ok', 'Real buttons or links: Tab and Enter.']],
    steps: [[NAME, 'ok', 'An ordered list; each step says its state to screen readers (done, current step, not done yet, error) and the current one has aria-current="step".'], [KEY, 'ok', 'With clickable, the done steps are buttons.'], ['1.4.1 Use of colour', 'ok', 'Done steps have a tick, errors a cross: not only the colour.']],
    tree: [[NAME, 'ok', 'role tree with treeitems: aria-level, aria-expanded on items with children, aria-selected on the chosen one.'], [KEY, 'ok', 'One Tab stop; arrows move, → opens or goes in, ← closes or goes up, Home and End, Enter or Space chooses; type-ahead reaches the first visible item whose label starts with the letters typed.']],
    'infinite-scroll': [[NAME, 'ok', 'role feed, aria-busy while loading; how many items arrived is announced.'], [KEY, 'ok', 'mode="button" for pages where the footer must stay reachable; “Try again” is a button.'], ['2.2.2 Pause, stop, hide', 'ok', 'Nothing moves by itself: loading starts only when you scroll near the end or press the button.']],
    stat: [[NAME, 'ok', 'Read as one group: “Monthly revenue: € 48,200, better by +12.4%”.'], ['1.4.1 Use of colour', 'ok', 'The change also has an arrow and its sign; the trend line is decoration.']],
    timeline: [[NAME, 'ok', 'An ordered list (named with label); times can carry a machine date (datetime).'], ['1.4.1 Use of colour', 'ok', 'The colour of a dot repeats what the heading says.']],
    zoom: [[NAME, 'ok', 'A group named "Zoom" with three buttons: "Zoom out", the percentage (named "…%. Back to 100%") and "Zoom in"; the new value is announced.'], [KEY, 'ok', 'Tab reaches each button; inside it + and − change the zoom, 0 goes back. The buttons at the limits are disabled.']],
    'chip-input': [[NAME, 'ok', 'The field carries the label; the chips are a list, each × is a button named "Remove …".'], [KEY, 'ok', 'Enter, comma or semicolon add the chip; Backspace in the empty field removes the last one; ← at the start of the field goes to the chips, ← → move among them and back to the field, Delete or Backspace removes one; Tab also reaches each ×.'], ['4.1.3 Status messages', 'ok', 'Adding, removing, a repeated or a wrong value are announced (aria-live).']],
    kbd: [[NAME, 'ok', 'Read as the keys: “Control + K” (Command on a Mac), not as symbols.']],
    'relative-time': [[NAME, 'ok', 'A time element with the machine date; the full date is in the tooltip.'], ['2.2.1 Timing', 'ok', 'The text updates quietly (not announced) every 30 seconds.']],
    'empty-state': [[NAME, 'ok', 'The heading is a heading (level 3, or level=…); the drawing is hidden from screen readers.']],
    popover: [[NAME, 'ok', 'A dialog named by its heading (or label); the trigger has aria-haspopup and aria-expanded. With sheet-on-mobile, on phones it is an action sheet: a modal dialog with the same name.'], [KEY, 'ok', 'Enter on the trigger opens it and moves the focus inside; Esc closes it and gives the focus back.']],
    command: [[NAME, 'ok', 'A modal dialog with a combobox and a listbox; the highlighted command is aria-activedescendant.'], [KEY, 'ok', 'Opens with the shortcut; ↑ ↓ move, Enter runs, Esc closes and gives the focus back.']],
    'color-picker': [[NAME, 'ok', 'The hex field carries the label; with compact the swatch is the labelled control. The panel is a dialog: the area is a slider that says “Saturation 60%, brightness 80%”, hue and opacity are sliders with their value; suggested colours are buttons named by their code, the chosen one has aria-pressed; the rainbow button after them is “Another colour”, pressed when the value is none of them.'], [KEY, 'ok', 'Type a code in the field; Arrow down (or Enter / Space on the swatch or on the rainbow button) opens the panel. In it the arrows move the area (left and right the saturation, up and down the brightness) and the sliders, Shift or Page up / down by 10, Home / End to the ends; Escape closes it and gives the focus back. With picker="native" the system picker opens from the swatch.'], ['1.4.1 Use of colour', 'ok', 'Every colour also has its code written (field, names of the suggestions).'], ['2.5.7 Dragging movements', 'ok', 'With sheet-on-mobile, dragging the handle down is only a shortcut: Done, Escape and a tap outside close the sheet too; the area and the sliders also take a single tap and the arrow keys.']],
    'number-input': [[KEY, 'ok', 'A native number field (role spinbutton): arrows step (by button-step when set), PageUp and PageDown step ten times. The − and + buttons are extra and skipped by Tab.'],
      [ERRORS, 'ok', 'After a wrong entry a line under the field says why (too small, too large, not a step) and is announced (aria-live), not shown by colour alone. With limits="never" only the border turns red: then give the reason another way.'],
      [NAME, 'ok', 'The buttons are labelled "Decrease" and "Increase" (decrease-label, increase-label) and are disabled at the minimum and maximum.'], [LABEL, 'ok', 'Real <label>; help linked with aria-describedby.'],
      [TARGET, 'ok', 'The buttons react on at least 24 × 24 px, also at size sm.']],
    rating: [[KEY, 'ok', 'role="slider": arrows, Home, End.'], [NAME, 'ok', 'Value announced as "3 of 5".']],
    card: [[NAME, 'you', 'Use real headings in the header and a link or button for the action: the card itself has no role.']],
    'level-path': [[NAME, 'ok', 'A group named by label; every level says its name, its place ("level 3 of 7"), its state (done, current level, locked) and its stars.'], [KEY, 'ok', 'Each level is a real button (or a link with href), reached with Tab; a locked one stays reachable and says it is locked (sav-locked lets you tell why).'], ['2.4.13 Focus appearance', 'ok', 'The focus ring is drawn around the node, in its own shape.'], [MOTION, 'ok', 'The breathing ring and the bubble stop with reduced motion and follow animation="off".']],
    avatar: [[ALT, 'ok', 'role="img" with the name as label; pass label for a picture.'], [KEY, 'ok', 'With href it is a real link, with button a real button: reached with Tab, named by label, the focus ring drawn on its own shape.']],
    divider: [[NAME, 'ok', 'role="separator", vertical ones with aria-orientation.']],
    container: [[NAME, 'you', 'Layout only: use landmarks (main, section) around it when they help.']],
    icon: [[ALT, 'ok', 'Hidden from screen readers unless it has a label; give a label when the icon alone carries a meaning.']],
    code: [[KEY, 'ok', 'The scrolling area can be reached with the keyboard in current browsers.'], [NAME, 'ok', 'Line numbers are never read or copied; the copy button is labelled.']],
    dialog: [[KEY, 'ok', 'Native <dialog>: focus stays inside, Escape closes, focus returns to the opener. With sheet-on-mobile, on phones it is an action sheet: the same, and dragging the handle is only a shortcut for the close button.'], [NAME, 'ok', 'Labelled by its title.'], [MOTION, 'ok', 'The opening animation is off with "Reduce motion" on the device (--sav-motion becomes 0); animation="on" brings it back.']],
    drawer: [[KEY, 'ok', 'Same as the dialog: focus trap, Escape, focus returns.'], [NAME, 'ok', 'Labelled by its title.'], [MOTION, 'ok', 'The sliding animation is off with "Reduce motion" on the device (--sav-motion becomes 0); animation="on" brings it back.']],
    'action-sheet': [[KEY, 'ok', 'Native <dialog>: the focus goes to the first action and stays inside; arrows, Home, End and type-ahead move between the actions, Enter or Space chooses, Tab reaches the close and Cancel buttons, Escape closes; the focus returns to the opener.'],
      [NAME, 'ok', 'A modal dialog labelled by its title; the actions are a role="menu" with "menuitem" or "menuitemcheckbox". The close button is named “Close” (close-label) or by its word.'],
      ['2.5.1 Pointer gestures', 'ok', 'Dragging the handle is only a shortcut: the close button, Cancel, Escape and a tap outside do the same, and a tap on the handle unfolds an expandable sheet.'],
      [TARGET, 'ok', 'Actions, Cancel and the close button are at least 44px tall or wide.'], [MOTION, 'ok', 'The sliding animation is off with "Reduce motion" on the device (--sav-motion becomes 0); animation="on" brings it back.']],
    dropdown: [[KEY, 'ok', 'Arrows, Home, End, type-ahead, Enter, Escape; focus returns to the trigger. With sheet-on-mobile, on phones the menu is an action sheet (a modal dialog): Tab also reaches its close and Cancel buttons.'], [NAME, 'ok', 'role="menu", "menuitem" or "menuitemcheckbox"; the trigger has aria-expanded.']],
    'context-menu': [[KEY, 'ok', 'The menu key or Shift F10 opens it under the focused element; then arrows, Home, End, type-ahead, Enter and Escape; → opens a submenu, ← or Escape goes back; Tab closes it. The focus returns where it was.'],
      ['2.4.3 Focus order', 'ok', 'A right click or a long press does not move the focus: a text field elsewhere keeps it, with its caret and selection, and the arrow keys or a letter still move into the menu (then the focus comes back when it closes). Choosing with the pointer never takes the focus away.'],
      [NAME, 'ok', 'role="menu" (named by label) with "menuitem" or "menuitemcheckbox"; an item with a submenu has aria-haspopup and aria-expanded. With sheet-on-mobile, on phones it is an action sheet (a modal dialog titled by label): the first item takes the focus, submenus open in place, Tab reaches the close and Cancel buttons.'],
      ['2.1.1 Keyboard: the area', 'you', 'The area must take the focus (tabindex="0", or links and buttons inside it), and the same actions should also be reachable without the right click.'],
      [MOTION, 'ok', 'The short opening animation is off with reduced motion and with animation="off".']],
    'info-tip': [[KEY, 'ok', 'A button that opens a small dialog; Escape closes it. With sheet-on-mobile, on phones the text opens in an action sheet (a modal dialog titled by the heading or label); the focus returns to the button.'], [NAME, 'ok', 'aria-expanded and aria-controls on the button.'], [TARGET, 'ok', 'The ? button and the close button react on at least 24 × 24 px.']],
    tooltip: [['1.4.13 Content on hover or focus', 'ok', 'Shown on hover and on keyboard focus; the pointer can move onto it (to read or select its text) and it stays open; Escape closes it, wherever the focus is. Do not put essential information only in a tooltip.'], [NAME, 'ok', 'Linked to its element with aria-description.']],
    tabs: [[KEY, 'ok', 'Arrows (up and down when vertical; mirrored right to left), Home, End; Tab moves into the panel, which takes the focus itself when nothing inside it does.'], [NAME, 'ok', 'tablist, tab and tabpanel with aria-selected and aria-controls.'],
      ['Collapsed tabs', 'ok', 'The fold button is a real button with aria-expanded; collapsed tabs (sub tabs too, drawn as dots) stay reachable with the arrows, keep their names for screen readers and show them in a tooltip on hover and keyboard focus. The folding is not animated with reduced motion.']],
    accordion: [[KEY, 'ok', 'Each header is a button with aria-expanded; the content is a region. ↑ ↓ move between the headers, Home and End go to the first and the last.'], [MOTION, 'ok', 'The open/close animation is off with "Reduce motion" on the device; animation="on" brings it back.']],
    otp: [[LABEL, 'ok', 'The group is named by its label; every box says "Character 2 of 6".'], [KEY, 'ok', 'Typing moves to the next box, Backspace goes back, arrows, Home and End move; pasting fills them all.'], ['1.3.5 Input purpose', 'ok', 'autocomplete="one-time-code": phones offer the code from the SMS.']],
    password: [[LABEL, 'ok', 'A labelled password field with a show/hide button.'], [STATUS, 'ok', 'The strength is announced politely while typing; each rule says whether it is met in words, not only colour.'], ['3.3.1 Error identification', 'ok', 'With min-strength the form explains why it refuses the password.']],
    search: [[NAME, 'ok', 'role="combobox" with a listbox of options and aria-activedescendant.'], [KEY, 'ok', 'Arrows move in the suggestions, Enter chooses or searches, Escape closes.'], ['1.4.1 Use of colour', 'ok', 'Matches are marked with a highlight, the text stays readable.'], ['4.1.3 Status messages', 'ok', 'With multiple, terms are a list; each × is a button named "Remove …"; adding, removing, a repeated term and the limit are announced (aria-live). Backspace in the empty field removes the last term.']],
    'theme-choice': [[KEY, 'ok', 'Menu: the keys of the select (arrows, type-ahead, also on the closed field). Buttons: a radio group with arrows.'], [NAME, 'ok', 'Labelled "Theme", followed by the chosen one; the menu is a listbox with options. With icons-only the names stay for screen readers.']],
    'new-label': [[NAME, 'ok', 'The word is real text (the dot keeps it for screen readers), so it is read with what it marks.'], [MOTION, 'ok', 'Shine and pulse stop with reduced motion.'], ['1.4.1 Use of colour', 'ok', 'The word “New” says it, not only the colour (the dot keeps the word hidden for screen readers).']],
    header: [[NAME, 'ok', 'A banner with a navigation landmark named "Main" (label) and a search landmark; the current link has aria-current="page".'], [KEY, 'ok', 'Menu and search buttons are buttons with aria-expanded; Esc closes the open menu or search and gives the focus back.'], ['2.4.3 Focus order', 'ok', 'Opening the search moves the focus into the field; closing it returns it to the search button.'], ['1.4.10 Reflow', 'ok', 'Too narrow, the links fold into a menu and the search into a button; if the actions still do not fit they wrap onto another row, so the page never scrolls sideways at 320 px.']],
    carousel: [[NAME, 'ok', 'A region named "carousel"; each slide is a group "2 of 5"; the current slide is announced.'], [KEY, 'ok', 'Arrows on the slides; previous/next buttons and dots are buttons.'], ['2.2.2 Pause, stop, hide', 'ok', 'Autoplay stops on hover and focus and is off with reduced motion.']],
    video: [[NAME, 'ok', 'Every control is a labelled button or bar (the seek bar says the time); the ⋯ button opens a group named "More controls" with the ones that did not fit, each with its name. While the video waits for its data a status says "Loading" (role status), with a spinner that follows the reduced-motion setting.'], [KEY, 'ok', 'Tab reaches every control; Space or K plays, ← → move 5 seconds, ↑ ↓ volume, M mute, F full screen, C captions; Escape closes the ⋯ menu.'], ['1.2.2 Captions', 'you', 'Add a <track kind="captions"> for videos with speech.']],
    audio: [[NAME, 'ok', 'A group named by the title; play/pause, back and forward 10 seconds, mute and speed are labelled buttons; the seek bar says the time ("0:12 of 1:30"), the volume bar its level.'], [KEY, 'ok', 'Tab reaches every control; with the focus in the player Space or K plays and pauses, ← → move 5 seconds, ↑ ↓ change the volume, M mutes.'], ['1.2.1 Audio only', 'you', 'Offer a transcript for speech.'], ['1.4.10 Reflow', 'ok', 'In a narrow space the controls that do not fit move into the ⋯ menu instead of being cut off.']],
    menu: [[NAME, 'ok', 'role="menu" (a bar: role="menubar") with menuitems; an item with a submenu has aria-haspopup and aria-expanded; in a rail each item keeps its label as accessible name and tooltip.'], [KEY, 'ok', 'Arrows, Home and End move between items; type-ahead reaches the first item of the level whose name starts with the letters typed; Enter or Space activates; Right (Down in a bar) opens a submenu and enters it; Left or Esc goes back to its item.']],
    'bottom-nav': [[NAME, 'ok', 'A nav landmark with a label; the current destination has aria-current="page". With more than max-items, More is a button with aria-haspopup="dialog" and aria-expanded, and it shows the current destination when that is among the hidden ones.'], [TARGET, 'ok', 'Each destination is at least 48px high.'],
      ['3.2.3 Consistent navigation', 'partial', 'Destinations behind More are out of sight and take one tap more: keep the bar to 3–5 destinations whenever you can.']],
    sortable: [['2.1.1 Keyboard', 'ok', 'Space picks up, arrows move (in a grid, up and down by a row), Space drops, Escape cancels; every step is announced.'], ['2.5.7 Dragging movements', 'ok', 'The keyboard way works without dragging.']],
    dropzone: [[KEY, 'ok', 'A button: Enter or Space opens the file chooser.'], [NAME, 'ok', 'Rejected files are announced with the reason; each file has a labelled remove button.']],
    showcase: [[ALT, 'you', 'Describe the screenshots with desktop-alt and mobile-alt.'], [NAME, 'ok', 'The title is a real h2.']],
    'chart-bar': [[ALT, 'ok', 'role="img" with a summary, and the numbers in a table that screen readers can read.'], ['1.4.1 Use of colour', 'ok', 'With patterns every series has its own texture, also in the legend; without it they differ by colour only (with show-values the numbers are also written).'], ['1.4.13 Content on hover', 'ok', 'The tooltip repeats what the table already says.'], [KEY, 'ok', 'One Tab stop: ← → go along the labels (↑ ↓ when the bars are horizontal), ↑ ↓ between the series at the same label, Home and End to the first and the last; the tooltip and a live region say the value, a ring of the same shape marks it.']],
    'chart-pie': [[ALT, 'ok', 'role="img" with a summary, and the numbers in a table that screen readers can read.'], ['1.4.1 Use of colour', 'ok', 'With patterns every slice has its own texture, also in the legend; without it they differ by colour only (the legend and show-values also write the numbers).'], ['1.4.13 Content on hover', 'ok', 'The tooltip repeats what the table already says.'], [KEY, 'ok', 'One Tab stop: the arrows go round the slices, Home and End to the first and the last; the tooltip and a live region say the value and the percentage, a ring marks the slice.']],
    'chart-radar': [[ALT, 'ok', 'role="img" with a summary, and the numbers in a table that screen readers can read.'], ['1.4.1 Use of colour', 'ok', 'With patterns every series has its own dash and point shape, also in the legend; without it they differ by colour only.'], ['1.4.13 Content on hover', 'ok', 'The tooltip repeats what the table already says.'], [KEY, 'ok', 'One Tab stop: ← → go round the axes, ↑ ↓ between the series on the same axis, Home and End; the tooltip and a live region say the value.'], ['1.4.10 Reflow', 'ok', 'The axis labels are inside the chart box: in a narrow column the whole chart scales down instead of spilling out.']],
    'chart-line': [[ALT, 'ok', 'role="img" with a summary, and the numbers in a table that screen readers can read.'], ['1.4.1 Use of colour', 'ok', 'With patterns every series has its own dash and point shape, also in the legend; without it they differ by colour only.'], ['1.4.13 Content on hover', 'ok', 'The tooltip repeats what the table already says.'], [KEY, 'ok', 'One Tab stop: ← → go along the labels, ↑ ↓ between the series at the same label, Home and End; the tooltip and a live region say the value, a ring marks the point.']],
    'chart-activity': [[ALT, 'ok', 'A summary and a table of the active days for screen readers.'], ['1.4.1 Use of colour', 'partial', 'Intensity is shown by shade; the exact value is in the tooltip and the table.']],
    'language-choice': [[KEY, 'ok', 'Same as the select: arrows, type-ahead (also on the closed field), search box.'], [NAME, 'ok', 'Each option is read by its name; flags are decoration (alt="") and the code is hidden from screen readers.'], ['3.1.2 Language of parts', 'you', 'With native-names, set lang on the page parts written in that language.']],
    'country-choice': [[KEY, 'ok', 'Same as the select; the search also finds ISO codes.'], [NAME, 'ok', 'Options read by name; flags are decoration.']],
    flag: [[ALT, 'ok', 'Hidden from screen readers unless it has a label.']],
    'chart-map': [[ALT, 'ok', 'role="img" with a summary and a table of the values, country by country.'], ['1.4.1 Use of colour', 'partial', 'Values are shown by shade; the numbers are in the tooltip and the table.'], [KEY, 'ok', 'One Tab stop: arrows go to the nearest country (or continent) in that direction, Home and End to the first and the last by name, letters typed quickly to a name; the tooltip and a live region say its value; Enter or Space chooses it (sav-country, sav-continent).']],
    label: [[NAME, 'ok', 'Plain text: screen readers read it as part of the page.'], ['1.4.1 Use of colour', 'ok', 'The text says what it is; the colour only adds to it.']],
    chip: [[KEY, 'ok', 'Each chip is a button: Enter or Space switches it, Delete or Backspace removes a removable one. A group is one Tab stop; ← → (↑ ↓), Home and End move between its chips. In a required group the last selected chip stays on.'], [NAME, 'ok', 'aria-pressed tells whether it is on; the group has role="group" with its label.'], [TARGET, 'ok', 'The × of a removable chip reacts on at least 24 × 24 px.']],
    heading: [[NAME, 'ok', 'A real h1–h6: it appears in the page outline. Keep the levels in order (no jumps from h2 to h4).'], ['1.3.1 Info and relationships', 'ok', 'size changes only the look, level stays what the structure needs.']],
    grid: [['1.3.2 Meaningful sequence', 'you', 'The reading order is the order in the HTML: do not rely on the columns to change the meaning.']],
    table: [[NAME, 'ok', 'Your table stays a real table; sortable headers are buttons with aria-sort.'], [KEY, 'ok', 'Only when the table is wider than its frame, the frame is a named region reached with Tab and scrolled with the arrows; otherwise it is not a stop of the Tab key.'], ['1.3.1 Info and relationships', 'you', 'Use th for headers (and caption when it helps).']],
    image: [[ALT, 'you', 'Write an alt that says what the image shows, or leave it empty when it is only decoration.'], [KEY, 'ok', 'With zoom the image is a button; the enlarged view closes with Escape or a click.']],
    list: [[NAME, 'ok', 'role="list" and "listitem"; rows with href are links, with button are buttons.'], [KEY, 'ok', 'Linked rows are reached with Tab.']],
    breadcrumb: [[NAME, 'ok', 'A nav landmark labelled "Breadcrumb"; the current page has aria-current="page".']],
  };

  /* ---------- measuring */
  function measure(groups) {
    const checks = groups.flatMap((g) => G[g] || []);
    if (!checks.length) return null;
    const out = checks.map(([label, , , min]) => ({ label, min, cells: {} }));
    const box = document.createElement('div');
    box.style.cssText = 'position:absolute;left:-9999px;top:0;width:10px;height:10px';
    const el = document.createElement('span');
    box.append(el); document.body.append(box);
    const read = (expr) => { el.style.color = ''; el.style.color = expr; return rgba(getComputedStyle(el).color); };
    for (const st of Sav.styles) for (const mode of ['light', 'dark']) {
      box.className = `sav-style-soft sav-style-${st} sav-theme-${mode}`;
      checks.forEach(([, fg, layers], i) => {
        let bg = [255, 255, 255, 1];
        for (const l of [...layers].reverse()) bg = over(read(l), bg);
        const r = ratio(over(read(fg), bg), bg);
        out[i].cells[`${st}-${mode}`] = r;
      });
    }
    box.remove();
    return out;
  }

  const ICONS = { ok: 'check', partial: 'alert-triangle', you: 'user' };
  const WORDS = { ok: 'Met', partial: 'Partly', you: 'Your part' };
  function html(id) {
    if (!(id in COLOR) && !NOTES[id]) return '';
    const notes = (NOTES[id] || []).map(([crit, st, text]) => `<li class="a11y-n a11y-${st}"><span class="a11y-st"><sav-icon name="${ICONS[st]}"></sav-icon>${WORDS[st]}</span><span><b>${esc(crit)}</b> — ${esc(text)}</span></li>`).join('');
    return `<h2 id="s-accessibility">Accessibility</h2>
      <p class="muted">Checked against <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">WCAG 2.2</a>, level AA.</p>
      ${COLOR[id]?.length ? `<h3>Colours</h3><div class="a11y-colors" data-a11y="${esc(id)}"><p class="muted small">Measuring…</p></div>` : '<h3>Colours</h3><p class="muted small">Nothing to measure: it takes the colours of the text around it.</p>'}
      ${notes ? `<h3>Keyboard, screen readers and the rest</h3><ul class="a11y-notes">${notes}</ul>` : ''}`;
  }

  function mount(root) {
    const box = root.querySelector('.a11y-colors'); if (!box) return;
    const res = measure(COLOR[box.dataset.a11y]);
    if (!res) { box.innerHTML = ''; return; }
    const fails = res.reduce((n, r) => n + Object.values(r.cells).filter((v) => v < r.min).length, 0);
    const total = res.length * Sav.styles.length * 2;
    const cell = (v, min) => `<span class="a11y-r ${v >= min ? 'pass' : 'fail'}" title="${v.toFixed(2)}:1 (needs ${min}:1)">${v.toFixed(1)}</span>`;
    box.innerHTML = `<p class="a11y-sum ${fails ? 'has-fail' : ''}"><sav-icon name="${fails ? 'alert-triangle' : 'check'}"></sav-icon>
        ${fails ? `${fails} of ${total} combinations below the WCAG AA contrast` : `All ${total} combinations meet the WCAG AA contrast`} — measured now, with the current theme.</p>
      <sav-table hover compact class="a11y-tw" label="Colour contrast by style and mode"><table class="a11y-t"><thead><tr><th>What</th><th>Needs</th>${Sav.styles.map((s) => `<th>${s[0].toUpperCase() + s.slice(1)}<small>light · dark</small></th>`).join('')}</tr></thead><tbody>
      ${res.map((r) => `<tr><td>${esc(r.label)}</td><td>${r.min}:1</td>${Sav.styles.map((s) => `<td>${cell(r.cells[s + '-light'], r.min)}${cell(r.cells[s + '-dark'], r.min)}</td>`).join('')}</tr>`).join('')}
      </tbody></table></sav-table>
      <p class="muted small">Text needs 4.5:1, borders, icons and states 3:1 (WCAG 1.4.3 and 1.4.11). Glass is measured over the plain page colour: over a busy background check it yourself.
        With Windows high contrast (forced colors) the system colours take over: tracks, fills and chosen items keep a line or the highlight colour, focus rings become outlines, and colours that are the content (swatches, chart keys) stay as they are.</p>`;
  }

  window.SavA11y = { html, mount, measure };
})();
