namespace WMM.TradeNS;

public class TradeDbContextModelBuilder : IDbContextModelBuilder
{
    public void Run(ModelBuilder builder)
    {
        var trade = builder.Entity<Trade>();

        trade.HasMany(t => t.Events).WithOne(e => e.Target);
    }
}