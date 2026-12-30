using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WMM.TradeNS;

[OfficeActionTarget(typeof(TradeAction), typeof(TradeEvent))]
[Index(nameof(Serial), IsUnique = true)]
public class Trade : IOfficeActionTarget, IRichTableRow
{
    public int Id { get; set; }

    [StringLength(8, MinimumLength = 8)]
    public required string Serial { get; set; }

    public required TradeType TradeType { get; set; }

    public required Place Depot { get; set; }
    public required int DepotId { get; set; }

    public List<TradeProductAssignment> TradeProductAssignments { get; set; } = [];
    [NotMapped]
    public IEnumerable<TradeProductAssignment> PresentsTradeProductAssignment => TradeProductAssignments.OrderBy(a => a.CreationTime);

    public required DateTime CreationTime { get; set; }

    public TradeEvent? CreationEvent { get; set; }
    public int? CreationEventId { get; set; }

    #region IOfficeActionTarget
    public TradeLifeCycle LifeCycle { get; set; }

    public List<TradeEvent> Events { get; set; } = [];

    [NotMapped]
    public IEnumerable<IOfficeActionEvent> OfficeActionEvents => Events;

    [NotMapped]
    public List<IOfficeActionEvent> AllEvents { get; set; } = [];

    public string StringId => Id.ToString();

    [NotMapped]
    public IConvertible OfficeActionLifeCycle
    {
        get => LifeCycle;
        set => LifeCycle = (TradeLifeCycle)value;
    }
    #endregion

    #region IRichTableRow
    public bool IsReadByCurrentUser => true;

    string IRichTableRow.Id => Id.ToString();
    #endregion
}

public class TradeProductAssignment
{
    public int Id { get; set; }

    public required Trade Trade { get; set; }
    public int TradeId { get; set; }

    public required Product Product { get; set; }
    public int ProductId { get; set; }

    public double Amount { get; set; } // nagative means outward, positive means inward

    public required DateTime CreationTime { get; set; }
}