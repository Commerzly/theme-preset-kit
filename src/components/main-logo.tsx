"use client";

import { CSSProperties } from "react";
import { getS3ImageUrl } from "../lib/utils";

interface Props {
	className?: string;
	style?: CSSProperties;
	logo?: string;
}

const MainLogo = ({ logo, className = "" }: Props) => {
	// Mock shop config - in real implementation this would come from context/store
	const shop = {
		logo: logo || "/placeholder-logo.png",
		name: "Store Name"
	};

	const mainLogo = logo || shop?.logo;

	if (!mainLogo) return null;

	return (
		<div className={`flex items-center ${className}`}>
			<img
				src={mainLogo ? getS3ImageUrl(mainLogo, "MEDIA") : ""}
				alt={shop?.name || "logo"}
				className="w-full max-h-[50px] max-w-[180px] object-contain"
			/>
		</div>
	);
};

export default MainLogo;