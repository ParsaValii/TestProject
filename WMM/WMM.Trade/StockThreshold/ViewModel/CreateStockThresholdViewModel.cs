using System.Diagnostics.CodeAnalysis;

namespace WMM.TradeNS;

public class CreateStockThresholdViewModel
{
    [SetsRequiredMembers]
    public CreateStockThresholdViewModel()
    {
        ReceiverId = string.Empty;
    }

    [SetsRequiredMembers]
    public CreateStockThresholdViewModel(StockThreshold stockThreshold)
    {
        Id = stockThreshold.Id;
        ProductId = stockThreshold.ProductId;
        DepotId = stockThreshold.DepotId;
        ReceiverId = stockThreshold.ReceiverId;
        MinAmount = stockThreshold.MinAmount;
    }

    [Hidden]
    public int? Id { get; set; }

    [From(nameof(StockThreshold.Product), typeof(StockThreshold))]
    [Select(AjaxMethod = nameof(GetProductIds))]
    public int ProductId { get; set; }

    [From(nameof(StockThreshold.Depot), typeof(StockThreshold))]
    [Select(AjaxMethod = nameof(GetDepotIds))]
    public int? DepotId { get; set; }

    [From(nameof(StockThreshold.Receiver), typeof(StockThreshold))]
    [Select(AjaxMethod = nameof(GetReceiverIds))]
    public string ReceiverId { get; set; }

    [From(nameof(StockThreshold.MinAmount), typeof(StockThreshold))]
    public double MinAmount { get; set; }

    [Permission(PermissionName.CreateStockThreshold)]
    public static async Task<Select2AjaxResult> GetProductIds(string term, bool isId, IOfficeContext officeContext)
    {
        var query = officeContext.DbContext
            .Set<Product>()
            .Where(Product.IsActiveExpression);

        if (isId)
        {
            query = query.Where(i => i.Id == int.Parse(term));
        }
        else if (!string.IsNullOrWhiteSpace(term))
        {
            query = query.Where(i => i.Name!.Contains(term) || i.Code.Contains(term));
        }

        var result = await query
            .Take(50)
            .ToListAsync();

        return new(result.Select(i => new Select2Item { Id = i.Id.ToString(), Text = $"{i.Name} ({i.Code})" }));
    }

    [Permission(PermissionName.CreateStockThreshold)]
    public static async Task<Select2AjaxResult> GetDepotIds(string term, bool isId, IOfficeContext officeContext)
    {
        var query = officeContext.DbContext
            .Set<Place>()
            .Where(Place.IsActiveExpression)
            .Where(p => p.Type == PlaceType.Depot);

        if (isId)
        {
            query = query.Where(i => i.Id == int.Parse(term));
        }
        else if (!string.IsNullOrWhiteSpace(term))
        {
            query = query.Where(i => i.Name!.Contains(term) || i.Code.Contains(term));
        }

        var result = await query
            .Take(50)
            .ToListAsync();

        return new(result.Select(i => new Select2Item { Id = i.Id.ToString(), Text = $"{i.Name} ({i.Code})" }));
    }

    [Permission(PermissionName.CreateStockThreshold)]
    public static async Task<Select2AjaxResult> GetReceiverIds(string term, bool isId, IOfficeContext officeContext)
    {
        IQueryable<NaturalPerson> query = officeContext.DbContext
            .Set<NaturalPerson>();

        if (isId)
        {
            query = query.Where(i => i.Id == term);
        }
        else if (!string.IsNullOrWhiteSpace(term))
        {
            query = query.Where(i => i.FirstName!.Contains(term) || i.LastName.Contains(term) || i.NationalCode.Contains(term));
        }

        var result = await query
            .Take(50)
            .ToListAsync();

        return new(result.Select(i => new Select2Item { Id = i.Id, Text = $"{i.FullName} ({i.NationalCode})" }));
    }

    internal void UpdateModel(StockThreshold model)
    {
        model.ProductId = ProductId;
        model.DepotId = DepotId;
        model.ReceiverId = ReceiverId;
        model.MinAmount = MinAmount;
    }
}
