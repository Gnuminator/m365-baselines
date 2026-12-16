---
source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/orgdata-attributes
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "JHajn0av9kVBfM17tztYC8Acjow="
last_modified: Fri, 04 Dec 2026 21:09:16 GMT
learn_updated_at: 2026-10-28T23:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/org-data-service/import/orgdata-attributes
sha256: 9ad9ba1947c464eec4601fbf7ddd516f79518ece42ad4729f1622061f69b1635
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft 365 Organizational Data Service - Attribute reference - Microsoft 365 Apps

Microsoft 365 Organizational Data Service supports two types of organizational data attributes: reserved attributes and custom attributes.

## Reserved attributes

Reserved attributes are attributes with a predefined meaning in Microsoft 365. Microsoft defines what each attribute represents so that supported Microsoft applications and services can consistently recognize and use the data.

For example, attributes such as Organization, Job Title, Cost Center, and Company have an established meaning. When you map data from your source system to a reserved attribute, Microsoft 365 understands what that data represents and supported experiences can use it accordingly.

Use a reserved attribute when your organizational data corresponds to an attribute already defined by Microsoft 365.

Use the table below to identify the appropriate reserved attribute for your data and whether the downstream apps support it (Yes or No).

| Reserved attribute name | Microsoft 365 Profile | Viva Insights (including Copilot Dashboard) | Viva Glint | People Skills |
| --- | --- | --- | --- | --- |
| Microsoft\_PersonEmail | Yes | Yes | Yes | No |
| Microsoft\_FirstName | Yes | No | Yes | No |
| Microsoft\_LastName | Yes | No | Yes | No |
| Microsoft\_DisplayName | Yes | No | Yes | No |
| Microsoft\_JobTitle | Yes | Yes | Yes | No |
| Microsoft\_JobDiscipline | Yes | Yes | Yes | No |
| Microsoft\_LevelDesignation | Yes | Yes | Yes | No |
| Microsoft\_Layer | Yes | Yes | Yes | No |
| Microsoft\_Company | Yes | Yes | Yes | No |
| Microsoft\_CompanyCode | Yes | Yes | Yes | No |
| Microsoft\_Organization | Yes | Yes | Yes | No |
| Microsoft\_CompanyOfficeLocation | Yes | Yes | Yes | No |
| Microsoft\_CompanyPostOfficeBox | Yes | Yes | Yes | No |
| Microsoft\_CompanyOfficeStreet | Yes | Yes | Yes | No |
| Microsoft\_CompanyOfficeCity | Yes | Yes | Yes | No |
| Microsoft\_CompanyOfficeState | Yes | Yes | Yes | No |
| Microsoft\_CompanyOfficeCountryOrRegion | Yes | Yes | Yes | No |
| Microsoft\_CompanyOfficePostalCode | Yes | Yes | Yes | No |
| Microsoft\_ManagerEmail | Yes | Yes | Yes | No |
| Microsoft\_EmploymentType | Yes | Yes | Yes | No |
| Microsoft\_SecondaryJobTitle | Yes | No | No | Yes |
| Microsoft\_HireDate | Yes | Yes | Yes | No |
| Microsoft\_EmployeeID | Yes | No | Yes | No |
| Microsoft\_CostCenter | Yes | Yes | Yes | No |
| Microsoft\_Division | Yes | Yes | Yes | No |
| Microsoft\_Phone | Yes | No | No | No |
| Microsoft\_AssistantsEmail | Yes | No | No | No |
| Microsoft\_DotLineManagersEmailAndLabel | Yes | No | No | No |
| Microsoft\_UserSkillNames | No | No | No | Yes |
| Microsoft\_HourlyRate | No | Yes | No | No |
| Microsoft\_SupervisorIndicator | No | Yes | Yes | No |
| Microsoft\_WeeklyBadgeOnsiteDays | No | Yes | No | No |
| Microsoft\_GlintEmploymentStatus | No | No | Yes | No |
| Microsoft\_ManagerID | No | No | Yes | No |
| Microsoft\_EndDate | No | No | Yes | No |
| Microsoft\_EmploymentStatus | No | Yes | No | No |

## Attribute description

