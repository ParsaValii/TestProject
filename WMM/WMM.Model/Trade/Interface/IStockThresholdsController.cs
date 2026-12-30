using Microsoft.AspNetCore.Mvc;

namespace WMM.TradeNS;

public interface IStockThresholdsController
{
    IActionResult SeeStockThreshold(int id);
}
