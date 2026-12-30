namespace WMM.TradeNS;

public static class TradeUtils
{
    public static async Task<double> GetProductAvailableAmount(int depotId, int productId, IOfficeContext officeContext)
    {
        return await officeContext.DbContext.Set<TradeProductAssignment>()
            .Where(a => a.Trade.DepotId == depotId && a.ProductId == productId)
            .SumAsync(a => a.Amount);
    }
}