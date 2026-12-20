import type { BuilderField, DynamicFormValue } from './types'
import CheckboxField from './fields/CheckboxField'
import DateField from './fields/DateField'
import DividerField from './fields/DividerField'
import DynamicListField from './fields/DynamicListField'
import EyeGridField from './fields/EyeGridField'
import LabelTableField from './fields/LabelTableField'
import MatrixField from './fields/MatrixField'
import MultiSelectField from './fields/MultiSelectField'
import NumberField from './fields/NumberField'
import RadioField from './fields/RadioField'
import SectionField from './fields/SectionField'
import SelectField from './fields/SelectField'
import TextareaField from './fields/TextareaField'
import TextField from './fields/TextField'

type DynamicFieldRendererProps = {
  field: BuilderField
  value: any
  readOnly?: boolean
  error?: string
  /** 同一份表单的完整数据，供字段（如 eyeGrid 行公式）跨字段引用 */
  context?: DynamicFormValue
  onChange: (value: any) => void
}

export default function DynamicFieldRenderer({
  field,
  value,
  readOnly,
  error,
  context,
  onChange,
}: DynamicFieldRendererProps) {
  switch (field.type) {
    case 'section':
      return <SectionField title={field.sectionTitle || field.label} />

    case 'divider':
      return <DividerField label={field.label} variant={field.dividerVariant} />

    case 'text':
      return (
        <TextField
          label={field.label}
          value={value || ''}
          placeholder={field.placeholder}
          required={field.required}
          readOnly={readOnly}
          error={error}
          unit={field.unit}
          inline={field.inline}
          labelWidth={field.labelWidth}
          onChange={onChange}
        />
      )

    case 'number':
      return (
        <NumberField
          label={field.label}
          value={value || ''}
          placeholder={field.placeholder}
          required={field.required}
          readOnly={readOnly}
          error={error}
          unit={field.unit}
          inline={field.inline}
          labelWidth={field.labelWidth}
          onChange={onChange}
        />
      )

    case 'date':
      return (
        <DateField
          label={field.label}
          value={value || ''}
          required={field.required}
          readOnly={readOnly}
          error={error}
          onChange={onChange}
        />
      )

    case 'select':
      return (
        <SelectField
          label={field.label}
          value={value || ''}
          required={field.required}
          options={field.options || []}
          placeholder={field.placeholder}
          readOnly={readOnly}
          error={error}
          inline={field.inline}
          labelWidth={field.labelWidth}
          onChange={onChange}
        />
      )

    case 'radio':
      return (
        <RadioField
          label={field.label}
          value={value || ''}
          required={field.required}
          options={field.options || []}
          readOnly={readOnly}
          onChange={onChange}
        />
      )

    case 'checkbox':
      return (
        <CheckboxField
          label={field.label}
          value={!!value}
          text={field.checkboxText}
          readOnly={readOnly}
          onChange={onChange}
        />
      )

    case 'multiSelect':
      return (
        <MultiSelectField
          label={field.label}
          value={Array.isArray(value) ? value : []}
          options={field.options || []}
          placeholder={field.placeholder}
          readOnly={readOnly}
          onChange={onChange}
        />
      )

    case 'textarea':
      return (
        <TextareaField
          label={field.label}
          value={value || ''}
          placeholder={field.placeholder}
          required={field.required}
          readOnly={readOnly}
          error={error}
          onChange={onChange}
        />
      )

    case 'eyeGrid':
      return (
        <EyeGridField
          label={field.label}
          rows={field.rows || []}
          rowUnits={field.rowUnits}
          rowOptions={field.rowOptions}
          rowPlaceholders={field.rowPlaceholders}
          rowReadOnly={field.rowReadOnly}
          rowFormulas={field.rowFormulas}
          titleInHeader={field.titleInHeader}
          labelColumnHeader={field.labelColumnHeader}
          rowMultiSelect={field.rowMultiSelect}
          placeholder={field.placeholder}
          value={value || {}}
          readOnly={readOnly}
          context={context}
          onChange={onChange}
        />
      )

    case 'labelTable':
      return (
        <LabelTableField
          labelColumnHeader={field.labelColumnHeader}
          columns={field.columns}
          rows={field.rows || []}
          rowUnits={field.rowUnits}
          rowOptions={field.rowOptions}
          rowPlaceholders={field.rowPlaceholders}
          rowReadOnly={field.rowReadOnly}
          placeholder={field.placeholder}
          value={value || {}}
          readOnly={readOnly}
          onChange={onChange}
        />
      )

    case 'matrix':
      return (
        <MatrixField
          label={field.label}
          rows={field.rows || []}
          cols={field.cols || []}
          rowUnits={field.rowUnits}
          value={value || {}}
          readOnly={readOnly}
          onChange={onChange}
        />
      )

    case 'dynamicList':
      return (
        <DynamicListField
          label={field.label}
          columns={field.columns || []}
          value={value || []}
          readOnly={readOnly}
          onChange={onChange}
        />
      )

    default:
      return null
  }
}
