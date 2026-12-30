namespace WMM.TradeNS;

public class StockThresholdDbContextModelBuilder : IDbContextModelBuilder
{
    public void Run(ModelBuilder builder)
    {
        var stockThreshold = builder.Entity<StockThreshold>();
        stockThreshold.HasMany(t => t.Events).WithOne(e => e.Target);
    }
}
