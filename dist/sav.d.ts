/* SavComponents v1.3.23: TypeScript declarations. Generated from dist/sav.js and docs/components.js by tests/types.test.js
   (UPDATE_TYPES=1 sh tools/test.sh types): do not edit by hand. */
export {};

declare global {
  /** More than 2,000 stroked icons that follow the colour and size of the text. About a hundred are built into the library; the others load by themselves the first time they are used. Search them below and click one to copy it. Most icons come from Lucide (ISC licence). */
  interface SavIcon extends HTMLElement {
    /** Accessible name; without it the icon is decorative. */
    label: string | null;
    /** Any name of the list below. */
    name: string | null;
  }
  /** Buttons start an action or navigate. Five semantic colours, five appearances, three sizes; a button with href renders a link. */
  interface SavButton extends HTMLElement {
    /** Visual weight. Default solid. */
    appearance: 'solid' | 'soft' | 'outline' | 'ghost' | 'link' | null;
    /** Rounded ends, icon-only square/circle, full width. */
    block: boolean;
    /** Shows a down chevron (for menus). */
    caret: boolean;
    /** Rounded ends, icon-only square/circle, full width. */
    circle: boolean;
    /** Spinner state and disabled state. */
    disabled: boolean;
    /** Renders a link instead of a button. */
    download: string | null;
    /** Renders a link instead of a button. */
    href: string | null;
    /** An icon before or after the text. Without text the button becomes a square icon button. */
    icon: string | null;
    /** An icon before or after the text. Without text the button becomes a square icon button. */
    iconEnd: string | null;
    /** Accessible name, required for icon-only buttons. */
    label: string | null;
    /** Spinner state and disabled state. */
    loading: boolean;
    /** Behaviour inside a form. */
    name: string | null;
    /** Rounded ends, icon-only square/circle, full width. */
    pill: boolean;
    /** Height and font size. */
    size: 'sm' | 'md' | 'lg' | null;
    /** Rounded ends, icon-only square/circle, full width. */
    square: boolean;
    /** Renders a link instead of a button. */
    target: string | null;
    /** Behaviour inside a form. */
    type: string | null;
    /** Behaviour inside a form. */
    value: string | null;
    /** Colour of the button. */
    variant: 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | null;
  }
  /** Joins buttons together. Works with any appearance and with dropdowns. */
  interface SavButtonGroup extends HTMLElement {
    /** A toolbar (WAI-ARIA): the whole group is one Tab stop, ← → (mirrored right to left), Home and End move between the buttons and skip disabled ones. */
    readonly toolbar: boolean;
  }
  /** Small labels for counts and statuses. */
  interface SavBadge extends HTMLElement {
    appearance: 'solid' | 'soft' | 'outline' | null;
    /** Shape and attention effect. */
    dot: boolean;
    /** Shape and attention effect. */
    pill: boolean;
    /** Shape and attention effect. */
    pulse: boolean;
    variant: 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | null;
  }
  /** Marks something as new: a badge (with sparkles and a passing shine if you like), a diagonal ribbon or a tab in the corner of a card, a pulsing dot, or just the coloured word. It can take care of itself: until hides it after a date, seen-key hides it for good once the person has clicked what it marks. */
  interface SavNewLabel extends HTMLElement {
    /** ribbon and corner sit in the top corner of the parent (give it position: relative). */
    appearance: 'badge' | 'soft' | 'ribbon' | 'corner' | 'dot' | 'text' | null;
    /** Which top corner, for ribbon and corner. */
    placement: 'end' | 'start' | null;
    /** A gloss crosses it now and then (off with reduced motion). */
    shine: boolean;
    /** A sparkles icon before the word. */
    sparkle: boolean;
    variant: 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'protected' | null;
  }
  /** Keywords, filters and choices; removable tags fire an event and remove themselves. */
  interface SavTag extends HTMLElement {
    appearance: 'soft' | 'solid' | null;
    pill: boolean;
    removable: boolean;
    size: 'sm' | 'md' | 'lg' | null;
    /** Default neutral. */
    variant: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | null;
  }
  /** Shows an important message inline. The icon follows the variant. */
  interface SavAlert extends HTMLElement {
    /** Where the buttons of the actions slot go: under the message (default) or beside it, going under it when there is no room. */
    actionsPlacement: 'bottom' | 'end' | null;
    /** Default soft. */
    appearance: 'soft' | 'accent' | 'outline' | 'solid' | null;
    /** Shows a close button. */
    closable: boolean;
    /** Closes itself after this time. */
    duration: number | null;
    /** Bold first line. */
    heading: string | null;
    /** Hides the icon. */
    noicon: boolean;
    /** Colour and icon; protected shows a shield. */
    variant: 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'protected' | null;
    /** close(): Hides the alert. */
    close(): any;
  }
  interface SavToastStack extends HTMLElement {
  }
  /** A surface for grouped content, with optional media, header and footer. */
  interface SavCard extends HTMLElement {
    /** Default outlined. */
    appearance: 'outlined' | 'elevated' | 'flat' | null;
    /** Hover effect and pointer. */
    interactive: boolean;
  }
  /** A picture, initials or an icon for a person. */
  interface SavAvatar extends HTMLElement {
    /** The avatar is a button (for example to open a menu): listen to click. */
    button: boolean;
    /** The avatar is a link (for example to the profile). Hover draws a ring on its own shape, the keyboard the focus ring: no box around it. */
    href: string | null;
    /** Falls back to initials if it fails. */
    image: string | null;
    /** Overrides the computed initials. */
    initials: string | null;
    /** Name: gives the initials and the accessible name. */
    label: string | null;
    /** Tilt is a square leaning 10°, like the logo. */
    shape: 'circle' | 'rounded' | 'square' | 'tilt' | null;
    /** Or --size. */
    size: 'sm' | 'md' | 'lg' | 'xl' | null;
    /** The avatar is a link (for example to the profile). Hover draws a ring on its own shape, the keyboard the focus ring: no box around it. */
    target: string | null;
    variant: 'neutral' | 'primary' | null;
  }
  /** An indeterminate loading indicator. It takes the font size of its parent. Its look follows the style: a ring (square in Sharp, rounded square in Brutal) or, in Tilt, the four leaning tiles of the logo lighting up in turn. */
  interface SavSpinner extends HTMLElement {
    /** current takes the colour of the text around it (the loading button uses it). */
    variant: 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'current' | null;
  }
  /** Show how far a task has gone. */
  interface SavProgressBar extends HTMLElement {
    /** Bar only. */
    indeterminate: boolean;
    label: string | null;
    /** Bar only, default 100. */
    max: number | null;
    /** Bar only. */
    showValue: boolean;
    /** Bar only. */
    striped: boolean;
    /** 0–100 (or 0–max). */
    value: number | null;
    /** primary · … */
    variant: string | null;
  }
  /** Used with sav-progress-bar: Progress. */
  interface SavProgressRing extends HTMLElement {
    /** 0–100 (or 0–max). */
    value: number | null;
    /** primary · … */
    variant: string | null;
  }
  /** Separates content, horizontally or vertically, with an optional label. */
  interface SavDivider extends HTMLElement {
    vertical: boolean;
  }
  /** Placeholders that hold the layout while content loads. */
  interface SavSkeleton extends HTMLElement {
    /** Default sheen. */
    effect: 'sheen' | 'pulse' | 'none' | null;
    shape: 'text' | 'rect' | 'circle' | null;
  }
  /** A text field with label, help text, icons, clear button and password toggle. It takes part in native forms and validation. */
  interface SavInput extends HTMLElement {
    /** Form behaviour. */
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    label: string;
    /** Form behaviour. */
    name: string;
    placeholder: string;
    /** Form behaviour. */
    required: boolean;
    /** text · email · password · number · search · tel · url · date · … */
    type: string;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    value: string;
    /** focus() */
    focus(): any;
    /** blur() */
    blur(): any;
    /** select() */
    select(): any;
    /** checkValidity() */
    checkValidity(): any;
    /** reportValidity() */
    reportValidity(): any;
    /** setCustomValidity(msg) */
    setCustomValidity(msg: any): any;
  }
  /** A number field with a − button on the left and a + on the right. The buttons switch off at the minimum and maximum; hold one to keep counting. After a wrong entry it says why (too small, too large, which steps fit); with limits="always" it also shows the allowed range beforehand. It takes part in native forms and validation. */
  interface SavNumberInput extends HTMLElement {
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    /** Form field name. */
    name: string;
    required: boolean;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** Arrows step by step, PageUp and PageDown by ten steps. */
    value: number;
    /** Colour of the buttons. */
    variant: string | null;
    /** stepUp(n): Change the number by n steps. */
    stepUp(n: any): any;
    /** stepDown(n): Change the number by n steps. */
    stepDown(n: any): any;
    /** focus() */
    focus(): any;
    /** blur() */
    blur(): any;
    /** select() */
    select(): any;
    /** checkValidity() */
    checkValidity(): any;
    /** reportValidity() */
    reportValidity(): any;
    /** setCustomValidity(msg) */
    setCustomValidity(msg: any): any;
  }
  /** A colour field: a swatch, the hex code you can type, and suggested colours. The swatch opens the library’s own colour panel, in the style and theme of the page (saturation and brightness, hue, opacity with alpha, the code, an eyedropper); where the browser cannot offer all of it (Safari, Firefox) the system colour picker opens instead; picker="custom" always uses the panel, picker="native" always the system picker. The value is "#rrggbb" ("#rrggbbaa" with alpha); with clearable it can be empty. compact keeps only the swatch. */
  interface SavColorPicker extends HTMLElement {
    /** An opacity slider in the panel; the value then ends with two more digits when the colour is see-through (#3b82f680). */
    readonly alpha: boolean;
    /** Like any form field. */
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    /** Like any form field. */
    name: string;
    /** Like any form field. */
    required: boolean;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** A colour in hex: #rrggbb or #rgb (with alpha also #rrggbbaa or #rgba). */
    value: string;
    /** open(): Opens or closes the colour panel (with picker="native", open() opens the system picker, and only from a click or a key, as browsers require). */
    open(): any;
    /** close(): Opens or closes the colour panel (with picker="native", open() opens the system picker, and only from a click or a key, as browsers require). */
    close(): any;
    /** focus() */
    focus(): any;
  }
  /** Multi-line text, with an optional counter and automatic height. */
  interface SavTextarea extends HTMLElement {
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    name: string;
    required: boolean;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    value: string;
  }
  /** A select with its own list: search, multiple choice, groups and descriptions. Put normal <option> and <optgroup> elements inside. On phones it can open as a sheet from the bottom, or use the phone’s own picker. */
  interface SavSelect extends HTMLElement {
    /** Form behaviour. */
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    /** With multiple, value is a comma-separated list. */
    label: string;
    /** Choose more than one: the choices show as chips. */
    readonly multiple: boolean;
    /** Form behaviour. */
    name: string;
    readonly open: boolean;
    /** With multiple, value is a comma-separated list. */
    placeholder: string;
    /** Where the list opens, when there is room (default bottom-start). */
    placement: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
    /** Form behaviour. */
    readonly: boolean;
    /** Form behaviour. */
    required: boolean;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** With multiple, value is a comma-separated list. */
    value: string;
    /** show() */
    show(): any;
    /** hide() */
    hide(): any;
    /** focus() */
    focus(): any;
  }
  /** The flag of a country (ISO alpha-2) or of a region (gb-sct, es-ct…), from a set of 270 SVG flags that is versioned on its own like the icons. Decorative unless it has a label. */
  interface SavFlag extends HTMLElement {
  }
  /** Choose a language from a complete list (about 140, already there): flag on the left, ISO 639-3 code on the right, search, one or many. Variants have their own flag (British and American English); several languages can share one (India, Spain, Switzerland). Names are in the page language, or in each language itself. */
  interface SavLanguageChoice extends HTMLElement {
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    /** Like the select. */
    label: string;
    readonly multiple: boolean;
    /** Like the select. */
    name: string;
    readonly open: boolean;
    /** Like the select. */
    placeholder: string;
    /** Where the list opens. */
    placement: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
    readonly: boolean;
    /** Like the select. */
    required: boolean;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** BCP 47 tags (it-IT, en-GB…); a comma-separated list with multiple. */
    value: 'tag' | 'list';
  }
  /** Choose a country from the complete ISO list (249, already there): flag on the left, ISO 3166 code on the right (alpha-3 by default), search by name or code, one or many. Names follow the page language. */
  interface SavCountryChoice extends HTMLElement {
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    /** Like the select. */
    label: string;
    readonly multiple: boolean;
    /** Like the select. */
    name: string;
    readonly open: boolean;
    /** Like the select. */
    placeholder: string;
    /** Where the list opens. */
    placement: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
    readonly: boolean;
    /** Like the select. */
    required: boolean;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** IT, FR…; a comma-separated list with multiple. */
    value: 'alpha-2' | 'list';
  }
  /** Picks a day, a month or a year from a calendar in the language of the page. The value is always ISO (2026-11-16), whatever is shown. Keyboard: arrows, Page Up / Down, Enter. */
  interface SavDatePicker extends HTMLElement {
    /** Form behaviour. */
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    label: string;
    /** What to pick. Values: 2026-11-16, 2026-11, 2026, 2026-11-16T10:30. datetime shows the time (hours and minutes) under the calendar: a day keeps the panel open, Done closes it, Now picks this moment. */
    readonly mode: 'date' | 'month' | 'year' | 'datetime';
    /** Form behaviour. */
    name: string;
    readonly open: boolean;
    placeholder: string;
    /** Where the calendar opens, when there is room. */
    placement: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
    /** Form behaviour. */
    readonly: boolean;
    /** Form behaviour. */
    required: boolean;
    /** mode="datetime": the zone of the time, shown after it; el.timeZone. */
    timeZone: string;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** Same format as the mode (min and max of a datetime limit the days). */
    value: string;
  }
  /** Picks a time from hour and minute columns, in 24 or 12 hours following the language. The value is always 24-hour (18:30). */
  interface SavTimePicker extends HTMLElement {
    /** Form behaviour. */
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    label: string;
    /** Form behaviour. */
    name: string;
    readonly open: boolean;
    placeholder: string;
    /** Where the list opens, when there is room. */
    placement: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
    /** Form behaviour. */
    readonly: boolean;
    /** Form behaviour. */
    required: boolean;
    /** Minutes between choices, default 5. */
    readonly step: number;
    /** The zone of the time, shown after it; default the zone of the device. Read and set with el.timeZone. */
    timeZone: string;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** 24-hour time. */
    value: string;
  }
  /** On/off choices. Checkboxes also support the indeterminate state. */
  interface SavCheckbox extends HTMLElement {
    checked: boolean;
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    indeterminate: boolean;
    name: string;
    required: boolean;
    size: 'sm' | 'md' | 'lg' | null;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** Sent with the form, default "on". */
    value: string;
    /** primary · … */
    variant: string | null;
  }
  /** Used with sav-checkbox: Checkbox & Switch. */
  interface SavSwitch extends HTMLElement {
    checked: boolean;
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    indeterminate: boolean;
    name: string;
    required: boolean;
    size: 'sm' | 'md' | 'lg';
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** Sent with the form, default "on". */
    value: string;
    /** primary · … */
    variant: string;
  }
  /** Used with sav-radio-group: Radio group. */
  interface SavRadio extends HTMLElement {
    checked: boolean;
    disabled: boolean;
    /** How the chosen option looks: fill fills the shape (the default); dot fills it with a small mark inside; ring keeps it light, with a coloured border and a mark in the middle (the clearest difference from a ticked checkbox in the square styles). On the group it reaches every radio; a radio can have its own. */
    mark: 'fill' | 'dot' | 'ring' | null;
    size: 'sm' | 'md' | 'lg' | null;
    /** On the group. */
    value: string | null;
    variant: string | null;
  }
  /** One choice among several, with arrow-key navigation. appearance="buttons" turns it into a segmented control; appearance="cards" into a grid of cards, each with a picture of its own (looks, layouts, templates, plans). */
  interface SavRadioGroup extends HTMLElement {
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    /** On the group. */
    name: string;
    required: boolean;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** On the group. */
    value: string;
  }
  /** A slider for numbers within a range. */
  interface SavRange extends HTMLElement {
    /** Like any form field. */
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    /** Like any form field. */
    name: string;
    /** Like any form field. */
    required: boolean;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    value: number;
    /** primary · … */
    variant: string | null;
  }
  /** A slider with two handles for a span: a start and an end, such as a price band, an age group or a period between two dates. Each handle works with the keyboard like a normal slider. */
  interface SavRangeDual extends HTMLElement {
    disabled: boolean;
    /** The two values. With type="date" they are dates written YYYY-MM-DD. */
    end: string;
    readonly form: HTMLFormElement | null;
    /** Sent with a form as two fields: name-start and name-end. */
    name: string;
    required: boolean;
    /** The two values. With type="date" they are dates written YYYY-MM-DD. */
    start: string;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** Properties: read or set the values (numbers, or YYYY-MM-DD dates). */
    value: any;
    /** primary · … */
    variant: string | null;
    /** focus(): Focuses the first handle. */
    focus(): any;
  }
  /** Stars (or any icon) for ratings. Keyboard: arrows, Home, End. */
  interface SavRating extends HTMLElement {
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    /** Default max 5. */
    max: number | null;
    /** label shows a caption above the stars. */
    name: string;
    readonly: boolean;
    /** A score must be given before the form is sent. */
    required: boolean;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** Default max 5. */
    value: number;
  }
  /** A short hint on hover or focus. It flips when there is no room. */
  interface SavTooltip extends HTMLElement {
    /** Text of the tooltip. */
    content: string | null;
    /** Default 150. */
    delay: number | null;
    disabled: boolean;
    readonly open: boolean;
    /** top · bottom · left · right (+ -start / -end) */
    placement: string | null;
  }
  /** A modal window built on the native <dialog>: focus trap, Esc and click outside to close. With sheet-on-mobile it opens as an action sheet (sav-action-sheet) on phones: handle, drag down to close, title and close button; its buttons go one under the other (try it at phone width). */
  interface SavDialog extends HTMLElement {
    /** Title. */
    label: string;
    /** Shows the dialog. */
    open: boolean;
    /** show() */
    show(): any;
    /** hide() */
    hide(): any;
  }
  /** A panel that slides in from an edge. Same API as the dialog. */
  interface SavDrawer extends HTMLElement {
    /** As in the dialog. */
    label: string;
    /** As in the dialog. */
    open: boolean;
  }
  /** A list of actions that rises from the bottom of the screen, as on phones: a handle to drag it down, a title with a close button (an icon or a word such as Done), the actions, and a tinted footer with Cancel and any buttons of your own. On wide screens it stays at the bottom, as wide as --width: for a menu that opens next to its button there and becomes a sheet only on phones, use the dropdown with sheet-on-mobile; for a window in the middle, the dialog. It can hold any content too, and scrolls inside when it is taller than the screen. pick() and Sav.actionSheet() give back the chosen action. */
  interface SavActionSheet extends HTMLElement {
    /** Dragging the handle up (or tapping it) unfolds it to --max-height; dragging down folds it again. */
    expandable: boolean;
    /** Title (also the name of the sheet and of its list for screen readers). */
    label: string;
    /** Shows the sheet. */
    open: boolean;
    /** auto as tall as its content (default), half of the screen, or as tall as --max-height. Taller content scrolls inside, with the title and the footer staying in place. */
    size: 'auto' | 'half' | 'full' | null;
    readonly value: any;
    /** show() */
    show(): any;
    /** hide() */
    hide(): any;
    /** pick(): Opens it and resolves with the value of the chosen action, or null. */
    pick(): any;
  }
  /** Used with sav-tabs: Tabs. */
  interface SavTab extends HTMLElement {
    /** Tab to open first. */
    active: boolean;
    /** On sav-tab. */
    disabled: boolean;
    /** On sav-tab. */
    icon: string | null;
    /** Where the icon of a tab goes: start (before the text, the default), after (right after the text) or end (at the far end of the tab, with space in between; clearest in vertical tabs). On sav-tabs it applies to every tab; on one sav-tab it applies to that tab only. */
    iconPlacement: 'start' | 'after' | 'end' | null;
    /** On sav-tab. */
    label: string | null;
    /** On sav-tab: sub sits under the tab before it, smaller and indented (two levels; clearest with vertical tabs). */
    level: 'normal' | 'sub' | null;
    /** On sav-tab. */
    name: string | null;
  }
  /** Switch between panels. Each sav-tab is both the button label and its panel. */
  interface SavTabs extends HTMLElement {
    /** Default underline. */
    appearance: 'underline' | 'pills' | 'segmented' | null;
    /** Where the fold button goes: edge (a small handle on the outer border of the rail — right with start, left with end — next to the first tab, the default) or row (a row with text at the bottom of the rail). */
    collapseButton: 'edge' | 'row' | null;
    /** Vertical tabs: only the icons show (or the first letter of a tab without icon); the names become tooltips. Set it to start collapsed; the button changes it. */
    collapsed: boolean;
    /** Text of the fold button. Default "Collapse" and "Expand". */
    collapseLabel: string | null;
    /** Vertical tabs: a button under the tabs folds them to icons only (collapsed) and opens them again (expanded). */
    collapsible: boolean;
    /** Text of the fold button. Default "Collapse" and "Expand". */
    expandLabel: string | null;
    /** Where the icon of a tab goes: start (before the text, the default), after (right after the text) or end (at the far end of the tab, with space in between; clearest in vertical tabs). On sav-tabs it applies to every tab; on one sav-tab it applies to that tab only. */
    iconPlacement: 'start' | 'after' | 'end' | null;
    /** horizontal: a bar above the panels (the default); vertical: a column of tabs beside them. */
    orientation: 'horizontal' | 'vertical' | null;
    placement: string | null;
    /** Vertical tabs: start puts the column on the left (the default), end on the right (the fold handle and the tooltips then sit on its left side). */
    side: 'start' | 'end' | null;
    /** show(nameOrIndex): Opens a tab by its name or position. */
    show(nameOrIndex: any): any;
    /** collapse(): Vertical tabs: only the icons, or icons and names again. */
    collapse(): any;
    /** expand(): Vertical tabs: only the icons, or icons and names again. */
    expand(): any;
  }
  /** Used with sav-accordion: Accordion. */
  interface SavDetails extends HTMLElement {
    appearance: 'boxed' | 'plain' | null;
    /** On sav-details. */
    disabled: boolean;
    /** On sav-details. */
    open: boolean;
    /** On sav-details. */
    summary: string | null;
  }
  /** Expandable sections with a smooth height animation. exclusive keeps only one open. */
  interface SavAccordion extends HTMLElement {
  }
  /** Used with sav-action-sheet: Action sheet. */
  interface SavMenuItem extends HTMLElement {
    /** On sav-menu-item. */
    checked: boolean;
    /** On sav-menu-item. */
    disabled: boolean;
    /** Shows the sheet. */
    open: boolean;
    /** sav-menu-item; open shows its submenu. */
    type: string | null;
    value: any;
    /** sav-menu-item; open shows its submenu. */
    variant: string | null;
  }
  interface SavMenuLabel extends HTMLElement {
  }
  /** A menu that opens from a trigger. Arrow keys, type-ahead, Esc; closes when clicking outside. */
  interface SavDropdown extends HTMLElement {
    disabled: boolean;
    /** Title of the sheet on phones (default: the text of the trigger). */
    label: string | null;
    readonly open: boolean;
    /** bottom-start · bottom-end · top-start · top-end · right-start … */
    placement: string | null;
    /** The checked values (array). */
    value: any;
    /** show() */
    show(): any;
    /** hide() */
    hide(): any;
  }
  /** Your own menu for the right click on an area of the page, instead of the browser’s. It also opens with a long press on phones and tablets, and with the menu key or Shift F10 on the focused area. It opens at the pointer and turns to another corner near the edges of the window; items can hold submenus that fly out to the side. Same items as the dropdown; in text fields the browser’s menu stays, for copy and paste, and an element inside the area that answers the right click itself (preventDefault) keeps it. Opened with the pointer it leaves the focus where it was, so a text field keeps its caret. */
  interface SavContextMenu extends HTMLElement {
    /** The browser’s own menu shows again. */
    disabled: boolean;
    /** The element whose right click opens the menu. Without it, the elements inside with slot="target" are the area. */
    for: string | null;
    /** Name of the menu for screen readers, and title of the sheet on phones. */
    label: string;
    readonly open: boolean;
    placement: string;
    value: any;
    /** show(x, y): show() with a point of the window (clientX, clientY) leaves the focus where it is; without one it opens under the area and the focus moves into the menu, as from the keyboard. */
    show(x: any, y: any): any;
    /** hide(): show() with a point of the window (clientX, clientY) leaves the focus where it is; without one it opens under the area and the focus moves into the menu, as from the keyboard. */
    hide(): any;
  }
  /** A small button (an icon, or an icon with text) that opens a box of information when pressed: for help next to a field, a title or a setting. Unlike the tooltip it opens on click, so it works on phones and can hold links. */
  interface SavInfoTip extends HTMLElement {
    /** The text of the box (or put rich content inside). */
    content: string | null;
    /** Bold first line of the box. */
    heading: string | null;
    /** Default help-circle. */
    icon: string | null;
    /** Text next to the icon. */
    label: string | null;
    readonly open: boolean;
    /** Default top; it flips when there is no room. */
    placement: 'top' | 'bottom' | 'left' | 'right' | null;
    size: 'sm' | 'md' | null;
    variant: 'neutral' | 'primary' | null;
    /** show() */
    show(): any;
    /** hide() */
    hide(): any;
  }
  /** A centred column with a maximum width and side padding: the frame of a page or of a section. It can also be a surface with a background. */
  interface SavContainer extends HTMLElement {
    /** Plain is just a column. */
    appearance: 'plain' | 'surface' | 'muted' | null;
    /** Side padding. */
    padding: 'none' | 'md' | 'lg' | null;
    /** Maximum width: 40, 60 (default), 75, 90rem or none. */
    size: 'sm' | 'md' | 'lg' | 'xl' | 'full' | null;
  }
  /** A short caption that names a section or a category — the small "eyebrow" above a title. Unlike a tag it is not removable and does not filter; unlike a badge it is not a status or a count. */
  interface SavLabel extends HTMLElement {
    /** Default solid. */
    appearance: 'solid' | 'soft' | 'outline' | 'plain' | null;
    variant: 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'protected' | null;
  }
  /** A small choice you can switch on and off — filters, options, interests. In a sav-chip-group the chips become a single or multiple choice. (A tag only labels; a chip is chosen.) */
  interface SavChip extends HTMLElement {
    /** sav-chip. */
    disabled: boolean;
    /** sav-chip: a × that removes it. */
    removable: boolean;
    /** sav-chip: on. */
    selected: boolean;
    /** sav-chip. */
    size: string | null;
    /** sav-chip: its value in a group. */
    value: string | null;
    /** sav-chip. */
    variant: string | null;
  }
  /** Used with sav-chip: Chip. */
  interface SavChipGroup extends HTMLElement {
    /** The text keeps its colour while it reaches 4.5:1 (WCAG AA) on the colour behind it, and turns black or white, whichever is readable, only when it does not: also with your own colours. On unless auto-text="off", which keeps the colours whatever the contrast. A --text-color you set is checked the same way. */
    autoText: boolean;
    /** sav-chip-group: name of the group. */
    label: string | null;
    /** sav-chip-group: more than one at a time. */
    multiple: boolean;
    /** sav-chip-group: one must stay selected (pressing the last selected chip leaves it on). */
    required: boolean;
    value: any;
  }
  /** A real h1–h6 with the look of the style: an optional marker before it (a leaning tile in Tilt), a label above and a subtitle below. */
  interface SavHeading extends HTMLElement {
    /** A small square before the text. */
    marker: boolean;
  }
  /** Puts its children in columns: a fixed number, or as many as fit with a minimum width. On phones fixed columns fall back to one (mobile-columns sets another number). */
  interface SavGrid extends HTMLElement {
  }
  /** Styles the normal table you put inside: borders, stripes and hover from the style, a scroll area on small screens, and sorting by clicking a header. */
  interface SavTable extends HTMLElement {
    /** Less padding. */
    compact: boolean;
    /** Highlights the row under the pointer. */
    hover: boolean;
    /** Click a header to sort (numbers as numbers); data-no-sort on a th skips it, data-value on a td sorts by that value. */
    sortable: boolean;
    striped: boolean;
    /** sort(index): Sorts by a column. */
    sort(index: any): any;
  }
  /** An image with a fixed ratio, the corners of the style (with the tinted plate behind it in Tilt), lazy loading, a caption and an optional zoom. */
  interface SavImage extends HTMLElement {
    /** Opens it large on click. */
    zoom: boolean;
  }
  /** Rows with something at the start (icon, avatar), a title and description, and something at the end. A row with href is a link, with button a button. */
  interface SavList extends HTMLElement {
  }
  /** Used with sav-list: List. */
  interface SavListItem extends HTMLElement {
  }
  /** A one-time code in separate boxes. Choose how many characters and which: numbers only, letters only, letters and numbers, or anything. Pasting a whole code fills every box; phones offer the code from an SMS. */
  interface SavOtp extends HTMLElement {
    /** Like the other fields; required wants every box filled. */
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    /** How many characters (1–12, default 6). */
    readonly length: number;
    /** Like the other fields; required wants every box filled. */
    name: string;
    /** Like the other fields; required wants every box filled. */
    required: boolean;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** Like the other fields; required wants every box filled. */
    value: string;
  }
  /** A password field with a strength meter and a checklist of rules you set: minimum length, upper-case and lower-case letters, numbers, symbols. It can refuse to submit a password that is too weak. */
  interface SavPassword extends HTMLElement {
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    /** Like an input. */
    name: string;
    /** Like an input. */
    required: boolean;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    value: any;
  }
  /** Light, Dark or Auto (follows the system), each with its icon: a menu (the same field and list as the select and the language choice) or buttons. no-auto leaves only Light and Dark. With apply it switches the page by itself. */
  interface SavThemeChoice extends HTMLElement {
    /** With no-auto, “auto” (or no value) shows the mode the system uses right now. */
    value: 'light' | 'dark' | 'auto';
  }
  /** A search field that suggests as you type: highlighted matches, arrows and Enter to choose. Suggestions come from children, or from the page on every "sav-query" (for a server search). With multiple every term becomes a chip inside the field (on comma, semicolon, Enter or Space, as you set); with live it searches while you type instead of only on Enter. */
  interface SavSearch extends HTMLElement {
    /** Like any field. */
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    /** sav-search fires while you type (after min-chars and debounce) and when the field is emptied; off: only on the search keys. */
    live: boolean;
    /** Most terms (default no limit); when reached the field takes no more text and says so. */
    readonly maxTerms: number;
    /** Characters before suggesting, and before the live search (default 1). */
    readonly minChars: number;
    /** Each term becomes a chip inside the field; Backspace in the empty field removes the last one, the × on a chip removes that one. Off: one text, as always. */
    multiple: boolean;
    name: string;
    /** Like any field. */
    required: boolean;
    /** Keys that fire sav-search, separated by spaces (default enter). With multiple, Enter also adds the term first. */
    readonly searchKeys: string;
    /** Keys that turn the text into a chip, separated by spaces: enter, space, tab, comma, semicolon or any character (default ", ; enter space"). Pasted text is split at them too. */
    readonly separators: string;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** The text; with multiple, the terms (a comma-separated list, or a list in JS). */
    value: 'string' | 'list';
    /** search(): Fires sav-search now. */
    search(): any;
  }
  /** A field whose values are chips: type one and press Enter, a comma or a semicolon, or paste a list; × or Backspace removes them. With kind="color" each chip is a colour with its swatch; with kind="number" only numbers go in. The value is the list. */
  interface SavChipInput extends HTMLElement {
    /** Like any field; the form gets one entry per chip. */
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    live: string;
    /** Most chips (default no limit). */
    readonly maxTerms: number;
    /** Characters before the suggestions show (default 1). */
    readonly minChars: number;
    multiple: boolean;
    /** Like any field; the form gets one entry per chip. */
    name: string;
    /** Like any field; the form gets one entry per chip. */
    required: boolean;
    readonly searchKeys: string;
    /** Keys that turn the text into a chip, separated by spaces: enter, comma, semicolon, space, tab or any character (default ", ; enter"). */
    readonly separators: string;
    readonly validationMessage: string;
    readonly validity: ValidityState;
    /** The chips, separated by commas (in JS a list). */
    value: string;
  }
  /** Slides that scroll sideways — only images, or image and text. Arrow buttons, dots, swipe with fingers, drag with the mouse, arrow keys (each can be turned off), more than one slide at a time, loop and an autoplay that stops on hover, on focus and with reduced motion. */
  interface SavCarousel extends HTMLElement {
    /** go(index): Shows a slide. */
    go(index: any): any;
  }
  /** Used with sav-carousel: Carousel. */
  interface SavSlide extends HTMLElement {
  }
  /** A video in a frame with the corners of the style, a fixed ratio and a poster with a big play button, then its own control bar: play, the progress bar and the time, mute and volume, full screen — and on request back and forward 10 seconds, speed, loop, captions and picture in picture. The bar hides while playing; keys: Space, arrows, M, F, C. When the player is small, the controls that do not fit move into a ⋯ menu; controls chooses which ones show, native-controls uses the browser’s bar. */
  interface SavVideo extends HTMLElement {
    /** At the end (without loop) the last frame dims and a big Replay button shows: its text (default "Replay"). */
    readonly replayLabel: string;
    /** play() */
    play(): any;
    /** pause() */
    pause(): any;
  }
  /** A player in the style with the controls of the video player: play/pause, the progress bar and the time, mute and volume — and on request back and forward 10 seconds, speed and loop; title, artist and cover. Keys: Space or K play, ← → 5 seconds, ↑ ↓ volume, M mute. When the player is small, the controls that do not fit move into a ⋯ menu (and in a very small one the cover steps aside); controls chooses which ones show, native-controls uses the browser’s own player. */
  interface SavAudio extends HTMLElement {
    /** play() */
    play(): any;
    /** pause() */
    pause(): any;
  }
  /** A menu that stays on the page, in several kinds: a list (a sidebar, a settings page), a bar across the top whose submenus drop down, and a rail of icons whose labels become tooltips and whose submenus fly out to the side — collapsible folds a list into a rail and back. Any item can hold a submenu; the current item is highlighted the way the style says. Same items as the dropdown, with arrow keys. */
  interface SavMenu extends HTMLElement {
  }
  /** The bar at the bottom of a phone app: 3–5 destinations with icon and label, a badge, the current one marked. With fixed it sticks to the bottom; with mobile-only it hides on wide screens. With more than five, the first four stay and a fifth, More, opens an action sheet with the others. */
  interface SavBottomNav extends HTMLElement {
  }
  /** Used with sav-bottom-nav: Bottom navigation. */
  interface SavBottomNavItem extends HTMLElement {
  }
  /** The top bar of a site or app: logo, links, search and actions (an avatar, buttons). When the header is too narrow for everything — its own width, so it works in any layout — the links fold behind a menu button and the search folds into a button that opens the field across the whole header, with an X to close it. The current link is highlighted like the breadcrumb: a tint, a leaning tile, an underline, an inked block or glass, by style. */
  interface SavHeader extends HTMLElement {
    /** Where the links sit in the free room between logo and actions. */
    align: 'start' | 'center' | 'end' | null;
    /** bar: a surface with a line under it (default); transparent: blurred; floating: a panel with a shadow (leans in Tilt); plain: no background. */
    appearance: 'bar' | 'transparent' | 'floating' | 'plain' | null;
    /** Side of the menu button when narrow. */
    menuButton: 'start' | 'end' | null;
    /** Stays at the top while the page scrolls. */
    sticky: boolean;
  }
  /** Reorder things by dragging them (mouse, touch, pen) — or with the keyboard: Space picks up, arrows move, Space drops, Escape cancels. Any element can be an item. */
  interface SavSortable extends HTMLElement {
  }
  /** An area that accepts things dragged from outside the page: files (upload), or text, links and HTML from other pages and apps — also pasted with Cmd/Ctrl+V. Accepted types, maximum size, one or many, a list of what was dropped. It belongs to forms. */
  interface SavDropzone extends HTMLElement {
    /** It takes no files. */
    disabled: boolean;
    readonly form: HTMLFormElement | null;
    /** What it accepts: files (default), dragged or pasted text and links, or both. */
    readonly kind: 'files' | 'data' | 'any';
    name: string;
    required: boolean;
    readonly validationMessage: string;
    readonly validity: ValidityState;
  }
  /** A section for a product page: screenshots on one side — one or two desktops, one to three phones, or a desktop with phones — and label, title, text and buttons on the other. The buttons here are only examples: on your page they link where you want. */
  interface SavShowcase extends HTMLElement {
  }
  /** Bars, vertical or horizontal, one series or several side by side, or stacked; spacing, values on the bars, a hover tooltip and a hidden table for screen readers. Colours come from --sav-chart-1…8. */
  interface SavChartBar extends HTMLElement {
    /** { labels: [...], series: [{ name, values: [...], color? }] } — or set the .data property. */
    data: string;
  }
  /** A pie or a donut: gaps between slices, percentages, a text in the centre of the donut. */
  interface SavChartPie extends HTMLElement {
    /** { labels: [...], values: [...] } */
    data: string;
  }
  /** A spider web: one axis per label, one shape per series — to compare profiles on several qualities at once. */
  interface SavChartRadar extends HTMLElement {
    /** { labels: [axes], series: [{ name, values }] } */
    data: string;
  }
  /** Values over time as a filled area or a line only: smooth curves, points, stacked areas. */
  interface SavChartLine extends HTMLElement {
    /** { labels: [...], series: [{ name, values }] } */
    data: string;
  }
  /** A calendar heatmap: one column per week, a square per day, darker when the value (1–100) is higher. Good for streaks, contributions, workouts. */
  interface SavChartActivity extends HTMLElement {
    /** { '2026-11-16': 40, … } or [{ date, value }] — values 0–100. */
    data: string;
  }
  /** The world coloured by value (a choropleth), or with some countries highlighted; it can zoom on one or more countries. Countries are named in the page language; a click tells which one. */
  interface SavChartMap extends HTMLElement {
    /** { "IT": 40, "FRA": 12 } — alpha-2 or alpha-3 keys. */
    data: string;
    /** The continent to show: the map frames it and dims the rest of the world (default world). */
    readonly region: 'world' | 'europe' | 'africa' | 'asia' | 'north-america' | 'south-america' | 'oceania' | 'antarctica';
  }
  interface SavBreadcrumbItem extends HTMLElement {
    href: string | null;
  }
  /** Shows where the page sits in the site. The current page (the last item) is highlighted the way the style says: a tint in Soft, a leaning tile in Tilt, an underline in Sharp, an inked block in Brutal, glass in Glass. Long paths can fold the middle behind “…”. */
  interface SavBreadcrumb extends HTMLElement {
  }
  /** Copies text to the clipboard and confirms with a check mark. */
  interface SavCopyButton extends HTMLElement {
    /** Copies the value or text of the element with this id. */
    from: string | null;
    size: 'sm' | 'md' | 'lg' | null;
    /** Text to copy. */
    value: string | null;
  }
  /** A toggle for favourites, likes and bookmarks: a star, a heart or a bookmark that fills with its colour when pressed. */
  interface SavFavouriteButton extends HTMLElement {
    /** No border and no background. */
    appearance: string | null;
    disabled: boolean;
    /** Default star. The filled colour: yellow, red or blue. */
    icon: 'star' | 'heart' | 'bookmark' | null;
    /** On (filled). */
    pressed: boolean;
    size: 'sm' | 'md' | 'lg' | null;
    /** toggle(force?): Turns it on or off, or to the given state. */
    toggle(force?: any): any;
  }
  /** Used with sav-code-block: Code. */
  interface SavCode extends HTMLElement {
    /** Highlighting and the label in the header. */
    language: 'html' | 'css' | 'js' | 'ts' | 'json' | 'php' | 'python' | 'bash' | 'sql' | 'text' | null;
  }
  /** Code with syntax highlighting: a block with its language, optional file name, copy button and line numbers (they are never copied), or a short piece inside a sentence. */
  interface SavCodeBlock extends HTMLElement {
  }
  /** Page numbers for long lists and tables: always the first and the last, the pages around the current one and “…” in between, previous and next. The current page is highlighted like the breadcrumb, by style. Links (href="?page={page}") or buttons that fire sav-page. */
  interface SavPagination extends HTMLElement {
    /** The current page, from 1. */
    page: number;
    /** How many pages; or give total and page-size. */
    readonly pages: number;
    size: 'sm' | 'md' | 'lg' | null;
  }
  /** The steps of a task — sign-up, checkout, a set-up: the done ones with a tick and a coloured line, the current one marked, the next ones waiting. Across or down; with clickable people go back to a step already done. The markers take the shape and lean of the style. */
  interface SavSteps extends HTMLElement {
    /** The step you are on, from 1 (steps before it are done; one past the last means all done). */
    current: number;
    /** next(): One step forward or back. */
    next(): any;
    /** previous(): One step forward or back. */
    previous(): any;
  }
  /** Used with sav-steps: Steps. */
  interface SavStep extends HTMLElement {
  }
  /** The map of a course, as in learning apps and games: levels on a winding line. The ones done are coloured, with a tick or their icon and their stars; the current one breathes and says what to do (Start); the next ones are locked. The nodes take the shape of the style: round, square, a leaning tile in Tilt. A heading, a divider or a card inside starts a new stretch, across the whole width. */
  interface SavLevelPath extends HTMLElement {
    /** The level the learner is on, from 1: the ones before it are done, the ones after it locked. One past the last: all done. */
    current: number;
  }
  /** Used with sav-level-path: Level path. */
  interface SavLevel extends HTMLElement {
  }
  /** A number that matters, for dashboards: its name, the value, how it changed — green when it goes the good way, red when not (invert for numbers that should go down) — a caption and a small trend line. */
  interface SavStat extends HTMLElement {
  }
  /** What to show when there is nothing yet — no results, an empty inbox, a new project: a drawing made of the icon on leaning tiles (they lean the way the style does), a heading, a line of text and what to do next. */
  interface SavEmptyState extends HTMLElement {
  }
  /** A panel next to a button with anything inside — text, a small form, a list. A click on the trigger opens it, Esc or a click outside closes it, and the focus goes into the panel and back. Bigger than a tooltip or an info tip, lighter than a dialog; it leans in Tilt and turns to glass in Glass. */
  interface SavPopover extends HTMLElement {
    /** true while it is open. */
    readonly open: boolean;
    /** Where the panel opens (it flips when there is no room). Default bottom-start. */
    placement: 'bottom-start' | 'bottom' | 'bottom-end' | 'top-start' | 'top' | 'top-end' | 'left' | 'right' | 'right-start' | null;
    /** On phones the content opens in an action sheet (sav-action-sheet), titled by the heading or the label. */
    sheetOnMobile: boolean;
    /** show() */
    show(): any;
    /** hide() */
    hide(): any;
  }
  /** Things that happened, in order: an order on its way, the history of a document, the steps of a project. Each item has a time, a heading and any content, on a line with a dot or an icon — coloured with a variant; the dots take the shape of the style. */
  interface SavTimeline extends HTMLElement {
  }
  /** Used with sav-timeline: Timeline. */
  interface SavTimelineItem extends HTMLElement {
  }
  /** Items inside items that open and close — folders and files, sections and pages. The arrow keys move, → opens or goes in, ← closes or goes to the parent, Enter chooses. The chosen item is highlighted like the current page of the breadcrumb. */
  interface SavTree extends HTMLElement {
  }
  /** Used with sav-tree: Tree. */
  interface SavTreeItem extends HTMLElement {
    readonly value: any;
  }
  /** A search box over the page with everything you can do or open: type a few letters, move with the arrows, Enter. It opens with a shortcut from anywhere (⌘K on a Mac, Ctrl+K elsewhere), groups commands, shows their icons and shortcuts and highlights what matches. */
  interface SavCommand extends HTMLElement {
    readonly open: boolean;
    /** show() */
    show(): any;
    /** hide() */
    hide(): any;
  }
  /** Keys to press, drawn as keycaps that follow the style: mod+K shows ⌘ K on a Mac and Ctrl K elsewhere; several shortcuts with commas, or “then” for one after the other. Screen readers hear “Control + K”. */
  interface SavKbd extends HTMLElement {
    size: 'sm' | 'md' | 'lg' | null;
  }
  /** A zoom control: “−”, the percentage, “+”. A click on the percentage goes back to 100%. With for it zooms an element of the page by itself; otherwise listen to change. */
  interface SavZoom extends HTMLElement {
    /** The lowest and highest zoom (default 25 and 200). */
    readonly max: number;
    /** The lowest and highest zoom (default 25 and 200). */
    readonly min: number;
    /** How much “−” and “+” change it; the value lands on its multiples (default 10). */
    readonly step: number;
    /** The zoom in % (default 100). */
    value: number;
    /** stepBy(1 | -1): One step up or down; back to 100%. */
    stepBy(...args: any[]): any;
    /** reset(): One step up or down; back to 100%. */
    reset(): any;
  }
  /** A moment written the way people say it — “3 minutes ago”, “yesterday”, “in 2 weeks” — in the page language, and kept up to date while the page is open; the full date shows on hover. Or the date itself with format. */
  interface SavRelativeTime extends HTMLElement {
  }
  /** Loads more as you reach the end of a list. When the end comes near it fires sav-load; you add the items and call done() — or done(false) when there is nothing more, or fail() on an error. Meanwhile a spinner (the style’s own), at the end a line, on an error “Try again”. It watches the page, or itself when it scrolls; mode="button" waits for a “Load more” button instead. */
  interface SavInfiniteScroll extends HTMLElement {
    /** done(more = true): The items are in; false when there is nothing more. */
    done(...args: any[]): any;
    /** fail(): Loading failed: shows “Try again”. */
    fail(): any;
    /** reset(): Starts again from page 0 (a new search). */
    reset(): any;
    /** load(): Loads the next page now. */
    load(): any;
  }

  interface HTMLElementTagNameMap {
    'sav-icon': SavIcon;
    'sav-button': SavButton;
    'sav-button-group': SavButtonGroup;
    'sav-badge': SavBadge;
    'sav-new-label': SavNewLabel;
    'sav-tag': SavTag;
    'sav-alert': SavAlert;
    'sav-toast-stack': SavToastStack;
    'sav-card': SavCard;
    'sav-avatar': SavAvatar;
    'sav-spinner': SavSpinner;
    'sav-progress-bar': SavProgressBar;
    'sav-progress-ring': SavProgressRing;
    'sav-divider': SavDivider;
    'sav-skeleton': SavSkeleton;
    'sav-input': SavInput;
    'sav-number-input': SavNumberInput;
    'sav-color-picker': SavColorPicker;
    'sav-textarea': SavTextarea;
    'sav-select': SavSelect;
    'sav-flag': SavFlag;
    'sav-language-choice': SavLanguageChoice;
    'sav-country-choice': SavCountryChoice;
    'sav-date-picker': SavDatePicker;
    'sav-time-picker': SavTimePicker;
    'sav-checkbox': SavCheckbox;
    'sav-switch': SavSwitch;
    'sav-radio': SavRadio;
    'sav-radio-group': SavRadioGroup;
    'sav-range': SavRange;
    'sav-range-dual': SavRangeDual;
    'sav-rating': SavRating;
    'sav-tooltip': SavTooltip;
    'sav-dialog': SavDialog;
    'sav-drawer': SavDrawer;
    'sav-action-sheet': SavActionSheet;
    'sav-tab': SavTab;
    'sav-tabs': SavTabs;
    'sav-details': SavDetails;
    'sav-accordion': SavAccordion;
    'sav-menu-item': SavMenuItem;
    'sav-menu-label': SavMenuLabel;
    'sav-dropdown': SavDropdown;
    'sav-context-menu': SavContextMenu;
    'sav-info-tip': SavInfoTip;
    'sav-container': SavContainer;
    'sav-label': SavLabel;
    'sav-chip': SavChip;
    'sav-chip-group': SavChipGroup;
    'sav-heading': SavHeading;
    'sav-grid': SavGrid;
    'sav-table': SavTable;
    'sav-image': SavImage;
    'sav-list': SavList;
    'sav-list-item': SavListItem;
    'sav-otp': SavOtp;
    'sav-password': SavPassword;
    'sav-theme-choice': SavThemeChoice;
    'sav-search': SavSearch;
    'sav-chip-input': SavChipInput;
    'sav-carousel': SavCarousel;
    'sav-slide': SavSlide;
    'sav-video': SavVideo;
    'sav-audio': SavAudio;
    'sav-menu': SavMenu;
    'sav-bottom-nav': SavBottomNav;
    'sav-bottom-nav-item': SavBottomNavItem;
    'sav-header': SavHeader;
    'sav-sortable': SavSortable;
    'sav-dropzone': SavDropzone;
    'sav-showcase': SavShowcase;
    'sav-chart-bar': SavChartBar;
    'sav-chart-pie': SavChartPie;
    'sav-chart-radar': SavChartRadar;
    'sav-chart-line': SavChartLine;
    'sav-chart-activity': SavChartActivity;
    'sav-chart-map': SavChartMap;
    'sav-breadcrumb-item': SavBreadcrumbItem;
    'sav-breadcrumb': SavBreadcrumb;
    'sav-copy-button': SavCopyButton;
    'sav-favourite-button': SavFavouriteButton;
    'sav-code': SavCode;
    'sav-code-block': SavCodeBlock;
    'sav-pagination': SavPagination;
    'sav-steps': SavSteps;
    'sav-step': SavStep;
    'sav-level-path': SavLevelPath;
    'sav-level': SavLevel;
    'sav-stat': SavStat;
    'sav-empty-state': SavEmptyState;
    'sav-popover': SavPopover;
    'sav-timeline': SavTimeline;
    'sav-timeline-item': SavTimelineItem;
    'sav-tree': SavTree;
    'sav-tree-item': SavTreeItem;
    'sav-command': SavCommand;
    'sav-kbd': SavKbd;
    'sav-zoom': SavZoom;
    'sav-relative-time': SavRelativeTime;
    'sav-infinite-scroll': SavInfiniteScroll;
  }

  /** The library: window.Sav */
  interface SavGlobal {
    version: string;
    strings: Record<string, any>;
    addStrings: (...args: any[]) => any;
    icons: Record<string, any>;
    /** Sav.registerIcon(name, svgInner): Adds an icon drawn on a 24×24 grid. */
    registerIcon: (...args: any[]) => any;
    tiltWatch: (...args: any[]) => any;
    /** Sav.iconsVersion: The version of the icon set this library uses. Icon sets are versioned on their own, so library updates do not copy them. */
    iconsVersion: string;
    /** Sav.iconBase: Where the extra icons are loaded from. Default: the shared icon set of the site that serves sav.js, /icons// (savcomponents.com for a copy hosted elsewhere). Also settable with data-icon-base on the script tag. */
    iconBase: string;
    loadIcon: (...args: any[]) => any;
    /** Sav.toast(message, options): Shows a toast and returns its sav-alert. */
    toast: (...args: any[]) => any;
    flagsVersion: string;
    mapsVersion: string;
    flagBase: string;
    mapBase: string;
    countries: string[];
    languages: string[];
    /** Sav.actionSheet({ label, items }): Makes a sheet from a list (label, value, icon, variant, disabled; '-' is a divider, { heading } a small heading), opens it, resolves with the choice and removes it. Takes the attributes too: cancelLabel, noCancel, closeStyle, size… */
    actionSheet: (...args: any[]) => any;
    /** Sav.highlight(code, language): Highlighted HTML of any text. */
    highlight: (...args: any[]) => any;
    setTheme: (...args: any[]) => any;
    styles: string[];
    setStyle: (...args: any[]) => any;
    setMode: (...args: any[]) => any;
    getMode: (...args: any[]) => any;
  }
  var Sav: SavGlobal;
}
