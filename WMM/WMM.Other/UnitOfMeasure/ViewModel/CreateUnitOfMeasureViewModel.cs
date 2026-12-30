using System.Diagnostics.CodeAnalysis;

namespace WMM.ProductNS;

public class CreateUnitOfMeasureViewModel
{
    [SetsRequiredMembers]
    public CreateUnitOfMeasureViewModel()
    {
        Name = string.Empty;
    }

    [From(nameof(UnitOfMeasure.Name), typeof(UnitOfMeasure))]
    public required string Name { get; set; }

    internal void UpdateModel(UnitOfMeasure model)
    {
        model.Name = Name;
    }
}