| Reserved attribute name | Description | Data type | Example |
| --- | --- | --- | --- |
| Microsoft\_PersonEmail | Unique identifier for an employee record. It can be the employee's primary SMTP address or email alias. | Email | person.name@contoso.com |
| Microsoft\_FirstName | First name of the employee. | String | Alexa |
| Microsoft\_LastName | Last name of the employee. | String | Smith |
| Microsoft\_DisplayName | Preferred name of employee to display. This is the public display name an employee chooses to list. | String | Alexa Smith |
| Microsoft\_JobTitle | The public facing job title of the employee. | String | Software engineer |
| Microsoft\_JobDiscipline | The discipline that an employee belongs to. For more actionable insights, avoid using too few or too many unique Job disciplines. This is the public job discipline. | String | Finance management |
| Microsoft\_LevelDesignation | Level that represents an employee's experience, management level, or seniority within the organization. This is whatever public level designation your company uses. | String | Director |
| Microsoft\_Layer | An employee's position within the organizational hierarchy, expressed as their distance from the top leader of the organization. For example, the CEO is at Layer 0. Avoid using too few or too many unique layers. This is the layer that's publicly available in your company. | Integer | 2 |
| Microsoft\_Company | The company name. | String | Contoso |
| Microsoft\_CompanyCode | The legal entity number of the company or its subdivision. | String | A2518 |
| Microsoft\_Organization | The internal organization or department name that an employee belongs to. | String | Financial Planning and Analysis |
| Microsoft\_CompanyOfficeLocation | An employee's company office location. This is a location code, like a building number, floor, or room. This shouldn't be an employee's home office or personal address. | String | 2N |
| Microsoft\_CompanyPostOfficeBox | The publicly available company office box number. | String | PO Box 12 |
| Microsoft\_CompanyOfficeStreet | The publicly available company office street address. | String | NE 12th Street |
| Microsoft\_CompanyOfficeCity | The publicly available office address city. | String | Redmond |
| Microsoft\_CompanyOfficeState | The publicly available company office state. | String | Washington |
| Microsoft\_CompanyOfficeCountryOrRegion | The publicly available company office country or region. It's a free-format string value, for example, "United States". | String | United States |
| Microsoft\_CompanyOfficePostalCode | The publicly available company office postal code. | String | 98004 |
| Microsoft\_ManagerEmail | Unique identifier for an employee's manager. It can be the manager's primary SMTP address or email alias. For CEOs, this can be left blank. | Email | manager.name@contoso.com |
| Microsoft\_EmploymentType | Used to classify employees based on their employment type. | String | Regular |
| Microsoft\_SecondaryJobTitle | The secondary job title for the employee. | String | Software engineer |
| Microsoft\_HireDate | The date an employee began employment. If an employee has multiple hire dates, it's best to use the most recent hire date. Viva Glint uses Hire Date to derive Tenure groups. | DateTime | 12/31/2021 |
| Microsoft\_EmployeeID | A unique identifier assigned to each employee. | String | E123456 |
| Microsoft\_CostCenter | The financial cost center to which the employee is assigned. | String | CC-7890 |
| Microsoft\_Division | The division or business unit the employee belongs to. | String | Human Resources |
| Microsoft\_Phone | The employee's work phone number. | String | 123-456-7890 |
| Microsoft\_DotLineManagersEmailAndLabel | Dotted-line manager who oversees an employee's work across projects or functions without being their direct manager, along with their relationship label. Supports multiple email or string values separated by semicolons. TupleList: Email | String | mgr1@contoso.com | tech lead; mgr2@contoso.com | project lead |  |
| Microsoft\_AssistantsEmail | Designated support person for an employee, who is typically an executive or senior leader. Responsible for calendar management, coordination, and administrative support. | TupleList: Email | adam@contoso.com; alex@contoso.com |
| Microsoft\_UserSkillNames | Skills the employee has, separated by a semi-colon. This value is used for Viva Skills inferencing, so it's important to make sure the field uploaded here is a field that you want to use to generate skills for your users. | String | Project management; organization |
| Microsoft\_HourlyRate | An employee's salary represented as an hourly rate. | Double | 50.25 |
| Microsoft\_SupervisorIndicator | The manager status of each employee as IC (individual contributor), Mngr (manager), or Mngr+ (manager of managers). | String (IC/Mngr/Mngr+) | Mngr |
| Microsoft\_WeeklyBadgeOnsiteDays | The actual average number of days per week that an employee works at the company's main worksite. Must be a number between 0 and 7. | Integer | 1 |
| Microsoft\_ManagerID | The employee ID of the manager. | String | E246801 |
| Microsoft\_EndDate | The date when an employee's association with the organization ends. | DateTime | 12/31/2021 |
| Microsoft\_EmploymentStatus | Indicates the current employment status of an individual within the organization. | String | Active |
| Microsoft\_GlintEmploymentStatus | Indicates the current employment status of an employee within the organization. Must be "ACTIVE" or "INACTIVE", in all caps. | String | ACTIVE |

