namespace WMM.PlaceNS;

public class PlaceDbContextModelBuilder : IDbContextModelBuilder
{
    public void Run(ModelBuilder builder)
    {
        var place = builder.Entity<Place>();
        place.HasMany(p => p.Events).WithOne(bte => bte.Target);

        place.HasIndex(p => new { p.Type, p.Code }).IsUnique();

        builder.Entity<Place.PlaceHierarchyDbModel>().HasNoKey().ToView(null);

        place.Property(c => c.DisplayName)
            .HasComputedColumnSql($"COALESCE({nameof(Place.Name)}, '') + ' (' + COALESCE(CAST({nameof(Place.Code)} AS TEXT),'') + ')'", stored: true);
    }
}
