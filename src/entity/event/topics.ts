export const EVENT_TOPICS = {
  // THEME
  THEME_UPDATE: 'pis.theme.update',

  // MODAL
  PRODUCT_CONFLICT_VERSION: 'pis.product.conflict.version',
  MODAL_DELETE_PRODUCT: "pis.product.list.remove",

  // TOAST
  TOAST_DELETE_PRODUCT: "pis.product.remove",

  // RECEIVE EVENT
  PRODUCT_SETTING_REPLY: 'sellercenter.product.setting.reply',
  PRODUCT_VARIANT_REPLY: 'sellercenter.product.variant.reply',
  PRODUCT_REMOVE_REPLY: 'sellercenter.product.list.remove.reply',
} as const

export type EventTopic = typeof EVENT_TOPICS[keyof typeof EVENT_TOPICS]