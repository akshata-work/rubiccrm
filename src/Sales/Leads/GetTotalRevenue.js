export const GetTotalRevenue = (revenue,annually_revenue,monthly_revenue) =>
{
    const revenue_amt = revenue ? parseFloat(revenue) : 0
    const annually_revenue_amt = annually_revenue ? parseFloat(annually_revenue) : 0
    const monthly_revenue_amt = monthly_revenue ? parseFloat(monthly_revenue) : 0
    const total = (revenue_amt + annually_revenue_amt + monthly_revenue_amt).toFixed(2)
    return total
}