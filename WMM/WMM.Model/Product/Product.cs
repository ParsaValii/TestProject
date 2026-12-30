using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq.Expressions;

namespace WMM.ProductNS;

[OfficeActionTarget(typeof(ProductAction), typeof(ProductEvent))]
[Index(nameof(Name), IsUnique = true)]
[Index(nameof(Code), IsUnique = true)]
public class Product : IOfficeActionTarget, IRichTableRow
{
    public int Id { get; set; }

    [StringLength(32, MinimumLength = 3)]
    public required string Name { get; set; }

    [StringLength(8, MinimumLength = 2)]
    public required string Code { get; set; }

    public int UnitOfMeasureId { get; set; }
    public UnitOfMeasure UnitOfMeasure { get; set; } = null!;

    public static Expression<Func<Product, bool>> IsActiveExpression => p => p.LifeCycle == ProductLifeCycle.Active;

    public required DateTime CreationTime { get; set; }

    public ProductEvent? CreationEvent { get; set; }
    public int? CreationEventId { get; set; }


    #region IOfficeActionTarget
    public ProductLifeCycle LifeCycle { get; set; }

    public List<ProductEvent> Events { get; set; } = [];

    [NotMapped]
    public IEnumerable<IOfficeActionEvent> OfficeActionEvents => Events;

    [NotMapped]
    public List<IOfficeActionEvent> AllEvents { get; set; } = [];

    public string StringId => Id.ToString();

    [NotMapped]
    public IConvertible OfficeActionLifeCycle
    {
        get => LifeCycle;
        set => LifeCycle = (ProductLifeCycle)value;
    }
    #endregion

    #region IRichTableRow
    public bool IsReadByCurrentUser => true;

    string IRichTableRow.Id => Id.ToString();
    #endregion
}