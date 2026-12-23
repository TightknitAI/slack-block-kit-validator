/* eslint-disable */
// AUTO-GENERATED FILE — DO NOT EDIT BY HAND.
// Regenerate with: pnpm run generate:types
// Source: src/slack-block-kit.schema.json

/**
 * JSON Schema (draft 2020-12) for Slack Block Kit payloads. Validates a top-level array of blocks. Individual block, element, and composition object schemas are exposed via $defs for re-use. Compiled from https://docs.slack.dev/reference/block-kit (fetched 2026-04-16). Surface restrictions (messages vs modals vs home) and payload-level rules (e.g. cumulative 12k char markdown limit, single-table-per-message, max two data-visualization blocks per message) are documented in $defs descriptions but not enforced at the per-block level.
 */
export type SlackBlockKitPayload = [Block, ...Block[]] | ModalView | HomeView;
/**
 * Discriminated union of every Block Kit block type.
 */
export type Block =
  | ActionsBlock
  | AlertBlock
  | AuthProviderBlock
  | CardBlock
  | CarouselBlock
  | ContainerBlock
  | ContextActionsBlock
  | ContextBlock
  | DataTableBlock
  | DataVisualizationBlock
  | DividerBlock
  | FileBlock
  | HeaderBlock
  | ImageBlock
  | InputBlock
  | LayoutBlock
  | MarkdownBlock
  | PlanBlock
  | QuestionBlock
  | RichTextBlock
  | SectionBlock
  | TableBlock
  | TaskCardBlock
  | VideoBlock;
/**
 * Elements allowed inside an actions block.
 */
export type ActionsBlockElement =
  | ButtonElement
  | CheckboxesElement
  | DatepickerElement
  | DatetimepickerElement
  | TimepickerElement
  | OverflowElement
  | RadioButtonsElement
  | StaticSelectElement
  | ExternalSelectElement
  | UsersSelectElement
  | ConversationsSelectElement
  | ChannelsSelectElement
  | MultiStaticSelectElement
  | MultiExternalSelectElement
  | MultiUsersSelectElement
  | MultiConversationsSelectElement
  | MultiChannelsSelectElement
  | WorkflowButtonElement;
/**
 * An identifier for the interactive element. Should be unique among all action_ids used in a single view/message.
 */
export type ActionId = string;
export type StaticSelectElement = {
  type: "static_select";
  action_id?: ActionId;
  /**
   * @minItems 1
   * @maxItems 100
   */
  options?: [OptionObjectPlainText, ...OptionObjectPlainText[]];
  /**
   * @minItems 1
   * @maxItems 100
   */
  option_groups?: [OptionGroupObject, ...OptionGroupObject[]];
  initial_option?: OptionObjectPlainText;
  confirm?: ConfirmObject;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
  show_search_input?: boolean;
} & StaticSelectElement1 & {
    type: "static_select";
    action_id?: ActionId;
    /**
     * @minItems 1
     * @maxItems 100
     */
    options?: [OptionObjectPlainText, ...OptionObjectPlainText[]];
    /**
     * @minItems 1
     * @maxItems 100
     */
    option_groups?: [OptionGroupObject, ...OptionGroupObject[]];
    initial_option?: OptionObjectPlainText;
    confirm?: ConfirmObject;
    focus_on_load?: boolean;
    placeholder?: PlaceholderObject;
    show_search_input?: boolean;
  } & StaticSelectElement1 & {
    type: "static_select";
    action_id?: ActionId;
    /**
     * @minItems 1
     * @maxItems 100
     */
    options?: [OptionObjectPlainText, ...OptionObjectPlainText[]];
    /**
     * @minItems 1
     * @maxItems 100
     */
    option_groups?: [OptionGroupObject, ...OptionGroupObject[]];
    initial_option?: OptionObjectPlainText;
    confirm?: ConfirmObject;
    focus_on_load?: boolean;
    placeholder?: PlaceholderObject;
    show_search_input?: boolean;
  } & StaticSelectElement1;
export type StaticSelectElement1 =
  | {
      [k: string]: unknown | undefined;
    }
  | {
      [k: string]: unknown | undefined;
    };
export type MultiStaticSelectElement = {
  type: "multi_static_select";
  action_id?: ActionId;
  /**
   * @minItems 1
   * @maxItems 100
   */
  options?: [OptionObjectPlainText, ...OptionObjectPlainText[]];
  /**
   * @minItems 1
   * @maxItems 100
   */
  option_groups?: [OptionGroupObject, ...OptionGroupObject[]];
  /**
   * @minItems 1
   */
  initial_options?: [OptionObjectPlainText, ...OptionObjectPlainText[]];
  confirm?: ConfirmObject;
  max_selected_items?: number;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
} & MultiStaticSelectElement1 & {
    type: "multi_static_select";
    action_id?: ActionId;
    /**
     * @minItems 1
     * @maxItems 100
     */
    options?: [OptionObjectPlainText, ...OptionObjectPlainText[]];
    /**
     * @minItems 1
     * @maxItems 100
     */
    option_groups?: [OptionGroupObject, ...OptionGroupObject[]];
    /**
     * @minItems 1
     */
    initial_options?: [OptionObjectPlainText, ...OptionObjectPlainText[]];
    confirm?: ConfirmObject;
    max_selected_items?: number;
    focus_on_load?: boolean;
    placeholder?: PlaceholderObject;
  } & MultiStaticSelectElement1 & {
    type: "multi_static_select";
    action_id?: ActionId;
    /**
     * @minItems 1
     * @maxItems 100
     */
    options?: [OptionObjectPlainText, ...OptionObjectPlainText[]];
    /**
     * @minItems 1
     * @maxItems 100
     */
    option_groups?: [OptionGroupObject, ...OptionGroupObject[]];
    /**
     * @minItems 1
     */
    initial_options?: [OptionObjectPlainText, ...OptionObjectPlainText[]];
    confirm?: ConfirmObject;
    max_selected_items?: number;
    focus_on_load?: boolean;
    placeholder?: PlaceholderObject;
  } & MultiStaticSelectElement1;
export type MultiStaticSelectElement1 =
  | {
      [k: string]: unknown | undefined;
    }
  | {
      [k: string]: unknown | undefined;
    };
/**
 * A unique identifier for a block. Should be unique within a single message or view.
 */
export type BlockId = string;
/**
 * A text object — either plain_text or mrkdwn.
 */
export type TextObject = PlainTextObject | MrkdwnTextObject;
/**
 * A stable block a client that doesn't support a newer block renders in its place. Slack allows only context, divider, header, image, rich_text, section, table and video here (https://docs.slack.dev/reference/block-kit/blocks/layout-block#fallback).
 */
export type FallbackBlock =
  | ContextBlock
  | DividerBlock
  | HeaderBlock
  | ImageBlock
  | RichTextBlock
  | SectionBlock
  | TableBlock
  | VideoBlock;
/**
 * Elements allowed inside a context block.
 */
export type ContextBlockElement = ImageElement | TextObject;
/**
 * Must be used inside a section or context block. Either image_url or slack_file is required.
 */
export type ImageElement = {
  type: "image";
  alt_text: string;
  image_url?: string;
  slack_file?: SlackFileObject;
} & ImageElement1 & {
    type: "image";
    alt_text: string;
    image_url?: string;
    slack_file?: SlackFileObject;
  } & ImageElement1 & {
    type: "image";
    alt_text: string;
    image_url?: string;
    slack_file?: SlackFileObject;
  } & ImageElement1 & {
    type: "image";
    alt_text: string;
    image_url?: string;
    slack_file?: SlackFileObject;
  } & ImageElement1 & {
    type: "image";
    alt_text: string;
    image_url?: string;
    slack_file?: SlackFileObject;
  } & ImageElement1;
/**
 * Reference to a Slack file. Exactly one of url or id must be provided. Supported file types: png, jpg, jpeg, gif.
 */
