using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

namespace WMM.Common;

public class SeedDataManager(IServiceProvider serviceProvider, ILoggerFactory loggerFactory) : AdelSeedDataManager(serviceProvider, loggerFactory), ISeedDataManager
{
    protected override async Task SeedData(DbContext context)
    {
        if (context != null)
        {
            _context = (ApplicationDbContext)context;
        }

        await base.SeedData(context);

        await CreateDefaultUser();

        await InsertSpecialData();

        if (_hostingEnvironment.IsDevelopment() || _hostingEnvironment.IsStaging() || _configs.ForceInsertDevelopmentData)
        {
            //var developmentDataInserter = new DevelopmentDataInserter(_serviceProvider);

            //await developmentDataInserter.Run();
        }
    }

    private async Task InsertSpecialData()
    {
        foreach (var place in Enum.GetValues<SpecialPlace>().OfType<SpecialPlace>().Where(i => !i.IsNoDisplay()))
        {
            var specialPlaceAttribute = place.GetAttribute<SpecialPlaceAttribute>()
                ?? throw new Exception($"Special place {place} does not have {nameof(SpecialPlaceAttribute)}");

            var name = place.ForceGetDisplayName();
            if (await _context.Set<Place>().AnyAsync(dn => dn.Name == name))
            {
                continue;
            }

            var newEvent = FillEvent(new PlaceEvent(), PlaceAction.CreatePlaceBySeedData);
            var newPlace = new Place
            {
                Name = name,
                Code = specialPlaceAttribute.Code,
                DisplayName = default!, // will be set by DB
                Type = specialPlaceAttribute.Type,
                LifeCycle = PlaceLifeCycle.Active,
                CreationTime = DateTime.UtcNow,
            };

            _context.Add(newPlace);

            newEvent.Target = newPlace;
            _context.RunAfterSaveChanges(() => newPlace.CreationEvent = newEvent);
        }
        await _context.SaveChangesAsync();
    }

    private async Task CreateDefaultUser()
    {
        _configs.BaseDefaultUser.EmailConfirmed = true;
        _configs.BaseDefaultUser.PhoneNumberConfirmed = true;
        _configs.BaseDefaultUser.IsEmployee = true;
        _configs.BaseDefaultUser.CreationTime = DateTime.UtcNow;

        var findResult = await _userManager.FindByNameAsync(_configs.BaseDefaultUser.UserName ?? throw new NullReferenceException("no default username"));
        if (findResult == null)
        {
            _configs.BaseDefaultUser.InitializeSettings();
            await IdentityUtils.CreateUserAsync(_userManager, _configs.BaseDefaultUser, _configs.BaseDefaultUser.PasswordHash);

            var roles = new RoleName[] { RoleName.Administrator };
            await IdentityUtils.AddToRolesAsync(_userManager, _configs.BaseDefaultUser, roles.ToList().Select(r => r.ToString()).ToList());

            await _context.SaveChangesAsync();
        }

        await AdelSetupManager.UpdateDefaultUserId(_context, _configs, force: true);
    }
}
