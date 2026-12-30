namespace WMM.TradeNS;

[Injectable]
public class TradeLoader(IOfficeContextAccessor officeContextAccessor)
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<Trade> GetTrade(
        int id,
        bool includeEvents = false)
    {
        var result = await OfficeContext.DbContext.Set<Trade>()
            .Include(t => t.Depot)
            .SingleAsync(t => t.Id == id);

        await OfficeContext.DbContext.Set<TradeProductAssignment>()
            .Where(a => a.TradeId == id)
            .Include(a => a.Product)
            .ThenInclude(p => p.UnitOfMeasure)
            .LoadAsync();

        if (includeEvents)
        {
            await OfficeContext.DbContext.Set<TradeEvent>()
                .Where(e => e.TargetId == id)
                .Include(e => e.Creator)
                .LoadAsync();
        }

        return result;
    }
}
