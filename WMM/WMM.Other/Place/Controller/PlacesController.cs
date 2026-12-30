using Microsoft.AspNetCore.Mvc;

namespace WMM.PlaceNS;

public class PlacesController(IServiceProvider serviceProvider) : ApplicationController(serviceProvider), IPlacesController
{
    #region Dashboard
    [Permission(PermissionName.PlaceDashboard, IsPage = true)]
    public IActionResult Index() => View();

    [Permission(PermissionName.PlaceDashboard)]
    public IActionResult SeePlace(int id) => RedirectToAction(nameof(Index), new { id });

    [Permission(PermissionName.PlaceDashboard)]
    public override async Task<JsonResult> GetRichTable()
    {
        var query = OfficeContext.DbContext.Set<Place>()
            .Include(p => p.Parent)
            .WhereIf(!OfficeContext.HasAccess(PermissionName.SeeAllPlaces).HasAccess, Place.IsActiveExpression);

        if (IntId.HasValue)
        {
            query = query.Where(p => p.Id == IntId);
        }

        var richTable = await PopulateRichTableAsync(query, l => l.ThenBy(p => p.Id));

        return await GenerateRichTableResultAsync(richTable, new PlaceDashboardViewModel
        {
            RichTable = richTable,
        });
    }

    [Permission(PermissionName.PlaceDashboard)]
    public override async Task<JsonResult> GetDetails()
    {
        var loader = OfficeContext.GetRequiredService<IPlaceLoader>();
        var target = await loader.GetPlace(IntId ?? throw new Exception($"No {nameof(IntId)}"));

        var model = new PlaceDashboardViewModel
        {
            Selected = target,
        };

        return await GenerateRichTableDetailsResultAsync(model);
    }
    #endregion

    #region Create Place
    [HttpGet]
    [Permission(PermissionName.CreatePlace, IsPage = true)]
    public async Task<IActionResult> CreatePlace(int? id)
    {
        CreatePlaceViewModel model;
        if (id > 0)
        {
            var loader = OfficeContext.GetRequiredService<IPlaceLoader>();
            var place = await loader.GetPlace(id.Value);

            model = new(place);

            OfficeContext.CurrentPermission = PermissionName.EditPlace.GetPermission();
        }
        else
        {
            model = new();
        }

        return View(model);
    }

    [HttpPost]
    [Permission(PermissionName.CreatePlace)]
    public async Task<IActionResult> CreatePlace(CreatePlaceViewModel input)
    {
        CheckModelState();

        var builder = OfficeContext.GetRequiredService<PlaceBuilder>();
        var place = await builder.Run(input);

        await OfficeContext.DbContext.SaveChangesAsync();

        return RedirectToAction(nameof(SeePlace), new { place.Id });
    }
    #endregion
}