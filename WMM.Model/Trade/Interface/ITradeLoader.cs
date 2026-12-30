namespace WMM.TradeNS;

public interface ITradeLoader
{
    Task<Trade> GetTrade(int id);
}