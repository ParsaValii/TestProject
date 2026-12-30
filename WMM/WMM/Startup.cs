namespace WMM.Common;

public class Startup(ConfigurationManager configuration, IWebHostEnvironment webHostEnvironment) : OfficeStartup<AppConfigs,
    Startup,
    NaturalPerson,
    ApplicationDbContext,
    ApplicationUser,
    PermissionName,
    SeedDataManager,
    SeededNetworkTestProvider>(configuration, webHostEnvironment)
{
    protected override object DefaultRoute => new
    {
        controller = Utils.GetControllerName(nameof(TradesController)),
        action = nameof(TradesController.Index),
    };

    protected override AdelSetupManager<AppConfigs, ApplicationUser, NaturalPerson> CreateSetupManager(
        IServiceCollection services)
        => new ApplicationSetupManager(services, Configuration, HostingEnvironment);
}