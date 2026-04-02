'use client'

import { Badge, Button, Card, Group, Stack, Text } from '@mantine/core'
import { useCourseStore } from '@/app/store/course-store'

export function CourseList() {
  const courses = useCourseStore((state) => state.courses)
  const filter = useCourseStore((state) => state.filter)
  const toggleCourse = useCourseStore((state) => state.toggleCourse)

  const filteredCourses = courses.filter((course) => {
    if (filter === 'all') return true
    return course.status === filter
  })

  if (filteredCourses.length === 0) {
    return <Text c="dimmed">No courses found.</Text>
  }

  return (
    <Stack>
      {filteredCourses.map((course) => (
        <Card key={course.id} withBorder radius="md" padding="lg">
          <Group justify="space-between" align="flex-start">
            <div>
              <Text fw={600}>{course.title}</Text>
              <Text size="sm" c="dimmed" mt={4}>
                {course.description}
              </Text>
            </div>
            <Badge variant="light">{course.status}</Badge>
          </Group>

          <Group mt="md">
            <Button variant="light" onClick={() => toggleCourse(course.id)}>
              Mark as {course.status === 'active' ? 'completed' : 'active'}
            </Button>
          </Group>
        </Card>
      ))}
    </Stack>
  )
}