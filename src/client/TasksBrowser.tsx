import { useState, type ReactNode } from 'react'
import { SegmentedTabs, type SegmentedTab } from '@deepseek-ai/dsh-client-ui-primitives'
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots'
import type { NS } from './locales.ts'

/** Ordinary chats retain their native tree; Relay owns managed-task content. */
export function TasksBrowser({ chats, managed, t }: { chats: ReactNode; managed: ReactNode; t: PropsLocale<typeof NS>['t'] }) {
  const [view, setView] = useState<'chats' | 'managed'>('chats')
  const items: readonly [SegmentedTab<'chats' | 'managed'>, SegmentedTab<'chats' | 'managed'>] = [
    { value: 'chats', id: 'dcu-tasks-tab-chats', panelId: 'dcu-tasks-panel-chats', label: t('sidebar.chatsTab') },
    { value: 'managed', id: 'dcu-tasks-tab-managed', panelId: 'dcu-tasks-panel-managed', label: t('sidebar.managedTab') },
  ]
  return <div className="dcu-schedule-browser">
    <div className="dcu-schedule-views">
      <SegmentedTabs className="dcu-schedule-segmented-tabs" label={t('sidebar.tasksTab')} value={view} onChange={setView} items={items} />
    </div>
    <div className="dcu-schedule-pane" role="tabpanel" id={view === 'chats' ? 'dcu-tasks-panel-chats' : 'dcu-tasks-panel-managed'} aria-labelledby={view === 'chats' ? 'dcu-tasks-tab-chats' : 'dcu-tasks-tab-managed'}>
      {view === 'chats' ? chats : managed}
    </div>
  </div>
}
