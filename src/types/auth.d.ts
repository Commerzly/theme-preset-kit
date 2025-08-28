export interface LoginFormData {
	phone: string;
	password: string;
	otp?: string;
}

export interface RegisterFormData {
	name: string;
	phone: string;
	email?: string;
	password: string;
	confirmPassword: string;
}
