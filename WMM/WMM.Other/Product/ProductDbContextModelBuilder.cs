namespace WMM.ProductNS;

public class ProductDbContextModelBuilder : IDbContextModelBuilder
{
    public void Run(ModelBuilder builder)
    {
        var product = builder.Entity<Product>();
        product.HasMany(p => p.Events).WithOne(bte => bte.Target);
    }
}
