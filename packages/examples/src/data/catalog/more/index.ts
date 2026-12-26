import type { CatalogVariant } from "../types";
import { MORE_1 } from "./chunk-1";
import { MORE_2 } from "./chunk-2";
import { MORE_3 } from "./chunk-3";
import { MORE_4 } from "./chunk-4";
import { MORE_5 } from "./chunk-5";
import { MORE_6 } from "./chunk-6";
import { MORE_7 } from "./chunk-7";
import { MORE_8 } from "./chunk-8";
import { MORE_9 } from "./chunk-9";

/* Extra variants keyed by entry slug; merged onto entries in ../index.ts with isNew set. */
export const MORE_CHUNKS: Record<string, CatalogVariant[]>[] = [MORE_1, MORE_2, MORE_3, MORE_4, MORE_5, MORE_6, MORE_7, MORE_8, MORE_9];

export const MORE_VARIANTS: Record<string, CatalogVariant[]> = Object.assign({}, ...MORE_CHUNKS);
