namespace WMM.TradeNS;

public class StockThresholdDashboardViewModel
{
    public IRichTable<StockThreshold>? RichTable { get; set; }

    public StockThreshold? Selected { get; set; }
}
