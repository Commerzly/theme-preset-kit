// =============================================================================
// CONTENT EDITOR WIDGET TYPES
// =============================================================================

import { WidgetSettings } from "./builder";

export interface ContentEditorWidgetProps {
	// Data
	content: string;

	// Styling
	settings: WidgetSettings;
	sectionClasses: string;
	containerClasses: string;
	style: React.CSSProperties;
}