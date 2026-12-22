import type { ReactNode } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/components/layout/MainLayout'
import { ProjectWizard } from '@/components/projects/wizard/ProjectWizard'
import { Centers } from '@/pages/centers'
import { CenterDetail } from '@/pages/centers/detail'
import { Dashboard } from '@/pages/dashboard'
import { Departments } from '@/pages/departments'
import { Dimensions } from '@/pages/dimensions'
import { Login } from '@/pages/login'
import { MiniProgram } from '@/pages/miniprogram'
import { ProjectDetail } from '@/pages/projects/detail'
import { ProjectList } from '@/pages/projects'
import { Profile } from '@/pages/profile'
import { Roles } from '@/pages/roles'
import { SystemLogs } from '@/pages/system/logs'
import { UiSpec } from '@/pages/ui-spec'
import { Users } from '@/pages/users'
import { UserCreate } from '@/pages/users/create'

// EDC 模块页面
import { ProjectListPage as EdcProjects } from '@/pages/edc/projects/ProjectListPage'
import ProjectDetailPage from '@/pages/edc/projects/ProjectDetailPage'
import ConfigureProjectPage from '@/pages/edc/projects/ConfigureProjectPage'
import SubjectDetailPage from '@/pages/edc/projects/SubjectDetailPage'
import { AppointmentPage as EdcAppointments } from '@/pages/edc/appointments/AppointmentPage'
import { TemplateCenterPage as EdcTemplates } from '@/pages/edc/templates/TemplateCenterPage'
import { TemplateBuilderPage as EdcTemplateBuilder } from '@/pages/edc/templates/TemplateBuilderPage'

// OPS 视光档案管理模块页面
import OpsProfileListPage from '@/pages/ops/profiles/ProfileListPage'
import OpsProfileDetailPage from '@/pages/ops/profiles/ProfileDetailPage'
import OpsFormConfigPage from '@/pages/ops/config/FormConfigPage'

import { useAuthStore } from '@/store/useAuthStore'

/** 登录守卫：未登录访问受保护路由时重定向到登录页 */
function RequireAuth({ children }: { children: ReactNode }) {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated)
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/index"
        element={
          <RequireAuth>
            <MainLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="projects" element={<ProjectList />} />
        <Route path="projects/:projectId" element={<ProjectDetail />} />
        <Route path="projects/create" element={<ProjectWizard />} />
        <Route path="dimensions" element={<Dimensions />} />
        <Route path="departments" element={<Departments />} />
        <Route path="centers" element={<Centers />} />
        <Route path="centers/:centerId" element={<CenterDetail />} />
        <Route path="roles" element={<Roles />} />
        <Route path="users" element={<Users />} />
        <Route path="users/create" element={<UserCreate />} />
        <Route path="system/logs" element={<SystemLogs />} />
        <Route path="profile" element={<Profile />} />
        <Route path="ui-spec" element={<UiSpec />} />
        
        {/* EDC 子系统路由 */}
        <Route path="edc/projects" element={<EdcProjects />} />
        <Route path="edc/projects/:projectId" element={<ProjectDetailPage />} />
        <Route path="edc/projects/:projectId/configure" element={<ConfigureProjectPage />} />
        <Route path="edc/projects/:projectId/subjects/:subjectId" element={<SubjectDetailPage />} />
        <Route path="edc/appointments" element={<EdcAppointments />} />
        <Route path="edc/templates" element={<EdcTemplates />} />
        <Route path="edc/templates/builder" element={<EdcTemplateBuilder />} />

        {/* OPS 视光档案管理子系统路由 */}
        <Route path="ops/profiles" element={<OpsProfileListPage />} />
        <Route path="ops/profiles/:profileId" element={<OpsProfileDetailPage />} />
        <Route path="ops/config" element={<OpsFormConfigPage />} />
      </Route>
      <Route path="/miniprogram" element={<MainLayout />}>
        <Route index element={<MiniProgram />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
