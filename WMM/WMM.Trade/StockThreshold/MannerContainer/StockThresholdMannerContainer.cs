namespace WMM.TradeNS;

[Injectable(typeof(IStockThresholdMannerContainer))]
public class StockThresholdMannerContainer(IOfficeContextAccessor officeContextAccessor) : IStockThresholdMannerContainer
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<IOfficeActionTarget> GetTarget(OfficeActionViewModel model)
    {
        var loader = OfficeContext.GetRequiredService<IStockThresholdLoader>();

        return await loader.GetStockThreshold(model.Id);
    }

    [OfficeActionLinkValues(StockThresholdAction.EditStockThreshold)]
    public OfficeActionLinkValueResult Get_EditStockThreshold_LinkValues(StockThreshold target, IOfficeActionContext _) => new()
    {
        ControllerName = Utils.GetControllerName(nameof(StockThresholdsController)),
        ActionName = nameof(StockThresholdsController.CreateStockThreshold),
        Values = new { target.Id },
    };
}
