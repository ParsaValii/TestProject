namespace WMM.Person;

public class ApplicationUserEvent : UserEvent
{
    #region IOfficeActionEvent
    public ApplicationUserEvent()
    {
    }

    public ApplicationUserEvent(IOfficeActionEvent.CreateOfficeActionEventArgs args) : base(args)
    {
    }

    public override IConvertible OfficeActionEnum => (ApplicationUserAction)OfficeAction;
    #endregion

    public string? Description2 { get; set; }
}