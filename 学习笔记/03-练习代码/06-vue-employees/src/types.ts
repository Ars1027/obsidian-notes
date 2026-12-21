export const departments = ['研发部', '设计部', '运营部'] as const
export type Department = typeof departments[number]

export interface NewEmployee {
  name: string
  department: Department
}

export interface Employee extends NewEmployee {
  id: number
}
