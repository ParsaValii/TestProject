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
        MeasurementUnit = product.MeasurementUnit;
    }

    [Hidden]
    public int? Id { get; set; }

    [From(nameof(Product.Name), typeof(Product))]
    public required string Name { get; set; }

    [From(nameof(Product.Code), typeof(Product))]
    public required string Code { get; set; }

    [From(nameof(Product.MeasurementUnit), typeof(Product))]
    public MeasurementUnit MeasurementUnit { get; set; }

    internal void UpdateModel(Product model)
    {
        model.Name = Name;
        model.MeasurementUnit = MeasurementUnit;
        model.Code = Code;
    }
}
