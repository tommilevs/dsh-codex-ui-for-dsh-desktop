import { act, createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test } from 'vitest'
import { TasksBrowser } from '../src/client/TasksBrowser.tsx'

test('Tasks sub-tabs retain the ordinary chat content and open managed content separately', async () => {
  const mount = document.createElement('div')
  document.body.append(mount)
  const root = createRoot(mount)
  try {
    await act(async () => root.render(createElement(TasksBrowser, {
      chats: createElement('div', null, 'Original workspace chat tree'),
      managed: createElement('button', null, 'Open architect'),
      t: ((key: string) => key) as never,
    })))
    expect(mount.textContent).toContain('Original workspace chat tree')
    expect(mount.textContent).not.toContain('Open architect')
    await act(async () => mount.querySelector<HTMLButtonElement>('#dcu-tasks-tab-managed')!.click())
    expect(mount.querySelector('[role="tabpanel"]')?.id).toBe('dcu-tasks-panel-managed')
    expect(mount.textContent).toContain('Open architect')
    expect(mount.textContent).not.toContain('Original workspace chat tree')
    await act(async () => mount.querySelector<HTMLButtonElement>('#dcu-tasks-tab-chats')!.click())
    expect(mount.textContent).toContain('Original workspace chat tree')
  } finally { await act(async () => root.unmount()); mount.remove() }
})
