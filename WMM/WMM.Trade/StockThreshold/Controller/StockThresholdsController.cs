using Microsoft.AspNetCore.Mvc;

namespace WMM.TradeNS;

public class StockThresholdsController(IServiceProvider serviceProvider) : ApplicationController(serviceProvider), IStockThresholdsController
{
    #region Dashboard
    [Permission(PermissionName.StockThresholdDashboard, IsPage = true)]
    public IActionResult Index() => View();

    [Permission(PermissionName.StockThresholdDashboard)]
    public IActionResult SeeStockThreshold(int id) => RedirectToAction(nameof(Index), new { id });

    [Permission(PermissionName.StockThresholdDashboard)]
    public override async Task<JsonResult> GetRichTable()
    {
        IQueryable<StockThreshold> query = OfficeContext.DbContext.Set<StockThreshold>()
            .Include(t => t.Product)
            .Include(t => t.Depot)
            .Include(t => t.Receiver);

        if (IntId.HasValue)
        {
            query = query.Where(t => t.Id == IntId);
        }

        var richTable = await PopulateRichTableAsync(query, l => l.ThenBy(t => t.Id));

        return await GenerateRichTableResultAsync(richTable, new StockThresholdDashboardViewModel
        {
            RichTable = richTable,
        });
    }

    [Permission(PermissionName.StockThresholdDashboard)]
    public override async Task<JsonResult> GetDetails()
    {
        var loader = OfficeContext.GetRequiredService<IStockThresholdLoader>();
        var target = await loader.GetStockThreshold(IntId ?? throw new Exception($"No {nameof(IntId)}"));

        var model = new StockThresholdDashboardViewModel
        {
            Selected = target,
        };

        return await GenerateRichTableDetailsResultAsync(model);
    }
    #endregion

    #region Create StockThreshold
    [HttpGet]
    [Permission(PermissionName.CreateStockThreshold, IsPage = true)]
    public async Task<IActionResult> CreateStockThreshold(int? id)
    {
        CreateStockThresholdViewModel model;
        if (id > 0)
        {
            var loader = OfficeContext.GetRequiredService<IStockThresholdLoader>();
            var stockThreshold = await loader.GetStockThreshold(id.Value);

            model = new(stockThreshold);

            OfficeContext.CurrentPermission = PermissionName.EditStockThreshold.GetPermission();
        }
        else
        {
            model = new();
        }

        return View(model);
    }

    [HttpPost]
    [Permission(PermissionName.CreateStockThreshold)]
    public async Task<IActionResult> CreateStockThreshold(CreateStockThresholdViewModel input)
    {
        CheckModelState();

        var builder = OfficeContext.GetRequiredService<StockThresholdBuilder>();
        var stockThreshold = await builder.Run(input);

        await OfficeContext.DbContext.SaveChangesAsync();

        var alarmChecker = OfficeContext.GetRequiredService<StockThresholdAlarmChecker>();
        await alarmChecker.AlertIfBelow(stockThreshold.Id);
        await OfficeContext.DbContext.SaveChangesAsync();

        return RedirectToAction(nameof(SeeStockThreshold), new { stockThreshold.Id });
    }
    #endregion
}
