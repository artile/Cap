/** The one place for the name of the product. */
export const brand = {
	company: "MyRemotely",
	/** Own name of the product. Empty: the logo is the lockup of the company alone. */
	product: "Remocast",
	/** How a sentence names the product: "Sign in to …". */
	get name() {
		return this.product || `${this.company} Video`;
	},
	description: "Screen videos with voice and comments.",
	site: "https://myremotely.ai/",
	supportEmail: "info@myremotely.ai",
	termsUrl: "https://myremotely.ai/terms/",
	privacyUrl: "https://myremotely.ai/privacy/",
};