export type SlackFileObject = {
  url?: string;
  id?: string;
} & SlackFileObject1 & {
    url?: string;
    id?: string;
  } & SlackFileObject1;
export type SlackFileObject1 =
  | {
      [k: string]: unknown | undefined;
    }
  | {
      [k: string]: unknown | undefined;
    };
export type ImageElement1 =
  | {
      [k: string]: unknown | undefined;
    }
  | {
      [k: string]: unknown | undefined;
    };
/**
 * Either image_url or slack_file is required (not both).
 */
export type ImageBlock = {
  type: "image";
  alt_text: string;
  image_url?: string;
  slack_file?: SlackFileObject;
  title?: PlainTextObject;
  block_id?: BlockId;
} & ImageBlock1 & {
    type: "image";
    alt_text: string;
    image_url?: string;
    slack_file?: SlackFileObject;
    title?: PlainTextObject;
    block_id?: BlockId;
  } & ImageBlock1 & {
    type: "image";
    alt_text: string;
    image_url?: string;
    slack_file?: SlackFileObject;
    title?: PlainTextObject;
    block_id?: BlockId;
  } & ImageBlock1 & {
    type: "image";
    alt_text: string;
    image_url?: string;
    slack_file?: SlackFileObject;
    title?: PlainTextObject;
    block_id?: BlockId;
  } & ImageBlock1;
export type ImageBlock1 =
  | {
      [k: string]: unknown | undefined;
    }
  | {
      [k: string]: unknown | undefined;
    };
/**
 * Any of the 4 rich-text container kinds usable inside a rich_text block's elements array.
 */
export type RichTextContainerElement =
  | RichTextSectionElement
  | RichTextListElement
  | RichTextPreformattedElement
  | RichTextQuoteElement;
/**
 * Any of the 19 rich-text leaf element kinds.
 */
export type RichTextLeaf =
  | RichTextTextLeaf
  | RichTextLinkLeaf
  | RichTextUserLeaf
  | RichTextUsergroupLeaf
  | RichTextTeamLeaf
  | RichTextChannelLeaf
  | RichTextEmojiLeaf
  | RichTextBroadcastLeaf
  | RichTextColorLeaf
  | RichTextDateLeaf
  | RichTextMessageMentionLeaf
  | RichTextWorkflowMentionLeaf
  | RichTextCanvasLeaf
  | RichTextFileLeaf
  | RichTextAttachmentMentionLeaf
  | RichTextTagLeaf
  | RichTextCitationLeaf
  | RichTextListRecordLeaf
  | RichTextSalesforceDataFieldLeaf;
/**
 * Source details for a citation, selected by citation_type.
 */
export type RichTextCitationDetails =
  | {
      citation_type: "file";
      file_id?: string;
      descriptor?: string;
    }
  | {
      citation_type: "external";
      app_name?: string;
      app_icon_url?: string;
    }
  | {
      citation_type: "web";
      display_name?: string;
      title?: string;
      snippet?: string;
    }
  | {
      citation_type: "message";
      channel?: string;
      message_ts?: string;
    }
  | {
      citation_type: "memory";
      memory_id?: string;
    };
/**
 * Must have text or fields (or both).
 */
