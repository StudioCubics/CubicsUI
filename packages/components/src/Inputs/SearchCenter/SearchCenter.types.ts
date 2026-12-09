import type { KeyboardInput } from "@cubicsui/types";
import type {
  ChangeEvent,
  FocusEvent,
  MouseEvent,
  ReactNode,
  RefObject,
} from "react";
import type {
  CardContentProps,
  CardProps,
} from "../../Display/Card/Card.types";
import type { ListProps } from "../../Display/List/List.types";
import type { SearchHitExpandableProps } from "../../Display/SearchHit/SearchHit.types";
import type { DialogProps } from "../../Layout/Dialog/Dialog.types";
import type { PageHeaderProps } from "../../Typography/PageHeader/PageHeader.types";
import type { VoidTextProps } from "../../Typography/VoidText/VoidText.types";
import type { CloseButtonProps } from "../CloseButton/CloseButton.types";
import type { PressableProps } from "../Pressable/Pressable.types";
import type { TextInputProps } from "../TextInput/TextInput.types";

/**
 * Props for the <SearchCenter/> component
 * @template T - the type of object the hit is
 * @template H - the type of href
 */
export type SearchCenterProps<
  T extends object = object,
  H extends string = string,
> = Omit<TextInputProps, "type" | "slotProps"> &
  Pick<
    SearchHitExpandableProps<T, H>,
    "ImgComponent" | "LinkComponent" | "renderHit" | "expandableHits"
  > & {
    /** The node that triggers the dialog, it is wrapped in a `<Pressable/>` so anything can be passed and will act like a button */
    trigger: ReactNode;
    /** When the search results are still pending a spinner will show up instead of the hits */
    loading?: boolean;
    /** Query result hits */
    hits: T[];
    /** Shown when the query is empty (e.g. suggestions, recent searches) */
    contentIdle?: ReactNode;
    /** Shown when a query returned no hits. Receives the current query */
    contentEmpty?: ReactNode | ((query: string) => ReactNode);
    /** Triggers when the dialog opens */
    onDialogOpen?: () => void;
    /** Triggers when the dialog closes */
    onDialogClose?: () => void;
    /** Called with the clicked hit's href after the dialog has closed.
     * Replace to use client routing, e.g. `(href) => router.push(href)`.
     * Note: client routing skips native `:~:text=` highlighting.
     * @default (href) => window.location.assign(href) */
    onNavigate?: (href: string) => void;
    /** KeyboardInput to be used for opening the Dialog */
    shortcutKey?: KeyboardInput;
    /** Props of the different slot {@link SearchCenterSlotProps} */
    slotProps?: SearchCenterSlotProps;
  };

export type SearchCenterSlotProps = TextInputProps["slotProps"] & {
  /** The pressable components props */
  trigger?: PressableProps;
  /** The props of `<Dialog/>` containing the dialogCard */
  dialog?: DialogProps;
  /** The props of `<Card/`> containing the the dialogCardHeader and dialogCardContent */
  dialogCard?: CardProps;
  /** The props of `<CardHeader/`> containing the the main input and error */
  dialogCardHeader?: PageHeaderProps;
  /** The props of `<CloseButton/`> which is used to close the dialog */
  closeButton?: CloseButtonProps;
  /** The props of `<CardContent/`> containing the the main input and error */
  dialogCardContent?: CardContentProps;
  /** The props of `<VoidText/>` that renders by default if `contentEmpty` is not passed a value  */
  contentEmpty?: VoidTextProps;
  /** The props of `<List/>` containing the hits */
  hitList?: ListProps;
  /** The props of `<SearchHitExpandable/>` containing a single hit */
  hit?: SearchHitExpandableProps;
};
export interface UseSearchCenterReturn {
  open: boolean;
  query: string;
  noHits: boolean;
  listRef: RefObject<HTMLUListElement | null>;
  activeIndex: number;
  handleDialogOpen: () => void;
  handleDialogClose: () => void;
  handleInternalQuery: (e: ChangeEvent<HTMLInputElement>) => void;
  handleInputBlur: (e: FocusEvent<HTMLInputElement>) => void;
  handleHitClick: (e: MouseEvent<HTMLElement>) => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}