## Attribute to app mapping

| Reserved attribute name | Property in Microsoft 365 User Profile schema | Property in Viva Insights |
| --- | --- | --- |
| Microsoft\_PersonEmail | N/A The email is converted to the Microsoft Entra objectId of the end user and is used for internal processing. | PersonID |
| Microsoft\_ManagerEmail | positions -&gt; manager -&gt; userId The email is converted to the Microsoft Entra objectId for the manager and is stored in the Microsoft 365 User Profile. | ManagerID |
| Microsoft\_DotLineManagersEmailAndLabel | positions-&gt;colleagues-&gt;userid, relationship = dotlinemanager | N/A |
| Microsoft\_AssistantsEmail | positions-&gt;colleagues-&gt;userid, relationship = assistant | N/A |
| Microsoft\_Organization | positions -&gt; positionDetail -&gt; companyDetail -&gt; department | Organization |
| Microsoft\_LevelDesignation | positions -&gt; positionDetail -&gt; level | LevelDesignation |
| Microsoft\_JobDiscipline | positions -&gt; positionDetail -&gt; role | FunctionType |
| Microsoft\_Layer | positions -&gt; positionDetail -&gt; layer | Layer |
| Microsoft\_FirstName | names -&gt; first | N/A |
| Microsoft\_LastName | names -&gt; last | N/A |
| Microsoft\_DisplayName | names -&gt; displayName | N/A |
| Microsoft\_JobTitle | positions -&gt; positionDetail -&gt; jobTitle | EmployeeJobTitle |
| Microsoft\_CompanyOfficeLocation | positions -&gt; positionDetail -&gt; companyDetail -&gt; officeLocation | Location |
| Microsoft\_CompanyPostOfficeBox | positions -&gt; positionDetail -&gt; companyDetail -&gt; physicalAddress -&gt; postOfficeBox | CompanyPostOfficeBox |
| Microsoft\_CompanyOfficeStreet | positions -&gt; positionDetail -&gt; companyDetail -&gt; physicalAddress -&gt; street | CompanyOfficeStreet |
| Microsoft\_CompanyOfficeCity | positions -&gt; positionDetail -&gt; companyDetail -&gt; physicalAddress -&gt; city | CompanyOfficeCity |
| Microsoft\_CompanyOfficeState | positions -&gt; positionDetail -&gt; companyDetail -&gt; physicalAddress -&gt; state | CompanyOfficeState |
| Microsoft\_CompanyOfficeCountryOrRegion | positions -&gt; positionDetail -&gt; companyDetail -&gt; physicalAddress -&gt; countryOrRegion | CountryOrRegion |
| Microsoft\_CompanyOfficePostalCode | positions -&gt; positionDetail -&gt; companyDetail -&gt; physicalAddress -&gt; postalCode | CompanyOfficePostalCode |
| Microsoft\_Company | positions -&gt; positionDetail -&gt; companyDetail -&gt; displayName | OrgCompany |
| Microsoft\_CompanyCode | positions -&gt; positionDetail -&gt; companyDetail -&gt;companyCode | OrgCompanyCode |
| Microsoft\_SecondaryJobTitle | positions -&gt; positionDetail -&gt; secondaryJobTitle | N/A |
| Microsoft\_EmploymentType | positions-&gt;positionDetail-&gt;EmployeeType | EmploymentType |
| Microsoft\_HireDate | anniversaries-&gt;date[type='originalHireDate'] | HireDate |
| Microsoft\_EmployeeID | positions-&gt;positionDetail-&gt;employeeid | N/A |
| Microsoft\_CostCenter | positions-&gt; positionDetail -&gt;company-&gt;costcenter | N/A |
| Microsoft\_Division | positions-&gt; positionDetail -&gt;company-&gt;division | N/A |
| Microsoft\_Phone | phones-&gt;number(type=business) | N/A |

## Custom attributes

Custom attributes are attributes that are specific to your organization's data and don't have a predefined meaning in Microsoft 365.

For example, your organization might maintain attributes such as Workforce Segment, Leadership Program, or Employee Population that are meaningful to your business but aren't represented by an existing reserved attribute.

Use a custom attribute when there isn't an appropriate reserved attribute to map for the information you want to import.

## How to choose attributes

When preparing your organizational data:

- Use a **reserved attribute** when one matches the meaning of your source data.
- Use a **custom attribute** when no reserved attribute accurately represents the data.
- Don't map data to a reserved attribute simply because the names are similar. The meaning of the data should align with the definition of the reserved attribute.
