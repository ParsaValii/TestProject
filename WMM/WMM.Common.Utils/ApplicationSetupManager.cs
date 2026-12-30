using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace WMM.Common;

public class ApplicationSetupManager : AdelSetupManager<AppConfigs, ApplicationUser, NaturalPerson>
{
    static ApplicationSetupManager()
    {
        EfDatabaseProvider = new EfSqlliteServerProvider();
    }

    public ApplicationSetupManager(IServiceCollection services, ConfigurationManager configuration, IWebHostEnvironment environment)
        : base(services, configuration, environment)
    {
        // Force loading AppAssembliesGetter
        typeof(AppAssembliesGetter).ToString();
    }

    public ApplicationSetupManager(WebApplicationBuilder webApplicationBuilder)
        : this(webApplicationBuilder.Services, webApplicationBuilder.Configuration, webApplicationBuilder.Environment)
    {
    }

    protected override Dictionary<Type, Func<OfficeDbContext, IConvertible, object>> SpecialData => [];

    protected override Func<IConvertible, PermissionBase> PermissionGetter => sn => ((PermissionName)sn).GetPermission();
}

public class EfSqlliteServerProvider : EfDatabaseProvider
{
    public override DbContextOptionsBuilder RegisterDb(
        DbContextOptionsBuilder options,
        string connectionString,
        int? commandTimeout = null,
        string? migrationsAssemblyName = null)
    {
        return options.UseSqlite(connectionString, dbOptions =>
        {
            if (commandTimeout.HasValue)
            {
                dbOptions.CommandTimeout(commandTimeout);
            }

            if (migrationsAssemblyName is not null)
            {
                dbOptions.MigrationsAssembly(migrationsAssemblyName);
            }
        });
    }
}