using System.ComponentModel.DataAnnotations.Schema;
using System.Linq.Expressions;

namespace WMM.ProductNS;

[OfficeActionTarget(typeof(UnitOfMeasureAction), typeof(UnitOfMeasureEvent))]
[Index(nameof(Name), IsUnique = true)]
public class UnitOfMeasure : IOfficeActionTarget, IRichTableRow
{
    public int Id { get; set; }

    public required string Name { get; set; }

    public UnitOfMeasureEvent? CreationEvent { get; set; }
    public int? CreationEventId { get; set; }

    public ICollection<Product> Products { get; set; } = [];

    public static Expression<Func<UnitOfMeasure, bool>> IsActiveExpression => u => u.LifeCycle == UnitOfMeasureLifeCycle.Active;

    #region IOfficeActionTarget
    public UnitOfMeasureLifeCycle LifeCycle { get; set; }

    public List<UnitOfMeasureEvent> Events { get; set; } = [];

    [NotMapped]
    public IEnumerable<IOfficeActionEvent> OfficeActionEvents => Events;

    [NotMapped]
    public List<IOfficeActionEvent> AllEvents { get; set; } = [];

    public string StringId => Id.ToString();

    [NotMapped]
    public IConvertible OfficeActionLifeCycle
    {
        get => LifeCycle;
        set => LifeCycle = (UnitOfMeasureLifeCycle)value;
    }
    #endregion

    #region IRichTableRow
    public bool IsReadByCurrentUser => true;

    string IRichTableRow.Id => Id.ToString();
    #endregion
}
