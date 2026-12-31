/**
 * Is gold (XAUUSD) open right now, and when does that change?
 *
 *   goldHours()                    -> { open: true, next: Date }
 *   goldHours(new Date("..."))     -> the same for any moment
 *
 * The rules most brokers follow, in New York time: open from Sunday 18:00 to Friday 17:00, with a break
 * from 17:00 to 18:00 every weekday. Gold stays shut on New Year's Day, Good Friday and Christmas.
 * New York time keeps this right when the clocks change. Your broker may differ by a few minutes.
 */
function goldHours(now) {
  now = now || new Date();
  var HOUR = 36e5, open = isOpen(now), next = new Date(Math.floor(now / HOUR) * HOUR + HOUR);
  while (isOpen(next) === open) next = new Date(+next + HOUR);   // every change falls on a full hour
  return { open: open, next: next };

  function isOpen(t) {
    var p = {}, day;
    new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric" })
      .formatToParts(t).forEach(function (x) { p[x.type] = +x.value; });
    day = new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay();
    if (p.hour === 17 || day === 6 || (day === 0 && p.hour < 18) || (day === 5 && p.hour >= 17)) return false;
    return !(p.hour < 18 && holiday(p.year, p.month, p.day)) && !(p.hour >= 17 && holiday(p.year, p.month, p.day + 1));
  }

  function holiday(y, m, d) {
    var t = new Date(Date.UTC(y, m - 1, d)), wd = t.getUTCDay(), key;
    y = t.getUTCFullYear(); m = t.getUTCMonth() + 1; d = t.getUTCDate(); key = m * 100 + d;
    if ((key === 101 && wd) || (key === 102 && wd === 1)) return true;                                          // New Year's Day
    if ((key === 1225 && wd && wd !== 6) || (key === 1224 && wd === 5) || (key === 1226 && wd === 1)) return true; // Christmas
    if (wd !== 5) return false;                                                                                  // Good Friday
    var a = y % 19, b = Math.floor(y / 100), c = y % 100,
      e = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30,
      f = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - e - (c % 4)) % 7,
      n = e + f - 7 * Math.floor((a + 11 * e + 22 * f) / 451) + 114,
      friday = Date.UTC(y, Math.floor(n / 31) - 1, (n % 31) + 1) - 2 * 864e5;
    return +t === friday;
  }
}
if (typeof module !== "undefined") module.exports = goldHours;
