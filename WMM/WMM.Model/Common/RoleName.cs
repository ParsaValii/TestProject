namespace WMM.Common;

public enum RoleName
{
    [NoDisplay]
    [ApplicationRole(30)]
    NotSet,

    [NoDisplay]
    [ApplicationRole(30)]
    Anonymous,

    [NoDisplay]
    [ApplicationRole(30)]
    NoRole,

    [NoDisplay]
    [ApplicationRole(35)]
    Authenticated,

    [NoDisplay]
    [ApplicationRole(900)]
    System,

    [ApplicationRole(1000, IsReporter = true)]
    Administrator,

    [Role(300)]
    PlaceManager,
}

public class ApplicationRoleAttribute(int order, bool isEmployee = true) : RoleAttribute(order, isEmployee)
{
}
