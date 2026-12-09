# HR Portal name and screenshot refresh

The product display name is now **HR Portal** across Home, Products, the product page, the product case study, search metadata and screenshot descriptions. The owned-product grouping and company service positioning are unchanged. Existing URLs remain available.

The screenshot source is the real HR frontend demonstration set under `Tijarat HR Portal/outputs/hr-portal-dashboard-refresh-20261209/working/screenshots/`. Its provenance confirms locally intercepted fictional records and no production application/database changes. Organization, personal, team and payroll dashboards were captured on 9 December; the other module captures are from 4 December. These are application screenshots, without generated or redrawn UI.

| Source capture | Website image |
| --- | --- |
| `dashboard.png` | `hr-portal-dashboard-20261209.webp` |
| `dashboard-personal.png` | `hr-portal-personal-dashboard-20261209.webp` |
| `dashboard-team.png` | `hr-portal-team-dashboard-20261209.webp` |
| `dashboard-financial.png` | `hr-portal-payroll-dashboard-20261209.webp` |
| `company-setup.png` | `hr-portal-company-setup-20261204.webp` |
| `weekly-attendance.png` | `hr-portal-attendance-20261204.webp` |
| `role-permissions.png` | `hr-portal-permissions-20261204.webp` |
| `fixture-profile.png` | `hr-portal-profile-20261204.webp` |

Captures retain their aspect ratio and are encoded at 1920 pixels wide in WebP. Versioned filenames allow the CMS to keep previous uploads and avoid stale cached images. The organization dashboard is used on Products and as the case-study cover. Product and case-study galleries include all eight captures; existing additional editor images in the case-study gallery are retained.

Use `npm run content:refresh -- --only-hr-portal` to review the local CMS plan. Apply locally with `--apply`. Production publication uses the same scope with `--release`, a database/media backup, and `--apply-reviewed <digest>`; see [DEPLOYMENT.md](../DEPLOYMENT.md). Code deployments alone do not update CMS records.
