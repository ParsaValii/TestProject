using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace WMM.Common;

public class ApplicationDbContext : OfficeDbContext<ApplicationUser>
{
    public ApplicationDbContext() { }
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options, IServiceProvider services)
        : base(options, services)
    { }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        base.OnConfiguring(optionsBuilder);

        var configuration = _serviceProvider.GetRequiredService<IConfiguration>();
        optionsBuilder.UseSqlite(configuration.GetConnectionString(DefaultDbConnectionName) ?? throw new NullReferenceException("no default connection string"), o => o.MigrationsAssembly("WMM.Migrations"));

    }

    public override IEnumerable<Type> OfficeActionEventTypes
           => base.OfficeActionEventTypes.Concat([]);
}

public enum DbConstraint
{
    NotSet,
}