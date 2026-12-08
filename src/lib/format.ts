const dateTime = new Intl.DateTimeFormat("en-PK", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Karachi" });

export const formatDateTime = (d: Date) => dateTime.format(d);

/** 03001234567 -> 923001234567 for wa.me links. */
export const toWhatsAppNumber = (phone: string) => phone.replace(/\D/g, "").replace(/^0/, "92");
