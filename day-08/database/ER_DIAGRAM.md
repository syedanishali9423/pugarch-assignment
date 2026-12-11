```mermaid
erDiagram
  DEPARTMENTS ||--o{ EMPLOYEES : has
  DEPARTMENTS ||--o{ FACILITIES : manages
  FACILITIES ||--o{ INSPECTIONS : has
  FACILITIES ||--o{ COMPLAINTS : receives
  USERS ||--o{ INSPECTIONS : performs
```
