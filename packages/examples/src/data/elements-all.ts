/* =============================================================
   The complete element gallery, section by section: the original
   sets, their "extra" packs and the studio packs merged once, so
   the gallery page and the site-wide search read the same lists.
   ============================================================= */
import { BUTTONS as BUTTONS_BASE, type ButtonItem } from "./buttons";
import { CHECKBOXES as CHECKBOXES_BASE, type CheckboxItem } from "./checkboxes";
import { TOGGLES as TOGGLES_BASE, type ToggleItem } from "./toggles";
import { TOGGLES_EXTRA } from "./toggles-extra";
import { LOADERS as LOADERS_BASE, type LoaderItem } from "./loaders";
import { LOADERS_EXTRA } from "./loaders-extra";
import { RADIOS as RADIOS_BASE, type RadioItem } from "./radios";
import { RADIOS_EXTRA } from "./radios-extra";
import { TOOLTIPS as TOOLTIPS_BASE, type TooltipItem } from "./tooltips";
import { TOOLTIPS_EXTRA } from "./tooltips-extra";
import { INPUTS as INPUTS_BASE, type InputItem } from "./inputs";
import { INPUTS_EXTRA } from "./inputs-extra";
import { CARDS as CARDS_BASE, type CardItem } from "./cards";
import { FORMS as FORMS_BASE } from "./forms";
import { FORMS_EXTRA } from "./forms-extra";
import { PATTERNS as PATTERNS_BASE } from "./patterns";
import { PATTERNS_EXTRA } from "./patterns-extra";
import { KITS as KITS_BASE, type KitItem } from "./kits";
import { KITS_EXTRA } from "./kits-extra";
import { BUTTONS_STUDIO } from "./studio/buttons";
import { CHECKBOXES_STUDIO } from "./studio/checkboxes";
import { TOGGLES_STUDIO } from "./studio/toggles";
import { LOADERS_STUDIO } from "./studio/loaders";
import { RADIOS_STUDIO } from "./studio/radios";
import { TOOLTIPS_STUDIO } from "./studio/tooltips";
import { INPUTS_STUDIO } from "./studio/inputs";
import { CARDS_STUDIO } from "./studio/cards";
import { FORMS_STUDIO } from "./studio/forms";
import { PATTERNS_STUDIO } from "./studio/patterns";
import { KITS_STUDIO } from "./studio/kits";

export const BUTTONS: ButtonItem[] = [...BUTTONS_BASE, ...BUTTONS_STUDIO];
export const CHECKBOXES: CheckboxItem[] = [...CHECKBOXES_BASE, ...CHECKBOXES_STUDIO];
export const TOGGLES: ToggleItem[] = [...TOGGLES_BASE, ...TOGGLES_EXTRA, ...TOGGLES_STUDIO];
export const LOADERS: LoaderItem[] = [...LOADERS_BASE, ...LOADERS_EXTRA, ...LOADERS_STUDIO];
export const RADIOS: RadioItem[] = [...RADIOS_BASE, ...RADIOS_EXTRA, ...RADIOS_STUDIO];
export const TOOLTIPS: TooltipItem[] = [...TOOLTIPS_BASE, ...TOOLTIPS_EXTRA, ...TOOLTIPS_STUDIO];
export const INPUTS: InputItem[] = [...INPUTS_BASE, ...INPUTS_EXTRA, ...INPUTS_STUDIO];
export const CARDS: CardItem[] = [...CARDS_BASE, ...CARDS_STUDIO];
export const FORMS = [...FORMS_BASE, ...FORMS_EXTRA, ...FORMS_STUDIO];
export const PATTERNS = [...PATTERNS_BASE, ...PATTERNS_EXTRA, ...PATTERNS_STUDIO];
export const KITS: KitItem[] = [...KITS_BASE, ...KITS_EXTRA, ...KITS_STUDIO];

export type ElementSummary = { id: string; name: string; tagline?: string; styleKey?: string; hue?: string };

/** Section label (as used in the gallery sidebar and `?category=`) → its elements. */
export const ELEMENT_SECTIONS: { category: string; items: ElementSummary[] }[] = [
  { category: "UI Kits", items: KITS },
  { category: "Buttons", items: BUTTONS },
  { category: "Checkboxes", items: CHECKBOXES },
  { category: "Toggles", items: TOGGLES },
  { category: "Cards", items: CARDS },
  { category: "Loaders", items: LOADERS },
  { category: "Inputs", items: INPUTS },
  { category: "Radio buttons", items: RADIOS },
  { category: "Forms", items: FORMS },
  { category: "Patterns", items: PATTERNS },
  { category: "Tooltips", items: TOOLTIPS },
];
