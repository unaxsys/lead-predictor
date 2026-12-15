// Whole people are required at every stage of the funnel.
function forecast(target, order, lead, prospect) {
  if (![target,order,lead,prospect].every(Number.isFinite) ||
      target < 0 || order <= 0 || lead <= 0 || prospect <= 0 ||
      lead > 100 || prospect > 100) return null;
  const up = n => Math.ceil(n - Number.EPSILON * n);
  const customers = up(target/order);
  const leads = up(customers*100/lead);
  const prospects = up(leads*100/prospect);
  return Number.isSafeInteger(prospects) ? [prospects,leads,customers] : null;
}
function duration(start,end) {
  const days = (Date.parse(end)-Date.parse(start))/86400000;
  return days >= 0 ? Math.max(1,Math.ceil(days/30.4375)) : 0;
}
if (typeof module !== 'undefined') module.exports = {forecast,duration};
