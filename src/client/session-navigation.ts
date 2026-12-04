import { openHostSession, withSessionBinding, type HostSessionAccess, type SessionBindingLike } from './session-host.ts'

/** 官方 alpha.2 走 uiWorkspace.openSession；旧宿主继续 sessions.open。只有打开成功才退出全局面板。 */
export function openConversation(host: HostSessionAccess, layout: object, id: string): boolean
export function openConversation(host: object, layout: object, id: string): boolean
export function openConversation(host: object, layout: object, id: string): boolean {
  const opened = openHostSession(host, id)
  if (opened) {
    // Supersede an asynchronous startup/workspace restoration even when the
    // global panel is already null (selectPanel alone may otherwise be a no-op).
    if ('beginNavigation' in layout && typeof layout.beginNavigation === 'function') layout.beginNavigation()
    selectGlobalPanel(layout, null)
  }
  return opened
}

export type DeepLinkAction = 'clean' | 'wait' | 'open'

/** Native session links plus the legacy parameter emitted by older Relay UIs. */
export function sessionIdFromUrl(href: string): string | null {
  const params = new URL(href).searchParams
  return params.get('session') || params.get('sessionId')
}

/** 归档判断必须先于 byId：已释放的归档会话不在 byId，直接 wait 会让深链永远清不掉。 */
export function deepLinkAction(byId: Record<string, unknown>, archived: boolean, sessionId: string): DeepLinkAction {
  if (archived) return 'clean'
  return byId[sessionId] === undefined ? 'wait' : 'open'
}

/** 先打开再写草稿，避免 using 释放后 composer 换新 binding。 */
export async function openConversationWithDraft(
  host: object,
  layout: object,
  sessions: object | undefined,
  sessionId: string,
  writeDraft: (binding: SessionBindingLike) => void,
): Promise<boolean> {
  return withSessionBinding(sessions, sessionId, binding => {
    const opened = openConversation(host, layout, sessionId)
    writeDraft(binding)
    return opened
  })
}

/** 统一检测旧宿主是否提供面板切换能力，保留宿主方法的 this。 */
export function selectGlobalPanel(layout: object, id: string | null): void {
  if ('selectPanel' in layout && typeof layout.selectPanel === 'function') layout.selectPanel(id)
}
