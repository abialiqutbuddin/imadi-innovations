import type { CaseStudyContent } from './case-study-types'

/** Supported by Tijarat HR Portal's product map, onboarding and policy documentation. */
export const ownedProductCaseStudies: Record<string, CaseStudyContent> = {
  'tijarat-hr-portal': {
    summary:
      'Our HR product connects company setup, employee records, attendance, leave, loans, approvals and payroll.',
    challenge:
      'HR teams work across employee records, attendance, requests and monthly pay. Those areas need to share the same employee context while employees, managers and administrators have different access and approval responsibilities.',
    solution:
      'We built a company workspace with guided setup, employee profiles, time and request workflows, salary administration and configurable permissions. Company policies, documents and reporting support the work around those records.',
    overview: [
      'Tijarat HR Portal is software developed and sold by Imadi Innovations. It brings employee administration, attendance, leave, loans and payroll into a single company workspace, with different views for employees, approvers and HR teams.',
      'Company setup covers employer identity, organizational structure, working hours, leave, benefits, approval roles and documents. A demonstration helps identify which modules, integrations and configuration a business needs before setup is scoped.',
    ],
    workflowTitle: 'From company setup to monthly payroll',
    workflow: [
      {
        title: 'Set up the company',
        description:
          'Define employer details, work locations, policies, documents, approval roles and user access.',
      },
      {
        title: 'Maintain employee records',
        description:
          'Bring personal and official details, assignments and documents into the employee profile.',
      },
      {
        title: 'Review time and requests',
        description:
          'Work with attendance, shifts, leave and loans through the relevant employee and approver views.',
      },
      {
        title: 'Prepare payroll',
        description:
          'Review salary configuration, payroll groups and reports, then carry out the permitted processing actions.',
      },
    ],
    storyTitle: 'Configuration around the company',
    story: [
      {
        title: 'A guided setup path',
        paragraphs: [
          'The company setup checklist brings employer details, organization, working hours, leave, pay, access and documents into one sequence. Steps can be skipped and revisited as the organization prepares its setup.',
        ],
      },
      {
        title: 'One employee context',
        paragraphs: [
          'The profile connects personal and official information with documents, attendance, leave, loans and pay-related views. Employee self-service and administrative access follow their respective permissions.',
        ],
      },
      {
        title: 'Review before processing',
        paragraphs: [
          'Attendance and requests sit alongside configured policies and approvals. Salary setup, payroll groups and reporting provide a review path for the team responsible for monthly pay. Product modules, local payroll rules and integrations are agreed during scoping.',
        ],
      },
    ],
    outcomes: [
      {
        value: 'Company setup',
        label: 'Identity, policies and access',
        description: 'A guided checklist gives the installation a defined configuration path.',
      },
      {
        value: 'Employee records',
        label: 'Profiles and documents',
        description: 'Related employee details and workflows share the same profile context.',
      },
      {
        value: 'Time and requests',
        label: 'Attendance, leave and loans',
        description: 'Employee actions and approver review have dedicated screens.',
      },
      {
        value: 'Payroll tools',
        label: 'Salary review and reporting',
        description:
          'Salary configuration and permitted processing actions support payroll administration.',
      },
    ],
  },
}
