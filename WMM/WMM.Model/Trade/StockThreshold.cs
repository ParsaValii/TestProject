using System.ComponentModel.DataAnnotations.Schema;

namespace WMM.TradeNS;

[OfficeActionTarget(typeof(StockThresholdAction), typeof(StockThresholdEvent))]
public class StockThreshold : IOfficeActionTarget, IRichTableRow
{
    public int Id { get; set; }

    public required Product Product { get; set; }
    public int ProductId { get; set; }

    public Place? Depot { get; set; }
    public int? DepotId { get; set; }

    public required NaturalPerson Receiver { get; set; }
    public string ReceiverId { get; set; } = string.Empty;

    public double MinAmount { get; set; }

    public StockThresholdEvent? CreationEvent { get; set; }
    public int? CreationEventId { get; set; }

    #region IOfficeActionTarget
    public StockThresholdLifeCycle LifeCycle { get; set; }

    public List<StockThresholdEvent> Events { get; set; } = [];

    [NotMapped]
    public IEnumerable<IOfficeActionEvent> OfficeActionEvents => Events;

    [NotMapped]
    public List<IOfficeActionEvent> AllEvents { get; set; } = [];

    public string StringId => Id.ToString();

    [NotMapped]
    public IConvertible OfficeActionLifeCycle
    {
        get => LifeCycle;
        set => LifeCycle = (StockThresholdLifeCycle)value;
    }
    #endregion

    #region IRichTableRow
    public bool IsReadByCurrentUser => true;

    string IRichTableRow.Id => Id.ToString();
    #endregion
}
