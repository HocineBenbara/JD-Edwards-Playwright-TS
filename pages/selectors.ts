// Shell and toolbar controls read on the Steltix EnterpriseOne demo (JDV920).
// Form-specific controls live in the page objects and tests, checked by id and title.
export const S = {
  login: { user: '#User', password: '#Password', submit: 'input[type="submit"]' },
  appFrame: '#e1menuAppIframe',
  toolbar: { ok: '#hc_OK', find: '#hc_Find', select: '#hc_Select', add: '#hc_Add' },
  navigator: '#drop_mainmenuParent',
  fastPath: '#TE_FAST_PATH_BOX',
};
export function loginSuccessSelector(): string {
  // Select a landmark visible only once authenticated, not a generic shell element.
  return process.env.JDE_LOGIN_SUCCESS_SELECTOR?.trim() || S.navigator;
}
