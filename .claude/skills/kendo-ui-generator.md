# Kendo UI Generator Skill

Use this skill when the user wants to generate UI components, pages, layouts, or dashboards using KendoReact. Invoke it when the user says things like "generate a dashboard", "create a form", "build a landing page", "make a grid", or any UI generation request involving Kendo components.

## How It Works

This skill uses the KendoReact MCP server (`@progress/kendo-react-mcp`) which provides an agentic UI generator with 6 tools:

| Tool | MCP Handle | Purpose |
|------|-----------|---------|
| **Orchestrator** | `#kendo_ui_generator` | Coordinates all tools for full-page generation |
| **Component Tool** | `#kendo_component_assistant` | Generates individual KendoReact components |
| **Layout Tool** | `#kendo_layout_assistant` | Applies CSS utility classes from Progress Design System |
| **Styling Tool** | `#kendo_style_assistant` | Creates custom styles and theme configurations |
| **Icon Tool** | `#kendo_icon_assistant` | Searches/retrieves icons from Progress Design System |
| **Accessibility Tool** | `#kendo_accessibility_assistant` | WCAG 2.2 Level AA guidance and accessibility fixes |

## Instructions

### For Full Pages / Dashboards / Multi-Section UIs

Use the orchestrator `#kendo_ui_generator` — it automatically coordinates layout, components, styling, icons, and accessibility.

Prompt pattern:
```
#kendo_ui_generator <detailed description of the page, sections, components, responsive requirements>
```

### For Targeted Tasks

Use the specific tool handle directly:

- **Adding/modifying layout**: `#kendo_layout_assistant <layout changes>`
- **Creating a specific component** (Grid, Chart, Form, etc.): `#kendo_component_assistant <component details>`
- **Theming / dark mode / color schemes**: `#kendo_style_assistant <styling request>`
- **Finding icons**: `#kendo_icon_assistant <icon needs>`
- **Fixing accessibility issues**: `#kendo_accessibility_assistant <a11y concern>`

### Best Practices

1. **Start with the orchestrator** for new pages — it coordinates all tools automatically.
2. **Use specific tool handles** when modifying an existing page (e.g., just adding a section or fixing styles).
3. **Be specific in prompts** — mention column counts, responsive breakpoints, component types (Grid, Chart, Scheduler, etc.), data shapes, and interaction requirements.
4. **Attach existing files as context** when modifying or extending existing pages.
5. **Specify responsiveness** — mention mobile/tablet/desktop layouts explicitly.
6. **Review generated code** before committing — always validate the output.

### Example Prompts

**Full dashboard:**
```
#kendo_ui_generator Build a system dashboard with KPI cards (CPU, memory, errors), a line chart for API response times, a bar chart for requests per service, a deployment history table, and an alerts panel. Make it responsive: 3 columns on desktop, 2 on tablet, 1 on mobile.
```

**Single component:**
```
#kendo_component_assistant Create a Grid with paging, sorting, and filtering for a product catalog with columns: name, category, price, stock, rating.
```

**Layout modification:**
```
#kendo_layout_assistant Replace the carousel section with a responsive 3-column grid (3 desktop, 2 tablet, 1 mobile) using Progress Design System utility classes.
```

**Styling:**
```
#kendo_style_assistant Generate a dark mode theme with dark backgrounds, light text, subtle border radius, and increased spacing.
```

**Icons:**
```
#kendo_icon_assistant Find appropriate icons for a navigation bar with Home, Settings, User Profile, and Notifications.
```

**Accessibility:**
```
#kendo_accessibility_assistant Improve screen reader accessibility for an employee data table with proper header structure and ARIA labels.
```
