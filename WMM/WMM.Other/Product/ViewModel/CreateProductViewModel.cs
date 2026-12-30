using System.Diagnostics.CodeAnalysis;

namespace WMM.ProductNS;

public class CreateProductViewModel
{
    [SetsRequiredMembers]
    public CreateProductViewModel()
    {
        Name = string.Empty;
        Code = string.Empty;
    }

    [SetsRequiredMembers]
    public CreateProductViewModel(Product product)
    {
        Id = product.Id;
        Name = product.Name;
        Code = product.Code;
        UnitOfMeasureId = product.UnitOfMeasureId;
    }

    [Hidden]
    public int? Id { get; set; }

    [From(nameof(Product.Name), typeof(Product))]
    public required string Name { get; set; }

    [From(nameof(Product.Code), typeof(Product))]
    public required string Code { get; set; }

    [From(nameof(Product.UnitOfMeasure), typeof(Product))]
    [Select(AjaxMethod = nameof(GetUnitOfMeasureIds))]
    public int UnitOfMeasureId { get; set; }

    [Permission(PermissionName.CreateProduct)]
    public static async Task<Select2AjaxResult> GetUnitOfMeasureIds(string term, bool isId, IOfficeContext officeContext)
    {
        var query = officeContext.DbContext
            .Set<UnitOfMeasure>()
            .Where(UnitOfMeasure.IsActiveExpression);

        if (isId)
        {
            query = query.Where(i => i.Id == int.Parse(term));
        }
        else if (!string.IsNullOrWhiteSpace(term))
        {
            query = query.Where(i => i.Name.Contains(term));
        }

        var result = await query
            .Take(50)
            .ToListAsync();

        return new(result.Select(i => new Select2Item { Id = i.Id.ToString(), Text = i.Name }));
    }

    internal void UpdateModel(Product model)
    {
        model.Name = Name;
        model.Code = Code;
        model.UnitOfMeasureId = UnitOfMeasureId;
    }
}