export type SectionBlock = SectionBlock1 & {
  type: "section";
  text?: TextObject;
  block_id?: BlockId;
  /**
   * @minItems 1
   * @maxItems 10
   */
  fields?:
    | [TextObject]
    | [TextObject, TextObject]
    | [TextObject, TextObject, TextObject]
    | [TextObject, TextObject, TextObject, TextObject]
    | [TextObject, TextObject, TextObject, TextObject, TextObject]
    | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
    | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
    | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
    | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
    | [
        TextObject,
        TextObject,
        TextObject,
        TextObject,
        TextObject,
        TextObject,
        TextObject,
        TextObject,
        TextObject,
        TextObject,
      ];
  accessory?: SectionAccessoryElement;
  expand?: boolean;
} & SectionBlock1 & {
    type: "section";
    text?: TextObject;
    block_id?: BlockId;
    /**
     * @minItems 1
     * @maxItems 10
     */
    fields?:
      | [TextObject]
      | [TextObject, TextObject]
      | [TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
      | [
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
        ];
    accessory?: SectionAccessoryElement;
    expand?: boolean;
  } & SectionBlock1 & {
    type: "section";
    text?: TextObject;
    block_id?: BlockId;
    /**
     * @minItems 1
     * @maxItems 10
     */
    fields?:
      | [TextObject]
      | [TextObject, TextObject]
      | [TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
      | [
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
        ];
    accessory?: SectionAccessoryElement;
    expand?: boolean;
  } & SectionBlock1 & {
    type: "section";
    text?: TextObject;
    block_id?: BlockId;
    /**
     * @minItems 1
     * @maxItems 10
     */
    fields?:
      | [TextObject]
      | [TextObject, TextObject]
      | [TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
      | [TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject, TextObject]
      | [
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
          TextObject,
        ];
    accessory?: SectionAccessoryElement;
    expand?: boolean;
  };
export type SectionBlock1 =
  | {
      [k: string]: unknown | undefined;
    }
  | {
      [k: string]: unknown | undefined;
    };
/**
 * Elements that may appear as the accessory of a section block. datetimepicker is intentionally excluded — docs say it 'must be used inside the actions block or input block'.
 */
export type SectionAccessoryElement =
  | ButtonElement
  | CheckboxesElement
  | DatepickerElement
  | TimepickerElement
  | ImageElement
  | OverflowElement
  | RadioButtonsElement
  | StaticSelectElement
  | ExternalSelectElement
  | UsersSelectElement
  | ConversationsSelectElement
  | ChannelsSelectElement
  | MultiStaticSelectElement
  | MultiExternalSelectElement
  | MultiUsersSelectElement
  | MultiConversationsSelectElement
  | MultiChannelsSelectElement
  | WorkflowButtonElement;
/**
 * A cell inside a table_block row. One of raw_text, raw_number or rich_text.
 */
export type TableCell =
  | {
      type: "raw_text";
      text: string;
    }
  | DataTableRawNumberCell
  | {
      type: "rich_text";
      /**
       * Empty array is accepted by Slack (verified in Block Kit Builder 2026-04-16).
       */
      elements: RichTextContainerElement[];
    };
/**
 * Per-column settings inside table_block.column_settings. May be null to skip.
 */
export type TableColumnSetting = null | {
  align?: "left" | "center" | "right";
  is_wrapped?: boolean;
};
/**
 * At least one of hero_image, title, actions, or body is required. icon and slack_icon can't both be set.
 */
export type CardBlock = CardBlock1 & {
  type: "card";
  block_id?: BlockId;
  hero_image?: ImageElement;
  icon?: ImageElement;
  slack_icon?: SlackIconObject;
  title?: TextObject;
  subtitle?: TextObject;
  body?: TextObject;
  subtext?: TextObject;
  /**
   * @minItems 1
   * @maxItems 3
   */
  actions?: [ButtonElement] | [ButtonElement, ButtonElement] | [ButtonElement, ButtonElement, ButtonElement];
} & CardBlock1 & {
    type: "card";
    block_id?: BlockId;
    hero_image?: ImageElement;
    icon?: ImageElement;
    slack_icon?: SlackIconObject;
    title?: TextObject;
    subtitle?: TextObject;
    body?: TextObject;
    subtext?: TextObject;
    /**
     * @minItems 1
     * @maxItems 3
     */
    actions?: [ButtonElement] | [ButtonElement, ButtonElement] | [ButtonElement, ButtonElement, ButtonElement];
  } & CardBlock1 & {
    type: "card";
    block_id?: BlockId;
    hero_image?: ImageElement;
    icon?: ImageElement;
    slack_icon?: SlackIconObject;
    title?: TextObject;
    subtitle?: TextObject;
    body?: TextObject;
    subtext?: TextObject;
    /**
     * @minItems 1
     * @maxItems 3
     */
    actions?: [ButtonElement] | [ButtonElement, ButtonElement] | [ButtonElement, ButtonElement, ButtonElement];
  } & CardBlock1 & {
    type: "card";
    block_id?: BlockId;
    hero_image?: ImageElement;
    icon?: ImageElement;
    slack_icon?: SlackIconObject;
    title?: TextObject;
    subtitle?: TextObject;
    body?: TextObject;
    subtext?: TextObject;
    /**
     * @minItems 1
     * @maxItems 3
     */
    actions?: [ButtonElement] | [ButtonElement, ButtonElement] | [ButtonElement, ButtonElement, ButtonElement];
  } & CardBlock1 & {
    type: "card";
    block_id?: BlockId;
    hero_image?: ImageElement;
    icon?: ImageElement;
    slack_icon?: SlackIconObject;
    title?: TextObject;
    subtitle?: TextObject;
    body?: TextObject;
    subtext?: TextObject;
    /**
     * @minItems 1
     * @maxItems 3
     */
    actions?: [ButtonElement] | [ButtonElement, ButtonElement] | [ButtonElement, ButtonElement, ButtonElement];
  } & CardBlock1 & {
    type: "card";
    block_id?: BlockId;
    hero_image?: ImageElement;
    icon?: ImageElement;
    slack_icon?: SlackIconObject;
    title?: TextObject;
    subtitle?: TextObject;
    body?: TextObject;
    subtext?: TextObject;
    /**
     * @minItems 1
     * @maxItems 3
     */
    actions?: [ButtonElement] | [ButtonElement, ButtonElement] | [ButtonElement, ButtonElement, ButtonElement];
  } & CardBlock1 & {
    type: "card";
    block_id?: BlockId;
    hero_image?: ImageElement;
    icon?: ImageElement;
    slack_icon?: SlackIconObject;
    title?: TextObject;
    subtitle?: TextObject;
    body?: TextObject;
    subtext?: TextObject;
    /**
     * @minItems 1
     * @maxItems 3
     */
    actions?: [ButtonElement] | [ButtonElement, ButtonElement] | [ButtonElement, ButtonElement, ButtonElement];
  } & CardBlock1 & {
    type: "card";
    block_id?: BlockId;
    hero_image?: ImageElement;
    icon?: ImageElement;
    slack_icon?: SlackIconObject;
    title?: TextObject;
    subtitle?: TextObject;
    body?: TextObject;
    subtext?: TextObject;
    /**
     * @minItems 1
     * @maxItems 3
     */
    actions?: [ButtonElement] | [ButtonElement, ButtonElement] | [ButtonElement, ButtonElement, ButtonElement];
  } & CardBlock1 & {
    type: "card";
    block_id?: BlockId;
    hero_image?: ImageElement;
    icon?: ImageElement;
    slack_icon?: SlackIconObject;
    title?: TextObject;
    subtitle?: TextObject;
    body?: TextObject;
    subtext?: TextObject;
    /**
     * @minItems 1
     * @maxItems 3
     */
    actions?: [ButtonElement] | [ButtonElement, ButtonElement] | [ButtonElement, ButtonElement, ButtonElement];
  } & CardBlock1 & {
    type: "card";
    block_id?: BlockId;
    hero_image?: ImageElement;
    icon?: ImageElement;
    slack_icon?: SlackIconObject;
    title?: TextObject;
    subtitle?: TextObject;
    body?: TextObject;
    subtext?: TextObject;
    /**
     * @minItems 1
     * @maxItems 3
     */
    actions?: [ButtonElement] | [ButtonElement, ButtonElement] | [ButtonElement, ButtonElement, ButtonElement];
  } & CardBlock1 & {
    type: "card";
    block_id?: BlockId;
    hero_image?: ImageElement;
    icon?: ImageElement;
    slack_icon?: SlackIconObject;
    title?: TextObject;
    subtitle?: TextObject;
    body?: TextObject;
    subtext?: TextObject;
    /**
     * @minItems 1
     * @maxItems 3
     */
    actions?: [ButtonElement] | [ButtonElement, ButtonElement] | [ButtonElement, ButtonElement, ButtonElement];
  } & CardBlock1 & {
    type: "card";
    block_id?: BlockId;
    hero_image?: ImageElement;
    icon?: ImageElement;
    slack_icon?: SlackIconObject;
    title?: TextObject;
    subtitle?: TextObject;
    body?: TextObject;
    subtext?: TextObject;
    /**
     * @minItems 1
     * @maxItems 3
     */
    actions?: [ButtonElement] | [ButtonElement, ButtonElement] | [ButtonElement, ButtonElement, ButtonElement];
  };
export type CardBlock1 =
  | {
      [k: string]: unknown | undefined;
    }
  | {
      [k: string]: unknown | undefined;
    }
  | {
      [k: string]: unknown | undefined;
    }
  | {
      [k: string]: unknown | undefined;
    };
/**
 * A general-purpose wrapper that groups child blocks into a single, optionally collapsible unit with a configurable width. Messages and Home tabs (https://docs.slack.dev/reference/block-kit/blocks/container-block). At least one of title or rich_text_title is required; Slack renders rich_text_title when both are present. default_collapsed only takes effect when is_collapsible is true; the schema rejects default_collapsed: true without is_collapsible: true. has_header_divider only applies when the block is not collapsible; Slack ignores it otherwise, so the schema accepts it either way.
 */
export type ContainerBlock = ContainerBlock1 &
  ContainerBlock1 & {
    type: "container";
    block_id?: BlockId;
    title?: PlainTextObject;
    rich_text_title?: RichTextBlock;
    subtitle?: TextObject;
    icon?: ImageElement;
    width?: "narrow" | "standard" | "wide" | "full";
    is_collapsible?: boolean;
    default_collapsed?: boolean;
    has_header_divider?: boolean;
    /**
     * @minItems 1
     * @maxItems 10
     */
    child_blocks:
      | [ContainerChildBlock]
      | [ContainerChildBlock, ContainerChildBlock]
      | [ContainerChildBlock, ContainerChildBlock, ContainerChildBlock]
      | [ContainerChildBlock, ContainerChildBlock, ContainerChildBlock, ContainerChildBlock]
      | [ContainerChildBlock, ContainerChildBlock, ContainerChildBlock, ContainerChildBlock, ContainerChildBlock]
      | [
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
        ]
      | [
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
        ]
      | [
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
        ]
      | [
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
        ]
      | [
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
        ];
  } & {
    type: "container";
    block_id?: BlockId;
    title?: PlainTextObject;
    rich_text_title?: RichTextBlock;
    subtitle?: TextObject;
    icon?: ImageElement;
    width?: "narrow" | "standard" | "wide" | "full";
    is_collapsible?: boolean;
    default_collapsed?: boolean;
    has_header_divider?: boolean;
    /**
     * @minItems 1
     * @maxItems 10
     */
    child_blocks:
      | [ContainerChildBlock]
      | [ContainerChildBlock, ContainerChildBlock]
      | [ContainerChildBlock, ContainerChildBlock, ContainerChildBlock]
      | [ContainerChildBlock, ContainerChildBlock, ContainerChildBlock, ContainerChildBlock]
      | [ContainerChildBlock, ContainerChildBlock, ContainerChildBlock, ContainerChildBlock, ContainerChildBlock]
      | [
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
        ]
      | [
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
        ]
      | [
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
        ]
      | [
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
        ]
      | [
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
          ContainerChildBlock,
        ];
  };
export type ContainerBlock1 =
  | {
      [k: string]: unknown | undefined;
    }
  | {
      [k: string]: unknown | undefined;
    };
/**
 * A block allowed inside a container block's child_blocks array. Slack documents this set as: actions, context, divider, file, header, image, input, rich_text, section, table, video (https://docs.slack.dev/reference/block-kit/blocks/container-block), plus layout, which the layout block reference allows to nest in a container. Notably excludes container itself and message-only chrome like card/carousel/markdown.
 */
export type ContainerChildBlock =
  | ActionsBlock
  | ContextBlock
  | DividerBlock
  | FileBlock
  | HeaderBlock
  | ImageBlock
  | InputBlock
  | LayoutBlock
  | RichTextBlock
  | SectionBlock
  | TableBlock
  | VideoBlock;
/**
 * Elements that may appear as the element of an input block.
 */
export type InputBlockElement =
  | PlainTextInputElement
  | EmailInputElement
  | UrlInputElement
  | NumberInputElement
  | CheckboxesElement
  | RadioButtonsElement
  | DatepickerElement
  | DatetimepickerElement
  | TimepickerElement
  | StaticSelectElement
  | ExternalSelectElement
  | UsersSelectElement
  | ConversationsSelectElement
  | ChannelsSelectElement
  | MultiStaticSelectElement
  | MultiExternalSelectElement
  | MultiUsersSelectElement
  | MultiConversationsSelectElement
  | MultiChannelsSelectElement
  | RichTextInputElement
  | FileInputElement;
/**
 * A block allowed as a layout item's block: actions, alert, card, carousel, container, context, data_table, data_visualization, divider, file, header, image, input, rich_text, section, table, video (https://docs.slack.dev/reference/block-kit/blocks/layout-block#allowed-children). Markdown and layout itself are rejected; a layout reaches another layout only through a container, and checkLayoutRules caps that nesting at two levels.
 */
export type LayoutChildBlock =
  | ActionsBlock
  | AlertBlock
  | CardBlock
  | CarouselBlock
  | ContainerBlock
  | ContextBlock
  | DataTableBlock
  | DataVisualizationBlock
  | DividerBlock
  | FileBlock
  | HeaderBlock
  | ImageBlock
  | InputBlock
  | RichTextBlock
  | SectionBlock
  | TableBlock
  | VideoBlock;
/**
 * A cell inside a data_table_block row (https://docs.slack.dev/reference/block-kit/blocks/data-table-block). The docs' per-cell schemas list `properties` without a `required` array; we mirror `table_cell` and require the value-bearing field(s).
 */
export type DataTableCell = DataTableRawTextCell | DataTableRawNumberCell | DataTableRichTextCell | DataTableActionCell;
/**
 * The chart rendered by a data_visualization block. line/bar/area charts use series + axis_config; pie charts use segments.
 */
export type DataVisualizationChart =
  | {
      type: "line" | "bar" | "area";
      /**
       * @minItems 1
       * @maxItems 6
       */
      series:
        | [DataVisualizationSeries]
        | [DataVisualizationSeries, DataVisualizationSeries]
        | [DataVisualizationSeries, DataVisualizationSeries, DataVisualizationSeries]
        | [DataVisualizationSeries, DataVisualizationSeries, DataVisualizationSeries, DataVisualizationSeries]
        | [
            DataVisualizationSeries,
            DataVisualizationSeries,
            DataVisualizationSeries,
            DataVisualizationSeries,
            DataVisualizationSeries,
          ]
        | [
            DataVisualizationSeries,
            DataVisualizationSeries,
            DataVisualizationSeries,
            DataVisualizationSeries,
            DataVisualizationSeries,
            DataVisualizationSeries,
          ];
      axis_config: DataVisualizationAxisConfig;
    }
  | {
      type: "pie";
      /**
       * @minItems 1
       * @maxItems 6
       */
      segments:
        | [DataVisualizationSegment]
        | [DataVisualizationSegment, DataVisualizationSegment]
        | [DataVisualizationSegment, DataVisualizationSegment, DataVisualizationSegment]
        | [DataVisualizationSegment, DataVisualizationSegment, DataVisualizationSegment, DataVisualizationSegment]
        | [
            DataVisualizationSegment,
            DataVisualizationSegment,
            DataVisualizationSegment,
            DataVisualizationSegment,
            DataVisualizationSegment,
          ]
        | [
            DataVisualizationSegment,
            DataVisualizationSegment,
            DataVisualizationSegment,
            DataVisualizationSegment,
            DataVisualizationSegment,
            DataVisualizationSegment,
          ];
    };
/**
 * Elements allowed inside a context_actions block.
 */
export type ContextActionsBlockElement = FeedbackButtonsElement | IconButtonElement;

export interface ActionsBlock {
  type: "actions";
  /**
   * @minItems 1
   * @maxItems 25
   */
  elements: [ActionsBlockElement, ...ActionsBlockElement[]];
  block_id?: BlockId;
}
export interface ButtonElement {
  type: "button";
  text: PlainTextObject;
  action_id?: ActionId;
  url?: string;
  value?: string;
  style?: "primary" | "danger";
  confirm?: ConfirmObject;
  accessibility_label?: string;
}
export interface PlainTextObject {
  type: "plain_text";
  text: string;
  emoji?: boolean;
}
export interface ConfirmObject {
  title: PlainTextObject;
  /**
   * Per Slack docs examples, this field accepts plain_text OR mrkdwn. Prose on the docs page says plain_text, but the example payload uses mrkdwn.
   */
  text: PlainTextObject | MrkdwnTextObject;
  confirm: PlainTextObject;
  deny: PlainTextObject;
  style?: "primary" | "danger";
}
export interface MrkdwnTextObject {
  type: "mrkdwn";
  text: string;
  verbatim?: boolean;
}
export interface CheckboxesElement {
  type: "checkboxes";
  action_id?: ActionId;
  /**
   * @minItems 1
   * @maxItems 10
   */
  options:
    | [OptionObjectRadioOrCheckbox]
    | [OptionObjectRadioOrCheckbox, OptionObjectRadioOrCheckbox]
    | [OptionObjectRadioOrCheckbox, OptionObjectRadioOrCheckbox, OptionObjectRadioOrCheckbox]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ];
  /**
   * @minItems 1
   */
  initial_options?: [OptionObjectRadioOrCheckbox, ...OptionObjectRadioOrCheckbox[]];
  confirm?: ConfirmObject;
  focus_on_load?: boolean;
}
/**
 * Option object used in radio_buttons and checkboxes elements. text and description may be plain_text or mrkdwn.
 */
export interface OptionObjectRadioOrCheckbox {
  text: PlainTextObject | MrkdwnTextObject;
  value: string;
  description?: PlainTextObject | MrkdwnTextObject;
}
export interface DatepickerElement {
  type: "datepicker";
  action_id?: ActionId;
  initial_date?: string;
  confirm?: ConfirmObject;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
}
/**
 * Reusable placeholder text object (plain_text only, max 150 chars).
 */
export interface PlaceholderObject {
  type: "plain_text";
  text: string;
  emoji?: boolean;
}
export interface DatetimepickerElement {
  type: "datetimepicker";
  action_id?: ActionId;
  initial_date_time?: number;
  confirm?: ConfirmObject;
  focus_on_load?: boolean;
}
export interface TimepickerElement {
  type: "timepicker";
  action_id?: ActionId;
  initial_time?: string;
  confirm?: ConfirmObject;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
  timezone?: string;
}
/**
 * Must be used inside a section or actions block. Up to 5 options.
 */
export interface OverflowElement {
  type: "overflow";
  action_id?: ActionId;
  /**
   * @minItems 1
   * @maxItems 5
   */
  options:
    | [OptionObjectOverflow]
    | [OptionObjectOverflow, OptionObjectOverflow]
    | [OptionObjectOverflow, OptionObjectOverflow, OptionObjectOverflow]
    | [OptionObjectOverflow, OptionObjectOverflow, OptionObjectOverflow, OptionObjectOverflow]
    | [OptionObjectOverflow, OptionObjectOverflow, OptionObjectOverflow, OptionObjectOverflow, OptionObjectOverflow];
  confirm?: ConfirmObject;
}
/**
 * Option object used in overflow menus. Adds optional url field.
 */
export interface OptionObjectOverflow {
  text: PlainTextObject;
  value: string;
  description?: PlainTextObject;
  url?: string;
}
export interface RadioButtonsElement {
  type: "radio_buttons";
  action_id?: ActionId;
  /**
   * @minItems 1
   * @maxItems 10
   */
  options:
    | [OptionObjectRadioOrCheckbox]
    | [OptionObjectRadioOrCheckbox, OptionObjectRadioOrCheckbox]
    | [OptionObjectRadioOrCheckbox, OptionObjectRadioOrCheckbox, OptionObjectRadioOrCheckbox]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ]
    | [
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
        OptionObjectRadioOrCheckbox,
      ];
  initial_option?: OptionObjectRadioOrCheckbox;
  confirm?: ConfirmObject;
  focus_on_load?: boolean;
}
/**
 * Option object used in select / multi-select menus. text and description must be plain_text. url is not allowed here (overflow only).
 */
export interface OptionObjectPlainText {
  text: PlainTextObject;
  value: string;
  description?: PlainTextObject;
}
export interface OptionGroupObject {
  label: PlainTextObject;
  /**
   * @minItems 1
   * @maxItems 100
   */
  options: [OptionObjectPlainText, ...OptionObjectPlainText[]];
}
export interface ExternalSelectElement {
  type: "external_select";
  action_id?: ActionId;
  initial_option?: OptionObjectPlainText;
  min_query_length?: number;
  confirm?: ConfirmObject;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
}
export interface UsersSelectElement {
  type: "users_select";
  action_id?: ActionId;
  initial_user?: string;
  confirm?: ConfirmObject;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
}
/**
 * response_url_enabled is only valid when used inside an input block within a modal.
 */
export interface ConversationsSelectElement {
  type: "conversations_select";
  action_id?: ActionId;
  initial_conversation?: string;
  default_to_current_conversation?: boolean;
  confirm?: ConfirmObject;
  response_url_enabled?: boolean;
  filter?: ConversationFilterObject;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
}
/**
 * Filter object for conversations_select / multi_conversations_select. At least one of include / exclude_external_shared_channels / exclude_bot_users must be present.
 */
export interface ConversationFilterObject {
  /**
   * @minItems 1
   */
  include?: ["im" | "mpim" | "private" | "public", ...("im" | "mpim" | "private" | "public")[]];
  exclude_external_shared_channels?: boolean;
  exclude_bot_users?: boolean;
}
/**
 * response_url_enabled is only valid when used inside an input block within a modal.
 */
export interface ChannelsSelectElement {
  type: "channels_select";
  action_id?: ActionId;
  initial_channel?: string;
  confirm?: ConfirmObject;
  response_url_enabled?: boolean;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
}
export interface MultiExternalSelectElement {
  type: "multi_external_select";
  action_id?: ActionId;
  min_query_length?: number;
  /**
   * @minItems 1
   */
  initial_options?: [OptionObjectPlainText, ...OptionObjectPlainText[]];
  confirm?: ConfirmObject;
  max_selected_items?: number;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
}
export interface MultiUsersSelectElement {
  type: "multi_users_select";
  action_id?: ActionId;
  /**
   * @minItems 1
   */
  initial_users?: [string, ...string[]];
  confirm?: ConfirmObject;
  max_selected_items?: number;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
}
export interface MultiConversationsSelectElement {
  type: "multi_conversations_select";
  action_id?: ActionId;
  /**
   * @minItems 1
   */
  initial_conversations?: [string, ...string[]];
  default_to_current_conversation?: boolean;
  confirm?: ConfirmObject;
  max_selected_items?: number;
  filter?: ConversationFilterObject;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
}
export interface MultiChannelsSelectElement {
  type: "multi_channels_select";
  action_id?: ActionId;
  /**
   * @minItems 1
   */
  initial_channels?: [string, ...string[]];
  confirm?: ConfirmObject;
  max_selected_items?: number;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
}
export interface WorkflowButtonElement {
  type: "workflow_button";
  text: PlainTextObject;
  workflow: WorkflowObject;
  action_id: ActionId;
  style?: "primary" | "danger";
  accessibility_label?: string;
}
export interface WorkflowObject {
  trigger: TriggerObject;
}
export interface TriggerObject {
  url: string;
  customizable_input_parameters?: {
    name: string;
    value: unknown;
  }[];
}
export interface AlertBlock {
  type: "alert";
  text: TextObject;
  level?: "default" | "info" | "warning" | "error" | "success";
  block_id?: BlockId;
}
/**
 * Shows an authentication provider's icon, name and connection state with a Connect or Disconnect control. Not yet on docs.slack.dev; fields follow the Slack Java SDK's AuthProviderBlock (v1.53.0). auth_url and disconnect_url must be https on a host listed in the app manifest's features.user_connections.auth_hosts. fallback holds stable blocks for clients that don't recognize auth_provider.
 */
export interface AuthProviderBlock {
  type: "auth_provider";
  value: string;
  name: PlainTextObject;
  is_connected: boolean;
  description?: PlainTextObject;
  icon_url?: string;
  auth_url?: string;
  disconnect_url?: string;
  connected_identity?: PlainTextObject;
  connected_context?: PlainTextObject;
  accessory?: OverflowElement;
  fallback?: FallbackBlock[];
  block_id?: BlockId;
}
export interface ContextBlock {
  type: "context";
  /**
   * @minItems 1
   * @maxItems 10
   */
  elements:
    | [ContextBlockElement]
    | [ContextBlockElement, ContextBlockElement]
    | [ContextBlockElement, ContextBlockElement, ContextBlockElement]
    | [ContextBlockElement, ContextBlockElement, ContextBlockElement, ContextBlockElement]
    | [ContextBlockElement, ContextBlockElement, ContextBlockElement, ContextBlockElement, ContextBlockElement]
    | [
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
      ]
    | [
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
      ]
    | [
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
      ]
    | [
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
      ]
    | [
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
        ContextBlockElement,
      ];
  block_id?: BlockId;
}
export interface DividerBlock {
  type: "divider";
  block_id?: BlockId;
}
export interface HeaderBlock {
  type: "header";
  text: PlainTextObject;
  block_id?: BlockId;
  level?: number;
}
export interface RichTextBlock {
  type: "rich_text";
  /**
   * Empty array is accepted by Slack (verified in Block Kit Builder 2026-04-16).
   */
  elements: RichTextContainerElement[];
  block_id?: BlockId;
}
export interface RichTextSectionElement {
  type: "rich_text_section";
  /**
   * Empty array is accepted by Slack (verified in Block Kit Builder 2026-04-16).
   */
  elements: RichTextLeaf[];
}
export interface RichTextTextLeaf {
  type: "text";
  text: string;
  style?: RichTextStyleObject;
}
/**
 * Style flags for rich-text leaf elements. Slack docs disagree on which flags are allowed per leaf type; this is the union of all flags documented.
 */
export interface RichTextStyleObject {
  bold?: boolean;
  italic?: boolean;
  strike?: boolean;
  underline?: boolean;
  code?: boolean;
  highlight?: boolean;
  client_highlight?: boolean;
  unlink?: boolean;
}
export interface RichTextLinkLeaf {
  type: "link";
  url: string;
  text?: string;
  unsafe?: boolean;
  from_llm?: boolean;
  is_slack_url?: boolean;
  truncated?: boolean;
  style?: RichTextStyleObject;
}
export interface RichTextUserLeaf {
  type: "user";
  user_id: string;
  from_llm?: boolean;
  style?: RichTextStyleObject;
}
export interface RichTextUsergroupLeaf {
  type: "usergroup";
  usergroup_id: string;
  style?: RichTextStyleObject;
}
/**
 * Whole-team mention (e.g. <!T12345>) — referenced by team_id.
 */
export interface RichTextTeamLeaf {
  type: "team";
  team_id: string;
  style?: RichTextStyleObject;
}
export interface RichTextChannelLeaf {
  type: "channel";
  channel_id: string;
  style?: RichTextStyleObject;
}
/**
 * Slack's official docs (rich-text-block reference) only list type/name/unicode, but the API silently accepts a `style` object on emoji leaves. We allow it to match observed behavior.
 */
export interface RichTextEmojiLeaf {
  type: "emoji";
  name: string;
  skin_tone?: number;
  unicode?: string;
  style?: RichTextStyleObject;
}
export interface RichTextBroadcastLeaf {
  type: "broadcast";
  range: "here" | "channel" | "everyone";
  style?: RichTextStyleObject;
}
export interface RichTextColorLeaf {
  type: "color";
  value: string;
  style?: RichTextStyleObject;
}
export interface RichTextDateLeaf {
  type: "date";
  timestamp: number;
  format: string;
  url?: string;
  fallback?: string;
  style?: RichTextStyleObject;
}
/**
 * A link to another Slack message.
 */
export interface RichTextMessageMentionLeaf {
  type: "message_mention";
  channel_id: string;
  message_ts: string;
  author_id?: string;
  thread_ts?: string;
  text?: string;
  url?: string;
  style?: RichTextStyleObject;
}
/**
 * A link that starts a Slack workflow.
 */
export interface RichTextWorkflowMentionLeaf {
  type: "workflow_mention";
  workflow_id: string;
  function_trigger_id: string;
  text: string;
  url?: string;
  channel_id?: string;
  ts?: string;
  style?: RichTextStyleObject;
}
/**
 * A link to a Slack canvas.
 */
export interface RichTextCanvasLeaf {
  type: "canvas";
  file_id: string;
  label?: string;
  hide_title?: boolean;
  section_id?: string;
  text?: string;
  url?: string;
  is_skill_invocation?: boolean;
  style?: RichTextStyleObject;
}
/**
 * A link to a Slack file.
 */
export interface RichTextFileLeaf {
  type: "file";
  file_id: string;
  text?: string;
  url?: string;
  is_skill_invocation?: boolean;
  style?: RichTextStyleObject;
}
/**
 * A link to an app attachment or Work Object entity.
 */
export interface RichTextAttachmentMentionLeaf {
  type: "attachment_mention";
  url: string;
  text?: string;
  app_id?: string;
  entity_id?: string;
  icon_url?: string;
  channel_id?: string;
  ts?: string;
  full_size_preview_enabled?: boolean;
  icon_name?: string;
  reference_object_type?: string;
  product_name?: string;
  style?: RichTextStyleObject;
}
/**
 * A colored tag (label pill).
 */
export interface RichTextTagLeaf {
  type: "tag";
  text: string;
  color?: "gray" | "brown" | "purple" | "indigo" | "blue" | "green" | "yellow" | "orange" | "red";
  style?: RichTextStyleObject;
}
/**
 * A numbered citation marker linking to its source. index is optional here because @slack/types marks it optional, although the docs list it as required.
 */
export interface RichTextCitationLeaf {
  type: "citation";
  url: string;
  text: string;
  index?: number;
  details: RichTextCitationDetails;
  from_llm?: boolean;
  is_slack_url?: boolean;
  style?: RichTextStyleObject;
}
/**
 * A link to a Slack List record.
 */
export interface RichTextListRecordLeaf {
  type: "list_record";
  file_id: string;
  record_id?: string;
  view_id?: string;
  text?: string;
  url?: string;
  style?: RichTextStyleObject;
}
/**
 * A field from a Salesforce record. Slack resolves the value; the payload carries only the record ID and field name.
 */
export interface RichTextSalesforceDataFieldLeaf {
  type: "salesforce_data_field";
  salesforce_record_id: string;
  salesforce_field_label?: string;
  salesforce_field_api_name?: string;
  salesforce_include_field_label?: boolean;
  style?: RichTextStyleObject;
}
export interface RichTextListElement {
  type: "rich_text_list";
  style: "bullet" | "ordered";
  /**
   * @minItems 1
   */
  elements: [RichTextSectionElement, ...RichTextSectionElement[]];
  indent?: number;
  offset?: number;
  border?: 0 | 1;
}
export interface RichTextPreformattedElement {
  type: "rich_text_preformatted";
  /**
   * Empty array is accepted by Slack (verified in Block Kit Builder 2026-04-16).
   */
  elements: RichTextLeaf[];
  border?: 0 | 1;
  language?: string;
}
export interface RichTextQuoteElement {
  type: "rich_text_quote";
  /**
   * Empty array is accepted by Slack (verified in Block Kit Builder 2026-04-16).
   */
  elements: RichTextLeaf[];
  border?: 0 | 1;
}
/**
 * One table per message (server-enforced via invalid_attachments / only_one_table_allowed). Up to 100 rows, up to 20 cells per row.
 */
export interface TableBlock {
  type: "table";
  block_id?: BlockId;
  /**
   * @minItems 1
   * @maxItems 100
   */
  rows: [
    (
      | [TableCell]
      | [TableCell, TableCell]
      | [TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
    ),
    ...(
      | [TableCell]
      | [TableCell, TableCell]
      | [TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell]
      | [TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell, TableCell]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
      | [
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
          TableCell,
        ]
    )[],
  ];
  /**
   * @maxItems 20
   */
  column_settings?:
    | []
    | [TableColumnSetting]
    | [TableColumnSetting, TableColumnSetting]
    | [TableColumnSetting, TableColumnSetting, TableColumnSetting]
    | [TableColumnSetting, TableColumnSetting, TableColumnSetting, TableColumnSetting]
    | [TableColumnSetting, TableColumnSetting, TableColumnSetting, TableColumnSetting, TableColumnSetting]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ]
    | [
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
        TableColumnSetting,
      ];
}
/**
 * Numeric cell in a table_block or data_table_block row. In a data_table_block, a column of only raw_number cells sorts numerically.
 */
export interface DataTableRawNumberCell {
  type: "raw_number";
  value: number;
  text?: string;
}
/**
 * Requires links.embed:write OAuth scope. video_url must be in app's unfurl domains, HTTPS, embeddable, return 2xx, not point to Slack-related domains.
 */
export interface VideoBlock {
  type: "video";
  alt_text: string;
  title: PlainTextObject;
  thumbnail_url: string;
  video_url: string;
  author_name?: string;
  description?: PlainTextObject;
  provider_icon_url?: string;
  provider_name?: string;
  title_url?: string;
  block_id?: BlockId;
}
/**
 * One of Slack's built-in icons (https://docs.slack.dev/reference/block-kit/composition-objects/slack-icon-object).
 */
export interface SlackIconObject {
  type: "icon";
  name:
    | "archive"
    | "book"
    | "bookmark"
    | "bot"
    | "bug"
    | "calendar"
    | "call"
    | "caret-left"
    | "caret-right"
    | "check"
    | "clipboard"
    | "code"
    | "comment"
    | "compass"
    | "copy"
    | "cube"
    | "download"
    | "edit"
    | "email"
    | "eye-closed"
    | "eye-open"
    | "file"
    | "flag"
    | "folder"
    | "gear"
    | "globe"
    | "heart"
    | "help"
    | "image"
    | "info"
    | "key"
    | "lightbulb"
    | "link"
    | "map"
    | "mobile"
    | "new-window"
    | "pin"
    | "plus"
    | "refine"
    | "refresh"
    | "rocket"
    | "save"
    | "screen"
    | "share"
    | "sparkle"
    | "star"
    | "star-filled"
    | "tag"
    | "thumbs-down"
    | "thumbs-up"
    | "trash"
    | "upload"
    | "user"
    | "warning";
}
export interface CarouselBlock {
  type: "carousel";
  /**
   * @minItems 1
   * @maxItems 10
   */
  elements:
    | [CardBlock]
    | [CardBlock, CardBlock]
    | [CardBlock, CardBlock, CardBlock]
    | [CardBlock, CardBlock, CardBlock, CardBlock]
    | [CardBlock, CardBlock, CardBlock, CardBlock, CardBlock]
    | [CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock]
    | [CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock]
    | [CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock]
    | [CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock]
    | [CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock, CardBlock];
  block_id?: BlockId;
}
/**
 * Cannot be added to app surfaces directly; surfaces only when retrieving messages that contain remote files.
 */
export interface FileBlock {
  type: "file";
  external_id: string;
  source: "remote";
  block_id?: BlockId;
}
/**
 * If element is a file_input, dispatch_action must not be true.
 */
export interface InputBlock {
  type: "input";
  label: PlainTextObject;
  element: InputBlockElement;
  dispatch_action?: boolean;
  block_id?: BlockId;
  hint?: PlainTextObject;
  optional?: boolean;
}
/**
 * Must be used inside an input block.
 */
export interface PlainTextInputElement {
  type: "plain_text_input";
  action_id?: ActionId;
  initial_value?: string;
  multiline?: boolean;
  min_length?: number;
  max_length?: number;
  dispatch_action_config?: DispatchActionConfigObject;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
}
export interface DispatchActionConfigObject {
  /**
   * @minItems 1
   * @maxItems 2
   */
  trigger_actions_on:
    | ["on_enter_pressed" | "on_character_entered"]
    | ["on_enter_pressed" | "on_character_entered", "on_enter_pressed" | "on_character_entered"];
}
/**
 * Must be used inside an input block.
 */
export interface EmailInputElement {
  type: "email_text_input";
  action_id?: ActionId;
  initial_value?: string;
  dispatch_action_config?: DispatchActionConfigObject;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
}
/**
 * Must be used inside an input block.
 */
export interface UrlInputElement {
  type: "url_text_input";
  action_id?: ActionId;
  initial_value?: string;
  dispatch_action_config?: DispatchActionConfigObject;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
}
/**
 * Must be used inside an input block. min_value must not exceed max_value.
 */
export interface NumberInputElement {
  type: "number_input";
  is_decimal_allowed: boolean;
  action_id?: ActionId;
  initial_value?: string;
  min_value?: string;
  max_value?: string;
  dispatch_action_config?: DispatchActionConfigObject;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
}
/**
 * Must be used inside an input block.
 */
export interface RichTextInputElement {
  type: "rich_text_input";
  action_id: ActionId;
  initial_value?: RichTextBlock;
  dispatch_action_config?: DispatchActionConfigObject;
  focus_on_load?: boolean;
  placeholder?: PlaceholderObject;
  min_lines?: number;
  max_lines?: number;
}
/**
 * Must be used inside an input block in modals only. Requires files:read OAuth scope. 10MB per-file limit (not enforceable in JSON Schema).
 */
export interface FileInputElement {
  type: "file_input";
  action_id?: ActionId;
  /**
   * @minItems 1
   */
  filetypes?: [string, ...string[]];
  max_files?: number;
}
/**
 * Arranges child blocks into a grid of 1-5 rows of 1-3 items. Modals, Messages and Home tabs (https://docs.slack.dev/reference/block-kit/blocks/layout-block). Children follow the host surface's block rules; carousel, data_table and data_visualization can't share a row with one another; fallback replaces the layout on clients that don't support it.
 */
export interface LayoutBlock {
  type: "layout";
  label: string;
  is_label_visible?: boolean;
  /**
   * @minItems 1
   * @maxItems 5
   */
  rows:
    | [LayoutRow]
    | [LayoutRow, LayoutRow]
    | [LayoutRow, LayoutRow, LayoutRow]
    | [LayoutRow, LayoutRow, LayoutRow, LayoutRow]
    | [LayoutRow, LayoutRow, LayoutRow, LayoutRow, LayoutRow];
  grid_lines?: "none" | "rows" | "outer";
  fallback?: FallbackBlock[];
  block_id?: BlockId;
}
export interface LayoutRow {
  /**
   * @minItems 1
   * @maxItems 3
   */
  items: [LayoutItem] | [LayoutItem, LayoutItem] | [LayoutItem, LayoutItem, LayoutItem];
}
/**
 * One cell of a layout row. width is a proportional weight (narrow 1, standard 2, wide 3); horizontal_alignment positions the block inside its cell and fills the cell when omitted.
 */
export interface LayoutItem {
  block: LayoutChildBlock;
  width?: "narrow" | "standard" | "wide";
  horizontal_alignment?: "start" | "center" | "end";
}
/**
 * Rich, interactive table with pagination, sorting, and filtering (https://docs.slack.dev/reference/block-kit/blocks/data-table-block). Distinct from `table_block`, which is a simpler static table. The single-table and per-message aggregate 20,000-character cell limits (action_cell button text included) are payload-level rules not enforced here, nor is the rule that every row has the same number of cells. `row_header_column_index` must point at an existing column, a cross-field rule JSON Schema can't check (bounded to 0–19 since a row has at most 20 cells).
 */
export interface DataTableBlock {
  type: "data_table";
  block_id?: BlockId;
  caption: string;
  page_size?: number;
  row_header_column_index?: number;
  /**
   * First row is the header; 2–201 rows total (1 header + 1–200 data rows), 1–20 cells per row.
   *
   * @minItems 2
   * @maxItems 201
   */
  rows: [
    (
      | [DataTableCell]
      | [DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
    ),
    (
      | [DataTableCell]
      | [DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
    ),
    ...(
      | [DataTableCell]
      | [DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell]
      | [DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell, DataTableCell]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
      | [
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
          DataTableCell,
        ]
    )[],
  ];
}
/**
 * Plain text cell in a data_table_block row.
 */
export interface DataTableRawTextCell {
  type: "raw_text";
  text: string;
}
/**
 * Formatted cell in a data_table_block row. Not allowed in the header (first) row, which is not enforced here.
 */
export interface DataTableRichTextCell {
  type: "rich_text";
  elements: RichTextContainerElement[];
}
/**
 * Button cell; clicks send a block_actions payload. Only valid in data_table_block, not table_block. `fallback` renders instead on clients without action-cell support.
 */
export interface DataTableActionCell {
  type: "action_cell";
  element: ButtonElement;
  fallback?: DataTableRawTextCell | DataTableRawNumberCell;
}
/**
 * Renders data as a line, bar, area, or pie chart. Messages and Home tabs (https://docs.slack.dev/reference/block-kit/blocks/data-visualization-block). Slack renders at most two data_visualization blocks per message (enforced via the checkDataVisualizationMax helper, since JSON Schema can't count sibling blocks). Two further runtime rules are enforced via checkDataVisualizationConsistency, since they depend on sibling-field values JSON Schema can't compare: series names must be unique within a chart, and each series must contain exactly one data point per axis_config.categories label.
 */
export interface DataVisualizationBlock {
  type: "data_visualization";
  block_id?: BlockId;
  title: string;
  chart: DataVisualizationChart;
}
/**
 * A named series of data points plotted on a line/bar/area chart. The name drives the chart legend and must be unique across all series in the same chart (enforced via checkDataVisualizationConsistency).
 */
export interface DataVisualizationSeries {
  name: string;
  /**
   * @minItems 1
   * @maxItems 20
   */
  data:
    | [DataVisualizationDataPoint]
    | [DataVisualizationDataPoint, DataVisualizationDataPoint]
    | [DataVisualizationDataPoint, DataVisualizationDataPoint, DataVisualizationDataPoint]
    | [DataVisualizationDataPoint, DataVisualizationDataPoint, DataVisualizationDataPoint, DataVisualizationDataPoint]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ]
    | [
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
        DataVisualizationDataPoint,
      ];
}
/**
 * A single point in a chart series: an x-axis label and its numeric value. The label must match one of axis_config.categories (enforced via checkDataVisualizationConsistency). Negative values are permitted — line/bar/area charts render against a zero baseline.
 */
export interface DataVisualizationDataPoint {
  label: string;
  value: number;
}
/**
 * Axis configuration for cartesian (line/bar/area) charts. categories define the valid x-axis labels and their left-to-right display order. At most 20 categories — each series must carry exactly one data point per category, and a series' data array is itself capped at 20 items.
 */
export interface DataVisualizationAxisConfig {
  /**
   * @maxItems 20
   */
  categories:
    | []
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string, string, string]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ];
  x_label?: string;
  y_label?: string;
}
/**
 * A single slice of a pie chart. value must be greater than 0; Slack derives the displayed percentage from each segment's value as a share of the total.
 */
