using Microsoft.AspNetCore.Identity;

namespace WMM.Person;

public abstract class PersonBuilder(IOfficeContextAccessor officeContextAccessor)
{
    protected IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<ApplicationUser> Run(CreateApplicationUserViewModel input)
    {
        Validate(input);

        ApplicationUser target;

        if (!input.IsEdit)
        {
            target = CreateTarget(input);

            SetupObviousFields(target);
        }
        else
        {
            target = await LoadTarget(input);
        }

        var newEvent = SetupNewEvent(input, target);

        await input.UpdateModel(target, newEvent, OfficeContext);

        if (!input.IsEdit)
        {
            await CreateUser(target, input);
        }

        if (input.IsEdit)
        {
            newEvent.ChangeLog = OfficeContext.DbContext.GetTrackedChanges();
        }

        return target;
    }

    protected abstract Task<ApplicationUser> LoadTarget(CreateApplicationUserViewModel input);
    protected abstract ApplicationUser CreateTarget(CreateApplicationUserViewModel input);

    private ApplicationUserEvent SetupNewEvent(CreateApplicationUserViewModel input, ApplicationUser person)
    {
        var newEvent = new ApplicationUserEvent(new(person, input.IsEdit ? ApplicationUserAction.EditPerson : ApplicationUserAction.CreatePerson, OfficeContext));
        OfficeContext.DbContext.Add(newEvent);
        OfficeContext.DbContext.RunAfterSaveChanges(() => person.CreationEvent = newEvent);

        return newEvent;
    }

    private void SetupObviousFields(ApplicationUser target)
    {
        target.Creator = (ApplicationUser)OfficeContext.CurrentUser;
        target.CreationType = PersonCreationType.ByCreatePersonPage;
    }

    protected virtual void Validate(CreateApplicationUserViewModel input)
    {
        var modelState = OfficeContext.Controller.ModelState;

        modelState.IgnoreValidationKey(nameof(input.Provinces));
        modelState.IgnoreValidationKey(nameof(input.Citys));

        if (input.IsEdit)
        {
            modelState.IgnoreValidationKey(nameof(input.Password));
            modelState.IgnoreValidationKey(nameof(input.ConfirmPassword));

            modelState.IgnoreValidationKey(input.DisplayIdPropertyName);
        }

        if (string.IsNullOrEmpty(input.PostalCode))
        {
            modelState.IgnoreValidationKey(nameof(input.PostalCode));
        }
        if (string.IsNullOrEmpty(input.LandlinePhoneNumber))
        {
            modelState.IgnoreValidationKey(nameof(input.LandlinePhoneNumber));
        }

        modelState.ThrowIfInvalid();
    }

    private async Task CreateUser(ApplicationUser target, CreateApplicationUserViewModel input)
    {
        target.InitializeSettings();
        target.UserName = target.AppSideDisplayId;
        if (string.IsNullOrWhiteSpace(target.UserName))
        {
            return;
        }

        var userManager = OfficeContext.GetRequiredService<UserManager<User>>();

        var result = string.IsNullOrEmpty(input.Password)
            ? await userManager.CreateAsync(target)
            : await userManager.CreateAsync(target, input.Password);
        if (!result.Succeeded)
        {
            var key = string.Empty;
            foreach (var error in result.Errors)
            {
                key = error.Code switch
                {
                    nameof(LocalizedIdentityErrorDescription.DuplicateUserName) => input.DisplayIdPropertyName,
                    nameof(LocalizedIdentityErrorDescription.DuplicateEmail) => nameof(input.Email),
                    _ => key
                };
            }

            throw new ModelErrorException(key, string.Join("\n", result.Errors.Select(e => e.Description)));
        }
    }
}
