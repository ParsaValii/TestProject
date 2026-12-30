namespace WMM.Common;

public enum PermissionName
{
    [NoDisplay]
    [Permission]
    NotSet,

    [Permission(RoleName.Anonymous)]
    Login,

    [Permission(RoleName.Authenticated)]
    Logout,

    [Permission(RoleName.Administrator)]
    SeeEventCreatorName,

    [Permission(RoleName.Authenticated)]
    OfficeAction,

    [Permission(AllUsers)]
    AccessDenied,

    [Permission(RoleName.Anonymous, RoleName.Authenticated)]
    AllUsers,

    [Permission(RoleName.Authenticated)]
    ToggleSideBarMinimization,

    [Permission(RoleName.Authenticated)]
    ChangeUserSettings,

    [Permission(RoleName.Administrator)]
    SeeAllPersons,

    [Permission(RoleName.Administrator)]
    EditPerson,

    [Permission(RoleName.Administrator)]
    SeeEventChangeLog,

    [Permission(RoleName.Authenticated)]
    ManagementOwnedFrequentText,

    [Permission(RoleName.Administrator)]
    ManagementAllFrequentText,

    [Permission(RoleName.Authenticated)]
    ChangeRichTableSettings,

    [Permission(RoleName.Administrator)]
    ManageIntroductionTours,

    [Permission(RoleName.Authenticated)]
    SeeIntroductionTour,

    [Permission(RoleName.Authenticated)]
    SeeHelpHints,

    [Permission(RoleName.Administrator)]
    ManageHelpFiles,

    [Permission(RoleName.Anonymous)]
    AnonymousShowHelpFile,

    [Permission(RoleName.Authenticated)]
    MarkAsReadMessage,

    [Permission(RoleName.Authenticated)]
    SeeReceivedMessages,

    [Permission(RoleName.Administrator)]
    ChangeRoles,

    [Permission(RoleName.Authenticated)]
    ChangePasswordAfterLogin,

    [Permission(RoleName.Administrator)]
    ResetPasswordByAdmin,

    [Permission(RoleName.Authenticated)]
    SparseMode,

    [Permission(RoleName.NotSet)]
    ViewNetworkStoredLogs,

    [Permission(RoleName.NotSet)]
    ViewStoredLog,

    [Permission(RoleName.Administrator)]
    Administrator,

    [Permission(RoleName.Administrator)]
    FindQuickSearchResults,

    [Permission(RoleName.Administrator)]
    FindUsers,

    [Permission(RoleName.Authenticated)]
    Home,

    [Permission(RoleName.Administrator)]
    ViewAllReports,

    [Permission(RoleName.Administrator, Order = 230, Icon = "fad fa-users")]
    PersonIndex,

    [Permission(RoleName.Administrator, Parent = PersonIndex, Order = 230, Icon = "fad fa-user")]
    NaturalPersonIndex,

    [Permission(RoleName.Administrator, Order = 240, Icon = "[fad fa-user,0,-.2,1][fa fa-plus,-1,-1,0.7]", Parent = PersonIndex)]
    CreateNaturalPerson,

    [Permission(RoleName.Administrator, Icon = "fad fa-user-pen")]
    EditNaturalPerson,

    [Permission(RoleName.Administrator, Order = 70, Icon = nameof(StandardIcon.SeeEntity), ShowOnlyWhenIsActive = true)]
    SeePerson,

    [Permission(NaturalPersonIndex)]
    PersonIndexPermission,

    [Permission(RoleName.Administrator, Order = 245, Icon = "fad fa-location-crosshairs")]
    PlaceDashboard,

    [Permission(RoleName.Administrator, Order = 245, Icon = "fad fa-location-plus", Parent = PlaceDashboard)]
    CreatePlace,

    [Permission(RoleName.Administrator)]
    SeeAllPlaces,

    [Permission(RoleName.Administrator, Icon = nameof(StandardIcon.Edit))]
    EditPlace,

    [Permission(RoleName.Authenticated)]
    SeeOwnUserProfile,

    [Permission(RoleName.Authenticated)]
    ChangePassword,

    [Permission(RoleName.Administrator)]
    Reports,

    [Permission(RoleName.Authenticated)]
    GetAjaxMethodResult,

    [Permission(RoleName.Administrator)]
    SeeAllProducts,

    [Permission(RoleName.Administrator, Order = 222, Icon = "fad fa-cube")]
    ProductDashboard,
    
    [Permission(RoleName.Administrator, Parent = ProductDashboard, Order = 222, Icon = "fad fa-plus")]
    CreateProduct,

    [Permission(RoleName.Administrator)]
    EditProduct,

    [Permission(RoleName.Administrator)]
    DeactivateProduct,

    [Permission(RoleName.Administrator)]
    ActivateProduct,

    [Permission(RoleName.Administrator, Order = 220, Icon = "fad fa-ruler")]
    UnitOfMeasureDashboard,

    [Permission(RoleName.Administrator, Parent = UnitOfMeasureDashboard, Order = 220, Icon = "fad fa-plus")]
    CreateUnitOfMeasure,

    [Permission(RoleName.Administrator)]
    ActivateUnitOfMeasure,

    [Permission(RoleName.Administrator)]
    DeactivateUnitOfMeasure,

    [Permission(RoleName.Administrator, Order = 100, Icon = nameof(StandardIcon.Dashboard))]
    TradeDashboard,

    [Permission(RoleName.Administrator, Order = 101, Icon = "fad fa-cubes")]
    Stocks,

    [Permission(RoleName.Administrator)]
    SeeTrade,

    [Permission(RoleName.Administrator, Order = 100, Icon = "fad fa-plus")]
    CreateTrade,

    [Permission(RoleName.Administrator, Order = 102, Icon = "fad fa-bell")]
    StockThresholdDashboard,

    [Permission(RoleName.Administrator, Parent = StockThresholdDashboard, Order = 102, Icon = "fad fa-plus")]
    CreateStockThreshold,

    [Permission(RoleName.Administrator)]
    EditStockThreshold,
}

public static class PermissionNameExtensions
{
    public static Permission GetPermission(this PermissionName permissionName)
    {
        var key = permissionName.ToString();

        // The dot null below act only on a rare race condition on start of app that the permissions
        // may not been initialized yet
        if (PermissionAuthorizationConvention.Permissions?.TryGetValue(key, out Permission result) != true)
        {
            result = permissionName.GetAttribute<Permission>();
        }

        result.parent = result.Parent == PermissionName.NotSet
            ? result.OfficePermissionParent == OfficePermissionName.NotSet
                ? null
                : result.OfficePermissionParent.GetOfficePermission()
            : result.Parent.GetPermission();

        result.Name = key;
        result.PermissionName = permissionName;

        return result;
    }
}

public class Permission : PermissionBase
{
    public Permission()
    {
    }

    public Permission(params RoleName[] roleNames) => Roles = roleNames.Select(r => Role.Get(r));

    public Permission(params PermissionName[] permissionNames) => Permissions =
        permissionNames.Select(s => s.GetPermission()).OfType<PermissionBase>().ToList();

    public Permission(PermissionName permissionName, params RoleName[] roleNames)
        : this(roleNames) => Permissions = [permissionName.GetPermission()];

    public Permission(PermissionName permissionName1, PermissionName permissionName2, params RoleName[] roleNames)
        : this(roleNames) => Permissions = [permissionName1.GetPermission(), permissionName2.GetPermission()];

    public PermissionName Parent { get; set; }

    public override string? ParentName => Parent != Common.PermissionName.NotSet ? Parent.ToString() : null;
}