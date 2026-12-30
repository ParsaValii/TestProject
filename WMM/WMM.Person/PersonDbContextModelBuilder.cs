namespace WMM.Person;

public class PersonDbContextModelBuilder : IDbContextModelBuilder
{
    public void Run(ModelBuilder builder)
    {
        builder.Entity<ApplicationUser>().HasIndex(p => p.Email).IsUnique();
        builder.Entity<ApplicationUser>().HasOne(so => so.CreationEvent);

        builder.Entity<ApplicationUserEvent>();
    }
}