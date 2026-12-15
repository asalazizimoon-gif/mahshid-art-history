export function normalizePersian(text: string = ""): string {
  return text
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .trim();
}

export function toPersianDigits(input: string | number = ""): string {
  const persianMap = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(input).replace(/\d/g, (digit) => persianMap[Number(digit)]);
}
