using Microsoft.AspNetCore.Mvc;

namespace WMM.TradeNS;

public interface ITradesController
{
    IActionResult SeeTrade(int id);
}