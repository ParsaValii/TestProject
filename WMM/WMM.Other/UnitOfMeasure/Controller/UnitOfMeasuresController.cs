using Microsoft.AspNetCore.Mvc;

namespace WMM.ProductNS;

public class UnitOfMeasuresController(IServiceProvider serviceProvider) : ApplicationController(serviceProvider), IUnitOfMeasuresController
{
    #region Dashboard
    [Permission(PermissionName.UnitOfMeasureDashboard, IsPage = true)]
    public IActionResult Index() => View();

    [Permission(PermissionName.UnitOfMeasureDashboard)]
    public IActionResult SeeUnitOfMeasure(int id) => RedirectToAction(nameof(Index), new { id });

    [Permission(PermissionName.UnitOfMeasureDashboard)]
    public override async Task<JsonResult> GetRichTable()
    {
        IQueryable<UnitOfMeasure> query = OfficeContext.DbContext.Set<UnitOfMeasure>();

        if (IntId.HasValue)
        {
            query = query.Where(u => u.Id == IntId);
        }

        var richTable = await PopulateRichTableAsync(query, l => l.ThenBy(u => u.Id));

        return await GenerateRichTableResultAsync(richTable, new UnitOfMeasureDashboardViewModel
        {
            RichTable = richTable,
        });
    }

    [Permission(PermissionName.UnitOfMeasureDashboard)]
    public override async Task<JsonResult> GetDetails()
    {
        var loader = OfficeContext.GetRequiredService<IUnitOfMeasureLoader>();
        var target = await loader.GetUnitOfMeasure(IntId ?? throw new Exception($"No {nameof(IntId)}"));

        var model = new UnitOfMeasureDashboardViewModel
        {
            Selected = target,
        };

        return await GenerateRichTableDetailsResultAsync(model);
    }
    #endregion

    #region Create UnitOfMeasure
    [HttpGet]
    [Permission(PermissionName.CreateUnitOfMeasure, IsPage = true)]
    public IActionResult CreateUnitOfMeasure()
    {
        var model = new CreateUnitOfMeasureViewModel();

        return View(model);
    }

    [HttpPost]
    [Permission(PermissionName.CreateUnitOfMeasure)]
    public async Task<IActionResult> CreateUnitOfMeasure(CreateUnitOfMeasureViewModel input)
    {
        CheckModelState();

        var builder = OfficeContext.GetRequiredService<UnitOfMeasureBuilder>();
        var unitOfMeasure = await builder.Run(input);

        await OfficeContext.DbContext.SaveChangesAsync();

        return RedirectToAction(nameof(SeeUnitOfMeasure), new { unitOfMeasure.Id });
    }
    #endregion
}
