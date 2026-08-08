// =============================================================================
// CONTENT EDITOR WIDGET PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	ContentEditorWidgetProps, sanitizeHtml} from "../imports";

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
					className="html-content prose prose-sm sm:prose lg:prose-lg xl:prose-xl max-w-none text-ink prose-headings:font-display"
					dangerouslySetInnerHTML={{
						__html: sanitizeHtml(content),
					}}
				/>
			</div>
		</div>
	);
};

export default ContentEditorWidget;