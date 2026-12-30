namespace WMM.TradeNS;

[Injectable]
public class StockThresholdBuilder(IOfficeContextAccessor officeContextAccessor)
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<StockThreshold> Run(CreateStockThresholdViewModel input)
    {
        var target = await SetupTarget(input);

        var newEvent = SetupNewEvent(target, input);

        input.UpdateModel(target);

        if (input.Id > 0)
        {
            newEvent.ChangeLog = OfficeContext.DbContext.GetTrackedChanges();
        }

        return target;
    }

    private async Task<StockThreshold> SetupTarget(CreateStockThresholdViewModel input)
    {
        if (input.Id > 0)
        {
            var loader = OfficeContext.GetRequiredService<IStockThresholdLoader>();
            return await loader.GetStockThreshold((int)input.Id);
        }
        else
        {
            var stockThreshold = new StockThreshold
            {
                Product = default!,
                Receiver = default!,

                LifeCycle = StockThresholdLifeCycle.Active,
            };

            OfficeContext.DbContext.Add(stockThreshold);

            return stockThreshold;
        }
    }

    private StockThresholdEvent SetupNewEvent(StockThreshold stockThreshold, CreateStockThresholdViewModel input)
    {
        var newEvent = new StockThresholdEvent(new(stockThreshold, input.Id > 0 ? StockThresholdAction.EditStockThreshold : StockThresholdAction.CreateStockThresholdByCreatePage, OfficeContext));
        OfficeContext.DbContext.Add(newEvent);

        if (input.Id is null or 0)
        {
            OfficeContext.DbContext.RunAfterSaveChanges(() => { stockThreshold.CreationEvent = newEvent; });
        }

        return newEvent;
    }
}
