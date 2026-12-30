using Microsoft.AspNetCore.Mvc;

namespace WMM.TradeNS;

public class TradesController(IServiceProvider serviceProvider) : ApplicationController(serviceProvider)
{
    #region Dashboard
    [Permission(PermissionName.Home)]
    public IActionResult Index() => RedirectToHomePage(nameof(TradeIndex));

    [Permission(PermissionName.TradeDashboard, IsPage = true)]
    public ViewResult TradeIndex() => GetDashboard();

    [Permission(PermissionName.SeeTrade, IsPage = true)]
    public ViewResult SeeTrade(int id) => GetDashboard(id);

    private ViewResult GetDashboard(int id = 0)
    {
        if (id > 0)
        {
            ToBeSetInUrl["id"] = id;
        }

        return View("Dashboard", new TradeDashboardViewModel());
    }


    [Permission(PermissionName.TradeDashboard)]
    public override async Task<JsonResult> GetRichTable()
    {
        IQueryable<Trade> query = OfficeContext.DbContext.Set<Trade>()
            .Include(p => p.CreationEvent);

        if (IntId.HasValue)
        {
            query = query.Where(p => p.Id == IntId);
        }

        var richTable = await PopulateRichTableAsync(query, l => l.ThenBy(p => p.Id));

        var depotIds = richTable.Select(p => p.DepotId).Distinct();
        await OfficeContext.DbContext.Set<Place>()
            .Where(p => depotIds.Contains(p.Id))
            .LoadAsync();

        var creatorIds = richTable.Select(p => p.CreationEvent?.CreatorId).Distinct();
        await OfficeContext.DbContext.Set<NaturalPerson>()
            .Where(p => creatorIds.Contains(p.Id))
            .LoadAsync();

        return await GenerateRichTableResultAsync(richTable, new TradeDashboardViewModel
        {
            RichTable = richTable,
        });
    }

    [Permission(PermissionName.TradeDashboard)]
    public override async Task<JsonResult> GetDetails()
    {
        var loader = OfficeContext.GetRequiredService<TradeLoader>();
        var selected = await loader.GetTrade(
            IntId ?? throw new Exception("no id provided"),
            includeEvents: true);

        var model = new TradeDashboardViewModel
        {
            Selected = selected,
        };

        return await GenerateRichTableDetailsResultAsync(model);
    }

    #endregion

    #region Builder

    [HttpGet]
    [Permission(PermissionName.CreateTrade, IsPage = true)]
    public IActionResult CreateTrade()
    {
        var model = new CreateTradeViewModel();

        return View(model);
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    [Permission(PermissionName.CreateTrade)]
    public async Task<IActionResult> CreateTrade(CreateTradeViewModel input)
    {
        var builder = OfficeContext.GetRequiredService<TradeBuilder>();

        var target = await builder.Run(input);

        await _context.SaveChangesAsync();

        return RedirectToAction(nameof(SeeTrade), Utils.GetControllerName(nameof(TradesController)), new { target.Id });
    }

    [Permission(PermissionName.CreateTrade)]
    public async Task<JsonResult> GetProductStock(int productId, int depotId)
    {
        var amount = await TradeUtils.GetProductAvailableAmount(depotId, productId, OfficeContext);

        return Json(new { amount });
    }

    #endregion

    [Permission(PermissionName.Stocks, IsPage = true)]
    public async Task<IActionResult> Stocks()
    {
        var depots = await OfficeContext.DbContext.Set<Place>()
            .Where(p => p.Type == PlaceType.Depot)
            .OrderBy(p => p.Name)
            .ToListAsync();

        var products = await OfficeContext.DbContext.Set<Product>()
            .Include(p => p.UnitOfMeasure)
            .OrderBy(p => p.Name)
            .ToListAsync();

        var amounts = await OfficeContext.DbContext.Set<TradeProductAssignment>()
            .Where(a => a.Trade.LifeCycle == TradeLifeCycle.CreatedAndFinalized)
            .GroupBy(a => new { a.Trade.DepotId, a.ProductId })
            .Select(g => new
            {
                g.Key.DepotId,
                g.Key.ProductId,
                Amount = g.Sum(a => a.Amount),
            })
            .GroupBy(a => a.ProductId, x => new { x.DepotId, x.Amount })
            .ToDictionaryAsync(g => g.Key, g => g.ToList());

        var model = new StocksViewModel
        {
            Depots = depots,
            Products = products.Select(p => new StocksViewModel.ProductRow
            {
                Product = p,
                AmountsByDepot = amounts.TryGetValue(p.Id, out var list) ? list.ToDictionary(a => a.DepotId, a => a.Amount) : [],
            }).ToList(),
        };

        return View(model);
    }
}