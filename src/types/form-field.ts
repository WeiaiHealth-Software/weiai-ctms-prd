export type BuilderFieldType =
  | 'text'
  | 'number'
  | 'date'
  | 'select'
  | 'radio'
  | 'textarea'
  | 'eyeGrid'
  | 'matrix'
  | 'dynamicList'
  | 'section'

export type BuilderField = {
  id: string
  type: BuilderFieldType
  label: string
  key: string
  required?: boolean
  placeholder?: string
  options?: string[]
  sectionTitle?: string
  rows?: string[]
  cols?: string[]
  columns?: string[]
  sectionId?: string | null
  collapsed?: boolean
  /** 字段级单位（number 等） */
  unit?: string
  /** 行单位映射：行标签 -> 单位（eyeGrid / matrix） */
  rowUnits?: Record<string, string>
  /** 行下拉映射：行标签 -> 选项；存在该行的配置时，该行渲染为下拉（eyeGrid） */
  rowOptions?: Record<string, string[]>
}

export type DynamicFormValue = Record<string, any>
export type DynamicFormErrors = Record<string, string>
