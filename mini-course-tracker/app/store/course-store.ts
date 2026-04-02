import { create } from 'zustand'

export type CourseStatus = 'active' | 'completed'

export type Course = {
  id: string
  title: string
  description: string
  status: CourseStatus
}

type FilterType = 'all' | 'active' | 'completed'

type CourseStore = {
  courses: Course[]
  filter: FilterType
  addCourse: (title: string, description: string) => void
  toggleCourse: (id: string) => void
  setFilter: (filter: FilterType) => void
}

export const useCourseStore = create<CourseStore>((set) => ({
  courses: [
    {
      id: '1',
      title: 'Industrial Safety Basics',
      description: 'Introduction course for employees',
      status: 'active',
    },
    {
      id: '2',
      title: 'SCORM Platform Overview',
      description: 'Basic understanding of LMS content',
      status: 'completed',
    },
  ],
  filter: 'all',
  addCourse: (title, description) =>
    set((state) => ({
      courses: [
        {
          id: crypto.randomUUID(),
          title,
          description,
          status: 'active',
        },
        ...state.courses,
      ],
    })),
  toggleCourse: (id) =>
    set((state) => ({
      courses: state.courses.map((course) =>
        course.id === id
          ? {
              ...course,
              status: course.status === 'active' ? 'completed' : 'active',
            }
          : course
      ),
    })),
  setFilter: (filter) => set({ filter }),
}))