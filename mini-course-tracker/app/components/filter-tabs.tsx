'use client'

import { SegmentedControl } from '@mantine/core'
import { useCourseStore } from '@/app/store/course-store'

export function FilterTabs() {
  const filter = useCourseStore((state) => state.filter)
  const setFilter = useCourseStore((state) => state.setFilter)

  return (
    <SegmentedControl
      value={filter}
      onChange={(value) => setFilter(value as 'all' | 'active' | 'completed')}
      data={[
        { label: 'All', value: 'all' },
        { label: 'Active', value: 'active' },
        { label: 'Completed', value: 'completed' },
      ]}
    />
  )
}