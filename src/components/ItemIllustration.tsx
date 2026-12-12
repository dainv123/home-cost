import type { ItemId } from "../data/catalog";
import { INSPECT_ICON_ALT } from "../assets/inspect/alts";
import icon1 from "../assets/inspect/1.svg?url";
import icon4 from "../assets/inspect/4.svg?url";
import icon6 from "../assets/inspect/6.svg?url";
import icon8 from "../assets/inspect/8.svg?url";
import icon9 from "../assets/inspect/9.svg?url";
import icon13 from "../assets/inspect/13.svg?url";
import icon14 from "../assets/inspect/14.svg?url";
import icon17 from "../assets/inspect/17.svg?url";
import icon18 from "../assets/inspect/18.svg?url";
import icon19 from "../assets/inspect/19.svg?url";
import icon20 from "../assets/inspect/20.svg?url";
import icon21 from "../assets/inspect/21.svg?url";

/** Assumption: compact original SVG cues (not photos) help buyers recognise what to look for; UX wireframes were text-only. */
const SRC: Record<ItemId, string> = {
  "1": icon1,
  "4": icon4,
  "6": icon6,
  "8": icon8,
  "9": icon9,
  "13": icon13,
  "14": icon14,
  "17": icon17,
  "18": icon18,
  "19": icon19,
  "20": icon20,
  "21": icon21,
};

export function ItemIllustration({ id }: { id: ItemId }) {
  return (
    <img
      className="item-illust"
      src={SRC[id]}
      alt={INSPECT_ICON_ALT[id]}
      width={44}
      height={44}
      loading="lazy"
      decoding="async"
    />
  );
}