export interface DataVisualizationSegment {
  label: string;
  value: number;
}
export interface ContextActionsBlock {
  type: "context_actions";
  /**
   * @minItems 1
   * @maxItems 5
   */
  elements:
    | [ContextActionsBlockElement]
    | [ContextActionsBlockElement, ContextActionsBlockElement]
    | [ContextActionsBlockElement, ContextActionsBlockElement, ContextActionsBlockElement]
    | [ContextActionsBlockElement, ContextActionsBlockElement, ContextActionsBlockElement, ContextActionsBlockElement]
    | [
        ContextActionsBlockElement,
        ContextActionsBlockElement,
        ContextActionsBlockElement,
        ContextActionsBlockElement,
        ContextActionsBlockElement,
      ];
  block_id?: BlockId;
}
/**
 * Must be used inside a context_actions block.
 */
export interface FeedbackButtonsElement {
  type: "feedback_buttons";
  positive_button: FeedbackButtonSubobject;
  negative_button: FeedbackButtonSubobject;
  action_id?: ActionId;
}
export interface FeedbackButtonSubobject {
  text: PlainTextObject;
  value: string;
  accessibility_label?: string;
}
/**
 * Icon button — only valid inside a context_actions block.
 */
export interface IconButtonElement {
  type: "icon_button";
  icon: "trash";
  text: PlainTextObject;
  action_id?: ActionId;
  value?: string;
  confirm?: ConfirmObject;
  accessibility_label?: string;
  visible_to_user_ids?: string[];
}
/**
 * block_id is ignored on markdown blocks. Cumulative 12,000-char limit across all markdown blocks in one payload is a payload-level rule, not enforced here.
 */
