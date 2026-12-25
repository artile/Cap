// UTC and one locale: the server and the browser must write the same text.
const format = new Intl.DateTimeFormat("en-GB", {
	day: "numeric",
	month: "short",
	year: "numeric",
	timeZone: "UTC",
});

export const formatDeleteDate = (iso: string) => format.format(new Date(iso));
