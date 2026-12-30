using System.Diagnostics.CodeAnalysis;

namespace WMM.TradeNS;

public class CreateTradeViewModel
{
    [SetsRequiredMembers]
    public CreateTradeViewModel()
    {
        Products = [];
    }

    [From(nameof(Trade.TradeType), typeof(Trade))]
    public required TradeType TradeType { get; set; }

    [Select(AjaxMethod = nameof(GetDepotIds))]
    [From(nameof(Trade.Depot), typeof(Trade))]
    public required int DepotId { get; set; }

    [Permission(PermissionName.CreateTrade)]
    public static async Task<Select2AjaxResult> GetDepotIds(string term, bool isId, IOfficeContext officeContext)
    {
        IQueryable<Place> query = officeContext.DbContext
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


    [From(nameof(Trade.TradeProductAssignments), typeof(Trade))]
    [DynamicListInput]
    public List<CreateTradeProductAssignment> Products { get; set; }

    public class CreateTradeProductAssignment
    {
        [From(nameof(TradeProductAssignment.Product), typeof(TradeProductAssignment))]
        [Select(AjaxMethod = nameof(GetProductIds))]
        public int ProductId { get; set; }

        [From(nameof(TradeProductAssignment.Amount), typeof(TradeProductAssignment))]
        public double Amount { get; set; }

        [Permission(PermissionName.CreateTrade)]
        public static async Task<Select2AjaxResult> GetProductIds(string term, bool isId, IOfficeContext officeContext)
        {
            IQueryable<Product> query = officeContext.DbContext
                .Set<Product>()
                .Include(p => p.UnitOfMeasure)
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

            return new(result.Select(p => new GetProductIdsResultItem(p)));
        }

        public class GetProductIdsResultItem(Product product) : Select2Item(id: product.Id, text: $"{product.Name} ({product.Code})")
        {
            public string UnitOfMeasureName { get; } = product.UnitOfMeasure.Name;
        }


        public CreateTradeProductAssignment(TradeProductAssignment input)
        {
            ProductId = input.ProductId;
            Amount = Math.Abs(input.Amount);
        }
        public CreateTradeProductAssignment()
        {
        }

        public TradeProductAssignment ToModel(Trade trade, IOfficeContext officeContext) => new()
        {
            Amount = trade.TradeType.GetTradeTypeAttribute().IsInward ? Amount : -Amount,
            ProductId = ProductId,
            Product = default!, // will set by ef
            Trade = trade,

            CreationTime = officeContext.GetIncrementingNow(),
        };
    }

    internal void UpdateModel(Trade model, IOfficeContext officeContext)
    {
        model.TradeType = TradeType;
        model.DepotId = DepotId;

        model.TradeProductAssignments = Products.Select(a => a.ToModel(model, officeContext)).ToList();
    }
}