export interface MarkdownBlock {
  type: "markdown";
  text: string;
  block_id?: BlockId;
}
export interface PlanBlock {
  type: "plan";
  title: string | PlainTextObject;
  block_id?: BlockId;
  tasks?: TaskCardInlineObject[];
}
/**
 * A task card as it appears inline within a plan_block tasks array — the docs' example omits the type discriminator.
 */
export interface TaskCardInlineObject {
  type?: "task_card";
  task_id: string;
  title: string;
  details?: RichTextBlock;
  output?: RichTextBlock;
  sources?: UrlSourceElement[];
  status?: "pending" | "in_progress" | "complete" | "error";
  block_id?: BlockId;
}
/**
 * URL source element — only valid inside a task_card block's sources array.
 */
export interface UrlSourceElement {
  type: "url";
  url: string;
  text: string;
}
/**
 * Asks the user one or more multiple-choice questions and submits every answer at once. Messages only (https://docs.slack.dev/reference/block-kit/blocks/question-block). Question text and headers must be unique within the block (enforced via the checkQuestionUniqueness helper). Slack sets submitted, answers, answered_by and fallback; an app sends submitted and answers back unchanged when it updates an answered message, and Slack ignores the other two.
 */
export interface QuestionBlock {
  type: "question";
  /**
   * @minItems 1
   * @maxItems 10
   */
  questions:
    | [QuestionItem]
    | [QuestionItem, QuestionItem]
    | [QuestionItem, QuestionItem, QuestionItem]
    | [QuestionItem, QuestionItem, QuestionItem, QuestionItem]
    | [QuestionItem, QuestionItem, QuestionItem, QuestionItem, QuestionItem]
    | [QuestionItem, QuestionItem, QuestionItem, QuestionItem, QuestionItem, QuestionItem]
    | [QuestionItem, QuestionItem, QuestionItem, QuestionItem, QuestionItem, QuestionItem, QuestionItem]
    | [QuestionItem, QuestionItem, QuestionItem, QuestionItem, QuestionItem, QuestionItem, QuestionItem, QuestionItem]
    | [
        QuestionItem,
        QuestionItem,
        QuestionItem,
        QuestionItem,
        QuestionItem,
        QuestionItem,
        QuestionItem,
        QuestionItem,
        QuestionItem,
      ]
    | [
        QuestionItem,
        QuestionItem,
        QuestionItem,
        QuestionItem,
        QuestionItem,
        QuestionItem,
        QuestionItem,
        QuestionItem,
        QuestionItem,
        QuestionItem,
      ];
  submitted?: boolean;
  /**
   * @maxItems 10
   */
  answers?:
    | []
    | [QuestionAnswer]
    | [QuestionAnswer, QuestionAnswer]
    | [QuestionAnswer, QuestionAnswer, QuestionAnswer]
    | [QuestionAnswer, QuestionAnswer, QuestionAnswer, QuestionAnswer]
    | [QuestionAnswer, QuestionAnswer, QuestionAnswer, QuestionAnswer, QuestionAnswer]
    | [QuestionAnswer, QuestionAnswer, QuestionAnswer, QuestionAnswer, QuestionAnswer, QuestionAnswer]
    | [QuestionAnswer, QuestionAnswer, QuestionAnswer, QuestionAnswer, QuestionAnswer, QuestionAnswer, QuestionAnswer]
    | [
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
      ]
    | [
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
      ]
    | [
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
        QuestionAnswer,
      ];
  answered_by?: string;
  fallback?: {
    [k: string]: unknown | undefined;
  }[];
  block_id?: BlockId;
}
/**
 * One question in a question block. Slack adds an "Other" option to every question. Option labels must be unique within the question (enforced via the checkQuestionUniqueness helper).
 */
