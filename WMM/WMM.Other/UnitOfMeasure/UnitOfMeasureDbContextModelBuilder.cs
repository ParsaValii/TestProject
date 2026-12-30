namespace WMM.ProductNS;

public class UnitOfMeasureDbContextModelBuilder : IDbContextModelBuilder
{
    public void Run(ModelBuilder builder)
    {
        var unitOfMeasure = builder.Entity<UnitOfMeasure>();
        unitOfMeasure.HasMany(u => u.Events).WithOne(e => e.Target);
    }
}
