namespace WMM.TradeNS;

public interface IStockThresholdLoader
{
    Task<StockThreshold> GetStockThreshold(int id);
}
