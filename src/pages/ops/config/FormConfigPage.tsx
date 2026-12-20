import { ArrowLeft, RotateCcw, Save, Check, Plus, Monitor } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import type { DragEndEvent } from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import { useHeaderStore } from '../../../store/useHeaderStore'
import { useOpsStore } from '../../../store/useOpsStore'
import { defaultOpsSchema, getSchemaTabs } from '../../../data/ops/formSchema'
import { useBuilderFields } from '../../../modules/edc/form-engine/hooks/useBuilderFields'
import { createFieldByType } from '../../../modules/edc/form-engine/utils/createFieldByType'
import BuilderPalette from '../../../modules/edc/templates/components/BuilderPalette'
import BuilderCanvas from '../../../modules/edc/templates/components/BuilderCanvas'
import BuilderPropertyPanel from '../../../modules/edc/templates/components/BuilderPropertyPanel'
import EmptyState from '../../../components/common/EmptyState'
import { classNames } from '../../../lib/classNames'
import type { BuilderField } from '../../../types/ops'

export default function FormConfigPage() {
  const setTitle = useHeaderStore((state) => state.setTitle)
  const schema = useOpsStore((state) => state.schema)
  const setSchema = useOpsStore((state) => state.setSchema)

  useEffect(() => {
    setTitle('表单配置', '按 Tab 配置每位医生关注的患者档案字段（复用表单构建器）', [
      { text: '视光医生', color: 'emerald' },
      { text: '超级管理员', color: 'purple' },
    ])
  }, [setTitle])

  const {
    fields,
    setFields,
    selectedField,
    selectedFieldId,
    setSelectedFieldId,
    addField,
    updateField,
    deleteField,
    deleteSection,
    duplicateField,
    duplicateSection,
    toggleSectionCollapse,
    addFieldToSection,
    moveSection,
  } = useBuilderFields(schema)

  const [savedJson, setSavedJson] = useState(() => JSON.stringify(schema))
  const [justSaved, setJustSaved] = useState(false)
  const [activeTabId, setActiveTabId] = useState('')

  const currentJson = JSON.stringify(fields)
  const dirty = currentJson !== savedJson
  const tabs = useMemo(() => getSchemaTabs(fields), [fields])

  // 保证当前选中的 Tab 始终有效（默认第一个）
  useEffect(() => {
    if (tabs.length === 0) {
      if (activeTabId) setActiveTabId('')
      return
    }
    if (!tabs.some((t) => t.id === activeTabId)) {
      setActiveTabId(tabs[0].id)
    }
  }, [tabs, activeTabId])

  const activeSection = useMemo(
    () => fields.find((f) => f.id === activeTabId && f.type === 'section') || null,
    [fields, activeTabId]
  )

  // 画布只展示当前 Tab 的容器及其字段，与档案详情页的 Tab 行为保持一致
  const canvasFields = useMemo(() => {
    if (!activeSection) return fields
    return [activeSection, ...fields.filter((f) => f.sectionId === activeSection.id)]
  }, [fields, activeSection])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return
    const activeType = active.data.current?.type

    if (activeType === 'palette') {
      const fieldType = active.data.current?.fieldType
      const newField = createFieldByType(fieldType)
      if (newField.type !== 'section') {
        // 新字段落到拖拽目标容器，或当前 Tab 中
        const overSection = fields.find((f) => f.id === over.id && f.type === 'section')
        const targetSectionId = overSection?.id || activeSection?.id
        if (targetSectionId) {
          newField.sectionId = targetSectionId
        } else {
          const sectionFields = fields.filter((f) => f.type === 'section')
          const lastSectionId = sectionFields[sectionFields.length - 1]?.id
          if (lastSectionId) newField.sectionId = lastSectionId
        }
      }
      if (over.id === 'canvas') {
        setFields((prev) => [...prev, newField])
      } else {
        const overIndex = fields.findIndex((f) => f.id === over.id)
        if (overIndex >= 0) {
          setFields((prev) => {
            const next = [...prev]
            next.splice(overIndex + 1, 0, newField)
            return next
          })
        } else {
          setFields((prev) => [...prev, newField])
        }
      }
      setSelectedFieldId(newField.id)
    } else if (activeType === 'canvas-item') {
      if (active.id !== over.id) {
        setFields((prev) => {
          const oldIndex = prev.findIndex((f) => f.id === active.id)
          const newIndex = prev.findIndex((f) => f.id === over.id)
          return arrayMove(prev, oldIndex, newIndex)
        })
      }
    } else if (activeType === 'canvas-section') {
      if (active.id !== over.id) {
        const oldIdx = fields.findIndex((f) => f.id === active.id)
        const newIdx = fields.findIndex((f) => f.id === over.id)
        moveSection(active.id as string, newIdx < oldIdx ? 'up' : 'down')
      }
    }
  }

  const handleAddTab = () => {
    const field: BuilderField = createFieldByType('section')
    field.sectionTitle = `新 Tab ${tabs.length + 1}`
    field.label = field.sectionTitle
    setFields((prev) => [...prev, field])
    setActiveTabId(field.id)
    setSelectedFieldId(field.id)
  }

  const handleSave = () => {
    setSchema(fields)
    setSavedJson(currentJson)
    setJustSaved(true)
    window.setTimeout(() => setJustSaved(false), 1800)
  }

  const handleReset = () => {
    setFields(defaultOpsSchema)
    setActiveTabId(defaultOpsSchema[0]?.id || '')
    setSelectedFieldId(defaultOpsSchema[0]?.id || null)
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="flex h-[calc(100vh-80px)] flex-col space-y-4 p-6">
        <div className="flex shrink-0 items-center justify-between">
          <Link
            to="/index/ops/profiles"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-700"
          >
            <ArrowLeft className="w-4 h-4" />
            返回档案列表
          </Link>
          <div className="flex items-center gap-2">
            {dirty && (
              <span className="text-xs font-medium text-amber-600">有未保存的改动</span>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="w-4 h-4" />
              恢复默认
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={!dirty && !justSaved}
              className={classNames(
                'inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-sm font-medium text-white shadow-sm',
                justSaved ? 'bg-emerald-600' : 'bg-brand-600 hover:bg-brand-700 disabled:opacity-60'
              )}
            >
              {justSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              {justSaved ? '已保存' : '保存配置'}
            </button>
          </div>
        </div>

        <div className="flex flex-1 gap-6 overflow-hidden">
          <div className="flex w-[300px] shrink-0 flex-col gap-4">
            <div className="flex-1 min-h-0">
              <BuilderPalette onAdd={(type) => addField(type)} hideCustomBlocks />
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-4">
            <div className="flex shrink-0 flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="mr-1 flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                <Monitor className="w-4 h-4 text-slate-400" />
                Tab 列表
              </div>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTabId(tab.id)
                    setSelectedFieldId(tab.id)
                  }}
                  className={classNames(
                    'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
                    activeTabId === tab.id
                      ? 'border-brand-500 bg-brand-50 text-brand-600'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  )}
                >
                  {tab.sectionTitle || tab.label}
                </button>
              ))}
              <button
                type="button"
                onClick={handleAddTab}
                className="inline-flex items-center gap-1 rounded-lg border border-dashed border-brand-300 px-3 py-1.5 text-xs font-medium text-brand-600 hover:bg-brand-50"
              >
                <Plus className="w-3.5 h-3.5" />
                新增 Tab
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-inner">
              <div className="flex h-12 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-800">动态画布</span>
                  <span className="text-xs text-slate-500">
                    画布仅显示当前 Tab，容器内字段即该 Tab 的内容；切换上方 Tab 即可编辑其他内容
                  </span>
                </div>
              </div>
              <div className="flex flex-1 justify-center overflow-auto p-6">
                <div className="w-full max-w-3xl">
                  <BuilderCanvas
                    fields={canvasFields}
                    selectedFieldId={selectedFieldId}
                    onSelect={setSelectedFieldId}
                    onDuplicateField={duplicateField}
                    onDeleteField={deleteField}
                    onDuplicateSection={duplicateSection}
                    onDeleteSection={deleteSection}
                    onToggleSectionCollapse={toggleSectionCollapse}
                    onAddFieldToSection={(id) => addFieldToSection('text', id)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex w-[340px] shrink-0 flex-col gap-4">
            <div className="flex min-h-[45%] max-h-[55%] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex h-12 shrink-0 items-center border-b border-slate-100 bg-slate-50/50 px-5 font-semibold text-slate-800">
                属性配置
              </div>
              <div className="flex-1 overflow-auto p-5">
                {selectedField ? (
                  <BuilderPropertyPanel field={selectedField} onChange={updateField} />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <EmptyState title="未选择组件" description="请在中间画布选择一个组件以配置其属性" />
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex h-12 shrink-0 items-center border-b border-slate-100 bg-slate-50/50 px-5 font-semibold text-slate-800">
                节点 JSON
              </div>
              <div className="flex flex-1 flex-col overflow-hidden">
                {selectedField ? (
                  <textarea
                    value={JSON.stringify(selectedField, null, 2)}
                    onChange={(e) => {
                      try {
                        const parsed = JSON.parse(e.target.value)
                        if (parsed && typeof parsed === 'object') {
                          updateField(selectedField.id, parsed)
                        }
                      } catch {
                        // 输入中 JSON 不合法时忽略
                      }
                    }}
                    className="h-full w-full resize-none bg-slate-800 p-4 font-mono text-sm text-slate-100 outline-none"
                    spellCheck={false}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-5">
                    <EmptyState title="无节点数据" description="选择组件后可在此直接编辑 JSON" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DndContext>
  )
}
