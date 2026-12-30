using System.ComponentModel.DataAnnotations.Schema;
using System.Linq.Expressions;

namespace WMM.PlaceNS;

[Index(nameof(Name), IsUnique = true)]
[Index(nameof(Code), IsUnique = true)]
[OfficeActionTarget(typeof(PlaceAction), typeof(PlaceEvent))]
public class Place : IOfficeActionTarget, IRichTableRow
{
    public int Id { get; set; }

    public required string Name { get; set; }

    public required string Code { get; set; }

    [DatabaseGenerated(DatabaseGeneratedOption.Computed)]
    public required string DisplayName { get; set; }

    public PlaceType Type { get; set; }

    public required DateTime CreationTime { get; set; }

    public PlaceEvent? CreationEvent { get; set; }
    public int? CreationEventId { get; set; }

    #region IOfficeActionTarget
    public PlaceLifeCycle LifeCycle { get; set; }

    public List<PlaceEvent> Events { get; set; } = [];

    [NotMapped]
    public IEnumerable<IOfficeActionEvent> OfficeActionEvents => Events;

    [NotMapped]
    public List<IOfficeActionEvent> AllEvents { get; set; } = [];

    public string StringId => Id.ToString();

    [NotMapped]
    public IConvertible OfficeActionLifeCycle
    {
        get => LifeCycle;
        set => LifeCycle = (PlaceLifeCycle)value;
    }
    #endregion

    #region IRichTableRow
    public bool IsReadByCurrentUser => true;

    string IRichTableRow.Id => Id.ToString();
    #endregion

    #region Hierarchy
    public Place? Parent { get; set; }
    public int? ParentId { get; set; }

    public IReadOnlyList<int>? ParentIds;
    public IReadOnlyList<int>? ChildIds;

    /// 
    /// <see cref="AdelCommentReference.NestedTypes"/> 
    /// 

    public class PlaceHierarchyDbModel
    {
        public int Id { get; set; }
    }
    #endregion

    public static Expression<Func<Place, bool>> IsActiveExpression => p => true;
}