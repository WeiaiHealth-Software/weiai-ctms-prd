export type BuilderFieldType =
  | 'text'
  | 'number'
  | 'date'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'multiSelect'
  | 'textarea'
  | 'eyeGrid'
  | 'labelTable'
  | 'matrix'
  | 'dynamicList'
  | 'divider'
  | 'section'

/** eyeGrid 行公式的操作数：数字常量、本表内的行标签，或对其他 eyeGrid 字段某行的引用 */
export type EyeGridFormulaOperand =
  | number
  | { row: string }
  | { key: string; row: string }

/** eyeGrid 行公式：按左右眼分别计算，结果就地展示 */
export type EyeGridRowFormula = {
  op: 'add' | 'sub' | 'mul' | 'div' | 'avg'
  operands: EyeGridFormulaOperand[]
  /** 结果保留小数位，默认 2 */
  precision?: number
}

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
  /** 行单位映射：行标签 -> 单位（eyeGrid / matrix），渲染为输入框右侧的单位格 */
  rowUnits?: Record<string, string>
  /** 行下拉映射：行标签 -> 选项；存在该行的配置时，该行渲染为下拉（eyeGrid） */
  rowOptions?: Record<string, string[]>
  /** 行占位提示：行标签 -> placeholder（eyeGrid） */
  rowPlaceholders?: Record<string, string>
  /** 只读行：这些行的单元格仅展示不可编辑（eyeGrid） */
  rowReadOnly?: string[]
  /** 行公式：行标签 -> 计算公式，单元格展示计算结果（eyeGrid） */
  rowFormulas?: Record<string, EyeGridRowFormula>
  /** 表格标题置于表头首格（eyeGrid）：为 true 时表头首格显示字段名，且不再在表格上方显示 */
  titleInHeader?: boolean
  /** 表头首列文字（eyeGrid）：为空字符串时该单元格留空；未设置时按 titleInHeader 取字段名或「检查项目」 */
  labelColumnHeader?: string
  /** 多选行（eyeGrid）：这些行渲染为可多选的标签，单元格值以英文逗号连接存储 */
  rowMultiSelect?: string[]
  /** 复选（checkbox）：勾选后展示在复选框右侧的文字，默认「是」 */
  checkboxText?: string
  /** 同行分组：相邻且同名的字段渲染在同一行（如「眼位」+「眼位备注」） */
  group?: string
  /** 卡片分组：相邻且同名的字段渲染在同一张子卡片内，值为卡片标题 */
  card?: string
  /** 内联布局：标签在左、控件在右（text / number / select） */
  inline?: boolean
  /** 内联布局的标签列宽度（px），默认 120 */
  labelWidth?: number
  /** 分隔元素样式：center 居中带两侧细线，group 分组小标题（divider） */
  dividerVariant?: 'center' | 'group'
}

export type DynamicFormValue = Record<string, any>
export type DynamicFormErrors = Record<string, string>
