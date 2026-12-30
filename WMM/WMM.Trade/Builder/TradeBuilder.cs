namespace WMM.TradeNS;

[Injectable]
public class TradeBuilder(IOfficeContextAccessor officeContextAccessor)
{
    protected IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<Trade> Run(CreateTradeViewModel input)
    {
        var target = await SetupTarget(input);

        SetupNewEvent(input, target);

        input.UpdateModel(target, OfficeContext);

        await ValidateStocks(target, OfficeContext);

        var alarmChecker = OfficeContext.GetRequiredService<StockThresholdAlarmChecker>();
        await alarmChecker.CheckCrossings(target);

        return target;
    }

    private async Task<Trade> SetupTarget(CreateTradeViewModel input)
    {
        var serialGenerator = new SerialGenerator();
        var serial = await serialGenerator.Generate(
            placeMonth: true,
            placeDay: false,
            counterPartLength: 4,
            nextSerialName: "NextTradeSerial",
            officeContext: OfficeContext,
            nextSerialIsSettings: false);

        var trade = new Trade
        {
            TradeType = input.TradeType,
            Serial = serial,
            DepotId = input.DepotId,
            Depot = default!, // will be set by EF

            LifeCycle = TradeLifeCycle.CreatedAndFinalized,
            CreationTime = OfficeContext.GetIncrementingNow(),
        };

        OfficeContext.DbContext.Add(trade);

        return trade;
    }

    private TradeEvent SetupNewEvent(CreateTradeViewModel input, Trade trade)
    {
        var newEvent = new TradeEvent(new(trade, TradeAction.CreateTradeByCreatePage, OfficeContext));

        OfficeContext.DbContext.Add(newEvent);
        OfficeContext.DbContext.RunAfterSaveChanges(() => trade.CreationEvent = newEvent);

        return newEvent;
    }

    private async Task ValidateStocks(Trade target, IOfficeContext officeContext)
    {
        if (target.TradeType.GetTradeTypeAttribute().IsInward)
        {
            return;
        }

        foreach (var item in target.PresentsTradeProductAssignment)
        {
            var availableAmount = await TradeUtils.GetProductAvailableAmount(target.DepotId, item.ProductId, officeContext);

            if (availableAmount < Math.Abs(item.Amount))
            {
                if (item.Product is null)
                {
                    await officeContext.DbContext.Entry(item).Reference(x => x.Product).LoadAsync();
                    if (item.Product is null)
                    {
                        throw new NullReferenceException($"Product {item.ProductId} not found");
                    }
                }
                if (target.Depot is null)
                {
                    await officeContext.DbContext.Entry(target).Reference(x => x.Depot).LoadAsync();
                    if (target.Depot is null)
                    {
                        throw new NullReferenceException($"Depot {target.DepotId} not found");
                    }
                }

                throw new ModelErrorException("Not enough product {0} available in {1}, available: {2}")
                    .AddMessageParam(item.Product.Name)
                    .AddMessageParam(target.Depot.Name)
                    .AddMessageParam(availableAmount.ToString("F2"));
            }
        }
    }
}