export interface QuestionItem {
  question: string;
  header: string;
  /**
   * @minItems 2
   * @maxItems 10
   */
  options:
    | [QuestionOption, QuestionOption]
    | [QuestionOption, QuestionOption, QuestionOption]
    | [QuestionOption, QuestionOption, QuestionOption, QuestionOption]
    | [QuestionOption, QuestionOption, QuestionOption, QuestionOption, QuestionOption]
    | [QuestionOption, QuestionOption, QuestionOption, QuestionOption, QuestionOption, QuestionOption]
    | [QuestionOption, QuestionOption, QuestionOption, QuestionOption, QuestionOption, QuestionOption, QuestionOption]
    | [
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
      ]
    | [
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
      ]
    | [
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
        QuestionOption,
      ];
  multi_select?: boolean;
}
/**
 * One choice in a question block's question. preview is shown in a code-style panel while the option is selected.
 */
export interface QuestionOption {
  label: string;
  description?: string;
  preview?: string;
}
/**
 * Slack's record of the answer to one question, returned by conversations.history and sent back unchanged in chat.update. Slack documents the key names only, so header, selected_options, other_text and any further keys are not constrained.
 */
export interface QuestionAnswer {
  question: string;
  answer: string;
  [k: string]: unknown | undefined;
}
/**
 * Standalone task_card block (also embeddable inline within plan_block).
 */
export interface TaskCardBlock {
  type: "task_card";
  task_id: string;
  title: string;
  details?: RichTextBlock;
  output?: RichTextBlock;
  sources?: UrlSourceElement[];
  status?: "pending" | "in_progress" | "complete" | "error";
  block_id?: BlockId;
}
/**
 * Modal view surface (views.open / views.push / views.update payload). title/submit/close text capped at 24 chars. When blocks contain any input block, submit is required (per docs).
 */
export interface ModalView {
  type: "modal";
  title: PlainTextObject;
  /**
   * @minItems 1
   * @maxItems 100
   */
  blocks: [Block, ...Block[]];
  close?: PlainTextObject;
  submit?: PlainTextObject;
  private_metadata?: string;
  callback_id?: string;
  clear_on_close?: boolean;
  notify_on_close?: boolean;
  external_id?: string;
  submit_disabled?: boolean;
}
/**
 * Home tab view surface (views.publish payload).
 */
export interface HomeView {
  type: "home";
  /**
   * @minItems 1
   * @maxItems 100
   */
  blocks: [Block, ...Block[]];
  private_metadata?: string;
  callback_id?: string;
  external_id?: string;
}
