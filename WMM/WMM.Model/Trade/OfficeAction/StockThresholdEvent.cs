using System.ComponentModel.DataAnnotations.Schema;

namespace WMM.TradeNS;

public class StockThresholdEvent : IOfficeActionEvent
{
    #region IOfficeActionEvent

    public StockThresholdEvent()
    {
    }

    public StockThresholdEvent(IOfficeActionEvent.CreateOfficeActionEventArgs args) => this.InitializeIOfficeActionEvent(args);

    public StockThresholdEvent(
        int id,
        int officeAction,
        string? description,
        string creatorId,
        int creatorRoleName,
        DateTime creationTime,
        int targetId,
        int fromLifeCycle,
        int newLifeCycle,
        string? changeLog,
        bool isBySystem,
        string? creatorIp,
        string? permisionDelegationsJson,
        int? permissionDelegationId)
    {
        Id = id;
        OfficeAction = officeAction;
        Description = description;
        CreatorId = creatorId;
        CreatorRoleName = creatorRoleName;
        CreationTime = creationTime;
        TargetId = targetId;
        FromLifeCycle = fromLifeCycle;
        NewLifeCycle = newLifeCycle;
        ChangeLog = changeLog;
        IsBySystem = isBySystem;
        CreatorIp = creatorIp;
        PermisionDelegationsJson = permisionDelegationsJson;
        PermissionDelegationId = permissionDelegationId;
    }

    public int Id { get; set; }
    public int OfficeAction { get; set; }
    public string? Description { get; set; }
    public User Creator { get; set; } = default!;
    public string CreatorId { get; set; } = default!;
    public int CreatorRoleName { get; set; }
    public DateTime CreationTime { get; set; }
    IOfficeActionTarget IOfficeActionEvent.Target { get => Target; set => Target = (StockThreshold)value; }
    public int TargetId { get; set; }
    public int FromLifeCycle { get; set; }
    public int NewLifeCycle { get; set; }
    public string? ChangeLog { get; set; }
    public bool IsBySystem { get; set; }
    [NotMapped]
    public IOfficeActionEvent? InnerEvent { get; set; }
    [NotMapped]
    public ICollection<IOfficeActionEvent>? ParentEvents { get; set; }
    public string? CreatorIp { get; set; }
    public string? PermisionDelegationsJson { get; set; }
    public int? PermissionDelegationId { get; set; }
    public PermissionDelegation? PermissionDelegation { get; set; }

    public IConvertible OfficeActionEnum => (StockThresholdAction)OfficeAction;

    public StockThreshold Target { get; set; } = default!;

    #endregion
}
