namespace WMM.Person;

public enum ApplicationUserAction
{
    NotSet,

    [ForEventOnly]
    [Create]
    CreatePerson,

    [OfficeActionMannerContainer(typeof(IApplicationUserMannerContainer))]
    [Edit]
    [OptionsCard]
    [ApplicationUserAction(
        AsLink = true,
        ButtonOrder = 50
    )]
    EditPerson,

    [ForEventOnly]
    [Create]
    CreatePersonBySeedData,

    [ForEventOnly]
    [Edit]
    EditPersonBySeedData,

    [OfficeActionMannerContainer(typeof(IApplicationUserMannerContainer))]
    [WithRequiredDescription]
    [OptionsCard]
    [ApplicationUserAction(
        Sense = Sense.Warning,
        ViewModelType = typeof(ResetPasswordByAdminViewModel),
        RunInADbTransaction = true
    )]
    ResetPasswordByAdmin,
}

public interface IApplicationUserMannerContainer : IOfficeActionMannerContainer;

public class ApplicationUserActionAttribute : OfficeActionAttribute<ApplicationUser, UserAction, ApplicationUserLifeCycle>;
