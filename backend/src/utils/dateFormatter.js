import { format, isValid, toDate } from "date-fns";
import { enGB, fr } from "date-fns/locale";
import { AppError } from "./apiResponse.js";

function normalizeDate(input) {
    const date = toDate(input);
    if (!isValid(date)) {
        throw new AppError("Invalid date value provided to formatter", 400);
    }
    return date;
}

// Short numeric dates (06/12/2026)
export function formatShortEnGB(date) {
    return format(normalizeDate(date), "P", { locale: enGB });
}

export function formatShortFrFR(date) {
    return format(normalizeDate(date), "P", { locale: fr });
}

// Short-month dates (6 Dec 2026 / 6 déc. 2026)
export function formatShortMonthEnGB(date) {
    return format(normalizeDate(date), "d MMM yyyy", { locale: enGB });
}

export function formatShortMonthFrFR(date) {
    return format(normalizeDate(date), "d MMM yyyy", { locale: fr });
}
