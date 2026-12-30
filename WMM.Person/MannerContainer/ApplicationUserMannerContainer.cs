using Adel.Services;
using Microsoft.AspNetCore.Identity;

namespace WMM.Person;

[Injectable(typeof(IApplicationUserMannerContainer))]
public class ApplicationUserMannerContainer(
    IOfficeContextAccessor officeContextAccessor,
    IRandom random,
    UserManager<User> userManager)
    : IApplicationUserMannerContainer
{
    private readonly IRandom _random = random;
    private readonly UserManager<User> _userManager = userManager;

    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<IOfficeActionTarget> GetTarget(OfficeActionViewModel model)
    {
        var loader = OfficeContext.GetRequiredService<PersonLoader>();

        return await loader.GetPerson(
            model.StringId ?? throw new Exception("no id"),
            includeEvents: true);
    }

    [OfficeActionLinkValues(ApplicationUserAction.EditPerson)]
    public OfficeActionLinkValueResult Get_EditPerson_LinkValues(ApplicationUser target, IOfficeActionContext context)
    {
        var result = new OfficeActionLinkValueResult()
        {
            ControllerName = Utils.GetControllerName(nameof(UsersController)),

            Values = new { target.Id },
        };

        if (target is NaturalPerson)
        {
            result.ActionName = Utils.GetControllerName(nameof(UsersController.EditNaturalPerson));
        }

        return result;
    }


    [OfficeActionMethod(ApplicationUserAction.ResetPasswordByAdmin)]
    public async Task ResetPasswordByAdmin(ResetPasswordByAdminViewModel model, ApplicationUser target,
        ApplicationUserEvent newEvent)
    {
        var userManagerService = OfficeContext.GetRequiredService<UserManager<User>>();
        var randomService = OfficeContext.GetRequiredService<IRandom>();

        var temporaryPassword = await target.ResetPasswordAsync(userManagerService, randomService);

        if (model.SendSMSToUser)
        {
            var smsManager = OfficeContext.GetRequiredService<ISmsManager>();
            var smsText = OfficeContext.ForceLocalize("The temporaryPassword sms, username{0}, password{1}", target.UserName, temporaryPassword);
            OfficeContext.DbContext.SendSmsAfterSaveChanges(smsManager.CreateSms(target.PhoneNumber, smsText, cause: SmsCauseName.ResetPasswordByAdmin));
        }

        newEvent.Target = target;

        OfficeContext.Controller.ShowGrowlMessage(OfficeContext.Localize("The new password is: {0}", temporaryPassword),
            Sense.Primary, delay: 30_000);
    }
}