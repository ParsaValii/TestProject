namespace WMM.TradeNS;

[Injectable]
public class StockThresholdAlarmChecker(IOfficeContextAccessor officeContextAccessor)
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task AlertIfBelow(int stockThresholdId)
    {
        var threshold = await LoadThreshold(stockThresholdId);

        var current = await GetStockFor(threshold);
        if (current < threshold.MinAmount)
        {
            SendAlert(threshold, current);
        }
    }

    public async Task CheckCrossings(Trade trade)
    {
        if (trade.TradeType.GetTradeTypeAttribute().IsInward)
        {
            return;
        }

        var deltasByProduct = trade.PresentsTradeProductAssignment
            .GroupBy(a => a.ProductId)
            .ToDictionary(g => g.Key, g => g.Sum(a => a.Amount));

        var productIds = deltasByProduct.Keys.ToList();

        var thresholds = await OfficeContext.DbContext.Set<StockThreshold>()
            .Where(t => productIds.Contains(t.ProductId))
            .Include(t => t.Product)
            .Include(t => t.Depot)
            .Include(t => t.Receiver)
            .ToListAsync();

        foreach (var threshold in thresholds)
        {
            var before = await GetStockFor(threshold);
            var after = before + deltasByProduct[threshold.ProductId];

            if (before >= threshold.MinAmount && after < threshold.MinAmount)
            {
                SendAlert(threshold, after);
            }
        }
    }

    private async Task<StockThreshold> LoadThreshold(int id) =>
        await OfficeContext.DbContext.Set<StockThreshold>()
            .Include(t => t.Product)
            .Include(t => t.Depot)
            .Include(t => t.Receiver)
            .Where(t => t.Id == id)
            .SingleAsync();

    private async Task<double> GetStockFor(StockThreshold threshold)
    {
        return threshold.DepotId is int depotId
            ? await TradeUtils.GetProductAvailableAmount(depotId, threshold.ProductId, OfficeContext)
            : await OfficeContext.DbContext.Set<TradeProductAssignment>()
                .Where(a => a.ProductId == threshold.ProductId)
                .SumAsync(a => a.Amount);
    }

    private void SendAlert(StockThreshold threshold, double currentAmount)
    {
        var text = threshold.Depot is null
            ? $"موجودی {threshold.Product.Name} به {currentAmount:F2} رسید و از آستانه {threshold.MinAmount:F2} کمتر شد."
            : $"موجودی {threshold.Product.Name} در انبار {threshold.Depot.Name} به {currentAmount:F2} رسید و از آستانه {threshold.MinAmount:F2} کمتر شد.";

        var messageSender = OfficeContext.GetRequiredService<IMessageSender>();
        messageSender.SendMessage(
            text,
            threshold.Receiver,
            "StockThresholdAlert",
            OfficeContext.DbContext,
            parameter1: null,
            parameter2: null,
            parameter3: null,
            sender: null,
            tag: null,
            autoShow: false,
            alwaysUnread: false);
    }
}
