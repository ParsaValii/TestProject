namespace WMM.TradeNS;

[Injectable(typeof(IStockThresholdLoader))]
public class StockThresholdLoader(IOfficeContextAccessor officeContextAccessor) : IStockThresholdLoader
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<StockThreshold> GetStockThreshold(int id)
    {
        var target = await OfficeContext.DbContext.Set<StockThreshold>()
            .Include(t => t.Product)
            .Include(t => t.Depot)
            .Include(t => t.Receiver)
            .Where(t => t.Id == id)
            .SingleAsync();

        await OfficeContext.DbContext.Set<StockThresholdEvent>()
            .Where(e => e.TargetId == id)
            .Include(e => e.Creator)
            .LoadAsync();

        return target;
    }
}
