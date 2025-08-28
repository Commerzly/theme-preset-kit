// =============================================================================
// CONTENT EDITOR WIDGET PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import { ContentEditorWidgetProps } from "@/types/content-editor-widget";

// Main ContentEditorWidget Component
const ContentEditorWidget = ({
	content,
	settings,
	sectionClasses,
	containerClasses,
	style,
}: ContentEditorWidgetProps) => {
	// Don't render if no content
	if (!content) return null;

	return (
		<div 
			className={sectionClasses}
			style={style}
		>
			<div className={containerClasses}>
				<div
					className="html-content prose prose-sm sm:prose lg:prose-lg xl:prose-xl max-w-none"
					dangerouslySetInnerHTML={{
						__html: content,
					}}
				/>
			</div>
		</div>
	);
};

export default ContentEditorWidget;