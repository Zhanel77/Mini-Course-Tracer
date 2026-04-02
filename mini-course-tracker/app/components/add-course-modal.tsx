'use client'

import { useState } from 'react'
import { Button, Group, Modal, Stack, TextInput, Textarea } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useCourseStore } from '@/app/store/course-store'

export function AddCourseModal() {
  const [opened, setOpened] = useState(false)
  const addCourse = useCourseStore((state) => state.addCourse)

  const form = useForm({
    initialValues: {
      title: '',
      description: '',
    },
    validate: {
      title: (value) =>
        value.trim().length < 3 ? 'Title must be at least 3 characters' : null,
      description: (value) =>
        value.trim().length < 5 ? 'Description must be at least 5 characters' : null,
    },
  })

  const handleSubmit = (values: { title: string; description: string }) => {
    addCourse(values.title, values.description)
    form.reset()
    setOpened(false)
  }

  return (
    <>
      <Button onClick={() => setOpened(true)}>Add course</Button>

      <Modal opened={opened} onClose={() => setOpened(false)} title="Create new course" centered>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput label="Title" placeholder="Enter course title" {...form.getInputProps('title')} />
            <Textarea
              label="Description"
              placeholder="Enter course description"
              minRows={3}
              {...form.getInputProps('description')}
            />
            <Group justify="flex-end">
              <Button type="submit">Save</Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </>
  )
}