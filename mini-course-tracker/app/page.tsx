import { AddCourseModal } from '@/app/components/add-course-modal'
import { CourseList } from '@/app/components/course-list'
import { FilterTabs } from '@/app/components/filter-tabs'
import { Container, Group, Stack, Text, Title } from '@mantine/core'

export default function HomePage() {
  return (
    <Container size="sm" py="xl">
      <Stack gap="lg">
        <div>
          <Title order={1}>Mini Course Tracker</Title>
          <Text c="dimmed" mt={4}>
            Small project to practice Next.js, Zustand, and Mantine.
          </Text>
        </div>

        <Group justify="space-between">
          <FilterTabs />
          <AddCourseModal />
        </Group>

        <CourseList />
      </Stack>
    </Container>
  )
}