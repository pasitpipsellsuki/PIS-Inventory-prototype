export const EVENT_TOPICS = {
  // THEME
  THEME_UPDATE: 'pis.theme.update',

  // MODAL
  PRODUCT_CONFLICT_VERSION: 'pis.product.conflict.version',
  MODAL_DELETE_PRODUCT: 'pis.product.list.remove',
  MODAL_DELETE_SETTING: 'pis.product.setting',
  MODAL_DELETE_VARIANT: 'pis.product.variant',
  MODAL_CANCEL_ADD_PRODUCT: 'pis.product.cancel.add',
  MODAL_CANCEL_EDIT_PRODUCT: 'pis.product.cancel.edit',

  // TOAST
  TOAST_DELETE_PRODUCT: 'pis.product.remove',
  TOAST_CREATE_PRODUCT: 'pis.product.create',
  TOAST_UPDATE_PRODUCT: 'pis.product.create', // Requirement using same topic to open toast

  // REDIRECT
  REDIRECT_PARENT: 'pis.product.redirect',

  // QUERY STRING (persist reload)
  SET_QUERY_STRING_PRODUCT_LIST: 'pis.product.set.querystring',

  // RECEIVE EVENT
  PRODUCT_SETTING_REPLY: 'sellercenter.product.setting.reply',
  PRODUCT_VARIANT_REPLY: 'sellercenter.product.variant.reply',
  PRODUCT_REMOVE_REPLY: 'sellercenter.product.list.remove.reply',
  REDIRECT_INSIDE_IFRAME: 'sellercenter.product.redirect',
  RECEIVE_QUERY_STRING_PRODUCT_LIST: 'pis.product.receive.querystring',

} as const

export type EventTopic = typeof EVENT_TOPICS[keyof typeof EVENT_TOPICS]