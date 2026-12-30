namespace WMM.TradeNS;

public class TradeDashboardViewModel
{
    public IRichTable<Trade>? RichTable { get; set; }

    public Trade? Selected { get; set; }
}
