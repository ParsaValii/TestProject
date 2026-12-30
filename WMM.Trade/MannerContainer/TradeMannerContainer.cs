namespace WMM.TradeNS;

[Injectable(typeof(ITradeMannerContainer))]
public class TradeMannerContainer(IOfficeContextAccessor officeContextAccessor)
    : ITradeMannerContainer
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<IOfficeActionTarget> GetTarget(OfficeActionViewModel model)
    {
        var loader = OfficeContext.GetRequiredService<TradeLoader>();

        return await loader.GetTrade(
            model.Id,
            includeEvents: true);
    }
}