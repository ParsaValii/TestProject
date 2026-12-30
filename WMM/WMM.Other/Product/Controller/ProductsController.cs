using Microsoft.AspNetCore.Mvc;

namespace WMM.ProductNS;

public class ProductsController(IServiceProvider serviceProvider) : ApplicationController(serviceProvider), IProductsController
{
    #region Dashboard
    [Permission(PermissionName.ProductDashboard, IsPage = true)]
    public IActionResult Index() => View();

    [Permission(PermissionName.ProductDashboard)]
    public IActionResult SeeProduct(int id) => RedirectToAction(nameof(Index), new { id });

    [Permission(PermissionName.ProductDashboard)]
    public override async Task<JsonResult> GetRichTable()
    {
        var query = OfficeContext.DbContext.Set<Product>()
            .Include(p => p.UnitOfMeasure)
            .Include(p => p.CreationEvent)
            .WhereIf(!OfficeContext.HasAccess(PermissionName.SeeAllProducts).HasAccess, Product.IsActiveExpression);

        if (IntId.HasValue)
        {
            query = query.Where(p => p.Id == IntId);
        }

        var richTable = await PopulateRichTableAsync(query, l => l.ThenBy(p => p.Id));

        var creatorIds = richTable.Select(p => p.CreationEvent?.CreatorId).Distinct();
        await OfficeContext.DbContext.Set<NaturalPerson>()
            .Where(p => creatorIds.Contains(p.Id))
            .LoadAsync();

        return await GenerateRichTableResultAsync(richTable, new ProductDashboardViewModel
        {
            RichTable = richTable,
        });
    }

    [Permission(PermissionName.ProductDashboard)]
    public override async Task<JsonResult> GetDetails()
    {
        var loader = OfficeContext.GetRequiredService<IProductLoader>();
        var target = await loader.GetProduct(IntId ?? throw new Exception($"No {nameof(IntId)}"));

        var model = new ProductDashboardViewModel
        {
            Selected = target,
        };

        return await GenerateRichTableDetailsResultAsync(model);
    }
    #endregion

    #region Create Product
    [HttpGet]
    [Permission(PermissionName.CreateProduct, IsPage = true)]
    public async Task<IActionResult> CreateProduct(int? id)
    {
        CreateProductViewModel model;
        if (id > 0)
        {
            var loader = OfficeContext.GetRequiredService<IProductLoader>();
            var place = await loader.GetProduct(id.Value);

            model = new(place);

            OfficeContext.CurrentPermission = PermissionName.EditProduct.GetPermission();
        }
        else
        {
            model = new();
        }

        return View(model);
    }

    [HttpPost]
    [Permission(PermissionName.CreateProduct)]
    public async Task<IActionResult> CreateProduct(CreateProductViewModel input)
    {
        CheckModelState();

        var builder = OfficeContext.GetRequiredService<ProductBuilder>();
        var place = await builder.Run(input);

        await OfficeContext.DbContext.SaveChangesAsync();

        return RedirectToAction(nameof(SeeProduct), new { place.Id });
    }
    #endregion
}