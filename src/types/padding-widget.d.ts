// =============================================================================
// PADDING WIDGET TYPES
// =============================================================================

import { WidgetSettings } from "./builder";

export interface PaddingWidgetProps {
	// Data
	paddingValue: number;

	// Styling
	settings: WidgetSettings;
	sectionClasses: string;
	style: React.CSSProperties;
}